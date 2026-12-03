/**
 * Brew & Bliss v4 — Luxury Motion, Tasting Sheet Drawer, Sommelier Concierge & 3D Invitation Pass
 */
const MENU = {
  espresso: [
    {
      name: 'Single Origin Espresso', price: '₹220',
      img: 'assets/img/espresso-pour.jpg',
      desc: 'Double ristretto pulled from Chikmagalur Ratnagiri Estate.',
      tags: ['Dark Cacao', 'Molasses'],
      origin: 'Ratnagiri Estate, Chikmagalur', elevation: '1,400m', brew: '93°C • 9-Bar • 1:1.6',
      profile: [{ label: 'Acidity', value: 45 }, { label: 'Body', value: 88 }, { label: 'Sweetness', value: 72 }],
      pairing: 'Pain au Chocolat Noir'
    },
    {
      name: 'Velvet Cortado', price: '₹260',
      img: 'assets/img/prod-velvet-cortado.jpg',
      desc: 'Equal parts syrupy espresso and textured micro-foam.',
      tags: ['Hazelnut', 'Silky'],
      origin: 'Bababudangiri & Sidamo Blend', elevation: '1,650m', brew: '92°C • 60ml • 1:1',
      profile: [{ label: 'Acidity', value: 38 }, { label: 'Body', value: 82 }, { label: 'Sweetness', value: 80 }],
      pairing: 'Toasted Almond Croissant'
    },
    {
      name: 'Artisan Flat White', price: '₹290',
      img: 'assets/img/prod-flat-white.jpg',
      desc: 'Precision-steamed jersey milk over a double espresso base.',
      tags: ['Caramel', 'Balanced'],
      origin: 'Coorg & Huila Reserve', elevation: '1,550m', brew: '92°C • 150ml • Micro-foam',
      profile: [{ label: 'Acidity', value: 40 }, { label: 'Body', value: 78 }, { label: 'Sweetness', value: 85 }],
      pairing: 'Burnt Basque Cheesecake'
    },
    {
      name: '24K Ristretto Gold', price: '₹650', featured: true,
      img: 'assets/img/hero-4.jpg',
      desc: 'Concentrated first-drip extraction crowned with edible 24k gold leaf.',
      tags: ['Signature', '24K Gold'],
      origin: 'Ratnagiri Reserve Micro-Lot', elevation: '1,480m', brew: '93°C • 22s First-Drip',
      profile: [{ label: 'Acidity', value: 42 }, { label: 'Body', value: 96 }, { label: 'Sweetness', value: 88 }],
      pairing: '24K Hazelnut Rocher Tart'
    },
    {
      name: 'Macchiato Classico', price: '₹240',
      img: 'assets/img/prod-macchiato.jpg',
      desc: 'Double shot marked with a spoonful of sweet crema foam.',
      tags: ['Bold', 'Velvet'],
      origin: 'Chikmagalur Washed Arabica', elevation: '1,420m', brew: '93°C • 45ml • Marked',
      profile: [{ label: 'Acidity', value: 48 }, { label: 'Body', value: 85 }, { label: 'Sweetness', value: 70 }],
      pairing: 'Espresso Tiramisu Jar'
    },
    {
      name: 'Affogato Noir', price: '₹340',
      img: 'assets/img/prod-affogato-noir.jpg',
      desc: 'Hot double espresso poured over artisanal Madagascar vanilla gelato.',
      tags: ['Gelato', 'Rich'],
      origin: 'Kerehaklu Estate, India', elevation: '1,350m', brew: '93°C • Tableside Pour',
      profile: [{ label: 'Acidity', value: 30 }, { label: 'Body', value: 92 }, { label: 'Sweetness', value: 94 }],
      pairing: 'Pistachio Kunafa Croissant'
    }
  ],
  pourover: [
    {
      name: 'Panama Geisha Pour Over', price: '₹1,200', featured: true,
      img: 'assets/img/pourover.jpg',
      desc: 'Boquete micro-lot brewed tableside in a V60 crystal dripper.',
      tags: ['Jasmine', 'Bergamot'],
      origin: 'Boquete, Chiriquí, Panama', elevation: '1,850m', brew: '93°C • V60 • 1:16',
      profile: [{ label: 'Acidity', value: 90 }, { label: 'Body', value: 52 }, { label: 'Sweetness', value: 88 }],
      pairing: 'Burnt Basque Cheesecake'
    },
    {
      name: 'Kyoto Slow Drip', price: '₹480',
      img: 'assets/img/prod-kyoto-drip.jpg',
      desc: '14-hour ice-water tower extraction, served over hand-carved ice.',
      tags: ['Floral', 'Cacao Nib'],
      origin: 'Guji Natural, Ethiopia', elevation: '2,050m', brew: '4°C • 14h Glass Tower',
      profile: [{ label: 'Acidity', value: 74 }, { label: 'Body', value: 78 }, { label: 'Sweetness', value: 84 }],
      pairing: 'Pain au Chocolat Noir'
    },
    {
      name: 'Ethiopian Yirgacheffe', price: '₹420',
      img: 'assets/img/prod-yirgacheffe.jpg',
      desc: 'Washed heirloom varietal with tea-like clarity and citrus lift.',
      tags: ['Peach', 'Earl Grey'],
      origin: 'Gedeb, Yirgacheffe', elevation: '2,100m', brew: '94°C • V60 • 2:45',
      profile: [{ label: 'Acidity', value: 88 }, { label: 'Body', value: 48 }, { label: 'Sweetness', value: 82 }],
      pairing: 'Toasted Almond Croissant'
    },
    {
      name: 'Chikmagalur Honey Chemex', price: '₹360',
      img: 'assets/img/prod-honey-chemex.jpg',
      desc: 'Red-honey processed Arabica with lush stone-fruit sweetness.',
      tags: ['Fig', 'Brown Sugar'],
      origin: 'Balmaadi Estate, India', elevation: '1,520m', brew: '92°C • Chemex • 1:15',
      profile: [{ label: 'Acidity', value: 64 }, { label: 'Body', value: 70 }, { label: 'Sweetness', value: 90 }],
      pairing: 'Pistachio Kunafa Croissant'
    },
    {
      name: 'Siphon Reserve', price: '₹540',
      img: 'assets/img/prod-siphon-reserve.jpg',
      desc: 'Vacuum-brewed Kenyan AA for theatrical aroma and crisp acidity.',
      tags: ['Blackcurrant', 'Winey'],
      origin: 'Nyeri, Kenya', elevation: '1,900m', brew: '94°C • Halogen Vacuum',
      profile: [{ label: 'Acidity', value: 92 }, { label: 'Body', value: 68 }, { label: 'Sweetness', value: 76 }],
      pairing: '24K Hazelnut Rocher Tart'
    },
    {
      name: 'Colombian Gesha Aeropress', price: '₹620',
      img: 'assets/img/prod-aeropress-gesha.jpg',
      desc: 'Inverted pressure extraction highlighting candied tangerine.',
      tags: ['Citrus', 'Clean'],
      origin: 'Huila, Colombia', elevation: '1,950m', brew: '91°C • Inverted • 1:14',
      profile: [{ label: 'Acidity', value: 86 }, { label: 'Body', value: 62 }, { label: 'Sweetness', value: 85 }],
      pairing: 'Burnt Basque Cheesecake'
    }
  ],
  signature: [
    {
      name: 'Bliss Noir', price: '₹420', featured: true,
      img: 'assets/img/prod-bliss-noir.jpg',
      desc: 'Applewood-smoked 70% dark chocolate mocha with sea-salt crema.',
      tags: ['Smoked', 'Dark Choc'],
      origin: 'House Dark Roast & Idukki Cacao', elevation: '1,450m', brew: '92°C • Smoked Cloche',
      profile: [{ label: 'Acidity', value: 32 }, { label: 'Body', value: 95 }, { label: 'Sweetness', value: 78 }],
      pairing: 'Espresso Tiramisu Jar'
    },
    {
      name: 'Saffron Rose Latte', price: '₹390',
      img: 'assets/img/prod-saffron-rose.jpg',
      desc: 'Kashmiri kesar and Damascus rosewater infused into velvety espresso.',
      tags: ['Kesar', 'Floral'],
      origin: 'Pampore Saffron & Coorg Arabica', elevation: '1,500m', brew: '91°C • Infused Micro-foam',
      profile: [{ label: 'Acidity', value: 36 }, { label: 'Body', value: 76 }, { label: 'Sweetness', value: 86 }],
      pairing: 'Pistachio Kunafa Croissant'
    },
    {
      name: 'Cardamom Jaggery Cortado', price: '₹320',
      img: 'assets/img/prod-cardamom-cortado.jpg',
      desc: 'Crushed green elaichi and palm jaggery melted into double espresso.',
      tags: ['Spiced', 'Heritage'],
      origin: 'Idukki Spice & Chikmagalur', elevation: '1,400m', brew: '92°C • Spiced Ristretto',
      profile: [{ label: 'Acidity', value: 35 }, { label: 'Body', value: 84 }, { label: 'Sweetness', value: 88 }],
      pairing: 'Toasted Almond Croissant'
    },
    {
      name: 'Truffle Hazelnut Mocha', price: '₹460',
      img: 'assets/img/prod-truffle-mocha.jpg',
      desc: 'Roasted Piedmont hazelnut praline with a whisper of black truffle.',
      tags: ['Nutty', 'Decadent'],
      origin: 'Piedmont & Ratnagiri Estate', elevation: '1,420m', brew: '92°C • Praline Emulsion',
      profile: [{ label: 'Acidity', value: 28 }, { label: 'Body', value: 92 }, { label: 'Sweetness', value: 84 }],
      pairing: '24K Hazelnut Rocher Tart'
    },
    {
      name: 'Spiced Tonka Cappuccino', price: '₹380',
      img: 'assets/img/prod-tonka-cappuccino.jpg',
      desc: 'Grated tonka bean and Madagascar vanilla dusted over micro-foam.',
      tags: ['Vanilla', 'Warm'],
      origin: 'Single-Estate Mysore Nuggets', elevation: '1,380m', brew: '92°C • Velvety Foam',
      profile: [{ label: 'Acidity', value: 38 }, { label: 'Body', value: 80 }, { label: 'Sweetness', value: 82 }],
      pairing: 'Pain au Chocolat Noir'
    },
    {
      name: 'Filter Kaapi Royale', price: '₹280',
      img: 'assets/img/prod-filter-kaapi.jpg',
      desc: 'Traditional brass-decanted South Indian chicory-free Reserve.',
      tags: ['Heritage', 'Velvet'],
      origin: 'Baba Budangiri, Karnataka', elevation: '1,500m', brew: '95°C • Brass Davara',
      profile: [{ label: 'Acidity', value: 34 }, { label: 'Body', value: 90 }, { label: 'Sweetness', value: 79 }],
      pairing: 'Burnt Basque Cheesecake'
    }
  ],
  cold: [
    {
      name: '72-Hour Nitro Cold Brew', price: '₹340', featured: true,
      img: 'assets/img/prod-nitro-coldbrew.jpg',
      desc: 'Nitrogen-infused cold extraction with a cascading stout-like head.',
      tags: ['Creamy', 'Zero Sugar'],
      origin: 'Chikmagalur & Sumatra Blend', elevation: '1,550m', brew: '3°C • 72h Steep + N2',
      profile: [{ label: 'Acidity', value: 35 }, { label: 'Body', value: 90 }, { label: 'Sweetness', value: 74 }],
      pairing: 'Pain au Chocolat Noir'
    },
    {
      name: 'Artisanal Espresso Tonic', price: '₹320',
      img: 'assets/img/prod-espresso-tonic.jpg',
      desc: 'Botanical quinine tonic, rosemary sprig, and bright Ethiopian shot.',
      tags: ['Crisp', 'Citrus'],
      origin: 'Yirgacheffe Washed', elevation: '2,000m', brew: '93°C Shot • Chilled Tonic',
      profile: [{ label: 'Acidity', value: 88 }, { label: 'Body', value: 45 }, { label: 'Sweetness', value: 64 }],
      pairing: 'Burnt Basque Cheesecake'
    },
    {
      name: 'Cascara Fizz', price: '₹290',
      img: 'assets/img/prod-cascara-fizz.jpg',
      desc: 'Sparkling sun-dried coffee cherry infusion with blood orange.',
      tags: ['Hibiscus', 'Refreshing'],
      origin: 'Panama Boquete Husk', elevation: '1,800m', brew: 'Cold Steep • Carbonated',
      profile: [{ label: 'Acidity', value: 82 }, { label: 'Body', value: 38 }, { label: 'Sweetness', value: 76 }],
      pairing: 'Toasted Almond Croissant'
    },
    {
      name: 'Salted Caramel Cold Foam', price: '₹360',
      img: 'assets/img/prod-salted-caramel.jpg',
      desc: 'Slow-steeped cold brew topped with whipped Fleur de Sel cream.',
      tags: ['Sweet', 'Savory'],
      origin: 'Colombian Supremo', elevation: '1,650m', brew: '4°C • 24h Steep',
      profile: [{ label: 'Acidity', value: 42 }, { label: 'Body', value: 84 }, { label: 'Sweetness', value: 90 }],
      pairing: '24K Hazelnut Rocher Tart'
    },
    {
      name: 'Barrel-Aged Cold Brew', price: '₹450',
      img: 'assets/img/prod-barrel-coldbrew.jpg',
      desc: 'Rested 30 days in charred oak barrels for bourbon-like depth.',
      tags: ['Oak', 'Vanilla'],
      origin: 'El Salvador Bourbon Lot', elevation: '1,700m', brew: '30-Day Charred Oak',
      profile: [{ label: 'Acidity', value: 40 }, { label: 'Body', value: 92 }, { label: 'Sweetness', value: 82 }],
      pairing: 'Espresso Tiramisu Jar'
    },
    {
      name: 'Coconut Cold Brew', price: '₹330',
      img: 'assets/img/prod-coconut-coldbrew.jpg',
      desc: 'Tender coconut water topped with a silky cold-brew float.',
      tags: ['Tropical', 'Light'],
      origin: 'Malabar & Coorg Reserve', elevation: '1,350m', brew: 'Chilled • Layered Float',
      profile: [{ label: 'Acidity', value: 48 }, { label: 'Body', value: 58 }, { label: 'Sweetness', value: 84 }],
      pairing: 'Pistachio Kunafa Croissant'
    }
  ],
  patisserie: [
    {
      name: 'Pain au Chocolat Noir', price: '₹280',
      img: 'assets/img/prod-pain-chocolat.jpg',
      desc: '27-layer French butter croissant folded around Valrhona batons.',
      tags: ['Flaky', 'Valrhona'],
      origin: 'Normandy Butter & 70% Valrhona', elevation: 'Artisan Bake', brew: '27-Layer Lamination',
      profile: [{ label: 'Richness', value: 84 }, { label: 'Crispness', value: 92 }, { label: 'Sweetness', value: 68 }],
      pairing: 'Single Origin Espresso'
    },
    {
      name: 'Toasted Almond Croissant', price: '₹280',
      img: 'assets/img/croissant.jpg',
      desc: 'Twice-baked with frangipane cream and caramelized almond flakes.',
      tags: ['Nutty', 'Warm'],
      origin: 'Mamra Almonds & French Butter', elevation: 'Artisan Bake', brew: 'Twice-Baked • 195°C',
      profile: [{ label: 'Richness', value: 86 }, { label: 'Crispness', value: 84 }, { label: 'Sweetness', value: 78 }],
      pairing: 'Velvet Cortado'
    },
    {
      name: 'Espresso Tiramisu Jar', price: '₹360', featured: true,
      img: 'assets/img/prod-tiramisu-jar.jpg',
      desc: 'Mascarpone zabaglione layered with Bliss Noir-soaked savoiardi.',
      tags: ['Signature', 'Rich'],
      origin: 'Lombardy Mascarpone & Bliss Noir', elevation: 'Chilled Set', brew: '24h Cold-Set',
      profile: [{ label: 'Richness', value: 94 }, { label: 'Crispness', value: 35 }, { label: 'Sweetness', value: 82 }],
      pairing: 'Bliss Noir'
    },
    {
      name: 'Burnt Basque Cheesecake', price: '₹380',
      img: 'assets/img/prod-basque-cheesecake.jpg',
      desc: 'Caramelized crust with a molten, vanilla-bean custard center.',
      tags: ['Creamy', 'Crust'],
      origin: 'San Sebastián Style • Vanilla Bean', elevation: 'Artisan Bake', brew: 'High-Heat Caramelized',
      profile: [{ label: 'Richness', value: 92 }, { label: 'Crispness', value: 48 }, { label: 'Sweetness', value: 80 }],
      pairing: 'Panama Geisha Pour Over'
    },
    {
      name: '24K Hazelnut Rocher Tart', price: '₹420',
      img: 'assets/img/prod-rocher-tart.jpg',
      desc: 'Crisp cacao pâte sucrée filled with gianduja ganache.',
      tags: ['Gold Leaf', 'Crisp'],
      origin: 'Piedmont Gianduja & 24K Gold', elevation: 'Patisserie Bench', brew: 'Tempered Ganache',
      profile: [{ label: 'Richness', value: 96 }, { label: 'Crispness', value: 78 }, { label: 'Sweetness', value: 84 }],
      pairing: '24K Ristretto Gold'
    },
    {
      name: 'Pistachio Kunafa Croissant', price: '₹340',
      img: 'assets/img/prod-pistachio-kunafa.jpg',
      desc: 'Crisp kataifi pastry and roasted Iranian pistachio praline.',
      tags: ['Crunchy', 'Pistachio'],
      origin: 'Iranian Pistachio & Kataifi', elevation: 'Artisan Bake', brew: 'Butter-Toasted Crunch',
      profile: [{ label: 'Richness', value: 88 }, { label: 'Crispness', value: 95 }, { label: 'Sweetness', value: 80 }],
      pairing: 'Saffron Rose Latte'
    }
  ]
};

const CATEGORY_META = {
  espresso: { num: '01 / ESPRESSO BAR', title: 'Espresso Bar', desc: 'Precision 9-bar extractions pulled from single-estate Chikmagalur and Ethiopian lots.', img: 'assets/img/espresso-cup.jpg' },
  pourover: { num: '02 / POUR OVER', title: 'Pour Over & Slow Brew', desc: 'Hand-poured crystal V60, Chemex, and 14-hour Kyoto ice-drip extractions.', img: 'assets/img/pourover.jpg' },
  signature: { num: '03 / SIGNATURES', title: 'Signature Creations', desc: 'Bespoke house infusions marrying rare spices, smoked cacao, and espresso.', img: 'assets/img/prod-bliss-noir.jpg' },
  cold: { num: '04 / COLD BAR', title: 'Cold Bar', desc: '72-hour cold extractions, nitro cascades, and botanical espresso tonics.', img: 'assets/img/prod-barrel-coldbrew.jpg' },
  patisserie: { num: '05 / PATISSERIE', title: 'Patisserie', desc: 'Laminated French viennoiserie and single-origin cacao desserts.', img: 'assets/img/croissant.jpg' }
};

function findMenuItemByName(name) {
  for (const [category, items] of Object.entries(MENU)) {
    const item = items.find((entry) => entry.name === name);
    if (item) return { item, category };
  }
  return null;
}

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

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

/* 2. Preloader-Synced Hero Choreography */
(function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) {
    document.body.classList.add('hero-ready');
    return;
  }

  let heroTriggered = false;
  function revealHero() {
    if (heroTriggered) return;
    heroTriggered = true;
    document.body.classList.add('hero-ready');
  }

  if (sessionStorage.getItem('bb_loaded')) {
    preloader.remove();
    requestAnimationFrame(revealHero);
    return;
  }

  const percentEl = document.getElementById('preloaderPercent');
  const liquid = document.getElementById('preloaderLiquid');
  const duration = prefersReducedMotion ? 120 : 1000;
  const start = performance.now();

  setTimeout(revealHero, 2200);

  function tick(now) {
    const t = Math.min((now - start) / duration, 1);
    if (percentEl) percentEl.textContent = Math.floor(t * 100);
    if (liquid) liquid.setAttribute('y', (105 - t * 70).toFixed(1));
    if (t < 1) requestAnimationFrame(tick);
    else {
      sessionStorage.setItem('bb_loaded', '1');
      setTimeout(() => {
        preloader.classList.add('is-done');
        revealHero();
      }, 140);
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

/* 5. Shared rAF Loop (GPU Cursor + Marquee + Gentle Parallax) */
(function initSharedLoop() {
  if (prefersReducedMotion) return;
  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  const label = document.querySelector('.cursor-label');
  const forward = document.querySelector('.marquee-track--forward');
  const parallaxImgs = Array.from(document.querySelectorAll('[data-parallax]'));

  let mx = -100, my = -100, rx = -100, ry = -100;
  let offsetF = 0, lastScroll = window.scrollY, velocity = 0;

  if (hasFinePointer) {
    window.addEventListener('pointermove', (e) => {
      mx = e.clientX; my = e.clientY;
      if (dot) dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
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
  }

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    velocity = Math.min(Math.abs(y - lastScroll) * 0.06, 2.2);
    lastScroll = y;
  }, { passive: true });

  function tick() {
    if (ring && hasFinePointer) {
      rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
    }
    if (forward) {
      velocity *= 0.94;
      offsetF = (offsetF - (0.032 + velocity * 0.035)) % 50;
      forward.style.transform = `translate3d(${offsetF}%, 0, 0)`;
    }
    if (parallaxImgs.length) {
      const vh = window.innerHeight;
      for (const img of parallaxImgs) {
        const rect = img.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > vh) continue;
        const progress = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
        const shift = Math.max(-18, Math.min(18, progress * -28));
        img.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0)`;
      }
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();

/* 5b. Magnetic Buttons & Brushed-Gold Card Sheen */
(function initInteractions() {
  if (prefersReducedMotion || !hasFinePointer) return;

  document.querySelectorAll('.magnetic').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const rect = el.getBoundingClientRect();
      const dx = Math.max(-14, Math.min(14, (e.clientX - (rect.left + rect.width / 2)) * 0.26));
      const dy = Math.max(-14, Math.min(14, (e.clientY - (rect.top + rect.height / 2)) * 0.26));
      el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });
    el.addEventListener('pointerleave', () => {
      el.style.transform = '';
    });
  });

  document.querySelectorAll('.trio-card, .exp-box, .contact-panel, .reserve-card-inner').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(0)}px`);
      card.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(0)}px`);
    });
  });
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

/* 7. Menu Tabs, Sticky Category Card & Sommelier Tasting Sheet Drawer */
(function initMenu() {
  const grid = document.getElementById('menuGrid');
  const tabs = document.querySelectorAll('.menu-tab');
  const indicator = document.querySelector('.menu-tab-indicator');
  const catImg = document.getElementById('menuCategoryImg');
  const catEyebrow = document.getElementById('menuCategoryEyebrow');
  const catTitle = document.getElementById('menuCategoryTitle');
  const catDesc = document.getElementById('menuCategoryDesc');
  if (!grid || !tabs.length) return;

  const drawer = document.getElementById('tastingDrawer');
  const backdrop = document.getElementById('tastingBackdrop');
  const closeBtn = document.getElementById('tastingClose');
  const pairingBtn = document.getElementById('tastingPairingBtn');
  let activePairingName = '';

  function openTastingSheet(itemName) {
    if (!drawer || !backdrop) return;
    const found = findMenuItemByName(itemName);
    if (!found) return;
    const { item, category } = found;
    const meta = CATEGORY_META[category];

    const catEl = document.getElementById('tastingCategory');
    const imgEl = document.getElementById('tastingImg');
    const featEl = document.getElementById('tastingFeatured');
    const titleEl = document.getElementById('tastingTitle');
    const priceEl = document.getElementById('tastingPrice');
    const descEl = document.getElementById('tastingDesc');
    const tagsEl = document.getElementById('tastingTags');
    const originEl = document.getElementById('tastingOrigin');
    const elevEl = document.getElementById('tastingElevation');
    const brewEl = document.getElementById('tastingBrew');
    const profileEl = document.getElementById('tastingProfile');
    const pairImgEl = document.getElementById('tastingPairingImg');
    const pairNameEl = document.getElementById('tastingPairingName');
    const pairPriceEl = document.getElementById('tastingPairingPrice');
    const pairNoteEl = document.getElementById('tastingPairingNote');
    const reserveLink = document.getElementById('tastingReserveLink');

    if (imgEl && item.img) { imgEl.src = item.img; imgEl.alt = item.name; }
    if (catEl && meta) catEl.textContent = meta.num;
    if (featEl) featEl.hidden = !item.featured;
    if (titleEl) titleEl.textContent = item.name;
    if (priceEl) priceEl.textContent = item.price;
    if (descEl) descEl.textContent = item.desc;
    if (tagsEl) tagsEl.innerHTML = item.tags.map((t) => `<span>${t}</span>`).join('');
    if (originEl) originEl.textContent = item.origin;
    if (elevEl) elevEl.textContent = item.elevation;
    if (brewEl) brewEl.textContent = item.brew;

    if (profileEl) {
      profileEl.innerHTML = item.profile.map((p) => `
        <div class="profile-row">
          <div class="profile-row-head"><span>${p.label}</span><span>${p.value}%</span></div>
          <div class="profile-bar"><div class="profile-bar-fill" style="--pct:${p.value}%"></div></div>
        </div>
      `).join('');
    }

    const paired = findMenuItemByName(item.pairing);
    if (paired && pairingBtn) {
      activePairingName = paired.item.name;
      if (pairImgEl && paired.item.img) { pairImgEl.src = paired.item.img; pairImgEl.alt = paired.item.name; }
      if (pairNameEl) pairNameEl.textContent = paired.item.name;
      if (pairPriceEl) pairPriceEl.textContent = paired.item.price;
      if (pairNoteEl) pairNoteEl.textContent = paired.item.desc;
      pairingBtn.hidden = false;
    } else if (pairingBtn) {
      pairingBtn.hidden = true;
    }

    if (reserveLink) reserveLink.href = `reserve.html?tasting=${encodeURIComponent(item.name)}`;

    drawer.classList.add('is-open');
    backdrop.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    backdrop.setAttribute('aria-hidden', 'false');
    if (closeBtn) closeBtn.focus();
  }

  function closeTastingSheet() {
    if (!drawer || !backdrop) return;
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    backdrop.setAttribute('aria-hidden', 'true');
  }

  if (closeBtn) closeBtn.addEventListener('click', closeTastingSheet);
  if (backdrop) backdrop.addEventListener('click', closeTastingSheet);
  if (pairingBtn) {
    pairingBtn.addEventListener('click', () => {
      if (activePairingName) openTastingSheet(activePairingName);
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) closeTastingSheet();
  });

  function moveIndicator(tab) {
    if (!indicator || !tab) return;
    indicator.style.left = `${tab.offsetLeft}px`;
    indicator.style.width = `${tab.offsetWidth}px`;
  }

  function swapCategoryImage(meta) {
    if (!meta || !catImg) return;
    if (catEyebrow) catEyebrow.textContent = meta.num;
    if (catTitle) catTitle.textContent = meta.title;
    if (catDesc) catDesc.textContent = meta.desc;
    if (catImg.getAttribute('src') === meta.img) return;
    catImg.classList.add('is-fading');
    setTimeout(() => {
      catImg.src = meta.img;
      catImg.alt = meta.title;
      const done = () => catImg.classList.remove('is-fading');
      catImg.onload = done;
      setTimeout(done, 120);
    }, 160);
  }

  function renderCategory(cat) {
    const items = MENU[cat] || [];
    swapCategoryImage(CATEGORY_META[cat]);

    grid.innerHTML = items.map((item, idx) => `
      <article class="menu-row" style="--i:${idx}" role="button" tabindex="0" data-item-name="${item.name}" data-cursor="Notes">
        <div class="menu-row-head">
          <h3 class="menu-row-title">${item.name}</h3>
          ${item.featured ? '<span class="menu-row-badge">&#10022; Signature</span>' : ''}
          <span class="menu-row-leader"></span>
          <span class="menu-row-price">${item.price}</span>
        </div>
        <p class="menu-row-desc">${item.desc}</p>
        <div class="menu-row-foot">
          <div class="menu-row-tags">
            ${item.tags.map((t) => `<span class="menu-tag">${t}</span>`).join(' &bull; ')}
          </div>
          <span class="menu-row-cue">Tasting Notes &rarr;</span>
        </div>
      </article>
    `).join('');
  }

  grid.addEventListener('click', (e) => {
    const row = e.target.closest('.menu-row');
    if (row && row.dataset.itemName) openTastingSheet(row.dataset.itemName);
  });
  grid.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const row = e.target.closest('.menu-row');
    if (row && row.dataset.itemName) {
      e.preventDefault();
      openTastingSheet(row.dataset.itemName);
    }
  });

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

/* 7b. 3-Step Coffee Sommelier Pairing Concierge */
(function initSommelier() {
  const triggers = document.querySelectorAll('[data-open-sommelier]');
  if (!triggers.length) return;

  const backdrop = document.createElement('div');
  backdrop.className = 'sommelier-backdrop';
  backdrop.id = 'sommelierBackdrop';
  backdrop.setAttribute('aria-hidden', 'true');
  backdrop.innerHTML = `
    <div class="sommelier-modal" role="dialog" aria-modal="true" aria-labelledby="sommelierQuestion">
      <button type="button" class="sommelier-close" id="sommelierClose" aria-label="Close Sommelier">&times;</button>
      <div class="sommelier-progress-head">
        <span class="sommelier-step-label" id="sommelierStepLabel">STEP 01 / 03</span>
        <span class="section-eyebrow" style="margin:0">PRIVATE CONCIERGE</span>
      </div>
      <div class="sommelier-progress-track"><div class="sommelier-progress-fill" id="sommelierProgress"></div></div>
      <div id="sommelierBody"></div>
    </div>
  `;
  document.body.appendChild(backdrop);

  const bodyEl = document.getElementById('sommelierBody');
  const stepLabel = document.getElementById('sommelierStepLabel');
  const progressEl = document.getElementById('sommelierProgress');
  const closeBtn = document.getElementById('sommelierClose');

  const STEPS = [
    {
      key: 'palate',
      question: 'Which aroma profile calls to you tonight?',
      options: [
        { value: 'floral', title: 'Bright & Floral', sub: 'Jasmine, bergamot, and tea-like clarity' },
        { value: 'velvet', title: 'Velvet & Spiced', sub: 'Saffron, cardamom, and silky micro-foam' },
        { value: 'dark', title: 'Dark & Smoked', sub: '70% cacao, charred oak, and 24K richness' },
        { value: 'botanical', title: 'Crisp & Botanical', sub: 'Citrus lift, sparkling cascara, and tonic' }
      ]
    },
    {
      key: 'temp',
      question: 'How would you like it poured?',
      options: [
        { value: 'hot', title: 'Warmed Porcelain', sub: 'Slow-steamed or tableside V60 extraction' },
        { value: 'iced', title: 'Hand-Carved Ice', sub: 'Chilled slow-drip, nitro cascade, or tonic' }
      ]
    },
    {
      key: 'pastry',
      question: 'And to accompany your cup?',
      options: [
        { value: 'flaky', title: 'Flaky Viennoiserie', sub: '27-layer laminated butter or toasted almond' },
        { value: 'cacao', title: 'Decadent Cacao', sub: 'Gianduja ganache, 24K gold, or mascarpone' },
        { value: 'creamy', title: 'Molten & Creamy', sub: 'Caramelized Burnt Basque cheesecake' }
      ]
    }
  ];

  const COFFEE_MAP = {
    'floral:hot': 'Panama Geisha Pour Over',
    'floral:iced': 'Kyoto Slow Drip',
    'velvet:hot': 'Saffron Rose Latte',
    'velvet:iced': 'Salted Caramel Cold Foam',
    'dark:hot': 'Bliss Noir',
    'dark:iced': 'Barrel-Aged Cold Brew',
    'botanical:hot': 'Siphon Reserve',
    'botanical:iced': 'Artisanal Espresso Tonic'
  };

  const PASTRY_MAP = {
    flaky: 'Pistachio Kunafa Croissant',
    cacao: '24K Hazelnut Rocher Tart',
    creamy: 'Burnt Basque Cheesecake'
  };

  let state = { step: 0, palate: '', temp: '', pastry: '' };

  function render() {
    if (state.step < STEPS.length) {
      const s = STEPS[state.step];
      if (stepLabel) stepLabel.textContent = `STEP 0${state.step + 1} / 03`;
      if (progressEl) progressEl.style.width = `${((state.step + 1) / 3) * 100}%`;
      bodyEl.innerHTML = `
        <h2 class="sommelier-question" id="sommelierQuestion">${s.question}</h2>
        <div class="sommelier-options">
          ${s.options.map((o) => `
            <button type="button" class="sommelier-opt" data-choice="${o.value}">
              <strong>${o.title}</strong>
              <span>${o.sub}</span>
            </button>
          `).join('')}
        </div>
      `;
      return;
    }

    const coffeeName = COFFEE_MAP[`${state.palate}:${state.temp}`] || '24K Ristretto Gold';
    const pastryName = PASTRY_MAP[state.pastry] || 'Espresso Tiramisu Jar';
    const coffee = findMenuItemByName(coffeeName)?.item;
    const pastry = findMenuItemByName(pastryName)?.item;
    if (stepLabel) stepLabel.textContent = 'YOUR CURATED PAIRING';
    if (progressEl) progressEl.style.width = '100%';

    const combined = `${coffee.name} + ${pastry.name}`;
    bodyEl.innerHTML = `
      <h2 class="sommelier-question" id="sommelierQuestion">Prepared for Your Evening</h2>
      <div class="sommelier-result-grid">
        <div class="sommelier-pick">
          <span class="sommelier-pick-type">The Pour</span>
          <h4>${coffee.name}</h4>
          <span class="sommelier-pick-price">${coffee.price}</span>
          <p>${coffee.origin} &bull; ${coffee.brew}</p>
        </div>
        <div class="sommelier-pick">
          <span class="sommelier-pick-type">The Patisserie</span>
          <h4>${pastry.name}</h4>
          <span class="sommelier-pick-price">${pastry.price}</span>
          <p>${pastry.desc}</p>
        </div>
      </div>
      <p class="sommelier-rationale">&ldquo;The ${coffee.tags[0].toLowerCase()} aromatics of ${coffee.name} elevate the ${pastry.tags[0].toLowerCase()} texture of our ${pastry.name}.&rdquo;</p>
      <div class="sommelier-actions">
        <a href="reserve.html?tasting=${encodeURIComponent(combined)}" class="btn btn-primary magnetic">
          <span class="btn-text">Reserve This Pairing</span><span class="btn-shine"></span>
        </a>
        <button type="button" class="btn btn-outline" id="sommelierReset">Consult Again</button>
      </div>
    `;
  }

  function openModal() {
    state = { step: 0, palate: '', temp: '', pastry: '' };
    render();
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
  }

  triggers.forEach((btn) => btn.addEventListener('click', openModal));
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', (e) => { if (e.target === backdrop) closeModal(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop.classList.contains('is-open')) closeModal();
  });

  bodyEl.addEventListener('click', (e) => {
    const opt = e.target.closest('.sommelier-opt');
    if (opt) {
      const key = STEPS[state.step].key;
      state[key] = opt.dataset.choice;
      state.step += 1;
      render();
      return;
    }
    if (e.target.closest('#sommelierReset')) {
      state = { step: 0, palate: '', temp: '', pastry: '' };
      render();
    }
  });
})();

/* 8. Horizontal-Scroll Journey (Dynamic Height — No Blank Viewport) */
(function initJourney() {
  const section = document.getElementById('journey');
  const track = document.getElementById('journeyTrack');
  const bar = document.getElementById('journeyProgressBar');
  if (!section || !track) return;

  function sizeSection() {
    if (window.innerWidth <= 768) { section.style.height = ''; return; }
    const maxShift = Math.max(0, track.scrollWidth - window.innerWidth + 80);
    if (maxShift <= 0) {
      section.style.height = 'auto';
      track.style.transform = '';
      return;
    }
    section.style.height = `${window.innerHeight + maxShift}px`;
  }

  function update() {
    if (window.innerWidth <= 768) return;
    const maxShift = Math.max(0, track.scrollWidth - window.innerWidth + 80);
    if (maxShift <= 0) return;
    const rect = section.getBoundingClientRect();
    const totalScroll = section.offsetHeight - window.innerHeight;
    if (totalScroll <= 0) return;
    const progress = Math.min(Math.max(-rect.top / totalScroll, 0), 1);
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

/* 12. Reservation Form + 3D Gold-Foil Invitation Pass + PNG Download */
(function initReservation() {
  const form = document.getElementById('reservationForm');
  const successBox = document.getElementById('resSuccess');
  const successMsg = document.getElementById('resSuccessMsg');
  const resetBtn = document.getElementById('resReset');
  const confettiCanvas = document.getElementById('confettiCanvas');
  if (!form || !successBox) return;

  const tastingBanner = document.getElementById('tastingBanner');
  const tastingBannerText = document.getElementById('tastingBannerText');
  const tastingBannerClear = document.getElementById('tastingBannerClear');
  let selectedTasting = new URLSearchParams(window.location.search).get('tasting') || '';

  if (selectedTasting && tastingBanner && tastingBannerText) {
    tastingBannerText.textContent = selectedTasting;
    tastingBanner.hidden = false;
  }
  if (tastingBannerClear && tastingBanner) {
    tastingBannerClear.addEventListener('click', () => {
      selectedTasting = '';
      tastingBanner.hidden = true;
    });
  }

  const invitePass = document.getElementById('invitePass');
  const downloadPassBtn = document.getElementById('downloadPassBtn');
  let lastPassData = null;

  if (invitePass && hasFinePointer && !prefersReducedMotion) {
    invitePass.addEventListener('pointermove', (e) => {
      const rect = invitePass.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      invitePass.style.setProperty('--rx', `${((0.5 - py) * 10).toFixed(2)}deg`);
      invitePass.style.setProperty('--ry', `${((px - 0.5) * 12).toFixed(2)}deg`);
      invitePass.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
      invitePass.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
    });
    invitePass.addEventListener('pointerleave', () => {
      invitePass.style.setProperty('--rx', '0deg');
      invitePass.style.setProperty('--ry', '0deg');
    });
  }

  function formatDisplayDate(raw) {
    const dt = new Date(`${raw}T00:00:00`);
    if (Number.isNaN(dt.getTime())) return raw;
    return dt.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase();
  }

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
    const dateRaw = document.getElementById('resDate').value;
    const timeSelect = document.getElementById('resTime');
    const guestsSelect = document.getElementById('resGuests');
    const timeLabel = timeSelect.options[timeSelect.selectedIndex]?.text || timeSelect.value;
    const guestsLabel = guestsSelect.options[guestsSelect.selectedIndex]?.text || guestsSelect.value;
    const formattedDate = formatDisplayDate(dateRaw);
    const passNum = `NO. ${String(Math.floor(14 + Math.random() * 85)).padStart(3, '0')}`;

    lastPassData = { name, date: formattedDate, time: timeLabel, guests: guestsLabel, passNum, tasting: selectedTasting };

    if (successMsg) successMsg.textContent = `Thank you, ${name}. Your table for ${guestsSelect.value} on ${formattedDate} at Bidholi, Dehradun is confirmed.`;

    const elNum = document.getElementById('passNumber');
    const elGuest = document.getElementById('passGuest');
    const elDate = document.getElementById('passDate');
    const elTime = document.getElementById('passTime');
    const elGuests = document.getElementById('passGuests');
    const elTastingRow = document.getElementById('passTastingRow');
    const elTasting = document.getElementById('passTasting');

    if (elNum) elNum.textContent = passNum;
    if (elGuest) elGuest.textContent = name;
    if (elDate) elDate.textContent = formattedDate;
    if (elTime) elTime.textContent = timeLabel.split('—')[0].trim();
    if (elGuests) elGuests.textContent = guestsLabel.split('(')[0].trim();
    if (elTastingRow && elTasting) {
      elTastingRow.hidden = !selectedTasting;
      elTasting.textContent = selectedTasting;
    }

    form.style.display = 'none';
    if (tastingBanner) tastingBanner.hidden = true;
    successBox.classList.add('is-visible');
    successBox.setAttribute('aria-hidden', 'false');
    fireBeanConfetti();
  });

  if (downloadPassBtn) {
    downloadPassBtn.addEventListener('click', () => {
      if (!lastPassData) return;
      const canvas = document.createElement('canvas');
      canvas.width = 1200;
      canvas.height = 700;
      const ctx = canvas.getContext('2d');

      const grad = ctx.createRadialGradient(960, 120, 40, 600, 350, 900);
      grad.addColorStop(0, '#2c1b11');
      grad.addColorStop(1, '#0b0705');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1200, 700);

      ctx.strokeStyle = '#d4af37';
      ctx.lineWidth = 3;
      ctx.strokeRect(36, 36, 1128, 628);
      ctx.strokeStyle = 'rgba(243, 220, 140, 0.28)';
      ctx.lineWidth = 1;
      ctx.strokeRect(50, 50, 1100, 600);

      ctx.beginPath();
      ctx.arc(120, 118, 32, 0, Math.PI * 2);
      ctx.strokeStyle = '#d4af37';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#f3dc8c';
      ctx.font = '600 22px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('B&B', 120, 126);

      ctx.fillStyle = '#c8a27a';
      ctx.font = '500 18px sans-serif';
      ctx.fillText('PRIVATE INVITATION', 600, 124);

      ctx.fillStyle = '#f3dc8c';
      ctx.textAlign = 'right';
      ctx.fillText(lastPassData.passNum, 1110, 124);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#8e7e6f';
      ctx.font = '500 16px sans-serif';
      ctx.fillText('BIDHOLI NOCTURNE', 90, 235);

      ctx.fillStyle = '#f3dc8c';
      ctx.font = '400 58px Georgia, serif';
      ctx.fillText(lastPassData.name, 90, 305);

      ctx.strokeStyle = 'rgba(212, 175, 55, 0.3)';
      ctx.beginPath();
      ctx.moveTo(90, 355);
      ctx.lineTo(1110, 355);
      ctx.stroke();

      const cols = [
        ['DATE', lastPassData.date, 90],
        ['SEATING', lastPassData.time.split('—')[0].trim(), 450],
        ['PARTY', lastPassData.guests.split('(')[0].trim(), 820]
      ];
      for (const [lbl, val, x] of cols) {
        ctx.fillStyle = '#8e7e6f';
        ctx.font = '500 15px sans-serif';
        ctx.fillText(lbl, x, 405);
        ctx.fillStyle = '#f5efe6';
        ctx.font = '400 30px Georgia, serif';
        ctx.fillText(val, x, 448);
      }

      if (lastPassData.tasting) {
        ctx.fillStyle = '#8e7e6f';
        ctx.font = '500 15px sans-serif';
        ctx.fillText('CURATED SELECTION', 90, 520);
        ctx.fillStyle = '#f3dc8c';
        ctx.font = 'italic 26px Georgia, serif';
        ctx.fillText(lastPassData.tasting, 90, 558);
      }

      ctx.fillStyle = '#c8a27a';
      ctx.font = '500 16px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('BIDHOLI, NEAR UPES COLLEGE  •  DEHRADUN, UTTARAKHAND 248007', 600, 622);

      const link = document.createElement('a');
      link.download = 'Brew-and-Bliss-Invitation.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset(); form.style.display = 'block';
      if (selectedTasting && tastingBanner) tastingBanner.hidden = false;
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
