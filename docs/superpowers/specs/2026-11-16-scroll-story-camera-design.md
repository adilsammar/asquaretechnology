# Scroll story: one pinned frame, a camera that glides (design)

Status: approved 2026-11-16. Scope: the home page "Your office is one system" section (`SystemSection.astro`,
`scene-client.js`, camera data in `scene.js`). Size: a small change (one section), short design.

## Why

The current story splits the screen: on desktop a scene beside a column of step text, on mobile a pinned scene
above text scrolling beneath it. The user finds the split "very bad design". They want one experience on every
screen size: as you scroll, the picture moves and the step text appears and disappears with it.

## Goals / non-goals / anti-goals

- **Goals:** one pinned, full-frame stage on all sizes. A camera that moves in to the part each step is about and
  holds there while that step's story plays. Step text in a caption card over the picture that cross-fades with the
  camera. Details become readable on phones.
- **Non-goals:** changing the story, timings, people, car or step copy; the hero loop.
- **Anti-goals:** constant motion while reading; seasick zooms; a scroll-jacked page (native scrolling only); text
  that is hard to read over the drawing; blurry zoomed drawing at rest.

## Approaches (picked: 1)

1. **Glide between steps (picked).** Camera holds on each area during its step and glides to the next area across the
   step boundary, scroll-linked, reversible. Calm, readable, reuses the existing scroll smoothing.
2. Snap on step change: a fixed-time 0.8 s move when the step changes. Most cinematic, but detached from the finger
   on reverse scroll or flicks.
3. Follow continuously: camera tracks the car / visitor. Most alive, but constant motion while reading and heaviest
   on phones.

## Design

- **Frame.** The section pins under the header (`top: var(--hdr-h)`, height `100svh - --hdr-h`). Inside: the scene
  layer (the existing scroll `OfficeScene`, edge to edge, paper background) and the caption layer. The section's
  height sets the scroll length, about 70svh per step plus the intro and outro; `p` (0–1) and the stage windows
  (`STARTS`) are unchanged, so the story's pacing and journey mapping stay as they are.
- **Camera.** A list of framings in scene viewBox coordinates, one per step plus "whole office":
  intro and end = the whole office and site; cabling = the ceiling trays across the office; network = the comms room
  rack and the bench; perimeter = road, barrier and car park; cameras & access = the entrance, reader, counting
  line and reception video wall; AV = the meeting room; out = the reception exit reader and the car park.
  For each step the camera holds its framing for most of the window and glides across a short zone either side of
  the boundary (about 0.05 of `p`), eased (smoothstep); before the first step it eases in from the whole office, and
  after the drive out it eases back out. Driven by the existing smoothed `p` (`approach` / `scrollRate`), so flicks
  catch up and scrolling back reverses exactly.
- **Fit.** Each framing is fitted into the part of the frame the caption leaves clear: desktop, the right ~62% of
  the frame (card on the left); phones and narrow tablets, the top ~58% (card at the bottom). Wider-than-needed
  framings are padded, never cropped through their subject.
- **Rendering.** One `transform: translate() scale()` on the scene layer, written per frame only while it changes.
  `will-change: transform` is on while moving and removed shortly after it settles, so the browser redraws the
  zoomed drawing sharp at rest. Max zoom about 3x.
- **Captions.** One card per step (number, title, text, links), stacked in the same place, plus an intro card
  ("Your office is one system" + paragraph) over the whole office. The active card fades and rises in (opacity +
  translate) at the glide's midpoint; the outgoing one fades out. A row of six step dots shows progress; each dot is a
  button that scrolls to that step's hold. Card: white, soft shadow, radius 20, max ~26rem wide on desktop; full
  width minus gutters on phones. Accent rule only on the live step.
- **On-picture labels.** The "In +1 / Out +1", "Entry recorded" and "Exit recorded" pills stay pinned to their scene
  points (they move with the camera). The cable-tag callouts are dropped: the caption card replaces them.
- **Accessibility.** All step text stays in the DOM and readable by screen readers in order; inactive cards are hidden
  visually only. Dots have labels. Keyboard focus moving into a card's links scrolls that step into its hold.
- **Reduced motion and no JS.** No pinning or camera: the whole office (final frame) and the six steps as a plain list
  (desktop), and the existing per-step stills (phones).
- **Removed.** The desktop side column layout and the mobile "pinned scene above scrolling text" code.

## Revision 2026-11-17

Cards replaced by plain text over a soft paper fade; no scrolling inside; the clear area is the frame minus the
measured text column (left) or band (bottom). See `docs/site/SYSTEM-ANIMATION.md` §10.1.

## Left to the builder

Exact framing rectangles (tuned by eye in the browser at 1440x900, 768x1024 and 375x812), glide zone width, card
typography, scroll length per step, and the dot styling, within the rules above. Tests: framing math (fit inside
the clear area, holds and glides at the right `p`, monotonic and reversible), the a11y list order, and the built
section still within its size budget.
