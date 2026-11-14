import { test } from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
import { layerOffsets, activeStep } from '../src/lib/explode.js';
test('assembled at start', () => assert.deepEqual(layerOffsets(0), [0, 0, 0, 0]));
test('fully exploded from 35%', () => { assert.deepEqual(layerOffsets(0.35, 60), [-90, -30, 30, 90]); assert.deepEqual(layerOffsets(1, 60), [-90, -30, 30, 90]); });
test('clamps out-of-range progress', () => { assert.deepEqual(layerOffsets(-1), [0, 0, 0, 0]); assert.deepEqual(layerOffsets(2, 60), [-90, -30, 30, 90]); });
test('steps', () => { assert.equal(activeStep(0.2), -1); assert.equal(activeStep(0.36), 0); assert.equal(activeStep(0.6), 1); assert.equal(activeStep(1), 3); });
test('noscript layers render exploded', () => {
  const html = readFileSync('dist/index.html', 'utf8');
  assert.match(html, /--o-power,\s*90px/);
});
