# SPC Quick View, Language & Legacy URL Update

## Quick View
The Batam and Kendari catalog Quick View links point directly to the generated static product detail pages:
- `batam/shop.html` -> `batam/produk/<slug>/`
- `kendari/shop.html` -> `kendari/produk/<slug>/`

Product-name links use the same destination. The catalog does not open the legacy `product.html?id=...` template.

## Legacy URLs
Each regional folder now includes an Apache `.htaccess` file with permanent 301 redirects for known product IDs:
- `/batam/product.html?id=<product-id>` -> `/batam/produk/<slug>/`
- `/kendari/product.html?id=<product-id>` -> `/kendari/produk/<slug>/`

These rules use Apache `mod_rewrite` and the `QSD` flag. They will work when the hosting stack passes the request through Apache and permits `.htaccess` overrides. On Nginx-only hosting, equivalent server-level Nginx rules are required; `.htaccess` is ignored by Nginx.

## Language updates
- Added translated catalog labels for Quick View, Add to Inquiry, and Add.
- Replaced mixed Indonesian/English phrases in the English dictionaries for both regions.
- Corrected Indonesian labels that were left in English, including Electrical and the Batam marine-cables category.
- Corrected the Kendari English weekend-hours format.

## Validation
- Verified all 187 product slugs map to an existing generated `index.html` page.
- Checked the inline catalog JavaScript and all four language dictionaries with `node --check`.
- This is static/code validation. Test browser navigation and server redirects after deployment.
