/* =========================================
   ELITE M ROOFING — script.js
   ========================================= */

// ===== NAVBAR SCROLL BEHAVIOR =====
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ===== MOBILE MENU =====
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

// Close menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// Close menu on outside click
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target) && navLinks.classList.contains('open')) {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  }
});

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ===== SCROLL REVEAL =====
const revealElements = document.querySelectorAll(
  '.service-card, .why-card, .testimonial-card, .about-text, .about-visual, .contact-info, .estimate-form, .section-header'
);

revealElements.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.index ? parseInt(entry.target.dataset.index) * 80 : 0;
        setTimeout(() => {
          entry.target.classList.add('revealed');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach(el => observer.observe(el));

// ===== STAT COUNTER ANIMATION =====
const stats = document.querySelectorAll('.stat strong');

const countObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        countObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

function animateCount(el) {
  const text = el.textContent;
  const suffix = text.replace(/[0-9]/g, '');
  const end = parseInt(text);
  if (isNaN(end)) return;

  let start = 0;
  const duration = 1800;
  const stepTime = 16;
  const steps = duration / stepTime;
  const increment = end / steps;

  const counter = setInterval(() => {
    start += increment;
    if (start >= end) {
      el.textContent = end + suffix;
      clearInterval(counter);
    } else {
      el.textContent = Math.floor(start) + suffix;
    }
  }, stepTime);
}

stats.forEach(stat => countObserver.observe(stat));

// ===== FORM VALIDATION & SUBMISSION =====
const form = document.getElementById('estimateForm');
const formSuccess = document.getElementById('formSuccess');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  let valid = true;
  const required = form.querySelectorAll('[required]');

  required.forEach(field => {
    field.classList.remove('error');
    if (!field.value.trim()) {
      field.classList.add('error');
      valid = false;
    }
  });

  // Phone format check
  const phone = document.getElementById('phone');
  const phoneRegex = /^[\d\s\(\)\-\+\.]{7,}$/;
  if (phone.value && !phoneRegex.test(phone.value)) {
    phone.classList.add('error');
    valid = false;
  }

  if (!valid) {
    // Shake the form
    form.style.animation = 'none';
    form.offsetHeight; // reflow
    const firstError = form.querySelector('.error');
    if (firstError) firstError.focus();
    return;
  }

  // Simulate submission
  const btn = form.querySelector('.btn-submit');
  const btnText = btn.querySelector('.btn-text');
  const btnArrow = btn.querySelector('.btn-arrow');

  btn.disabled = true;
  btnText.textContent = 'Sending...';
  btnArrow.textContent = '⏳';

  setTimeout(() => {
    form.querySelectorAll('input, select, textarea').forEach(f => f.value = '');
    btn.disabled = false;
    btnText.textContent = 'Request My Free Estimate';
    btnArrow.textContent = '→';
    formSuccess.classList.add('visible');
    formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    setTimeout(() => {
      formSuccess.classList.remove('visible');
    }, 6000);
  }, 1200);
});

// Remove error state on input
form.querySelectorAll('input, select, textarea').forEach(field => {
  field.addEventListener('input', () => field.classList.remove('error'));
});

// ===== ACTIVE NAV LINK ON SCROLL =====
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navAnchors.forEach(a => a.classList.remove('active'));
        const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach(section => sectionObserver.observe(section));

// ===== PARALLAX SUBTLE EFFECT ON HERO =====
const heroBgGrid = document.querySelector('.hero-bg-grid');
window.addEventListener('scroll', () => {
  if (heroBgGrid) {
    const y = window.scrollY * 0.3;
    heroBgGrid.style.transform = `translateY(${y}px)`;
  }
});

// ===== PHONE NUMBER FORMATTING =====
const phoneInput = document.getElementById('phone');
if (phoneInput) {
  phoneInput.addEventListener('input', (e) => {
    let val = e.target.value.replace(/\D/g, '');
    if (val.length <= 3) {
      e.target.value = val.length ? `(${val}` : '';
    } else if (val.length <= 6) {
      e.target.value = `(${val.slice(0,3)}) ${val.slice(3)}`;
    } else {
      e.target.value = `(${val.slice(0,3)}) ${val.slice(3,6)}-${val.slice(6,10)}`;
    }
  });
}

// ===== CURSOR TRAIL EFFECT ON HERO =====
const hero = document.querySelector('.hero');
if (hero) {
  hero.addEventListener('mousemove', (e) => {
    const dot = document.createElement('span');
    dot.style.cssText = `
      position: absolute;
      pointer-events: none;
      width: 4px;
      height: 4px;
      border-radius: 50%;
      background: rgba(232, 100, 10, 0.4);
      left: ${e.clientX - hero.getBoundingClientRect().left}px;
      top: ${e.clientY - hero.getBoundingClientRect().top + window.scrollY}px;
      transform: translate(-50%, -50%);
      z-index: 1;
      animation: fadeOut 0.8s ease forwards;
    `;
    hero.appendChild(dot);
    setTimeout(() => dot.remove(), 800);
  });
}

// Add fadeOut keyframe dynamically
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeOut {
    from { opacity: 1; transform: translate(-50%, -50%) scale(1); }
    to   { opacity: 0; transform: translate(-50%, -50%) scale(3); }
  }
  .nav-links a.active {
    color: var(--orange) !important;
  }
`;
document.head.appendChild(style);
