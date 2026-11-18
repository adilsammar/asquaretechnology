import { test } from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
import { STAGES, STARTS, stageProgress, activeStage, upto, journeySegment, heroJourney, journeyLabels } from '../src/lib/scene.js';
const near = (a, b) => Object.keys(b).forEach((k) => assert.ok(Math.abs(a[k] - b[k]) < 1e-9, `${k}: ${a[k]} vs ${b[k]}`));
const all = (c, n, pe, s, a, o) => ({ cabling: c, network: n, perimeter: pe, security: s, av: a, out: o });
test('stage order follows the visitor: perimeter before cameras & access, the way out last', () => {
  assert.deepEqual(STAGES, ['cabling', 'network', 'perimeter', 'security', 'av', 'out']);
  assert.deepEqual(STARTS, [0.10, 0.25, 0.40, 0.55, 0.70, 0.85, 1]);
});
test('stageProgress at the window boundaries', () => {
  near(stageProgress(0), all(0, 0, 0, 0, 0, 0));
  near(stageProgress(0.10), all(0, 0, 0, 0, 0, 0));
  near(stageProgress(0.175), all(0.5, 0, 0, 0, 0, 0));
  near(stageProgress(0.25), all(1, 0, 0, 0, 0, 0));
  near(stageProgress(0.475), all(1, 1, 0.5, 0, 0, 0));
  near(stageProgress(0.55), all(1, 1, 1, 0, 0, 0));
  near(stageProgress(0.625), all(1, 1, 1, 0.5, 0, 0));
  near(stageProgress(0.775), all(1, 1, 1, 1, 0.5, 0));
  near(stageProgress(0.85), all(1, 1, 1, 1, 1, 0));
  near(stageProgress(0.925), all(1, 1, 1, 1, 1, 0.5));
  near(stageProgress(1), all(1, 1, 1, 1, 1, 1));
});
test('stageProgress clamps out-of-range progress', () => {
  near(stageProgress(-0.5), all(0, 0, 0, 0, 0, 0));
  near(stageProgress(1.7), all(1, 1, 1, 1, 1, 1));
});
test('activeStage', () => {
  assert.equal(activeStage(-1), -1); assert.equal(activeStage(0), -1); assert.equal(activeStage(0.0999), -1);
  assert.equal(activeStage(0.10), 0); assert.equal(activeStage(0.2), 0);
  assert.equal(activeStage(0.25), 1); assert.equal(activeStage(0.1 + 0.15), 1); // float-made boundary
  assert.equal(activeStage(0.40), 2); assert.equal(activeStage(0.25 + 0.15), 2);
  assert.equal(activeStage(0.55), 3); assert.equal(activeStage(0.4 + 0.15), 3);
  assert.equal(activeStage(0.70), 4); assert.equal(activeStage(0.55 + 0.15), 4);
  assert.equal(activeStage(0.85), 5); assert.equal(activeStage(0.7 + 0.15), 5);
  assert.equal(activeStage(1), 5); assert.equal(activeStage(2), 5);
});
test('upto', () => {
  assert.deepEqual(upto(0), all(1, 0, 0, 0, 0, 0));
  assert.deepEqual(upto(1), all(1, 1, 0, 0, 0, 0));
  assert.deepEqual(upto(2), all(1, 1, 1, 0, 0, 0));
  assert.deepEqual(upto(3), all(1, 1, 1, 1, 0, 0));
  assert.deepEqual(upto(4), all(1, 1, 1, 1, 1, 0));
  assert.deepEqual(upto(5), all(1, 1, 1, 1, 1, 1));
});
const svgs = () => {
  const html = readFileSync('dist/index.html', 'utf8');
  return [...html.matchAll(/<svg class="os [^"]*"[\s\S]*?<\/svg>/g)].map((m) => m[0]);
};
test('built home: the scroll scene defaults to complete, every stage present', () => {
  const scroll = svgs().find((s) => s.startsWith('<svg class="os os--light os--scroll"'));
  assert.ok(scroll, 'scroll scene');
  assert.match(scroll.slice(0, scroll.indexOf('>')), /style="--p-cabling:1;--p-network:1;--p-perimeter:1;--p-security:1;--p-av:1;--p-out:1;/);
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
test('journeySegment: --j 0 -> .16 in perimeter, -> .30 cameras & access, -> .62 AV (the meeting), -> 1 out', () => {
  const eq = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} vs ${b}`);
  const at = (i, f) => STARTS[i] + 0.15 * f; // f of stage i's window
  for (const p of [-1, 0, 0.1, 0.25, 0.4, at(2, 0.4)]) eq(J(p), 0); // devices appear first
  eq(J(at(2, 0.675)), 0.08);
  for (const p of [at(2, 0.95), 0.55, at(3, 0.3)]) eq(J(p), 0.16);
  eq(J(at(3, 0.625)), 0.23);
  for (const p of [at(3, 0.95), 0.70, at(4, 0.3)]) eq(J(p), 0.30); // AV: the staff come in first
  eq(J(at(4, 0.625)), 0.46);
  for (const p of [at(4, 0.95), 0.85]) eq(J(p), 0.62);
  eq(J(at(5, 0.425)), 0.81);
  for (const p of [at(5, 0.85), 0.99, 1, 2]) eq(J(p), 1);
  let last = -1; for (let p = 0; p <= 1; p += 0.001) { const j = J(p); assert.ok(j >= last - 1e-12, `monotonic at ${p}`); last = j; }
});
test('stills pin --j to their step end', () => {
  assert.deepEqual([0, 1, 2, 3, 4, 5].map((n) => +J(STARTS[n + 1]).toFixed(4)), [0, 0, 0.16, 0.3, 0.62, 1]);
});
test('heroJourney: 48 s to the final frame, a 1.5 s reset tail, then beat 1 again', async () => {
  const { LOOP, TAIL } = await import('../src/lib/scene.js');
  assert.equal(LOOP, 48); assert.equal(TAIL, 1.5);
  const eq = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} vs ${b}`);
  eq(heroJourney(0), 0); eq(heroJourney(24000), 0.5); eq(heroJourney(48000), 1); eq(heroJourney(49000), 49 / 48);
  eq(heroJourney(49500), 0); eq(heroJourney(49500 + 12000), 0.25); eq(heroJourney(3 * 49500 + 24000), 0.5);
});
test('journeyLabels: "In +1" then "Out +1" until the reset, each recorded tag for a moment', async () => {
  const { EVENTS, LOOP } = await import('../src/lib/scene.js');
  const at = (t) => journeyLabels(t / LOOP), off = { count: false, out: false, rec: false, exit: false };
  assert.deepEqual(at(0), off);
  assert.deepEqual(at(EVENTS.entry - 0.1), off);
  assert.deepEqual(at(EVENTS.entry + 1), { count: true, out: false, rec: true, exit: false });
  assert.deepEqual(at(EVENTS.entry + 5), { count: true, out: false, rec: false, exit: false });
  assert.deepEqual(at(EVENTS.exit + 1), { count: true, out: true, rec: false, exit: true });
  assert.deepEqual(journeyLabels(1), { count: true, out: true, rec: false, exit: false }); // final frame keeps the count
  assert.deepEqual(journeyLabels(1.02), off); // hero reset tail
  assert.ok(EVENTS.entry < 0.30 * LOOP && EVENTS.exit > 0.72 * LOOP && EVENTS.exit < 0.77 * LOOP, 'beats 6 and 11');
});
test('built home: the hero round trip is driven from script, the calm final frame without it', async () => {
  const { CAST, personAt, LOOP, POSES } = await import('../src/lib/scene.js');
  const html = readFileSync('dist/index.html', 'utf8');
  const hero = svgs().find((s) => s.startsWith('<svg class="os os--dark os--hero"'));
  assert.ok(hero, 'hero scene');
  const css = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1])
    .concat([...html.matchAll(/href="(\/_astro\/[^"]+\.css)"/g)].map((m) => readFileSync(`dist${m[1]}`, 'utf8'))).join('');
  assert.doesNotMatch(css, /os-journey/); // no CSS animation of the journey (slow on phones)
  assert.doesNotMatch(css, /var\(--j\)/); // every --j-derived value comes from scene.js beats()
  const client = readFileSync('src/scripts/scene-client.js', 'utf8');
  assert.match(client, /requestAnimationFrame/); assert.match(client, /heroJourney/); assert.match(client, /beats\(/);
  // final frame in the markup: the car gone, the boom down, every person at their desk, nobody else shown
  assert.match(hero, /class="drive"[^>]*style="--cx:[^"]*--ca:0;/);
  assert.match(hero, /data-v="bq bq2 tick tka" style="--bq:0;--bq2:0;/);
  const shown = [...hero.matchAll(/<g class="who [^"]*" data-who="(\w)" data-slot="(\w+)" style="([^"]*)"/g)].filter((m) => !m[3].startsWith('visibility:hidden'));
  assert.deepEqual(shown.map((m) => m[1]).sort(), Object.keys(CAST).filter((w) => w !== 'V').sort()); // the visitor has left
  for (const [, w, slot, st] of shown) {
    const p = personAt(w, LOOP);
    assert.equal(slot, p.slot); assert.ok(['psw', 'pswb'].includes(POSES[p.ps]), `${w} working`); assert.match(st, new RegExp(`--d${p.ps}:inline`));
  }
  // HTML labels over the hero, hidden from assistive tech, legible; "In +1 · Out +1" in the final frame
  const pills = [...html.matchAll(/<span class="hero-pill(?: [^"]*)?"[^>]*>/g)].map((m) => m[0]);
  assert.equal(pills.length, 3);
  for (const p of pills) assert.match(p, /aria-hidden="true"/);
  assert.match(html, /data-label="count"[^>]*>In \+1<span class="hero-pill__out"[^>]*> · Out \+1<\/span>/);
  assert.match(html, /data-label="exit"[^>]*>Exit recorded</);
  assert.ok(!hero.includes('class="pill'), 'no SVG text pills in the hero');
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
  const { carOut, EXIT } = await import('../src/lib/scene.js'); // the drive out too: the U-turn never seems to clip it
  for (let t = EXIT.t0; t <= EXIT.t1; t += 0.01) {
    const c = carOut(t), g = gap(car({ x: c.x - CAR.L / 2, y: c.y - CAR.W / 2, yaw: c.h }), parked);
    assert.ok(g >= 6, `drive out: silhouettes ${g.toFixed(1)} px apart at ${t.toFixed(2)} s`);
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
// simulate the client loop: target fixed, 16 ms frames
// simulate the client loop with a fixed target and 16 ms frames; returns ms until within `near` of the target
const chase = async (from, to, near = 1e-4, maxMs = 60000) => {
  const { approach, scrollRate, SMOOTH } = await import('../src/lib/scene.js');
  let p = from, t = 0;
  while (Math.abs(to - p) >= near && t < maxMs) { p = approach(p, to, 16, { tau: SMOOTH.tau, maxRate: scrollRate(p, to - p) }); t += 16; }
  return t;
};
test('scroll smoothing: after a jump the picture is within half a step of the text in <= 3.5 s', async () => {
  assert.ok(await chase(0, 0.78, 0.08) <= 3500, 'jump down');
  assert.ok(await chase(0.78, 0.2, 0.08) <= 3500, 'jump back up');
  const whole = await chase(0, 1);
  assert.ok(whole >= 4000, `a flick through the whole section still plays as a story: ${whole} ms`);
});
test('scroll smoothing: normal scrolling (gaps under the dead zone) keeps the natural pace', async () => {
  const { scrollRate, SMOOTH } = await import('../src/lib/scene.js');
  for (const p of [0.2, 0.5, 0.9]) {
    assert.equal(scrollRate(p, SMOOTH.deadZone * 0.9), scrollRate(p), `p ${p}: small gap`);
    assert.ok(scrollRate(p, 0.6) > scrollRate(p) * 2, `p ${p}: big gap catches up`);
  }
});

// ---------- people (§9.1, §9.2, §9.6) ----------
const people = async () => import('../src/lib/scene.js');
// a person on screen (scene projection, 1u = 40 px): a box over their feet, narrower and lower when seated
const box = (p) => { const cx = (p.x - p.y) * 34.64, fy = (p.x + p.y) * 20 - p.z * 40 + 3, w = p.seated ? 12 : 9, h = p.seated ? 58 : p.ps === 6 || p.ps === 9 ? 64 : 72; return [cx - w, fy - h, cx + w, fy]; };
const overlap = (a, b) => Math.min(a[2], b[2]) > Math.max(a[0], b[0]) && Math.min(a[3], b[3]) > Math.max(a[1], b[1]);
// furniture footprints (u, as drawn in OfficeScene.astro): nobody stands in one, except their own chair
const chair = (x, y, back) => [x - 0.28, Math.min(y - 0.28, y + back), x + 0.28, Math.max(y + 0.28, y + back), [x, y]];
const FURNITURE = { bench: [3.9, 4.4, 9.9, 6.4], comms: [0, 0, 3.4, 3.4], rack: [0.55, 0.25, 1.85, 1.75], table: [10.9, 1.45, 13.5, 2.65],
  wall: [10.5, 5.8, 14, 6.0], desk: [10.9, 7.7, 13.5, 8.4], sofa: [0.05, 5.65, 0.89, 6.95], planter: [2.75, 9.15, 3.25, 9.65], planter2: [13.25, 9.15, 13.75, 9.65],
  frontGlass: [10.95, 3.78, 14, 3.82], sideGlass: [9.98, 0, 10.02, 3.05], parkedCar: [9.4, 10.575, 12.2, 11.775], island: [1.9, 11.82, 3.9, 12.18],
  ...Object.fromEntries([4.9, 6.9, 8.9].flatMap((x) => [[`far${x}`, chair(x, 4.05, -0.36)], [`near${x}`, chair(x, 6.8, 0.36)]])),
  ...Object.fromEntries([11.4, 12.2, 13.0].flatMap((x) => [[`mfar${x}`, chair(x, 1.15, -0.36)], [`mnear${x}`, chair(x, 2.95, 0.36)]])),
  operator: chair(12.2, 8.85, 0.36) };
test('people never overlap each other on screen, nor stand in the furniture, over the whole loop', async () => {
  const { CAST, personAt, LOOP } = await people();
  const who = Object.keys(CAST), seats = {};
  for (const w of who) { seats[w] = []; for (let t = 0; t <= LOOP; t += 0.1) { const p = personAt(w, t); if (p.seated) seats[w].push([p.x, p.y]); } }
  for (let t = 0; t <= LOOP + 1.5; t += 0.02) {
    const P = who.map((w) => [w, personAt(w, t)]).filter(([, p]) => p.a > 0.05);
    for (let i = 0; i < P.length; i++) for (let k = i + 1; k < P.length; k++)
      assert.ok(!overlap(box(P[i][1]), box(P[k][1])), `${P[i][0]} and ${P[k][0]} overlap at ${t.toFixed(2)} s`);
    for (const [w, p] of P) for (const [n, [x0, y0, x1, y1, own]] of Object.entries(FURNITURE)) {
      if (own && seats[w].some(([x, y]) => Math.hypot(x - own[0], y - own[1]) < 0.1)) continue;
      const d = Math.hypot(Math.max(x0 - p.x, 0, p.x - x1), Math.max(y0 - p.y, 0, p.y - y1));
      assert.ok(d >= 0.18, `${w} in ${n} at ${t.toFixed(2)} s`);
    }
  }
});
test('every member of staff is seated working at their own desk at --j 0 and 1; the operator never leaves', async () => {
  const { CAST, personAt, LOOP, POSES } = await people();
  for (const w of Object.keys(CAST).filter((x) => x !== 'V')) {
    const a = personAt(w, 0), b = personAt(w, LOOP), c = personAt(w, LOOP + 1.5);
    for (const p of [a, b, c]) assert.ok(['psw', 'pswb'].includes(POSES[p.ps]) && p.seated && p.a === 1, `${w} working`);
    assert.deepEqual([b.x, b.y, b.mir, b.back, b.slot], [a.x, a.y, a.mir, a.back, a.slot], `${w} back where they started`);
  }
  for (let t = 0; t <= LOOP; t += 0.25) assert.ok(personAt('O', t).seated, 'operator seated');
  assert.equal(personAt('V', 0).a, 0); assert.equal(personAt('V', LOOP).a, 0); // the visitor comes and goes by car
});
test('staff seats are unique: one desk each (two of six empty), one meeting chair each, the visitor presents', async () => {
  const { CAST, personAt, LOOP, PRESENT } = await people();
  const staff = ['B', 'C', 'D', 'E'], desks = [], meet = [];
  for (const w of staff) { desks.push(`${personAt(w, 0).x},${personAt(w, 0).y}`); meet.push(`${personAt(w, 0.5 * LOOP).x},${personAt(w, 0.5 * LOOP).y}`); }
  assert.equal(new Set(desks).size, 4); assert.equal(new Set(meet).size, 4);
  for (const w of staff) { const p = personAt(w, 0.5 * LOOP); assert.ok(p.seated && p.x > 10 && p.y < 3.8, `${w} in the meeting`); }
  const v = personAt('V', 0.5 * LOOP); assert.deepEqual([v.x, v.y], PRESENT); assert.ok(!v.seated);
  // staggered, not queued: everyone stands up at a different moment, on the way in and on the way out
  const ups = (from, to) => staff.map((w) => { for (let t = from; t < to; t += 0.05) if (!personAt(w, t).seated) return +t.toFixed(2); return null; });
  const inUp = ups(12, 22), outUp = ups(27, 33);
  assert.equal(new Set(inUp).size, 4); assert.equal(new Set(outUp).size, 4);
  const order = (a) => staff.slice().sort((x, y) => a[staff.indexOf(x)] - a[staff.indexOf(y)]).join('');
  assert.notEqual(order(inUp), order(outUp), 'the return is not a rewind');
});
test('the drive out stays on the road and clear of the parked car', async () => {
  const { carOut, EXIT, CAR, PARKED, beats, LOOP, ROAD_EDGE } = await people();
  for (let t = EXIT.t0; t <= EXIT.t1; t += 0.02) {
    const c = carOut(t), a = (c.h * Math.PI) / 180, xs = [], ys = [];
    for (const u of [-CAR.L / 2, CAR.L / 2]) for (const v of [-CAR.W / 2, CAR.W / 2]) { xs.push(c.x + u * Math.cos(a) - v * Math.sin(a)); ys.push(c.y + u * Math.sin(a) + v * Math.cos(a)); }
    assert.ok(Math.min(...ys) > 10.45 - 0.12 && Math.max(...ys) < ROAD_EDGE + 0.12, `on the road at ${t.toFixed(2)} s`);
    const clear = Math.max(...xs) < PARKED[0] - 0.1 || Math.min(...ys) > PARKED[1] + CAR.W + 0.05;
    assert.ok(clear, `clear of the parked car at ${t.toFixed(2)} s`);
    if (Math.min(...xs) < 2.6 + 0.1 && Math.max(...xs) > 2.6 - 0.15) // under the exit boom (x = 2.6): it is fully up
      assert.ok(beats(t / LOOP).bq2 > 0.99, `exit boom up over the car at ${t.toFixed(2)} s`);
  }
});
test('built home: intro + six caption cards in order, six step dots, step-6 copy and links, six stills, budget', () => {
  const html = readFileSync('dist/index.html', 'utf8');
  const sec = html.slice(html.indexOf('class="sys"'), html.indexOf('sys__hero-run', html.indexOf('class="sys"'))); // the hero sits inside it now
  const cards = [...sec.matchAll(/<article class="cap[^"]*" data-i="(-?\d)"/g)].map((m) => +m[1]);
  assert.deepEqual(cards, [-1, 0, 1, 2, 3, 4, 5], 'the intro card, then the six steps, in reading order');
  assert.match(sec, /<article class="cap cap--intro" data-i="-1"[^>]*>\s*<h2[^>]*>Your office is one system<\/h2>/);
  assert.equal((sec.match(/<button[^>]*class="sys__dot"[^>]*aria-label="Step \d: [^"]+"/g) || []).length, 6);
  assert.ok(!sec.includes('sys__tag'), 'the cable-tag callouts are gone (the cards replace them)');
  assert.match(sec, /<h3[^>]*>Out, recorded<\/h3>/);
  assert.match(sec, /When the meeting ends, the same systems record the exit, open the barrier and log the car out\. One system, from arrival to departure\./);
  assert.match(sec, /href="\/it-maintenance-amc\/"[^>]*>Maintenance &amp; managed support</);
  assert.match(sec, /href="\/it-infrastructure-services\/"[^>]*>IT infrastructure</);
  const all = svgs();
  assert.equal(all.filter((s) => s.includes('os--still')).length, 6);
  for (const s of all.filter((x) => x.includes('os--still'))) assert.match(s.slice(0, s.indexOf('>')), /aria-hidden="true"/);
  assert.equal(all.filter((s) => /role="img"/.test(s.slice(0, s.indexOf('>')))).length, 2); // hero + scroll scene
  const scroll = all.find((s) => s.includes('os--scroll'));
  assert.ok(scroll.length <= 90 * 1024, `scroll scene ${scroll.length} bytes`);
});

test('paint slots: every slot a person uses (sampled at 1 ms) is built (the build samples every 0.05 s)', async () => {
  const { CAST, personAt, LOOP } = await import('../src/lib/scene.js');
  for (const w of Object.keys(CAST)) {
    const built = new Set(); for (let t = 0; t <= LOOP; t += 0.05) built.add(personAt(w, t).slot);
    for (let t = 0; t <= LOOP; t += 0.001) {
      const st = personAt(w, t);
      if (st.a > 0) assert.ok(built.has(st.slot), `${w} at ${t.toFixed(3)} s uses slot ${st.slot}, which the build never creates`);
    }
  }
});
