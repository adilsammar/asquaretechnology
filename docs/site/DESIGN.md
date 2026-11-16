# Asquare Technologies: Design Direction

**Phase 3 of the website-studio pipeline. APPROVED 2026-11-14: gradient system 3 · Gulf dusk.**
Inputs: [CONTENT.md](CONTENT.md) (approved), [FACTS.md](FACTS.md), [INSPIRATION.md](INSPIRATION.md).
Mockups:
- [mockups/gradient-variants.html](mockups/gradient-variants.html): **current.** 4 gradient systems on the hero, service row and CTA band; desktop and mobile checked.
- [mockups/hero-variants.html](mockups/hero-variants.html): superseded flat-accent study.

## 1. Concept: "The as-built drawing"

Asquare's work happens behind walls and ceilings: cable runs, racks, cameras, door hardware. Their own Instagram says it: *"Your office is an engineering system."* The site looks like the clean, labelled drawing an engineer hands over at the end of a job:

- the office drawn as a stack of **system layers** (power, network, security, AV)
- **cable tags** as the labelling system, used only where they carry information
- **real installation photos**, clearly framed

It should feel calm, precise, labelled and trustworthy. It is not a dark "cyber" tech theme, and it does not use clip-art isometric servers.

## 2. Color: gradient system ("light in fibre")

**The user's direction: gradients.** They are grounded in the subject: light travelling through fibre-optic cable. Every gradient starts from the logo's **pale aqua `#B6E2EC`** (the OM3/OM4 fibre jacket color) and the logo's **slate `#2B3841`**.

### Fixed tokens (all options)
| Token | Hex | Use |
|---|---|---|
| `--paper` | `#F5F7F7` | Page background below the hero |
| `--white` | `#FFFFFF` | Raised surfaces, forms, the active drawing layer (light options) |
| `--ink` | `#1E2B33` | Text on light surfaces (logo slate, slightly deepened for contrast) |
| `--aqua` | `#B6E2EC` | Logo tile, fibre runs in the drawing, selection color |
| `--muted` | `#4E5D66` | Secondary text on light surfaces (≥ 6:1) |

### ✅ Chosen: 3 · Gulf dusk (build tokens)
| Token | Value | Use |
|---|---|---|
| `--dusk-base` | `#121C23` | Hero background, CTA band, footer |
| `--dusk-teal` | `#1F5E6E` | Mesh light source (top right) |
| `--dusk-amber` | `#FF9A3C` | Mesh light source (warm horizon, lower right) |
| `--dusk-deep` | `#0E2F3A` | Mesh light source (lower left) |
| `--dusk-slate` | `#27485A` | Mesh light source (top left) |
| `--on-dark` / `--on-dark-muted` | `#F1F6F7` / `#B4C3C8` | Text on dusk surfaces |
| `--grad-cta` | `linear-gradient(135deg, #FFB547, #FF6B1A)` + text `#17212A` | Primary buttons, the active drawing layer, cable tag |
| `--grad-line` | `linear-gradient(90deg, #FF9A3C, #1F5E6E)` | Accent rules, active service group |
| `--focus` | `#FF9A3C` | Focus ring |

Light page sections use the fixed tokens above. On light surfaces the amber appears **only** as the CTA fill, never as text.

### The 4 gradient systems explored
| Option | Hero mesh (light sources) | Primary button | CTA/stats band | Character |
|---|---|---|---|---|
| **1 · Fibre light** (light) | `#9FDCEA` · `#56C4DD` · `#D7F0F4` · `#E8F6F2` on `#F3F8F9` | `#157F98 → #0E5F74`, white text | `#0F3A47` with `#1E9EBB` / `#5FD0E4` glow | Calm, clean, closest to the logo |
| **2 · Signal** (light) | `#B6E2EC` · `#F4E36A` · `#DFF3D8` · `#CDEBF1` on `#F6F9F6` | `#8FD6E6 → #E8EE7A → #FFD21F`, ink text | `#1E2B33` with teal / gold glow | Fresh "signal on". Most distinctive among integrators |
| **3 · Gulf dusk** (dark) | `#1F5E6E` · `#FF9A3C` · `#0E2F3A` · `#27485A` on `#121C23` | `#FFB547 → #FF6B1A`, dark text | `#17212A` with amber / teal glow | Cinematic evening light over Sharjah; the drawing glows |
| **4 · Deep fibre** (dark) | `#1B6F86` · `#4FD6EE` · `#12303C` · `#2B3841` on `#0F1A21` | `#B6E2EC → #4FD6EE`, dark text | `#0F1A21` with cyan glow | Tech-forward lit fibre; closest to the live site's mood |

With the dark options (3, 4), only the hero, the CTA band and the footer are dark. The page body stays on `--paper` for readability.

### Where gradients live (and where they don't)
| Use | Yes / No |
|---|---|
| Hero background: slow-drifting blurred mesh (4 light sources) + fine grain overlay | ✅ |
| Primary CTA button fill | ✅ |
| CTA/stats band and footer glow | ✅ |
| Drawing: the active layer's runs and cable tag, plus a soft glow under the layer stack | ✅ |
| Section accent line (top rule of the active service group) | ✅ |
| **Text** (headlines, numbers) | ❌ solid ink only. Gradient text hurts legibility and reads as a template |
| Every card or section background | ❌ the body stays calm `--paper`. Gradients mark the important places only |
| Purple / indigo → blue | ❌ not in any option |

**Implementation:**
- **Static fallback:** CSS layered radial gradients + blurred blobs (as in the mockup).
- **Production hero:** upgrade to `@paper-design/shaders-react` `MeshGradient` (WebGL, Apache-2.0, no dependencies), fed the same 4 colors, if the CSS version shows banding.
- Grain is an inline SVG noise overlay at about 6% opacity. It prevents banding on large gradients.

**Contrast checks done:**
- White button text on the Fibre light gradient: darkened start color → about 4.6:1.
- Ink text on the Signal yellow gradient passes.
- On the dark heroes, all text is `#F1F6F7` / `#B4C3C8` (≥ 7:1 on the base).

## 3. Type

| Role | Face | Setting |
|---|---|---|
| Display (H1–H3, big numbers) | **Archivo**, variable width axis | `font-stretch: 112–118%`, weight 700–800, tracking −0.02 to −0.025em, line-height 1.02–1.1. The expanded width reads like an equipment nameplate |
| Body / UI | **IBM Plex Sans** 400/500/600 | 18px body, 1.55 line-height, 65–72ch measure. Engineering heritage, very legible |
| Arabic (later) | **IBM Plex Sans Arabic** | Same family as the body face, so the switch to Arabic is seamless |

- **Scale:** ratio 1.25. Body 18 · h4 22 · h3 28 · h2 clamp(2rem, 3.4vw, 2.8rem) · h1 clamp(2.4rem, 4.6vw, 4.1rem).
- Self-host both families (woff2, `font-display: swap`), preload the Archivo display weight.
- **No** all-caps labels, **no** monospace costume, **no** accent word inside headlines, **no** eyebrow above headings.

## 4. Layout system

- 12-column grid, max width 1280, gutters of 24 (16 on mobile). **Left-aligned** throughout. Centered text only for the final CTA band.
- Rounded but not bubbly: radius 20 on large panels, 12 on media, 8px on buttons and filter chips (`--radius-btn`, changed from pills on user feedback 2026-11-16), full pill only on small cable-tag labels. Radii differ by hierarchy, not one value everywhere.
- Section rhythm alternates (no stack of identical card grids):

```
HERO        [ H1 + lede + CTA + proof ][ layered office drawing ]
LOGOS       ──── trusted by: marquee of 14 client logos ────
SERVICES    [ group: IT & Networks ][ list of services + one photo ]   ← 4 rows, alternating
SYSTEM      [ sticky drawing that explodes into layers ][ text steps: power → network → security → AV ]
PROJECTS    [ big featured case ][ two smaller ]   (TODO slots styled as drawing frames)
PROCESS     1 ─ 2 ─ 3 ─ 4 ─ 5   one horizontal line on desktop, vertical on mobile
TESTIMONIAL [ one large quote at a time, service tag, 5 dots ]
INDUSTRIES  six short rows with links (text list, not cards)
BRANDS      grid grouped: Network · Security · AV · Power & cabling
STATS+CTA   DEEP band: 165+ · 6+ · 2 countries ─ "Tell us about your site" form
FOOTER      DEEP
```

- **Placeholders** (`TODO(client)`) render as an aqua-hatched frame with a cable tag, e.g. "Photo coming: delayed-egress project". Honest and on-brand, never a stock image.
- **Mobile:**
  - Sticky bottom bar with "Site survey" + WhatsApp.
  - Hero drawing placed below the CTA.
  - Every tap target is at least 44px.

## 5. Motion (budget per `signature-motion-website`)

| Layer | Choice |
|---|---|
| **Signature (1)** | **Exploded system drawing.** In the hero, the office drawing sits assembled. Scrolling into the "Your office is one system" section pins it, separates it into 4 layers, and lights each layer with the chosen gradient as its text step arrives. Built as inline SVG + framer-motion `useScroll`/`useTransform`. **No new library and no AI asset needed** |
| Supporting (3) | ① a section-level reveal (opacity + 12px rise, once, per section, not per card) ② the client logo marquee ③ count-up on the stats band. Ambient: the hero mesh drifts slowly (20–30 s cycles) and is static under reduced motion |
| Micro | Button press/hover fill, link underline offset, tag hover. Nothing on cards |
| Reduced motion | The drawing shows exploded and static with all layers labelled. Reveals render final. The marquee becomes a static wrapped grid |

*Optional later upgrade:* replace the SVG drawing with an AI-generated photoreal office cutaway using frame scrub (`frame-scrub.jsx`). This needs the Higgsfield connector or another video tool. It isn't needed for launch.

## 6. Imagery and icons

- **Projects, team, offices:** client photos only. Consistent treatment: natural color, slight lift in contrast, 12px radius, a cable-tag caption with the project name and service.
- **Diagrams:** authored SVG in ink/aqua line work, with the gradient only on the active layer. One style for the hero, the system section and the service pages.
- **Icons:** `lucide-react` (already installed), 1.75 stroke, ink color. No emoji.
- **Logos:** client logos shown in their own colors on white tiles. Brand logos grayscale until hover.

## 7. Components and sources

| Need | Source |
|---|---|
| Animation | **framer-motion** (installed). No GSAP or Lenis |
| Icons | **lucide-react** (installed) |
| Logo marquee | Small in-house CSS marquee (~20 lines); Motion Primitives' Infinite Slider as a reference |
| Count-up | framer-motion `animate` on view (~15 lines) |
| Forms | Native inputs, styled. Backend decided in the build plan |
| Blog | Markdown + frontmatter, rendered at build time |
| New dependencies | **Only a router** (multi-page site); anything else must be justified in the build plan |

## 8. Accessibility and performance floor

- Contrast: body ≥ 4.5:1, large ≥ 3:1. Accent is used only as a fill.
- Visible `:focus-visible` ring: 3px solid in the gradient's strongest color with a 2px paper offset.
- Theme the text selection (aqua) and the scrollbar.
- Reduced motion handled (see §5). Real text in the DOM. The hero drawing has an `aria-label`.
- LCP target < 2.5s on mobile: H1 text is the LCP, fonts preloaded, hero SVG inline (no image request).
- `<html lang="en">` with logical CSS properties, so an Arabic version is a translation, not a rebuild.

## 9. Anti-slop checklist (the build must pass)

- [ ] Gradients only in the places listed in §2. No gradient text, no glassmorphism, no purple-blue
- [ ] No eyebrow/kicker labels, no ALL CAPS labels, no `→` on buttons
- [ ] No identical icon-card grids; services are grouped rows
- [ ] Numbers only on the 5-step process (a real sequence)
- [ ] Accent appears ≤ 1 per screen plus the CTA
- [ ] No invented stats, testimonials or partner claims (FACTS.md)
- [ ] Every placeholder is a visible styled slot, never stock imagery or lorem ipsum
- [ ] Browser chrome themed: selection, focus, scrollbar
