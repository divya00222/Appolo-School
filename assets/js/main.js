/**
 * Apollo Om English Boarding School — Main UI Script
 * Handles sticky header elevation, smooth scrolling, mobile menu close,
 * back-to-top visibility, and active link helpers.
 */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const header = document.getElementById('mainHeader');
    const backToTopBtn = document.getElementById('backToTopBtn');
    const navCollapse = document.getElementById('mainNavbar');

    // Sticky header elevation & back-to-top button visibility
    function handleScroll() {
      const scrollY = window.scrollY || window.pageYOffset;

      if (header) {
        header.classList.toggle('scrolled', scrollY > 18);
      }

      if (backToTopBtn) {
        backToTopBtn.classList.toggle('show', scrollY > 320);
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Smooth scroll for same-page hash anchors
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (event) {
        const targetId = anchor.getAttribute('href');
        if (!targetId || targetId === '#') return;

        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          event.preventDefault();
          const headerOffset = header ? header.offsetHeight + 12 : 80;
          const elementPosition = targetEl.getBoundingClientRect().top + window.pageYOffset;
          window.scrollTo({
            top: elementPosition - headerOffset,
            behavior: 'smooth'
          });
        }
      });
    });

    // Close mobile navbar after clicking a regular link
    if (navCollapse && window.bootstrap) {
      navCollapse.querySelectorAll('a.nav-link:not(.dropdown-toggle), .dropdown-item').forEach(function (link) {
        link.addEventListener('click', function () {
          if (navCollapse.classList.contains('show')) {
            const bsCollapse = window.bootstrap.Collapse.getOrCreateInstance(navCollapse);
            bsCollapse.hide();
          }
        });
      });
    }

    // Desktop hover dropdown & mobile click toggle without Popper positioning conflicts
    document.querySelectorAll('.main-nav .nav-item.dropdown').forEach(function (dropdownItem) {
      const toggleLink = dropdownItem.querySelector('.dropdown-toggle');
      const menu = dropdownItem.querySelector('.dropdown-menu');
      if (!toggleLink || !menu) return;

      // Remove Bootstrap's auto-Popper attribute so CSS + JS control positioning cleanly
      toggleLink.removeAttribute('data-bs-toggle');

      let closeTimer = null;

      function openMenu() {
        if (closeTimer) {
          window.clearTimeout(closeTimer);
          closeTimer = null;
        }
        dropdownItem.classList.add('dropdown-open');
        menu.classList.add('show');
        toggleLink.setAttribute('aria-expanded', 'true');
      }

      function closeMenu() {
        closeTimer = window.setTimeout(function () {
          dropdownItem.classList.remove('dropdown-open');
          menu.classList.remove('show');
          toggleLink.setAttribute('aria-expanded', 'false');
        }, 140);
      }

      dropdownItem.addEventListener('mouseenter', function () {
        if (window.innerWidth >= 992) {
          openMenu();
        }
      });

      dropdownItem.addEventListener('mouseleave', function () {
        if (window.innerWidth >= 992) {
          closeMenu();
        }
      });

      toggleLink.addEventListener('click', function (event) {
        if (window.innerWidth < 992) {
          event.preventDefault();
          const isOpen = menu.classList.contains('show');
          menu.classList.toggle('show', !isOpen);
          dropdownItem.classList.toggle('dropdown-open', !isOpen);
          toggleLink.setAttribute('aria-expanded', !isOpen ? 'true' : 'false');
        }
      });

      // Reset dropdown state when resizing across breakpoints
      window.addEventListener('resize', function () {
        if (window.innerWidth >= 992) {
          dropdownItem.classList.remove('dropdown-open');
          menu.classList.remove('show');
          toggleLink.setAttribute('aria-expanded', 'false');
        }
      });
    });
  });
})();
