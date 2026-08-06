export type WorldId = 'datawise' | 'tickertrend' | 'support'

export interface World {
  id: WorldId
  label: string
  tagline: string
  blurb: string
  role: string
  summary: string
  highlights: string[]
  stack: string[]
  shape: 'lineage' | 'chart' | 'bot'
  accent: string
  accentEnd: string
  /** Optional puddle illustration (PNG with transparency) */
  image?: string
  /** Optional live project URL */
  url?: string
  urlLabel?: string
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
    tagline: 'Schema breakage intelligence — site & product UI',
    blurb: 'Marketing site and product app for schema protection, lineage, and data teams.',
    role: '**Founding Engineer** · Contract',
    summary:
      'As **Founding Engineer**, fully built the marketing website at trydatawise.com and the product app UI — lineage, dashboards, billing, and connectors — with the APIs and ingestion behind them.',
    highlights: [
      'Fully built the marketing website (trydatawise.com)',
      'Product app frontend — lineage, dashboards, billing & connectors',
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
    id: 'tickertrend',
    label: 'TickerTrend',
    tagline: 'Stock closing price prediction — Best Paper',
    blurb: 'Ride markets and momentum — ML forecasting that won Best Paper at PSG.',
    role: 'ML · Time series',
    summary:
      'Predicted stock closing prices with LSTM-ARO and ARIMA-GARCH, trained on Alpha Vantage history — and won **Best Paper** (First Prize) at the 4th National Research Conclave 2025, PSG.',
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
    bookmark: { label: 'Best Paper', icon: '★', detail: 'National Research Conclave' },
  },
  {
    id: 'support',
    label: 'Support Bot',
    tagline: 'Retail analytics that answers back',
    blurb: 'Your AI sidekick for retail Q&A — SQL, NLP, and a friendly PWA.',
    role: 'Full-stack PWA',
    summary:
      'Progressive web app with a chatbot that mixes SQL data and NLP so retail teams can ask about sales and products in plain language — powered by Flask, MySQL, and GPT-Neo.',
    highlights: [
      'React PWA for customer support queries',
      'SQL + NLP chatbot for sales & product Q&A',
      'Flask API bridging MySQL and GPT-Neo',
    ],
    stack: ['React', 'Flask', 'MySQL', 'NLP'],
    shape: 'bot',
    accent: '#A78BFA',
    accentEnd: '#7C5CFF',
    image: 'bot',
    bookmark: { label: 'Chat', icon: '◎' },
  },
]

export const experience = {
  title: 'Founding Engineer',
  company: 'Datawise',
  period: 'Jul 2025 – Jun 2026',
  type: 'Contract · Remote',
}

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
  phone: '+91 9498319522',
  linkedin: 'https://www.linkedin.com/',
  github: 'https://github.com/',
}
