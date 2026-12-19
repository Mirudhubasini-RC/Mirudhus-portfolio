export type WorldId = 'datawise' | 'tickertrend' | 'support' | 'midna'

export interface World {
  id: WorldId
  label: string
  tagline: string
  blurb: string
  role: string
  summary: string
  highlights: string[]
  stack: string[]
  shape: 'lineage' | 'chart' | 'bot' | 'design'
  accent: string
  accentEnd: string
  /** Optional puddle illustration (PNG with transparency) */
  image?: string
  /** Optional live project URL */
  url?: string
  urlLabel?: string
  /** Optional source repository */
  githubUrl?: string
  /** Screenshot preview for the live link */
  previewImage?: string
  previewCaption?: string
  /** Bookmark ribbon on the world card */
  bookmark: {
    label: string
    icon?: string
    /** Longer line for awards / context */
    detail?: string
  }
}

export const worlds: World[] = [
  {
    id: 'datawise',
    label: 'Datawise',
    tagline: 'Schema breakage intelligence. Site and product UI.',
    blurb: 'Marketing site and product app for schema protection, lineage, and data teams.',
    role: '**Founding Engineer** · Contract',
    summary:
      'As **Founding Engineer**, I built the marketing website at trydatawise.com and the product app UI: lineage, dashboards, billing, and connectors, with the APIs and ingestion behind them.',
    highlights: [
      'Built the marketing website (trydatawise.com)',
      'Product app frontend: lineage, dashboards, billing & connectors',
      'Backend APIs for data lineage & dashboard analytics',
      'Ingestion for Snowflake, BigQuery, Tableau, PostgreSQL, and dbt',
      'Schema detection, mitigation handling, severity triage',
      'Plan-based access control & Stripe billing',
    ],
    stack: ['React', 'TypeScript', 'Tailwind', 'APIs', 'Stripe'],
    shape: 'lineage',
    accent: '#7C5CFF',
    accentEnd: '#5B8CFF',
    image: 'datawise',
    url: 'https://www.trydatawise.com/',
    urlLabel: 'trydatawise.com',
    previewImage: 'datawise-site',
    previewCaption: 'Marketing website',
    bookmark: { label: 'Work', icon: '◆' },
  },
  {
    id: 'midna',
    label: 'Midna',
    tagline: 'Member portal for genetic counseling ops',
    blurb: 'UI revamp and backend for Midna Global on KynderYou.',
    role: 'Full-stack · Contract · Remote',
    summary:
      'Led the full UI revamp and built the backend for **Midna Global**, used by MLAs, mentors, and head-office staff. React + TypeScript on the front, FastAPI behind it: auth, profiles, and a live dashboard.',
    highlights: [
      'Full UI revamp of the product (React + TypeScript)',
      'Backend API for auth, login, and session handling',
      'Profile management: details, avatar upload, certifications',
      'Live dashboard with KPIs, notices, and top performers',
      'Product surface for scans, billing, and network ops',
      'Mobile-friendly layout with clear empty states',
    ],
    stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'JWT'],
    shape: 'design',
    accent: '#E879A9',
    accentEnd: '#7C5CFF',
    image: 'midna',
    previewImage: 'midna-site',
    previewCaption: 'Internal app',
    urlLabel: 'Office app',
    bookmark: { label: 'Work', icon: '◆' },
  },
  {
    id: 'tickertrend',
    label: 'TickerTrend',
    tagline: 'Stock closing price prediction. Best Paper.',
    blurb: 'ML forecasting for stock closes. Best Paper at PSG.',
    role: 'ML · Time series',
    summary:
      'Built models to predict stock closing prices with LSTM-ARO and ARIMA-GARCH on Alpha Vantage data. Won **Best Paper** (First Prize) at the 4th National Research Conclave 2025, PSG.',
    highlights: [
      'LSTM-ARO & ARIMA-GARCH forecasting models',
      'Alpha Vantage historical data pipeline',
      'Time series analysis & evaluation',
      'Best Paper · 4th National Research Conclave 2025',
    ],
    stack: ['Python', 'ML', 'APIs', 'Time Series'],
    shape: 'chart',
    accent: '#5B8CFF',
    accentEnd: '#A78BFA',
    image: 'tickertrend',
    url: 'https://ticker-trend.onrender.com/',
    urlLabel: 'ticker-trend.onrender.com',
    githubUrl: 'https://github.com/Mirudhubasini-RC/Stock-Price-Prediction',
    previewImage: 'tickertrend-site',
    previewCaption: 'Live app',
    bookmark: { label: 'Best Paper', icon: '★', detail: 'National Research Conclave' },
  },
  {
    id: 'support',
    label: 'RetailAsk',
    tagline: 'Retail analytics assistant',
    blurb: 'Ask about sales and products in plain language. Built for retail shop owners.',
    role: 'React PWA · NL→SQL',
    summary:
      'Built [RetailAsk](https://retailask.onrender.com/) for retail shop owners. A React PWA that answers sales and product questions in plain language. Flask API, MySQL, and Hugging Face Qwen2.5-Coder turn questions into SQL, with an explainable AI pipeline so you can see how the answer was produced.',
    highlights: [
      'React progressive web app for retail Q&A',
      'NL→SQL with Hugging Face Qwen2.5-Coder',
      'Flask REST API over MySQL sales & product data',
      'AI Pipeline panel: question → SQL → query result',
      'Structured logging for model and database steps',
    ],
    stack: ['React', 'PWA', 'Flask', 'MySQL', 'Qwen'],
    shape: 'bot',
    accent: '#A78BFA',
    accentEnd: '#7C5CFF',
    image: 'bot',
    url: 'https://retailask.onrender.com/',
    urlLabel: 'retailask.onrender.com',
    githubUrl: 'https://github.com/Mirudhubasini-RC/RetailAsk',
    previewImage: 'retailask-site',
    previewCaption: 'Live app',
    bookmark: { label: 'Chat', icon: '◎' },
  },
]

export const experience: {
  title: string
  company: string
  companyNote?: string
  period: string
  type: string
  summary: string
  href?: string
  linkLabel?: string
  worldId?: WorldId
}[] = [
  {
    title: 'Founding Engineer',
    company: 'Datawise',
    period: 'Jul 2025 – Jun 2026',
    type: 'Contract · Remote',
    summary:
      'Built the marketing site and product app: lineage, dashboards, billing, connectors, plus the APIs and workflows behind them.',
    href: 'https://www.trydatawise.com/',
    linkLabel: 'Open the Datawise world →',
    worldId: 'datawise',
  },
  {
    title: 'Full-stack Engineer',
    company: 'Midna',
    companyNote: 'KynderYou',
    period: 'Jul 2026 – Present',
    type: 'Contract · Remote',
    summary:
      'Revamping Midna Global, a genetic counseling member portal. New React UI and FastAPI backend for auth, profiles, and a live dashboard.',
    linkLabel: 'Open the Midna world →',
    worldId: 'midna',
  },
  {
    title: 'FDE 1',
    company: 'Artizent Infosolutions',
    companyNote: 'AVO Compass',
    period: 'Present',
    type: 'Ongoing',
    summary:
      'Building the validation framework for minimum price prediction models, and orchestrating the agentic architecture end to end: min price prediction, offer clearance, and sell-through rate (STR) modelling. Each runs as its own model or deterministic approach, tied together with guardrails and edge-case handling.',
  },
]

export const education = [
  {
    school: 'PSG College of Technology',
    degree: 'Master of Computer Applications',
    period: '2023 – 2025',
    gpa: '9.28/10',
  },
  {
    school: 'PSGR Krishnammal College for Women',
    degree: 'BSc. Computer Science',
    period: '2020 – 2023',
    gpa: '8.6/10',
  },
]

export const skills = {
  languages: ['Python', 'JavaScript', 'TypeScript', 'HTML', 'CSS'],
  databases: ['MySQL', 'MongoDB', 'Firebase'],
  frameworks: ['React', 'Tailwind CSS', 'ShadCN', 'Bootstrap', 'Flask'],
  tools: ['Git', 'Android Studio', 'Figma'],
}

export const contact = {
  email: 'mirudhu2809@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mirudhubasini-rc-bb95b7211/',
  resume: '/Mirudhubasini-RC-Resume.pdf',
}
