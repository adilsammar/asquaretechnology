import { test } from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
import { clients } from '../src/data/clients.js';
const html = readFileSync('dist/index.html', 'utf8');
test('hero: exact H1, system drawing, 14 unique client logos', () => {
  assert.match(html, /<h1[^>]*>Your office runs on systems\. We make them work as one\.<\/h1>/);
  assert.match(html, /data-layer="network"/);
  const alts = new Set([...html.matchAll(/<img[^>]*\salt="([^"]+)"/g)].map(m => m[1]));
  for (const c of clients) assert.ok(alts.has(c.name), c.name);
  assert.equal(clients.length, 14);
});
test('home title does not duplicate the brand', () => {
  assert.match(html, /<title>IT, Security &amp; AV Systems in Sharjah, UAE &amp; Canada \| Asquare Technologies<\/title>/);
  const d = html.match(/<meta name="description" content="([^"]+)"/)[1];
  assert.ok(d.length >= 150 && d.length <= 160, `description ${d.length} chars`);
});
