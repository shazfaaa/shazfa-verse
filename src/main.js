import './index.css';
import { t } from './data/i18n.js';
import {
  PERSONAL_INFO,
  getCertificates,
  getUiDesignProjects,
  getWebDevProjects,
  getAllProjects,
} from './data/portfolioData.js';
import { getRunaData } from './data/runaDocumentation.js';

let currentLang = localStorage.getItem('portfolio-lang') === 'id' ? 'id' : 'en';

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function resolveKey(obj, path) {
  return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
}

function copyText(text, onDone) {
  if (!navigator.clipboard) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
    } catch {
      // ignore fallback failure
    }
    document.body.removeChild(textarea);
    if (onDone) onDone();
    return;
  }

  navigator.clipboard.writeText(text).then(() => {
    if (onDone) onDone();
  });
}

/* ================================================================ */
/* 1. THEME, LANGUAGE, NAVBAR, MOBILE DRAWER & CLOCK                */
/* ================================================================ */
function initTheme() {
  const saved = localStorage.getItem('portfolio-theme');
  if (saved === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }

  const toggleBtn = document.getElementById('theme-toggle-btn');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const isDark = document.documentElement.classList.toggle('dark');
      localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
    });
  }
}

function initLanguageSwitcher() {
  document.querySelectorAll('.lang-switch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetLang = btn.getAttribute('data-lang-btn');
      if (targetLang === 'id' || targetLang === 'en') {
        applyLanguage(targetLang);
      }
    });
  });
}

function applyLanguage(lang) {
  currentLang = lang === 'id' ? 'id' : 'en';
  localStorage.setItem('portfolio-lang', currentLang);
  document.documentElement.lang = currentLang;

  const tr = t(currentLang);
  document.title = tr.meta.title;

  const descMeta = document.querySelector('meta[name="description"]');
  if (descMeta) descMeta.setAttribute('content', tr.meta.description);
  const ogTitleMeta = document.querySelector('meta[property="og:title"]');
  if (ogTitleMeta) ogTitleMeta.setAttribute('content', tr.meta.title);
  const ogDescMeta = document.querySelector('meta[property="og:description"]');
  if (ogDescMeta) ogDescMeta.setAttribute('content', tr.meta.description);

  // Update active styles for ID | EN switcher buttons
  const activeLangClasses = ['bg-[#2F4860]', 'text-[#FFF7CC]', 'dark:bg-[#FFF7CC]', 'dark:text-[#2F4860]', 'shadow-2xs'];
  const inactiveLangClasses = ['text-[#2F4860]/70', 'dark:text-[#DCEEFF]/70', 'hover:text-[#2F4860]', 'dark:hover:text-white'];

  document.querySelectorAll('.lang-switch-btn').forEach((btn) => {
    const isMatch = btn.getAttribute('data-lang-btn') === currentLang;
    if (isMatch) {
      btn.classList.remove(...inactiveLangClasses);
      btn.classList.add(...activeLangClasses);
    } else {
      btn.classList.remove(...activeLangClasses);
      btn.classList.add(...inactiveLangClasses);
    }
  });

  // Update static text elements
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const val = key ? resolveKey(tr, key) : undefined;
    if (typeof val === 'string') {
      el.textContent = val;
    }
  });

  // Update rich-HTML static text elements
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    const val = key ? resolveKey(tr, key) : undefined;
    if (typeof val === 'string') {
      el.innerHTML = val;
    }
  });

  // Update localized title/tooltip attributes
  document.querySelectorAll('[data-i18n-title]').forEach((el) => {
    const key = el.getAttribute('data-i18n-title');
    const val = key ? resolveKey(tr, key) : undefined;
    if (typeof val === 'string') {
      el.setAttribute('title', val);
      el.setAttribute('aria-label', val);
    }
  });

  // Re-render dynamic JS sections in the selected language
  renderHighlights();
  renderOrganizations();
  renderSkills();
  renderCertificates();
  renderProjects();
  renderITBASection();

  // Refresh open overlays if any
  const csModal = document.getElementById('case-study-modal');
  if (csModal && !csModal.classList.contains('hidden') && activeProjectIndex >= 0) {
    renderCaseStudyModal();
  }

  const runaModal = document.getElementById('runa-doc-modal');
  if (runaModal && !runaModal.classList.contains('hidden')) {
    renderRunaDocModal();
  }

  window.requestAnimationFrame(() => {
    refreshScrollReveal();
  });
}

function initNavbarAndScroll() {
  const navbar = document.getElementById('navbar');
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileIcon = document.getElementById('mobile-menu-icon');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (navbar) {
    const updateNavbar = () => {
      if (window.scrollY > 20) {
        navbar.classList.add('shadow-md', 'py-3');
        navbar.classList.remove('py-4');
      } else {
        navbar.classList.remove('shadow-md', 'py-3');
        navbar.classList.add('py-4');
      }
    };
    updateNavbar();
    window.addEventListener('scroll', updateNavbar, { passive: true });
  }

  if (mobileBtn && mobileDrawer && mobileIcon) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = !mobileDrawer.classList.contains('hidden');
      if (isOpen) {
        mobileDrawer.classList.add('hidden');
        mobileIcon.textContent = '☰';
      } else {
        mobileDrawer.classList.remove('hidden');
        mobileIcon.textContent = '✕';
      }
    });

    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.add('hidden');
        mobileIcon.textContent = '☰';
      });
    });
  }

  const scrollTopBtn = document.getElementById('scroll-top-btn');
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

function initClockAndYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const clockEl = document.getElementById('wib-clock');
  if (clockEl) {
    const updateClock = () => {
      try {
        clockEl.textContent = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
      } catch {
        clockEl.textContent = new Date().toLocaleTimeString();
      }
    };
    updateClock();
    window.setInterval(updateClock, 1000);
  }
}

function initContactCopy() {
  const iconBtn = document.getElementById('contact-copy-email-icon');
  const textBtn = document.getElementById('contact-copy-email-btn');

  const triggerCopy = () => {
    const tr = t(currentLang);
    copyText(PERSONAL_INFO.email, () => {
      if (iconBtn) iconBtn.textContent = '✓';
      if (textBtn) textBtn.textContent = tr.contact.emailCopied;
      window.setTimeout(() => {
        if (iconBtn) iconBtn.textContent = '📋';
        if (textBtn) textBtn.textContent = t(currentLang).contact.emailCopy;
      }, 2000);
    });
  };

  if (iconBtn) iconBtn.addEventListener('click', triggerCopy);
  if (textBtn) textBtn.addEventListener('click', triggerCopy);
}

/* ================================================================ */
/* 2. REFINED OPTICAL STARLIGHT & MARQUEE RIBBONS                   */
/* ================================================================ */
// Razor-sharp optical 4-point lens glint (editorial, crisp crosshair proportions)
const STARLIGHT_PATH = 'M12 0 L12.85 11.15 L24 12 L12.85 12.85 L12 24 L11.15 12.85 L0 12 L11.15 11.15 Z';
const HAIRLINE_GLINT_PATH = 'M12 1 L12.55 11.45 L23 12 L12.55 12.55 L12 23 L11.45 12.55 L1 12 L11.45 11.45 Z';

function createStarGlintMarkup({ top, left, size, delay, duration, color }) {
  return `
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      class="absolute select-none animate-gentle-star starlight-glint ${color}"
      style="top:${top};left:${left};width:${size}px;height:${size}px;animation-delay:${delay};animation-duration:${duration};"
    >
      <path d="${STARLIGHT_PATH}" />
    </svg>`;
}

function createStardustDotMarkup({ top, left, size, delay, duration, color }) {
  return `
    <span
      aria-hidden="true"
      class="absolute select-none animate-cute-twinkle stardust-dot ${color}"
      style="top:${top};left:${left};width:${size}px;height:${size}px;background-color:currentColor;animation-delay:${delay};animation-duration:${duration};"
    ></span>`;
}

function renderBackgroundStars() {
  const container = document.getElementById('background-stars');
  if (!container) return;

  const glints = [
    { top: '9%', left: '5%', size: 12, delay: '0s', duration: '6.4s', color: 'text-[#7DA7D9]/45 dark:text-[#DCEEFF]/45' },
    { top: '22%', left: '93%', size: 13, delay: '1.2s', duration: '7.0s', color: 'text-[#7DA7D9]/40 dark:text-white/45' },
    { top: '44%', left: '4%', size: 11, delay: '0.8s', duration: '6.8s', color: 'text-[#7DA7D9]/40 dark:text-[#DCEEFF]/40' },
    { top: '66%', left: '93%', size: 12, delay: '1.9s', duration: '6.5s', color: 'text-[#7DA7D9]/40 dark:text-white/40' },
    { top: '86%', left: '6%', size: 11, delay: '0.5s', duration: '6.2s', color: 'text-[#7DA7D9]/40 dark:text-[#DCEEFF]/40' },
  ];

  const dots = [
    { top: '14%', left: '9%', size: 2, delay: '0.4s', duration: '3.8s', color: 'text-[#7DA7D9]/45 dark:text-white/45' },
    { top: '34%', left: '90%', size: 2, delay: '1.5s', duration: '3.6s', color: 'text-[#7DA7D9]/40 dark:text-[#DCEEFF]/45' },
    { top: '55%', left: '6%', size: 2, delay: '2.1s', duration: '4.0s', color: 'text-[#7DA7D9]/40 dark:text-white/40' },
    { top: '76%', left: '91%', size: 2, delay: '0.9s', duration: '3.7s', color: 'text-[#7DA7D9]/40 dark:text-[#DCEEFF]/45' },
  ];

  container.innerHTML = glints.map(createStarGlintMarkup).join('') + dots.map(createStardustDotMarkup).join('');
}

function createFallingStarMarkup({ left, size, delay, duration, swayX, endX, opacity, color, kind }) {
  if (kind === 'mote') {
    return `
      <span
        aria-hidden="true"
        class="hero-falling-star rounded-full ${color}"
        style="left:${left};width:${size}px;height:${size}px;background-color:currentColor;box-shadow:0 0 6px rgba(255,255,255,0.75);--fall-delay:${delay};--fall-dur:${duration};--sway-x:${swayX};--end-x:${endX};--star-opacity:${opacity};"
      ></span>`;
  }
  const path = kind === 'hairline' ? HAIRLINE_GLINT_PATH : STARLIGHT_PATH;
  return `
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      class="hero-falling-star optical-star-glow ${color}"
      style="left:${left};width:${size}px;height:${size}px;--fall-delay:${delay};--fall-dur:${duration};--sway-x:${swayX};--end-x:${endX};--star-opacity:${opacity};"
    >
      <path d="${path}" />
    </svg>`;
}

function renderHeroScatteredStars() {
  const container = document.getElementById('hero-scattered-stars');
  if (!container) return;

  // Understated optical starlight glints & fine light motes drifting calmly downward
  const fallingStars = [
    { left: '8%', size: 11, delay: '-2.2s', duration: '21s', swayX: '10px', endX: '-6px', opacity: 0.58, color: 'text-white', kind: 'hairline' },
    { left: '16%', size: 2.5, delay: '-9.4s', duration: '18s', swayX: '-8px', endX: '6px', opacity: 0.65, color: 'text-[#E6F2FF]', kind: 'mote' },
    { left: '25%', size: 9, delay: '-5.8s', duration: '23s', swayX: '12px', endX: '-8px', opacity: 0.52, color: 'text-[#FFFDF0]', kind: 'glint' },
    { left: '34%', size: 2, delay: '-14.2s', duration: '19s', swayX: '-9px', endX: '8px', opacity: 0.6, color: 'text-white', kind: 'mote' },
    { left: '43%', size: 12, delay: '-4.1s', duration: '25s', swayX: '9px', endX: '-6px', opacity: 0.54, color: 'text-white', kind: 'hairline' },
    { left: '53%', size: 2.5, delay: '-11.6s', duration: '17.5s', swayX: '-10px', endX: '7px', opacity: 0.62, color: 'text-[#E6F2FF]', kind: 'mote' },
    { left: '62%', size: 10, delay: '-7.5s', duration: '22s', swayX: '11px', endX: '-8px', opacity: 0.55, color: 'text-[#FFFDF0]', kind: 'glint' },
    { left: '72%', size: 2, delay: '-15.8s', duration: '20s', swayX: '-8px', endX: '6px', opacity: 0.58, color: 'text-white', kind: 'mote' },
    { left: '81%', size: 12, delay: '-3.0s', duration: '24s', swayX: '10px', endX: '-7px', opacity: 0.6, color: 'text-white', kind: 'hairline' },
    { left: '91%', size: 2.5, delay: '-10.1s', duration: '19.5s', swayX: '-9px', endX: '5px', opacity: 0.64, color: 'text-[#E6F2FF]', kind: 'mote' },
  ];

  // Subtle distant pinpoint stars in upper sky for quiet atmospheric depth
  const stardustDots = Array.from({ length: 18 }, (_, i) => {
    const leftVal = ((i * 43 + 9) % 90) + 5;
    const topVal = ((i * 21 + 6) % 48) + 4;
    const sizeVal = i % 5 === 0 ? 2 : 1.5;
    const delayVal = ((i * 0.55) % 4.0).toFixed(2);
    const durVal = (3.6 + ((i * 0.37) % 2.4)).toFixed(2);
    const palette = ['text-white/65', 'text-[#E6F2FF]/60', 'text-[#FFFDF0]/55'];
    return {
      top: `${topVal}%`,
      left: `${leftVal}%`,
      size: sizeVal,
      delay: `${delayVal}s`,
      duration: `${durVal}s`,
      color: palette[i % palette.length],
    };
  });

  container.innerHTML =
    stardustDots.map(createStardustDotMarkup).join('') +
    fallingStars.map(createFallingStarMarkup).join('');
}

function initHeroCursorStars() {
  const cover = document.getElementById('hero-cover');
  const layer = document.getElementById('hero-cursor-stars');
  if (!cover || !layer) return;

  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const colors = ['text-white', 'text-[#E6F2FF]', 'text-[#FFFDF0]'];
  let lastSpawnTime = 0;
  let lastX = -999;
  let lastY = -999;

  const spawnCursorStar = (clientX, clientY) => {
    if (layer.childElementCount >= 16) return;

    const rect = cover.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;

    const star = document.createElement('span');
    const color = colors[Math.floor(Math.random() * colors.length)];
    const isMote = Math.random() < 0.58;
    const size = isMote ? 2 + Math.floor(Math.random() * 2) : 9 + Math.floor(Math.random() * 5);
    const dur = (0.78 + Math.random() * 0.32).toFixed(2);
    const driftX = `${Math.round((Math.random() - 0.5) * 16)}px`;
    const fallY = `${Math.round(14 + Math.random() * 14)}px`;
    const peakOpacity = isMote ? '0.7' : '0.82';

    star.className = `hero-cursor-star ${color} ${isMote ? 'rounded-full' : 'optical-star-glow'}`;
    star.style.left = `${x}px`;
    star.style.top = `${y}px`;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;

    if (isMote) {
      star.style.backgroundColor = 'currentColor';
      star.style.boxShadow = '0 0 6px rgba(255, 255, 255, 0.8)';
    } else {
      star.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor" class="w-full h-full block"><path d="${HAIRLINE_GLINT_PATH}" /></svg>`;
    }

    star.style.setProperty('--drift-x', driftX);
    star.style.setProperty('--fall-y', fallY);
    star.style.setProperty('--dur', `${dur}s`);
    star.style.setProperty('--peak-opacity', peakOpacity);

    star.addEventListener(
      'animationend',
      () => {
        star.remove();
      },
      { once: true }
    );

    layer.appendChild(star);
  };

  const handleMove = (clientX, clientY) => {
    const now = performance.now();
    const dist = Math.hypot(clientX - lastX, clientY - lastY);
    if (now - lastSpawnTime < 75 || dist < 22) return;

    lastSpawnTime = now;
    lastX = clientX;
    lastY = clientY;
    spawnCursorStar(clientX, clientY);
  };

  cover.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType === 'touch') return;
      handleMove(e.clientX, e.clientY);
    },
    { passive: true }
  );

  cover.addEventListener(
    'touchmove',
    (e) => {
      const touch = e.touches[0];
      if (touch) handleMove(touch.clientX, touch.clientY);
    },
    { passive: true }
  );
}

/* ================================================================ */
/* 2B. HERO COVER INTERACTIVE STICKERS                              */
/* ================================================================ */
function initHeroFilterStickers() {
  document.querySelectorAll('[data-hero-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-hero-filter');
      if (filter) {
        const targetFilterBtn = document.querySelector(`.works-filter-btn[data-filter="${filter}"]`);
        if (targetFilterBtn) {
          targetFilterBtn.click();
        }
      }
      const worksSection = document.getElementById('works');
      if (worksSection) {
        worksSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

function renderMarqueeRibbons() {
  const variantClasses = {
    butter:
      'bg-[#FFF7CC]/75 dark:bg-[#151A24] text-[#2F4860]/85 dark:text-[#FFF7CC]/90 border-y border-[#E6D990]/60 dark:border-[#252D3D]/90',
    ice:
      'bg-[#DCEEFF]/45 dark:bg-[#11151E] text-[#2F4860]/75 dark:text-[#DCEEFF]/80 border-y border-[#DCEEFF] dark:border-[#252D3D]/80',
    cobalt:
      'bg-[#DCEEFF]/60 dark:bg-[#151A24] text-[#2F4860] dark:text-[#DCEEFF] border-y border-[#BDDAF7]/80 dark:border-[#252D3D]',
    navy:
      'bg-[#2F4860] text-[#FFF7CC] border-y border-[#1F3347]',
  };

  document.querySelectorAll('.marquee-ribbon').forEach((el) => {
    const text = el.getAttribute('data-text') || '';
    const variant = el.getAttribute('data-variant') || 'ice';
    const reverse = el.getAttribute('data-direction') === 'reverse';
    const cls = variantClasses[variant] || variantClasses.ice;
    const animCls = reverse ? 'animate-marquee-reverse' : 'animate-marquee';

    const unit = `<span class="inline-flex items-center gap-6 px-6 font-mono font-semibold text-[11px] uppercase tracking-[0.2em] whitespace-nowrap">${escapeHtml(text)} <span class="opacity-50">✦</span></span>`;
    const track = unit.repeat(6);

    el.className = `marquee-ribbon overflow-hidden py-2.5 select-none ${cls}`;
    el.innerHTML = `<div class="${animCls}">${track}${track}</div>`;
  });
}

/* ================================================================ */
/* 2.5 ABOUT: OPERATIONS & LEADERSHIP HIGHLIGHTS                    */
/* ================================================================ */
function renderHighlights() {
  const container = document.getElementById('experience-highlights');
  if (!container) return;

  const h = t(currentLang).highlights;
  if (!h || !Array.isArray(h.items)) return;

  container.innerHTML = h.items
    .map(
      (item) => `
    <div class="py-4 border-b border-[#DCEEFF]/80 dark:border-[#202838] flex flex-col gap-1">
      <div class="flex flex-wrap items-baseline justify-between gap-2">
        <h4 class="font-syne font-bold text-sm sm:text-[15px] text-[#2F4860] dark:text-white leading-snug">
          ${escapeHtml(item.org)}
          <span class="font-fraunces italic font-normal text-[#5C8DC2] dark:text-[#FFF7CC]/85 ml-1">· ${escapeHtml(item.role)}</span>
        </h4>
        <span class="text-[11px] font-mono text-[#2F4860]/50 dark:text-[#DCEEFF]/50 tabular-nums shrink-0">
          ${escapeHtml(item.period)}
        </span>
      </div>
      <p class="text-xs sm:text-[13px] text-[#2F4860]/72 dark:text-[#DCEEFF]/74 leading-relaxed font-sans-body">
        ${escapeHtml(item.desc)}
      </p>
    </div>`
    )
    .join('');
}

let activeOrgLightbox = null;
let orgLightboxKeyBound = false;

function renderOrgLightbox() {
  const modal = document.getElementById('org-lightbox-modal');
  if (!modal || !activeOrgLightbox) return;

  const { orgName, photos, index } = activeOrgLightbox;
  const photo = photos[index];
  if (!photo) return;
  const hasMultiple = photos.length > 1;

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  modal.innerHTML = `
    <div class="relative w-full max-w-4xl flex flex-col items-center gap-3" data-lightbox-inner>
      <div class="w-full flex items-center justify-between gap-4 text-white/90">
        <div class="min-w-0">
          <p class="font-syne font-bold text-sm sm:text-base truncate">${escapeHtml(orgName)}</p>
        </div>
        <div class="flex items-center gap-3 shrink-0">
          ${hasMultiple ? `<span class="text-xs font-mono text-white/60 tabular-nums">${index + 1} / ${photos.length}</span>` : ''}
          <button type="button" data-lightbox-close aria-label="Close preview" class="w-9 h-9 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center text-base transition-colors cursor-pointer">✕</button>
        </div>
      </div>

      <div class="relative w-full flex items-center justify-center">
        ${
          hasMultiple
            ? `<button type="button" data-lightbox-prev aria-label="Previous photo" class="absolute left-2 sm:-left-12 z-10 w-9 h-9 rounded-full bg-[#0D1017]/70 sm:bg-white/12 hover:bg-white/25 text-white flex items-center justify-center text-lg transition-colors cursor-pointer">‹</button>`
            : ''
        }
        <img
          src="${escapeHtml(photo.src)}"
          alt="${escapeHtml(photo.alt || orgName)}"
          class="max-h-[75vh] w-auto max-w-full rounded-xl object-contain shadow-2xl border border-white/10"
        />
        ${
          hasMultiple
            ? `<button type="button" data-lightbox-next aria-label="Next photo" class="absolute right-2 sm:-right-12 z-10 w-9 h-9 rounded-full bg-[#0D1017]/70 sm:bg-white/12 hover:bg-white/25 text-white flex items-center justify-center text-lg transition-colors cursor-pointer">›</button>`
            : ''
        }
      </div>
    </div>
  `;

  modal.querySelector('[data-lightbox-close]')?.addEventListener('click', closeOrgLightbox);
  modal.querySelector('[data-lightbox-prev]')?.addEventListener('click', (e) => {
    e.stopPropagation();
    stepOrgLightbox(-1);
  });
  modal.querySelector('[data-lightbox-next]')?.addEventListener('click', (e) => {
    e.stopPropagation();
    stepOrgLightbox(1);
  });
  modal.onclick = (e) => {
    if (e.target === modal) closeOrgLightbox();
  };
}

function openOrgLightbox(orgName, photos, index = 0) {
  if (!Array.isArray(photos) || photos.length === 0) return;
  activeOrgLightbox = { orgName, photos, index };
  document.body.style.overflow = 'hidden';
  renderOrgLightbox();

  if (!orgLightboxKeyBound) {
    orgLightboxKeyBound = true;
    document.addEventListener('keydown', (e) => {
      if (!activeOrgLightbox) return;
      if (e.key === 'Escape') closeOrgLightbox();
      if (e.key === 'ArrowRight') stepOrgLightbox(1);
      if (e.key === 'ArrowLeft') stepOrgLightbox(-1);
    });
  }
}

function stepOrgLightbox(delta) {
  if (!activeOrgLightbox) return;
  const len = activeOrgLightbox.photos.length;
  if (len <= 1) return;
  activeOrgLightbox.index = (activeOrgLightbox.index + delta + len) % len;
  renderOrgLightbox();
}

function closeOrgLightbox() {
  const modal = document.getElementById('org-lightbox-modal');
  activeOrgLightbox = null;
  document.body.style.overflow = '';
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    modal.innerHTML = '';
  }
}

function renderOrganizations() {
  const container = document.getElementById('organizations-list');
  if (!container) return;

  const orgs = t(currentLang).organizations;
  if (!orgs || !Array.isArray(orgs.items)) return;

  container.innerHTML = orgs.items
    .map((item, orgIdx) => {
      const photos = Array.isArray(item.photos) ? item.photos : [];
      const hasPhotos = photos.length > 0;
      const galleryHtml = hasPhotos
        ? `
        <div class="md:col-span-5 flex flex-col gap-2">
          <button type="button" data-org-idx="${orgIdx}" data-photo-idx="0" class="org-photo-btn group relative block w-full ${photos.length === 2 ? 'aspect-[16/9]' : 'aspect-[16/10]'} overflow-hidden rounded-xl border border-[#DCEEFF] dark:border-[#252D3D] bg-[#DCEEFF]/30 dark:bg-[#151A24] cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-[#7DA7D9]">
            <img
              src="${escapeHtml(photos[0].src)}"
              alt="${escapeHtml(photos[0].alt || item.org)}"
              style="object-position: ${escapeHtml(photos[0].focus || '50% 50%')};"
              loading="lazy"
              class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </button>
          ${
            photos.length > 1
              ? `<div class="grid ${photos.length === 2 ? 'grid-cols-1' : 'grid-cols-2'} gap-2">
                  ${photos
                    .slice(1)
                    .map(
                      (p, subIdx) => `
                    <button type="button" data-org-idx="${orgIdx}" data-photo-idx="${subIdx + 1}" class="org-photo-btn group relative block w-full ${photos.length === 2 ? 'aspect-[16/9]' : 'aspect-[16/10]'} overflow-hidden rounded-lg border border-[#DCEEFF] dark:border-[#252D3D] bg-[#DCEEFF]/30 dark:bg-[#151A24] cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-[#7DA7D9]">
                      <img
                        src="${escapeHtml(p.src)}"
                        alt="${escapeHtml(p.alt || item.org)}"
                        style="object-position: ${escapeHtml(p.focus || '50% 50%')};"
                        loading="lazy"
                        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </button>`
                    )
                    .join('')}
                </div>`
              : ''
          }
        </div>`
        : '';

      return `
    <article class="py-7 first:pt-2 last:pb-2 grid grid-cols-1 ${hasPhotos ? 'md:grid-cols-12 gap-6 md:gap-8 items-start' : ''}">
      ${galleryHtml}
      <div class="${hasPhotos ? 'md:col-span-7' : ''} flex flex-col gap-3.5">
        <div class="flex flex-col gap-1">
          <div class="flex flex-wrap items-baseline justify-between gap-2">
            <h4 class="font-syne font-bold text-lg sm:text-xl text-[#2F4860] dark:text-white leading-snug">
              ${escapeHtml(item.org)}
            </h4>
            <span class="text-[11px] font-mono text-[#2F4860]/50 dark:text-[#DCEEFF]/55 tabular-nums shrink-0">
              ${escapeHtml(item.period)}
            </span>
          </div>
          <div class="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
            <span class="font-fraunces italic text-sm sm:text-[15px] text-[#5C8DC2] dark:text-[#FFF7CC]/90">
              ${escapeHtml(item.role)}
            </span>
            <span class="text-[#7DA7D9]/50 dark:text-[#DCEEFF]/30">·</span>
            <span class="font-mono text-[11px] font-semibold text-[#2F4860]/75 dark:text-[#DCEEFF]/75">
              ${escapeHtml(item.metric)}
            </span>
          </div>
        </div>
        <ul class="space-y-2 text-xs sm:text-[13.5px] text-[#2F4860]/80 dark:text-[#DCEEFF]/80 leading-relaxed font-sans-body">
          ${item.bullets
            .map(
              (b) => `
            <li class="flex items-start gap-2.5">
              <span class="text-[#7DA7D9] dark:text-[#FFF7CC]/80 mt-1 text-[10px] shrink-0">✦</span>
              <span>${escapeHtml(b)}</span>
            </li>`
            )
            .join('')}
        </ul>
        ${
          item.instagram
            ? `<div class="pt-1">
                <a
                  href="${escapeHtml(item.instagram)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#5C8DC2] dark:text-[#FFF7CC]/90 hover:text-[#2F4860] dark:hover:text-white underline decoration-[#7DA7D9]/50 underline-offset-4 transition-colors"
                >
                  <svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                  <span>${escapeHtml(item.instagramLabel || item.instagram)}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>`
            : ''
        }
      </div>
    </article>`;
    })
    .join('');

  container.querySelectorAll('.org-photo-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const orgIdx = Number(btn.getAttribute('data-org-idx'));
      const photoIdx = Number(btn.getAttribute('data-photo-idx'));
      const orgItem = orgs.items[orgIdx];
      if (orgItem && Array.isArray(orgItem.photos)) {
        openOrgLightbox(orgItem.org, orgItem.photos, photoIdx);
      }
    });
  });

  if (activeOrgLightbox) {
    const matched = orgs.items.find((o) => o.org === activeOrgLightbox.orgName);
    if (matched && Array.isArray(matched.photos)) {
      activeOrgLightbox.photos = matched.photos;
      renderOrgLightbox();
    }
  }
}

/* ================================================================ */
/* 3. ABOUT SKILLS: SOFTWARE STARS & PERSONAL SKILLS                */
/* ================================================================ */
function renderSkills() {
  const starsContainer = document.getElementById('software-stars');
  const personalContainer = document.getElementById('personal-skills');
  const tr = t(currentLang).skills;
  const softwareSkills = tr.softwareItems;

  if (starsContainer) {
    starsContainer.innerHTML = `
      <div class="w-full space-y-3">
        <div class="flex flex-wrap gap-2">
          ${softwareSkills
            .map(
              (skill, idx) => `
            <button
              type="button"
              data-skill-idx="${idx}"
              class="software-star-btn group inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border ${
                idx === 0
                  ? 'border-[#7DA7D9] bg-[#DCEEFF]/40 dark:bg-[#1F293B]'
                  : 'border-[#DCEEFF] dark:border-[#252D3D] bg-white/85 dark:bg-[#151A24]/88'
              } hover:border-[#7DA7D9] transition-all cursor-pointer"
            >
              <span class="w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold text-[#2F4860]" style="background:${skill.color};">★</span>
              <span class="font-syne font-semibold text-xs text-[#2F4860] dark:text-white">${escapeHtml(skill.name)}</span>
            </button>`
            )
            .join('')}
        </div>
        <div id="software-skill-detail" class="px-3.5 py-2.5 rounded-xl bg-white/80 dark:bg-[#151A24]/85 backdrop-blur-sm border border-[#DCEEFF] dark:border-[#252D3D]/90 text-xs font-mono text-[#2F4860]/85 dark:text-[#FFF7CC]/90">
          ✦ ${escapeHtml(softwareSkills[0].name)} — ${escapeHtml(softwareSkills[0].usage)}
        </div>
      </div>
    `;

    const detailEl = document.getElementById('software-skill-detail');
    const buttons = starsContainer.querySelectorAll('.software-star-btn');
    buttons.forEach((btn) => {
      const showSkill = () => {
        const idx = Number(btn.getAttribute('data-skill-idx'));
        const s = softwareSkills[idx];
        if (s && detailEl) {
          detailEl.textContent = `✦ ${s.name} — ${s.usage}`;
        }
        buttons.forEach((b) => {
          b.classList.remove('border-[#7DA7D9]', 'bg-[#DCEEFF]/40', 'dark:bg-[#1F293B]');
          b.classList.add('border-[#DCEEFF]', 'dark:border-[#252D3D]', 'bg-white/85', 'dark:bg-[#151A24]/88');
        });
        btn.classList.remove('border-[#DCEEFF]', 'dark:border-[#252D3D]', 'bg-white/85', 'dark:bg-[#151A24]/88');
        btn.classList.add('border-[#7DA7D9]', 'bg-[#DCEEFF]/40', 'dark:bg-[#1F293B]');
      };
      btn.addEventListener('mouseenter', showSkill);
      btn.addEventListener('click', showSkill);
    });
  }

  if (personalContainer) {
    personalContainer.innerHTML = tr.personalItems
      .map(
        (label, index) => `
      <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-sans-body font-medium border border-[#DCEEFF] dark:border-[#252D3D] bg-white/80 dark:bg-[#151A24]/85 text-[#2F4860]/90 dark:text-[#DCEEFF]/90">
        <span class="${index % 2 === 0 ? 'text-[#D4B43A] dark:text-[#FFF7CC]' : 'text-[#7DA7D9] dark:text-[#72E2E6]'} text-[11px]">✦</span>
        <span>${escapeHtml(label)}</span>
      </span>`
      )
      .join('');
  }
}

/* ================================================================ */
/* 4. CERTIFICATES CAROUSEL                                         */
/* ================================================================ */
function initCertificatesCarouselNav() {
  const track = document.getElementById('cert-track');
  const prevBtn = document.getElementById('cert-prev-btn');
  const nextBtn = document.getElementById('cert-next-btn');

  if (prevBtn && track) {
    prevBtn.addEventListener('click', () => {
      track.scrollBy({ left: -310, behavior: 'smooth' });
    });
  }
  if (nextBtn && track) {
    nextBtn.addEventListener('click', () => {
      track.scrollBy({ left: 310, behavior: 'smooth' });
    });
  }
}

function renderCertificates() {
  const track = document.getElementById('cert-track');
  if (!track) return;

  const certificates = getCertificates(currentLang);
  track.innerHTML = certificates
    .map(
      (cert) => `
    <a
      href="${escapeHtml(cert.url)}"
      target="_blank"
      rel="noopener noreferrer"
      class="group min-w-[265px] sm:min-w-[295px] max-w-[305px] shrink-0 snap-start rounded-2xl bg-white/88 dark:bg-[#151A24]/90 backdrop-blur-sm border border-[#DCEEFF] dark:border-[#252D3D] hover:border-[#7DA7D9] dark:hover:border-[#72E2E6]/70 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#7DA7D9]/10 flex flex-col justify-between gap-4"
    >
      <div class="space-y-2">
        <div class="flex items-center justify-between gap-2 text-[10px] font-mono">
          <span class="font-bold text-[#7DA7D9] tracking-wider">${escapeHtml(cert.code)}</span>
          <span class="text-[#2F4860]/70 dark:text-[#FFF7CC]/85 font-semibold">${escapeHtml(cert.badge)}</span>
        </div>
        <h3 class="font-syne font-bold text-sm sm:text-[15px] text-[#2F4860] dark:text-white leading-snug group-hover:text-[#7DA7D9] transition-colors">
          ${escapeHtml(cert.title)}
        </h3>
        <p class="text-xs font-sans-body text-[#2F4860]/80 dark:text-[#DCEEFF]/80 font-medium">
          ${escapeHtml(cert.issuer)}
        </p>
        <p class="text-[11px] font-mono text-[#2F4860]/55 dark:text-[#DCEEFF]/55 leading-snug">
          ${escapeHtml(cert.meta)}
        </p>
      </div>

      <div class="pt-3 border-t border-[#DCEEFF]/80 dark:border-[#252D3D]/80 flex items-center justify-between text-xs font-mono font-semibold text-[#2F4860]/85 dark:text-[#FFF7CC] group-hover:text-[#7DA7D9]">
        <span>${escapeHtml(cert.ctaLabel)}</span>
        <span class="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
      </div>
    </a>`
    )
    .join('');
}

/* ================================================================ */
/* 5. UI DESIGN & WEB DEV PROJECT CARDS                             */
/* ================================================================ */
function renderProjectCard(project) {
  const visibleTools = project.tools.slice(0, 2);
  const pui = t(currentLang).projectUi;
  const footerMeta = project.cardMeta || visibleTools.join(' · ');
  const hasProcess = Boolean(project.designProcess && project.designProcess.stages && project.designProcess.stages.length);
  const processBreadcrumb = hasProcess
    ? project.designProcess.stages.map((st) => st.shortTitle).join(' → ')
    : '';

  return `
  <article class="reveal-on-scroll group bg-white/95 dark:bg-[#151A24]/95 rounded-[24px] border border-[#DCEEFF]/90 dark:border-[#232B3A] hover:border-[#8DB6E2] dark:hover:border-[#72E2E6]/45 shadow-[0_8px_26px_-18px_rgba(47,72,96,0.14)] hover:shadow-[0_22px_48px_-22px_rgba(47,72,96,0.22)] dark:shadow-[0_12px_32px_-20px_rgba(0,0,0,0.48)] hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden">
    <!-- Clean Single-Layer Visual Showcase -->
    <button
      type="button"
      data-open-project="${escapeHtml(project.id)}"
      class="relative block w-full aspect-[16/10] bg-[#EEF5FD] dark:bg-[#0F141F] overflow-hidden cursor-pointer text-left"
    >
      <img
        src="${escapeHtml(project.coverImage)}"
        alt="${escapeHtml(project.title)}"
        class="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
        loading="lazy"
      />
      <span class="pointer-events-none absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#2F4860]/90 dark:bg-[#0D1017]/90 backdrop-blur-md text-[#FFF7CC] text-[11px] font-syne font-bold opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-md">
        <span>${escapeHtml(hasProcess ? pui.processCta : pui.caseStudyCta)}</span>
        <span>→</span>
      </span>
    </button>

    <!-- Clean Typographic Body -->
    <div class="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
      <div class="space-y-2">
        <p class="text-[11px] font-mono text-[#6A96C8] dark:text-[#72E2E6]/90 tracking-wide tabular-nums">
          ${escapeHtml(project.categoryLabel)} · ${escapeHtml(project.year)}
        </p>

        <button
          type="button"
          data-open-project="${escapeHtml(project.id)}"
          class="block text-left cursor-pointer"
        >
          <h3 class="font-syne font-bold ${hasProcess ? 'text-xl sm:text-[22px]' : 'text-lg sm:text-[19px]'} tracking-tight text-[#2F4860] dark:text-white leading-snug group-hover:text-[#5C8DC2] dark:group-hover:text-[#FFF7CC] transition-colors">
            ${escapeHtml(project.title)}
          </h3>
        </button>

        <p class="text-[13px] sm:text-sm text-[#2F4860]/70 dark:text-[#DCEEFF]/72 leading-relaxed font-sans-body line-clamp-2">
          ${escapeHtml(project.summary)}
        </p>
      </div>

      <!-- Single Minimal Action Row -->
      <div class="pt-3 flex items-center justify-between gap-3 border-t border-[#EDF4FC] dark:border-[#202838]">
        ${
          hasProcess
            ? `<button
                type="button"
                data-open-project="${escapeHtml(project.id)}"
                data-open-stage="0"
                class="text-[11px] font-mono text-[#2F4860]/60 dark:text-[#DCEEFF]/60 hover:text-[#5C8DC2] dark:hover:text-[#72E2E6] truncate transition-colors cursor-pointer text-left"
              >${escapeHtml(processBreadcrumb)}</button>`
            : `<span class="text-[11px] font-mono text-[#2F4860]/68 dark:text-[#DCEEFF]/68 truncate tabular-nums">${escapeHtml(footerMeta)}</span>`
        }

        <div class="shrink-0 flex items-center gap-3">
          ${
            project.liveUrl
              ? `<a
                  href="${escapeHtml(project.liveUrl)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-xs font-mono font-medium text-[#6A96C8] dark:text-[#72E2E6]/90 hover:text-[#2F4860] dark:hover:text-white transition-colors"
                >Live ↗</a>`
              : ''
          }
          <button
            type="button"
            data-open-project="${escapeHtml(project.id)}"
            class="inline-flex items-center gap-1 text-xs font-syne font-bold text-[#2F4860] dark:text-[#FFF7CC] hover:text-[#5C8DC2] dark:hover:text-[#72E2E6] transition-colors cursor-pointer"
          >
            <span>${escapeHtml(hasProcess ? pui.processCta : pui.caseStudyCta)}</span>
            <span class="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
          </button>
        </div>
      </div>
    </div>
  </article>`;
}

function renderProjects() {
  const uiGrid = document.getElementById('ui-design-grid');
  const webGrid = document.getElementById('web-dev-grid');

  if (uiGrid) {
    uiGrid.innerHTML = getUiDesignProjects(currentLang).map(renderProjectCard).join('');
  }
  if (webGrid) {
    webGrid.innerHTML = getWebDevProjects(currentLang).map(renderProjectCard).join('');
  }

  document.querySelectorAll('[data-open-project]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-open-project');
      const stageAttr = btn.getAttribute('data-open-stage');
      const stageIdx = stageAttr !== null ? Number(stageAttr) : null;
      if (id) openCaseStudyModal(id, Number.isFinite(stageIdx) ? stageIdx : null);
    });
  });
}

/* ================================================================ */
/* 6. FULL-PAGE CASE STUDY OVERLAY (UI & WEB DEV PROJECTS)          */
/* ================================================================ */
let activeProjectIndex = -1;
let activeGalleryIdx = 0;
let activeProcessStageIdx = 0;
let processViewMode = 'step';

function closeCaseStudyModal() {
  const modal = document.getElementById('case-study-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  modal.innerHTML = '';
  activeProjectIndex = -1;
  document.body.style.overflow = '';
}

function openCaseStudyModal(projectId, initialStageIdx = null) {
  const projects = getAllProjects(currentLang);
  const index = projects.findIndex((p) => p.id === projectId);
  if (index === -1) return;
  activeProjectIndex = index;
  activeGalleryIdx = 0;
  activeProcessStageIdx = initialStageIdx !== null ? initialStageIdx : 0;
  processViewMode = 'step';
  renderCaseStudyModal();

  if (initialStageIdx !== null) {
    window.requestAnimationFrame(() => {
      const target = document.getElementById('cs-ux-process');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
}

function renderDesignProcessStageBody(stage, project, pui) {
  let bodyMarkup = '';

  if (stage.id === 'research') {
    bodyMarkup = `
      <div class="space-y-6">
        <div class="space-y-3">
          <p class="text-[11px] font-mono uppercase tracking-wider text-[#7DA7D9] dark:text-[#FFF7CC]/85">${escapeHtml(pui.processInsightsLabel)}</p>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            ${stage.insights
              .map(
                (ins, i) => `
              <div class="p-4 rounded-xl bg-[#FAFCFF] dark:bg-[#1B212E] border border-[#DCEEFF] dark:border-[#252D3D] space-y-1.5">
                <p class="text-[11px] font-mono font-bold text-[#7DA7D9] tabular-nums">0${i + 1}</p>
                <h4 class="font-syne font-bold text-sm text-[#2F4860] dark:text-white leading-snug">${escapeHtml(ins.title)}</h4>
                <p class="text-xs text-[#2F4860]/80 dark:text-[#DCEEFF]/85 leading-relaxed">${escapeHtml(ins.desc)}</p>
              </div>`
              )
              .join('')}
          </div>
        </div>

        ${
          stage.persona
            ? `<div class="p-5 rounded-xl bg-[#FAFCFF] dark:bg-[#1B212E] border border-[#DCEEFF] dark:border-[#252D3D] space-y-4">
                <div class="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#DCEEFF]/80 dark:border-[#252D3D]">
                  <div>
                    <p class="text-[10px] font-mono uppercase tracking-wider text-[#7DA7D9]">${escapeHtml(pui.processPersonaLabel)}</p>
                    <h4 class="font-syne font-bold text-base text-[#2F4860] dark:text-white mt-0.5">${escapeHtml(stage.persona.name)}</h4>
                  </div>
                  <p class="text-xs font-fraunces italic text-[#2F4860]/70 dark:text-[#FFF7CC]/85">${escapeHtml(stage.persona.context)}</p>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div class="space-y-2">
                    <p class="text-[11px] font-mono font-semibold text-[#2F4860] dark:text-[#FFF7CC]">${escapeHtml(pui.processPersonaGoals)}</p>
                    <ul class="space-y-1.5 text-xs text-[#2F4860]/85 dark:text-[#DCEEFF]/85">
                      ${stage.persona.goals
                        .map((g) => `<li class="flex items-start gap-2"><span class="text-[#7DA7D9] font-bold">✓</span><span>${escapeHtml(g)}</span></li>`)
                        .join('')}
                    </ul>
                  </div>
                  <div class="space-y-2">
                    <p class="text-[11px] font-mono font-semibold text-[#2F4860] dark:text-[#FFF7CC]">${escapeHtml(pui.processPersonaFrustrations)}</p>
                    <ul class="space-y-1.5 text-xs text-[#2F4860]/85 dark:text-[#DCEEFF]/85">
                      ${stage.persona.frustrations
                        .map((f) => `<li class="flex items-start gap-2"><span class="text-[#7DA7D9] font-bold">–</span><span>${escapeHtml(f)}</span></li>`)
                        .join('')}
                    </ul>
                  </div>
                </div>
              </div>`
            : ''
        }
      </div>`;
  } else if (stage.id === 'define') {
    bodyMarkup = `
      <div class="space-y-6">
        <div class="p-5 sm:p-6 rounded-xl bg-[#FFF7CC]/55 dark:bg-[#1B212E] border border-[#E7DB99]/90 dark:border-[#252D3D] space-y-1.5">
          <p class="text-[10px] font-mono uppercase tracking-wider font-bold text-[#2F4860]/75 dark:text-[#FFF7CC]">${escapeHtml(pui.processHmwLabel)}</p>
          <p class="font-fraunces italic text-base sm:text-lg text-[#2F4860] dark:text-white leading-relaxed">
            &ldquo;${escapeHtml(stage.hmw)}&rdquo;
          </p>
        </div>

        <div class="space-y-3">
          <p class="text-[11px] font-mono uppercase tracking-wider text-[#7DA7D9] dark:text-[#FFF7CC]/85">${escapeHtml(pui.processMappingLabel)}</p>
          <div class="divide-y divide-[#DCEEFF]/80 dark:divide-[#252D3D] rounded-xl border border-[#DCEEFF] dark:border-[#252D3D] overflow-hidden bg-[#FAFCFF] dark:bg-[#1B212E]">
            <div class="hidden sm:grid sm:grid-cols-2 gap-4 px-4 py-2.5 bg-[#DCEEFF]/30 dark:bg-[#151A24] text-[10px] font-mono uppercase tracking-wider text-[#2F4860]/70 dark:text-[#DCEEFF]/70 font-bold">
              <span>${escapeHtml(pui.processPainCol)}</span>
              <span>${escapeHtml(pui.processGoalCol)}</span>
            </div>
            ${stage.mappings
              .map(
                (m) => `
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 p-4 text-xs">
                <p class="text-[#2F4860]/80 dark:text-[#DCEEFF]/80 leading-relaxed"><span class="sm:hidden font-mono font-bold text-[#7DA7D9]">${escapeHtml(pui.processPainCol)}: </span>${escapeHtml(m.pain)}</p>
                <p class="text-[#2F4860] dark:text-white font-medium leading-relaxed"><span class="text-[#7DA7D9] font-bold mr-1">→</span>${escapeHtml(m.goal)}</p>
              </div>`
              )
              .join('')}
          </div>
        </div>
      </div>`;
  } else if (stage.id === 'ia-flow') {
    bodyMarkup = `
      <div class="space-y-6">
        <div class="space-y-3">
          <p class="text-[11px] font-mono uppercase tracking-wider text-[#7DA7D9] dark:text-[#FFF7CC]/85">${escapeHtml(pui.processIaLabel)}</p>
          <div class="p-4 sm:p-5 rounded-xl bg-[#FAFCFF] dark:bg-[#1B212E] border border-[#DCEEFF] dark:border-[#252D3D] space-y-4">
            <div class="flex justify-center">
              <div class="px-4 py-2 rounded-lg bg-[#2F4860] text-[#FFF7CC] dark:bg-[#FFF7CC] dark:text-[#2F4860] font-syne font-bold text-xs tracking-wide">
                ${escapeHtml(stage.iaRoot)}
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              ${stage.iaBranches
                .map(
                  (br, i) => `
                <div class="p-3 rounded-lg bg-white dark:bg-[#151A24] border border-[#DCEEFF] dark:border-[#252D3D] space-y-2">
                  <div class="flex items-center justify-between gap-1 pb-1.5 border-b border-[#DCEEFF]/70 dark:border-[#252D3D]">
                    <span class="font-syne font-bold text-xs text-[#2F4860] dark:text-white">${escapeHtml(br.name)}</span>
                    <span class="text-[10px] font-mono text-[#7DA7D9] tabular-nums">0${i + 1}</span>
                  </div>
                  <ul class="space-y-1 text-[11px] text-[#2F4860]/75 dark:text-[#DCEEFF]/80">
                    ${br.items.map((it) => `<li>· ${escapeHtml(it)}</li>`).join('')}
                  </ul>
                </div>`
                )
                .join('')}
            </div>
          </div>
        </div>

        <div class="space-y-3">
          <p class="text-[11px] font-mono uppercase tracking-wider text-[#7DA7D9] dark:text-[#FFF7CC]/85">${escapeHtml(pui.processFlowLabel)} · ${escapeHtml(stage.flowTitle)}</p>
          <div class="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
            ${stage.userFlow
              .map(
                (step, i) => `
              <div class="relative p-3.5 rounded-xl bg-[#FAFCFF] dark:bg-[#1B212E] border border-[#DCEEFF] dark:border-[#252D3D] flex flex-col justify-between gap-1.5">
                <div class="flex items-center justify-between text-[10px] font-mono text-[#7DA7D9] font-bold tabular-nums">
                  <span>STEP 0${i + 1}</span>
                  ${i < stage.userFlow.length - 1 ? '<span aria-hidden="true">→</span>' : '<span aria-hidden="true">✓</span>'}
                </div>
                <p class="text-xs font-medium text-[#2F4860] dark:text-white leading-snug">${escapeHtml(step)}</p>
              </div>`
              )
              .join('')}
          </div>
        </div>
      </div>`;
  } else {
    bodyMarkup = `
      <div class="space-y-6">
        <div class="space-y-3">
          <p class="text-[11px] font-mono uppercase tracking-wider text-[#7DA7D9] dark:text-[#FFF7CC]/85">${escapeHtml(pui.processFinalVisualsLabel)}</p>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            ${stage.visualDecisions
              .map(
                (vd, i) => `
              <div class="p-4 rounded-xl bg-[#FAFCFF] dark:bg-[#1B212E] border border-[#DCEEFF] dark:border-[#252D3D] space-y-1.5">
                <p class="text-[11px] font-mono font-bold text-[#7DA7D9] tabular-nums">0${i + 1}</p>
                <h4 class="font-syne font-bold text-sm text-[#2F4860] dark:text-white leading-snug">${escapeHtml(vd.title)}</h4>
                <p class="text-xs text-[#2F4860]/80 dark:text-[#DCEEFF]/85 leading-relaxed">${escapeHtml(vd.desc)}</p>
              </div>`
              )
              .join('')}
          </div>
        </div>

        <div class="p-5 rounded-xl bg-[#FAFCFF] dark:bg-[#1B212E] border border-[#DCEEFF] dark:border-[#252D3D] space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <p class="text-[11px] font-mono uppercase tracking-wider text-[#7DA7D9] dark:text-[#FFF7CC]/85">${escapeHtml(pui.processValidationLabel)}</p>
            ${
              project.figmaEmbedUrl
                ? `<a href="#cs-figma-embed" class="text-xs font-mono font-bold text-[#2F4860] dark:text-[#FFF7CC] hover:text-[#7DA7D9] transition-colors">${escapeHtml(pui.processJumpFigma)}</a>`
                : ''
            }
          </div>
          <ul class="space-y-2 text-xs sm:text-sm text-[#2F4860]/85 dark:text-[#DCEEFF]/85">
            ${stage.takeaways
              .map((tk) => `<li class="flex items-start gap-2.5"><span class="text-[#7DA7D9] font-bold">✦</span><span class="leading-relaxed">${escapeHtml(tk)}</span></li>`)
              .join('')}
          </ul>
        </div>
      </div>`;
  }

  return `
    <div class="space-y-5">
      <div class="space-y-1.5">
        <p class="text-[11px] font-mono text-[#7DA7D9] dark:text-[#FFF7CC]/85">
          ${escapeHtml(pui.processMethodLabel)}: ${escapeHtml(stage.method)}
        </p>
        <h3 class="font-syne font-extrabold text-xl sm:text-2xl text-[#2F4860] dark:text-white">
          <span class="font-mono text-[#7DA7D9] mr-1.5 tabular-nums">${escapeHtml(stage.number)}.</span>${escapeHtml(stage.title)}
        </h3>
        <p class="text-sm text-[#2F4860]/80 dark:text-[#DCEEFF]/85 leading-relaxed max-w-3xl">
          ${escapeHtml(stage.summary)}
        </p>
      </div>
      ${bodyMarkup}
    </div>`;
}

function renderDesignProcessSection(project, pui) {
  const process = project.designProcess;
  if (!process || !process.stages || !process.stages.length) return '';

  const stages = process.stages;
  const safeIdx = Math.max(0, Math.min(activeProcessStageIdx, stages.length - 1));
  const currentStage = stages[safeIdx];

  return `
    <section id="cs-ux-process" class="scroll-mt-20 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#151A24] border border-[#DCEEFF] dark:border-[#252D3D] space-y-6">
      <!-- Process Header + Mode Switcher -->
      <div class="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-[#DCEEFF]/80 dark:border-[#252D3D]">
        <div class="space-y-1">
          <p class="text-[11px] font-mono uppercase tracking-wider text-[#7DA7D9] dark:text-[#FFF7CC]/85">
            ${escapeHtml(pui.processKicker)} · ${escapeHtml(process.methodology)}
          </p>
          <h2 class="font-syne font-extrabold text-2xl sm:text-3xl text-[#2F4860] dark:text-white tracking-tight">
            ${escapeHtml(pui.processHeading)}
          </h2>
        </div>

        <div class="inline-flex items-center p-1 rounded-lg bg-[#FAFCFF] dark:bg-[#11151E] border border-[#DCEEFF] dark:border-[#252D3D]">
          <button
            type="button"
            data-process-mode="step"
            class="px-3 py-1.5 rounded-md text-xs font-syne font-bold transition-colors cursor-pointer whitespace-nowrap ${
              processViewMode === 'step'
                ? 'bg-[#2F4860] text-[#FFF7CC] dark:bg-[#FFF7CC] dark:text-[#2F4860]'
                : 'text-[#2F4860]/70 dark:text-[#DCEEFF]/70 hover:text-[#2F4860] dark:hover:text-white'
            }"
          >
            ${escapeHtml(pui.processModeStep)}
          </button>
          <button
            type="button"
            data-process-mode="all"
            class="px-3 py-1.5 rounded-md text-xs font-syne font-bold transition-colors cursor-pointer whitespace-nowrap ${
              processViewMode === 'all'
                ? 'bg-[#2F4860] text-[#FFF7CC] dark:bg-[#FFF7CC] dark:text-[#2F4860]'
                : 'text-[#2F4860]/70 dark:text-[#DCEEFF]/70 hover:text-[#2F4860] dark:hover:text-white'
            }"
          >
            ${escapeHtml(pui.processModeAll)}
          </button>
        </div>
      </div>

      ${
        processViewMode === 'step'
          ? `<!-- Interactive 4-Stage Horizontal Selector -->
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
              ${stages
                .map(
                  (st, i) => `
                <button
                  type="button"
                  data-process-stage="${i}"
                  class="text-left p-3 rounded-xl border transition-all cursor-pointer ${
                    i === safeIdx
                      ? 'bg-[#2F4860] text-white border-[#2F4860] dark:bg-[#FFF7CC] dark:text-[#2F4860] dark:border-[#FFF7CC] shadow-xs'
                      : 'bg-[#FAFCFF] dark:bg-[#1B212E] text-[#2F4860] dark:text-[#DCEEFF] border-[#DCEEFF] dark:border-[#252D3D] hover:border-[#7DA7D9]'
                  }"
                >
                  <p class="text-[10px] font-mono font-bold tabular-nums ${
                    i === safeIdx ? 'text-[#FFF7CC] dark:text-[#2F4860]/75' : 'text-[#7DA7D9]'
                  }">
                    ${escapeHtml(st.number)}
                  </p>
                  <p class="font-syne font-bold text-xs sm:text-sm truncate mt-0.5">
                    ${escapeHtml(st.shortTitle)}
                  </p>
                </button>`
                )
                .join('')}
            </div>

            <!-- Active Stage Detail Panel -->
            <div class="pt-2">
              ${renderDesignProcessStageBody(currentStage, project, pui)}
            </div>

            <!-- Prev / Next Stage Navigation -->
            <div class="pt-5 border-t border-[#DCEEFF]/80 dark:border-[#252D3D] flex items-center justify-between gap-3">
              <button
                type="button"
                id="cs-stage-prev"
                ${safeIdx === 0 ? 'disabled' : ''}
                class="px-3.5 py-2 rounded-lg border border-[#DCEEFF] dark:border-[#252D3D] text-xs font-syne font-bold transition-colors whitespace-nowrap ${
                  safeIdx === 0
                    ? 'opacity-40 cursor-not-allowed text-[#2F4860]/50 dark:text-[#DCEEFF]/40'
                    : 'cursor-pointer text-[#2F4860] dark:text-[#DCEEFF] hover:border-[#7DA7D9] hover:bg-[#FAFCFF] dark:hover:bg-[#1B212E]'
                }"
              >
                ${escapeHtml(pui.processPrevStage)}
              </button>
              <span class="text-xs font-mono text-[#2F4860]/60 dark:text-[#DCEEFF]/60 tabular-nums">
                ${safeIdx + 1} / ${stages.length}
              </span>
              <button
                type="button"
                id="cs-stage-next"
                ${safeIdx === stages.length - 1 ? 'disabled' : ''}
                class="px-3.5 py-2 rounded-lg text-xs font-syne font-bold transition-colors whitespace-nowrap ${
                  safeIdx === stages.length - 1
                    ? 'opacity-40 cursor-not-allowed bg-[#DCEEFF]/50 text-[#2F4860]/50 dark:bg-[#1B212E] dark:text-[#DCEEFF]/40'
                    : 'cursor-pointer bg-[#2F4860] text-[#FFF7CC] hover:bg-[#7DA7D9] hover:text-[#2F4860] dark:bg-[#FFF7CC] dark:text-[#2F4860] dark:hover:bg-[#DCEEFF]'
                }"
              >
                ${escapeHtml(pui.processNextStage)}
              </button>
            </div>`
          : `<!-- All Stages Full Editorial Walkthrough -->
            <div class="space-y-10 divide-y divide-[#DCEEFF]/80 dark:divide-[#252D3D]">
              ${stages
                .map(
                  (st, i) => `
                <div class="${i > 0 ? 'pt-10' : ''}">
                  ${renderDesignProcessStageBody(st, project, pui)}
                </div>`
                )
                .join('')}
            </div>`
      }
    </section>`;
}

function renderCaseStudyModal() {
  const modal = document.getElementById('case-study-modal');
  const projects = getAllProjects(currentLang);
  if (!modal || activeProjectIndex < 0 || !projects[activeProjectIndex]) return;

  const project = projects[activeProjectIndex];
  const pui = t(currentLang).projectUi;
  const images = project.galleryImages && project.galleryImages.length > 0 ? project.galleryImages : [project.coverImage];
  const currentImg = images[activeGalleryIdx] || images[0];
  const total = projects.length;

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  modal.scrollTop = 0;
  document.body.style.overflow = 'hidden';

  modal.innerHTML = `
    <!-- Sticky Top Header Bar -->
    <div class="sticky top-0 z-30 bg-[#FAFCFF]/95 dark:bg-[#0D1017]/90 backdrop-blur-md border-b border-[#DCEEFF] dark:border-[#252D3D] px-4 sm:px-8 py-3.5">
      <div class="max-w-5xl mx-auto flex items-center justify-between gap-4">
        <button id="cs-back-top" type="button" class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DCEEFF]/70 dark:bg-[#1D2432] hover:bg-[#7DA7D9] text-[#2F4860] dark:text-white hover:text-[#2F4860] text-xs font-syne font-bold transition-colors cursor-pointer">
          <span>←</span>
          <span>${escapeHtml(pui.backBtn)}</span>
        </button>

        <div class="flex items-center gap-2">
          <button id="cs-prev-top" type="button" aria-label="Previous Project" class="w-8 h-8 rounded-full border border-[#BDDAF7] dark:border-[#252D3D] hover:bg-[#DCEEFF] dark:hover:bg-[#1D2432] flex items-center justify-center text-sm font-bold cursor-pointer">‹</button>
          <span class="font-mono text-xs font-semibold text-[#2F4860] dark:text-[#DCEEFF] px-2 tabular-nums">
            ${activeProjectIndex + 1} / ${total}
          </span>
          <button id="cs-next-top" type="button" aria-label="Next Project" class="w-8 h-8 rounded-full border border-[#BDDAF7] dark:border-[#252D3D] hover:bg-[#DCEEFF] dark:hover:bg-[#1D2432] flex items-center justify-center text-sm font-bold cursor-pointer">›</button>
          <button id="cs-close-top" type="button" aria-label="Close Case Study" class="ml-1 w-8 h-8 rounded-full bg-[#2F4860] text-[#FFF7CC] hover:bg-[#7DA7D9] hover:text-[#2F4860] flex items-center justify-center text-sm font-bold cursor-pointer">✕</button>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="max-w-5xl mx-auto w-full px-4 sm:px-8 py-8 sm:py-12 space-y-10 flex-1">
      <!-- Header Info -->
      <div class="space-y-4">
        <p class="text-xs font-mono text-[#7DA7D9] dark:text-[#FFF7CC]/85 tracking-wide">
          ${escapeHtml(project.categoryLabel)} · ${escapeHtml(project.year)} · ${escapeHtml(project.client)}
        </p>

        <h1 class="font-syne font-extrabold text-3xl sm:text-5xl text-[#2F4860] dark:text-white tracking-tight leading-tight">
          ${escapeHtml(project.title)}
        </h1>
        <p class="font-fraunces italic text-base sm:text-xl text-[#7DA7D9] dark:text-[#FFF7CC]/90">
          ${escapeHtml(project.subtitle)}
        </p>

        <!-- Action Links -->
        <div class="flex flex-wrap items-center gap-3 pt-2">
          ${
            project.liveUrl
              ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2F4860] hover:bg-[#7DA7D9] text-[#FFF7CC] hover:text-[#2F4860] font-syne font-bold text-xs uppercase tracking-wider shadow-sm transition-all">
                  <span>${escapeHtml(pui.liveWebsite)}</span><span>↗</span>
                </a>`
              : ''
          }
          ${
            project.figmaShareUrl
              ? `<a href="${escapeHtml(project.figmaShareUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2F4860] hover:bg-[#7DA7D9] text-[#FFF7CC] hover:text-[#2F4860] dark:bg-[#FFF7CC] dark:text-[#2F4860] dark:hover:bg-[#DCEEFF] font-syne font-bold text-xs uppercase tracking-wider shadow-sm transition-all">
                  <span>${escapeHtml(pui.openFigma)}</span><span>↗</span>
                </a>`
              : ''
          }
          ${
            project.githubUrl
              ? `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-[#1D2432] border border-[#DCEEFF] dark:border-[#252D3D] hover:border-[#7DA7D9] text-[#2F4860] dark:text-white font-syne font-bold text-xs uppercase tracking-wider transition-all">
                  <span>${escapeHtml(pui.githubRepo)}</span><span>↗</span>
                </a>`
              : ''
          }
        </div>
      </div>

      <!-- Stats Row -->
      ${
        project.stats && project.stats.length
          ? `<div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
              ${project.stats
                .map(
                  (st) => `
                <div class="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#151A24] border border-[#DCEEFF] dark:border-[#252D3D]">
                  <p class="text-[11px] font-mono uppercase text-[#7DA7D9] font-bold">${escapeHtml(st.label)}</p>
                  <p class="font-syne font-extrabold text-xl text-[#2F4860] dark:text-white mt-1 tabular-nums">${escapeHtml(st.value)}</p>
                </div>`
                )
                .join('')}
            </div>`
          : ''
      }

      <!-- Visual Preview + Gallery Switcher -->
      <div class="space-y-4">
        <div class="rounded-2xl overflow-hidden border border-[#DCEEFF] dark:border-[#252D3D] bg-white dark:bg-[#151A24] shadow-sm">
          <img id="cs-main-img" src="${escapeHtml(currentImg)}" alt="${escapeHtml(project.title)}" class="w-full max-h-[520px] object-cover object-top" />
        </div>
        ${
          images.length > 1
            ? `<div class="flex flex-wrap gap-3">
                ${images
                  .map(
                    (img, i) => `
                  <button
                    type="button"
                    data-gallery-idx="${i}"
                    class="cs-thumb-btn group relative rounded-xl overflow-hidden border ${
                      i === activeGalleryIdx
                        ? 'border-[#7DA7D9] ring-2 ring-[#7DA7D9]/40'
                        : 'border-[#DCEEFF] dark:border-[#252D3D] opacity-75 hover:opacity-100'
                    } cursor-pointer transition-all"
                  >
                    <img src="${escapeHtml(img)}" alt="Preview ${i + 1}" class="w-24 h-16 object-cover" />
                    ${
                      project.galleryLabels && project.galleryLabels[i]
                        ? `<span class="block px-2 py-1 text-[10px] font-mono font-semibold bg-white dark:bg-[#151A24] text-[#2F4860] dark:text-[#DCEEFF] truncate max-w-[110px]">${escapeHtml(project.galleryLabels[i])}</span>`
                        : ''
                    }
                  </button>`
                  )
                  .join('')}
              </div>`
            : ''
        }
      </div>

      <!-- Demo Credentials (RUNA) -->
      ${
        project.demoCredentials
          ? `<div class="p-5 sm:p-6 rounded-2xl bg-[#FFF7CC]/70 dark:bg-[#151A24] border border-[#E7DB99] dark:border-[#72E2E6]/40 space-y-4">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p class="font-mono text-xs font-bold uppercase text-[#2F4860] dark:text-[#FFF7CC]">${escapeHtml(pui.demoTitle)}</p>
                  <p class="text-xs text-[#2F4860]/80 dark:text-[#DCEEFF]/80">${escapeHtml(pui.demoPasswordDesc)} <code class="px-2 py-0.5 rounded bg-white dark:bg-[#1D2432] font-mono font-bold">${escapeHtml(project.demoCredentials.password)}</code></p>
                </div>
                <button type="button" data-copy-cred="${escapeHtml(project.demoCredentials.password)}" class="copy-cred-btn px-3 py-1.5 rounded-full bg-[#2F4860] text-[#FFF7CC] text-xs font-mono font-bold cursor-pointer hover:bg-[#7DA7D9] hover:text-[#2F4860]">${escapeHtml(pui.copyPassword)}</button>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                ${project.demoCredentials.accounts
                  .map(
                    (acc) => `
                  <div class="p-3.5 rounded-xl bg-white dark:bg-[#1D2432] border border-[#DCEEFF] dark:border-[#252D3D] flex items-center justify-between gap-3">
                    <div class="min-w-0">
                      <span class="text-[10px] font-mono font-bold uppercase text-[#7DA7D9]">${escapeHtml(acc.role)} · ${escapeHtml(acc.badge)}</span>
                      <p class="font-mono text-xs font-bold text-[#2F4860] dark:text-white truncate">${escapeHtml(acc.email)}</p>
                    </div>
                    <button type="button" data-copy-cred="${escapeHtml(acc.email)}" class="copy-cred-btn shrink-0 px-2.5 py-1 rounded-lg bg-[#DCEEFF] dark:bg-[#151A24] text-[#2F4860] dark:text-[#FFF7CC] text-[11px] font-mono font-bold cursor-pointer hover:bg-[#7DA7D9] hover:text-[#2F4860]">${escapeHtml(pui.copyBtn)}</button>
                  </div>`
                  )
                  .join('')}
              </div>
            </div>`
          : ''
      }

      <!-- Overview, Challenge & Solution -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="md:col-span-3 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#151A24] border border-[#DCEEFF] dark:border-[#252D3D] space-y-2">
          <h2 class="font-syne font-bold text-lg sm:text-xl text-[#2F4860] dark:text-white">${escapeHtml(pui.overview)}</h2>
          <p class="text-sm sm:text-base text-[#2F4860]/85 dark:text-[#DCEEFF]/90 leading-relaxed">${escapeHtml(project.overview)}</p>
        </div>

        <div class="md:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#151A24] border border-[#DCEEFF] dark:border-[#252D3D] space-y-2">
            <h3 class="font-syne font-bold text-lg text-[#2F4860] dark:text-white">${escapeHtml(pui.challenge)}</h3>
            <p class="text-sm text-[#2F4860]/85 dark:text-[#DCEEFF]/90 leading-relaxed">${escapeHtml(project.challenge)}</p>
          </div>
          <div class="p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#151A24] border border-[#DCEEFF] dark:border-[#252D3D] space-y-2">
            <h3 class="font-syne font-bold text-lg text-[#2F4860] dark:text-white">${escapeHtml(pui.solution)}</h3>
            <p class="text-sm text-[#2F4860]/85 dark:text-[#DCEEFF]/90 leading-relaxed">${escapeHtml(project.solution)}</p>
          </div>
        </div>
      </div>

      <!-- End-to-End UX Design Process (For UI/UX Projects) -->
      ${renderDesignProcessSection(project, pui)}

      <!-- Deliverables & Color Palette / Tools -->
      <div class="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div class="md:col-span-7 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#151A24] border border-[#DCEEFF] dark:border-[#252D3D] space-y-3">
          <h3 class="font-syne font-bold text-lg text-[#2F4860] dark:text-white">${escapeHtml(pui.deliverables)}</h3>
          <ul class="space-y-2">
            ${project.deliverables
              .map(
                (item) => `
              <li class="flex items-start gap-2.5 text-sm text-[#2F4860]/90 dark:text-[#DCEEFF]/90">
                <span class="text-[#7DA7D9] font-bold mt-0.5">✓</span>
                <span>${escapeHtml(item)}</span>
              </li>`
              )
              .join('')}
          </ul>
        </div>

        <div class="md:col-span-5 space-y-6">
          <div class="p-6 rounded-2xl bg-white dark:bg-[#151A24] border border-[#DCEEFF] dark:border-[#252D3D] space-y-3">
            <h3 class="font-syne font-bold text-lg text-[#2F4860] dark:text-white">${escapeHtml(pui.toolsStack)}</h3>
            <p class="text-xs sm:text-sm font-mono text-[#2F4860]/80 dark:text-[#DCEEFF]/85 leading-relaxed">
              ${escapeHtml(project.tools.join(' · '))}
            </p>
          </div>

          ${
            project.colorPalette && project.colorPalette.length
              ? `<div class="p-6 rounded-2xl bg-white dark:bg-[#151A24] border border-[#DCEEFF] dark:border-[#252D3D] space-y-3">
                  <h3 class="font-syne font-bold text-lg text-[#2F4860] dark:text-white">${escapeHtml(pui.colorPalette)}</h3>
                  <div class="flex flex-wrap gap-2.5">
                    ${project.colorPalette
                      .map(
                        (hex) => `
                      <div class="flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-[#DCEEFF] dark:border-[#252D3D]">
                        <span class="w-4 h-4 rounded-full border border-black/15" style="background:${escapeHtml(hex)};"></span>
                        <span class="font-mono text-[11px] font-semibold">${escapeHtml(hex)}</span>
                      </div>`
                      )
                      .join('')}
                  </div>
                </div>`
              : ''
          }
        </div>
      </div>

      <!-- Optional Figma Embed -->
      ${
        project.figmaEmbedUrl
          ? `<div id="cs-figma-embed" class="scroll-mt-20 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#151A24] border border-[#DCEEFF] dark:border-[#252D3D] space-y-4">
              <div class="flex items-center justify-between gap-4">
                <h3 class="font-syne font-bold text-lg text-[#2F4860] dark:text-white">${escapeHtml(pui.figmaPreview)}</h3>
                ${
                  project.figmaShareUrl
                    ? `<a href="${escapeHtml(project.figmaShareUrl)}" target="_blank" rel="noopener noreferrer" class="text-xs font-mono font-bold text-[#7DA7D9] hover:underline">${escapeHtml(pui.openFullscreen)}</a>`
                    : ''
                }
              </div>
              <div class="rounded-xl overflow-hidden border border-[#DCEEFF] dark:border-[#252D3D] aspect-video bg-[#FAFCFF] dark:bg-[#0D1017]">
                <iframe src="${escapeHtml(project.figmaEmbedUrl)}" class="w-full h-full border-0" allowfullscreen loading="lazy" title="Figma Preview"></iframe>
              </div>
            </div>`
          : ''
      }
    </div>

    <!-- Bottom Footer Navigation -->
    <div class="border-t border-[#DCEEFF] dark:border-[#252D3D] bg-white dark:bg-[#121620] px-4 sm:px-8 py-5 mt-8">
      <div class="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
        <button id="cs-prev-bottom" type="button" class="px-4 py-2 rounded-full border border-[#DCEEFF] dark:border-[#252D3D] hover:border-[#7DA7D9] text-xs font-syne font-bold cursor-pointer">
          ${escapeHtml(pui.prevProject)}
        </button>
        <button id="cs-back-bottom" type="button" class="px-5 py-2 rounded-full bg-[#FFF7CC] text-[#2F4860] border border-[#E7DB99] text-xs font-syne font-bold cursor-pointer hover:bg-[#DCEEFF]">
          ${escapeHtml(pui.backPortfolio)}
        </button>
        <button id="cs-next-bottom" type="button" class="px-4 py-2 rounded-full bg-[#2F4860] text-[#FFF7CC] text-xs font-syne font-bold cursor-pointer hover:bg-[#7DA7D9] hover:text-[#2F4860]">
          ${escapeHtml(pui.nextProject)}
        </button>
      </div>
    </div>
  `;

  const goPrev = () => {
    activeProjectIndex = (activeProjectIndex - 1 + total) % total;
    activeGalleryIdx = 0;
    activeProcessStageIdx = 0;
    renderCaseStudyModal();
  };
  const goNext = () => {
    activeProjectIndex = (activeProjectIndex + 1) % total;
    activeGalleryIdx = 0;
    activeProcessStageIdx = 0;
    renderCaseStudyModal();
  };

  modal.querySelector('#cs-back-top')?.addEventListener('click', closeCaseStudyModal);
  modal.querySelector('#cs-close-top')?.addEventListener('click', closeCaseStudyModal);
  modal.querySelector('#cs-back-bottom')?.addEventListener('click', closeCaseStudyModal);
  modal.querySelector('#cs-prev-top')?.addEventListener('click', goPrev);
  modal.querySelector('#cs-prev-bottom')?.addEventListener('click', goPrev);
  modal.querySelector('#cs-next-top')?.addEventListener('click', goNext);
  modal.querySelector('#cs-next-bottom')?.addEventListener('click', goNext);

  const rerenderProcessInPlace = () => {
    const scrollPos = modal.scrollTop;
    renderCaseStudyModal();
    modal.scrollTop = scrollPos;
  };

  modal.querySelectorAll('[data-process-stage]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeProcessStageIdx = Number(btn.getAttribute('data-process-stage')) || 0;
      rerenderProcessInPlace();
    });
  });

  modal.querySelectorAll('[data-process-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-process-mode');
      if (mode === 'step' || mode === 'all') {
        processViewMode = mode;
        rerenderProcessInPlace();
      }
    });
  });

  modal.querySelector('#cs-stage-prev')?.addEventListener('click', () => {
    if (activeProcessStageIdx > 0) {
      activeProcessStageIdx -= 1;
      rerenderProcessInPlace();
    }
  });

  modal.querySelector('#cs-stage-next')?.addEventListener('click', () => {
    const count = project.designProcess?.stages?.length || 0;
    if (activeProcessStageIdx < count - 1) {
      activeProcessStageIdx += 1;
      rerenderProcessInPlace();
    }
  });

  modal.querySelectorAll('.cs-thumb-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeGalleryIdx = Number(btn.getAttribute('data-gallery-idx')) || 0;
      renderCaseStudyModal();
    });
  });

  modal.querySelectorAll('.copy-cred-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-copy-cred') || '';
      const original = btn.textContent;
      copyText(val, () => {
        btn.textContent = pui.copiedBtn;
        window.setTimeout(() => {
          btn.textContent = original;
        }, 1600);
      });
    });
  });
}

/* ================================================================ */
/* 7. IT BUSINESS ANALYST SECTION + FULL-PAGE RUNA DOC VIEWER       */
/* ================================================================ */
let activeRunaChapterId = 'case-study';

function renderITBASection() {
  const container = document.getElementById('itba-showcase');
  if (!container) return;

  const runa = getRunaData(currentLang);
  const rui = t(currentLang).runaUi;
  const chapterOverview = runa.chapters.map((ch) => ch.shortTitle).join(' · ');

  container.innerHTML = `
    <div class="group bg-white/95 dark:bg-[#151A24]/95 rounded-[24px] border border-[#DCEEFF]/90 dark:border-[#232B3A] hover:border-[#8DB6E2] dark:hover:border-[#72E2E6]/45 shadow-[0_10px_32px_-20px_rgba(47,72,96,0.16)] hover:shadow-[0_24px_52px_-24px_rgba(47,72,96,0.22)] dark:shadow-[0_14px_38px_-22px_rgba(0,0,0,0.52)] transition-all duration-300 overflow-hidden">
      <div class="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <!-- Left: Clean Cover Preview -->
        <button
          type="button"
          id="open-runa-cover-btn"
          class="lg:col-span-6 relative block w-full bg-[#EEF5FD] dark:bg-[#0F141F] overflow-hidden cursor-pointer text-left"
        >
          <img
            src="${escapeHtml(runa.itBaCaseStudy.coverImage)}"
            alt="${escapeHtml(runa.itBaCaseStudy.title)}"
            class="w-full h-full aspect-[16/10] lg:aspect-auto object-cover group-hover:scale-[1.025] transition-transform duration-500 ease-out"
            loading="lazy"
          />
        </button>

        <!-- Right: Focused Editorial Summary -->
        <div class="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
          <div class="space-y-3">
            <p class="text-[11px] font-mono text-[#6A96C8] dark:text-[#72E2E6]/90 tracking-wide tabular-nums">
              ${escapeHtml(runa.itBaCaseStudy.code)} · ${escapeHtml(runa.masterPdf.pageCount)} ${escapeHtml(rui.pagesUnit)} · ${escapeHtml(runa.projectMeta.methodology)} · ${escapeHtml(runa.itBaCaseStudy.year)}
            </p>

            <div>
              <h3 class="font-syne font-bold text-2xl sm:text-[28px] tracking-tight text-[#2F4860] dark:text-white leading-tight">
                ${escapeHtml(runa.itBaCaseStudy.title)}
              </h3>
              <p class="font-fraunces italic text-sm text-[#2F4860]/65 dark:text-[#FFF7CC]/80 mt-1">
                ${escapeHtml(runa.itBaCaseStudy.subtitle)} · ${escapeHtml(runa.itBaCaseStudy.client)}
              </p>
            </div>

            <p class="text-[13.5px] sm:text-sm text-[#2F4860]/72 dark:text-[#DCEEFF]/75 leading-relaxed font-sans-body line-clamp-3">
              ${escapeHtml(runa.itBaCaseStudy.summary)}
            </p>

            ${
              Array.isArray(rui.metrics)
                ? `<div class="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-3">
                    ${rui.metrics
                      .map(
                        (m) => `
                      <div class="space-y-0.5">
                        <p class="font-syne font-extrabold text-lg sm:text-xl text-[#2F4860] dark:text-[#FFF7CC] tabular-nums leading-none">
                          ${escapeHtml(m.value)}
                        </p>
                        <p class="text-[10.5px] font-mono text-[#2F4860]/55 dark:text-[#DCEEFF]/55">
                          ${escapeHtml(m.label)}
                        </p>
                      </div>`
                      )
                      .join('')}
                  </div>`
                : ''
            }
          </div>

          <div class="pt-4 border-t border-[#EDF4FC] dark:border-[#202838] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p class="text-[11px] font-mono text-[#2F4860]/55 dark:text-[#DCEEFF]/55 leading-relaxed">
              ${escapeHtml(chapterOverview)}
            </p>

            <button
              id="open-runa-viewer-btn"
              type="button"
              class="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2F4860] hover:bg-[#5C8DC2] text-[#FFF7CC] hover:text-white dark:bg-[#FFF7CC] dark:text-[#2F4860] dark:hover:bg-[#DCEEFF] font-syne font-bold text-xs tracking-wide transition-all cursor-pointer active:scale-95"
            >
              <span>${escapeHtml(rui.openCaseStudyBtn)}</span>
              <span>→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  document.getElementById('open-runa-viewer-btn')?.addEventListener('click', () => {
    openRunaDocModal('case-study');
  });

  document.getElementById('open-runa-cover-btn')?.addEventListener('click', () => {
    openRunaDocModal('case-study');
  });

  container.querySelectorAll('[data-open-runa-chapter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const chId = btn.getAttribute('data-open-runa-chapter') || 'case-study';
      openRunaDocModal(chId);
    });
  });
}

function closeRunaDocModal() {
  const modal = document.getElementById('runa-doc-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  modal.innerHTML = '';
  document.body.style.overflow = '';
}

function openRunaDocModal(chapterId = 'case-study') {
  activeRunaChapterId = chapterId;
  renderRunaDocModal();
}

function renderRunaChapterBody(chapterId, runa, rui) {
  if (chapterId === 'case-study') {
    return `
      <div class="space-y-8">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="p-6 rounded-3xl bg-white dark:bg-[#151A24] border-2 border-[#DCEEFF] dark:border-[#252D3D] space-y-3">
            <h3 class="font-syne font-bold text-lg text-[#2F4860] dark:text-white">${escapeHtml(rui.ch1Problems)}</h3>
            <div class="space-y-2.5">
              ${runa.caseStudyData.problems
                .map(
                  (p) => `
                <div class="p-3 rounded-xl bg-[#FAFCFF] dark:bg-[#1D2432] border border-[#DCEEFF] dark:border-[#252D3D]">
                  <p class="font-syne font-bold text-xs text-[#2F4860] dark:text-[#FFF7CC]">${escapeHtml(p.title)}</p>
                  <p class="text-xs text-[#2F4860]/80 dark:text-[#DCEEFF]/85 mt-0.5">${escapeHtml(p.desc)}</p>
                </div>`
                )
                .join('')}
            </div>
          </div>

          <div class="p-6 rounded-3xl bg-white dark:bg-[#151A24] border-2 border-[#DCEEFF] dark:border-[#252D3D] space-y-3">
            <h3 class="font-syne font-bold text-lg text-[#2F4860] dark:text-white">${escapeHtml(rui.ch1Objectives)}</h3>
            <ul class="space-y-2 text-xs sm:text-sm text-[#2F4860]/85 dark:text-[#DCEEFF]/90">
              ${runa.caseStudyData.objectives
                .map(
                  (obj) => `<li class="flex items-start gap-2"><span class="text-[#7DA7D9] font-bold">✦</span><span>${escapeHtml(obj)}</span></li>`
                )
                .join('')}
            </ul>
            <div class="pt-3 border-t border-[#DCEEFF] dark:border-[#252D3D]">
              <p class="font-mono text-[11px] font-bold uppercase text-[#7DA7D9] mb-2">${escapeHtml(rui.ch1Outcomes)}</p>
              <ul class="space-y-1.5 text-xs text-[#2F4860]/85 dark:text-[#DCEEFF]/85">
                ${runa.caseStudyData.outcomes
                  .map(
                    (out) => `<li class="flex items-start gap-2"><span class="text-emerald-600 font-bold">✓</span><span>${escapeHtml(out)}</span></li>`
                  )
                  .join('')}
              </ul>
            </div>
          </div>
        </div>

        <div class="p-6 rounded-3xl bg-white dark:bg-[#151A24] border-2 border-[#DCEEFF] dark:border-[#252D3D] space-y-4">
          <h3 class="font-syne font-bold text-lg text-[#2F4860] dark:text-white">${escapeHtml(rui.ch1Responsibilities)}</h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            ${runa.caseStudyData.responsibilities
              .map(
                (r) => `
              <div class="p-4 rounded-2xl bg-[#FAFCFF] dark:bg-[#1D2432] border border-[#DCEEFF] dark:border-[#252D3D]">
                <h4 class="font-syne font-bold text-xs text-[#2F4860] dark:text-[#FFF7CC]">${escapeHtml(r.title)}</h4>
                <p class="text-xs text-[#2F4860]/80 dark:text-[#DCEEFF]/85 mt-1 leading-relaxed">${escapeHtml(r.desc)}</p>
              </div>`
              )
              .join('')}
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="p-6 rounded-3xl bg-white dark:bg-[#151A24] border-2 border-[#DCEEFF] dark:border-[#252D3D] space-y-2.5">
            <h4 class="font-syne font-bold text-base text-[#2F4860] dark:text-white">${escapeHtml(rui.ch1AdminNeeds)}</h4>
            <ul class="space-y-1.5 text-xs sm:text-sm text-[#2F4860]/85 dark:text-[#DCEEFF]/85">
              ${runa.caseStudyData.adminCapabilities
                .map((c) => `<li class="flex items-start gap-2"><span class="text-[#7DA7D9]">•</span><span>${escapeHtml(c)}</span></li>`)
                .join('')}
            </ul>
          </div>
          <div class="p-6 rounded-3xl bg-white dark:bg-[#151A24] border-2 border-[#DCEEFF] dark:border-[#252D3D] space-y-2.5">
            <h4 class="font-syne font-bold text-base text-[#2F4860] dark:text-white">${escapeHtml(rui.ch1WargaNeeds)}</h4>
            <ul class="space-y-1.5 text-xs sm:text-sm text-[#2F4860]/85 dark:text-[#DCEEFF]/85">
              ${runa.caseStudyData.wargaCapabilities
                .map((c) => `<li class="flex items-start gap-2"><span class="text-[#7DA7D9]">•</span><span>${escapeHtml(c)}</span></li>`)
                .join('')}
            </ul>
          </div>
        </div>

        <div class="p-5 sm:p-6 rounded-2xl bg-[#FFF7CC]/75 dark:bg-[#1D2432] border border-[#E7DB99] dark:border-[#252D3D]">
          <p class="font-mono text-[11px] font-bold uppercase text-[#2F4860] dark:text-[#FFF7CC] mb-1">${escapeHtml(rui.ch1KeyLearning)}</p>
          <p class="text-xs sm:text-sm text-[#2F4860] dark:text-[#DCEEFF] leading-relaxed">${escapeHtml(runa.caseStudyData.keyLearning)}</p>
        </div>
      </div>
    `;
  }

  if (chapterId === 'brd') {
    return `
      <div class="space-y-6">
        <div class="p-6 rounded-3xl bg-white dark:bg-[#151A24] border-2 border-[#DCEEFF] dark:border-[#252D3D] space-y-2">
          <h3 class="font-syne font-bold text-lg text-[#2F4860] dark:text-white">${escapeHtml(rui.ch2ExecSummary)}</h3>
          <p class="text-sm text-[#2F4860]/85 dark:text-[#DCEEFF]/90 leading-relaxed">${escapeHtml(runa.brdData.executiveSummary)}</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="p-6 rounded-3xl bg-white dark:bg-[#151A24] border-2 border-[#DCEEFF] dark:border-[#252D3D] space-y-3">
            <h3 class="font-syne font-bold text-lg text-[#2F4860] dark:text-white">${escapeHtml(rui.ch2ProblemMap)}</h3>
            <div class="space-y-2.5">
              ${runa.brdData.problemMatrix
                .map(
                  (row) => `
                <div class="p-3 rounded-xl bg-[#FAFCFF] dark:bg-[#1D2432] border border-[#DCEEFF] dark:border-[#252D3D] text-xs">
                  <p class="font-bold text-[#2F4860] dark:text-white">${escapeHtml(row.area)}</p>
                  <p class="text-[#7DA7D9] dark:text-[#FFF7CC] mt-0.5">→ ${escapeHtml(row.need)}</p>
                </div>`
                )
                .join('')}
            </div>
          </div>

          <div class="p-6 rounded-3xl bg-white dark:bg-[#151A24] border-2 border-[#DCEEFF] dark:border-[#252D3D] space-y-3">
            <h3 class="font-syne font-bold text-lg text-[#2F4860] dark:text-white">${escapeHtml(rui.ch2Stakeholders)}</h3>
            <div class="space-y-2.5">
              ${runa.brdData.stakeholders
                .map(
                  (st) => `
                <div class="p-3 rounded-xl bg-[#FAFCFF] dark:bg-[#1D2432] border border-[#DCEEFF] dark:border-[#252D3D] text-xs">
                  <p class="font-syne font-bold text-[#2F4860] dark:text-[#FFF7CC]">${escapeHtml(st.name)}</p>
                  <p class="text-[#2F4860]/80 dark:text-[#DCEEFF]/85 mt-0.5">${escapeHtml(st.interest)}</p>
                </div>`
                )
                .join('')}
            </div>
          </div>
        </div>

        <div class="p-6 rounded-3xl bg-white dark:bg-[#151A24] border-2 border-[#DCEEFF] dark:border-[#252D3D] space-y-3">
          <h3 class="font-syne font-bold text-lg text-[#2F4860] dark:text-white">${escapeHtml(rui.ch2BrHeading)}</h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${runa.brdData.businessRequirements
              .map(
                (br) => `
              <div class="p-3.5 rounded-2xl bg-[#FAFCFF] dark:bg-[#1D2432] border border-[#DCEEFF] dark:border-[#252D3D]">
                <div class="flex items-center gap-2 mb-1">
                  <span class="px-2 py-0.5 rounded bg-[#2F4860] text-[#FFF7CC] font-mono text-[10px] font-bold">${escapeHtml(br.id)}</span>
                  <span class="font-syne font-bold text-xs text-[#2F4860] dark:text-white">${escapeHtml(br.area)}</span>
                </div>
                <p class="text-xs text-[#2F4860]/85 dark:text-[#DCEEFF]/85">${escapeHtml(br.desc)}</p>
              </div>`
              )
              .join('')}
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="p-5 rounded-2xl bg-white dark:bg-[#151A24] border-2 border-[#DCEEFF] dark:border-[#252D3D]">
            <p class="font-mono text-xs font-bold text-emerald-600 mb-1">${escapeHtml(rui.ch2InScope)}</p>
            <p class="text-xs sm:text-sm text-[#2F4860]/85 dark:text-[#DCEEFF]/90">${escapeHtml(runa.brdData.scope.inScope)}</p>
          </div>
          <div class="p-5 rounded-2xl bg-white dark:bg-[#151A24] border-2 border-[#DCEEFF] dark:border-[#252D3D]">
            <p class="font-mono text-xs font-bold text-amber-600 mb-1">${escapeHtml(rui.ch2OutScope)}</p>
            <p class="text-xs sm:text-sm text-[#2F4860]/85 dark:text-[#DCEEFF]/90">${escapeHtml(runa.brdData.scope.outOfScope)}</p>
          </div>
        </div>
      </div>
    `;
  }

  if (chapterId === 'srs') {
    return `
      <div class="space-y-6">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${runa.srsData.actors
            .map(
              (a) => `
            <div class="p-5 rounded-2xl bg-white dark:bg-[#151A24] border-2 border-[#DCEEFF] dark:border-[#252D3D]">
              <span class="px-2.5 py-0.5 rounded-full bg-[#2F4860] text-[#FFF7CC] font-mono text-xs font-bold">${escapeHtml(a.actor)}</span>
              <p class="text-xs sm:text-sm text-[#2F4860]/85 dark:text-[#DCEEFF]/90 mt-2">${escapeHtml(a.access)}</p>
            </div>`
            )
            .join('')}
        </div>

        <div class="p-6 rounded-3xl bg-white dark:bg-[#151A24] border-2 border-[#DCEEFF] dark:border-[#252D3D] space-y-3">
          <h3 class="font-syne font-bold text-lg text-[#2F4860] dark:text-white">${escapeHtml(rui.ch3FrHeading)}</h3>
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse text-xs">
              <thead>
                <tr class="border-b-2 border-[#DCEEFF] dark:border-[#252D3D] font-mono text-[#7DA7D9]">
                  <th class="py-2 pr-3">${escapeHtml(rui.ch3Id)}</th>
                  <th class="py-2 pr-3">${escapeHtml(rui.ch3Actor)}</th>
                  <th class="py-2 pr-3">${escapeHtml(rui.ch3Spec)}</th>
                  <th class="py-2">${escapeHtml(rui.ch3Trace)}</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[#DCEEFF]/70 dark:divide-[#252D3D]/80">
                ${runa.srsData.functionalRequirements
                  .map(
                    (fr) => `
                  <tr>
                    <td class="py-2 pr-3 font-mono font-bold text-[#2F4860] dark:text-[#FFF7CC] whitespace-nowrap">${escapeHtml(fr.id)}</td>
                    <td class="py-2 pr-3 font-mono whitespace-nowrap">${escapeHtml(fr.actor)}</td>
                    <td class="py-2 pr-3 text-[#2F4860]/85 dark:text-[#DCEEFF]/90">${escapeHtml(fr.desc)}</td>
                    <td class="py-2 font-mono font-bold text-[#7DA7D9] whitespace-nowrap">${escapeHtml(fr.br)}</td>
                  </tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="p-6 rounded-3xl bg-white dark:bg-[#151A24] border-2 border-[#DCEEFF] dark:border-[#252D3D] space-y-2.5">
            <h3 class="font-syne font-bold text-lg text-[#2F4860] dark:text-white">${escapeHtml(rui.ch3RulesHeading)}</h3>
            ${runa.srsData.businessRules
              .map(
                (rb) => `
              <div class="p-3 rounded-xl bg-[#FAFCFF] dark:bg-[#1D2432] border border-[#DCEEFF] dark:border-[#252D3D] text-xs">
                <span class="font-mono font-bold text-[#7DA7D9]">${escapeHtml(rb.id)}:</span>
                <span> ${escapeHtml(rb.rule)}</span>
              </div>`
              )
              .join('')}
          </div>

          <div class="p-6 rounded-3xl bg-white dark:bg-[#151A24] border-2 border-[#DCEEFF] dark:border-[#252D3D] space-y-4">
            <div>
              <h3 class="font-syne font-bold text-lg text-[#2F4860] dark:text-white mb-2">${escapeHtml(rui.ch3EntitiesHeading)}</h3>
              <p class="text-xs font-mono text-[#7DA7D9] mb-2">${escapeHtml(runa.srsData.technicalEnv)}</p>
              <div class="flex flex-wrap gap-1.5">
                ${runa.srsData.dataEntities
                  .map(
                    (ent) => `<span class="px-2.5 py-1 rounded-full bg-[#DCEEFF]/70 dark:bg-[#1D2432] text-[11px] font-mono font-semibold">${escapeHtml(ent)}</span>`
                  )
                  .join('')}
              </div>
            </div>
            <div class="pt-3 border-t border-[#DCEEFF] dark:border-[#252D3D] space-y-1.5">
              <p class="font-mono text-xs font-bold text-[#7DA7D9]">${escapeHtml(rui.ch3TraceHeading)}</p>
              ${runa.srsData.traceability
                .map(
                  (trItem) => `<p class="text-xs"><strong class="font-mono">${escapeHtml(trItem.map)}:</strong> ${escapeHtml(trItem.criteria)}</p>`
                )
                .join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (chapterId === 'business-process') {
    return `
      <div class="space-y-6">
        <div class="p-6 rounded-3xl bg-white dark:bg-[#151A24] border-2 border-[#DCEEFF] dark:border-[#252D3D] space-y-3">
          <h3 class="font-syne font-bold text-lg text-[#2F4860] dark:text-white">${escapeHtml(rui.ch4Comparison)}</h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${runa.businessProcessData.asIsToBe
              .map(
                (item) => `
              <div class="p-4 rounded-2xl bg-[#FAFCFF] dark:bg-[#1D2432] border border-[#DCEEFF] dark:border-[#252D3D] text-xs space-y-1.5">
                <p class="font-syne font-bold text-sm text-[#2F4860] dark:text-[#FFF7CC]">${escapeHtml(item.area)}</p>
                <p><strong class="text-rose-500">As-Is:</strong> ${escapeHtml(item.asIs)}</p>
                <p><strong class="text-emerald-600">To-Be:</strong> ${escapeHtml(item.toBe)}</p>
              </div>`
              )
              .join('')}
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="p-6 rounded-3xl bg-white dark:bg-[#151A24] border-2 border-[#DCEEFF] dark:border-[#252D3D] space-y-3">
            <h3 class="font-syne font-bold text-lg text-[#2F4860] dark:text-white">${escapeHtml(rui.ch4PaymentFlow)}</h3>
            <p class="text-xs font-mono text-[#7DA7D9]">${escapeHtml(runa.businessProcessData.paymentFlow.actors)}</p>
            <div class="space-y-2">
              ${runa.businessProcessData.paymentFlow.steps
                .map(
                  (s) => `
                <div class="p-3 rounded-xl bg-[#FAFCFF] dark:bg-[#1D2432] border border-[#DCEEFF] dark:border-[#252D3D] text-xs">
                  <span class="font-mono font-bold text-[#7DA7D9]">${escapeHtml(s.step)} (${escapeHtml(s.actor)}):</span>
                  <span> ${escapeHtml(s.activity)}</span>
                </div>`
                )
                .join('')}
            </div>
          </div>

          <div class="p-6 rounded-3xl bg-white dark:bg-[#151A24] border-2 border-[#DCEEFF] dark:border-[#252D3D] space-y-3">
            <h3 class="font-syne font-bold text-lg text-[#2F4860] dark:text-white">${escapeHtml(rui.ch4ComplaintFlow)}</h3>
            <div class="flex flex-wrap gap-1.5">
              ${runa.businessProcessData.complaintFlow.statuses
                .map(
                  (st) => `<span class="px-2.5 py-0.5 rounded-full bg-[#FFF7CC] text-[#2F4860] text-[10px] font-mono font-bold border border-[#E7DB99]">${escapeHtml(st)}</span>`
                )
                .join('')}
            </div>
            <div class="space-y-2">
              ${runa.businessProcessData.complaintFlow.steps
                .map(
                  (s) => `
                <div class="p-3 rounded-xl bg-[#FAFCFF] dark:bg-[#1D2432] border border-[#DCEEFF] dark:border-[#252D3D] text-xs">
                  <span class="font-mono font-bold text-[#7DA7D9]">${escapeHtml(s.step)} (${escapeHtml(s.actor)}):</span>
                  <span> ${escapeHtml(s.activity)}</span>
                </div>`
                )
                .join('')}
            </div>
          </div>
        </div>

        <div class="p-5 rounded-2xl bg-[#DCEEFF]/50 dark:bg-[#1D2432] border border-[#BDDAF7] dark:border-[#252D3D] text-xs sm:text-sm">
          <strong class="font-mono text-[#2F4860] dark:text-[#FFF7CC]">${escapeHtml(rui.ch4Controls)}</strong>
          <span> ${escapeHtml(runa.businessProcessData.controlsAndOpenIssues)}</span>
        </div>
      </div>
    `;
  }

  if (chapterId === 'product-backlog') {
    return `
      <div class="space-y-6">
        ${runa.backlogData.sprints
          .map(
            (sprint) => `
          <div class="p-6 rounded-3xl bg-white dark:bg-[#151A24] border-2 border-[#DCEEFF] dark:border-[#252D3D] space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#DCEEFF] dark:border-[#252D3D]">
              <div>
                <h3 class="font-syne font-extrabold text-lg text-[#2F4860] dark:text-white">${escapeHtml(sprint.name)}</h3>
                <p class="text-xs text-[#7DA7D9] font-mono">${escapeHtml(rui.ch5Deliverable)}: ${escapeHtml(sprint.deliverable)}</p>
              </div>
              <div class="flex flex-wrap gap-2 text-[11px] font-mono">
                <span class="px-2.5 py-1 rounded-full bg-[#DCEEFF] dark:bg-[#1D2432] text-[#2F4860] dark:text-[#DCEEFF] font-semibold">${escapeHtml(rui.ch5Plan)}: ${escapeHtml(sprint.timelinePlan)}</span>
                <span class="px-2.5 py-1 rounded-full bg-[#FFF7CC] text-[#2F4860] border border-[#E7DB99] font-bold">${escapeHtml(rui.ch5Actual)}: ${escapeHtml(sprint.timelineActual)}</span>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              ${sprint.items
                .map(
                  (pb) => `
                <div class="p-3.5 rounded-2xl bg-[#FAFCFF] dark:bg-[#1D2432] border border-[#DCEEFF] dark:border-[#252D3D] space-y-1">
                  <div class="flex items-center justify-between gap-2">
                    <span class="font-mono text-[11px] font-bold text-[#7DA7D9]">${escapeHtml(pb.id)}</span>
                    <span class="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                      pb.priority === rui.ch5PriorityHigh || pb.priority === 'High' || pb.priority === 'Tinggi'
                        ? 'bg-[#2F4860] text-[#FFF7CC]'
                        : 'bg-[#DCEEFF] text-[#2F4860]'
                    }">${escapeHtml(pb.priority)}</span>
                  </div>
                  <p class="font-syne font-bold text-xs sm:text-sm text-[#2F4860] dark:text-white">${escapeHtml(pb.title)}</p>
                  <p class="text-xs text-[#2F4860]/80 dark:text-[#DCEEFF]/85">${escapeHtml(pb.desc)}</p>
                </div>`
                )
                .join('')}
            </div>
          </div>`
          )
          .join('')}
      </div>
    `;
  }

  return `
    <div class="space-y-6">
      <div class="p-6 rounded-3xl bg-white dark:bg-[#151A24] border-2 border-[#DCEEFF] dark:border-[#252D3D] space-y-4">
        <p class="text-sm text-[#2F4860]/90 dark:text-[#DCEEFF]/90 leading-relaxed">${escapeHtml(runa.uatData.objective)}</p>
        <div class="grid grid-cols-2 sm:grid-cols-5 gap-3">
          ${runa.uatData.indicators
            .map(
              (ind) => `
            <div class="p-3 rounded-2xl bg-[#FAFCFF] dark:bg-[#1D2432] border border-[#DCEEFF] dark:border-[#252D3D]">
              <p class="text-[10px] font-mono uppercase text-[#7DA7D9] font-bold">${escapeHtml(ind.label)}</p>
              <p class="font-syne font-extrabold text-sm text-[#2F4860] dark:text-white mt-0.5">${escapeHtml(ind.value)}</p>
            </div>`
            )
            .join('')}
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="p-6 rounded-3xl bg-white dark:bg-[#151A24] border-2 border-[#DCEEFF] dark:border-[#252D3D] space-y-2.5">
          <h3 class="font-syne font-bold text-base text-[#2F4860] dark:text-white">${escapeHtml(rui.ch6AdminInstr)}</h3>
          ${runa.uatData.adminItems
            .map(
              (q) => `
            <div class="p-3 rounded-xl bg-[#FAFCFF] dark:bg-[#1D2432] border border-[#DCEEFF] dark:border-[#252D3D] flex items-start justify-between gap-3 text-xs">
              <div><strong class="font-mono text-[#7DA7D9]">${escapeHtml(q.id)}</strong> ${escapeHtml(q.statement)}</div>
              <span class="shrink-0 font-mono font-bold px-2 py-0.5 rounded bg-[#FFF7CC] text-[#2F4860]">${escapeHtml(q.pct)}</span>
            </div>`
            )
            .join('')}
        </div>

        <div class="p-6 rounded-3xl bg-white dark:bg-[#151A24] border-2 border-[#DCEEFF] dark:border-[#252D3D] space-y-2.5">
          <h3 class="font-syne font-bold text-base text-[#2F4860] dark:text-white">${escapeHtml(rui.ch6WargaInstr)}</h3>
          ${runa.uatData.wargaItems
            .map(
              (q) => `
            <div class="p-3 rounded-xl bg-[#FAFCFF] dark:bg-[#1D2432] border border-[#DCEEFF] dark:border-[#252D3D] flex items-start justify-between gap-3 text-xs">
              <div><strong class="font-mono text-[#7DA7D9]">${escapeHtml(q.id)}</strong> ${escapeHtml(q.statement)}</div>
              <span class="shrink-0 font-mono font-bold px-2 py-0.5 rounded bg-[#FFF7CC] text-[#2F4860]">${escapeHtml(q.pct)}</span>
            </div>`
            )
            .join('')}
        </div>
      </div>

      <div class="p-6 rounded-3xl bg-white dark:bg-[#151A24] border-2 border-[#DCEEFF] dark:border-[#252D3D] space-y-3">
        <h3 class="font-syne font-bold text-base text-[#2F4860] dark:text-white">${escapeHtml(rui.ch6LikertTitle)}</h3>
        <div class="space-y-2">
          ${runa.uatData.distribution
            .map((d) => {
              const widthPct = Math.round((d.count / 160) * 100);
              return `
              <div class="space-y-1 text-xs">
                <div class="flex justify-between font-mono font-semibold">
                  <span>${escapeHtml(d.label)}</span>
                  <span>${escapeHtml(d.count)} ${escapeHtml(rui.ch6ResponsesUnit)} (${widthPct}%)</span>
                </div>
                <div class="h-2.5 w-full rounded-full bg-[#DCEEFF]/60 dark:bg-[#1D2432] overflow-hidden">
                  <div class="h-full rounded-full bg-[#7DA7D9]" style="width:${widthPct}%;"></div>
                </div>
              </div>`;
            })
            .join('')}
        </div>
        <p class="text-xs font-mono text-[#7DA7D9] pt-2">${escapeHtml(runa.uatData.summaryNote)}</p>
      </div>

      <div class="p-5 sm:p-6 rounded-2xl bg-[#FFF7CC]/75 dark:bg-[#1D2432] border border-[#E7DB99] dark:border-[#252D3D] space-y-1.5 text-xs sm:text-sm">
        <p><strong>${escapeHtml(rui.ch6Conclusion)}</strong> ${escapeHtml(runa.uatData.evaluationResult)}</p>
        <p><strong>${escapeHtml(rui.ch6Limitation)}</strong> ${escapeHtml(runa.uatData.limitation)}</p>
        <p><strong>${escapeHtml(rui.ch6Recommendation)}</strong> ${escapeHtml(runa.uatData.recommendation)}</p>
      </div>
    </div>
  `;
}

function renderRunaDocModal() {
  const modal = document.getElementById('runa-doc-modal');
  if (!modal) return;

  const runa = getRunaData(currentLang);
  const rui = t(currentLang).runaUi;

  const chIdx = Math.max(
    0,
    runa.chapters.findIndex((c) => c.id === activeRunaChapterId)
  );
  const currentChapter = runa.chapters[chIdx] || runa.chapters[0];
  const prevChapter = chIdx > 0 ? runa.chapters[chIdx - 1] : null;
  const nextChapter = chIdx < runa.chapters.length - 1 ? runa.chapters[chIdx + 1] : null;

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  modal.scrollTop = 0;
  document.body.style.overflow = 'hidden';

  modal.innerHTML = `
    <!-- Clean Top Sticky Header Bar -->
    <div class="sticky top-0 z-30 bg-[#FAFCFF]/95 dark:bg-[#0D1017]/90 backdrop-blur-md border-b border-[#DCEEFF] dark:border-[#252D3D] px-4 sm:px-8 py-3.5">
      <div class="max-w-5xl mx-auto flex items-center justify-between gap-4">
        <button id="runa-back-top" type="button" class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DCEEFF]/70 dark:bg-[#1D2432] hover:bg-[#7DA7D9] text-[#2F4860] dark:text-white hover:text-[#2F4860] text-xs font-syne font-bold transition-colors cursor-pointer">
          <span>←</span>
          <span>${escapeHtml(rui.backBtn)}</span>
        </button>

        <span class="font-mono text-xs font-bold text-[#7DA7D9] truncate">
          RUNA BA/SA · ${escapeHtml(currentChapter.number)}. ${escapeHtml(currentChapter.shortTitle)}
        </span>

        <button id="runa-close-top" type="button" aria-label="Close RUNA Viewer" class="w-8 h-8 rounded-full bg-[#2F4860] text-[#FFF7CC] hover:bg-[#7DA7D9] hover:text-[#2F4860] flex items-center justify-center text-sm font-bold cursor-pointer">
          ✕
        </button>
      </div>
    </div>

    <!-- Main Viewer Body -->
    <div class="max-w-5xl mx-auto w-full px-4 sm:px-8 py-8 sm:py-10 space-y-8 flex-1">
      <div class="space-y-5">
        <div class="space-y-2">
          <div class="flex flex-wrap items-center gap-2">
            <span class="px-3 py-1 rounded-full bg-[#2F4860] text-[#FFF7CC] font-mono text-xs font-bold">${escapeHtml(runa.projectMeta.methodology)}</span>
            <span class="px-3 py-1 rounded-full bg-[#DCEEFF] dark:bg-[#1D2432] text-[#2F4860] dark:text-[#DCEEFF] font-mono text-xs font-semibold">${escapeHtml(runa.projectMeta.targetObject)}</span>
            <span class="px-3 py-1 rounded-full bg-[#FFF7CC] text-[#2F4860] font-mono text-xs font-bold border border-[#E7DB99]">${escapeHtml(runa.projectMeta.year)}</span>
          </div>
          <h1 class="font-syne font-extrabold text-2xl sm:text-4xl text-[#2F4860] dark:text-white tracking-tight">
            ${escapeHtml(runa.itBaCaseStudy.title)}
          </h1>
          <p class="font-fraunces italic text-sm sm:text-lg text-[#7DA7D9] dark:text-[#FFF7CC]">
            ${escapeHtml(currentChapter.number)}. ${escapeHtml(currentChapter.title)} (${escapeHtml(currentChapter.pages)})
          </p>
        </div>

        <!-- Master PDF Card -->
        <div class="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#151A24] border-2 border-[#72E2E6]/50 dark:border-[#72E2E6]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
          <div class="space-y-1">
            <div class="flex items-center gap-2">
              <span class="px-2.5 py-0.5 rounded-full bg-[#DCEEFF] dark:bg-[#1D2432] text-[#2F4860] dark:text-[#FFF7CC] font-mono text-[10px] font-bold">
                ${escapeHtml(runa.masterPdf.pageCount)} ${escapeHtml(rui.pagesUnit)} · ${escapeHtml(runa.masterPdf.sizeLabel)}
              </span>
            </div>
            <p class="font-syne font-bold text-base sm:text-lg text-[#2F4860] dark:text-white">${escapeHtml(runa.masterPdf.fileName)}</p>
            <p class="text-xs text-[#2F4860]/75 dark:text-[#DCEEFF]/75">${escapeHtml(rui.masterPdfDesc)}</p>
          </div>
          <div class="flex items-center gap-2.5 shrink-0">
            <a
              href="${escapeHtml(runa.masterPdf.url)}"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2F4860] hover:bg-[#7DA7D9] text-[#FFF7CC] hover:text-[#2F4860] font-syne font-bold text-xs transition-colors"
            >
              <span>${escapeHtml(rui.openPdf)}</span>
              <span>↗</span>
            </a>
            <a
              href="${escapeHtml(runa.masterPdf.url)}"
              download="${escapeHtml(runa.masterPdf.downloadName)}"
              class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white dark:bg-[#1D2432] border border-[#BDDAF7] dark:border-[#252D3D] hover:border-[#7DA7D9] text-[#2F4860] dark:text-white font-syne font-bold text-xs transition-colors"
            >
              <span>${escapeHtml(rui.downloadPdf)}</span>
              <span>↓</span>
            </a>
          </div>
        </div>

        <!-- 6 Chapter Switcher Pills -->
        <div class="flex flex-wrap gap-2">
          ${runa.chapters
            .map(
              (ch) => `
            <button
              type="button"
              data-switch-chapter="${escapeHtml(ch.id)}"
              class="runa-chapter-pill px-3.5 py-1.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer border ${
                ch.id === currentChapter.id
                  ? 'bg-[#2F4860] text-[#FFF7CC] border-[#2F4860] shadow-xs'
                  : 'bg-white dark:bg-[#151A24] text-[#2F4860] dark:text-[#DCEEFF] border-[#DCEEFF] dark:border-[#252D3D] hover:border-[#7DA7D9]'
              }"
            >
              ${escapeHtml(ch.number)}. ${escapeHtml(ch.shortTitle)}
            </button>`
            )
            .join('')}
        </div>
      </div>

      <!-- Active Chapter Body -->
      ${renderRunaChapterBody(currentChapter.id, runa, rui)}
    </div>

    <!-- Bottom Chapter Navigation -->
    <div class="border-t border-[#DCEEFF] dark:border-[#252D3D] bg-white dark:bg-[#121620] px-4 sm:px-8 py-5 mt-8">
      <div class="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
        ${
          prevChapter
            ? `<button type="button" data-switch-chapter="${escapeHtml(prevChapter.id)}" class="runa-chapter-pill px-4 py-2 rounded-full border-2 border-[#DCEEFF] dark:border-[#252D3D] hover:border-[#7DA7D9] text-xs font-syne font-bold cursor-pointer">
                ← ${escapeHtml(prevChapter.number)}. ${escapeHtml(prevChapter.shortTitle)}
              </button>`
            : '<span></span>'
        }
        <button id="runa-back-bottom" type="button" class="px-5 py-2 rounded-full bg-[#FFF7CC] text-[#2F4860] border border-[#E7DB99] text-xs font-syne font-bold cursor-pointer hover:bg-[#DCEEFF]">
          ${escapeHtml(rui.backToPortfolio)}
        </button>
        ${
          nextChapter
            ? `<button type="button" data-switch-chapter="${escapeHtml(nextChapter.id)}" class="runa-chapter-pill px-4 py-2 rounded-full bg-[#2F4860] text-[#FFF7CC] text-xs font-syne font-bold cursor-pointer hover:bg-[#7DA7D9] hover:text-[#2F4860]">
                ${escapeHtml(nextChapter.number)}. ${escapeHtml(nextChapter.shortTitle)} →
              </button>`
            : '<span></span>'
        }
      </div>
    </div>
  `;

  modal.querySelector('#runa-back-top')?.addEventListener('click', closeRunaDocModal);
  modal.querySelector('#runa-close-top')?.addEventListener('click', closeRunaDocModal);
  modal.querySelector('#runa-back-bottom')?.addEventListener('click', closeRunaDocModal);

  modal.querySelectorAll('.runa-chapter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-switch-chapter');
      if (target) {
        activeRunaChapterId = target;
        renderRunaDocModal();
      }
    });
  });
}

/* ================================================================ */
/* 8. WORKS FILTER, SCROLL-REVEAL & SCROLL-SPY                      */
/* ================================================================ */

let revealObserver = null;

function refreshScrollReveal() {
  const targets = document.querySelectorAll('.reveal-on-scroll');
  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
  }

  targets.forEach((el) => {
    if (!el.classList.contains('is-visible')) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) {
        el.classList.add('is-visible');
      } else {
        revealObserver.observe(el);
      }
    }
  });
}

function initWorksFilter() {
  const filterButtons = document.querySelectorAll('.works-filter-btn');
  const workSections = document.querySelectorAll('[data-work-section]');
  const workMarquees = document.querySelectorAll('[data-works-marquee]');
  if (!filterButtons.length) return;

  const activeClasses = ['bg-[#2F4860]', 'text-[#FFF7CC]', 'dark:bg-[#FFF7CC]', 'dark:text-[#2F4860]'];
  const inactiveClasses = [
    'text-[#2F4860]/75',
    'dark:text-[#DCEEFF]/80',
    'hover:bg-[#DCEEFF]/55',
    'dark:hover:bg-[#1D2432]',
    'hover:text-[#2F4860]',
    'dark:hover:text-white',
  ];

  const applyFilter = (selected) => {
    filterButtons.forEach((btn) => {
      const isMatch = btn.getAttribute('data-filter') === selected;
      if (isMatch) {
        btn.classList.remove(...inactiveClasses);
        btn.classList.add(...activeClasses);
      } else {
        btn.classList.remove(...activeClasses);
        btn.classList.add(...inactiveClasses);
      }
    });

    workSections.forEach((sec) => {
      const cat = sec.getAttribute('data-work-section');
      if (selected === 'all' || selected === cat) {
        sec.classList.remove('hidden');
      } else {
        sec.classList.add('hidden');
      }
    });

    workMarquees.forEach((mq) => {
      if (selected === 'all') {
        mq.classList.remove('hidden');
      } else {
        mq.classList.add('hidden');
      }
    });

    window.requestAnimationFrame(() => {
      refreshScrollReveal();
    });
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter') || 'all';
      applyFilter(filter);
    });
  });
}

function initNavbarScrollSpy() {
  const navLinks = document.querySelectorAll('.nav-spy-link');
  const sections = ['about', 'certificates', 'works', 'contact']
    .map((id) => ({ id, el: document.getElementById(id) }))
    .filter((item) => Boolean(item.el));

  if (!navLinks.length || !sections.length) return;

  const updateActiveNav = () => {
    const scrollPos = window.scrollY + 180;
    let activeId = '';

    sections.forEach(({ id, el }) => {
      const top = el.offsetTop;
      const height = el.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        activeId = id;
      }
    });

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
      activeId = 'contact';
    }

    navLinks.forEach((link) => {
      const target = link.getAttribute('data-nav-target');
      if (target === activeId) {
        link.classList.add('nav-link-active');
      } else {
        link.classList.remove('nav-link-active');
      }
    });
  };

  updateActiveNav();
  window.addEventListener('scroll', updateActiveNav, { passive: true });
}

function initKeyboardShortcuts() {
  window.addEventListener('keydown', (e) => {
    const csModal = document.getElementById('case-study-modal');
    const runaModal = document.getElementById('runa-doc-modal');

    if (csModal && !csModal.classList.contains('hidden')) {
      const total = getAllProjects(currentLang).length;
      if (e.key === 'Escape') {
        closeCaseStudyModal();
      } else if (e.key === 'ArrowLeft') {
        activeProjectIndex = (activeProjectIndex - 1 + total) % total;
        activeGalleryIdx = 0;
        renderCaseStudyModal();
      } else if (e.key === 'ArrowRight') {
        activeProjectIndex = (activeProjectIndex + 1) % total;
        activeGalleryIdx = 0;
        renderCaseStudyModal();
      }
      return;
    }

    if (runaModal && !runaModal.classList.contains('hidden')) {
      if (e.key === 'Escape') {
        closeRunaDocModal();
      }
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const profileImg = document.getElementById('profile-photo');
  if (profileImg) {
    profileImg.setAttribute('src', `${import.meta.env.BASE_URL}images/profile-shazfa.png`);
  }
  const heroScenicBg = document.getElementById('hero-scenic-bg');
  if (heroScenicBg) {
    heroScenicBg.setAttribute('src', `${import.meta.env.BASE_URL}images/hero-tws-sky.jpg`);
  }
  initTheme();
  initLanguageSwitcher();
  initNavbarAndScroll();
  initClockAndYear();
  initContactCopy();
  initCertificatesCarouselNav();
  renderBackgroundStars();
  renderHeroScatteredStars();
  initHeroCursorStars();
  renderMarqueeRibbons();
  applyLanguage(currentLang);
  initWorksFilter();
  initHeroFilterStickers();
  initNavbarScrollSpy();
  initKeyboardShortcuts();
});
