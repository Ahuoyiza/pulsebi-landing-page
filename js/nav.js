/* ============================================================
   PULSE BI — nav.js
   Hamburger menu toggle, scroll behaviour, active page link
   (Waitlist modal logic lives in main.js)
   ============================================================ */

(function () {
  'use strict';

  /* ── Scroll: add .scrolled class to navbar ────────────────── */
  var navbar = document.querySelector('.navbar');

  function handleScroll() {
    if (!navbar) return;
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ── Hamburger menu toggle ────────────────────────────────── */
  var hamburger  = document.querySelector('.hamburger');
  var mobileMenu = document.querySelector('.mobile-menu');

  function openMenu() {
    if (!hamburger || !mobileMenu) return;
    hamburger.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    mobileMenu.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    if (!hamburger || !mobileMenu) return;
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.classList.remove('open');
    // Only restore scroll if modal isn't also open
    if (!document.getElementById('waitlist-modal') ||
        !document.getElementById('waitlist-modal').classList.contains('open')) {
      document.body.style.overflow = '';
    }
  }

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      if (hamburger.classList.contains('open')) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    // Close menu when a non-waitlist link is clicked
    mobileMenu.querySelectorAll('a:not([data-waitlist])').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    // Close on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  }

  /* ── Active nav link highlighting ────────────────────────── */
  var currentPath = window.location.pathname.split('/').pop() || 'index.html';
  if (currentPath === '' || currentPath === '/') currentPath = 'index.html';

  document.querySelectorAll('.nav-links a, .mobile-nav-links a').forEach(function (link) {
    var href = (link.getAttribute('href') || '').replace(/^\.\//, '');
    var isHome  = (href === 'index.html' || href === '#') && currentPath === 'index.html';
    var isMatch = href === currentPath;
    if (isHome || isMatch) link.classList.add('active');
  });
})();
