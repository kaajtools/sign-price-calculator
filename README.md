# Sign Price Calculator and other free pricing tools for print shops

Free price calculators for sign, banner, T-shirt and vehicle wrap shops, by KaajTools. Type the size and quantity. See your cost, what to charge and what you keep. Then print a quote. No sign-up.

| Free tool | For | Open it |
|---|---|---|
| **Sign Price** | Yard signs, banners, ACM, stickers and flex | [Sign price calculator](https://kaajtools.pages.dev/) |
| **Print Price** | T-shirts, hoodies and caps: DTF, screen printing, embroidery, cut vinyl | [T-shirt printing price calculator](https://kaajtools.pages.dev/print-price) |
| **Wrap Price** | Cars, vans, trucks and trailers | [Vehicle wrap price calculator](https://kaajtools.pages.dev/wrap-price) |
| **Price box** | A price form for your shop's own website | [Make a price box](https://kaajtools.pages.dev/price-box) |
| **DPDP Desk** | Small online shops in India: customer data requests and consent records. Not legal advice | [Open DPDP Desk](https://kaajtools.pages.dev/dpdp-desk) |

Windows app: [Sign Price Calculator in the Microsoft Store](https://apps.microsoft.com/detail/9PPSFFSPJ2Q4)

![Sign Price showing how signs fit on a sheet and what to charge](shot-wide.jpg)

## Quick answers

**How many 24 x 18 inch yard signs fit on a 4 x 8 foot sheet?** 10, if you turn some of them. All one way gives only 8. [See the chart for more sizes](https://kaajtools.pages.dev/guides/yard-signs-per-4x8-sheet)

**Is a 35% markup the same as a 35% margin?** No. A cost of 100 plus 35% is 135, and you keep only 26% of the price. [See the chart](https://kaajtools.pages.dev/guides/markup-vs-margin)

**Which costs less, DTF or screen printing?** It depends on the quantity. Print Price compares four methods for your own job and shows where it changes. [Compare them](https://kaajtools.pages.dev/print-price)

## Guides

- [How many yard signs fit on a 4x8 sheet](https://kaajtools.pages.dev/guides/yard-signs-per-4x8-sheet)
- [How to price a sign, step by step](https://kaajtools.pages.dev/guides/how-to-price-a-sign)
- [How to price a vinyl banner](https://kaajtools.pages.dev/guides/how-to-price-a-banner)
- [How to calculate flex banner printing cost](https://kaajtools.pages.dev/guides/flex-printing-cost)
- [How much roll a banner uses](https://kaajtools.pages.dev/guides/banner-roll-length)
- [Markup and margin: a chart for sign shops](https://kaajtools.pages.dev/guides/markup-vs-margin)
- [Work out your sign shop's hourly cost](https://kaajtools.pages.dev/guides/sign-shop-hourly-rate)
- [How many signs fit on a 2440 x 1220 sheet](https://kaajtools.pages.dev/guides/signs-per-2440x1220-sheet)
- [Sign pricing software compared](https://kaajtools.pages.dev/guides/sign-pricing-software-compared)
- [How to use Print Price for T-shirt jobs](https://kaajtools.pages.dev/guides/how-to-use-print-price)
- [How to use Wrap Price for vehicle wraps](https://kaajtools.pages.dev/guides/how-to-use-wrap-price)
- [DPDP checklist for small online shops](https://kaajtools.pages.dev/guides/dpdp-checklist-small-online-shops)

## Code

This repository holds an earlier version of Sign Price. The newest version is always at https://kaajtools.pages.dev/

Plain HTML and JavaScript. No build step.

- `index.html` is the whole app. Selling and sponsor settings are near the top of the script: `BUY_URL`, `PRO_URL`, `PRO_PRODUCT_ID`, `SPONSOR`.
- `_worker.js` is the optional AI reader for Pro. It runs only on Cloudflare Pages, and needs two bindings: `AI` (Workers AI) and `QUOTA` (KV). Without them the AI button stays hidden and the rest works.

Copyright KaajTools. All rights reserved. The Barlow fonts are under the SIL Open Font License 1.1.
