/**
 * OSPIRA HERO STARS
 * Injects a sparse field of twinkling star-like points into hero sections
 * across all Ospira pages. Purely atmospheric.
 * Respects prefers-reduced-motion.
 */
(function () {
  'use strict';

  // Configuration: sparse, subtle, premium hotel night sky
  var STAR_COUNT_DESKTOP = 42;
  var STAR_COUNT_MOBILE  = 20;
  var GOLD_PROBABILITY   = 0.09; // Rare, understated Ospira Gold (~9%)

  // Selectors for each page's hero container
  var HERO_SELECTORS = [
    '#hero-section',           // index.html
    '.hm-hero',                // hotel-marketing.html
    '.plat-hero',              // platform.html
    '.ho-hero',                // hotel-owners.html
    '.banquets-hero-section',  // banquets.html
    '.mem-hero',               // ways-to-work.html, membership.html
    '.about-hero-section',     // about.html
    '.contact-hero-section',   // contact.html
    '.guide-hero',             // what-ospira-does.html
    '.audit-terms-hero',       // audit-terms.html
    '.legal-hero'              // privacy.html, terms.html
  ];

  function findHero() {
    for (var i = 0; i < HERO_SELECTORS.length; i++) {
      var el = document.querySelector(HERO_SELECTORS[i]);
      if (el) return el;
    }
    // Fallback for pages using generic first dark section hero (how-it-works.html, who-its-for.html)
    var main = document.querySelector('main#main-content');
    if (main) {
      var fallback = main.querySelector('section.ground-dark:first-child');
      if (fallback) return fallback;
    }
    return null;
  }

  function rand(min, max) { return min + Math.random() * (max - min); }

  function createStar() {
    var star = document.createElement('span');
    star.setAttribute('aria-hidden', 'true');

    var isGold = Math.random() < GOLD_PROBABILITY;
    star.className = 'star-point ' + (isGold ? 'star-gold' : 'star-ivory');

    // Reduce density by ~50% on mobile devices
    if (Math.random() < 0.5) star.classList.add('desktop-only');

    // Tiny star points: 1.0px to 2.0px
    var size = isGold ? rand(1.0, 1.6) : rand(1.0, 2.0);
    star.style.setProperty('--size', size.toFixed(1) + 'px');

    // Natural distribution across the hero area
    star.style.left = rand(2, 98).toFixed(1) + '%';
    star.style.top  = rand(4, 96).toFixed(1) + '%';

    // Low baseline opacity, soft gentle peak
    var minOp = isGold ? rand(0.04, 0.08) : rand(0.05, 0.10);
    var maxOp = isGold ? rand(0.20, 0.32) : rand(0.32, 0.46);
    star.style.setProperty('--min-op', minOp.toFixed(3));
    star.style.setProperty('--max-op', maxOp.toFixed(3));

    // Slow, irregular durations (5s to 12s) and staggered negative delays
    var duration = rand(5.0, 12.0);
    star.style.setProperty('--dur', duration.toFixed(2) + 's');
    star.style.setProperty('--delay', '-' + rand(0, duration).toFixed(2) + 's');

    return star;
  }

  function injectStars() {
    var hero = findHero();
    if (!hero) return;

    // Guard against duplicate injection
    if (hero.querySelector('.hero-stars-field')) return;

    var heroPos = window.getComputedStyle(hero).position;
    if (heroPos === 'static') hero.style.position = 'relative';

    var isMobile = window.innerWidth < 768;
    var count    = isMobile ? STAR_COUNT_MOBILE : STAR_COUNT_DESKTOP;

    var field = document.createElement('div');
    field.className = 'hero-stars-field';
    field.setAttribute('aria-hidden', 'true');

    for (var i = 0; i < count; i++) {
      field.appendChild(createStar());
    }

    hero.insertBefore(field, hero.firstChild);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectStars);
  } else {
    injectStars();
  }
})();

