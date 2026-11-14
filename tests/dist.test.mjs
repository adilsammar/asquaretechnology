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
test('home enquiry band keeps client-logo proof next to the form', async () => {
  const { clients } = await import('../src/data/clients.js');
  const html = readFileSync('dist/index.html', 'utf8');
  const band = html.slice(html.indexOf('id="enquiry"'), html.indexOf('</section>', html.indexOf('id="enquiry"')));
  const names = new Set(clients.map((c) => c.name));
  const alts = [...band.matchAll(/<img[^>]*\salt="([^"]+)"/g)].map((m) => m[1]).filter((a) => names.has(a));
  assert.ok(alts.length >= 4, `logos: ${alts.length}`);
});
test('contact page form keeps the full proof aside (logos + quote)', () => {
  const html = readFileSync('dist/contact/index.html', 'utf8');
  assert.match(html, /class="enq__proof[^"]*"[\s\S]*<blockquote[ >]/);
});
