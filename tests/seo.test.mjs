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
// every JSON-LD node on a page, @graph flattened
const ld = (f) => read(f).match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g).map((s) => s.replace(/<[^>]+>/g, '')).map(JSON.parse).flatMap((x) => x['@graph'] ?? [x]);
test('home has LocalBusiness JSON-LD with www urls', () => {
  const m = ld('dist/index.html');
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

// ---------- agent readiness (llms.txt, Content-Signal, lastmod, several schema types) ----------
test('home JSON-LD: business, website and the services it offers, linked by @id', () => {
  const m = ld('dist/index.html'), types = new Set(m.map((x) => x['@type']));
  for (const t of ['LocalBusiness', 'WebSite']) assert.ok(types.has(t), t);
  const lb = m.find((x) => x['@type'] === 'LocalBusiness'), site = m.find((x) => x['@type'] === 'WebSite');
  assert.equal(lb['@id'], `${origin}/#business`); assert.equal(site.publisher['@id'], lb['@id']);
  const offered = lb.hasOfferCatalog.itemListElement.map((o) => o.itemOffered);
  assert.equal(offered.length, services.length);
  assert.ok(offered.every((s) => s['@type'] === 'Service' && s.url.startsWith(origin)));
});
test('service pages: a Service node provided by the business, plus the FAQ', () => {
  const s = services[0], m = ld(`dist/${s.slug}/index.html`);
  const svc = m.find((x) => x['@type'] === 'Service');
  assert.equal(svc.name, s.name); assert.equal(svc.provider['@id'], `${origin}/#business`); assert.equal(svc.url, `${origin}/${s.slug}/`);
  if (s.faqs?.length) assert.ok(m.some((x) => x['@type'] === 'FAQPage'));
});
test('llms.txt: an h1, a summary and links to the key pages', () => {
  const t = read('dist/llms.txt');
  assert.match(t, /^# Asquare Technologies\n\n> .+/);
  for (const p of ['/services/', '/projects/', '/about-us/', '/contact/', ...services.map((s) => `/${s.slug}/`)]) assert.ok(t.includes(`](${origin}${p})`), p);
  assert.ok(t.includes('info@asquaretechnologies.ae'));
});
test('robots.txt declares Content-Signal', () => {
  assert.match(read('dist/robots.txt'), /^Content-Signal: search=yes, ai-input=yes, ai-train=no$/m);
});
test('sitemap: every url has a lastmod (YYYY-MM-DD); posts use their own date', () => {
  const xml = read('dist/sitemap.xml'), urls = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => m[1]);
  assert.ok(urls.length > 10 && urls.every((u) => /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/.test(u)));
  const post = urls.find((u) => /\/insights\/[^<]+\/<\/loc>/.test(u)), html = read(`dist${post.match(/<loc>https:\/\/[^/]+([^<]+)/)[1]}index.html`);
  assert.equal(post.match(/<lastmod>([^<]+)/)[1], html.match(/<time datetime="(\d{4}-\d{2}-\d{2})/)[1]);
});
