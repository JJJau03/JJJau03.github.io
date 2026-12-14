const root = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');
const systemTheme = matchMedia('(prefers-color-scheme: dark)');

function isDark() {
  return root.dataset.theme ? root.dataset.theme === 'dark' : systemTheme.matches;
}

function syncThemeToggle() {
  themeToggle.setAttribute('aria-pressed', String(isDark()));
}

syncThemeToggle();
themeToggle.hidden = false;
systemTheme.addEventListener('change', syncThemeToggle);

themeToggle.addEventListener('click', () => {
  const theme = isDark() ? 'light' : 'dark';
  root.dataset.theme = theme;
  try { localStorage.setItem('theme', theme); } catch {}
  syncThemeToggle();
});

const dialog = document.getElementById('demo-dialog');
if (typeof dialog.showModal === 'function') {
  const video = dialog.querySelector('video');
  const title = document.getElementById('demo-title');
  const fallback = dialog.querySelector('.demo-fallback');
  let trigger;

  for (const link of document.querySelectorAll('[data-demo]')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', (event) => {
      // Preserve open-in-new-tab and other native link shortcuts.
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      trigger = link;
      title.textContent = link.dataset.demo;
      fallback.hidden = true;
      fallback.querySelector('a').href = link.href;
      dialog.showModal();
      video.src = link.href;
      video.play().catch(() => {});
    });
  }

  video.addEventListener('error', () => { if (dialog.open) fallback.hidden = false; });
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    video.pause();
    video.removeAttribute('src');
    video.load();
    trigger?.focus({ preventScroll: true });
  });
}
