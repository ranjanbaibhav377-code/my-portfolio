/**
 * Main Portfolio JavaScript - Accessibility & Theme Management
 */
document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initMobileNav();
});

/**
 * Theme Toggle with LocalStorage & ARIA Attributes
 */
function initThemeToggle() {
  const themeToggles = document.querySelectorAll('.theme-toggle');
  if (!themeToggles.length) return;

  // Check saved theme or system preference
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const currentTheme = savedTheme || (prefersDark ? 'dark' : 'light');

  applyTheme(currentTheme);

  themeToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const newTheme = isDark ? 'light' : 'dark';
      applyTheme(newTheme);
      localStorage.setItem('theme', newTheme);
    });
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const isDark = theme === 'dark';

  const themeToggles = document.querySelectorAll('.theme-toggle');
  themeToggles.forEach(toggle => {
    toggle.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    const labelSpan = toggle.querySelector('.theme-label');
    if (labelSpan) {
      labelSpan.textContent = isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode';
    }
  });
}

/**
 * Accessible Mobile Navigation Drawer Toggle
 */
function initMobileNav() {
  const navToggle = document.querySelector('.mobile-nav-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (!navToggle || !navMenu) return;

  navToggle.addEventListener('click', () => {
    const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
    const newExpandedState = !isExpanded;

    navToggle.setAttribute('aria-expanded', newExpandedState.toString());
    navMenu.classList.toggle('is-open', newExpandedState);

    // If opening, focus first link
    if (newExpandedState) {
      const firstLink = navMenu.querySelector('a');
      if (firstLink) firstLink.focus();
    }
  });

  // Close nav on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('is-open')) {
      navMenu.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.focus();
    }
  });
}
