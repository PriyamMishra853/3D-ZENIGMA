export interface AuditIssue {
  id: string;
  heuristic: string;
  wcag: string;
  severity: 'Critical' | 'High' | 'Medium';
  finding: string;
  fix: string;
  impact: string;
}

export const DELIVERABLE_LINKS = {
  githubRepo: 'https://github.com/PriyamMishra853/3D-ZENIGMA',
  targetPortal: 'https://sancharsaathi.gov.in/',
};

export const AUDIT_ISSUES: AuditIssue[] = [
  {
    id: 'A1',
    heuristic: 'Match Between System & Real World',
    wcag: '3.1.5 Reading Level',
    severity: 'Critical',
    finding:
      'Technical acronyms like CEIR, TAFCOP, UCC, RICWIN, and KYM lead the navigation instead of human problems (“Block lost phone”, “Report spam”).',
    fix: 'Grouped under 4 plain-language Citizen Needs: Report, Protect, Check, and Learn, plus a persistent Quick Task dock & 8 radial 3D pills.',
    impact: 'Reduces time-to-first-action for first-time seniors and college students.',
  },
  {
    id: 'A2',
    heuristic: 'Flexibility & Efficiency of Use',
    wcag: '2.4.1 Bypass Blocks',
    severity: 'Critical',
    finding:
      'Visitors must scroll past a tall minister rail, large quiz banner, and cookie bar before seeing core emergency/safety services.',
    fix: 'Sticky Quick Task dock puts Report Fraud, Block Phone, My Numbers, Check IMEI, and AI Helper within one tap on frame 1.',
    impact: 'Cuts critical task discovery from ~45 seconds to under 3 seconds.',
  },
  {
    id: 'A3',
    heuristic: 'Error Prevention',
    wcag: '3.3.4 Error Prevention',
    severity: 'High',
    finding:
      'Citizens who already lost money often file a preventive Chakshu report instead of calling 1930 cybercrime helpline immediately.',
    fix: 'Mandatory red-accent safety fork (“Money already lost? → Call 1930 at once”) inside the startup notice and before every fraud reporting form.',
    impact: 'Prevents delayed financial recovery during the golden hour.',
  },
  {
    id: 'A4',
    heuristic: 'Aesthetic & Minimalist Design',
    wcag: '1.4.10 Reflow / 1.4.4 Resize',
    severity: 'High',
    finding:
      'Dense cookie consent banner covers the bottom of laptop screens; uniform white service cards give zero visual priority; blocking AI modal traps load.',
    fix: 'Non-blocking cookie drawer, full uncropped 9-slide Banner Stage, 18px+ Noto Sans typography, and glassmorphic leadership hover overlays.',
    impact: 'Clearer visual hierarchy, higher trust, and easier mobile thumb scanning.',
  },
  {
    id: 'A5',
    heuristic: 'Help & Documentation',
    wcag: '2.4.6 Headings & Labels',
    severity: 'Medium',
    finding:
      'Walkthrough videos and FAQs sit far below the fold in collapsed accordion strips with no contextual link from the service itself.',
    fix: 'Contextual video button, proof stats, and 3 plain steps inside every service scene + WhatsApp-style searchable FAQ & dedicated 3D AI Mascot.',
    impact: 'Eliminates back-and-forth jumping between About, FAQ, and Forms.',
  },
  {
    id: 'A6',
    heuristic: 'Accessibility & Motion Inclusivity',
    wcag: '2.3.3 Animation / 1.4.3 Contrast',
    severity: 'High',
    finding:
      'Rich 3D portals risk excluding low-vision users, Hindi-first seniors, older hardware, or people with vestibular sensitivity.',
    fix: 'Full 9-tool Accessibility panel + 100% EN/HI Devanagari parity + one-tap 3D ↔ Lite Simple Mode (auto-enabled on prefers-reduced-motion).',
    impact: 'Exceeds WCAG 2.2 AA contrast targets (15.9:1 Navy) with 44px+ touch targets.',
  },
];

export const BEFORE_AFTER_ITEMS = [
  {
    id: 'ba-hero',
    title: 'First Impression, Navigation & Hero Discovery',
    originalImage: '/images/deliverables/old/old-01-hero-cookies.jpg',
    newImage: '/images/deliverables/new/new-hero-radial.jpg',
    beforePoints: [
      'Bottom cookie banner cuts off service cards on laptop screens',
      'Ministers rail & quiz banner push core safety tasks below the fold',
      'Department-silo top bar uses bureaucratic terms instead of citizen goals',
    ],
    afterPoints: [
      'Interactive 3D Hero handset expands 8 plain-language radial pills on tap',
      'Sticky Quick Task Dock puts Fraud, Block, SIMs, IMEI & AI 1 tap away',
      'Uncropped 9-slide Official Banner Stage sits cleanly above with Pause/Next',
    ],
  },
  {
    id: 'ba-ai',
    title: 'AI Assistant & Startup Experience (No Blocking Traps)',
    originalImage: '/images/deliverables/old/old-02-blocking-ai-popup.jpg',
    newImage: '/images/deliverables/new/new-11-ai-mascot-page.jpg',
    beforePoints: [
      'Full-screen blocking AI modal hijacks the first visit before orientation',
      'Cramped corner AI widget mixes chat & long dropdowns inside a tiny box',
    ],
    afterPoints: [
      'Dedicated non-blocking AI Assistant page with interactive 3D Mascot',
      'Compact dismissible Startup Notice highlights 1930 golden-hour helpline',
      'Plain-language problem prompts route straight into pre-labelled forms',
    ],
  },
  {
    id: 'ba-services',
    title: 'Citizen Centric Services Discovery (8 Core Services)',
    originalImage: '/images/deliverables/old/old-05-services-grid.jpg',
    newImage: '/images/deliverables/new/new-02-scroll-ceir-3d.jpg',
    beforePoints: [
      '7 identical white boxes with monochrome icons and zero priority cues',
      'No distinction between urgent fraud reporting vs routine ISP lookup',
    ],
    afterPoints: [
      'Continuous 4-beat scroll story: Problem -> 3D Zoom -> Proof -> Action CTA',
      'Sticky R3F 3D phone morphs per scene (Shield, SIM tray, IMEI back-flip)',
      'Mandatory red 1930 warning fork before financial fraud submission',
    ],
  },
  {
    id: 'ba-awareness',
    title: 'Keep Yourself Aware — All 17 Citizen Guides',
    originalImage: '/images/deliverables/old/old-04-awareness-dots.jpg',
    newImage: '/images/deliverables/new/new-05-awareness-17.jpg',
    beforePoints: [
      '3-card carousel hidden behind 15+ tiny unlabeled pagination dots',
      'Users cannot scan scam alerts at a glance or compare categories',
    ],
    afterPoints: [
      'All 17 guides visible in a clean color-coded grid (Sextortion, Jump Deposit, UPI, APK Challan, Sanchar Sakhi EN/HI)',
      'Tap any card for immediate safety steps in English or Hindi',
    ],
  },
  {
    id: 'ba-faq',
    title: 'Frequently Asked Questions — Accordion Wall to WhatsApp Chat',
    originalImage: '/images/deliverables/old/old-08-faq-accordion.jpg',
    newImage: '/images/deliverables/new/new-09-whatsapp-faq.jpg',
    beforePoints: [
      '9 collapsed text accordions force repetitive clicking & deep scrolling',
      'Critical rules (1930 vs Chakshu, 7-day UCC rule) stay buried inside text',
    ],
    afterPoints: [
      'Familiar WhatsApp-style Q&A chat UI with instant keyword search',
      'Zero cognitive friction for seniors and mobile-first users',
    ],
  },
  {
    id: 'ba-impact',
    title: 'Portal Statistics, Regional Reach & Civic Trust',
    originalImage: '/images/deliverables/old/old-03-about-visitors.jpg',
    newImage: '/images/deliverables/new/new-visitor-map.jpg',
    beforePoints: [
      'Visitor count (33.77Cr) appears as plain static text inside About',
      'Detailed State/LSA impact requires hunting for small external links',
    ],
    afterPoints: [
      'Animated 33,64,95,341 count-up beside an interactive pulsing India SVG map',
      'Interactive Current / 6M Trend / Daily chart + State CEIR & LSA tables',
    ],
  },
];

export const RESEARCH_PERSONAS = [
  {
    name: 'Meera (20, College Student)',
    context: 'Uses mobile daily on hostel Wi-Fi; lost phone once in an auto; buys used electronics.',
    goals: [
      'Block lost phone fast without waiting in queues',
      'Check IMEI of a second-hand phone in the shop',
      'Stop promotional spam bursts during exams',
    ],
    painPoints: [
      '“What is CEIR vs KYM? Just say Block Phone!”',
      'Long police/document forms feel scary without a checklist',
    ],
  },
  {
    name: 'Dadaji (68, Retired Senior)',
    context: 'First-time smartphone user; prefers Hindi/English large text; worried about KYC calls.',
    goals: [
      'Verify if a bank call or helpline number is real',
      'Check no unknown SIM card was issued in his name',
      'Avoid accidentally pressing wrong small buttons',
    ],
    painPoints: [
      'Small fonts, dense accordions, and dropdowns cause panic',
      'Confused between reporting fraud and already losing money',
    ],
  },
];

export const TEST_TASK_METRICS = [
  {
    task: 'Report a fake KYC call (Chakshu)',
    originalSec: '~48s avg (heuristic baseline)',
    redesignedGoal: '< 10s (1-tap Dock + 3 steps)',
    status: 'Protocol ready · 5–8 user test (incl. 2 seniors)',
  },
  {
    task: 'Find Block Lost Phone (CEIR)',
    originalSec: '~35s avg (heuristic baseline)',
    redesignedGoal: '1 tap via Quick Dock / 3D Pill',
    status: 'Protocol ready · 5–8 user test (incl. 2 seniors)',
  },
  {
    task: 'Check 15-digit IMEI validity',
    originalSec: '~42s avg (heuristic baseline)',
    redesignedGoal: '< 12s with *#06# + 14422 guide',
    status: 'Protocol ready · 5–8 user test (incl. 2 seniors)',
  },
  {
    task: 'Locate 1930 financial fraud helpline',
    originalSec: 'Hidden inside FAQ accordion text',
    redesignedGoal: 'Visible in < 3s (Startup + Red fork)',
    status: 'Verified in prototype UI',
  },
];

export const AI_DISCLOSURE = {
  rule: 'Zenigma IIT Roorkee Contest T&Cs require transparent credit for generative AI used in ideation, placeholder copy, or visual assets.',
  items: [
    {
      tool: 'Team UX Direction & Storyline',
      role: 'Core “One Phone, One Day” concept, citizen-needs IA, audit scoring, Meera & Dadaji personas, and competition decisions.',
    },
    {
      tool: 'Generative Image Assets',
      role: '4 custom soft matte 3D isometric banner illustrations (public/images/banners/) created without real people, logos, or emblems.',
    },
    {
      tool: 'AI Coding & Prototyping Assistance',
      role: 'Accelerated React + Three.js + Framer Motion frontend implementation, guided forms, 9-tool accessibility panel, and deck visual formatting.',
    },
  ],
};
