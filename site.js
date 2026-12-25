// Site JS: video demo dialog, active section highlighting, CV language menu.
const dialog = document.getElementById('demo-dialog');
if (dialog && typeof dialog.showModal === 'function') {
  const video = dialog.querySelector('video');
  const title = document.getElementById('demo-title');
  for (const link of document.querySelectorAll('[data-demo]')) {
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      title.textContent = link.dataset.demo;
      dialog.showModal();
      video.src = link.href;
      video.play().catch(() => {});
    });
  }
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { video.pause(); video.removeAttribute('src'); video.load(); });
}

const navLinks = [...document.querySelectorAll('[data-spy] a[href^="#"]')];
if (navLinks.length && 'IntersectionObserver' in window) {
  const byId = new Map(navLinks.map((a) => [a.getAttribute('href').slice(1), a]));
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      navLinks.forEach((a) => a.classList.remove('is-active'));
      byId.get(entry.target.id)?.classList.add('is-active');
    }
  }, { rootMargin: '-40% 0px -55% 0px' });
  byId.forEach((_, id) => { const el = document.getElementById(id); if (el) observer.observe(el); });
}

// Close the CV language menu on outside click / Escape / after choosing.
for (const menu of document.querySelectorAll('.cv-menu')) {
  document.addEventListener('click', (e) => { if (!menu.contains(e.target)) menu.open = false; });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') menu.open = false; });
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => { menu.open = false; }));
}
