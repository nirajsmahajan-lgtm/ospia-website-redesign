/**
 * Ospira Navigation Controller
 * Handles mobile drawer, compact header on scroll, smooth anchor offset, and scrollspy.
 */

document.addEventListener('DOMContentLoaded', () => {
  const siteHeader = document.getElementById('site-header');
  const mobileToggle = document.getElementById('mobile-toggle-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const desktopNavLinks = document.querySelectorAll('.nav-menu .nav-link');

  // 1. Mobile Drawer Toggle
  if (mobileToggle && mobileDrawer) {
    // Set initial state
    mobileDrawer.setAttribute('aria-hidden', 'true');

    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      mobileDrawer.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mobileNavLinks.forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileDrawer.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      });
    });

    // Close drawer on Escape key press
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('open')) {
        mobileDrawer.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileDrawer.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        mobileToggle.focus();
      }
    });
  }

  // 2. Compact Header on Scroll
  if (siteHeader) {
    const handleScroll = () => {
      if (window.scrollY > 24) {
        siteHeader.classList.add('is-scrolled');
      } else {
        siteHeader.classList.remove('is-scrolled');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  // 3. Smooth Anchor Scroll with Header Offset
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerHeight = siteHeader ? siteHeader.offsetHeight : 70;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerHeight - 12;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        });
      }
    });
  });

  // 4. Scrollspy for Active Section Highlighting
  const sectionIds = ['finds', 'how-it-works', 'roles'];
  const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);

  if (sections.length > 0 && desktopNavLinks.length > 0) {
    const updateScrollspy = () => {
      const scrollPosition = window.scrollY + 140;
      let currentSectionId = '';

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section.offsetTop <= scrollPosition) {
          currentSectionId = section.id;
          break;
        }
      }

      desktopNavLinks.forEach(link => {
        const href = link.getAttribute('href') || '';
        if (href === `#${currentSectionId}` || href.endsWith(`#${currentSectionId}`)) {
          link.classList.add('active');
        } else if (!href.includes('.html') || currentSectionId !== '') {
          link.classList.remove('active');
        }
      });
    };

    window.addEventListener('scroll', updateScrollspy, { passive: true });
    updateScrollspy();
  }
});
