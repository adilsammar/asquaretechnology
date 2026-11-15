import { test } from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
import { stageProgress, activeStage, upto } from '../src/lib/scene.js';
const near = (a, b) => Object.keys(b).forEach((k) => assert.ok(Math.abs(a[k] - b[k]) < 1e-9, `${k}: ${a[k]} vs ${b[k]}`));
test('stageProgress at the window boundaries', () => {
  near(stageProgress(0), { cabling: 0, network: 0, security: 0, av: 0 });
  near(stageProgress(0.10), { cabling: 0, network: 0, security: 0, av: 0 });
  near(stageProgress(0.21), { cabling: 0.5, network: 0, security: 0, av: 0 });
  near(stageProgress(0.32), { cabling: 1, network: 0, security: 0, av: 0 });
  near(stageProgress(0.54), { cabling: 1, network: 1, security: 0, av: 0 });
  near(stageProgress(0.76), { cabling: 1, network: 1, security: 1, av: 0 });
  near(stageProgress(0.88), { cabling: 1, network: 1, security: 1, av: 0.5 });
  near(stageProgress(1), { cabling: 1, network: 1, security: 1, av: 1 });
});
test('stageProgress clamps out-of-range progress', () => {
  near(stageProgress(-0.5), { cabling: 0, network: 0, security: 0, av: 0 });
  near(stageProgress(1.7), { cabling: 1, network: 1, security: 1, av: 1 });
});
test('activeStage', () => {
  assert.equal(activeStage(-1), -1); assert.equal(activeStage(0), -1); assert.equal(activeStage(0.0999), -1);
  assert.equal(activeStage(0.10), 0); assert.equal(activeStage(0.21), 0);
  assert.equal(activeStage(0.32), 1); assert.equal(activeStage(0.1 + 0.22), 1); // float-made boundary
  assert.equal(activeStage(0.54), 2); assert.equal(activeStage(0.76), 3); assert.equal(activeStage(1), 3); assert.equal(activeStage(2), 3);
});
test('upto', () => {
  assert.deepEqual(upto(0), { cabling: 1, network: 0, security: 0, av: 0 });
  assert.deepEqual(upto(1), { cabling: 1, network: 1, security: 0, av: 0 });
  assert.deepEqual(upto(2), { cabling: 1, network: 1, security: 1, av: 0 });
  assert.deepEqual(upto(3), { cabling: 1, network: 1, security: 1, av: 1 });
});
const svgs = () => {
  const html = readFileSync('dist/index.html', 'utf8');
  return [...html.matchAll(/<svg class="os [^"]*"[\s\S]*?<\/svg>/g)].map((m) => m[0]);
};
test('built home: the scroll scene defaults to complete, every stage present', () => {
  const scroll = svgs().find((s) => s.startsWith('<svg class="os os--light os--scroll"'));
  assert.ok(scroll, 'scroll scene');
  assert.match(scroll.slice(0, scroll.indexOf('>')), /style="--p-cabling:1;--p-network:1;--p-security:1;--p-av:1/);
  for (const s of ['cabling', 'network', 'security', 'av']) assert.match(scroll, new RegExp(`data-stage="${s}"`));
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
