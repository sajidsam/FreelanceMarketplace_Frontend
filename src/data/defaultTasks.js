export const DEFAULT_TASKS = [
  {
    id: 'task_1',
    title: 'Tailwind CSS Expert for Core UI Refactor',
    category: 'design',
    description:
      'We need an expert to redesign our legacy SaaS dashboard using Tailwind CSS. The layout must support light/dark modes and contain custom micro-animations.',
    budget: '$500 - $800',
    minVal: 500,
    duration: '1 week',
    deadline: '2026-04-15',
    client: 'Apex Analytics',
    clientRating: 4.9,
    skills: ['Tailwind CSS', 'Figma', 'React', 'CSS Transitions'],
    bids: 11,
    createdAt: '2026-03-04T10:00:00.000Z',
  },
  {
    id: 'task_2',
    title: 'Node.js REST API with Express and MongoDB',
    category: 'dev',
    description:
      'Looking for a backend engineer to design a highly scalable microservice API. Needs JWT auth, file upload features, and integration with AWS S3.',
    budget: '$1,200 - $1,800',
    minVal: 1200,
    duration: '3 weeks',
    deadline: '2026-04-22',
    client: 'EtherFlow',
    clientRating: 4.8,
    skills: ['Node.js', 'Express', 'MongoDB', 'JWT', 'AWS S3'],
    bids: 6,
    createdAt: '2026-03-03T10:00:00.000Z',
  },
  {
    id: 'task_3',
    title: 'Google Ads & Retargeting Specialist',
    category: 'marketing',
    description:
      'We need an experienced digital marketer to optimize our search and display campaigns. Must show previous portfolios demonstrating a 3x+ ROAS.',
    budget: '$600 - $900',
    minVal: 600,
    duration: '2 weeks',
    deadline: '2026-04-18',
    client: 'Lumina Shop',
    clientRating: 5.0,
    skills: ['Google Ads', 'Retargeting', 'Copywriting', 'Analytics'],
    bids: 15,
    createdAt: '2026-03-02T10:00:00.000Z',
  },
  {
    id: 'task_4',
    title: 'Automated Financial Data Scraping Pipeline',
    category: 'data',
    description:
      'Build a Python scraping script that pulls stock market metrics hourly and writes them to a PostgreSQL instance. Needs clean documentation.',
    budget: '$400 - $700',
    minVal: 400,
    duration: '5 days',
    deadline: '2026-04-12',
    client: 'Quantum Capital',
    clientRating: 4.7,
    skills: ['Python', 'BeautifulSoup', 'PostgreSQL', 'Cron jobs'],
    bids: 19,
    createdAt: '2026-03-01T10:00:00.000Z',
  },
  {
    id: 'task_5',
    title: 'React Native Mobile Checkout Flow & Stripe Integration',
    category: 'dev',
    description:
      'Implement a fast multi-step mobile checkout screen with Apple Pay, Google Pay, and Stripe PaymentIntent integration.',
    budget: '$900 - $1,400',
    minVal: 900,
    duration: '2 weeks',
    deadline: '2026-04-25',
    client: 'NovaCart',
    clientRating: 4.9,
    skills: ['React Native', 'TypeScript', 'Stripe', 'REST API'],
    bids: 8,
    createdAt: '2026-02-28T10:00:00.000Z',
  },
  {
    id: 'task_6',
    title: 'SaaS Brand Identity & Interactive Design System',
    category: 'design',
    description:
      'Create a cohesive component library in Figma with typography scales, dark-mode tokens, and marketing hero illustrations.',
    budget: '$700 - $1,100',
    minVal: 700,
    duration: '10 days',
    deadline: '2026-04-20',
    client: 'MetricPulse',
    clientRating: 4.8,
    skills: ['Figma', 'Design System', 'UI/UX', 'Prototyping'],
    bids: 13,
    createdAt: '2026-02-27T10:00:00.000Z',
  },
];

export const CATEGORY_LABELS = {
  all: 'All Fields',
  dev: 'Web Development',
  design: 'Design',
  marketing: 'Marketing',
  writing: 'Writing',
  data: 'Data & Analytics',
};

export const TASK_CATEGORIES = [
  'Web Development',
  'Design',
  'Writing',
  'Marketing',
  'Data & Analytics',
  'Mobile Development',
];

export function formatCategoryLabel(category) {
  if (!category) return 'General';
  return CATEGORY_LABELS[category] || category;
}

export function matchesCategoryFilter(taskCategory, selectedKey) {
  if (!selectedKey || selectedKey === 'all') return true;
  if (taskCategory === selectedKey) return true;
  const label = CATEGORY_LABELS[selectedKey];
  return label ? String(taskCategory).toLowerCase() === label.toLowerCase() : false;
}
