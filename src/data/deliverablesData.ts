export interface AuditIssue {
  id: string;
  heuristic: string;
  wcag: string;
  severity: 'Critical' | 'High' | 'Medium';
  finding: string;
  fix: string;
  impact: string;
}

export const AUDIT_ISSUES: AuditIssue[] = [
  {
    id: 'A1',
    heuristic: 'Match Between System & Real World',
    wcag: '3.1.5 Reading Level',
    severity: 'Critical',
    finding: 'Technical acronyms like CEIR, TAFCOP, UCC, RICWIN, and KYM lead the navigation instead of human problems (“Block lost phone”, “Report spam”).',
    fix: 'Grouped under 4 plain-language Citizen Needs: Report, Protect, Check, and Learn, plus a persistent Quick Task dock.',
    impact: 'Reduces time-to-first-action for first-time seniors and students.',
  },
  {
    id: 'A2',
    heuristic: 'Flexibility & Efficiency of Use',
    wcag: '2.4.1 Bypass Blocks',
    severity: 'Critical',
    finding: 'Visitors must scroll past a tall minister rail, large quiz banner, and cookie bar before seeing core emergency/safety services.',
    fix: 'Sticky Quick Task dock puts Fraud, Block Phone, My Numbers, Check IMEI, and More within one tap on frame 1.',
    impact: 'Cuts critical task discovery from ~45 seconds to under 3 seconds.',
  },
  {
    id: 'A3',
    heuristic: 'Error Prevention',
    wcag: '3.3.4 Error Prevention',
    severity: 'High',
    finding: 'Citizens who already lost money often file a preventive Chakshu report instead of calling 1930 cybercrime helpline immediately.',
    fix: 'Mandatory red-accent safety fork (“Money already lost? → Call 1930 at once”) before every fraud reporting form.',
    impact: 'Prevents delayed financial recovery during the golden hour.',
  },
  {
    id: 'A4',
    heuristic: 'Aesthetic & Minimalist Design',
    wcag: '1.4.10 Reflow / 1.4.4 Resize',
    severity: 'High',
    finding: 'Dense cookie consent banner covers the bottom of laptop screens; uniform white service cards give zero visual priority.',
    fix: 'Clean non-blocking cookie drawer, generous 18px+ Noto Sans typography, and visual storytelling tied to a single 3D hero handset.',
    impact: 'Clearer hierarchy, higher trust, and easier mobile thumb scanning.',
  },
  {
    id: 'A5',
    heuristic: 'Help & Documentation',
    wcag: '2.4.6 Headings & Labels',
    severity: 'Medium',
    finding: 'Walkthrough videos and FAQs sit far below the fold in separate accordion strips with no contextual link from the service itself.',
    fix: 'Contextual video button, proof stats, and 3 plain steps sit directly inside each service scene + unified searchable FAQ.',
    impact: 'Eliminates back-and-forth jumping between About, FAQ, and Forms.',
  },
  {
    id: 'A6',
    heuristic: 'Accessibility & Motion Inclusivity',
    wcag: '2.3.3 Animation / 1.4.3 Contrast',
    severity: 'High',
    finding: 'Rich portals risk excluding low-vision users, older hardware, or people with vestibular sensitivity.',
    fix: 'Full 9-tool Accessibility panel + one-tap Simple Mode that disables 3D/motion automatically when prefers-reduced-motion is set.',
    impact: 'Meets WCAG 2.2 AA targets with 48px+ touch targets and keyboard focus rings.',
  },
];

export const BEFORE_AFTER_ITEMS = [
  {
    id: 'ba-hero',
    title: 'Hero & Primary Navigation',
    originalImage: '/images/original/original-hero.jpg',
    newImage: '/images/banners/banner-hero.jpg',
    beforePoints: [
      'Ministers rail + ₹3L quiz banner dominate above-the-fold space',
      'Core telecom safety tasks hidden below the viewport fold',
      'Flat 10-link top bar mirrors department silos, not citizen needs',
    ],
    afterPoints: [
      'Immediate 7 AM “One Phone, One Day” 3D hero with orbiting service icons',
      'Sticky Quick Task dock gives 1-tap access to Fraud, Block, SIMs, IMEI',
      'Quiz banner preserved inside the clean interactive Banner Stage carousel',
    ],
  },
  {
    id: 'ba-services',
    title: 'Citizen Centric Services Discovery',
    originalImage: '/images/original/original-services.jpg',
    newImage: '/images/banners/banner-chakshu.jpg',
    beforePoints: [
      '6 identical white boxes with tiny monochrome icons and long legal labels',
      'No distinction between urgent fraud prevention vs routine ISP lookup',
      'Heavy bottom cookie banner obscures cards on 13" laptops',
    ],
    afterPoints: [
      'Color-coded problem scenes: Alert Red (Fraud), Blue (Protect), Green (Check)',
      'Every scene follows 4 clear beats: Problem → Zoom → Proof Number → Action',
      'Urgent 1930 red warning fork appears before any financial-loss report',
    ],
  },
  {
    id: 'ba-awareness',
    title: 'Keep Yourself Aware (16+ Scam Guides)',
    originalImage: '/images/original/original-awareness.jpg',
    newImage: '/images/banners/banner-ceir.jpg',
    beforePoints: [
      'Tiny circular thumbnails inside a 3-card dot slider with 15+ unlabeled dots',
      'Users cannot scan scam types at a glance or read takeaways inline',
    ],
    afterPoints: [
      'Tactile horizontal awareness shelf with category pills and instant modal preview',
      'All 16+ guides (English & Hindi Tales of Sanchar Sakhi included) preserved',
    ],
  },
  {
    id: 'ba-app',
    title: 'Mobile App, Statistics & Footer Trust',
    originalImage: '/images/original/original-app.jpg',
    newImage: '/images/banners/banner-network.jpg',
    beforePoints: [
      'Basic static wireframe phone outline beside plain QR codes',
      'Registration statistics hidden behind a small inline text link',
    ],
    afterPoints: [
      'Live 3D phone homecoming scene with interactive circle-wise adoption stats',
      'Play Store (2.8Cr+) and App Store (23L+) badges with crisp trust hierarchy',
    ],
  },
];

export const RESEARCH_PERSONAS = [
  {
    name: 'Meera (20, College Student)',
    context: 'Uses mobile daily on hostel Wi-Fi; lost phone once in an auto; buys used electronics.',
    goals: ['Block lost phone fast without waiting in queues', 'Check IMEI of a second-hand phone in the shop', 'Stop promotional spam bursts during exams'],
    painPoints: ['“What is CEIR vs KYM? Just say Block Phone!”', 'Long police/document forms feel scary without a checklist'],
  },
  {
    name: 'Dadaji (68, Retired Senior)',
    context: 'First-time smartphone user; prefers Hindi/English large text; worried about KYC calls.',
    goals: ['Verify if a bank call or helpline number is real', 'Check no unknown SIM card was issued in his name', 'Avoid accidentally pressing wrong small buttons'],
    painPoints: ['Small fonts and dense dropdowns cause panic', 'Confused between reporting fraud and already losing money'],
  },
];

export const TEST_TASK_METRICS = [
  { task: 'Report a fake KYC call (Chakshu)', originalSec: '48s avg (estimated baseline)', redesignedGoal: '< 10s to start form', status: 'Target · Test with 5–8 users' },
  { task: 'Find Block Lost Phone (CEIR)', originalSec: '35s avg (estimated baseline)', redesignedGoal: '1 tap via Quick Dock', status: 'Target · Test with 5–8 users' },
  { task: 'Check 15-digit IMEI validity', originalSec: '42s avg (estimated baseline)', redesignedGoal: '< 12s with *#06# guide', status: 'Target · Test with 5–8 users' },
  { task: 'Locate 1930 financial fraud helpline', originalSec: 'Hidden inside inner pages', redesignedGoal: 'Visible in < 3s (Red fork)', status: 'Verified in prototype UI' },
];

export const AI_DISCLOSURE = {
  rule: 'Zenigma IIT Roorkee Contest T&Cs require transparent credit for generative AI used in ideation, placeholder copy, or visual assets.',
  items: [
    { tool: 'Team UX Direction & Storyline', role: 'Core “One Phone, One Day” concept, citizen-needs IA, audit criteria, Meera & Dadaji personas, and competition decisions.' },
    { tool: 'Generative Image Assets', role: '4 custom soft matte 3D isometric banner illustrations (Hero, Chakshu, CEIR/SIM, App/Network) created without real people, logos, or emblems.' },
    { tool: 'AI Coding & Prototyping Assistance', role: 'Accelerated React + Three.js + GSAP frontend implementation, interactive guided forms, accessibility panel, and documentation formatting.' },
  ],
};
