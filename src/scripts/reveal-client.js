// Adds .is-in once to each [data-reveal] as it enters the viewport. The hidden start state lives in tokens.css,
// only under html.js and no-preference motion, so content is visible without JS.
// Anything already on screen when this runs is shown at once, with no transition (no LCP delay above the fold).
const els = [...document.querySelectorAll('[data-reveal]')];
const onScreen = (el) => { const r = el.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; };
const now = els.filter(onScreen);
now.forEach((el) => el.classList.add('no-anim', 'is-in'));
requestAnimationFrame(() => requestAnimationFrame(() => now.forEach((el) => el.classList.remove('no-anim'))));
const rest = els.filter((el) => !now.includes(el));
if (!('IntersectionObserver' in window)) rest.forEach((el) => el.classList.add('is-in'));
else {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -10% 0px' });
  rest.forEach((el) => io.observe(el));
}
