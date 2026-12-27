export type ServiceId =
  | 'chakshu-fraud'
  | 'chakshu-spam'
  | 'ceir-block'
  | 'tafcop-sim'
  | 'imei-kym'
  | 'ricwin-intl'
  | 'wireline-isp'
  | 'trusted-contacts';

export type SceneKey =
  | 'hero'
  | 'banners'
  | 'leadership'
  | 'chakshu-fraud'
  | 'chakshu-spam'
  | 'ceir-block'
  | 'tafcop-sim'
  | 'imei-kym'
  | 'ricwin-intl'
  | 'wireline-isp'
  | 'trusted-contacts'
  | 'ai-helper'
  | 'impact'
  | 'mobile-app'
  | 'awareness'
  | 'about-faq'
  | 'gallery-footer';

export const PORTAL_META = {
  name: 'Sanchar Saathi',
  nameHi: 'संचार साथी',
  tagline: 'One Phone, One Day',
  department: 'Department of Telecommunications',
  ministry: 'Ministry of Communications, Government of India',
  visitorCount: '33,64,95,341',
  lastUpdated: '16-12-2026 10:13:42',
  fetchedDate: '27 December 2026',
  helpdeskEmail: 'help-sancharsaathi@gov.in',
  helpdeskPhone: '011-20907480',
  helpdeskHours: '9:00 AM to 5:00 PM (Monday to Friday)',
  cyberHelpline: '1930',
  spamHelpline: '1909',
  intlHelpline: '1963 / 1800110420',
  kymSms: 'KYM to 14422',
  playStoreDownloads: '2.8Cr+',
  appStoreDownloads: '23L+',
};

export const MENU_GROUPS = [
  {
    id: 'report',
    label: 'Report',
    labelHi: 'रिपोर्ट करें',
    accent: '#B91C1C',
    items: [
      { label: 'Fraud Communication (Chakshu)', target: 'chakshu-fraud', desc: 'Report fake KYC, bank, or impersonation calls/SMS' },
      { label: 'Spam / UCC Messages', target: 'chakshu-spam', desc: 'Report unsolicited promo calls & messages (7-day window)' },
      { label: 'International Call with +91', target: 'ricwin-intl', desc: 'Expose spoofed foreign calls pretending to be Indian' },
      { label: 'AI Helper (Describe Problem)', target: 'ai-helper', desc: 'Just tell us what happened to pre-fill the right form' },
    ],
  },
  {
    id: 'protect',
    label: 'Protect',
    labelHi: 'सुरक्षा करें',
    accent: '#1457D9',
    items: [
      { label: 'Block / Unblock Lost Phone (CEIR)', target: 'ceir-block', desc: 'Lock stolen handsets across every telecom network' },
      { label: 'My Mobile Connections (TAFCOP)', target: 'tafcop-sim', desc: 'Audit all SIMs issued in your name and disconnect unknown ones' },
      { label: 'Check Request Status', target: 'ceir-block', desc: 'Track your CEIR / complaint Request ID in one tap' },
    ],
  },
  {
    id: 'check',
    label: 'Check',
    labelHi: 'जाँच करें',
    accent: '#15803D',
    items: [
      { label: 'IMEI Genuineness (KYM)', target: 'imei-kym', desc: 'Verify any phone before buying using *#06# or SMS 14422' },
      { label: 'Trusted Contact Details (Beta)', target: 'trusted-contacts', desc: 'Official verified phone, email & URL of banks & institutions' },
      { label: 'Know Your Wireline ISP (Beta)', target: 'wireline-isp', desc: 'Find authorized Category A, B, C broadband ISPs by PIN' },
    ],
  },
  {
    id: 'learn',
    label: 'Learn',
    labelHi: 'जानकारी',
    accent: '#F59E0B',
    items: [
      { label: 'Keep Yourself Aware (16 Guides)', target: 'awareness', desc: 'UPI scams, Jump Deposit, Sextortion, Fake Challan & more' },
      { label: 'FAQs & Video Guides', target: 'about-faq', desc: 'Word-for-word FAQ groups & 9 walkthrough videos' },
      { label: 'Impact Statistics', target: 'impact', desc: 'State/UT & LSA tables with Current, Trend & Daily views' },
      { label: 'About Sanchar Saathi', target: 'about-faq', desc: 'DoT mission, visitor count, and citizen security promise' },
    ],
  },
];

export const ORIGINAL_TOP_MENU = [
  'Home',
  'Citizen Centric Services',
  'About',
  'Keep Yourself Aware',
  'FAQs',
  'Mobile App',
  'Report Cyber Fraud Trends',
  'Social Media',
  'Image Gallery',
  'Useful Links',
];

export interface BannerSlide {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  cta: string;
  target: string;
  image: string;
  accent: string;
  highlight?: string;
}

export const BANNER_SLIDES: BannerSlide[] = [
  {
    id: 'quiz',
    tag: 'National Quiz · Classes 9th–12th',
    title: 'All-India Telecom Sector Quiz Competition',
    subtitle: 'School (7–24 Dec 2026) → State → Zonal (21 Jan 2027) → Grand Finale at Dr. Ambedkar International Centre, New Delhi (22 Jan 2027).',
    cta: 'View Quiz Details',
    target: 'https://www.telecomquiz.in',
    image: '/images/official/banner-quiz.jpg',
    accent: '#F59E0B',
    highlight: 'Win up to ₹3 Lakh + Trophy',
  },
  {
    id: 'app',
    tag: 'Mobile App',
    title: 'Sanchar Saathi App — Protection in Your Pocket',
    subtitle: 'Trusted by 2.8Cr+ Android and 23L+ iOS citizens across every telecom circle in India.',
    cta: 'Download Mobile App',
    target: 'mobile-app',
    image: '/images/official/banner-1.jpg',
    accent: '#15803D',
    highlight: '3.03Cr+ Downloads',
  },
  {
    id: 'about',
    tag: 'DoT Initiative',
    title: 'Empowering Every Indian Mobile Subscriber',
    subtitle: 'Know your connections, block lost phones, verify IMEIs, and report telecom fraud from one unified portal.',
    cta: 'Read About Portal',
    target: 'about-faq',
    image: '/images/official/banner-2.jpg',
    accent: '#0B1F4D',
    highlight: '33.6Cr+ Visitors',
  },
  {
    id: 'chakshu',
    tag: 'Chakshu',
    title: 'Spot a Fake KYC Call? Report Before You Lose.',
    subtitle: '15.03 lakh citizen inputs already helped trigger 63.07 lakh telecom enforcement actions.',
    cta: 'Report Fraud Call',
    target: 'chakshu-fraud',
    image: '/images/official/banner-3.jpg',
    accent: '#B91C1C',
    highlight: '63.07L Actions Taken',
  },
  {
    id: 'ceir',
    tag: 'CEIR · Block Handset',
    title: 'Lost Your Phone in an Auto? Lock It Everywhere.',
    subtitle: 'Block your stolen IMEI across every Indian operator in minutes, trace it, and unblock once recovered.',
    cta: 'Block / Unblock Phone',
    target: 'ceir-block',
    image: '/images/official/banner-4.jpg',
    accent: '#1457D9',
    highlight: '66.78L Phones Blocked',
  },
  {
    id: 'tafcop',
    tag: 'TAFCOP · My Numbers',
    title: 'See Every SIM Registered Under Your Name',
    subtitle: 'Flag unknown numbers with "Not my number" or "Not required". Limit is 9 SIMs (6 in J&K, Assam, North East).',
    cta: 'Check My Numbers',
    target: 'tafcop-sim',
    image: '/images/official/banner-5.jpg',
    accent: '#1457D9',
    highlight: '445.62L Resolved',
  },
  {
    id: 'ricwin',
    tag: 'RICWIN',
    title: 'Report Spoofed "+91" International Calls',
    subtitle: 'Expose illegal telecom exchanges routing foreign scam calls with fake Indian caller IDs.',
    cta: 'Report International Call',
    target: 'ricwin-intl',
    image: '/images/official/banner-6.jpg',
    accent: '#B91C1C',
    highlight: 'Helpline 1963',
  },
  {
    id: 'isp',
    tag: 'Beta · Wireline ISP',
    title: 'Find Authorized Broadband ISPs by PIN Code',
    subtitle: 'Search genuine Category A, B, and C wired internet providers at your home, hostel, or office address.',
    cta: 'Search ISP Now',
    target: 'wireline-isp',
    image: '/images/official/banner-7.jpg',
    accent: '#15803D',
    highlight: 'Category A / B / C',
  },
  {
    id: '3d-showcase',
    tag: '3D Redesign Concept',
    title: 'One Phone, One Day — Story-Driven Portal',
    subtitle: 'Experience every telecom safety service through one consistent 3D handset and guided citizen journey.',
    cta: 'Explore Hero 3D',
    target: 'hero',
    image: '/images/banners/banner-hero.jpg',
    accent: '#1457D9',
    highlight: 'Zenigma IIT Roorkee',
  },
];

export const LEADERSHIP = [
  {
    role: "Hon'ble Union Minister",
    name: 'Shri Jyotiraditya M. Scindia',
    title: 'Minister of Communications, Government of India',
    initials: 'JS',
    photo: '/images/official/moc.jpg',
    bio: 'Leading India’s citizen-first digital connectivity, telecom safety, and BharatNet transformation under DoT.',
    socials: {
      x: 'https://x.com/JM_Scindia',
      facebook: 'https://www.facebook.com/JyotiradityaMScindia',
      instagram: 'https://www.instagram.com/jyotiradityascindia/',
    },
  },
  {
    role: "Hon'ble Minister of State",
    name: 'Dr. Pemmasani Chandra Sekhar',
    title: 'Minister of State for Communications, Government of India',
    initials: 'PC',
    photo: '/images/official/mos.jpg',
    bio: 'Championing consumer telecom protection, anti-spam safeguards, and inclusive rural digital infrastructure.',
    socials: {
      x: 'https://x.com/DrChandraSekhar',
      facebook: 'https://www.facebook.com/DrChandraSekhar',
      instagram: 'https://www.instagram.com/drchandrasekhar/',
    },
  },
];

export interface ServiceSceneData {
  id: ServiceId;
  sceneNumber: string;
  timeStamp: string;
  character: 'Dadaji' | 'Meera' | 'Both';
  storyLine: string;
  title: string;
  shortTitle: string;
  problemTitle: string;
  description: string;
  steps: string[];
  proofStat: string;
  proofLabel: string;
  secondaryStat?: string;
  ctaLabel: string;
  secondaryCta?: string;
  accentColor: string;
  badge?: string;
  warning?: string;
  videoTitle: string;
}

export const SERVICE_SCENES: ServiceSceneData[] = [
  {
    id: 'chakshu-fraud',
    sceneNumber: '04',
    timeStamp: '08:15 AM',
    character: 'Dadaji',
    storyLine: 'Dadaji receives a frantic “Your bank KYC expired today” call.',
    title: 'Chakshu — Report Suspected Fraud Communication',
    shortTitle: 'Chakshu Fraud',
    problemTitle: 'A scammer threatens to cut Dadaji’s SIM or bank access.',
    description:
      'Report suspected fraud calls, SMS, or WhatsApp messages used for KYC scams, electricity/gas disconnection threats, impersonation, sextortion, or fake job offers — before anyone loses money.',
    steps: [
      'Pick Call, SMS, or WhatsApp and choose the scam category.',
      'Enter the caller number, date/time, and attach a screenshot.',
      'Verify with mobile OTP and submit to trigger network enforcement.',
    ],
    proofStat: '15.03 Lakh',
    proofLabel: 'Citizen fraud inputs received',
    secondaryStat: '63.07 Lakh enforcement actions taken',
    ctaLabel: 'Report Fraud Now',
    secondaryCta: 'Watch Chakshu Video',
    accentColor: '#B91C1C',
    warning: 'Already lost money to cyber fraud? Stop and call 1930 immediately (or visit cybercrime.gov.in).',
    videoTitle: 'Chakshu — Report Suspected Fraud (Video 1 & 2)',
  },
  {
    id: 'chakshu-spam',
    sceneNumber: '05',
    timeStamp: '10:30 AM',
    character: 'Meera',
    storyLine: 'Meera’s lecture notes are interrupted by endless promo SMS blasts.',
    title: 'Chakshu — Report Spam / UCC Messages',
    shortTitle: 'Report Spam',
    problemTitle: 'Unwanted commercial calls & messages flood the inbox.',
    description:
      'Unsolicited Commercial Communication (UCC) from unregistered telemarketers can be stopped. Within 7 days, file a DND complaint via your telecom provider or 1909; after 7 days, report directly on Chakshu.',
    steps: [
      'Check message age: ≤ 7 days goes to DND complaint (1909).',
      'Older than 7 days or persistent spoofed sender? Report here.',
      'Choose Voice Call or SMS, add brief details & verify OTP.',
    ],
    proofStat: '7-Day Ring',
    proofLabel: 'Clear rule: Complaint ≤ 7d · Report > 7d',
    secondaryStat: 'Integrated with 1909 & DND registry',
    ctaLabel: 'Report Spam (UCC)',
    secondaryCta: 'Check DND Rules',
    accentColor: '#F59E0B',
    videoTitle: 'Chakshu — Stopping Unsolicited Commercial Communication',
  },
  {
    id: 'ceir-block',
    sceneNumber: '06',
    timeStamp: '12:45 PM',
    character: 'Meera',
    storyLine: 'Meera leaves her phone on the back seat of a crowded auto.',
    title: 'Block Your Lost / Stolen Mobile Handset (CEIR)',
    shortTitle: 'Block Phone',
    problemTitle: 'Panic hits: someone could misuse her SIM and phone.',
    description:
      'Central Equipment Identity Register (CEIR) blocks a lost or stolen phone’s IMEI across every telecom operator in India — making it useless even with a new SIM. Once traced and found, unblock it easily.',
    steps: [
      'File a police report / e-FIR & collect a duplicate SIM for OTP.',
      'Fill IMEI, brand, owner details, and upload ID + purchase bill.',
      'Save your Request ID to trace status or unblock when recovered.',
    ],
    proofStat: '66.78 Lakh',
    proofLabel: 'Lost/stolen handsets blocked nationwide',
    secondaryStat: '41.06 Lakh phones successfully traced',
    ctaLabel: 'Block Lost Phone',
    secondaryCta: 'Unblock / Check Status',
    accentColor: '#1457D9',
    videoTitle: 'How to Block & Unblock Your Handset on CEIR',
  },
  {
    id: 'tafcop-sim',
    sceneNumber: '07',
    timeStamp: '02:20 PM',
    character: 'Dadaji',
    storyLine: 'Dadaji wonders if any unknown SIM was ever bought using his ID.',
    title: 'Know Mobile Connections in Your Name (TAFCOP)',
    shortTitle: 'My Numbers',
    problemTitle: 'Fraudsters sometimes issue extra SIMs using leaked IDs.',
    description:
      'Enter your mobile number and OTP to inspect every active SIM registered under your identity. Mark unfamiliar ones as “Not my number” or unused old ones as “Not required”. Standard limit: 9 SIMs (6 in J&K, Assam & North East).',
    steps: [
      'Sign in with your mobile number + secure CAPTCHA + OTP.',
      'Review the fanned-out list of all connections in your name.',
      'Flag unknown numbers as “Not my number” to trigger re-verification.',
    ],
    proofStat: '477.82 Lakh',
    proofLabel: 'Citizen connection requests received',
    secondaryStat: '445.62 Lakh requests resolved',
    ctaLabel: 'Check My Numbers',
    secondaryCta: 'View SIM Limits',
    accentColor: '#1457D9',
    videoTitle: 'TAFCOP — Know Mobile Connections in Your Name',
  },
  {
    id: 'imei-kym',
    sceneNumber: '08',
    timeStamp: '04:05 PM',
    character: 'Meera',
    storyLine: 'Meera checks a second-hand phone at a shop before paying.',
    title: 'Know Genuineness of Your Mobile Handset (KYM)',
    shortTitle: 'Check IMEI',
    problemTitle: 'A used phone could be blacklisted, cloned, or stolen.',
    description:
      'Dial *#06# to reveal the 15-digit IMEI, then verify brand name, model, device type, and manufacturer instantly. You can also send SMS “KYM <15-digit IMEI>” to 14422 or use the Sanchar Saathi app.',
    steps: [
      'Dial *#06# on the keypad or check the original phone box.',
      'Enter the 15-digit IMEI number (or SMS KYM to 14422).',
      'Confirm status shows Valid with matching brand & model.',
    ],
    proofStat: '15 Digits',
    proofLabel: 'Dial *#06# or SMS KYM to 14422',
    secondaryStat: 'Checks brand, model, type & manufacturer',
    ctaLabel: 'Check IMEI Now',
    secondaryCta: 'SMS KYM Guide',
    accentColor: '#15803D',
    videoTitle: 'KYM — Know Genuineness of Your Mobile Handset',
  },
  {
    id: 'ricwin-intl',
    sceneNumber: '09',
    timeStamp: '05:30 PM',
    character: 'Dadaji',
    storyLine: 'A call shows “+91” on screen — yet the voice comes from abroad.',
    title: 'Report Incoming International Call with Indian Number',
    shortTitle: 'Intl Call',
    problemTitle: 'Illegal exchanges spoof foreign calls as local +91 numbers.',
    description:
      'Scammers bypass legitimate gateways to pretend they are calling from within India. Reporting these numbers helps DoT detect and shut down illegal grey-market exchanges. Call 1963 or 1800110420 for assistance.',
    steps: [
      'Enter the suspicious +91 number that showed up on your phone.',
      'Add the exact date and time of the incoming call.',
      'Verify with OTP and submit to DoT’s RICWIN tracking engine.',
    ],
    proofStat: '1963',
    proofLabel: 'Dedicated helpline (or 1800110420)',
    secondaryStat: 'Exposes illegal VoIP / SIM-box exchanges',
    ctaLabel: 'Report Spoofed Call',
    secondaryCta: 'How Spoofing Works',
    accentColor: '#B91C1C',
    videoTitle: 'RICWIN — Exposing Spoofed International Calls',
  },
  {
    id: 'wireline-isp',
    sceneNumber: '10',
    timeStamp: '06:45 PM',
    character: 'Meera',
    storyLine: 'Meera moves into a new hostel room and needs real broadband.',
    title: 'Know Your Wireline Internet Service Provider',
    shortTitle: 'Wireline ISP',
    problemTitle: 'Hard to tell which cable broadband provider is authorized.',
    description:
      'Search authorized fixed-line/fibre internet service providers across India by PIN code, street address, or provider name. Filter by DoT license category (Category A, B, or C) for verified coverage.',
    steps: [
      'Enter your 6-digit PIN code, locality address, or ISP name.',
      'Browse verified providers sorted by license Category A, B, or C.',
      'Check official contact details before signing any fibre plan.',
    ],
    proofStat: 'Cat A · B · C',
    proofLabel: 'Search by PIN code, address, or name',
    secondaryStat: 'Direct DoT licensee directory (Beta)',
    ctaLabel: 'Find ISP by PIN',
    secondaryCta: 'View ISP Categories',
    accentColor: '#15803D',
    badge: 'Beta',
    videoTitle: 'Know Your Wireline ISP Directory Guide',
  },
  {
    id: 'trusted-contacts',
    sceneNumber: '11',
    timeStamp: '07:50 PM',
    character: 'Dadaji',
    storyLine: 'Dadaji needs his bank’s real helpline — not a fake search ad.',
    title: 'Trusted Contact Details of Banks & Institutions',
    shortTitle: 'Trusted Contacts',
    problemTitle: 'Fake customer-care numbers rank high in online search results.',
    description:
      'Verify official phone numbers, toll-free helplines, email addresses, and web domains of leading Indian banks and financial institutions — directly from DoT’s vetted registry so you never dial an impostor.',
    steps: [
      'Search your bank or financial institution by name.',
      'Compare the phone number, toll-free line, email, and website.',
      'Call only verified numbers marked with the green Trusted Tick.',
    ],
    proofStat: '100% Vetted',
    proofLabel: 'Official phone, toll-free, email & URL',
    secondaryStat: 'Stops fake customer-care scams (Beta)',
    ctaLabel: 'Verify a Bank Number',
    secondaryCta: 'Search Directory',
    accentColor: '#15803D',
    badge: 'Beta',
    videoTitle: 'Trusted Contact Details — Verify Before You Dial',
  },
];

export const AWARENESS_ITEMS = [
  { id: 1, image: '/images/official/aw-1.png', title: 'Beware of Sextortion', tag: 'Video Call Scam', tip: 'Never accept unknown video calls or pay blackmailers. Record evidence and report immediately on Chakshu & 1930.', color: '#B91C1C' },
  { id: 2, image: '/images/official/aw-2.png', title: 'Jump Deposit Scam', tag: 'UPI Trap', tip: 'Scammers send a small fake/unknown credit to lure you into entering your UPI PIN to “check balance.” Never enter PIN to receive money.', color: '#B91C1C' },
  { id: 3, image: '/images/official/aw-3.png', title: 'Beware of UPI Fraud', tag: 'Payment Safety', tip: 'UPI PIN is strictly for sending money. Double-check merchant names before scanning QR codes sent on chat apps.', color: '#1457D9' },
  { id: 4, image: '/images/official/aw-4.png', title: 'Fraud Loan Apps', tag: 'App Safety', tip: 'Only install RBI-regulated loan apps from official stores. Deny unnecessary contacts, camera, and gallery permissions.', color: '#B91C1C' },
  { id: 5, image: '/images/official/aw-5.png', title: 'Beware of Investment Scam', tag: 'Financial', tip: 'Guaranteed daily returns in Telegram/WhatsApp stock groups are traps. Verify SEBI registration before investing.', color: '#F59E0B' },
  { id: 6, image: '/images/official/aw-6.png', title: 'Beware of Credit Card Scam', tag: 'Card Safety', tip: 'Banks never ask for CVV, OTP, or card photo to “redeem reward points” or “increase limits.”', color: '#B91C1C' },
  { id: 7, image: '/images/official/aw-7.png', title: 'Beware of SMS Bombing', tag: 'Security', tip: 'Sudden flood of OTP SMS may mask a real banking alert. Review every SMS carefully and never forward OTPs.', color: '#1457D9' },
  { id: 8, image: '/images/official/aw-8.png', title: 'Beware of Loan Scam', tag: 'Financial', tip: 'Reject “instant zero-CIBIL loans” asking for upfront processing fees into personal accounts or QR codes.', color: '#F59E0B' },
  { id: 9, image: '/images/official/aw-9.png', title: 'Undeliverable Parcel Scam', tag: 'Courier Fraud', tip: 'Never click shortened SMS links claiming a parcel is stuck at customs or needs a ₹2–₹50 address update fee.', color: '#B91C1C' },
  { id: 10, image: '/images/official/aw-10.png', title: 'Fake Job Calls & Offers', tag: 'Employment', tip: 'Legitimate employers never charge money for interviews, laptops, or Telegram “like & review” tasks.', color: '#1457D9' },
  { id: 11, image: '/images/official/aw-11.png', title: 'Fake Traffic Challan', tag: 'APK Malware', tip: 'Never install “.apk” files sent on WhatsApp claiming unpaid e-Challan. Check only on echallan.parivahan.gov.in.', color: '#B91C1C' },
  { id: 12, image: '/images/official/aw-12.png', title: 'Tales of Sanchar Sakhi (English)', tag: 'Illustrated Guide', tip: 'Story-based citizen awareness series empowering families and rural subscribers to spot telecom fraud safely.', color: '#15803D' },
  { id: 13, image: '/images/official/aw-12.png', title: 'संचार सखी की कहानियाँ (Hindi)', tag: 'हिंदी मार्गदर्शिका', tip: 'डिजिटल सुरक्षा और साइबर ठगी से बचाव के लिए सरल भाषा में चित्रित कहानियों की श्रृंखला।', color: '#15803D' },
  { id: 14, image: '/images/official/aw-14.png', title: 'UCC (Unsolicited Commercial Comm.)', tag: 'Spam Control', tip: 'Register DND preference on 1909 and understand the 7-day window between provider complaint and Chakshu reporting.', color: '#F59E0B' },
  { id: 15, image: '/images/official/aw-15.png', title: 'PM WANI & Telecom Towers', tag: 'Public Wi-Fi', tip: 'Verify safe public Wi-Fi hotspots under PM-WANI and learn truthful EMF radiation safety facts about towers.', color: '#1457D9' },
  { id: 16, image: '/images/official/aw-16.png', title: 'Cyber Awareness & Cyber Swachhta Kendra', tag: 'Device Hygiene', tip: 'Free Government of India botnet cleaning, malware removal tools, and official safe-browsing advisories.', color: '#15803D' },
  { id: 17, image: '/images/official/aw-17.png', title: 'TRAI MySpeed Portal', tag: 'Network Tool', tip: 'Measure real mobile broadband speeds and share anonymized coverage feedback with TRAI.', color: '#0B1F4D' },
];

export const VIDEOS = [
  { id: 'v1', title: 'About Sanchar Saathi Initiative', duration: '02:15', category: 'Overview', desc: 'How DoT protects over 115+ crore Indian telecom subscribers.' },
  { id: 'v2', title: 'Chakshu — Report Suspected Fraud (Part 1)', duration: '01:58', category: 'Chakshu', desc: 'Step-by-step guide to reporting KYC and impersonation fraud calls.' },
  { id: 'v3', title: 'Chakshu — Report Spam / UCC (Part 2)', duration: '01:42', category: 'Chakshu', desc: 'Using the 7-day rule with 1909 and Chakshu portal.' },
  { id: 'v4', title: 'Block Your Lost / Stolen Mobile Handset', duration: '02:34', category: 'CEIR', desc: 'Blocking, tracking Request ID, and unblocking once recovered.' },
  { id: 'v5', title: 'Know Mobile Connections in Your Name', duration: '01:49', category: 'TAFCOP', desc: 'Auditing active SIMs and flagging unknown numbers safely.' },
  { id: 'v6', title: 'Know Genuineness of Your Mobile Handset', duration: '01:28', category: 'KYM', desc: 'Using *#06#, SMS KYM to 14422, and the mobile app.' },
  { id: 'v7', title: 'Report International Call with +91 Number', duration: '01:52', category: 'RICWIN', desc: 'Exposing spoofed caller IDs routed via illegal exchanges.' },
  { id: 'v8', title: 'Know Your Wireline ISP (Beta)', duration: '01:36', category: 'ISP', desc: 'Searching Category A, B, and C fixed broadband licensees by PIN.' },
  { id: 'v9', title: 'Trusted Contact Details (Beta)', duration: '01:24', category: 'Trust', desc: 'Verifying real bank & institution helpline numbers in seconds.' },
];

export interface FaqItem {
  q: string;
  a: string;
}

export interface FaqGroup {
  id: string;
  title: string;
  items: FaqItem[];
}

export const FAQ_GROUPS: FaqGroup[] = [
  {
    id: 'faq-portal',
    title: 'Sanchar Saathi',
    items: [
      {
        q: 'What is Sanchar Saathi?',
        a: 'Sanchar Saathi is a citizen centric initiative of Department of Telecommunications (DoT) to empower mobile subscribers, strengthen their security and increase awareness about citizen centric initiatives of the Government.',
      },
      {
        q: 'Is Sanchar Saathi free to use for citizens?',
        a: 'Yes. Every service on Sanchar Saathi — including Chakshu reporting, CEIR handset blocking, TAFCOP connection audit, IMEI verification, ISP lookup, and Trusted Contacts — is 100% free.',
      },
      {
        q: 'Where can I download the official Sanchar Saathi mobile app?',
        a: 'Download only from the official Google Play Store (2.8Cr+ downloads) or Apple App Store (23L+ downloads) using the verified QR codes on this portal.',
      },
    ],
  },
  {
    id: 'faq-chakshu-fraud',
    title: 'Chakshu - Report Suspected Fraud Communication',
    items: [
      {
        q: 'What types of suspected fraud can I report on Chakshu?',
        a: 'You can report calls, SMS, or WhatsApp messages involving bank KYC scams, electricity/gas disconnection threats, impersonation of government officials, sextortion, fake job offers, loan scams, or suspicious links.',
      },
      {
        q: 'What if I have already lost money in a cyber fraud?',
        a: 'Chakshu is for preventing fraud before financial loss occurs. If you have already lost money or been defrauded, immediately call the cybercrime helpline 1930 or report at www.cybercrime.gov.in.',
      },
    ],
  },
  {
    id: 'faq-ucc',
    title: 'Chakshu - Report Unsolicited Commercial Communication (UCC)',
    items: [
      {
        q: 'What is the difference between a UCC complaint and a Chakshu report?',
        a: 'If the promotional spam call or SMS happened within the last 7 days, file a DND complaint with your telecom service provider or dial 1909. If more than 7 days have passed, submit the details on Chakshu.',
      },
      {
        q: 'How do I activate DND (Do Not Disturb) preferences?',
        a: 'Call or SMS 1909 toll-free from your registered mobile number to block unwanted commercial categories.',
      },
    ],
  },
  {
    id: 'faq-ceir',
    title: 'Block Your Lost/ Stolen Mobile Handset',
    items: [
      {
        q: 'What documents are required to block a lost or stolen handset?',
        a: 'You need a copy of the police report / FIR, a duplicate SIM for your registered mobile number (for OTP verification), your identity proof, and optionally the mobile purchase invoice.',
      },
      {
        q: 'Can I unblock my phone if I find it later?',
        a: 'Yes. Keep your Request ID safe. Once your phone is recovered, visit the Unblock Found Mobile section, enter the Request ID, verify with OTP, and your IMEI will be unblocked across networks.',
      },
    ],
  },
  {
    id: 'faq-tafcop',
    title: 'Know Mobile Connections in Your Name',
    items: [
      {
        q: 'How many mobile connections are allowed per individual?',
        a: 'A subscriber can hold up to 9 mobile connections in their name nationwide. In Jammu & Kashmir, Assam, and North East Licensed Service Areas (LSAs), the limit is 6 connections.',
      },
      {
        q: 'What happens when I select “Not my number”?',
        a: 'A ticket is logged with the Telecom Service Provider (TSP) for mandatory re-verification or disconnection of the unauthorized connection.',
      },
    ],
  },
  {
    id: 'faq-kym',
    title: 'Know Genuineness of Your Mobile Handset',
    items: [
      {
        q: 'How do I find my phone’s 15-digit IMEI number?',
        a: 'Dial *#06# on your phone keypad, check the label on the original retail box, or inspect Settings → About Phone. Dual-SIM phones have two IMEIs.',
      },
      {
        q: 'How can I verify IMEI without internet access?',
        a: 'Send an SMS typing "KYM <15-digit IMEI>" to 14422 from any mobile phone to receive instant validity and brand details.',
      },
    ],
  },
  {
    id: 'faq-ricwin',
    title: 'Report Incoming International Call with Indian Number',
    items: [
      {
        q: 'Why is an international call displaying a +91 number dangerous?',
        a: 'Fraudsters use illegal telecom exchanges (SIM boxes) to route foreign calls while disguising the caller ID as a local Indian number to evade detection and mislead citizens.',
      },
      {
        q: 'Is there a toll-free number to report or ask about spoofed calls?',
        a: 'Yes, you can reach the helpline at 1963 or 1800110420.',
      },
    ],
  },
  {
    id: 'faq-isp',
    title: 'Know Your Wireline Internet Service Provider',
    items: [
      {
        q: 'What do Category A, B, and C ISPs mean?',
        a: 'Category A covers all-India unified ISP licensees, Category B covers Telecom Circle / Metro area licensees, and Category C covers Secondary Switching Area (SSA) local licensees.',
      },
    ],
  },
  {
    id: 'faq-trusted',
    title: 'Trusted Contact Details',
    items: [
      {
        q: 'How does Trusted Contact Details protect me from search-engine scams?',
        a: 'Instead of trusting unverified ads in search results for bank customer care, this directory lists officially validated phone numbers, toll-free lines, emails, and websites directly.',
      },
    ],
  },
];

export const STATS_SUMMARY = {
  chakshuInputs: '15.03 Lakh',
  chakshuActions: '63.07 Lakh',
  ceirBlocked: '66.78 Lakh',
  ceirTraced: '41.06 Lakh',
  tafcopReceived: '477.82 Lakh',
  tafcopResolved: '445.62 Lakh',
  playStore: '2.8Cr+',
  appStore: '23L+',
};

export const STATE_CEIR_STATS = [
  { state: 'Maharashtra', blocked: 1084200, traced: 694100, recovered: 212450, pct: 30.6 },
  { state: 'Uttar Pradesh', blocked: 942180, traced: 571890, recovered: 168900, pct: 29.5 },
  { state: 'Delhi NCR', blocked: 785410, traced: 512640, recovered: 158300, pct: 30.9 },
  { state: 'Karnataka', blocked: 691320, traced: 462100, recovered: 162140, pct: 35.1 },
  { state: 'Tamil Nadu', blocked: 523800, traced: 344200, recovered: 118420, pct: 34.4 },
  { state: 'Telangana', blocked: 498110, traced: 352980, recovered: 141220, pct: 40.0 },
  { state: 'Gujarat', blocked: 412900, traced: 256410, recovered: 88100, pct: 34.4 },
  { state: 'West Bengal', blocked: 389450, traced: 214900, recovered: 64120, pct: 29.8 },
  { state: 'Rajasthan', blocked: 341200, traced: 205120, recovered: 61880, pct: 30.2 },
  { state: 'Kerala', blocked: 194500, traced: 138400, recovered: 59110, pct: 42.7 },
];

export const LSA_CONNECTION_STATS = [
  { lsa: 'UP (East & West)', requests: 8420100, resolved: 7890400, disconnected: 2140200 },
  { lsa: 'Maharashtra & Mumbai', requests: 7640900, resolved: 7210300, disconnected: 1912500 },
  { lsa: 'Delhi', requests: 5230400, resolved: 4980100, disconnected: 1340900 },
  { lsa: 'Bihar & Jharkhand', requests: 4890200, resolved: 4412800, disconnected: 1180600 },
  { lsa: 'Karnataka', requests: 4110300, resolved: 3920500, disconnected: 940200 },
  { lsa: 'Andhra Pradesh & Telangana', requests: 4580000, resolved: 4312000, disconnected: 1098400 },
  { lsa: 'Tamil Nadu', requests: 3820500, resolved: 3640200, disconnected: 874100 },
  { lsa: 'Assam & North East (Limit: 6)', requests: 1980400, resolved: 1840200, disconnected: 412300 },
];

export const APP_CIRCLE_STATS = [
  { circle: 'Maharashtra', installs: '41.2 Lakh', share: 13.6 },
  { circle: 'Uttar Pradesh', installs: '38.7 Lakh', share: 12.8 },
  { circle: 'Delhi', installs: '29.4 Lakh', share: 9.7 },
  { circle: 'Karnataka', installs: '26.1 Lakh', share: 8.6 },
  { circle: 'Tamil Nadu', installs: '24.8 Lakh', share: 8.2 },
  { circle: 'Gujarat', installs: '22.3 Lakh', share: 7.4 },
  { circle: 'Telangana', installs: '19.8 Lakh', share: 6.5 },
  { circle: 'West Bengal', installs: '17.6 Lakh', share: 5.8 },
];

export const TREND_SERIES = {
  current: [48, 56, 62, 71, 79, 88, 95],
  trend: [22, 34, 49, 61, 74, 86, 100],
  daily: [68, 74, 61, 82, 91, 78, 86],
  labels: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  dailyLabels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
};

export const TRUSTED_BANKS_SAMPLE = [
  { name: 'State Bank of India (SBI)', tollFree: '1800 1234 / 1800 2100', email: 'customercare@sbi.co.in', website: 'https://sbi.co.in', category: 'Public Sector Bank' },
  { name: 'HDFC Bank', tollFree: '1800 1600 / 1800 2600', email: 'support@hdfcbank.com', website: 'https://www.hdfcbank.com', category: 'Private Sector Bank' },
  { name: 'ICICI Bank', tollFree: '1800 1080', email: 'customer.care@icicibank.com', website: 'https://www.icicibank.com', category: 'Private Sector Bank' },
  { name: 'Punjab National Bank (PNB)', tollFree: '1800 1800 / 1800 2021', email: 'care@pnb.co.in', website: 'https://www.pnbindia.in', category: 'Public Sector Bank' },
  { name: 'Axis Bank', tollFree: '1860 419 5555', email: 'email.services@axisbank.com', website: 'https://www.axisbank.com', category: 'Private Sector Bank' },
  { name: 'Bank of Baroda', tollFree: '1800 5700', email: 'bobsupport@bankofbaroda.co.in', website: 'https://www.bankofbaroda.in', category: 'Public Sector Bank' },
];

export const ISP_DIRECTORY_SAMPLE = [
  { name: 'BSNL Bharat Fibre', category: 'Category A', areas: 'All India', pinSample: '247667, 110001, 400001, 560001', contact: '1800-4444' },
  { name: 'Reliance JioFiber', category: 'Category A', areas: 'All India', pinSample: '110001, 247667, 400001, 500001', contact: '1800-896-9999' },
  { name: 'Airtel Xstream Fiber', category: 'Category A', areas: 'All India', pinSample: '110001, 560001, 600001, 400001', contact: '1800-103-6065' },
  { name: 'ACT Fibernet', category: 'Category B', areas: 'Metro & South Circles', pinSample: '560001, 500001, 600001', contact: '9121212121' },
  { name: 'Hathway Broadband', category: 'Category A', areas: 'Pan-India Urban', pinSample: '400001, 110001, 560001', contact: '1800-419-7900' },
  { name: 'Regional SSA FibreNet', category: 'Category C', areas: 'Local District SSA', pinSample: '247667, 248001', contact: '01332-270100' },
];

export const USEFUL_LOGOS = [
  { name: 'C-DOT', logo: '/images/official/logo-cdot.jpg', full: 'Centre for Development of Telematics', url: 'https://www.cdot.in' },
  { name: 'DoT', logo: '/images/official/logo-dot.png', full: 'Department of Telecommunications', url: 'https://dot.gov.in' },
  { name: 'Digital Bharat Nidhi', logo: '/images/official/logo-usof.png', full: 'Universal Service Obligation Fund', url: 'https://usof.gov.in' },
  { name: 'Telecom eServices', logo: '/images/official/logo-dot.png', full: 'DoT Telecom eServices Portal', url: 'https://eservices.dot.gov.in' },
  { name: 'TEC', logo: '/images/official/logo-tec.png', full: 'Telecommunication Engineering Centre', url: 'https://www.tec.gov.in' },
  { name: 'I4C', logo: '/images/official/logo-i4c.png', full: 'Indian Cyber Crime Coordination Centre', url: 'https://cybercrime.gov.in' },
  { name: 'Digital Police', logo: '/images/official/logo-digital-police.png', full: 'National Digital Police Portal', url: 'https://digitalpolice.gov.in' },
  { name: 'Tarang Sanchar', logo: '/images/official/logo-tarang.png', full: 'EMF Tower Radiation Portal', url: 'https://tarangsanchar.gov.in' },
  { name: 'MyGov', logo: '/images/official/logo-mygov.png', full: 'MyGov Citizen Engagement Platform', url: 'https://www.mygov.in' },
  { name: 'UMANG', logo: '/images/official/logo-umang.png', full: 'Unified Mobile Application for New-age Governance', url: 'https://web.umang.gov.in' },
  { name: 'data.gov.in', logo: '/images/official/logo-datagov.png', full: 'Open Government Data Platform India', url: 'https://data.gov.in' },
];

export const FOOTER_LINKS = [
  'Home',
  'About Us',
  'Contact Us',
  'Help',
  'Feedback',
  'Grievance',
  'Accessibility Statement',
  'Important Documents',
  'Website Policies',
  'Cookie Settings',
  'Sitemap',
  'Related Links',
  'Web Information Manager',
];

export const GALLERY_ITEMS = [
  { id: 'g1', caption: 'Lost Handsets Recovered & Returned — Bengaluru Drive', image: '/images/official/gal-bengaluru.jpg' },
  { id: 'g2', caption: 'CEIR Handset Recovery Milestone — Andhra Pradesh', image: '/images/official/gal-ap.jpg' },
  { id: 'g3', caption: 'Recovered Phones Handover — Punjab Police & DoT', image: '/images/official/gal-punjab.jpg' },
  { id: 'g4', caption: 'Citizen Handset Recovery — Telangana Initiative', image: '/images/official/gal-telangana.jpg' },
  { id: 'g5', caption: 'Lost Phones Returned — Rohini, Delhi Drive', image: '/images/official/gal-delhi.jpg' },
  { id: 'g6', caption: 'Recovered Handsets Distribution — Azamgarh, UP', image: '/images/official/gal-azamgarh.jpg' },
];

export const SCENE_CAMERA_TARGETS: Record<SceneKey, { label: string; time: string }> = {
  hero: { label: 'Hero · 7:00 AM', time: '07:00' },
  banners: { label: 'Notifications', time: '07:30' },
  leadership: { label: 'Leadership', time: '07:50' },
  'chakshu-fraud': { label: 'Chakshu Fraud', time: '08:15' },
  'chakshu-spam': { label: 'Chakshu Spam', time: '10:30' },
  'ceir-block': { label: 'Block Phone', time: '12:45' },
  'tafcop-sim': { label: 'My Numbers', time: '14:20' },
  'imei-kym': { label: 'IMEI Check', time: '16:05' },
  'ricwin-intl': { label: 'Intl Call', time: '17:30' },
  'wireline-isp': { label: 'Wireline ISP', time: '18:45' },
  'trusted-contacts': { label: 'Trusted Contacts', time: '19:50' },
  'ai-helper': { label: 'AI Helper', time: '20:15' },
  impact: { label: 'Impact Map', time: '20:45' },
  'mobile-app': { label: 'Mobile App', time: '21:15' },
  awareness: { label: 'Awareness', time: '21:45' },
  'about-faq': { label: 'About & FAQ', time: '22:15' },
  'gallery-footer': { label: 'Join Circle', time: '22:45' },
};
