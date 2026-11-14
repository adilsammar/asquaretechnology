import { test } from 'node:test'; import assert from 'node:assert/strict';
import { countAt } from '../src/lib/count.js';
test('countAt: 0 at start, target at end, clamped past the end', () => {
  assert.equal(countAt(165, 0), 0);
  assert.equal(countAt(165, 1), 165);
  assert.equal(countAt(165, 2), 165);
  assert.equal(countAt(165, -1), 0);
  assert.equal(countAt(165, 0.5), Math.round(165 * (1 - 0.5 ** 3)));
});
