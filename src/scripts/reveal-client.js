// Adds .is-in once to each [data-reveal] as it enters the viewport. The hidden start state lives in tokens.css,
// only under html.js and no-preference motion, so content is visible without JS.
const els = document.querySelectorAll('[data-reveal]');
if (!('IntersectionObserver' in window)) els.forEach((el) => el.classList.add('is-in'));
else {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -10% 0px' });
  els.forEach((el) => io.observe(el));
}
