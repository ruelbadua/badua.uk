(function () {
  'use strict';
  var root = document.documentElement;

  // Current year in the footer (the HTML holds a fallback).
  document.getElementById('year').textContent = new Date().getFullYear();

  // Theme button: dark unless the visitor chooses light. The choice is remembered.
  var toggle = document.querySelector('.theme-toggle');
  var themeColour = document.querySelector('meta[name="theme-color"]');

  function showTheme() {
    var light = root.dataset.theme === 'light';
    toggle.setAttribute('aria-pressed', String(light));
    themeColour.content = light ? '#ffffff' : '#0f141c';
  }

  toggle.addEventListener('click', function () {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
    showTheme();
  });
  showTheme();

  // Phone menu.
  var menu = document.getElementById('menu');
  var menuButton = document.querySelector('.menu-toggle');

  function setMenu(open) {
    menu.classList.toggle('is-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
  }

  menuButton.addEventListener('click', function () {
    setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
  });
  menu.addEventListener('click', function (event) {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('click', function (event) {
    if (!event.target.closest('.site-header')) setMenu(false);
  });
  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape' || !menu.classList.contains('is-open')) return;
    setMenu(false);
    menuButton.focus();
  });

  // Fade sections in as they are reached. Anything already on screen, or
  // viewed with reduced motion, is simply shown.
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });

  document.querySelectorAll('[data-reveal]').forEach(function (el) {
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add('will-reveal');
    observer.observe(el);
  });
})();
