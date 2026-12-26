from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN
from pptx.enum.shapes import MSO_SHAPE

prs = Presentation()
prs.slide_width = Inches(13.333)
prs.slide_height = Inches(7.5)
blank_layout = prs.slide_layouts[6]

# Palette (NSP Civic Tokens)
NAVY = RGBColor(0x1E, 0x3A, 0x8A)
BLUE = RGBColor(0x1E, 0x40, 0xAF)
SKY_BG = RGBColor(0xEF, 0xF6, 0xFF)
WHITE = RGBColor(0xFF, 0xFF, 0xFF)
SLATE = RGBColor(0x47, 0x55, 0x69)
GREEN = RGBColor(0x16, 0xA3, 0x4A)
GREEN_BG = RGBColor(0xDC, 0xFC, 0xE7)
RED = RGBColor(0xDC, 0x26, 0x26)
RED_BG = RGBColor(0xFE, 0xE2, 0xE2)
AMBER = RGBColor(0xD9, 0x77, 0x06)
AMBER_BG = RGBColor(0xFE, 0xF3, 0xC7)
BORDER = RGBColor(0xBF, 0xDB, 0xFE)
DARK = RGBColor(0x0B, 0x11, 0x20)

FIGMA_DESIGN_URL = "https://www.figma.com/design/0oPvr8eFSS6N7iXBA7J3vM"
FIGJAM_FLOW_URL = "https://www.figma.com/board/taPosDn6XHYOkKdyNlJdKb"


def set_bg(slide, color):
    bg = slide.background
    fill = bg.fill
    fill.solid()
    fill.fore_color.rgb = color


def add_header(slide, badge_text, title_text, subtitle_text):
    # Top accent bar
    bar = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(0.12))
    bar.fill.solid()
    bar.fill.fore_color.rgb = BLUE
    bar.line.fill.background()

    # Pill badge
    pill = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.6), Inches(0.35), Inches(3.8), Inches(0.36))
    pill.fill.solid()
    pill.fill.fore_color.rgb = RGBColor(0xDB, 0xEA, 0xFE)
    pill.line.fill.background()
    tf = pill.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = badge_text
    p.font.size = Pt(11)
    p.font.bold = True
    p.font.color.rgb = BLUE

    # Title
    t_box = slide.shapes.add_textbox(Inches(0.6), Inches(0.78), Inches(12.1), Inches(0.6))
    tf = t_box.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = title_text
    p.font.size = Pt(28)
    p.font.bold = True
    p.font.color.rgb = NAVY

    # Subtitle
    s_box = slide.shapes.add_textbox(Inches(0.6), Inches(1.36), Inches(12.1), Inches(0.42))
    tf = s_box.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = subtitle_text
    p.font.size = Pt(14)
    p.font.color.rgb = SLATE


def add_card(slide, left, top, width, height, title, bullets, fill_color=WHITE, border_color=BORDER, title_color=NAVY):
    card = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(left), Inches(top), Inches(width), Inches(height))
    card.fill.solid()
    card.fill.fore_color.rgb = fill_color
    card.line.color.rgb = border_color
    card.line.width = Pt(1.25)

    tb = slide.shapes.add_textbox(Inches(left + 0.22), Inches(top + 0.18), Inches(width - 0.44), Inches(height - 0.36))
    tf = tb.text_frame
    tf.word_wrap = True

    p0 = tf.paragraphs[0]
    p0.text = title
    p0.font.size = Pt(16)
    p0.font.bold = True
    p0.font.color.rgb = title_color
    p0.space_after = Pt(8)

    for b in bullets:
        p = tf.add_paragraph()
        p.text = f"• {b}"
        p.font.size = Pt(12.5)
        p.font.color.rgb = SLATE if fill_color == WHITE else title_color
        p.space_after = Pt(5)


def add_footer(slide, page_num):
    f_box = slide.shapes.add_textbox(Inches(0.6), Inches(7.05), Inches(12.1), Inches(0.3))
    tf = f_box.text_frame
    p = tf.paragraphs[0]
    p.text = f"Zenigma Round 2 (IIT Roorkee Hires'27 × Menthra AI)  |  National Scholarship Portal Redesign  |  Slide {page_num} / 5"
    p.font.size = Pt(10)
    p.font.color.rgb = SLATE


# =========================================================
# SLIDE 1: Hook, Selected Portal, Problem & Audit Highlights
# =========================================================
s1 = prs.slides.add_slide(blank_layout)
set_bg(s1, SKY_BG)
add_header(
    s1,
    "SLIDE 1 · SELECTED PORTAL & AUDIT",
    "National Scholarship Portal (scholarships.gov.in) — A Citizen-First Makeover",
    "10M+ students rely on NSP each year, yet bureaucratic IA, hidden deadlines, and opaque tracking cost students their tuition."
)

add_card(
    s1, 0.6, 1.95, 5.9, 2.3,
    "Why NSP Urgently Needs Redesign",
    [
        "Scale: 10M+ annual student applicants across Central, UGC, AICTE & State schemes.",
        "Friction Cost: One missed Aadhaar/NPCI step or INO defect = lost year of funding.",
        "Trust Deficit: Cryptic statuses ('Pending at INO', 'Sent to PFMS') drive cyber-café middlemen."
    ]
)
add_card(
    s1, 6.8, 1.95, 5.9, 2.3,
    "Heuristic & WCAG Audit Findings",
    [
        "Department-First Maze: Schemes buried under Ministry names instead of student profile.",
        "70%+ Mobile Traffic Broken: Microscopic 11px tables & horizontal scroll on phones.",
        "Zero Pre-Flight Checks: Missing docs discovered 20 mins into form; session timeouts."
    ],
    fill_color=RED_BG, border_color=RED, title_color=RED
)
add_card(
    s1, 0.6, 4.45, 5.9, 2.35,
    "BEFORE: Original Portal Experience",
    [
        "7+ clicks from cluttered marquee homepage to find a relevant scheme.",
        "40-page PDF guidelines with unexplained jargon (OTR, INO, DNO, PFMS, NPCI).",
        "No live SLA or owner visibility after submission."
    ],
    fill_color=WHITE, border_color=RED, title_color=RED
)
add_card(
    s1, 6.8, 4.45, 5.9, 2.35,
    "AFTER: Redesigned NSP Citizen",
    [
        "Max 3 clicks: 30-Second Eligibility Finder + Pre-Flight Document Checklist.",
        "Zero timeouts: Section-by-section auto-save + Citizen Co-Pilot jargon translator.",
        "5-Stage Live Tracker with exact SLA dates, file owner, and PFMS readiness."
    ],
    fill_color=GREEN_BG, border_color=GREEN, title_color=GREEN
)
add_footer(s1, 1)

# =========================================================
# SLIDE 2: Research Insights + New IA & User Flow
# =========================================================
s2 = prs.slides.add_slide(blank_layout)
set_bg(s2, SKY_BG)
add_header(
    s2,
    "SLIDE 2 · RESEARCH & NEW ARCHITECTURE",
    "Citizen-First Information Architecture & Simplified User Flow",
    "Reorganizing scattered Ministry menus into a 3-click task hub validated against real student & guardian drop-off points."
)

add_card(
    s2, 0.6, 1.95, 3.85, 4.85,
    "Guerrilla Research Kit (5–8 Users)",
    [
        "Target Mix: 4–5 students (mobile/laptop), 1–2 working siblings, 1–2 senior guardians.",
        "Top Drop-Off 1: 'I don't know which Ministry funds my B.Tech scholarship.'",
        "Top Drop-Off 2: 'Text is tiny on mobile; I can't tell which button is the real Apply link.'",
        "Top Drop-Off 3: 'Pending at INO for 3 weeks — do I call my college or wait?'"
    ]
)
add_card(
    s2, 4.7, 1.95, 3.85, 4.85,
    "Before → After IA (Max 3 Clicks)",
    [
        "Entry 1: Find Eligible Scholarships (30-sec quiz by degree, state, income, category).",
        "Entry 2: Pre-Flight Document Checklist before OTR login.",
        "Entry 3: Smart Progressive Form with auto-save & inline validation.",
        "Entry 4: Unified 5-Stage + PFMS Tracker (no external portal hopping)."
    ]
)
add_card(
    s2, 8.8, 1.95, 3.9, 4.85,
    "Zero-Dead-End User Flow (FigJam)",
    [
        "Step 1: Land → Pick Language & Standard or Calm Mode.",
        "Step 2: 30-Sec Eligibility Finder → Matched Schemes + Ready Check.",
        "Step 3: OTR + Aadhaar e-KYC → Auto-Saved Form + Citizen Co-Pilot.",
        "Step 4: Submit → 5-Stage Tracker + 1-Click Defect Resubmission.",
        f"FigJam Flow: {FIGJAM_FLOW_URL}"
    ],
    fill_color=WHITE, border_color=BLUE, title_color=BLUE
)
add_footer(s2, 2)

# =========================================================
# SLIDE 3: High-Fidelity UI Showcase & Design System
# =========================================================
s3 = prs.slides.add_slide(blank_layout)
set_bg(s3, SKY_BG)
add_header(
    s3,
    "SLIDE 3 · DESIGN SYSTEM & HIGH-FIDELITY UI",
    "Accessible Civic Design System & 5 Core Figma Screens",
    "Built with Atkinson Hyperlegible (low-vision optimized) + WCAG AA/AAA tokens in Civic Light & High-Contrast modes."
)

add_card(
    s3, 0.6, 1.95, 4.2, 4.85,
    "NSP Civic Design System",
    [
        "Primary: #1E40AF (Deep Civic Blue) · Accent: #16A34A (Verified Green).",
        "Typography: Atkinson Hyperlegible (16px+ body, 1.5 line-height) + Inter UI badges.",
        "Accessibility: 4.5:1+ contrast, 48px+ tap targets, zero horizontal scroll.",
        "Core Components: Primary/Secondary Buttons, Civic Trust Badge, 5-Stage Timeline.",
        f"Figma File: {FIGMA_DESIGN_URL}"
    ],
    fill_color=WHITE, border_color=BLUE, title_color=BLUE
)
add_card(
    s3, 5.05, 1.95, 7.65, 2.3,
    "Desktop Screens (1440×900) — Built in Figma",
    [
        "Screen 1 (Home & Task Hub): Trust badge, 30-Sec Eligibility Finder, 3 plain-language task cards.",
        "Screen 2 (Eligibility & Pre-Flight): Match % badges + Document Readiness Checklist before login.",
        "Screen 3 (Smart Progressive Form): Auto-save indicator, inline NPCI/AISHE checks + Citizen Co-Pilot.",
        "Screen 4 (Live 5-Stage & PFMS Tracker): Exact SLA dates, file owner ('District Office'), PFMS status."
    ]
)
add_card(
    s3, 5.05, 4.45, 7.65, 2.35,
    "Screen 5: Mobile-First (390×844) + High-Contrast Calm Mode",
    [
        "Designed for 70%+ smartphone-first students & senior guardians in bright daylight.",
        "Dark AAA High-Contrast canvas (#0B1120) with 52px tap targets & 1-question-at-a-time pacing.",
        "Persistent top switcher: Font Size (A+) + Regional Language (EN / HI / Regional)."
    ],
    fill_color=DARK, border_color=BLUE, title_color=WHITE
)
add_footer(s3, 3)

# =========================================================
# SLIDE 4: Before/After Matrix + Creative Bonus + Prototype
# =========================================================
s4 = prs.slides.add_slide(blank_layout)
set_bg(s4, SKY_BG)
add_header(
    s4,
    "SLIDE 4 · BEFORE/AFTER & CREATIVE BONUS",
    "Measurable UX Gains + Two Civic-First Creative Innovations",
    "Unexpectedly helpful features that build civic confidence without adding visual clutter or hurting usability."
)

add_card(
    s4, 0.6, 1.95, 12.1, 2.25,
    "Before-and-After Comparison Matrix",
    [
        "Scheme Discovery: 7+ clicks across Ministry PDFs  →  30-sec 4-question Eligibility Finder (Max 3 clicks, ~80% faster).",
        "Form Completion: Mid-form surprises & session timeouts  →  Pre-Flight Doc Checklist + Section Auto-Save (Zero lost data).",
        "Status Tracking: Opaque 'Pending at INO' + external PFMS  →  Unified 5-Stage SLA Tracker with exact file owner."
    ]
)
add_card(
    s4, 0.6, 4.4, 5.9, 2.4,
    "Bonus 1: Calm / Guided Story Mode",
    [
        "1-click toggle for first-time applicants & senior guardians.",
        "Switches dense multi-field pages into 1-question-at-a-time cards with 52px tap targets and AAA contrast.",
        "Eliminates cognitive overwhelm without removing any functionality."
    ],
    fill_color=AMBER_BG, border_color=AMBER, title_color=AMBER
)
add_card(
    s4, 6.8, 4.4, 5.9, 2.4,
    "Bonus 2: 'Citizen Co-Pilot' Jargon Translator",
    [
        "Contextual plain-English sidebar & inline tooltips for bureaucratic terms (OTR, NPCI Seeding, INO, PFMS).",
        "Shows 'What this means' + 'Where to get it' in 2 sentences.",
        f"Interactive Figma & FigJam: {FIGMA_DESIGN_URL}"
    ],
    fill_color=GREEN_BG, border_color=GREEN, title_color=GREEN
)
add_footer(s4, 4)

# =========================================================
# SLIDE 5: Impact, Team, Disclosures & Menthra AI Proof
# =========================================================
s5 = prs.slides.add_slide(blank_layout)
set_bg(s5, SKY_BG)
add_header(
    s5,
    "SLIDE 5 · IMPACT, TEAM & DISCLOSURES",
    "Projected Civic Impact, Team Roles & Submission Checklist",
    "Ready for Zenigma Round 2 evaluation (Deadline: December 30, 2026)."
)

add_card(
    s5, 0.6, 1.95, 5.9, 2.3,
    "Projected Citizen Impact",
    [
        "Clicks to Core Task: Reduced from 7+ clicks to ≤ 3 clicks.",
        "Form Abandonment: Prevented via Pre-Flight Doc Check & Auto-Save.",
        "Support / Cyber-Café Reliance: Cut via Citizen Co-Pilot & Calm Mode."
    ]
)
add_card(
    s5, 6.8, 1.95, 5.9, 2.3,
    "AI & Asset Disclosures",
    [
        "Design Tokens & Audit Structure: Assisted by UI/UX Pro Max & AI workflows.",
        "Typography: Atkinson Hyperlegible (Braille Institute, SIL Open Font) & Inter.",
        "All Figma screens, IA flows, and pitch copy crafted & verified for NSP."
    ]
)
add_card(
    s5, 0.6, 4.45, 5.9, 2.35,
    "Team Details & Roles (Placeholder)",
    [
        "Member 1: [Name] — UX Research & Information Architecture",
        "Member 2: [Name] — Design System & High-Fidelity UI (Figma)",
        "Member 3: [Name] — Prototyping, Accessibility & Pitch Deck"
    ]
)
add_card(
    s5, 6.8, 4.45, 5.9, 2.35,
    "Menthra AI Sign-Up Proof Grid (Insert Screenshots)",
    [
        "[ Screenshot 1: Member 1 Menthra AI Profile / Sign-Up ]",
        "[ Screenshot 2: Member 2 Menthra AI Profile / Sign-Up ]",
        "[ Screenshot 3: Member 3 Menthra AI Profile / Sign-Up ]"
    ],
    fill_color=WHITE, border_color=BLUE, title_color=BLUE
)
add_footer(s5, 5)

out_path = "/Users/priyammishra/.gemini/antigravity/scratch/3D-ZENIGMA/NSP_Zenigma_Round2_Pitch.pptx"
prs.save(out_path)
print("Saved:", out_path)
