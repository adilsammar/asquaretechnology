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
test('hero: one full screen, no logo strip inside it', () => {
  const hero = html.slice(html.indexOf('<section class="hero"'), html.indexOf('</section>', html.indexOf('<section class="hero"')));
  assert.ok(!hero.includes('class="mq'), 'the client logos moved out of the hero');
  const css = readFileSync('src/pages/index.astro', 'utf8');
  assert.match(css, /\.hero \{[^}]*min-block-size: 100svh/);
});
test('mobile actions match desktop: no bottom bar, the header button and the WhatsApp button serve every size', () => {
  assert.ok(!html.includes('class="mbar'), 'the mobile bottom bar is gone');
  assert.match(html, /class="cta"[\s\S]*?<span class="cta__l"[^>]*>Request a site survey<\/span><span class="cta__s"[^>]*>Site survey<\/span>/);
  assert.match(html, /<a class="fab"[^>]*aria-label="Chat on WhatsApp"/);
  const header = readFileSync('src/components/Header.astro', 'utf8'), fab = readFileSync('src/components/WhatsAppFab.astro', 'utf8');
  assert.doesNotMatch(header, /\.cta \{ display: none/);
  assert.doesNotMatch(fab, /\.fab \{ display: none/);
});
test('the logo is a two-line wordmark beside the mark', () => {
  assert.match(html, /<span class="logo__t"[^>]*><span[^>]*>Asquare<\/span><span[^>]*>Technologies<\/span><\/span>/);
});
test('home title does not duplicate the brand', () => {
  assert.match(html, /<title>IT, Security &amp; AV Systems in Sharjah, UAE &amp; Canada \| Asquare Technologies<\/title>/);
  const d = html.match(/<meta name="description" content="([^"]+)"/)[1];
  assert.ok(d.length >= 150 && d.length <= 160, `description ${d.length} chars`);
});
test('home sections in order', () => {
  const heads = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => m[1].trim());
  // the story right after the hero; the client logos further down, after the work they vouch for
  assert.equal(heads[0], 'Your office is one system');
  const want = ['Your office is one system', 'What we do', 'Featured projects', 'Trusted by businesses across the UAE', 'How we work', 'Brands we install and support', 'Planning a new office, upgrade or security project?'];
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
