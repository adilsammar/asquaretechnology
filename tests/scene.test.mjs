import { test } from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
import { STAGES, STARTS, stageProgress, activeStage, upto, journeySegment, heroJourney, journeyLabels } from '../src/lib/scene.js';
const near = (a, b) => Object.keys(b).forEach((k) => assert.ok(Math.abs(a[k] - b[k]) < 1e-9, `${k}: ${a[k]} vs ${b[k]}`));
const all = (c, n, pe, s, a) => ({ cabling: c, network: n, perimeter: pe, security: s, av: a });
test('stage order follows the visitor: perimeter before cameras & access', () => {
  assert.deepEqual(STAGES, ['cabling', 'network', 'perimeter', 'security', 'av']);
  assert.deepEqual(STARTS, [0.10, 0.28, 0.46, 0.64, 0.82, 1]);
});
test('stageProgress at the window boundaries', () => {
  near(stageProgress(0), all(0, 0, 0, 0, 0));
  near(stageProgress(0.10), all(0, 0, 0, 0, 0));
  near(stageProgress(0.19), all(0.5, 0, 0, 0, 0));
  near(stageProgress(0.28), all(1, 0, 0, 0, 0));
  near(stageProgress(0.46), all(1, 1, 0, 0, 0));
  near(stageProgress(0.55), all(1, 1, 0.5, 0, 0));
  near(stageProgress(0.64), all(1, 1, 1, 0, 0));
  near(stageProgress(0.73), all(1, 1, 1, 0.5, 0));
  near(stageProgress(0.82), all(1, 1, 1, 1, 0));
  near(stageProgress(0.91), all(1, 1, 1, 1, 0.5));
  near(stageProgress(1), all(1, 1, 1, 1, 1));
});
test('stageProgress clamps out-of-range progress', () => {
  near(stageProgress(-0.5), all(0, 0, 0, 0, 0));
  near(stageProgress(1.7), all(1, 1, 1, 1, 1));
});
test('activeStage', () => {
  assert.equal(activeStage(-1), -1); assert.equal(activeStage(0), -1); assert.equal(activeStage(0.0999), -1);
  assert.equal(activeStage(0.10), 0); assert.equal(activeStage(0.19), 0);
  assert.equal(activeStage(0.28), 1); assert.equal(activeStage(0.1 + 0.18), 1); // float-made boundary
  assert.equal(activeStage(0.46), 2); assert.equal(activeStage(0.28 + 0.18), 2);
  assert.equal(activeStage(0.64), 3); assert.equal(activeStage(0.46 + 0.18), 3);
  assert.equal(activeStage(0.82), 4); assert.equal(activeStage(0.64 + 0.18), 4);
  assert.equal(activeStage(1), 4); assert.equal(activeStage(2), 4);
});
test('upto', () => {
  assert.deepEqual(upto(0), all(1, 0, 0, 0, 0));
  assert.deepEqual(upto(1), all(1, 1, 0, 0, 0));
  assert.deepEqual(upto(2), all(1, 1, 1, 0, 0));
  assert.deepEqual(upto(3), all(1, 1, 1, 1, 0));
  assert.deepEqual(upto(4), all(1, 1, 1, 1, 1));
});
const svgs = () => {
  const html = readFileSync('dist/index.html', 'utf8');
  return [...html.matchAll(/<svg class="os [^"]*"[\s\S]*?<\/svg>/g)].map((m) => m[0]);
};
test('built home: the scroll scene defaults to complete, every stage present', () => {
  const scroll = svgs().find((s) => s.startsWith('<svg class="os os--light os--scroll"'));
  assert.ok(scroll, 'scroll scene');
  assert.match(scroll.slice(0, scroll.indexOf('>')), /style="--p-cabling:1;--p-network:1;--p-perimeter:1;--p-security:1;--p-av:1;--j:1;/);
  for (const s of STAGES) assert.match(scroll, new RegExp(`data-stage="${s}"`));
});
test('final pulse: one per run in the scroll scene only', () => {
  const all = svgs();
  const scroll = all.find((s) => s.includes('os--scroll'));
  assert.equal((scroll.match(/class="pulse final"/g) || []).length, 18);
  for (const s of all.filter((x) => !x.includes('os--scroll'))) assert.ok(!s.includes('pulse final'));
});
test('scene palettes use tokens only (no hex or black literals)', () => {
  const src = readFileSync('src/components/OfficeScene.astro', 'utf8');
  const css = src.slice(src.indexOf('<style'));
  assert.doesNotMatch(css, /#[0-9a-f]{3,8}\b/i);
  assert.doesNotMatch(css, /\bblack\b/);
});
const J = (p) => journeySegment(p);
test('journeySegment: --j runs 0 -> .42 in perimeter, .42 -> .84 in cameras & access, .84 -> 1 in AV', () => {
  const eq = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} vs ${b}`);
  for (const p of [-1, 0, 0.1, 0.28, 0.46, 0.46 + 0.18 * 0.4]) eq(J(p), 0); // devices appear first
  eq(J(0.46 + 0.18 * 0.675), 0.21); // mid-way through the perimeter sub-window
  for (const p of [0.46 + 0.18 * 0.95, 0.64, 0.64 + 0.18 * 0.3]) eq(J(p), 0.42);
  eq(J(0.64 + 0.18 * 0.625), 0.63);
  for (const p of [0.64 + 0.18 * 0.95, 0.82, 0.82 + 0.18 * 0.3]) eq(J(p), 0.84);
  eq(J(0.82 + 0.18 * 0.55), 0.92);
  for (const p of [0.82 + 0.18 * 0.8, 0.99, 1, 2]) eq(J(p), 1);
  let last = -1; for (let p = 0; p <= 1; p += 0.001) { const j = J(p); assert.ok(j >= last - 1e-12, `monotonic at ${p}`); last = j; }
});
test('stills pin --j to their step end', () => {
  assert.deepEqual([0, 1, 2, 3, 4].map((n) => +J(STARTS[n + 1]).toFixed(4)), [0, 0, 0.42, 0.84, 1]);
});
test('heroJourney: 24 s to the final frame, a 1.5 s reset tail, then beat 1 again', () => {
  const eq = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} vs ${b}`);
  eq(heroJourney(0), 0); eq(heroJourney(12000), 0.5); eq(heroJourney(24000), 1); eq(heroJourney(25000), 25 / 24);
  eq(heroJourney(25500), 0); eq(heroJourney(25500 + 6000), 0.25); eq(heroJourney(3 * 25500 + 12000), 0.5);
});
test('journeyLabels: "In +1" from the crossing until the reset, "Entry recorded" for a moment', () => {
  const at = (j) => journeyLabels(j);
  assert.deepEqual(at(0), { count: false, rec: false });
  assert.deepEqual(at(0.6), { count: false, rec: false });
  assert.deepEqual(at(0.604), { count: true, rec: false });
  assert.deepEqual(at(0.65), { count: true, rec: true });
  assert.deepEqual(at(0.75), { count: true, rec: false });
  assert.deepEqual(at(1), { count: true, rec: false }); // final frame keeps the count
  assert.deepEqual(at(1.01), { count: false, rec: false }); // hero reset tail
});
test('built home: the hero journey is driven from script, final frame without it', () => {
  const html = readFileSync('dist/index.html', 'utf8');
  const hero = svgs().find((s) => s.startsWith('<svg class="os os--dark os--hero"'));
  assert.ok(hero, 'hero scene');
  assert.match(hero.slice(0, hero.indexOf('>')), /--j:1;/); // no JS: final frame
  const css = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1])
    .concat([...html.matchAll(/href="(\/_astro\/[^"]+\.css)"/g)].map((m) => readFileSync(`dist${m[1]}`, 'utf8'))).join('');
  assert.match(css, /@property --j\s*\{[^}]*syntax:\s*["']<number>["']/);
  assert.doesNotMatch(css, /os-journey/); // no CSS animation of --j (slow on phones)
  assert.doesNotMatch(html, /js-prop/);
  const client = readFileSync('src/scripts/scene-client.js', 'utf8');
  assert.match(client, /requestAnimationFrame/); assert.match(client, /heroJourney/);
  // HTML labels over the hero, hidden from assistive tech; "In +1" shows in the final frame
  const pills = [...html.matchAll(/<span class="hero-pill[^"]*"[^>]*>/g)].map((m) => m[0]);
  assert.equal(pills.length, 2);
  for (const p of pills) assert.match(p, /aria-hidden="true"/);
  assert.ok(!hero.includes('class="pill'), 'no SVG text pills in the hero');
});
test('whoLayer: the visitor layer for each stretch of the journey', async () => {
  const { whoLayer } = await import('../src/lib/scene.js');
  assert.deepEqual([0, 0.42, 0.5915, 0.592, 0.62, 0.627, 0.7, 0.7757, 1].map(whoLayer),
    ['who-a', 'who-a', 'who-a', 'who-d', 'who-d', 'who-o', 'who-o', 'who-m', 'who-m']);
});
test('parking: the two cars\' drawn silhouettes never touch, both sit inside their bays', async () => {
  const { CAR, BAYS, PARKED, carAt } = await import('../src/lib/scene.js');
  // the scene's iso projection (OfficeScene.astro P(): 1u = 40 viewBox px) and 2D convex hulls
  const P = (x, y, z) => [(x - y) * 40 * 0.866, ((x + y) * 40) / 2 - z * 40];
  const hull = (pts) => {
    pts = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), half = (ps) => ps.reduce((h, p) => {
      while (h.length > 1 && cr(h[h.length - 2], h[h.length - 1], p) <= 0) h.pop(); return [...h, p]; }, []).slice(0, -1);
    return [...half(pts), ...half(pts.reverse())];
  };
  // gap (px) along the best separating axis: > 0 means the hulls are apart by that much
  const gap = (A, B) => Math.max(...[A, B].flatMap((H) => H.map((a, i) => {
    const b = H[(i + 1) % H.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [(b[1] - a[1]) / l, (a[0] - b[0]) / l];
    const pa = A.map((p) => p[0] * n[0] + p[1] * n[1]), pb = B.map((p) => p[0] * n[0] + p[1] * n[1]);
    return Math.max(Math.min(...pb) - Math.max(...pa), Math.min(...pa) - Math.max(...pb));
  })));
  // a car as drawn: its box up to the roof plus its contact shadow (5 px past each end, 4 px each side), turned by the yaw
  const car = ({ x, y, yaw = 0 }) => {
    const a = (yaw * Math.PI) / 180, cx = x + CAR.L / 2, cy = y + CAR.W / 2, pts = [];
    const at = (u, v, z) => pts.push(P(cx + u * Math.cos(a) - v * Math.sin(a), cy + u * Math.sin(a) + v * Math.cos(a), z));
    for (const u of [-1, 1]) for (const v of [-1, 1]) {
      for (const z of [0, CAR.H]) at(u * CAR.L / 2, v * CAR.W / 2, z);
      at(u * (CAR.L / 2 + 0.125), v * (CAR.W / 2 + 0.1), 0);
    }
    return hull(pts);
  };
  const parked = car({ x: PARKED[0], y: PARKED[1] }), end = carAt(1);
  assert.equal(Math.abs(end.yaw), 0);
  for (let j = 0; j <= 1.0001; j += 0.0005) { // the whole drive, incl. every pull-in sample (0.27-0.305)
    const g = gap(car(carAt(j)), parked);
    assert.ok(g >= 6, `silhouettes ${g.toFixed(1)} px apart at j=${j.toFixed(4)}`);
  }
  const inBay = (x0, k) => assert.ok(x0 >= BAYS[k] + 0.05 && x0 + CAR.L <= BAYS[k + 1] - 0.05, `car at ${x0} in bay ${k + 1}`);
  inBay(end.x, 0); inBay(PARKED[0], 1);
});
test('approach: eases to the target, capped, frame-rate independent, both ways', async () => {
  const { approach } = await import('../src/lib/scene.js');
  const run = (c, t, dt, n, o) => { for (let i = 0; i < n; i++) { const next = approach(c, t, dt, o); assert.ok(Math.abs(t - next) <= Math.abs(t - c) + 1e-12 && (t - next) * (t - c) >= 0, 'no overshoot'); c = next; } return c; };
  assert.ok(Math.abs(run(0, 1, 16, 120, { tau: 120 }) - 1) < 1e-4); // converges
  assert.ok(Math.abs(run(1, 0, 16, 120, { tau: 120 })) < 1e-4); // backwards
  assert.equal(approach(0.3, 0.3, 16), 0.3);
  // maxRate: per second; a far target moves exactly at the cap
  assert.ok(Math.abs(approach(0, 1, 16, { tau: 120, maxRate: 0.5 }) - 0.008) < 1e-12);
  assert.ok(Math.abs(approach(1, 0, 16, { tau: 120, maxRate: 0.5 }) - 0.992) < 1e-12);
  // frame-rate independent: two 8 ms steps ~ one 16 ms step, capped or not
  for (const o of [{ tau: 120 }, { tau: 120, maxRate: 0.5 }]) {
    const two = approach(approach(0, 1, 8, o), 1, 8, o), one = approach(0, 1, 16, o);
    assert.ok(Math.abs(two - one) < 1e-3, `${two} vs ${one}`);
  }
});
test('scroll smoothing: a flick to the end plays each stage >= 1.2 s and the journey >= 9 s', async () => {
  const { approach, scrollRate, SMOOTH } = await import('../src/lib/scene.js');
  let p = 0, t = 0; const at = {};
  const mark = (k, ok) => { if (ok && at[k] == null) at[k] = t; };
  while (p < 1 && t < 60000) {
    p = approach(p, 1, 16, { tau: SMOOTH.tau, maxRate: scrollRate(p) }); if (1 - p < 1e-4) p = 1; t += 16;
    STARTS.forEach((s, i) => mark(`s${i}`, p >= s)); mark('j0', J(p) > 0); mark('j1', J(p) >= 1);
  }
  for (let i = 0; i < 5; i++) assert.ok(at[`s${i + 1}`] - at[`s${i}`] >= 1150, `stage ${i}: ${at[`s${i + 1}`] - at[`s${i}`]} ms`);
  assert.ok(at.j1 - at.j0 >= 9000 - 32, `journey ${at.j1 - at.j0} ms`);
  assert.ok(t < 20000, `whole section ${t} ms`);
});
