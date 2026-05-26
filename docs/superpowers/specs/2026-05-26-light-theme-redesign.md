# Asquare Technologies — Light Theme Redesign Spec
**Date:** 2026-05-26  
**Status:** Approved  
**Scope:** Full visual redesign of the existing React/Tailwind/Framer Motion SPA — replacing the dark "Command Center" theme with a light, professional, editorial design suitable for a general public audience.

---

## 1. Design Direction

**Style:** Editorial & Bold (Direction C)  
**Audience:** General public — homeowners, SMBs, and enterprise clients in the UAE  
**Tone:** Confident, trustworthy, clean — like a premium professional services firm  
**Reference feel:** Structured like a consulting firm, not a startup or a dark-mode tech tool

---

## 2. Visual Identity

### Color Palette

| Token | Value | Usage |
|---|---|---|
| `--white` | `#FFFFFF` | Primary background |
| `--off` | `#F8F9FE` | Alternate section backgrounds |
| `--border` | `#E8EAF0` | Card borders, dividers |
| `--muted` | `#F0F2FA` | Subtle fills, tag backgrounds |
| `--text` | `#111111` | Primary headings and body text |
| `--sub` | `#4B5563` | Secondary/descriptive text |
| `--light` | `#9CA3AF` | Labels, placeholders, metadata |
| `--blue` | `#2563EB` | Primary accent — CTAs, icons, highlights |
| `--blue-lt` | `#EFF6FF` | Icon tile backgrounds, tag fills |
| `--blue-md` | `#DBEAFE` | Borders on hover, subtle fills |
| `--blue-dk` | `#1D4ED8` | Hover state for buttons |
| `--navy` | `#0F172A` | Footer background only |

### Typography

| Role | Font | Weight | Notes |
|---|---|---|---|
| Display / Headings | `Manrope` | 700–800 | Letter-spacing: -1px to -1.5px |
| Body / Descriptions | `DM Sans` | 400–500 | Line-height: 1.6–1.7 |
| Labels / Tags / Eyebrows | `DM Sans` | 600–700 | Uppercase, letter-spacing: 1–2px |

Google Fonts URL:
```
https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap
```

Remove from `index.html`: `Chakra Petch`, `JetBrains Mono`

### Spacing & Shape

- Border radius: `8px` (inputs), `10px` (small cards), `12px` (service cards), `16px` (large panels)
- Card borders: `1.5px solid var(--border)`, upgrade to `var(--blue-md)` on hover
- Section padding: `88px 0` vertical, `max-width: 1200px` centered with `48px` side padding
- Button shadow: `0 4px 14px rgba(37, 99, 235, 0.3)` for primary buttons

---

## 3. Component-by-Component Spec

### 3.1 Navbar

- **Background:** `rgba(255,255,255,0.92)` with `backdrop-filter: blur(16px)` — frosted glass effect
- **Border:** `1px solid var(--border)` at the bottom, appears on scroll
- **Logo:** Blue square logo mark (`#2563EB` fill, rounded 7px) + "Asquare Technologies" in Manrope 800 + small "IT · Security · Networking" sub-label
- **Nav links:** `DM Sans` 14px, color `var(--sub)`, hover `var(--blue)` with underline transition
- **Right side:** Phone number as ghost text + "Get In Touch" solid blue pill button
- **Mobile:** Hamburger drawer with stacked nav links, same frosted glass overlay
- **Animation:** Slide down from top on mount (Framer Motion)

### 3.2 Hero Section

- **Background:** Pure white (`#FFFFFF`) with a subtle coordinate grid (`rgba(37,99,235,0.04)` lines, 44px spacing)
- **Layout:** CSS Grid `1fr 480px`, aligned center, min-height `88vh`
- **Left column:**
  - Eyebrow pill badge: blue fill `#EFF6FF`, border `#DBEAFE`, pulsing dot + "Infrastructure Online — Dubai, UAE"
  - Headline: Manrope 800, ~56px, `-1.5px` letter-spacing, black with blue `<em>` span: "Your infrastructure. *Built to last.*"
  - Subheadline: DM Sans 17px, `var(--sub)`, max 480px
  - Two CTA buttons: Primary (blue fill + shadow) + Secondary (white, border `var(--border)`)
  - Stats row: Three stats separated by `1px` dividers — `99.9% Uptime`, `200+ Projects`, `24/7 Support`
- **Right column:**
  - White card with rounded 16px corners, `1.5px solid var(--border)` border, soft blue box-shadow
  - Card header bar: off-white background, "LIVE NETWORK TOPOLOGY" label + green "All systems online" badge
  - Animated SVG network topology — same 16-node structure as before, **re-skinned to light**:
    - Background: light grid pattern (`rgba(37,99,235,0.06)`)
    - Edge lines: `rgba(37,99,235,0.18)`, dashed
    - Node fills: `#EFF6FF` (light blue) with `#2563EB` stroke and inner dot
    - Animated data packets: small circles travelling along edges in blue/green/purple
  - Two floating info badges (absolute positioned): "Active Nodes: 16" + "Data Flow: LIVE ●"
- **Animation:** Left column staggers in (Framer Motion), right card scales in with float animation

### 3.3 Services Section

- **Background:** `var(--off)` (#F8F9FE)
- **Section eyebrow:** Blue line + "WHAT WE OFFER" uppercase label
- **Title:** "Services & *Solutions*" (em = blue)
- **Layout:** 4-column CSS grid, 16px gap, responsive to 2-col on tablet, 1-col on mobile
- **Service cards (8 total):**
  - White background, `1.5px solid var(--border)`, 12px radius
  - Top border reveal on hover: 3px blue line (`scaleX` from 0→1, 0.3s ease)
  - Hover: border → `var(--blue-md)`, box-shadow `0 8px 32px rgba(37,99,235,0.10)`, translateY(-2px)
  - Icon tile: 44×44px, `border-radius: 10px`, `background: var(--blue-lt)`, Lucide icon in `var(--blue)`
  - Title: Manrope 700, 14px, `var(--text)`
  - Description: DM Sans 13px, `var(--sub)`, 1.55 line-height
- **Services:** Computer Networking, IT Consulting, Home Networking, Network Support, Telecommunications, Backup & Recovery, CCTV Surveillance, Smart Access Control
- **Animation:** Cards stagger in with `useInView` scroll trigger (Framer Motion)

### 3.4 Security Infrastructure Section

- **Background:** White
- **Layout:** Two-column grid `1fr 1fr`, 64px gap, center-aligned
- **Left column:** Section label + title + subtext + 4 feature rows
  - Feature rows: white card, `1.5px border`, 12px radius, icon tile (blue) + title (Manrope 700) + description
  - Features: IP CCTV, Remote Monitoring, Smart Locks, Biometric Access (AI Detection moved to card tag)
- **Right column — Security Control Center panel:**
  - White card, `1.5px border`, 16px radius, soft blue shadow
  - Orbit diagram: concentric rings (solid, dashed, solid) centered shield icon
  - 5 orbit nodes (camera, lock, eye, CPU, wifi) positioned around the rings
  - Dashed ring animates with CSS `spin` keyframe (20s)
  - Metrics row below: 3 stats — `4K Resolution`, `99.9% Uptime`, `<30s Alert Time`
- **Animation:** Left stagger in, right panel scale in on scroll

### 3.5 Why Choose Us Section

- **Background:** `var(--off)`
- **Layout:** 3-column grid, 24px gap
- **5 pillar cards + 1 CTA card (6 total):**
  - Large number (01–05) in `var(--blue-md)` Manrope 800 48px as watermark
  - Title: Manrope 700, 16px
  - Description: DM Sans 14px, `var(--sub)`
  - 2 check points with blue checkmark icons
  - Card 6 (position 6): Solid blue background `var(--blue)`, white text, "Contact Us →" white button inside — acts as inline CTA
- **Animation:** Stagger in on scroll

### 3.6 About Section

- **Background:** White
- **Layout:** Two-column grid `1fr 1fr`, 64px gap
- **Left column:**
  - Section label + "Simplifying Technology. *Securing the Future.*"
  - Two paragraphs of body text
  - Block quote: `3px solid var(--blue)` left border, Manrope italic 17px
  - "Start a Project →" blue CTA button
- **Right column:**
  - 2×2 metric card grid: `200+ Projects`, `12+ Years`, `500+ Clients`, `24/7 Monitoring`
  - Certified Partners strip: tag pills for Cisco, Ubiquiti, Hikvision, Dahua, Mikrotik, Axis, Honeywell, Suprema
- **Animation:** Both columns fade + slide in on scroll

### 3.7 Contact Section

- **Background:** `var(--off)`
- **Layout:** Two-column grid `1fr 1.5fr`, 64px gap
- **Left column — contact info cards (4 items):**
  - Phone: `+971 588 832 782` → `tel:` link
  - Instagram: `@asquare.technologies` → Instagram URL
  - Website: `asquaretechnologies.ae` → external link
  - Location: `Dubai, UAE` (non-linked)
  - Each: white card, `1.5px border`, blue icon tile, label + value
- **Right column — contact form:**
  - White card, `1.5px border`, 16px radius, 32px padding
  - Fields: Full Name + Email (side by side), Subject, Message (textarea, 4 rows)
  - Field style: `var(--off)` background, `1.5px border`, focus → `var(--blue)` border + white bg
  - Submit: Full-width blue button, "Send Message →", Manrope 700
  - Success state: animated green checkmark card replacing the form
- **Animation:** Info cards slide in from left, form fades in from right

### 3.8 Footer

- **Background:** `#0F172A` (dark navy — contrasting anchor)
- **Layout:** 4-column grid: Brand (1.5fr) + 3 link columns (1fr each)
- **Brand column:** Logo + description + 3 social icon buttons (Instagram, Globe, Phone)
- **Link columns:** Services, Security, Company — each with `h4` uppercase label + anchor links
- **Bottom bar:** "All Systems Operational" green dot + copyright + "Dubai, UAE"
- **Separator:** `1px solid rgba(255,255,255,0.08)`

---

## 4. CSS Architecture Changes

### Tailwind Config Updates
- Remove dark color tokens (`navy-*`, `electric-*`, `ice-*`)
- Add light theme tokens as CSS custom properties in `index.css`
- Keep `font-display` (change to Manrope) and `font-body` (DM Sans)
- Remove `font-mono-custom` (JetBrains Mono not needed in light theme)
- Keep animation utilities (`float`, `blink`, `pulseDot`)
- Remove: `glass`, `glass-light`, `glow-electric`, `glow-text`, `scan-overlay`, `border-electric`, `corner-bracket`
- Add: `section-alt` utility for `var(--off)` background sections

### Global CSS (`index.css`)
- Body background: `#FFFFFF`
- Body color: `#111111`
- Body font: `DM Sans`
- Define CSS custom properties for all color tokens (enables consistent theming)
- Remove scan-line overlay, dark glassmorphism utilities

---

## 5. Animation & Motion

All animations preserved from existing implementation, adjusted for light theme:

| Element | Animation | Details |
|---|---|---|
| Navbar | Slide down on mount | `y: -80 → 0`, 0.6s |
| Hero left col | Stagger reveal | Eyebrow → H1 → Sub → Buttons → Stats, 0.15s delays |
| Hero right card | Scale + fade | `scale: 0.9 → 1`, 1s ease |
| Floating badges | Perpetual float | `translateY` 0 ↔ -8px, alternating direction |
| Network topology | Live SVG animation | `<animateMotion>` packets, re-skinned colors |
| Service cards | Scroll stagger | `useInView`, 0.07s per card |
| Security diagram | Orbit spin | CSS `spin` keyframe, 20s linear |
| All sections | Scroll reveal | Framer Motion `useInView`, `once: true` |
| Contact form | Submit transition | Loading spinner → success state |
| Scroll-to-top | FAB appear/disappear | Framer Motion `AnimatePresence` |

---

## 6. Files to Modify

All 10 existing component files require updates. No new files needed.

| File | Change scope |
|---|---|
| `index.html` | Update Google Fonts URL (remove Chakra Petch/JetBrains Mono, add Manrope) |
| `tailwind.config.js` | Replace dark color palette with light theme tokens |
| `src/index.css` | Replace all dark utilities with light theme utilities + CSS vars |
| `src/components/Navbar.jsx` | Light glassmorphic nav, blue logo mark, updated colors |
| `src/components/HeroSection.jsx` | Light grid bg, re-colored copy, white network card wrapper |
| `src/components/NetworkTopology.jsx` | Re-skin: light edge colors, blue-on-white nodes, light packets |
| `src/components/ServicesSection.jsx` | White cards, blue icons, hover top-border effect |
| `src/components/SecuritySection.jsx` | Feature list cards + orbit diagram, all light colors |
| `src/components/WhyUsSection.jsx` | Numbered cards + inline CTA card, light palette |
| `src/components/AboutSection.jsx` | Two-col layout with metrics + partner brands |
| `src/components/ContactSection.jsx` | White contact cards + form, light field styles |
| `src/components/Footer.jsx` | Navy footer (dark) — color values stay similar |
| `src/components/ScrollToTop.jsx` | White background, blue arrow |

---

## 7. Out of Scope

- Content changes (copy stays the same as current)
- Adding new sections or pages
- Backend/form submission (form shows success state only)
- SEO meta tags beyond existing
- New imagery or photography assets
