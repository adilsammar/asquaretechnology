import { test } from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
import { STAGES, STARTS, VB, FRAMES, CAM, cameraAt, fitCamera, clearArea } from '../src/lib/scene.js';

const same = (a, b, msg = '') => ['x', 'y', 'w', 'h'].forEach((k) => assert.ok(Math.abs(a[k] - b[k]) < 1e-9, `${msg} ${k}: ${a[k]} vs ${b[k]}`));
const FRAMES_PX = [{ w: 1440, h: 828 }, { w: 768, h: 947 }, { w: 375, h: 735 }, { w: 812, h: 298 }];

test('cameraAt holds the whole office before the story and at the end', () => {
  same(cameraAt(0), FRAMES.whole, 'p=0'); same(cameraAt(1), FRAMES.whole, 'p=1');
});
test("cameraAt holds each stage's framing mid-window", () => {
  STAGES.forEach((s, i) => same(cameraAt(STARTS[i] + 0.075), FRAMES[s], s));
});
test('cameraAt glides only near the stage boundaries', () => {
  STAGES.forEach((s, i) => {
    same(cameraAt(STARTS[i] + CAM.glide + 0.001), FRAMES[s], `${s} after its glide`);
    same(cameraAt(STARTS[i] - CAM.glide - 0.001), i ? FRAMES[STAGES[i - 1]] : FRAMES.whole, `before ${s}`);
  });
});
test('cameraAt is continuous: no jump between neighbouring scroll positions', () => {
  let prev = cameraAt(0);
  for (let p = 0.0005; p <= 1.00001; p += 0.0005) {
    const c = cameraAt(p), lim = 0.02 * VB[2];
    assert.ok(Math.abs(c.x + c.w / 2 - prev.x - prev.w / 2) < lim && Math.abs(c.y + c.h / 2 - prev.y - prev.h / 2) < lim, `centre jumps at ${p}`);
    assert.ok(Math.abs(c.w - prev.w) < lim && Math.abs(c.h - prev.h) < lim, `size jumps at ${p}`);
    prev = c;
  }
});
test('clearArea: the card on the left on wide or short frames, at the bottom on narrow ones', () => {
  same(clearArea({ w: 1440, h: 828 }), { x: 1440 * 0.38, y: 0, w: 1440 * 0.62, h: 828 });
  same(clearArea({ w: 375, h: 735 }), { x: 0, y: 0, w: 375, h: 735 * 0.58 });
  same(clearArea({ w: 812, h: 298 }), { x: 812 * 0.38, y: 0, w: 812 * 0.62, h: 298 });
});
test('fitCamera places every framing inside the clear area, centred, within the zoom cap', () => {
  for (const frame of FRAMES_PX) {
    const clear = clearArea(frame), cap = CAM.maxZoom * fitCamera(FRAMES.whole, frame, clear).s;
    for (const [name, r] of Object.entries(FRAMES)) {
      const { s, tx, ty } = fitCamera(r, frame, clear), X = (v) => tx + (v - VB[0]) * s, Y = (v) => ty + (v - VB[1]) * s;
      const [x0, x1, y0, y1] = [X(r.x), X(r.x + r.w), Y(r.y), Y(r.y + r.h)], at = `${name} @ ${frame.w}x${frame.h}`;
      const cropsSides = clear.x === 0; // upright frames may crop the far left/right edges to fill the height
      assert.ok((cropsSides || (x0 >= clear.x - 0.5 && x1 <= clear.x + clear.w + 0.5)) && y0 >= clear.y - 0.5 && y1 <= clear.y + clear.h + 0.5, `${at} outside the clear area`);
      assert.ok(Math.abs((x0 + x1) / 2 - (clear.x + clear.w / 2)) < 0.5 && Math.abs((y0 + y1) / 2 - (clear.y + clear.h / 2)) < 0.5, `${at} not centred`);
      assert.ok(s <= cap * 1.3 + 1e-9, `${at} zoom ${s} over the cap ${cap}`);
    }
  }
});
test('tall narrow frames: the picture fills the clear height (cropping its far edges, at most 1.3x the fit) instead of leaving blank bands', () => {
  const frame = { w: 630, h: 940 }, clear = clearArea(frame, { h: 300 });
  for (const [name, r] of Object.entries(FRAMES)) {
    const fit = Math.min(clear.w / r.w, clear.h / r.h), { s, ty } = fitCamera(r, frame, clear);
    assert.ok(s > fit - 1e-9 && s <= fit * 1.3 + 1e-9, `${name}: ${s} vs fit ${fit}`);
    const top = ty + (r.y - VB[1]) * s, bottom = top + r.h * s;
    assert.ok(top >= clear.y - 0.5 && bottom <= clear.y + clear.h + 0.5, `${name} stays inside the picture area vertically`);
  }
  const whole = fitCamera(FRAMES.whole, frame, clear);
  assert.ok(FRAMES.whole.h * whole.s > clear.h * 0.85, 'the whole office fills most of the picture height');
});
test('every framing lies within the scene viewBox', () => {
  for (const [name, r] of Object.entries(FRAMES))
    assert.ok(r.x >= VB[0] && r.y >= VB[1] && r.x + r.w <= VB[0] + VB[2] + 1e-9 && r.y + r.h <= VB[1] + VB[3] + 1e-9 && r.w > 0 && r.h > 0, name);
});

test('clearArea: short upright phones (iPhone SE, 375x476 frame) keep the card at the bottom; only landscape frames move it left', () => {
  same(clearArea({ w: 375, h: 476 }), { x: 0, y: 0, w: 375, h: 476 * 0.58 });
  same(clearArea({ w: 360, h: 483 }), { x: 0, y: 0, w: 360, h: 483 * 0.58 });
});
test('chase: entering the section (or a first frame) jumps straight to the scroll position instead of replaying the steps between', async () => {
  const { chase } = await import('../src/lib/scene.js');
  assert.equal(chase(null, 0.6, 16, { visible: true, wasVisible: true }), 0.6);
  assert.equal(chase(0, 0.6, 16, { visible: true, wasVisible: false }), 0.6, 'jumped in from off screen');
  assert.equal(chase(0.2, 0.6, 16, { visible: false, wasVisible: true }), 0.6, 'off screen');
  const c = chase(0.5, 0.6, 16, { visible: true, wasVisible: true });
  assert.ok(c > 0.5 && c < 0.6, `scrolling inside eases (${c})`);
});
test('the story cards stay reachable: no inert, inactive cards hidden by opacity only, focus shows its card', () => {
  const client = readFileSync('src/scripts/scene-client.js', 'utf8'), sec = readFileSync('src/components/SystemSection.astro', 'utf8');
  assert.doesNotMatch(client, /\.inert\b/);
  const cap = sec.match(/:global\(html\.js\) \.cap \{[^}]*\}/)[0];
  assert.doesNotMatch(cap, /visibility/);
  assert.match(sec, /\.cap:focus-within/);
});
test('the step dot animates only opacity and transform', () => {
  const sec = readFileSync('src/components/SystemSection.astro', 'utf8');
  const dot = sec.match(/\.sys__dot span \{[^}]*\}/)[0];
  assert.doesNotMatch(dot, /transition:[^;]*(background|color)/);
});
test('clearArea stops at the page edge on the right (r), like every other section', () => {
  same(clearArea({ w: 1440, h: 828 }, { w: 470, r: 80 }), { x: 470, y: 0, w: 890, h: 828 });
  same(clearArea({ w: 390, h: 700 }, { h: 300, r: 16 }), { x: 0, y: 0, w: 390, h: 400 }); // upright phones keep the full width
});
test('clearArea reserves exactly the room the step text needs, then fits the picture in the rest', () => {
  same(clearArea({ w: 375, h: 476 }, { h: 260 }), { x: 0, y: 0, w: 375, h: 216 });
  same(clearArea({ w: 1440, h: 828 }, { w: 470 }), { x: 470, y: 0, w: 970, h: 828 });
  same(clearArea({ w: 812, h: 298 }, { w: 300 }), { x: 300, y: 0, w: 512, h: 298 });
});
test('the step text is never clipped or scrolled: no inner scroll, the camera fits around the measured text', () => {
  const sec = readFileSync('src/components/SystemSection.astro', 'utf8'), client = readFileSync('src/scripts/scene-client.js', 'utf8');
  assert.doesNotMatch(sec, /overflow:\s*auto|max-block-size:\s*calc\(\(100svh/);
  assert.match(client, /clearArea\(frame, text\)/);
  assert.doesNotMatch(client, /tabindex/);
});
test('the camera re-measures the frame lazily (a resize or a motion setting change only marks it stale)', () => {
  const client = readFileSync('src/scripts/scene-client.js', 'utf8');
  assert.match(client, /addEventListener\('resize', \(\) => \{ frame = null;/);
  assert.match(client, /still\.addEventListener\('change', \(\) => \{ frame = null;/);
});
test('the story counts as pinned from the moment the frame sticks under the header', () => {
  assert.match(readFileSync('src/scripts/scene-client.js', 'utf8'), /r\.top <= pinTop/);
});

// ---------- the hero → story handoff and the dissect (docs/site/SYSTEM-ANIMATION.md §10.2) ----------
test('handoff: the hero drawing starts where it is, lands exactly on the story office, cross-fades at the end', async () => {
  const { handoff } = await import('../src/lib/scene.js');
  const S = { x: 760, y: 200, w: 730, h: 511 }, T = { x: 520, y: 140, w: 820, h: 575 }, Y1 = 900;
  const a = handoff(S, T, 0, 0);
  assert.deepEqual([a.x, a.y, a.k, a.hero, a.story], [0, 0, 1, 1, 0]);
  const b = handoff(S, T, 1, Y1); // pinned: the natural spot has scrolled up by Y1, the drawing sits on T
  assert.ok(Math.abs(S.x + b.x - T.x) < 1e-9 && Math.abs(S.y - Y1 + b.y - T.y) < 1e-9 && Math.abs(S.w * b.k - T.w) < 1e-9, 'lands on T');
  assert.equal(b.hero, 1); assert.equal(b.story, 0); // still the hero's drawing: the story's office is exactly under it now
  const after = handoff(S, T, 1.06, Y1 * 1.06); // the cross-fade runs only once both sit on T (after the pin)
  assert.ok(after.hero > 0 && after.hero < 1 && after.story > 0 && after.story < 1);
  assert.ok(Math.abs(S.y - Y1 * 1.06 + after.y - T.y) < 1e-9, 'held on T while it fades');
  const done = handoff(S, T, 1.12, Y1 * 1.12); assert.equal(done.hero, 0); assert.equal(done.story, 1);
  for (const u of [0.5, 0.8, 0.95, 0.999]) { const m = handoff(S, T, u, u * Y1); assert.ok(m.hero === 1 && m.story === 0, `no fade before the pin (${u})`); }
  const mid = handoff(S, T, 0.5, Y1 / 2);
  assert.ok(mid.hero === 1 && mid.story === 0, 'no double office mid-way');
  let prev = handoff(S, T, 0, 0);
  for (let u = 0.01; u <= 1.0001; u += 0.01) { const c = handoff(S, T, u, u * Y1); assert.ok(Math.abs(c.k - prev.k) < 0.05, `scale jumps at ${u}`); prev = c; }
});
test('dissect: the story opens on the complete office, the layers lift apart in the intro and drop back one step at a time', async () => {
  const { liveStages, STAGES, STARTS } = await import('../src/lib/scene.js');
  const at0 = liveStages(0), intro = liveStages(STARTS[0] - 0.001), end = liveStages(1);
  for (const s of STAGES) {
    assert.equal(at0.shown[s], 1, `${s} complete at the start`); assert.equal(at0.lift[s], 0);
    assert.ok(intro.shown[s] < 0.01 && intro.lift[s] > 0.99, `${s} lifted away by the end of the intro`);
    assert.equal(end.shown[s], 1); assert.equal(end.lift[s], 0);
  }
  const mid = liveStages(STARTS[2] + 0.075); // perimeter mid-window: cabling and network back, perimeter halfway down
  assert.equal(mid.lift.cabling, 0); assert.equal(mid.lift.network, 0);
  assert.ok(Math.abs(mid.lift.perimeter - 0.5) < 1e-9 && Math.abs(mid.shown.perimeter - 0.5) < 1e-9);
  assert.equal(mid.lift.av, 1);
});
