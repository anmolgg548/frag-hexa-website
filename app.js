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
      <p><strong>1. Download APK:</strong> Tap any "Download APP" button on this website to download <code>FragHexa-v1.0.0.apk</code>.</p>
      <p><strong>2. Allow Unknown Sources:</strong> Open the downloaded file. When Android prompts for permission, tap <em>Settings → Allow from this source</em>.</p>
      <p><strong>3. Install & Login:</strong> Tap Install, open Frag Hexa, register your profile with your Free Fire UID, and join matches.</p>
    `
  },
  aboutModal: {
    eyebrow: '— About Us',
    title: 'About Frag Hexa',
    body: `
      <p>Frag Hexa is an independent competitive esports platform built for Free Fire MAX players who want structured daily custom rooms, transparent results, and instant wallet tracking.</p>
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
      <p><strong>3. Wallets:</strong> Deposit Coins are for match entry only; Win Coins (min 50) are eligible for UPI withdrawal.</p>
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
