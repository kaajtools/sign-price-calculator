# Sign Price Calculator

Free price calculator for sign and banner shops, by KaajTools. It draws the sheet or roll layout, works out the cost and price, reads sizes from a pasted customer message, and makes a quote to print.

Live at https://kaajtools.pages.dev/

## Guides

- [How many yard signs fit on a 4x8 sheet](https://kaajtools.pages.dev/guides/yard-signs-per-4x8-sheet)
- [How to price a sign, step by step](https://kaajtools.pages.dev/guides/how-to-price-a-sign)
- [Markup and margin: a chart for sign shops](https://kaajtools.pages.dev/guides/markup-vs-margin)
- [How much roll a banner uses](https://kaajtools.pages.dev/guides/banner-roll-length)
- [Work out your sign shop’s hourly cost](https://kaajtools.pages.dev/guides/sign-shop-hourly-rate)
- [How many signs fit on a 2440 x 1220 sheet](https://kaajtools.pages.dev/guides/signs-per-2440x1220-sheet)
- [How to price a vinyl banner](https://kaajtools.pages.dev/guides/how-to-price-a-banner)

## Code

Plain HTML and JavaScript. No build step.

- `index.html` is the whole app. Selling and sponsor settings are near the top of the script: `BUY_URL`, `PRO_URL`, `PRO_PRODUCT_ID`, `SPONSOR`.
- `_worker.js` is the optional AI reader for Pro. It runs only on Cloudflare Pages, and needs two bindings: `AI` (Workers AI) and `QUOTA` (KV). Without them the AI button stays hidden and the rest works.

Copyright KaajTools. All rights reserved. The Barlow fonts are under the SIL Open Font License 1.1.
