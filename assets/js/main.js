const root = document.documentElement;
const $ = (selector) => document.querySelector(selector);

/* Theme ------------------------------------------------------------- */
const themeToggle = $('.theme-toggle');
const themeColor = $('meta[name="theme-color"]');

function applyTheme(theme) {
  root.dataset.theme = theme;
  themeToggle?.setAttribute('aria-label', `Switch to ${theme === 'light' ? 'dark' : 'light'} theme`);
  themeColor?.setAttribute('content', theme === 'light' ? '#f5f7f8' : '#11161a');
}
applyTheme(root.dataset.theme);

themeToggle?.addEventListener('click', () => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  applyTheme(next);
  try { localStorage.setItem('theme', next); } catch { /* storage blocked: applies to this page only */ }
});

/* Mobile menu ------------------------------------------------------- */
const menuToggle = $('.menu-toggle');
const nav = $('.nav-main');

if (menuToggle && nav) {
  const setMenu = (open) => {
    nav.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  const isOpen = () => nav.classList.contains('is-open');

  menuToggle.addEventListener('click', () => setMenu(!isOpen()));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('click', (e) => { if (isOpen() && !e.target.closest('.site-header')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) { setMenu(false); menuToggle.focus(); }
  });
}

/* Highlight the section being read ---------------------------------- */
const sectionLinks = new Map(
  [...document.querySelectorAll('.nav-main a[href^="#"]')].map((a) => [a.hash.slice(1), a]),
);
if (sectionLinks.size) {
  const observer = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      sectionLinks.forEach((a) => a.removeAttribute('aria-current'));
      sectionLinks.get(target.id).setAttribute('aria-current', 'true');
    }
  }, { rootMargin: '-35% 0px -60% 0px' });
  sectionLinks.forEach((_, id) => observer.observe(document.getElementById(id)));
}

/* Draw traces when they scroll into view ---------------------------- */
const reveal = new IntersectionObserver((entries) => {
  for (const { isIntersecting, target } of entries) {
    if (isIntersecting) { target.classList.add('in'); reveal.unobserve(target); }
  }
}, { threshold: 0.3 });
document.querySelectorAll('[data-draw]').forEach((el) => reveal.observe(el));

/* Copy email -------------------------------------------------------- */
const copyButton = $('[data-copy]');
if (copyButton && navigator.clipboard) {
  copyButton.hidden = false;
  const label = copyButton.querySelector('span');
  const initial = label.textContent;
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copyButton.dataset.copy);
      label.textContent = 'Email copied';
    } catch {
      label.textContent = 'Copy blocked by browser';
    }
    setTimeout(() => { label.textContent = initial; }, 2500);
  });
}

/* Footer year ------------------------------------------------------- */
const year = $('[data-year]');
if (year) year.textContent = new Date().getFullYear();
