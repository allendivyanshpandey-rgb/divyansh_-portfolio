/**
 * main.js — Footer year, back-to-top button, project category filter,
 * and smooth anchor scrolling.
 */
(function () {
  'use strict';

  // 1. Dynamic current year in footer
  function setFooterYear() {
    const yearEl = document.querySelector('[data-year]');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  // 2. Back-to-top visibility after 400px scroll
  function initBackToTop() {
    const btn = document.querySelector('[data-back-to-top]');
    if (!btn) return;

    const toggleVisibility = () => {
      btn.classList.toggle('is-visible', window.scrollY > 400);
    };

    toggleVisibility();
    window.addEventListener('scroll', toggleVisibility, { passive: true });

    btn.addEventListener('click', () => {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: 0,
        behavior: reducedMotion ? 'auto' : 'smooth'
      });
    });
  }

  // 3. Project category filter (All / AI / Web / Tools)
  function initProjectFilter() {
    const filterButtons = document.querySelectorAll('[data-filter]');
    const projectCards = document.querySelectorAll('[data-category]');
    const emptyState = document.querySelector('[data-filter-empty]');

    if (!filterButtons.length || !projectCards.length) return;

    function applyFilter(category) {
      let visibleCount = 0;

      projectCards.forEach((card) => {
        const categories = (card.getAttribute('data-category') || '')
          .toLowerCase()
          .split(',')
          .map((c) => c.trim());

        const matches = category === 'all' || categories.includes(category);
        card.classList.toggle('is-hidden', !matches);
        if (matches) visibleCount += 1;
      });

      filterButtons.forEach((btn) => {
        const isActive = (btn.getAttribute('data-filter') || '').toLowerCase() === category;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
      });

      if (emptyState) {
        emptyState.classList.toggle('is-visible', visibleCount === 0);
      }
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const category = (btn.getAttribute('data-filter') || 'all').toLowerCase();
        applyFilter(category);
      });
    });
  }

  // 4. Smooth scrolling for in-page anchor links
  function initSmoothAnchors() {
    const anchors = document.querySelectorAll('a[href^="#"]');
    anchors.forEach((anchor) => {
      anchor.addEventListener('click', (event) => {
        const id = anchor.getAttribute('href');
        if (!id || id === '#') return;
        const target = document.querySelector(id);
        if (!target) return;

        event.preventDefault();
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      });
    });
  }

  setFooterYear();
  initBackToTop();
  initProjectFilter();
  initSmoothAnchors();
})();
