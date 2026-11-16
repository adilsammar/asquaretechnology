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
