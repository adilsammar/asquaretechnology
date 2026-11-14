// Counts each [data-count] up from 0 once when it scrolls into view. Without JS or under reduced motion
// the final number stays as rendered.
import { countAt } from '../lib/count.js';

const els = [...document.querySelectorAll('[data-count]')];
if (els.length && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const DUR = 1400;
  const run = (el) => {
    const target = Number(el.dataset.count), suffix = el.dataset.suffix ?? '';
    const t0 = performance.now();
    const tick = (now) => {
      const t = (now - t0) / DUR;
      el.textContent = `${countAt(target, t)}${suffix}`;
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { io.unobserve(e.target); run(e.target); }
  }, { threshold: 0.6 });
  for (const el of els) {
    // only start from 0 if it is not already on screen, so nothing visible ever jumps back
    const r = el.getBoundingClientRect();
    if (r.top > innerHeight || r.bottom < 0) { el.textContent = `0${el.dataset.suffix ?? ''}`; io.observe(el); }
  }
}
