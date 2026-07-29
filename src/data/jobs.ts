export type Category =
  | "Engineering"
  | "Design"
  | "Marketing"
  | "Data"
  | "Product"
  | "Customer Success";

export type Level = "Junior" | "Mid" | "Senior" | "Staff" | "Lead";
export type EmploymentType = "Full-time" | "Part-time" | "Contract";

export type Job = {
  id: string;
  slug: string;
  role: string;
  company: string;
  logo: string; // emoji stand-in
  category: Category;
  level: Level;
  type: EmploymentType;
  tags: string[];
  salaryLow: number; // in $k
  salaryHigh: number;
  timezone: string;
  region: string;
  postedDays: number; // 0 = today
  match: number; // AI match %
  summary: string;
  about: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave: string[];
  benefits: string[];
};

export const jobs: Job[] = [
  {
    id: "1",
    slug: "senior-product-designer-lumen-labs",
    role: "Senior Product Designer",
    company: "Lumen Labs",
    logo: "🪔",
    category: "Design",
    level: "Senior",
    type: "Full-time",
    tags: ["Figma", "Design systems", "Prototyping"],
    salaryLow: 135,
    salaryHigh: 165,
    timezone: "UTC−3 to UTC+3",
    region: "Worldwide",
    postedDays: 0,
    match: 96,
    summary:
      "Own end-to-end product design for our core matching experience — from early exploration through polished, shipped interfaces.",
    about:
      "Lumen Labs builds calm, human software for remote teams. We're a fully-distributed team of 40 across 14 countries, async-first, and obsessed with craft.",
    responsibilities: [
      "Lead design for major features from concept to launch",
      "Evolve and maintain our design system alongside two other designers",
      "Partner closely with engineering to ship pixel-accurate, accessible UI",
      "Run lightweight research to validate direction before we build",
    ],
    requirements: [
      "5+ years designing shipped digital products",
      "Fluency in Figma and modern prototyping",
      "A portfolio that shows systems thinking, not just screens",
      "Comfort working async across time zones",
    ],
    niceToHave: [
      "Experience with design tokens and theming",
      "Motion / interaction design chops",
    ],
    benefits: [
      "Fully remote, async-first",
      "6 weeks paid time off",
      "Home-office & learning stipend",
    ],
  },
  {
    id: "2",
    slug: "staff-frontend-engineer-cadence",
    role: "Staff Frontend Engineer",
    company: "Cadence",
    logo: "🎚️",
    category: "Engineering",
    level: "Staff",
    type: "Full-time",
    tags: ["React", "TypeScript", "Next.js"],
    salaryLow: 170,
    salaryHigh: 210,
    timezone: "UTC−5 to UTC+1",
    region: "Americas + EU",
    postedDays: 0,
    match: 92,
    summary:
      "Set the technical direction for our web platform and mentor a growing frontend team.",
    about:
      "Cadence is building the operating system for async work. Backed by top-tier investors, we're 60 people and growing fast.",
    responsibilities: [
      "Architect and build core surfaces in React + Next.js",
      "Raise the bar on performance, accessibility and DX",
      "Mentor engineers and lead technical design reviews",
      "Own critical paths end-to-end, from API to pixels",
    ],
    requirements: [
      "8+ years building production web apps",
      "Deep React and TypeScript expertise",
      "Track record leading technical initiatives",
      "Strong product sense",
    ],
    niceToHave: ["Next.js App Router experience", "Design-system tooling"],
    benefits: ["Remote in Americas + EU", "Equity", "Quarterly team offsites"],
  },
  {
    id: "3",
    slug: "lifecycle-marketing-lead-marlow",
    role: "Lifecycle Marketing Lead",
    company: "Marlow",
    logo: "📮",
    category: "Marketing",
    level: "Lead",
    type: "Full-time",
    tags: ["Growth", "CRM", "Lifecycle"],
    salaryLow: 110,
    salaryHigh: 140,
    timezone: "UTC−8 to UTC−4",
    region: "US only",
    postedDays: 1,
    match: 88,
    summary:
      "Own the full lifecycle — activation, retention and win-back — for a fast-growing B2B SaaS.",
    about:
      "Marlow helps teams run better rituals. We're profitable, 25 people, and value clear writing over meetings.",
    responsibilities: [
      "Design and run lifecycle campaigns across email and in-product",
      "Own activation and retention metrics",
      "Partner with product on onboarding",
      "Build a testing roadmap and report on impact",
    ],
    requirements: [
      "5+ years in lifecycle or growth marketing",
      "Hands-on with a modern CRM / ESP",
      "Strong analytical and writing skills",
    ],
    niceToHave: ["B2B SaaS background", "SQL comfort"],
    benefits: ["US-remote", "Profit sharing", "Flexible hours"],
  },
  {
    id: "4",
    slug: "backend-engineer-payments-fathom",
    role: "Backend Engineer, Payments",
    company: "Fathom",
    logo: "🐋",
    category: "Engineering",
    level: "Mid",
    type: "Full-time",
    tags: ["Go", "Postgres", "Payments"],
    salaryLow: 150,
    salaryHigh: 185,
    timezone: "UTC+0 to UTC+5",
    region: "EU + India",
    postedDays: 1,
    match: 84,
    summary:
      "Build reliable, auditable payment systems that move real money at scale.",
    about:
      "Fathom powers payouts for marketplaces worldwide. We care deeply about correctness and observability.",
    responsibilities: [
      "Design and build payment services in Go",
      "Model financial data with correctness guarantees",
      "Improve reliability, idempotency and observability",
      "Collaborate with compliance and product",
    ],
    requirements: [
      "4+ years backend engineering",
      "Strong Go and Postgres",
      "Experience with money-movement or financial systems",
    ],
    niceToHave: ["Event-driven architecture", "Ledger design experience"],
    benefits: ["Remote EU + India", "Health cover", "On-call comp"],
  },
  {
    id: "5",
    slug: "customer-success-manager-beacon",
    role: "Customer Success Manager",
    company: "Beacon",
    logo: "🛎️",
    category: "Customer Success",
    level: "Mid",
    type: "Full-time",
    tags: ["SaaS", "B2B", "Onboarding"],
    salaryLow: 85,
    salaryHigh: 105,
    timezone: "UTC−6 to UTC−2",
    region: "Americas",
    postedDays: 2,
    match: 81,
    summary:
      "Own a book of business and make sure every customer gets to value fast.",
    about:
      "Beacon is the support layer for modern product teams. We're 30 people, remote across the Americas.",
    responsibilities: [
      "Onboard and grow a portfolio of B2B accounts",
      "Drive adoption, retention and expansion",
      "Be the voice of the customer internally",
      "Run quarterly business reviews",
    ],
    requirements: [
      "3+ years in customer success or account management",
      "Experience with B2B SaaS",
      "Excellent written communication",
    ],
    niceToHave: ["Technical product background", "Second language"],
    benefits: ["Americas-remote", "Uncapped commission", "Wellness budget"],
  },
  {
    id: "6",
    slug: "data-scientist-forecasting-meridian",
    role: "Data Scientist, Forecasting",
    company: "Meridian",
    logo: "📈",
    category: "Data",
    level: "Senior",
    type: "Full-time",
    tags: ["Python", "ML", "Forecasting"],
    salaryLow: 140,
    salaryHigh: 175,
    timezone: "UTC−2 to UTC+4",
    region: "Worldwide",
    postedDays: 3,
    match: 79,
    summary:
      "Build forecasting models that drive real operational decisions.",
    about:
      "Meridian brings clarity to supply-chain planning. Data is our product, and rigor is our culture.",
    responsibilities: [
      "Develop and ship forecasting models",
      "Own the full modeling lifecycle from data to deployment",
      "Communicate uncertainty clearly to stakeholders",
      "Improve model monitoring and evaluation",
    ],
    requirements: [
      "4+ years applied data science",
      "Strong Python and time-series modeling",
      "Ability to translate ambiguity into models",
    ],
    niceToHave: ["Forecasting at scale", "MLOps tooling"],
    benefits: ["Fully remote", "Research days", "Conference budget"],
  },
  {
    id: "7",
    slug: "product-manager-growth-northwind",
    role: "Product Manager, Growth",
    company: "Northwind",
    logo: "🧭",
    category: "Product",
    level: "Senior",
    type: "Full-time",
    tags: ["Growth", "Experimentation", "Analytics"],
    salaryLow: 130,
    salaryHigh: 160,
    timezone: "UTC−5 to UTC+2",
    region: "Americas + EU",
    postedDays: 2,
    match: 86,
    summary:
      "Drive activation and conversion through relentless experimentation.",
    about:
      "Northwind helps freelancers get paid on time. We're a lean, data-driven team that ships weekly.",
    responsibilities: [
      "Own the growth roadmap and experiment backlog",
      "Design and analyze A/B tests",
      "Partner with design and engineering to ship fast",
      "Turn funnel insights into shipped improvements",
    ],
    requirements: [
      "4+ years in product, ideally growth",
      "Fluent with experimentation and analytics",
      "Comfortable with data and SQL",
    ],
    niceToHave: ["PLG experience", "Fintech background"],
    benefits: ["Remote Americas + EU", "Equity", "Learning stipend"],
  },
  {
    id: "8",
    slug: "junior-frontend-engineer-halcyon",
    role: "Junior Frontend Engineer",
    company: "Halcyon",
    logo: "🌙",
    category: "Engineering",
    level: "Junior",
    type: "Full-time",
    tags: ["React", "CSS", "TypeScript"],
    salaryLow: 70,
    salaryHigh: 95,
    timezone: "UTC+0 to UTC+6",
    region: "EU + Asia",
    postedDays: 4,
    match: 74,
    summary:
      "Grow your craft on a supportive team that pairs and reviews everything.",
    about:
      "Halcyon builds calm productivity tools. We invest heavily in mentorship and are proud of our onboarding.",
    responsibilities: [
      "Build UI features in React and TypeScript",
      "Pair with senior engineers and learn fast",
      "Write tests and participate in code review",
      "Help improve our component library",
    ],
    requirements: [
      "1+ years building web UIs (or strong projects)",
      "Solid HTML, CSS and JavaScript fundamentals",
      "Eagerness to learn and receive feedback",
    ],
    niceToHave: ["TypeScript experience", "Open-source contributions"],
    benefits: ["Remote EU + Asia", "Mentorship program", "Learning budget"],
  },
];

export const categories: Category[] = [
  "Engineering",
  "Design",
  "Product",
  "Marketing",
  "Data",
  "Customer Success",
];

export const regions = [
  "Worldwide",
  "Americas",
  "Americas + EU",
  "EU + India",
  "EU + Asia",
  "US only",
];

export function getJob(slug: string): Job | undefined {
  return jobs.find((j) => j.slug === slug);
}

export function salaryLabel(low: number, high: number): string {
  return `$${low}k–${high}k`;
}

export function postedLabel(days: number): string {
  if (days <= 0) return "Today";
  if (days === 1) return "1 day ago";
  return `${days} days ago`;
}
