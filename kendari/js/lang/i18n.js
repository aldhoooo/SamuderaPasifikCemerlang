/* ============================================================
   PT SAMUDERA PASIFIK CEMERLANG — i18n Language Engine
   ============================================================ */
(function () {
  const STORAGE_KEY = 'spc_lang';

  /* In-memory fallback used whenever localStorage throws — e.g. when the
     file is opened directly (file:// origin), in private-browsing mode,
     or inside a sandboxed iframe. Without this guard, a thrown error here
     would stop this whole DOMContentLoaded callback before it reaches the
     line that registers the .lang-btn click listener below, silently
     breaking the language switcher. */
  let memoryLang = 'en';

  function getLang() {
    try {
      return localStorage.getItem(STORAGE_KEY) || memoryLang;
    } catch (e) {
      return memoryLang;
    }
  }
  function setLang(lang) {
    memoryLang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* storage unavailable — keep the in-memory value only */
    }
    document.documentElement.lang = lang === 'id' ? 'id' : 'en';
  }

  /* Exposed so other scripts (e.g. products.js) can read the active
     language the same safe way, staying in sync with the switcher. */
  window.getCurrentLang = getLang;

  /* Translate key → string (falls back to EN, then to key itself) */
  function T(key) {
    const dict = getLang() === 'id' ? window.LANG_ID : window.LANG_EN;
    if (dict && dict[key] !== undefined) return dict[key];
    if (window.LANG_EN && window.LANG_EN[key] !== undefined) return window.LANG_EN[key];
    return key;
  }
  window.T = T;

  /* Apply all data-i18n* attributes currently in the DOM */
  function applyLang() {
    const lang = getLang();

    /* Sync active state on all lang buttons */
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    /* data-i18n → textContent */
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const val = T(el.dataset.i18n);
      if (el.textContent !== val) el.textContent = val;
    });

    /* data-i18n-html → innerHTML (for text containing inner tags) */
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const val = T(el.dataset.i18nHtml);
      if (el.dataset.i18nApplied !== val) { el.innerHTML = val; el.dataset.i18nApplied = val; }
    });

    /* data-i18n-placeholder → placeholder attribute */
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const val = T(el.dataset.i18nPlaceholder);
      if (val !== el.dataset.i18nPlaceholder) el.placeholder = val;
    });

    /* data-i18n-tooltip → data-tooltip attribute */
    document.querySelectorAll('[data-i18n-tooltip]').forEach(el => {
      el.dataset.tooltip = T(el.dataset.i18nTooltip);
    });

    /* Accessible labels and native browser tooltips */
    document.querySelectorAll('[data-i18n-aria-label]').forEach(el => { el.setAttribute('aria-label', T(el.dataset.i18nAriaLabel)); });
    document.querySelectorAll('[data-i18n-title]').forEach(el => { el.setAttribute('title', T(el.dataset.i18nTitle)); });

    /* Product detail names and headings use the same bilingual catalog values. */
    document.querySelectorAll('#breadcrumbName[data-name-en][data-name-id], .detail-title[data-name-en][data-name-id]').forEach(el => {
      const value = lang === 'id' ? el.dataset.nameId : el.dataset.nameEn;
      if (value && el.textContent !== value) el.textContent = value;
    });
    const detailTitle = document.querySelector('.detail-title[data-name-en][data-name-id]');
    const cartProduct = document.getElementById('addToCartWrapper');
    if (detailTitle && cartProduct) {
      cartProduct.dataset.name = lang === 'id' ? detailTitle.dataset.nameId : detailTitle.dataset.nameEn;
    }

    /* Product cards are partly generated from the product catalog. */
    document.querySelectorAll('#relatedGrid .related-product-card').forEach(card => {
      const link = card.querySelector('.related-product-image[href], h3 a[href]');
      const match = link && link.getAttribute('href').match(/produk\/([^/]+)/);
      const product = match && typeof window.getProductBySlug === 'function' ? window.getProductBySlug(match[1]) : null;
      if (!product) return;
      const name = lang === 'id' ? (product.nameID || product.name) : (product.nameEN || product.name);
      const title = card.querySelector('h3 a');
      if (title && name && title.textContent !== name) title.textContent = name;
      const desc = card.querySelector('.related-product-body p');
      const description = lang === 'id' ? product.descID : product.descEN;
      if (desc && description && desc.textContent !== description) desc.textContent = description;
      const view = card.querySelector('.related-product-footer a');
      if (view) { const label = T('product.view_product') + ' '; if (view.firstChild && view.firstChild.textContent !== label) view.firstChild.textContent = label; const aria = T('product.view_product') + ' ' + (name || ''); if (view.getAttribute('aria-label') !== aria) view.setAttribute('aria-label', aria); }
    });

    /* Notify page-level scripts (e.g. hero slide actions) */
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  }
  window.applyLang = applyLang;

  function switchLang(lang) {
    setLang(lang);
    applyLang();
  }
  window.switchLang = switchLang;

  /* Wire up click handler via event delegation (works for injected buttons) */
  document.addEventListener('DOMContentLoaded', function () {
    setLang(getLang()); /* ensure html[lang] attr is correct on load */
    applyLang();
    /* Translate elements inserted later by page scripts without observing text-node edits. */
    if (window.MutationObserver) {
      const observer = new MutationObserver(records => {
        const hasAddedElements = records.some(record =>
          Array.from(record.addedNodes).some(node => node.nodeType === 1)
        );
        if (!hasAddedElements) return;
        // Disconnect while translating: do not observe the DOM writes made by applyLang itself.
        observer.disconnect();
        applyLang();
        observer.observe(document.body, { childList: true, subtree: true });
      });
      observer.observe(document.body, { childList: true, subtree: true });
    }
    document.addEventListener('click', function (e) {
      const btn = e.target.closest('.lang-btn');
      if (btn && btn.dataset.lang) switchLang(btn.dataset.lang);
    });
  });
})();
