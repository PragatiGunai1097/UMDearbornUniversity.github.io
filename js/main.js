// UM-Dearborn Website — Enhanced Animations & Interactions

document.addEventListener('DOMContentLoaded', function () {

  // ============================================================
  // PAGE LOADER
  // ============================================================
  const loader = document.getElementById('page-loader');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => loader.classList.add('loaded'), 800);
    });
    // Fallback in case load never fires
    setTimeout(() => loader && loader.classList.add('loaded'), 2500);
  }

  // ============================================================
  // HERO PARTICLES
  // ============================================================
  function createParticles() {
    const container = document.querySelector('.hero-particles');
    if (!container) return;
    const count = 40;
    const colors = ['rgba(255,203,5,0.8)', 'rgba(255,255,255,0.6)', 'rgba(47,101,167,0.7)', 'rgba(255,203,5,0.4)'];
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      const size = Math.random() * 5 + 2;
      const x = Math.random() * 100;
      const duration = Math.random() * 15 + 8;
      const delay = Math.random() * 10;
      const color = colors[Math.floor(Math.random() * colors.length)];
      p.style.cssText = `
        width:${size}px; height:${size}px;
        left:${x}%;
        background:${color};
        animation-duration:${duration}s;
        animation-delay:-${delay}s;
      `;
      container.appendChild(p);
    }
  }
  createParticles();

  // ============================================================
  // FLOATING SHAPES
  // ============================================================
  function initFloatingShapes() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    const shapes = document.createElement('div');
    shapes.className = 'floating-shapes';
    for (let i = 1; i <= 4; i++) {
      const s = document.createElement('div');
      s.className = `shape shape-${i}`;
      shapes.appendChild(s);
    }
    hero.appendChild(shapes);
  }
  initFloatingShapes();

  // ============================================================
  // NAVBAR — Scroll behavior
  // ============================================================
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const current = window.scrollY;
      if (current > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
      lastScroll = current;
    }, { passive: true });
  }

  // ============================================================
  // HERO COUNTER ANIMATION (for hero stats)
  // ============================================================
  function animateCounter(el, target, suffix, duration) {
    const start = 0;
    const startTime = performance.now();
    const isDecimal = String(target).includes('.');
    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = start + (target - start) * eased;
      el.textContent = (isDecimal ? current.toFixed(1) : Math.floor(current)) + (suffix || '');
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  // ============================================================
  // INTERSECTION OBSERVER — scroll-triggered animations
  // ============================================================
  const animObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        animObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll(
    '.animate-fade-up, .animate-fade-in, .animate-slide-left, .animate-slide-right, .animate-scale-in, .animate-flip'
  ).forEach(el => animObserver.observe(el));

  // ============================================================
  // COUNTER ANIMATION (stats sections)
  // ============================================================
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const rawTarget = parseFloat(el.dataset.target || el.textContent.replace(/[^0-9.]/g, ''));
      const suffix  = el.dataset.suffix || '';
      if (!isNaN(rawTarget)) {
        animateCounter(el, rawTarget, suffix, 1800);
      }
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-counter], .stat-number, .hero-stat-value').forEach(el => {
    const val = parseFloat(el.textContent.replace(/[^0-9.]/g, ''));
    if (!isNaN(val) && val > 0) {
      el.dataset.target = val;
      const suffix = el.textContent.replace(/[\d.]/g, '').trim();
      el.dataset.suffix = suffix;
      el.textContent = '0' + suffix;
      counterObserver.observe(el);
    }
  });

  // ============================================================
  // PROGRESS BARS
  // ============================================================
  const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const fill = entry.target;
      const target = fill.dataset.width || '0';
      setTimeout(() => { fill.style.width = target + '%'; }, 200);
      progressObserver.unobserve(fill);
    });
  }, { threshold: 0.4 });

  document.querySelectorAll('.progress-fill').forEach(fill => {
    const w = fill.dataset.width || fill.style.width || '0';
    fill.style.width = '0';
    fill.dataset.width = parseInt(w) || 0;
    progressObserver.observe(fill);
  });

  // ============================================================
  // TABS
  // ============================================================
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      const wrapper = this.closest('.tabs-wrapper');
      if (!wrapper) return;
      wrapper.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      wrapper.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
      this.classList.add('active');
      const pane = wrapper.querySelector('#' + this.dataset.tab);
      if (pane) pane.classList.add('active');
    });
  });

  // ============================================================
  // ACCORDION
  // ============================================================
  document.querySelectorAll('.accordion-trigger').forEach(trigger => {
    trigger.addEventListener('click', function () {
      const item = this.closest('.accordion-item');
      const body = item.querySelector('.accordion-body');
      const inner = item.querySelector('.accordion-body-inner');
      const isOpen = item.classList.contains('open');

      // Close all
      document.querySelectorAll('.accordion-item.open').forEach(openItem => {
        const b = openItem.querySelector('.accordion-body');
        b.style.maxHeight = '0';
        openItem.classList.remove('open');
      });

      if (!isOpen && inner) {
        item.classList.add('open');
        body.style.maxHeight = inner.scrollHeight + 40 + 'px';
      }
    });
  });

  // ============================================================
  // BUTTON RIPPLE EFFECT
  // ============================================================
  document.querySelectorAll('.btn-primary, .btn-navy, .btn-outline').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'ripple-effect';
      const size = Math.max(rect.width, rect.height);
      ripple.style.cssText = `
        width:${size}px; height:${size}px;
        left:${e.clientX - rect.left - size / 2}px;
        top:${e.clientY - rect.top - size / 2}px;
      `;
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });

  // ============================================================
  // PARALLAX EFFECT on page banners / hero sections
  // ============================================================
  function initParallax() {
    const parallaxEls = document.querySelectorAll('.hero-bg-image');
    if (!parallaxEls.length) return;
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      parallaxEls.forEach(el => {
        el.style.transform = `translateY(${scrollY * 0.25}px) scale(1.06)`;
      });
    }, { passive: true });
  }
  initParallax();

  // ============================================================
  // BACK TO TOP BUTTON
  // ============================================================
  const btt = document.getElementById('back-to-top');
  if (btt) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) btt.classList.add('visible');
      else btt.classList.remove('visible');
    }, { passive: true });
    btt.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ============================================================
  // TILT EFFECT on cards
  // ============================================================
  function initTilt() {
    document.querySelectorAll('.hero-card, .stat-card').forEach(card => {
      card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -6;
        const rotateY = ((x - centerX) / centerX) * 6;
        this.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
      });
      card.addEventListener('mouseleave', function() {
        this.style.transform = '';
      });
    });
  }
  initTilt();

  // ============================================================
  // SMOOTH HOVER SCALE on images
  // ============================================================
  document.querySelectorAll('.info-image').forEach(img => {
    const parent = img.parentElement;
    parent.style.overflow = 'hidden';
    parent.style.borderRadius = 'var(--radius-xl)';
  });

  // ============================================================
  // TYPING ANIMATION (hero title accent word, if marked)
  // ============================================================
  function typeText(el, words, speed = 90, pause = 2200) {
    let wordIdx = 0, charIdx = 0, isDeleting = false;
    function tick() {
      const word = words[wordIdx];
      el.textContent = isDeleting ? word.slice(0, charIdx - 1) : word.slice(0, charIdx + 1);
      if (!isDeleting) charIdx++;
      else charIdx--;

      let delay = isDeleting ? speed / 2 : speed;
      if (!isDeleting && charIdx === word.length) { delay = pause; isDeleting = true; }
      else if (isDeleting && charIdx === 0) { isDeleting = false; wordIdx = (wordIdx + 1) % words.length; delay = speed; }
      setTimeout(tick, delay);
    }
    tick();
  }

  const typeTarget = document.querySelector('[data-type]');
  if (typeTarget) {
    const words = JSON.parse(typeTarget.dataset.type);
    typeText(typeTarget, words);
  }

  // ============================================================
  // STAGGERED CARD ANIMATIONS (children of cards-grid)
  // ============================================================
  document.querySelectorAll('.cards-grid, .cards-grid-2').forEach(grid => {
    Array.from(grid.children).forEach((child, i) => {
      if (!child.classList.contains('animate-fade-up')) {
        child.classList.add('animate-fade-up');
        child.style.transitionDelay = `${i * 0.1}s`;
        animObserver.observe(child);
      }
    });
  });

  // ============================================================
  // GLOWING MAIZE CURSOR TRAIL
  // ============================================================
  function initCursorTrail() {
    if (window.matchMedia('(pointer: coarse)').matches) return; // skip on touch
    const trail = [];
    const TRAIL_COUNT = 8;
    for (let i = 0; i < TRAIL_COUNT; i++) {
      const dot = document.createElement('div');
      dot.style.cssText = `
        position:fixed; pointer-events:none; z-index:99999;
        width:${6 + i * 2}px; height:${6 + i * 2}px;
        border-radius:50%;
        background:rgba(255,203,5,${0.6 - i * 0.07});
        transform:translate(-50%,-50%);
        transition:all ${0.05 + i * 0.04}s ease;
        mix-blend-mode:screen;
      `;
      document.body.appendChild(dot);
      trail.push({ el: dot, x: 0, y: 0 });
    }

    window.addEventListener('mousemove', e => {
      trail[0].x = e.clientX;
      trail[0].y = e.clientY;
      trail.forEach((t, i) => {
        t.el.style.left = t.x + 'px';
        t.el.style.top  = t.y + 'px';
        if (i < trail.length - 1) {
          setTimeout(() => {
            trail[i + 1].x = t.x;
            trail[i + 1].y = t.y;
          }, 30);
        }
      });
    }, { passive: true });
  }
  initCursorTrail();

  // ============================================================
  // MOBILE MENU TOGGLE
  // ============================================================
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
      navLinks.style.flexDirection = 'column';
      navLinks.style.position = 'absolute';
      navLinks.style.top = '100%';
      navLinks.style.left = '0';
      navLinks.style.right = '0';
      navLinks.style.background = 'rgba(0,24,48,0.98)';
      navLinks.style.padding = '20px';
      navLinks.style.gap = '8px';
      navLinks.style.backdropFilter = 'blur(20px)';
    });
  }

  // ============================================================
  // SCROLL PROGRESS BAR (top of page)
  // ============================================================
  const progressBar = document.createElement('div');
  progressBar.style.cssText = `
    position:fixed; top:0; left:0; height:3px; z-index:9998;
    background:linear-gradient(90deg, var(--maize), var(--blue));
    width:0; transition:width 0.1s linear;
    border-radius:0 2px 2px 0;
  `;
  document.body.appendChild(progressBar);

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = (scrollTop / docHeight) * 100;
    progressBar.style.width = pct + '%';
  }, { passive: true });

  // ============================================================
  // HIGHLIGHT NAV LINK on scroll (section spy)
  // ============================================================
  const sections = document.querySelectorAll('section[id]');
  if (sections.length) {
    const navLinkEls = document.querySelectorAll('.nav-link[data-section]');
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          navLinkEls.forEach(l => {
            l.classList.toggle('active', l.dataset.section === e.target.id);
          });
        }
      });
    }, { threshold: 0.5 });
    sections.forEach(s => sectionObserver.observe(s));
  }

  // ============================================================
  // GSAP-STYLE NUMBER TICKER for large stat numbers
  // ============================================================
  function addSparkline() {
    document.querySelectorAll('.stat-card').forEach(card => {
      const canvas = document.createElement('canvas');
      canvas.width = 80; canvas.height = 24;
      canvas.style.cssText = 'display:block;margin:8px auto 0;opacity:0.4;';
      const ctx = canvas.getContext('2d');
      const pts = Array.from({length: 8}, () => Math.random() * 16 + 4);
      ctx.beginPath();
      ctx.moveTo(0, 24 - pts[0]);
      pts.forEach((p, i) => ctx.lineTo(i * 11, 24 - p));
      ctx.strokeStyle = '#FFCB05';
      ctx.lineWidth = 2;
      ctx.lineJoin = 'round';
      ctx.stroke();
      card.appendChild(canvas);
    });
  }
  addSparkline();

  console.log('✨ UM-Dearborn animations initialized');
});
