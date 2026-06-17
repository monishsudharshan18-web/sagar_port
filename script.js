/**
 * SAGAR PORTFOLIO – script.js
 * Handles: sticky navbar, mobile menu, active nav link,
 *          back-to-top button, scroll fade-in, dynamic year,
 *          resume placeholder alert.
 */

'use strict';

/* ── DOM references ─────────────────────────────────────────── */
const navbar     = document.getElementById('navbar');
const navToggle  = document.getElementById('navToggle');
const navMenu    = document.getElementById('navMenu');
const navLinks   = document.querySelectorAll('.nav-link');
const backTop    = document.getElementById('backTop');
const yearSpan   = document.getElementById('year');
const resumeBtn  = document.getElementById('resumeBtn');

/* ── Dynamic year in footer ─────────────────────────────────── */
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

/* ── Sticky navbar – add/remove "scrolled" class ────────────── */
function handleNavbarScroll() {
  if (window.scrollY > 12) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

/* ── Back-to-top button visibility ──────────────────────────── */
function handleBackTop() {
  if (window.scrollY > 400) {
    backTop.classList.add('visible');
  } else {
    backTop.classList.remove('visible');
  }
}

backTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ── Combined scroll handler (debounced via requestAnimationFrame) */
let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      handleNavbarScroll();
      handleBackTop();
      setActiveNavLink();
      ticking = false;
    });
    ticking = true;
  }
}, { passive: true });

// Run once on load
handleNavbarScroll();
handleBackTop();

/* ── Mobile menu toggle ──────────────────────────────────────── */
navToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

// Close mobile menu when a link is clicked
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    navMenu.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
});

/* ── Active nav link based on scroll position ────────────────── */
const sections = document.querySelectorAll('section[id]');

function setActiveNavLink() {
  let currentSection = '';

  sections.forEach(section => {
    const sectionTop    = section.offsetTop - 90;
    const sectionBottom = sectionTop + section.offsetHeight;

    if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    // Match href like "#about" to section id "about"
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active');
    }
  });
}

// Run once on load
setActiveNavLink();

/* ── Smooth scroll for all internal anchor links ─────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    // Allow plain "#" links (like resume) to be handled separately
    if (href === '#') return;

    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ── Resume button placeholder ───────────────────────────────── */
if (resumeBtn) {
  resumeBtn.addEventListener('click', (e) => {
    e.preventDefault();
    // Replace this with an actual resume link when available
    alert('Resume coming soon! Please check back later or reach out via email.');
  });
}

/* ── Scroll fade-in animation for cards/sections ─────────────── */
// Uses IntersectionObserver for performance
const fadeTargets = document.querySelectorAll(
  '.skill-card, .explore-card, .contact-card, .lang-card, ' +
  '.timeline-content, .meta-item, .about-text p'
);

// Apply initial hidden state via JS (so it doesn't break if JS fails)
fadeTargets.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(16px)';
  el.style.transition = 'opacity 0.45s ease, transform 0.45s ease';
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger each card slightly
      const delay = (Array.from(fadeTargets).indexOf(entry.target) % 6) * 60;
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, delay);
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -30px 0px'
});

fadeTargets.forEach(el => observer.observe(el));

/* ── Keyboard accessibility: skip-focus trap for open mobile menu */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navMenu.classList.contains('open')) {
    navMenu.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.focus();
  }
});
