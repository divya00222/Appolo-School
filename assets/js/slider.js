/**
 * Apollo Om English Boarding School — Hero Image Slider
 * Supports Previous/Next buttons, 5 dot indicators, keyboard arrows,
 * touch swipe, and automatic transitions with pause on hover.
 */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const slider = document.getElementById('heroSlider');
    if (!slider) return;

    const slides = Array.from(slider.querySelectorAll('.hero-slide'));
    const dots = Array.from(slider.querySelectorAll('.hero-dot'));
    const prevBtn = slider.querySelector('.hero-slider-arrow.prev');
    const nextBtn = slider.querySelector('.hero-slider-arrow.next');

    if (slides.length === 0) return;

    let currentIndex = 0;
    let autoplayTimer = null;
    let touchStartX = 0;
    const AUTOPLAY_INTERVAL = 6000;

    function goToSlide(index) {
      const targetIndex = (index + slides.length) % slides.length;

      slides.forEach(function (slide, idx) {
        const isActive = idx === targetIndex;
        slide.classList.toggle('active', isActive);
        slide.setAttribute('aria-hidden', isActive ? 'false' : 'true');
      });

      dots.forEach(function (dot, idx) {
        const isActive = idx === targetIndex;
        dot.classList.toggle('active', isActive);
        dot.setAttribute('aria-current', isActive ? 'true' : 'false');
      });

      currentIndex = targetIndex;
    }

    function nextSlide() {
      goToSlide(currentIndex + 1);
    }

    function prevSlide() {
      goToSlide(currentIndex - 1);
    }

    function startAutoplay() {
      stopAutoplay();
      autoplayTimer = window.setInterval(nextSlide, AUTOPLAY_INTERVAL);
    }

    function stopAutoplay() {
      if (autoplayTimer !== null) {
        window.clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        prevSlide();
        startAutoplay();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        nextSlide();
        startAutoplay();
      });
    }

    dots.forEach(function (dot, idx) {
      dot.addEventListener('click', function () {
        goToSlide(idx);
        startAutoplay();
      });
    });

    slider.addEventListener('mouseenter', stopAutoplay);
    slider.addEventListener('mouseleave', startAutoplay);

    slider.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft') {
        prevSlide();
        startAutoplay();
      } else if (event.key === 'ArrowRight') {
        nextSlide();
        startAutoplay();
      }
    });

    slider.addEventListener('touchstart', function (event) {
      if (event.changedTouches && event.changedTouches[0]) {
        touchStartX = event.changedTouches[0].screenX;
      }
    }, { passive: true });

    slider.addEventListener('touchend', function (event) {
      if (event.changedTouches && event.changedTouches[0]) {
        const diff = event.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diff) > 45) {
          if (diff < 0) nextSlide();
          else prevSlide();
          startAutoplay();
        }
      }
    }, { passive: true });

    goToSlide(0);
    startAutoplay();
  });
})();
