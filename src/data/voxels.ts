import { ICONS, IM_MASK } from "@/components/Pixel";
import { PROJECTS } from "./projects";

/** One cube: position, colour (index into INK) and size. */
export type Cube = readonly [x: number, y: number, z: number, ink: number, size: number];

export interface Model {
  /** What the caption says while this one is standing. */
  name: string;
  cubes: Cube[];
  /** Sideways lean, in radians. */
  lean?: number;
  /** Warm glow behind it: centre and width, as percentages of the box. */
  halo?: readonly [x: number, y: number, width: number];
}

/** Red, green, blue, glow (0 takes the light, 200 shines by itself, 255 also flickers). */
export const INK: readonly (readonly [number, number, number, number])[] = [
  [255, 255, 255, 0],
  [190, 202, 255, 0],
  [122, 144, 255, 0],
  [58, 84, 245, 0],
  [20, 40, 190, 0],
  [255, 209, 102, 200],
  [255, 209, 102, 255],
  [255, 120, 92, 255],
];
const WHITE = 0;
const PALE = 1;
const SKY = 2;
const BLUE = 3;
const DEEP = 4;
const GOLD = 5;
const FLAME = 6;
const EMBER = 7;

type Cell = number | readonly [ink: number, size: number] | null;

/** Fills a box from a rule, drops the cubes nobody can see, and centres what's left. */
function carve(w: number, h: number, d: number, rule: (x: number, y: number, z: number) => Cell, unit = 1): Cube[] {
  const cells = new Map<number, Exclude<Cell, null>>();
  const key = (x: number, y: number, z: number) => (x + 1) * 10000 + (y + 1) * 100 + z + 1;
  for (let x = 0; x < w; x++)
    for (let y = 0; y < h; y++)
      for (let z = 0; z < d; z++) {
        const c = rule(x, y, z);
        if (c !== null) cells.set(key(x, y, z), c);
      }
  const solid = (x: number, y: number, z: number) => typeof cells.get(key(x, y, z)) === "number";
  const out: Cube[] = [];
  for (let x = 0; x < w; x++)
    for (let y = 0; y < h; y++)
      for (let z = 0; z < d; z++) {
        const c = cells.get(key(x, y, z));
        if (c === undefined) continue;
        if (solid(x - 1, y, z) && solid(x + 1, y, z) && solid(x, y - 1, z) && solid(x, y + 1, z) && solid(x, y, z - 1) && solid(x, y, z + 1)) continue;
        const [ink, size] = typeof c === "number" ? [c, 1] : c;
        out.push([(x - (w - 1) / 2) * unit, (y - (h - 1) / 2) * unit, (z - (d - 1) / 2) * unit, ink, size * unit]);
      }
  return out;
}

/* ---------- The headline, in cubes ---------- */

/** An idea: a glass bulb you can see through, with the filament lit. */
export const BULB: Model = {
  name: "An idea",
  lean: 0.16,
  halo: [46, 38, 92],
  cubes: carve(21, 32, 21, (x, y, z) => {
    const dx = x - 10;
    const dz = z - 10;
    const r = Math.hypot(dx, dz);
    // Contact, screw thread, collar
    if (y < 2) return r <= 1.6 + y ? DEEP : null;
    if (y < 9) return r <= (y % 2 ? 4.3 : 3.6) ? (y % 2 ? WHITE : SKY) : null;
    if (y === 9) return r <= 4.8 ? PALE : null;
    // Filament: two posts and a zigzag between them
    if (dz === 0 && Math.abs(dx) === 4 && y < 19) return [PALE, 0.62];
    if (Math.abs(dz) < 1 && Math.abs(dx) <= 4) {
      const crest = 19 + [4, 2, 0, 2, 4, 2, 0, 2, 4][dx + 4];
      if (y === crest || y === crest + 1) return GOLD;
    }
    // Glass: a shell of small cubes
    const ball = Math.sqrt(Math.max(0, 100 - (y - 21) ** 2));
    const radius = y < 16 ? Math.max(ball, 4.6 + (y - 10) * 0.55) : ball;
    return Math.abs(r - radius + 0.4) < 0.62 || (y > 29 && r <= radius) ? [WHITE, (x + y + z) % 2 ? 0.34 : 0.56] : null;
  }),
};

const CURSOR = ["X......", "XX.....", "XXX....", "XXXX...", "XXXXX..", "XXXXXX.", "XXXX...", "X..XX..", "...XX.."];

/** A product: a window with a page in it, and the cursor on its button. */
export const WINDOW: Model = {
  name: "A product",
  lean: -0.05,
  cubes: carve(
    32,
    24,
    10,
    (x, y, z) => {
      const up = 23 - y;
      // The cursor floats in front of the glass
      if (z >= 8) return CURSOR[up - 13]?.[x - 21] === "X" ? GOLD : null;
      if (z > 4) return null;
      const corner = (x === 0 || x === 31) && (up === 0 || up === 23);
      if (corner) return null;
      const frame = x < 1 || x > 30 || up < 4 || up > 22;
      if (z < 3) return frame ? PALE : DEEP;
      if (frame) {
        if (z === 4 && up >= 1 && up <= 2 && x >= 2 && x <= 9 && (x - 2) % 3 < 2) return x < 4 ? BLUE : x < 7 ? SKY : PALE;
        return WHITE;
      }
      if (z > 3) return null;
      // The page: picture, headline, text, button
      if (x >= 3 && x <= 13 && up >= 7 && up <= 19) return (x - 3) + (19 - up) < 7 || up < 9 ? SKY : BLUE;
      if (x >= 16 && x <= 28 && (up === 7 || up === 8)) return WHITE;
      if (x >= 16 && x <= 25 && (up === 10 || up === 11)) return WHITE;
      if (x >= 16 && x <= 22 && up >= 14 && up <= 17) return PALE;
      return null;
    },
    0.94,
  ),
};

/** Shipped: a rocket, engine running. */
export const ROCKET: Model = {
  name: "Shipped",
  lean: -0.42,
  halo: [27, 86, 58],
  cubes: carve(
    21,
    38,
    21,
    (x, y, z) => {
      const dx = x - 10;
      const dz = z - 10;
      const r = Math.hypot(dx, dz);
      // Flame, then nozzle
      if (y < 7) {
        const reach = 0.7 + y * 0.46;
        return r <= reach && (y > 2 || (x + z) % 2 === 0) ? (r < reach * 0.55 && y > 2 ? FLAME : y < 4 ? EMBER : FLAME) : null;
      }
      if (y < 9) return r <= 3.2 ? DEEP : null;
      // Four swept fins, on the diagonals so none hides the porthole
      if (Math.abs(Math.abs(dx) - Math.abs(dz)) <= 1 && r > 5 && r <= 11 && y >= 7 && y <= 19 - (r - 5) * 1.75) return r > 8.6 ? SKY : BLUE;
      const body = y < 25 ? 5.3 - Math.max(0, 11 - y) * 0.4 : 5.3 * Math.sqrt(Math.max(0, 1 - ((y - 25) / 12.6) ** 2));
      if (r > body) return null;
      if (y > 29) return BLUE;
      if (y === 29 || y === 11) return SKY;
      // Porthole, on the side that faces us and on the back
      const port = Math.hypot(dx, y - 22);
      if (Math.abs(dz) > 2 && port < 1.6) return DEEP;
      if (Math.abs(dz) > 2 && port < 2.6) return SKY;
      return WHITE;
    },
    0.94,
  ),
};

/* ---------- Pixel icons, given depth ---------- */

/** Cells the outside can't reach: a frame's inside, a frog's eyes. */
function enclosed(rows: readonly string[]): boolean[][] {
  const h = rows.length;
  const w = rows[0].length;
  const open = rows.map((r) => [...r].map(() => true));
  const queue: [number, number][] = [];
  const visit = (x: number, y: number) => {
    if (x < 0 || y < 0 || x >= w || y >= h || !open[y][x] || rows[y][x] === "X") return;
    open[y][x] = false;
    queue.push([x, y]);
  };
  for (let x = 0; x < w; x++) [0, h - 1].forEach((y) => visit(x, y));
  for (let y = 0; y < h; y++) [0, w - 1].forEach((x) => visit(x, y));
  for (let c = queue.pop(); c; c = queue.pop()) {
    const [x, y] = c;
    visit(x + 1, y);
    visit(x - 1, y);
    visit(x, y + 1);
    visit(x, y - 1);
  }
  return open.map((r, y) => r.map((v, x) => v && rows[y][x] !== "X"));
}

/** Turns a pixel icon into a solid: white faces, blue edges, and a blue pane where it's closed in. */
function solid(name: string, rows: readonly string[], lean = 0): Model {
  const h = rows.length;
  const w = Math.max(...rows.map((r) => r.length));
  const pane = enclosed(rows.map((r) => r.padEnd(w, ".")));
  const S = 2;
  const D = 6;
  const unit = 25 / (Math.max(w, h) * S);
  return {
    name,
    lean,
    cubes: carve(
      w * S,
      h * S,
      D,
      (x, y, z) => {
        const cx = Math.floor(x / S);
        const cy = h - 1 - Math.floor(y / S);
        if (rows[cy][cx] === "X") return z === 0 || z === D - 1 ? WHITE : SKY;
        return pane[cy][cx] && z > 1 && z < D - 2 ? BLUE : null;
      },
      unit,
    ),
  };
}

export const LOGO = solid("By Imaginum", IM_MASK.map((r) => r.replace(/o/g, "X")));

const PRODUCT_ICONS: Record<string, readonly string[]> = {
  /** A shopping bag with a U-shaped smile */
  unideals: ["...XXX...", "..X...X..", "XXXXXXXXX", "XXXXXXXXX", "XX.XXX.XX", "XX.XXX.XX", "XXX...XXX", "XXXXXXXXX", "XXXXXXXXX"],
  /** A terminal prompt */
  termium: ["XXXXXXXXXXX", "X.........X", "X.X.......X", "X..X......X", "X...X.....X", "X..X......X", "X.X..XXXX.X", "X.........X", "XXXXXXXXXXX"],
  /** A frog */
  frog: [".XXX.XXX.", ".X.X.X.X.", ".XXXXXXX.", "XXXXXXXXX", "X.XXXXX.X", "XX.....XX", "XXXXXXXXX", ".XXXXXXX."],
  /** A page, ticked off */
  iflow: ["XXXXXXXXXXX", "X.........X", "X.......X.X", "X......XX.X", "X.X...XX..X", "X.XX.XX...X", "X..XXX....X", "X...X.....X", "X.........X", "XXXXXXXXXXX"],
  /** A phone on a PC screen */
  kagami: ["XXXXXXXXXXX", "X.........X", "X...XXX...X", "X...XXX...X", "X...XXX...X", "X...XXX...X", "X.........X", "XXXXXXXXXXX", "....XXX....", "..XXXXXXX.."],
  /** A fountain pen nib */
  nib: ["..XXXXX..", "..XXXXX..", ".XXXXXXX.", "XXXXXXXXX", "XXX...XXX", "XXX...XXX", "XXXX.XXXX", ".XXX.XXX.", ".XXX.XXX.", "..XX.XX..", "...X.X...", "....X...."],
  /** A page with a line drawn across it */
  unlined: ["XXXXXXXX...", "XXXXXXXXX..", "XXXXXXXXXX.", "XXXXXXXXXXX", "XXX..XXX.XX", "XX.XX.X.XXX", "X.XXXX.XXXX", "XXXXXXXXXXX", "XXXXXXXXXXX", "XXXXXXXXXXX"],
  /** Knockout */
  keyko: ["X...X..XXX.", "X..X..X...X", "X.X...X...X", "XX....X...X", "X.X...X...X", "X..X..X...X", "X...X..XXX."],
  /** A crosshair */
  breachpoint: ["....X....", "..XXXXX..", ".X..X..X.", ".X.....X.", "XXX.X.XXX", ".X.....X.", ".X..X..X.", "..XXXXX..", "....X...."],
  /** A letter being drawn */
  glyph: [".XXXXX...", "XX...XX..", "XX.......", "XX.XXXX..", "XX...XX..", "XX...XX..", ".XXXXX...", ".........", "XXXXXXXXX"],
  /** A sprout: ideas that grow */
  "csed-vit": ["........XX", "XX....XXXX", "XXXX.XXXX.", ".XXX.XXX..", "..XXXX....", "....X.....", "....X.....", "....X.....", "....X....."],
};

const as = (m: Model, name: string): Model => ({ ...m, name });

/* ---------- One set per page ---------- */

export const HOME = [BULB, WINDOW, ROCKET, LOGO];

export const WORK = PROJECTS.filter((p) => PRODUCT_ICONS[p.slug]).map((p) => solid(p.name, PRODUCT_ICONS[p.slug]));

export const SERVICES = [
  as(ROCKET, "MVPs"),
  solid("AI products", ["..XXX..XXX.", ".X...X..X..", ".X...X..X..", ".X...X..X..", ".XXXXX..X..", ".X...X..X..", ".X...X..X..", ".X...X.XXX."]),
  as(WINDOW, "Web & SaaS"),
  solid("Mobile apps", ["XXXXXXX", "X.....X", "X.....X", "X.....X", "X.....X", "X.....X", "X.....X", "XXXXXXX", "XXX.XXX", "XXXXXXX"], 0.12),
  solid("Automation", ["....XXX....", ".XX.XXX.XX.", ".XXXXXXXXX.", "..XXX.XXX..", "XXXX...XXXX", "XXX.....XXX", "XXXX...XXXX", "..XXX.XXX..", ".XXXXXXXXX.", ".XX.XXX.XX.", "....XXX...."]),
  solid("Websites", CURSOR, 0.1),
];

export const TEAM_SET = [solid("The team", ICONS.people), as(BULB, "Their ideas"), solid("You?", ICONS.person)];

export const CAREERS = [as(ROCKET, "Ship it"), as(WINDOW, "Real products"), solid("Your seat", ICONS.person)];

export const CONTACT = [
  solid("Say hi", ICONS.chat),
  solid("Pick a day", ["..X.....X..", "XXXXXXXXXXX", "XXXXXXXXXXX", "X.........X", "X.XX.XX.X.X", "X.........X", "X.XX.XX.X.X", "X.........X", "XXXXXXXXXXX"]),
  solid("Send a brief", ["XXXXXXXXXXXXX", "XX.........XX", "X.XX.....XX.X", "X...XX.XX...X", "X.....X.....X", "X...........X", "X...........X", "XXXXXXXXXXXXX"]),
];

export const LOGIN = [
  solid("Locked", ICONS.lock),
  solid("Your key", [".XXXX........", "XX..XX.......", "X....XXXXXXXX", "X....XXXXXXXX", "XX..XX..X.X.X", ".XXXX...X.X.X"], 0.3),
  as(WINDOW, "Your project"),
];

export const LOST = [
  solid("Not found", ["X..X..XXX..X..X", "X..X.X...X.X..X", "X..X.X...X.X..X", "XXXX.X...X.XXXX", "...X.X...X....X", "...X.X...X....X", "...X..XXX.....X"]),
  as(BULB, "Not built yet"),
];
