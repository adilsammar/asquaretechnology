// Site-wide checks over every built page. Run after `npm run build`.
import { test } from 'node:test'; import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
const walk = (d) => readdirSync(d).flatMap((f) => { const p = `${d}/${f}`; return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : []; });
const pages = walk('dist').map((f) => [f, readFileSync(f, 'utf8')]);
const banned = ['TODO(', '99.9%', '500+', '12+ years', '200+', 'Certified Partner', '5.0 Rating', 'Dubai, UAE', 'Cisco', 'Mikrotik', 'Honeywell'];

test('dist has pages', () => assert.ok(pages.length > 20, `${pages.length} pages`));

test('no TODO( or banned strings', () => {
  const hits = pages.flatMap(([f, h]) => banned.filter((s) => h.includes(s)).map((s) => `${f}: ${s}`));
  assert.deepEqual(hits, []);
});

test('exactly one h1 per page', () => {
  const bad = pages.filter(([, h]) => (h.match(/<h1[\s>]/g) || []).length !== 1).map(([f]) => f);
  assert.deepEqual(bad, []);
});

test('every img has an alt attribute (empty allowed)', () => {
  const bad = pages.flatMap(([f, h]) => [...h.matchAll(/<img\b[^>]*>/g)].filter((m) => !/\salt(=|\s|>|\/)/.test(m[0])).map((m) => `${f}: ${m[0].slice(0, 80)}`));
  assert.deepEqual(bad, []);
});

test('every internal href resolves to a dist file or directory', () => {
  const bad = [];
  for (const [f, h] of pages) {
    for (const [, raw] of h.matchAll(/\shref="(\/(?!\/)[^"]*)"/g)) {
      const p = decodeURI(raw.replace(/&amp;/g, '&').split(/[?#]/)[0]);
      if (!existsSync(`dist${p}`) && !existsSync(`dist${p}.html`)) bad.push(`${f}: ${raw}`);
    }
  }
  assert.deepEqual([...new Set(bad)], []);
});

test('no page links to /projects/?industry=X for an industry with zero projects', async () => {
  const { readdirSync, readFileSync: rf } = await import('node:fs');
  const { industries } = await import('../src/data/industries.js');
  const used = new Set(readdirSync('src/content/projects').filter((f) => f.endsWith('.md')).map((f) => rf(`src/content/projects/${f}`, 'utf8').match(/^industry:\s*(\S+)/m)?.[1]));
  const bad = [];
  for (const i of industries.filter((x) => !used.has(x.id))) for (const [f, h] of pages) if (h.includes(`industry=${i.id}`)) bad.push(`${f}: ${i.id}`);
  assert.deepEqual(bad, []);
});
