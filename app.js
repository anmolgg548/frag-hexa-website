// 12 Gradient Themes
const gradientThemes = [
  { id: 'violet-blue', name: 'Violet Blue', c1: '#f92edc', c2: '#811fee', c3: '#001af5', accent: '#811fee', btnText: '#ffffff' },
  { id: 'cyber-pink', name: 'Cyber Pink', c1: '#0ad3fa', c2: '#c74d97', c3: '#e20c75', accent: '#e20c75', btnText: '#ffffff' },
  { id: 'emerald-cobalt', name: 'Emerald Cobalt', c1: '#12f55d', c2: '#079ba5', c3: '#1320ac', accent: '#079ba5', btnText: '#ffffff' },
  { id: 'ocean-royal', name: 'Ocean Royal', c1: '#0de7fa', c2: '#079ba5', c3: '#1203fa', accent: '#0284c7', btnText: '#ffffff' },
  { id: 'solar-flare', name: 'Solar Flare', c1: '#ffe33f', c2: '#ff9933', c3: '#f22920', accent: '#ea580c', btnText: '#0f172a' },
  { id: 'coral-crimson', name: 'Coral Crimson', c1: '#fffbd8', c2: '#df3d4d', c3: '#ec0958', accent: '#ec0958', btnText: '#0f172a' },
  { id: 'lime-aqua', name: 'Lime Aqua', c1: '#fbe240', c2: '#8ff090', c3: '#0ffcef', accent: '#059669', btnText: '#0f172a' },
  { id: 'magenta-electric', name: 'Neon Magenta', c1: '#ff026a', c2: '#ab18a2', c3: '#3d25ed', accent: '#ab18a2', btnText: '#ffffff' },
  { id: 'indigo-orchid', name: 'Indigo Orchid', c1: '#3c4487', c2: '#8935ca', c3: '#d5539e', accent: '#8935ca', btnText: '#ffffff' },
  { id: 'sunset-rose', name: 'Sunset Gold', c1: '#edb315', c2: '#dc3b6f', c3: '#faa62f', accent: '#dc3b6f', btnText: '#ffffff' },
  { id: 'meadow-teal', name: 'Meadow Teal', c1: '#afe35b', c2: '#31b68b', c3: '#1ba797', accent: '#1ba797', btnText: '#ffffff' },
  { id: 'royal-plum', name: 'Royal Plum', c1: '#5a136e', c2: '#a90b84', c3: '#ff009c', accent: '#a90b84', btnText: '#ffffff' }
];

const root = document.documentElement;
const themeGrid = document.getElementById('themeGrid');
const themePopover = document.getElementById('themePopover');
const themeToggleBtn = document.getElementById('themeToggleBtn');

function applyGradientTheme(themeId) {
  const theme = gradientThemes.find((t) => t.id === themeId) || gradientThemes[2];
  root.style.setProperty('--c1', theme.c1);
  root.style.setProperty('--c2', theme.c2);
  root.style.setProperty('--c3', theme.c3);
  root.style.setProperty('--accent', theme.accent);
  root.style.setProperty('--btn-text', theme.btnText);
  localStorage.setItem('fragHexaTheme', theme.id);

  document.querySelectorAll('.swatch-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.id === theme.id);
  });
}

if (themeGrid) {
  gradientThemes.forEach((t, index) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'swatch-btn';
    btn.dataset.id = t.id;
    btn.style.background = `linear-gradient(135deg, ${t.c1} 0%, ${t.c2} 50%, ${t.c3} 100%)`;
    btn.style.color = t.btnText;
    btn.innerHTML = `<span>#${index + 1}</span><span>${t.name}</span>`;
    btn.addEventListener('click', () => {
      applyGradientTheme(t.id);
      themePopover.classList.remove('open');
    });
    themeGrid.appendChild(btn);
  });
}

themeToggleBtn?.addEventListener('click', (e) => {
  e.stopPropagation();
  themePopover.classList.toggle('open');
});

document.addEventListener('click', (e) => {
  if (!themePopover?.contains(e.target) && e.target !== themeToggleBtn) {
    themePopover?.classList.remove('open');
  }
});

applyGradientTheme(localStorage.getItem('fragHexaTheme') || 'emerald-cobalt');

// Mobile Menu Button Toggle
const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');
mobileToggle?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  mobileToggle.textContent = isOpen ? '✕' : '☰';
});

navLinks?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    if (mobileToggle) mobileToggle.textContent = '☰';
  });
});

// Mobile About Us Dropdown Accordion
const aboutDropBtn = document.getElementById('aboutDropBtn');
const aboutDropdown = document.getElementById('aboutDropdown');
aboutDropBtn?.addEventListener('click', (e) => {
  if (window.innerWidth <= 1024) {
    e.preventDefault();
    aboutDropdown?.classList.toggle('open');
  }
});

// Async image decoding for zero scroll stutter
document.querySelectorAll('img').forEach((img) => {
  img.decoding = 'async';
});

// Scroll Fade-In / Slide-Up Reveal Observer
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  // 120FPS Optimization: Pause gradient animations on offscreen elements
  const animTargets = document.querySelectorAll(
    '.vivid-texture, .hero-title, .section-title, .feature-card h3, .mode-card h3, .step-item h3, .preview-item h4, .faq-q span:first-child, .family-credit, .cta-left h2, .footer h4, .stat-num'
  );
  const animObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('anim-paused', !entry.isIntersecting);
      });
    },
    { rootMargin: '120px 0px' }
  );
  animTargets.forEach((el) => animObserver.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('visible'));
}

// Game Modes Carousel Controls
const modesTrack = document.getElementById('modesTrack');
document.getElementById('modePrev')?.addEventListener('click', () => {
  modesTrack.scrollBy({ left: -260, behavior: 'smooth' });
});
document.getElementById('modeNext')?.addEventListener('click', () => {
  modesTrack.scrollBy({ left: 260, behavior: 'smooth' });
});

// FAQ Accordion
document.querySelectorAll('.faq-q').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach((el) => {
      el.classList.remove('open');
      el.querySelector('.faq-arrow').textContent = '⌄';
    });
    if (!isOpen) {
      item.classList.add('open');
      btn.querySelector('.faq-arrow').textContent = '⌃';
    }
  });
});

// Scroll to Top
document.getElementById('scrollTop')?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Download Modal
const downloadModal = document.getElementById('downloadModal');
document.querySelectorAll('.download-trigger').forEach((btn) => {
  btn.addEventListener('click', () => {
    navLinks?.classList.remove('open');
    if (mobileToggle) mobileToggle.textContent = '☰';
    downloadModal.classList.add('open');
  });
});

// App Preview iPhone 18 Full-Size Lightbox
const infoModal = document.getElementById('infoModal');
const infoEyebrow = document.getElementById('infoEyebrow');
const infoTitle = document.getElementById('infoTitle');
const infoBody = document.getElementById('infoBody');

document.querySelectorAll('.preview-item').forEach((card) => {
  card.addEventListener('click', () => {
    const imgSrc = card.getAttribute('data-img');
    const title = card.getAttribute('data-title');
    const desc = card.getAttribute('data-desc');
    infoEyebrow.textContent = '— iPhone 18 App Preview';
    infoTitle.textContent = title;
    infoBody.innerHTML = `
      <div class="iphone18" style="width: 230px; margin: 6px auto;">
        <div class="iphone18-screen">
          <div class="iphone18-island"></div>
          <img src="${imgSrc}" alt="${title}" class="iphone18-img" onerror="this.parentElement.classList.add('no-img')" />
          <div class="iphone18-fallback" style="justify-content:center; align-items:center;">
            <p style="font-size:12px;">Upload <b>${imgSrc}</b> in GitHub to preview screenshot</p>
          </div>
          <div class="iphone18-homebar"></div>
        </div>
      </div>
      <p>${desc}</p>
    `;
    infoModal.classList.add('open');
  });
});

// Close Modals
document.querySelectorAll('.modal').forEach((modal) => {
  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.classList.contains('modal-close')) {
      modal.classList.remove('open');
    }
  });
});
