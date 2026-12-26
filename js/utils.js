/**
 * utils.js
 * ─────────────────────────────────────────────────────────────
 * Utility Module — Dark Mode, Toast, Auth Guard, Helpers
 * ─────────────────────────────────────────────────────────────
 */

(function () {
  'use strict';

  window.CampusNav = window.CampusNav || {};

  // ══════════════════════════════════════════════════════════
  // DARK MODE
  // ══════════════════════════════════════════════════════════

  const THEME_KEY = 'campus_nav_theme';

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
    // Update all toggle buttons
    document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
      btn.textContent = theme === 'dark' ? '☀️' : '🌙';
      btn.title       = theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
    });
  }

  function initTheme() {
    const saved  = localStorage.getItem(THEME_KEY);
    const system = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    applyTheme(saved || system);
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  }

  function isDark() {
    return document.documentElement.getAttribute('data-theme') === 'dark';
  }

  // ══════════════════════════════════════════════════════════
  // TOAST NOTIFICATIONS
  // ══════════════════════════════════════════════════════════

  function ensureToastContainer() {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    return container;
  }

  /**
   * Show a toast notification
   * @param {string} message  - Message text
   * @param {'info'|'success'|'danger'|'warning'} type
   * @param {number} duration - ms before auto-dismiss (default 4000)
   */
  function showToast(message, type = 'info', duration = 4000) {
    const container = ensureToastContainer();
    const icons     = { info: 'ℹ️', success: '✅', danger: '❌', warning: '⚠️' };

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
      <span class="toast-icon">${icons[type] || icons.info}</span>
      <span>${message}</span>
      <button onclick="this.parentElement.remove()" style="margin-left:auto;background:none;border:none;cursor:pointer;font-size:1rem;color:var(--text-muted)">✕</button>
    `;

    container.appendChild(toast);
    setTimeout(() => toast.remove(), duration);
  }

  // ══════════════════════════════════════════════════════════
  // AUTH GUARD
  // ══════════════════════════════════════════════════════════

  /**
   * Redirect to login if not authenticated
   * @param {string} redirectTo - Page to redirect to after login
   */
  function requireAuth(redirectTo = window.location.href) {
    return new Promise((resolve) => {
      const { auth } = window.CampusNav;
      if (!auth) { window.location.href = 'login.html'; return; }

      const unsubscribe = auth.onAuthStateChanged(user => {
        unsubscribe();
        if (user) {
          resolve(user);
        } else {
          sessionStorage.setItem('campus_nav_redirect', redirectTo);
          window.location.href = 'login.html';
        }
      });
    });
  }

  /**
   * Redirect to dashboard if already authenticated (for login page)
   */
  function redirectIfAuthed() {
    const { auth } = window.CampusNav;
    if (!auth) return;
    const unsubscribe = auth.onAuthStateChanged(user => {
      unsubscribe();
      if (user) {
        const redirect = sessionStorage.getItem('campus_nav_redirect');
        sessionStorage.removeItem('campus_nav_redirect');
        window.location.href = redirect && !redirect.includes('login') ? redirect : 'dashboard.html';
      }
    });
  }

  /**
   * Require admin role — redirects to dashboard if not admin
   */
  async function requireAdmin() {
    const user = await requireAuth();
    const role = await window.CampusNav.Auth.getUserRole(user.uid);
    if (role !== 'admin') {
      showToast('Access denied. Admin only.', 'danger');
      setTimeout(() => { window.location.href = 'dashboard.html'; }, 1500);
      return null;
    }
    return user;
  }

  // ══════════════════════════════════════════════════════════
  // NAVBAR HELPERS
  // ══════════════════════════════════════════════════════════

  /** Handle navbar scroll shadow */
  function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    const handler = () => navbar.classList.toggle('scrolled', window.scrollY > 10);
    window.addEventListener('scroll', handler, { passive: true });
    handler();
  }

  /** Wire up hamburger menu */
  function initMobileMenu() {
    const btn  = document.getElementById('hamburger-btn');
    const menu = document.getElementById('mobile-menu');
    if (!btn || !menu) return;
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'mobile-menu');
    if (!btn.getAttribute('aria-label')) btn.setAttribute('aria-label', 'Toggle navigation menu');

    btn.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
    // Close when link clicked
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      menu.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    }));
  }

  /** Wire up theme toggle buttons */
  function initThemeToggles() {
    document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
      btn.addEventListener('click', toggleTheme);
    });
  }

  /** Set active nav link based on current page */
  function setActiveNavLink() {
    const page = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.navbar-links a, .mobile-menu a').forEach(a => {
      const href = (a.getAttribute('href') || '').split('/').pop();
      a.classList.toggle('active', href === page);
    });
  }

  /** Show user name in navbar if logged in */
  function updateNavbarUser(user) {
    const nameEl = document.getElementById('navbar-user-name');
    const avatarEl = document.getElementById('navbar-avatar');
    if (nameEl && user) nameEl.textContent = (user.displayName || user.email || '').split(' ')[0];
    if (avatarEl && user) {
      avatarEl.textContent = (user.displayName || user.email || 'U')[0].toUpperCase();
    }
  }

  // ══════════════════════════════════════════════════════════
  // SCROLL ANIMATIONS
  // ══════════════════════════════════════════════════════════

  function initScrollAnimations() {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('animated');
          observer.unobserve(e.target);
        }
      }),
      { threshold: 0.12 }
    );
    document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));
  }

  // ══════════════════════════════════════════════════════════
  // FORMAT HELPERS
  // ══════════════════════════════════════════════════════════

  function formatDate(timestamp) {
    if (!timestamp) return '—';
    const d = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  function formatTime(timestamp) {
    if (!timestamp) return '—';
    const d = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  }

  function getRoleBadge(role) {
    const roles = {
      student:  '<span class="badge badge-primary">Student</span>',
      teacher:  '<span class="badge badge-info">Teacher</span>',
      visitor:  '<span class="badge badge-warning">Visitor</span>',
      admin:    '<span class="badge badge-danger">Admin</span>',
    };
    return roles[role] || '<span class="badge">Unknown</span>';
  }

  /** Debounce a function */
  function debounce(fn, ms = 300) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), ms);
    };
  }

  // ══════════════════════════════════════════════════════════
  // STAR RATING WIDGET
  // ══════════════════════════════════════════════════════════

  function initStarRating(containerId, inputId) {
    const container = document.getElementById(containerId);
    const input     = document.getElementById(inputId);
    if (!container || !input) return;

    let currentRating = 0;

    container.innerHTML = [1,2,3,4,5].map(i =>
      `<span class="star" data-val="${i}" role="button" tabindex="0" aria-label="${i} star">★</span>`
    ).join('');

    const stars = container.querySelectorAll('.star');

    function highlight(val) {
      stars.forEach(s => s.classList.toggle('active', +s.dataset.val <= val));
    }

    stars.forEach(star => {
      star.addEventListener('mouseover', () => highlight(+star.dataset.val));
      star.addEventListener('mouseleave', () => highlight(currentRating));
      const selectStar = () => {
        currentRating = +star.dataset.val;
        input.value   = currentRating;
        highlight(currentRating);
      };
      star.addEventListener('click', selectStar);
      star.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectStar();
        }
      });
    });
  }

  // ══════════════════════════════════════════════════════════
  // SIDEBAR TOGGLE (Dashboard / Admin)
  // ══════════════════════════════════════════════════════════

  function initSidebar() {
    const toggleBtn = document.getElementById('sidebar-toggle');
    const sidebar   = document.getElementById('sidebar');
    const overlay   = document.getElementById('sidebar-overlay');
    if (!toggleBtn || !sidebar) return;

    toggleBtn.addEventListener('click', () => {
      sidebar.classList.toggle('open');
      if (overlay) overlay.classList.toggle('active');
    });

    if (overlay) {
      overlay.addEventListener('click', () => {
        sidebar.classList.remove('open');
        overlay.classList.remove('active');
      });
    }

    // Active link
    const page = window.location.pathname.split('/').pop() || 'index.html';
    sidebar.querySelectorAll('.sidebar-link').forEach(link => {
      const href = (link.getAttribute('href') || '').split('/').pop();
      link.classList.toggle('active', href === page);
    });
  }

  // ══════════════════════════════════════════════════════════
  // PAGE INIT (call on every page)
  // ══════════════════════════════════════════════════════════

  function initPage() {
    initTheme();
    initNavbarScroll();
    initMobileMenu();
    initThemeToggles();
    setActiveNavLink();
    initScrollAnimations();
    initSidebar();
  }

  // ── Export ───────────────────────────────────────────────────
  window.CampusNav.Utils = {
    applyTheme, initTheme, toggleTheme, isDark,
    showToast,
    requireAuth, redirectIfAuthed, requireAdmin,
    initNavbarScroll, initMobileMenu, initThemeToggles,
    updateNavbarUser,
    initScrollAnimations,
    formatDate, formatTime, getRoleBadge,
    debounce,
    initStarRating,
    initSidebar,
    initPage,
  };

  // Auto-init on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPage);
  } else {
    initPage();
  }

  console.log('[Utils] Module loaded ✓');
})();
