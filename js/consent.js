import { loadAnalytics } from './analytics.js';

const KEY = 'portare-cookie-consent';

// storage can throw in private mode / locked-down browsers
function getChoice() {
  try { return localStorage.getItem(KEY); } catch { return null; }
}

function setChoice(value) {
  try { localStorage.setItem(KEY, value); } catch {}
  document.dispatchEvent(new CustomEvent('cookieconsent', { detail: value }));
}

export function initConsent() {
  if (getChoice() === 'accepted') loadAnalytics();

  document.addEventListener('cookieconsent', (e) => {
    if (e.detail === 'accepted') loadAnalytics();
  });

  let banner = document.getElementById('cookie-banner');
  if (!banner || getChoice()) return;

  banner.hidden = false;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => banner.classList.add('is-visible'));
  });

  banner.addEventListener('click', (e) => {
    let btn = e.target.closest('[data-cookie-choice]');
    if (!btn) return;

    setChoice(btn.dataset.cookieChoice);
    banner.classList.remove('is-visible');
    banner.classList.add('is-leaving');
    setTimeout(() => { banner.hidden = true; }, 320);
  });
}
