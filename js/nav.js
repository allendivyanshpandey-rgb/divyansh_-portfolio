/**
 * nav.js — Sticky navbar scroll state, active page link detection,
 * and accessible mobile menu drawer.
 */
(function () {
  'use strict';

  const header = document.querySelector('[data-site-header]');
  const toggleBtn = document.querySelector('[data-nav-toggle]');
  const mobileMenu = document.querySelector('[data-mobile-menu]');

  // 1. Highlight active navigation link based on current page filename
  function setActiveNavLinks() {
    const rawPath = window.location.pathname;
    const fileName = rawPath.split('/').pop() || 'index.html';
    const currentPage = fileName === '' ? 'index.html' : fileName.toLowerCase();

    const links = document.querySelectorAll('.nav-link[href]');
    links.forEach((link) => {
      const href = (link.getAttribute('href') || '').split('#')[0].toLowerCase();
      const isMatch = href === currentPage || (currentPage === '' && href === 'index.html');
      if (isMatch) {
        link.classList.add('is-active');
        link.setAttribute('aria-current', 'page');
      } else {
        link.classList.remove('is-active');
        link.removeAttribute('aria-current');
      }
    });
  }

  // 2. Strengthen navbar glass blur/shadow after scrolling
  function handleHeaderScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 16);
  }

  // 3. Mobile menu toggle with keyboard and outside-click support
  function closeMenu(returnFocus) {
    if (!toggleBtn || !mobileMenu) return;
    mobileMenu.classList.remove('is-open');
    toggleBtn.setAttribute('aria-expanded', 'false');
    if (returnFocus) {
      toggleBtn.focus();
    }
  }

  function initMobileMenu() {
    if (!toggleBtn || !mobileMenu) return;

    toggleBtn.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('is-open');
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
    });

    // Close on link click
    mobileMenu.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        closeMenu(false);
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
        closeMenu(true);
      }
    });

    // Close when clicking outside the header
    document.addEventListener('click', (event) => {
      if (
        mobileMenu.classList.contains('is-open') &&
        header &&
        !header.contains(event.target)
      ) {
        closeMenu(false);
      }
    });

    // Reset menu when resizing to desktop width
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1024 && mobileMenu.classList.contains('is-open')) {
        closeMenu(false);
      }
    });
  }

  setActiveNavLinks();
  handleHeaderScroll();
  initMobileMenu();
  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
})();
