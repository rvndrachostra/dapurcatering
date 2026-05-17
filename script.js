/* ====================================================
   DAPOER CATERING 85 — script.js
   Pure Vanilla JavaScript, no dependencies
   ==================================================== */

'use strict';

// ========================
// LOADER
// ========================
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hide');
    document.body.style.overflow = '';
    initRevealObserver();
    initCounters();
  }, 2200);
});
document.body.style.overflow = 'hidden';

// ========================
// CUSTOM CURSOR
// ========================
const cursorDot = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');
let mouseX = 0, mouseY = 0;
let ringX = 0, ringY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top = mouseY + 'px';
});

(function animateRing() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top = ringY + 'px';
  requestAnimationFrame(animateRing);
})();

document.querySelectorAll('a, button, .menu-card, .service-card, .team-card, .gallery-item').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursorDot.style.width = '12px';
    cursorDot.style.height = '12px';
    cursorRing.style.width = '56px';
    cursorRing.style.height = '56px';
    cursorRing.style.borderColor = 'var(--gold-light)';
    cursorRing.style.opacity = '0.6';
  });
  el.addEventListener('mouseleave', () => {
    cursorDot.style.width = '6px';
    cursorDot.style.height = '6px';
    cursorRing.style.width = '36px';
    cursorRing.style.height = '36px';
    cursorRing.style.borderColor = 'var(--gold)';
    cursorRing.style.opacity = '1';
  });
});

// ========================
// NAVBAR
// ========================
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveNav();
  handleScrollTop();
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const scrollY = window.scrollY + 100;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (link) {
      if (scrollY >= top && scrollY < top + height) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });
}

// ========================
// SCROLL TO TOP
// ========================
const scrollTopBtn = document.getElementById('scrollTop');

function handleScrollTop() {
  if (window.scrollY > 500) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }
}

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ========================
// SMOOTH SCROLL
// ========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 76;
      const top = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ========================
// REVEAL ANIMATIONS
// ========================
function initRevealObserver() {
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => observer.observe(el));
}

// ========================
// COUNTER ANIMATION
// ========================
function initCounters() {
  const counters = document.querySelectorAll('.stat-num[data-target]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
}

function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'));
  const duration = 1800;
  const start = performance.now();
  function update(time) {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(ease * target);
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

// ========================
// MENU FILTER
// ========================
const filterBtns = document.querySelectorAll('.filter-btn');
const menuCards = document.querySelectorAll('.menu-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');
    menuCards.forEach((card, i) => {
      const cat = card.getAttribute('data-category');
      const show = filter === 'all' || cat === filter;

      if (show) {
        card.style.display = '';
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => {
          card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, i * 60);
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// ========================
// TESTIMONIAL SLIDER
// ========================
(function initTestimonials() {
  const track = document.getElementById('testiTrack');
  const cards = track ? track.querySelectorAll('.testi-card') : [];
  if (!cards.length) return;

  const dotsContainer = document.getElementById('testiDots');
  const prevBtn = document.getElementById('testiPrev');
  const nextBtn = document.getElementById('testiNext');

  let current = 0;
  let visible = getVisibleCount();
  let total = Math.ceil(cards.length / visible);
  let autoPlay;

  function getVisibleCount() {
    if (window.innerWidth < 600) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  }

  function buildDots() {
    dotsContainer.innerHTML = '';
    visible = getVisibleCount();
    total = Math.ceil(cards.length / visible);
    for (let i = 0; i < total; i++) {
      const dot = document.createElement('div');
      dot.className = 'testi-dot' + (i === current ? ' active' : '');
      dot.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(dot);
    }
  }

  function goTo(index) {
    current = (index + total) % total;
    const cardWidth = track.querySelector('.testi-card').offsetWidth + 24;
    track.style.transform = `translateX(-${current * visible * cardWidth}px)`;
    dotsContainer.querySelectorAll('.testi-dot').forEach((d, i) => {
      d.classList.toggle('active', i === current);
    });
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  prevBtn && prevBtn.addEventListener('click', () => { prev(); resetAutoPlay(); });
  nextBtn && nextBtn.addEventListener('click', () => { next(); resetAutoPlay(); });

  function startAutoPlay() {
    autoPlay = setInterval(next, 4500);
  }
  function resetAutoPlay() {
    clearInterval(autoPlay);
    startAutoPlay();
  }

  buildDots();
  startAutoPlay();

  window.addEventListener('resize', () => {
    buildDots();
    goTo(0);
  });
})();

// ========================
// WHATSAPP FORM SEND
// ========================
const sendBtn = document.getElementById('sendBtn');
if (sendBtn) {
  sendBtn.addEventListener('click', () => {
    const name = document.getElementById('fname')?.value?.trim() || '';
    const company = document.getElementById('fcompany')?.value?.trim() || '';
    const phone = document.getElementById('fphone')?.value?.trim() || '';
    const service = document.getElementById('fservice')?.value || '';
    const message = document.getElementById('fmessage')?.value?.trim() || '';

    if (!name || !phone) {
      sendBtn.textContent = 'Mohon isi nama & nomor!';
      sendBtn.style.background = '#ff6b6b';
      setTimeout(() => {
        sendBtn.textContent = 'Kirim via WhatsApp';
        sendBtn.style.background = '';
      }, 2000);
      return;
    }

    const wa = `Halo Dapoer Catering 85!%0A%0ANama: ${encodeURIComponent(name)}%0APerusahaan: ${encodeURIComponent(company)}%0ANo. HP: ${encodeURIComponent(phone)}%0ALayanan: ${encodeURIComponent(service)}%0APesan: ${encodeURIComponent(message || 'Mohon informasi lebih lanjut tentang layanan catering.')}`;
    window.open(`https://wa.me/6208111113030?text=${wa}`, '_blank');

    sendBtn.textContent = 'Mengirim... ✓';
    sendBtn.style.background = '#22c55e';
    setTimeout(() => {
      sendBtn.textContent = 'Kirim via WhatsApp';
      sendBtn.style.background = '';
    }, 3000);
  });
}

// ========================
// PARALLAX HERO (light)
// ========================
const heroImg = document.querySelector('.hero-img');
window.addEventListener('scroll', () => {
  if (!heroImg) return;
  const scrollY = window.scrollY;
  if (scrollY < window.innerHeight) {
    heroImg.style.transform = `scale(1.08) translateY(${scrollY * 0.18}px)`;
  }
}, { passive: true });

// ========================
// LAZY LOADING IMAGES
// ========================
if ('IntersectionObserver' in window) {
  const lazyImgs = document.querySelectorAll('img[loading="lazy"]');
  const imgObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
        }
        img.style.transition = 'opacity 0.5s ease';
        imgObserver.unobserve(img);
      }
    });
  }, { rootMargin: '200px 0px' });
  lazyImgs.forEach(img => imgObserver.observe(img));
}

// ========================
// MARQUEE — pause on hover
// ========================
const marqueeTrack = document.querySelector('.marquee-track');
if (marqueeTrack) {
  marqueeTrack.addEventListener('mouseenter', () => {
    marqueeTrack.style.animationPlayState = 'paused';
  });
  marqueeTrack.addEventListener('mouseleave', () => {
    marqueeTrack.style.animationPlayState = 'running';
  });
}

// ========================
// PAGE TRANSITION (subtle)
// ========================
document.querySelectorAll('a[href]:not([href^="#"]):not([target="_blank"])').forEach(link => {
  link.addEventListener('click', (e) => {
    const href = link.getAttribute('href');
    if (href && !href.startsWith('mailto') && !href.startsWith('tel')) {
      e.preventDefault();
      document.body.style.transition = 'opacity 0.3s ease';
      document.body.style.opacity = '0';
      setTimeout(() => { window.location.href = href; }, 300);
    }
  });
});

// ========================
// SECTION ENTRANCE TIMING
// ========================
document.addEventListener('DOMContentLoaded', () => {
  // Add cinematic hero entrance sequence
  const heroElements = document.querySelectorAll('.hero-badge, .hero-title, .hero-sub, .hero-actions, .hero-stats');
  heroElements.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    setTimeout(() => {
      el.style.transition = 'opacity 0.9s cubic-bezier(0.4, 0, 0.2, 1), transform 0.9s cubic-bezier(0.4, 0, 0.2, 1)';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 2400 + i * 180);
  });
});

// ========================
// HIGHLIGHT ITEMS hover micro-interaction
// ========================
document.querySelectorAll('.highlight-item').forEach(item => {
  item.addEventListener('mouseenter', () => {
    item.querySelector('.h-icon').style.transform = 'scale(1.15) rotate(5deg)';
    item.querySelector('.h-icon').style.transition = 'transform 0.3s ease';
  });
  item.addEventListener('mouseleave', () => {
    item.querySelector('.h-icon').style.transform = '';
  });
});

// ========================
// GALLERY lightbox hint (simple)
// ========================
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    if (!img) return;
    const overlay = document.createElement('div');
    overlay.style.cssText = `
      position:fixed;inset:0;background:rgba(0,0,0,0.92);z-index:9999;
      display:flex;align-items:center;justify-content:center;cursor:pointer;
      animation:fadeIn 0.3s ease;
    `;
    const imgEl = document.createElement('img');
    imgEl.src = img.src;
    imgEl.style.cssText = 'max-width:90vw;max-height:88vh;object-fit:contain;border-radius:12px;box-shadow:0 32px 80px rgba(0,0,0,0.5);';
    const close = document.createElement('button');
    close.innerHTML = '✕';
    close.style.cssText = `
      position:absolute;top:24px;right:32px;background:none;border:none;
      color:white;font-size:1.8rem;cursor:pointer;opacity:0.7;
      font-family:inherit;
    `;
    overlay.appendChild(imgEl);
    overlay.appendChild(close);
    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';
    const closeOverlay = () => {
      overlay.style.animation = 'fadeOut 0.3s ease';
      setTimeout(() => {
        document.body.removeChild(overlay);
        document.body.style.overflow = '';
      }, 300);
    };
    overlay.addEventListener('click', e => { if (e.target === overlay || e.target === close) closeOverlay(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeOverlay(); }, { once: true });
  });
});

// Inject keyframes for gallery lightbox
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
  @keyframes fadeOut { from { opacity:1; } to { opacity:0; } }
`;
document.head.appendChild(style);

console.log('%cDapoer Catering 85 🍽️', 'color:#D4A373;font-size:18px;font-weight:bold;');
console.log('%cSantapan lezat yang selalu dirindukan', 'color:#888;font-size:12px;');
