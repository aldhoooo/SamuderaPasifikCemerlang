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
      if (val !== el.dataset.i18n) el.textContent = val;
    });

    /* data-i18n-html → innerHTML (for text containing inner tags) */
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const val = T(el.dataset.i18nHtml);
      if (val !== el.dataset.i18nHtml) el.innerHTML = val;
    });

    /* data-i18n-placeholder → placeholder attribute */
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const val = T(el.dataset.i18nPlaceholder);
      if (val !== el.dataset.i18nPlaceholder) el.placeholder = val;
    });

    /* data-i18n-tooltip → data-tooltip attribute */
    document.querySelectorAll('[data-i18n-tooltip]').forEach(el => {
      const val = T(el.dataset.i18nTooltip);
      if (val !== el.dataset.i18nTooltip) el.dataset.tooltip = val;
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
    document.addEventListener('click', function (e) {
      const btn = e.target.closest('.lang-btn');
      if (btn && btn.dataset.lang) switchLang(btn.dataset.lang);
    });
  });
})();
