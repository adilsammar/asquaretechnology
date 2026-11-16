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
