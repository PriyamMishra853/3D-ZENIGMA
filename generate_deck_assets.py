import os
import textwrap
from PIL import Image, ImageDraw, ImageFont

OUT = "/Users/priyammishra/.gemini/antigravity/scratch/3D-ZENIGMA/assets"
os.makedirs(OUT, exist_ok=True)

AVENIR = "/System/Library/Fonts/Avenir Next.ttc"
NY_ITALIC = "/System/Library/Fonts/NewYorkItalic.ttf"

def f_sans(size, bold=False):
    # Avenir Next.ttc: index 0=Bold, 1=Bold Italic, 2=Demi Bold, 5=Medium, 7=Regular (varies, let's keep safe)
    idx = 0 if bold else 7
    try:
        return ImageFont.truetype(AVENIR, size, index=idx)
    except Exception:
        return ImageFont.truetype(AVENIR, size)

def f_semi(size):
    try:
        return ImageFont.truetype(AVENIR, size, index=2)
    except Exception:
        return f_sans(size, True)

def f_serif(size):
    try:
        return ImageFont.truetype(NY_ITALIC, size)
    except Exception:
        return f_sans(size, True)

# Palette
NAVY = "#0B1430"
NAVY_SOFT = "#15234B"
IVORY = "#FAF9F6"
WHITE = "#FFFFFF"
BLUE = "#1D4ED8"
BLUE_SOFT = "#DBEAFE"
EMERALD = "#059669"
EMERALD_SOFT = "#D1FAE5"
RED = "#DC2626"
RED_SOFT = "#FEE2E2"
AMBER = "#D97706"
AMBER_SOFT = "#FEF3C7"
SLATE = "#475569"
MUTED = "#94A3B8"
BORDER = "#E2E8F0"

# ==========================================================
# 1. BEFORE vs AFTER HERO VISUAL MOCKUP (2000 x 860)
# ==========================================================
def make_before_after():
    W, H = 2000, 860
    img = Image.new("RGBA", (W, H), NAVY)
    d = ImageDraw.Draw(img)

    # LEFT: Legacy Cluttered Portal
    d.rounded_rectangle([30, 30, 955, 830], radius=28, fill="#1E293B", outline="#475569", width=2)
    # Tag
    d.rounded_rectangle([58, 56, 390, 100], radius=22, fill=RED_SOFT)
    d.text((78, 66), "BEFORE  ·  LEGACY NSP PORTAL", font=f_semi(18), fill=RED)

    # Legacy browser window
    d.rounded_rectangle([58, 122, 927, 742], radius=16, fill="#F1F5F9", outline="#CBD5E1", width=2)
    d.rounded_rectangle([58, 122, 927, 166], radius=16, fill="#E2E8F0")
    d.rectangle([58, 150, 927, 166], fill="#E2E8F0")
    for cx, col in [(84, "#EF4444"), (108, "#F59E0B"), (132, "#10B981")]:
        d.ellipse([cx-6, 138, cx+6, 150], fill=col)
    d.rounded_rectangle([162, 132, 620, 156], radius=8, fill="#FFFFFF")
    d.text((178, 136), "scholarships.gov.in / home (Legacy)", font=f_sans(13), fill=SLATE)

    # Cluttered scrolling marquee
    d.rectangle([58, 166, 927, 204], fill="#FEF08A")
    d.text((74, 176), "NEW: Circular_Rev_2026.pdf   |   Last Date Extended*   |   Download INO Manual v4.2...", font=f_sans(14, True), fill="#854D0E")

    # Confusing ministry sidebar + dense table
    d.rectangle([76, 224, 300, 718], fill="#E2E8F0", outline="#CBD5E1", width=1)
    d.text((92, 240), "MINISTRY MENUS", font=f_semi(13), fill="#334155")
    for i, item in enumerate(["Min. of Minority Affairs", "Dept. of Empowerment", "UGC / AICTE Schemes", "State Nodal Links", "PFMS External Site", "40-Page Guidelines PDF", "FAQ (2021 Archive)"]):
        y = 276 + i * 54
        d.rounded_rectangle([88, y, 288, y+40], radius=6, fill="#FFFFFF", outline="#94A3B8", width=1)
        d.text((100, y+12), item, font=f_sans(13), fill="#334155")

    # Dense broken table area
    d.rectangle([320, 224, 908, 490], fill="#FFFFFF", outline="#CBD5E1", width=1)
    d.text((338, 240), "Scheme List (Horizontal Scroll Required)", font=f_semi(14), fill=RED)
    for r in range(6):
        y = 276 + r * 32
        col = "#F8FAFC" if r % 2 == 0 else "#FFFFFF"
        d.rectangle([332, y, 896, y+26], fill=col, outline="#E2E8F0", width=1)
        d.text((342, y+6), f"Scheme_Code_00{r+1}  |  OTR/NPCI Req  |  INO Pending  |  View PDF (12MB)", font=f_sans(11), fill="#64748B")

    # Error callout cards
    for bx, by, lbl in [(320, 520, "1. 7+ clicks to find eligibility"), (625, 520, "2. Microscopic 11px tables"), (320, 590, "3. Sudden session timeouts"), (625, 590, "4. Zero plain-English help")]:
        d.rounded_rectangle([bx, by, bx+282, by+52], radius=10, fill=RED_SOFT, outline=RED, width=2)
        d.text((bx+14, by+16), lbl, font=f_semi(15), fill=RED)

    d.text((58, 766), "Average student task time: ~22 mins  ·  High cyber-café dependency", font=f_semi(18), fill="#FCA5A5")

    # RIGHT: Redesigned NSP Citizen
    d.rounded_rectangle([1045, 30, 1970, 830], radius=28, fill="#10204A", outline="#3B82F6", width=2)
    d.rounded_rectangle([1073, 56, 1445, 100], radius=22, fill=EMERALD_SOFT)
    d.text((1093, 66), "AFTER  ·  NSP CITIZEN REDESIGN", font=f_semi(18), fill=EMERALD)

    # Modern browser window
    d.rounded_rectangle([1073, 122, 1942, 742], radius=18, fill=IVORY, outline="#93C5FD", width=2)
    # Floating pill nav
    d.rounded_rectangle([1185, 148, 1830, 200], radius=26, fill=WHITE, outline="#CBD5E1", width=1)
    d.rounded_rectangle([1202, 160, 1230, 188], radius=8, fill=NAVY)
    d.text((1210, 164), "N", font=f_sans(15, True), fill=WHITE)
    d.text((1242, 165), "NSP Citizen", font=f_semi(15), fill=NAVY)
    d.text((1375, 165), "Discover    Checklist    Form    Tracker", font=f_sans(13), fill=SLATE)
    d.rounded_rectangle([1680, 160, 1812, 188], radius=14, fill=EMERALD_SOFT)
    d.text((1695, 166), "Calm Mode", font=f_semi(12), fill=EMERALD)

    # Editorial Split Hero Left
    d.rounded_rectangle([1108, 240, 1412, 272], radius=16, fill=EMERALD_SOFT)
    d.text((1124, 247), "OFFICIAL  ·  10M+ STUDENTS", font=f_semi(12), fill=EMERALD)
    d.text((1108, 294), "Scholarships", font=f_sans(44, True), fill=NAVY)
    d.text((1108, 344), "without the", font=f_sans(44, True), fill=NAVY)
    d.text((1108, 396), "bureaucratic maze.", font=f_serif(46), fill=BLUE)
    d.text((1108, 466), "Answer 4 quick questions. Match with", font=f_sans(16), fill=SLATE)
    d.text((1108, 490), "Central, AICTE & State grants instantly.", font=f_sans(16), fill=SLATE)

    # Button-in-button CTA
    d.rounded_rectangle([1108, 540, 1410, 598], radius=29, fill=NAVY)
    d.text((1134, 558), "See Matched Schemes", font=f_semi(16), fill=WHITE)
    d.ellipse([1356, 549, 1396, 589], fill="#2563EB")
    d.line([(1368, 576), (1384, 560)], fill=WHITE, width=3)
    d.line([(1373, 560), (1384, 560), (1384, 571)], fill=WHITE, width=3)

    # Double-Bezel Eligibility Finder Right
    d.rounded_rectangle([1476, 238, 1906, 628], radius=24, fill="#E2E8F0")
    d.rounded_rectangle([1486, 248, 1896, 618], radius=18, fill=WHITE)
    d.text((1514, 274), "30-Sec Eligibility Finder", font=f_semi(20), fill=NAVY)
    d.rounded_rectangle([1770, 270, 1872, 300], radius=15, fill=EMERALD_SOFT)
    d.text((1784, 277), "3 Matches", font=f_semi(12), fill=EMERALD)

    for i, (lbl, val) in enumerate([
        ("EDUCATION LEVEL", "Undergraduate (B.Tech / B.A.)"),
        ("DOMICILE STATE", "Uttarakhand"),
        ("FAMILY INCOME", "Under Rs. 2.5 Lakh / yr"),
        ("CATEGORY", "All Eligible Groups")
    ]):
        y = 326 + i * 68
        d.text((1514, y), lbl, font=f_semi(11), fill=SLATE)
        d.rounded_rectangle([1514, y+18, 1868, y+56], radius=10, fill=IVORY, outline="#CBD5E1", width=1)
        d.text((1530, y+28), val, font=f_sans(14), fill=NAVY)

    # Bottom KPI chips inside mockup
    for kx, big, sub in [(1108, "≤ 3 Clicks", "Max to apply"), (1390, "Auto-Saved", "Zero timeouts"), (1672, "AAA Mode", "Senior friendly")]:
        d.rounded_rectangle([kx, 650, kx+236, 718], radius=14, fill=WHITE, outline="#CBD5E1", width=1)
        d.text((kx+18, 662), big, font=f_semi(18), fill=NAVY)
        d.text((kx+18, 690), sub, font=f_sans(12), fill=EMERALD)

    d.text((1073, 766), "Average student task time: ~4 mins (-82%)  ·  Direct self-service", font=f_semi(18), fill="#6EE7B7")

    # Center arrow badge (crisp vector arrow)
    d.ellipse([962, 392, 1038, 468], fill=BLUE, outline=WHITE, width=4)
    d.line([(984, 430), (1016, 430)], fill=WHITE, width=5)
    d.line([(1004, 417), (1017, 430), (1004, 443)], fill=WHITE, width=5)

    img.save(os.path.join(OUT, "before_after_hero.png"))

# ==========================================================
# 2. HEURISTIC SCORECARD CHART (1600 x 820)
# ==========================================================
def make_heuristic_chart():
    W, H = 1600, 820
    img = Image.new("RGBA", (W, H), WHITE)
    d = ImageDraw.Draw(img)

    d.text((54, 42), "HEURISTIC & ACCESSIBILITY BENCHMARK (SCORE / 100)", font=f_semi(17), fill=BLUE)
    d.text((54, 72), "Legacy NSP vs. Redesigned NSP Citizen", font=f_sans(34, True), fill=NAVY)

    # Legend
    d.rounded_rectangle([1140, 62, 1166, 88], radius=6, fill="#FCA5A5")
    d.text((1178, 64), "Legacy Portal", font=f_semi(16), fill=SLATE)
    d.rounded_rectangle([1335, 62, 1361, 88], radius=6, fill=EMERALD)
    d.text((1373, 64), "NSP Citizen", font=f_semi(16), fill=NAVY)

    metrics = [
        ("Wayfinding & Citizen-First IA", 26, 94),
        ("WCAG Contrast & Readability", 34, 96),
        ("Mobile Responsiveness (70% Users)", 22, 95),
        ("Error Prevention & Auto-Save", 28, 92),
        ("Status Trust & PFMS Clarity", 31, 93),
    ]

    bar_x = 460
    max_w = 960
    for i, (label, old_v, new_v) in enumerate(metrics):
        y = 175 + i * 116
        d.text((54, y + 18), label, font=f_semi(21), fill=NAVY)
        # Grid track
        d.rounded_rectangle([bar_x, y, bar_x + max_w, y + 28], radius=14, fill="#F1F5F9")
        d.rounded_rectangle([bar_x, y + 36, bar_x + max_w, y + 64], radius=14, fill="#F1F5F9")

        ow = int(max_w * (old_v / 100))
        nw = int(max_w * (new_v / 100))
        d.rounded_rectangle([bar_x, y, bar_x + ow, y + 28], radius=14, fill="#EF4444")
        d.text((bar_x + ow + 16, y + 3), f"{old_v}", font=f_semi(17), fill=RED)

        d.rounded_rectangle([bar_x, y + 36, bar_x + nw, y + 64], radius=14, fill=EMERALD)
        d.text((bar_x + nw + 16, y + 39), f"{new_v}  (+{new_v-old_v})", font=f_semi(17), fill=EMERALD)

    d.text((54, 760), "Benchmarked via Zenigma Rapid Research Heuristic Rubric (0–100 scale across 5 usability dimensions).", font=f_sans(15), fill=SLATE)
    img.save(os.path.join(OUT, "heuristic_chart.png"))

# ==========================================================
# 3. 4-SCREEN PRODUCT SHOWCASE COLLAGE (2200 x 1060)
# ==========================================================
def make_screens_showcase():
    W, H = 2200, 1060
    img = Image.new("RGBA", (W, H), "#F1F5F9")
    d = ImageDraw.Draw(img)

    cards = [
        (40, 40, "01 · TASK-FIRST HOME", "Floating pill nav + Editorial hero + 30-Sec Finder", [
            ("Official Portal · 10M+ Students", EMERALD_SOFT, EMERALD),
            ("30-Sec Eligibility Finder (4 Questions)", BLUE_SOFT, BLUE),
            ("3 Direct Task Cards (≤ 3 Clicks)", "#F1F5F9", NAVY),
        ], WHITE),
        (1120, 40, "02 · ELIGIBILITY & CHECKLIST", "Match % rings + Pre-Flight Docs before login", [
            ("98% Match · Post-Matric Minorities", EMERALD_SOFT, EMERALD),
            ("94% Match · AICTE Pragati / Saksham", BLUE_SOFT, BLUE),
            ("DONE · 4/4 Pre-Flight Docs Verified", EMERALD_SOFT, EMERALD),
        ], WHITE),
        (40, 545, "03 · SMART FORM + CO-PILOT", "Auto-save draft + Inline jargon translator", [
            ("OTR ID · Verified via Aadhaar e-KYC", EMERALD_SOFT, EMERALD),
            ("NPCI Bank Seeding · Live SBI Check", BLUE_SOFT, BLUE),
            ("Citizen Co-Pilot: Plain-English Terms", NAVY, WHITE),
        ], WHITE),
        (1120, 545, "04 · LIVE 5-STAGE TRACKER", "SLA dates + File owner + 1-Click Defect Fix", [
            ("DONE · Stage 1-2: OTR & INO Approved", EMERALD_SOFT, EMERALD),
            ("ACTIVE · Stage 3: DNO Review (SLA: 14 days)", AMBER_SOFT, AMBER),
            ("READY · Stage 5: PFMS Bank (Rs. 25,000)", "#F1F5F9", NAVY),
        ], WHITE),
    ]

    for x, y, title, sub, rows, bg in cards:
        cw, ch = 1040, 470
        # Double bezel shadow + frame
        d.rounded_rectangle([x, y, x+cw, y+ch], radius=28, fill="#E2E8F0")
        d.rounded_rectangle([x+8, y+8, x+cw-8, y+ch-8], radius=22, fill=bg, outline="#CBD5E1", width=1)
        # Browser header dots
        for i, col in enumerate(["#EF4444", "#F59E0B", "#10B981"]):
            d.ellipse([x+36+i*22, y+30, x+48+i*22, y+42], fill=col)
        d.text((x+120, y+25), title, font=f_semi(20), fill=NAVY)
        d.text((x+36, y+68), sub, font=f_sans(17), fill=SLATE)
        # Content rows
        for r_i, (r_txt, r_bg, r_fg) in enumerate(rows):
            ry = y + 124 + r_i * 102
            d.rounded_rectangle([x+36, ry, x+cw-36, ry+80], radius=16, fill=r_bg, outline="#CBD5E1", width=1)
            d.text((x+62, ry+26), r_txt, font=f_semi(21), fill=r_fg)

    img.save(os.path.join(OUT, "screens_showcase.png"))

# ==========================================================
# 4. CALM MODE PHONE + CITIZEN CO-PILOT CARD (1200 x 820)
# ==========================================================
def make_calm_mobile():
    W, H = 1200, 820
    img = Image.new("RGBA", (W, H), IVORY)
    d = ImageDraw.Draw(img)

    # Phone Frame
    d.rounded_rectangle([48, 30, 478, 790], radius=54, fill="#020617", outline="#334155", width=5)
    d.rounded_rectangle([68, 50, 458, 770], radius=40, fill="#070D1B")
    # Dynamic island
    d.rounded_rectangle([198, 66, 328, 92], radius=13, fill="#000000")
    # Header
    d.text((98, 122), "NSP · Calm Mode", font=f_semi(20), fill=WHITE)
    d.rounded_rectangle([326, 118, 430, 152], radius=17, fill="#1E3A8A")
    d.text((342, 125), "A+ | EN", font=f_semi(15), fill="#93C5FD")

    d.rounded_rectangle([98, 180, 328, 212], radius=16, fill="#064E3B")
    d.ellipse([112, 190, 124, 202], fill="#34D399")
    d.text((132, 187), "AAA HIGH CONTRAST", font=f_semi(13), fill="#6EE7B7")

    d.text((98, 236), "Question 1 of 4:", font=f_sans(28, True), fill="#93C5FD")
    d.text((98, 274), "What are you", font=f_sans(32, True), fill=WHITE)
    d.text((98, 314), "currently studying?", font=f_sans(32, True), fill=WHITE)

    opts = [
        ("School (Class 9–12)", False),
        ("College / B.Tech / B.A.", True),
        ("Postgraduate / PhD", False),
        ("ITI / Diploma", False),
    ]
    for i, (txt, sel) in enumerate(opts):
        oy = 382 + i * 76
        fill = "#1D4ED8" if sel else "#0F1A30"
        out = "#60A5FA" if sel else "#334155"
        d.rounded_rectangle([98, oy, 428, oy+62], radius=14, fill=fill, outline=out, width=2)
        d.text((120, oy+18), txt, font=f_semi(19), fill=WHITE)

    d.rounded_rectangle([98, 694, 428, 744], radius=25, fill="#059669")
    d.text((168, 708), "Read Aloud & Next  >", font=f_semi(18), fill=WHITE)

    # Right Side: Citizen Co-Pilot Jargon Translator
    d.rounded_rectangle([530, 60, 1152, 760], radius=30, fill=NAVY)
    d.rounded_rectangle([568, 98, 860, 134], radius=18, fill="#1E3A8A")
    d.text((586, 106), "CREATIVE BONUS  ·  CO-PILOT", font=f_semi(14), fill="#93C5FD")
    d.text((568, 158), "Citizen Co-Pilot", font=f_sans(36, True), fill=WHITE)
    d.text((568, 206), "Instant plain-English jargon translator.", font=f_sans(19), fill="#CBD5E1")

    terms = [
        ("OTR (One Time Registration)", "Your permanent 14-digit student ID created once via Aadhaar e-KYC. Reuse it every year."),
        ("NPCI Aadhaar Seeding", "Tells your bank which account receives DBT scholarship money directly — zero middlemen."),
        ("INO Verification", "Your college's scholarship clerk checks your bonafide certificate before forwarding it."),
        ("PFMS Disbursal Rail", "The government payment rail sending funds straight into your verified bank account."),
    ]
    for i, (t, desc) in enumerate(terms):
        ty = 264 + i * 116
        d.rounded_rectangle([568, ty, 1114, ty+98], radius=16, fill="#15234B", outline="#3B82F6", width=1)
        d.text((592, ty+16), t, font=f_semi(19), fill="#60A5FA")
        lines = textwrap.wrap(desc, width=54)
        for li, line in enumerate(lines[:2]):
            d.text((592, ty + 46 + li * 22), line, font=f_sans(15), fill="#E2E8F0")

    img.save(os.path.join(OUT, "calm_mobile_mockup.png"))

if __name__ == "__main__":
    make_before_after()
    make_heuristic_chart()
    make_screens_showcase()
    make_calm_mobile()
    print("Generated all assets in", OUT)
