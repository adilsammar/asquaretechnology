// Office scene (OfficeScene.astro): scroll-scrubs the "one system" scene, pauses ambient motion off screen and runs
// the hero's visitor journey, restarting it at beat 1 whenever it comes back into view.
import { STARTS, STAGES, stageProgress, activeStage, journeySegment, journeyLabels, heroJourney, chase, approach, SMOOTH, liveStages, handoff, heroPhaseAt, splitProgress, LIFT, VIEW, LOOP, personAt, personCss, beats, carOut, carSvg, CAR_S, fitCamera, clearArea } from '../lib/scene.js';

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
let t0 = 0, raf = 0, heroIn = false, heroHanded = false; // heroHanded: the drawing has travelled into the story
const frame = (now) => {
  const j = heroJourney(now - t0), l = journeyLabels(j);
  heroJ(j.toFixed(4));
  heroPills.forEach((el) => { el.classList.toggle('is-on', !!l[el.dataset.label]); el.classList.toggle('is-out', l.out); });
  raf = requestAnimationFrame(frame);
};
const heroStart = () => {
  if (raf || still.matches || !heroIn || heroHanded) return;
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
const svg = sec?.querySelector('.sys__cam svg.os');
if (svg) {
  // The scroll story (docs/superpowers/specs/2026-11-16-scroll-story-camera-design.md): one pinned frame. Scroll sets
  // the target p; one displayed p chases it (eased, speed-capped, §8.8) and drives the stages, --j, the camera
  // (cameraAt -> fitCamera, a transform on .sys__cam), the active caption card and the step dots alike.
  const groups = [...svg.querySelectorAll('.stage')];
  const setJ = journeyOf(svg);
  const track = sec.querySelector('.sys__track'), frameEl = sec.querySelector('.sys__frame'), stageEl = sec.querySelector('.sys__stage'), cam = sec.querySelector('.sys__cam');
  const cards = [...sec.querySelectorAll('.cap')], dots = [...sec.querySelectorAll('.sys__dot')];
  const [count, rec, exit] = [...cam.querySelectorAll('.sys__count')];
  let cur = null, loop = 0, tPrev = 0, last = null, frame = null, camKey = '', settle = 0, wasVisible = false, pinTop = 0;

  // the stage's size (the story's area, below the header), which layout the step text gets (scene.js clearArea: at
  // the bottom or on the left), the room that text takes (the longest step: every step shares one grid cell), where
  // the frame sticks, and the hero phase's share of the scroll (h0)
  const caps = sec.querySelector('.sys__caps'), run = sec.querySelector('.sys__hero-run');
  let text = null, h0 = 0;
  const measure = () => {
    frame = { w: stageEl.clientWidth, h: stageEl.clientHeight }; last = null; camKey = '';
    sec.classList.toggle('is-card-low', clearArea(frame).x === 0);
    text = { w: caps.offsetWidth, h: caps.offsetHeight, r: parseFloat(getComputedStyle(caps).paddingInlineStart) || 0 }; // r: the page edge
    pinTop = parseFloat(getComputedStyle(frameEl).top) || 0;
    h0 = run ? run.offsetHeight / Math.max(1, track.offsetHeight - innerHeight) : 0;
    measureHero();
  };
  // ---- the hero phase (SYSTEM-ANIMATION.md §10.4): the hero is the first screen of the pinned frame. Its text fades
  // up while the story's intro fades in, its drawing glides from its spot (S) to the story's office (T, both in the
  // frame's coordinates), the dusk background fades to paper, then the dark office cross-fades into the light one ----
  const heroEl = sec.querySelector('.hero'), heroCopy = heroEl?.querySelector('.hero__copy'), heroScene = heroEl?.querySelector('.hero__scene');
  const heroBg = heroEl?.querySelector('.hero__bg'), heroNext = heroEl?.querySelector('.hero__next'), intro = sec.querySelector('.cap--intro'), dotsEl = sec.querySelector('.sys__dots');
  let S = null, T = null;
  const measureHero = () => {
    if (!heroScene) return;
    const keep = heroScene.style.transform; heroScene.style.transform = '';
    const r = heroScene.getBoundingClientRect(), f = frameEl.getBoundingClientRect();
    S = { x: r.left - f.left, y: r.top - f.top, w: r.width, h: r.height };
    heroScene.style.transform = keep;
    const { s, tx, ty } = fitCamera(VIEW, frame, clearArea(frame, text));
    T = { x: stageEl.offsetLeft + tx, y: stageEl.offsetTop + ty, w: 1016 * s, h: 712 * s };
  };
  const heroPhase = (q) => {
    if (!heroEl || !S || S.w === 0) return;
    const h = heroPhaseAt(q), g = handoff(S, T, h.glide), over = h.hero === 0;
    heroCopy.style.opacity = h.copy < 1 ? h.copy.toFixed(3) : '';
    heroCopy.style.transform = h.copyY ? `translateY(${h.copyY.toFixed(1)}px)` : '';
    heroCopy.style.visibility = h.copy === 0 ? 'hidden' : '';
    heroCopy.style.pointerEvents = h.copy < 0.5 ? 'none' : '';
    const rise = h.introY * (sec.classList.contains('is-card-low') ? 0.35 : 1); // the bottom band rises a shorter way, never off screen
    if (q < 1) { intro.style.transition = 'none'; intro.style.opacity = h.intro.toFixed(3); intro.style.transform = `translateY(${rise.toFixed(1)}px)`; }
    else intro.style.transition = intro.style.opacity = intro.style.transform = '';
    dotsEl.style.opacity = q < 1 ? h.intro.toFixed(3) : ''; // the step dots arrive with (and move with) the story's intro
    dotsEl.style.transform = q < 1 ? `translateY(${rise.toFixed(1)}px)` : '';
    heroBg.style.opacity = h.dusk < 1 ? h.dusk.toFixed(3) : '';
    sec.style.setProperty('--dusk', h.dusk.toFixed(3)); // the story's text and background come up from dusk to paper
    heroScene.style.transform = h.glide ? `translate(${g.x.toFixed(1)}px, ${g.y.toFixed(1)}px) scale(${g.k.toFixed(4)})` : '';
    heroScene.style.opacity = h.hero < 1 ? h.hero.toFixed(3) : '';
    heroScene.style.visibility = over ? 'hidden' : '';
    heroScene.classList.toggle('is-travelling', h.glide > 0);
    cam.style.opacity = h.story < 1 ? h.story.toFixed(3) : '';
    if (heroNext) heroNext.style.opacity = q > 0.02 ? '0' : '';
    document.documentElement.classList.toggle('cta-away', h.copy < 0.5); // the header button and WhatsApp take over
    if (over !== heroHanded) { heroHanded = over; heroHanded ? heroStop(false) : heroStart(); }
  };
  const heroReset = () => {
    if (!heroEl) return;
    for (const el of [heroCopy, heroScene, heroBg, heroNext, intro, dotsEl]) if (el) el.removeAttribute('style');
    heroScene.classList.remove('is-travelling'); cam.style.opacity = ''; sec.style.removeProperty('--dusk');
    if (heroHanded) { heroHanded = false; heroStart(); }
  };
  const moveCamera = (p) => {
    const { s, tx, ty } = fitCamera(VIEW, frame, clearArea(frame, text)); // no zoom: one fixed view (scene.js VIEW)
    const key = `${tx.toFixed(2)},${ty.toFixed(2)},${s.toFixed(4)}`;
    if (key === camKey) return;
    camKey = key;
    cam.style.willChange = 'transform'; // while it moves; dropped once it settles so the zoomed drawing redraws sharp
    cam.style.transform = `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${s.toFixed(4)})`;
    cam.style.setProperty('--cam-s', s.toFixed(4));
    clearTimeout(settle); settle = setTimeout(() => { cam.style.willChange = ''; }, 150);
  };
  const render = (P) => {
    if (P === last) return;
    last = P;
    const { q, p } = splitProgress(P, h0);
    heroPhase(q);
    // the dissect: the complete office lifts apart in the intro, then each step's layer drops back (scene.js liveStages)
    const { lift, ghost, crew } = liveStages(p), a = activeStage(p), j = journeySegment(p);
    for (const st in LIFT) {
      svg.style.setProperty(`--lift-${st}`, `${(-LIFT[st] * lift[st]).toFixed(1)}px`);
      svg.style.setProperty(`--ghost-${st}`, ghost[st].toFixed(3));
    }
    svg.style.setProperty('--crew-staff', crew.staff.toFixed(3)); svg.style.setProperty('--crew-op', crew.operator.toFixed(3));
    setJ(j.toFixed(4));
    svg.dataset.active = a;
    if (!sec.classList.contains('is-scrubbing')) sec.classList.add('is-scrubbing');
    // stage groups paint security under the site, so they are matched by name, not DOM order
    groups.forEach((g) => g.classList.toggle('is-live', STAGES.indexOf(g.dataset.stage) === a));
    cards.forEach((el) => el.classList.toggle('is-on', +el.dataset.i === a));
    dots.forEach((el) => (+el.dataset.i === a ? el.setAttribute('aria-current', 'step') : el.removeAttribute('aria-current')));
    // the counter reads from cameras & access on ("In +1", then "· Out +1"); each recorded tag shows on its own step
    const l = journeyLabels(j);
    count.classList.toggle('is-on', a >= 3 && l.count);
    count.classList.toggle('is-out', l.out);
    rec.classList.toggle('is-on', a === 3 && l.rec);
    exit.classList.toggle('is-on', a === 5 && l.exit);
    moveCamera(p);
  };
  // back to the static layout (reduced motion switched on mid-visit)
  const reset = () => {
    for (const st in LIFT) { svg.style.removeProperty(`--lift-${st}`); svg.style.removeProperty(`--ghost-${st}`); }
    svg.style.removeProperty('--crew-staff'); svg.style.removeProperty('--crew-op');
    setJ(null);
    delete svg.dataset.active;
    sec.classList.remove('is-scrubbing', 'is-pinned');
    [...groups, ...cards, count, rec, exit].forEach((el) => el.classList.remove('is-live', 'is-on', 'is-off', 'is-out'));
    dots.forEach((el) => el.removeAttribute('aria-current'));
    cam.style.transform = cam.style.willChange = ''; cam.style.removeProperty('--cam-s'); camKey = '';
    heroReset();
    last = cur = null;
  };
  const progress = () => { const r = track.getBoundingClientRect(); return Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))); };
  const tick = (now) => {
    loop = 0;
    if (still.matches) return;
    if (!frame) measure();
    const r = track.getBoundingClientRect(), target = progress();
    sec.classList.toggle('is-pinned', r.top <= pinTop && r.bottom >= innerHeight); // the frame has stuck under the header
    // first frame, or off screen: jump straight to the target (and stop) instead of replaying the story unseen
    const visible = r.bottom > 0 && r.top < innerHeight;
    cur = follow(cur, target, now - tPrev, { visible, wasVisible });
    wasVisible = visible;
    tPrev = now;
    render(cur);
    if (cur !== target) loop = requestAnimationFrame(tick); // idles once it has caught up
  };
  // the displayed P follows the scroll: plainly eased through the hero phase, paced by the story's own rules (chase,
  // in story p) once the story runs
  const follow = (c, t, dt, vis) => {
    if (c == null || !vis.visible || !vis.wasVisible) return t;
    if (c < h0 || t < h0) { const n = approach(c, t, Math.min(Math.max(dt, 0), 64), { tau: SMOOTH.tau }); return Math.abs(t - n) < 1e-4 ? t : n; }
    return h0 + chase((c - h0) / (1 - h0), (t - h0) / (1 - h0), dt, vis) * (1 - h0);
  };
  const kick = () => { if (!loop) { tPrev = performance.now(); loop = requestAnimationFrame(tick); } };
  // a step's hold: the scroll position whose p is the middle of its window
  const goTo = (i, behavior = 'smooth') => {
    const top = track.getBoundingClientRect().top + scrollY, p = h0 + (STARTS[i] + (STARTS[i + 1] - STARTS[i]) / 2) * (1 - h0);
    if (behavior === 'auto' || still.matches) cur = null; // an instant jump lands, it doesn't replay the steps between
    scrollTo({ top: top + p * (track.offsetHeight - innerHeight), behavior: still.matches ? 'auto' : behavior });
  };
  dots.forEach((el) => el.addEventListener('click', () => goTo(+el.dataset.i)));
  // the hero's "See how it fits together": to the end of the hero phase (the story's opening), not the anchor
  heroNext?.addEventListener('click', (e) => {
    if (still.matches) return;
    e.preventDefault();
    scrollTo({ top: track.getBoundingClientRect().top + scrollY + h0 * (track.offsetHeight - innerHeight), behavior: 'smooth' });
  });
  // keyboard: focus moving into a card's links (or onto a dot) brings that step into its hold
  // keyboard: focus moving into a card's links (or onto a dot) brings that step into its hold. Not for a mouse
  // click on a dot (it focuses the button too): that one scrolls smoothly from its click handler.
  sec.addEventListener('focusin', (e) => {
    if (still.matches || !e.target.matches(':focus-visible')) return;
    const i = +(e.target.closest('.cap, .sys__dot')?.dataset.i ?? NaN);
    if (i >= 0 && activeStage(splitProgress(progress(), h0).p) !== i) goTo(i, 'auto');
  });
  // a resize or a motion setting change only marks the frame stale: the next tick measures it in its real layout
  still.addEventListener('change', () => { frame = null; still.matches ? reset() : kick(); });
  addEventListener('scroll', kick, { passive: true });
  addEventListener('resize', () => { frame = null; last = null; kick(); }, { passive: true });
  document.fonts?.ready.then(() => { frame = null; kick(); }); // web fonts change how much room the text takes
  kick();
}
