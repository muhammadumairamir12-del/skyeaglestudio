/* ═══════════════════════════════════════════════════════════════════
   DOORSKILL — SHARED JAVASCRIPT UTILITIES
   Global Free Learning Platform
   ═══════════════════════════════════════════════════════════════════ */

/* ══ FORCE HTTPS REDIRECT (PRODUCTION) ══ */
(function enforceHttps() {
  if (typeof window === 'undefined' || !window.location) return;
  const { protocol, hostname, host, pathname, search, hash } = window.location;
  if (protocol === 'http:' && hostname !== 'localhost' && hostname !== '127.0.0.1') {
    window.location.replace('https://' + host + pathname + search + hash);
  }
})();

/* ══ FIREBASE CONFIG ══ */
/* Canonical values live in assets/firebase-config.js. Load it synchronously
   here so every page that already includes shared.js keeps working without
   duplicating credentials. */
(function loadFirebaseConfig() {
  if (typeof window === 'undefined' || window.DS_FIREBASE_CONFIG) return;
  const script = document.currentScript;
  const configSrc = script && script.src
    ? script.src.replace(/shared\.js(\?.*)?$/, 'firebase-config.js')
    : 'assets/firebase-config.js';
  document.write('<script src="' + configSrc + '"><\/script>');
})();

/* ══ CLOUDFLARE WORKER API URL (FREE BACKEND) ══ */
const DS_WORKER_URL = (typeof window !== 'undefined' && (
  localStorage.getItem('ds_worker_url') ||
  ((location.hostname === '127.0.0.1' || location.hostname === 'localhost')
    ? 'http://127.0.0.1:8787'
    : 'https://doorskill-api.YOUR_CLOUDFLARE_SUBDOMAIN.workers.dev')
)) || '';

/* ══ NAVBAR SCROLL EFFECT ══ */
function initNavScroll() {
  const nav = document.querySelector('nav.ds-nav');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  });
}

/* ══ MOBILE MENU ══ */
function initMobileMenu() {
  const hamburger = document.querySelector('.nav-hamburger');
  const mobileNav = document.getElementById('mobileNav');
  if (!hamburger || !mobileNav) return;
  hamburger.addEventListener('click', () => {
    mobileNav.classList.toggle('open');
    hamburger.textContent = mobileNav.classList.contains('open') ? '✕' : '☰';
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('nav.ds-nav') && !e.target.closest('#mobileNav')) {
      mobileNav.classList.remove('open');
      if (hamburger) hamburger.textContent = '☰';
    }
  });
}

/* ══ SCROLL REVEAL ══ */
function initScrollReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.07 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

/* ══ TOAST NOTIFICATIONS ══ */
function showToast(message, type = 'info', duration = 4000) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = '.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

/* ══ LOADING OVERLAY ══ */
function showLoad(title = 'Loading...', sub = 'Please wait') {
  let ov = document.getElementById('dsLoadOverlay');
  if (!ov) {
    ov = document.createElement('div');
    ov.id = 'dsLoadOverlay';
    ov.className = 'load-overlay';
    ov.innerHTML = `<div class="load-card">
      <div class="load-spinner"></div>
      <div class="load-title" id="dsLoadTitle">${title}</div>
      <div class="load-sub" id="dsLoadSub">${sub}</div>
    </div>`;
    document.body.appendChild(ov);
  } else {
    document.getElementById('dsLoadTitle').textContent = title;
    document.getElementById('dsLoadSub').textContent = sub;
  }
  ov.classList.add('show');
}
function updateLoad(title, sub) {
  const t = document.getElementById('dsLoadTitle');
  const s = document.getElementById('dsLoadSub');
  if (t) t.textContent = title;
  if (s) s.textContent = sub;
}
function hideLoad() {
  const ov = document.getElementById('dsLoadOverlay');
  if (ov) ov.classList.remove('show');
}

/* ══ HTML ESCAPE HELPER ══ */
function escapeHTML(str) {
  if (str === null || str === undefined) return '';
  return String(str).replace(/[&<>"']/g, m => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));
}

/* ══ MESSAGE BOX ══ */
function showMsg(boxId, type, message, duration = 7000) {
  const box = document.getElementById(boxId);
  if (!box) return;
  box.className = `msg-box show msg-${type}`;
  box.innerHTML = `<span>${getTypeEmoji(type)}</span><span>${message}</span>`;
  if (duration > 0) setTimeout(() => box.classList.remove('show'), duration);
}
function getTypeEmoji(type) {
  const map = { error: '❌', success: '✅', info: 'ℹ️', warning: '⚠️' };
  return map[type] || 'ℹ️';
}

/* ══ DATE FORMATTING ══ */
function formatDate(ts) {
  if (!ts) return '';
  const d = ts.toDate ? ts.toDate() : new Date(ts);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}
function timeAgo(ts) {
  if (!ts) return '';
  const d = ts.toDate ? ts.toDate() : new Date(ts);
  const diff = Date.now() - d.getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1)  return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24)  return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days}d ago`;
  return formatDate(ts);
}

/* ══ LOCAL STORAGE HELPERS ══ */
const DS = {
  get: key => { try { return JSON.parse(localStorage.getItem('ds_' + key)); } catch { return localStorage.getItem('ds_' + key); } },
  set: (key, val) => localStorage.setItem('ds_' + key, typeof val === 'object' ? JSON.stringify(val) : val),
  rm:  key => localStorage.removeItem('ds_' + key),
  clear: () => {
    ['uid','role','name','photo','status','email'].forEach(k => localStorage.removeItem('ds_' + k));
  }
};

/* ══ ROLE REDIRECT ══ */
function redirectByRole(role) {
  const base = getBasePath();
  const map = {
    student: base + 'dashboard/student.html',
    teacher: base + 'dashboard/teacher.html',
    admin:   base + 'admin.html',
  };
  window.location.href = map[role] || (base + 'index.html');
}

/* Get base path relative to current page location */
function getBasePath() {
  const path = window.location.pathname;
  if (path.includes('/dashboard/') || path.includes('/pages/') || path.includes('/auth/')) {
    return '../';
  }
  return '';
}

/* ══ AUTH GUARD (call at top of protected pages) ══ */
/* Usage: requireAuth(['student']) or requireAuth(['teacher']) or requireAuth(['admin']) */
/* This is a lightweight client-side guard — Firebase Auth state is the real guard */
function requireAuth(allowedRoles, redirectPath) {
  const role = DS.get('role');
  const uid  = DS.get('uid');
  if (!uid || !role) {
    const base = getBasePath();
    window.location.href = (redirectPath || (base + 'auth/login.html'));
    return false;
  }
  if (allowedRoles && !allowedRoles.includes(role)) {
    redirectByRole(role);
    return false;
  }
  return true;
}

/* ══ NAVBAR HTML GENERATOR ══ */
function getNavHTML(activePage = '', basePath = '') {
  const links = [
    { href: basePath + 'index.html',              label: 'Home',         id: 'home' },
    { href: basePath + 'pages/explore.html',       label: 'Explore Skills', id: 'explore' },
    { href: basePath + 'pages/competitions.html',  label: 'Competitions', id: 'competitions' },
    { href: basePath + 'pages/categories.html',    label: 'Categories',   id: 'categories' },
    { href: basePath + 'pages/how-it-works.html',  label: 'How It Works', id: 'how' },
    { href: basePath + 'pages/community.html',     label: 'Community',    id: 'community' },
    { href: basePath + 'pages/about.html',         label: 'About Us',     id: 'about' },
  ];
  const uid  = DS.get('uid');
  const role = DS.get('role');
  const name = DS.get('name');

  const linksHTML = links.map(l =>
    `<li><a href="${l.href}" class="${activePage === l.id ? 'active' : ''}">${l.label}</a></li>`
  ).join('');

  const dashHref = role === 'admin' ? `${basePath}admin.html` : `${basePath}dashboard/${role}.html`;

  const authHTML = uid
    ? `<a href="${dashHref}" class="btn btn-fill btn-sm">My Dashboard</a>`
    : `<a href="${basePath}auth/login.html" class="btn btn-outline btn-sm">Login</a>
       <a href="${basePath}auth/signup.html" class="btn btn-fill btn-sm">Join Free</a>`;

  const mobileAuthHTML = uid
    ? `<a href="${dashHref}" class="btn btn-fill btn-sm">My Dashboard</a>`
    : `<a href="${basePath}auth/login.html" class="btn btn-outline btn-sm">Login</a>
       <a href="${basePath}auth/signup.html" class="btn btn-fill btn-sm">Join Free</a>`;

  const mobileLinks = links.map(l =>
    `<a href="${l.href}" ${activePage === l.id ? 'style="color:var(--rose);font-weight:700;"' : ''}>${l.label}</a>`
  ).join('');

  return `
<nav class="ds-nav" id="dsNavbar">
  <a href="${basePath}index.html" class="nav-logo">
    <img src="${basePath}assets/logo.webp" alt="DoorSkill Logo" width="38" height="38">
    <span class="nav-logo-text">DoorSkill</span>
  </a>
  <ul class="nav-links">${linksHTML}</ul>
  <div class="nav-actions">${authHTML}</div>
  <button class="nav-hamburger" aria-label="Menu">☰</button>
</nav>
<div class="mobile-nav" id="mobileNav">
  ${mobileLinks}
  <div class="mob-actions">${mobileAuthHTML}</div>
</div>`;
}

/* ══ FOOTER HTML GENERATOR ══ */
function getFooterHTML(basePath = '') {
  return `
<div class="ds-footer-wave"></div>
<footer class="ds-footer">
  <div class="footer-grid">
    <div class="footer-brand">
      <a href="${basePath}index.html" class="nav-logo" style="margin-bottom:0;">
        <img src="${basePath}assets/logo.webp" alt="DoorSkill Logo" width="34" height="34" style="filter:brightness(0) invert(1);height:34px;width:34px;">
        <span class="nav-logo-text" style="color:#fff;">DoorSkill</span>
      </a>
      <p>A completely free global learning platform where anyone can learn any skill and share knowledge with the world.</p>
      <div class="footer-tagline">"Open the Door to Every Skill."<br>100% Free Learning for Everyone.</div>
      <div class="footer-social">
        <a href="#" class="soc-btn" aria-label="Facebook">f</a>
        <a href="#" class="soc-btn" aria-label="LinkedIn">in</a>
        <a href="#" class="soc-btn" aria-label="Instagram">ig</a>
        <a href="#" class="soc-btn" aria-label="YouTube">yt</a>
        <a href="#" class="soc-btn" aria-label="Twitter">tw</a>
      </div>
    </div>
    <div class="footer-col">
      <h4>Explore</h4>
      <ul>
        <li><a href="${basePath}pages/explore.html">All Skills</a></li>
        <li><a href="${basePath}pages/categories.html">Categories</a></li>
        <li><a href="${basePath}pages/category.html?id=ai-engineering">AI & AI Engineering</a></li>
        <li><a href="${basePath}pages/category.html?id=web-development">Web Development</a></li>
        <li><a href="${basePath}pages/category.html?id=python-programming">Python Programming</a></li>
        <li><a href="${basePath}pages/category.html?id=ui-ux-design">UI/UX Design</a></li>
        <li><a href="${basePath}pages/category.html?id=digital-marketing">Digital Marketing</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Learning</h4>
      <ul>
        <li><a href="${basePath}dashboard/student.html">Student Dashboard</a></li>
        <li><a href="${basePath}dashboard/teacher.html">Teacher Dashboard</a></li>
        <li><a href="${basePath}pages/competitions.html">Competitions</a></li>
        <li><a href="${basePath}dashboard/student.html#tests">Daily Tests</a></li>
        <li><a href="${basePath}pages/leaderboard.html">Leaderboard</a></li>
        <li><a href="${basePath}pages/certificates.html">Certificates</a></li>
        <li><a href="${basePath}pages/community.html">Community</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Platform</h4>
      <ul>
        <li><a href="${basePath}pages/how-it-works.html">How It Works</a></li>
        <li><a href="${basePath}auth/teacher-apply.html">Become a Teacher</a></li>
        <li><a href="${basePath}pages/about.html">About Us</a></li>
        <li><a href="${basePath}pages/contact.html">Contact Us</a></li>
        <li><a href="${basePath}pages/privacy.html">Privacy Policy</a></li>
        <li><a href="${basePath}pages/terms.html">Terms & Conditions</a></li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">
    <p>© ${new Date().getFullYear()} DoorSkill. Made with ❤️ for learners worldwide.</p>
    <p>ANYONE CAN LEARN. ANYONE CAN TEACH. <a href="${basePath}pages/about.html">Our Mission →</a></p>
  </div>
</footer>`;
}

/* ══ CATEGORY DATA (10 CORE SKILLS) ══ */
const DS_CATEGORIES = [
  { id: 'ai-engineering', name: 'AI & AI Engineering', icon: '🤖', color: '#EFF6FF', iconColor: '#3B82F6',
    skills: ['AI Fundamentals','Generative AI','ChatGPT & Gemini','Prompt Engineering','AI Automation','AI Agents','AI APIs & Tools','AI Business Applications'] },
  { id: 'web-development', name: 'Web Development', icon: '🌐', color: '#EEF2FF', iconColor: '#6366F1',
    skills: ['HTML & CSS','JavaScript','Responsive Design','Git & GitHub','React','Frontend Development','Backend & APIs','Databases & Deployment'] },
  { id: 'python-programming', name: 'Python Programming', icon: '🐍', color: '#F0FDF4', iconColor: '#10B981',
    skills: ['Python Fundamentals','Variables & Conditions','Loops & Functions','Data Structures','OOP in Python','Python Automation','APIs & File Handling','Practical Python Projects'] },
  { id: 'graphic-design', name: 'Graphic Design', icon: '🎨', color: '#FDF4FF', iconColor: '#8B5CF6',
    skills: ['Design Fundamentals','Typography & Color','Layouts & Grids','Canva','Photoshop & GIMP','Illustrator & Inkscape','Branding & Logos','Social Media Graphics'] },
  { id: 'ui-ux-design', name: 'UI/UX Design', icon: '📐', color: '#FFF0F5', iconColor: '#F43F5E',
    skills: ['UX Fundamentals','User Research','Wireframing','Figma','Interactive Prototypes','Design Systems','Usability Testing','UI/UX Portfolio Projects'] },
  { id: 'digital-marketing', name: 'Digital Marketing', icon: '📣', color: '#FFFBEB', iconColor: '#F59E0B',
    skills: ['Marketing Fundamentals','SEO & Keyword Research','Content Marketing','Social Media Marketing','Google Ads','Web Analytics','Email Marketing','Campaign Planning'] },
  { id: 'freelancing', name: 'Freelancing & Online Earning', icon: '💼', color: '#ECFEFF', iconColor: '#06B6D4',
    skills: ['Freelancing Fundamentals','Fiverr & Upwork','Profile & Portfolio','Winning Proposals','Client Communication','Pricing Strategy','Project Management','Remote Work'] },
  { id: 'video-editing', name: 'Video Editing', icon: '🎬', color: '#FFF7ED', iconColor: '#F97316',
    skills: ['Video Editing Fundamentals','Visual Storytelling','Cuts & Transitions','Audio & Subtitles','CapCut','Premiere Pro & OpenShot','Color Correction','Short-Form Content'] },
  { id: 'business-entrepreneurship', name: 'Business & Entrepreneurship', icon: '🚀', color: '#FEF2F2', iconColor: '#EF4444',
    skills: ['Business Fundamentals','Business Planning','Market Research','Customer Acquisition','Sales & Branding','Budgeting & Finance','Customer Management','Business Growth'] },
  { id: 'english-communication', name: 'English & Communication', icon: '🗣️', color: '#F0FDFA', iconColor: '#14B8A6',
    skills: ['English Grammar','Vocabulary Building','Speaking & Listening','Pronunciation','Professional Writing','Presentations','Job Interviews','Client Communication'] },
];

/* ══ PASSWORD VISIBILITY TOGGLE ══ */
function initPasswordToggles() {
  document.querySelectorAll('[data-pw-toggle]').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = document.getElementById(btn.getAttribute('data-pw-toggle'));
      if (!input) return;
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      btn.classList.toggle('is-visible', show);
      btn.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
    });
  });
}

/* ══ COOKIE CONSENT BANNER ══ */
function initCookieConsent() {
  if (typeof localStorage === 'undefined' || localStorage.getItem('ds_cookie_consent')) return;
  const base = getBasePath();
  const bar = document.createElement('aside');
  bar.id = 'dsCookieBanner';
  bar.className = 'cookie-banner';
  bar.setAttribute('role', 'dialog');
  bar.setAttribute('aria-label', 'Cookie consent');
  bar.innerHTML = `
    <div class="cookie-banner-text">
      We use essential cookies and local storage to keep you signed in and save your learning progress.
      <a href="${base}pages/privacy.html">Privacy Policy</a>
    </div>
    <div class="cookie-banner-actions">
      <button type="button" class="btn btn-outline btn-sm" id="dsCookieEssential">Essential Only</button>
      <button type="button" class="btn btn-fill btn-sm" id="dsCookieAccept">Accept</button>
    </div>`;
  document.body.appendChild(bar);
  const dismiss = val => {
    localStorage.setItem('ds_cookie_consent', val);
    bar.remove();
  };
  document.getElementById('dsCookieEssential').addEventListener('click', () => dismiss('essential'));
  document.getElementById('dsCookieAccept').addEventListener('click', () => dismiss('accepted'));
}

/* ══ FORM ANTI-SPAM (HONEYPOT + VALIDATION) ══ */
function initFormAntiSpam() {
  document.querySelectorAll('form:not(.auth-form)').forEach(form => {
    if (form.querySelector('input[name="ds_hp_website"]')) return;
    const hp = document.createElement('input');
    hp.type = 'text';
    hp.name = 'ds_hp_website';
    hp.className = 'ds-hp';
    hp.tabIndex = -1;
    hp.autocomplete = 'new-password';
    hp.setAttribute('data-lpignore', 'true');
    hp.setAttribute('aria-hidden', 'true');
    form.appendChild(hp);
    form.addEventListener('submit', e => {
      if (hp.value && hp.value.trim() !== '') {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    }, true);
  });
}

/* ══ INIT ALL SHARED BEHAVIORS ══ */
document.addEventListener('DOMContentLoaded', () => {
  initNavScroll();
  initMobileMenu();
  initScrollReveal();
  initPasswordToggles();
  initCookieConsent();
  initFormAntiSpam();

  /* ══ SERVICE WORKER REGISTRATION (FCM push) ══ */
  if ('serviceWorker' in navigator) {
    const swPath = location.pathname.match(/(^|\/)(pages|dashboard|auth)\//) ? '../sw.js' : 'sw.js';
    navigator.serviceWorker.register(swPath)
      .then(reg => console.log('[DoorSkill SW] Registered:', reg.scope))
      .catch(err => console.warn('[DoorSkill SW] Registration failed:', err));
  }

  /* ══ ZEEYA AI STUDENT WIDGET ══ */
  if (!/\/(admin|admin-login|auth\/)/i.test(location.pathname) && localStorage.getItem('ds_role') === 'student') {
    const zeeyaSrc = getBasePath() + 'assets/zeeya-widget.js';
    if (!document.querySelector('script[src*="zeeya-widget.js"]')) {
      const s = document.createElement('script');
      s.src = zeeyaSrc;
      s.defer = true;
      document.body.appendChild(s);
    }
  }
});
