// Language preference — apply immediately to prevent flash
(function () {
  var saved = localStorage.getItem('lang');
  if (saved === 'es' || (saved === null && (navigator.language || '').toLowerCase().startsWith('es'))) {
    document.body.classList.add('lang-es');
    document.documentElement.lang = 'es';
  }
})();

// Dark mode — apply saved preference immediately to prevent flash
(function () {
  var saved = localStorage.getItem('dark-mode');
  if (saved === 'true' || (saved === null && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.body.classList.add('dark-mode');
  }
})();

// Mobile nav toggle
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');

  if (toggle && links) {
    toggle.addEventListener('click', function () {
      links.classList.toggle('open');
    });

    // Close menu when a link is clicked
    links.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        links.classList.remove('open');
      });
    });
  }

  // Dark mode toggle
  var darkToggle = document.querySelector('.dark-mode-toggle');
  if (darkToggle) {
    darkToggle.addEventListener('click', function () {
      document.body.classList.toggle('dark-mode');
      var isDark = document.body.classList.contains('dark-mode');
      localStorage.setItem('dark-mode', isDark);
    });
  }

  // Language toggle
  var langToggle = document.querySelector('.lang-toggle');
  if (langToggle) {
    langToggle.addEventListener('click', function () {
      var isSpanish = document.body.classList.toggle('lang-es');
      document.documentElement.lang = isSpanish ? 'es' : 'en';
      localStorage.setItem('lang', isSpanish ? 'es' : 'en');
    });
  }
});

// Abstract toggles announce their state to screen readers: closed on load.
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.pub-toggle').forEach(function (t) {
    t.setAttribute('aria-expanded', 'false');
  });
});

// Expandable publication cards
function togglePub(header) {
  var details = header.parentElement.querySelector('.pub-details');
  var btn = header.querySelector('.pub-toggle');
  if (details) {
    var open = details.classList.toggle('open');
    btn.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
}

// Expand/Collapse all abstracts. The label follows the state, in both
// languages, so the button never offers to expand what is already open.
function toggleAllPubs(btn) {
  var details = document.querySelectorAll('.pub-details');
  var toggles = document.querySelectorAll('.pub-toggle');
  var expanding = btn.getAttribute('data-state') !== 'expanded';

  details.forEach(function (d) {
    d.classList[expanding ? 'add' : 'remove']('open');
  });

  toggles.forEach(function (t) {
    t.classList[expanding ? 'add' : 'remove']('open');
    t.setAttribute('aria-expanded', expanding ? 'true' : 'false');
  });

  btn.setAttribute('data-state', expanding ? 'expanded' : 'collapsed');
  var en = btn.querySelector('.en');
  var es = btn.querySelector('.es');
  if (en) en.textContent = expanding ? 'Hide all abstracts' : 'Expand all abstracts';
  if (es) es.textContent = expanding ? 'Ocultar todos los resúmenes' : 'Expandir todos los resúmenes';
}
