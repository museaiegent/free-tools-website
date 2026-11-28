// FreeToolsHub - script.js - Shared code for all pages
// Dark / light mode, mobile menu, tool search, footer year.
// No data is sent to any server. Theme choice is saved only in your browser.
(function () {
  'use strict';

  // ---------- Theme ----------
  var root = document.documentElement;
  var savedTheme = null;
  try { savedTheme = localStorage.getItem('fth-theme'); } catch (e) { savedTheme = null; }
  if (savedTheme === 'dark' || savedTheme === 'light') {
    root.setAttribute('data-theme', savedTheme);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    root.setAttribute('data-theme', 'dark');
  } else {
    root.setAttribute('data-theme', 'light');
  }

  function toggleTheme() {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('fth-theme', next); } catch (e) {}
    updateThemeLabel(next);
  }
  function updateThemeLabel(theme) {
    var btn = document.getElementById('themeToggle');
    if (btn) btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }
  updateThemeLabel(root.getAttribute('data-theme'));

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('#themeToggle');
    if (btn) toggleTheme();
    var menuBtn = e.target.closest('#menuToggle');
    if (menuBtn) {
      var nav = document.getElementById('mainNav');
      if (nav) nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', nav && nav.classList.contains('open') ? 'true' : 'false');
    }
  });

  // ---------- Footer year ----------
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---------- Home search filter ----------
  var searchInput = document.getElementById('toolSearch');
  if (searchInput) {
    var cards = Array.prototype.slice.call(document.querySelectorAll('.tool-card'));
    var noResults = document.getElementById('noResults');
    var countEl = document.getElementById('toolCount');
    searchInput.addEventListener('input', function () {
      var q = searchInput.value.trim().toLowerCase();
      var visible = 0;
      cards.forEach(function (card) {
        var hay = (card.getAttribute('data-search') || card.textContent || '').toLowerCase();
        var show = !q || hay.indexOf(q) !== -1;
        card.style.display = show ? '' : 'none';
        if (show) visible++;
      });
      if (noResults) noResults.classList.toggle('show', visible === 0);
      if (countEl) countEl.textContent = visible + ' of ' + cards.length + ' tools';
    });
  }

  // ---------- Small shared helpers for tool pages ----------
  window.FTH = {
    downloadBlob: function (blob, filename) {
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url; a.download = filename;
      document.body.appendChild(a); a.click();
      setTimeout(function () { document.body.removeChild(a); URL.revokeObjectURL(url); }, 500);
    },
    formatBytes: function (bytes) {
      if (!bytes && bytes !== 0) return '0 KB';
      if (bytes < 1024) return bytes + ' B';
      if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
      return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
    },
    copyText: function (text, done) {
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta); if (done) done();
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { if (done) done(); }, fallback);
      } else { fallback(); }
    },
    showToast: function (msg) {
      var old = document.querySelector('.fth-toast');
      if (old) old.remove();
      var t = document.createElement('div');
      t.className = 'fth-toast';
      t.textContent = msg;
      t.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#0f172a;color:#fff;padding:12px 18px;border-radius:999px;font-weight:600;z-index:9999;box-shadow:0 8px 24px rgba(0,0,0,.25)';
      document.body.appendChild(t);
      setTimeout(function () { t.remove(); }, 2600);
    }
  };
})();
