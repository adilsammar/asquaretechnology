import { test } from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
import { clients } from '../src/data/clients.js';
const html = readFileSync('dist/index.html', 'utf8');
test('hero: exact H1, office scene, 14 unique client logos', () => {
  assert.match(html, /<h1[^>]*>Your office runs on systems\. We make them work as one\.<\/h1>/);
  assert.match(html, /<svg class="os os--dark os--hero"[^>]*role="img"/);
  const alts = new Set([...html.matchAll(/<img[^>]*\salt="([^"]+)"/g)].map(m => m[1]));
  for (const c of clients) assert.ok(alts.has(c.name), c.name);
  assert.equal(clients.length, 14);
});
test('home title does not duplicate the brand', () => {
  assert.match(html, /<title>IT, Security &amp; AV Systems in Sharjah, UAE &amp; Canada \| Asquare Technologies<\/title>/);
  const d = html.match(/<meta name="description" content="([^"]+)"/)[1];
  assert.ok(d.length >= 150 && d.length <= 160, `description ${d.length} chars`);
});
test('home sections in order', () => {
  const heads = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => m[1].trim());
  const want = ['Your office is one system', 'How we work', 'Brands we install and support', 'Planning a new office, upgrade or security project?'];
  const idx = want.map((h) => heads.indexOf(h));
  assert.ok(idx.every((i) => i >= 0), `missing: ${want.filter((_, i) => idx[i] < 0)}`);
  assert.deepEqual([...idx].sort((a, b) => a - b), idx);
});
test('home content: industries links, project slots, verbatim quotes', async () => {
  const { industries } = await import('../src/data/industries.js');
  const { testimonials } = await import('../src/data/testimonials.js');
  for (const i of industries) assert.ok(html.includes(i.line), i.id); // industries with no project are plain text (see site.test.mjs)
  for (const n of ['Delayed-egress door security photo', 'Conference room AV integration photo', 'Commercial CCTV installation photo']) assert.ok(html.includes(n), n);
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/'/g, '&#39;');
  for (const t of testimonials) assert.ok(html.includes(t.quote) || html.includes(esc(t.quote)), t.name);
  assert.ok(!html.includes('→'));
});
