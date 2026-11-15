import { test } from 'node:test'; import assert from 'node:assert/strict'; import { existsSync, readFileSync } from 'node:fs';
import { services } from '../src/data/services.js';
const read = (f) => readFileSync(f, 'utf8');
const origin = 'https://www.asquaretechnologies.ae';
test('sitemap lists every public page, not 404/privacy/terms', () => {
  const xml = read('dist/sitemap.xml');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  for (const p of ['/', '/services/', '/projects/', '/clients/', '/insights/', '/about-us/', '/contact/', ...services.map((s) => `/${s.slug}/`)]) assert.ok(locs.includes(origin + p), p);
  assert.ok(locs.some((l) => l.startsWith(`${origin}/projects/`) && l !== `${origin}/projects/`), 'case study');
  assert.ok(locs.some((l) => l.startsWith(`${origin}/insights/`) && l !== `${origin}/insights/`), 'post');
  assert.ok(locs.every((l) => l.startsWith(origin) && l.endsWith('/')));
  for (const p of ['/404/', '/privacy-policy/', '/terms/']) assert.ok(!locs.includes(origin + p), `sitemap leaks ${p}`);
  assert.ok(!locs.some((l) => l.includes('404')), '404 page');
});
test('robots.txt allows all and points to the sitemap', () => {
  const t = read('dist/robots.txt');
  assert.match(t, /Allow: \//); assert.match(t, new RegExp(`Sitemap: ${origin}/sitemap.xml`));
});
test('home has LocalBusiness JSON-LD with www urls', () => {
  const m = read('dist/index.html').match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g).map((s) => s.replace(/<[^>]+>/g, '')).map(JSON.parse).flat();
  const lb = m.find((x) => x['@type'] === 'LocalBusiness');
  assert.ok(lb); assert.equal(lb.url, origin + '/'); assert.equal(lb.telephone, '+971588832782'); assert.ok(lb.address.addressLocality === 'Sharjah'); assert.equal(lb.sameAs.length, 2);
});
test('about: no team section, offices, 6 claims', () => {
  const h = read('dist/about-us/index.html');
  assert.equal((h.match(/<h1/g) || []).length, 1);
  // ponytail: section headings (h2/h3) must not name a team/people/leadership section. The one known
  // claim title is allowlisted by exact text, so any new "Our team"/"Leadership" heading still fails.
  const claimTitles = new Set(['An experienced technical team']);
  const heads = [...h.matchAll(/<h[23][^>]*>([\s\S]*?)<\/h[23]>/g)].map((m) => m[1].replace(/<[^>]+>/g, '').trim());
  assert.ok(heads.includes('An experienced technical team'), 'claim heading still present');
  const bad = heads.filter((t) => /\b(team|people|leadership)\b/i.test(t) && !claimTitles.has(t));
  assert.deepEqual(bad, []);
  for (const s of ['Sharjah, UAE (HQ)', 'Regina, Canada', 'How we work', 'Why choose us', 'We make business technology simpler.']) assert.ok(h.includes(s), s);
});
test('contact: h1, form, direct links', () => {
  const h = read('dist/contact/index.html');
  assert.match(h, /<h1[^>]*>Tell us about your site<\/h1>/);
  assert.match(h, /href="tel:\+971588832782"/); assert.match(h, /href="tel:\+13065026224"/); assert.match(h, /mailto:info@asquaretechnologies\.ae/);
  assert.match(h, /Request a site survey/);
});
test('legal and 404: one h1, noindex on legal, no sitemap leak', () => {
  for (const [f, h1, noindex] of [['privacy-policy/index.html', 'Privacy Policy', true], ['terms/index.html', 'Terms of Service', true], ['404.html', 'Page not found', true]]) {
    const h = read(`dist/${f}`);
    assert.equal((h.match(/<h1/g) || []).length, 1, f);
    assert.match(h, new RegExp(`<h1[^>]*>${h1}</h1>`));
    assert.equal(/<meta name="robots" content="noindex"/.test(h), noindex, f);
  }
});
test('og image exists and is small', () => {
  assert.ok(existsSync('dist/og.jpg')); assert.ok(readFileSync('dist/og.jpg').length < 200_000);
  assert.match(read('dist/index.html'), /og:image" content="https:\/\/www\.asquaretechnologies\.ae\/og\.jpg"/);
});
