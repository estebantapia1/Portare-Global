export function initScrollSpy() {
  let nav = document.getElementById('primary-nav');
  if (!nav || !('IntersectionObserver' in window)) return;

  // only in-page anchors; legal pages link back to / so they skip this
  let links = [...nav.querySelectorAll('a[href^="#"]')];
  if (!links.length) return;

  let spy = new IntersectionObserver((entries) => {
    for (let entry of entries) {
      if (!entry.isIntersecting) continue;
      let id = '#' + entry.target.id;
      links.forEach((link) => {
        if (link.getAttribute('href') === id) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    }
  }, { rootMargin: '-45% 0px -50% 0px' });

  links.forEach((link) => {
    let section = document.querySelector(link.getAttribute('href'));
    if (section) spy.observe(section);
  });
}
