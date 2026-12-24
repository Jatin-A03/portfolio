import { createIcon } from './components/icons.js';

/**
 * Handles sticky header state, responsive mobile menu, and active section highlighting.
 */
export function initNavigation() {
  const header = document.querySelector('.site-header');
  const toggleBtn = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = navMenu ? [...navMenu.querySelectorAll('.nav-link')] : [];

  // 1. Sticky header border on scroll
  if (header) {
    const updateHeaderState = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    updateHeaderState();
    window.addEventListener('scroll', updateHeaderState, { passive: true });
  }

  // 2. Responsive mobile menu drawer
  if (toggleBtn && navMenu) {
    const setMenuOpen = (isOpen) => {
      navMenu.classList.toggle('is-open', isOpen);
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
      toggleBtn.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
      toggleBtn.replaceChildren(createIcon(isOpen ? 'close' : 'menu', 'icon-md'));
    };

    toggleBtn.addEventListener('click', () => {
      const isOpen = navMenu.classList.contains('is-open');
      setMenuOpen(!isOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
        setMenuOpen(false);
        toggleBtn.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (
        navMenu.classList.contains('is-open') &&
        !navMenu.contains(event.target) &&
        !toggleBtn.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 860 && navMenu.classList.contains('is-open')) {
        setMenuOpen(false);
      }
    });
  }

  // 3. Active section scroll spy (only for in-page hash links on index.html)
  const hashLinks = navLinks.filter((link) => link.getAttribute('href')?.startsWith('#'));
  const observedSections = hashLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if (!observedSections.length || !('IntersectionObserver' in window)) return;

  const setActiveLink = (sectionId) => {
    hashLinks.forEach((link) => {
      const matches = link.getAttribute('href') === `#${sectionId}`;
      link.classList.toggle('is-active', matches);
      if (matches) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visible.length) {
        setActiveLink(visible[0].target.id);
      }
    },
    {
      rootMargin: '-25% 0px -60% 0px',
      threshold: [0.1, 0.25, 0.5],
    }
  );

  observedSections.forEach((section) => observer.observe(section));
}
