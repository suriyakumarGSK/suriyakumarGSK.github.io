// Loaded in <head>, before first paint, so the page never flashes the wrong theme.
(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) { /* storage blocked */ }
  root.classList.add('js');
  root.dataset.theme = saved === 'light' ? 'light' : 'dark';
})();
