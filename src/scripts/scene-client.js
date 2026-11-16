// Office scene (OfficeScene.astro): scroll-scrubs the "one system" scene, pauses ambient motion off screen and runs
// the hero's visitor journey, restarting it at beat 1 whenever it comes back into view.
import { STARTS, STAGES, stageProgress, activeStage, journeySegment, journeyLabels, heroJourney, approach, scrollRate, SMOOTH, LOOP, personAt, personCss, beats, carOut, carSvg, CAR_S } from '../lib/scene.js';

const still = matchMedia('(prefers-reduced-motion: reduce)');
// One frame of the journey at --j (§9.6): each beat value (scene.js beats()) is written only on the elements that
// read it (data-v="beat" or "beat:alias") and only when it changes; each person's frame goes on the paint slot in use
// (personAt().slot) and the slot they leave is hidden; the leaving car is redrawn for its heading (carOut/carSvg).
// null: back to the markup's default frame (--j 1).
const journeyOf = (svg) => {
  const vars = {}; // beat -> [[element, css var]]
  svg.querySelectorAll('[data-v]').forEach((el) => el.dataset.v.split(' ').forEach((n) => { const [k, a = k] = n.split(':'); (vars[k] ??= []).push([el, `--${a}`]); }));
  const last = {}, slots = {}, on = {}, css = new Map();
  svg.querySelectorAll('.who[data-who]').forEach((el) => {
    (slots[el.dataset.who] ??= {})[el.dataset.slot] = el;
    if (!el.getAttribute('style').startsWith('visibility:hidden')) on[el.dataset.who] = el;
  });
  const put = (el, v) => { if (css.get(el) !== v) { css.set(el, v); el.setAttribute('style', v); } };
  const car = svg.querySelector('.car-out');
  let carKey = '';
  return (j) => {
    j = j == null ? 1 : +j;
    const B = beats(j), t = j * LOOP;
    for (const k in vars) { const v = String(+B[k].toFixed(4)); if (last[k] !== v) { last[k] = v; vars[k].forEach(([el, a]) => el.style.setProperty(a, v)); } }
    for (const w in slots) {
      const st = personAt(w, t), el = slots[w][st.slot];
      if (on[w] && on[w] !== el) put(on[w], 'visibility:hidden'); // not display:none: its <use> trees stay built
      if (el) { put(el, personCss(st)); on[w] = el; }
    }
    const out = car && carOut(t);
    if (!out || out.a <= 0) { if (car) put(car, 'display:none'); return; } // (an empty group: nothing to keep built)
    const lights = Math.min(1, Math.max(0, (t - 40.75) / 0.2)), track = Math.min(1, Math.max(0, Math.min((t - 40.95) / 0.3, (47.4 - t) / 0.3)));
    const key = `${out.h.toFixed(1)}|${lights.toFixed(1)}|${track.toFixed(2)}`;
    if (key !== carKey) { carKey = key; car.innerHTML = carSvg(out.h, { lights, track }); }
    put(car, `transform:translate(${(410 + (out.x - out.y) * 34.64).toFixed(1)}px,${(196 + (out.x + out.y) * 20 + 12).toFixed(1)}px) scale(${CAR_S});opacity:${out.a.toFixed(3)}`);
  };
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
  heroPills.forEach((el) => { el.classList.toggle('is-on', !!l[el.dataset.label]); el.classList.toggle('is-out', l.out); });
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
  const [count, rec, exit] = [...sec.querySelectorAll('.sys__stage .sys__count')];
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
    // the counter reads from cameras & access on ("In +1", then "· Out +1"); each recorded tag shows on its own step
    const l = journeyLabels(j);
    count.classList.toggle('is-on', a >= 3 && l.count);
    count.classList.toggle('is-out', l.out);
    rec.classList.toggle('is-on', a === 3 && l.rec);
    exit.classList.toggle('is-on', a === 5 && l.exit);
  };
  // back to the static complete scene (reduced motion switched on mid-visit, or narrowed to mobile)
  const reset = () => {
    STAGES.forEach((s) => svg.style.setProperty(`--p-${s}`, '1'));
    setJ(null);
    delete svg.dataset.active;
    sec.classList.remove('is-scrubbing', 'is-ready');
    tone('light');
    [...groups, ...live, count, rec, exit].forEach((el) => el.classList.remove('is-live', 'is-on', 'is-off', 'is-out'));
    last = cur = null;
  };
  // mobile: the scene pins under the header and the steps scroll up beneath it. p follows the step at the reading
  // line (40% down the space under the scene): its top starts its stage window, the next step's top ends it.
  const stage = sec.querySelector('.sys__stage'), stepEls = [...sec.querySelectorAll('.step')];
  const narrowTarget = () => {
    const s = stage.getBoundingClientRect(), y = s.bottom + (innerHeight - s.bottom) * 0.4;
    const tops = stepEls.map((el) => el.getBoundingClientRect().top), end = stepEls.at(-1).getBoundingClientRect().bottom;
    if (y < tops[0]) return STARTS[0] * Math.max(0, 1 - (tops[0] - y) / (innerHeight * 0.3));
    for (let i = 0; i < tops.length; i++) {
      const b = tops[i + 1] ?? end;
      if (y < b) return STARTS[i] + (STARTS[i + 1] - STARTS[i]) * (y - tops[i]) / (b - tops[i]);
    }
    return 1;
  };
  const tick = (now) => {
    loop = 0;
    if (still.matches) return; // static complete scene (inline defaults); reduced motion on mobile shows the stills
    const r = sec.getBoundingClientRect();
    const target = wide.matches ? Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))) : narrowTarget();
    // first frame, or off screen: jump straight to the target (and stop) instead of replaying the story unseen
    if (cur == null || r.bottom <= 0 || r.top >= innerHeight) cur = target;
    else cur = approach(cur, target, Math.min(Math.max(now - tPrev, 0), 64), { tau: SMOOTH.tau, maxRate: scrollRate(cur, target - cur) });
    if (Math.abs(target - cur) < 1e-4) cur = target;
    tPrev = now;
    render(cur);
    if (cur !== target) loop = requestAnimationFrame(tick); // idles once it has caught up
  };
  const kick = () => { if (!loop) { tPrev = performance.now(); loop = requestAnimationFrame(tick); } };
  const onChange = () => (still.matches ? reset() : (last = cur = null, kick()));
  still.addEventListener('change', onChange);
  wide.addEventListener('change', onChange);
  addEventListener('scroll', kick, { passive: true });
  addEventListener('resize', kick, { passive: true });
  kick();
}
