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
// HTML labels over the scroll scene follow the same beats as the CSS in OfficeScene.astro
export const BEAT = { count: 0.604, rec: [0.606, 0.72] };
