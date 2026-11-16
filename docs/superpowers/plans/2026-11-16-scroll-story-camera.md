# Scroll Story Camera Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the split scene/text layout of the home page "Your office is one system" section with one pinned frame on every screen size: a camera that glides to each step's area and caption cards that cross-fade over the picture.

**Architecture:** Pure camera math lives in `src/lib/scene.js` (framings in scene viewBox px, `cameraAt(p)`, `fitCamera()`), unit-tested with `node:test`. `SystemSection.astro` renders the pinned frame (scene layer + caption cards + dots) and the static fallback. `scene-client.js` turns the existing smoothed `p` into the scene-layer transform, the active card and dot.

**Tech Stack:** Astro 6 (static), plain scoped CSS with tokens, vanilla JS, `node:test` (`npm run build && npm test`).

**Spec:** `docs/superpowers/specs/2026-11-16-scroll-story-camera-design.md`

## Global Constraints

- Tokens only for colours (no hex, no `black` in components); animate only transform, opacity, stroke-dashoffset, offset-distance.
- `p` (0–1), `STAGES`, `STARTS = [0.10, 0.25, 0.40, 0.55, 0.70, 0.85, 1]`, the journey mapping and the story timings stay unchanged.
- Native scrolling only (no scroll-jacking); pace from the existing `approach()` / `scrollRate()` smoothing.
- Glide zone about 0.05 of `p` centred on each boundary (`G = 0.025` each side); max zoom about 3x the whole-office fit.
- Clear area for the subject: desktop the right ~62% of the frame (card on the left); phones and narrow tablets (≤ 768px wide, and not landscape-short) the top ~58% (card at the bottom).
- Reduced motion or no JS: no pinning, no camera; whole office (final frame) plus the six steps as a list on desktop, the existing per-step stills on phones.
- No step numbers on cards (numbers are reserved for the 5-step process); progress shown by six dots.
- Commit messages never carry a `Co-Authored-By` trailer.
- Revert point: tag `checkpoint/pre-scroll-camera`.

## Review Focus

- Resize or rotate mid-section: the camera must refit to the new frame at once (no stale transform) and the card layout switch with it.
- Reload or jump (anchor, dot click, fast flick) into the middle of the section: lands on the right step's framing and card, no replay of earlier steps.
- Short landscape phones (e.g. 812x375): the card must not cover the subject; use the desktop left-card layout when the frame is under 500px tall.
- Keyboard: tabbing into a card's links (or a dot) brings that step into its hold, and focus is never on an invisible card.
- Reduced motion switched on mid-visit: the section returns to the static layout with no leftover transform or hidden cards.

---

### Task 1: Camera math

**Files:**
- Modify: `src/lib/scene.js` (add after `journeySegment`)
- Test: `tests/camera.test.mjs` (create)

**Interfaces:**
- Produces: `export const VB = [-100, 40, 1016, 712]` (move from `OfficeScene.astro`, which then imports it); `export const FRAMES: Record<'whole'|'cabling'|'network'|'perimeter'|'security'|'av'|'out', {x,y,w,h}>` in viewBox px; `export const CAM = { glide: 0.025, maxZoom: 3 }`; `export function cameraAt(p: number): {x,y,w,h}`; `export function fitCamera(rect, frame: {w,h}, clear: {x,y,w,h}): { s, tx, ty }` mapping viewBox point (vx, vy) to frame px as `(tx + (vx - VB[0]) * s, ty + (vy - VB[1]) * s)`; `export function clearArea(frame: {w,h}): {x,y,w,h}`.

- [ ] **Step 1: Write the failing tests** in `tests/camera.test.mjs`:
  - `cameraAt holds whole office before the story and at the end`: `cameraAt(0)` and `cameraAt(1)` deep-equal `FRAMES.whole`.
  - `cameraAt holds each stage's framing mid-window`: for each `i`, `cameraAt(STARTS[i] + 0.075)` deep-equals `FRAMES[STAGES[i]]` (within 1e-9).
  - `cameraAt is continuous`: stepping `p` by 0.0005 over [0, 1], no centre or size change exceeds 2% of `VB[2]` per step.
  - `cameraAt glides only near boundaries`: for each `i`, `cameraAt(STARTS[i] + CAM.glide + 0.001)` equals the stage framing and `cameraAt(STARTS[i] - CAM.glide - 0.001)` equals the previous one (`whole` before stage 0).
  - `fitCamera places the framing inside the clear area`: for frames 1440x828, 768x947, 375x735 and 812x298 with `clearArea(frame)`, every `FRAMES` rect's corners map inside the clear area (±0.5 px) and the rect is centred in it on its constrained axis; `s <= CAM.maxZoom * fitCamera(FRAMES.whole, frame, clearArea(frame)).s + 1e-9`.
  - `clearArea`: 1440x828 → `{x: 1440*0.38, y: 0, w: 1440*0.62, h: 828}`; 375x735 → `{x: 0, y: 0, w: 375, h: 735*0.58}`; 812x298 (short landscape) → the left-card form.
  - `FRAMES lie within the viewBox`: every rect inside `VB`.
- [ ] **Step 2: Run** `npm test` (test file only needs `src/lib/scene.js`) — expected FAIL: `cameraAt` is not exported.
- [ ] **Step 3: Implement** in `src/lib/scene.js`. `cameraAt`: hold keys `[STARTS[i] + G, STARTS[i+1] - G]` per stage, `whole` below `STARTS[0] - G` and from `1` (the last glide runs over `[1 - 2G, 1]`, back to `whole`); between keys, centre lerps and width/height interpolate geometrically, both with smoothstep. `fitCamera`: `s = min(clear.w / rect.w, clear.h / rect.h)` capped at `CAM.maxZoom` × the whole-office fit, then centred in `clear`. `clearArea`: left-card form when `frame.w > 768 || frame.h < 500`. Seed `FRAMES` from the scene projection (`P(x,y,z) = [410 + (x−y)·34.64, 196 + (x+y)·20 − z·40]`): whole = `VB`; cabling = the office floor and ceiling trays; network = the comms room and rack (floor x 0–3.4, y 0–3.4) plus the bench; perimeter = road and car park (x −0.7–12.4, y 10–14.3); security = entrance, reader, counting line and reception video wall (x −0.6–13, y 7–10.6); av = meeting room (x 10–14, y 0–3.8); out = exit reader and car park (x −0.7–12.4, y 8–14.3). Exact rects are tuned in Task 4.
- [ ] **Step 4: Run** `npm test` — expected PASS (all existing tests too).
- [ ] **Step 5: Commit** `feat: camera framings and fit math for the scroll story`.

### Task 2: Pinned frame markup and static fallback

**Files:**
- Modify: `src/components/SystemSection.astro` (markup and styles), `src/components/OfficeScene.astro` (import `VB` from `scene.js`)
- Test: `tests/scene.test.mjs` (`built home: …` test)

**Interfaces:**
- Consumes: `VB` from Task 1.
- Produces (DOM contract for Task 3): `section.sys` > `.sys__frame` (pinned) containing `.sys__cam` (scene layer: the scroll `OfficeScene` at 1016x712 CSS px, `transform-origin: 0 0`, plus the three `.sys__count` pills positioned in % of the scene, each counter-scaled by `--cam-s`), `.sys__caps` with `.cap[data-i="-1"]` (intro: the h2 "Your office is one system" + paragraph) and six `.cap[data-i="0..5"]` (h3 title, text, links — copy unchanged), and `.sys__dots` with six `button.sys__dot[data-i][aria-label="Step N: <title>"]`. The per-step stills stay, inside each step card's static form, for the phone fallback.

- [ ] **Step 1: Update the built-home test**: still six step cards (match `class="cap"` with `data-i="0".."5"`, in order) plus the intro card first; six `.sys__dot` buttons with `aria-label`; no `sys__tag`; the step-6 copy and links assertions unchanged; six stills, two `role="img"` scenes and the ≤ 90 KB scroll-scene budget unchanged.
- [ ] **Step 2: Run** `npm run build && npm test` — expected FAIL on the new markup assertions.
- [ ] **Step 3: Rewrite the markup and CSS.** Pinned layout only under `html.js` and `(prefers-reduced-motion: no-preference)`: section height about `100svh + 6 × 70svh + 60svh`, `.sys__frame` sticky at `top: var(--hdr-h)`, height `calc(100svh - var(--hdr-h))`, `overflow: hidden`, paper background. Cards stacked in one place: left, vertically centred, max 26rem on the left-card form; bottom, full width minus gutters, on the bottom-card form (same breakpoint rule as `clearArea`); white, `--radius-panel`, soft shadow; inactive cards `opacity: 0; visibility: hidden` with a 0.35 s opacity + 10px rise transition; accent rule (`--grad-line`) on the active card only. Dots under the card. Static fallback (otherwise): whole office then the steps as a plain list (desktop); stills per step, scene hidden (≤ 768px). Remove the old side-column, cable-tag and "pinned scene above scrolling text" rules.
- [ ] **Step 4: Run** `npm run build && npm test` — expected PASS.
- [ ] **Step 5: Commit** `feat: one pinned frame with caption cards for the scroll story`.

### Task 3: Drive camera, cards and dots from p

**Files:**
- Modify: `src/scripts/scene-client.js` (the scroll-scene block)
- Test: covered by Task 1 math; browser check in Task 4

**Interfaces:**
- Consumes: `cameraAt`, `fitCamera`, `clearArea`, `CAM`, `STARTS`, `activeStage` (scene.js); the DOM contract from Task 2.

- [ ] **Step 1: Replace the target calculation** with the single formula for all sizes: `p = clamp((−rect.top) / (rect.height − innerHeight))` of `section.sys`; delete `narrowTarget` and the `wide` branch.
- [ ] **Step 2: Render the camera** in `render(p)`: frame size from `.sys__frame` (cached, refreshed on `resize` and on `matchMedia` change, which also forces a re-render), `{s, tx, ty} = fitCamera(cameraAt(p), frame, clearArea(frame))`; write `transform: translate(tx px, ty px) scale(s)` and `--cam-s: s` on `.sys__cam` only when changed (rounded to 0.01 px / 0.0001). Set `will-change: transform` while it changes; remove it 150 ms after the last change so the zoomed drawing redraws sharp.
- [ ] **Step 3: Cards and dots:** active card = `activeStage(p)` (−1 = intro); toggle `.is-on` on that card and its dot (`aria-current="step"`); inactive cards get `inert`. Keep the existing counter pills logic (`journeyLabels`).
- [ ] **Step 4: Dots and focus:** a dot click scrolls (smooth) to the section offset for `p = STARTS[i] + 0.075`; `focusin` inside a card (or on a dot) scrolls the same way for that step.
- [ ] **Step 5: Reduced motion / reset:** `reset()` clears the transform, `--cam-s`, `will-change`, `inert` and `.is-on`; reduced motion switched on mid-visit calls it (existing `still` listener).
- [ ] **Step 6: Run** `npm run build && npm test` — expected PASS.
- [ ] **Step 7: Commit** `feat: scroll-linked camera glide, captions and step dots`.

### Task 4: Tune in the browser and document

**Files:**
- Modify: `src/lib/scene.js` (`FRAMES` values only), `docs/site/SYSTEM-ANIMATION.md` (new §10, as built)

- [ ] **Step 1: Preview** (`.claude/launch.json` "site", `astro preview` on 4329) at 1440x900, 768x1024, 375x812 and 812x375. At each step's hold, check the subject is fully visible, readable and clear of the card; the car, visitor and pills stay in frame during their step; glides feel calm in both directions; a fast flick and a reload mid-section land on the right step.
- [ ] **Step 2: Adjust `FRAMES`** until all four sizes pass; rerun `npm test` (Task 1 tests must still pass).
- [ ] **Step 3: Check frame time** with a performance trace while scrolling through one glide at 375x812: no long frames from the transform (target ≥ 50 fps); stop the preview server afterwards.
- [ ] **Step 4: Write §10** in `docs/site/SYSTEM-ANIMATION.md`: framings, glide rule, clear areas, fallback, what was removed.
- [ ] **Step 5: Commit** `docs: scroll story camera as built; tune framings`.
