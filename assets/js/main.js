/* ==========================================================================
   CV web — Edgar Ronald Vega Montaño
   main.js · Navegación móvil, progreso de lectura, scrollspy,
             animaciones de revelado y acción de impresión
   ========================================================================== */
(function () {
  'use strict';

  var doc = document.documentElement;
  var body = document.body;
  var header = document.querySelector('.site-header');
  var progress = document.getElementById('scroll-progress');
  var menuToggle = document.querySelector('.menu-toggle');
  var mobileMenu = document.getElementById('mobile-menu');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  doc.classList.add('js');

  /* ------------------------------------------------------------------------
     Impresión / descarga en PDF
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-print]').forEach(function (button) {
    button.addEventListener('click', function () {
      window.print();
    });
  });

  /* ------------------------------------------------------------------------
     Año dinámico del pie de página
     ------------------------------------------------------------------------ */
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     Menú móvil
     ------------------------------------------------------------------------ */
  function isMenuOpen() {
    return mobileMenu && mobileMenu.classList.contains('is-open');
  }

  function setMenu(open) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    mobileMenu.classList.toggle('is-open', open);
    body.classList.toggle('no-scroll', open);
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      setMenu(!isMenuOpen());
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenu(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && isMenuOpen()) {
        setMenu(false);
        menuToggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (isMenuOpen() && !mobileMenu.contains(event.target) && !menuToggle.contains(event.target)) {
        setMenu(false);
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 980 && isMenuOpen()) {
        setMenu(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Cabecera, barra de progreso y enlace activo (scrollspy)
     ------------------------------------------------------------------------ */
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll('.main-nav .nav-link, .mobile-menu .mobile-link')
  );
  var sections = navLinks
    .map(function (link) {
      var id = (link.getAttribute('href') || '').replace('#', '');
      return id ? document.getElementById(id) : null;
    })
    .filter(Boolean);

  var ticking = false;

  function updateOnScroll() {
    ticking = false;

    var y = window.scrollY || window.pageYOffset || 0;
    var headerHeight = header ? header.offsetHeight : 72;

    if (header) {
      header.classList.toggle('is-scrolled', y > 8);
    }

    if (progress) {
      var max = doc.scrollHeight - window.innerHeight;
      var pct = max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0;
      progress.style.width = pct.toFixed(2) + '%';
    }

    if (sections.length) {
      var offset = headerHeight + 130;
      var currentId = sections[0].id;

      sections.forEach(function (section) {
        if (section.getBoundingClientRect().top <= offset) {
          currentId = section.id;
        }
      });

      var atBottom = window.innerHeight + y >= doc.scrollHeight - 4;
      if (atBottom) {
        currentId = sections[sections.length - 1].id;
      }

      navLinks.forEach(function (link) {
        var active = link.getAttribute('href') === '#' + currentId;
        link.classList.toggle('is-active', active);
        if (active) {
          link.setAttribute('aria-current', 'true');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateOnScroll);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  window.addEventListener('load', onScroll);
  updateOnScroll();

  /* ------------------------------------------------------------------------
     Animaciones discretas de revelado al hacer scroll
     ------------------------------------------------------------------------ */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  function showAllReveals() {
    revealItems.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  if (reduceMotion || !('IntersectionObserver' in window)) {
    showAllReveals();
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
    );

    revealItems.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     Impresión: asegurar que todo el contenido sea visible
     ------------------------------------------------------------------------ */
  window.addEventListener('beforeprint', showAllReveals);
})();
