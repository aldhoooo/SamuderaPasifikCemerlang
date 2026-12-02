# SPC Product Detail & SEO Implementation

## What changed

This implementation adds crawlable static product detail pages for both SPC sites while keeping each site's existing product database as the source of truth.

- Batam: 91 product detail pages under `/batam/produk/<slug>/`.
- Kendari: 96 product detail pages under `/kendari/produk/<slug>/`.
- Total generated product URLs: 187.
- Product IDs remain unchanged; slugs are generated from product names and collision-safe.
- The original `product.html?id=<id>` pages remain available as compatibility fallbacks.
- Catalog Quick View, product-name links, related products, and Kendari blog product links use clean product URLs.
- The product page uses server-delivered HTML content before JavaScript runs, so title, description, H1, product details, and schema are present in the initial HTML.

## Detail page features

- Product image or a neutral placeholder when the source image is missing.
- Product name, category, product ID, description, and available specifications.
- Quantity control and Add to Enquiry button using the existing cart implementation.
- WhatsApp inquiry link with product name and product ID prefilled.
- Related products continue to use the site's product database.
- The detail-page UI is refined with a clearer product gallery, structured product summary, stronger enquiry actions, service-support highlights, accessible tabs, and responsive related-product cards.
- Batam and Kendari keep their existing regional brand palettes; the new layout is shared without forcing both sites into identical colours.
- English and Indonesian product descriptions switch with the existing language selector.
- The legacy inline product renderer was removed from generated pages. Static HTML is now the source for the first render, while the existing main.js handles tabs, quantity controls, cart and shared components.
- Reviews remain as a tab, but show an honest empty state until verified product-specific reviews are supplied.

## SEO implementation

Each generated page has:

- Unique title and meta description.
- Product-specific H1 and clean canonical URL.
- Open Graph and Twitter metadata.
- Product JSON-LD and BreadcrumbList JSON-LD.
- Internal links to related products.
- Inclusion in both the regional sitemap and the root sitemap.

No artificial price, availability, rating, or review data is added. Products with POA do not receive a fabricated price in structured data. Unverified testimonial/review content was removed from product detail pages; the Reviews tab does not display invented customer quotes.

## Regenerate pages after editing product data

From the project root (the folder containing `batam/`, `kendari/`, and `tools/`), run:

```bash
python3 tools/generate-product-pages.py
```

Requirements: Python 3 and Node.js. Product records remain in `batam/js/products.js` and `kendari/js/products.js`.

A compatibility wrapper is also retained at `batam/generate-product-pages.py`.

## Deployment

Upload the updated root `sitemap.xml`, the `batam/` folder, and the `kendari/` folder, including each generated `produk/` directory. Preserve the rest of the existing project files. After deployment, test a sample URL from each region and submit the root sitemap in Google Search Console.

The hosting server must serve `index.html` from each product directory, so URLs ending in `/` resolve correctly.

## Known follow-up

The product record `tc-anchor-0416` references `assets/images/products/anchor/tc-anchor-0416-shackles.jpg`, which is missing from the supplied project. The detail page now shows a neutral image placeholder rather than a broken image. Replace the source image when the correct product photo is available, then regenerate.

## Validation performed

- JavaScript syntax checks passed for both sites' `main.js` and `products.js`.
- All 187 generated pages were checked for canonical metadata, JSON-LD, a product H1, and working inline script syntax.
- Both regional sitemaps and the root sitemap parse as valid XML.
- Regional sitemaps contain 91 and 96 product URLs; the root sitemap contains all 187 product URLs.
- No legacy `product.html?id=` links remain in Kendari HTML pages.

This is a code-level validation; live deployment, browser interaction testing, and Google indexing must still be verified after upload.
