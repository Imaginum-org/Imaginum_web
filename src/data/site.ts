import { PROJECTS } from "./projects";

export const SITE = {
  name: "Imaginum",
  /**
   * Canonical address, used for SEO tags, the sitemap and structured data. It must be the one Vercel
   * serves: imaginum.in redirects to www, and pointing search engines at a redirect keeps pages out of Google.
   */
  url: "https://www.imaginum.in",
  title: "Imaginum | Product Studio for MVPs, AI Products and SaaS",
  description:
    "Imaginum is a product studio from India. We design, build and launch MVPs, AI products, web platforms and mobile apps, and run products of our own.",
  email: "imaginum.org@gmail.com",
  /** Optional: Microsoft Clarity project ID (free heatmaps and session recordings, clarity.microsoft.com). On when set. */
  clarityId: "zz4a5rjj22" as string,
  /** Optional: a Cal.com / Calendly / Google appointment link. Shown on Contact when set. */
  calendarUrl: "" as string,
  /** Optional: phone number for "Call us" buttons, with country code (e.g. "+91 98765 43210"). Shown when set. */
  phone: "" as string,
  /** Optional: WhatsApp number with country code, digits only (e.g. "919876543210"). Shown when set. */
  whatsapp: "" as string,
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/imaginumorgg/" },
    { label: "Instagram", href: "https://www.instagram.com/ima.ginum/" },
    { label: "X", href: "https://x.com/Imaginum_org" },
    { label: "Discord", href: "https://discord.gg/A2Qq6WKVnW" },
  ],
} as const;

export const NAV = [
  { label: "Work", to: "/work" },
  { label: "Services", to: "/services" },
  { label: "Team", to: "/team" },
  { label: "Careers", to: "/careers" },
  { label: "Contact", to: "/contact" },
] as const;

export const STATS = [
  { value: PROJECTS.length, label: "Products built & building" },
  { value: PROJECTS.filter((p) => p.kind === "In-house product").length, label: "In-house products" },
  { value: 2, label: "Co-founders on every call" },
  { value: 30, suffix: "min", label: "Free first call" },
];

export const FAQ = [
  {
    q: "What is Imaginum?",
    a: "Imaginum is a product studio from India, co-founded by Sarthak Krishak and Kamal Sinha. We design, build and launch MVPs, AI products, web platforms and mobile apps for founders and teams, and we run our own products, including Unideals, Termium, Frog and iFlow.",
  },
  {
    q: "How do we get started?",
    a: "Book a free 30-minute call or send us a short brief. We listen first, then send a written plan with clear deliverables and a timeline. Smaller builds are very much on the table.",
  },
  {
    q: "How fast can you ship?",
    a: "A launch site usually takes 1–3 weeks and a first product version 4–8 weeks. You get a working link every week, so you see progress instead of status updates.",
  },
  {
    q: "Who owns what we build?",
    a: "You do. When the project wraps up, the source code, accounts and everything we created are handed over to you in full.",
  },
  {
    q: "Do you stay on after launch?",
    a: "Yes. Every project includes a support window for fixes, and we can stay on as your ongoing team if you want us to keep improving the product.",
  },
  {
    q: "Why work with a new studio?",
    a: "Because you work directly with the people building your product, not a sales team. We're taking on a small number of founding clients, and each one gets our full attention.",
  },
];
