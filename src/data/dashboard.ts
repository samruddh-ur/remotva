export type Stage = "Saved" | "Applied" | "Interviewing" | "Offer";

export const stages: Stage[] = ["Saved", "Applied", "Interviewing", "Offer"];

export type Application = {
  id: string;
  slug: string;
  role: string;
  company: string;
  logo: string;
  stage: Stage;
  match: number;
  salaryLow: number;
  salaryHigh: number;
  updated: string;
  nextStep: string;
  resumeTuned: boolean;
  coverDrafted: boolean;
};

export const applications: Application[] = [
  {
    id: "a1",
    slug: "senior-product-designer-lumen-labs",
    role: "Senior Product Designer",
    company: "Lumen Labs",
    logo: "🪔",
    stage: "Interviewing",
    match: 96,
    salaryLow: 135,
    salaryHigh: 165,
    updated: "2h ago",
    nextStep: "Portfolio review · Thu 3pm",
    resumeTuned: true,
    coverDrafted: true,
  },
  {
    id: "a2",
    slug: "staff-frontend-engineer-cadence",
    role: "Staff Frontend Engineer",
    company: "Cadence",
    logo: "🎚️",
    stage: "Applied",
    match: 92,
    salaryLow: 170,
    salaryHigh: 210,
    updated: "1d ago",
    nextStep: "Awaiting response",
    resumeTuned: true,
    coverDrafted: true,
  },
  {
    id: "a3",
    slug: "product-manager-growth-northwind",
    role: "Product Manager, Growth",
    company: "Northwind",
    logo: "🧭",
    stage: "Offer",
    match: 86,
    salaryLow: 130,
    salaryHigh: 160,
    updated: "3h ago",
    nextStep: "Review offer · $158k",
    resumeTuned: true,
    coverDrafted: true,
  },
  {
    id: "a4",
    slug: "lifecycle-marketing-lead-marlow",
    role: "Lifecycle Marketing Lead",
    company: "Marlow",
    logo: "📮",
    stage: "Applied",
    match: 88,
    salaryLow: 110,
    salaryHigh: 140,
    updated: "2d ago",
    nextStep: "Awaiting response",
    resumeTuned: true,
    coverDrafted: false,
  },
  {
    id: "a5",
    slug: "data-scientist-forecasting-meridian",
    role: "Data Scientist, Forecasting",
    company: "Meridian",
    logo: "📈",
    stage: "Saved",
    match: 79,
    salaryLow: 140,
    salaryHigh: 175,
    updated: "5h ago",
    nextStep: "Tune resume to apply",
    resumeTuned: false,
    coverDrafted: false,
  },
  {
    id: "a6",
    slug: "backend-engineer-payments-fathom",
    role: "Backend Engineer, Payments",
    company: "Fathom",
    logo: "🐋",
    stage: "Saved",
    match: 84,
    salaryLow: 150,
    salaryHigh: 185,
    updated: "1d ago",
    nextStep: "Tune resume to apply",
    resumeTuned: false,
    coverDrafted: false,
  },
  {
    id: "a7",
    slug: "customer-success-manager-beacon",
    role: "Customer Success Manager",
    company: "Beacon",
    logo: "🛎️",
    stage: "Interviewing",
    match: 81,
    salaryLow: 85,
    salaryHigh: 105,
    updated: "6h ago",
    nextStep: "Hiring-manager call · Fri",
    resumeTuned: true,
    coverDrafted: true,
  },
];

// ---------- Salary insight (for the Product Designer target) ----------
export const salaryInsight = {
  role: "Senior Product Designer",
  region: "Worldwide · remote",
  predictedLow: 128,
  predictedMid: 150,
  predictedHigh: 172,
  yourTarget: 158,
  market: [
    { label: "10th", value: 118 },
    { label: "25th", value: 132 },
    { label: "50th", value: 150 },
    { label: "75th", value: 168 },
    { label: "90th", value: 184 },
  ],
  confidence: "High",
  basedOn: 1240,
  tips: [
    {
      title: "Anchor above the midpoint",
      body: "Your match scores and interview signal put you in the top quartile. Open at $165k — it's defensible and leaves room.",
    },
    {
      title: "Trade base for equity carefully",
      body: "This company grants real equity. Ask for the strike price and last 409A before valuing any options in your decision.",
    },
    {
      title: "Get the remote stipend in writing",
      body: "Home-office and learning stipends are standard here (~$2k/yr). Confirm it lands in the written offer, not just verbally.",
    },
  ],
};

// ---------- Skill-gap analysis ----------
export const skillGap = {
  targetRole: "Staff Frontend Engineer",
  overall: 88,
  skills: [
    { name: "React / TypeScript", you: 92, target: 90 },
    { name: "Design systems", you: 84, target: 80 },
    { name: "Web performance", you: 68, target: 85 },
    { name: "Accessibility (WCAG)", you: 61, target: 80 },
    { name: "Testing & CI", you: 74, target: 82 },
    { name: "Technical leadership", you: 70, target: 85 },
  ],
  recommendations: [
    {
      title: "Web performance deep-dive",
      provider: "web.dev · Core Web Vitals",
      hours: 6,
      closes: "Web performance",
    },
    {
      title: "Practical accessibility for engineers",
      provider: "Deque University",
      hours: 8,
      closes: "Accessibility (WCAG)",
    },
    {
      title: "Leading technical design reviews",
      provider: "Remotva Learning",
      hours: 3,
      closes: "Technical leadership",
    },
  ],
};

// ---------- Alerts ----------
export type Alert = {
  id: string;
  role: string;
  company: string;
  logo: string;
  match: number;
  reason: string;
  time: string;
};

export const alertFeed: Alert[] = [
  {
    id: "n1",
    role: "Principal Product Designer",
    company: "Aperture",
    logo: "🎛️",
    match: 94,
    reason: "Strong overlap on design systems + your target salary band",
    time: "12m ago",
  },
  {
    id: "n2",
    role: "Senior Design Engineer",
    company: "Field",
    logo: "🌾",
    match: 91,
    reason: "Matches your React + design hybrid profile, UTC-friendly",
    time: "1h ago",
  },
  {
    id: "n3",
    role: "Product Designer, Growth",
    company: "Northwind",
    logo: "🧭",
    match: 89,
    reason: "Same team you're interviewing with — new opening",
    time: "4h ago",
  },
];

export const alertPrefs = [
  { label: "Match score above", value: "85%", on: true },
  { label: "Salary at least", value: "$130k", on: true },
  { label: "Time-zone overlap", value: "≥ 4 hours", on: true },
  { label: "Worldwide-eligible only", value: "On", on: true },
  { label: "Daily digest instead of instant", value: "Off", on: false },
];

// ---------- Community insights ----------
export type CompanyPulse = {
  company: string;
  logo: string;
  responsiveness: number; // 0-100
  avgReply: string;
  interviewRounds: number;
  vibe: string;
};

export const companyPulse: CompanyPulse[] = [
  {
    company: "Cadence",
    logo: "🎚️",
    responsiveness: 92,
    avgReply: "3 days",
    interviewRounds: 2,
    vibe: "Async-friendly, respectful of time zones",
  },
  {
    company: "Lumen Labs",
    logo: "🪔",
    responsiveness: 88,
    avgReply: "4 days",
    interviewRounds: 3,
    vibe: "Craft-obsessed, thorough portfolio review",
  },
  {
    company: "Fathom",
    logo: "🐋",
    responsiveness: 64,
    avgReply: "9 days",
    interviewRounds: 4,
    vibe: "Rigorous, slower process — worth the wait",
  },
];

export type Experience = {
  quote: string;
  author: string;
  role: string;
  company: string;
  helpful: number;
};

export const experiences: Experience[] = [
  {
    quote:
      "Two rounds, both async-friendly. A take-home that respected my time, then a live chat about it. Heard back in 3 days.",
    author: "Priya",
    role: "Frontend Engineer",
    company: "Cadence",
    helpful: 48,
  },
  {
    quote:
      "The portfolio review was deep — they wanted the thinking, not just the pixels. Bring a story about a hard trade-off.",
    author: "Marcus",
    role: "Product Designer",
    company: "Lumen Labs",
    helpful: 37,
  },
  {
    quote:
      "System-design round is no-nonsense. They care a lot about correctness and idempotency in payments. Prep ledgers.",
    author: "Devi",
    role: "Backend Engineer",
    company: "Fathom",
    helpful: 29,
  },
];
