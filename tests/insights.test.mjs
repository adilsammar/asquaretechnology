import { test } from 'node:test'; import assert from 'node:assert/strict'; import { existsSync, readFileSync } from 'node:fs';
const read = (p) => readFileSync(`dist${p}index.html`, 'utf8');
const posts = [
  ['your-office-is-an-engineering-system', '/it-infrastructure-services/'],
  ['security-is-infrastructure', '/cctv-camera-installation/'],
  ['what-is-delayed-egress', '/best-biometric-access-control-system/'],
  ['what-happens-on-a-site-survey', '/turnkey-workplace-technology-integrator/'],
  ['what-a-good-meeting-room-av-setup-needs', '/conference-room-audio-video-setup/'],
  ['what-an-amc-should-include', '/it-maintenance-amc/'],
  ['fingerprint-card-or-mobile-access-control', '/best-biometric-access-control-system/'],
  ['planning-business-wifi', '/networking-solutions/'],
  ['cat6-vs-cat6a-vs-fibre', '/structured-cabling-services/'],
  ['choosing-cctv-for-an-office-or-warehouse', '/cctv-camera-installation/'],
];
test('/insights/ lists 10 posts newest first, one h1', () => {
  const html = read('/insights/');
  assert.equal((html.match(/<h1/g) || []).length, 1);
  const hrefs = [...html.matchAll(/href="\/insights\/([a-z0-9-]+)\/"/g)].map((m) => m[1]);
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
import { readdirSync, statSync } from 'node:fs';
const walk = (d) => readdirSync(d).flatMap((f) => { const p = `${d}/${f}`; return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : []; });
test('JSON-LD URLs use the canonical www origin', () => {
  for (const f of walk('dist')) {
    for (const m of readFileSync(f, 'utf8').matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
      for (const u of [...m[1].matchAll(/"(?:mainEntityOfPage|url|@id)":"(https?:[^"]+)"/g)].map((x) => x[1])) assert.ok(u.startsWith('https://www.asquaretechnologies.ae/'), `${f} ${u}`);
    }
  }
  assert.ok(read('/insights/security-is-infrastructure/').includes('"mainEntityOfPage":"https://www.asquaretechnologies.ae/insights/security-is-infrastructure/"'));
});
