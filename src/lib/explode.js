// Scroll progress p (0..1) through the "one system" section -> drawing state.
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const easeOutCubic = (t) => 1 - (1 - t) ** 3;

// translateY px for [av, security, network, power]: assembled at 0, fully exploded from p = 0.35.
export function layerOffsets(p, gap = 60) {
  const e = easeOutCubic(clamp(p / 0.35, 0, 1));
  return [-1.5, -0.5, 0.5, 1.5].map((k) => k * gap * e + 0); // + 0 turns -0 into 0
}

// Lit step in build order power, network, security, av; -1 while still exploding.
export function activeStep(p) {
  return p < 0.35 ? -1 : Math.min(3, Math.floor((p - 0.35) / 0.1625));
}
