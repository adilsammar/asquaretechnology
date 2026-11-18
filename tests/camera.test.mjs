import { test } from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
import { STAGES, STARTS, VB, VIEW, LIFT, CAM, fitCamera, clearArea } from '../src/lib/scene.js';

const same = (a, b, msg = '') => ['x', 'y', 'w', 'h'].forEach((k) => assert.ok(Math.abs(a[k] - b[k]) < 1e-9, `${msg} ${k}: ${a[k]} vs ${b[k]}`));
const FRAMES_PX = [{ w: 1440, h: 828 }, { w: 768, h: 947 }, { w: 375, h: 735 }, { w: 812, h: 298 }];

test('no zoom: the camera shows one fixed view, the whole office plus headroom for the lifted layers', () => {
  assert.ok(VIEW.x <= VB[0] && VIEW.x + VIEW.w >= VB[0] + VB[2] && VIEW.y + VIEW.h >= VB[1] + VB[3], 'the whole office');
  assert.ok(VB[1] - VIEW.y >= 40 && VB[1] - VIEW.y <= 120, 'a little air above the building (layers fall in from above the frame)');
});
test('clearArea: the text on the left on landscape frames, below the picture on upright ones (any width)', () => {
  same(clearArea({ w: 820, h: 1000 }), { x: 0, y: 0, w: 820, h: 1000 * 0.58 }); // a tall tablet: text below
  same(clearArea({ w: 1440, h: 828 }), { x: 1440 * 0.38, y: 0, w: 1440 * 0.62, h: 828 });
  same(clearArea({ w: 375, h: 735 }), { x: 0, y: 0, w: 375, h: 735 * 0.58 });
  same(clearArea({ w: 812, h: 298 }), { x: 812 * 0.38, y: 0, w: 812 * 0.62, h: 298 });
});
test('fitCamera places the view inside the clear area, centred, within the zoom cap', () => {
  for (const frame of FRAMES_PX) {
    const clear = clearArea(frame), cap = CAM.maxZoom * fitCamera(VIEW, frame, clear).s;
    for (const [name, r] of Object.entries({ view: VIEW })) {
      const { s, tx, ty } = fitCamera(r, frame, clear), X = (v) => tx + (v - VB[0]) * s, Y = (v) => ty + (v - VB[1]) * s;
      const [x0, x1, y0, y1] = [X(r.x), X(r.x + r.w), Y(r.y), Y(r.y + r.h)], at = `${name} @ ${frame.w}x${frame.h}`;
      assert.ok(x0 >= clear.x - 0.5 && x1 <= clear.x + clear.w + 0.5 && y0 >= clear.y - 0.5 && y1 <= clear.y + clear.h + 0.5, `${at} outside the clear area`);
      assert.ok(Math.abs((x0 + x1) / 2 - (clear.x + clear.w / 2)) < 0.5 && Math.abs((y0 + y1) / 2 - (clear.y + clear.h / 2)) < 0.5, `${at} not centred`);
      assert.ok(s <= cap + 1e-9, `${at} zoom ${s} over the cap ${cap}`);
    }
  }
});
test('no crop on any screen: the whole view always fits inside its area (upright phones and tablets too)', () => {
  for (const frame of [{ w: 390, h: 760 }, { w: 540, h: 900 }, { w: 630, h: 940 }, { w: 768, h: 950 }]) {
    const clear = clearArea(frame, { h: 280 }), { s, tx } = fitCamera(VIEW, frame, clear);
    assert.ok(tx >= clear.x - 0.5 && tx + VIEW.w * s <= clear.x + clear.w + 0.5, `${frame.w}x${frame.h}: sides inside`);
  }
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
test('one pinned screen: scroll splits into the hero phase (q) and the story (p)', async () => {
  const { splitProgress } = await import('../src/lib/scene.js');
  assert.deepEqual(splitProgress(0, 0.2), { q: 0, p: 0 });
  assert.deepEqual(splitProgress(0.1, 0.2), { q: 0.5, p: 0 });
  assert.deepEqual(splitProgress(0.2, 0.2), { q: 1, p: 0 });
  const m = splitProgress(0.6, 0.2); assert.ok(m.q === 1 && Math.abs(m.p - 0.5) < 1e-9);
  assert.deepEqual(splitProgress(1, 0.2), { q: 1, p: 1 });
});
test('hero phase: the hero becomes the story in place, never an empty screen', async () => {
  const { heroPhaseAt } = await import('../src/lib/scene.js');
  const a = heroPhaseAt(0), z = heroPhaseAt(1);
  assert.deepEqual([a.copy, a.intro, a.dusk, a.glide, a.story, a.hero], [1, 0, 1, 0, 0, 1]);
  assert.deepEqual([z.copy, z.intro, z.dusk, z.glide, z.story, z.hero], [0, 1, 0, 1, 1, 0]);
  for (let q = 0; q <= 1.0001; q += 0.01) {
    const h = heroPhaseAt(q);
    assert.ok(h.copy + h.intro >= 0.2, `some text on screen at q ${q.toFixed(2)} (${h.copy.toFixed(2)} + ${h.intro.toFixed(2)})`);
    if (h.copy > 0.1 && h.intro > 0.1) assert.ok(h.introY - h.copyY >= 150, `the two texts pass each other, never stacked (q ${q.toFixed(2)})`);
    assert.ok(h.hero + h.story >= 0.99, `an office on screen at q ${q.toFixed(2)}`);
    assert.ok(h.story === 0 || h.glide === 1, `the light office shows only once the drawing has arrived (q ${q.toFixed(2)})`);
  }
});
test('glide: the hero drawing moves from its hero spot to the story office (frame coordinates)', async () => {
  const { handoff } = await import('../src/lib/scene.js');
  const S = { x: 760, y: 200, w: 730, h: 511 }, T = { x: 520, y: 220, w: 820, h: 575 };
  const a = handoff(S, T, 0), b = handoff(S, T, 1);
  assert.deepEqual([a.x, a.y, a.k], [0, 0, 1]);
  assert.ok(Math.abs(S.x + b.x - T.x) < 1e-9 && Math.abs(S.y + b.y - T.y) < 1e-9 && Math.abs(S.w * b.k - T.w) < 1e-9);
});
test('dissect: complete office first; the layers disappear in place (top first), then each drops in from above as its step plays', async () => {
  const { liveStages } = await import('../src/lib/scene.js');
  const at0 = liveStages(0), gone = liveStages(STARTS[0] - 0.001), end = liveStages(1);
  for (const s of STAGES) {
    assert.equal(at0.lift[s], 0); assert.equal(at0.ghost[s], 1);
    assert.equal(gone.ghost[s], 0, `${s} gone before the steps`);
    assert.equal(end.lift[s], 0); assert.equal(end.ghost[s], 1);
  }
  const fading = liveStages(0.045); // disappearing in place: no lift while it fades, the top layer ahead of the floor
  for (const s of STAGES) assert.equal(fading.lift[s], 0, `${s} fades where it is`);
  assert.ok(fading.ghost.cabling < fading.ghost.perimeter);
  const dropping = liveStages(STARTS[2] + 0.03); // perimeter falling in from above, still partly transparent
  assert.ok(dropping.lift.perimeter > 0 && dropping.lift.perimeter < 1 && dropping.ghost.perimeter > 0 && dropping.ghost.perimeter < 1);
  assert.equal(dropping.lift.cabling, 0); assert.equal(dropping.ghost.cabling, 1); // earlier steps stay in place
  assert.equal(dropping.ghost.av, 0); // later steps not yet shown
  assert.equal(liveStages(STARTS[2] + 0.075).lift.perimeter, 0, 'landed by mid-window');
  assert.equal(at0.crew.staff, 1); assert.equal(gone.crew.staff, 0); assert.equal(liveStages(STARTS[4] + 0.1).crew.staff, 1);
  assert.equal(gone.crew.operator, 0); assert.equal(liveStages(STARTS[2] + 0.1).crew.operator, 1);
});
test('approach never yields NaN: an unlimited speed on a zero-length frame (dt 0) just holds', async () => {
  const { approach } = await import('../src/lib/scene.js');
  assert.equal(approach(0, 1, 0, { tau: 120 }), 0);
  assert.ok(Number.isFinite(approach(0.2, 0.5, 16, { tau: 120 })));
});
