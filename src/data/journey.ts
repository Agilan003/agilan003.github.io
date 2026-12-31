export interface SkillArea {
  title: string;
  chips: string[];
  proof: string;
  linkLabel: string;
  linkHref: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  description: string;
  brands?: string[];
}

export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  note?: string;
}

export const skillAreas: SkillArea[] = [
  {
    title: 'Product marketing and sales enablement',
    chips: [
      'Product messaging',
      'Technical copywriting',
      'Sales cards and brochures',
      'Product training guides',
    ],
    proof: '15 two-page cards and 14 four-page brochures covering all 16 product lines.',
    linkLabel: 'See the sales kit',
    linkHref: '/portfolio/sales-enablement',
  },
  {
    title: 'Competitive intelligence and tenders',
    chips: [
      'Specification benchmarking',
      'Tender specification support',
      'Clinical application mapping',
      'Sales talking points',
    ],
    proof: 'Benchmark decks that compare the specifications that decide a purchase.',
    linkLabel: 'See the method',
    linkHref: '/portfolio/competitive-intelligence',
  },
  {
    title: 'Conferences and events',
    chips: [
      'Budgets and approvals',
      'Stall design',
      'Organisers and fabricators',
      'Delegate follow-up',
    ],
    proof: '20+ national medical conferences, run through one six-step process.',
    linkLabel: 'See the playbook',
    linkHref: '/portfolio/conferences',
  },
  {
    title: 'Digital and content',
    chips: [
      'LinkedIn content',
      'Conference reels',
      'Product web pages',
      'HTML email campaigns',
    ],
    proof: 'LinkedIn followers grew from 65 to 400+, and impressions from 2,000+ to 50,000+.',
    linkLabel: 'See the growth',
    linkHref: '/portfolio/digital',
  },
  {
    title: 'Automation and AI',
    chips: [
      'AI agents',
      'Prompt design',
      'Local AI models',
      'Document generation',
      'Email automation',
    ],
    proof: 'A 650+ page master brochure, generated with code.',
    linkLabel: 'See the tools',
    linkHref: '/portfolio/automation',
  },
  {
    title: 'Technical foundation',
    chips: [
      'Chemical engineering',
      'Reading technical files',
      'HTML, CSS and JavaScript',
      'Google Apps Script',
      'Lean Six Sigma Green Belt',
    ],
    proof: 'B.Tech from NIT Trichy, a year as a chemical engineer, and a full-stack developer internship.',
    linkLabel: 'See my background',
    linkHref: '#experience',
  },
];

export const toolsWorkedWith: string[] = [
  'HTML',
  'CSS',
  'JavaScript',
  'Google Apps Script',
  'Google Antigravity',
  'Ollama (local AI models)',
];

export const experienceTimeline: ExperienceItem[] = [
  {
    role: 'Business Development Manager, Marketing',
    organization: 'Dynamed Equipments, Chennai',
    period: 'April 2026 to present',
    description:
      'Joined as the first dedicated marketer and built the marketing function: sales material for 16 product lines, 20+ national conferences, LinkedIn and product web pages, customer mailers, benchmark decks and internal automation tools.',
    brands: ['inomed', 'Mitaka', 'ClaroNav', 'Medex', 'Nexstim', 'Sonic Med'],
  },
  {
    role: 'Marketing intern',
    organization: 'Steel Authority of India Ltd (SAIL), Salem',
    period: 'April to May 2025',
    description:
      "Worked on a digital market-entry strategy for SAIL's stainless-steel cookware.",
  },
  {
    role: 'Full-stack developer intern',
    organization: 'Backspace Tech, Chennai',
    period: 'May to June 2023',
    description:
      'Built software with a fintech team and received a pre-placement offer.',
  },
  {
    role: 'Chemical engineer',
    organization: 'Aarti Industries Ltd',
    period: 'August 2021 to July 2022',
    description:
      'Learned how technical specifications and engineering files are put together, which is how I read device files today.',
  },
];

export const education: EducationEntry[] = [
  {
    degree: 'MBA',
    institution: 'IIM Indore',
    period: '2024 to 2026',
    note: 'CAT 2023: 98.6 percentile',
  },
  {
    degree: 'B.Tech in Chemical Engineering',
    institution: 'NIT Trichy',
    period: '2017 to 2021',
  },
];
