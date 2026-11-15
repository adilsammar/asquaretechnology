# Review: Asquare Technologies site (website-studio Phase 6)

Reviewed 2026-11-15 against `npm run build` + `astro preview` (production build, 26 HTML pages). Scorecard: website-studio `review-scorecard.md`. Quality floor: impeccable craft floor and DESIGN.md §9. Facts: FACTS.md.

**How it was checked**
- `tests/site.test.mjs` (new) walks every `dist/**/*.html`: no `TODO(`, no banned strings, exactly one `<h1>`, every `<img>` has `alt`, every internal `/…` href resolves in `dist`. Full suite: **54/54 pass**.
- Browser sweep (Chrome DevTools): all 26 pages at 1440 and 390, plus home at 360 (53 renders). Each was checked for `scrollWidth <= innerWidth`, JS errors, tap targets under 44px (at 390), and one-word orphan lines in h1–h3 (at 390).
- Home with `prefers-reduced-motion: reduce`: 0 running animations at load or mid-scroll, and no text hidden at opacity 0.
- Lighthouse mobile on home and `/cctv-camera-installation/`. A performance trace on home at 412px with 4x CPU and Slow 4G.
- `impeccable detect` on home, one service page, `src/styles` and `src/components`. Each finding was verified in the browser (see the impeccable audit below).

## Scorecard (after the fix batch)

| Area | Score | Evidence (screenshot/measurement) | Fix |
|---|---|---|---|
| Point of view | Strong | The hero is the isometric office scene: rack, cable trays, cameras, access door, meeting room and LED wall. It shows Asquare's own systems, and a competitor couldn't use it (review/review-home-1440.png). | None |
| Promise | Strong | The h1 says "Your office runs on systems. We make them work as one." The lede names what (networks, cameras, door access, meeting rooms, screens), who (businesses) and where (UAE and Canada) above the fold at both widths (review/review-home-390.png). | None |
| Proof | Mixed | 14 client logos sit in the hero band. Five testimonials (first name, company) appear on home, about and clients. A testimonial sits beside each form, with no logos there. **Project photos are styled placeholders.** Testimonials have no surnames or roles. | Client-dependent: CLIENT-REQUESTS.md §A (project photos, client names, scope) and §C (testimonial details, logo permission) |
| Conversion path | Strong | "Request a site survey" is visible on load at 1440 (header and hero) and 390 (hero and sticky mobile bar). The tel and wa.me links are correct (tests). The service dropdown lists all 10 services plus "Not sure yet" (enquiry test). With no `PUBLIC_FORM_ENDPOINT`, the form opens WhatsApp with the message prefilled. | Form endpoint pending: CLIENT-REQUESTS.md §E |
| Typography | Strong (was Mixed) | Archivo (wdth 115%) for display and IBM Plex Sans for body, both self-hosted. The longest body measure is 68ch (insights post) and the service page measures 62ch. **Before the fix there were 55 one-word orphan lines in h1–h3 at 390.** After `text-wrap: balance` there are 8. All 8 are balanced two-line h1s whose last word is long ("CCTV &" / "Surveillance"), so the font size, not the wrapping, sets those breaks. | `text-wrap: balance` on h1–h4 (tokens.css) |
| Color | Strong | Dusk mesh, paper/ink and an orange CTA. The accent is limited to the CTA, the active drawing layer and the cable tag. Lighthouse color-contrast passes on home and the service page (a11y 100). | None |
| Hierarchy & layout | Strong | Dark hero with scene, then the logo band, the scroll-pinned system section, grouped service rows (not icon cards), a project mosaic, the 5-step process, an amber-lit testimonial and the CTA band. Section rhythm alternates dark, paper and white. | None |
| Imagery | Missing | No real client work yet. Every project and case-study image is a visible "Coming soon: … photo" slot. There is no stock or AI photography. Illustration is authored SVG. Brand logos on the client's live site are squashed 120×120 squares. | Client-dependent: CLIENT-REQUESTS.md §A (photos). Official brand logos need the user's OK to download |
| Motion | Strong | One signature: the office scene draws in, then the pinned system section shows layers. Reused patterns: the section reveal, the logo marquee (pauses on hover and focus) and the mesh drift. Reduced motion: 0 running animations and all content visible. No console errors. | None |
| Mobile | Strong (was Mixed) | 0/53 renders overflow (`scrollWidth <= innerWidth` everywhere, including home at 360). **Before the fix:** project-card title links were 24px tall, the breadcrumb "Home" was 41px wide, and the skip link was 43.9px tall. **After:** 0 visible controls under 44px at 390. The hero works without hover. | Stretched card link (whole card is the target), crumbs `min-inline-size: 44px`, skip link `min-block-size: 44px` |
| Performance | Strong (was Mixed) | Home at 412px, 4x CPU, Slow 4G: **LCP 1.60 s** (h1 text), **CLS 0.05 → 0.00**, TBT about 0 ms (one 78 ms long task, before FCP). **Cause of the CLS:** the Archivo swap re-wrapped the h1 from 3 to 4 lines about 2.9 s in. Fonts are self-hosted and below-fold images are lazy with width and height set. Home HTML is 317 KB raw / 61 KB gzip because of 6 inline scene SVGs (known). | Preload the Archivo latin woff2 in Layout.astro |
| Facts | Strong | `site.test.mjs` finds no banned strings on any page (`99.9%`, `500+`, `12+ years`, `200+`, `Certified Partner`, `5.0 Rating`, `Dubai, UAE`, `Cisco`, `Mikrotik`, `Honeywell`). Stats come from data. Brands are labelled "Brands we install and support". **165+ and 6+ match FACTS.md but are unconfirmed.** | Confirmation pending: CLIENT-REQUESTS.md §D |
| Anti-slop | Strong | Source grep finds no gradient text, no `→`, no `text-transform: uppercase`, no emoji and no eyebrow labels. Numbers appear only on the 5-step process. Placeholder stripes are the intentional visible slots (§9). Browser chrome is themed (selection, focus ring). | None |
| SEO basics | Strong | All 26 titles and descriptions are unique and present (browser sweep). Exactly one h1 per page (test). Every img has alt (test). The sitemap excludes 404, privacy and terms (parsed `<loc>` test). Home has LocalBusiness JSON-LD. Lighthouse SEO 100 on both pages audited. | None |

**Counts:** Strong 12 · Mixed 1 · Missing 1. Both open rows depend on the client (CLIENT-REQUESTS.md §A, §C).

## Fixes applied (one batch)

Carry-ins (commit `fix: clean logo alpha, regenerate og image, tighten seo tests`):
- `logo-mark.png` and `logo-lockup.png` had a near-transparent background (alpha 10–13) on every pixel. It is now zeroed (alpha < 40 → 0). `public/og.jpg` was regenerated, and the tile behind the logo is now uniform (checked visually).
- `tests/seo.test.mjs`: the sitemap test now checks the parsed `<loc>` list for `/404/`, `/privacy-policy/` and `/terms/` (plus any loc containing `404`). The about test now rejects any h2/h3 matching `team|people|leadership`, except the exact allowlisted claim title "An experienced technical team". A mutation check confirmed that an injected "Our leadership" h2 makes it fail.

Review batch (commit `fix: balance headings, 44px card and crumb targets, preload display font, country autocomplete`):
- `text-wrap: balance` on h1–h4. Orphans dropped from 55 to 8, and the remaining 8 are balanced two-line h1s.
- Project card: the title link stretches over the whole card (`::after`, inset 0), so the 24px-tall link becomes a full-card target.
- Breadcrumb links (service, case-study and insight pages): `min-inline-size: 44px`.
- Skip link: `min-block-size: 44px`.
- `<link rel="preload">` for the Archivo latin woff2. CLS went from 0.05 to 0.00.
- Enquiry form country select: `autocomplete="country-name"` (WCAG 1.3.5; Chrome issue "element doesn't have an autocomplete attribute").

**Re-check (once):** rebuilt, 54/54 tests pass, all 53 renders re-swept. Results: 0 overflow, 0 sub-44px controls, 0 JS errors, 8 balanced h1s left. CLS 0.00 and LCP 1.60 s in the re-trace. Lighthouse a11y, best practices and SEO are 100 on both pages.

## Impeccable audit (home + /cctv-camera-installation/)

`impeccable detect` reported 35 findings. The browser verified them as follows:

| Finding | Verdict |
|---|---|
| low-contrast ×20 (e.g. `#f1f6f7` on `#f6eee4`) | False positive. `#f6eee4` is not a token. The detector blended light-on-dark text over a background it guessed wrong (mesh and dark sections). Lighthouse color-contrast passes on the real render. |
| cramped-padding ×11 (`section.sec`, `.mbar`) | False positive. Full-bleed sections inset their content with the `--gutter` container. The mobile bar has safe-area padding. |
| flat-type-hierarchy (h2 16.8px) | False positive. It measured the footer column headings (`.ftr__h`, 1.05rem). Section h2s use `--h2` (clamp, several times body). |
| marquee | Kept on purpose. It is the logo band, pauses on hover and focus, stops under reduced motion, and is one of the 2–3 reused patterns. |
| buried-raster (opacity 0.06) | Intentional. Grain overlay on the dusk mesh. |
| repeating-stripes (advisory) | Intentional. Placeholder photo slots must look like slots (DESIGN §9). |

Manual checklist (audit.md):

| # | Dimension | Score | Key finding |
|---|---|---|---|
| 1 | Accessibility | 4 | Lighthouse 100 on both pages, skip link, labelled form with inline errors, 44px targets, reduced motion handled with state preserved |
| 2 | Performance | 3 | LCP 1.6 s and CLS 0 on throttled mobile. Inline scene SVGs make home 61 KB gzip (P3) |
| 3 | Responsive | 4 | 0 overflow at 1440, 390 and 360, 0 sub-44px targets after the fix |
| 4 | Theming | 3 | Tokens throughout. Hard-coded colors left: WhatsApp brand green (FAB) and `#000` mask stops (marquee). No dark mode (not in brief) |
| 5 | Implementation integrity | 4 | Product-specific system (scene, cable tags, grouped rows). No detector finding survived verification |
| **Total** | | **18/20** | **Excellent** |

## Known open items (recorded, not fixed)
- Brand logos on the client's live site are squashed 120×120 squares. Replacing them needs official logo files (pending the user's OK to download).
- Project photos, client story, team, opening hours and map are client-supplied placeholders (CLIENT-REQUESTS.md §A, §D).
- Stats 165+ projects and 6+ years are unconfirmed (FACTS.md §5, CLIENT-REQUESTS.md §D).
- No form endpoint is configured, so the form falls back to WhatsApp. Hosting access is also outstanding (CLIENT-REQUESTS.md §E).
- Home HTML is 317 KB raw / 61 KB gzip (6 inline scene SVGs). LCP is unaffected. Worth revisiting if the scenes grow.
- Chrome reports "Lazy-loaded images should have explicit dimensions". Every `<img>` has `width` and `height` (verified), so this is treated as a false positive.

Phase 7 (deploy) needs the user's go-ahead and hosting access.

## Final review fixes
- Phone numbers: `normalizePhone(raw, country)` turns Canadian local numbers (10 digits, or 11 starting with 1) into `+1XXXXXXXXXX`. The JSON payload now carries `phoneRaw` as typed.
- Services mega menu is anchored to the header container, so it fits the viewport at every width from 1024 up (measured 1024 to 1440, no overflow). It also closes on an outside click.
- Industry links and filter chips only appear when at least one project uses that industry (all are plain text for now).
- Focus ring: the amber outline gets an ink halo (light halo on dark surfaces) so it meets 3:1 on every surface.
- Enquiry form: the submit button re-enables after a successful send, the phone number is a `tel:` link, service-page CTA targets `#enquiry-section`, and the "within one working day" promise is replaced with "as soon as we can".
- Tokens and structure: remaining hard-coded colours moved to tokens (WhatsApp green and the marquee mask stay), logo helpers moved to `src/lib/logos.js`, breadcrumb extracted to `Breadcrumb.astro`.
- Tests: new Canadian phone, empty-industry and exact filter assertions; stale test names fixed.
- Docs: README rewritten, `.env.example` added, review screenshots copied to `docs/site/review/`.
