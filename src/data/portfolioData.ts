import {
  AppProject,
  ArticleshipHighlight,
  BookPick,
  CaMilestone,
  HobbyItem,
  NgoRole,
  QuickQuestion,
  SkillItem,
  SocialLink,
} from '../types';

export const PROFILE = {
  name: 'Krish Patel',
  roleLine: 'CA Finalist (Group 1 Cleared) · Builder · Starting SK / Sanskriti NGO',
  location: 'India',
  email: 'getlifelog@proton.me',
  greeting: "Hey, I'm Krish.",
  headlineLead: 'CA Finalist by day,',
  headlineHighlight: 'curious builder',
  headlineEnd: '& people-person always.',
  typingLines: [
    'manifesting becoming a CA this result day...',
    'training for my 2027 Half Marathon...',
    'building tiny offline apps at midnight...',
    'gathering a real core team for SK NGO...',
  ],
  heroIntro:
    "Welcome to my corner of the internet. If you want the clean, straight-to-the-point CV, hit Resume up top. Otherwise, stick around — I'll walk you through my CA journey, my 2027 Half Marathon prep, the offline apps I end up coding, and the SK (Sanskriti) NGO team I'm slowly putting together.",
  portraitUrl: './assets/krish-portrait.jpg',
  avatarUrl: './assets/krish-avatar.jpg',
  buyMeCoffeeUrl: 'https://buymeacoffee.com/Krrish1411',
  githubUrl: 'https://github.com/krrish1411',
};

export const HERO_STICKY_NOTES = [
  {
    id: 'ca',
    label: 'Big Milestone',
    title: 'Manifesting CA Title',
    sub: 'Group 1 cleared — manifesting adding "CA" before my name this result day.',
    tone: 'yellow' as const,
  },
  {
    id: 'code',
    label: 'Side Habit',
    title: '3 Live Offline Apps',
    sub: 'Built to solve everyday annoyances — free & open-source.',
    tone: 'mint' as const,
  },
  {
    id: 'ngo',
    label: 'Heart Project',
    title: 'SK (Sanskriti) NGO',
    sub: 'Day one. Gathering dependable people to help locally.',
    tone: 'rose' as const,
  },
  {
    id: 'run',
    label: '2027 Goal',
    title: 'Half Marathon Prep',
    sub: 'Early morning runs, building mileage & discipline step by step.',
    tone: 'sky' as const,
  },
];

export const ABOUT_STORY = {
  heading: "Okay, so who is Krish when he's not staring at balance sheets?",
  paragraphs: [
    "Honestly, I'm someone who gets genuinely excited by two worlds that rarely sit at the same table: clean accounting and clean code. Doing Chartered Accountancy taught me how businesses actually breathe — where the money moves, how taxes work, and why honest numbers matter.",
    "The coding side started completely by accident. I got tired of bloated apps asking for logins, monthly subscriptions, or my bank passwords just to track daily habits or personal expenses. So I built my own — fast, offline tools that just work. That's how LifeLog, KhataGHAR, and AegisVault happened.",
    "Outside finance and code, I'm training steadily for a Half Marathon in 2027 and starting SK (Sanskriti) NGO the honest way — no big speeches or flashy claims, just gathering grounded friends who want to show up consistently for people around us.",
  ],
  quickFacts: [
    { label: 'Manifesting right now', value: 'Becoming a Chartered Accountant this result day' },
    { label: '2027 personal challenge', value: 'Training steadily for a 21.1 km Half Marathon' },
    { label: 'How I build software', value: 'Offline-first, zero bloat, built for daily use' },
    { label: 'Always up for', value: 'Finance chats, app ideas, running tips & SK NGO teammates' },
  ],
};

export const CONVERSATION_QA: QuickQuestion[] = [
  {
    id: 'ca-code',
    prompt: 'Wait — a CA student who actually codes?',
    tag: 'The combo',
    tone: 'sky',
    answer:
      "Haha, yes! Most people think CA means living inside Excel forever (and honestly, I do love a good spreadsheet). Coding happened because whenever I ran into a daily annoyance — like tracking study hours or double-entry personal expenses — building a small web app felt way better than paying for 4 subscriptions.",
  },
  {
    id: 'ca-prep',
    prompt: 'How is the CA Final journey going?',
    tag: 'Result day',
    tone: 'yellow',
    answer:
      "Group 1 is already cleared, and right now I'm manifesting becoming a full Chartered Accountant this result day! Articleship gave me real hands-on practice with ITRs, GST reconciliations, and statutory audits — now just keeping fingers crossed and staying grounded.",
  },
  {
    id: 'marathon',
    prompt: 'Tell me about the 2027 Half Marathon goal!',
    tag: 'Running',
    tone: 'mint',
    answer:
      "After sitting at a study desk for years, I wanted a real physical challenge that rewards consistency over shortcuts. I'm building my running base steadily toward a 2027 Half Marathon (21.1 km) — early mornings, gradual mileage, and learning to enjoy the quiet grind.",
  },
  {
    id: 'sk-ngo',
    prompt: "What's the honest stage of SK (Sanskriti) NGO?",
    tag: 'Community',
    tone: 'rose',
    answer:
      "We're genuinely at Day One — and I'd rather be 100% honest about that than fake big impact numbers. Right now I'm meeting grounded people who care about helping students and local families, so we can start small, keep every rupee cleanly accounted for, and stick with it.",
  },
];

export const CA_MILESTONES: CaMilestone[] = [
  {
    id: 'ca-final',
    stage: 'CA Final',
    period: 'Current Milestone',
    status: 'Group 1 Cleared · Manifesting CA This Result Day',
    institution: 'Institute of Chartered Accountants of India (ICAI)',
    humanNote: 'Group 1 cleared — manifesting becoming a Chartered Accountant this result day.',
    summary:
      'Cleared Group 1 covering Financial Reporting, Advanced Financial Management, and Advanced Auditing, with Group 2 covering Direct Tax, Indirect Tax (GST), and Integrated Business Solutions.',
    details: [
      'Built strong command over Ind AS financial reporting, audit standards, and corporate finance.',
      'Applied Direct Tax case laws, GST compliance rules, and multi-disciplinary business analysis.',
    ],
  },
  {
    id: 'articleship',
    stage: 'CA Articleship Training',
    period: '3 Years Practical',
    status: 'Real-World Practice Exposure',
    institution: 'Chartered Accountancy Firm · India',
    humanNote: 'Where textbook sections turned into real client files, deadlines & chai breaks.',
    summary:
      'Hands-on exposure across statutory & tax audits, GST return reconciliations, income tax computations, and day-to-day client accounting queries.',
    details: [
      'Prepared and reviewed corporate & individual ITR computations, TDS returns, and Tax Audit working papers.',
      'Handled monthly GSTR-1 / GSTR-3B filings, GSTR-2B input tax credit reconciliations, and annual GST working.',
      'Assisted with statutory audits, ledger scrutiny, vouching, and finalization of financial statements.',
    ],
  },
  {
    id: 'ca-inter',
    stage: 'CA Intermediate',
    period: 'Cleared',
    status: 'Both Groups Cleared',
    institution: 'Institute of Chartered Accountants of India (ICAI)',
    humanNote: 'The chapter where finance, law, and taxation genuinely started clicking.',
    summary:
      'Built strong fundamentals across Accounting, Corporate Law, Costing, Direct & Indirect Taxation, Auditing, and Financial Management.',
    details: [
      'Developed structured analytical habits around reading statutes, balance sheets, and cost structures.',
      'Started combining Excel automation and personal finance study alongside ICAI coursework.',
    ],
  },
  {
    id: 'ca-foundation-bcom',
    stage: 'CA Foundation & B.Com',
    period: 'Where It Started',
    status: 'Cleared',
    institution: 'ICAI & Undergraduate Commerce',
    humanNote: 'Learned double-entry accounting here — which literally inspired KhataGHAR later.',
    summary:
      'Established core accounting principles, business laws, economics, and quantitative aptitude before entering articleship and Intermediate.',
    details: [
      'Mastered double-entry bookkeeping mechanics that later inspired building KhataGHAR.',
    ],
  },
];

export const ARTICLESHIP_HIGHLIGHTS: ArticleshipHighlight[] = [
  {
    area: 'Direct Tax & ITRs',
    summary:
      'Income tax computations for individuals & businesses, capital gains schedules, TDS/TCS checks, and tax audit working.',
    tools: 'Income Tax Portal · Excel · Schedules',
    tone: 'yellow',
  },
  {
    area: 'GST & ITC Matching',
    summary:
      'Monthly GSTR-1 & 3B filings, GSTR-2B vs books reconciliation, vendor mismatch follow-ups, and annual GST working.',
    tools: 'GST Portal · TallyPrime · Excel Lookups',
    tone: 'mint',
  },
  {
    area: 'Audit & Financial Statements',
    summary:
      'Trial balance scrutiny, vouching, fixed asset & depreciation schedules, bank reconciliations, and balance sheet drafting.',
    tools: 'TallyPrime · Ind AS / AS Checklists',
    tone: 'sky',
  },
  {
    area: 'Personal Finance & Markets',
    summary:
      'Studying mutual fund SIP discipline, reading annual reports, ROCE/ROE checks, and building sane personal budgets.',
    tools: 'Annual Reports · Cash-Flow Models',
    tone: 'rose',
  },
];

export const SKILL_MATRIX: SkillItem[] = [
  {
    name: 'Income Tax & Direct Tax Compliance',
    category: 'tax',
    categoryLabel: 'Tax & GST',
    focus: 'ITR filings, capital gains, TDS/TCS checks & tax audit documentation',
    tools: 'Income Tax Act · Portal · Schedules',
  },
  {
    name: 'GST Compliance & ITC Reconciliation',
    category: 'tax',
    categoryLabel: 'Tax & GST',
    focus: 'GSTR-1, GSTR-3B, GSTR-2B matching & annual return working',
    tools: 'GST Portal · Reconciliation Templates',
  },
  {
    name: 'Statutory & Tax Auditing',
    category: 'audit',
    categoryLabel: 'Audit & Accounts',
    focus: 'Ledger scrutiny, vouching, internal control checks & working papers',
    tools: 'Standards on Auditing · Checklists',
  },
  {
    name: 'Financial Reporting & Bookkeeping',
    category: 'audit',
    categoryLabel: 'Audit & Accounts',
    focus: 'Double-entry architecture, Ind AS / AS basics & balance sheet finalization',
    tools: 'TallyPrime · Schedule III',
  },
  {
    name: 'Excel & Financial Structuring',
    category: 'finance',
    categoryLabel: 'Finance & Tools',
    focus: 'Clean reconciliation sheets, pivot summaries, cash-flow tracking & SIP planning',
    tools: 'Microsoft Excel · Google Sheets',
  },
  {
    name: 'Equity & Mutual Fund Basics',
    category: 'finance',
    categoryLabel: 'Finance & Tools',
    focus: 'Reading annual reports, ROCE/ROE checks & disciplined personal budgeting',
    tools: 'Annual Reports · Fundamental Ratios',
  },
  {
    name: 'Frontend Web & UI Engineering',
    category: 'code',
    categoryLabel: 'Coding & Apps',
    focus: 'Building fast, clean web tools that feel smooth on desktop and mobile',
    tools: 'TypeScript · React · Tailwind · Framer Motion',
  },
  {
    name: 'Local-First Storage & Privacy',
    category: 'code',
    categoryLabel: 'Coding & Apps',
    focus: 'Offline data persistence, browser encryption APIs & portable JSON backups',
    tools: 'SQLite · IndexedDB · Web Crypto API',
  },
];

export const APPS_DATA: AppProject[] = [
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
  stage: 'Day One · Building the Core Team',
  headline: 'No big speeches yet — just gathering good people who actually show up.',
  intro:
    "I'd rather be completely honest than put fake impact counters on a website. Right now, SK (Sanskriti) NGO is at its starting line. I'm building a small, reliable core team of friends, students, and everyday helpers who want to support people locally in practical ways.",
  principles: [
    {
      title: 'Small, Real Help Over Big Noise',
      description:
        'Starting with things we can genuinely pull off well — helping students with books & guidance, supporting local families with essentials, and showing up when people need a hand.',
    },
    {
      title: 'A Core Team That Sticks Around',
      description:
        'Looking for grounded, friendly teammates who care more about consistent weekend action than taking photos for social media.',
    },
    {
      title: 'Open Accounting From Rupee One',
      description:
        'Using my CA background to keep every rupee tracked cleanly and shared openly with everyone involved from the very first drive.',
    },
  ],
  roles: [
    {
      title: 'Ground & Community Friends',
      focus: 'Spot genuine local needs and help coordinate small, doable weekend drives.',
      commitment: 'Flexible · Weekends',
      tone: 'rose',
    },
    {
      title: 'Student Mentors & Study Buddies',
      focus: 'Help younger students with exam prep, basic career guidance, or study notes.',
      commitment: '2–3 hrs / week',
      tone: 'yellow',
    },
    {
      title: 'Organizers & Builders',
      focus: 'Help keep volunteers connected, track simple records, or spread the word.',
      commitment: 'Remote or Local',
      tone: 'mint',
    },
  ] as NgoRole[],
};

export const BEYOND_RESUME = {
  hobbies: [
    {
      title: 'Half Marathon 2027 Prep',
      note: 'Early morning runs, slowly stacking weekly mileage toward 21.1 km — my favorite way to build grit outside textbooks.',
      tone: 'sky',
      tilt: '-rotate-[0.7deg]',
    },
    {
      title: 'Midnight Micro-Tools',
      note: 'Getting randomly inspired at 11 PM to code a tiny tool that saves 10 minutes every morning.',
      tone: 'yellow',
      tilt: 'rotate-[0.7deg]',
    },
    {
      title: 'Decoding Ordinary Businesses',
      note: 'Flipping through annual reports to see how steady, unglamorous companies quietly compound for decades.',
      tone: 'mint',
      tilt: 'rotate-[0.5deg]',
    },
    {
      title: 'Real Talks Over Chai',
      note: 'Always down for honest conversations about life, running, finance, or tech ideas with grounded people.',
      tone: 'rose',
      tilt: '-rotate-[0.5deg]',
    },
  ] as HobbyItem[],
  books: [
    {
      title: 'The Psychology of Money',
      author: 'Morgan Housel',
      takeaway: 'Taught me that staying calm and patient beats trying to be the smartest person in the room.',
    },
    {
      title: 'Deep Work',
      author: 'Cal Newport',
      takeaway: 'Changed how I protect my CA study hours — and basically nudged me into building LifeLog.',
    },
    {
      title: 'The Almanack of Naval Ravikant',
      author: 'Eric Jorgenson',
      takeaway: 'Simple mental models on compounding skills, staying authentic, and building quiet leverage.',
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
