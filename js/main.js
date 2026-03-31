/* ============================================================
   PULSE BI — main.js
   Scroll animations, hash scroll, waitlist modal
   ============================================================ */

(function () {
  'use strict';

  /* ── Intersection Observer: fade/slide animations ─────────── */
  var animationClasses = ['.fade-in', '.slide-in-left', '.slide-in-right', '.scale-in'];
  var selector = animationClasses.join(', ');
  var targets = document.querySelectorAll(selector);

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    targets.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    targets.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  /* ── Waitlist Modal ───────────────────────────────────────── */
  var overlay = document.getElementById('waitlist-modal');
  var closeBtn = document.getElementById('modal-close-btn');

  function openModal() {
    if (!overlay) return;
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    // Focus the close button for accessibility
    if (closeBtn) setTimeout(function () { closeBtn.focus(); }, 50);
  }

  function closeModal() {
    if (!overlay) return;
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  // Open on all [data-waitlist] buttons
  document.querySelectorAll('[data-waitlist]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      openModal();
    });
  });

  // Close on close button
  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  // Close on backdrop click
  if (overlay) {
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeModal();
    });
  }

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
  });

  /* ── Scroll to hash on page load ─────────────────────────── */
  window.addEventListener('load', function () {
    var hash = window.location.hash;
    if (hash === '#waitlist') {
      // Open the modal if navigated with #waitlist
      openModal();
    } else if (hash) {
      var target = document.querySelector(hash);
      if (target) {
        setTimeout(function () {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 200);
      }
    }
  });

  /* ── Smooth scroll for other internal anchor links ────────── */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    var href = link.getAttribute('href');
    if (href === '#' || href === '#waitlist') return; // handled by modal
    link.addEventListener('click', function (e) {
      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();
