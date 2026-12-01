export const roles = [
  'Risk Strategist',
  'Systems Architect',
  'Data Analyst',
  'Builder',
];

export const projects = [
  {
    id: 'nexus',
    name: 'Nexus',
    desc: 'Personal operations workspace for tasks, boards, notes, and decisions, with an AI assistant that answers from its own records.',
    tags: ['React', 'Supabase', 'AI'],
    live: 'https://nexus.hueyventures.org',
  },
  {
    id: 'monitor',
    name: 'Options Intelligence',
    desc: 'Options dashboard that scores covered calls, cash-secured puts, and LEAPS, and tracks open positions with live P&L and Greeks.',
    tags: ['React', 'Schwab API', 'Finance'],
    live: 'https://monitor.hueyventures.org',
  },
  {
    id: 'perks-ledger',
    name: 'Perks Ledger',
    desc: 'PWA for tracking credit card benefit ROI, redemption streaks, and annual fee breakeven.',
    tags: ['Vanilla JS', 'Supabase', 'PWA'],
    github: 'https://github.com/jhueyx/Perks-Ledger',
    live: 'https://perks.hueyventures.org',
  },
  {
    id: 'habits',
    name: 'Habits',
    desc: 'Daily habit tracker with streaks, weekly-frequency goals, monthly insights, and history.',
    tags: ['Vanilla JS', 'Supabase', 'PWA'],
    live: 'https://habits.hueyventures.org',
  },
  {
    id: 'serial-studio',
    name: 'Serial Studio',
    desc: 'Hexadecimal serial number generator with CSV export.',
    tags: ['HTML', 'JavaScript', 'Utility'],
    github: 'https://github.com/jhueyx/serial-generator',
    live: 'https://serial.hueyventures.org',
  },
  {
    id: 'hash-studio',
    name: 'Hash Studio',
    desc: 'UUIDs, passwords and keys, file checksums, Base64/URL/hex encoding, JWT decoding, and time and number conversion. Works offline.',
    tags: ['JavaScript', 'Web Crypto', 'Utility'],
    github: 'https://github.com/jhueyx/hash-studio',
    live: 'https://hash.hueyventures.org',
  },
  {
    id: 'argus',
    name: 'Argus',
    desc: 'Post-transaction fraud and AML monitoring prototype: governed rules compile to Snowflake SQL, pass a backtest and independent approval, then feed alerts and case review.',
    tags: ['Next.js', 'Snowflake', 'PostgreSQL'],
  },
  {
    id: 'sentinel',
    name: 'Sentinel',
    desc: 'AI-assisted design review for fraud controls. Works through a rule interactively, keeps a running exposure table, and exports a Word assessment report.',
    tags: ['React', 'Claude API', 'Risk'],
  },
];

export const skills = [
  { category: 'Languages', items: ['Python', 'SQL', 'R', 'Java', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Swift'] },
  { category: 'Risk & Analytics', items: ['Credit Risk', 'Fraud Strategy', 'Trust & Safety', 'Decision Systems'] },
  { category: 'Tools & Infra', items: ['Snowflake', 'PostgreSQL', 'Supabase', 'dbt', 'pandas', 'Tableau', 'Looker', 'React', 'Next.js', 'Tailwind CSS', 'Vite', 'Vercel', 'Cloudflare Workers', 'GitHub Actions', 'Git', 'JIRA', 'Claude API'] },
  { category: 'Domains', items: ['Fintech', 'Marketplace', 'Financial Services', 'Payments', 'Gig Economy'] },
];

export const experience = [
  {
    period: 'Current',
    title: 'Risk Strategy & Insights',
    desc: 'Fintech infrastructure, risk analytics, operational strategy, and decision-support workflows.',
  },
  {
    period: 'Platforms',
    title: 'Marketplace Trust & Risk',
    desc: 'Experience across marketplace, payments, trust & safety, and money movement risk environments.',
  },
  {
    period: 'Foundation',
    title: 'Compliance Operations & Advisory',
    desc: 'Background in banking operations, client advisory, fraud detection, and financial relationship management workflows.',
  },
];
