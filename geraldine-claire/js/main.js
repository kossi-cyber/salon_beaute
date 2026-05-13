/* ═══════════════════════════════════════════════════════════════
   GÉRALDINE CLAIRE — main.js
   ═══════════════════════════════════════════════════════════════ */

'use strict';

/* ─── LOADER ──────────────────────────────────────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) {
      loader.classList.add('hidden');
      document.body.style.overflow = '';
      // Déclencher les animations hero
      document.querySelectorAll('.hero .reveal').forEach((el, i) => {
        setTimeout(() => el.classList.add('visible'), i * 120);
      });
    }
  }, 1800);
});
document.body.style.overflow = 'hidden';

/* ─── CUSTOM CURSOR ───────────────────────────────────────────── */
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');

if (cursor && follower) {
  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  // Smooth follower with RAF
  function animateFollower() {
    followerX += (mouseX - followerX) * 0.14;
    followerY += (mouseY - followerY) * 0.14;
    follower.style.left = followerX + 'px';
    follower.style.top  = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Cursor scaling on interactive elements
  const interactives = document.querySelectorAll('a, button, .service-card, .galerie__item');
  interactives.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform  = 'translate(-50%, -50%) scale(2)';
      follower.style.transform = 'translate(-50%, -50%) scale(1.5)';
      follower.style.opacity  = '0.3';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform  = 'translate(-50%, -50%) scale(1)';
      follower.style.transform = 'translate(-50%, -50%) scale(1)';
      follower.style.opacity  = '0.6';
    });
  });
}

/* ─── NAV SCROLL ──────────────────────────────────────────────── */
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
}, { passive: true });

/* ─── MOBILE MENU ─────────────────────────────────────────────── */
const burger     = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-link');

burger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  burger.classList.toggle('open', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    burger.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ─── SMOOTH SCROLL ───────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const navHeight = parseInt(getComputedStyle(document.documentElement)
        .getPropertyValue('--nav-h')) || 80;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ─── SCROLL REVEAL ───────────────────────────────────────────── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -60px 0px'
});

// Observe all animated elements (but not hero — those are triggered after loader)
document.querySelectorAll('.reveal:not(.hero .reveal), .reveal-left, .reveal-scale').forEach(el => {
  revealObserver.observe(el);
});

/* ─── ACTIVE NAV LINK ─────────────────────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav__link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.remove('active'));
      const id = entry.target.getAttribute('id');
      const active = document.querySelector(`.nav__link[href="#${id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.4 });

sections.forEach(section => sectionObserver.observe(section));

/* ─── SLIDER / TÉMOIGNAGES ────────────────────────────────────── */
const sliderTrack = document.getElementById('sliderTrack');
const prevBtn     = document.getElementById('prevBtn');
const nextBtn     = document.getElementById('nextBtn');
const dotsWrap    = document.getElementById('sliderDots');

if (sliderTrack) {
  const cards       = sliderTrack.querySelectorAll('.temoignage-card');
  let currentIndex  = 0;
  let cardsVisible  = getCardsVisible();
  let maxIndex      = Math.ceil(cards.length / cardsVisible) - 1;
  let autoSlide;

  function getCardsVisible() {
    return window.innerWidth < 900 ? 1 : 3;
  }

  // Create dots
  function createDots() {
    dotsWrap.innerHTML = '';
    const numDots = Math.ceil(cards.length / cardsVisible);
    for (let i = 0; i < numDots; i++) {
      const dot = document.createElement('div');
      dot.classList.add('dot');
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    }
  }

  function updateDots() {
    document.querySelectorAll('.dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === currentIndex);
    });
  }

  function goTo(index) {
    cardsVisible = getCardsVisible();
    maxIndex = Math.ceil(cards.length / cardsVisible) - 1;
    currentIndex = Math.max(0, Math.min(index, maxIndex));
    const cardW = sliderTrack.parentElement.clientWidth;
    const offsetPerCard = cardW / cardsVisible;
    sliderTrack.style.transform = `translateX(-${currentIndex * cardsVisible * offsetPerCard}px)`;
    updateDots();
  }

  function next() { goTo(currentIndex < maxIndex ? currentIndex + 1 : 0); }
  function prev() { goTo(currentIndex > 0 ? currentIndex - 1 : maxIndex); }

  prevBtn.addEventListener('click', () => { clearInterval(autoSlide); prev(); startAuto(); });
  nextBtn.addEventListener('click', () => { clearInterval(autoSlide); next(); startAuto(); });

  function startAuto() {
    autoSlide = setInterval(next, 5000);
  }

  // Touch swipe
  let touchStartX = 0;
  sliderTrack.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
  sliderTrack.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) { diff > 0 ? next() : prev(); }
  });

  window.addEventListener('resize', () => {
    cardsVisible = getCardsVisible();
    maxIndex = Math.ceil(cards.length / cardsVisible) - 1;
    currentIndex = Math.min(currentIndex, maxIndex);
    createDots();
    goTo(currentIndex);
  });

  createDots();
  startAuto();
}

/* ─── CONTACT FORM ────────────────────────────────────────────── */
const form        = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (form) {
  // Set min date to today
  const dateInput = document.getElementById('date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Envoi en cours…';
    btn.disabled = true;

    // Simulate form submission (replace with your backend / FormSubmit / EmailJS)
    setTimeout(() => {
      formSuccess.classList.add('show');
      form.reset();
      btn.textContent = 'Envoyer la demande';
      btn.disabled = false;

      setTimeout(() => formSuccess.classList.remove('show'), 6000);
    }, 1200);
  });
}

/* ─── BACK TO TOP ─────────────────────────────────────────────── */
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 500);
}, { passive: true });

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ─── PARALLAX HERO ───────────────────────────────────────────── */
const heroImg = document.querySelector('.hero__img');
if (heroImg) {
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY < window.innerHeight) {
      heroImg.style.transform = `scale(1.06) translateY(${scrollY * 0.25}px)`;
    }
  }, { passive: true });
}

/* ─── GALERIE LIGHTBOX (simple) ───────────────────────────────── */
const galerieItems = document.querySelectorAll('.galerie__item');

galerieItems.forEach(item => {
  item.addEventListener('click', () => {
    const img  = item.querySelector('img');
    const cap  = item.querySelector('.galerie__overlay span');
    if (!img) return;

    // Create lightbox
    const lb = document.createElement('div');
    lb.style.cssText = `
      position:fixed;inset:0;background:rgba(13,13,13,.96);
      z-index:8000;display:flex;flex-direction:column;
      align-items:center;justify-content:center;
      cursor:pointer;animation:fadeIn .3s ease;
    `;
    const style = document.createElement('style');
    style.textContent = '@keyframes fadeIn{from{opacity:0}to{opacity:1}}';
    document.head.appendChild(style);

    const lbImg = document.createElement('img');
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbImg.style.cssText = 'max-width:90vw;max-height:80vh;object-fit:contain;box-shadow:0 40px 80px rgba(0,0,0,.5);';

    const lbCap = document.createElement('p');
    lbCap.textContent = cap ? cap.textContent : '';
    lbCap.style.cssText = `
      font-family:'Cormorant Garamond',serif;font-size:1.2rem;font-style:italic;
      color:rgba(250,246,240,.6);margin-top:20px;letter-spacing:.06em;
    `;

    const closeBtn = document.createElement('button');
    closeBtn.textContent = '×';
    closeBtn.style.cssText = `
      position:absolute;top:24px;right:32px;background:none;border:none;
      color:rgba(250,246,240,.5);font-size:2.5rem;cursor:pointer;
      transition:color .2s;line-height:1;
    `;
    closeBtn.onmouseenter = () => closeBtn.style.color = '#C9A84C';
    closeBtn.onmouseleave = () => closeBtn.style.color = 'rgba(250,246,240,.5)';

    lb.appendChild(closeBtn);
    lb.appendChild(lbImg);
    lb.appendChild(lbCap);
    document.body.appendChild(lb);
    document.body.style.overflow = 'hidden';

    const close = () => {
      lb.remove();
      style.remove();
      document.body.style.overflow = '';
    };
    closeBtn.addEventListener('click', close);
    lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); }, { once: true });
  });
});

/* ─── SERVICE CARDS TILT ──────────────────────────────────────── */
if (window.matchMedia('(pointer: fine)').matches) {
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `translateY(-4px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ─── COUNTER ANIMATION ───────────────────────────────────────── */
function animateCounter(el, target, duration = 1800) {
  let start   = 0;
  const step  = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { el.textContent = target + (el.dataset.suffix || ''); clearInterval(timer); }
    else { el.textContent = Math.floor(start) + (el.dataset.suffix || ''); }
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const stats = entry.target.querySelectorAll('.about__stat strong');
      stats.forEach(stat => {
        const raw   = stat.textContent.replace(/[^0-9]/g, '');
        const suffix = stat.textContent.replace(/[0-9]/g, '');
        stat.dataset.suffix = suffix;
        animateCounter(stat, parseInt(raw));
      });
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const aboutStats = document.querySelector('.about__stats');
if (aboutStats) counterObserver.observe(aboutStats);

/* ─── NAV ACTIVE STYLE INJECTION ─────────────────────────────── */
const navStyle = document.createElement('style');
navStyle.textContent = `
  .nav__link.active { color: var(--gold) !important; }
  .nav__link.active::after { width: 100% !important; }
`;
document.head.appendChild(navStyle);

console.log('✦ Géraldine Claire — Site chargé avec succès ✦');
