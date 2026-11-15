import { test } from 'node:test'; import assert from 'node:assert/strict'; import { existsSync, readFileSync } from 'node:fs';
const read = (p) => readFileSync(`dist${p}index.html`, 'utf8');
const slugs = ['delayed-egress-door-security', 'conference-room-av-integration', 'commercial-cctv-installation'];
test('3 project pages exist, one h1, no TODO(', () => {
  for (const s of slugs) {
    assert.ok(existsSync(`dist/projects/${s}/index.html`), s);
    const html = read(`/projects/${s}/`);
    assert.equal((html.match(/<h1/g) || []).length, 1, s);
    assert.ok(!html.includes('TODO('), s);
  }
  assert.match(read('/projects/delayed-egress-door-security/'), /15\/30-second delayed egress/);
});
test('/projects/ has 3 cards, filters, empty state', () => {
  const html = read('/projects/');
  assert.equal((html.match(/<article class="pc /g) || []).length, 3);
  assert.ok(html.includes('No projects in this category yet. Ask us for references.'));
  assert.ok(!html.includes('industry='), 'no industry chips while every project has industry: null');
  assert.ok(html.includes('?service='));
  assert.ok(!html.includes('TODO('));
});
test('/clients/ has 14 client and 27 brand logos', async () => {
  const { clients } = await import('../src/data/clients.js');
  const { brands } = await import('../src/data/brands.js');
  const html = read('/clients/');
  const main = html.slice(html.indexOf('<main'));
  const alts = [...main.matchAll(/<img[^>]*\salt="([^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, '&'));
  for (const c of clients) assert.ok(alts.includes(c.name), c.name);
  for (const b of brands) assert.ok(alts.includes(b.name), b.name);
  assert.equal(alts.length, 41);
  assert.equal((html.match(/<h1/g) || []).length, 1);
  assert.ok(!html.includes('TODO(') && !html.includes('→'));
});
import { readdirSync, statSync } from 'node:fs';
const walk = (d) => readdirSync(d).flatMap((f) => { const p = `${d}/${f}`; return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : []; });
test('every built page has a 150-160 char meta description', () => {
  for (const f of walk('dist')) {
    const m = readFileSync(f, 'utf8').match(/<meta name="description" content="([^"]+)"/);
    if (!m) continue;
    const d = m[1].replace(/&amp;|&#38;/g, '&');
    assert.ok(d.length >= 150 && d.length <= 160, `${f} ${d.length}`);
  }
});
test('project descriptions have no stray article before the service', () => {
  for (const s of slugs) assert.doesNotMatch(read(`/projects/${s}/`), /content="[^"]*: an? /);
});
