// Office scene (OfficeScene.astro): scroll-scrubs the "one system" scene, pauses ambient motion off screen and
// restarts the hero's visitor journey at beat 1 whenever it comes back into view.
import { STAGES, stageProgress, activeStage, journeySegment, BEAT } from '../lib/scene.js';

// every scene: pause its CSS animations while it is off screen; the hero's journey loop (an animation on the svg
// itself, html.js-prop only) starts over from the empty car park each time it enters
const io = new IntersectionObserver((es) => es.forEach(({ target, isIntersecting }) => {
  target.classList.toggle('is-paused', !isIntersecting);
  if (isIntersecting) target.getAnimations().forEach((a) => { if (a.animationName === 'os-journey') a.currentTime = 0; });
}));
document.querySelectorAll('svg.os:not(.os--still)').forEach((svg) => io.observe(svg));

const sec = document.querySelector('.sys');
const svg = sec?.querySelector('.sys__stage svg.os');
if (svg) {
  const groups = [...svg.querySelectorAll('.stage')];
  const live = [...sec.querySelectorAll('.step, .sys__tag')];
  const [count, rec] = [...sec.querySelectorAll('.sys__stage .sys__count')];
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const wide = matchMedia('(min-width: 769px)');
  let queued = false, last = null;
  const tags = [...sec.querySelectorAll('.sys__tag .cable-tag')];
  const tone = (t) => tags.forEach((el) => el.classList.replace(t === 'active' ? 'cable-tag--light' : 'cable-tag--active', `cable-tag--${t}`));

  const update = () => {
    queued = false;
    if (still.matches || !wide.matches) return; // static complete scene (inline defaults); mobile uses the stills
    const r = sec.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
    if (p === last) return;
    last = p;
    const v = stageProgress(p), a = activeStage(p), j = journeySegment(p);
    STAGES.forEach((s) => svg.style.setProperty(`--p-${s}`, v[s].toFixed(4)));
    svg.style.setProperty('--j', j.toFixed(4));
    svg.dataset.active = a;
    if (!sec.classList.contains('is-scrubbing')) {
      sec.classList.add('is-scrubbing');
      tone('active'); // only the live callout shows while scrubbing, in the accent tone
      requestAnimationFrame(() => sec.classList.add('is-ready'));
    }
    // stage groups paint security under the site, so they are matched by name, not DOM order
    groups.forEach((g) => { g.classList.toggle('is-live', STAGES.indexOf(g.dataset.stage) === a); g.classList.toggle('is-off', v[g.dataset.stage] === 0); });
    live.forEach((el) => el.classList.toggle('is-on', +el.dataset.i === a));
    // the counter and the recording labels belong to cameras & access and appear as the visitor crosses the line
    count.classList.toggle('is-on', a === 3 && j >= BEAT.count);
    rec.classList.toggle('is-on', a === 3 && j >= BEAT.rec[0] && j <= BEAT.rec[1]);
  };
  // back to the static complete scene (reduced motion switched on mid-visit, or narrowed to mobile)
  const reset = () => {
    STAGES.forEach((s) => svg.style.setProperty(`--p-${s}`, '1'));
    svg.style.setProperty('--j', '1');
    delete svg.dataset.active;
    sec.classList.remove('is-scrubbing', 'is-ready');
    tone('light');
    [...groups, ...live, count, rec].forEach((el) => el.classList.remove('is-live', 'is-on', 'is-off'));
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
