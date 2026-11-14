# Asquare Technologies Website Build Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. Before the first UI edit, load the `impeccable` skill's `reference/craft-floor.md`.

**Goal:** Replace the old single-page React build with a fast, multi-page, SEO-friendly static site for Asquare Technologies. It uses the "as-built drawing" concept and the Gulf dusk gradient system, and all content comes from verified data with visible placeholders.

**Architecture:**
- **Astro static site:** one HTML file per URL, with the live site's URLs kept exactly.
- **Content:** site content lives in `src/data/*.js`; projects and blog posts are Astro content collections (Markdown).
- **Motion:** framework-free. CSS plus three small vanilla scripts: the exploded-drawing scroll, count-up, and marquee pause. Their maths is pure functions in `src/lib/`, unit-tested with `node:test`.

**Tech Stack:**
- Astro 6.4.8 (pinned: Astro 7 needs Node ≥ 22.23 and this machine has 22.15.1)
- Plain scoped CSS with design tokens
- `@fontsource-variable/archivo` 5.3.0 (width axis) and `@fontsource/ibm-plex-sans` 5.3.0
- `node:test` for tests
- No React, Tailwind or framer-motion

**Spec:**
- [docs/site/CONTENT.md](../../site/CONTENT.md): approved content and sitemap.
- [docs/site/DESIGN.md](../../site/DESIGN.md): approved design, Gulf dusk.
- [docs/site/FACTS.md](../../site/FACTS.md): the source of every claim.
- [docs/site/CLIENT-REQUESTS.md](../../site/CLIENT-REQUESTS.md): the placeholder list.

**Deviation from DESIGN.md §7, decided here:** DESIGN.md names framer-motion for the signature moment. The plan uses a ~40-line vanilla scroll script instead, because there's no React elsewhere on the site, so shipping React plus Motion for a single SVG would add about 60 KB for nothing. The behaviour is identical. Tailwind is also dropped: the design is token-driven bespoke CSS, which Astro scopes per component.

## Global Constraints

- **Node:** 22.15.1 (local). `astro@6.4.8` exactly.
- **URLs:** `trailingSlash: 'always'`, `build.format: 'directory'`, `site: 'https://www.asquaretechnologies.ae'`. These paths must exist in `dist/`:
  - `/it-infrastructure-services/`
  - `/networking-solutions/`
  - `/structured-cabling-services/`
  - `/cctv-camera-installation/`
  - `/best-biometric-access-control-system/`
  - `/conference-room-audio-video-setup/`
  - `/led-screen-installation-company/`
  - `/turnkey-workplace-technology-integrator/`
  - `/about-us/`
  - `/contact/`
- **Facts:** every number, name, quote and contact detail comes from `src/data/*` and matches FACTS.md. Banned strings anywhere in `dist/`: `99.9%`, `500+`, `12+ years`, `200+`, `Certified Partner`, `5.0 Rating`, `Dubai, UAE` as the HQ, `Cisco`, `Mikrotik`, `Honeywell`.
- **Placeholders:** created only with `todo(note)`, and rendered only through `<Placeholder>`. The raw string `TODO(` must never appear in `dist/`.
- **Colors (DESIGN.md §2, Gulf dusk):**
  - `--paper #F5F7F7`, `--white #FFFFFF`, `--ink #1E2B33`, `--aqua #B6E2EC`, `--muted #4E5D66`
  - `--dusk-base #121C23`, `--dusk-teal #1F5E6E`, `--dusk-amber #FF9A3C`, `--dusk-deep #0E2F3A`, `--dusk-slate #27485A`
  - `--on-dark #F1F6F7`, `--on-dark-muted #B4C3C8`
  - `--grad-cta: linear-gradient(135deg,#FFB547,#FF6B1A)`, with text `#17212A` on top of it
  - `--grad-line: linear-gradient(90deg,#FF9A3C,#1F5E6E)`
  - `--focus #FF9A3C`
- **Gradients** only in the hero, the CTA/stats band, the footer glow, the primary buttons, the active drawing layer and accent rules. No gradient text. No purple or indigo.
- **Type:**
  - Display: Archivo, `font-stretch` 112–118%, weight 700–800, tracking −0.02 to −0.025em.
  - Body: IBM Plex Sans, 18px, line-height 1.55, measure 65–72ch.
  - Scale ratio 1.25. h1 `clamp(2.4rem,4.6vw,4.1rem)`, h2 `clamp(2rem,3.4vw,2.8rem)`.
- **Banned (anti-slop):** eyebrow/kicker labels, ALL-CAPS labels, `→` on buttons, emoji, identical icon-card grids. Numbered markers appear only on the 5-step process.
- **Copy:** plain, at a 5th–7th grade reading level. Buttons name their action. The primary CTA is always "Request a site survey".
- **Motion:**
  - One signature: the exploded system drawing.
  - Supporting: section reveal, logo marquee, count-up.
  - Ambient: the hero mesh drifts on a 20–30 s cycle.
  - Everything is static under `prefers-reduced-motion: reduce`, and all content is visible without JS.
- **Accessibility:**
  - Body contrast ≥ 4.5:1.
  - `:focus-visible` ring: 3px `--focus` with a 2px offset.
  - Tap targets ≥ 44px.
  - Text selection themed aqua.
  - `<html lang="en">`, logical CSS properties (`margin-inline`, `padding-inline-start`, …).
- **Tests:** `npm test` runs `node --test tests/`. `npm run build` must pass before every commit.
- **Commits:** no `Co-Authored-By` trailer (user's global rule).

## Review Focus

1. **JS disabled or a script error:** all text, links, the mobile menu and the form must still work. The drawing shows fully exploded with every layer labelled. → Task 5 test `noscript layers render exploded` and Task 3's menu, which uses native `<details>`.
2. **Narrow phones (360–390px):** the expanded Archivo headings and long service names ("Access Control & Door Security") must not cause horizontal scroll. → Task 12's overflow check at 360px.
3. **Form with no backend configured, or a bad phone/email** (UAE numbers written `058 883 2782`, `+971 58…`, `00971…`): the visitor still reaches Asquare. → Task 6 tests for `validateEnquiry` and the WhatsApp fallback.
4. **A placeholder leaking as raw text** (`TODO(client…`) instead of a styled slot. → Task 2 test plus Task 12's `dist` scan.
5. **Old Google-indexed URLs** returning 404 after launch. → Task 1's dist-path test, extended in Task 7.

---

## File Structure

```
astro.config.mjs                 site, trailingSlash, build.format
package.json                     scripts: dev, build, preview, test
public/                          favicon.svg, robots.txt, og.jpg (from logo)
src/
  styles/tokens.css              all CSS custom properties + base + focus/selection/scrollbar
  lib/
    todo.js                      todo(), isTodo()
    explode.js                   layerOffsets(), activeStep()
    enquiry.js                   validateEnquiry(), buildWhatsAppUrl(), normalizePhone()
    count.js                     countAt()
  data/
    facts.js                     company, contact, offices, stats
    services.js                  10 services + groups
    clients.js  brands.js  testimonials.js  process.js  industries.js  nav.js
  assets/clients/*.webp  assets/brands/*.webp  assets/logo.png
  components/
    Layout.astro  Seo.astro  Header.astro  Footer.astro  WhatsAppFab.astro  MobileBar.astro
    Button.astro  Placeholder.astro  CableTag.astro  Section.astro
    DuskMesh.astro  SystemDrawing.astro  SystemSection.astro  LogoMarquee.astro
    ServiceGroups.astro  ProcessSteps.astro  Testimonials.astro  BrandGrid.astro
    StatsBand.astro  EnquiryForm.astro  ProjectCard.astro  Faq.astro
  scripts/  explode-client.js  count-client.js  enquiry-client.js  reveal-client.js
  content.config.ts              collections: projects, insights
  content/projects/*.md   content/insights/*.md
  pages/
    index.astro  services/index.astro  [service].astro
    projects/index.astro  projects/[slug].astro  clients.astro
    insights/index.astro  insights/[slug].astro
    about-us.astro  contact.astro  privacy-policy.astro  terms.astro  404.astro  sitemap.xml.js
tests/  *.test.mjs
```

Deleted: `src/App.jsx`, `src/App.css`, `src/main.jsx`, `src/index.css`, `src/components/*.jsx`, `src/assets/{hero.png,react.svg,vite.svg}`, `index.html`, `vite.config.js`, `tailwind.config.js`, `postcss.config.js`, `eslint.config.js`, `public/icons.svg`.

---

### Task 1: Astro scaffold, tokens and URL contract

**Files:**
- Delete: everything in the "Deleted" list above
- Modify: `package.json`, `.gitignore` (add `.astro/`)
- Create: `astro.config.mjs`, `src/styles/tokens.css`, `src/components/Layout.astro`, `src/components/Seo.astro`, `src/pages/index.astro` (stub H1), `src/pages/about-us.astro` (stub), `src/pages/contact.astro` (stub), `tests/dist.test.mjs`

**Interfaces:**
- Produces: `<Layout title description path schema? dark?>` (with a slot) in `src/components/Layout.astro`. It imports `tokens.css` and the fonts, renders `<Seo>`, sets `<html lang="en">`, and puts a skip link first.
- Produces: `<Seo title description path image?>`, which emits title, meta description, canonical (`site + path`), and OG/Twitter tags.
- Produces: tokens: every color and type value from Global Constraints as CSS vars, plus `--radius-panel:20px; --radius-media:12px; --max:1280px; --gutter:24px`.

- [ ] **Step 1: Reset dependencies**

```bash
npm uninstall react react-dom framer-motion lucide-react @vitejs/plugin-react tailwindcss postcss autoprefixer eslint @eslint/js eslint-plugin-react-hooks eslint-plugin-react-refresh globals @types/react @types/react-dom vite
npm install astro@6.4.8 @fontsource-variable/archivo@5.3.0 @fontsource/ibm-plex-sans@5.3.0
```

Set scripts: `"dev":"astro dev","build":"astro build","preview":"astro preview","test":"node --test tests/"`.

- [ ] **Step 2: Write the failing test `tests/dist.test.mjs`**

```js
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
```

- [ ] **Step 3: Run `npm run build; npm test`**. Expected: the build fails or the test fails, because the pages don't exist yet.
- [ ] **Step 4: Implement the config, tokens, Layout, Seo and stub pages.**
  - Fonts: `import '@fontsource-variable/archivo/wdth.css'` and `@fontsource/ibm-plex-sans/{400,500,600}.css`.
  - `tokens.css` also sets `::selection{background:var(--aqua);color:var(--ink)}`, `:focus-visible{outline:3px solid var(--focus);outline-offset:2px}`, a themed scrollbar, `body{background:var(--paper);color:var(--ink)}`, and a reduced-motion block that sets `animation:none; transition:none` on `*`.
- [ ] **Step 5: Run `npm run build && npm test`**. Expected: PASS.
- [ ] **Step 6: Commit** with `git add -A && git commit -m "chore: replace Vite SPA with Astro static site scaffold and design tokens"`.

### Task 2: Data layer and placeholders

**Files:**
- Create:
  - `src/lib/todo.js`
  - `src/data/{facts,services,clients,brands,testimonials,process,industries,nav}.js`
  - `src/components/Placeholder.astro`, `src/components/CableTag.astro`
  - `tests/data.test.mjs`
- Create: `src/assets/clients/*.webp` (14), `src/assets/brands/*.webp` (27), `src/assets/logo.png`. Download them from `https://www.asquaretechnologies.ae/assets/images/...` (exact URLs are in FACTS.md §6). Save under corrected names: `alhua→dahua`, `schenieder→schneider-electric`, `ubiquitinetworks→ubiquiti`, `avlon→avalon`, `dlink→d-link`.

**Interfaces:**
- Produces: `todo(note: string) → { todo: string }` and `isTodo(v: unknown) → boolean`.
- Produces: `<Placeholder note kind="photo"|"text"|"logo">`. It renders a hatched aqua frame with a `<CableTag>` reading "Coming soon: {note}", and puts the raw note only in an HTML comment-free `data-note` attribute. **It must not output the literal `TODO(`.**
- Produces: `<CableTag text tone="light"|"dark"|"active">`, a pill label (the active tone uses `--grad-cta`).
- Produces (from `facts.js`):
  - `company { name:'Asquare Technologies', legalName: todo('confirm legal name'), tagline:'IT Partner, Not Just a Vendor.', mission }`
  - `contact { phoneUae:'+971 58 883 2782', telUae:'+971588832782', whatsapp:'971588832782', phoneCa:'+1 306 502 6224', telCa:'+13065026224', email:'info@asquaretechnologies.ae', linkedin, instagram }`
  - `offices[] { id:'sharjah'|'regina', label, address, phone, tel, hours: todo(...), map: todo(...) }`
  - `stats[] { value:number, suffix:'+'|'', label, confirmed:false }`, holding exactly 165 projects, 6 years and 2 countries
- Produces (from `services.js`):
  - `groups[] { id:'it'|'security'|'av'|'workplace', name }`, using the 4 groups from CONTENT.md §2
  - `services[] { slug, name, group, promise, problem, included:string[], audience:string[], brands:string[] /*brand ids*/, faqs:{q,a}[], status:'live'|'confirm', title, description }`, holding exactly the 10 rows of CONTENT.md §2/§5, with the slugs taken verbatim (no slashes)
  - `bySlug(slug)`
- Produces:
  - `clients[] { id, name, logo /*imported asset*/, services:string[] }`. Services are known for 5 clients (from testimonials); the rest are `[]`.
  - `brands[] { id, name, category:'network'|'security'|'av'|'power', logo }`
  - `testimonials[] { name, company, services:string[], quote }`. The quote is the **verbatim** text copied from the live homepage's "What Our Clients Say" section (casing fixed only).
  - `process[]`: the 5 steps `{ n, title, text }`, with titles exactly *Understand your site / Plan & design / Install & integrate / Hand over & train / Support & maintain*
  - `industries[] { id, name, line }`: the 6 industries from CONTENT.md §4.8
  - `nav`: the header items and footer columns
- `included`/`faqs` content comes from the live service pages (fetch each URL in FACTS.md §3; fix typos; keep the meaning). The new AMC and Starlink services get `faqs: []` and `included` from CONTENT.md §5.

- [ ] **Step 1: Write the failing `tests/data.test.mjs`**

```js
import { test } from 'node:test'; import assert from 'node:assert/strict';
import { services, groups } from '../src/data/services.js'; import { brands } from '../src/data/brands.js';
import { stats, contact } from '../src/data/facts.js'; import { todo, isTodo } from '../src/lib/todo.js';
const LIVE = ['it-infrastructure-services','networking-solutions','structured-cabling-services','cctv-camera-installation','best-biometric-access-control-system','conference-room-audio-video-setup','led-screen-installation-company','turnkey-workplace-technology-integrator'];
test('10 services, unique slugs, all 8 live slugs kept', () => {
  assert.equal(services.length, 10);
  assert.equal(new Set(services.map(s => s.slug)).size, 10);
  for (const s of LIVE) assert.ok(services.some(x => x.slug === s), s);
});
test('every service brand id exists, every group id exists', () => {
  const ids = new Set(brands.map(b => b.id)); const gids = new Set(groups.map(g => g.id));
  for (const s of services) { assert.ok(gids.has(s.group), s.slug); for (const b of s.brands) assert.ok(ids.has(b), `${s.slug}:${b}`); }
});
test('stats are the verified ones only', () => {
  assert.deepEqual(stats.map(s => s.value), [165, 6, 2]);
});
test('brands: 27, no invented partners', () => {
  assert.equal(brands.length, 27);
  for (const n of ['Cisco','Mikrotik','Axis','Honeywell']) assert.ok(!brands.some(b => b.name === n), n);
});
test('todo helper', () => { assert.ok(isTodo(todo('x'))); assert.ok(!isTodo('x')); assert.ok(!isTodo(null)); });
test('contact numbers are correct (no 0000000 Canada link)', () => { assert.equal(contact.telCa, '+13065026224'); });
```

- [ ] **Step 2: Run `npm test`**. Expected: FAIL, modules not found.
- [ ] **Step 3: Implement the data files, `todo.js`, Placeholder and CableTag; download the assets.**
- [ ] **Step 4: Run `npm test && npm run build`**. Expected: PASS.
- [ ] **Step 5: Commit** with `git commit -m "feat: add verified site data, logo assets and placeholder slot"`.

### Task 3: Site chrome: header, footer, WhatsApp, mobile bar, buttons

**Files:**
- Create: `src/components/{Header,Footer,WhatsAppFab,MobileBar,Button,Section}.astro`
- Modify: `src/components/Layout.astro` (mount the chrome)
- Test: extend `tests/dist.test.mjs`

**Interfaces:**
- Consumes: `nav`, `groups`, `services`, `contact`, `offices`, `company`.
- Produces:
  - `<Button href variant="primary"|"ghost"|"ghost-dark" size?>`. Primary = a `--grad-cta` fill with `#17212A` text, a pill shape, min-height 48px.
  - `<Section tone="paper"|"white"|"dusk" id?>`, a max-width container with vertical rhythm.
- Header:
  - Logo, a Services mega-menu (4 groups → links), Projects, Clients, Insights, About, Contact, the UAE phone (desktop), and Button "Request a site survey" → `/contact/`.
  - The mega-menu and the mobile menu are built with native `<details>`, so they work without JS (close on Escape is a progressive enhancement only).
  - Transparent over the dusk hero (`dark` prop from Layout), solid paper elsewhere.
- Footer: dusk with a glow; grouped services, company links, both offices, phone/WhatsApp/email, LinkedIn/Instagram, privacy/terms, `© {year} Asquare Technologies`.
- WhatsAppFab: links to `https://wa.me/971588832782`, with `aria-label="Chat on WhatsApp"`.
- MobileBar (≤ 768px): sticky bottom bar with "Site survey" and WhatsApp. It hides itself when `#enquiry` is in view (IntersectionObserver; without JS it stays visible).

- [ ] **Step 1: Add the failing test**

```js
test('chrome: correct Canada tel, WhatsApp link, CTA, no banned strings', () => {
  const html = readFileSync('dist/index.html', 'utf8');
  assert.match(html, /href="tel:\+13065026224"/);
  assert.doesNotMatch(html, /tel:\+13060000000/);
  assert.match(html, /href="https:\/\/wa\.me\/971588832782/);
  assert.match(html, /Request a site survey/);
  for (const s of ['99.9%','500+','Certified Partner','5.0 Rating','TODO(']) assert.ok(!html.includes(s), s);
});
```

- [ ] **Step 2: Run `npm run build && npm test`**. Expected: FAIL.
- [ ] **Step 3: Implement the components.**
- [ ] **Step 4: Run `npm run build && npm test`**. Expected: PASS. Open `npm run dev` at 1440 and 390 widths: the menu opens, focus rings show, and nothing overflows.
- [ ] **Step 5: Commit** with `git commit -m "feat: add header mega-menu, footer, WhatsApp button and mobile action bar"`.

### Task 4: Hero: dusk mesh, system drawing, client marquee

**Files:**
- Create: `src/components/{DuskMesh,SystemDrawing,LogoMarquee}.astro`
- Modify: `src/pages/index.astro`

**Interfaces:**
- Produces: `<DuskMesh>`.
  - 4 blurred light sources (`--dusk-slate`, `--dusk-teal`, `--dusk-amber`, `--dusk-deep`) on `--dusk-base`.
  - Grain: an inline SVG `feTurbulence` overlay at 6% opacity.
  - Drift: 22/28/32/26 s alternate cycles, static under reduced motion. Values follow `docs/site/mockups/gradient-variants.html` (option 3).
- Produces: `<SystemDrawing mode="hero"|"section" active={-1|0..3}>`.
  - An inline SVG with `viewBox="40 0 620 440"`. Layers top→bottom: `av`, `security`, `network`, `power`. Each `<g class="layer" data-layer="power">` has its plate, runs and a CableTag label.
  - The active layer uses the gradient. `role="img"` with an `aria-label` naming all 4 layers.
  - In `section` mode each layer reads `transform: translateY(var(--o-<id>, <exploded px>))`, so without JS it shows exploded.
  - The drawing geometry follows the mockup.
- Produces: `<LogoMarquee items={clients}>`.
  - A CSS-only infinite scroll (duplicated list, `aria-hidden` on the copy), paused on hover/focus.
  - Under reduced motion it becomes a static wrapped grid.
- Hero copy (exact):
  - H1: "Your office runs on systems. We make them work as one."
  - Lede: "Networks, cameras, door access, meeting rooms and screens for businesses in the UAE and Canada: designed, installed and supported by one team."
  - Buttons: "Request a site survey" (primary) and "WhatsApp us" (ghost-dark).
  - Proof: "165+ projects delivered" and "Sharjah · Regina, two offices".
  - Marquee label: "Trusted by businesses across the UAE".

- [ ] **Step 1: Add the failing test**: the home page has the exact H1 text, `data-layer="network"` and 14 client `<img>` alt texts (unique count, ignoring the aria-hidden duplicates).
- [ ] **Step 2: Run** it. Expected: FAIL.
- [ ] **Step 3: Implement.** The H1 is the LCP element; no image request in the hero.
- [ ] **Step 4: Run `npm run build && npm test`**. Expected: PASS. Screenshot the hero at 1440×900 and 390×844 and compare against the mockup's option 3.
- [ ] **Step 5: Commit** with `git commit -m "feat: add Gulf dusk hero with system drawing and client marquee"`.

### Task 5: Signature moment: exploded system section

**Files:**
- Create: `src/lib/explode.js`, `src/components/SystemSection.astro`, `src/scripts/explode-client.js`, `tests/explode.test.mjs`
- Modify: `src/pages/index.astro`

**Interfaces:**
- Produces:
  - `layerOffsets(p: number, gap = 60) → number[4]`: offsets for `[av, security, network, power]`. With `e = easeOutCubic(clamp(p / 0.35, 0, 1))`, it returns `[-1.5, -0.5, 0.5, 1.5].map(k => k * gap * e)`.
  - `activeStep(p: number) → -1|0|1|2|3`: `-1` while `p < 0.35`; after that `min(3, floor((p - 0.35) / 0.1625))`. Step order is `['power','network','security','av']` (it builds bottom-up).
- Section layout:
  - Desktop: a sticky `<SystemDrawing mode="section">` on the left, and on the right 4 text steps.
    - Power & cabling
    - Network & Wi-Fi
    - Security & access
    - AV & displays
  - Each step has 2 sentences drawn from the IG "engineering system" post and CONTENT.md §4.4, and links to its service group.
  - Section heading: "Your office is one system".
  - The section height is `300vh` on desktop.
  - Mobile (≤ 768px): no pinning; the drawing is shown exploded above each step with that step's layer active.
- `explode-client.js`:
  - On scroll (rAF-throttled), computes the section progress `p`.
  - Sets `--o-<layer>` px values from `layerOffsets(p)` and `data-active` from `activeStep(p)` on the SVG.
  - Does nothing if `matchMedia('(prefers-reduced-motion: reduce)')` matches or the width is ≤ 768.

- [ ] **Step 1: Write the failing `tests/explode.test.mjs`**

```js
import { layerOffsets, activeStep } from '../src/lib/explode.js';
test('assembled at start', () => assert.deepEqual(layerOffsets(0), [0, 0, 0, 0]));
test('fully exploded from 35%', () => { assert.deepEqual(layerOffsets(0.35, 60), [-90, -30, 30, 90]); assert.deepEqual(layerOffsets(1, 60), [-90, -30, 30, 90]); });
test('clamps out-of-range progress', () => { assert.deepEqual(layerOffsets(-1), [0, 0, 0, 0]); assert.deepEqual(layerOffsets(2, 60), [-90, -30, 30, 90]); });
test('steps', () => { assert.equal(activeStep(0.2), -1); assert.equal(activeStep(0.36), 0); assert.equal(activeStep(0.6), 1); assert.equal(activeStep(1), 3); });
test('noscript layers render exploded', () => {
  const html = readFileSync('dist/index.html', 'utf8');
  assert.match(html, /--o-power,\s*90px/);
});
```

(`readFileSync` / `assert` / `test` are imported as in the other test files. Normalize `-0` to `0` in `layerOffsets`.)

- [ ] **Step 2: Run `npm test`**. Expected: FAIL.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run `npm run build && npm test`**. Expected: PASS. In the browser at 1440: scrolling through the section separates the layers and lights power → network → security → AV in order. With reduced motion emulated it's static and exploded. At 390 there's no pinning.
- [ ] **Step 5: Commit** with `git commit -m "feat: add exploded system drawing scroll section"`.

### Task 6: Enquiry form with WhatsApp fallback

**Files:**
- Create: `src/lib/enquiry.js`, `src/components/EnquiryForm.astro`, `src/scripts/enquiry-client.js`, `tests/enquiry.test.mjs`

**Interfaces:**
- Produces:
  - `normalizePhone(raw: string) → string`: digits with a leading `+`. `058 883 2782` → `+971588832782` (UAE local, leading 0); `00971…` → `+971…`; `+1 306…` is kept.
  - `validateEnquiry(f: {name,email,phone,country,service,location?,details?}) → Record<string,string>`. It returns an empty object when valid. Messages:
    - `name`: "Please enter your name"
    - `email`: "Please enter a valid email"
    - `phone`: "Please enter a phone or WhatsApp number" (fewer than 7 digits after normalizing)
    - `country`: "Please choose a country" (must be `UAE` or `Canada`)
    - `service`: "Please choose a service" (a service slug or `not-sure`)
  - `buildWhatsAppUrl(f, number = '971588832782') → string`: `https://wa.me/<number>?text=` + `encodeURIComponent` of lines joined with `\n`:
    - `Site survey request`
    - `Name: …`
    - `Company: …` (only if given)
    - `Phone: …`
    - `Email: …`
    - `Country: …`
    - `Service: <service name>`
    - `Location: …` (only if given)
    - `Details: …` (only if given)
- `<EnquiryForm service?>`:
  - Fields as listed in CONTENT.md §9: native inputs with `<label>`s and `autocomplete` attributes. The service `<select>` lists the 10 services + "Not sure yet"; the `service` prop preselects one.
  - Submit button: "Request a site survey". `id="enquiry"`.
  - Without JS: a plain `action` POST to `import.meta.env.PUBLIC_FORM_ENDPOINT` if it's set, otherwise `action="https://wa.me/971588832782"` (a WhatsApp chat, with no prefilled text).
  - With JS: validates inline. If the endpoint is set it uses `fetch` POST with JSON, success text "Thanks, we'll call you within one working day." and failure text "That didn't send. Please WhatsApp us instead." with a link. If no endpoint is set it opens `buildWhatsAppUrl(fields)`.
  - Proof row beside the form: 4 client logos plus one testimonial.

- [ ] **Step 1: Write the failing tests**

```js
import { normalizePhone, validateEnquiry, buildWhatsAppUrl } from '../src/lib/enquiry.js';
test('UAE phone formats', () => {
  assert.equal(normalizePhone('058 883 2782'), '+971588832782');
  assert.equal(normalizePhone('00971 58 883 2782'), '+971588832782');
  assert.equal(normalizePhone('+1 (306) 502-6224'), '+13065026224');
});
test('validation', () => {
  const ok = { name:'Sara', email:'s@x.ae', phone:'0501234567', country:'UAE', service:'cctv-camera-installation' };
  assert.deepEqual(validateEnquiry(ok), {});
  assert.deepEqual(Object.keys(validateEnquiry({ ...ok, email:'nope', phone:'12', country:'' })).sort(), ['country','email','phone']);
});
test('whatsapp url', () => {
  const url = buildWhatsAppUrl({ name:'Sara', email:'s@x.ae', phone:'0501234567', country:'UAE', service:'cctv-camera-installation' });
  assert.ok(url.startsWith('https://wa.me/971588832782?text='));
  assert.equal(decodeURIComponent(url.split('text=')[1]), 'Site survey request\nName: Sara\nPhone: +971501234567\nEmail: s@x.ae\nCountry: UAE\nService: CCTV & Surveillance');
});
```

- [ ] **Step 2: Run `npm test`**. Expected: FAIL.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run `npm test && npm run build`**. Expected: PASS. In the browser: an empty submit shows the 5 messages next to their fields, and a valid submit opens a wa.me URL.
- [ ] **Step 5: Commit** with `git commit -m "feat: add enquiry form with validation and WhatsApp fallback"`.

### Task 7: Home page complete → **review checkpoint with the user**

**Files:**
- Create: `src/components/{ServiceGroups,ProjectCard,ProcessSteps,Testimonials,BrandGrid,StatsBand}.astro`, `src/lib/count.js`, `src/scripts/{count-client,reveal-client}.js`, `tests/count.test.mjs`
- Modify: `src/pages/index.astro` (section order exactly as in CONTENT.md §4: hero, logos, what we do, one system, featured projects, how we work, testimonials, industries, brands, stats + CTA, footer)

**Interfaces:**
- Produces: `countAt(target: number, t: number) → number`, which returns `Math.round(target * easeOutCubic(clamp(t,0,1)))`.
- ServiceGroups: 4 grouped rows. Each has the group name, its services as links with one-line promises, and one image slot (a `<Placeholder kind="photo">` until the client sends photos). Not cards.
- Featured projects: 1 large + 2 small `<ProjectCard>`s from the projects collection (Task 9). Until Task 9, render 3 `<Placeholder>`s with the notes "delayed-egress project", "conference room AV project" and "commercial CCTV project".
- ProcessSteps: numbered 1–5, a horizontal line on desktop, vertical on mobile.
- Testimonials: one large quote at a time, with buttons for the previous/next quote (with JS) or a stacked list (without JS). Each shows the name, company and a service CableTag.
- Industries: a plain text list of the 6 `industries`, each with its one line and a link to `/projects/?industry=<id>`. No cards and no icons.
- BrandGrid: grouped Network / Security / AV / Power & cabling, grayscale until hover/focus. Heading: "Brands we install and support".
- StatsBand: dusk band showing 165+ projects, 6+ years and 2 countries, with count-up on view (static without JS or under reduced motion), plus `<EnquiryForm>`. Heading: "Planning a new office, upgrade or security project?" Sub-line: "Tell us about the site and we'll come and look."
- reveal-client: adds a class `is-in` **once per section** (opacity 0→1, translateY 12px→0, 600ms, exponential ease-out). Sections start visible when JS is off (the hidden state is only applied after the script adds `html.js`).

- [ ] **Step 1: Write the failing test** `countAt(165,0)===0`, `countAt(165,1)===165`, `countAt(165,2)===165`, and a dist test that the home page contains, in order, the headings "Your office is one system", "How we work", "Brands we install and support" and "Planning a new office, upgrade or security project?".
- [ ] **Step 2: Run it**. Expected: FAIL.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Verify.** `npm run build && npm test` passes. Take full-page screenshots at 1440 and 390, check them against DESIGN.md §9 (the anti-slop checklist), and fix in one batch.
- [ ] **Step 5: Commit** with `git commit -m "feat: complete home page"`.
- [ ] **Step 6: STOP.** Show the user the running home page (desktop + mobile screenshots + the local URL), and wait for approval before Task 8.

### Task 8: Service pages and services overview

**Files:**
- Create: `src/pages/[service].astro`, `src/pages/services/index.astro`, `src/components/Faq.astro`
- Test: extend `tests/dist.test.mjs`

**Interfaces:**
- Consumes: `services`, `bySlug`, `brands`, `process`, `<EnquiryForm service>`, `<ProjectCard>`, insights tagged by service (Task 10; empty until then).
- `[service].astro`: `getStaticPaths` from `services`. Sections in the order of CONTENT.md §5:
  - Hero: H1 = the service name, the promise, and Button "Request a site survey for {name}" → `#enquiry`.
  - The problem, What's included, Who it's for, How we deliver (the 5 steps; each step's text may be overridden by an optional `steps` field on the service).
  - Related projects. Empty state: "Case studies coming soon. Ask us for references."
  - Brands we use, FAQs (`<details>` + FAQPage JSON-LD), Related insights (hidden if empty), and the form with the service preselected.
  - Title: `${name} in Sharjah & UAE | Asquare Technologies`. Description: the `description` field (150–160 characters).
  - A `status: 'confirm'` service still renders (the client confirms it before launch, per CLIENT-REQUESTS).
- `services/index.astro`: the 4 groups with every service, plus a "Not sure what you need?" CTA.

- [ ] **Step 1: Add a failing test.** All 8 LIVE slugs + `it-maintenance-amc` + `starlink-installation` exist in dist. Each has exactly one h1 equal to its service name, a `<title>` ending `| Asquare Technologies`, and `"@type":"FAQPage"` when its `faqs` is non-empty.
- [ ] **Step 2: Run it**. Expected: FAIL.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run `npm run build && npm test`**. Expected: PASS. Spot-check CCTV and Access Control at 390.
- [ ] **Step 5: Commit** with `git commit -m "feat: add 10 service pages and services overview"`.

### Task 9: Projects (collection, index, case study) and the clients page

**Files:**
- Create: `src/content.config.ts` (the `projects` collection), `src/content/projects/{delayed-egress-door-security,conference-room-av-integration,commercial-cctv-installation}.md`, `src/pages/projects/index.astro`, `src/pages/projects/[slug].astro`, `src/pages/clients.astro`
- Modify: `src/pages/index.astro` (feature the 3 projects instead of placeholders), `src/pages/[service].astro` (related projects)

**Interfaces:**
- The `projects` schema (zod):
  - `title: string`
  - `client: string | null` (null renders `<Placeholder note="client name">`)
  - `location: string | null`, `year: number | null`
  - `services: string[]` (service slugs), `industry: string | null` (industry id)
  - `challenge: string | null`, `result: string | null`, `brands: string[]`
  - `photos: image()[]` (default `[]`), `quote: string | null`
  - `draft: boolean`, `featured: boolean`
- The 3 files use only FACTS.md §6 content; the delayed-egress "What we did" text is copied from that section. Every unknown is `null`, which renders as a placeholder.
- Projects index: filter chips for service and industry. Without JS they are anchor links to `?service=` (show all). With JS they toggle `hidden` on cards. Empty state: "No projects in this category yet. Ask us for references."
- Case study: the fields from CONTENT.md §6, then CTA + form.
- Clients page: the CONTENT.md §7 order. Clients with known services show them as CableTags.

- [ ] **Step 1: Add a failing test**: the 3 project pages exist; `/projects/` has 3 cards; `/clients/` has 14 client logos and 27 brand logos; no `TODO(` in any of them.
- [ ] **Step 2: Run it**. Expected: FAIL.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run `npm run build && npm test`**. Expected: PASS.
- [ ] **Step 5: Commit** with `git commit -m "feat: add projects with case study template and clients page"`.

### Task 10: Insights blog with 3 launch posts

**Files:**
- Create: the `insights` collection in `src/content.config.ts`, `src/content/insights/{your-office-is-an-engineering-system,security-is-infrastructure,what-is-delayed-egress}.md`, `src/pages/insights/index.astro`, `src/pages/insights/[slug].astro`
- Modify: `src/pages/[service].astro` (related insights)

**Interfaces:**
- The `insights` schema: `title, date: date, service: string (slug), excerpt: string (≤160), cover: image().optional(), author: string default 'Asquare Technologies', draft: boolean default false`.
- Posts: 500–800 words each, at a 5th–7th grade reading level. Each ends with a link to its service page and the CTA.
  - Post 1 expands the IG post DfY_3mdPs5y (the 6 systems).
  - Post 2 expands DfXiwPtPGML ("a camera is only one part of the system").
  - Post 3 explains delayed egress using the project facts. It makes no regulatory claims beyond "check local civil defence requirements".
- The post layout has Article JSON-LD. The index is sorted by date, newest first.

- [ ] **Step 1: Add a failing test**: `/insights/` lists 3 posts, newest first; each post page has `"@type":"Article"` and a link to its service URL.
- [ ] **Step 2: Run it**. Expected: FAIL.
- [ ] **Step 3: Implement and write the 3 posts.**
- [ ] **Step 4: Run `npm run build && npm test`**. Expected: PASS.
- [ ] **Step 5: Commit** with `git commit -m "feat: add Insights blog with three launch posts"`.

### Task 11: About, Contact, legal, 404, SEO files

**Files:**
- Modify: `src/pages/about-us.astro`, `src/pages/contact.astro`
- Create: `src/pages/{privacy-policy,terms,404}.astro`, `src/pages/sitemap.xml.js`, `public/robots.txt`, `public/favicon.svg` (the logo "a" tile in ink on aqua), `public/og.jpg` (1200×630: the dusk mesh with the logo and tagline)

**Interfaces:**
- About: the CONTENT.md §8 order. The story uses `<Placeholder kind="text" note="company story">`. **The team section is omitted entirely** until the data exists. Offices come from `offices`.
- Contact: the CONTENT.md §9 order, with H1 "Tell us about your site".
- Privacy/Terms: a single `<Placeholder kind="text">` + `noindex`, until the client supplies text.
- 404: "This page has moved or doesn't exist.", with links to services and contact.
- `sitemap.xml.js`: every built page except 404/privacy/terms, using `site` + trailing-slash paths.
- `robots.txt` points to the sitemap. The home page carries LocalBusiness JSON-LD: name, the Sharjah address, telephone, email, url, `sameAs` LinkedIn/Instagram.

- [ ] **Step 1: Add a failing test**:
  - `sitemap.xml` contains all 8 LIVE slugs, `/about-us/` and `/contact/`, and does not contain `/404`.
  - The home page has `"@type":"LocalBusiness"`.
  - `/about-us/` contains no "Team" heading.
- [ ] **Step 2: Run it**. Expected: FAIL.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run `npm run build && npm test`**. Expected: PASS.
- [ ] **Step 5: Commit** with `git commit -m "feat: add about, contact, legal placeholders, 404 and SEO files"`.

### Task 12: Verify and score → `docs/site/REVIEW.md` (website-studio Phase 6)

**Files:**
- Create: `docs/site/REVIEW.md`, `tests/site.test.mjs`

**Interfaces:**
- `tests/site.test.mjs` walks every `dist/**/*.html` and asserts:
  - no `TODO(`
  - none of the banned strings from Global Constraints
  - exactly one `<h1>`
  - every `<img>` has an `alt`
  - every internal `href` that starts with `/` resolves to an existing `dist` file or directory

- [ ] **Step 1: Write and run `tests/site.test.mjs`**; fix every failure.
- [ ] **Step 2: Run `npm run build && npm run preview`.** In one batch, screenshot every page at 1440 and 390, plus the home page at 360. On each page check `document.documentElement.scrollWidth <= innerWidth`, emulate reduced motion on the home page, and read the console.
- [ ] **Step 3: Score** each row of `~/.claude/skills/website-studio/references/review-scorecard.md` as Strong/Mixed/Missing, with evidence, into REVIEW.md.
- [ ] **Step 4: Fix** every Mixed/Missing in one batch, re-check once, and record the results.
- [ ] **Step 5: Run** an `impeccable audit` on the home and one service page, plus Lighthouse mobile on the home page (target LCP < 2.5 s, CLS ≈ 0). Record the numbers.
- [ ] **Step 6: Commit** with `git commit -m "test: add site-wide checks and review scorecard"`.
- [ ] **Step 7: STOP.** Phase 7 (deploy) needs the user's go-ahead and hosting access (CLIENT-REQUESTS §E).
