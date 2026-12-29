# ScoJay Designs website

ScoJay Designs site: custom printing and design in Greeneville, Tennessee.

Public pages are prepared for `https://scojaydesigns.com`.

## Pages

- `index.html` — Home, with the five featured Etsy listings and the New Additions section
- `shop.html` — All thirteen live Etsy listings
- `custom.html` — Custom print and cut requests
- `fishbowl.html` — Custom Fishbowl Inventory reports and Data-module SQL

Endless Strata is intentionally left out. Add a new HTML page and a nav link when that is ready.

## Shop links

Live listings live in `js/products.js` and are also written into `shop.html` and the home page, so the cards still appear if JavaScript is off.

- `shopUrl` is the main Etsy shop: `https://scojaydesigns.etsy.com`
- Each product has a direct `listingUrl`
- Product photos are local files in `img/products/`
- Prices are the current Etsy ranges

TPU heat-press patches are omitted because that product was dropped.

## Contact

Custom print and cut requests use a `mailto:` link to `orders@scojaydesigns.com`. The site has no contact form, database, analytics, or third-party scripts.

## Brand files

- `img/scojay-designs-wordmark.png` — supplied full-resolution wordmark, kept as the original
- `img/scojay-sj-monogram.png` — supplied full-resolution monogram, kept as the original
- `img/scojay-designs-wordmark-560.png` — 2x header wordmark
- `img/scojay-sj-monogram-140.png` — 2x header and footer monogram
- `favicon.ico` — root favicon generated from the brand monogram
- `img/favicon-32.png` and `img/favicon-48.png` — favicon sizes
- `img/og-scojay.png` — Open Graph brand image
- `img/equipment/` — Capabilities machine photos
- `robots.txt` and `sitemap.xml` — public crawl files for `https://scojaydesigns.com`
- `fonts/` — Chakra Petch WOFF2, self-hosted for supporting type

## Local preview

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8000`.
