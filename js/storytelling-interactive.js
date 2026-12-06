/**
 * Ospira Homepage UI Storytelling Interactivity
 * Manages Hero dual-mode console tabs and progressive reveal drawers.
 * Accessibility: ARIA role=tab, aria-selected, aria-controls, aria-hidden.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Hero Console Tab Switcher (Accessible tabpanel pattern if tabs present)
  const briefTabBtn = document.getElementById('hero-btn-brief');
  const videoTabBtn = document.getElementById('hero-btn-video');
  const briefView = document.getElementById('hero-view-brief');
  const videoView = document.getElementById('hero-view-video');
  const jumpToVideoLink = document.getElementById('hero-jump-video');

  if (briefTabBtn && videoTabBtn) {
    briefTabBtn.setAttribute('role', 'tab');
    briefTabBtn.setAttribute('aria-selected', 'false');
    briefTabBtn.setAttribute('aria-controls', 'hero-view-brief');

    videoTabBtn.setAttribute('role', 'tab');
    videoTabBtn.setAttribute('aria-selected', 'true');
    videoTabBtn.setAttribute('aria-controls', 'hero-view-video');

    if (briefView) {
      briefView.setAttribute('role', 'tabpanel');
      briefView.setAttribute('aria-hidden', 'true');
    }
    if (videoView) {
      videoView.setAttribute('role', 'tabpanel');
      videoView.setAttribute('aria-hidden', 'false');
    }

    function showBrief() {
      briefTabBtn.classList.add('active'); briefTabBtn.setAttribute('aria-selected', 'true');
      videoTabBtn.classList.remove('active'); videoTabBtn.setAttribute('aria-selected', 'false');
      if (briefView) { briefView.style.display = 'block'; briefView.setAttribute('aria-hidden', 'false'); }
      if (videoView) { videoView.style.display = 'none'; videoView.setAttribute('aria-hidden', 'true'); }
      const videoEl = document.getElementById('hero-preview-video');
      if (videoEl && !videoEl.paused) { videoEl.pause(); }
    }

    function showVideo() {
      videoTabBtn.classList.add('active'); videoTabBtn.setAttribute('aria-selected', 'true');
      briefTabBtn.classList.remove('active'); briefTabBtn.setAttribute('aria-selected', 'false');
      if (videoView) { videoView.style.display = 'block'; videoView.setAttribute('aria-hidden', 'false'); }
      if (briefView) { briefView.style.display = 'none'; briefView.setAttribute('aria-hidden', 'true'); }

      const videoEl = document.getElementById('hero-preview-video');
      if (videoEl && videoEl.paused) {
        videoEl.play().catch(() => {});
      }
    }

    const tabBtns = [briefTabBtn, videoTabBtn].filter(Boolean);
    tabBtns.forEach((btn, idx) => {
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          const next = tabBtns[(idx + 1) % tabBtns.length];
          if (next) { next.focus(); next.click(); }
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          const prev = tabBtns[(idx - 1 + tabBtns.length) % tabBtns.length];
          if (prev) { prev.focus(); prev.click(); }
        }
      });
    });

    briefTabBtn.addEventListener('click', showBrief);
    videoTabBtn.addEventListener('click', showVideo);
    if (jumpToVideoLink) {
      jumpToVideoLink.addEventListener('click', (e) => {
        e.preventDefault();
        showVideo();
        videoTabBtn.focus();
      });
    }
  }

  // 2. Progressive Reveal Toggles (Recommended Actions)
  const revealButtons = document.querySelectorAll('.ui-reveal-btn');
  revealButtons.forEach((btn) => {
    const targetId = btn.getAttribute('data-target');
    if (targetId) {
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-controls', targetId);
    }
    btn.addEventListener('click', () => {
      const targetContent = document.getElementById(targetId);
      if (targetContent) {
        const isOpen = targetContent.classList.toggle('open');
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        const iconSpan = btn.querySelector('.ui-reveal-icon');
        if (iconSpan) {
          iconSpan.textContent = isOpen ? '[-]' : '[+]';
        }
      }
    });
  });
});
