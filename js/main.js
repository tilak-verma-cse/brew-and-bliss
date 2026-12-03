/**
 * Brew & Bliss v3 — Multi-Page Interactive Experience & Menu Data
 */
const MENU = {
  espresso: [
    { name: 'Single Origin Espresso', price: '₹220', desc: 'Double ristretto pulled from Chikmagalur Ratnagiri Estate.', tags: ['Dark Cacao', 'Molasses'] },
    { name: 'Velvet Cortado', price: '₹260', desc: 'Equal parts syrupy espresso and textured micro-foam.', tags: ['Hazelnut', 'Silky'] },
    { name: 'Artisan Flat White', price: '₹290', desc: 'Precision-steamed jersey milk over a double espresso base.', tags: ['Caramel', 'Balanced'] },
    { name: '24K Ristretto Gold', price: '₹650', featured: true, desc: 'Concentrated first-drip extraction crowned with edible 24k gold leaf.', tags: ['Signature', '24K Gold'] },
    { name: 'Macchiato Classico', price: '₹240', desc: 'Double shot marked with a spoonful of sweet crema foam.', tags: ['Bold', 'Velvet'] },
    { name: 'Affogato Noir', price: '₹340', desc: 'Hot double espresso poured over artisanal Madagascar vanilla gelato.', tags: ['Gelato', 'Rich'] }
  ],
  pourover: [
    { name: 'Panama Geisha Pour Over', price: '₹1,200', featured: true, desc: 'Boquete micro-lot brewed tableside in a V60 crystal dripper.', tags: ['Jasmine', 'Bergamot'] },
    { name: 'Kyoto Slow Drip', price: '₹480', desc: '14-hour ice-water tower extraction, served over hand-carved ice.', tags: ['Floral', 'Cacao Nib'] },
    { name: 'Ethiopian Yirgacheffe', price: '₹420', desc: 'Washed heirloom varietal with tea-like clarity and citrus lift.', tags: ['Peach', 'Earl Grey'] },
    { name: 'Chikmagalur Honey Chemex', price: '₹360', desc: 'Red-honey processed Arabica with lush stone-fruit sweetness.', tags: ['Fig', 'Brown Sugar'] },
    { name: 'Siphon Reserve', price: '₹540', desc: 'Vacuum-brewed Kenyan AA for theatrical aroma and crisp acidity.', tags: ['Blackcurrant', 'Winey'] },
    { name: 'Colombian Gesha Aeropress', price: '₹620', desc: 'Inverted pressure extraction highlighting candied tangerine.', tags: ['Citrus', 'Clean'] }
  ],
  signature: [
    { name: 'Bliss Noir', price: '₹420', featured: true, desc: 'Applewood-smoked 70% dark chocolate mocha with sea-salt crema.', tags: ['Smoked', 'Dark Choc'] },
    { name: 'Saffron Rose Latte', price: '₹390', desc: 'Kashmiri kesar and Damascus rosewater infused into velvety espresso.', tags: ['Kesar', 'Floral'] },
    { name: 'Cardamom Jaggery Cortado', price: '₹320', desc: 'Crushed green elaichi and palm jaggery melted into double espresso.', tags: ['Spiced', 'Heritage'] },
    { name: 'Truffle Hazelnut Mocha', price: '₹460', desc: 'Roasted Piedmont hazelnut praline with a whisper of black truffle.', tags: ['Nutty', 'Decadent'] },
    { name: 'Spiced Tonka Cappuccino', price: '₹380', desc: 'Grated tonka bean and Madagascar vanilla dusted over micro-foam.', tags: ['Vanilla', 'Warm'] },
    { name: 'Filter Kaapi Royale', price: '₹280', desc: 'Traditional brass-decanted South Indian chicory-free Reserve.', tags: ['Heritage', 'Velvet'] }
  ],
  cold: [
    { name: '72-Hour Nitro Cold Brew', price: '₹340', featured: true, desc: 'Nitrogen-infused cold extraction with a cascading stout-like head.', tags: ['Creamy', 'Zero Sugar'] },
    { name: 'Artisanal Espresso Tonic', price: '₹320', desc: 'Botanical quinine tonic, rosemary sprig, and bright Ethiopian shot.', tags: ['Crisp', 'Citrus'] },
    { name: 'Cascara Fizz', price: '₹290', desc: 'Sparkling sun-dried coffee cherry infusion with blood orange.', tags: ['Hibiscus', 'Refreshing'] },
    { name: 'Salted Caramel Cold Foam', price: '₹360', desc: 'Slow-steeped cold brew topped with whipped Fleur de Sel cream.', tags: ['Sweet', 'Savory'] },
    { name: 'Barrel-Aged Cold Brew', price: '₹450', desc: 'Rested 30 days in charred oak barrels for bourbon-like depth.', tags: ['Oak', 'Vanilla'] },
    { name: 'Coconut Cold Brew', price: '₹330', desc: 'Tender coconut water topped with a silky cold-brew float.', tags: ['Tropical', 'Light'] }
  ],
  patisserie: [
    { name: 'Pain au Chocolat Noir', price: '₹280', desc: '27-layer French butter croissant folded around Valrhona batons.', tags: ['Flaky', 'Valrhona'] },
    { name: 'Toasted Almond Croissant', price: '₹280', desc: 'Twice-baked with frangipane cream and caramelized almond flakes.', tags: ['Nutty', 'Warm'] },
    { name: 'Espresso Tiramisu Jar', price: '₹360', featured: true, desc: 'Mascarpone zabaglione layered with Bliss Noir-soaked savoiardi.', tags: ['Signature', 'Rich'] },
    { name: 'Burnt Basque Cheesecake', price: '₹380', desc: 'Caramelized crust with a molten, vanilla-bean custard center.', tags: ['Creamy', 'Crust'] },
    { name: '24K Hazelnut Rocher Tart', price: '₹420', desc: 'Crisp cacao pâte sucrée filled with gianduja ganache.', tags: ['Gold Leaf', 'Crisp'] },
    { name: 'Pistachio Kunafa Croissant', price: '₹340', desc: 'Crisp kataifi pastry and roasted Iranian pistachio praline.', tags: ['Crunchy', 'Pistachio'] }
  ]
};

const CATEGORY_META = {
  espresso: { num: '01 / ESPRESSO BAR', title: 'Espresso Bar', desc: 'Precision 9-bar extractions pulled from single-estate Chikmagalur and Ethiopian lots.', img: 'assets/img/espresso-cup.jpg' },
  pourover: { num: '02 / POUR OVER', title: 'Pour Over & Slow Brew', desc: 'Hand-poured crystal V60, Chemex, and 14-hour Kyoto ice-drip extractions.', img: 'assets/img/pourover.jpg' },
  signature: { num: '03 / SIGNATURES', title: 'Signature Creations', desc: 'Bespoke house infusions marrying rare spices, smoked cacao, and espresso.', img: 'assets/img/latte-art.jpg' },
  cold: { num: '04 / COLD BAR', title: 'Cold Bar', desc: '72-hour cold extractions, nitro cascades, and botanical espresso tonics.', img: 'assets/img/cold-brew.jpg' },
  patisserie: { num: '05 / PATISSERIE', title: 'Patisserie', desc: 'Laminated French viennoiserie and single-origin cacao desserts.', img: 'assets/img/croissant.jpg' }
};

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* 1. Page Transitions */
(function initPageTransitions() {
  const curtain = document.querySelector('.page-transition');
  if (!curtain || prefersReducedMotion) return;

  window.addEventListener('pageshow', (e) => {
    if (e.persisted) curtain.classList.remove('is-entering');
  });

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || link.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey) return;
    if (link.origin !== window.location.origin) return;

    e.preventDefault();
    curtain.classList.add('is-entering');
    setTimeout(() => { window.location.href = href; }, 520);
  });
})();

/* 2. Preloader (Home only, once per session) */
(function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;
  if (sessionStorage.getItem('bb_loaded')) {
    preloader.remove();
    return;
  }
  const percentEl = document.getElementById('preloaderPercent');
  const liquid = document.getElementById('preloaderLiquid');
  const duration = prefersReducedMotion ? 120 : 1000;
  const start = performance.now();

  function tick(now) {
    const t = Math.min((now - start) / duration, 1);
    if (percentEl) percentEl.textContent = Math.floor(t * 100);
    if (liquid) liquid.setAttribute('y', (105 - t * 70).toFixed(1));
    if (t < 1) requestAnimationFrame(tick);
    else {
      sessionStorage.setItem('bb_loaded', '1');
      setTimeout(() => preloader.classList.add('is-done'), 140);
    }
  }
  requestAnimationFrame(tick);
})();

/* 3. Hero Video */
(function initHeroVideo() {
  const video = document.getElementById('heroVideo');
  if (!video) return;
  if (prefersReducedMotion) { video.pause(); return; }
  if (window.innerWidth <= 768) {
    const src = video.querySelector('source');
    if (src) { src.src = 'assets/video/hero-mobile.mp4'; video.load(); }
  }
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => e.isIntersecting ? video.play().catch(() => {}) : video.pause());
  }, { threshold: 0.05 });
  obs.observe(video);
})();

/* 4. Navbar, Scroll Progress & Mobile Menu */
(function initNav() {
  const header = document.getElementById('siteHeader');
  const progressBar = document.getElementById('scrollProgress');
  const toggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  let lastY = window.scrollY;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docH > 0) progressBar.style.width = `${(y / docH) * 100}%`;
    if (header) {
      header.classList.toggle('is-scrolled', y > 40);
      header.classList.toggle('is-hidden', y > 220 && y > lastY);
    }
    lastY = y;
  }, { passive: true });

  if (toggle && mobileMenu) {
    toggle.addEventListener('click', () => {
      const open = toggle.classList.toggle('is-open');
      mobileMenu.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      mobileMenu.setAttribute('aria-hidden', String(!open));
    });
  }
})();

/* 5. Shared rAF Loop (Cursor Ring + Marquee) */
(function initSharedLoop() {
  if (prefersReducedMotion) return;
  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  const label = document.querySelector('.cursor-label');
  const forward = document.querySelector('.marquee-track--forward');

  let mx = -100, my = -100, rx = -100, ry = -100;
  let offsetF = 0, lastScroll = window.scrollY, velocity = 0;

  window.addEventListener('pointermove', (e) => {
    mx = e.clientX; my = e.clientY;
    if (dot) { dot.style.left = `${mx}px`; dot.style.top = `${my}px`; }
  }, { passive: true });

  document.addEventListener('mouseover', (e) => {
    const target = e.target.closest('[data-cursor], a, button');
    if (target && ring) {
      ring.classList.add('is-active');
      if (label) label.textContent = target.dataset.cursor || '';
    }
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest('[data-cursor], a, button') && ring) {
      ring.classList.remove('is-active');
      if (label) label.textContent = '';
    }
  });
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    velocity = Math.min(Math.abs(y - lastScroll) * 0.06, 2.2);
    lastScroll = y;
  }, { passive: true });

  function tick() {
    if (ring) {
      rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
      ring.style.left = `${rx}px`; ring.style.top = `${ry}px`;
    }
    if (forward) {
      velocity *= 0.94;
      offsetF = (offsetF - (0.032 + velocity * 0.035)) % 50;
      forward.style.transform = `translate3d(${offsetF}%, 0, 0)`;
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();

/* 6. Reveals, SVG Draw & Counters */
(function initReveals() {
  const els = document.querySelectorAll('[data-reveal], [data-draw]');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-revealed'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.01 });
  els.forEach((el) => obs.observe(el));

  const counters = document.querySelectorAll('[data-count]');
  const countObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const start = performance.now();
      function step(now) {
        const p = Math.min((now - start) / 1000, 1);
        el.textContent = Math.round(p * target);
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      countObs.unobserve(el);
    });
  }, { threshold: 0.2 });
  counters.forEach((c) => countObs.observe(c));
})();

/* 7. Menu Tabs & Sticky Category Card */
(function initMenu() {
  const grid = document.getElementById('menuGrid');
  const tabs = document.querySelectorAll('.menu-tab');
  const indicator = document.querySelector('.menu-tab-indicator');
  const catImg = document.getElementById('menuCategoryImg');
  const catEyebrow = document.getElementById('menuCategoryEyebrow');
  const catTitle = document.getElementById('menuCategoryTitle');
  const catDesc = document.getElementById('menuCategoryDesc');
  if (!grid || !tabs.length) return;

  function moveIndicator(tab) {
    if (!indicator || !tab) return;
    indicator.style.left = `${tab.offsetLeft}px`;
    indicator.style.width = `${tab.offsetWidth}px`;
  }

  function renderCategory(cat) {
    const items = MENU[cat] || [];
    const meta = CATEGORY_META[cat];
    if (meta && catImg) {
      catImg.src = meta.img;
      catImg.alt = meta.title;
      if (catEyebrow) catEyebrow.textContent = meta.num;
      if (catTitle) catTitle.textContent = meta.title;
      if (catDesc) catDesc.textContent = meta.desc;
    }

    grid.innerHTML = items.map((item) => `
      <article class="menu-row">
        <div class="menu-row-head">
          <h3 class="menu-row-title">${item.name}</h3>
          ${item.featured ? '<span class="menu-row-badge">&#10022; Signature</span>' : ''}
          <span class="menu-row-leader"></span>
          <span class="menu-row-price">${item.price}</span>
        </div>
        <p class="menu-row-desc">${item.desc}</p>
        <div class="menu-row-tags">
          ${item.tags.map((t) => `<span class="menu-tag">${t}</span>`).join(' &bull; ')}
        </div>
      </article>
    `).join('');
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      moveIndicator(tab);
      renderCategory(tab.dataset.category);
    });
  });

  moveIndicator(document.querySelector('.menu-tab.active'));
  window.addEventListener('resize', () => moveIndicator(document.querySelector('.menu-tab.active')));
  renderCategory('espresso');
})();

/* 8. Horizontal-Scroll Journey (Dynamic Height — No Blank Viewport) */
(function initJourney() {
  const section = document.getElementById('journey');
  const track = document.getElementById('journeyTrack');
  const bar = document.getElementById('journeyProgressBar');
  if (!section || !track) return;

  function sizeSection() {
    if (window.innerWidth <= 768) { section.style.height = ''; return; }
    section.style.height = `${track.scrollWidth - window.innerWidth + window.innerHeight + 160}px`;
  }

  function update() {
    if (window.innerWidth <= 768) return;
    const rect = section.getBoundingClientRect();
    const totalScroll = section.offsetHeight - window.innerHeight;
    if (totalScroll <= 0) return;
    const progress = Math.min(Math.max(-rect.top / totalScroll, 0), 1);
    const maxShift = track.scrollWidth - window.innerWidth + 80;
    track.style.transform = `translate3d(${-progress * maxShift}px, 0, 0)`;
    if (bar) bar.style.width = `${progress * 100}%`;
  }

  sizeSection();
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', () => { sizeSection(); update(); });
  update();
})();

/* 9. Testimonials Carousel */
(function initTestimonials() {
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.t-dot');
  if (!slides.length) return;
  let current = 0;
  function go(idx) {
    current = (idx + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('active', i === current));
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }
  dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
  setInterval(() => go(current + 1), 5200);
})();

/* 10. Gallery Filters & Lightbox */
(function initGallery() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const items = Array.from(document.querySelectorAll('.gallery-item'));
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      items.forEach((it) => it.classList.toggle('is-hidden', f !== 'all' && it.dataset.cat !== f));
    });
  });

  const lightbox = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImg');
  const caption = document.getElementById('lightboxCaption');
  const closeBtn = document.getElementById('lightboxClose');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');
  if (!lightbox || !img || !caption || !items.length) return;

  let idx = 0;
  function visibleItems() { return items.filter((it) => !it.classList.contains('is-hidden')); }
  function show(i) {
    const vis = visibleItems();
    if (!vis.length) return;
    idx = (i + vis.length) % vis.length;
    img.src = vis[idx].dataset.src || '';
    caption.textContent = vis[idx].dataset.title || '';
  }
  items.forEach((item) => {
    item.addEventListener('click', () => {
      const vis = visibleItems();
      const vIdx = vis.indexOf(item);
      show(vIdx >= 0 ? vIdx : 0);
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });
  function close() { lightbox.classList.remove('is-open'); lightbox.setAttribute('aria-hidden', 'true'); }
  if (closeBtn) closeBtn.addEventListener('click', close);
  if (prevBtn) prevBtn.addEventListener('click', () => show(idx - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => show(idx + 1));
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) close(); });
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });
})();

/* 11. FAQ Accordion */
(function initFaq() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach((item) => {
    const btn = item.querySelector('.faq-q');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const open = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(open));
    });
  });
})();

/* 12. Reservation Form + Coffee Bean Confetti */
(function initReservation() {
  const form = document.getElementById('reservationForm');
  const successBox = document.getElementById('resSuccess');
  const successMsg = document.getElementById('resSuccessMsg');
  const resetBtn = document.getElementById('resReset');
  const confettiCanvas = document.getElementById('confettiCanvas');
  if (!form || !successBox) return;

  function fireBeanConfetti() {
    if (!confettiCanvas || prefersReducedMotion) return;
    const ctx = confettiCanvas.getContext('2d');
    confettiCanvas.width = confettiCanvas.clientWidth;
    confettiCanvas.height = confettiCanvas.clientHeight;
    const beans = Array.from({ length: 40 }, () => ({
      x: confettiCanvas.width * 0.35 + (Math.random() - 0.5) * 140,
      y: confettiCanvas.height * 0.45,
      vx: (Math.random() - 0.5) * 9, vy: -4 - Math.random() * 7,
      rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.2,
      gold: Math.random() > 0.65
    }));
    let frame = 0;
    function draw() {
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      for (const b of beans) {
        b.x += b.vx; b.y += b.vy; b.vy += 0.22; b.rot += b.vr;
        ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.rot);
        ctx.fillStyle = b.gold ? '#d4af37' : '#3d2214';
        ctx.beginPath(); ctx.ellipse(0, 0, 7, 4.5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      if (++frame < 110) requestAnimationFrame(draw);
      else ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
    requestAnimationFrame(draw);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;
    form.querySelectorAll('.field').forEach((field) => {
      const input = field.querySelector('input, select');
      const ok = input && input.checkValidity() && input.value.trim() !== '';
      field.classList.toggle('has-error', !ok);
      if (!ok) valid = false;
    });
    if (!valid) return;
    const name = document.getElementById('resName').value.trim();
    const guests = document.getElementById('resGuests').value;
    const date = document.getElementById('resDate').value;
    if (successMsg) successMsg.textContent = `Thank you, ${name}. Your table for ${guests} on ${date} at Bidholi, Dehradun is confirmed.`;
    form.style.display = 'none';
    successBox.classList.add('is-visible');
    successBox.setAttribute('aria-hidden', 'false');
    fireBeanConfetti();
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset(); form.style.display = 'block';
      successBox.classList.remove('is-visible'); successBox.setAttribute('aria-hidden', 'true');
    });
  }

  const newsletter = document.getElementById('newsletterForm');
  if (newsletter) {
    newsletter.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletter.querySelector('input');
      if (input) { input.value = ''; input.placeholder = 'Subscribed to Private Dispatch ✦'; }
    });
  }
})();
