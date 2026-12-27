# Sanchar Saathi — “One Phone, One Day” 3D Redesign

**Zenigma · IIT Roorkee · Government Websites: A Digital Makeover**  
**Target Portal:** [sancharsaathi.gov.in](https://sancharsaathi.gov.in/) (Department of Telecommunications, Ministry of Communications, Government of India)  
**Repository:** [github.com/PriyamMishra853/3D-ZENIGMA](https://github.com/PriyamMishra853/3D-ZENIGMA)

---

## Core Concept: “One Phone, One Day”

One consistent 3D smartphone stays with the visitor while they scroll through a single day in the life of **Meera** (a college student) and **Dadaji** (a first-time senior user). Every everyday problem they encounter maps to one Sanchar Saathi service — with camera zooms, clear proof numbers, and an instant action button.

Three design rules ensure storytelling never slows down urgent tasks:
1. **Sticky Quick Task Dock** (`Report Fraud`, `Block Phone`, `My Numbers`, `Check IMEI`, `UX Study`) reaches every critical task in one tap from Frame 1.
2. **Simple Mode** turns off 3D and motion and displays crisp high-contrast static visuals; it activates automatically when `prefers-reduced-motion` is enabled.
3. **Repeatable 4-Beat Structure** for every scene: *Problem → Zoom → Proof Number → Action Button*.

---

## Key Features Implemented

- **Controlled 3D Scroll Stage (`src/components/three/SancharPhone3D.tsx`)**: Procedural React Three Fiber smartphone with per-scene animations (7 orbiting service spheres, Chakshu crimson waveform + magnifying lens, 7-day spam ring, CEIR translucent shield, fanned-out TAFCOP SIM tray, back X-ray IMEI flip, RICWIN globe, impact dot constellation) + ErrorBoundary fallback.
- **Interactive Auto-Changing Banner Stage**: All 8 official Sanchar Saathi banners + 3D concept banner with Pause/Play, Previous/Next, progress dots, and direct action CTAs.
- **Zero Missing Features / Complete Content Checklist**:
  - Official Government of India Emblem & Sanchar Saathi Logo
  - Hon'ble Union Minister **Shri Jyotiraditya M. Scindia** & Hon'ble MoS **Dr. Pemmasani Chandra Sekhar** (calm flat layout, zero 3D distortion on real people)
  - All 8 Citizen Centric Services with live stats (`15.03L` inputs, `63.07L` actions, `66.78L` blocked, `41.06L` traced, `477.82L` received, `445.62L` resolved)
  - All 16+ **Keep Yourself Aware** guides (including English & Hindi *Tales of Sanchar Sakhi*) with official icons
  - All 9 **Walkthrough Videos** & all 9 searchable **FAQ Groups**
  - **Impact Statistics** with Current / Trend / Daily Trend views, State/UT CEIR table & LSA TAFCOP table
  - **Mobile App** section (`2.8Cr+` Play Store, `23L+` App Store, circle-wise adoption)
  - **Recovered Phones Gallery** (Grid / Strip toggle using real field photos)
  - All 11 **Official Useful Partner Logos** (C-DOT, DoT, Digital Bharat Nidhi, Telecom eServices, TEC, I4C, Digital Police, Tarang Sanchar, MyGov, UMANG, data.gov.in)
  - Complete **Footer** (`help-sancharsaathi@gov.in`, `011-20907480`, `33,64,95,341` visitors, `16-12-2026 10:13:42`, Safe-to-Host badge, all 13 links)
- **Full 9-Tool Accessibility Panel**: High Contrast, Invert, Saturation slider, Text Size (A− / Default / A+), Highlight Links, Hide Images, Big Cursor, Simple Mode, Reset All.
- **Interactive Guided Form Flow**: Mandatory **Money Already Lost? → Call 1930** red safety fork, followed by `1 Details → 2 Verify OTP → 3 Review → Done + Request ID`.
- **Non-Blocking AI Helper Drawer**: Routes plain-language problems to the exact service while reminding citizens never to share OTP, password, Aadhaar, or bank details.
- **In-App Competition Deliverables Hub** (`UX Case Study` button): Website Selection, Heuristic & WCAG 2.2 AA Audit, Personas & Task Benchmarks, IA & User Flow Diagrams, Desktop/Mobile Wireframes, Before/After comparison using real screenshots, and Generative AI Disclosure.

---

## Documentation & Deliverables

- [docs/COMPETITION_DELIVERABLES.md](docs/COMPETITION_DELIVERABLES.md) — Full Zenigma IIT Roorkee case study
- [docs/ARCHITECTURE_USERFLOW_WIREFRAMES.md](docs/ARCHITECTURE_USERFLOW_WIREFRAMES.md) — User Flow, Workflow, Information Architecture, System Architecture & Wireframes
- `docs/diagrams/` — Original User Flow & Site Architecture diagrams
- `archive-nsp/` — Previous repository draft preserved cleanly

---

## Design System Tokens

| Token | Value | Usage |
| --- | --- | --- |
| Deep Navy | `#0B1F4D` | Primary identity, headers, footer |
| Action Blue | `#1457D9` | Primary CTAs, active states |
| Saffron Accent | `#F59E0B` | Highlights, focus rings, accents only |
| Safe Green | `#15803D` | Verified ticks, recovery stats, success |
| Alert Red | `#B91C1C` | 1930 emergency fork, fraud alerts |
| Off-White Canvas | `#F7F9FC` | Clean reading surface |
| Typography | `Noto Sans` + `Noto Sans Devanagari` + `JetBrains Mono` | 18px+ body readability, 48px+ touch targets |

---

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

---

## Generative AI Disclosure (Zenigma Contest T&Cs)

In accordance with Zenigma IIT Roorkee rules, generative AI was transparently used for:
- 4 custom soft matte 3D isometric banner illustrations (`public/images/banners/`), created with no real people, logos, or government emblems.
- Accelerated React + Three.js + Tailwind frontend prototyping, documentation formatting, and accessibility scaffolding.
- Core UX thinking, “One Phone, One Day” storyline, citizen-needs IA, audit criteria, personas, and real Sanchar Saathi asset curation remain the team's own work.
