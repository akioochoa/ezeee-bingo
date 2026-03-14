# Design System — Ezeee Bingo

**Version:** 1.0
**Date:** 2026-03-14

---

## Brand Identity

Ezeee Bingo uses a bold, carnival-inspired visual language. High energy, high contrast, playful — designed to feel exciting and trustworthy at the same time.

---

## Color Palette

| Token | Hex | Usage |
|---|---|---|
| `--brand-red` | `#E52E2E` | Primary background, nav |
| `--brand-red-dark` | `#B31B1B` | Sunburst alternate stripe, footer, hover states |
| `--brand-yellow` | `#FED801` | Primary CTAs, section titles, highlights |
| `--brand-teal` | `#00B5B5` | Room badges, secondary buttons (Roll Now) |
| `--brand-green` | `#94C83D` | Bingo ball accent |
| `--brand-orange` | `#F57C00` | Bingo ball accent, perk icons |
| `--text-light` | `#FFFFFF` | All body text on dark backgrounds |

### Background Treatment
The full-page background is a **rotating sunburst** built with `repeating-conic-gradient`, alternating between `--brand-red` and `--brand-red-dark`. It rotates at 60s/revolution (`rotate-sunburst` keyframe), creating a kinetic, carnival feel.

---

## Typography

| Role | Font | Weight | Notes |
|---|---|---|---|
| Display / Headings | Fredoka | 700 | Uppercase, tight letter-spacing |
| Body / UI | Varela Round | 400 | Friendly, rounded feel |
| All caps treatment | — | — | Applied via `text-transform: uppercase` on h1/h2/h3 |

Fonts loaded via Google Fonts with `preconnect` for performance.

---

## Spacing & Layout

- **Max content width:** 1200px, centered
- **Section padding:** `4rem 2rem` mobile → `8rem 4rem` desktop
- **Section gap:** `6rem` bottom margin between major sections
- **Border radius:** `24px` for panels/cards, `50px` for buttons/badges

---

## Component Patterns

### Glass Panel
```css
background: rgba(255, 255, 255, 0.1);
backdrop-filter: blur(10px);
border: 1px solid rgba(255, 255, 255, 0.2);
border-radius: 24px;
```
Used for: Room cards, Lucky Roll section, Join CTA section.

### Buttons
All buttons share:
- `font-family: Fredoka`, `font-weight: 600`
- `border-radius: 50px` (pill shape)
- `transform: scale(0.95)` on `:active` (press feedback)
- Bottom shadow creates a "3D press" effect (e.g. `box-shadow: 0 6px 0 #C4A600`)

| Variant | Background | Text | Shadow |
|---|---|---|---|
| Primary (Yellow) | `#FED801` | `#333` | `0 6px 0 #C4A600` |
| Secondary (Outline) | `rgba(0,0,0,0.2)` | white | none |
| Play (White) | white | `--brand-red` | `0 4px 0 #DDD` |
| Play Gold | `#FED801` | `#333` | `0 4px 0 #C4A600` |
| Roll (Teal) | `#00B5B5` | white | `0 6px 0 #008888` |

---

## Animation

| Animation | Library | Details |
|---|---|---|
| Bingo ball float | Framer Motion | `y: [-20, 0, -20]`, 3–5s duration, infinite, staggered delays |
| Bingo ball rotate | Framer Motion | `rotate: [0, 5, -5, 0]`, synced with float |
| Hero entrance | Framer Motion | `scale: 0.8 → 1`, spring type, 0.8s |
| Mobile menu | Framer Motion | `opacity + y` slide-in/out via `AnimatePresence` |
| Lucky Roll spinner | Framer Motion | `rotate: 360`, 0.5s linear infinite while rolling |
| Lucky result reveal | Framer Motion | `scale: 0 → 1` pop |
| Winners ticker | CSS keyframe | `translateX(100% → -100%)`, 30s linear infinite |
| Sunburst bg | CSS keyframe | `rotate(0deg → 360deg)`, 60s linear infinite |

---

## Responsive Breakpoints

| Breakpoint | Behaviour |
|---|---|
| < 1024px (mobile/tablet) | Hamburger nav, stacked hero, smaller balls (80px) |
| ≥ 1024px (desktop) | Inline nav links, side-by-side hero layout, larger balls (100px) |

Grid layouts use `auto-fit minmax()` so intermediate sizes adapt without explicit breakpoints.

---

## Iconography

Icons from **Lucide React**:
- `Trophy` — winners ticker, VIP Jackpots perk
- `Users` — player count, Club Events perk
- `Star` — jackpot size display
- `Gift` — Daily Freebies perk
- `Menu` / `X` — hamburger toggle
- `Play` — CTA button inline icon
