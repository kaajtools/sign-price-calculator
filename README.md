# Sign Price Calculator

Free price calculator for sign and banner shops, by KaajTools. It draws the sheet or roll layout, works out the cost and price, reads sizes from a pasted customer message, and makes a quote to print.

Live at https://kaajtools.pages.dev/

Plain HTML and JavaScript. No build step.

- `index.html` is the whole app. Selling and sponsor settings are near the top of the script: `BUY_URL`, `PRO_URL`, `PRO_PRODUCT_ID`, `SPONSOR`.
- `_worker.js` is the optional AI reader for Pro. It runs only on Cloudflare Pages, and needs two bindings: `AI` (Workers AI) and `QUOTA` (KV). Without them the AI button stays hidden and the rest works.

Copyright KaajTools. All rights reserved. The Barlow fonts are under the SIL Open Font License 1.1.
