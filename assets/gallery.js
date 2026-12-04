/* ==========================================================================
   WEBSITE VISUAL REVIEWS — GALLERY INTERACTIONS
   1. Viewport filter (All / Desktop / Mobile)
   2. Full-size 1:1 lightbox inspection modal (click image, Esc, arrows)
   ========================================================================== */

(function () {
  'use strict';

  /* 1. Viewport Filter Buttons */
  var filterButtons = document.querySelectorAll('[data-filter]');
  var shotCards = document.querySelectorAll('.shot-card[data-viewport]');
  var comparisonGrids = document.querySelectorAll('.comparison-grid');

  if (filterButtons.length && shotCards.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var mode = btn.getAttribute('data-filter');
        filterButtons.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        shotCards.forEach(function (card) {
          var vp = card.getAttribute('data-viewport');
          card.hidden = (mode !== 'all' && vp !== mode);
        });

        comparisonGrids.forEach(function (grid) {
          grid.classList.remove('filter-desktop', 'filter-mobile');
          if (mode === 'desktop') grid.classList.add('filter-desktop');
          if (mode === 'mobile') grid.classList.add('filter-mobile');
        });
      });
    });
  }

  /* 2. Full-Size Lightbox Viewer */
  var lightbox = document.getElementById('lightbox');
  var lbImg = document.getElementById('lightboxImg');
  var lbTitle = document.getElementById('lightboxTitle');
  var lbRaw = document.getElementById('lightboxRaw');
  var lbClose = document.getElementById('lightboxClose');
  var lbPrev = document.getElementById('lightboxPrev');
  var lbNext = document.getElementById('lightboxNext');

  if (!lightbox || !lbImg) return;

  var triggers = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox-src]'));
  var currentIndex = -1;
  var lastFocused = null;

  var openLightbox = function (index) {
    if (index < 0 || index >= triggers.length) return;
    currentIndex = index;
    var el = triggers[index];
    var src = el.getAttribute('data-lightbox-src');
    var title = el.getAttribute('data-lightbox-title') || src;
    lbImg.src = src;
    lbImg.alt = title;
    if (lbTitle) lbTitle.textContent = title;
    if (lbRaw) lbRaw.href = src;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    if (lbClose) lbClose.focus();
  };

  var closeLightbox = function () {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  };

  triggers.forEach(function (el, idx) {
    el.addEventListener('click', function () {
      lastFocused = document.activeElement;
      openLightbox(idx);
    });
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) {
    lbPrev.addEventListener('click', function () {
      openLightbox((currentIndex - 1 + triggers.length) % triggers.length);
    });
  }
  if (lbNext) {
    lbNext.addEventListener('click', function () {
      openLightbox((currentIndex + 1) % triggers.length);
    });
  }

  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', function (e) {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') openLightbox((currentIndex - 1 + triggers.length) % triggers.length);
    if (e.key === 'ArrowRight') openLightbox((currentIndex + 1) % triggers.length);
  });
})();
