/**
 * Ospira Restrained Motion Controller
 * Communicates hierarchy, interaction, and state.
 * Fully respects prefers-reduced-motion.
 * Strictly zero dashes.
 */

(function () {
  const isReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (isReducedMotion) {
    // If reduced motion is preferred, elements remain visible without motion
    return;
  }

  document.addEventListener('DOMContentLoaded', () => {
    // Enable motion styling flag only when active and supported
    document.documentElement.classList.add('js-motion');

    // 1. Scroll Reveal Observer
    const revealElements = document.querySelectorAll('[data-reveal], .card, .focused-ui-card, .leader-card, .deployment-card, .audit-pillar-card');

    if ('IntersectionObserver' in window && revealElements.length > 0) {
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      }, {
        root: null,
        rootMargin: '0px 0px -40px 0px',
        threshold: 0.1,
      });

      revealElements.forEach((el) => {
        el.setAttribute('data-reveal', '');
        revealObserver.observe(el);
      });
    } else {
      // Fallback if IntersectionObserver is unavailable
      revealElements.forEach((el) => el.classList.add('is-revealed'));
    }

    // 2. Micro-Interaction: Smooth Meter Progress on Visibility
    const meterFills = document.querySelectorAll('.ui-meter-fill, .split-direct, .split-ota');
    if ('IntersectionObserver' in window && meterFills.length > 0) {
      const meterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });

      meterFills.forEach((fill) => meterObserver.observe(fill));
    }
  });
})();
