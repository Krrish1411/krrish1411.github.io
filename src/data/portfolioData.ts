import {
  AppProject,
  ArticleshipFirm,
  ArticleshipHighlight,
  BookPick,
  CaMilestone,
  CertificationItem,
  DeskKitGroup,
  HobbyItem,
  NgoRole,
  PersonalSnapshotItem,
  QuickQuestion,
  RunningMilestone,
  SkillItem,
  SocialLink,
  StravaRunItem,
} from '../types';

export const PROFILE = {
  name: 'Krish Patel',
  roleLine: 'CA Finalist (Group 1 Cleared) · Arch Linux & AI Builder · Starting SK NGO',
  location: 'Ahmedabad, Gujarat, India',
  email: 'getlifelog@proton.me',
  cvEmail: 'krrishrpatel1411@gmail.com',
  motto: 'Not the best, but always trying to be better everyday.',
  greeting: "Hey, I'm Krish.",
  headlineLead: 'CA Finalist by day,',
  headlineHighlight: 'curious builder',
  headlineEnd: '& Seva-minded human always.',
  typingLines: [
    'manifesting becoming a CA this result day...',
    'recovering from a non-stop 5K — 7K next toward 2027...',
    'customizing Arch Linux & building 4 offline tools...',
    'gathering genuine Seva-minded people for SK NGO...',
  ],
  heroIntro:
    "I'm a CA Finalist from Ahmedabad with Group 1 cleared — manifesting becoming a Chartered Accountant this result day. Between 3+ years of real articleship, running from a pure 5K toward a Half Marathon in 2027, and tinkering on Arch Linux with AI, I build free zero-upload tools (PaperDesk, LifeLog, KhataGHAR, AegisVault) and am gathering a Seva-first team for SK (Sanskriti) NGO.",
  portraitUrl: './assets/krish-portrait.jpg',
  avatarUrl: './assets/krish-avatar.jpg',
  buyMeCoffeeUrl: 'https://buymeacoffee.com/Krrish1411',
  githubUrl: 'https://github.com/krrish1411',
  linkedinUrl: 'https://www.linkedin.com/in/krishpatel14/',
  portfolioUrl: 'krrish1411.github.io',
};

export const HERO_STICKY_NOTES = [
  {
    id: 'ca',
    label: 'Big Milestone',
    title: 'Manifesting CA Title',
    sub: 'Group 1 cleared (May 2026) · Group 2 appeared (Nov 2026). 3+ yrs articleship.',
    tone: 'yellow' as const,
  },
  {
    id: 'code',
    label: 'Arch Linux & AI',
    title: '4 Free Offline Apps',
    sub: 'PaperDesk (214 tools), LifeLog, KhataGHAR & AegisVault — zero uploads.',
    tone: 'mint' as const,
  },
  {
    id: 'run',
    label: '2027 Half Marathon',
    title: 'Pure 5K Unlocked',
    sub: 'Just ran 5K non-stop (45 min, zero walking). Recovering now — 7K is next!',
    tone: 'sky' as const,
  },
  {
    id: 'ngo',
    label: 'Day One · Seva',
    title: 'SK (Sanskriti) NGO',
    sub: 'Gathering warm humans for Seva — people, animals, nature & spreading good.',
    tone: 'rose' as const,
  },
];

export const ABOUT_STORY = {
  heading: "Okay, so who is Krish when he's not staring at balance sheets?",
  quickFacts: [
    { label: 'Based in', value: 'Ahmedabad, Gujarat, India' },
    { label: 'Personal Rule', value: 'Once I decide something, I finish it — no excuses' },
    { label: 'Daily OS & Speed', value: 'Pure Arch Linux (custom WM & shell) · 65–70 WPM' },
    { label: 'Currently Reading', value: 'The Power of Your Subconscious Mind · Physical To-Do Notes' },
  ],
};

export const PERSONAL_SNAPSHOT: PersonalSnapshotItem[] = [
  {
    label: '01 · Decision & Grit',
    title: 'The 10th-Std Bet That Shaped Me',
    detail:
      'Picked CA in 10th std when everyone chased engineering. Studied light-hearted without panic, yet pushed through a 104°F COVID fever for Foundation (294/400) and rallied after losing my grandfather to clear Inter both groups first try.',
    tone: 'yellow',
  },
  {
    label: '02 · Gamer → Arch Linux',
    title: 'Lifelong Computer Guy · Zero Windows',
    detail:
      'Grew up as the home tech guy deeply hooked on video games (still love playing them!). That curiosity became a real engineering hobby — my PC runs pure Arch Linux with a custom window manager and shell, zero Windows.',
    tone: 'mint',
  },
  {
    label: '03 · Intentional AI Craft',
    title: 'Knowing Stacks, Context & Low Friction',
    detail:
      'I don\'t just paste shallow prompts — I explore how each language and tech stack works, write context-full prompts, manage token efficiency, and use AI to ship cleaner, low-friction tools like PaperDesk and LifeLog.',
    tone: 'sky',
  },
  {
    label: '04 · Ownership & Growth',
    title: 'Physical Notebooks, Markets & Good Company',
    detail:
      'I want to steer my own life instead of running on autopilot — writing real physical to-do lists, reading mindset books, learning stock technical analysis, and sticking close to people who push each other to grow.',
    tone: 'rose',
  },
];

export const DESK_KIT: DeskKitGroup[] = [
  {
    category: 'Finance, Tax & Audit Stack',
    items: [
      { name: 'TallyPrime & Excel', role: 'Reconciliations, schedules, working papers & 65–70 WPM speed' },
      { name: 'Income Tax & GST Portals', role: 'Forms 3CA/3CB/3CD, HNI ITRs, GSTR-9 & ITC matching' },
      { name: 'Ind AS 110 / 116 & ICAI Standards', role: 'Group consolidation, ROU eliminations & Peer Review QC' },
    ],
  },
  {
    category: 'System, Code & AI Workflow',
    items: [
      { name: 'Arch Linux + Custom WM & Shell', role: 'Minimal, keyboard-first daily driver with zero Windows bloat' },
      { name: 'AI-Assisted Engineering', role: 'Context-rich prompting, stack evaluation & token-smart workflows' },
      { name: 'React, TypeScript & Local-First', role: 'Shipping PaperDesk, LifeLog, KhataGHAR & AegisVault' },
    ],
  },
];

export const CONVERSATION_QA: QuickQuestion[] = [
  {
    id: 'why-ca',
    prompt: 'Why did you pick CA back in 10th standard?',
    tag: 'The origin',
    tone: 'yellow',
    answer:
      'In 10th std everyone around me was chasing engineering while saying there wasn\'t much left in it — so I thought, "why not CA?" I barely knew every detail back then, but I live by one rule (and Ratan Tata\'s line): once I decide, I finish it and make my decision right.',
  },
  {
    id: 'gamer-arch',
    prompt: 'Wait — childhood gamer to pure Arch Linux & AI?',
    tag: 'Tech roots',
    tone: 'mint',
    answer:
      'Always been the "computer guy" at home! I played tons of video games growing up (and still love them), which sparked a real curiosity for software. Today my PC doesn\'t even have Windows — pure Arch Linux with a custom window manager & shell. AI supercharged that hobby: every app I build teaches me which stack, language, and context workflow cuts friction best.',
  },
  {
    id: 'tough-chapters',
    prompt: 'What kept you going through the hardest CA exams?',
    tag: 'Real grit',
    tone: 'sky',
    answer:
      'In Foundation (Dec 2021), I finished online Navkar lectures through a 104°F COVID fever and logged 10-hour days to score 294/400. Before Inter (Nov 2022), losing my grandfather broke me down and I missed mocks — then 1 month before exams I reminded myself how much he respected my CA decision, gave 100%, and cleared both groups on my first attempt!',
  },
  {
    id: 'articleship-vibe',
    prompt: 'What did you love most about your articleship years?',
    tag: 'Growth circle',
    tone: 'yellow',
    answer:
      'Two things: getting real range (from IPO consolidation & Ind AS 116 ROU eliminations at Pankaj R. Shah to full Direct Tax Audits & Peer Review at Govind R. Patel & Co.) and having senior friends who genuinely pushed each other to study and grow. Later I loved paying that forward by helping juniors understand concepts and work faster!',
  },
  {
    id: 'marathon-real',
    prompt: 'How is the 2027 Half Marathon training actually going?',
    tag: 'Strava realness',
    tone: 'sky',
    answer:
      'Just unlocked my first PURE non-stop 5K — zero walking, zero breaks, 45 minutes of pure hell! Currently recovering from that run. No fixed race date yet — the goal is completing a Half Marathon (21.1K) sometime in 2027, climbing steadily: 7K → 10K → 15K → 21.1K.',
  },
  {
    id: 'sk-seva',
    prompt: "What's the honest stage of SK (Sanskriti) NGO?",
    tag: 'Seva first',
    tone: 'rose',
    answer:
      'Zero fake claims — no project has started yet. Right now I\'m gathering enthusiastic, kind people who genuinely care about spreading good. There\'s no rigid box yet, only one fixed core: Seva — whether for people, animals, nature, or making our corner of the world a little kinder.',
  },
];

// Reverse-chronological for Formal Printable CV (Standard CA Recruiter Format)
export const ARTICLESHIP_FIRMS: ArticleshipFirm[] = [
  {
    id: 'govind-graphs',
    firm: 'Govind R. Patel & Co.',
    alias: 'now Graphs & Co.',
    role: 'Article Assistant',
    period: 'Feb 2024 – Mar 2026',
    duration: '2 yrs 2 mos',
    location: 'Ahmedabad, Gujarat',
    summary:
      'Led Direct Tax compliance, end-to-end Tax Audits (Forms 3CA/3CB/3CD), real-estate & business GST annual returns, Charitable Trust registrations, ICAI Peer Review quality control, and junior mentoring.',
    bullets: [
      'Executed end-to-end Tax Audits & tax vouching for individuals, partnership firms, and companies; prepared and verified Forms 3CA, 3CB, and 3CD.',
      'Prepared and filed Income Tax Returns across high-net-worth (surcharge-applicable) individuals, partners, and senior citizens.',
      'Prepared GSTR Annual Returns for real-estate/builder & regular clients, reconciling ITC matching and cross-verifying Tax Audit data against GST filings.',
      'Managed Charitable Trust registration applications, department queries, and formal notice replies.',
      'Coordinated the firm\'s ICAI Peer Review readiness — structured quality-control checklists, filtered and organized audit documentation, and managed the review workflow.',
      'Mentored junior articles on tax/audit concepts, exam study doubts, and faster, lower-friction execution workflows.',
    ],
    tools: 'Income Tax Portal · Forms 3CA/3CB/3CD · GSTR-9 · TallyPrime · Excel',
  },
  {
    id: 'pankaj-shah',
    firm: 'Pankaj R. Shah & Associates',
    alias: 'Chartered Accountants',
    role: 'Article Assistant',
    period: 'Jan 2023 – Feb 2024',
    duration: '1 yr 2 mos',
    location: 'Ahmedabad, Gujarat',
    summary:
      'Gained high-complexity corporate exposure across IPO Restated Consolidated Financials (Ind AS 110 & 116), listed-company audits, corporate GST reconciliations & revocations, State textile refunds, and government TDS/TCS compliance.',
    bullets: [
      'Collaborated with merchant bankers on Restated Consolidated Financial Information for a group IPO — consolidating subsidiary financials and executing complex inter-company eliminations, including Ind AS 116 inter-company ROU Asset & Lease Liability eliminations.',
      'Performed audit vouching, interim financial reporting, and financial statement preparation for 1–2 listed entities alongside internal and statutory audit engagements.',
      'Handled large-corporate GST reconciliations, drafted GST notice replies, and successfully revived a suspended GST registration for vendor compliance.',
      'Assisted with State Government textile subsidy/refund applications and GST return certifications.',
      'Executed GST TDS/TCS compliance for government companies alongside dedicated TDS/TCS audit working and return filings.',
    ],
    tools: 'Ind AS 110 & 116 · Listed Audits · GST Portal · TDS/TCS · Financial Statements',
  },
];

// Chronological Story Timeline: CA Foundation → CA Inter → PRS → GRP → CA Final
export const CA_MILESTONES: CaMilestone[] = [
  {
    id: 'ca-foundation',
    stage: 'CA Foundation',
    period: 'December 2021',
    status: 'Cleared · 294 / 400 (73.5%)',
    institution: 'Institute of Chartered Accountants of India (ICAI)',
    humanNote:
      'Decided on CA back in 10th std with a "finish what you start" rule — studied Navkar online lectures through a 104°F COVID fever and logged 10-hour days.',
    summary:
      'Scored 294/400 (73.5%) on first attempt after disciplined 10-hour study days during COVID, joining the CA Intermediate provisional batch even before results were out.',
    details: [
      'Completed online Foundation coaching during the 2020–21 COVID wave despite pushing through a 104°F fever to never fall behind.',
      'Mastered double-entry accounting foundations that later inspired building KhataGHAR.',
    ],
  },
  {
    id: 'ca-inter',
    stage: 'CA Intermediate',
    period: 'November 2022',
    status: 'Both Groups Cleared · 1st Attempt',
    institution: 'Institute of Chartered Accountants of India (ICAI)',
    humanNote:
      'Lost my grandfather during exam prep and missed mocks — rallied 1 month out honoring his respect for my CA decision and cleared both groups first try.',
    summary:
      'Cleared both groups in the very first attempt across Accounting, Corporate Law, Costing, Direct & Indirect Taxation, Auditing, and Financial Management.',
    details: [
      'Overcame a deeply personal family bereavement during preparation through a focused last-month strategy.',
      'Combined rock-solid Group 1 preparation with smart, high-yield Group 2 execution to clear both groups together.',
    ],
  },
  {
    id: 'articleship-pankaj',
    stage: 'Pankaj R. Shah & Associates',
    period: 'Jan 2023 – Feb 2024',
    status: 'Article Assistant · 1 yr 2 mos',
    institution: 'IPO Consolidation, Listed Audits, Corporate GST & Govt TDS/TCS · Ahmedabad',
    humanNote:
      'Worked with merchant bankers on IPO restated consolidated financials (Ind AS 116 ROU eliminations!), listed audits & great seniors like friends who pushed everyone to grow.',
    summary: ARTICLESHIP_FIRMS[1].summary,
    details: ARTICLESHIP_FIRMS[1].bullets,
  },
  {
    id: 'articleship-govind',
    stage: 'Govind R. Patel & Co. (now Graphs & Co.)',
    period: 'Feb 2024 – Mar 2026',
    status: 'Article Assistant · 2 yrs 2 mos',
    institution: 'Direct Tax, Tax Audit, GST Annual Returns, Peer Review & Junior Mentoring · Ahmedabad',
    humanNote:
      'Owned end-to-end tax audits (3CA/3CB/3CD), Peer Review QC, trust registrations & mentored juniors on concepts, studies, and fast low-friction workflows.',
    summary: ARTICLESHIP_FIRMS[0].summary,
    details: ARTICLESHIP_FIRMS[0].bullets,
  },
  {
    id: 'ca-final',
    stage: 'CA Final',
    period: 'May 2026 & Nov 2026',
    status: 'Group 1 Cleared · Awaiting Group 2 Result',
    institution: 'Institute of Chartered Accountants of India (ICAI)',
    humanNote:
      'Cleared Group 1 in May 2026 pushing past a brutal AFM paper — gave Group 2 in Nov 2026, manifesting adding "CA" before my name this result day!',
    summary:
      'Cleared Group 1 (May 2026) covering Financial Reporting, Advanced Financial Management, and Advanced Auditing; appeared for Group 2 (Nov 2026) covering Direct Tax, Indirect Tax (GST), and Integrated Business Solutions.',
    details: [
      'Cleared Group 1 with strong scores despite a notoriously tough AFM paper.',
      'Appeared for Group 2 in November 2026 — awaiting results while staying grounded and sharpening finance + tech skills.',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { name: 'SEBI — Investor Awareness Test', category: 'Capital Markets' },
  { name: 'Business Analysis & Process Management', category: 'Process & Operations' },
  { name: 'Investment Risk Management', category: 'Finance & Risk' },
];

export const ARTICLESHIP_HIGHLIGHTS: ArticleshipHighlight[] = [
  {
    area: 'IPO Restated Consolidation & Listed Audits',
    firmTag: 'Pankaj R. Shah & Associates',
    summary:
      'Worked with merchant bankers on group IPO restated financials — consolidating subsidiaries & eliminating complex Ind AS 116 inter-company ROU assets/liabilities, plus vouching & interim financials for listed companies.',
    tools: 'Ind AS 110 & 116 · Interim Reports · Statutory & Internal Audit',
    tone: 'sky',
  },
  {
    area: 'Direct Tax & Forms 3CA / 3CB / 3CD',
    firmTag: 'Govind R. Patel & Co. (Graphs & Co.)',
    summary:
      'End-to-end tax audits & vouching for individuals, firms, and companies; HNI surcharge, partner & senior citizen ITRs; plus Charitable Trust registrations, queries & notice replies.',
    tools: 'Forms 3CA/3CB/3CD · Income Tax Portal · Trust Compliance',
    tone: 'yellow',
  },
  {
    area: 'Corporate GST, Revocations & State Refunds',
    firmTag: 'Both Firms · 3+ Yrs Exposure',
    summary:
      'Large-company GST reconciliations, GSTR annual returns for builder/construction & regular clients, Tax Audit vs GST cross-checks, suspended GST revocation, State textile refunds & Govt GST TDS/TCS.',
    tools: 'GSTR-9 · ITC Matching · Govt TDS/TCS · Notice Replies',
    tone: 'mint',
  },
  {
    area: 'ICAI Peer Review QC & Junior Mentoring',
    firmTag: 'Govind R. Patel & Co. (Graphs & Co.)',
    summary:
      'Managed firm Peer Review readiness with structured QC checklists and organized documentation, while helping junior articles understand concepts, study smarter, and work faster.',
    tools: 'Peer Review Checklists · Quality Control · 65–70 WPM Workflows',
    tone: 'rose',
  },
];

export const SKILL_MATRIX: SkillItem[] = [
  {
    name: 'Direct Tax, HNI ITRs & Tax Audits (3CA/3CB/3CD)',
    category: 'tax',
    categoryLabel: 'Tax & GST',
    focus: 'End-to-end tax audits for individuals, firms & companies, surcharge ITRs, Trust registrations & notice replies',
    tools: 'Income Tax Act · Forms 3CA/3CB/3CD · Portal',
  },
  {
    name: 'GST Annual Returns, Revocations & Govt TDS/TCS',
    category: 'tax',
    categoryLabel: 'Tax & GST',
    focus: 'Builder & corporate GSTR-9, ITC matching, Tax-vs-GST reconciliation, State textile refunds & TDS/TCS audits',
    tools: 'GST Portal · GSTR-2B/9 · TallyPrime · Schedules',
  },
  {
    name: 'IPO Consolidation & Ind AS 110 / 116',
    category: 'audit',
    categoryLabel: 'Audit & Accounts',
    focus: 'Restated consolidated financials with merchant bankers & inter-company ROU asset/lease liability eliminations',
    tools: 'Ind AS 110 & 116 · Group Consolidation · Schedule III',
  },
  {
    name: 'Listed Statutory Audit, Internal Audit & Peer Review',
    category: 'audit',
    categoryLabel: 'Audit & Accounts',
    focus: 'Listed company vouching & interim reports, statutory/internal audits & ICAI Peer Review quality control',
    tools: 'Standards on Auditing · Peer Review QC Checklists',
  },
  {
    name: 'Stock Trading, Technical Analysis & Risk',
    category: 'finance',
    categoryLabel: 'Finance & Tools',
    focus: 'Active market learner combining technical analysis, SEBI fundamentals, and investment risk discipline',
    tools: 'Technical Charts · Annual Reports · Risk Models',
  },
  {
    name: 'Process Speed, Excel & Analytical Thinking',
    category: 'finance',
    categoryLabel: 'Finance & Tools',
    focus: 'Process-oriented reconciliations, structured data filtering, junior mentoring & 65–70 WPM execution speed',
    tools: 'Microsoft Excel · TallyPrime · Documentation QC',
  },
  {
    name: 'Arch Linux, Custom Shells & Web Engineering',
    category: 'code',
    categoryLabel: 'Coding & Apps',
    focus: 'Daily Arch Linux (custom WM & shell, zero Windows) + shipping offline-first React & TypeScript tools',
    tools: 'Arch Linux · TypeScript · React · Tailwind · SQLite',
  },
  {
    name: 'AI Workflow Engineering & Context Design',
    category: 'code',
    categoryLabel: 'Coding & Apps',
    focus: 'Context-rich prompting, token-efficient iteration, choosing right stacks/languages & frictionless automation',
    tools: 'LLM Workflows · Stack Evaluation · Local-First Apps',
  },
];

export const APPS_DATA: AppProject[] = [
  {
    id: 'paperdesk',
    name: 'PaperDesk',
    tagline: 'Private browser office studio & 214 zero-upload tools',
    problemSolved:
      'Built this because uploading sensitive client PDFs or spreadsheets to random online converters felt completely wrong.',
    description:
      'A private in-browser Office Studio (Alpha) with Dual-Engine PDF ↔ Excel + OCR and 214 client-side document, spreadsheet, image, media, and developer utilities — zero uploads.',
    category: 'office',
    liveUrl: 'https://krrish1411.github.io/PaperDesk/',
    previewUrl: 'https://krrish1411.github.io/PaperDesk/',
    repoUrl: 'https://github.com/krrish1411',
    themeColor: '#d97706',
    stickyTone: 'rose',
    categoryLabel: 'Office & PDF Studio',
    iconUrl: './assets/paperdesk-icon.svg',
    highlights: [
      '214 zero-upload tools running 100% locally inside your browser',
      'Dual-Engine PDF ↔ Excel conversion + OCR built for real finance/doc work',
      'Covers PDFs, spreadsheets, documents, images, media & developer utilities',
      'Private by design — your files never touch an external server',
    ],
    techStack: ['214 Client Tools', 'PDF ↔ Excel + OCR', 'Zero-Upload', 'PWA'],
  },
  {
    id: 'lifelog',
    name: 'LifeLog',
    tagline: 'Offline study journal, habits & focus timer',
    problemSolved:
      'Built this during heavy CA study stretches because every focus app wanted a login or ₹400/month.',
    description:
      'A super-fast personal workspace for markdown notes, daily habits, and Pomodoro sessions — opens in a blink and keeps everything on your own device.',
    category: 'productivity',
    liveUrl: 'https://krrish1411.github.io/Lifelog-Releases/',
    previewUrl: 'https://krrish1411.github.io/Lifelog-Releases/',
    repoUrl: 'https://github.com/krrish1411',
    themeColor: '#0f766e',
    stickyTone: 'mint',
    categoryLabel: 'Productivity',
    iconUrl: './assets/lifelog-icon.png',
    highlights: [
      'Opens instantly — zero sign-up walls or cloud sync delays',
      'Local SQLite / browser storage so your daily notes stay yours',
      'Markdown notes + habit tracking + Pomodoro study timer in one place',
      '100% free, open-source, and works completely offline',
    ],
    techStack: ['Local-First', 'SQLite', 'Markdown', 'Pomodoro'],
  },
  {
    id: 'khataghar',
    name: 'KhataGHAR',
    tagline: 'CA-style double-entry personal money ledger',
    problemSolved:
      'Built this because normal expense trackers break basic accounting rules (or ask for bank logins!).',
    description:
      'An offline personal finance tracker built with real double-entry discipline — track expenses, assets, liabilities, and net worth privately.',
    category: 'finance',
    liveUrl: 'https://krrish1411.github.io/KhataGHAR/',
    previewUrl: 'https://krrish1411.github.io/KhataGHAR/',
    repoUrl: 'https://github.com/krrish1411',
    themeColor: '#1e3a5f',
    stickyTone: 'sky',
    categoryLabel: 'Personal Finance',
    iconUrl: './assets/khataghar-icon.svg',
    highlights: [
      'Real double-entry accounting so every rupee actually reconciles',
      'No bank-scraping or risky account linking required',
      'Clear monthly cash-flow charts, budgets, and net-worth summary',
      'Saved locally in IndexedDB with one-click portable backups',
    ],
    techStack: ['Double-Entry', 'IndexedDB', 'Offline Ledger', 'Cash Flow'],
  },
  {
    id: 'aegisvault',
    name: 'AegisVault',
    tagline: 'Lightweight local encrypted notes & password vault',
    problemSolved:
      'Built this as a quiet, self-owned locker for important IDs, credentials, and private notes.',
    description:
      'A minimal browser vault that encrypts sensitive records right on your device before saving, with easy encrypted JSON export whenever you want.',
    category: 'security',
    liveUrl: 'https://krrish1411.github.io/AegisVault/',
    previewUrl: 'https://krrish1411.github.io/AegisVault/',
    repoUrl: 'https://github.com/krrish1411',
    themeColor: '#b45309',
    stickyTone: 'yellow',
    categoryLabel: 'Privacy Utility',
    iconUrl: './assets/aegisvault-icon.svg',
    highlights: [
      'Client-side encryption using standard browser Web Crypto APIs',
      'Zero external servers holding your passwords or personal docs',
      'Fast, calm interface for finding what you need in seconds',
      'Instant encrypted JSON export so you never get locked out',
    ],
    techStack: ['Web Crypto API', 'Client-Encrypted', 'JSON Export'],
  },
];

export const NGO_DATA = {
  name: 'SK (Sanskriti) NGO',
  stage: 'Day One · Gathering Our Seva Team',
  headline: 'No rigid box or fake numbers — just one fixed core: Seva.',
  intro:
    "I'd rather be 100% honest than put made-up impact counters on a website. No project has started yet — right now I'm gathering enthusiastic, kind people who genuinely want to spread good. There's no rigid limit on what we help with, because Seva is fixed: whether it's for people, animals, nature, or simply making the world a little kinder.",
  principles: [
    {
      title: 'Seva Is Fixed — People, Animals & Nature',
      description:
        'No artificial boundaries. Wherever genuine help is needed — supporting people in need, caring for animals, protecting nature, or spreading kindness — we want to show up.',
    },
    {
      title: 'Enthusiastic Humans Over Social-Media Noise',
      description:
        'Looking for grounded, warm teammates who genuinely feel excited about helping others consistently, without ego or big speeches.',
    },
    {
      title: 'Clean, Open Accounting From Rupee One',
      description:
        'Using my CA training to ensure whenever our first drive begins, every single rupee is tracked cleanly and shared transparently with everyone involved.',
    },
  ],
  roles: [
    {
      title: 'People & Community Seva',
      focus: 'Spot genuine local needs and help plan simple, real weekend actions for families and people who need a steady hand.',
      commitment: 'Flexible · Weekends',
      tone: 'rose',
    },
    {
      title: 'Animals & Nature Care',
      focus: 'Show up for stray animals, green drives, and everyday acts of kindness toward nature and the world around us.',
      commitment: 'On-Ground · Local',
      tone: 'yellow',
    },
    {
      title: 'Core Team & Organizers',
      focus: 'Help shape SK from day one — coordinating volunteers, keeping clean records, and building steady Seva momentum together.',
      commitment: 'Remote or Ahmedabad',
      tone: 'mint',
    },
  ] as NgoRole[],
};

export const MARATHON_TARGET = {
  targetWindowLabel: 'Sometime in 2027',
  targetLabel: 'Half Marathon Goal (21.1 km in 2027)',
  currentStatus: 'Just unlocked my first PURE non-stop 5K (45 min, zero walking!). Recovering right now — climbing 7K → 10K → 15K → 21.1K anytime in 2027.',
};

export const RUNNING_MILESTONES: RunningMilestone[] = [
  {
    id: 'start',
    distance: 'Start',
    label: 'First Good Run',
    status: 'done',
    note: 'Got out the door and logged my first real run with walking breaks.',
  },
  {
    id: '4k',
    distance: '4 km',
    label: 'Navy Day 4K',
    status: 'done',
    note: 'Celebrated Navy Day on 4th Dec with 4 km — trimmed breaks down to just 2–4 mins.',
  },
  {
    id: '5k',
    distance: '5 km',
    label: 'Pure Non-Stop 5K',
    status: 'done',
    note: '45 minutes of pure non-stop running — zero walking, zero breaks. Pure grit!',
  },
  {
    id: '7k',
    distance: '7 km',
    label: 'Next Target',
    status: 'next',
    note: 'Recovering right now from the non-stop 5K — building steady legs for 7 km next.',
  },
  {
    id: '10k',
    distance: '10 km',
    label: 'Double Digits',
    status: 'upcoming',
    note: 'Crossing the 10 km milestone with controlled pacing and aerobic endurance.',
  },
  {
    id: '15k',
    distance: '15 km',
    label: 'Endurance Bridge',
    status: 'upcoming',
    note: 'Long weekend runs building mental toughness and fueling discipline.',
  },
  {
    id: '21k',
    distance: '21.1 km',
    label: 'Half Marathon 2027',
    status: 'upcoming',
    note: 'Completing a full 21.1 km Half Marathon sometime inside 2027 — proving consistency beats shortcuts.',
  },
];

export const STRAVA_RUNS: StravaRunItem[] = [
  {
    id: 'run-5-pure-5k',
    embedId: '21292713544',
    token: 'Mzs72rrD4MMynGCzfmhNUNM1R1kgfHaM6jAS04uB0yg',
    shortLabel: 'Pure 5K (Non-Stop)',
    distanceLabel: '5.0 km · 45 min',
    dateLabel: 'Latest Milestone',
    highlightTag: 'Zero Walking · Zero Breaks',
    note: 'Actual 5K pure running — zero walking, zero breaks, 45 minutes of pure hell and pure pride. Currently recovering from this one before going after 7K!',
  },
  {
    id: 'run-4-first-5k',
    embedId: '21267992583',
    token: '5X1hg7BoMNqHN0XrHXqZ9QylZzjBtVJEgDM_gf30Beg',
    shortLabel: 'First 5K',
    distanceLabel: '5.0 km',
    dateLabel: 'Run #4',
    highlightTag: 'Distance Unlocked',
    note: 'My very first 5K distance — had slight walking breaks, proving to my head that 5 kilometers was totally doable.',
  },
  {
    id: 'run-3-better',
    embedId: '21244767824',
    token: 'LbB7V5gT2YsqF49cdYF5CfNTsGbKjPAg1qCGR7BN0-Y',
    shortLabel: 'Better Every Day',
    distanceLabel: 'Consistency Run',
    dateLabel: 'Run #3',
    highlightTag: 'Showing Up',
    note: 'Not chasing perfection — just showing up and trying to be a little better every single day.',
  },
  {
    id: 'run-2-navy-4k',
    embedId: '21227827703',
    token: 'iwRpry6-oNMqGYdtUQtx7xxpEVOBdhsA80bzl6WeeVQ',
    shortLabel: 'Navy Day 4K',
    distanceLabel: '4.0 km',
    dateLabel: '4th December',
    highlightTag: '2–4 Min Breaks Only',
    note: 'Celebrated Navy Day on 4th Dec with a 4 km run — still took breaks, but cut them down to just 2–4 minutes. Real visible progress!',
  },
  {
    id: 'run-1-first',
    embedId: '21209443383',
    token: 'Q75QcjgYnFcm5AuHTyErj58DrY1xVdC9a2W9QTwvlXQ',
    shortLabel: 'First Good Run',
    distanceLabel: 'Day One Base',
    dateLabel: 'Run #1',
    highlightTag: 'Where It Started',
    note: 'First ever good run after deciding to start running — took plenty of breaks, just building the habit of lacing up.',
  },
];

export const BEYOND_RESUME = {
  hobbies: [
    {
      title: 'Video Games & Arch Linux',
      note: 'Lifelong home "computer guy" who grew up playing tons of games (and still loves them!). Running pure Arch Linux (custom WM & shell, zero Windows) keeps my tech curiosity alive.',
      tone: 'mint',
      tilt: '-rotate-[0.6deg]',
    },
    {
      title: 'Physical Notebooks & Control',
      note: 'I prefer taking life in my own hands instead of letting days control me. Writing to-do lists on paper and physically checking them off hits different.',
      tone: 'yellow',
      tilt: 'rotate-[0.6deg]',
    },
    {
      title: 'Exploring AI & Better Workflows',
      note: 'Obsessed with learning what each stack and language does best, writing detailed context-full prompts, managing tokens smartly, and cutting friction out of work.',
      tone: 'sky',
      tilt: 'rotate-[0.4deg]',
    },
    {
      title: 'Stock Charts & Real Company',
      note: 'Active learner in stock trading & technical analysis — and always happiest around grounded people who push each other to study, grow, and stay humble.',
      tone: 'rose',
      tilt: '-rotate-[0.5deg]',
    },
  ] as HobbyItem[],
  books: [
    {
      title: 'The Power of Your Subconscious Mind',
      author: 'Joseph Murphy',
      status: 'Currently Reading',
      takeaway: 'Exploring how mindset, self-belief, and deliberate daily habits shape the outcomes we manifest.',
    },
    {
      title: 'The Psychology of Money',
      author: 'Morgan Housel',
      takeaway: 'Taught me that staying calm, process-oriented, and patient beats trying to look like the smartest person in the room.',
    },
    {
      title: 'Deep Work',
      author: 'Cal Newport',
      takeaway: 'Shaped how I protect focused 10-hour study blocks — and directly nudged me into coding LifeLog.',
    },
  ] as BookPick[],
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'LinkedIn',
    handle: 'in/krishpatel14',
    url: 'https://www.linkedin.com/in/krishpatel14/',
    icon: 'linkedin',
    category: 'professional',
  },
  {
    name: 'GitHub',
    handle: '@krrish1411',
    url: 'https://github.com/krrish1411',
    icon: 'github',
    category: 'professional',
  },
  {
    name: 'Telegram',
    handle: '@Krrish_1411',
    url: 'https://t.me/Krrish_1411',
    icon: 'telegram',
    category: 'messaging',
  },
  {
    name: 'Instagram',
    handle: '@Krrish_1411',
    url: 'https://instagram.com/Krrish_1411',
    icon: 'instagram',
    category: 'social',
  },
  {
    name: 'Snapchat',
    handle: 'Krrish_1411',
    url: 'https://snapchat.com/add/Krrish_1411',
    icon: 'snapchat',
    category: 'social',
  },
  {
    name: 'WhatsApp',
    handle: 'Krrish_1411',
    url: '',
    icon: 'whatsapp',
    category: 'messaging',
  },
];
