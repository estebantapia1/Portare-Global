const DESKTOP = 1024;

export function initHeader() {
  let header = document.querySelector('.site-header');
  let toggle = document.querySelector('.menu-toggle');
  let nav = document.getElementById('primary-nav');
  if (!header || !toggle || !nav) return;

  let onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 16);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  let isOpen = () => document.body.classList.contains('menu-open');

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
  }

  toggle.addEventListener('click', () => setMenu(!isOpen()));

  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) setMenu(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !isOpen()) return;
    setMenu(false);
    toggle.focus();
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= DESKTOP && isOpen()) setMenu(false);
  });
}
