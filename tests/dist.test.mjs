import { test } from 'node:test'; import assert from 'node:assert/strict'; import { existsSync, readFileSync } from 'node:fs';
const page = p => `dist${p}index.html`;
test('preserved URLs exist', () => {
  for (const p of ['/', '/about-us/', '/contact/']) assert.ok(existsSync(page(p)), p);
});
test('home has lang, canonical and one h1', () => {
  const html = readFileSync(page('/'), 'utf8');
  assert.match(html, /<html lang="en"/);
  assert.match(html, /<link rel="canonical" href="https:\/\/www\.asquaretechnologies\.ae\/"/);
  assert.equal((html.match(/<h1/g) || []).length, 1);
});
test('chrome: correct Canada tel, WhatsApp link, CTA, no banned strings', () => {
  const html = readFileSync('dist/index.html', 'utf8');
  assert.match(html, /href="tel:\+13065026224"/);
  assert.doesNotMatch(html, /tel:\+13060000000/);
  assert.match(html, /href="https:\/\/wa\.me\/971588832782/);
  assert.match(html, /Request a site survey/);
  for (const s of ['99.9%','500+','Certified Partner','5.0 Rating','TODO(']) assert.ok(!html.includes(s), s);
});
import { readdirSync, statSync } from 'node:fs';
const walk = d => readdirSync(d).flatMap(f => { const p = `${d}/${f}`; return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : []; });
test('no dist page leaks TODO(; home has FAB and header details', () => {
  for (const f of walk('dist')) assert.ok(!readFileSync(f, 'utf8').includes('TODO('), f);
  const html = readFileSync('dist/index.html', 'utf8');
  assert.match(html, /aria-label="Chat on WhatsApp"/);
  assert.match(html, /<header[\s\S]*<details[\s\S]*<\/header>/);
});
test('home enquiry area has no client logos', async () => {
  const { clients } = await import('../src/data/clients.js');
  const html = readFileSync('dist/index.html', 'utf8');
  const band = html.slice(html.indexOf('id="enquiry"'), html.indexOf('</section>', html.indexOf('id="enquiry"')));
  const names = new Set(clients.map((c) => c.name));
  const alts = [...band.matchAll(/<img[^>]*\salt="([^"]+)"/g)].map((m) => m[1]).filter((a) => names.has(a));
  assert.equal(alts.length, 0);
  assert.ok(!band.includes('enq__logos'));
});
const imgSize = (f) => { // source dimensions: SVG (viewBox, else width/height), PNG IHDR, WebP header
  if (f.endsWith('.svg')) {
    const t = readFileSync(f, 'utf8').match(/<svg[^>]*>/)[0];
    const vb = t.match(/viewBox="\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)/);
    return vb ? [+vb[1], +vb[2]] : [+t.match(/\swidth="([\d.]+)/)[1], +t.match(/\sheight="([\d.]+)/)[1]];
  }
  const b = readFileSync(f);
  if (f.endsWith('.png')) return [b.readUInt32BE(16), b.readUInt32BE(20)];
  const k = b.toString('ascii', 12, 16);
  if (k === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (k === 'VP8L') { const v = b.readUInt32LE(21); return [1 + (v & 0x3fff), 1 + ((v >> 14) & 0x3fff)]; }
  return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
};
test('brand logo imgs keep the source file aspect ratio', async () => {
  const { brands } = await import('../src/data/brands.js');
  const html = readFileSync('dist/index.html', 'utf8');
  const sec = html.slice(html.indexOf('Brands we install and support'));
  let nonSquare = 0;
  for (const b of brands) {
    const tag = sec.match(new RegExp(`<img[^>]*alt="${b.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]*>`));
    assert.ok(tag, b.name);
    const w = +tag[0].match(/\swidth="(\d+)"/)[1], h = +tag[0].match(/\sheight="(\d+)"/)[1];
    const [sw, sh] = imgSize(`src/assets/${b.logo}`);
    if (Math.abs(sw / sh - 1) > 0.05) nonSquare++;
    assert.ok(Math.abs(w / h / (sw / sh) - 1) < 0.02, `${b.name}: ${w}x${h} vs ${sw}x${sh}`);
  }
  assert.ok(nonSquare >= 10, `only ${nonSquare} non-square brand logos`);
});
test('real logo in header and footer, new favicon', () => {
  const html = readFileSync('dist/index.html', 'utf8');
  assert.ok(!html.includes('<b aria-hidden="true">a</b>'));
  assert.match(html, /<header[\s\S]*<img[^>]*logo-mark[\s\S]*<\/header>/);
  assert.match(html, /<footer[\s\S]*<img[^>]*logo-lockup[\s\S]*<\/footer>/);
  assert.match(html, /rel="icon"[^>]*href="\/favicon\.png"/);
  assert.match(html, /rel="apple-touch-icon"/);
});
test('contact page form keeps the proof aside (quote only, no logos)', () => {
  const html = readFileSync('dist/contact/index.html', 'utf8');
  assert.match(html, /class="enq__proof[^"]*"[\s\S]*<blockquote[ >]/);
});
test('10 service pages: h1, title, FAQPage, preselected form', async () => {
  const { services } = await import('../src/data/services.js');
  assert.equal(services.length, 10);
  for (const s of services) {
    assert.ok(existsSync(page(`/${s.slug}/`)), s.slug);
    const html = readFileSync(page(`/${s.slug}/`), 'utf8');
    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, s.slug);
    const h1 = html.match(/<h1[^>]*>([^<]*)<\/h1>/)[1].replace(/&#38;|&amp;/g, '&');
    assert.equal(h1, s.name, s.slug);
    assert.match(html, /<title>[^<]*\| Asquare Technologies<\/title>/, s.slug);
    if (s.faqs?.length) assert.match(html, /"@type":"FAQPage"/, s.slug);
    assert.match(html, new RegExp(`<option value="${s.slug}"[^>]*selected`), s.slug);
  }
  assert.match(readFileSync(page('/networking-solutions/'), 'utf8'), /Case studies coming soon\. Ask us for references\./);
  assert.match(readFileSync(page('/cctv-camera-installation/'), 'utf8'), /href="\/projects\/commercial-cctv-installation\/"/);
});
test('services overview lists every service and the CTA', async () => {
  const { services } = await import('../src/data/services.js');
  const html = readFileSync(page('/services/'), 'utf8');
  for (const s of services) assert.ok(html.includes(`href="/${s.slug}/"`), s.slug);
  assert.match(html, /Not sure what you need\?/);
});

test('hosting (Apache/LiteSpeed, e.g. Hostinger): .htaccess ships with the site', () => {
  const ht = readFileSync('dist/.htaccess', 'utf8');
  assert.match(ht, /^ErrorDocument 404 \/404\.html$/m, 'the site\'s own 404 page');
  assert.match(ht, /RewriteCond %\{HTTP_HOST\} \^asquaretechnologies\\\.ae\$ \[NC\]\nRewriteRule \^ https:\/\/www\.asquaretechnologies\.ae%\{REQUEST_URI\} \[L,R=301\]/, 'bare domain → www (only for the real domain, so a temporary preview address still works)');
  assert.match(ht, /mod_deflate/); assert.match(ht, /Options -Indexes/);
  assert.match(readFileSync('dist/_astro/.htaccess', 'utf8'), /max-age=31536000, immutable/, 'hashed assets cached for a year');
});
test('robots.txt, llms.txt and the sitemap are never cached for long (the CDN honours Expires)', () => {
  const ht = readFileSync('dist/.htaccess', 'utf8');
  for (const t of ['text/plain', 'application/xml', 'text/html']) assert.match(ht, new RegExp(`ExpiresByType ${t} "access plus 0 seconds"`), t);
});
