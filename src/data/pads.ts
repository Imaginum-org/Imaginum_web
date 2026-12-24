import type { PadKey } from "@/components/Keypad";
import { PROJECTS } from "./projects";
import { TEAM } from "./team";

/** One pixel icon per product, for its key on the macro pad. */
const PRODUCT_ICONS: Record<string, readonly string[]> = {
  /** A shopping bag with a U-shaped smile */
  unideals: ["...XXX...", "..X...X..", "XXXXXXXXX", "XXXXXXXXX", "XX.XXX.XX", "XX.XXX.XX", "XXX...XXX", "XXXXXXXXX", "XXXXXXXXX"],
  /** A terminal prompt */
  termium: ["XXXXXXXXXXX", "X.........X", "X.X.......X", "X..X......X", "X...X.....X", "X..X......X", "X.X..XXXX.X", "X.........X", "XXXXXXXXXXX"],
  /** A frog */
  frog: [".XXX.XXX.", ".X.X.X.X.", ".XXXXXXX.", "XXXXXXXXX", "X.XXXXX.X", "XX.....XX", "XXXXXXXXX", ".XXXXXXX."],
  /** A page, ticked off */
  iflow: ["XXXXXXXXXXX", "X.........X", "X.......X.X", "X......XX.X", "X.X...XX..X", "X.XX.XX...X", "X..XXX....X", "X...X.....X", "X.........X", "XXXXXXXXXXX"],
  /** Knockout */
  keyko: ["X...X..XXX.", "X..X..X...X", "X.X...X...X", "XX....X...X", "X.X...X...X", "X..X..X...X", "X...X..XXX."],
  /** A crosshair */
  breachpoint: ["....X....", "..XXXXX..", ".X..X..X.", ".X.....X.", "XXX.X.XXX", ".X.....X.", ".X..X..X.", "..XXXXX..", "....X...."],
  /** A letter being drawn */
  glyph: [".XXXXX...", "XX...XX..", "XX.......", "XX.XXXX..", "XX...XX..", "XX...XX..", ".XXXXX...", ".........", "XXXXXXXXX"],
  /** A sprout: ideas that grow */
  "csed-vit": ["........XX", "XX....XXXX", "XXXX.XXXX.", ".XXX.XXX..", "..XXXX....", "....X.....", "....X.....", "....X.....", "....X....."],
};

/** A light bulb: the idea that hasn't shipped yet. */
const BULB = ["...XXXXX...", "..X.....X..", ".X.......X.", ".X..X.X..X.", ".X..XXX..X.", ".X...X...X.", "..X..X..X..", "...XXXXX...", "...........", "...XXXXX...", "....XXX...."];

const products = (to: (slug: string) => string): PadKey[] =>
  PROJECTS.filter((p) => PRODUCT_ICONS[p.slug]).map((p) => ({ icon: PRODUCT_ICONS[p.slug], screen: p.name, label: `${p.name}: ${p.tagline}`, to: to(p.slug) }));

/** Home: eight products, and a key for the visitor's idea. */
export const HOME_PAD: PadKey[] = [...products((s) => `/work/${s}`), { icon: BULB, screen: "Your idea?", label: "Start a project", to: "/contact", accent: true }];

/** Work: the same products; each key jumps to its card. */
export const WORK_PAD: PadKey[] = products((s) => `/work#${s}`);

/** Services: one key per service, in the order of the cards below. */
export const SERVICES_PAD: PadKey[] = [
  { screen: "MVPs", icon: [".....X.....", "....XXX....", "...XX.XX...", "...X...X...", "...XX.XX...", "...XXXXX...", "..XXXXXXX..", ".XX.XXX.XX.", ".X.......X.", "....X.X....", ".....X....."] },
  { screen: "AI products", icon: ["..XXX..XXX.", ".X...X..X..", ".X...X..X..", ".X...X..X..", ".XXXXX..X..", ".X...X..X..", ".X...X..X..", ".X...X.XXX."] },
  { screen: "Web & SaaS", icon: ["XXXXXXXXXXX", "X.X.X.....X", "XXXXXXXXXXX", "X....X....X", "X.XX.X.XX.X", "X.XX.X.XX.X", "X....X....X", "XXXXXXXXXXX"] },
  { screen: "Mobile apps", icon: ["XXXXXXX", "X.....X", "X.....X", "X.....X", "X.....X", "X.....X", "X.....X", "XXXXXXX", "XXX.XXX", "XXXXXXX"] },
  { screen: "Automation", icon: ["....XXX....", ".XX.XXX.XX.", ".XXXXXXXXX.", "..XXX.XXX..", "XXXX...XXXX", "XXX.....XXX", "XXXX...XXXX", "..XXX.XXX..", ".XXXXXXXXX.", ".XX.XXX.XX.", "....XXX...."] },
  { screen: "Websites", icon: ["X........", "XX.......", "XXX......", "XXXX.....", "XXXXX....", "XXXXXX...", "XXXXXXX..", "XXXX.....", "X..XX....", "...XX...."] },
];

/** Team: everyone's initials, and the space bar for whoever is next. */
export const TEAM_PAD: PadKey[] = [
  ...TEAM.map((m) => ({ text: m.name.split(" ").map((w) => w[0]).join(""), screen: m.name.split(" ")[0] })),
  { text: "You?", screen: "Join us", label: "See careers", to: "/careers", span: 3, accent: true },
];

/** Careers: SHIP is missing its "I". */
export const CAREERS_PAD: PadKey[] = [
  { text: "S", screen: "Ship" },
  { text: "H", screen: "Ship" },
  { text: "I", screen: "That's you", accent: true, loose: true },
  { text: "P", screen: "Ship" },
];

export const CONTACT_PAD: PadKey[] = [
  { text: "H", screen: "Hi there" },
  { text: "E", screen: "Hi there" },
  { text: "Y", screen: "Hi there" },
  { text: "Send", screen: "Reply in 24h", span: 3, accent: true },
];

export const LOGIN_PAD: PadKey[] = "123456789".split("").map((n, i) => ({ text: n, screen: "*".repeat((i % 9) + 1) }));

export const LOST_PAD: PadKey[] = [
  { text: "4", screen: "Not found" },
  { text: "0", screen: "Found it!", loose: true, accent: true },
  { text: "4", screen: "Not found" },
];
