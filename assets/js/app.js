(function () {
  var THEME_KEY = 'shakib-portfolio-theme';
  var root = document.documentElement;

  var SUN_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="4"></circle>' +
    '<path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>' +
    '</svg>';

  var MOON_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>' +
    '</svg>';

  function applyTheme(theme) {
    var active = theme === 'light' ? 'light' : 'dracula';
    root.setAttribute('data-theme', active);
    try {
      localStorage.setItem(THEME_KEY, active);
    } catch (e) {
      // Ignore storage failures in restricted modes
    }

    var buttons = document.querySelectorAll('.theme-toggle');
    buttons.forEach(function (btn) {
      var label = active === 'light' ? 'Light' : 'Dracula';
      btn.setAttribute('aria-label', label);
      btn.setAttribute('data-tip', label);
      btn.innerHTML = active === 'light' ? SUN_ICON : MOON_ICON;
    });
  }

  function initTheme() {
    var saved = null;
    try {
      saved = localStorage.getItem(THEME_KEY);
    } catch (e) {
      saved = null;
    }
    applyTheme(saved === 'light' ? 'light' : 'dracula');

    document.querySelectorAll('.theme-toggle').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var current = root.getAttribute('data-theme');
        applyTheme(current === 'light' ? 'dracula' : 'light');
      });
    });
  }

  function initDropdowns() {
    var dropdowns = document.querySelectorAll('.nav-dropdown');
    dropdowns.forEach(function (dd) {
      var btn = dd.querySelector('.nav-dropdown-btn');
      if (!btn) return;
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var isOpen = dd.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    });

    document.addEventListener('click', function (e) {
      dropdowns.forEach(function (dd) {
        if (!dd.contains(e.target)) {
          dd.classList.remove('is-open');
          var btn = dd.querySelector('.nav-dropdown-btn');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        }
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        dropdowns.forEach(function (dd) {
          dd.classList.remove('is-open');
          var btn = dd.querySelector('.nav-dropdown-btn');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        });
      }
    });
  }

  function initMobileNav() {
    var toggle = document.querySelector('.nav-mobile-toggle');
    var drawer = document.querySelector('.nav-mobile-drawer');
    if (!toggle || !drawer) return;

    toggle.addEventListener('click', function () {
      var isOpen = drawer.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  function initFilters() {
    // Projects filter
    var projectChips = document.querySelectorAll('[data-project-filter]');
    var projectCards = document.querySelectorAll('[data-project-category]');
    if (projectChips.length && projectCards.length) {
      projectChips.forEach(function (chip) {
        chip.addEventListener('click', function () {
          var target = chip.getAttribute('data-project-filter');
          projectChips.forEach(function (c) {
            c.classList.toggle('is-active', c === chip);
          });
          projectCards.forEach(function (card) {
            var cats = (card.getAttribute('data-project-category') || '').split(/\s+/);
            var show = target === 'all' || cats.indexOf(target) !== -1;
            card.hidden = !show;
          });
        });
      });
    }

    // Archive filter
    var archiveChips = document.querySelectorAll('[data-archive-filter]');
    var archiveRows = document.querySelectorAll('.archive-list .index-row');
    if (archiveChips.length && archiveRows.length) {
      archiveChips.forEach(function (chip) {
        chip.addEventListener('click', function () {
          var target = chip.getAttribute('data-archive-filter');
          archiveChips.forEach(function (c) {
            c.classList.toggle('is-active', c === chip);
          });
          archiveRows.forEach(function (row) {
            var type = row.getAttribute('data-type');
            row.hidden = target !== 'all' && type !== target;
          });
        });
      });
    }
  }

  function initPrintButtons() {
    document.querySelectorAll('.print-page-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        window.print();
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initTheme();
    initDropdowns();
    initMobileNav();
    initFilters();
    initPrintButtons();
  });
})();
