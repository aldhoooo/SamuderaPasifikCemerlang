/* ============================================================
   PT SAMUDERA PASIFIK CEMERLANG — Shared Components
   Auto-injected on every page
   ============================================================ */

const SITE = {
  name:    'PT Samudera Pasifik Cemerlang',
  phone:   '+6281268577849',
  phone2:  '+628117753350',  
  phoneDisplay: '+62 812 6857 7849',
  phoneDisplay2: '+62 811 7753 350',  
  phoneWA: '6281268577849',
  phoneWA2: '628117753350',
  waDisplay: '+62 812 6857 7849',
  waDisplay2: '+62 811 7753 350',
  email:   'sales.spc2222@gmail.com',
  address: 'Ruko Pasar Buah Jl. Kolonel Abdul Hamid, Kel. Bende, Kec. Kadia Kota Kendari - Southeast Sulawesi',
  hours:   'Mon–Fri: 8:30 AM – 5:30 PM | Sat: 8:30 AM – 15:30 PM',
  socials: {
    facebook:  '#',
    linkedin:  '#',
    instagram: '#',
    youtube:   '#',
  }
};

/* ── NAV STRUCTURE ────────────────────────────────────────── */
const NAV = [
  { id:'home',       label:'Home',               labelKey:'nav.home',                href:'index.html' },
  { id:'about',      label:'About',              labelKey:'nav.about',               href:'about.html',
    children:[
      { label:'About Us',                        labelKey:'nav.about_us',            href:'about.html' },
      { label:'Vision Mission',                  labelKey:'nav.visi',                href:'about.html#visi' },
    ]
  },
  { id:'marine',     label:'Marine Products',    labelKey:'nav.marine',              href:'shop.html?cat=marine-products',
    children:[
      { label:'Marine Safety Equipment',         labelKey:'nav.marine_safety',       href:'shop.html?cat=safety-ppe' },
      { label:'Marine Cables',                   labelKey:'nav.marine_cables',       href:'shop.html?cat=electrical-cables-accessories' },
      { label:'Navigation Lights',               labelKey:'nav.nav_lights',          href:'shop.html?cat=navigation-lights' },
      { label:'Mooring Equipment',               labelKey:'nav.mooring',             href:'shop.html?cat=anchor-chains-shackles' },
      { label:'Life Saving Appliances',          labelKey:'nav.life_saving',         href:'shop.html?cat=life-saving-survival' },
      { label:'Fire Safety Equipment',           labelKey:'nav.fire_safety',         href:'shop.html?cat=fire-fighting-equipment' },
    ]
  },
  { id:'industrial', label:'Industrial',         labelKey:'nav.industrial',          href:'shop.html?cat=welding-products',
    children:[
      { label:'Welding Machines',                labelKey:'nav.welding_machines',    href:'shop.html?cat=welding-machines' },
      { label:'Welding Consumables',             labelKey:'nav.welding_consumables', href:'shop.html?cat=welding' },
      { label:'Lifting Equipment',               labelKey:'nav.lifting',             href:'shop.html?cat=lifting-rigging' },
      { label:'PPE & Safety Gear',               labelKey:'nav.ppe',                 href:'shop.html?cat=personal-protective-equipment' },
      { label:'Pipes & Fittings',                labelKey:'nav.pipes',               href:'shop.html?cat=pipes' },
      { label:'Adhesives & Chemicals',           labelKey:'nav.adhesives',           href:'shop.html?cat=electrical' },
    ]
  },
  { id:'spares',     label:'Ship Spare Parts',   labelKey:'nav.spares',              href:'shop.html?cat=ship-spareparts' },
  { id:'electrical', label:'Electrical Supplies',labelKey:'nav.electrical',          href:'shop.html?cat=electrical-hardware' },
  { id:'shop',       label:'Shop',               labelKey:'nav.shop',                href:'shop.html' },
  { id:'blog',       label:'Blog',               labelKey:'nav.blog',                href:'blog.html' },
  { id:'contact',    label:'Contact',            labelKey:'nav.contact',             href:'contact.html' },
];

/* ── TOPBAR ───────────────────────────────────────────────── */
function renderTopbar() {
  return `
<div class="topbar">
  <div class="container">
    <div class="topbar-inner">
      <div class="topbar-left">   
        <a href="mailto:${SITE.email}" class="topbar-item"><i class="fas fa-envelope"></i> ${SITE.email}</a>
        <span class="topbar-item"><i class="fas fa-map-marker-alt"></i> <span data-i18n="topbar.city">Kendari City, Southeast Sulawesi</span></span>
      </div>
      <div class="topbar-right">
        <span class="topbar-item"><i class="fas fa-clock"></i> <span data-i18n="topbar.hours">${SITE.hours}</span></span>
        <a href="../index.html" class="topbar-item topbar-region" title="Ganti lokasi / Switch location">
          <i class="fas fa-location-dot"></i> Kendari <i class="fas fa-right-left" style="font-size:.62rem;"></i>
        </a>
      </div>
    </div>
  </div>
</div>`;
}

/* ── LOGO SVG ─────────────────────────────────────────────── */
function logoSVG() {
  return `
    <img 
      src="assets/images/icons/favicon.svg" 
      alt="Logo"
      class="logo-img"
    >
  `;
}

function logoHTML(extraStyle = '') {
  return `
<a href="index.html" class="logo" style="${extraStyle}">
  <div class="logo-icon">${logoSVG()}</div>
  <div class="logo-text-wrap">
    <span class="logo-name">PT SAMUDERA PASIFIK CEMERLANG</span>
    <span class="logo-tagline"> KENDARI</span>
  </div>
</a>`;
}

/* ── HEADER ───────────────────────────────────────────────── */
function renderHeader(activePage) {
  const navItems = NAV.map(item => {
    const isActive = item.id === activePage;
    const hasChild = item.children && item.children.length;
    const dropHtml = hasChild ? `
      <div class="dropdown">
        ${item.children.map(c => `
          <a href="${c.href}" class="dropdown-link">
            <i class="fas fa-angle-right"></i> <span data-i18n="${c.labelKey}">${c.label}</span>
          </a>`).join('')}
      </div>` : '';
    return `
      <li class="nav-item${isActive ? ' active' : ''}">
        <a href="${item.href}" class="nav-link">
          <span data-i18n="${item.labelKey}">${item.label}</span>${hasChild ? ' <i class="fas fa-chevron-down"></i>' : ''}
        </a>
        ${dropHtml}
      </li>`;
  }).join('');

  const mobileLinks = NAV.map(item => `
    <a href="${item.href}" class="mobile-nav-link">
      <span data-i18n="${item.labelKey}">${item.label}</span> <i class="fas fa-chevron-right"></i>
    </a>`).join('');

  return `


<header class="header" id="siteHeader">
  <div class="container">
    <div class="header-main">
      ${logoHTML()}
      <div class="header-search">
        <input type="text" id="searchInput" data-i18n-placeholder="header.search_ph" placeholder="Search marine products, safety equipment, cables…" autocomplete="off"/>
        <button class="search-btn" id="searchBtn" aria-label="Search"><i class="fas fa-search"></i></button>
      </div>
        <div class="lang-switcher" aria-label="Language selector">
          <button class="lang-btn" data-lang="en">EN</button>
          <button class="lang-btn" data-lang="id">IN</button>
        </div>
      <div class="header-actions">
        <a href="tel:${SITE.phone}" class="header-action-btn" data-tooltip="Call Us" data-i18n-tooltip="header.call_tip">
          <i class="fas fa-phone-alt"></i>
          <span data-i18n="header.call">Call</span>
        </a>

        <button class="header-action-btn" id="cartToggleBtn" aria-label="Inquiry list">
          <i class="fas fa-shopping-cart"></i>
          <span data-i18n="header.enquiry">Inquiry</span>
          <span class="cart-badge" style="display:none">0</span>
        </button>
      </div>
    </div>
  </div>
  <nav class="navbar" role="navigation" aria-label="Main navigation">
    <div class="container">
      <div class="navbar-inner">
        <button class="hamburger" aria-label="Open menu" aria-expanded="false">
          <i class="fas fa-bars"></i>
        </button>
        <ul class="nav-list" role="list">${navItems}</ul>

      </div>
    </div>
  </nav>
</header>

<!-- Mobile overlay + nav -->
<div class="mobile-nav-overlay" id="mobileNavOverlay" role="presentation"></div>
<nav class="mobile-nav" id="mobileNav" aria-label="Mobile navigation">
  <div class="mobile-nav-header">
    <span style="font-family:Montserrat,sans-serif;font-size:0.82rem;font-weight:800;color:#fff;line-height:1.25;min-width:0;">
      PT SAMUDERA<span style="color:var(--color-accent);">PASIFIK</span> CEMERLANG
    </span>
    <button class="mobile-nav-close" id="mobileNavClose" aria-label="Close menu">
      <i class="fas fa-times"></i>
    </button>
  </div>
  <div class="mobile-search">
    <input type="text" id="mobileSearchInput" placeholder="Search products…"/>
    <button id="mobileSearchBtn" aria-label="Search"><i class="fas fa-search"></i></button>
  </div>

<!-- Mobile overlay + nav button wa -->
  <a href="../index.html" class="mobile-region">
    <span><i class="fas fa-location-dot"></i>&nbsp; Kendari</span>
    <span>Ganti lokasi <i class="fas fa-right-left"></i></span>
  </a>
  <div class="mobile-nav-links">${mobileLinks}</div>
  <div style="padding:16px;border-top:1px solid rgba(255,255,255,.08);margin-top:auto;"></div>
</nav>`;
}

/* ── FOOTER ───────────────────────────────────────────────── */
function renderFooter() {
  return `
<footer class="footer">
  <div class="container">
    <div class="footer-grid">

      <!-- Brand col -->
      <div class="footer-brand">
        ${logoHTML('margin-bottom:16px;display:inline-flex;').replace('logo-name">SPC', 'logo-name" style="color:white;">SPC')}
        <p class="footer-desc" data-i18n="footer.desc">
          PT Samudera Pasifik Cemerlang we deliver a wide range of certified, high-quality products for the marine, offshore,Mining
          and industrial sectors — from life-saving appliances to welding consumables.
        </p>
        
      </div>

      <!-- Quick Links -->
      <div class="footer-col">
        <h4 data-i18n="footer.quick_links">Quick Links</h4>
        <div class="footer-links">
          <a href="index.html"       class="footer-link"><i class="fas fa-angle-right"></i> <span data-i18n="footer.f_home">Home</span></a>
          <a href="about.html"       class="footer-link"><i class="fas fa-angle-right"></i> <span data-i18n="footer.f_about">About Us</span></a>
          <a href="shop.html"        class="footer-link"><i class="fas fa-angle-right"></i> <span data-i18n="footer.f_products">All Products</span></a>
          <a href="blog.html"        class="footer-link"><i class="fas fa-angle-right"></i> <span data-i18n="footer.f_blog">Blog &amp; News</span></a>
          <a href="contact.html"     class="footer-link"><i class="fas fa-angle-right"></i> <span data-i18n="footer.f_contact">Contact Us</span></a>
        </div>
      </div>

      <!-- Products -->
      <div class="footer-col">
        <h4 data-i18n="footer.our_products">Our Products</h4>
        <div class="footer-links">
          <a href="shop.html?cat=safety-ppe"                class="footer-link"><i class="fas fa-angle-right"></i> <span data-i18n="footer.p_marine">Marine Safety Equipment</span></a>
          <a href="shop.html?cat=welding-products"          class="footer-link"><i class="fas fa-angle-right"></i> <span data-i18n="footer.p_welding">Welding Solutions</span></a>
          <a href="shop.html?cat=lifting-rigging"           class="footer-link"><i class="fas fa-angle-right"></i> <span data-i18n="footer.p_lifting">Lifting Equipment</span></a>
          <a href="shop.html?cat=navigation-lights"         class="footer-link"><i class="fas fa-angle-right"></i> <span data-i18n="footer.p_nav">Navigation Lights</span></a>
          <a href="shop.html?cat=fire-fighting-equipment"   class="footer-link"><i class="fas fa-angle-right"></i> <span data-i18n="footer.p_fire">Fire Safety Equipment</span></a>
          <a href="shop.html?cat=electrical-hardware"       class="footer-link"><i class="fas fa-angle-right"></i> <span data-i18n="footer.p_electrical">Electrical</span></a>
        </div>
      </div>

      <!-- Contact -->
      <div class="footer-col">
        <h4 data-i18n="footer.contact_us">Contact Us</h4>
        <div class="footer-contact-items">
          <div class="footer-contact-item">
            <div class="contact-icon"><i class="fas fa-map-marker-alt"></i></div>
            <div class="contact-text">
              <span class="contact-label" data-i18n="footer.addr_label">Address</span>
              <span class="contact-value">${SITE.address}</span>
            </div>
          </div>
          <div class="footer-contact-item">
            <div class="contact-icon" style="background:var(--color-whatsapp);"><i class="fab fa-whatsapp"></i></div>
            <div class="contact-text">
              <span class="contact-label" data-i18n="footer.wa_label">WhatsApp</span>
              <a href="https://wa.me/${SITE.phoneWA}" target="_blank" class="contact-value" style="color:var(--color-whatsapp);">${SITE.waDisplay}</a>
            </div>
          </div>
          <div class="footer-contact-item">
            <div class="contact-icon" style="background:var(--color-whatsapp);"><i class="fab fa-whatsapp"></i></div>
            <div class="contact-text">
              <span class="contact-label" data-i18n="footer.wa_label">WhatsApp</span>
              <a href="https://wa.me/${SITE.phoneWA2}" target="_blank" class="contact-value" style="color:var(--color-whatsapp);">${SITE.waDisplay2}</a>
            </div>
          </div>
          <div class="footer-contact-item">
            <div class="contact-icon"><i class="fas fa-envelope"></i></div>
            <div class="contact-text">
              <span class="contact-label" data-i18n="footer.email_label">Email</span>
              <a href="mailto:${SITE.email}" class="contact-value" style="color:inherit;">${SITE.email}</a>
            </div>
          </div>

        </div>
      </div>

    </div>
    
    <!-- /footer-grid -->

    <div class="footer-bottom">
      <p class="footer-copy">
        © ${new Date().getFullYear()} <a href="index.html" style="color:var(--color-accent);">PT Samudera Pasifik Cemerlang</a>.
        All Rights Reserved. | Kendari City, Southeast Sulawesi
      </p>
    </div>
  </div>
</footer>`;
}

/* ── CART SIDEBAR ─────────────────────────────────────────── */
function renderCartSidebar() {
  return `
<div class="cart-overlay" id="cartOverlay" role="presentation"></div>

<aside class="cart-sidebar" id="cartSidebar" role="dialog" aria-label="Inquiry List">
  <div class="cart-header">
    <h3><i class="fas fa-clipboard-list" style="margin-right:8px;"></i> <span data-i18n="cart.title">Inquiry List</span></h3>
    <button class="cart-close" aria-label="Close inquiry list"><i class="fas fa-times"></i></button>
  </div>
  <div class="cart-body" id="cartBody">
    <div class="cart-empty">
      <i class="fas fa-shopping-cart"></i>
      <p data-i18n="cart.empty">Your inquiry list is empty.<br>Add products and send us a WhatsApp inquiry.</p>
    </div>
  </div>
  <div class="cart-footer">
    <div class="cart-subtotal">
      <span class="cart-subtotal-label" data-i18n="cart.estimated">Estimated Total:</span>
      <span class="cart-subtotal-amount" id="cartSubtotal">IDR 0.00</span>
    </div>
    <button class="btn btn-whatsapp" style="width:100%;justify-content:center;font-size:.9rem;padding:13px;" id="waOrderBtn">
      <i class="fab fa-whatsapp" style="font-size:1.15rem;"></i>&nbsp; <span data-i18n="cart.send_wa">Send Inquiry via WhatsApp</span>
    </button>
    <button class="btn" style="width:100%;justify-content:center;background:transparent;border:1px solid var(--color-border);color:var(--color-text-muted);margin-top:8px;font-size:.78rem;" id="clearCartBtn">
      <i class="fas fa-trash-alt"></i> <span data-i18n="cart.clear">Clear List</span>
    </button>
    <p class="cart-note">
      <i class="fab fa-whatsapp" style="color:var(--color-whatsapp);"></i>
      <span data-i18n="cart.note">Products sent directly to our sales team on WhatsApp</span>
    </p>
    <div class="wa-float-menu" id="cartWaMenu" style="z-index:2002;">
      <div class="wa-float-menu-header">
        <p>Choose a WhatsApp account to send your inquiry:</p>
      </div>
      <div class="wa-float-menu-body">
        <a href="#" class="wa-float-menu-item" data-wa="${SITE.phoneWA}">
          <span class="wa-float-avatar">JC<i class="fab fa-whatsapp"></i></span>
          <span class="wa-float-info">
            <span class="wa-float-role">Account Executive</span>
            <span class="wa-float-name">Jhony Chua</span>
          </span>
          <span class="wa-float-arrow"><i class="fas fa-chevron-right"></i></span>
        </a>
        <a href="#" class="wa-float-menu-item" data-wa="${SITE.phoneWA2}">
          <span class="wa-float-avatar">J<i class="fab fa-whatsapp"></i></span>
          <span class="wa-float-info">
            <span class="wa-float-role">Account Executive</span>
            <span class="wa-float-name">John</span>
          </span>
          <span class="wa-float-arrow"><i class="fas fa-chevron-right"></i></span>
        </a>
      </div>
      <div class="wa-float-menu-footer">${SITE.name}</div>
    </div>
  </div>
</aside>

<!-- Scroll-to-top -->
<button class="scroll-top" id="scrollTopBtn" title="Back to top" aria-label="Scroll to top">
  <i class="fas fa-chevron-up"></i>
</button>

<!-- WhatsApp float -->
<div class="wa-float-wrap" id="waFloatWrap">
  <div class="wa-float-menu" id="waFloatMenu">
    <div class="wa-float-menu-header">
      <p>Hello, please let us know how we can help you?</p>
    </div>
    <div class="wa-float-menu-body">
      <a href="https://wa.me/${SITE.phoneWA}?text=${encodeURIComponent('Hello! I found your website and would like to learn more about your marine products.')}" target="_blank" class="wa-float-menu-item">
        <span class="wa-float-avatar">JC<i class="fab fa-whatsapp"></i></span>
        <span class="wa-float-info">
          <span class="wa-float-role">Account Executive</span>
          <span class="wa-float-name">Jhony Chua</span>
        </span>
        <span class="wa-float-arrow"><i class="fas fa-chevron-right"></i></span>
      </a>
      <a href="https://wa.me/${SITE.phoneWA2}?text=${encodeURIComponent('Hello! I found your website and would like to learn more about your marine products.')}" target="_blank" class="wa-float-menu-item">
        <span class="wa-float-avatar">J<i class="fab fa-whatsapp"></i></span>
        <span class="wa-float-info">
          <span class="wa-float-role">Account Executive</span>
          <span class="wa-float-name">John</span>
        </span>
        <span class="wa-float-arrow"><i class="fas fa-chevron-right"></i></span>
      </a>
    </div>
    <div class="wa-float-menu-footer">${SITE.name}</div>
  </div>
  <a class="wa-float" title="Chat on WhatsApp" aria-label="Chat on WhatsApp" id="waFloat">
    <i class="fab fa-whatsapp"></i>
    <span class="wa-float-count">2</span>
  </a>
</div>

<!-- Mobile bottom enquiry bar -->
<div class="mobile-enquiry-bar" id="mobileEnquiryBar">
  <a href="tel:${SITE.phone}" class="btn btn-navy btn-sm">
    <i class="fas fa-phone-alt"></i> <span data-i18n="bar.call">Call</span>
  </a>
  <button class="btn btn-primary btn-sm" id="mobileCartBtn">
    <i class="fas fa-clipboard-list"></i> <span data-i18n="bar.enquiry">Inquiry</span>
    <span class="cart-badge" id="mobileCartBadge" style="position:relative;top:0;right:0;display:none;margin-left:4px;">0</span>
  </button>
  <a href="https://wa.me/${SITE.phoneWA}" target="_blank" class="btn btn-whatsapp btn-sm">
    <i class="fab fa-whatsapp"></i> <span data-i18n="bar.wa">WhatsApp</span>
  </a>
</div>

<!-- Cookie notice -->
<div class="cookie-notice" id="cookieNotice">
  <div style="flex:1;">
    <span data-i18n="cookie.text">We use cookies to improve your experience. By using our website you agree to our</span>
    <a href="#">Privacy Policy</a>.
  </div>
  <button class="btn btn-accent btn-sm" id="cookieAccept" style="background:var(--color-accent);border-color:var(--color-accent);color:#fff;" data-i18n="cookie.accept">
    Accept
  </button>
</div>

<!-- Toast notification -->
<div class="toast" role="alert" aria-live="polite"></div>

<!-- Image zoom overlay -->
<div class="img-zoom-overlay" id="imgZoomOverlay">
  <button class="img-zoom-close" id="imgZoomClose"><i class="fas fa-times"></i></button>
  <div class="img-zoom-content" id="imgZoomContent"></div>
</div>

<!-- SPC WhatsApp Lead Form -->
<div class="spc-lead-overlay" id="spcLeadOverlay" aria-hidden="true">
  <section class="spc-lead-modal" role="dialog" aria-modal="true" aria-labelledby="spcLeadTitle">
    <div class="spc-lead-header">
      <div class="spc-lead-heading-icon"><i class="fas fa-clipboard-list"></i></div>
      <div class="spc-lead-heading-copy">
        <span class="spc-lead-eyebrow">PT SAMUDERA PASIFIK CEMERLANG</span>
        <h2 id="spcLeadTitle" data-i18n="lead.title">Send Your Inquiry</h2>
        <p data-i18n="lead.subtitle">Please complete the form before continuing to WhatsApp.</p>
      </div>
      <button type="button" class="spc-lead-close" id="spcLeadClose" aria-label="Close"><i class="fas fa-times"></i></button>
    </div>
    <form id="spcLeadForm" class="spc-lead-form">
      <div class="spc-lead-field">
        <label for="spcLeadName"><span data-i18n="lead.name">Your Name</span> <b>*</b></label>
        <input id="spcLeadName" name="lead_name" type="text" autocomplete="name" maxlength="100" required data-i18n-placeholder="lead.name_placeholder" placeholder="Enter your full name">
      </div>
      <div class="spc-lead-field">
        <label for="spcLeadCompany"><span data-i18n="lead.company">Company Name</span> <b>*</b></label>
        <input id="spcLeadCompany" name="lead_company" type="text" autocomplete="organization" maxlength="150" required data-i18n-placeholder="lead.company_placeholder" placeholder="Enter your company name">
      </div>
      <div class="spc-lead-field">
        <label for="spcLeadRequirement"><span data-i18n="lead.requirement">Inquiry / Requirement</span> <b>*</b></label>
        <textarea id="spcLeadRequirement" name="lead_requirement" rows="4" maxlength="1500" required data-i18n-placeholder="lead.requirement_placeholder" placeholder="Tell us what you need..."></textarea>
      </div>
      <p class="spc-lead-privacy"><i class="fas fa-lock"></i> <span data-i18n="lead.privacy">Your information will be included in your WhatsApp inquiry.</span></p>
      <button type="submit" class="btn btn-whatsapp spc-lead-submit"><i class="fab fa-whatsapp"></i><span data-i18n="lead.continue">Continue to WhatsApp</span><i class="fas fa-arrow-right"></i></button>
    </form>
  </section>
</div>`;
}

/* ── INJECT ALL COMPONENTS ────────────────────────────────── */
function injectComponents(activePage) {
  const $ = id => document.getElementById(id);

  const topbarEl = $('topbarMount');
  if (topbarEl) topbarEl.innerHTML = renderTopbar();

  const headerEl = $('headerMount');
  if (headerEl) headerEl.innerHTML = renderHeader(activePage);

  const footerEl = $('footerMount');
  if (footerEl) footerEl.innerHTML = renderFooter();

  const cartEl = $('cartMount');
  if (cartEl) cartEl.innerHTML = renderCartSidebar();
}

/* ── COOKIE NOTICE ────────────────────────────────────────── */
function initCookieNotice() {
  const notice = document.getElementById('cookieNotice');
  const btn    = document.getElementById('cookieAccept');
  if (!notice || !btn) return;
  let alreadyAccepted = false;
  try { alreadyAccepted = !!localStorage.getItem('stm_cookie_ok'); } catch (e) {}
  if (alreadyAccepted) return;
  setTimeout(() => notice.classList.add('show'), 1500);
  btn.addEventListener('click', () => {
    notice.classList.remove('show');
    try { localStorage.setItem('stm_cookie_ok', '1'); } catch (e) {}
  });
}

/* ── IMAGE ZOOM ───────────────────────────────────────────── */
function initImageZoom() {
  const overlay = document.getElementById('imgZoomOverlay');
  const content = document.getElementById('imgZoomContent');
  const closeBtn = document.getElementById('imgZoomClose');
  if (!overlay) return;

  document.addEventListener('click', e => {
    const img = e.target.closest('.product-main-img');
    if (img) {
      const realImg = img.querySelector('img');
      if (realImg) {
        const clone = realImg.cloneNode();
        clone.style.maxWidth = '90vw';
        clone.style.maxHeight = '90vh';
        clone.style.objectFit = 'contain';
        clone.style.borderRadius = '8px';
        content.innerHTML = '';
        content.appendChild(clone);
      } else {
        content.innerHTML = img.querySelector('span:not(.badge)')?.outerHTML || img.textContent;
      }
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  });

  const closeZoom = () => {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  };

  closeBtn?.addEventListener('click', closeZoom);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeZoom(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeZoom(); });
}

/* ── MOBILE INQUIRY BAR ───────────────────────────────────── */
function initMobileEnquiryBar() {
  const mobileBtn = document.getElementById('mobileCartBtn');
  if (mobileBtn) mobileBtn.addEventListener('click', () => CartUI?.open?.());
}

/* ── AUTO INIT ────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page || 'home';
  injectComponents(page);

  // Small delay so injected DOM is ready
  requestAnimationFrame(() => {
    /* Apply language translations to all injected + static elements */
    window.applyLang?.();

    initCookieNotice();
    initImageZoom();
    initMobileEnquiryBar();

    // Clear cart button
    document.getElementById('clearCartBtn')?.addEventListener('click', () => {
      if (typeof cart !== 'undefined') {
        cart.items = [];
        cart.save();
        CartUI?.render?.();
        CartUI?.updateBadge?.();
      }
    });

    // Sync mobile badge
    const syncMobileBadge = () => {
      const n = typeof cart !== 'undefined' ? cart.count() : 0;
      const mb = document.getElementById('mobileCartBadge');
      if (mb) { mb.textContent = n; mb.style.display = n > 0 ? 'flex' : 'none'; }
    };

    // Patch CartUI.updateBadge to also sync mobile badge
    if (typeof CartUI !== 'undefined') {
      const orig = CartUI.updateBadge.bind(CartUI);
      CartUI.updateBadge = function() { orig(); syncMobileBadge(); };
    }
  });
});
