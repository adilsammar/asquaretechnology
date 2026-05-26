# Light Theme Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the dark "Command Center" theme with a light, editorial, professional design using Royal Blue (#2563EB), Manrope headings, DM Sans body text, and white/off-white backgrounds across all sections.

**Architecture:** Pure visual redesign — no logic changes. All 13 files are modified in place; no new files are created. CSS custom properties defined in `index.css` are the single source of truth for all color tokens, consumed via inline styles and Tailwind throughout components. The network topology animation is preserved and re-skinned.

**Tech Stack:** React 18, Vite, Tailwind CSS v3, Framer Motion, Lucide React

**Spec:** `docs/superpowers/specs/2026-05-26-light-theme-redesign.md`

---

## File Map

| File | Change |
|---|---|
| `index.html` | Swap Google Fonts — remove Chakra Petch + JetBrains Mono, add Manrope |
| `tailwind.config.js` | Replace dark token extensions with light font/animation tokens |
| `src/index.css` | Rewrite: CSS custom properties + light utility classes |
| `src/components/Navbar.jsx` | Full rewrite: frosted white nav, blue logo mark, phone in nav |
| `src/components/NetworkTopology.jsx` | Re-skin: blue-on-white nodes, light edges, light packets |
| `src/components/HeroSection.jsx` | Full rewrite: white bg, light grid, white topology card |
| `src/components/ServicesSection.jsx` | Full rewrite: white cards, blue icons, hover top-border |
| `src/components/SecuritySection.jsx` | Full rewrite: feature rows + orbit diagram, light palette |
| `src/components/WhyUsSection.jsx` | Full rewrite: numbered cards + inline blue CTA tile |
| `src/components/AboutSection.jsx` | Full rewrite: two-col, metrics grid, partners strip |
| `src/components/ContactSection.jsx` | Full rewrite: white info cards + light-styled form |
| `src/components/Footer.jsx` | Update: navy base stays, clean up dark-theme remnants |
| `src/components/ScrollToTop.jsx` | Update: white bg, blue arrow, light border |

---

## Task 1: Update Google Fonts & Tailwind Config

**Files:**
- Modify: `index.html`
- Modify: `tailwind.config.js`

- [ ] **Step 1: Update `index.html` fonts**

Replace the existing `<link>` tags for Google Fonts with:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Asquare Technologies — IT Infrastructure & Smart Security</title>
    <meta name="description" content="Modern networking, surveillance, remote monitoring, and enterprise IT solutions designed for secure and scalable environments." />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap" rel="stylesheet" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

- [ ] **Step 2: Rewrite `tailwind.config.js`**

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Manrope', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      animation: {
        'float': 'float 5s ease-in-out infinite',
        'float-delayed': 'float 5s ease-in-out infinite 1.5s',
        'blink': 'blink 2s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.3' },
        },
      },
    },
  },
  plugins: [],
}
```

- [ ] **Step 3: Verify build passes**

```bash
cd /Users/AmmarAdil/Personal/asquaretechnologies.ae && npm run build
```

Expected output ends with: `✓ built in` — no errors.

- [ ] **Step 4: Commit**

```bash
git init && git add index.html tailwind.config.js && git commit -m "feat: update fonts to Manrope + DM Sans, clean tailwind config"
```

---

## Task 2: Rewrite Global CSS

**Files:**
- Modify: `src/index.css`

- [ ] **Step 1: Fully replace `src/index.css`**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* ── CSS Custom Properties ── */
:root {
  --white:   #FFFFFF;
  --off:     #F8F9FE;
  --border:  #E8EAF0;
  --muted:   #F0F2FA;
  --text:    #111111;
  --sub:     #4B5563;
  --light:   #9CA3AF;
  --blue:    #2563EB;
  --blue-lt: #EFF6FF;
  --blue-md: #DBEAFE;
  --blue-dk: #1D4ED8;
  --navy:    #0F172A;
}

@layer base {
  *, *::before, *::after { box-sizing: border-box; }

  html { scroll-behavior: smooth; }

  body {
    margin: 0;
    padding: 0;
    background-color: var(--white);
    color: var(--text);
    font-family: 'DM Sans', sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    overflow-x: hidden;
  }

  #root {
    width: 100%;
    min-height: 100vh;
  }
}

@layer utilities {
  /* Typography */
  .font-display { font-family: 'Manrope', sans-serif; }
  .font-body    { font-family: 'DM Sans', sans-serif; }

  /* Section backgrounds */
  .section-white { background-color: var(--white); }
  .section-alt   { background-color: var(--off); }

  /* Subtle grid overlay for hero */
  .bg-hero-grid {
    background-image:
      linear-gradient(rgba(37, 99, 235, 0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(37, 99, 235, 0.04) 1px, transparent 1px);
    background-size: 44px 44px;
  }

  /* Dot grid for secondary sections */
  .bg-dot-grid {
    background-image: radial-gradient(circle, rgba(37, 99, 235, 0.07) 1px, transparent 1px);
    background-size: 28px 28px;
  }

  /* Status pulsing dot */
  .status-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--blue);
    animation: pulseDot 2s ease-in-out infinite;
    display: inline-block;
    flex-shrink: 0;
  }

  .status-dot-green {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #22C55E;
    animation: pulseDot 2s ease-in-out infinite;
    display: inline-block;
    flex-shrink: 0;
  }

  @keyframes pulseDot {
    0%, 100% { opacity: 1; transform: scale(1); }
    50%       { opacity: 0.4; transform: scale(0.85); }
  }

  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50%       { transform: translateY(-8px); }
  }

  @keyframes blink {
    0%, 100% { opacity: 1; }
    50%       { opacity: 0.3; }
  }

  /* Card hover elevation */
  .card-hover {
    transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
  }
  .card-hover:hover {
    border-color: var(--blue-md) !important;
    box-shadow: 0 8px 32px rgba(37, 99, 235, 0.10);
    transform: translateY(-2px);
  }

  /* Primary button */
  .btn-primary {
    background: var(--blue);
    color: white;
    font-family: 'Manrope', sans-serif;
    font-weight: 700;
    border-radius: 9px;
    box-shadow: 0 4px 14px rgba(37, 99, 235, 0.30);
    transition: background 0.2s ease, box-shadow 0.2s ease;
    cursor: pointer;
  }
  .btn-primary:hover {
    background: var(--blue-dk);
    box-shadow: 0 6px 20px rgba(37, 99, 235, 0.40);
  }

  /* Secondary button */
  .btn-secondary {
    background: white;
    color: var(--text);
    font-family: 'Manrope', sans-serif;
    font-weight: 600;
    border-radius: 9px;
    border: 1.5px solid var(--border);
    transition: border-color 0.2s ease, color 0.2s ease;
    cursor: pointer;
  }
  .btn-secondary:hover {
    border-color: var(--blue-md);
    color: var(--blue);
  }

  /* Section label (blue line + uppercase text) */
  .section-label {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 12px;
  }
  .section-label-line {
    width: 28px;
    height: 2px;
    background: var(--blue);
    border-radius: 1px;
    flex-shrink: 0;
  }
  .section-label-text {
    font-size: 12px;
    font-weight: 700;
    color: var(--blue);
    letter-spacing: 1.5px;
    text-transform: uppercase;
    font-family: 'DM Sans', sans-serif;
  }

  /* Section title */
  .section-title {
    font-family: 'Manrope', sans-serif;
    font-size: clamp(2rem, 3.5vw, 2.6rem);
    font-weight: 800;
    letter-spacing: -0.04em;
    line-height: 1.15;
    color: var(--text);
    margin-bottom: 14px;
  }
  .section-title em {
    font-style: normal;
    color: var(--blue);
  }

  /* Section subtitle */
  .section-sub {
    font-size: 16px;
    color: var(--sub);
    max-width: 520px;
    line-height: 1.65;
    margin-bottom: 48px;
  }

  /* Icon tile */
  .icon-tile {
    background: var(--blue-lt);
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  /* Animate float */
  .animate-float         { animation: float 5s ease-in-out infinite; }
  .animate-float-delayed { animation: float 5s ease-in-out infinite 1.5s; }
  .animate-blink         { animation: blink 2s ease-in-out infinite; }
}
```

- [ ] **Step 2: Verify build passes**

```bash
cd /Users/AmmarAdil/Personal/asquaretechnologies.ae && npm run build
```

Expected: `✓ built in` — no errors.

- [ ] **Step 3: Commit**

```bash
git add src/index.css && git commit -m "feat: rewrite CSS to light theme with CSS custom properties"
```

---

## Task 3: Rewrite Navbar

**Files:**
- Modify: `src/components/Navbar.jsx`

- [ ] **Step 1: Fully replace `src/components/Navbar.jsx`**

```jsx
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Security', href: '#security' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: 'rgba(255,255,255,0.92)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
          padding: '0 48px',
          height: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Logo */}
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <div style={{
            width: 32, height: 32, background: 'var(--blue)',
            borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="white">
              <path d="M8 2L14 5.5V10.5L8 14L2 10.5V5.5L8 2Z" />
            </svg>
          </div>
          <div style={{ lineHeight: 1.2 }}>
            <div style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 15, color: 'var(--text)', letterSpacing: '-0.3px' }}>
              Asquare Technologies
            </div>
            <div style={{ fontSize: 10, fontWeight: 500, color: 'var(--light)', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
              IT · Security · Networking
            </div>
          </div>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex" style={{ gap: 28 }}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              style={{ fontSize: 14, fontWeight: 500, color: 'var(--sub)', textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--blue)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--sub)'}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex" style={{ alignItems: 'center', gap: 16 }}>
          <a
            href="tel:+971588832782"
            style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)', textDecoration: 'none' }}
          >
            +971 588 832 782
          </a>
          <a
            href="#contact"
            className="btn-primary"
            style={{ fontSize: 13, padding: '9px 20px', textDecoration: 'none' }}
          >
            Get In Touch
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden"
          onClick={() => setMobileOpen(v => !v)}
          aria-label="Toggle menu"
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text)', padding: 4 }}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            style={{
              position: 'fixed', inset: 0, zIndex: 40,
              background: 'rgba(255,255,255,0.97)',
              backdropFilter: 'blur(16px)',
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', gap: 32,
              paddingTop: 64,
            }}
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => setMobileOpen(false)}
                style={{
                  fontFamily: 'Manrope, sans-serif', fontSize: 28, fontWeight: 700,
                  color: 'var(--text)', textDecoration: 'none',
                  letterSpacing: '-0.5px',
                }}
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href="#contact"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.06 }}
              onClick={() => setMobileOpen(false)}
              className="btn-primary"
              style={{ fontSize: 15, padding: '14px 36px', textDecoration: 'none', marginTop: 8 }}
            >
              Get In Touch
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
```

- [ ] **Step 2: Build and verify**

```bash
cd /Users/AmmarAdil/Personal/asquaretechnologies.ae && npm run build
```

Expected: `✓ built in` — no errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/Navbar.jsx && git commit -m "feat: light theme navbar with blue logo mark and phone CTA"
```

---

## Task 4: Re-skin Network Topology

**Files:**
- Modify: `src/components/NetworkTopology.jsx`

- [ ] **Step 1: Fully replace `src/components/NetworkTopology.jsx`**

```jsx
import { useEffect, useRef, useState } from 'react';

const nodes = [
  { id: 'core',  x: 50, y: 50, type: 'hub',      size: 14 },
  { id: 'fw',    x: 50, y: 20, type: 'security',  size: 9  },
  { id: 'sw1',   x: 22, y: 38, type: 'switch',    size: 8  },
  { id: 'sw2',   x: 78, y: 38, type: 'switch',    size: 8  },
  { id: 'sw3',   x: 22, y: 68, type: 'switch',    size: 8  },
  { id: 'sw4',   x: 78, y: 68, type: 'switch',    size: 8  },
  { id: 'cctv1', x: 8,  y: 20, type: 'camera',    size: 6  },
  { id: 'cctv2', x: 92, y: 20, type: 'camera',    size: 6  },
  { id: 'ap1',   x: 8,  y: 50, type: 'wireless',  size: 6  },
  { id: 'ap2',   x: 92, y: 50, type: 'wireless',  size: 6  },
  { id: 'srv',   x: 50, y: 82, type: 'server',    size: 9  },
  { id: 'bkp',   x: 35, y: 90, type: 'backup',    size: 6  },
  { id: 'mon',   x: 65, y: 90, type: 'monitor',   size: 6  },
  { id: 'lock1', x: 20, y: 88, type: 'lock',      size: 6  },
  { id: 'lock2', x: 80, y: 88, type: 'lock',      size: 6  },
  { id: 'cloud', x: 50, y: 7,  type: 'cloud',     size: 8  },
];

const edges = [
  ['cloud', 'fw'], ['fw', 'core'],
  ['core', 'sw1'], ['core', 'sw2'], ['core', 'sw3'], ['core', 'sw4'], ['core', 'srv'],
  ['sw1', 'cctv1'], ['sw1', 'ap1'],
  ['sw2', 'cctv2'], ['sw2', 'ap2'],
  ['sw3', 'lock1'], ['sw4', 'lock2'],
  ['srv', 'bkp'], ['srv', 'mon'],
];

// Light-theme colors per node type
const typeColors = {
  hub:      '#2563EB',
  security: '#EF4444',
  switch:   '#60A5FA',
  camera:   '#A78BFA',
  wireless: '#34D399',
  server:   '#3B82F6',
  backup:   '#F59E0B',
  monitor:  '#EC4899',
  lock:     '#8B5CF6',
  cloud:    '#2563EB',
};

export default function NetworkTopology() {
  const [packets, setPackets] = useState([]);
  const packetRef = useRef(0);

  const getNode = (id) => nodes.find(n => n.id === id);

  useEffect(() => {
    const interval = setInterval(() => {
      const edge = edges[Math.floor(Math.random() * edges.length)];
      const reversed = Math.random() > 0.5 ? [...edge].reverse() : edge;
      const id = packetRef.current++;
      const toNode = getNode(reversed[1]);
      setPackets(prev => [
        ...prev.slice(-18),
        { id, from: reversed[0], to: reversed[1], progress: 0, color: typeColors[toNode?.type ?? 'hub'] },
      ]);
    }, 400);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let raf;
    const animate = () => {
      setPackets(prev =>
        prev.map(p => ({ ...p, progress: p.progress + 0.025 })).filter(p => p.progress < 1)
      );
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, []);

  const getPacketPos = (packet) => {
    const from = getNode(packet.from);
    const to   = getNode(packet.to);
    if (!from || !to) return { x: 0, y: 0 };
    return {
      x: from.x + (to.x - from.x) * packet.progress,
      y: from.y + (to.y - from.y) * packet.progress,
    };
  };

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%' }}>
        <defs>
          {/* Light grid */}
          <pattern id="lightgrid" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
            <line x1="10" y1="0" x2="10" y2="10" stroke="rgba(37,99,235,0.06)" strokeWidth="0.3" />
            <line x1="0" y1="10" x2="10" y2="10" stroke="rgba(37,99,235,0.06)" strokeWidth="0.3" />
          </pattern>
          {/* Glow for hub */}
          <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Grid background */}
        <rect width="100" height="100" fill="url(#lightgrid)" />

        {/* Edges — light dashed lines */}
        {edges.map(([fromId, toId], i) => {
          const from = getNode(fromId);
          const to   = getNode(toId);
          if (!from || !to) return null;
          return (
            <line
              key={i}
              x1={from.x} y1={from.y}
              x2={to.x}   y2={to.y}
              stroke="rgba(37,99,235,0.18)"
              strokeWidth="0.5"
              strokeDasharray="2 2"
            />
          );
        })}

        {/* Hub glow halo */}
        {nodes.filter(n => n.type === 'hub').map(node => (
          <circle key={`halo-${node.id}`} cx={node.x} cy={node.y} r={node.size + 5} fill="url(#hubGlow)" />
        ))}

        {/* Data packets */}
        {packets.map(packet => {
          const pos = getPacketPos(packet);
          const opacity = 1 - packet.progress * 0.4;
          return (
            <g key={packet.id}>
              <circle cx={pos.x} cy={pos.y} r="0.8" fill={packet.color} opacity={opacity} />
              <circle cx={pos.x} cy={pos.y} r="1.8" fill="none" stroke={packet.color} strokeWidth="0.25" opacity={opacity * 0.4} />
            </g>
          );
        })}

        {/* Nodes */}
        {nodes.map(node => {
          const color = typeColors[node.type];
          return (
            <g key={node.id}>
              {/* Outer halo for hubs */}
              {node.type === 'hub' && (
                <circle cx={node.x} cy={node.y} r={node.size * 1.5} fill="url(#hubGlow)" />
              )}
              {/* Node circle: white fill, colored stroke */}
              <circle
                cx={node.x} cy={node.y}
                r={node.size * 0.65}
                fill={node.type === 'hub' ? '#EFF6FF' : 'white'}
                stroke={color}
                strokeWidth={node.type === 'hub' ? '1.2' : '0.8'}
              />
              {/* Inner dot */}
              <circle
                cx={node.x} cy={node.y}
                r={node.size * 0.22}
                fill={color}
                opacity={0.9}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
```

- [ ] **Step 2: Build and verify**

```bash
cd /Users/AmmarAdil/Personal/asquaretechnologies.ae && npm run build
```

Expected: `✓ built in` — no errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/NetworkTopology.jsx && git commit -m "feat: re-skin network topology to light theme (blue on white)"
```

---

## Task 5: Rewrite Hero Section

**Files:**
- Modify: `src/components/HeroSection.jsx`

- [ ] **Step 1: Fully replace `src/components/HeroSection.jsx`**

```jsx
import { motion } from 'framer-motion';
import NetworkTopology from './NetworkTopology';

const stats = [
  { value: '99.9%', label: 'Uptime SLA' },
  { value: '200+',  label: 'Projects' },
  { value: '24/7',  label: 'Support' },
];

export default function HeroSection() {
  return (
    <section
      id="hero"
      style={{
        background: 'var(--white)',
        position: 'relative',
        overflow: 'hidden',
        minHeight: '88vh',
        display: 'grid',
        gridTemplateColumns: '1fr 480px',
        gap: 48,
        alignItems: 'center',
        padding: '80px 48px 64px',
      }}
      className="flex-col lg:grid"
    >
      {/* Grid overlay */}
      <div className="bg-hero-grid" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} />

      {/* Radial highlight */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 60% 50% at 50% 40%, rgba(37,99,235,0.04) 0%, transparent 70%)',
      }} />

      {/* Left: Text */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Eyebrow badge */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 24 }}
        >
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            background: 'var(--blue-lt)', border: '1px solid var(--blue-md)',
            borderRadius: 100, padding: '6px 14px',
            fontSize: 12, fontWeight: 600, color: 'var(--blue)',
          }}>
            <span className="status-dot animate-blink" />
            Infrastructure Online — Dubai, UAE
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: 'Manrope, sans-serif',
            fontSize: 'clamp(2.4rem, 5vw, 3.6rem)',
            fontWeight: 800,
            letterSpacing: '-0.04em',
            lineHeight: 1.1,
            color: 'var(--text)',
            marginBottom: 20,
          }}
        >
          Your infrastructure.<br />
          <em style={{ fontStyle: 'normal', color: 'var(--blue)' }}>Built to last.</em>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          style={{ fontSize: 17, color: 'var(--sub)', lineHeight: 1.65, maxWidth: 480, marginBottom: 36 }}
        >
          Modern networking, CCTV surveillance, smart access control, and enterprise IT
          solutions — designed for secure, scalable environments.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 52 }}
        >
          <a
            href="#services"
            className="btn-primary"
            style={{ fontSize: 14, padding: '14px 28px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }}
          >
            Explore Services <span>→</span>
          </a>
          <a
            href="#contact"
            className="btn-secondary"
            style={{ fontSize: 14, padding: '14px 28px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }}
          >
            Contact Us
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.75 }}
          style={{ display: 'flex', gap: 0, paddingTop: 24, borderTop: '1px solid var(--border)' }}
        >
          {stats.map((stat, i) => (
            <div key={stat.label} style={{ display: 'flex', alignItems: 'center' }}>
              {i > 0 && <div style={{ width: 1, height: 40, background: 'var(--border)', margin: '0 28px' }} />}
              <div>
                <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: 26, fontWeight: 800, color: 'var(--text)', letterSpacing: '-0.5px' }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: 12, color: 'var(--light)', fontWeight: 500, marginTop: 2 }}>
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Right: Network topology card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="hidden lg:block"
        style={{ position: 'relative', zIndex: 1 }}
      >
        {/* Main card */}
        <div
          className="animate-float"
          style={{
            background: 'var(--white)',
            border: '1.5px solid var(--border)',
            borderRadius: 16,
            overflow: 'hidden',
            boxShadow: '0 8px 48px rgba(37,99,235,0.08), 0 2px 8px rgba(0,0,0,0.04)',
          }}
        >
          {/* Card header */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '12px 16px',
            borderBottom: '1px solid var(--border)',
            background: 'var(--off)',
          }}>
            <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: 11, fontWeight: 700, color: 'var(--sub)', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
              Live Network Topology
            </span>
            <span style={{
              display: 'flex', alignItems: 'center', gap: 6,
              fontSize: 10, fontWeight: 600, color: '#16A34A',
              background: '#F0FDF4', border: '1px solid #BBF7D0',
              borderRadius: 100, padding: '3px 9px',
            }}>
              <span className="status-dot-green" style={{ width: 5, height: 5 }} />
              All systems online
            </span>
          </div>

          {/* Topology canvas */}
          <div style={{ height: 340, padding: 8 }}>
            <NetworkTopology />
          </div>
        </div>

        {/* Floating badge — top right */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute', top: -16, right: -16,
            background: 'white', border: '1.5px solid var(--border)',
            borderRadius: 10, padding: '10px 14px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
          }}
        >
          <div style={{ fontSize: 10, color: 'var(--light)', fontWeight: 500, marginBottom: 2 }}>Active Nodes</div>
          <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: 20, fontWeight: 800, color: 'var(--blue)' }}>16</div>
        </motion.div>

        {/* Floating badge — bottom left */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          style={{
            position: 'absolute', bottom: -12, left: -16,
            background: 'white', border: '1.5px solid var(--border)',
            borderRadius: 10, padding: '10px 14px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
          }}
        >
          <div style={{ fontSize: 10, color: 'var(--light)', fontWeight: 500, marginBottom: 2 }}>Data Flow</div>
          <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: 13, fontWeight: 700, color: '#16A34A' }}>LIVE ●</div>
        </motion.div>
      </motion.div>

      {/* Responsive: stack on mobile */}
      <style>{`
        @media (max-width: 1024px) {
          #hero {
            grid-template-columns: 1fr !important;
            padding: 100px 24px 64px !important;
          }
        }
      `}</style>
    </section>
  );
}
```

- [ ] **Step 2: Build and verify**

```bash
cd /Users/AmmarAdil/Personal/asquaretechnologies.ae && npm run build
```

Expected: `✓ built in` — no errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/HeroSection.jsx && git commit -m "feat: light theme hero with white topology card and stat row"
```

---

## Task 6: Rewrite Services Section

**Files:**
- Modify: `src/components/ServicesSection.jsx`

- [ ] **Step 1: Fully replace `src/components/ServicesSection.jsx`**

```jsx
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Network, Settings, Home, LifeBuoy, Radio, HardDrive, Camera, Lock } from 'lucide-react';

const services = [
  {
    Icon: Network,
    title: 'Computer Networking',
    description: 'Enterprise LAN/WAN design, structured cabling, VLAN segmentation and high-performance routing protocols.',
  },
  {
    Icon: Settings,
    title: 'IT Consulting',
    description: 'Strategic technology advisory, infrastructure audits, and digital transformation roadmaps for your business.',
  },
  {
    Icon: Home,
    title: 'Home Networking',
    description: 'Whole-home Wi-Fi 6 mesh coverage, smart device integration and parental controls for connected households.',
  },
  {
    Icon: LifeBuoy,
    title: 'Network Support',
    description: '24/7 proactive network monitoring, rapid incident response and fully managed NOC services.',
  },
  {
    Icon: Radio,
    title: 'Telecommunications',
    description: 'VoIP systems, PBX configuration, SIP trunking, and unified communications for modern teams.',
  },
  {
    Icon: HardDrive,
    title: 'Backup & Recovery',
    description: 'Automated backup pipelines, disaster recovery planning, and offsite cloud replication for critical data.',
  },
  {
    Icon: Camera,
    title: 'CCTV Surveillance',
    description: '4K IP camera systems with AI motion detection and centralized NVR management for complete site coverage.',
  },
  {
    Icon: Lock,
    title: 'Smart Access Control',
    description: 'Biometric locks, RFID access, and cloud-managed entry systems with full audit logging for any facility.',
  },
];

function ServiceCard({ service, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const { Icon, title, description } = service;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        className="card-hover"
        style={{
          background: 'white',
          border: '1.5px solid var(--border)',
          borderRadius: 12,
          padding: 24,
          height: '100%',
          position: 'relative',
          overflow: 'hidden',
          cursor: 'default',
        }}
        onMouseEnter={e => {
          e.currentTarget.querySelector('.top-bar').style.transform = 'scaleX(1)';
        }}
        onMouseLeave={e => {
          e.currentTarget.querySelector('.top-bar').style.transform = 'scaleX(0)';
        }}
      >
        {/* Top border reveal */}
        <div
          className="top-bar"
          style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: 3,
            background: 'var(--blue)',
            transform: 'scaleX(0)', transformOrigin: 'left',
            transition: 'transform 0.3s ease',
          }}
        />

        {/* Icon */}
        <div
          className="icon-tile"
          style={{ width: 44, height: 44, marginBottom: 16 }}
        >
          <Icon size={20} strokeWidth={1.8} style={{ color: 'var(--blue)' }} />
        </div>

        <h3 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 14, fontWeight: 700, color: 'var(--text)', marginBottom: 8, letterSpacing: '-0.2px' }}>
          {title}
        </h3>
        <p style={{ fontSize: 13, color: 'var(--sub)', lineHeight: 1.55 }}>
          {description}
        </p>
      </div>
    </motion.div>
  );
}

export default function ServicesSection() {
  const headerRef = useRef(null);
  const inView = useInView(headerRef, { once: true });

  return (
    <section id="services" className="section-alt" style={{ padding: '88px 48px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Header */}
        <div ref={headerRef}>
          <motion.div
            className="section-label"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <div className="section-label-line" />
            <span className="section-label-text">What We Offer</span>
          </motion.div>

          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Services & <em>Solutions</em>
          </motion.h2>

          <motion.p
            className="section-sub"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            From enterprise networking infrastructure to smart security systems —
            comprehensive solutions built for reliability and scale.
          </motion.p>
        </div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 16,
        }}
          className="services-responsive-grid"
        >
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) { .services-responsive-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 640px)  { .services-responsive-grid { grid-template-columns: 1fr !important; } }
        @media (max-width: 768px)  { #services { padding: 64px 24px !important; } }
      `}</style>
    </section>
  );
}
```

- [ ] **Step 2: Build and verify**

```bash
cd /Users/AmmarAdil/Personal/asquaretechnologies.ae && npm run build
```

Expected: `✓ built in` — no errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/ServicesSection.jsx && git commit -m "feat: light theme service cards with top-border hover reveal"
```

---

## Task 7: Rewrite Security Section

**Files:**
- Modify: `src/components/SecuritySection.jsx`

- [ ] **Step 1: Fully replace `src/components/SecuritySection.jsx`**

```jsx
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Camera, Eye, Lock, Fingerprint, Shield, Wifi, Cpu, Activity } from 'lucide-react';

const features = [
  {
    Icon: Camera,
    title: 'IP CCTV — 4K Ultra HD',
    description: 'Full-site coverage with night vision, wide-angle lenses, and 30-day cloud NVR retention.',
  },
  {
    Icon: Eye,
    title: 'Remote Monitoring — 24/7',
    description: 'Live feeds, instant alerts, and incident logging from a centralized operations centre.',
  },
  {
    Icon: Lock,
    title: 'Smart Locks — IoT Enabled',
    description: 'Cloud-managed electronic locks with remote control, access scheduling, and tamper detection.',
  },
  {
    Icon: Fingerprint,
    title: 'Biometric Access — Multi-Factor',
    description: 'Fingerprint, facial recognition, and iris scan with sub-second authentication.',
  },
];

const orbitNodes = [
  { Icon: Camera,      angle: 0,   label: 'CCTV'    },
  { Icon: Eye,         angle: 72,  label: 'Monitor'  },
  { Icon: Lock,        angle: 144, label: 'Lock'     },
  { Icon: Fingerprint, angle: 216, label: 'Biometric'},
  { Icon: Cpu,         angle: 288, label: 'AI'       },
];

function OrbitDiagram() {
  return (
    <div style={{
      background: 'white', border: '1.5px solid var(--border)',
      borderRadius: 16, padding: 32,
      boxShadow: '0 8px 48px rgba(37,99,235,0.06)',
    }}>
      <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: 11, fontWeight: 700, color: 'var(--sub)', letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: 24 }}>
        Security Control Centre
      </div>

      {/* Orbit rings */}
      <div style={{ position: 'relative', width: 260, height: 260, margin: '0 auto 24px' }}>
        {/* Outer ring */}
        <div style={{ position: 'absolute', top: '50%', left: '50%', width: 230, height: 230, marginLeft: -115, marginTop: -115, borderRadius: '50%', border: '1px solid var(--border)' }} />
        {/* Middle dashed ring */}
        <div style={{ position: 'absolute', top: '50%', left: '50%', width: 150, height: 150, marginLeft: -75, marginTop: -75, borderRadius: '50%', border: '1px dashed var(--blue-md)', animation: 'spinDiagram 20s linear infinite' }} />
        {/* Inner ring */}
        <div style={{ position: 'absolute', top: '50%', left: '50%', width: 80, height: 80, marginLeft: -40, marginTop: -40, borderRadius: '50%', border: '1px solid var(--blue-md)', background: 'var(--blue-lt)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Shield size={28} strokeWidth={1.5} style={{ color: 'var(--blue)' }} />
        </div>

        {/* Orbit nodes */}
        {orbitNodes.map(({ Icon, angle, label }) => {
          const rad = (angle * Math.PI) / 180;
          const r = 95;
          const x = 50 + r * Math.cos(rad);
          const y = 50 + r * Math.sin(rad);
          return (
            <div
              key={label}
              style={{
                position: 'absolute',
                left: `${x}%`, top: `${y}%`,
                transform: 'translate(-50%, -50%)',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
              }}
            >
              <div style={{
                width: 36, height: 36, borderRadius: '50%',
                background: 'white', border: '1.5px solid var(--border)',
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon size={15} strokeWidth={1.8} style={{ color: 'var(--blue)' }} />
              </div>
              <span style={{ fontSize: 9, fontWeight: 600, color: 'var(--light)', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                {label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
        {[
          { val: '4K', lbl: 'Resolution' },
          { val: '99.9%', lbl: 'Uptime' },
          { val: '<30s', lbl: 'Alert Time' },
        ].map(m => (
          <div key={m.lbl} style={{ textAlign: 'center', padding: '12px 8px', background: 'var(--off)', borderRadius: 8 }}>
            <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: 20, fontWeight: 800, color: 'var(--blue)' }}>{m.val}</div>
            <div style={{ fontSize: 11, color: 'var(--light)', marginTop: 2 }}>{m.lbl}</div>
          </div>
        ))}
      </div>

      <style>{`@keyframes spinDiagram { from { transform: translate(-50%,-50%) rotate(0deg); } to { transform: translate(-50%,-50%) rotate(360deg); } }`}</style>
    </div>
  );
}

export default function SecuritySection() {
  const headerRef = useRef(null);
  const inView = useInView(headerRef, { once: true });

  return (
    <section id="security" className="section-white" style={{ padding: '88px 48px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}
          className="security-responsive">

          {/* Left */}
          <div ref={headerRef}>
            <motion.div className="section-label" initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}>
              <div className="section-label-line" /><span className="section-label-text">Security Infrastructure</span>
            </motion.div>

            <motion.h2 className="section-title" initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.1 }}>
              Complete Physical<br /><em>Security Ecosystem</em>
            </motion.h2>

            <motion.p style={{ fontSize: 16, color: 'var(--sub)', lineHeight: 1.65, marginBottom: 32 }} initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }}>
              Layered physical security that communicates, responds, and protects around the clock.
            </motion.p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {features.map(({ Icon, title, description }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                  style={{
                    display: 'flex', alignItems: 'flex-start', gap: 16,
                    padding: 20, border: '1.5px solid var(--border)',
                    borderRadius: 12, background: 'white',
                    transition: 'border-color 0.2s',
                    cursor: 'default',
                  }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--blue-md)'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
                >
                  <div className="icon-tile" style={{ width: 40, height: 40, flexShrink: 0 }}>
                    <Icon size={18} strokeWidth={1.8} style={{ color: 'var(--blue)' }} />
                  </div>
                  <div>
                    <h4 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 14, fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>{title}</h4>
                    <p style={{ fontSize: 13, color: 'var(--sub)', lineHeight: 1.5 }}>{description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Orbit diagram */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <OrbitDiagram />
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) { .security-responsive { grid-template-columns: 1fr !important; } }
        @media (max-width: 768px)  { #security { padding: 64px 24px !important; } }
      `}</style>
    </section>
  );
}
```

- [ ] **Step 2: Build and verify**

```bash
cd /Users/AmmarAdil/Personal/asquaretechnologies.ae && npm run build
```

Expected: `✓ built in` — no errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/SecuritySection.jsx && git commit -m "feat: light theme security section with orbit diagram and feature rows"
```

---

## Task 8: Rewrite Why Us Section

**Files:**
- Modify: `src/components/WhyUsSection.jsx`

- [ ] **Step 1: Fully replace `src/components/WhyUsSection.jsx`**

```jsx
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const pillars = [
  {
    num: '01',
    title: 'Reliable Infrastructure',
    description: 'Enterprise-grade hardware with redundant architectures. Operational continuity even under adverse conditions.',
    points: ['Redundant failover paths', '99.9% uptime SLA'],
  },
  {
    num: '02',
    title: 'Secure by Design',
    description: 'Security baked into every layer — from network segmentation to biometric access, your environment stays protected.',
    points: ['Zero-trust architecture', 'Regular security audits'],
  },
  {
    num: '03',
    title: 'Scalable Solutions',
    description: 'Infrastructure that grows with you — from 10 to 10,000 endpoints, designed to expand without a rebuild.',
    points: ['Modular system design', 'Cloud-ready deployments'],
  },
  {
    num: '04',
    title: 'Modern Technology',
    description: 'We deploy current-generation hardware. Wi-Fi 6E, AI-driven analytics, and cloud-managed infrastructure as standard.',
    points: ['Wi-Fi 6E certified', 'AI-powered analytics'],
  },
  {
    num: '05',
    title: 'Technical Support',
    description: 'A dedicated team available around the clock. Rapid response, proactive monitoring and system optimisation.',
    points: ['24/7 NOC coverage', '<15 min response SLA'],
  },
];

export default function WhyUsSection() {
  const headerRef = useRef(null);
  const inView = useInView(headerRef, { once: true });

  return (
    <section id="why-us" className="section-alt" style={{ padding: '88px 48px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Header */}
        <div ref={headerRef}>
          <motion.div className="section-label" initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}>
            <div className="section-label-line" /><span className="section-label-text">Why Choose Us</span>
          </motion.div>
          <motion.h2 className="section-title" initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.1 }}>
            Built for the <em>Long Haul</em>
          </motion.h2>
          <motion.p className="section-sub" initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }}>
            Infrastructure engineered with future growth, security, and operational simplicity in mind.
          </motion.p>
        </div>

        {/* 3-column grid: 5 pillar cards + 1 blue CTA tile */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }} className="why-responsive-grid">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.num}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.1 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              style={{
                padding: 28, border: '1.5px solid var(--border)',
                borderRadius: 12, background: 'white',
              }}
            >
              <div style={{
                fontFamily: 'Manrope, sans-serif', fontSize: 48, fontWeight: 800,
                color: 'var(--blue-md)', lineHeight: 1, marginBottom: 16, letterSpacing: '-2px',
              }}>
                {pillar.num}
              </div>
              <h3 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 16, fontWeight: 700, color: 'var(--text)', marginBottom: 10 }}>
                {pillar.title}
              </h3>
              <p style={{ fontSize: 14, color: 'var(--sub)', lineHeight: 1.6, marginBottom: 16 }}>
                {pillar.description}
              </p>
              {pillar.points.map(point => (
                <div key={point} style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
                  <CheckCircle size={13} strokeWidth={2.5} style={{ color: 'var(--blue)', flexShrink: 0 }} />
                  <span style={{ fontSize: 12, color: 'var(--sub)', fontWeight: 500 }}>{point}</span>
                </div>
              ))}
            </motion.div>
          ))}

          {/* CTA tile */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.1 + pillars.length * 0.08 }}
            style={{
              padding: 28, borderRadius: 12, background: 'var(--blue)',
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: 48, fontWeight: 800, color: 'rgba(255,255,255,0.2)', lineHeight: 1, marginBottom: 16, letterSpacing: '-2px' }}>→</div>
              <h3 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 16, fontWeight: 700, color: 'white', marginBottom: 10 }}>Ready to get started?</h3>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.75)', lineHeight: 1.6 }}>
                Let's build the right infrastructure for your business or home. Get in touch today.
              </p>
            </div>
            <a
              href="#contact"
              style={{
                marginTop: 24, display: 'inline-block',
                background: 'white', color: 'var(--blue)',
                fontFamily: 'Manrope, sans-serif', fontSize: 13, fontWeight: 700,
                padding: '11px 20px', borderRadius: 8, textDecoration: 'none',
              }}
            >
              Contact Us →
            </a>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) { .why-responsive-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 640px)  { .why-responsive-grid { grid-template-columns: 1fr !important; } }
        @media (max-width: 768px)  { #why-us { padding: 64px 24px !important; } }
      `}</style>
    </section>
  );
}
```

- [ ] **Step 2: Build and verify**

```bash
cd /Users/AmmarAdil/Personal/asquaretechnologies.ae && npm run build
```

Expected: `✓ built in` — no errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/WhyUsSection.jsx && git commit -m "feat: light theme why-us section with numbered cards and CTA tile"
```

---

## Task 9: Rewrite About Section

**Files:**
- Modify: `src/components/AboutSection.jsx`

- [ ] **Step 1: Fully replace `src/components/AboutSection.jsx`**

```jsx
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const metrics = [
  { val: '200+', label: 'Infrastructure Projects' },
  { val: '12+',  label: 'Years Experience' },
  { val: '500+', label: 'Satisfied Clients' },
  { val: '24/7', label: 'Active Monitoring' },
];

const partners = ['Cisco', 'Ubiquiti', 'Hikvision', 'Dahua', 'Mikrotik', 'Axis', 'Honeywell', 'Suprema'];

export default function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="about" className="section-white" style={{ padding: '88px 48px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }} className="about-responsive">

          {/* Left */}
          <div ref={ref}>
            <motion.div className="section-label" initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}>
              <div className="section-label-line" /><span className="section-label-text">About Us</span>
            </motion.div>

            <motion.h2 className="section-title" initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.1 }}>
              Simplifying Technology.<br /><em>Securing the Future.</em>
            </motion.h2>

            <motion.p
              style={{ fontSize: 16, color: 'var(--sub)', lineHeight: 1.7, marginBottom: 16 }}
              initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }}
            >
              At Asquare Technologies, we deliver modern IT infrastructure, networking, and security
              solutions designed for reliability, scalability, and operational efficiency.
            </motion.p>

            {/* Block quote */}
            <motion.div
              style={{ borderLeft: '3px solid var(--blue)', paddingLeft: 20, margin: '24px 0' }}
              initial={{ opacity: 0, x: -16 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.3 }}
            >
              <p style={{ fontFamily: 'Manrope, sans-serif', fontSize: 16, fontWeight: 500, color: 'var(--text)', lineHeight: 1.65, fontStyle: 'italic' }}>
                "From enterprise networking and surveillance to remote monitoring and backup — our goal
                is to simplify technology and help businesses build secure, connected environments."
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.4 }}>
              <a
                href="#contact"
                className="btn-primary"
                style={{ fontSize: 14, padding: '13px 24px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }}
              >
                Start a Project →
              </a>
            </motion.div>
          </div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {/* 2×2 metric grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
              {metrics.map(m => (
                <div
                  key={m.label}
                  style={{ padding: 20, border: '1.5px solid var(--border)', borderRadius: 12, background: 'white' }}
                >
                  <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: 32, fontWeight: 800, color: 'var(--blue)', letterSpacing: '-1px' }}>
                    {m.val}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--sub)', marginTop: 4 }}>{m.label}</div>
                </div>
              ))}
            </div>

            {/* Partners strip */}
            <div style={{ padding: 16, border: '1.5px solid var(--border)', borderRadius: 12, background: 'white' }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--light)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 10 }}>
                Certified Partners
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {partners.map(p => (
                  <span
                    key={p}
                    style={{
                      fontSize: 12, fontWeight: 600, color: 'var(--sub)',
                      padding: '5px 12px', background: 'var(--off)',
                      border: '1px solid var(--border)', borderRadius: 100,
                    }}
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) { .about-responsive { grid-template-columns: 1fr !important; } }
        @media (max-width: 768px)  { #about { padding: 64px 24px !important; } }
      `}</style>
    </section>
  );
}
```

- [ ] **Step 2: Build and verify**

```bash
cd /Users/AmmarAdil/Personal/asquaretechnologies.ae && npm run build
```

Expected: `✓ built in` — no errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/AboutSection.jsx && git commit -m "feat: light theme about section with metrics grid and partners strip"
```

---

## Task 10: Rewrite Contact Section

**Files:**
- Modify: `src/components/ContactSection.jsx`

- [ ] **Step 1: Fully replace `src/components/ContactSection.jsx`**

```jsx
import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Globe, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

function InstagramIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

const contactItems = [
  { Icon: Phone,         label: 'Phone',     value: '+971 588 832 782',      href: 'tel:+971588832782' },
  { Icon: InstagramIcon, label: 'Instagram', value: '@asquare.technologies',  href: 'https://instagram.com/asquare.technologies' },
  { Icon: Globe,         label: 'Website',   value: 'asquaretechnologies.ae', href: 'https://asquaretechnologies.ae/' },
  { Icon: MapPin,        label: 'Location',  value: 'Dubai, UAE',             href: null },
];

function ContactInfo({ inView }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {contactItems.map(({ Icon, label, value, href }, i) => {
        const inner = (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.25 + i * 0.08 }}
            style={{
              display: 'flex', alignItems: 'center', gap: 14,
              padding: 16, border: '1.5px solid var(--border)',
              borderRadius: 10, background: 'white',
              transition: 'border-color 0.2s', cursor: href ? 'pointer' : 'default',
            }}
            onMouseEnter={e => { if (href) e.currentTarget.style.borderColor = 'var(--blue-md)'; }}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
          >
            <div className="icon-tile" style={{ width: 38, height: 38, flexShrink: 0 }}>
              <Icon size={16} style={{ color: 'var(--blue)' }} />
            </div>
            <div>
              <div style={{ fontSize: 11, color: 'var(--light)', fontWeight: 500, marginBottom: 2, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{label}</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>{value}</div>
            </div>
          </motion.div>
        );
        return href
          ? <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" style={{ textDecoration: 'none' }}>{inner}</a>
          : <div key={label}>{inner}</div>;
      })}
    </div>
  );
}

function ContactForm({ inView }) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1500);
  };

  const inputStyle = {
    width: '100%', background: 'var(--off)',
    border: '1.5px solid var(--border)', borderRadius: 8,
    padding: '11px 14px', fontSize: 14,
    fontFamily: 'DM Sans, sans-serif', color: 'var(--text)',
    outline: 'none', resize: 'none', transition: 'border-color 0.2s, background 0.2s',
  };
  const onFocus = e => { e.target.style.borderColor = 'var(--blue)'; e.target.style.background = 'white'; };
  const onBlur  = e => { e.target.style.borderColor = 'var(--border)'; e.target.style.background = 'var(--off)'; };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: 0.3 }}
      style={{
        background: 'white', border: '1.5px solid var(--border)',
        borderRadius: 16, padding: 32, position: 'relative', overflow: 'hidden',
      }}
    >
      {/* Top accent line */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg, transparent, var(--blue), transparent)' }} />

      {submitted ? (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '48px 0', textAlign: 'center' }}>
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
            style={{ width: 64, height: 64, borderRadius: '50%', background: '#F0FDF4', border: '1.5px solid #BBF7D0', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}
          >
            <CheckCircle size={28} strokeWidth={1.5} style={{ color: '#16A34A' }} />
          </motion.div>
          <h3 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 18, fontWeight: 700, color: 'var(--text)', marginBottom: 8 }}>Message Sent</h3>
          <p style={{ fontSize: 14, color: 'var(--sub)' }}>We'll respond within 24 hours. Our team is ready.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--sub)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 6 }}>Full Name</label>
              <input name="name" type="text" required placeholder="Your name" value={form.name} onChange={handleChange} style={inputStyle} onFocus={onFocus} onBlur={onBlur} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--sub)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 6 }}>Email Address</label>
              <input name="email" type="email" required placeholder="you@company.com" value={form.email} onChange={handleChange} style={inputStyle} onFocus={onFocus} onBlur={onBlur} />
            </div>
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--sub)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 6 }}>Subject</label>
            <input name="subject" type="text" required placeholder="Project inquiry, support, consultation..." value={form.subject} onChange={handleChange} style={inputStyle} onFocus={onFocus} onBlur={onBlur} />
          </div>
          <div style={{ marginBottom: 20 }}>
            <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--sub)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 6 }}>Message</label>
            <textarea name="message" required rows={4} placeholder="Describe your infrastructure needs..." value={form.message} onChange={handleChange} style={inputStyle} onFocus={onFocus} onBlur={onBlur} />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="btn-primary"
            style={{ width: '100%', padding: 14, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, border: 'none', opacity: loading ? 0.7 : 1 }}
          >
            {loading
              ? <><div style={{ width: 16, height: 16, border: '2px solid white', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} /> Sending…</>
              : <>Send Message <Send size={14} strokeWidth={2} /></>
            }
          </button>
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </form>
      )}
    </motion.div>
  );
}

export default function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section id="contact" className="section-alt" style={{ padding: '88px 48px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Header */}
        <div ref={ref}>
          <motion.div className="section-label" initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}>
            <div className="section-label-line" /><span className="section-label-text">Get In Touch</span>
          </motion.div>
          <motion.h2 className="section-title" initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.1 }}>
            Ready to Build Your<br /><em>Infrastructure?</em>
          </motion.h2>
          <motion.p className="section-sub" initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }}>
            Reach out to discuss your project. Our specialists will design a solution tailored to your needs.
          </motion.p>
        </div>

        {/* Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: 48 }} className="contact-responsive">
          <ContactInfo inView={inView} />
          <ContactForm inView={inView} />
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) { .contact-responsive { grid-template-columns: 1fr !important; } }
        @media (max-width: 768px)  { #contact { padding: 64px 24px !important; } }
      `}</style>
    </section>
  );
}
```

- [ ] **Step 2: Build and verify**

```bash
cd /Users/AmmarAdil/Personal/asquaretechnologies.ae && npm run build
```

Expected: `✓ built in` — no errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/ContactSection.jsx && git commit -m "feat: light theme contact section with white cards and styled form"
```

---

## Task 11: Update Footer & ScrollToTop

**Files:**
- Modify: `src/components/Footer.jsx`
- Modify: `src/components/ScrollToTop.jsx`

- [ ] **Step 1: Fully replace `src/components/Footer.jsx`**

```jsx
import { Globe, Phone, ExternalLink } from 'lucide-react';

function InstagramIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

const footerLinks = {
  Services: ['Computer Networking', 'IT Consulting', 'Home Networking', 'Network Support', 'Telecommunications'],
  Security: ['CCTV Surveillance', 'Smart Access Control', 'Biometric Systems', 'Remote Monitoring', 'AI Motion Detection'],
  Company:  ['About Us', 'Why Choose Us', 'Contact', '+971 588 832 782', 'asquaretechnologies.ae'],
};

const socials = [
  { Icon: InstagramIcon, href: 'https://instagram.com/asquare.technologies', label: 'Instagram' },
  { Icon: Globe,         href: 'https://asquaretechnologies.ae/',             label: 'Website' },
  { Icon: Phone,         href: 'tel:+971588832782',                           label: 'Phone' },
];

export default function Footer() {
  return (
    <footer style={{ background: 'var(--navy)', color: 'white', padding: '56px 48px 32px', position: 'relative' }}>
      {/* Top accent line */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent 0%, rgba(37,99,235,0.6) 50%, transparent 100%)' }} />

      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Main grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr', gap: 48, marginBottom: 48 }} className="footer-responsive-grid">
          {/* Brand column */}
          <div>
            {/* Logo */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{ width: 32, height: 32, background: 'var(--blue)', borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="white">
                  <path d="M8 2L14 5.5V10.5L8 14L2 10.5V5.5L8 2Z" />
                </svg>
              </div>
              <div>
                <div style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 15, color: 'white', letterSpacing: '-0.3px' }}>Asquare Technologies</div>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', marginTop: 1 }}>Dubai, UAE</div>
              </div>
            </div>

            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', lineHeight: 1.65, marginBottom: 20, maxWidth: 260 }}>
              Modern IT infrastructure, networking, and security solutions for secure, scalable, and connected environments.
            </p>

            {/* Social icons */}
            <div style={{ display: 'flex', gap: 10 }}>
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  style={{
                    width: 36, height: 36,
                    background: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: 8,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'rgba(255,255,255,0.5)',
                    textDecoration: 'none',
                    transition: 'background 0.2s, color 0.2s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(37,99,235,0.3)'; e.currentTarget.style.color = 'white'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; }}
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>

            {/* Contact quick links */}
            <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <a href="tel:+971588832782" style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'rgba(255,255,255,0.35)', textDecoration: 'none', fontSize: 12, transition: 'color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.color = 'white'} onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.35)'}>
                <Phone size={12} strokeWidth={1.5} /> +971 588 832 782
              </a>
              <a href="https://asquaretechnologies.ae/" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'rgba(255,255,255,0.35)', textDecoration: 'none', fontSize: 12, transition: 'color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.color = 'white'} onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.35)'}>
                <ExternalLink size={12} strokeWidth={1.5} /> asquaretechnologies.ae
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([cat, links]) => (
            <div key={cat}>
              <h4 style={{ fontFamily: 'Manrope, sans-serif', fontSize: 12, fontWeight: 700, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 16 }}>
                {cat}
              </h4>
              {links.map(link => (
                <a
                  key={link}
                  href={cat === 'Company' && link.startsWith('+') ? 'tel:+971588832782' : cat === 'Company' && link.includes('.ae') ? 'https://asquaretechnologies.ae/' : '#services'}
                  style={{ display: 'block', fontSize: 14, color: 'rgba(255,255,255,0.55)', textDecoration: 'none', marginBottom: 10, transition: 'color 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'white'}
                  onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.55)'}
                >
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="status-dot-green" />
            <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.3)' }}>All Systems Operational</span>
          </div>
          <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.3)' }}>
            © {new Date().getFullYear()} Asquare Technologies. All rights reserved.
          </span>
          <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.2)' }}>Dubai, United Arab Emirates</span>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) { .footer-responsive-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 640px)  { .footer-responsive-grid { grid-template-columns: 1fr !important; } }
        @media (max-width: 768px)  { footer { padding: 48px 24px 28px !important; } }
      `}</style>
    </footer>
  );
}
```

- [ ] **Step 2: Fully replace `src/components/ScrollToTop.jsx`**

```jsx
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 8 }}
          transition={{ duration: 0.2 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          style={{
            position: 'fixed', bottom: 28, right: 28, zIndex: 50,
            width: 40, height: 40,
            background: 'white', color: 'var(--blue)',
            border: '1.5px solid var(--blue-md)',
            borderRadius: 8, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 16px rgba(37,99,235,0.15)',
            transition: 'background 0.2s, box-shadow 0.2s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'var(--blue-lt)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(37,99,235,0.25)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'white'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(37,99,235,0.15)'; }}
        >
          <ArrowUp size={16} strokeWidth={2.5} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
```

- [ ] **Step 3: Build and verify**

```bash
cd /Users/AmmarAdil/Personal/asquaretechnologies.ae && npm run build
```

Expected: `✓ built in` — no errors.

- [ ] **Step 4: Commit**

```bash
git add src/components/Footer.jsx src/components/ScrollToTop.jsx && git commit -m "feat: update footer and scroll-to-top for light theme"
```

---

## Task 12: Final Integration Check

**Files:** (read-only verification)

- [ ] **Step 1: Run full production build**

```bash
cd /Users/AmmarAdil/Personal/asquaretechnologies.ae && npm run build
```

Expected: `✓ built in` — zero errors, zero warnings about missing exports.

- [ ] **Step 2: Start dev server and verify visually**

```bash
cd /Users/AmmarAdil/Personal/asquaretechnologies.ae && npm run dev
```

Open `http://localhost:5173` (or whichever port is shown). Verify each section:

- [ ] Navbar: white/frosted, blue logo mark, phone number visible on desktop
- [ ] Hero: white background, light grid, headline in Manrope 800, network card renders with light topology
- [ ] Services: off-white section, 4-column white cards, blue icons, top-bar hover works
- [ ] Security: white section, feature rows on left, orbit diagram on right spinning
- [ ] Why Us: off-white section, numbered 01–05 cards + solid blue CTA tile
- [ ] About: white section, two-column layout, metric cards, partner tags
- [ ] Contact: off-white section, info cards + form, submit shows spinner then success state
- [ ] Footer: dark navy, social icons, three link columns
- [ ] Scroll-to-top: white button with blue arrow appears after scrolling past hero

- [ ] **Step 3: Responsive check**

Resize browser to 768px and 375px width. Verify:
- [ ] Navbar collapses to hamburger, drawer opens/closes
- [ ] Hero stacks to single column
- [ ] Services grid collapses to 2-col at 1024px, 1-col at 640px
- [ ] Security, About, Contact stacks to single column
- [ ] Footer collapses to 2-col then 1-col

- [ ] **Step 4: Final commit**

```bash
cd /Users/AmmarAdil/Personal/asquaretechnologies.ae
git add -A
git commit -m "feat: complete light theme redesign — Manrope/DM Sans, Royal Blue, white/off-white palette"
```
