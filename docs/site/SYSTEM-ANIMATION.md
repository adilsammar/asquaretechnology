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

## 7. Phase 2 plan: security in depth (APPROVED 2026-11-16)

**Request (2026-11-16):** the scene is missing outdoor cameras, **people counting** by cameras, **fingerprint** biometric access, and **car ANPR** access and tracking.

### 7.1 Evidence check (FACTS.md)
| Capability | Evidence | Copy rule |
|---|---|---|
| Outdoor cameras (fixed + PTZ) | CCTV service: "indoor/outdoor fixed and PTZ IP cameras" | Show freely |
| Fingerprint biometric access | Access Control service: "fingerprint biometrics" | Show freely |
| Vehicle detection / ANPR | Testimonial (Service 4U): AMC for "IT network, CCTV and **vehicle detection**" | Show. Service-page copy says "vehicle detection and number-plate recognition" ⚠ client to confirm the ANPR wording |
| People counting (video analytics) | Not in FACTS | Show in the animation as a camera capability. Add it to service copy **only after the client confirms** (added to CLIENT-REQUESTS §B) |

### 7.2 Story: 5 stages instead of 4
Security splits in two, so each idea gets its own moment on screen:

| # | Stage (step title) | Scroll window | What's new |
|---|---|---|---|
| 1 | Power & cabling | 0.10–0.28 | (unchanged) |
| 2 | Network & Wi-Fi | 0.28–0.46 | (unchanged) |
| 3 | **Cameras & access** (inside) | 0.46–0.64 | Existing domes and bullets, plus a **people-counting camera** over the entrance and a **fingerprint reader** at the office door |
| 4 | **Perimeter & parking** (new) | 0.64–0.82 | **Outdoor cameras** on the façade and a pole, **ANPR camera + barrier gate**, a **car** that is read, let in and tracked to its bay |
| 5 | AV & displays | 0.82–1.00 | (unchanged) The LED wall can show a small "live view" tile (abstract camera grid) to tie security to screens |

The section grows from 300vh to about 360vh. Mobile gets 5 stills. `scene.js` STAGES/STARTS gain the new stage, and the tests are updated to the new boundaries.

### 7.3 Composition change: the floor gets an outside
- **Extend the ground plane** past the cut-away front edge, in front of the entrance (back-left wall), with an **outdoor strip**: a pavement edge, a 2-lane access road coming in from the left edge of the drawing, a **boom barrier** at the property line, and **3 parking bays** with painted lines along the building. Outdoor ground is darker paving with soft lane markings (tokens only).
- **Façade:** a short exterior wall return at the entrance corner, carrying a wall-mounted **outdoor bullet camera** (IR ring) and a **PTZ dome** on a bracket at the building corner.
- **Pole:** one 3u lighting/camera pole by the barrier, carrying the **ANPR camera** aimed at the barrier stop line.
- The camera (viewBox) widens slightly to fit the strip. The hero keeps the same framing, with the outdoor strip visible at the lower left.

### 7.4 Motion design per new element (scroll-driven + ambient, same rules as §6.3)
| Element | Appears when | Scroll-linked motion | Ambient (only while its stage is live/complete) |
|---|---|---|---|
| **People-counting camera** (flat square sensor over the entrance) | Stage 3, p 0→0.3 | A dashed **counting line** draws across the doorway | Two small iso **person figures** (simple capsule + head, ink at 70%) walk in through the door on a loop. Each time one crosses the line it flashes accent, and a **counter loupe** (circular inset beside the camera) ticks **In +1** (counter resets each loop; no fixed totals shown) |
| **Fingerprint reader** (slim wall unit at the office door) | Stage 3, p 0.3→0.6 | — | A **loupe inset** zooms in: a fingertip touches the glass and **ridge arcs scan bottom-to-top** (stroke-dashoffset), then the reader LED turns green and the door swing (already built) plays. A 3.5 s loop |
| **Outdoor bullet + PTZ** | Stage 4, p 0→0.35 | Devices fade/scale in from their mounts | FOV cones over the parking and road. The PTZ cone **pans** slowly across the bays (8 s alternate). The IR ring glows faintly |
| **ANPR camera + barrier** | Stage 4, p 0.2→0.5 | Pole and barrier rise in | — |
| **Car (iso hatchback, 3-tone shading)** | Stage 4, p 0.4→1 | **Scroll-scrubbed**: the car drives along the road to the barrier (p 0.4→0.6) → a **plate-read loupe** shows a scan line sweeping an abstract plate (bars, not real characters) and a tick (p 0.6→0.7) → **the boom lifts** (rotate) → the car drives into bay 2 (p 0.7→0.95). Throughout, a **tracking box** (accent corner brackets) follows the car and a **dotted trail** grows behind it, handing over from the ANPR camera to the PTZ cone | After the stage completes, the car stays parked. The tracking box fades to a small "tracked" bracket |
| **LED wall live tile** (stage 5) | Stage 5 | — | One corner tile of the LED wall shows a 2×2 abstract camera grid, so security feeds the screens |

**Loupes** (circular magnified insets connected by a hairline leader) are the technique that makes tiny devices legible at iso scale: fingerprint, plate read, people counter. There are 3 at most, and only the live stage's loupes are visible. They are SVG `<g>` with a clip circle, drawn at about 3× detail. They have no text except the counter "In +1" (real DOM text overlaid as an HTML CableTag-style label, `aria-hidden`).

### 7.5 Text steps (right column)
- **Cameras & access:** "Cameras cover the inside of your office, count people coming and going, and fingerprint readers open the doors only for the right people." Links: CCTV cameras, Door access control.
- **Perimeter & parking (new):** "Outside, cameras watch the car park and road. Number-plate cameras open the barrier for known cars and follow each one to its bay." Links: CCTV cameras, Door access control. ⚠ The wording about plates is to be confirmed by the client.
- The other steps are unchanged.

### 7.6 Accessibility, performance and budgets
- The aria-label is updated to mention outdoor cameras, people counting, fingerprint access and number-plate recognition.
- Budget: the scene grows to ≤ 70 KB raw (gzip ≤ 14 KB). Person figures and the car are `<symbol>`s reused via `<use>`.
- Reduced motion and no-JS show the final state: the car parked with its tracked bracket, the boom down, the counter loupe and fingerprint loupe at rest, and every device visible.
- The hero (dusk) shows the complete scene with gentle ambient motion only: the PTZ pan, the people walking, and the existing data pulses. The car is parked; there is no drive loop in the hero.

### 7.7 Build order (one task, reviewed like §6)
1. Composition: outdoor strip, façade return, pole, barrier, bays, viewBox. Check the static K-final scene in light and dark at 1440 and 390.
2. New devices and symbols (people-counting cam, fingerprint reader, outdoor bullet, PTZ, ANPR, car, person).
3. `scene.js` → 5 stages, tests updated. `SystemSection` → 5 steps, 5 mobile stills, section height. Callout tags for the new stages.
4. Motion: car scrub path + tracking + barrier, loupes, people walking + counter, PTZ pan.
5. Polish, budgets, reduced motion, screenshots. Independent review, then the user's review.

### 7.8 Deviations (as built, 2026-11-16)
- **Site layout:** the outdoor strip sits in front of the front-left (cut-away) edge, below the floor line, on a site plinth one slab lower. The road fades in from the drawing's left edge. The 3 bays are parallel bays in the kerb lane after the barrier, so the car drives straight into bay 2 (an iso car can't turn without extra drawn headings).
- **Barrier and ANPR pole on a median island** between the lanes, not on the pavement: anything tall on the pavement projects over the room's floor and reads as indoors. The island is always in front of the entry lane, so one boom paints correctly over the car.
- **Plate loupe leader points at the ANPR camera**, not the plate, because at rest the car is parked in bay 2, away from the stop line.
- **Fingerprint reader** moved to the far jamb of the entrance doors; the new corner pier (façade return) would hide the old reader position. Its cable drop moved with it.
- **Loupes are not drawn in the hero** (the hero is complete + ambient only). In the scroll scene they show for the live stage; with no live stage (no JS, reduced motion) all three rest. Stills draw only the live stage's loupes.
- **A second, neutral parked car** stands in bay 3 (perimeter stage) so the car park reads as in use.
- **Floor glows** now paint above the floor slab; before, the opaque slab hid them.
- **Hero framing:** the office reads ~14–15% smaller in the hero because the viewBox widened (872 → 1016) to include the car park. Kept deliberately so the drawing does not bleed into the text column; pending the user's confirmation.

## 8. Phase 3 plan: the visitor journey (APPROVED 2026-11-16)

**Feedback (2026-11-16):**
- The landing (hero) animation has no people counting, the cars don't move, and the boom barrier isn't automatic.
- Redesign the human figure.
- Tell one story: **a car arrives → the boom barrier opens automatically → the car drives in and parks → a person gets out → walks to the entrance, is counted and recorded → opens the door with a fingerprint → walks to the meeting room → the presentation starts and the Asquare logo comes up on the screen.**

### 8.1 One protagonist, one timeline
- The whole journey is driven by **one number, `--j` (0 → 1)**. Every moving part reads `--j` (car position, boom angle, door, person position and pose, counter, screen). Both scenes share the same CSS:
  - **Hero (landing):** `--j` is animated automatically on a **~24 s loop** (CSS `@property --j` registered as `<number>` and animated with keyframes; no JS needed), with a 1.5 s fade-out/reset at the end of each loop.
  - **"One system" scroll section:** `--j` is scrubbed by scroll across the last three stages, so the visitor's journey *is* the scroll story (see §8.4).
- **Reduced motion and no-JS:** `--j` = 1, the final frame. The person stands in the meeting room, the logo is on the screen, the car is parked, the boom is down, and the counter shows "In +1".

### 8.2 Journey beats (`--j` ranges; hero seconds at a 24 s loop)
| Beat | `--j` | Hero time | What happens | Systems shown |
|---|---|---|---|---|
| 1. Arrive | 0.00–0.12 | 0–3 s | Car drives in from the road edge with headlights on. Tracking brackets lock on | Outdoor camera, tracking |
| 2. ANPR + boom | 0.12–0.22 | 3–5.3 s | The car stops at the stop line. A plate scan sweeps (small loupe in scroll mode, a subtle scan line in the hero) and a tick appears. **The boom lifts on its own**, the car passes, and **the boom lowers** behind it | ANPR, automatic barrier |
| 3. Park | 0.22–0.34 | 5.3–8 s | The car turns into bay 2, the headlights go off, and the brackets shrink to "tracked" | Car-park cameras |
| 4. Step out | 0.34–0.42 | 8–10 s | The driver's door opens (swing), **the person steps out**, the door closes, and the car's indicator blinks once (locked) | — |
| 5. Walk + counted | 0.42–0.58 | 10–14 s | The person walks along the pavement to the entrance. The PTZ turns to follow, the outdoor-camera brackets track them, and **crossing the counting line flashes it** with the counter at **"In +1"** | PTZ follow, people counting |
| 6. Fingerprint + recorded | 0.58–0.68 | 14–16.3 s | The person stops at the reader and raises a hand. The fingerprint ridges scan, the light turns green, and **the door opens**. The entrance camera shows a red **REC** dot, and a small "Entry recorded" tag appears beside it | Biometric access, recording |
| 7. Walk to meeting room | 0.68–0.84 | 16.3–20 s | The person walks through the lobby and past the reception LED wall (showing the camera grid) to the glass meeting room. The meeting-room door slides | Indoor cameras (subtle) |
| 8. Presentation | 0.84–1.00 | 20–24 s | The person stops beside the display. **The display boots** (flash → dark → gradient), and **the Asquare logo fades and scales in** on the screen. The video-bar light comes on and the person gestures toward the screen | AV |
| Loop reset (hero only) | — | 24–25.5 s | The person and car fade out, the logo fades out, everything resets, and the car re-enters | — |

### 8.3 The human figure: redesign
- **True isometric, about 1.75u tall** (in proportion to the car and doors). Built from simple solids with **three-tone shading**: head with short dark hair; neck; a **jacket** torso (slate, with the open collar showing a light shirt); a slim lanyard as an "access badge" accent line; **arms** as two-segment capsules; **legs** as trousers with darker shoes. No face details; a single light rim on the head side catches the dusk light.
- **4 poses**, all as `<symbol>`s:
  - walk A and walk B (alternating legs and arms; the walk cycle swaps A/B every 0.25 s via `steps(2)` while walking)
  - stand
  - reach (arm extended to the reader, and to the screen in the presentation)
- **2 facing directions** along the iso axes (+x and +y), done by mirroring the symbol: `scale(-1, 1)` on a counter-sheared group.
- A soft contact shadow ellipse sits under the feet. Colours come from tokens only (no skin-tone guesswork: hands and face use one neutral warm token, the same in light and dark tones).
- The old walker figures (the two capsules) are removed. In scroll mode, a second, quieter colleague figure is optional. Default: **one protagonist only**, for clarity.

### 8.4 Scroll section: reorder to follow the story
The scroll section keeps 5 steps, but **perimeter now comes before cameras & access**, so the journey reads in order:

| # | Step | Window | Scroll drives |
|---|---|---|---|
| 1 | Power & cabling | 0.10–0.28 | (unchanged) |
| 2 | Network & Wi-Fi | 0.28–0.46 | (unchanged) |
| 3 | **Perimeter & parking** | 0.46–0.64 | Devices appear, then `--j` 0 → 0.42 (arrive, ANPR, boom, park, step out) |
| 4 | **Cameras & access** | 0.64–0.82 | Devices appear, then `--j` 0.42 → 0.84 (walk, counted, fingerprint, recorded, walk to the meeting room) |
| 5 | AV & displays | 0.82–1.00 | Screens boot, then `--j` 0.84 → 1 (presentation: logo on the meeting display). The finale pulse runs after it |

- The step copy for steps 3 and 4 swaps order. The text is unchanged except one line: step 4 becomes "…fingerprint readers open the doors only for the right people, and every entry is recorded."
- The loupes (plate, fingerprint, counter) show in scroll mode at the matching beats. The hero uses subtle in-scene cues instead (scan line, ridge glow, line flash, REC dot, "In +1" pill), keeping the landing view clean.
- **The meeting display** shows the logo. The reception LED wall shows the 2×2 camera grid (the security feed), so the logo has one clear home: the presentation.

### 8.5 Hero (landing) behaviour
- Hero = the same scene in `mode="hero"`, now with the **journey loop** (§8.2) plus the existing ambient life (data pulses, AP rings, PTZ pan between beats).
- **Pauses** when off screen (existing IntersectionObserver) and **restarts at beat 1** when it scrolls back into view, so visitors always see the story from the start.
- The loop is 24 s, and the first frame shows the empty car park. If the page loads with the hero at the bottom of the viewport, the loop still starts at beat 1 when it enters view.
- **Reduced motion:** the final frame (§8.1), with no loop.

### 8.6 Technical notes
- `@property --j { syntax: '<number>'; inherits: true; initial-value: 1; }`. Both the hero (rAF loop, see §8.8) and scroll mode set `--j` inline from `scene-client.js`. Sub-progress per beat comes from `clamp(0, (var(--j) - a) / (b - a), 1)` in CSS (one small helper mixin pattern per element). The car path is written as straight iso segments with a turn: the car's translate and rotate are computed per segment.
- Fallback: without JS the inline `--j: 1` shows the final frame; the loop itself needs no `@property` because `--j` is written inline.
- Accent rule: the protagonist's tracking brackets and the active device use the accent. Everything else stays calm (ruling R6 still holds).
- Budget: the scene stays ≤ 75 KB raw (the person symbols replace the old walkers). Home page weight is unchanged in shape (7 scene copies, brotli ~23–25 KB).
- Tests: `scene.js` gains `journeySegment(p)` mapping scroll p → `--j` for steps 3–5 (boundaries tested). A dist check confirms the hero has the journey animation hook and that `--j:1` is the default.

### 8.7 Build order (one task, reviewed)
1. Person redesign (symbols, poses, facing, walk cycle) in a test frame, checked in light and dark at 1440 and 390.
2. The journey timeline in the hero (`@property` loop) with all 8 beats and the reset.
3. Scroll section: reorder stages 3 and 4, `journeySegment`, copy swap, loupes on beats.
4. Meeting-display logo presentation, with the LED wall showing the camera grid.
5. Reduced motion, pause/restart, budgets, screenshots and a short screen recording (GIF) of the hero loop if the tools allow. Independent review, then the user's review.

### 8.8 As built / deviations (2026-11-16)
**Beats as built** (`--j`; hero seconds = `--j` × 24). Beats 1–4 and 8 keep the §8.2 boundaries; 5–7 were re-timed inside 0.42–0.84 so the visitor walks at one steady pace.

| Beat | `--j` | What happens |
|---|---|---|
| 1. Arrive | 0–0.11 | Car fades in off the road edge, headlights and beam on, brackets lock on (0.03–0.05); they fade once the visitor walks off (0.44–0.46), so the accent only marks the live moment |
| 2. ANPR + boom | 0.11–0.265 | ANPR view lights up, scan line crosses the plate (0.113–0.148), tick (0.145–0.157), boom lifts (0.152–0.172), car drives through from 0.17, boom lowers behind it (0.24–0.265) |
| 3. Park | –0.33 | Into bay 2 (0.17–0.30), kerbside pull-in (0.27–0.305), headlights off (0.316), brackets shrink to "tracked" (0.31–0.335) |
| 4. Step out | 0.335–0.42 | Driver's door opens, the visitor steps out (0.345–0.37), door closes, one indicator blink (0.4) |
| 5. Walk | 0.42–0.539 | Round the back of the car, up onto the pavement, to the corner pier; PTZ follows, accent brackets track |
| 6. Fingerprint + in | 0.542–0.626 | Reach to the pier reader, window glows and reads, LED green (0.567); round the pier (hidden behind the wall), entrance door swings open (0.574–0.626), visitor in at 0.594, crosses the counting line at 0.604 (flash, "In +1"), REC dot on the entrance dome, "Entry recorded" (0.606–0.72) |
| 7. Walk to meeting room | –0.8012 | Across the open office, behind the LED wall (camera grid), through the sliding glass door (0.765–0.805) to the head of the table |
| 8. Presentation | 0.83–1 | Gesture to the screen (0.83), display flash (0.855), picture (0.862–0.877), Asquare mark fades and scales in (0.885–0.92) |
| Hero reset | 1–1.0625 | `--rs` fades car, visitor, logo, REC and "In +1" out (1.005–1.05), then the loop restarts |

**Scroll mapping** (`journeySegment`, `src/lib/scene.js`): the journey starts once each stage's devices are in. Perimeter: stage progress 0.40–0.95 → `--j` 0–0.42; cameras & access: 0.30–0.95 → 0.42–0.84; AV: 0.30–0.80 → 0.84–1 (the finale pulse runs at 0.85–1 of AV, after it). Stills pin `--j` to the step's end (0, 0, 0.42, 0.84, 1).

**Deviations**
- **Counting comes after the fingerprint.** The counting line is just inside the doors (Phase 2), so the visitor is counted as they walk in, not on the pavement. Same stage, same scroll step.
- **Entrance reader on the corner pier.** The visible face of the entrance wall is the inside, so a new fingerprint reader sits on the pier facing the car park, where the visitor can be seen using it. The Phase 2 reader by the jamb stays as the exit reader (green while the door is open). The visitor walks round the pier behind the wall (faded out for ~0.07 s) and appears in the doorway.
- **"Turn into bay 2" is a kerbside pull-in.** The bays are parallel bays in the entry lane (§7.8), with no room for a 90° turn, so the car parks with a 0.1u sideways pull-in and a 3° yaw.
- **Gait locked to `--j`, not `steps(2)`.** Walk A/B swap every 1/110 of the journey (`mod(round(down, j × 110), 2)`): 0.22 s per step in the hero, and in scroll mode the legs stop when the scroll stops. Browsers without `mod()` show pose A only.
- **The person is drawn in 4 paint layers** (outdoors; doorway, over the counting line; open office, behind the LED wall and reception desk; meeting room, behind the front glass), and CSS shows the layer that matches where the visitor stands. Facing and back view come from a mirror on `.fig` and palette swaps, so 4 pose symbols (walk A, walk B, stand, reach) cover every direction.
- **Presenter at the head of the table** (10.25, 2.25), not beside the screen: at the screen, the ceiling tray crossed their head. The first near chair is painted again over the meeting-room layer, so it hides the presenter's feet (it stands in front of them).
- **The hero loop is driven from script, not a CSS animation** (review fix). Animating the registered `--j` in CSS ran at ~26 fps on a 6× throttled phone, so `scene-client.js` writes `--j` once per frame: `heroJourney(ms) = (ms / 24000) % 1.0625` from a `t0` that resets each time the hero enters the viewport; the loop stops off screen and never starts under reduced motion; without JS the inline `--j: 1` is the final frame. `--j` is written only on the elements marked `.jv` (about 45 in the built scene) (not the svg root, which restyled all ~900 nodes), each group of derived vars sits only on the elements that read it, and only the visitor layer on show gets the live value (the others are parked at 0, hidden). Measured at 390 px, DPR 3, 6× CPU throttle: 57.6 fps over a full loop (~20 fps with `--j` on the root). The PTZ follow needs `atan2()` and `hypot()` (`@supports` checks both) and otherwise falls back to its ambient pan.
- **The dotted car trail (Phase 2) is gone**; the brackets carry the tracking.
- **Hero labels are HTML pills** over the scene (12 px, `--on-dark` on `--dusk-base`, aria-hidden), shown on their beat by the same loop via `journeyLabels(j)`. Without JS or under reduced motion "In +1" shows (final frame) and "Entry recorded" stays hidden.

**Fixes (2026-11-16, user review)**
- **Parked cars no longer collide.** Root cause: the bays were 3.1u for a 2.9u car, so the visitor's car parked 0.2u from the car in bay 3 (their contact shadows overlapped), and that car was painted *before* the visitor's car although it stands nearer the viewer, so the arriving nose was drawn over its rear. A ground gap alone is not enough in the iso view: two cars in one row overlap on screen unless the gap beats their height (~1.05u to the roof), so a first fix at 0.45u still read as a bump. Now: car 2.8u; **two bays** (lines x = 5.1, 8.7, 12.3; the old first bay is lane); the visitor's car rests at x 5.2–8.0 in the near bay and the parked car at 9.4–12.2 in the far bay, 1.4u apart, so the drawn silhouettes keep a strip of ground between them (about 8 viewBox px at rest), and the parked car paints after the visitor's car. "Into bay 2" (§8.2) is now the near bay. The visitor steps out at x 6.35 (same place relative to the door) and rounds the rear at x 4.7. The geometry lives in `scene.js` (`CAR`, `BAYS`, `DRIVE`, `PARKED`, `carAt(j)`); the `.drive` CSS reads `DRIVE` through inline vars. A test projects both cars (box to the roof plus contact shadow, yaw included) with the scene's iso mapping and checks that the 2D hulls stay at least 6 px apart along the whole drive.
- **Fast scrolling no longer races the story.** Scroll now sets a *target*: one displayed progress `p` chases it in a single rAF loop (`approach()`: exponential ease-out, tau 120 ms, frame-rate independent) under a speed cap from `scrollRate(p)`: ≤ 1 stage per 1.2 s, and where `--j` moves, slow enough that the journey takes ≥ 9 s (the bare floor before cabling: 0.5/s). Stages, `--j`, the step highlights and the counter/REC labels all derive from that one displayed `p`, so text and picture stay in sync. A full flick plays in ~13.5 s; slow scrolling tracks within ~2% of a stage. The loop stops once caught up (no idle rAF) and, off screen, jumps to the target; the first frame after load jumps too. Reduced motion, mobile stills and the hero loop are unchanged.

## 9. Phase 4: the full round trip (APPROVED by request 2026-11-16)

**Request:**
- Staff sit at the open-office desks working at their monitors.
- When the visitor enters, they go to the meeting room naturally (not crowded, not a queue) and sit as in a board meeting while the presentation runs.
- A security operator sits at reception, monitoring the video wall behind the desk, which shows camera feeds and system-monitoring visuals.
- To finish the story: the meeting ends, staff return to their desks and sit back down. The visitor walks back, uses the **exit fingerprint**, the **exit is recorded**, they get into the car and **drive out** through the automatic barrier.
- Keep every motion polished and smooth.

### 9.1 Cast (calm, uncrowded)
| Who | Where at rest | Notes |
|---|---|---|
| **Visitor** (existing protagonist) | Arrives by car, leaves by car | Unchanged design |
| **Staff A–D** (4 people) | 4 of the 6 bench desks, seated facing their monitors | 2 desks stay empty on purpose, for air. Each has a different jacket/shirt tone from the palette (slate, teal-grey, sand, ink) and hair tone, so they read as individuals. Same figure system as the visitor |
| **Operator** | Reception desk, seated, facing the reception video wall | Never leaves. Monitors the whole time |

New pose symbols: **seated-working** (facing the monitor, forearms on the desk), **seated-listening** (upright, facing the table centre), **stand-up/sit-down transition** (a short 0.36 s blend: seated → half → standing, using the existing standing pose). The existing walk A/B, stand and reach poses are reused. People never overlap furniture or each other: routes are planned on the iso grid along aisles.

### 9.2 Natural movement rules
- **Staggered, not queued:** the 4 staff stand up at different moments (start offsets 0, 0.35 s, 0.8 s, 1.2 s), walk at slightly different speeds (±8%), and take **different routes** (two around each end of the bench). They reach the meeting room at different times and from different sides.
- **Seats:** each staff member has a fixed chair at the table chosen so paths don't cross. The visitor presents standing at the display end.
- **Life while seated:** working staff have tiny typing motions (hand/forearm ±1px, irregular periods 1.7–2.6 s) and an occasional head tilt. In the meeting, heads turn toward the presenter or screen, with one small nod each at different times.
- **Ease everything:** starts and stops ease (no linear robot moves). Walk speed is consistent with the visitor's. Turns happen at corners, with no sliding sideways.
- **The return mirrors the arrival, not the same order:** a different stagger order, so it doesn't look like a rewind.

### 9.3 Operator and video wall
- The reception partition becomes a **security video wall**: a 3×2 grid.
  - **4 camera tiles** show abstract live views. Each is a tiny scene silhouette (car-park lane, entrance, lobby, meeting room) with a moving dot or tracking box that follows the visitor and car, driven by the same timeline. The tile whose zone the visitor is in gets the accent border.
  - **2 system tiles:** a status column (network, cameras, doors) with steady green ticks, and an event log of 3 short bars where a new bar slides in at each recorded event (entry, exit). No readable text, just shapes and colour.
- The **operator** is seated facing the wall, with occasional head turns between the wall and their desk monitor, and a hand on the mouse.
- In scroll mode this sits in the "Cameras & access" stage (the wall appears with that stage). The 2×2 grid placeholder on the LED wall from Phase 3 is replaced by this wall, and the meeting display stays the logo's home.

### 9.4 The full timeline (`--j` 0 → 1)
| Beat | `--j` | Hero (s, at 48 s) | What happens |
|---|---|---|---|
| 1–6 | 0.00–0.30 | 0–14.4 | Existing: arrive → ANPR/boom → park → step out → walk (PTZ follows) → fingerprint, door, **Entry recorded** → **In +1** (re-timed into this range) |
| 7 | 0.30–0.40 | 14.4–19.2 | The visitor walks to the meeting room. **Staff stand up and walk in, staggered (§9.2)**, and sit |
| 8 | 0.40–0.58 | 19.2–27.8 | **Board meeting:** the display boots, the **logo** shows, the visitor presents (reach pose toward the screen), staff listen, heads turn, and there is one nod each |
| 9 | 0.58–0.62 | 27.8–29.8 | The meeting ends: the display dims to standby, and staff stand (staggered) |
| 10 | 0.62–0.72 | 29.8–34.6 | **Staff walk back to their desks** (different stagger and routes) and **sit and resume work**. The visitor walks toward the exit |
| 11 | 0.72–0.77 | 34.6–37 | **Exit fingerprint** at the inside reader: ridge scan, green light, door opens, **"Exit recorded"** tag, the counter shows **Out +1**, and a new event bar slides into the video wall's log |
| 12 | 0.77–0.84 | 37–40.3 | The visitor walks to the car, the indicator blinks (unlock), they get in, the door closes, and the headlights come on |
| 13 | 0.84–1.00 | 40.3–48 | **Drive out:** the car pulls out of the bay and drives to the barrier. ANPR scans, **the boom lifts on its own**, the car drives off the edge of the drawing, the boom lowers, and the tracking box releases. A quiet hold on the calm office (staff working, operator monitoring) |
| Reset | — | 48–49.5 | Fade and restart. Because staff are at their desks and the operator is at the wall at both the start and end, the loop seam is invisible: only the car and visitor fade |

**Hero:** a 48 s loop (the rAF loop from §8.8, re-timed). **Reduced motion and no-JS:** the final frame is now the **calm office** (staff working, operator monitoring, an empty bay where the car was, the boom down). The counter shows "In +1 · Out +1".

### 9.5 Scroll section: 6 steps
| # | Step | Window | Journey |
|---|---|---|---|
| 1 | Power & cabling | 0.10–0.25 | — |
| 2 | Network & Wi-Fi | 0.25–0.40 | — |
| 3 | Perimeter & parking | 0.40–0.55 | `--j` 0 → 0.16 |
| 4 | Cameras & access | 0.55–0.70 | `--j` 0.16 → 0.30 (incl. the operator and video wall) |
| 5 | AV & displays | 0.70–0.85 | `--j` 0.30 → 0.62 (meeting) |
| 6 | **Out, recorded** (new) | 0.85–1.00 | `--j` 0.62 → 1 (staff back, exit fingerprint, drive out) and the finale pulse at the end |

- **Step 6 copy:** title "Out, recorded"; text "When the meeting ends, the same systems record the exit, open the barrier and log the car out. One system, from arrival to departure." Links: "Maintenance & managed support" (`/it-maintenance-amc/`), "IT infrastructure" (`/it-infrastructure-services/`).
- The section grows to about 420vh and keeps the existing speed-capped smoothing (§8.8 pacing). The minimum journey time scales with the longer timeline: the whole journey takes at least about 16 s when flicked. Mobile gets 6 stills.

### 9.6 Polish and performance budget
- 6 people means more moving parts. **Hero must still hold ≥ 55 fps at 390px, DPR 3, 6× CPU throttle.**
  - Write `--j`-derived values only where they're read (the existing `.jv` pattern).
  - People that are idle (seated working) animate with cheap CSS loops only.
  - Positions come from small per-person path tables (`scene.js`), so CSS calc chains stay short.
- No person ever overlaps another or the furniture at any `--j`. A test samples the paths in screen space, like the car-gap test.
- Budget: scroll scene ≤ 90 KB raw. Symbols are reused for staff (variants by inline palette vars).
- Accent rule (R6): the accent marks only the live moment (the protagonist's tracking box, the active device, the live wall tile, the recorded tag). Staff and operator are calm tones.
- The aria-label describes the whole round trip in one sentence.

### 9.7 As built / deviations (2026-11-16)
**Timeline as built** (hero seconds; `--j` = s / 48). Beats 1–6 are Phase 3's, compressed by 0.30/0.627 (about the same real-time pace as before).

| Beat | Hero s | What happens |
|---|---|---|
| 1–6 | 0–14.4 | Arrive, ANPR + boom, park, step out (7.9), walk, pier fingerprint (12.4–13.4), in, **In +1** and **Entry recorded** at 13.9 |
| 7 | 13.6–22.1 | Staff stand at 13.6 / 13.95 / 14.4 / 14.8 (B, C, D, E: 0 / 0.35 / 0.8 / 1.2 s), walk at 2.6 / 2.4 / 2.55 / 2.35 u/s and are seated by 17.6–20.5 (B, E, D, C). The visitor walks in, waits by the security desk (17.6–19.6) and reaches the head of the table at 22.1 |
| 8 | 22.6–28.2 | Presentation: reach pose from 22.6, display flash 22.95, logo 23.6–24.4, staff in the listening pose turned to the presenter, one nod each (24.2–27.4) |
| 9–10 | 28.0–36.2 | Display to standby at 28.0; staff stand at 28.3 / 28.65 / 29.1 / 29.5 (C, E, D, B: a different order) and are back at work by 33.2–35.1. The visitor leaves the room first (28.2) |
| 11 | 34.6–36.3 | Exit reader inside by the near jamb: reach 34.6, glow, green 35.05, door 35.1–36.5, **Out +1** and **Exit recorded** at 36.05, a log bar slides into the wall |
| 12 | 36.6–40.6 | Round the pier, along the pavement to the car (PTZ follows, brackets), unlock blink 39.1, door, in at 40.0–40.4 |
| 13 | 40.6–47.6 | Headlights 40.75; backs straight out 40.9–41.9, then the U-turn 41.9–44.85 (clear of the parked car on screen, tested); stop at the exit barrier 45.3, ANPR read 45.15–45.75, exit boom up 45.45–45.9, away off the left edge by 47.6 (accelerating; rear past the boom 46.95), boom down 47.1–47.65 (tested: fully up while the car is under it), tracking box released 47.4 |
| Hold + reset | 47.6–49.5 | Calm office; in the 1.5 s tail REC, the counter and the log fade (`rs`) and the loop restarts. Staff and operator are in the same pose at both ends, so the seam is invisible |

**Cast and routes** (`CAST` in `scene.js`; seats `far` face +y, `near` face −y):
- B: far 8.9 → front door → west side of the room → back aisle → far 13.0; back by the east side, the front aisle and the front door.
- C: near 4.9 → round the west end → behind the bench → side door → near 12.2; back the same way.
- D: near 6.9 → behind the near row, round the east end → front door → near 13.0; back the same way.
- E: far 6.9 → behind the bench → side door → west side → far 11.4; back the same way.
- Operator O: security desk (12.2, 8.85), facing the wall; head turns between wall and monitors, hand typing. Desks far 4.9 and near 8.9 stay empty.

**Deviations**
- **Engine:** every `--j`-derived value is computed in `scene.js` (`beats(j)`, `personAt(who, t)`, `carAt`, `carOut`) and written by `scene-client.js` only on the elements that read it (`data-v="beat"` or `"beat:alias"`), only when it changes. The CSS has no `var(--j)` calc chains left and `@property --j` is gone. The markup carries the values for the default frame, so no-JS / reduced motion / stills need no script.
- **People are drawn in paint slots** (`slotOf()`): the scene paints back to front, so each person has a layer in each slot their path crosses (behind the bench, on a far chair, the near row, the open office, the meeting room's west side / far chairs / near chairs / front aisle, the doorway, outdoors) and only the slot in use is shown. Unused slots are `visibility:hidden` (not `display:none`) so their `<use>` trees are built at load. One `pp` symbol holds all 10 poses, chosen with `--d<n>`.
- **Seated poses facing away** need their own geometry (knees toward the desk), so the seated, listening and half poses come in two variants (front and turned away: 10 poses in all).
- **Palettes per person** are classes (`.pal1`–`.pal5`) setting the figure's vars, not inline vars (fewer bytes, light and dark variants).
- **A side door** on the meeting room's west glass: two of the staff enter from the open floor behind the bench, so they reach the room from a different side and nobody queues at one door.
- **Power pole** moved from the floor beside the bench onto the bench spine, so the aisle east of the bench (x 10.22, also the visitor's route) is clear.
- **Visitor route indoors is y 8.5** (was 7.8), so they pass in front of the near-row staff without overlapping them on screen, and they **wait by the security desk** for 2 s while the staff sit down; the meeting starts at 22.6 s (0.47) instead of 0.40.
- **The exit reader moved** from the far jamb to the near jamb (the open door leaf lies along the far jamb).
- **The drive out turns:** the car can't leave by reversing and the bay faces the parked car, so it makes a tight U-turn across both lanes into the exit lane (corners within ~0.1u of the kerbs, clear of the parked car; tested). A turning car needs any heading, so it is redrawn per frame by `carSvg(h)` (the car symbol's profiles, windows, wheels and lamps rebuilt for the heading) from `carOut(t)`; the parked car hands over at 40.6 s in the same pose. A **second boom arm** (mirrored, over the exit lane) and a **second ANPR head** facing the car park were added to the island.
- **Video wall** (security stage): car park, entrance, open office, meeting room cameras as small plans with the visitor's dot (and the car), the live tile in the accent; status tile with three steady ticks; event log with a bar sliding in at entry and exit. The Phase 3 2x2 LED grid is gone.
- **Hero labels:** the count pill reads "In +1", then "In +1 · Out +1"; a third pill "Exit recorded". All 12 px, aria-hidden.
- **Scroll:** six steps, 420vh, step windows of 0.15; `--j` per step 0 → 0.16 → 0.30 → 0.62 → 1; the finale pulse reads `--p-out`. A flick plays the round trip in ≥ 16 s (16.7 s in the model, longer in the browser) and the whole section in ~20.5 s. The counter shows from the cameras & access step on; "Entry recorded" on step 4, "Exit recorded" on step 6.
- **Performance** (production build, 390 px, DPR 3, 6x CPU throttle, a full 50 s loop): 59.4 fps average, p95 18.5 ms, p99 18.6 ms; 12 frames over 25 ms (worst ~120 ms), at a few transitions (staff standing up, the visitor leaving through the door). Scroll scene 83.9 KB raw (budget 90), hero 76.8 KB; home page ~26 KB brotli; scene script 17.7 KB raw / 7.1 KB brotli.

### 9.8 Polish after review (2026-11-16)
- **Scroll catch-up:** the speed-capped smoothing (§8.8) made big jumps lag: the picture sat on "Perimeter & parking" for more than 9 s after a jump to the "AV & displays" text. Now, when the picture is more than half a step (`deadZone` 0.08) behind the scroll, the speed limit rises with the gap (`catchUp · √(gap − deadZone)`, a constant-deceleration chase). A jump gets within half a step of the text in ~2.5 s and settles in ~5 s. A flick through the whole section still plays as a story (~6.5 s). Normal scrolling (gaps under the dead zone) keeps the natural pace. Tested in `scene.test.mjs`.
- **Video wall:** markers are clamped to their tile. When the car leaves the car-park camera's zone, its marker and the live tile drop instead of sliding off the wall.
- **Idle people are JS-driven, not CSS loops** (a deviation from §9.6): the seated typing and head nudges come from `personNow` in the same per-frame write as everything else. That is ~7 changes per second per person on already-written vars, cheap in practice (hero 59 fps under 6× throttle), and it keeps one timeline for stills, scroll and hero.
- **Operator types rather than resting a hand on the mouse** (a deviation from §9.3): this reuses the seated-working pose instead of adding an 11th pose. The head still turns between the wall and the monitors.
- The sit/stand transition is 0.36 s (§9.1 updated). A test now checks at 1 ms resolution that every paint slot a person passes through is built, so a person can never vanish mid-walk.

### 9.9 Fixes after review (2026-11-16)

- **Facing:** walking, standing and reaching people facing away (-x, -y) use turned-away poses (`pstb`, `pwab`, `pwbb`, `prcb`: limbs drawn toward -x), so the stride and shoes point where they walk instead of moonwalking.
- **Scroll story:** nobody works in a site still being fitted out. The four staff fade in once the AV devices are in (`--p-av` 0.1–0.25), the operator with the video wall (`--p-perimeter` 0.15–0.35); the AV journey starts at 0.3 of its stage. Staff now stand at 14.6 s (after --j .30), and the visitor waits in reception (x 1.6) until 16.0 s so they never cross in front of the near desks.
- **Drive out:** reverses out of the bay before turning; exit boom timing as in row 13.

## 10. Scroll story camera (as built, 2026-11-16)

Design: `docs/superpowers/specs/2026-11-16-scroll-story-camera-design.md`; plan: `docs/superpowers/plans/2026-11-16-scroll-story-camera.md`.

- **One pinned frame on every size.** `.sys__track` (100svh + 6 × 70svh + 60svh) holds `.sys__frame`, sticky under the header (`--hdr-h`). Inside: `.sys__cam` (the scroll scene at 1016 × 712 CSS px, `transform-origin: 0 0`) and `.sys__caps` (an intro card, six step cards stacked in one place, six step dots).
- **Camera** (`scene.js`): `FRAMES` are viewBox rectangles built from floor areas with `frameOf()`: whole office; cabling (the whole floor up to the trays); network (comms room and bench); perimeter (road and car park); security (from the parked car to the entrance, reader and counting line); AV (the meeting room with a margin); out (exit reader and car park). `cameraAt(p)` holds each framing and glides across `CAM.glide = 0.025` either side of each boundary (smoothstep; centre linear, size geometric), from the whole office before cabling and back to it over the last 0.05. `fitCamera` fits the framing into `clearArea(frame)` (card on the left on wide or short frames: right 62%; card at the bottom on upright phones: top 58%), zoom capped at 3 × the whole-office fit.
- **Rendering** (`scene-client.js`): one `translate() scale()` on `.sys__cam`, written only when it changes, `will-change` on while moving and dropped 150 ms after, so the zoomed drawing redraws sharp. The pills (In +1, Entry/Exit recorded) are counter-scaled with `--cam-s`. Measured at 375 × 812 through a glide: median frame 16.7 ms, p95 17.3 ms.
- **Cards and dots:** the active card is `activeStage(p)` (−1 = intro); others are hidden and `inert`. Dots (`aria-current="step"`) scroll to a step's hold; focus moving into a card or onto a dot does the same. On upright phones the mobile CTA bar steps aside while the story is pinned (`.sys.is-pinned`). Cards scroll inside on short frames.
- **Fallback** (reduced motion, no JS): no pinning or camera; the whole office then the steps as a list (desktop), each step's still (phones).
- **Removed:** the side column of steps, the cable-tag callouts and the mobile "scene above scrolling text" layout.

### 10.1 Text instead of cards (2026-11-17, user feedback)

The caption cards are gone: each step's text fades in and out directly over the picture, on a soft paper fade (a
column on the left on wide or landscape frames, lined up with the page's content edge; a band at the bottom on upright
phones). Nothing scrolls inside: every step shares one grid cell, so the text block is as tall as the longest step,
and `scene-client.js` measures that column or band (after web fonts load) and passes it to `clearArea(frame, text)`,
so the camera fits the picture into exactly the room the text leaves. Checked at 1440x900, 375x812, 375x553 and
812x375: no step's text leaves the frame.

### 10.2 Hero → story handoff and the dissect (2026-11-18)

- **Travel** (`scene.js handoff`, `scene-client.js travel`): u = scroll / (scroll at which the story pins). Over u 0 … 1
  the hero's drawing (`.hero__scene`) glides, scroll-linked, from its hero spot S to the story's p = 0 framing T
  (the camera's whole-office fit), scaling from its top-left; the hero text scrolls away normally. It is held on T
  for u 1 … 1.12 while it cross-fades into the story's light office, which sits exactly under it, so there is never a
  double office. After that the hero drawing is hidden and its animation loop paused; scrolling back reverses it all.
  The hero's mesh background is clipped in `.hero__bg`, so only the drawing leaves the hero (hero z-index 2).
- **Dissect** (`scene.js liveStages`): the story opens on the complete office. Over p 0.035 … 0.088 the layers lift
  apart and fade (cabling 140px, AV 110, security 90, network 60, perimeter 30, in scene units), then each stage's
  layer drops back into place as its window plays; by the last step the office is whole again.
- Measured at 1440×900 and 375×812: the drawing lands on the story office to the pixel (504,191 · 856w;
  −56,135 · 487w on the phone), no sideways scroll. Reduced motion: no travel, no dissect (complete, still).
- Undo point: tag `checkpoint/pre-handoff`.

### 10.3 Continuous dusk-to-light handoff, no zoom, dramatic dissect (2026-11-18)

- **No zoom:** the camera shows one fixed view (`scene.js VIEW`: the whole office plus 240 units of headroom for
  the lifted layers). Steps are told by the step text, the live layer and the close-up loupes. The stage framings,
  the glide and `cameraAt` were removed.
- **Continuous handoff:** the story frame starts in the hero's dusk (`--dusk` 1, set by `travel()`), the hero's
  lower 32% settles into plain dusk, so there is no seam. "Your office is one system" rises in light text as the
  drawing lands; over u 1 … 1.2 the drawing cross-fades into the light office while the frame's background, text and
  dots blend from dusk to paper (`--bg`, `--fg`, `--fg-muted` colour-mixed on `--dusk`).
- **Dissect:** layers lift 260 / 210 / 170 / 120 / 50 scene px (cabling, AV, security, network, perimeter), highest
  first (staggered 0.006 of p), fully visible while rising, then dim to a 0.3 ghost in their lifted spot; each drops
  back over the first half of its step and returns to full strength. Staff and operator follow (`crew`).
- Undo point: tag `checkpoint/pre-continuous`.

### 10.4 One pinned screen for the hero and the story (2026-11-18)

- The hero now lives inside the story section (`<SystemSection>` slot) and is the first screen of its pinned frame
  (frame sticky at top 0, 100svh; the story's picture and text sit in `.sys__stage`, below the header). Nothing
  scrolls past anything: the track adds a 110svh hero phase (`.sys__hero-run` measures it) before the story.
- Overall progress P splits into the hero phase q and the story p (`scene.js splitProgress`). `heroPhaseAt(q)`:
  hero text fades and rises (q 0.25 … 0.6) while "Your office is one system" fades in (0.18 … 0.5), overlapping so
  there is always text on screen; the drawing glides from its hero spot to the story office (0.1 … 0.8); the dusk
  background fades to paper (0.35 … 0.85); only then the dark office cross-fades into the light one (0.82 … 1).
- Layers inside the frame: hero background 0, story stage 1, hero text and drawing 2. The hero CTA reveal (header
  button, WhatsApp) is set by scene-client.js as the hero text fades; the scroll cue jumps to the story's opening.
- Reduced motion / no JS: the hero is a normal first section, then the static story.
- Undo point: tag `checkpoint/pre-single-screen`.
