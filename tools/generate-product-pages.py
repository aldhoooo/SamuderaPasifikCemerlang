#!/usr/bin/env python3
"""Generate crawlable static SPC product detail pages for Batam and Kendari.
Run from the project root: python3 tools/generate-product-pages.py
Requires Python 3 and Node.js. Product data remains in each site's js/products.js.
"""
import html, json, os, re, subprocess, unicodedata
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parents[1]
DOMAIN = "https://samuderapasifikcemerlang.com"
TODAY = "2026-12-03"
SITES = {
    "batam": {"city": "Batam", "phone": "6282312993232"},
    "kendari": {"city": "Kendari", "phone": "6281268577849"},
}

def esc(value):
    return html.escape(str(value or ""), quote=True)

def slugify(value):
    value = unicodedata.normalize("NFKD", str(value)).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", "-", value).strip("-") or "produk"

def load_products(site_dir):
    src = site_dir / "js" / "products.js"
    node = "const fs=require('fs'),vm=require('vm');vm.runInThisContext(fs.readFileSync(process.argv[1],'utf8')+';globalThis.P=PRODUCTS');console.log(JSON.stringify(P));"
    result = subprocess.run(["node", "-e", node, str(src)], check=True, capture_output=True, text=True)
    return json.loads(result.stdout)

def update_product_js(site_dir, mapping):
    path = site_dir / "js" / "products.js"
    source = path.read_text(encoding="utf-8")
    # Remove prior generated blocks and legacy slug helpers so repeated builds stay idempotent.
    source = re.sub(r"\n// (?:SEO product URL map generated|Generated SEO slug map).*\Z", "", source, flags=re.S)
    source = re.sub(r"const PRODUCT_SLUGS\s*=\s*\{.*?\};", "", source, count=1, flags=re.S)
    source = re.sub(r"\nfunction getProductSlug\(product\)\s*\{.*?\n\}", "", source, count=1, flags=re.S)
    source = re.sub(r"\nfunction getProductBySlug\(slug\)\s*\{.*?\n\}", "", source, count=1, flags=re.S)
    helper = "\n// Generated SEO slug map. Product records remain the source of truth.\n"
    helper += "const PRODUCT_SLUGS = " + json.dumps(mapping, ensure_ascii=False) + ";\n"
    helper += "function getProductSlug(product) { const id = typeof product === 'string' ? product : product && product.id; return PRODUCT_SLUGS[id] || id || ''; }\n"
    helper += "function getProductBySlug(slug) { return PRODUCTS.find(p => getProductSlug(p) === slug) || null; }\n"
    path.write_text(source.rstrip() + helper, encoding="utf-8")

def generate_site(site, config):
    site_dir = ROOT / site
    products = load_products(site_dir)
    mapping, used = {}, set()
    for p in products:
        slug = slugify(p.get("name") or p.get("id"))
        if slug in used: slug += "-" + slugify(p.get("id"))
        used.add(slug); mapping[p["id"]] = slug
    update_product_js(site_dir, mapping)

    # Catalog cards and Quick View use clean static URLs.
    main = site_dir / "js" / "main.js"
    js = main.read_text(encoding="utf-8")
    js = js.replace("product.html?id=${encodeURIComponent(p.id)}", "produk/${getProductSlug(p)}/")
    main.write_text(js, encoding="utf-8")
    for page in site_dir.rglob("*.html"):
        content = page.read_text(encoding="utf-8", errors="replace")
        content = content.replace("product.html?id=${p.id}", "produk/${getProductSlug(p)}/")
        content = content.replace("product.html?id=${r.id}", "produk/${getProductSlug(r)}/")
        page.write_text(content, encoding="utf-8")

    template = (site_dir / "product.html").read_text(encoding="utf-8")
    template = re.sub(r'<base href="[^"]*"\s*/?>', "", template)
    template = template.replace("<head>", '<head>\n  <base href="../../"/>', 1)
    template = template.replace(r"/\\/produk\\/([^/]+)/", r"/\/produk\/([^/]+)/")
    template = template.replace(
        "const id = params.get('id');\n  const p  = id ? getProductById(id) : null;",
        r"""const id = params.get('id');
  const slug = window.location.pathname.match(/\/produk\/([^/]+)/)?.[1];
  const p = (slug ? getProductBySlug(slug) : null) || (id ? getProductById(id) : null);"""
    )
    template = template.replace(
        "const pageUrl    = `https://samuderapasifikcemerlang.com/kendari/product.html?id=${p.id}`;",
        "const pageUrl    = `https://samuderapasifikcemerlang.com/kendari/produk/${getProductSlug(p)}/`;"
    )
    # Keep the Reviews tab, but only verified product-specific reviews may be shown.

    urls = []
    for p in products:
        slug = mapping[p["id"]]
        city = config["city"]
        name = p.get("name") or "Marine Product"
        desc_en = re.sub(r"\s+", " ", str(p.get("descEN") or p.get("short") or p.get("descID") or name)).strip()
        desc_id = re.sub(r"\s+", " ", str(p.get("descID") or p.get("short") or p.get("descEN") or name)).strip()
        desc = desc_en[:250]
        category = str(p.get("cat") or "marine equipment").replace("-", " ")
        source_image = p.get("image") or ""
        image_exists = bool(source_image) and (site_dir / source_image).is_file()
        image = source_image if image_exists else "assets/images/icons/og-image.svg"
        image_url = f"{DOMAIN}/{site}/{image}"
        canonical = f"{DOMAIN}/{site}/produk/{slug}/"
        title = f"{name} | Marine Supplier {city} | PT Samudera Pasifik Cemerlang"
        keywords = ", ".join([name, category, f"marine supplier {city}", f"ship chandler {city}", f"alat perkapalan {city}"])
        specs = [str(x).strip() for x in (p.get("specs") or []) if str(x).strip()]
        variants = [str(x).strip() for x in (p.get("variants") or []) if str(x).strip()]
        spec_items = ('<div class="detail-specs"><h4>Product Specifications</h4><div class="spec-list">' + "".join(f'<span class="spec-item">{esc(x)}</span>' for x in specs) + '</div></div>') if specs else '<div class="detail-specs"><h4>Product Specifications</h4><span>Contact us for product specifications.</span></div>'
        if variants:
            spec_items += '<div class="product-spec-selector" style="display:block;position:relative;z-index:10;width:100%;margin:18px 0;pointer-events:auto;"><label for="productSpecification" style="display:block;margin-bottom:8px;font-weight:600;">Select Specification / Variant</label><select id="productSpecification" name="productSpecification" required aria-label="Select product specification or variant" style="display:block;position:relative;z-index:11;pointer-events:auto;cursor:pointer;width:100%;min-height:46px;padding:10px 12px;border:1px solid #b8c7d6;border-radius:8px;background:#fff;color:#183047;font:inherit;"><option value="">Select specification / variant</option>' + "".join(f'<option value="{esc(x)}">{esc(x)}</option>' for x in variants) + '</select><small class="spec-selector-hint" style="display:block;margin-top:7px;">Choose the required variant before adding this product to your enquiry.</small></div>'
        spec_rows = "".join(f'<tr><th scope="row">Specification {i+1}</th><td>{esc(x)}</td></tr>' for i,x in enumerate(specs))
        price = str(p.get("price") or "POA")
        price_html = '<div class="detail-price-poa">Price on Application (POA)</div><div class="detail-price-note">Contact our sales team for current pricing and availability.</div>' if price.upper() == "POA" else f'<div class="detail-price">IDR {esc(price)}</div>'
        photo = f'<img src="{esc(image)}" alt="{esc(name)} - marine equipment SPC {city}" width="720" height="720" loading="eager" decoding="async" style="max-width:100%;max-height:100%;object-fit:contain;border-radius:10px;">' if image_exists else '<div class="product-image-unavailable" role="img" aria-label="Product image not available">📦<span>Product image coming soon</span></div>' 
        wa_text = quote(f"Hello SPC {city}, I would like to inquire about {name} (Product ID: {p['id']}). Please share price, availability, and specifications.")
        wa_url = f"https://wa.me/{config['phone']}?text={wa_text}"
        layout = f'''<div class="product-gallery-wrap"><div class="product-main-img" style="background:linear-gradient(135deg,#f3f6fa,#e8eef5);">{photo}</div></div>
<div class="product-detail-info"><span class="detail-cat-tag">{esc(category.upper())}</span><h1 class="detail-title">{esc(name)}</h1><p class="detail-product-code">Product ID: <strong>{esc(p['id'])}</strong></p><div class="detail-price-wrap" style="display:block;">{price_html}</div><p class="detail-short-desc" id="detailShortDesc" data-desc-en="{esc(desc_en)}" data-desc-id="{esc(desc_id)}">{esc(desc)}</p>{spec_items}<div class="detail-qty-row" data-id="{esc(p['id'])}" data-name="{esc(name)}" data-price="{esc(price)}" data-category="{esc(p.get('cat'))}" data-emoji="📦" data-qty="1" data-phone="{config['phone']}" id="addToCartWrapper"><div class="qty-control"><button id="qtyMinus" type="button" aria-label="Decrease quantity">−</button><input type="number" id="detailQty" value="1" min="1" max="999" inputmode="numeric" aria-label="Quantity"/><button id="qtyPlus" type="button" aria-label="Increase quantity">+</button></div><div class="detail-actions"><button class="btn btn-primary" style="flex:1;" type="button" onclick="addFromDetail()"><i class="fas fa-cart-plus"></i> Add to Enquiry</button><button class="btn btn-whatsapp" type="button" onclick="contactFromDetail()"><i class="fab fa-whatsapp"></i> WhatsApp</button></div></div></div>'''
        page = template
        page = re.sub(r'<title[^>]*>.*?</title>', f'<title>{esc(title)}</title>', page, count=1, flags=re.S)
        page = re.sub(r'<meta name="description"[^>]*content="[^"]*"[^>]*/?>', f'<meta name="description" content="{esc(desc)}"/>', page, count=1)
        page = re.sub(r'<meta name="keywords"[^>]*content="[^"]*"[^>]*/?>', f'<meta name="keywords" content="{esc(keywords)}"/>', page, count=1)
        # Kendari's original template did not yet include canonical/Open Graph placeholders.
        if 'id="pageCanonical"' not in page:
            seo_head = f"""  <meta name="keywords" id="pageKeywords" content="{esc(keywords)}"/>
  <link rel="canonical" id="pageCanonical" href="{canonical}"/>
  <meta property="og:type" content="product"/>
  <meta property="og:title" id="ogTitle" content="{esc(title)}"/>
  <meta property="og:description" id="ogDesc" content="{esc(desc)}"/>
  <meta property="og:url" id="ogUrl" content="{canonical}"/>
  <meta property="og:image" id="ogImage" content="{image_url}"/>
  <meta name="twitter:card" content="summary_large_image"/>
  <meta name="twitter:title" id="twTitle" content="{esc(title)}"/>
  <meta name="twitter:description" id="twDesc" content="{esc(desc)}"/>
  <meta name="twitter:image" id="twImage" content="{image_url}"/>
"""
            page = page.replace("<!-- PWA -->", seo_head + "  <!-- PWA -->", 1)
        page = re.sub(r'<meta name="keywords"[^>]*>', f'<meta name="keywords" id="pageKeywords" content="{esc(keywords)}"/>', page, count=1)
        page = re.sub(r'<link rel="canonical"[^>]*>', f'<link rel="canonical" id="pageCanonical" href="{canonical}"/>', page, count=1)
        for key,value in {"ogTitle":title,"ogDesc":desc,"ogUrl":canonical,"ogImage":image_url,"twTitle":title,"twDesc":desc,"twImage":image_url}.items():
            page = re.sub(rf'(<meta\b[^>]*\bid="{key}"[^>]*content=")[^"]*(")', lambda m,v=value:m.group(1)+esc(v)+m.group(2), page, count=1)
        product_schema = {"@type":"Product","name":name,"description":desc,"sku":p["id"],"category":category,"brand":{"@type":"Brand","name":"PT Samudera Pasifik Cemerlang"}}
        if image_exists: product_schema["image"] = [image_url]
        schema = {"@context":"https://schema.org","@graph":[product_schema,{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":f"{DOMAIN}/{site}/"},{"@type":"ListItem","position":2,"name":"Shop","item":f"{DOMAIN}/{site}/shop.html"},{"@type":"ListItem","position":3,"name":name,"item":canonical}]}]}
        page = page.replace("<!-- PWA -->", '<script type="application/ld+json">'+json.dumps(schema,ensure_ascii=False,separators=(",",":"))+'</script>\n  <!-- PWA -->', 1)
        page = re.sub(r'<div class="product-detail-layout" id="productDetailLayout">.*?</div>\s*(?=<!-- Detail Tabs -->)', '<div class="product-detail-layout" id="productDetailLayout">'+layout+'\n  </div>\n\n  ', page, count=1, flags=re.S)
        page = page.replace('<div class="detail-tabs" id="detailTabs" style="display:none;">','<div class="detail-tabs" id="detailTabs" style="display:block;">')
        page = re.sub(r'<p id="tabDescText"></p>', f'<p id="tabDescText" data-desc-en="{esc(desc_en)}" data-desc-id="{esc(desc_id)}">{esc(desc)}</p>', page, count=1)
        page = re.sub(r'<table class="specs-table" id="specsTable"><tbody></tbody></table>', f'<table class="specs-table" id="specsTable"><tbody>{spec_rows}</tbody></table>', page, count=1)
        # Product-specific related items from the same category, excluding the current item.
        related = [r for r in products if r.get("id") != p.get("id") and r.get("cat") == p.get("cat")][:3]
        related_cards = []
        for r in related:
            rslug = mapping[r["id"]]
            rname = esc(r.get("name") or "Marine Product")
            rimg = r.get("image") or ""
            rimg_ok = bool(rimg) and (site_dir / rimg).is_file()
            rvisual = f'<img src="{esc(rimg)}" alt="{rname}" loading="lazy" width="480" height="480">' if rimg_ok else '<span class="related-image-fallback" aria-hidden="true">📦</span>'
            rdesc = esc((r.get("short") or r.get("descEN") or "")[:115])
            related_cards.append(f'<article class="related-product-card"><a class="related-product-image" href="produk/{rslug}/">{rvisual}</a><div class="related-product-body"><span class="related-product-category">{esc(str(r.get("cat") or "").replace("-", " ").upper())}</span><h3><a href="produk/{rslug}/">{rname}</a></h3><p>{rdesc}</p><div class="related-product-footer"><span>Price on Application</span><a href="produk/{rslug}/" aria-label="View {rname}">View product <span aria-hidden="true">→</span></a></div></div></article>')
        related_html = "".join(related_cards) or '<p class="related-empty">Explore our product catalogue for more marine and industrial supplies.</p>'
        page = page.replace('<div class="products-grid" id="relatedGrid" style="margin-top:var(--space-xl);"></div>', f'<div class="related-products-grid" id="relatedGrid">{related_html}</div>')
        trust_html = """<div class="product-service-points" aria-label="Product enquiry support">
          <div><span class="service-point-icon">✓</span><span><strong>Sales assistance</strong><small>Product details and quotations</small></span></div>
          <div><span class="service-point-icon">⌁</span><span><strong>Delivery coordination</strong><small>Support for ports and destinations</small></span></div>
          <div><span class="service-point-icon">↗</span><span><strong>Availability check</strong><small>Confirm stock with our team</small></span></div>
        </div>"""
        page = page.replace('<!-- Detail Tabs -->', trust_html + '\n\n  <!-- Detail Tabs -->', 1)
        page = page.replace('<body data-page="shop">', f'<body data-page="shop" data-product-id="{esc(p["id"])}">', 1)
        page = re.sub(r'<h1 class="page-hero-title" id="heroTitle">.*?</h1>', '<p class="page-hero-title" id="heroTitle">Product Detail</p>', page, count=1, flags=re.S)
        page = page.replace('<span id="breadcrumbName">Loading…</span>', f'<span id="breadcrumbName">{esc(name)}</span>')
        out = site_dir / "produk" / slug / "index.html"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(page, encoding="utf-8")
        urls.append(f"  <url><loc>{canonical}</loc><lastmod>{TODAY}</lastmod><changefreq>monthly</changefreq><priority>0.7</priority></url>")

    sitemap = site_dir / "sitemap.xml"
    sm = sitemap.read_text(encoding="utf-8")
    sm = re.sub(r'\s*<url>\s*<loc>'+re.escape(f"{DOMAIN}/{site}/produk/")+r'.*?</url>', "", sm, flags=re.S)
    sitemap.write_text(sm.replace("</urlset>", "\n"+"\n".join(urls)+"\n</urlset>"), encoding="utf-8")
    print(f"{site}: generated {len(products)} static product pages")
    return products, mapping

if __name__ == "__main__":
    generated = {}
    for site, cfg in SITES.items(): generated[site] = generate_site(site, cfg)
    root_sitemap = ROOT / "sitemap.xml"
    sm = root_sitemap.read_text(encoding="utf-8")
    sm = re.sub(r'\s*<url>\s*<loc>'+re.escape(DOMAIN)+r'/(?:batam|kendari)/produk/.*?</url>', "", sm, flags=re.S)
    all_urls = []
    for site, (products, mapping) in generated.items():
        all_urls.extend(f"  <url><loc>{DOMAIN}/{site}/produk/{mapping[p['id']]}/</loc><lastmod>{TODAY}</lastmod><changefreq>monthly</changefreq><priority>0.7</priority></url>" for p in products)
    root_sitemap.write_text(sm.replace("</urlset>", "\n"+"\n".join(all_urls)+"\n</urlset>"), encoding="utf-8")
