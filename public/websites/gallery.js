(() => {
  'use strict';
  const filters = document.querySelector('.filterbar');
  const cards = [...document.querySelectorAll('.project')];
  const count = document.getElementById('project-count');
  if (filters && count) {
    filters.hidden = false;
    const buttons = [...filters.querySelectorAll('button[data-filter]')];
    filters.addEventListener('click', (event) => {
      const button = event.target.closest('button[data-filter]');
      if (!button || !buttons.includes(button)) return;
      const value = button.dataset.filter;
      let visible = 0;
      for (const card of cards) {
        const show = value === 'all' || card.dataset.category === value;
        card.hidden = !show;
        if (show) visible++;
      }
      for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
      count.textContent = visible === 1 ? '1 showcase' : visible + ' showcases';
    });
  }
  const dialog = document.querySelector('#preview-dialog');
  const player = document.querySelector('#preview-player');
  const title = document.querySelector('#preview-title');
  const close = document.querySelector('.dialog-close');
  const download = document.querySelector('#preview-download');
  if (!dialog || !player || !title || !close || !download || typeof dialog.showModal !== 'function') return;
  let previousFocus;
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a.preview-trigger');
    if (!link || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const url = new URL(link.getAttribute('href'), location.origin);
    if (url.origin !== location.origin || !url.pathname.startsWith('/assets/website-gallery/') || !url.pathname.endsWith('.mp4')) return;
    event.preventDefault();
    previousFocus = link;
    title.textContent = link.dataset.title + ' — motion preview';
    player.poster = link.dataset.poster;
    player.src = url.href;
    download.href = url.href;
    dialog.showModal();
    close.focus();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) player.play().catch(() => {});
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    }
  });
  dialog.addEventListener('close', () => {
    player.pause();
    player.removeAttribute('src');
    player.load();
    if (previousFocus && previousFocus.isConnected) previousFocus.focus();
  });
})();
