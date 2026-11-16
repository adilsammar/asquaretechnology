// Office scene (OfficeScene.astro): scroll-scrubs the "one system" scene and pauses ambient motion off screen.
import { STAGES, stageProgress, activeStage } from '../lib/scene.js';

// every scene: pause its CSS animations while it is off screen
const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('is-paused', !e.isIntersecting)));
document.querySelectorAll('svg.os:not(.os--still)').forEach((svg) => io.observe(svg));

const sec = document.querySelector('.sys');
const svg = sec?.querySelector('.sys__stage svg.os');
if (svg) {
  const groups = [...svg.querySelectorAll('.stage')];
  const live = [...sec.querySelectorAll('.step, .sys__tag, .sys__stage .sys__count')];
  // the entrance loops (fingerprint, door, visitors, counting line, "In +1") are separate CSS animations that restart
  // whenever their stage is redrawn; pinning them all to the timeline origin keeps them in step
  const SYNC = /^(os-(door|fp-led|finger|ridge|fpscan|walk|flash|pass)|sys-count)$/;
  const sync = () => !svg.classList.contains('is-paused') &&
    sec.getAnimations({ subtree: true }).forEach((an) => { if (SYNC.test(an.animationName)) an.startTime = 0; });
  // a second observer (after the pausing one): the HTML pill pauses with the scene, and on coming back into view
  // the loops are re-pinned (a sync skipped while paused, e.g. a reload mid-section, is not lost)
  new IntersectionObserver(([e]) => { sec.classList.toggle('is-paused', !e.isIntersecting); if (e.isIntersecting) sync(); }).observe(svg);
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const wide = matchMedia('(min-width: 769px)');
  let queued = false, last = null, lastA = null;
  const tags = [...sec.querySelectorAll('.sys__tag .cable-tag')];
  const tone = (t) => tags.forEach((el) => el.classList.replace(t === 'active' ? 'cable-tag--light' : 'cable-tag--active', `cable-tag--${t}`));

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
    if (!sec.classList.contains('is-scrubbing')) {
      sec.classList.add('is-scrubbing');
      tone('active'); // only the live callout shows while scrubbing, in the accent tone
      requestAnimationFrame(() => sec.classList.add('is-ready'));
    }
    groups.forEach((g, i) => { g.classList.toggle('is-live', i === a); g.classList.toggle('is-off', v[STAGES[i]] === 0); });
    svg.classList.toggle('is-locked', v.security === 0); // the entrance door only swings once readers exist
    // the counter pill waits for its sensor, visitors and loupe (they appear by p-security 0.4)
    live.forEach((el) => el.classList.toggle('is-on', +el.dataset.i === a && (!el.classList.contains('sys__count') || v.security >= 0.4)));
    if (a !== lastA) { lastA = a; sync(); }
  };
  // back to the static complete scene (reduced motion switched on mid-visit, or narrowed to mobile)
  const reset = () => {
    STAGES.forEach((s) => svg.style.setProperty(`--p-${s}`, '1'));
    delete svg.dataset.active;
    sec.classList.remove('is-scrubbing', 'is-ready');
    tone('light');
    svg.classList.remove('is-locked');
    [...groups, ...live].forEach((el) => el.classList.remove('is-live', 'is-on', 'is-off'));
    last = lastA = null;
  };
  const onChange = () => (still.matches || !wide.matches ? reset() : update());
  still.addEventListener('change', onChange);
  wide.addEventListener('change', onChange);
  const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll, { passive: true });
  update();
}
