export type ServiceVisual = "mvp" | "ai" | "platform" | "mobile" | "automation" | "website";

export interface Service {
  title: string;
  body: string;
  outcome: string;
  visual: ServiceVisual;
}

export const SERVICES: Service[] = [
  {
    title: "MVPs in weeks",
    body: "Go from idea to a product real users can sign up for, then learn fast and iterate.",
    outcome: "Launch in 4–8 weeks",
    visual: "mvp",
  },
  {
    title: "AI-powered products",
    body: "Assistants, smart search and agents built into your product, useful rather than gimmicky.",
    outcome: "AI that does real work",
    visual: "ai",
  },
  {
    title: "Web platforms & SaaS",
    body: "Marketplaces, dashboards, portals and subscription products, built to grow with you.",
    outcome: "Ready for real traffic",
    visual: "platform",
  },
  {
    title: "Mobile apps",
    body: "iOS and Android apps that feel native, shipped from a single build.",
    outcome: "Both stores, one team",
    visual: "mobile",
  },
  {
    title: "Automation & internal tools",
    body: "Replace spreadsheets, copy-paste and manual follow-ups with tools your team actually uses.",
    outcome: "Hours saved every week",
    visual: "automation",
  },
  {
    title: "Launch websites",
    body: "Fast, search-friendly sites that explain what you do and turn visitors into leads.",
    outcome: "Live in 1–3 weeks",
    visual: "website",
  },
];

export const ENGAGEMENTS = [
  {
    name: "Fixed-scope project",
    fit: "You know what you need",
    body: "Clear deliverables, an agreed timeline and a demo at every milestone.",
    points: ["Written scope", "Milestone demos", "Post-launch fix window"],
  },
  {
    name: "MVP sprint",
    fit: "You have an idea to validate",
    body: "We scope and ship your first version in 4–8 weeks, then help you learn from real users.",
    points: ["Scoping workshop", "Weekly live builds", "Launch support"],
    featured: true,
  },
  {
    name: "Ongoing partnership",
    fit: "You need a team that stays",
    body: "A dedicated product team that keeps shipping improvements every month.",
    points: ["Monthly roadmap", "Priority support", "Cancel anytime"],
  },
];

export const PROCESS = [
  { step: "01", icon: "phone", title: "Free call", body: "30 minutes to understand your goals, users and constraints. No pitch, just questions.", time: "Day 1", tags: ["30 min", "Google Meet", "Free"] },
  { step: "02", icon: "document", title: "Scope & plan", body: "A written plan with milestones and clear deliverables, so you know exactly what you're getting.", time: "Within 48h", tags: ["Milestones", "Deliverables"] },
  { step: "03", icon: "browser", title: "Weekly builds", body: "You get a working link every week. Feedback goes straight into the next build.", time: "Weeks 1–6", tags: ["Live link", "Weekly demo"] },
  { step: "04", icon: "rocket", title: "Launch & grow", body: "We ship to production, hand everything over and stay on to fix and improve.", time: "Launch +", tags: ["Handover", "Support"] },
] as const;
