# Sanchar Saathi — “One Phone, One Day” 3D Redesign

**Zenigma · IIT Roorkee (Design Studio / E-Cell) · Government Websites: A Digital Makeover**  
**Target Portal:** [sancharsaathi.gov.in](https://sancharsaathi.gov.in/) (Department of Telecommunications, Ministry of Communications, Government of India)  
**Repository:** [github.com/PriyamMishra853/3D-ZENIGMA](https://github.com/PriyamMishra853/3D-ZENIGMA)  
**Live Deployment:** `[Paste live Vercel URL here]` (`vercel.json` configured)

---

## Core Concept: “One Phone, One Day”

One consistent 3D smartphone stays with the visitor while scrolling through a single day in the life of **Meera** (a college student) and **Dadaji** (a first-time senior user). Every everyday telecom problem maps directly to a Sanchar Saathi service — with camera zooms, clear proof counters, and an instant action button.

Three UX guardrails ensure storytelling never slows urgent tasks:
1. **Sticky Quick Task Dock** (`Report Fraud`, `Block Phone`, `My Numbers`, `Check IMEI`, `AI Helper`) reaches every critical task in one tap from Frame 1.
2. **Lite / Simple Mode** disables WebGL 3D and heavy motion; it activates automatically when `prefers-reduced-motion` is enabled.
3. **Repeatable 4-Beat Rhythm** for every scene: *Problem → Zoom → Proof Number → Action Button*.

---

## Screenshots

| Desktop Hero (3D Phone + Quick Dock) | Mobile (390×844 · 0px Overflow) |
| :---: | :---: |
| ![Desktop Hero](docs/screenshots/hero-desktop.png) | ![Mobile Hero](docs/screenshots/hero-mobile.png) |

| Mandatory Red 1930 Safety Fork | CEIR 3D Scroll Scene |
| :---: | :---: |
| ![1930 Safety Fork](docs/screenshots/safety-fork-1930.png) | ![CEIR 3D Scene](docs/screenshots/ceir-3d-scene.jpg) |

| Full Hindi (हिंदी) Mode | 9-Tool Accessibility Panel |
| :---: | :---: |
| ![Hindi Chakshu Scene](docs/screenshots/chakshu-hindi.png) | ![Accessibility Panel](docs/screenshots/accessibility-panel.png) |

| 17 Scannable Awareness Guides | WhatsApp-Style FAQ Chat |
| :---: | :---: |
| ![Awareness Guides](docs/screenshots/awareness-17-guides.jpg) | ![WhatsApp FAQ Chat](docs/screenshots/whatsapp-faq-chat.jpg) |

---

## Key Features Implemented

- **Controlled 3D Scroll Stage (`src/components/three/SancharPhone3D.tsx`)**: Procedural React Three Fiber smartphone with per-scene animations (8 orbiting hero service spheres, Chakshu crimson waveform + magnifying lens, 7-day spam ring, CEIR translucent shield, fanned-out TAFCOP SIM cards, back X-ray IMEI flip, RICWIN globe, trusted shield tick) + `ErrorBoundary` fallback.
- **Interactive Auto-Changing Banner Stage**: All 8 official Sanchar Saathi banners + 3D concept banner with Pause/Play, Previous/Next, indicator dots, and direct action CTAs (zero cropped edges).
- **Complete Official Content Preserved**:
  - Government of India Emblem & Sanchar Saathi Logo
  - Hon'ble Union Minister **Shri Jyotiraditya M. Scindia** & Hon'ble MoS **Dr. Pemmasani Chandra Sekhar** (flat, un-distorted portraits)
  - All 8 Citizen Centric Services with headline portal counters (`15.03L` inputs, `63.07L` actions, `66.78L` blocked, `41.06L` traced, `477.82L` received, `445.62L` resolved)
  - All **17** **Keep Yourself Aware** guides (including English & Hindi *Tales of Sanchar Sakhi*)
  - All 9 **Walkthrough Videos** & all 9 searchable **FAQ Groups** (WhatsApp-style chat UI)
  - **Impact Statistics** with animated visitor count-up, pulsing regional India map, Current / Trend / Daily tabs, and State/UT CEIR + LSA TAFCOP tables
  - **Mobile App** section (`2.8Cr+` Play Store, `23L+` App Store, circle adoption cards)
  - **Recovered Phones Gallery** using real field photos
  - All 11 **Official Useful Partner Logos** in dual-row marquee + complete **Footer** (`help-sancharsaathi@gov.in`, `011-20907480`, Safe-to-Host badge, all 13 links)
- **Full 9-Tool Accessibility Panel**: Simple/Lite Mode, Text Size (`A−` / Default / `A+`, 88%–135%), Saturation slider, High Contrast, Invert Colors, Highlight Links, Hide Images, Big Cursor, Reset All.
- **Interactive Guided Form Flow (`src/components/modals/GuidedFormModal.tsx`)**: Mandatory **Money Already Lost? → Call 1930** red safety fork for Chakshu Fraud & RICWIN, followed by `1 Details → 2 Verify OTP → 3 Review → Done + Request ID`.
- **Dedicated AI Helper Page (`src/components/pages/AiHelperPage.tsx`)**: Reactive 3D AI mascot (`Idle` / `Thinking` / `Replying`) that routes plain-language problems to the exact service while reminding citizens never to share OTP, password, Aadhaar, or bank details.
- **In-App UX Case Study Modal** (`Case Study` / `UX Case Study`): Website Selection, Heuristic & WCAG 2.2 AA Audit, Personas, IA & Flows, Before/After, and Generative AI Disclosure.

---

## Visual System & Verified WCAG Contrast

| Token | Hex | Computed Contrast | Usage |
| --- | --- | --- | --- |
| Deep Navy | `#0B1F4D` | `15.9:1` AAA on `#FFFFFF` | Primary identity, headers, footer |
| Action Blue | `#1457D9` | `6.2:1` AA with `#FFFFFF` | Primary CTAs, active states, CEIR |
| Saffron Accent | `#F59E0B` | `7.4:1` AAA with `#0B1F4D` | Focus rings, highlights, accents |
| Safe Green | `#15803D` | `5.0:1` AA with `#FFFFFF` | Verified ticks, KYM, success |
| Alert Red | `#B91C1C` | `6.5:1` AA with `#FFFFFF` | 1930 emergency fork, fraud alerts |
| Off-White Canvas | `#F4F7FC` | `14.8:1` AAA with `#0B1F4D` | Clean reading surface |
| Typography | `Noto Sans` + `Noto Sans Devanagari` + `JetBrains Mono` | `16px` base (scalable `88%–135%`) | `44px+` minimum touch targets |

---

## Local Setup & Production Build

```bash
npm install
npm run dev
```

Verify TypeScript & build for production:

```bash
npm run build
npm run preview
```

Deploy to Vercel (`vercel.json` included with SPA rewrite and security headers):

```bash
npx vercel --prod
```

---

## Documentation

- [docs/COMPETITION_DELIVERABLES.md](docs/COMPETITION_DELIVERABLES.md) — Zenigma IIT Roorkee case study
- [docs/ARCHITECTURE_USERFLOW_WIREFRAMES.md](docs/ARCHITECTURE_USERFLOW_WIREFRAMES.md) — User Flow, IA, Technical Architecture & Wireframes
- `docs/deliverables/charts/` — 7 high-DPI UX, IA, User Flow, Wireframe, Architecture, Design System & Persona charts (`01`–`07`)
- `docs/diagrams/` — Sitemap & User Flow diagrams
- `docs/screenshots/` — Live desktop & mobile captures
- `archive-nsp/` — Previous repository draft preserved locally

---

## Data Honesty & Generative AI Disclosure (Zenigma T&Cs)

- **Data Note:** Headline service counters (`66.78L`, `41.06L`, `63.07L`, `15.03L`, `477.82L`, `445.62L`) mirror portal snapshots. Two visitor snapshots exist: `33,64,95,341` (earlier code/capture) and `33,77,02,255` (newer live portal capture), both stamped `16-12-2026 10:13:42`. State/UT, LSA, circle-wise tables, trend curves, and task-time targets are **illustrative samples / design targets**, not measured user-testing results.
- **Team-Owned:** “One Phone, One Day” storyline, citizen-needs IA, heuristic audit, persona framing, real Sanchar Saathi asset curation, and product direction.
- **AI-Assisted:** 4 custom soft matte 3D isometric banner illustrations (`public/images/banners/`, no real people, logos, or emblems) and accelerated React/Three.js/Tailwind frontend prototyping and documentation formatting.
