// 12 Gradient Themes from your reference palette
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

// Render 12 swatches inside the Theme Switcher popover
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

// Load saved theme (defaults to #3 Emerald Cobalt)
applyGradientTheme(localStorage.getItem('fragHexaTheme') || 'emerald-cobalt');

// Mobile Navigation Toggle
const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');
mobileToggle?.addEventListener('click', () => navLinks.classList.toggle('open'));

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
  btn.addEventListener('click', () => downloadModal.classList.add('open'));
});

// Sub-Pages & App Preview Lightbox Modal
const infoModal = document.getElementById('infoModal');
const infoEyebrow = document.getElementById('infoEyebrow');
const infoTitle = document.getElementById('infoTitle');
const infoBody = document.getElementById('infoBody');

const modalContent = {
  installModal: {
    eyebrow: '— Installation Guide',
    title: 'How To Install Frag Hexa APK',
    body: `
      <p><strong>1. Download APK:</strong> Tap any "Download App" button on this website to save <code>FragHexa-v1.0.0.apk</code>.</p>
      <p><strong>2. Allow Unknown Sources:</strong> Open the downloaded file. When Android asks for permission, tap <em>Settings → Allow from this source</em>.</p>
      <p><strong>3. Install & Login:</strong> Tap Install, open Frag Hexa, register your profile with your Free Fire UID, and join matches.</p>
    `
  },
  aboutModal: {
    eyebrow: '— About Us',
    title: 'About Frag Hexa',
    body: `
      <p>Frag Hexa is an independent competitive gaming platform built for Free Fire MAX players who want structured daily custom tournaments, transparent results, and instant wallet tracking.</p>
      <p>Every match enforces strict fair-play rules and mandatory gameplay recording so genuine skill always wins.</p>
    `
  },
  privacyModal: {
    eyebrow: '— Legal',
    title: 'Privacy Policy',
    body: `
      <p>We collect only essential account details (name, email/phone, Free Fire UID, and device security identifier) to run tournaments, prevent multi-account abuse, and process Win Coin payouts.</p>
      <p>We never sell or publicly expose your private contact or payment details.</p>
    `
  },
  termsModal: {
    eyebrow: '— Legal',
    title: 'Terms & Conditions',
    body: `
      <p><strong>1. Fair Play:</strong> Hacks, third-party tools, teaming, or emulator bypasses result in immediate permanent bans and forfeiture of coins.</p>
      <p><strong>2. Screen Recording:</strong> Complete gameplay screen recording is compulsory for any dispute or hacker refund claim.</p>
      <p><strong>3. Wallets:</strong> Deposit Coins are for match entry only; Win Coins (min 50) are eligible for withdrawal.</p>
    `
  },
  contactModal: {
    eyebrow: '— Help Desk',
    title: 'Contact Us',
    body: `
      <p><strong>Support Hours:</strong> 08:00 AM to 10:00 PM IST (Daily)</p>
      <p><strong>Email:</strong> support@fraghexa.in</p>
      <p><strong>Telegram & WhatsApp:</strong> Available inside the Frag Hexa app Support tab for fastest match-dispute resolution.</p>
    `
  }
};

document.querySelectorAll('[data-modal]').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const key = link.getAttribute('data-modal');
    const data = modalContent[key];
    if (!data) return;
    infoEyebrow.textContent = data.eyebrow;
    infoTitle.textContent = data.title;
    infoBody.innerHTML = data.body;
    infoModal.classList.add('open');
  });
});

document.querySelectorAll('.preview-item').forEach((card) => {
  card.addEventListener('click', () => {
    infoEyebrow.textContent = '— App Screen Preview';
    infoTitle.textContent = card.getAttribute('data-title');
    infoBody.innerHTML = `<p>${card.getAttribute('data-desc')}</p>`;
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
