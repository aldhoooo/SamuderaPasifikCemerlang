/* ============================================================
   PT SAMUDERA PASIFIK CEMERLANG — Main Application JS
   ============================================================ */

/* ── Cart State ───────────────────────────────────────────── */
const cart = {
  items: [],
  add(product) {
    const ex = this.items.find(i => i.id === product.id);
    if (ex) { ex.qty += (product.qty || 1); } else { this.items.push({ ...product, qty: product.qty || 1 }); }
    this.save(); CartUI.render(); CartUI.updateBadge();
  },
  remove(id) { this.items = this.items.filter(i => i.id !== id); this.save(); CartUI.render(); CartUI.updateBadge(); },
  updateQty(id, delta) {
    const item = this.items.find(i => i.id === id);
    if (!item) return;
    item.qty = Math.max(1, item.qty + delta);
    this.save(); CartUI.render(); CartUI.updateBadge();
  },
  total() { return this.items.reduce((s, i) => i.price === 'POA' ? s : s + parseFloat(i.price) * i.qty, 0); },
  count() { return this.items.reduce((s, i) => s + i.qty, 0); },
  save()   { try { localStorage.setItem('stm_cart_v2', JSON.stringify(this.items)); } catch(e) {} },
  load()   { try { const d = localStorage.getItem('stm_cart_v2'); if (d) this.items = JSON.parse(d); } catch(e) {} },
  buildWAMessage(phone) {
    const WA = phone || '6282186846488';
    let msg = '🛒 *Order Inquiry — PT Samudera Pasifik Cemerlang*\n\n';
    msg += 'Hello! I would like to inquire about the following products:\n\n';
    this.items.forEach((item, i) => {
      msg += `${i+1}. *${item.name}*\n   Qty: ${item.qty}\n`;
      if (item.specification) msg += `   Specification / Variant: ${item.specification}\n`;
      if (item.price !== 'POA') msg += `   Unit Price: AED ${parseFloat(item.price).toFixed(2)}\n   Subtotal: AED ${(parseFloat(item.price)*item.qty).toFixed(2)}\n`;
      else msg += `   Price: Price on Application\n`;
      msg += '\n';
    });
    const t = this.total();
    if (t > 0) msg += `*Estimated Total: AED ${t.toFixed(2)}*\n_(excluding POA items, taxes & shipping)_\n\n`;
    msg += 'Please confirm availability and pricing. Thank you!';
    return `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
  }
};

/* ── Cart UI ──────────────────────────────────────────────── */
const CartUI = {
  get sidebar()  { return document.getElementById('cartSidebar'); },
  get overlay()  { return document.getElementById('cartOverlay'); },
  get bodyEl()   { return document.getElementById('cartBody'); },
  get badgeEl()  { return document.querySelector('.cart-badge'); },

  init() {
    document.addEventListener('click', e => {
      if (e.target.closest('#cartToggleBtn')) this.open();
      if (e.target.closest('.cart-close'))    this.close();
      if (e.target.closest('#cartOverlay'))   this.close();
      if (e.target.closest('#waOrderBtn'))    this.toggleWaMenu(e);
    });
    this.initWaMenu();
    this.render(); this.updateBadge();
  },

  open()  { this.sidebar?.classList.add('open'); this.overlay?.classList.add('open'); document.body.style.overflow = 'hidden'; },
  close() { this.sidebar?.classList.remove('open'); this.overlay?.classList.remove('open'); document.body.style.overflow = ''; document.getElementById('cartWaMenu')?.classList.remove('open'); },

  updateBadge() {
    const n = cart.count();
    if (this.badgeEl) { this.badgeEl.textContent = n; this.badgeEl.style.display = n > 0 ? 'flex' : 'none'; }
    const el = document.getElementById('cartSubtotal');
    if (el) { const t = cart.total(); el.textContent = t > 0 ? `AED ${t.toFixed(2)}` : 'POA / Contact Us'; }
  },

  render() {
    const el = this.bodyEl; if (!el) return;
    if (!cart.items.length) {
      el.innerHTML = `<div class="cart-empty"><i class="fas fa-shopping-cart"></i><p>${window.T ? T('product.cart_empty') : 'Your inquiry list is empty.<br>Add products to send a WhatsApp inquiry.'}</p></div>`;
      return;
    }
    let html = '<div class="cart-items">';
    cart.items.forEach(item => {
      const pDisplay = item.price === 'POA'
        ? `<span class="cart-item-price poa">${window.T ? T('product.cart_poa') : 'Price on Application'}</span>`
        : `<span class="cart-item-price">AED ${(parseFloat(item.price)*item.qty).toFixed(2)}</span>`;
      html += `<div class="cart-item" data-id="${item.id}">
        <div class="cart-item-img">${item.emoji||'📦'}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          ${item.specification ? '<div class="cart-item-spec">Specification: ' + item.specification + '</div>' : ''}
          ${pDisplay}
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="cart.updateQty('${item.id}',-1)">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="cart.updateQty('${item.id}',1)">+</button>
          </div>
        </div>
        <button class="cart-item-remove" onclick="cart.remove('${item.id}')" title="Remove"><i class="fas fa-times"></i></button>
      </div>`;
    });
    el.innerHTML = html + '</div>';
    this.updateBadge();
  },

  toggleWaMenu(e) {
    if (!cart.items.length) { showToast(window.T ? T('product.empty_inquiry') : 'Your inquiry list is empty!', 'error'); return; }
    e.stopPropagation();
    document.getElementById('cartWaMenu')?.classList.toggle('open');
  },

  initWaMenu() {
    const menu = document.getElementById('cartWaMenu');
    if (!menu) return;

    menu.querySelectorAll('.wa-float-menu-item').forEach(item => {
      item.addEventListener('click', e => {
        e.preventDefault();
        this.sendWA(item.dataset.wa);
        menu.classList.remove('open');
      });
    });

    // Close when clicking outside the popup (but not on the trigger button)
    document.addEventListener('click', e => {
      if (!menu.contains(e.target) && !e.target.closest('#waOrderBtn')) menu.classList.remove('open');
    });

    // Close on Escape
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') menu.classList.remove('open');
    });
  },

  sendWA(phone) {
    if (!cart.items.length) { showToast(window.T ? T('product.empty_inquiry') : 'Your inquiry list is empty!', 'error'); return; }
    const message = cart.buildWAMessage(phone).split('?text=')[1] || '';
    const decodedMessage = message ? decodeURIComponent(message.replace(/\+/g, '%20')) : '';
    WhatsAppLead.open({ phone: phone || (typeof SITE !== 'undefined' ? SITE.phoneWA : ''), message: decodedMessage, source: 'cart' });
  }
};

/* ── WhatsApp Lead Form ───────────────────────────────────── */
const WhatsAppLead = {
  pending: null,
  init() {
    if (this._initialized) return;
    this._initialized = true;
    const overlay = document.getElementById('spcLeadOverlay');
    const form = document.getElementById('spcLeadForm');
    const close = () => this.close();
    document.getElementById('spcLeadClose')?.addEventListener('click', close);
    overlay?.addEventListener('click', e => { if (e.target === overlay) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && overlay?.classList.contains('open')) close(); });
    form?.addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('spcLeadName')?.value.trim() || '';
      const company = document.getElementById('spcLeadCompany')?.value.trim() || '';
      const requirement = document.getElementById('spcLeadRequirement')?.value.trim() || '';
      if (!name || !company || !requirement) { form.reportValidity(); return; }
      const pending = this.pending || {};
      const lang = window.getCurrentLang?.() || 'en';
      const labels = lang === 'id'
        ? { greeting: 'Halo PT Samudera Pasifik Cemerlang,', name: 'Nama', company: 'Perusahaan', requirement: 'Kebutuhan / Pertanyaan', source: 'Sumber' }
        : { greeting: 'Hello PT Samudera Pasifik Cemerlang,', name: 'Name', company: 'Company', requirement: 'Inquiry / Requirement', source: 'Source' };
      let message = `${labels.greeting}\n\n${labels.name}: ${name}\n${labels.company}: ${company}\n${labels.requirement}: ${requirement}`;
      if (pending.message) message += `\n\n${pending.message}`;
      const phone = String(pending.phone || '').replace(/\D/g, '');
      if (!phone) { showToast('WhatsApp destination is not configured.', 'error'); return; }
      const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
      this.close();
      window.open(url, '_blank', 'noopener,noreferrer');
      if (typeof pending.onComplete === 'function') pending.onComplete();
    });
    // Capture all ordinary WhatsApp links before page-specific handlers can bypass the form.
    document.addEventListener('click', e => {
      const anchor = e.target.closest?.('a[href]');
      if (!anchor) return;
      const href = anchor.getAttribute('href') || '';
      if (!/(?:wa\.me\/|api\.whatsapp\.com\/)/i.test(href)) return;
      const parsed = anchor.href;
      let phone = '';
      try {
        const u = new URL(parsed);
        phone = u.hostname.toLowerCase() === 'api.whatsapp.com'
          ? (u.searchParams.get('phone') || '')
          : (u.pathname.split('/').filter(Boolean).pop() || '');
      } catch (_) {}
      phone = phone.replace(/\D/g, '');
      // Ignore share links and any WhatsApp URL without a valid destination number.
      if (!phone) return;
      let message = '';
      try { const u = new URL(parsed); message = u.searchParams.get('text') || ''; } catch (_) {}
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      this.open({ phone, message, source: anchor.id || anchor.className || 'link' });
    }, true);
  },
  open(options = {}) {
    const overlay = document.getElementById('spcLeadOverlay');
    if (!overlay) { showToast('Inquiry form is unavailable. Please refresh the page.', 'error'); return; }
    this.pending = { phone: options.phone || '', message: options.message || '', source: options.source || 'website', onComplete: options.onComplete || null };
    const nameInput = document.getElementById('spcLeadName');
    const companyInput = document.getElementById('spcLeadCompany');
    const requirement = document.getElementById('spcLeadRequirement');
    if (!overlay.classList.contains('open')) {
      if (nameInput) nameInput.value = options.prefill?.name || '';
      if (companyInput) companyInput.value = options.prefill?.company || '';
      if (requirement) requirement.value = options.prefill?.requirement || '';
    }
    overlay.classList.add('open'); overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('spc-lead-open');
    window.setTimeout(() => document.getElementById('spcLeadName')?.focus(), 80);
  },
  close() {
    const overlay = document.getElementById('spcLeadOverlay');
    overlay?.classList.remove('open'); overlay?.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('spc-lead-open');
  }
};

/* ── Toast ────────────────────────────────────────────────── */
function showToast(msg, type = 'success') {
  let t = document.querySelector('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
  t.innerHTML = `<i class="fas fa-${type==='success'?'check-circle':'exclamation-circle'}"></i> ${msg}`;
  t.className = `toast ${type}`;
  void t.offsetWidth;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3200);
}

/* ── Add to Cart ──────────────────────────────────────────── */
function addToCart(el) {
  const card = el.closest ? el.closest('[data-id]') : el;
  const product = {
    id:    card.dataset.id + (card.dataset.specification ? '::' + card.dataset.specification : ''),
    name:  card.dataset.name,
    price: card.dataset.price,
    emoji: card.dataset.emoji || '📦',
    qty:   parseInt(card.dataset.qty || '1'),
    specification: card.dataset.specification || '',
  };
  cart.add(product);

  // Visual feedback
  const btn = el.classList.contains('add-to-cart-btn') ? el : card.querySelector('.add-to-cart-btn');
  if (btn) {
    const orig = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i> ' + (window.T ? T('product.inquiry_added') : 'Added!');
    btn.classList.add('in-cart'); btn.disabled = true;
    setTimeout(() => { btn.innerHTML = orig; btn.classList.remove('in-cart'); btn.disabled = false; }, 2000);
  }
  showToast(`${product.name.substring(0, 40)}… ${window.T ? T('product.added_to_inquiry') : 'added to inquiry'}`);
  CartUI.open();
}

/* ── Hero Slider ──────────────────────────────────────────── */
class HeroSlider {
  constructor() {
    this.slides   = [...document.querySelectorAll('.hero-slide')];
    this.dots     = [...document.querySelectorAll('.hero-dot')];
    this.current  = 0;
    this.timer    = null;
  }
  init() {
    if (!this.slides.length) return;
    // Guard: the home page has its own inline IIFE slider — skip to avoid
    // two independent timers fighting over .hero-dot active state.
    if (document.body.dataset.page === 'home') return;
    this.show(0); this.start();
    document.querySelector('.hero-prev')?.addEventListener('click', () => { this.prev(); this.reset(); });
    document.querySelector('.hero-next')?.addEventListener('click', () => { this.next(); this.reset(); });
    this.dots.forEach((d, i) => d.addEventListener('click', () => { this.show(i); this.reset(); }));
  }
  show(i) {
    this.slides.forEach((s, j) => { s.classList.toggle('active',j===i); });
    this.dots.forEach((d, j) => d.classList.toggle('active', j===i));
    this.current = i;
  }
  next() { this.show((this.current+1) % this.slides.length); }
  prev() { this.show((this.current-1+this.slides.length) % this.slides.length); }
  start() { this.timer = setInterval(()=>this.next(), 5500); }
  reset() { clearInterval(this.timer); this.start(); }
}

/* ── Scroll Reveal ────────────────────────────────────────── */
function initReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

/* ── Counters ─────────────────────────────────────────────── */
function initCounters() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, end = parseInt(el.dataset.count), suffix = el.dataset.suffix||'', dur = 1800, t0 = performance.now();
      const step = now => {
        const p = Math.min((now-t0)/dur, 1);
        el.textContent = Math.round((1-Math.pow(1-p,3))*end) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-count]').forEach(el => obs.observe(el));
}

/* ── Scroll Top ───────────────────────────────────────────── */
function initScrollTop() {
  const btn = document.getElementById('scrollTopBtn'); if (!btn) return;
  window.addEventListener('scroll', () => btn.classList.toggle('visible', window.scrollY > 400), { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ── Mobile Nav ───────────────────────────────────────────── */
function initMobileNav() {
  const ham = document.querySelector('.hamburger');
  const nav = document.getElementById('mobileNav');
  const ov  = document.getElementById('mobileNavOverlay');
  const cl  = document.getElementById('mobileNavClose');
  if (!ham) return;
  const open  = () => { nav?.classList.add('open'); ov?.classList.add('open'); document.body.style.overflow = 'hidden'; };
  const close = () => { nav?.classList.remove('open'); ov?.classList.remove('open'); document.body.style.overflow = ''; };
  ham.addEventListener('click', open);
  cl?.addEventListener('click', close);
  ov?.addEventListener('click', close);
}

/* ── Sticky Header ────────────────────────────────────────── */
function initSticky() {
  const h = document.querySelector('.header'); if (!h) return;
  window.addEventListener('scroll', () => {
    h.style.boxShadow = window.scrollY > 80 ? '0 4px 24px rgba(10,45,110,.18)' : '0 2px 12px rgba(10,45,110,.10)';
  }, { passive: true });
}

/* ── Search (homepage) ────────────────────────────────────── */
function initSearch() {
  const run = (val) => {
    const q = String(val || '').trim();
    if (!q) return;
    // Always search the full catalogue so every product, not only homepage featured cards, is discoverable.
    const target = new URL('shop.html', document.baseURI);
    target.searchParams.set('q', q);
    window.location.href = target.href;
  };
  const bind = (inputId, buttonId) => {
    const input = document.getElementById(inputId);
    const button = document.getElementById(buttonId);
    if (!input || input.dataset.searchBound === 'true') return;
    input.dataset.searchBound = 'true';
    button?.addEventListener('click', () => run(input.value));
    input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); run(input.value); } });
  };
  bind('searchInput', 'searchBtn');
  bind('mobileSearchInput', 'mobileSearchBtn');
}

/* ── Product Filter (homepage tabs) ───────────────────────── */
function initProductTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      filterProducts(btn.dataset.filter);
    });
  });
}

function filterProducts(cat, query) {
  document.querySelectorAll('.product-card').forEach(card => {
    const c = card.dataset.category || '';
    const n = (card.dataset.name || '').toLowerCase();
    let show = true;
    if (cat && cat !== 'all') show = c === cat;
    if (query) show = n.includes(query) || c.includes(query);
    card.style.display = show ? 'flex' : 'none';
  });
}

/* ── Detail Page Tabs ─────────────────────────────────────── */
function initDetailTabs() {
  document.querySelectorAll('.tab-nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      document.querySelectorAll('.tab-nav-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(target)?.classList.add('active');
    });
  });
}

/* ── Detail Page Qty ─────────────────────────────────────── */
function initDetailQty() {
  const inp = document.getElementById('detailQty'); if (!inp) return;
  document.getElementById('qtyMinus')?.addEventListener('click', () => { inp.value = Math.max(1, +inp.value - 1); });
  document.getElementById('qtyPlus')?.addEventListener('click', () => { inp.value = +inp.value + 1; });
}

/* ── FAQ Accordion ────────────────────────────────────────── */
function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const open = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!open) item.classList.add('open');
    });
  });
}

/* ── WA Float ─────────────────────────────────────────────── */
function initWAFloat() {
  const btn  = document.querySelector('.wa-float'); if (!btn) return;
  const menu = document.getElementById('waFloatMenu');
  const wrap = document.getElementById('waFloatWrap');
  if (!menu || !wrap) return;

  btn.addEventListener('click', e => {
    e.preventDefault();
    e.stopPropagation();
    menu.classList.toggle('open');
  });

  // Close when clicking outside the widget
  document.addEventListener('click', e => {
    if (!wrap.contains(e.target)) menu.classList.remove('open');
  });

  // Close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') menu.classList.remove('open');
  });

  // Close after picking a WA option
  menu.querySelectorAll('.wa-float-menu-item').forEach(item => {
    item.addEventListener('click', () => menu.classList.remove('open'));
  });
}

/* ── CTA WhatsApp (Beranda & About) ──────────────────────── */
function initCtaWA() {
  const ids  = ['ctaWaBtn', 'ctaWaBtnAbout', 'ctaWaBtnShop', 'ctaWaBtnShopStrip', 'ctaWaBtnBlogWidget', 'ctaWaBtnBlogCta'];
  const menu = document.getElementById('waFloatMenu');
  const wrap = document.getElementById('waFloatWrap');
  if (!menu || !wrap) return;

  ids.forEach(id => {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      menu.classList.add('open');
    });
  });
}

/* ── Bootstrap ────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  cart.load();

  // Inject shared components if mount points exist
  if (typeof injectComponents === 'function') {
    const page = document.body.dataset.page || 'home';
    injectComponents(page);
    // Re-init things that depend on injected DOM
    setTimeout(() => {
      CartUI.init();
      initMobileNav();
      initSearch();
      initSticky();
    }, 0);
  } else {
    CartUI.init();
    initMobileNav();
    initSearch();
    initSticky();
  }

  new HeroSlider().init();
  initReveal();
  initCounters();
  initScrollTop();
  initProductTabs();
  initDetailTabs();
  initDetailQty();
  initFAQ();
  initWAFloat();
  initCtaWA();
  WhatsAppLead.init();
});

/* ── Additional: Shop Sidebar Mobile Toggle ───────────────── */
function initShopSidebarToggle() {
  const toggle = document.getElementById('shopSidebarToggle');
  const sidebar = document.querySelector('.shop-sidebar');
  const closeBtn = document.getElementById('shopSidebarClose');
  if (!toggle || !sidebar) return;

  toggle.addEventListener('click', () => {
    sidebar.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
  closeBtn?.addEventListener('click', () => {
    sidebar.classList.remove('open');
    document.body.style.overflow = '';
  });
  // Close on outside click
  sidebar.addEventListener('click', e => {
    if (e.target === sidebar) {
      sidebar.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

/* ── FAQ Accordion ────────────────────────────────────────── */
function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      // Close all
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      // Open clicked (if it was closed)
      if (!isOpen) item.classList.add('open');
    });
  });
  // Open first FAQ by default if on contact page
  const firstFaq = document.querySelector('.faq-item');
  if (firstFaq && document.body.dataset.page === 'contact') {
    firstFaq.classList.add('open');
  }
}

/* ── Product gallery thumbs ───────────────────────────────── */
function initProductGallery() {
  document.querySelectorAll('.product-thumb').forEach((thumb, i) => {
    thumb.addEventListener('click', () => {
      document.querySelectorAll('.product-thumb').forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
    });
  });
}

/* ── Lazy-reveal newly injected products ──────────────────── */
function initReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
  document.querySelectorAll('.reveal:not(.visible)').forEach(el => obs.observe(el));
}

/* ── Back-to-page navigation helper ──────────────────────── */
function initBackNavigation() {
  document.querySelectorAll('[data-back]').forEach(btn => {
    btn.addEventListener('click', () => history.back());
  });
}

/* ── Add missing inits to DOMContentLoaded ────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // These run after the primary init block
  setTimeout(() => {
    initShopSidebarToggle();
    initProductGallery();
    initBackNavigation();
    // Re-run reveal for any dynamically added content
    initReveal();
  }, 200);
});

/* ── Auto-slide carousel: geser 1 kartu per interval, infinite loop ── */
function initFeaturedCarousel(trackId, intervalMs) {
  const track = document.getElementById(trackId);
  if (!track || track.dataset.carouselInitialized === 'true') return;
  const originalCards = Array.from(track.children);
  if (!originalCards.length) return;
  track.dataset.carouselInitialized = 'true';

  // Gandakan semua kartu di belakang supaya transisi terlihat menyambung (infinite loop)
  originalCards.forEach(card => {
    const clone = card.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    clone.classList.add('visible');
    track.appendChild(clone);
  });

  const total = originalCards.length;
  let index = 0;
  let timer = null;

  function cardStep() {
    const first = track.children[0];
    if (!first) return 0;
    const trackStyle = getComputedStyle(track);
    const gap = parseFloat(trackStyle.columnGap || trackStyle.gap) || 0;
    return first.getBoundingClientRect().width + gap;
  }

  function goTo(i, animate) {
    track.style.transition = animate ? '' : 'none';
    track.style.transform = `translateX(-${cardStep() * i}px)`;
    if (!animate) {
      void track.offsetHeight;
      track.style.transition = '';
    }
  }

  function next() {
    index += 1;
    goTo(index, true);
    if (index >= total) {
      window.setTimeout(() => {
        index = 0;
        goTo(index, false);
      }, 650);
    }
  }

  function start() {
    stop();
    timer = window.setInterval(next, intervalMs);
  }

  function stop() {
    if (timer) {
      window.clearInterval(timer);
      timer = null;
    }
  }

  start();

  // Jeda otomatis saat kartu di-hover (desktop) supaya nyaman dilihat
  track.addEventListener('mouseenter', stop);
  track.addEventListener('mouseleave', start);

  // Hitung ulang posisi saat ukuran layar berubah (lebar kartu per breakpoint beda)
  window.addEventListener('resize', () => goTo(index, false));

  // Jeda saat tab tidak aktif, hemat resource
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else start();
  });
}

function featuredCardHtml(p) {
  const lang = window.getCurrentLang ? window.getCurrentLang() : 'en';
  const productName = lang === 'id' ? (p.nameID || p.name) : (p.nameEN || p.name);
  const quickLabel = window.T ? T('shop.quick_view') : 'Quick View';
  const addLabel = window.T ? T('shop.add') : 'Add';
  const inquiryLabel = window.T ? T('shop.add_inquiry') : 'Add to Inquiry';
  const badgeHtml = p.badge
    ? `<div class="product-badges"><span class="badge badge-${p.badge}">${p.badgeLabel}</span></div>`
    : '';
  const priceHtml = p.price === 'POA'
    ? `<span class="price-poa">${window.T ? T('product.cart_poa') : 'Price on Application'}</span>`
    : `<span class="price-current">AED ${parseFloat(p.price).toFixed(2)}</span>${p.oldPrice ? `<span class="price-old">AED ${parseFloat(p.oldPrice).toFixed(2)}</span>` : ''}`;

  return `
    <div class="product-card reveal"
         data-id="${p.id}"
         data-name="${productName.replace(/"/g, '&quot;')}"
         data-price="${p.price}"
         data-category="${p.cat}"
         data-emoji="${String(p.emoji || '').replace(/"/g, '&quot;')}">
      ${badgeHtml}
      <div class="product-img-wrap">
        <div class="product-img-placeholder">${p.emoji || ''}</div>
        <div class="product-actions-overlay">
          <button class="overlay-btn btn-primary" onclick="openFeaturedQuickView('${p.id}')">${quickLabel}</button>
        </div>
      </div>
      <div class="product-body">
        <div class="product-category-tag">${((window.T && T('category.' + p.cat) !== 'category.' + p.cat) ? T('category.' + p.cat) : String(p.cat || '')).toUpperCase()}</div>
        <a href="produk/${getProductSlug(p)}/"><h3 class="product-name">${productName}</h3></a>
        <p class="product-desc">${getLocalizedDesc(p)}</p>
        <div class="product-footer">
          <div class="price-wrap">${priceHtml}</div>
          <button class="add-to-cart-btn" onclick="addToCart(this.closest('.product-card'))"><i class="fas fa-plus"></i> ${addLabel}</button>
        </div>
      </div>
    </div>`;
}

/* IDs dari coding baru + fallback ke database Batam yang tersedia saat ini. */
const FEATURED_ID_FALLBACKS = {
  d1407:  'tc-anchor-0408',
  d1420:  'rop-mor-0201',
  d75001: 'mrn-equ-0102',
  d1401:  'tc-anchor-0409',
  d1422:  'lft-wre-0101',
  d1409:  'tc-anchor-0415',
  s1101:  'tc-lse-0402',
  d1406:  'tc-anchor-0411',

  d1404:  'tc-anchor-0414',
  d1405:  'tc-anchor-0410',
  '0021': 'tc-spareparts-0427',
  e0103:  'tc-welding-0417',
  s1253:  'sft-sos-0101',
  s1254:  'mrn-oil-0101',
  n1542:  'nav-com-0101',
  n1502:  'sft-sos-0102'
};

function findFeaturedProduct(id) {
  return PRODUCTS.find(p => p.id === id)
    || PRODUCTS.find(p => p.id === FEATURED_ID_FALLBACKS[id])
    || null;
}


/* ── Homepage product quick view ───────────────────────── */
function openFeaturedQuickView(productId) {
  const p = findFeaturedProduct(productId);
  if (!p) return;
  const lang = window.getCurrentLang ? window.getCurrentLang() : 'en';
  const name = lang === 'id' ? (p.nameID || p.name) : (p.nameEN || p.name);
  const desc = lang === 'id' ? (p.descID || p.short || '') : (p.descEN || p.short || p.descID || '');
  const modal = document.getElementById('featuredQuickView');
  if (!modal) return;
  const imageWrap = modal.querySelector('[data-qv-image]');
  imageWrap.replaceChildren();
  if (p.image) {
    const img = document.createElement('img');
    img.src = p.image;
    img.alt = name;
    img.loading = 'eager';
    img.onerror = function () { imageWrap.textContent = 'SPC'; };
    imageWrap.appendChild(img);
  } else {
    imageWrap.textContent = 'SPC';
  }
  modal.querySelector('[data-qv-name]').textContent = name;
  const categoryKey = 'category.' + (p.cat || '').replace(/-/g, '_');
  const translatedCategory = window.T ? T(categoryKey) : '';
  modal.querySelector('[data-qv-category]').textContent = (translatedCategory && translatedCategory !== categoryKey ? translatedCategory : (p.cat || '').replace(/-/g, ' ')).toUpperCase();
  modal.querySelector('[data-qv-desc]').textContent = desc;
  const priceLabel = modal.querySelector('[data-qv-price-label]');
  if (priceLabel) priceLabel.textContent = (lang === 'id' ? 'Harga berdasarkan permintaan' : 'Price upon request');
  modal.querySelector('[data-qv-details]').href = 'produk/' + getProductSlug(p) + '/';
  modal.querySelector('[data-qv-add]').onclick = () => {
    const card = document.querySelector('.product-card[data-id="' + productId + '"]');
    if (card) addToCart(card);
    closeFeaturedQuickView();
  };
  modal.hidden = false;
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('quick-view-open');
  const closeButton = modal.querySelector('.featured-qv-close');
  if (closeButton) closeButton.focus();
}
function closeFeaturedQuickView() {
  const modal = document.getElementById('featuredQuickView');
  if (!modal) return;
  modal.hidden = true;
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('quick-view-open');
}

/* ── Render featured grid (index.html) ──────────────────── */
function renderFeatured() {
  const grid1 = document.getElementById('featured-grid-1');
  const grid2 = document.getElementById('featured-grid-2');
  if (!grid1 || !grid2 || typeof PRODUCTS === 'undefined') return;

  // ── Daftar produk manual untuk Grid 1 (8 produk) ──────────
  const grid1Ids = [
    'mrn-equ-0103',                 // Zinc Anode
    'spc-wearpack-reflective',      // Safety Wearpack
    'spc-icom-ic-m36-vhf-radio',    // Icom IC-M36 Marine VHF Radio
    'spc-ship-logbook',             // Ship Logbook Deck & Engine
    'rop-mor-0201',                 // PP Rope Monofilament
    'd1407', 'd75001', 'd1401'      // Other featured marine products
  ];

  // ── Daftar produk manual untuk Grid 2 (8 produk) ──────────
  const grid2Ids = [
    'd1404',   // Omega Shackle - Segel Omega
    'd1405',   // Swivel Piece - Kili-Kili Rantai Jangkar
    '0021',    // Pertamina Oil
    'e0103',   // Welding Electrode - Kawat Las
    's1253',   // Smoke Signal MOB – Sinyal Asap MOB
    's1254',   // Lubricants
    'n1542',   // EPIRB
    'n1502'    // GPS Navigator
  ];

  const featuredGrid1 = grid1Ids.map(findFeaturedProduct).filter(Boolean);
  const featuredGrid2 = grid2Ids.map(findFeaturedProduct).filter(Boolean);

  grid1.innerHTML = featuredGrid1.map(featuredCardHtml).join('');
  grid2.innerHTML = featuredGrid2.map(featuredCardHtml).join('');

  [grid1, grid2].forEach(gridEl => {
    requestAnimationFrame(() => {
      gridEl.querySelectorAll('.reveal').forEach((el, i) => {
        el.style.transitionDelay = `${i * 0.08}s`;
        requestAnimationFrame(() => el.classList.add('visible'));
      });
    });
  });

  initFeaturedCarousel('featured-grid-1', 3200);
  initFeaturedCarousel('featured-grid-2', 3800);
}

document.addEventListener('DOMContentLoaded', renderFeatured);

document.addEventListener('langchange', () => { try { CartUI?.render?.(); CartUI?.updateBadge?.(); } catch (e) {} });

/* Update featured-card language in place.
   Do not replace grid.innerHTML here: the carousel owns cloned cards and its
   running timer. Rebuilding the grid during langchange removes those clones,
   while the timer continues translating the now-shorter track until it looks empty. */
function refreshFeaturedLanguage() {
  const lang = window.getCurrentLang ? window.getCurrentLang() : 'en';
  const quickLabel = window.T ? T('shop.quick_view') : 'Quick View';
  const addLabel = window.T ? T('shop.add') : 'Add';
  const poaLabel = window.T ? T('product.cart_poa') : 'Price on Application';

  document.querySelectorAll('#featured-grid-1 .product-card, #featured-grid-2 .product-card').forEach(card => {
    const product = findFeaturedProduct(card.dataset.id);
    if (!product) return;

    const productName = lang === 'id'
      ? (product.nameID || product.name)
      : (product.nameEN || product.name);
    card.dataset.name = productName;

    const nameEl = card.querySelector('.product-name');
    if (nameEl && nameEl.textContent !== productName) nameEl.textContent = productName;

    const description = card.querySelector('.product-desc');
    const localizedDescription = getLocalizedDesc(product);
    if (description && description.textContent !== localizedDescription) {
      description.textContent = localizedDescription;
    }

    const categoryEl = card.querySelector('.product-category-tag');
    if (categoryEl) {
      const categoryKey = 'category.' + product.cat;
      const translatedCategory = window.T ? T(categoryKey) : '';
      const categoryLabel = ((translatedCategory && translatedCategory !== categoryKey)
        ? translatedCategory : String(product.cat || '')).toUpperCase();
      if (categoryEl.textContent !== categoryLabel) categoryEl.textContent = categoryLabel;
    }

    const quickButton = card.querySelector('.overlay-btn');
    if (quickButton && quickButton.textContent !== quickLabel) quickButton.textContent = quickLabel;

    const addButton = card.querySelector('.add-to-cart-btn');
    if (addButton && addButton.textContent.trim() !== addLabel) {
      addButton.innerHTML = '<i class="fas fa-plus"></i> ' + addLabel;
    }

    const poa = card.querySelector('.price-poa');
    if (poa && poa.textContent !== poaLabel) poa.textContent = poaLabel;
  });
}
document.addEventListener('langchange', refreshFeaturedLanguage);
 
/* SPC category-aware related products loader */
(function () {
  if (!document.getElementById('relatedGrid') || !document.body || !document.body.dataset.productId) return;
  var script = document.createElement('script');
  script.src = 'js/product-related.js?v=1.0.0';
  script.defer = true;
  document.head.appendChild(script);
})();
