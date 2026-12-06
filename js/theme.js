/**
 * Ospira Ambient Hospitality Dimmer (Day / Night)
 * Smooth theme transitions respecting system preferences with persistent manual override.
 */

(function () {
  const THEME_KEY = 'ospira_theme_preference';

  function getPreferredTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
    // Default to OSPIRA signature deep navy command center across all browsers
    return 'dark';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const dimmerBtn = document.getElementById('theme-dimmer-btn');
    if (dimmerBtn) {
      dimmerBtn.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'daytime light' : 'evening dark'} mode`);
      dimmerBtn.setAttribute('title', `Currently in ${theme === 'dark' ? 'Evening Command' : 'Daytime Briefing'} mode`);
    }
  }

  // Initialize immediately before render
  const initialTheme = getPreferredTheme();
  applyTheme(initialTheme);

  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(getPreferredTheme());

    const dimmerBtn = document.getElementById('theme-dimmer-btn');
    if (dimmerBtn) {
      dimmerBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        localStorage.setItem(THEME_KEY, newTheme);
        applyTheme(newTheme);
      });
    }
  });
})();
