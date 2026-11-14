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
