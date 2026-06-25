/* ===========================================================
   Lakshmanan S — Portfolio
   Vanilla JS interactions
   =========================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initTypingRole();
  initCursorGlow();
  initNavbar();
  initMobileNav();
  initSmoothScrollSpy();
  initScrollReveal();
  initCounters();
  initSkillBars();
  initCgpaBar();
  initTilt();
  initBackToTop();
  initContactForm();
  initResumeButton();
});

/* ===========================================================
   1. Animated particle background (vanilla canvas)
   =========================================================== */
function initParticles() {
  const canvas = document.getElementById('particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  let w, h;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  const COLORS = ['rgba(99,102,241,', 'rgba(6,182,212,', 'rgba(139,92,246,'];
  const COUNT = Math.min(90, Math.floor((w * h) / 22000));

  function makeParticle() {
    return {
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.8 + 0.6,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha: Math.random() * 0.5 + 0.2
    };
  }

  particles = Array.from({ length: COUNT }, makeParticle);

  function step() {
    ctx.clearRect(0, 0, w, h);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color + p.alpha + ')';
      ctx.fill();
    }
    if (!prefersReducedMotion) requestAnimationFrame(step);
  }
  step();
}

/* ===========================================================
   2. Typing animation for hero role
   =========================================================== */
function initTypingRole() {
  const el = document.getElementById('typedRole');
  if (!el) return;
  const phrases = [
    'Python Full Stack Developer',
    'Django & DRF Specialist',
    'REST API Engineer',
    'Clean Code Enthusiast'
  ];
  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const current = phrases[phraseIndex];
    if (!deleting) {
      charIndex++;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(tick, 1800);
        return;
      }
      setTimeout(tick, 55);
    } else {
      charIndex--;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(tick, 400);
        return;
      }
      setTimeout(tick, 30);
    }
  }
  tick();
}

/* ===========================================================
   3. Mouse-following ambient glow
   =========================================================== */
function initCursorGlow() {
  const glow = document.getElementById('cursorGlow');
  if (!glow) return;
  if (window.matchMedia('(pointer: coarse)').matches) {
    glow.style.display = 'none';
    return;
  }
  window.addEventListener('mousemove', (e) => {
    glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
  });
  document.addEventListener('mouseleave', () => { glow.style.opacity = '0'; });
  document.addEventListener('mouseenter', () => { glow.style.opacity = '1'; });
}

/* ===========================================================
   4. Navbar background on scroll + active link highlighting
   =========================================================== */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initMobileNav() {
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  if (!toggle || !links) return;
  toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    links.classList.toggle('open');
  });
  links.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('open');
      links.classList.remove('open');
    });
  });
}

function initSmoothScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.dataset.section === id);
        });
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });

  sections.forEach(sec => observer.observe(sec));
}

/* ===========================================================
   5. Scroll reveal effects
   =========================================================== */
function initScrollReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('in-view'), i * 60);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  items.forEach(item => observer.observe(item));
}

/* ===========================================================
   6. Animated counters (About + Achievements)
   =========================================================== */
function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const animate = (el) => {
    const target = parseFloat(el.dataset.count);
    const decimal = el.dataset.decimal ? parseInt(el.dataset.decimal, 10) : null;
    const finalValue = decimal !== null ? parseFloat(`${target}.${decimal}`) : target;
    const duration = 1400;
    const start = performance.now();

    function frame(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = finalValue * eased;
      el.textContent = decimal !== null ? value.toFixed(1) : Math.round(value);
      if (progress < 1) requestAnimationFrame(frame);
      else el.textContent = decimal !== null ? finalValue.toFixed(1) : finalValue;
    }
    requestAnimationFrame(frame);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animate(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

/* ===========================================================
   7. Skill progress bars
   =========================================================== */
function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar span');
  if (!bars.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  bars.forEach(bar => observer.observe(bar));
}

function initCgpaBar() {
  const fill = document.querySelector('.cgpa-fill');
  if (!fill) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  observer.observe(fill);
}

/* ===========================================================
   8. Mouse parallax tilt on the hero profile card
   =========================================================== */
function initTilt() {
  const card = document.getElementById('profileCard');
  const wrap = document.getElementById('heroCardWrap');
  if (!card || !wrap) return;
  if (window.matchMedia('(pointer: coarse)').matches) return;

  wrap.addEventListener('mousemove', (e) => {
    const rect = wrap.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(10px)`;
  });
  wrap.addEventListener('mouseleave', () => {
    card.style.transform = 'rotateY(0deg) rotateX(0deg) translateZ(0)';
  });
}

/* ===========================================================
   9. Back to top button
   =========================================================== */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 600);
  }, { passive: true });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ===========================================================
   10. Contact form (client-side only — no backend wired up)
   =========================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const note = document.getElementById('formNote');
  const btnText = document.getElementById('formBtnText');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !subject || !message) {
      note.textContent = 'Please fill in every field before sending.';
      note.style.color = '#f87171';
      return;
    }

    btnText.textContent = 'Sending...';
    setTimeout(() => {
      btnText.textContent = 'Send Message';
      note.style.color = '#06B6D4';
      note.textContent = `Thanks ${name.split(' ')[0]}, your message has been queued. I'll get back to you at ${email} soon.`;
      form.reset();
    }, 900);
  });
}

/* ===========================================================
   11. Resume button placeholder behaviour
   =========================================================== */
function initResumeButton() {
  const btn = document.getElementById('resumeBtn');
  if (!btn) return;
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    // Replace 'resume.pdf' with the actual resume file path once uploaded.
    alert('Add your resume.pdf to the project folder and update the link in script.js (initResumeButton) to enable downloads.');
  });
}
