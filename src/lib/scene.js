// Scroll progress p (0..1) through the "one system" section -> office scene state (docs/site/SYSTEM-ANIMATION.md §6.4,
// §7.2, §8.4, §9.5). Perimeter comes before cameras & access so the visitor's journey reads in order; the sixth step
// ("Out, recorded") has no devices of its own: it plays the way out.
export const STAGES = ['cabling', 'network', 'perimeter', 'security', 'av', 'out'];
export const STARTS = [0.10, 0.25, 0.40, 0.55, 0.70, 0.85, 1];
const EPS = 1e-9; // absorbs float error so a boundary like 0.1 + 0.18 lands on the next stage
const clamp01 = (v) => Math.min(1, Math.max(0, v));

export function stageProgress(p) {
  return Object.fromEntries(STAGES.map((s, i) => [s, clamp01((p - STARTS[i]) / (STARTS[i + 1] - STARTS[i]))]));
}

// -1 before cabling starts, else the index of the stage whose window holds p (out from 0.85 on).
export function activeStage(p) {
  return p + EPS < STARTS[0] ? -1 : STARTS.slice(1, STAGES.length).filter((s) => p + EPS >= s).length;
}

// Mobile stills: stages <= n complete, the rest absent.
export function upto(n) {
  return Object.fromEntries(STAGES.map((s, i) => [s, i <= n ? 1 : 0]));
}

// The round trip --j (§9.4) across the last four stages, once each stage's devices have appeared:
// [stage, sub-window start, end (fraction of the stage's own progress), --j from, --j to]
// perimeter: arrive, park, step out | cameras & access: walk, fingerprint, in | AV: the staff come in (OfficeScene
// CSS), then the meeting | out: back to the
// desks, exit fingerprint, drive out (the finale pulse runs after it, 0.85-1 of the stage)
const JOURNEY = [['perimeter', 0.4, 0.95, 0, 0.16], ['security', 0.3, 0.95, 0.16, 0.30], ['av', 0.3, 0.95, 0.30, 0.62], ['out', 0, 0.85, 0.62, 1]];
export function journeySegment(p) {
  const v = stageProgress(p);
  return JOURNEY.reduce((j, [s, a, b, j0, j1]) => { const t = clamp01((v[s] - a) / (b - a)); return t > 0 ? j0 + (j1 - j0) * t : j; }, 0);
}
// ---------- the scroll story's camera (docs/superpowers/specs/2026-11-16-scroll-story-camera-design.md) ----------
// The scene viewBox; framings are rectangles in it. The camera holds each stage's framing for most of its window and
// glides (smoothstep; centre linear, size geometric) across CAM.glide either side of each boundary, from and back to
// the whole office at the ends. fitCamera maps a framing into the part of the frame the caption card leaves clear.
export const VB = [-100, 40, 1016, 712];
export const CAM = { glide: 0.025, maxZoom: 3 };
const vp = (x, y, z = 0) => [410 + (x - y) * 34.64, 196 + (x + y) * 20 - z * 40]; // OfficeScene's projection
const frameOf = (x0, y0, x1, y1, top, pad = 16) => { // a floor area up to height top, projected, padded, in the viewBox
  const pts = [[x0, y0], [x1, y0], [x0, y1], [x1, y1]].flatMap(([x, y]) => [vp(x, y, 0), vp(x, y, top)]);
  const l = Math.max(VB[0], Math.min(...pts.map((q) => q[0])) - pad), t = Math.max(VB[1], Math.min(...pts.map((q) => q[1])) - pad);
  const r = Math.min(VB[0] + VB[2], Math.max(...pts.map((q) => q[0])) + pad), b = Math.min(VB[1] + VB[3], Math.max(...pts.map((q) => q[1])) + pad);
  return { x: l, y: t, w: r - l, h: b - t };
};
export const FRAMES = {
  whole: { x: VB[0], y: VB[1], w: VB[2], h: VB[3] },
  cabling: frameOf(0, 0, 14, 10, 3.6), // the ceiling trays across the office
  network: frameOf(0, 0, 10, 6.5, 3.6), // the comms room rack and the bench
  perimeter: frameOf(-0.7, 10, 12.4, 14.3, 2.7), // road, barrier, car park
  security: frameOf(-0.6, 6.5, 7, 12.2, 3.3), // from the car to the entrance: reader, doors, counting line
  av: frameOf(9.6, -0.2, 14, 4.2, 3.4, 24), // the meeting room, with a little of the office round it
  out: frameOf(-0.7, 8, 12.4, 14.3, 3.3), // exit reader and the car park
};
const KEYS = [[STARTS[0] - CAM.glide, 'whole'], ...STAGES.flatMap((st, i) => [[STARTS[i] + CAM.glide, st], [STARTS[i + 1] - CAM.glide * (i === STAGES.length - 1 ? 2 : 1), st]]), [1, 'whole']];
export function cameraAt(p) {
  const n = KEYS.findIndex(([k]) => k > p);
  if (n === 0) return FRAMES.whole; if (n < 0) return FRAMES.whole;
  const [[p0, a], [p1, b]] = [KEYS[n - 1], KEYS[n]], A = FRAMES[a], B = FRAMES[b];
  if (a === b) return A;
  const u = smooth(clamp01((p - p0) / (p1 - p0))), w = A.w * (B.w / A.w) ** u, h = A.h * (B.h / A.h) ** u;
  const cx = A.x + A.w / 2 + (B.x + B.w / 2 - A.x - A.w / 2) * u, cy = A.y + A.h / 2 + (B.y + B.h / 2 - A.y - A.h / 2) * u;
  return { x: cx - w / 2, y: cy - h / 2, w, h };
}
// the part of the frame the step text leaves clear: text on the left (wide or landscape frames), else at the bottom.
// text: the room the text column or band really takes (measured by scene-client.js); default 38% / 42%. r: the
// page's right content edge, so the picture stops where every other section stops (upright phones keep full width)
export const clearArea = ({ w, h }, text) => {
  if (w > 768 || w > h) { const tw = text?.w ?? w * 0.38; return { x: tw, y: 0, w: w - tw - (text?.r ?? 0), h }; }
  const th = text?.h ?? h * 0.42; return { x: 0, y: 0, w, h: h - th };
};
const fitScale = (r, c) => Math.min(c.w / r.w, c.h / r.h);
// Upright frames (text band at the bottom, clear.x 0): the picture may grow up to 1.3x past the fit to fill the
// clear height, cropping its far left and right edges, instead of leaving blank bands above and below it.
export function fitCamera(rect, frame, clear) {
  const fit = fitScale(rect, clear), fill = clear.x === 0 ? Math.min(clear.h / rect.h, fit * 1.3) : fit;
  const s = Math.min(Math.max(fit, fill), CAM.maxZoom * fitScale(FRAMES.whole, clear) * (clear.x === 0 ? 1.3 : 1));
  return { s, tx: clear.x + (clear.w - rect.w * s) / 2 - (rect.x - VB[0]) * s, ty: clear.y + (clear.h - rect.h * s) / 2 - (rect.y - VB[1]) * s };
}

// The hero → story handoff (SYSTEM-ANIMATION.md §10.2). u: 0 at the top of the page, 1 when the story pins. S: the
// hero drawing's viewport rect at scroll 0; T: where the story's office sits once pinned. Returns the transform for
// the hero drawing (translate x/y px from its natural spot, scale k from its top-left) and both opacities. The drawing
// glides over u 0 … 1 and is held on T after that; the cross-fade runs over u 1 … 1.12, when the story's office is
// pinned exactly under it, so the two never show apart.
export function handoff(S, T, u, scrolled) {
  const e = smooth(clamp01(u)), lerp = (a, b) => a + (b - a) * e, f = smooth(clamp01((u - 1) / 0.12));
  return {
    x: lerp(S.x, T.x) - S.x, y: lerp(S.y, T.y) - (S.y - scrolled), k: lerp(1, T.w / S.w),
    hero: 1 - f, story: f,
  };
}
// The dissect: the story opens on the complete office (the one that just arrived from the hero); over the intro the
// layers lift apart and fade (explode), then each stage's layer drops back into place as its window plays.
// shown: the --p-<stage> value the scene draws; lift: 0 in place … 1 fully lifted.
const EXPLODE = [0.035, STARTS[0] - 0.012]; // starts after the hand-over cross-fade
export function liveStages(p) {
  const v = stageProgress(p), x = smooth(clamp01((p - EXPLODE[0]) / (EXPLODE[1] - EXPLODE[0])));
  const shown = {}, lift = {};
  for (const st of STAGES) { shown[st] = Math.max(v[st], 1 - x); lift[st] = x * (1 - v[st]); }
  return { shown, lift };
}

// One frame of the displayed p chasing the scroll target. A first frame, or the section only now coming on screen
// (a jump, a dot, a restored scroll), lands straight on the target instead of replaying the steps in between.
export function chase(cur, target, dt, { visible, wasVisible }) {
  if (cur == null || !visible || !wasVisible) return target;
  const next = approach(cur, target, Math.min(Math.max(dt, 0), 64), { tau: SMOOTH.tau, maxRate: scrollRate(cur, target - cur) });
  return Math.abs(target - next) < 1e-4 ? target : next;
}

// Hero loop (§9.4): --j runs 0 -> 1 in 48 s, then on through a 1.5 s tail (1 -> 1.03125) and starts over
export const heroJourney = (ms) => ((ms / 1000) % (LOOP + TAIL)) / LOOP;

// The car park (OfficeScene.astro): two bays along the entry lane, the visitor's car (L x W x H to the roof, rear-left
// corner on the lane line y = LANE) and the car already parked in the far bay. In the iso view cars in one row overlap
// unless the ground gap beats their height, so they park 1.4u apart: their drawn silhouettes keep a strip of ground
// between them (tested). The .drive CSS reads DRIVE through inline vars.
// CAR_MODEL is the size the car is drawn at; every car on screen is scaled by CAR_S about its rear-left corner
// (the drive out: about its centre), so CAR is the size it takes up on the ground. A smaller car turns more easily
// across the two lanes.
export const CAR_MODEL = { L: 2.8, W: 1.2, H: 1.05 }, CAR_S = 0.8;
export const CAR = { L: CAR_MODEL.L * CAR_S, W: CAR_MODEL.W * CAR_S, H: CAR_MODEL.H * CAR_S };
export const BAYS = [5.1, 8.7, 12.3];
export const LANE = 10.6, STOP = 2.38; // the front stops on the stop line
export const DRIVE = { from: -5.2, stop: STOP - CAR.L, rest: 5.2, pull: -0.1 };
export const PARKED = [9.4, 10.575];
const smooth = (t) => t * t * (3 - 2 * t);
// the visitor's car arriving (Phase 3 timing, compressed into --j 0-0.30): rear x eases out to the stop line,
// smoothsteps into the near bay, pulls in to the kerb with a small yaw (deg) that is gone again once parked.
// a: it fades in off the road edge, and hands over to the drive out (carOut) once the visitor is back in.
export const KJ = 0.30 / 0.627;
export const CAR_SWAP = 40.6; // hero s: the parked car becomes the drive-out car (same pose, drawn per frame)
export function carAt(j) {
  const e = j / KJ, c1 = clamp01(e / 0.11), c2 = clamp01((e - 0.17) / 0.13), cn = clamp01((e - 0.27) / 0.035);
  const { from, stop, rest, pull } = DRIVE;
  const x = from + (stop - from) * c1 * (2 - c1) + (rest - stop) * smooth(c2);
  return { x, y: LANE + pull * smooth(cn), yaw: -6 * Math.min(cn, 1 - cn), a: j * LOOP >= CAR_SWAP ? 0 : clamp01((x + 4.6) / 1.2) };
}
// The drive out (§9.4 beat 13): it backs straight out of the bay, then drives one continuous move (easing in and
// out) round a smooth U-turn across both lanes into the exit lane and on to the exit barrier (ANPR read, boom up),
// then pulls away off the drawing's left edge. The heading always follows the direction of travel, so the car turns
// smoothly instead of rotating key to key. Centre x, y (u); heading deg (0 = +x).
export const ROAD_EDGE = 14.3; // the road's front kerb (exit lane 12.18 - 14.3, wide enough to turn in)
const OUT_Y0 = LANE + DRIVE.pull + CAR.W / 2, OUT_X0 = DRIVE.rest + CAR.L / 2;
export const EXIT = { t0: 40.9, back: 41.9, stop: 45.3, go: 45.95, t1: 47.9, xr: OUT_X0 - 0.3, xs: 2.95 + CAR.L / 2, xe: -6.5 };
// The path is a steering point AXLE behind the centre (as on a real car the rear follows inside the front): a half
// circle across both lanes, then straight on to the barrier. Constant turning rate, heading = direction of travel.
const AXLE = 0.5, R = 1.08, OUT_Y1 = OUT_Y0 + 2 * R;
const TURN = (() => { // polyline with cumulative length
  const x0 = EXIT.xr - AXLE, cy = OUT_Y0 + R, pts = [];
  for (let i = 0; i <= 90; i++) { const a = (Math.PI * i) / 90; pts.push([x0 + R * Math.sin(a), cy - R * Math.cos(a)]); }
  pts.push([EXIT.xs + AXLE, OUT_Y1]);
  const len = [0]; for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  return { pts, len };
})();
const along = (d) => { // the car's centre and heading at distance d along TURN (the point is AXLE behind the centre)
  const { pts, len } = TURN; let i = 1; while (i < len.length - 1 && len[i] < d) i++;
  const [A, B] = [pts[i - 1], pts[i]], k = clamp01((d - len[i - 1]) / (len[i] - len[i - 1] || 1));
  const r = Math.atan2(B[1] - A[1], B[0] - A[0]);
  return { x: A[0] + (B[0] - A[0]) * k + AXLE * Math.cos(r), y: A[1] + (B[1] - A[1]) * k + AXLE * Math.sin(r), h: (r * 180) / Math.PI };
};
export function carOut(t) {
  if (t < EXIT.t0 - 0.4 || t > EXIT.t1) return null;
  let p;
  if (t < EXIT.back) p = { x: OUT_X0 + (EXIT.xr - OUT_X0) * smooth(clamp01((t - EXIT.t0) / (EXIT.back - EXIT.t0))), y: OUT_Y0, h: 0 };
  else if (t < EXIT.go) p = along(TURN.len.at(-1) * smooth(clamp01((t - EXIT.back) / (EXIT.stop - EXIT.back))));
  else { const u = (t - EXIT.go) / (EXIT.t1 - EXIT.go); p = { x: EXIT.xs + (EXIT.xe - EXIT.xs) * u * u, y: OUT_Y1, h: 180 }; } // pulling away: accelerating
  return { ...p, a: clamp01((p.x + 4.2) / 1.4) };
}

// Scroll smoothing (scroll mode): the displayed progress chases the scroll position, easing out (time constant tau, ms)
// and never faster than maxRate (per s). Frame-rate independent; never overshoots; works both ways.
export function approach(current, target, dt, { tau = 120, maxRate = Infinity } = {}) {
  const step = (target - current) * (1 - Math.exp(-dt / tau)), cap = (maxRate * dt) / 1000;
  return current + Math.sign(step) * Math.min(Math.abs(step), cap);
}
// one displayed p drives the stages, --j and the text, so they stay in sync. Its natural pace: a stage takes >= 1.2 s
// and the whole round trip >= 16 s (where --j moves, p slows to match); the bare floor before cabling passes in
// ~0.2 s. When the picture is more than deadZone (about half a step) behind the scroll (a jump or a hard flick),
// the limit rises with the gap: catchUp * sqrt(gap - deadZone) is a constant-deceleration chase that brings it to
// within half a step in 2*sqrt(g - deadZone)/catchUp s (a 0.78 jump ~2.8 s), then the natural pace finishes the
// last part. So the text in view and the picture never disagree for long, while normal scrolling (gaps under the
// dead zone) keeps the natural pace.
export const SMOOTH = { tau: 120, stage: 1.2, journey: 16, floor: 0.5, catchUp: 0.6, deadZone: 0.08 };
export function scrollRate(p, gap = 0) {
  const chase = SMOOTH.catchUp * Math.sqrt(Math.max(0, Math.abs(gap) - SMOOTH.deadZone));
  if (p < STARTS[0]) return Math.max(SMOOTH.floor, chase);
  const h = 1e-4, dj = Math.max(journeySegment(p + h) - journeySegment(p), journeySegment(p) - journeySegment(p - h)) / h;
  return Math.max(chase, Math.min((STARTS[1] - STARTS[0]) / SMOOTH.stage, dj > 0 ? 1 / SMOOTH.journey / dj : Infinity));
}

// ---------- Phase 4 (§9): people on one timeline ----------
// Tracks are authored in hero seconds (--j x LOOP). A track is a list of legs from a start pose:
//   ['wait', t]                 hold until hero second t
//   ['go', [x, y, z?], v?, by?] walk there (straight, facing the leg); consecutive 'go' legs are one eased chain
//                               at speed v (u/s), or arriving at second `by`
//   ['sit', [x, y], face, pose] 0.36 s: half-crouch, then seated (pose 'psw' working | 'psl' listening)
//   ['stand', face?]            0.36 s: half-crouch, then standing
//   ['pose', p] / ['face', f]   change the static pose (e.g. 'prc' reach, 'pst' stand) / facing
//   ['jump', [x, y, z?], face?] move while hidden
// alpha is a separate [[t, a]...] curve (linear between keys).
export const LOOP = 48, TAIL = 1.5;
export const POSES = ['pst', 'pwa', 'pwb', 'prc', 'psw', 'psl', 'phf', 'pswb', 'pslb', 'phfb', 'pstb', 'pwab', 'pwbb', 'prcb']; // ...b: turned away
export const FACE = { '+x': [0, 0], '+y': [1, 0], '-x': [0, 1], '-y': [1, 1] }; // [mirror, back view] (§8.8)
const RAMP = 0.3, STEP = 0.6, SIT = 0.36; // ease in/out (s), gait stride (u), sit/stand (s)
const dist3 = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1], (b[2] ?? 0) - (a[2] ?? 0));
const faceOf = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1]; return Math.abs(dx) >= Math.abs(dy) ? (dx > 0 ? '+x' : '-x') : (dy > 0 ? '+y' : '-y'); };
// trapezoid speed profile: share f of the time ramping at each end
const trap = (u, f) => { const c = 1 / (1 - f); return u < f ? (c * u * u) / (2 * f) : u > 1 - f ? 1 - (c * (1 - u) ** 2) / (2 * f) : c * (u - f / 2); };
export function compile({ at, face, pose, v: v0 = 2.5, legs }) {
  const segs = []; let t = 0, p = [...at, at[2] ?? 0], f = face, ps = pose;
  const hold = (t1) => { if (t1 > t) segs.push({ t0: t, t1, kind: 'hold', p, face: f, pose: ps }); t = Math.max(t, t1); };
  for (let i = 0; i < legs.length; i++) {
    const [k, a, b, c] = legs[i];
    if (k === 'wait') hold(a);
    else if (k === 'pose') ps = a;
    else if (k === 'face') f = a;
    else if (k === 'jump') { p = [a[0], a[1], a[2] ?? 0]; if (b) f = b; }
    else if (k === 'sit' || k === 'stand') {
      const to = k === 'sit' ? [a[0], a[1], p[2]] : p, fs = (k === 'sit' ? b : a) ?? f;
      segs.push({ t0: t, t1: t + SIT, kind: k, p0: p, p1: to, face: fs, pose: k === 'sit' ? c : 'pst', from: ps });
      t += SIT; p = to; f = fs; ps = k === 'sit' ? c : 'pst';
    } else if (k === 'go') { // collect the chain
      const pts = [p]; let by = null, v = v0;
      for (; i < legs.length && legs[i][0] === 'go'; i++) { const [, q, vv, bb] = legs[i]; pts.push([q[0], q[1], q[2] ?? pts.at(-1)[2]]); if (vv) v = vv; if (bb) by = bb; }
      i--;
      const L = pts.slice(1).reduce((s, q, n) => s + dist3(pts[n], q), 0);
      const T = by != null ? by - t : L / v + RAMP;
      segs.push({ t0: t, t1: t + T, kind: 'walk', pts, L, f: Math.min(RAMP / T, 0.45) });
      t += T; p = pts.at(-1); f = faceOf(pts.at(-2), p); ps = 'pst';
    }
  }
  segs.push({ t0: t, t1: Infinity, kind: 'hold', p, face: f, pose: ps });
  return segs;
}
const lerp = (a, b, u) => a + (b - a) * u;
const alphaAt = (keys, t) => {
  if (!keys) return 1;
  const n = keys.findIndex(([k]) => k > t);
  if (n === 0) return keys[0][1]; if (n < 0) return keys.at(-1)[1];
  const [t0, a0] = keys[n - 1], [t1, a1] = keys[n]; return lerp(a0, a1, (t - t0) / (t1 - t0));
};
// state at hero second t: position, pose, facing, alpha
export function poseAt(segs, t, alpha) {
  const s = segs.find((g) => t < g.t1) ?? segs.at(-1);
  const a = alphaAt(alpha, t);
  if (s.kind === 'hold') return { p: s.p, pose: s.pose, face: s.face, a };
  const u = Math.min(1, Math.max(0, (t - s.t0) / (s.t1 - s.t0)));
  if (s.kind !== 'walk') { // half-crouch for the middle of the move, the end pose after it
    const p = s.p0.map((c, i) => lerp(c, s.p1[i], Math.min(1, u * 1.4)));
    return { p, pose: u < 0.25 ? s.from : u < 0.7 ? 'phf' : s.pose, face: s.face, a };
  }
  let d = trap(u, s.f) * s.L, n = 1;
  for (; n < s.pts.length - 1 && d > dist3(s.pts[n - 1], s.pts[n]); n++) d -= dist3(s.pts[n - 1], s.pts[n]);
  const A = s.pts[n - 1], B = s.pts[n], l = dist3(A, B) || 1, k = Math.min(1, d / l);
  const moved = trap(u, s.f) * s.L;
  return { p: A.map((c, i) => lerp(c, B[i], k)), pose: u >= 1 ? 'pst' : Math.floor(moved / STEP) % 2 ? 'pwb' : 'pwa', face: faceOf(A, B), a };
}

// The floor plan the people move on (u; OfficeScene.astro draws the same furniture)
const FAR = [4.9, 6.9, 8.9], FAR_Y = 4.05, NEAR_Y = 6.8; // bench chairs (far row faces +y, near row -y)
const MEET = [11.4, 12.2, 13.0], MEET_FAR = 1.15, MEET_NEAR = 2.95; // meeting chairs
export const LANE_X = 10.22; // the aisle east of the bench, through the meeting room's front door and down its west side
export const PRESENT = [LANE_X, 2.25]; // the visitor presents at the head of the table
export const OPERATOR = [12.2, 8.85]; // seated at the security desk, facing the video wall (-y)
const s = (e) => e * (0.30 / 0.627) * LOOP; // a Phase 3 beat (its --j) at its new hero second (beats 1-6 now fill 0-0.30)
// Staff (§9.1): four of the six bench desks, two around each end of the bench. Entry stagger 0 / 0.35 / 0.8 / 1.2 s
// (B, C, D, E), return stagger in a different order (D, C, E, B); speeds within ±8% of 2.5 u/s.
const IN = 14.6, OUT = 28.3; // IN after --j .30 (14.4 s): in the scroll story the staff are still seated as AV starts
export const CAST = {
  B: { pal: 1, at: [FAR[2], FAR_Y], face: '+y', pose: 'psw', v: 2.6, legs: [ // far 8.9 -> far 13.0 (front door, down the west side)
    ['wait', IN], ['stand', '+x'], ['go', [LANE_X, FAR_Y]], ['go', [LANE_X, 0.45]], ['go', [MEET[2], 0.45]], ['sit', [MEET[2], MEET_FAR], '+y', 'psl'],
    ['wait', OUT + 1.2], ['stand', '+x'], ['go', [13.72, MEET_FAR]], ['go', [13.72, 3.5]], ['go', [LANE_X, 3.5]], ['go', [LANE_X, FAR_Y]], ['go', [FAR[2], FAR_Y]], ['sit', [FAR[2], FAR_Y], '+y', 'psw']] },
  C: { pal: 2, at: [FAR[0], NEAR_Y], face: '-y', pose: 'psw', v: 2.4, legs: [ // near 4.9 -> near 12.2 (round the west end, side door)
    ['wait', IN + 0.35], ['stand', '-x'], ['go', [3.6, NEAR_Y]], ['go', [3.6, 3.5]], ['go', [MEET[1], 3.5]], ['sit', [MEET[1], MEET_NEAR], '-y', 'psl'],
    ['wait', OUT], ['stand', '+y'], ['go', [MEET[1], 3.5]], ['go', [3.6, 3.5]], ['go', [3.6, NEAR_Y]], ['go', [FAR[0], NEAR_Y]], ['sit', [FAR[0], NEAR_Y], '-y', 'psw']] },
  D: { pal: 3, at: [FAR[1], NEAR_Y], face: '-y', pose: 'psw', v: 2.55, legs: [ // near 6.9 -> near 13.0 (round the east end, front door)
    ['wait', IN + 0.8], ['stand', '+y'], ['go', [FAR[1], 7.45]], ['go', [LANE_X, 7.45]], ['go', [LANE_X, 3.5]], ['go', [MEET[2], 3.5]], ['sit', [MEET[2], MEET_NEAR], '-y', 'psl'],
    ['wait', OUT + 0.8], ['stand', '+y'], ['go', [MEET[2], 3.5]], ['go', [LANE_X, 3.5]], ['go', [LANE_X, 7.45]], ['go', [FAR[1], 7.45]], ['sit', [FAR[1], NEAR_Y], '-y', 'psw']] },
  E: { pal: 4, at: [FAR[1], FAR_Y], face: '+y', pose: 'psw', v: 2.35, legs: [ // far 6.9 -> far 11.4 (behind the bench, side door, down the west side)
    ['wait', IN + 1.2], ['stand', '-y'], ['go', [FAR[1], 3.5]], ['go', [LANE_X, 3.5]], ['go', [LANE_X, 0.45]], ['go', [MEET[0], 0.45]], ['sit', [MEET[0], MEET_FAR], '+y', 'psl'],
    ['wait', OUT + 0.35], ['stand', '-y'], ['go', [MEET[0], 0.45]], ['go', [LANE_X, 0.45]], ['go', [LANE_X, 3.5]], ['go', [FAR[1], 3.5]], ['sit', [FAR[1], FAR_Y], '+y', 'psw']] },
  O: { pal: 5, at: OPERATOR, face: '-y', pose: 'psw', legs: [] },
  V: { at: [6.35, 11.6, -0.3], face: '+y', pose: 'pst', v: 2.8, // the visitor: Phase 3's arrival (re-timed), then the meeting and the way out
    alpha: [[0, 0], [s(0.345), 0], [s(0.36), 1], [s(0.5861), 1], [s(0.5906), 0], [s(0.5936), 0], [s(0.5996), 1], [36.0, 1], [36.3, 0], [36.6, 0], [36.9, 1], [40.1, 1], [40.4, 0]],
    legs: [
      ['wait', s(0.345)], ['go', [6.35, 12.05], 0, s(0.37)],
      ['wait', s(0.42)], ['go', [4.7, 12.05]], ['go', [4.7, 10.55]], ['go', [4.7, 10.35, -0.18]], ['go', [0.05, 10.35], 0, s(0.5392)],
      ['wait', s(0.542)], ['pose', 'prc'], ['wait', s(0.584)], ['pose', 'pst'], ['go', [-0.45, 10.35], 0, s(0.5906)],
      ['jump', [-0.05, 8.5, 0], '+x'], ['wait', s(0.5936)], ['go', [1.6, 8.5]], // in through the doors, past the counting line
      ['wait', 16.0], ['go', [LANE_X, 8.5]], // waits in reception while the staff clear the near desks, then on
      ['wait', 19.6], ['go', [...PRESENT]], ['face', '+x'], ['wait', 22.6], ['pose', 'prc'], ['wait', OUT - 0.1], ['pose', 'pst'], // presents
      ['go', [LANE_X, 8.5]], ['go', [0.6, 8.5]], ['go', [0.6, 9.47]], ['jump', [0.6, 9.47, 0], '+y'], // to the exit reader
      ['wait', 34.6], ['pose', 'prc'], ['wait', 35.3], ['pose', 'pst'], ['go', [0.6, 8.6]], ['go', [-0.35, 8.6], 0, 36.3],
      ['jump', [-0.45, 10.35, -0.18], '+x'], ['wait', 36.6], ['go', [4.7, 10.35]], ['go', [4.7, 10.55, -0.3]], ['go', [4.7, 12.05]], ['go', [6.35, 12.05], 0, 39.9],
      ['jump', [6.35, 12.05, -0.3], '-y'], ['wait', 40.0], ['go', [6.35, 11.6], 0, 40.4]] },
};
for (const c of Object.values(CAST)) c.segs = compile(c);

// the paint slot that draws a person where they stand (the scene paints back to front, so each person is drawn in
// a few layers and shows the one that matches their place): outdoors, doorway, open office (o), behind the bench (fb),
// a far bench chair (f0..f2), the near bench row (nr), the meeting room: west side + behind the far chairs (m0..m3),
// a near meeting chair (mn), the room's front aisle and east side (m), the operator's desk (op)
const k = (xs, x, y, back) => xs.filter((c) => (y < back ? c < x - 0.6 : c <= x + 0.05)).length;
export function slotOf(who, [x, y]) {
  if (who === 'O') return 'op';
  if (y >= 10 || x < 0) return 'a';
  if (x > 10 && y < 3.8) return y >= 3.1 || x > 13.45 ? 'm' : y > 2.6 && x > 10.9 ? 'mn' : `m${k(MEET, x, y, 0.85)}`;
  if (x < 1.7 && y > 7) return 'd';
  if (x >= 10 || y > 7.2) return 'o';
  if (y < 3.75) return 'fb';
  if (y < 4.4) return x < 3.9 ? 'fb' : `f${k(FAR, x, y, 0) - 1}`;
  return 'nr';
}
// a person at hero second t: position, pose index, facing (mirror, back), alpha, paint slot, head + typing nudges (px)
// (memoised for the last t: one frame asks for each person from the painter, beats() and the doors)
let memoT = NaN, memo = {};
export function personAt(who, t) {
  if (t !== memoT) { memoT = t; memo = {}; }
  return (memo[who] ??= personNow(who, t));
}
function personNow(who, t) {
  const c = CAST[who], st = poseAt(c.segs, t, c.alpha);
  const seated = st.pose === 'psw' || st.pose === 'psl', h = (who.charCodeAt(0) * 7.31) % 1; // a per-person phase
  let hx = 0, hy = 0, ty = 0;
  if (st.pose === 'psw') { // typing in irregular bursts; now and then a glance aside
    const P = 1.7 + 0.9 * h, q = (t + h * 5) % P;
    ty = q < P * 0.6 && Math.floor(t * 7 + h * 3) % 2 ? 1 : 0;
    if ((t + h * 11) % (6 + 3 * h) < (who === 'O' ? 2.2 : 0.9)) hx = who === 'O' ? -1 : 0.8;
  } else if (st.pose === 'psl') { // listening: turned toward the presenter, one small nod each
    hx = -1; const nod = 24.2 + h * 3.2; if (t > nod && t < nod + 0.45) hy = 1.2;
  }
  const back = FACE[st.face][1], away = back && POSES.includes(`${st.pose}b`); // facing away: the turned-away pose
  return { x: st.p[0], y: st.p[1], z: st.p[2], ps: POSES.indexOf(away ? `${st.pose}b` : st.pose), mir: FACE[st.face][0], back: FACE[st.face][1], a: st.a, slot: slotOf(who, st.p), seated, hx, hy, ty };
}

// ---------- beats: every --j-derived value the scene's CSS reads (§9.6: written by scene-client.js only on the
// elements that read it, data-v="name ..."; the markup carries the values for its default frame) ----------
const c01 = (v) => Math.min(1, Math.max(0, v));
const win = (x, a, b, up, down) => c01(Math.min((x - a) / up, (b - x) / down)); // 0 -> 1 over [a, a+up], back by b
const sm = (t) => t * t * (3 - 2 * t);
// a sliding door opens while anyone is within reach of it
const DOORS = { sd1: [10.5, 3.8], sd2: [10, 3.4] };
// The security video wall (§9.3), 3 x 2 tiles of 37.3 x 38 px: four cameras (car park, entrance, open office, meeting
// room), each a little plan of its zone [x0, y0, x1, y1] (u) drawn into [left, top, right, bottom] of the tile; the
// visitor's dot (and the car in the car park) move on them, and the tile the visitor is in gets the accent border.
// Checked in this order, so the entrance camera wins at the door.
export const WALL = [
  { k: 1, zone: [-0.6, 7, 2, 10.6], box: [6, 6, 31, 33] },
  { k: 4, zone: [10, 0, 14, 3.8], box: [5, 6, 32, 32] },
  { k: 3, zone: [0, 3.8, 11, 9.8], box: [4, 7, 33, 33] },
  { k: 0, zone: [-1.5, 10, 13, 13.5], box: [3, 9, 34, 31] },
];
// map a floor point onto a camera tile, clamped to the tile so a marker can never slide off the wall
const onTile = ({ zone: [x0, y0, x1, y1], box: [a0, b0, a1, b1] }, x, y) => [a0 + c01((x - x0) / (x1 - x0)) * (a1 - a0), b0 + c01((y - y0) / (y1 - y0)) * (b1 - b0)];
const inZone = ({ zone: [x0, y0, x1, y1] }, x, y) => x >= x0 && x <= x1 && y >= y0 && y <= y1;
export const EVENTS = { entry: s(0.604), exit: 36.05 }; // recorded: the visitor crosses the counting line, in and out
// HTML labels: "In +1" from the entry crossing, "Out +1" from the exit (both until the hero's reset), "Entry recorded"
// and "Exit recorded" for a moment after each
export const BEAT = { reset: 1.008 };
export const journeyLabels = (j) => {
  const t = j * LOOP, live = j < BEAT.reset;
  return { count: live && t >= EVENTS.entry, out: live && t >= EVENTS.exit, rec: t >= EVENTS.entry + 0.05 && t < EVENTS.entry + 2.8, exit: t >= EVENTS.exit + 0.05 && t < EVENTS.exit + 2.8 };
};
const MEETING = { flash: 22.95, logo: 23.6, end: 28.0 };
export function beats(j) {
  const t = j * LOOP, e = j / KJ, B = {}; // e: Phase 3's --j, for the arrival beats re-timed into 0-0.30
  const rs = c01((1.028 - j) / 0.02); // hero reset tail: the last few states fade before the loop starts again
  const v = personAt('V', t), car = carAt(j), out = carOut(t);
  // the visitor's car arriving (drawn per frame by CSS from these), its lights, door, indicators, plate scan, brackets
  B.cx = (car.x - car.y + LANE) * 34.64; B.cy = (car.x + car.y - LANE) * 20; B.cr = car.yaw; B.ca = car.a;
  B.hl = c01((0.316 - e) / 0.01);
  B.dr = Math.max(win(e, 0.335, 0.39, 0.012, 0.012), win(t, 39.85, 40.55, 0.25, 0.22));
  B.ind = Math.max(win(e, 0.398, 0.41, 0.003, 0.003), win(t, 39.1, 39.45, 0.05, 0.05)); // lock / unlock blink
  B.psx = c01((e - 0.115) / 0.03); B.pso = win(e, 0.113, 0.148, 0.003, 0.003);
  const q = c01((e - 0.03) / 0.02);
  B.tko = q * c01((0.46 - e) / 0.02); B.tks = 1.3 - 0.3 * q - 0.45 * c01((e - 0.31) / 0.025);
  // barrier: the entry boom lifts for the arriving car; the exit boom for the leaving one; ANPR reads both
  B.bq = sm(win(e, 0.152, 0.265, 0.02, 0.025)); B.bq2 = sm(win(t, 45.45, 47.65, 0.45, 0.55)); // down only once the rear is past it (46.95 s)
  B.scan = win(e, 0.108, 0.168, 0.006, 0.01); B.scan2 = win(t, 45.15, 45.75, 0.12, 0.25);
  B.tick = Math.max(c01((e - 0.145) / 0.012) * c01((0.21 - e) / 0.02), win(t, 45.4, 46.4, 0.25, 0.3));
  B.tka = Math.max(c01((0.21 - e) / 0.02), win(t, 45.35, 46.4, 0.05, 0.3));
  // the visitor outdoors: tracking brackets; the PTZ follows them (angle and reach to their feet)
  const outside = Math.max(win(e, 0.425, 0.586, 0.01, 0.004), win(t, 36.7, 40.2, 0.3, 0.2));
  B.ptrk = outside;
  B.fol = Math.max(win(e, 0.415, 0.595, 0.01, 0.01), win(t, 36.6, 40.3, 0.3, 0.3));
  const fx = (v.x - v.y + 10.4) * 34.64, fy = (v.x + v.y - 10.6) * 20 - (v.z - 2.66) * 40;
  B.fa = (Math.atan2(fy, fx) * 180) / Math.PI; B.fs = Math.hypot(fx, fy) / 200;
  // entrance reader on the pier (in), the exit reader inside by the near jamb (out), the door, counting, recording
  B.fph = win(e, 0.546, 0.586, 0.004, 0.006); B.fpw = win(e, 0.548, 0.586, 0.018, 0.004); B.fpl = win(e, 0.567, 0.626, 0.001, 0.001);
  B.xph = win(t, 34.75, 35.35, 0.1, 0.15); B.xpw = win(t, 34.8, 35.35, 0.4, 0.1); B.xpl = win(t, 35.05, 36.5, 0.02, 0.02);
  B.ed = sm(Math.max(win(e, 0.574, 0.626, 0.014, 0.014), win(t, 35.1, 36.55, 0.3, 0.3)));
  B.fl = Math.max(win(e, 0.603, 0.62, 0.003, 0.01), win(t, EVENTS.exit, EVENTS.exit + 0.4, 0.07, 0.2));
  B.rec = c01((e - 0.603) * 1e3) * rs;
  // the meeting (beat 8): display flash, picture, the logo; standby when the meeting ends; the video bar light
  B.mf = 0.6 * win(t, MEETING.flash, MEETING.flash + 0.35, 0.08, 0.2);
  B.boot = c01((t - MEETING.flash - 0.15) / 0.35) * (1 - 0.7 * c01((t - MEETING.end) / 0.8));
  B.logo = c01((t - MEETING.logo) / 0.8) * (1 - c01((t - MEETING.end) / 0.6));
  B.bar = c01((t - MEETING.flash) * 20) * (1 - c01((t - MEETING.end) * 5));
  // loupes (scroll mode) at their arrival beats
  B.lpl = win(e, 0.06, 0.25, 0.02, 0.02); B.lfp = win(e, 0.5, 0.64, 0.02, 0.02); B.lpc = win(e, 0.585, 0.7, 0.01, 0.02);
  B.fq = win(e, 0.541, 0.578, 0.006, 0.006); B.rg = e - 0.548; B.fso = win(e, 0.548, 0.566, 0.002, 0.002); B.fsy = c01((e - 0.548) / 0.018);
  B.lpm = c01((e - 0.5945) / 0.013); B.lpg = c01((e - 0.567) * 1e3);
  // the video wall: the visitor's dot on the camera whose zone they are in (the car park while they drive)
  // driving = the car is in the car-park camera's view (once it leaves the zone the marker and live tile drop)
  const driving = v.a < 0.5 && (out ? inZone(WALL[3], out.x, out.y) : car.a > 0.5);
  const tile = v.a > 0.5 ? WALL.find((w) => inZone(w, v.x, v.y)) : driving ? WALL[3] : null;
  const cxy = out ? [out.x, out.y] : [car.x + CAR.L / 2, car.y + CAR.W / 2];
  for (const w of WALL) {
    const [a, b] = w.k === 0 && driving ? onTile(w, ...cxy) : onTile(w, v.x, v.y);
    B[`vk${w.k}`] = tile === w ? 1 : 0; B[`vx${w.k}`] = a; B[`vy${w.k}`] = b; B[`vo${w.k}`] = tile === w ? 1 : 0;
  }
  const [ca, cb] = onTile(WALL[3], ...cxy);
  B.cx0 = ca; B.cy0 = cb; B.co0 = out ? (driving ? out.a : 0) : car.a;
  const ev = (at) => sm(c01((t - at) / 0.6));
  B.lg = ev(EVENTS.entry) + ev(EVENTS.exit);
  B.lgn = Math.max(win(t, EVENTS.entry, EVENTS.entry + 3, 0.3, 0.6), win(t, EVENTS.exit, EVENTS.exit + 3, 0.3, 0.6));
  B.la = c01(j / 0.006) * rs;
  // sliding doors open while anyone is close
  const near = Object.keys(CAST).filter((w) => w !== 'O').map((w) => personAt(w, t)).filter((p) => p.a > 0.5);
  for (const [k, [dx, dy]] of Object.entries(DOORS)) B[k] = sm(c01(Math.max(0, ...near.map((p) => (1.25 - Math.hypot(p.x - dx, p.y - dy)) / 0.5))));
  return B;
}
// a person's inline style for one frame (iso: 1u = 40 viewBox px); OfficeScene.astro and scene-client.js share it
const px = (v) => Math.round(v * 10) / 10;
export const personCss = (st) => `transform:translate(${px((st.x - st.y) * 34.64)}px,${px((st.x + st.y) * 20 - st.z * 40)}px);opacity:${+st.a.toFixed(3)};--d${st.ps}:inline;--mir:${st.mir};--back:${st.back};--hx:${st.hx};--hy:${st.hy};--ty:${st.ty}`;

// The visitor's car at any heading h (deg), for the drive out: the car symbol of OfficeScene.astro (same profiles,
// windows, wheels, lamps) rebuilt for that heading, in px about its centre on the ground. Faces are culled and toned
// by where they face, as there; lamps: headlights on the front when it shows, tail lights on the back.
const CU = 40, CC = 0.866;
const iso = (x, y, z = 0) => [(x - y) * CU * CC, ((x + y) * CU) / 2 - z * CU];
const BODY = [[0, 0.16], [CAR_MODEL.L, 0.16], [CAR_MODEL.L, 0.42], [CAR_MODEL.L - 0.2, 0.58], [0.04, 0.62], [0, 0.56]];
const CABIN = [[0.1, 0.6], [2.04, 0.6], [1.52, 1.04], [0.28, 1.05]];
const sty = (v) => ` style="fill:var(${v});stroke:var(--edge-s, var(--line));stroke-width:.7;stroke-linejoin:round"`;
export function carSvg(h, { lights = 0, track = 0 } = {}) {
  const a = (h * Math.PI) / 180, co = Math.cos(a), si = Math.sin(a), { L, W } = CAR_MODEL; // drawn full size, scaled by CAR_S on screen
  const w = (x, y, z) => iso((x - L / 2) * co - (y - W / 2) * si, (x - L / 2) * si + (y - W / 2) * co, z); // car-local -> px
  const poly = (pts) => `M${pts.map((p) => w(...p).map((v) => v.toFixed(1)).join(' ')).join('L')}Z`;
  const vis = (nx, ny, nz) => nx + ny + nz > 1e-6;
  const tone = (nx, ny, nz) => (nz >= Math.hypot(nx, ny) ? 't' : ny > nx ? 'l' : 'r');
  const prism = (prof, y0, y1) => {
    const cx = prof.reduce((s, p) => s + p[0], 0) / prof.length, cz = prof.reduce((s, p) => s + p[1], 0) / prof.length;
    let out = prof.map(([x1, z1], i) => {
      const [x2, z2] = prof[(i + 1) % prof.length];
      let nx = z2 - z1, nz = x1 - x2;
      if (nx * ((x1 + x2) / 2 - cx) + nz * ((z1 + z2) / 2 - cz) < 0) { nx = -nx; nz = -nz; }
      const n = [nx * co, nx * si, nz];
      return vis(...n) ? `<path${sty(`--v-${tone(...n)}`)} d="${poly([[x1, y0, z1], [x2, y0, z2], [x2, y1, z2], [x1, y1, z1]])}"/>` : '';
    }).join('');
    for (const [y, s] of [[y1, 1], [y0, -1]]) { const n = [-si * s, co * s, 0]; if (vis(...n)) out += `<path${sty(`--v-${tone(...n)}`)} d="${poly(prof.map(([x, z]) => [x, y, z]))}"/>`; }
    return out;
  };
  // flat detail on a vertical plane through car-local point o, its a-axis along car-local (ax, ay), b down (px)
  const plane = (o, ax, ay, body) => { const [px, py] = w(...o), [ux, uy] = [ax * co - ay * si, ax * si + ay * co];
    return `<g transform="matrix(${((ux - uy) * CC).toFixed(3)} ${((ux + uy) / 2).toFixed(3)} 0 1 ${px.toFixed(1)} ${py.toFixed(1)})">${body}</g>`; };
  const side = co - si > 0 ? W : 0, sideIn = side ? W - 0.07 : 0.07; // the long side we see
  const front = co + si > 0, back = -co - si > 0;
  // contact shadow on the ground
  const [gx, gy] = w(0, 0, 0), [ux, uy] = [co, si], [vx, vy] = [-si, co];
  let svg = `<g transform="matrix(${((ux - uy) * CC).toFixed(3)} ${((ux + uy) / 2).toFixed(3)} ${((vx - vy) * CC).toFixed(3)} ${((vx + vy) / 2).toFixed(3)} ${gx.toFixed(1)} ${gy.toFixed(1)})"><rect x="-5" y="-4" width="${L * CU + 10}" height="${W * CU + 8}" rx="10" style="fill:var(--ao)"/>` +
    (lights ? `<path d="M${L * CU} 6L${L * CU} 42L${(L + 2.8) * CU} 62L${(L + 2.8) * CU} -14Z" style="fill:var(--white);opacity:${(0.13 * lights).toFixed(2)}"/>` : '') + '</g>';
  svg += prism(BODY, 0, W) + prism(CABIN, 0.07, W - 0.07);
  if (front) svg += `<path style="fill:var(--vg)" d="${poly([[1.6, 0.14, 0.97], [1.6, W - 0.14, 0.97], [1.95, W - 0.14, 0.67], [1.95, 0.14, 0.67]])}"/>`;
  svg += plane([0, sideIn, 0], 1, 0, '<path style="fill:var(--vg)" d="M11.2 -26.4L14.6 -39.2H60.4L74.4 -26.4Z"/><path style="stroke:var(--v-l);stroke-width:2.6" d="M41 -26V-40"/>');
  svg += [0.56, 2.3].map((x) => plane([x, side, 0.22], 1, 0, '<circle r="8.6" style="fill:var(--tyre)"/><circle r="3.6" style="fill:var(--d-r)"/>')).join('');
  if (front) svg += plane([L, W, 0.42], 0, -1, `<rect class="hd" x="2" y="1" width="9" height="3.6" rx="1.2"/><rect class="hd" x="37" y="1" width="9" height="3.6" rx="1.2"/>` +
    `<rect x="14" y="1.2" width="20" height="2.4" style="fill:var(--tyre)"/><rect x="15" y="5" width="18" height="4.6" rx=".6" style="fill:var(--white);stroke:var(--line);stroke-width:.6"/>`);
  if (back) svg += plane([0, 0, 0.42], 0, 1, `<rect class="tl" x="2" y="1" width="9" height="3.6" rx="1.2"/><rect class="tl" x="37" y="1" width="9" height="3.6" rx="1.2"/>` +
    `<rect x="15" y="5" width="18" height="4.6" rx=".6" style="fill:var(--white);stroke:var(--line);stroke-width:.6"/>`);
  if (track) { // tracking brackets round the drawn car (screen box)
    const pts = [0, L].flatMap((x) => [0, W].flatMap((y) => [0, 1.05].map((z) => w(x, y, z))));
    const [x0, x1] = [Math.min(...pts.map((p) => p[0])) - 8, Math.max(...pts.map((p) => p[0])) + 8], [y0, y1] = [Math.min(...pts.map((p) => p[1])) - 8, Math.max(...pts.map((p) => p[1])) + 8];
    const f = (v) => v.toFixed(1);
    svg += `<path class="trk2" style="opacity:${track.toFixed(2)}" d="M${f(x0)} ${f(y0 + 14)}V${f(y0)}H${f(x0 + 14)}M${f(x1 - 14)} ${f(y0)}H${f(x1)}V${f(y0 + 14)}M${f(x1)} ${f(y1 - 14)}V${f(y1)}H${f(x1 - 14)}M${f(x0 + 14)} ${f(y1)}H${f(x0)}V${f(y1 - 14)}"/>`;
  }
  return svg;
}
