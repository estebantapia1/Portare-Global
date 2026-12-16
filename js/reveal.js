export function initReveal() {
  let items = document.querySelectorAll('[data-reveal]');
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  let io = new IntersectionObserver((entries) => {
    for (let entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-visible');
      io.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });

  items.forEach((el) => {
    // stagger siblings, capped so long lists don't drag
    let siblings = [...el.parentNode.children].filter((c) => c.hasAttribute('data-reveal'));
    el.style.setProperty('--reveal-index', Math.min(siblings.indexOf(el), 5));
    io.observe(el);
  });
}
