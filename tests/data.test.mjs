import { test } from 'node:test'; import assert from 'node:assert/strict';
import { services, groups } from '../src/data/services.js'; import { brands } from '../src/data/brands.js';
import { stats, contact } from '../src/data/facts.js'; import { todo, isTodo } from '../src/lib/todo.js';
const LIVE = ['it-infrastructure-services','networking-solutions','structured-cabling-services','cctv-camera-installation','best-biometric-access-control-system','conference-room-audio-video-setup','led-screen-installation-company','turnkey-workplace-technology-integrator'];
test('10 services, unique slugs, all 8 live slugs kept', () => {
  assert.equal(services.length, 10);
  assert.equal(new Set(services.map(s => s.slug)).size, 10);
  for (const s of LIVE) assert.ok(services.some(x => x.slug === s), s);
});
test('every service brand id exists, every group id exists', () => {
  const ids = new Set(brands.map(b => b.id)); const gids = new Set(groups.map(g => g.id));
  for (const s of services) { assert.ok(gids.has(s.group), s.slug); for (const b of s.brands) assert.ok(ids.has(b), `${s.slug}:${b}`); }
});
test('stats are the verified ones only', () => {
  assert.deepEqual(stats.map(s => s.value), [165, 6, 2]);
});
test('brands: 27, no invented partners', () => {
  assert.equal(brands.length, 27);
  for (const n of ['Cisco','Mikrotik','Axis','Honeywell']) assert.ok(!brands.some(b => b.name === n), n);
});
test('todo helper', () => { assert.ok(isTodo(todo('x'))); assert.ok(!isTodo('x')); assert.ok(!isTodo(null)); });
test('contact numbers are correct (no 0000000 Canada link)', () => { assert.equal(contact.telCa, '+13065026224'); });
