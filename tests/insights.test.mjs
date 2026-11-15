import { test } from 'node:test'; import assert from 'node:assert/strict'; import { existsSync, readFileSync } from 'node:fs';
const read = (p) => readFileSync(`dist${p}index.html`, 'utf8');
const posts = [
  ['your-office-is-an-engineering-system', '/it-infrastructure-services/'],
  ['security-is-infrastructure', '/cctv-camera-installation/'],
  ['what-is-delayed-egress', '/best-biometric-access-control-system/'],
];
test('/insights/ lists 3 posts newest first, one h1', () => {
  const html = read('/insights/');
  assert.equal((html.match(/<h1/g) || []).length, 1);
  const hrefs = [...html.matchAll(/href="\/insights\/([a-z-]+)\/"/g)].map((m) => m[1]);
  assert.deepEqual([...new Set(hrefs)], posts.map((p) => p[0]));
  assert.ok(!html.includes('TODO(') && !html.includes('→'));
});
test('each post has Article JSON-LD, service link, CTA, one h1', () => {
  for (const [s, svc] of posts) {
    assert.ok(existsSync(`dist/insights/${s}/index.html`), s);
    const html = read(`/insights/${s}/`);
    assert.match(html, /"@type":"Article"/);
    assert.ok(html.includes(`href="${svc}"`), s);
    assert.ok(html.includes('href="/contact/"') && html.includes('Request a site survey'), s);
    assert.equal((html.match(/<h1/g) || []).length, 1, s);
    assert.match(html, /<title>[^<]*\| Asquare Technologies<\/title>/);
  }
});
test('service pages link their related insights', () => {
  for (const [s, svc] of posts) assert.ok(read(svc).includes(`href="/insights/${s}/"`), svc);
});
