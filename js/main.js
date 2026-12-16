import { initHeader } from './header.js';
import { initScrollSpy } from './scrollspy.js';
import { initReveal } from './reveal.js';
import { initHeroVideo } from './hero-video.js';
import { initConsent } from './consent.js';

// double rAF so the hero's start state actually paints before we flip it
requestAnimationFrame(() => {
  requestAnimationFrame(() => document.body.classList.add('is-loaded'));
});

initHeader();
initScrollSpy();
initHeroVideo();
initConsent();
initReveal();
