const C="sign-v10",F=["./","privacy.html","manifest.webmanifest","icon-192.png","icon-512.png"];
// a copy without the "redirected" mark, which browsers refuse to open with no internet
const clean=async r=>new Response(await r.blob(),{status:200,headers:{"content-type":r.headers.get("content-type")||"text/html"}});
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(async u=>{const r=await fetch(u,{cache:"reload"});if(!r.ok)throw Error(u);await c.put(u,await clean(r))}))));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("sign-")&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const q=e.request,u=new URL(q.url);if(q.method!="GET"||u.origin!=location.origin||u.pathname.startsWith("/api/"))return;
  e.respondWith(fetch(q).then(r=>{if(r.ok&&!r.redirected&&!u.search){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(q,c)).catch(()=>{}))}return r}).catch(async()=>await caches.match(q,{ignoreSearch:true})||await caches.match(u.pathname+".html",{ignoreSearch:true})||(q.mode=="navigate"&&await caches.match("./"))||Response.error()))});
