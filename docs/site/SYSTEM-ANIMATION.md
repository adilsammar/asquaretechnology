# "Your office is one system": signature animation plan

**Status: APPROVED 2026-11-15: approach B (hand-built isometric SVG scene). The build spec is in §6.**
This replaces the placeholder layer drawing (flat plates with a few lines). Feedback 2026-11-15: *"make them proper… literally take us through the cabling, then networking, cameras, then screens, proper real-looking animations"*, in the spirit of the scroll-scrub reels (INSPIRATION.md).

## 1. The idea

As you scroll, one office floor is built up system by system. The camera stays locked on a 3/4 isometric cutaway of a modern Sharjah office at dusk (the Gulf dusk palette), while the text on the right explains each stage in real HTML.

The office is never "exploded" into abstract plates. The systems appear **inside a real room**, so a buyer sees what they're paying for.

## 2. Storyboard (the same for every build approach)

| # | Scroll | Frame / state | What moves | Text step (right column) |
|---|---|---|---|---|
| K0 | 0–10% | **Bare shell:** an empty office floor cut away to show the ceiling void, raised floor, comms room, reception, open office, meeting room, entrance doors. Dim, cool light | Slow camera settle (or none) | Intro: "Your office is one system" |
| K1 | 10–32% | **Cabling:** cable trays appear in the ceiling void. Blue Cat6A bundles and **aqua OM3 fibre** (the logo colour) run tray → comms room. Patch panels with neat labels | Cables **draw along the trays**, then drop to each desk and ceiling point | Power & cabling |
| K2 | 32–54% | **Network:** the 42U rack wakes (switch port LEDs), and ceiling Wi-Fi access points light up | **Amber data pulses** travel the cables. Rings ripple from each AP. The rack LEDs blink in sequence | Network & Wi-Fi |
| K3 | 54–76% | **Security:** dome and bullet cameras on the ceiling and at the entrance. Door readers at the doors. A delayed-egress push bar on the fire exit | Camera **field-of-view cones sweep** corridors. A reader flashes green and a door unlocks | Security & access |
| K4 | 76–100% | **AV and screens:** the meeting-room display and video bar wake up. The reception **LED wall** turns on and shows the Asquare logo. The whole floor is lit and connected | Screens boot (glow and scanline). The LED wall fills in, pixel row by row. A final pulse runs through every system at once | AV & displays |

Rules for every approach:
- Real objects an integrator would actually install. No invented hardware and no fake on-screen text.
- Accent: the amber→orange gradient marks only the system that is "live" in that step.
- **Reduced motion and no-JS** show the finished K4 frame, with every system labelled in HTML.
- Mobile shows K1–K4 as four stills stacked with their steps (no pinning). The poster frame is K4.

## 3. Build approaches (choose one)

| | **A. Photoreal AI video scrub** (the reels technique) | **B. Hand-built isometric SVG scene** | **C. Hybrid: AI stills + SVG motion** |
|---|---|---|---|
| How | 5 keyframe stills (K0–K4) made from one master image, then 4 chained first/last-frame video clips, then a scroll-scrubbed 720p MP4 (or WebP frames). Text stays in HTML | Detailed isometric illustration with three-tone shading and real objects (racks, APs, cameras, readers, displays, LED wall). Animated cable draw, packet flow, FOV sweeps and screen boot, driven by scroll | One photoreal still per stage (K1–K4), cross-faded by scroll, with crisp SVG motion drawn on top in the same projection (cable draw, packets, FOV cones, screen glow) |
| Looks like | The reels: cinematic, "real" | Premium illustration, Stripe/Vercel-grade, but clearly drawn | Real-photo rooms with live "data" animation on top |
| Needs | An AI video tool. **The Higgsfield connector** (`https://mcp.higgsfield.ai/mcp`, giving Kling 3.0 / Seedance 2.0 / Veo 3.1 first+last frame) or a Kling/Luma account. Paid credits (rough guess: $10–40 including re-rolls) | Nothing external. I can build it now | An AI image tool (the same connector, image-only) |
| Page weight | ~1–2 MB (MP4) or 4–8 MB (WebP frames) | < 150 KB | ~400–800 KB |
| Risks | Hardware the model gets wrong, warping between frames, no fixed seed (a good take can't be reproduced), editing means regenerating | Can feel "illustrated" if under-detailed. Takes the most build time | The overlay must line up exactly with the photo. Two styles must blend |
| Edits later | Regenerate clips | Change code | Swap a still and nudge the overlay |

### Recommendation: **A, protected by a stills gate**
It's the technique from the reels you shared, and the only one that delivers "real-looking":
1. Connect Higgsfield (you add the connector; I can't add connectors).
2. I generate the **5 stills only** (K0–K4) and show them to you side by side. Stills are cheap. This is where we catch wrong hardware.
3. When the stills are approved, I generate the 4 chained clips and review them with you. A bad clip gets regenerated, and only that clip.
4. Build the scrub with the existing `frame-scrub.jsx`-style canvas or video scrub, with HTML labels, a poster, reduced-motion handling and mobile stills.
5. The current SVG stays as the fallback until the video is approved, so the page is never broken.

**If you'd rather not use an AI tool**, B is the alternative: no dependencies, fully controllable, built straight away. It looks illustrated, not filmed.

## 4. Prompt pack (approach A, draft)

The master image, before any stage-specific edits:
> Isometric 3/4 cutaway of a modern open-plan office floor in Sharjah at dusk, warm amber sky through floor-to-ceiling windows, dark slate and teal interior, exposed ceiling void with empty cable trays, raised floor, small comms room with an empty 42U rack, glass meeting room with a wall display (off), reception with a blank LED wall, entrance glass doors, fire-exit door. Clean architectural visualisation, soft global illumination, no people, no text, no logos, locked camera, 16:9.

Stage edits (each edit applied to the previous still):
- **K1:** add neat blue Cat6A bundles and aqua fibre runs in the ceiling trays, dropping to desks, ceiling points and the rack. Labelled patch panels.
- **K2:** the rack is populated with switches, green and amber port LEDs on. Four ceiling Wi-Fi access points with a soft status glow.
- **K3:** dome cameras on the ceiling and at the entrance, card readers beside the doors, a push bar on the fire exit.
- **K4:** the meeting-room display and video bar are on, the reception LED wall is lit with an abstract teal-amber gradient (the logo is added later in HTML/CSS, not by AI), and the whole floor is warmly lit.

Video clips (first frame = K(n), last frame = K(n+1)):
> Static locked isometric camera, no camera movement. Only the new equipment animates into place: cables extend along the trays, LEDs flicker on, cameras power up, screens fade on. Smooth, realistic, 4 seconds.

## 5. Acceptance checks
- Every stage is readable at 1440 and 390. Text contrast ≥ 4.5:1 (all text is HTML).
- Scrolling stays smooth on a mid-range phone, with stills on mobile.
- Total section weight: ≤ 2 MB on desktop, ≤ 600 KB on mobile.
- Reduced motion and no-JS show the K4 poster with labels.
- No fake brand names or garbled text in any frame. The user approves the stills and the clips.

## 6. Build spec: approach B (crafted isometric SVG)

### 6.1 One scene, two uses
A single component, `src/components/OfficeScene.astro`, replaces `SystemDrawing.astro` everywhere.

| Use | Props | Behaviour |
|---|---|---|
| Hero (dusk) | `tone="dark" mode="hero"` | The finished K4 scene with gentle **ambient** life: data pulses loop on the network runs, rack LEDs blink, the LED wall shimmers slowly. Static under reduced motion |
| "One system" section (paper) | `tone="light" mode="scroll"` | Built stage by stage by scroll (§2 storyboard). Sticky on desktop |
| Mobile steps | `tone="light" mode="still" upto={0..3}` | One still per step. Stages ≤ `upto` are complete and the rest absent; the stage for that step is lit |

### 6.2 Projection and composition
- **True isometric** (30°). Fixed unit `u` (e.g. 1u = 24 SVG units), and every object snaps to the iso grid. viewBox about `0 0 960 720`.
- **Floor plate:** 14u × 10u. Two **cut-away back walls** about 3u high (left and back), wall thickness visible, with a top cap line. Windows are slots in the back wall, with a warm amber sky gradient behind them (dusk) or pale sky (light tone).
- **Ceiling void:** a faint dotted iso grid floating about 4u above the floor. Cable trays hang in it on thin drop rods.
- **Rooms and zones** (floor-level outlines, glass partitions drawn as two thin parallel lines with a 10% fill):
  - **Comms room** (back-left corner, about 3u × 3u): a 42U rack with front face detail.
  - **Open office** (centre): 2 rows of 3 desks, each with a monitor and chair. Floor boxes where cables drop.
  - **Meeting room** (back-right, glass): a table, 6 chairs, a wall display and a video bar under it.
  - **Reception** (front-right): a desk, plus a **LED wall** on the right wall (about 4u × 2u, made of tiles).
  - **Entrance** (front-left): double glass doors with an access reader beside them.
  - **Fire exit** (left wall): a door with a push bar.
- **Shading:** every volume (walls, rack, desks, displays) gets three tones: top lightest, left mid, right darkest. They come from per-tone CSS variables, never hard-coded hex. Light tone: ink-tinted greys on paper. Dark tone: slate and teal greys on dusk.
- **Detail level:** enough to read as real, not cartoonish. Rack U-lines and a patch panel row, switch port rows, AP discs with a status ring, dome cameras (hemisphere and mount), bullet cameras, reader with keypad dots, push bar, display bezel, LED-wall tile seams. No text inside the scene except tiny unit labels if needed. **No fake brand names.**

### 6.3 Stages, motion and hooks
Each stage is `<g class="stage" data-stage="cabling|network|security|av">`. The script sets one CSS variable per stage on the `<svg>`: `--p-cabling`, `--p-network`, `--p-security`, `--p-av` (0→1). **Defaults are 1** (complete), so no-JS and reduced-motion show the finished scene.

| Stage | Objects | Driven by `--p-*` (scroll) | Ambient (CSS animation, only while the stage is complete/active and motion is allowed) |
|---|---|---|---|
| Cabling | Trays (iso boxes), Cat6A bundles (blue-grey), **fibre runs (aqua `--aqua`)** tray→rack, drops to floor boxes and ceiling points, patch panel | Each run is a `<path pathLength="1">` with `stroke-dasharray:1; stroke-dashoffset: calc(1 - var(--p-cabling))`, staggered by `--d` (per-path delay, 0–0.4) so runs draw in sequence: tray first, then drops | None |
| Network | Switch faces in the rack, port LEDs, 4 ceiling APs | Devices fade and rise in (opacity + 6px translate) at p 0→0.4. LEDs switch on at p > 0.5 | **Data pulses**: small amber→orange capsules travelling the cable paths via `offset-path: path(...)` + `offset-distance` keyframes (2.4–4 s, staggered). AP status rings ripple (scale + fade). Rack LEDs blink at random-feeling staggered delays |
| Security | 4 dome cameras, 2 bullet cameras, door reader, fire-exit push bar | Devices appear (opacity + scale from mount point) | **FOV cones**: iso-projected wedges with a radial gradient (accent at 25%→0) sweeping ±18° (6–8 s ease-in-out alternate). Reader LED cycles red→green. A small "door unlock" swing on the entrance door (2°) |
| AV | Meeting display, video bar, LED wall | Screens **boot**: dark → white flash (opacity 0.6, 120 ms) → content. The LED wall fills tile row by row via a `clipPath` rect whose height = `var(--p-av)` | Display shows a slow moving gradient (meeting UI abstraction: 3 bars). LED wall shows the Asquare mark (`logo-mark.png` as `<image>`) on a teal→amber gradient, with a subtle scanline pattern overlay at 6% opacity |

**Active-stage highlight** (scroll mode): the stage currently being built gets `.is-live`. Its key objects pick up the accent gradient on outlines, a soft amber glow ellipse sits on the floor under that zone, and an **HTML cable-tag callout** appears beside it. Previously built stages stay fully drawn but neutral (no accent).

### 6.4 Scroll mapping (pure, unit-tested)
`src/lib/scene.js` (replaces `explode.js`):
- `stageProgress(p) → { cabling, network, security, av }`, each 0..1. Windows: cabling 0.10–0.32, network 0.32–0.54, security 0.54–0.76, av 0.76–1.00. Linear and clamped. Before the window → 0, after → 1.
- `activeStage(p) → -1 | 0 | 1 | 2 | 3`: −1 for p < 0.10, otherwise the index whose window contains p (av for p ≥ 0.76). Epsilon-safe at the boundaries.
- `upto(n) → { cabling, network, security, av }` with stages ≤ n = 1 and the rest 0 (for mobile stills).
- Tests: boundaries 0, 0.10, 0.21, 0.32, 0.54, 0.76, 1, out-of-range clamp, `upto(0..3)`.

`src/scripts/scene-client.js` (replaces `explode-client.js`):
- rAF-throttled passive scroll. Sets the 4 vars + `data-active` + `.is-live` on the live stage group.
- Pauses ambient animations (`animation-play-state: paused`) when the svg is off screen (IntersectionObserver).
- No-op (static complete scene) under reduced motion, with a `change` listener that resets.
- At ≤ 768px it doesn't run, because mobile uses the stills.

### 6.5 Text, labels and accessibility
- The step column on the right keeps the 4 steps (titles and links unchanged). The live step gets an ink title and the `--grad-line` rule, as now.
- Callouts are HTML (`<CableTag>` absolutely positioned over the scene in % coordinates), so the text is crisp and translatable. They are `aria-hidden` because the steps carry the meaning.
- The svg has `role="img"` and an `aria-label`: "An office floor with structured cabling, network equipment and Wi-Fi, security cameras and door access, and meeting-room and reception screens, all connected." The decorative stills are `aria-hidden`.
- Contrast: every scene element that carries meaning is ≥ 3:1 against its background, and text is ≥ 4.5:1.

### 6.6 Performance budget
- One inline SVG, ≤ 60 KB raw (gzip ≤ 15 KB), with symbols reused via `<use>` (desk, chair, AP, camera).
- Only animate `transform`, `opacity`, `stroke-dashoffset` and `offset-distance`. No filter animations. The glows are static radial gradients that move only by transform.
- The hero scene renders without JS. Ambient animation is pure CSS.
- No new dependencies (no GSAP needed: CSS + the small scroll script).

### 6.7 Acceptance
- The scroll sequence reads clearly as **cables → network → security → screens**, in that order, at 1440 and 1024.
- At 390 there are 4 clear stills and no overflow.
- Reduced motion and no-JS show the finished, labelled scene.
- The hero matches the dusk palette, and the section matches paper. Both read as one illustrator's hand.
- `npm run build && npm test` pass. Tests cover scene.js and a dist check that the default `--p-*` = 1 is present in the markup.
- Before/after screenshots are reviewed by the user.
