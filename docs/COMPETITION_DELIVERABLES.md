# Zenigma IIT Roorkee — Competition Deliverables
## Sanchar Saathi (`sancharsaathi.gov.in`) Digital Makeover

### 1. Website Selection & Redesign Justification
**Selected Portal:** Sanchar Saathi — Department of Telecommunications (DoT), Ministry of Communications, Government of India (`33,64,95,341` visitors, last updated `16-12-2026 10:13:42`).

**Why it urgently needs a makeover:**
- Sanchar Saathi protects Indian mobile subscribers from KYC scams, stolen phones, fraudulent SIMs, spoofed `+91` international calls, and fake bank helplines.
- However, the existing homepage prioritizes internal acronyms (`CEIR`, `TAFCOP`, `UCC`, `RICWIN`, `KYM`) over human problems, hides urgent tools behind banners and a tall leadership rail, and obscures cards on laptops with a heavy bottom cookie bar.
- Citizens in panic (just lost a phone or received a scam call) need clarity, calm guidance, and **one-tap access** — not bureaucratic dropdowns.

### 2. UI/UX Audit & Problem Identification (Nielsen Heuristics + WCAG 2.2 AA)
1. **Match Between System & Real World (`WCAG 3.1.5`) — Critical:** Acronyms replace plain-language actions. *Fix:* Reorganized into **Report · Protect · Check · Learn**.
2. **Flexibility & Efficiency (`WCAG 2.4.1`) — Critical:** Urgent tasks sit below the viewport fold. *Fix:* Persistent **Quick Task Dock** on frame 1.
3. **Error Prevention (`WCAG 3.3.4`) — High:** Victims who already lost money may mistakenly file a preventive Chakshu report. *Fix:* Mandatory **“Money already lost? → Call 1930 at once”** red fork.
4. **Aesthetic & Minimalist Design (`WCAG 1.4.10`) — High:** Heavy cookie banner + uniform cards hide priority. *Fix:* Non-blocking cookie drawer + color-coded visual storytelling.
5. **Help & Documentation (`WCAG 2.4.6`) — Medium:** Videos and FAQs are separated from their services. *Fix:* Contextual video buttons and 3-step checklists inside every scene.
6. **Motion & Accessibility Inclusivity (`WCAG 2.3.3`) — High:** Rich 3D portals must never exclude low-vision or reduced-motion users. *Fix:* All 9 Accessibility tools + automatic **Simple Mode**.

### 3. User Research & Pain-Point Analysis
- **Persona A — Meera (20, College Student):** Lost phone in an auto, bombarded by promo SMS, buys second-hand phones. Needs plain terms (“Block Phone”, “Check IMEI”) and quick checklists.
- **Persona B — Dadaji (68, Retired Senior):** First-time smartphone user, fears fake KYC calls, needs large readable text (`18px+`), Hindi/English switching, and a clear 1930 safety warning.
- **Testing Protocol (Target):** Test 5–8 participants (including 2 seniors) on blocking a phone, reporting a scam call, checking an IMEI, and locating 1930 — comparing time-on-task and errors before vs. after.

### 4. Redesigned Information Architecture & Navigation
See full diagrams and ASCII wireframes in [ARCHITECTURE_USERFLOW_WIREFRAMES.md](ARCHITECTURE_USERFLOW_WIREFRAMES.md) and embedded images in `docs/diagrams/`.

### 5. High-Fidelity Visual System
- **Deep Navy** `#0B1F4D` · **Action Blue** `#1457D9` · **Saffron** `#F59E0B` · **Safe Green** `#15803D` · **Alert Red** `#B91C1C` · **Off-White** `#F7F9FC`
- **Typography:** `Noto Sans` + `Noto Sans Devanagari` (`16px` base scalable to `135%`), `JetBrains Mono` for IMEI/Request IDs, `44px+` minimum touch targets.

### 6. Before-and-After Comparison
Real screenshots captured from `sancharsaathi.gov.in` are stored in `public/images/original/` and paired side-by-side with our redesigned views inside the app’s **UX Case Study → Before / After** tab.

### 7. Originality & Generative AI Disclosure
Transparently disclosed per Zenigma T&Cs:
- **Team-Owned:** “One Phone, One Day” storyline, citizen-needs IA, audit scoring, personas, asset curation, and product direction.
- **AI-Assisted:** 4 soft matte 3D isometric banner illustrations (`public/images/banners/`) and accelerated React/Three.js frontend prototyping.
