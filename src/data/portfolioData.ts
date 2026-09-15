import { AppProject, MacroTopic, SocialLink } from '../types';

export const FINANCIAL_EXPERTISE = [
  {
    title: 'Income Tax & Direct Taxation',
    category: 'Taxation',
    description: 'Corporate and individual tax planning, capital gains optimization, TDS/TCS advisory, and regulatory compliance under the Income Tax Act.'
  },
  {
    title: 'GST & Indirect Tax Compliance',
    category: 'GST & Indirect Tax',
    description: 'Input Tax Credit (ITC) reconciliation, GST returns (GSTR-1, 3B, 9/9C audit), tax dispute advisory, and supply chain tax optimization.'
  },
  {
    title: 'Accounts & Statutory Financial Reporting',
    category: 'Accounting',
    description: 'Double-entry accounting architecture, Ind AS / Accounting Standards compliance, financial statement analysis, and balance sheet auditing.'
  },
  {
    title: 'Managing Finances & Wealth Planning',
    category: 'Wealth Management',
    description: 'Strategic cash flow management, debt minimization, capital preservation, emergency liquidity structuring, and net-worth compounding.'
  },
  {
    title: 'Mutual Funds & Systematic SIP Wealth',
    category: 'Mutual Funds',
    description: 'Goal-based mutual fund portfolio construction, large-cap vs mid/small-cap allocation, debt fund yield optimization, and long-term SIP discipline.'
  },
  {
    title: 'Indian Stock Markets & Equity Research',
    category: 'Stock Markets',
    description: 'Fundamental valuation of Indian enterprises, dissecting quarterly corporate earnings, return on capital (ROCE/ROE), and economic moats.'
  },
  {
    title: 'Global Forex Markets & Macro Currency Risk',
    category: 'Forex & Macro',
    description: 'Dissecting cross-currency pairs, RBI foreign exchange interventions, US Dollar Index (DXY), yield curve differentials, and asymmetric risk management.'
  }
];

export const APPS_DATA: AppProject[] = [
  {
    id: 'lifelog',
    name: 'LifeLog',
    tagline: 'Sovereign Personal Operating System',
    description: 'An offline-first personal operating system designed to reclaim your time, habits, and notes without subscription rent or cloud tracking.',
    category: 'productivity',
    liveUrl: 'https://krrish1411.github.io/Lifelog-Releases/',
    previewUrl: 'https://krrish1411.github.io/Lifelog-Releases/',
    themeColor: '#12855a',
    badge: 'Zero-Cloud OS',
    iconUrl: './assets/lifelog-icon.png',
    features: [
      'Sub-5ms instant boot time on any device',
      'Native embedded SQLite storage — your data stays with you',
      'Encrypted local markdown notes & Pomodoro deep focus',
      'Pure peer-to-peer sync with zero external telemetry'
    ],
    techStack: ['Local-First', 'SQLite', 'Markdown', 'Pomodoro']
  },
  {
    id: 'khataghar',
    name: 'KhataGHAR',
    tagline: 'Sovereign Wealth & Financial Ledger',
    description: 'A 100% offline personal wealth engine built with double-entry accounting discipline, confidential expense tracking, and local encryption.',
    category: 'finance',
    liveUrl: 'https://krrish1411.github.io/KhataGHAR/',
    previewUrl: 'https://krrish1411.github.io/KhataGHAR/',
    themeColor: '#0f766e',
    badge: 'Wealth Engine',
    iconUrl: './assets/khataghar-icon.svg',
    features: [
      '100% offline & client-encrypted balance sheet tracking',
      'Zero bank-scraper integration — no credential exposure',
      'Chartered accountant-grade double-entry verification',
      'Granular cashflow analytics, net worth tracking & budgets'
    ],
    techStack: ['Encrypted Ledger', 'Double-Entry', 'IndexedDB', 'Net Worth Engine']
  },
  {
    id: 'aegisvault',
    name: 'AegisVault',
    tagline: 'Privacy-First Encrypted Digital Vault',
    description: 'A sovereign digital bastion for your most sensitive credentials, records, and confidential notes with zero-knowledge cryptography.',
    category: 'security',
    liveUrl: 'https://krrish1411.github.io/AegisVault/',
    previewUrl: 'https://krrish1411.github.io/AegisVault/',
    themeColor: '#d97706',
    badge: 'Security Bastion',
    iconUrl: './assets/aegisvault-icon.svg',
    features: [
      'Client-side zero-knowledge encryption architecture',
      'Zero server backdoors, zero analytics trackers',
      'Hardened cryptographic primitives with local key custody',
      'Instant portable encrypted backup and JSON export'
    ],
    techStack: ['Web Cryptography', 'Zero-Knowledge', 'Self-Sovereign']
  }
];

export const MACRO_TOPICS: MacroTopic[] = [
  {
    id: 'rbi-mpc',
    title: 'Reserve Bank of India & Monetary Policy Committee',
    badge: 'Indian Economy • Monetary Policy',
    region: 'india',
    institution: 'Reserve Bank of India (RBI)',
    summary: 'Evaluating the bi-monthly MPC interest rate decisions, policy stance, liquidity management via SDF/VRR, and inflation targeting within the 4% (±2%) tolerance corridor.',
    metrics: [
      { label: 'Policy Repo Rate', value: '6.50%', context: 'Maintained for monetary balance' },
      { label: 'Inflation Target', value: '4.00%', context: 'Tolerance band: 2.0% - 6.0%' },
      { label: 'Liquidity Stance', value: 'Neutral/Calibrated', context: 'Managing bank credit flow' }
    ],
    keyInsights: [
      'Dissecting the balance between supporting India’s 7%+ GDP expansion while anchoring headline inflation.',
      'Tracking core inflation momentum vs volatile food & vegetable price shocks in the CPI basket.',
      'Analyzing Standing Deposit Facility (SDF) & Variable Rate Repo (VRR) auctions used to absorb or inject banking liquidity.'
    ]
  },
  {
    id: 'india-forex-growth',
    title: 'India Forex Reserves, Rupee & Fiscal Milestones',
    badge: 'Indian Economy • Fiscal & Forex',
    region: 'india',
    institution: 'Ministry of Finance & RBI',
    summary: 'Monitoring India’s historic forex war chest, RBI’s active foreign exchange interventions to buffer USD/INR volatility, monthly GST revenue milestones, and fiscal deficit consolidation.',
    metrics: [
      { label: 'Forex Reserves', value: '>$680B+', context: 'Historic war-chest cushion' },
      { label: 'Monthly GST Runs', value: '₹1.85L+ Cr', context: 'Strong domestic economic formalization' },
      { label: 'Fiscal Deficit Target', value: '4.9% of GDP', context: 'Prudent path toward <4.5%' }
    ],
    keyInsights: [
      'How RBI utilizes its multi-hundred billion dollar forex reserve to dampen wild speculative swings in the Indian Rupee (USD/INR).',
      'Consistent ₹1.8+ lakh crore monthly GST collections indicating deep domestic consumption and tax formalization.',
      'Monitoring FII/FPI foreign portfolio flows vs resilient domestic institutional investor (DII) mutual fund SIP capital.'
    ]
  },
  {
    id: 'us-fed-fomc',
    title: 'US Federal Reserve Policy & Global Liquidity Cycles',
    badge: 'Global Macro • Central Banking',
    region: 'global',
    institution: 'US Federal Reserve (FOMC)',
    summary: 'Analyzing the global reserve currency monetary cycle: Fed Funds rate decisions, the Fed Dot Plot, Quantitative Tightening (QT) balance sheet runoff, and global currency repercussions.',
    metrics: [
      { label: 'Fed Funds Target', value: 'Policy Pivot', context: 'Shifting from hiking to recalibration' },
      { label: 'US 10Y Treasury', value: 'Global Anchor', context: 'Benchmark for global cost of capital' },
      { label: 'Dollar Index (DXY)', value: 'Liquidity Barometer', context: 'Drives emerging market capital flows' }
    ],
    keyInsights: [
      'FOMC forward guidance and its immediate repricing effect on emerging market currencies including the Indian Rupee.',
      'Quantitative Tightening (QT) mechanics and how global reverse repo (RRP) levels impact worldwide market liquidity.',
      'Yield curve inversions and steepeners as predictive indicators of global macroeconomic regime shifts.'
    ]
  },
  {
    id: 'high-impact-releases',
    title: 'High-Impact Macro Indicators & Catalysts',
    badge: 'Global Catalysts • Volatility',
    region: 'global',
    institution: 'Labor & Economic Bureaus',
    summary: 'Trading and analytical discipline around red-folder economic releases that trigger violent repricing across bond yields, currency pairs, and commodity baskets.',
    metrics: [
      { label: 'US NFP & Labor', value: 'Monthly Job Prints', context: 'First Friday employment surprise factor' },
      { label: 'US CPI & Core PCE', value: 'Inflation Benchmark', context: 'Dictates Fed interest rate trajectory' },
      { label: 'ISM Mfg & Services', value: 'Economic Expansion', context: 'Leading economic cycle survey' }
    ],
    keyInsights: [
      'The difference between actual data prints vs consensus expectations and how market algorithms react to deviations.',
      'Why Non-Farm Payrolls (NFP) and CPI days require extreme risk defense and capital preservation.',
      'Understanding the transmission mechanism from US data releases to Asian morning market opens.'
    ]
  }
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'LinkedIn',
    handle: 'krishpatel14',
    url: 'https://www.linkedin.com/in/krishpatel14/',
    icon: 'linkedin',
    category: 'professional'
  },
  {
    name: 'Telegram',
    handle: '@Krrish_1411',
    url: 'https://t.me/Krrish_1411',
    icon: 'telegram',
    category: 'messaging'
  },
  {
    name: 'Instagram',
    handle: '@Krrish_1411',
    url: 'https://instagram.com/Krrish_1411',
    icon: 'instagram',
    category: 'social'
  },
  {
    name: 'Snapchat',
    handle: 'Krrish_1411',
    url: 'https://snapchat.com/add/Krrish_1411',
    icon: 'snapchat',
    category: 'social'
  },
  {
    name: 'GitHub',
    handle: 'krrish1411',
    url: 'https://github.com/krrish1411',
    icon: 'github',
    category: 'professional'
  },
  {
    name: 'WhatsApp',
    handle: 'Krrish_1411',
    url: '', // Username reserved for future rollout, no link as requested
    icon: 'whatsapp',
    category: 'messaging'
  }
];

export const PHILOSOPHY_PILLARS = [
  {
    title: 'The Discipline of Chartered Accountancy',
    subtitle: 'Truth in Numbers & Fiduciary Trust',
    description: 'Clearing CA Final Group 1 and preparing for Group 2 is not just an academic achievement—it has shaped my worldview. It taught me statutory precision, the sacred value of capital, zero tolerance for financial deception, and how to read the true economic reality beneath surface balance sheets.'
  },
  {
    title: 'Why I Build Sovereign Software',
    subtitle: 'Digital Ownership Against Surveillance',
    description: 'I build open-source tools not as an enterprise IT vendor, but out of necessity. Today, users are farmed for data and locked into subscription fees. I believe your daily journal, tasks, and wealth records belong to you alone. My apps are 100% offline, free forever, and hold zero telemetry.'
  },
  {
    title: 'Taxation, Markets & Wealth Architecture',
    subtitle: 'From Income Tax & GST to Equities & Mutual Funds',
    description: 'Financial mastery requires understanding the full spectrum: managing personal balance sheets, Income Tax and GST compliance, mutual fund SIP asset allocation, fundamental analysis of Indian stock markets, and navigating volatile global foreign exchange markets.'
  },
  {
    title: 'Sanskriti: Seva for Nature & Creation',
    subtitle: 'The Ultimate Purpose of Knowledge',
    description: 'Intellect and finance without compassionate service are hollow. Sanskriti NGO is my life dream: to rally a passionate community to plant trees, protect animal life, clean our environment, and discover our higher purpose in caring for God’s worldly creation.'
  }
];
