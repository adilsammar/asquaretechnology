// Scroll progress p (0..1) through the "one system" section -> office scene state (docs/site/SYSTEM-ANIMATION.md §6.4, §7.2, §8.4).
// Perimeter comes before cameras & access so the visitor's journey reads in order.
export const STAGES = ['cabling', 'network', 'perimeter', 'security', 'av'];
export const STARTS = [0.10, 0.28, 0.46, 0.64, 0.82, 1];
const EPS = 1e-9; // absorbs float error so a boundary like 0.1 + 0.18 lands on the next stage
const clamp01 = (v) => Math.min(1, Math.max(0, v));

export function stageProgress(p) {
  return Object.fromEntries(STAGES.map((s, i) => [s, clamp01((p - STARTS[i]) / (STARTS[i + 1] - STARTS[i]))]));
}

// -1 before cabling starts, else the index of the stage whose window holds p (av from 0.82 on).
export function activeStage(p) {
  return p + EPS < STARTS[0] ? -1 : STARTS.slice(1, STAGES.length).filter((s) => p + EPS >= s).length;
}

// Mobile stills: stages <= n complete, the rest absent.
export function upto(n) {
  return Object.fromEntries(STAGES.map((s, i) => [s, i <= n ? 1 : 0]));
}

// The visitor's journey --j (§8.2) across the last three stages, once each stage's devices have appeared:
// [stage, sub-window start, end (fraction of the stage's own progress), --j from, --j to]
const JOURNEY = [['perimeter', 0.4, 0.95, 0, 0.42], ['security', 0.3, 0.95, 0.42, 0.84], ['av', 0.3, 0.8, 0.84, 1]];
export function journeySegment(p) {
  const v = stageProgress(p);
  return JOURNEY.reduce((j, [s, a, b, j0, j1]) => { const t = clamp01((v[s] - a) / (b - a)); return t > 0 ? j0 + (j1 - j0) * t : j; }, 0);
}
// HTML labels over the scenes follow the same beats as the CSS in OfficeScene.astro; the hero's tail past 1.005 is the reset
export const BEAT = { count: 0.604, rec: [0.606, 0.72], reset: 1.005 };
// the visitor is drawn at 4 paint depths (who-a outdoors, who-d doorway, who-o open office, who-m meeting room);
// these are the --j hand-overs, as in OfficeScene.astro's .who-* rules
export const WHO = ['who-a', 'who-d', 'who-o', 'who-m'], WHO_AT = [0.592, 0.627, 0.7757];
export const whoLayer = (j) => WHO[WHO_AT.filter((t) => j >= t).length];
export const journeyLabels = (j) => ({ count: j >= BEAT.count && j < BEAT.reset, rec: j >= BEAT.rec[0] && j <= BEAT.rec[1] });

// Hero loop: --j runs 0 -> 1 in 24 s, then on to 1.0625 (a 1.5 s fade-out tail) and starts over
export const heroJourney = (ms) => (ms / 24000) % 1.0625;

// The car park (OfficeScene.astro): two bays along the entry lane, the visitor's car (L x W x H to the roof, rear-left
// corner on the lane line y = LANE) and the car already parked in the far bay. In the iso view cars in one row overlap
// unless the ground gap beats their height, so they park 1.4u apart: their drawn silhouettes keep a strip of ground
// between them (tested). The .drive CSS reads DRIVE through inline vars.
export const CAR = { L: 2.8, W: 1.2, H: 1.05 };
export const BAYS = [5.1, 8.7, 12.3];
export const LANE = 10.6, STOP = 2.38; // the front stops on the stop line
export const DRIVE = { from: -5.2, stop: STOP - CAR.L, rest: 5.2, pull: -0.1 };
export const PARKED = [9.4, 10.575];
const smooth = (t) => t * t * (3 - 2 * t);
// the visitor's car at --j, as .drive in OfficeScene.astro: rear x eases out to the stop line, smoothsteps into the near bay,
// pulls in to the kerb with a small yaw (deg) that is gone again once parked
export function carAt(j) {
  const c1 = clamp01(j / 0.11), c2 = clamp01((j - 0.17) / 0.13), cn = clamp01((j - 0.27) / 0.035);
  const { from, stop, rest, pull } = DRIVE;
  return { x: from + (stop - from) * c1 * (2 - c1) + (rest - stop) * smooth(c2), y: LANE + pull * smooth(cn), yaw: -6 * Math.min(cn, 1 - cn) };
}

// Scroll smoothing (scroll mode): the displayed progress chases the scroll position, easing out (time constant tau, ms)
// and never faster than maxRate (per s). Frame-rate independent; never overshoots; works both ways.
export function approach(current, target, dt, { tau = 120, maxRate = Infinity } = {}) {
  const step = (target - current) * (1 - Math.exp(-dt / tau)), cap = (maxRate * dt) / 1000;
  return current + Math.sign(step) * Math.min(Math.abs(step), cap);
}
// one displayed p drives the stages, --j and the text, so they stay in sync. Its speed limit: a stage takes >= 1.2 s
// and the whole journey >= 9 s (where --j moves, p slows to match); the bare floor before cabling passes in ~0.2 s
// (capped too, so a fast frame can't jump far into cabling).
export const SMOOTH = { tau: 120, stage: 1.2, journey: 9, floor: 0.5 };
export function scrollRate(p) {
  if (p < STARTS[0]) return SMOOTH.floor;
  const h = 1e-4, dj = Math.max(journeySegment(p + h) - journeySegment(p), journeySegment(p) - journeySegment(p - h)) / h;
  return Math.min((STARTS[1] - STARTS[0]) / SMOOTH.stage, dj > 0 ? 1 / SMOOTH.journey / dj : Infinity);
}
