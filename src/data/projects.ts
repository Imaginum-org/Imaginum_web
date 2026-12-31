export type ProjectStatus = "Live" | "Launching soon" | "In progress" | "Used internally" | "Delivered";

/** The project's home page, shown on the MacBook's screen. Files live in /public/work. */
export interface Screen {
  /** File name without extension: `<file>.webp` (full) and `<file>-sm.webp` (phones). */
  file: string;
  width: number;
  height: number;
  /** Where the page pauses while it scrolls, in image pixels from the top. */
  stops?: number[];
  /** More shots of the same screen; the MacBook fades between them instead of scrolling. */
  more?: string[];
  /** Browser bar colour. */
  bar: "light" | "dark";
}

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
  /** Shown in a toast when "View site" is pressed on a project that can't be opened right now. */
  notice?: { title: string; body: string };
  /** Home page capture for the MacBook. Without one, `visual` is shown on the screen instead. */
  screen?: Screen;
  /** Live, coded screen for products without a public site yet. */
  visual?: "glyph";
  /** Backdrop behind the MacBook, in the product's own colours. */
  backdrop: string;
  /** Small notification that pops up next to the MacBook, taken from the product. */
  chip?: { title: string; body: string; dot: string };
  /** Where it runs, for structured data. Defaults to "Web". */
  platform?: string;
  problem?: string;
  built?: { title: string; body: string }[];
}

/** Display order: Unideals → Termium → Frog → iFlow → Kagami → Nib → Unlined → KeyKO → Breachpoint → Glyph → CSED. Each gets a page at /work/<slug>. */
export const PROJECTS: Project[] = [
  {
    slug: "unideals",
    name: "Unideals",
    kind: "In-house product",
    tagline: "Buy and sell on campus, the easy way.",
    summary:
      "The campus marketplace for verified students. Textbooks, gadgets, cycles and hostel essentials change hands between people on the same campus, with listings, chat and deals in one place instead of noisy group chats.",
    url: "https://app.unideals.in",
    status: "Live",
    access: "Public",
    screen: { file: "unideals", width: 1440, height: 1900, stops: [0, 860], bar: "light" },
    backdrop: "radial-gradient(90% 80% at 80% 0%, #a9b0ff 0%, transparent 60%), linear-gradient(150deg, #6f74ff 0%, #3b3ff0 55%, #2a2cc4 100%)",
    chip: { title: "Kamal", body: "Is the cycle still available?", dot: "#4b4ef0" },
    problem:
      "Buying and selling on campus happens in noisy group chats. Listings get buried, there's no way to know who's a real student, and deals fall through. Students needed one trusted place for their own campus.",
    built: [
      { title: "Verified students only", body: "Every account is tied to a college, so buyers and sellers know who they're dealing with." },
      { title: "List once, reach the right buyer", body: "A quick listing flow with categories, so the right people find an item without the spam." },
      { title: "Chat, meet, swap", body: "Talk directly, agree on a deal and meet on campus. No shipping, no middlemen." },
      { title: "Made for your campus", body: "Browse by category, save finds to a wishlist and see what's trending around you." },
    ],
  },
  {
    slug: "termium",
    name: "Termium",
    kind: "In-house product",
    tagline: "The terminal for coding agents, made for Windows.",
    summary:
      "Run Claude Code, Codex, Gemini CLI and 27 more agents side by side. Termium shows which one needs you and every line they change, and it can undo any of it.",
    url: "https://termium.imaginum.in",
    status: "Live",
    access: "Public",
    platform: "Windows",
    screen: { file: "termium", width: 1440, height: 3500, stops: [0, 440, 1300, 2470], bar: "dark" },
    backdrop: "radial-gradient(85% 75% at 50% 108%, #ffb27a 0%, transparent 62%), linear-gradient(160deg, #e8632c 0%, #a83a12 55%, #571b08 100%)",
    chip: { title: "Codex needs you", body: "Wants to run a command", dot: "#f97316" },
    problem:
      "Coding agents run in ordinary terminals that have no idea they're agents. With several going at once you can't tell which one is waiting on you, what it just changed, or how to undo it when it goes wrong.",
    built: [
      { title: "Know which agent needs you", body: "Termium notices the moment an agent stops, plays a chime and marks it in orange. One shortcut takes you straight to it." },
      { title: "Read every line, undo any of it", body: "Your project is saved before each agent starts, so you can review what changed and go back to before it went wrong." },
      { title: "One task, several answers", body: "Give the same task to up to five agents. Each works in its own copy of your project, and you keep the best one." },
      { title: "Point instead of describing", body: "Pick anything on your running app and the agent gets its component, source file and styles." },
    ],
  },
  {
    slug: "frog",
    name: "Frog",
    kind: "In-house product",
    tagline: "Lots of tabs. Hardly a ripple.",
    summary:
      "A Chromium browser for Windows that puts idle tabs to sleep, blocks ads before they load, and shows you what every page costs your PC. No account, no analytics.",
    url: "https://frog.imaginum.in",
    status: "Live",
    access: "Public",
    platform: "Windows",
    screen: { file: "frog", width: 1440, height: 3500, stops: [0, 560, 1740, 2640], bar: "dark" },
    backdrop: "radial-gradient(80% 70% at 15% 0%, #d6ec8a 0%, transparent 60%), linear-gradient(155deg, #86bf4f 0%, #2f7d43 50%, #0f4527 100%)",
    chip: { title: "Memory freed", body: "Idle tabs are asleep", dot: "#3f9a4c" },
    problem:
      "Most open tabs aren't being read, but they keep using your processor and memory anyway. Browsers rarely show you which page is slowing your PC down, or do much about it.",
    built: [
      { title: "Tabs that settle", body: "Leave a tab and Frog stops it from working, then gives its memory back. Tabs playing sound or downloading stay awake." },
      { title: "Ads stopped before they load", body: "Brave's open-source blocking engine is on from the first page, so your PC never runs them." },
      { title: "See what a page costs", body: "The usage panel shows the processor and memory behind every tab, with numbers straight from Windows." },
      { title: "Room to think", body: "Split up to four pages in one tab, peek at links without leaving, and keep separate profiles for work and home." },
    ],
  },
  {
    slug: "iflow",
    name: "iFlow",
    kind: "In-house product",
    tagline: "Plan the work, track every page to done.",
    summary:
      "Boards, page-by-page delivery tracking, meetings and a team wiki in one workspace, so \"where are we on this?\" always has an answer. We run Imaginum on it, and it's open to other teams.",
    url: "https://iflow2.imaginum.in",
    status: "Live",
    access: "Public",
    screen: { file: "iflow", width: 1440, height: 2420, stops: [0, 860, 1585], bar: "dark" },
    backdrop: "radial-gradient(80% 80% at 85% 0%, #fff0b8 0%, transparent 60%), linear-gradient(150deg, #ffd469 0%, #ffbd2e 55%, #ee9a10 100%)",
    chip: { title: "Checkout page", body: "Design approved by Anika", dot: "#10b981" },
    problem:
      "On real projects it's never clear which page is ready, who reviewed it and who signed off. That information is scattered across a ticket tracker, a chat app, docs and a QA spreadsheet, and work slips through the cracks.",
    built: [
      { title: "Every page has an owner", body: "Design, development and testing each have an owner and a reviewer, with test cases and a full history." },
      { title: "Boards for the day-to-day", body: "Tickets, priorities, due dates and WIP limits that flag overloaded columns." },
      { title: "Meetings that track themselves", body: "Invites go out through Google Calendar, and attendance is read from Google Meet." },
      { title: "A wiki that stays current", body: "Everyone edits together live, right next to the work the page describes." },
    ],
  },
  {
    slug: "kagami",
    name: "Kagami",
    kind: "In-house product",
    tagline: "Your phone, on your PC.",
    summary:
      "Kagami opens your Android phone in a window on Windows. Tap, type, answer calls and move files without picking it up. It's one small file, with no account and nothing to install on the phone.",
    url: "https://kagami.imaginum.in",
    status: "Live",
    access: "Public",
    platform: "Windows",
    screen: { file: "kagami", width: 1440, height: 3200, stops: [0, 872, 2349], bar: "light" },
    backdrop: "radial-gradient(95% 75% at 50% 112%, #ffc08a 0%, transparent 65%), linear-gradient(180deg, #1d1424 0%, #7a1f2b 48%, #f0643c 100%)",
    chip: { title: "Maya is calling", body: "Answer on this PC", dot: "#f03c1a" },
    problem:
      "Your phone buzzes while you're working, so you pick it up, reply with your thumbs and lose your place. Getting one photo onto the PC often means sending it to yourself first.",
    built: [
      { title: "Your whole phone in a window", body: "Tap and swipe with the mouse, type with your keyboard, and copy and paste between the two." },
      { title: "Calls and notifications on your PC", body: "New messages pop up in the corner of your screen. On Android 13 and up, phones that allow it can take calls through the PC too." },
      { title: "Files go both ways", body: "Drop files on the window to send them over, or pick photos on the phone and they land in your Downloads." },
      { title: "Private by design", body: "Everything goes straight between your phone and PC, by cable or Wi-Fi. There's no server in between, and the code is public." },
    ],
  },
  {
    slug: "nib",
    name: "Nib",
    kind: "In-house product",
    tagline: "Draw on anything on your screen.",
    summary:
      "Nib puts a pen on top of Windows. Circle the bug, underline the number or sketch over the slide, then press Esc and carry on working. It's a 5 MB download, with no account.",
    url: "https://nib.imaginum.in",
    status: "Live",
    access: "Public",
    platform: "Windows",
    screen: { file: "nib", width: 1440, height: 3830, stops: [0, 995, 1905, 2990], bar: "light" },
    backdrop: "radial-gradient(75% 80% at 100% 100%, #ff8a1f 0%, transparent 62%), linear-gradient(125deg, #0a6cff 0%, #7a3cff 42%, #e02fc4 72%, #ff3d5a 100%)",
    chip: { title: "You're drawing", body: "Press Esc to stop", dot: "#7a3cff" },
    problem:
      "To point at something on your screen, you usually take a screenshot, open it in another app, draw on it and send it back. On a call or in a class, that's long enough for everyone to lose the thread.",
    built: [
      { title: "Draw over any app", body: "Your ink sits on top of whatever you have open, across every monitor you plug in." },
      { title: "One key back to work", body: "Press Esc and your clicks go through to your apps again, with the ink still in place." },
      { title: "Ink you can change", body: "Move, resize, recolour or undo anything you've drawn for as long as it's on screen." },
      { title: "More than a pen", body: "Highlighter, arrows, shapes, sticky notes, a laser pointer, a whiteboard and screenshots. Nothing you draw leaves your PC." },
    ],
  },
  {
    slug: "unlined",
    name: "Unlined",
    kind: "In-house product",
    tagline: "Write, draw and diagram on one page.",
    summary:
      "Unlined puts a document, a canvas and diagrams made from code on the same page. Make as many pages as you like, with no account. They're stored in your own browser, not on a server.",
    url: "https://unlined.imaginum.in",
    status: "Live",
    access: "Public",
    screen: { file: "unlined", width: 1440, height: 840, more: ["unlined-code", "unlined-data"], bar: "dark" },
    backdrop: "radial-gradient(85% 75% at 50% 0%, #a3a9b8 0%, transparent 65%), linear-gradient(170deg, #5d6373 0%, #2a2d36 55%, #0b0c0f 100%)",
    chip: { title: "Saved in this browser", body: "Nothing is uploaded", dot: "#3b82f6" },
    problem:
      "The words live in one app and the diagrams in another, so the picture is out of date by the time anyone reads the page. Most tools also want an account before you can draw a single box.",
    built: [
      { title: "Words next to the drawing", body: "Every page has a document and a canvas side by side. Put a diagram in the text and it updates when you change it." },
      { title: "Diagrams from a few lines of code", body: "Type what connects to what and Unlined draws it: flowcharts, cloud architecture, data models, sequences and processes." },
      { title: "Your pages stay with you", body: "Nothing is uploaded. Keep a copy in a folder on your computer, or download every page as one backup file." },
      { title: "Works without internet", body: "After your first visit it opens and saves offline, with equations in documents and on the canvas." },
    ],
  },
  {
    slug: "keyko",
    name: "KeyKO",
    kind: "In-house product",
    tagline: "Your keyboard is your fist.",
    summary:
      "A realistic 3D fighting game you play by typing. Every word lands a strike and every typo costs you. Out-type real rivals at boxing, kung fu, fencing and archery, and climb seven arenas.",
    url: "https://keyko.imaginum.in",
    status: "Live",
    access: "Public",
    screen: { file: "keyko", width: 1440, height: 3500, stops: [0, 930, 2270], bar: "dark" },
    backdrop: "radial-gradient(80% 75% at 50% 0%, #ff7a6b 0%, transparent 62%), linear-gradient(160deg, #e0202b 0%, #8f0d18 55%, #3d050b 100%)",
    chip: { title: "10 in a row", body: "Special move unleashed", dot: "#dc2626" },
    problem:
      "Typing practice is useful and boring. Most typing tests are a blinking cursor and a WPM number, so people quit long before they get faster.",
    built: [
      { title: "One word, one strike", body: "Type a word cleanly and your fighter throws. Longer words hit harder, and ten in a row unleashes a special." },
      { title: "Four sports, one weapon", body: "Boxing, kung fu, fencing and archery, with moves recorded from real people." },
      { title: "Ranked, duels and tag team", body: "Get matched near your level, send a friend a private link, or fight two against two." },
      { title: "Seven arenas to climb", body: "Win trophies from the Backyard Brawl all the way up to the Hall of Legends. No sign-up needed." },
    ],
  },
  {
    slug: "breachpoint",
    name: "Breachpoint",
    kind: "In-house product",
    tagline: "A tactical shooter, right in the browser.",
    summary:
      "Break walls, hold angles, plant the device. Round-based 5v5 shooting against bots or other players, with nothing to install: open the page and you're in.",
    url: "https://breachpoint.imaginum.in",
    status: "Live",
    access: "Public",
    screen: { file: "breachpoint", width: 1440, height: 900, more: ["breachpoint-night"], bar: "dark" },
    backdrop: "radial-gradient(90% 70% at 50% 110%, #f3c98a 0%, transparent 65%), linear-gradient(180deg, #2c62bd 0%, #6fa3e2 48%, #d8a565 100%)",
    chip: { title: "Field note", body: "Bullets go through drywall", dot: "#65a30d" },
    problem:
      "Tactical shooters usually mean a huge download and a serious PC before the first round. We wanted that same tension, walls you can break included, from nothing more than a link.",
    built: [
      { title: "Walls that break where you hit them", body: "Shoot a sight line through drywall, smash a gap, or open a doorway with a breach charge." },
      { title: "Rounds with an economy", body: "Buy weapons and armour, plan for fifteen seconds, then attack or defend until the teams swap sides." },
      { title: "Bots, friends or ranked", body: "Practise against bots, share a private room code, or climb the arenas in ranked matches." },
      { title: "Gunplay you can learn", body: "Fixed spray patterns, bullet penetration, leaning, and smoke that blocks the bots' view too." },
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
    visual: "glyph",
    backdrop: "radial-gradient(80% 80% at 0% 0%, #7dd3fc 0%, transparent 60%), linear-gradient(130deg, #8fb8ff 0%, #a78bfa 48%, #f472b6 100%)",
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
    slug: "csed-vit",
    name: "CSED VIT",
    kind: "Client work",
    tagline: "The official website for CSED at VIT.",
    summary:
      "We built the official website for the Centre for Social Entrepreneurship & Development at VIT, showcasing its events, projects and community with a bold, animated first impression.",
    url: "https://csedvit.com",
    /** csedvit.com answers "deployment paused" (checked 25 Dec 2026). Set back to "Live" once it's online again. */
    status: "Delivered",
    access: "Public",
    notice: { title: "Offline right now", body: "We delivered this site for CSED. It's paused at the moment, so open the project for the full story." },
    screen: { file: "csed-vit", width: 1512, height: 809, bar: "dark" },
    backdrop: "radial-gradient(80% 80% at 0% 40%, #ff7a3d 0%, transparent 60%), linear-gradient(135deg, #ff4b2b 0%, #c2185b 100%)",
    chip: { title: "Our first client", body: "Built for CSED at VIT", dot: "#ef4444" },
    problem: "The centre needed one place to present its events, projects and resources, and to look as ambitious as its mission.",
    built: [
      { title: "Events & projects in one place", body: "Structured pages the team can keep updating as new events and projects happen." },
      { title: "A first impression that moves", body: "An animated 3D hero and smooth transitions that make visitors stop scrolling." },
      { title: "Fast on every phone", body: "A lightweight build that loads quickly on student phones and campus Wi-Fi." },
    ],
  },
];

export const getProject = (slug?: string) => PROJECTS.find((p) => p.slug === slug);
