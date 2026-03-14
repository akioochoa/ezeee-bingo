# Product Requirements Document — Ezeee Bingo

**Version:** 1.0
**Date:** 2026-03-14
**Status:** Active

---

## Overview

Ezeee Bingo is a high-energy online bingo entertainment platform targeting casual and social gamers. The marketing website serves as the primary acquisition funnel — driving sign-ups, communicating value, and showcasing the game lobby.

---

## Goals

- Convert visitors into registered members via the "Get My Free Card" / "Claim Bonus" CTAs
- Communicate the energy and social nature of the brand
- Showcase active game rooms and jackpot sizes to drive urgency
- Provide a responsive, mobile-first experience

---

## Target Users

| Persona | Description |
|---|---|
| Casual Player | 25–45, plays mobile games socially, drawn to free-to-play hooks |
| Jackpot Seeker | Motivated by large prize pools; responds to FOMO and live stats |
| Social Gamer | Wants community features (chat, events, club tournaments) |

---

## Pages & Sections

### 1. Navigation
- Sticky top bar with logo, nav links (Home, Rooms, Lucky Roll, Perks), and JOIN NOW CTA
- Responsive: collapses to hamburger menu on mobile

### 2. Hero
- Animated bingo balls (Framer Motion float/rotate)
- Headline: "MEMBERSHIP NOW OPEN"
- Tagline emphasising jackpots, freebies, and 24/7 fun
- Primary CTA: "GET MY FREE CARD"
- Secondary CTA: "VIEW LOBBY"

### 3. Live Winners Ticker
- Scrolling marquee showing real-time-style winner announcements
- Builds social proof and urgency

### 4. Active Rooms
- Three room cards: Neon 90 (speed), Golden Gala (mega/featured), Chit-Chat 75 (social/free)
- Shows player count, jackpot size, and price-per-card
- Featured room scaled up with gold border

### 5. Lucky Number Roll
- Interactive widget: click to roll a random number 1–99
- Animated spinner with 1.5s delay before reveal
- Reward hook: win free tickets

### 6. Membership Perks
- Three perks: Daily Freebies, VIP Jackpots, Club Events
- Icon + title + description layout

### 7. Join CTA
- Email capture + "CLAIM BONUS" button
- Reinforces welcome bonus offer

### 8. Footer
- Logo, policy links, copyright

---

## Functional Requirements

| ID | Requirement | Priority |
|---|---|---|
| F-01 | Email capture form in Join section | High |
| F-02 | Lucky Number Roll widget with animation | High |
| F-03 | Responsive nav with mobile hamburger | High |
| F-04 | Smooth scroll to anchor sections | Medium |
| F-05 | Live winners ticker animation | Medium |
| F-06 | Room cards link to game lobby (future) | Low |

---

## Non-Functional Requirements

- **Performance:** Lighthouse score ≥ 85 on mobile
- **Accessibility:** Semantic HTML, sufficient contrast ratios
- **Browser Support:** Last 2 versions of Chrome, Firefox, Safari, Edge
- **Deployment:** Static site via Vercel, auto-deploy on push to `main`

---

## Out of Scope (v1)

- Actual game engine / bingo room functionality
- User authentication / accounts
- Payment processing
- Real-time winner data (ticker is currently mocked)
