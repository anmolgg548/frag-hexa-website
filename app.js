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

let liveApkUrl = './FragHexa.apk';
let liveScreenMap = {
  'screen-home.png': 'screen-home.png',
  'screen-wallet.png': 'screen-wallet.png',
  'screen-addcoins.png': 'screen-addcoins.png',
  'screen-withdraw.png': 'screen-withdraw.png',
  'screen-support.png': 'screen-support.png'
};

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

// Async image decoding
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

// Download Modal & Direct APK Link
const downloadModal = document.getElementById('downloadModal');
const directApkBtn = document.getElementById('directApkBtn');

document.querySelectorAll('.download-trigger').forEach((btn) => {
  btn.addEventListener('click', () => {
    navLinks?.classList.remove('open');
    if (mobileToggle) mobileToggle.textContent = '☰';
    downloadModal?.classList.add('open');
  });
});

directApkBtn?.addEventListener('click', () => {
  const targetUrl = liveApkUrl || './FragHexa.apk';
  directApkBtn.setAttribute('href', targetUrl);
  if (targetUrl.startsWith('http')) {
    directApkBtn.setAttribute('target', '_blank');
    directApkBtn.setAttribute('rel', 'noopener');
  }
});

// App Preview iPhone 18 Full-Size Lightbox
const infoModal = document.getElementById('infoModal');
const infoEyebrow = document.getElementById('infoEyebrow');
const infoTitle = document.getElementById('infoTitle');
const infoBody = document.getElementById('infoBody');

document.querySelectorAll('.preview-item').forEach((card) => {
  card.addEventListener('click', () => {
    const baseSrc = card.getAttribute('data-orig-img') || card.getAttribute('data-img') || '';
    const imgSrc = liveScreenMap[baseSrc] || card.getAttribute('data-img') || baseSrc;
    const title = card.getAttribute('data-title') || 'Screen Preview';
    const desc = card.getAttribute('data-desc') || '';
    infoEyebrow.textContent = '— iPhone 18 App Preview';
    infoTitle.textContent = title;
    infoBody.innerHTML = `
      <div class="iphone18" style="width: 230px; margin: 6px auto;">
        <div class="iphone18-screen">
          <div class="iphone18-island"></div>
          <img src="${imgSrc}" alt="${title}" class="iphone18-img" onload="this.parentElement.classList.remove('no-img')" onerror="this.parentElement.classList.add('no-img')" />
          <div class="iphone18-fallback" style="justify-content:center; align-items:center;">
            <p style="font-size:12px;">Upload screenshot in Admin → App Settings</p>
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

function readFirestoreNum(fields, key) {
  const entry = fields && fields[key];
  if (!entry) return null;
  if (entry.integerValue != null) return Number(entry.integerValue);
  if (entry.doubleValue != null) return Number(entry.doubleValue);
  return null;
}

function fetchArchivedStatsDoc() {
  const url = 'https://firestore.googleapis.com/v1/projects/frag-hexa/databases/(default)/documents/appConfig/stats';
  return fetch(url)
    .then((res) => (res.ok ? res.json() : null))
    .then((doc) => {
      const f = doc && doc.fields;
      if (!f) return null;
      return {
        registeredPlayers: readFirestoreNum(f, 'registeredPlayers'),
        completedMatches: readFirestoreNum(f, 'completedMatches'),
        archivedCompletedMatches: readFirestoreNum(f, 'archivedCompletedMatches') || 0,
        liveGameModes: readFirestoreNum(f, 'liveGameModes'),
        newTournaments: readFirestoreNum(f, 'newTournaments')
      };
    })
    .catch(() => null);
}

function applySiteConfig(data) {
  if (!data || data.status === false) return;

  // 1. Update Live Stats Bar
  const stats = data.stats || {};
  const statPlayers = document.getElementById('statPlayers');
  const statMatches = document.getElementById('statMatches');
  const statModes = document.getElementById('statModes');

  if (statPlayers && typeof stats.registeredPlayers === 'number') {
    statPlayers.textContent = String(stats.registeredPlayers);
  }
  if (statMatches && typeof stats.matchesCompleted === 'number') {
    statMatches.textContent = String(stats.matchesCompleted);
  }
  if (statModes && typeof stats.gameModesLive === 'number') {
    statModes.textContent = String(stats.gameModesLive);
  }

  document.querySelectorAll('.dark-stats-bar .stat-box').forEach((box) => {
    const label = (box.querySelector('.stat-label')?.textContent || '').trim().toLowerCase();
    const num = box.querySelector('.stat-num');
    if (label === 'new tournaments' && num && typeof stats.newTournaments === 'number') {
      num.textContent = String(stats.newTournaments);
    }
  });

  // 2. Update APK Link & Version
  const ver = (data.apkVersion || 'v1.0.0').trim();
  if (typeof data.apkUrl === 'string' && data.apkUrl.trim()) {
    liveApkUrl = data.apkUrl.trim();
  }
  if (directApkBtn) {
    directApkBtn.setAttribute('href', liveApkUrl);
    directApkBtn.textContent = `Start APK Download (${ver})`;
  }
  const qrImg = downloadModal?.querySelector('.qr-box img');
  if (qrImg) {
    const fullApkUrl = liveApkUrl.startsWith('http')
      ? liveApkUrl
      : `${window.location.origin}/FragHexa.apk`;
    qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(fullApkUrl)}`;
  }

  // 3. Inject Admin Screenshots into ALL Phone Sections
  const shots = data.screenshots || {};
  if (shots.home) liveScreenMap['screen-home.png'] = shots.home;
  if (shots.wallet) liveScreenMap['screen-wallet.png'] = shots.wallet;
  if (shots.addCoins) liveScreenMap['screen-addcoins.png'] = shots.addCoins;
  if (shots.withdraw) liveScreenMap['screen-withdraw.png'] = shots.withdraw;
  if (shots.support) liveScreenMap['screen-support.png'] = shots.support;

  document.querySelectorAll('img.iphone18-img').forEach((img) => {
    const origSrc = img.getAttribute('data-orig-src') || img.getAttribute('src') || '';
    if (!img.getAttribute('data-orig-src')) {
      img.setAttribute('data-orig-src', origSrc);
    }
    const mapped = liveScreenMap[origSrc];
    if (mapped && mapped !== origSrc) {
      img.onload = () => {
        img.parentElement?.classList.remove('no-img');
      };
      img.parentElement?.classList.remove('no-img');
      img.src = mapped;
    }
  });

  document.querySelectorAll('.preview-item').forEach((item) => {
    const origDataImg = item.getAttribute('data-orig-img') || item.getAttribute('data-img') || '';
    if (!item.getAttribute('data-orig-img')) {
      item.setAttribute('data-orig-img', origDataImg);
    }
    const mapped = liveScreenMap[origDataImg];
    if (mapped) {
      item.setAttribute('data-img', mapped);
    }
  });
}

// Sync Live Stats, APK Link & Screenshots with 5-Minute Local Cache
(function initSiteConfig() {
  const CACHE_KEY = 'fragHexaSiteCfgCache_v3';
  const CACHE_TTL = 5 * 60 * 1000;

  try {
    localStorage.removeItem('fragHexaSiteCfgCache_v1');
    localStorage.removeItem('fragHexaSiteCfgCache_v2');
    const raw = localStorage.getItem(CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.data) {
        applySiteConfig(parsed.data);
        if (Date.now() - (parsed.savedAt || 0) < CACHE_TTL) {
          return;
        }
      }
    }
  } catch (_) {}

  Promise.all([
    fetch('/api/site-config').then((res) => (res.ok ? res.json() : null)).catch(() => null),
    fetchArchivedStatsDoc()
  ]).then(([apiData, fsStats]) => {
    if ((!apiData || apiData.status === false) && !fsStats) return;

    const merged = Object.assign({ status: true }, apiData || {});
    const baseStats = Object.assign({}, merged.stats || {});

    if (fsStats) {
      if (typeof baseStats.registeredPlayers !== 'number' && typeof fsStats.registeredPlayers === 'number') {
        baseStats.registeredPlayers = fsStats.registeredPlayers;
      }
      if (typeof baseStats.gameModesLive !== 'number' && typeof fsStats.liveGameModes === 'number') {
        baseStats.gameModesLive = fsStats.liveGameModes;
      }
      if (typeof baseStats.newTournaments !== 'number' && typeof fsStats.newTournaments === 'number') {
        baseStats.newTournaments = fsStats.newTournaments;
      }

      const apiCompleted = Number(baseStats.matchesCompleted || 0);
      const fsArchived = Number(fsStats.archivedCompletedMatches || 0);
      const fsTotalCompleted = typeof fsStats.completedMatches === 'number'
        ? fsStats.completedMatches
        : (apiCompleted + fsArchived);

      baseStats.matchesCompleted = Math.max(apiCompleted, fsTotalCompleted);
    }

    merged.stats = baseStats;
    applySiteConfig(merged);
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ data: merged, savedAt: Date.now() }));
    } catch (_) {}
  });
})();
