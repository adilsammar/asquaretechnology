# "Your office is one system": signature animation plan

**Status: draft. Needs the user's choice of build approach (§3).**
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
