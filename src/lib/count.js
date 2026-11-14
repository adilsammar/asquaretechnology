// Count-up value at progress t (0..1, clamped), eased out.
const easeOutCubic = (t) => 1 - (1 - t) ** 3;
export const countAt = (target, t) => Math.round(target * easeOutCubic(Math.min(1, Math.max(0, t))));
