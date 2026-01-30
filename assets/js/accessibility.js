(function () {
const root = document.documentElement;
const navbar = document.getElementById('main-navbar');
// const offcanvas = document.getElementById('offcanvasNavbar');

function syncNavbarTheme(mode) {
  if (!navbar) return;

  navbar.classList.remove('navbar-light', 'navbar-dark');

  if (mode === 'dark') {
    navbar.classList.add('navbar-dark');
  } else {
    navbar.classList.add('navbar-light');
  }
}
/* =========================
    TEMA (light / dark)
========================== */
const themeBtn = document.getElementById('toggle-theme');
const storedTheme = localStorage.getItem('theme');

if (storedTheme) {
    root.setAttribute('data-mode', storedTheme);
    syncNavbarTheme(storedTheme);
}

themeBtn?.addEventListener('click', () => {
    const current = root.getAttribute('data-mode');
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-mode', next);
    localStorage.setItem('theme', next);
    syncNavbarTheme(next);
});

/* =========================
    TAMAÑO DE FUENTE
========================== */
let fontSize = parseFloat(localStorage.getItem('font-size')) || 100;

function applyFontSize() {
    root.style.fontSize = fontSize + '%';
    localStorage.setItem('font-size', fontSize);
}

applyFontSize();

document.getElementById('font-increase')?.addEventListener('click', () => {
    if (fontSize < 130) {
    fontSize += 10;
    applyFontSize();
    }
});

document.getElementById('font-decrease')?.addEventListener('click', () => {
    if (fontSize > 80) {
    fontSize -= 10;
    applyFontSize();
    }
});

document.getElementById('font-reset')?.addEventListener('click', () => {
    fontSize = 100;
    applyFontSize();
});
})();
