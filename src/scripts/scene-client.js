// Office scene (OfficeScene.astro): scroll-scrubs the "one system" scene, pauses ambient motion off screen and runs
// the hero's visitor journey, restarting it at beat 1 whenever it comes back into view.
import { STAGES, stageProgress, activeStage, journeySegment, journeyLabels, heroJourney, whoLayer, approach, scrollRate, SMOOTH } from '../lib/scene.js';

const still = matchMedia('(prefers-reduced-motion: reduce)');
// --j goes on the scene's journey elements (.jv) only: on the svg root it would restyle every node each frame.
// Removing it falls back to the root's inline --j (1, the final frame, or a still's pinned step).
// Only the visitor layer on show gets the live value; the others are parked at 0 (hidden, so not restyled).
const journeyOf = (svg) => {
  const els = [...svg.querySelectorAll('.jv')];
  return (j) => els.forEach((el) => {
    if (j == null) return el.style.removeProperty('--j');
    const parked = el.classList.contains('who') && !el.classList.contains(whoLayer(+j));
    el.style.setProperty('--j', parked ? '0' : j);
  });
};

// hero journey: --j written inline once per frame (a CSS animation of the registered --j ran at ~26 fps on a
// throttled phone). Off screen or under reduced motion it stops; without JS the inline --j:1 is the final frame.
const hero = document.querySelector('svg.os--hero');
const heroJ = hero && journeyOf(hero);
const heroBox = hero?.parentElement;
const heroPills = heroBox ? [...heroBox.querySelectorAll('.hero-pill')] : [];
let t0 = 0, raf = 0, heroIn = false;
const frame = (now) => {
  const j = heroJourney(now - t0), l = journeyLabels(j);
  heroJ(j.toFixed(4));
  heroPills.forEach((el) => el.classList.toggle('is-on', l[el.dataset.label]));
  raf = requestAnimationFrame(frame);
};
const heroStart = () => {
  if (raf || still.matches || !heroIn) return;
  t0 = performance.now(); // every entry starts over from the empty car park
  heroBox.classList.add('is-playing');
  raf = requestAnimationFrame(frame);
};
const heroStop = (final) => {
  cancelAnimationFrame(raf); raf = 0;
  if (final) { heroJ(null); heroBox.classList.remove('is-playing'); } // back to the final frame
};
if (hero) still.addEventListener('change', () => (still.matches ? heroStop(true) : heroStart()));

// every scene: pause its CSS animations while it is off screen; the hero's journey stops and restarts with it
const io = new IntersectionObserver((es) => es.forEach(({ target, isIntersecting }) => {
  target.classList.toggle('is-paused', !isIntersecting);
  if (target === hero) { heroIn = isIntersecting; isIntersecting ? heroStart() : heroStop(false); }
}));
document.querySelectorAll('svg.os:not(.os--still)').forEach((svg) => io.observe(svg));

const sec = document.querySelector('.sys');
const svg = sec?.querySelector('.sys__stage svg.os');
if (svg) {
  const groups = [...svg.querySelectorAll('.stage')];
  const setJ = journeyOf(svg);
  const live = [...sec.querySelectorAll('.step, .sys__tag')];
  const [count, rec] = [...sec.querySelectorAll('.sys__stage .sys__count')];
  const wide = matchMedia('(min-width: 769px)');
  // scroll sets the target; one displayed p chases it (eased, speed-capped, §8.8) and drives stages, --j and text alike
  let cur = null, loop = 0, tPrev = 0, last = null;
  const tags = [...sec.querySelectorAll('.sys__tag .cable-tag')];
  const tone = (t) => tags.forEach((el) => el.classList.replace(t === 'active' ? 'cable-tag--light' : 'cable-tag--active', `cable-tag--${t}`));

  const render = (p) => {
    if (p === last) return;
    last = p;
    const v = stageProgress(p), a = activeStage(p), j = journeySegment(p);
    STAGES.forEach((s) => svg.style.setProperty(`--p-${s}`, v[s].toFixed(4)));
    setJ(j.toFixed(4));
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
    const l = journeyLabels(j);
    count.classList.toggle('is-on', a === 3 && l.count);
    rec.classList.toggle('is-on', a === 3 && l.rec);
  };
  // back to the static complete scene (reduced motion switched on mid-visit, or narrowed to mobile)
  const reset = () => {
    STAGES.forEach((s) => svg.style.setProperty(`--p-${s}`, '1'));
    setJ(null);
    delete svg.dataset.active;
    sec.classList.remove('is-scrubbing', 'is-ready');
    tone('light');
    [...groups, ...live, count, rec].forEach((el) => el.classList.remove('is-live', 'is-on', 'is-off'));
    last = cur = null;
  };
  const tick = (now) => {
    loop = 0;
    if (still.matches || !wide.matches) return; // static complete scene (inline defaults); mobile uses the stills
    const r = sec.getBoundingClientRect();
    const target = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
    // first frame, or off screen: jump straight to the target (and stop) instead of replaying the story unseen
    if (cur == null || r.bottom <= 0 || r.top >= innerHeight) cur = target;
    else cur = approach(cur, target, Math.min(Math.max(now - tPrev, 0), 64), { tau: SMOOTH.tau, maxRate: scrollRate(cur) });
    if (Math.abs(target - cur) < 1e-4) cur = target;
    tPrev = now;
    render(cur);
    if (cur !== target) loop = requestAnimationFrame(tick); // idles once it has caught up
  };
  const kick = () => { if (!loop) { tPrev = performance.now(); loop = requestAnimationFrame(tick); } };
  const onChange = () => (still.matches || !wide.matches ? reset() : kick());
  still.addEventListener('change', onChange);
  wide.addEventListener('change', onChange);
  addEventListener('scroll', kick, { passive: true });
  addEventListener('resize', kick, { passive: true });
  kick();
}
