// Scroll progress p (0..1) through the "one system" section -> office scene state (docs/site/SYSTEM-ANIMATION.md §6.4, §7.2).
export const STAGES = ['cabling', 'network', 'security', 'perimeter', 'av'];
const STARTS = [0.10, 0.28, 0.46, 0.64, 0.82, 1];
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
