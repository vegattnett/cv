/* ============================================================
   CV — Alejandro Morales
   Navegación, progreso de lectura, animaciones y acción de impresión
   ============================================================ */

(function () {
  'use strict';

  var header = document.querySelector('.site-header');
  var menuToggle = document.querySelector('.menu-toggle');
  var mobileMenu = document.getElementById('mobile-menu');
  var progress = document.getElementById('scroll-progress');
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link, .mobile-link'));

  /* ---------- Menú móvil ---------- */

  function closeMenu() {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menú');
    mobileMenu.classList.remove('is-open');
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      var isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      if (isOpen) {
        closeMenu();
      } else {
        menuToggle.setAttribute('aria-expanded', 'true');
        menuToggle.setAttribute('aria-label', 'Cerrar menú');
        mobileMenu.classList.add('is-open');
      }
    });

    mobileMenu.addEventListener('click', function (event) {
      if (event.target.closest('a, button')) closeMenu();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeMenu();
    });

    document.addEventListener('click', function (event) {
      if (header && !header.contains(event.target)) closeMenu();
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 960) closeMenu();
    });
  }

  /* ---------- Imprimir / guardar como PDF ---------- */

  Array.prototype.forEach.call(document.querySelectorAll('[data-print]'), function (button) {
    button.addEventListener('click', function () {
      window.print();
    });
  });

  /* ---------- Barra de progreso ---------- */

  function updateProgress() {
    if (!progress) return;
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? window.scrollY / max : 0;
    progress.style.width = Math.max(0, Math.min(1, ratio)) * 100 + '%';
  }

  updateProgress();
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);

  /* ---------- Aparición progresiva ---------- */

  var revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    Array.prototype.forEach.call(revealElements, function (element) {
      revealObserver.observe(element);
    });
  } else {
    Array.prototype.forEach.call(revealElements, function (element) {
      element.classList.add('is-visible');
    });
  }

  /* ---------- Sección activa en la navegación ---------- */

  var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id], .cv-aside section[id]'));

  function setActive(id) {
    navLinks.forEach(function (link) {
      if (link.getAttribute('href') === '#' + id) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if ('IntersectionObserver' in window && sections.length) {
    var visibility = {};

    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visibility[entry.target.id] = entry.isIntersecting ? entry.intersectionRatio : 0;
      });

      var best = null;
      var bestRatio = 0;

      Object.keys(visibility).forEach(function (id) {
        if (visibility[id] > bestRatio) {
          bestRatio = visibility[id];
          best = id;
        }
      });

      if (best) setActive(best);
    }, { rootMargin: '-30% 0px -45% 0px', threshold: [0, 0.2, 0.5, 1] });

    sections.forEach(function (section) {
      navObserver.observe(section);
    });
  }

  /* ---------- Año del pie de página ---------- */

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
