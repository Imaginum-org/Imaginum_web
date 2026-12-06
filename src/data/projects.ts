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
  /** Illustrated, animated product demo shown instead of a screenshot. */
  visual?: "unideals" | "glyph" | "iflow" | "termium" | "keyko";
  /** Where it runs, for structured data. Defaults to "Web". */
  platform?: string;
  problem?: string;
  built?: { title: string; body: string }[];
}

/** Display order: Unideals → Termium → KeyKO → Glyph → iFlow → CSED. Each gets a page at /work/<slug>. */
export const PROJECTS: Project[] = [
  {
    slug: "unideals",
    name: "Unideals",
    kind: "In-house product",
    tagline: "The campus marketplace for verified students.",
    summary:
      "A secure marketplace built only for verified college students to buy, sell and discover things on campus. It replaces noisy group chats and spam with listings, chat and deals in one place.",
    url: "https://unideals.in",
    status: "Live",
    access: "Public",
    /** Still used as the social preview image on its case study page. */
    image: "/work/unideals.jpg",
    backdrop: "#e8ecff",
    visual: "unideals",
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
    slug: "termium",
    name: "Termium",
    kind: "In-house product",
    tagline: "The terminal for coding agents.",
    summary:
      "A free Windows terminal built for AI coding agents. Run Claude Code, Codex, Gemini CLI and more side by side, see at a glance which one needs you, watch their edits land live and rewind anything they break.",
    url: "https://termium.imaginum.in",
    status: "Live",
    access: "Public",
    platform: "Windows",
    backdrop: "#e8ecff",
    visual: "termium",
    problem:
      "Coding agents run in ordinary terminals that have no idea they're agents. With several going at once you can't tell which one is waiting on you, what it just changed, or how to undo it when it goes wrong.",
    built: [
      { title: "Know which agent needs you", body: "Every agent shows Working, Needs you, Done or Idle, and one shortcut jumps to the next one waiting." },
      { title: "Watch edits land live", body: "As an agent saves a file it opens in the code view with the new lines highlighted." },
      { title: "A checkpoint before every run", body: "Your working tree is saved before each agent starts, so anything it breaks can be rewound." },
      { title: "One prompt, many agents", body: "Write once, send it to several agents and compare their answers side by side." },
    ],
  },
  {
    slug: "keyko",
    name: "KeyKO",
    kind: "In-house product",
    tagline: "Type to fight.",
    summary:
      "A hand-drawn stickman fighting game powered by your typing. Every word lands a punch and every typo makes you stumble. Fight real rivals or the CPU in boxing, kung fu or fencing, and climb seven arenas.",
    url: "https://keyko.imaginum.in",
    status: "Live",
    access: "Public",
    backdrop: "#e8ecff",
    visual: "keyko",
    problem:
      "Typing practice is useful and boring. Most typing tests are a blinking cursor and a WPM number, so people quit long before they get faster.",
    built: [
      { title: "Every word is a punch", body: "Type a word cleanly and your stickman strikes. Longer words hit harder, and combos unlock special moves." },
      { title: "Live 1v1 bouts", body: "Get matched with a real player near your level, or send a friend a private link to duel." },
      { title: "Seven arenas to climb", body: "Win ranked bouts for trophies, from the Backyard Brawl all the way up to the Hall of Legends." },
      { title: "Free, no sign-up", body: "No ads and no accounts. Pick a name and fight, with your stats kept in your browser." },
    ],
  },
  {
    slug: "glyph",
    name: "Glyph",
    kind: "In-house product",
    tagline: "Terminal interfaces, crafted for the AI era.",
    summary:
      "A library of responsive terminal UI components for React and Ink: prompt inputs, tool calls, approvals, diffs and more, everything an AI agent CLI needs. Copy them into your CLI and own every line.",
    status: "In progress",
    access: "Public",
    notice: { title: "In progress", body: "Glyph is being built right now. Check back soon for the first look." },
    backdrop: "#e8ecff",
    visual: "glyph",
    problem:
      "Every coding agent CLI rebuilds the same pieces from scratch: the prompt box, the thinking spinner, tool calls, approvals and diffs. They're hard to get right in a terminal, and most break the moment the window gets narrow.",
    built: [
      { title: "An AI agent kit", body: "Prompt input, thinking indicator, tool calls, permission prompts, diffs and a context meter, ready to drop in." },
      { title: "Responsive to the box it's in", body: "Every component adapts to its terminal and container width, tested from 24 to 160 columns." },
      { title: "Copy it, own it", body: "One command copies a component's source into your project, so every line is yours to change." },
      { title: "Themeable to the last color", body: "Five themes with tokens for text, status, diffs, syntax colors and a brand gradient." },
    ],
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
