/**
 * Ospira Product Video Theater Controller
 * Timestamp chapter scrubbing and hero video modal.
 */

document.addEventListener('DOMContentLoaded', () => {
  function setupVideoController(videoId, chapterContainerSelector) {
    const video = document.getElementById(videoId);
    if (!video) return;

    const container = chapterContainerSelector 
      ? document.querySelector(chapterContainerSelector)
      : video.closest('.hero-visual-frame') || video.closest('.video-theater-wrap');
    
    if (!container) return;
    const chapterBtns = container.querySelectorAll('.video-chapter-btn');
    if (chapterBtns.length === 0) return;

    chapterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const time = parseFloat(btn.dataset.time);
        if (!isNaN(time)) {
          video.currentTime = time;
          video.play();
          chapterBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
        }
      });
    });

    video.addEventListener('timeupdate', () => {
      const current = video.currentTime;
      let activeBtn = chapterBtns[0];

      chapterBtns.forEach(btn => {
        const time = parseFloat(btn.dataset.time);
        if (current >= time) {
          activeBtn = btn;
        }
      });

      chapterBtns.forEach(b => b.classList.remove('active'));
      if (activeBtn) activeBtn.classList.add('active');
    });
  }

  setupVideoController('hero-preview-video');
  setupVideoController('theater-video');

  // Hero Video Autoplay, Continuous Loop & Viewport Observer
  const heroVideo = document.getElementById('hero-preview-video');
  if (heroVideo) {
    heroVideo.muted = true;
    heroVideo.defaultMuted = true;
    heroVideo.loop = true;
    heroVideo.playsInline = true;
    heroVideo.setAttribute('muted', '');
    heroVideo.setAttribute('playsinline', '');
    heroVideo.setAttribute('webkit-playsinline', '');

    const playHeroVideo = () => {
      if (heroVideo.paused) {
        const promise = heroVideo.play();
        if (promise !== undefined) {
          promise.catch(() => {
            heroVideo.muted = true;
            heroVideo.play().catch(() => {});
          });
        }
      }
    };

    // Attempt autoplay immediately
    playHeroVideo();

    // Start automatically when Hero / video enters the viewport
    if ('IntersectionObserver' in window) {
      const heroObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            playHeroVideo();
          }
        });
      }, { threshold: 0.15 });
      heroObserver.observe(heroVideo);
    }

    // Immediately restart from the beginning when video reaches the end
    heroVideo.addEventListener('ended', () => {
      heroVideo.currentTime = 0;
      playHeroVideo();
    });

    // Resume when tab becomes visible again if hero is in view
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) {
        const rect = heroVideo.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          playHeroVideo();
        }
      }
    });
  }

  // Hero Video Modal
  const openModalBtns = document.querySelectorAll('[data-open-video-modal]');
  const videoModal = document.getElementById('video-modal-overlay');
  const closeModalBtn = document.getElementById('video-modal-close');
  const modalVideo = document.getElementById('modal-video-element');

  if (videoModal && openModalBtns.length > 0) {
    openModalBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        videoModal.classList.add('open');
        document.body.style.overflow = 'hidden';
        if (modalVideo) {
          modalVideo.currentTime = 0;
          modalVideo.play();
        }
      });
    });

    function closeModal() {
      videoModal.classList.remove('open');
      document.body.style.overflow = '';
      if (modalVideo) {
        modalVideo.pause();
      }
    }

    if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
    videoModal.addEventListener('click', (e) => {
      if (e.target === videoModal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && videoModal.classList.contains('open')) {
        closeModal();
      }
    });
  }
});
