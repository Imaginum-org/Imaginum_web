export type ProjectStatus = "Live" | "Launching soon" | "In progress" | "Used internally";

export interface Project {
  slug: string;
  name: string;
  kind: "In-house product" | "Internal tool" | "Client work";
  tagline: string;
  summary: string;
  url?: string;
  status: ProjectStatus;
  /** Public products anyone can use, or internal tools we run ourselves. */
  access: "Public" | "Internal";
  /** Shown in a toast when "View site" is pressed on a project that is not live yet. */
  notice?: { title: string; body: string };
  /** Real screenshot of the public site. */
  image?: string;
  /** Brand backdrop behind the screenshot / visual. */
  backdrop: string;
  visual?: "glyph" | "iflow";
  problem?: string;
  built?: { title: string; body: string }[];
}

/** Display order: Unideals → Glyph → iFlow → CSED. Each gets a page at /work/<slug>. */
export const PROJECTS: Project[] = [
  {
    slug: "unideals",
    name: "Unideals",
    kind: "In-house product",
    tagline: "The campus marketplace for verified students.",
    summary:
      "A secure marketplace built only for verified college students to buy, sell and discover things on campus. It replaces noisy group chats and spam with listings, chat and deals in one place.",
    url: "https://unideals.in",
    status: "Launching soon",
    access: "Public",
    notice: { title: "Launching soon", body: "Unideals is in its final stretch. The public launch is coming very soon." },
    image: "/work/unideals.jpg",
    backdrop: "linear-gradient(135deg,#3b3ff5 0%,#7a3cf0 55%,#b06cff 100%)",
    problem:
      "Buying and selling on campus happens in noisy group chats. Listings get buried, there's no way to know who's a real student, and deals fall through. Students needed one trusted place for their own campus.",
    built: [
      { title: "Verified students only", body: "Every account is tied to a college, so buyers and sellers know who they're dealing with." },
      { title: "List once, reach the right buyer", body: "A quick listing flow with categories, so the right people find an item without the spam." },
      { title: "Chat. Deal. Done.", body: "Talk directly, negotiate and close the deal inside the app." },
      { title: "Made for your campus", body: "Browse by category, save finds to a wishlist and see what's selling around you." },
    ],
  },
  {
    slug: "glyph",
    name: "Glyph",
    kind: "In-house product",
    tagline: "Our next in-house product.",
    summary: "Glyph is being built at Imaginum right now. The full story and a live link will land here soon.",
    status: "In progress",
    access: "Public",
    notice: { title: "In progress", body: "Glyph is being built right now. Check back soon for the first look." },
    backdrop: "linear-gradient(135deg,#06106e 0%,#1a2bb8 100%)",
    visual: "glyph",
  },
  {
    slug: "iflow",
    name: "iFlow",
    kind: "Internal tool",
    tagline: "Ship every page, with a name on it.",
    summary:
      "The workspace we run Imaginum on: boards for the day-to-day, clear ownership and sign-offs on every page, and a wiki that stays current. We use it internally, and we are now building a version for small startups and teams.",
    url: "https://iflow.unideals.in",
    status: "Used internally",
    access: "Internal",
    notice: { title: "Internal for now", body: "We use iFlow internally. A version for small startups and teams is on the way." },
    backdrop: "linear-gradient(135deg,#0b1660 0%,#06106e 100%)",
    visual: "iflow",
    problem:
      "On real projects it's never clear which page is ready, who reviewed it and who signed off. That information is scattered across chats, sheets and docs, and work slips through the cracks.",
    built: [
      { title: "Every page has an owner", body: "Each page moves from design to development to testing with a clear owner at every step." },
      { title: "Sign-offs with a name on them", body: "Approvals record who approved and when, so the whole team is accountable." },
      { title: "Boards for the day-to-day", body: "Lightweight boards for daily work, right next to the bigger picture." },
      { title: "A wiki that stays current", body: "Team knowledge lives beside the work instead of in a forgotten folder." },
    ],
  },
  {
    slug: "csed-vit",
    name: "CSED VIT",
    kind: "Client work",
    tagline: "The official website for CSED at VIT.",
    summary:
      "We built the official website for the Centre for Social Entrepreneurship & Development at VIT, showcasing its events, projects and community with a bold, animated first impression.",
    url: "https://csedvit.com",
    status: "Live",
    access: "Public",
    image: "/work/csed.jpg",
    backdrop: "linear-gradient(135deg,#ff4b2b 0%,#c2185b 100%)",
    problem: "The centre needed one place to present its events, projects and resources, and to look as ambitious as its mission.",
    built: [
      { title: "Events & projects in one place", body: "Structured pages the team can keep updating as new events and projects happen." },
      { title: "A first impression that moves", body: "An animated 3D hero and smooth transitions that make visitors stop scrolling." },
      { title: "Fast on every phone", body: "A lightweight build that loads quickly on student phones and campus Wi-Fi." },
    ],
  },
];

export const getProject = (slug?: string) => PROJECTS.find((p) => p.slug === slug);
