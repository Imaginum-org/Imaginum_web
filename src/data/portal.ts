import type { ProjectStatus } from "./projects";

/**
 * Client portal data.
 *
 * IMPORTANT: this site has no backend, so this file ships to the browser.
 * Only SHA-256 hashes of `imaginum:<username>:<password>` are stored, but this
 * is a convenience gate, not real security. Never put confidential client
 * data here; move accounts and project data to a backend before that.
 *
 * Add a client:   node -e "console.log(require('crypto').createHash('sha256').update('imaginum:USER:PASS').digest('hex'))"
 * then add an account with `projects: ["<slug>"]`.
 */

export interface Account {
  username: string;
  name: string;
  kind: "team" | "client";
  hash: string;
  /** Project slugs this account can see; "all" for the team. */
  projects: string[] | "all";
}

export const ACCOUNTS: Account[] = [
  { username: "sarthak", name: "Sarthak Krishak", kind: "team", projects: "all", hash: "efaa4fca7e7dcf30f2031ea4553a64be8b9fff7ce575dfa3082422fff0e3f327" },
  { username: "kamal", name: "Kamal Sinha", kind: "team", projects: "all", hash: "b4066e6c103ef195ae7f24c8f99df261ff90aead427e2dc698f7839f4880749c" },
  { username: "anurag", name: "Anurag Adarsh", kind: "team", projects: "all", hash: "638792fefbe2ceb35df1554af60a33afac4b74a3e0fc2f023955d9f6e16cd9b4" },
  { username: "aditya", name: "Aditya Narayan", kind: "team", projects: "all", hash: "02770444a085e991dc77f86f4aeeb935112d4307fbafcf09b2b732f7f2a536b2" },
  { username: "ashutosh", name: "Ashutosh Dash", kind: "team", projects: "all", hash: "725dc96f05ad4fbdb3177a9e730f31faf1b94e4a3caa9bdbcffb867e1f8606fd" },
  { username: "utkarsh", name: "Utkarsh Raj", kind: "team", projects: "all", hash: "4daf5cb6062a9e2eedf33e2b85a6f79929658ff39be45830e8bcd6d2aa416ec3" },
];

export type MilestoneState = "done" | "active" | "next";

export interface PortalProject {
  slug: string;
  name: string;
  /** Who the project is for. */
  client: string;
  status: ProjectStatus;
  /** Current phase, in a few words. */
  phase: string;
  summary: string;
  milestones: { title: string; state: MilestoneState; note?: string }[];
  /** Newest first. `date` is optional free text, e.g. "Week 6" or "12 Dec". */
  updates: { title: string; body: string; date?: string }[];
  links: { label: string; href: string }[];
}

/** Edit this list to post progress. Newest updates go first. */
export const PORTAL_PROJECTS: PortalProject[] = [
  {
    slug: "unideals",
    name: "Unideals",
    client: "Imaginum (in-house)",
    status: "Live",
    phase: "Live",
    summary: "The campus marketplace for verified students. Live at unideals.in.",
    milestones: [
      { title: "Discovery & plan", state: "done" },
      { title: "Design", state: "done" },
      { title: "Build", state: "done" },
      { title: "Public launch", state: "done" },
      { title: "Grow", state: "active" },
    ],
    updates: [
      { title: "Live", body: "Unideals is live at unideals.in." },
      { title: "Launch prep", body: "Product is feature-complete for launch. Final checks before going public." },
    ],
    links: [
      { label: "unideals.in", href: "https://unideals.in" },
      { label: "Case study", href: "/work/unideals" },
    ],
  },
  {
    slug: "termium",
    name: "Termium",
    client: "Imaginum (in-house)",
    status: "Live",
    phase: "Live",
    summary: "The terminal for coding agents: a free Windows app to run AI coding agents side by side.",
    milestones: [
      { title: "Discovery & plan", state: "done" },
      { title: "Design", state: "done" },
      { title: "Build", state: "done" },
      { title: "Launch", state: "done" },
    ],
    updates: [{ title: "Live", body: "Termium is live at termium.imaginum.in." }],
    links: [
      { label: "termium.imaginum.in", href: "https://termium.imaginum.in" },
      { label: "Case study", href: "/work/termium" },
    ],
  },
  {
    slug: "keyko",
    name: "KeyKO",
    client: "Imaginum (in-house)",
    status: "Live",
    phase: "Live",
    summary: "A hand-drawn stickman fighting game powered by your typing.",
    milestones: [
      { title: "Discovery & plan", state: "done" },
      { title: "Design", state: "done" },
      { title: "Build", state: "done" },
      { title: "Launch", state: "done" },
    ],
    updates: [{ title: "Live", body: "KeyKO is live at keyko.imaginum.in." }],
    links: [
      { label: "keyko.imaginum.in", href: "https://keyko.imaginum.in" },
      { label: "Case study", href: "/work/keyko" },
    ],
  },
  {
    slug: "glyph",
    name: "Glyph",
    client: "Imaginum (in-house)",
    status: "In progress",
    phase: "Building",
    summary: "Our next in-house product, being built right now.",
    milestones: [
      { title: "Discovery & plan", state: "done" },
      { title: "Design & build", state: "active" },
      { title: "Launch", state: "next" },
    ],
    updates: [{ title: "In progress", body: "Glyph is in active development. Details will be posted here as builds land." }],
    links: [{ label: "Case study", href: "/work/glyph" }],
  },
  {
    slug: "iflow",
    name: "iFlow",
    client: "Imaginum (internal tool)",
    status: "Used internally",
    phase: "Small-team version",
    summary: "The workspace we run Imaginum on. Next: a version for small startups and teams.",
    milestones: [
      { title: "Internal build", state: "done" },
      { title: "Used across the studio", state: "done" },
      { title: "Version for small teams", state: "active" },
      { title: "Public release", state: "next" },
    ],
    updates: [{ title: "Next version", body: "Building the version for small startups and teams on top of what we use internally." }],
    links: [
      { label: "iflow.unideals.in", href: "https://iflow.unideals.in" },
      { label: "Case study", href: "/work/iflow" },
    ],
  },
  {
    slug: "csed-vit",
    name: "CSED VIT",
    client: "CSED, VIT",
    status: "Live",
    phase: "Live",
    summary: "The official website for the Centre for Social Entrepreneurship & Development at VIT.",
    milestones: [
      { title: "Discovery & plan", state: "done" },
      { title: "Design", state: "done" },
      { title: "Build", state: "done" },
      { title: "Launch", state: "done" },
    ],
    updates: [{ title: "Live", body: "The site is live at csedvit.com." }],
    links: [
      { label: "csedvit.com", href: "https://csedvit.com" },
      { label: "Case study", href: "/work/csed-vit" },
    ],
  },
];
