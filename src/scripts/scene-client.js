// Office scene (OfficeScene.astro): scroll-scrubs the "one system" scene and pauses ambient motion off screen.
import { STAGES, stageProgress, activeStage } from '../lib/scene.js';

// every scene: pause its CSS animations while it is off screen
const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('is-paused', !e.isIntersecting)));
document.querySelectorAll('svg.os:not(.os--still)').forEach((svg) => io.observe(svg));

const sec = document.querySelector('.sys');
const svg = sec?.querySelector('.sys__stage svg.os');
if (svg) {
  const groups = [...svg.querySelectorAll('.stage')];
  const live = [...sec.querySelectorAll('.step, .sys__tag')];
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const wide = matchMedia('(min-width: 769px)');
  let queued = false, last = null;

  const update = () => {
    queued = false;
    if (still.matches || !wide.matches) return; // static complete scene (inline defaults); mobile uses the stills
    const r = sec.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
    if (p === last) return;
    last = p;
    const v = stageProgress(p), a = activeStage(p);
    STAGES.forEach((s) => svg.style.setProperty(`--p-${s}`, v[s].toFixed(4)));
    svg.dataset.active = a;
    if (!sec.classList.contains('is-scrubbing')) { sec.classList.add('is-scrubbing'); requestAnimationFrame(() => sec.classList.add('is-ready')); }
    groups.forEach((g, i) => g.classList.toggle('is-live', i === a));
    live.forEach((el) => el.classList.toggle('is-on', +el.dataset.i === a));
  };
  // back to the static complete scene (reduced motion switched on mid-visit, or narrowed to mobile)
  const reset = () => {
    STAGES.forEach((s) => svg.style.setProperty(`--p-${s}`, '1'));
    delete svg.dataset.active;
    sec.classList.remove('is-scrubbing', 'is-ready');
    [...groups, ...live].forEach((el) => el.classList.remove('is-live', 'is-on'));
    last = null;
  };
  const onChange = () => (still.matches || !wide.matches ? reset() : update());
  still.addEventListener('change', onChange);
  wide.addEventListener('change', onChange);
  const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll, { passive: true });
  update();
}
