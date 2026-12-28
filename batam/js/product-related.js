/* SPC related product recommendations — relevance-based */
(function () {
  'use strict';

  function currentLanguage() {
    return window.getCurrentLang ? window.getCurrentLang() : 'en';
  }

  function productName(product, lang) {
    return lang === 'id'
      ? (product.nameID || product.name || product.nameEN || '')
      : (product.nameEN || product.name || product.nameID || '');
  }

  function productSlug(product) {
    return (typeof getProductSlug === 'function' ? getProductSlug(product) : '') ||
      product.slug || product.id;
  }

  function recommendationGroup(product) {
    const id = String(product.id || '').toLowerCase();
    const name = [
      product.name,
      product.nameEN,
      product.nameID,
      ...(product.tags || [])
    ].join(' ').toLowerCase();
    const cat = String(product.cat || '').toLowerCase();

    if (id === 'ff-smk-0203' || name.includes('smoke detector') || cat === 'fire-fighting-equipment') return 'fire';
    if (name.includes('filter') || (id.startsWith('tc-spareparts-04') && /043[3-9]|044[0-3]/.test(id))) return 'filter';
    if (cat === 'marine-vhf-radios' || /icom.*ic-m\d+|marine vhf radio/.test(name)) return 'marine-radio';
    if (id.includes('ic-v80') || cat === 'navigation-communication') return 'navigation';
    if (cat === 'personal-protective-equipment' || cat === 'safety-ppe' || /safety|protective|ppe|helmet|ear muff|earplug|wearpack/.test(name)) return 'safety';
    if (cat === 'marine-lights' || /navigation bulb|navigation lamp|spotlight|osram|lampu sorot/.test(name)) return 'lighting';

    return cat || 'general';
  }

  function productTags(product) {
    return (product.tags || []).map(function (tag) {
      return String(tag).toLowerCase();
    });
  }

  function isMarineRelevant(product) {
    const name = [
      product.name,
      product.nameEN,
      product.nameID,
      product.cat,
      ...(product.tags || [])
    ].join(' ').toLowerCase();

    return /marine|ship|vessel|boat|kapal|nautical|anchor|rope|navigation|zinc|anode/.test(name);
  }

  function categoryLabel(product) {
    return String(product.cat || 'marine-products')
      .replace(/-/g, ' ')
      .toUpperCase();
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (char) {
      return ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      })[char];
    });
  }

  function imageMarkup(product, name) {
    if (product.image) {
      return '<img src="' + escapeHtml(product.image) +
        '" alt="' + escapeHtml(name) +
        '" loading="lazy" width="480" height="480" onerror="this.parentNode.innerHTML=\'<span class=&quot;related-image-placeholder&quot;>📦</span>\'">';
    }

    return '<span class="related-image-placeholder" role="img" aria-label="' +
      escapeHtml(name) + '">📦</span>';
  }

  function renderRelatedProducts() {
    const grid = document.getElementById('relatedGrid');
    const currentId = document.body && document.body.dataset.productId;
    const catalog = typeof PRODUCTS !== 'undefined' && Array.isArray(PRODUCTS)
      ? PRODUCTS
      : (window.PRODUCTS || []);

    if (!grid || !currentId || !Array.isArray(catalog)) return;

    const current = catalog.find(function (item) {
      return item && item.id === currentId;
    });

    if (!current) return;

    const all = catalog.filter(function (item) {
      return item && item.id && item.id !== currentId;
    });

    const group = recommendationGroup(current);
    const currentCategory = String(current.cat || '').toLowerCase();
    const currentTags = productTags(current);

    // Priority 1: same recommendation group.
    const sameGroup = all.filter(function (item) {
      return recommendationGroup(item) === group;
    });

    // Priority 2: same product category.
    const sameCategory = all.filter(function (item) {
      return String(item.cat || '').toLowerCase() === currentCategory;
    });

    // Priority 3: related marine products sharing relevant tags.
    const marineRelated = all.filter(function (item) {
      if (!isMarineRelevant(item)) return false;

      const tags = productTags(item);
      return currentTags.length === 0 ||
        tags.some(function (tag) {
          return currentTags.includes(tag);
        });
    });

    // Merge by priority and remove duplicates.
    const selected = [];
    const usedIds = new Set();

    [sameGroup, sameCategory, marineRelated].forEach(function (list) {
      list.forEach(function (item) {
        if (selected.length >= 3) return;
        if (usedIds.has(item.id)) return;

        usedIds.add(item.id);
        selected.push(item);
      });
    });

    const lang = currentLanguage();

    if (!selected.length) {
      grid.innerHTML = '<p class="related-empty">' +
        (lang === 'id'
          ? 'Produk terkait belum tersedia dalam kategori ini.'
          : 'Related products are not yet available in this category.') +
        '</p>';
      return;
    }

    grid.innerHTML = selected.map(function (item) {
      const name = productName(item, lang);
      const slug = productSlug(item);
      const href = 'produk/' + encodeURIComponent(slug) + '/';
      const description = lang === 'id'
        ? (item.descID || item.short || item.descEN || '')
        : (item.descEN || item.short || item.descID || '');

      return '<article class="related-product-card">' +
        '<a class="related-product-image" href="' + escapeHtml(href) + '">' +
        imageMarkup(item, name) +
        '</a>' +
        '<div class="related-product-body">' +
        '<span class="related-product-category">' +
        escapeHtml(categoryLabel(item)) +
        '</span>' +
        '<h3><a href="' + escapeHtml(href) + '">' +
        escapeHtml(name) +
        '</a></h3>' +
        '<p>' + escapeHtml(description) + '</p>' +
        '<div class="related-product-footer">' +
        '<span>' +
        (lang === 'id' ? 'Harga berdasarkan permintaan' : 'Price on Application') +
        '</span>' +
        '<a href="' + escapeHtml(href) + '">' +
        (lang === 'id' ? 'Lihat produk' : 'View product') +
        ' <span aria-hidden="true">→</span></a>' +
        '</div></div></article>';
    }).join('');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderRelatedProducts);
  } else {
    renderRelatedProducts();
  }

  document.addEventListener('langchange', renderRelatedProducts);
})();
