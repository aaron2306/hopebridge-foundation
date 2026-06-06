/* =========================================
   HOPEBRIDGE FOUNDATION — script.js
   ========================================= */

'use strict';

/* ===== LOADER ===== */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 2000);
});

/* ===== CUSTOM CURSOR ===== */
const cursorDot  = document.getElementById('cursor-dot');
const cursorRing = document.getElementById('cursor-ring');

if (window.matchMedia('(hover: hover)').matches) {
  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
  cursorDot.style.display = 'block';
  cursorRing.style.display = 'block';

  function animateCursor() {
    cursorDot.style.left  = mx + 'px';
    cursorDot.style.top   = my + 'px';
    rx += (mx - rx) * 0.14;
    ry += (my - ry) * 0.14;
    cursorRing.style.left = rx + 'px';
    cursorRing.style.top  = ry + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  document.addEventListener('mousedown', () => cursorDot.style.transform = 'translate(-50%,-50%) scale(0.7)');
  document.addEventListener('mouseup',   () => cursorDot.style.transform = 'translate(-50%,-50%) scale(1)');
}

/* ===== SCROLL PROGRESS ===== */
const progressBar = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
  progressBar.style.width = pct + '%';
});

/* ===== NAVBAR ===== */
const navbar   = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');
const links     = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});

document.querySelectorAll('#nav-links a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

/* Active nav link on scroll */
const sections = document.querySelectorAll('section[id]');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + id));
    }
  });
}, { threshold: 0.4 });
sections.forEach(s => observer.observe(s));

/* ===== SMOOTH SCROLL ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 72;
    window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
  });
});

/* ===== BACK TO TOP ===== */
const btt = document.getElementById('back-to-top');
window.addEventListener('scroll', () => btt.classList.toggle('visible', window.scrollY > 500));
btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ===== DARK MODE ===== */
const themeToggle = document.getElementById('theme-toggle');
const themeIcon   = document.getElementById('theme-icon');
const savedTheme  = localStorage.getItem('theme') || 'light';
document.body.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = document.body.getAttribute('data-theme');
  const next = current === 'light' ? 'dark' : 'light';
  document.body.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  updateThemeIcon(next);
});

function updateThemeIcon(theme) {
  themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

/* ===== REVEAL ON SCROLL ===== */
const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
revealEls.forEach(el => revealObserver.observe(el));

/* ===== ANIMATED COUNTERS ===== */
const counterEls = document.querySelectorAll('.stat-number[data-target]');
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.dataset.animated) {
      entry.target.dataset.animated = true;
      animateCounter(entry.target);
    }
  });
}, { threshold: 0.5 });
counterEls.forEach(el => counterObserver.observe(el));

function animateCounter(el) {
  const target  = parseInt(el.dataset.target);
  const suffix  = el.dataset.suffix || '';
  const duration = 2000;
  const steps   = 60;
  const step    = target / steps;
  let current   = 0;
  const timer   = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = formatNumber(Math.floor(current)) + suffix;
  }, duration / steps);
}

function formatNumber(n) {
  if (n >= 1000) return (n / 1000).toFixed(n % 1000 === 0 ? 0 : 0) + 'K';
  return n.toString();
}

/* ===== PROGRESS BARS ===== */
const bars = document.querySelectorAll('.progress-fill[data-width]');
const barObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.dataset.animated) {
      entry.target.dataset.animated = true;
      setTimeout(() => {
        entry.target.style.width = entry.target.dataset.width + '%';
      }, 200);
    }
  });
}, { threshold: 0.3 });
bars.forEach(b => barObserver.observe(b));

/* ===== HERO PARTICLES ===== */
(function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  const colors = ['#10b981','#7c3aed','#f59e0b','#60a5fa','#fff'];
  for (let i = 0; i < 25; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 6 + 3;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      left:${Math.random()*100}%;
      animation-duration:${Math.random()*15+10}s;
      animation-delay:${Math.random()*10}s;
    `;
    container.appendChild(p);
  }
})();

/* ===== PARALLAX HERO IMAGE ===== */
const heroImg = document.querySelector('.hero-img');
window.addEventListener('scroll', () => {
  if (!heroImg) return;
  const scrolled = window.scrollY;
  if (scrolled < window.innerHeight) {
    heroImg.style.transform = `scale(1.05) translateY(${scrolled * 0.3}px)`;
  }
});

/* ===== STORIES SLIDER ===== */
(function initSlider() {
  const track  = document.getElementById('stories-track');
  const dots   = document.querySelectorAll('#story-dots .dot');
  const prevBtn = document.getElementById('prev-story');
  const nextBtn = document.getElementById('next-story');
  if (!track) return;

  const cards = track.querySelectorAll('.story-card');
  let current = 0;
  let slidesVisible = getSlidesVisible();

  function getSlidesVisible() {
    if (window.innerWidth < 768) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  }

  function getMaxIndex() {
    return Math.max(0, cards.length - slidesVisible);
  }

  function updateSlider() {
    const pct = (current / cards.length) * 100;
    track.style.transform = `translateX(-${pct}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  function goNext() {
    current = current >= getMaxIndex() ? 0 : current + 1;
    updateSlider();
  }

  function goPrev() {
    current = current <= 0 ? getMaxIndex() : current - 1;
    updateSlider();
  }

  nextBtn?.addEventListener('click', goNext);
  prevBtn?.addEventListener('click', goPrev);
  dots.forEach((d, i) => d.addEventListener('click', () => { current = i; updateSlider(); }));

  // Auto-play
  let autoPlay = setInterval(goNext, 5000);
  track.addEventListener('mouseenter', () => clearInterval(autoPlay));
  track.addEventListener('mouseleave', () => { autoPlay = setInterval(goNext, 5000); });

  window.addEventListener('resize', () => {
    slidesVisible = getSlidesVisible();
    if (current > getMaxIndex()) current = getMaxIndex();
    updateSlider();
  });

  updateSlider();
})();

/* ===== GALLERY LIGHTBOX ===== */
(function initGallery() {
  const items   = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lbImg   = document.getElementById('lb-img');
  const lbCap   = document.getElementById('lb-caption');
  const lbClose = document.getElementById('lb-close');
  const lbPrev  = document.getElementById('lb-prev');
  const lbNext  = document.getElementById('lb-next');
  if (!lightbox) return;

  const images = Array.from(items).map(item => ({
    src: item.querySelector('img').src,
    cap: item.querySelector('.gallery-overlay span')?.textContent || ''
  }));

  let current = 0;

  function openLightbox(idx) {
    current = idx;
    lbImg.src = images[current].src;
    lbCap.textContent = images[current].cap;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  items.forEach((item, idx) => item.addEventListener('click', () => openLightbox(idx)));
  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

  lbNext.addEventListener('click', () => {
    current = (current + 1) % images.length;
    lbImg.src = images[current].src;
    lbCap.textContent = images[current].cap;
  });

  lbPrev.addEventListener('click', () => {
    current = (current - 1 + images.length) % images.length;
    lbImg.src = images[current].src;
    lbCap.textContent = images[current].cap;
  });

  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') lbNext.click();
    if (e.key === 'ArrowLeft')  lbPrev.click();
  });
})();

/* ===== DONATE AMOUNT PICKER ===== */
document.querySelectorAll('.donate-amt').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.donate-amt').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('custom-amount').value = '';
  });
});

document.getElementById('custom-amount')?.addEventListener('input', () => {
  document.querySelectorAll('.donate-amt').forEach(b => b.classList.remove('active'));
});

/* ===== VOLUNTEER FORM ===== */
document.getElementById('volunteer-form')?.addEventListener('submit', function(e) {
  e.preventDefault();
  let valid = true;

  // Simple validation
  const fields = [
    { id: 'v-name',  check: v => v.trim().length > 1 },
    { id: 'v-email', check: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) },
    { id: 'v-phone', check: v => v.trim().length > 7 },
    { id: 'v-area',  check: v => v !== '' },
  ];

  fields.forEach(({ id, check }) => {
    const el  = document.getElementById(id);
    const grp = el.closest('.form-group');
    const ok  = check(el.value);
    grp.classList.toggle('error', !ok);
    if (!ok) valid = false;
  });

  if (!valid) return;

  // Simulate form submission
  const btn = this.querySelector('button[type="submit"]');
  const btnText = btn.querySelector('.btn-text');
  btnText.textContent = 'Submitting...';
  btn.disabled = true;

  setTimeout(() => {
    document.getElementById('form-success').classList.add('show');
  }, 1200);
});

/* ===== CONTACT FORM ===== */
document.getElementById('contact-form')?.addEventListener('submit', function(e) {
  e.preventDefault();
  const btn = this.querySelector('button[type="submit"]');
  btn.innerHTML = '<span>Sending...</span> <i class="fas fa-spinner fa-spin"></i>';
  btn.disabled = true;

  setTimeout(() => {
    btn.innerHTML = '<span>Message Sent!</span> <i class="fas fa-check"></i>';
    btn.style.background = 'var(--gradient-green)';
    this.reset();
    setTimeout(() => {
      btn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
      btn.style.background = '';
      btn.disabled = false;
    }, 3000);
  }, 1500);
});

/* ===== NEWSLETTER FORM ===== */
document.getElementById('newsletter-form')?.addEventListener('submit', function(e) {
  e.preventDefault();
  const btn = this.querySelector('button');
  btn.innerHTML = '<i class="fas fa-check"></i>';
  btn.style.background = 'var(--emerald-dark)';
  this.querySelector('input').value = '';
  setTimeout(() => {
    btn.innerHTML = '<i class="fas fa-arrow-right"></i>';
    btn.style.background = '';
  }, 2500);
});

/* ===== FAQ ACCORDION ===== */
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const wasOpen = item.classList.contains('open');
    // Close all
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    // Toggle current
    if (!wasOpen) item.classList.add('open');
  });
});

/* ===== CARD HOVER TILT (subtle) ===== */
document.querySelectorAll('.program-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect  = card.getBoundingClientRect();
    const x     = e.clientX - rect.left - rect.width  / 2;
    const y     = e.clientY - rect.top  - rect.height / 2;
    const tiltX = -(y / rect.height) * 6;
    const tiltY =  (x / rect.width)  * 6;
    card.style.transform = `translateY(-8px) perspective(600px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ===== FLOATING NAV UNDERLINE ===== */
(function initNavUnderline() {
  const nav = document.querySelector('.nav-links');
  if (!nav) return;
  const underline = document.createElement('span');
  underline.style.cssText = `
    position:absolute; bottom:8px; height:2px; background:var(--emerald);
    border-radius:2px; transition:all 0.3s cubic-bezier(0.4,0,0.2,1);
    pointer-events:none; opacity:0;
  `;
  // Only for desktop
  if (window.innerWidth > 768) nav.style.position = 'relative';
})();

/* ===== SECTION REVEAL STAGGER ===== */
(function staggerCards() {
  const grids = document.querySelectorAll('.programs-grid, .stats-grid, .faq-grid');
  grids.forEach(grid => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const children = entry.target.querySelectorAll('[style*="--delay"]');
          children.forEach(child => {
            child.classList.add('visible');
          });
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    obs.observe(grid);
  });
})();

/* ===== SCROLL-LINKED ABOUT IMAGE ===== */
window.addEventListener('scroll', () => {
  const about = document.querySelector('.about-badge-float');
  if (!about) return;
  const scrolled = window.scrollY;
  about.style.transform = `translateY(${Math.sin(scrolled * 0.003) * 12}px)`;
});

/* ===== INIT CHECK ===== */
console.log('🌉 HopeBridge Foundation — Website loaded successfully.');
