/**
 * Apollo Om English Boarding School — Gallery Lightbox & Filter Script
 * Works on both the Homepage gallery preview and Gallery page.
 */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const galleryTriggers = Array.from(document.querySelectorAll('[data-gallery-src]'));
    const filterButtons = Array.from(document.querySelectorAll('[data-gallery-filter]'));
    const galleryItems = Array.from(document.querySelectorAll('[data-gallery-category]'));
    const lightboxModalEl = document.getElementById('galleryLightboxModal');
    const lightboxImg = document.getElementById('lightboxModalImage');
    const lightboxCaption = document.getElementById('lightboxModalCaption');
    const lightboxCounter = document.getElementById('lightboxModalCounter');
    const lightboxPrev = document.getElementById('lightboxPrevBtn');
    const lightboxNext = document.getElementById('lightboxNextBtn');

    let currentIndex = 0;

    function getVisibleTriggers() {
      return galleryTriggers.filter(function (trigger) {
        const parentCol = trigger.closest('[data-gallery-category]');
        return !parentCol || !parentCol.classList.contains('d-none');
      });
    }

    function renderLightboxImage(index) {
      const visible = getVisibleTriggers();
      if (visible.length === 0 || !lightboxImg) return;

      currentIndex = (index + visible.length) % visible.length;
      const activeTrigger = visible[currentIndex];
      const src = activeTrigger.getAttribute('data-gallery-src') || '';
      const caption = activeTrigger.getAttribute('data-gallery-caption') || 'Apollo Om English Boarding School';

      lightboxImg.src = src;
      lightboxImg.alt = caption;
      if (lightboxCaption) lightboxCaption.textContent = caption;
      if (lightboxCounter) lightboxCounter.textContent = (currentIndex + 1) + ' / ' + visible.length;
    }

    if (lightboxModalEl && window.bootstrap) {
      const bsModal = window.bootstrap.Modal.getOrCreateInstance(lightboxModalEl);

      galleryTriggers.forEach(function (trigger) {
        trigger.addEventListener('click', function () {
          const visible = getVisibleTriggers();
          const clickedIndex = visible.indexOf(trigger);
          renderLightboxImage(clickedIndex >= 0 ? clickedIndex : 0);
          bsModal.show();
        });
      });

      if (lightboxPrev) {
        lightboxPrev.addEventListener('click', function () {
          renderLightboxImage(currentIndex - 1);
        });
      }

      if (lightboxNext) {
        lightboxNext.addEventListener('click', function () {
          renderLightboxImage(currentIndex + 1);
        });
      }

      document.addEventListener('keydown', function (event) {
        if (!lightboxModalEl.classList.contains('show')) return;
        if (event.key === 'ArrowLeft') renderLightboxImage(currentIndex - 1);
        if (event.key === 'ArrowRight') renderLightboxImage(currentIndex + 1);
      });
    }

    // Category filtering on gallery.html
    if (filterButtons.length > 0 && galleryItems.length > 0) {
      filterButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          const category = btn.getAttribute('data-gallery-filter');

          filterButtons.forEach(function (other) {
            other.classList.toggle('active', other === btn);
          });

          galleryItems.forEach(function (item) {
            const itemCat = item.getAttribute('data-gallery-category');
            const matches = category === 'all' || itemCat === category;
            item.classList.toggle('d-none', !matches);
          });
        });
      });
    }
  });
})();
