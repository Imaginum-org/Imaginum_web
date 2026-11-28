import { useRef } from "react";
import { useInView } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Pixel art used across the site. Masks are rows of characters:
 * "X" = solid pixel, "o" = faint pixel, anything else = empty.
 * Every icon maps to something real on the page (a step, a page, the brand).
 */
export const ICONS = {
  /** Work: a briefcase */
  briefcase: [
    "....XXXXX....",
    "....X...X....",
    "XXXXXXXXXXXXX",
    "X...........X",
    "X...........X",
    "XXXXXX.XXXXXX",
    "X....XXX....X",
    "X...........X",
    "X...........X",
    "XXXXXXXXXXXXX",
  ],
  /** Services / AI: a sparkle */
  sparkle: [
    "......X......",
    "......X......",
    ".....XXX.....",
    ".....XXX.....",
    "...XXXXXXX...",
    "XXXXXXXXXXXXX",
    "...XXXXXXX...",
    ".....XXX.....",
    ".....XXX.....",
    "......X......",
    "......X......",
  ],
  /** Team: two people */
  people: [
    "..XXX...XXX..",
    ".XXXXX.XXXXX.",
    ".XXXXX.XXXXX.",
    "..XXX...XXX..",
    ".............",
    "XXXXXX.XXXXXX",
    "XXXXXX.XXXXXX",
    "XXXXXX.XXXXXX",
    "XXXXXX.XXXXXX",
  ],
  /** Careers / launch: a rocket */
  rocket: [
    "......X......",
    ".....XXX.....",
    "....XX.XX....",
    "....X...X....",
    "....X.X.X....",
    "....X...X....",
    "....X...X....",
    "...XX...XX...",
    "..X.X...X.X..",
    "..X.XXXXX.X..",
    "..XX.X.X.XX..",
    ".....X.X.....",
    "......X......",
  ],
  /** Contact: a chat bubble */
  chat: [
    ".XXXXXXXXXXX.",
    "X...........X",
    "X...........X",
    "X..XX.XX.XX.X",
    "X..XX.XX.XX.X",
    "X...........X",
    "X...........X",
    ".XXXXXXXXXXX.",
    "...XX........",
    "..XX.........",
    ".X...........",
  ],
  /** Toast: not live yet */
  hourglass: [
    "XXXXXXXXX",
    ".X.....X.",
    ".XXXXXXX.",
    "..XXXXX..",
    "...XXX...",
    "....X....",
    "...X.X...",
    "..X...X..",
    ".X..X..X.",
    ".XXXXXXX.",
    "XXXXXXXXX",
  ],
  /** Toast: internal tool */
  lock: [
    "..XXXXX..",
    ".X.....X.",
    ".X.....X.",
    ".X.....X.",
    "XXXXXXXXX",
    "XXXXXXXXX",
    "XXXX.XXXX",
    "XXXX.XXXX",
    "XXXXXXXXX",
    "XXXXXXXXX",
  ],
  /** Team: an open seat */
  person: [
    "....XXX....",
    "...XXXXX...",
    "...XXXXX...",
    "...XXXXX...",
    "....XXX....",
    "...........",
    "..XXXXXXX..",
    ".XXXXXXXXX.",
    "XXXXXXXXXXX",
    "XXXXXXXXXXX",
    "XXXXXXXXXXX",
  ],
  /** Step: free call */
  phone: [
    ".XXXXXXX.",
    "X.......X",
    "X.XXXXX.X",
    "X.X...X.X",
    "X.X...X.X",
    "X.X...X.X",
    "X.XXXXX.X",
    "X.......X",
    "X...X...X",
    "X.......X",
    ".XXXXXXX.",
  ],
  /** Step: scope & quote */
  document: [
    "XXXXXXX..",
    "X.....XX.",
    "X.....X.X",
    "X.....XXX",
    "X.XXXX..X",
    "X.......X",
    "X.XXXXX.X",
    "X.......X",
    "X.XXXXX.X",
    "X.......X",
    "XXXXXXXXX",
  ],
  /** Step: weekly builds */
  browser: [
    "XXXXXXXXXXXXX",
    "X.X.X.......X",
    "XXXXXXXXXXXXX",
    "X...........X",
    "X.XXXX......X",
    "X.....XXXX..X",
    "X.XXX.......X",
    "X...........X",
    "XXXXXXXXXXXXX",
  ],
} as const;

export type IconName = keyof typeof ICONS;

/** The Imaginum mark (rounded square + pixel "i") as a 32×32 mask. */
export const LOGO_MASK: string[] = (() => {
  const n = 32;
  const r = 9;
  const inside = (x: number, y: number) => {
    if (x < 0 || y < 0 || x >= n || y >= n) return false;
    const cx = Math.min(Math.max(x + 0.5, r), n - r);
    const cy = Math.min(Math.max(y + 0.5, r), n - r);
    return (x + 0.5 - cx) ** 2 + (y + 0.5 - cy) ** 2 <= r * r;
  };
  const rects = [
    [13, 6, 6, 5],
    [9, 13, 10, 4],
    [13, 17, 6, 6],
    [9, 23, 14, 4],
  ];
  const inI = (x: number, y: number) => rects.some(([rx, ry, w, h]) => x >= rx && x < rx + w && y >= ry && y < ry + h);
  return Array.from({ length: n }, (_, y) =>
    Array.from({ length: n }, (_, x) => {
      if (!inside(x, y)) return ".";
      const edge = !inside(x - 1, y) || !inside(x + 1, y) || !inside(x, y - 1) || !inside(x, y + 1);
      if (edge) return "o";
      return inI(x, y) ? "X" : ".";
    }).join(""),
  );
})();

/** Deterministic pseudo-random so twinkles are stable between renders. */
const rand = (i: number) => {
  const s = Math.sin(i * 12.9898) * 43758.5453;
  return s - Math.floor(s);
};

/**
 * Renders a mask as tiles. `subtle` = large faded decoration that assembles
 * diagonally when it scrolls into view and twinkles a few tiles.
 * `solid` = small icon in currentColor.
 */
export function PixelArt({
  mask,
  tile = 12,
  gap = 0.14,
  variant = "subtle",
  className,
}: {
  mask: readonly string[];
  tile?: number;
  gap?: number;
  variant?: "subtle" | "solid";
  className?: string;
}) {
  const w = mask[0].length;
  const h = mask.length;
  const ref = useRef<SVGSVGElement>(null);
  const shown = useInView(ref, { once: true, margin: "-40px" });
  const cells: { x: number; y: number; c: string }[] = [];
  mask.forEach((row, y) => [...row].forEach((c, x) => c !== "." && c !== " " && cells.push({ x, y, c })));

  if (variant === "solid") {
    return (
      <svg viewBox={`0 0 ${w} ${h}`} width={w * tile} height={h * tile} className={className} aria-hidden shapeRendering="crispEdges">
        {cells.map(({ x, y, c }) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill="currentColor" opacity={c === "o" ? 0.4 : 1} />
        ))}
      </svg>
    );
  }

  // One observer for the whole icon; tiles fade in diagonally with CSS.
  return (
    <svg ref={ref} data-anim viewBox={`0 0 ${w} ${h}`} width={w * tile} height={h * tile} className={cn("overflow-visible", className)} aria-hidden>
      {cells.map(({ x, y, c }, i) => {
        const reveal = 0.2 + (x + y) * 0.025;
        const fx = ANIM[c] ?? (c === "X" && rand(i) > 0.92 ? { cls: "animate-twinkle", delay: rand(i + 7) * 6 } : null);
        const base = c === "o" ? 0.28 : fx && c !== "X" ? 0.85 : 0.55;
        return (
          <rect
            key={`${x}-${y}`}
            x={x + gap / 2}
            y={y + gap / 2}
            width={1 - gap}
            height={1 - gap}
            rx={0.12}
            fill="currentColor"
            className={shown && fx ? fx.cls : undefined}
            style={{
              opacity: shown ? base : 0,
              transition: `opacity 0.5s ease ${reveal}s`,
              animationDelay: fx ? `${reveal + 0.5 + fx.delay}s` : undefined,
            }}
          />
        );
      })}
    </svg>
  );
}

/**
 * Animated pixel channels used by the big page icons:
 * A/B = flame flicker (out of phase), 1/2/3 = a wave (typing dots, a pulse),
 * * = slow sparkle.
 */
const ANIM: Record<string, { cls: string; delay: number }> = {
  A: { cls: "animate-flicker", delay: 0 },
  B: { cls: "animate-flicker", delay: 0.18 },
  "1": { cls: "animate-wave", delay: 0 },
  "2": { cls: "animate-wave", delay: 0.22 },
  "3": { cls: "animate-wave", delay: 0.44 },
  "*": { cls: "animate-sparkle", delay: 0 },
};

/** Four-point star with curved sides, an outline and faint body, plus two small sparkles. */
const STAR: string[] = (() => {
  const top = [
    "........X........",
    "........X........",
    ".......XoX.......",
    ".......XoX.......",
    "......XoooX......",
    ".....XoooooX.....",
    "...XXoooooooXX...",
    ".XXoooooooooooXX.",
  ];
  const g = [...top, "Xooooooo*oooooooX", ...[...top].reverse()].map((r) => [...r]);
  for (const [sx, sy] of [[14, 2], [2, 14]]) for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) g[sy + dy][sx + dx] = "*";
  return g.map((r) => r.join(""));
})();

/** Big, detailed icons for the interior page heroes. */
export const HERO_ICONS: Record<IconName, string[]> = {
  ...(ICONS as unknown as Record<IconName, string[]>),
  /** Work: a briefcase with a glowing clasp */
  briefcase: [
    "......XXXXX......",
    ".....X.....X.....",
    ".XXXXXXXXXXXXXXX.",
    "XoooooooooooooooX",
    "XoooooooooooooooX",
    "XoooooooooooooooX",
    "XXXXXXX111XXXXXXX",
    "XoooooX111XoooooX",
    "XooooooXXXooooooX",
    "XoooooooooooooooX",
    "XoooooooooooooooX",
    ".XXXXXXXXXXXXXXX.",
  ],
  /** Services: a sparkle that breathes */
  sparkle: STAR,
  /** Team: two people and a "+" for the next one */
  people: [
    "..XXXXX..........XXXXX..",
    ".XoooooX...1....XoooooX.",
    ".XoooooX..111...XoooooX.",
    ".XoooooX...1....XoooooX.",
    "..XXXXX..........XXXXX..",
    "........................",
    "..XXXXX..........XXXXX..",
    ".XoooooX........XoooooX.",
    "XoooooooX......XoooooooX",
    "XoooooooX......XoooooooX",
    "XXXXXXXXX......XXXXXXXXX",
  ],
  /** Careers: the rocket, now with a flickering flame */
  rocket: [
    "......X......",
    ".....XXX.....",
    "....XX.XX....",
    "....X...X....",
    "....X.X.X....",
    "....X...X....",
    "....X...X....",
    "...XX...XX...",
    "..X.X...X.X..",
    "..X.XXXXX.X..",
    "..XX.X.X.XX..",
    ".....ABA.....",
    "......B......",
    ".....A.A.....",
    "......A......",
  ],
  /** Contact: a speech bubble with typing dots */
  chat: [
    "..XXXXXXXXXXXX..",
    ".XooooooooooooX.",
    "XooooooooooooooX",
    "Xoo11oo22oo33ooX",
    "Xoo11oo22oo33ooX",
    "XooooooooooooooX",
    ".XooooooooooooX.",
    "..XoXXXXXXXXXX..",
    "..XoX...........",
    ".XoX............",
    "XX..............",
  ],
};

/**
 * The Imaginum "iM" mark, pixelated. The i's stem doubles as the M's left leg,
 * the dot is slanted, and "o" pixels mark the folded face of the M's right leg.
 */
export const IM_MASK: string[] = [
  "..XX............",
  "XXXX............",
  "XX..............",
  "................",
  "...............X",
  "..XXX.........XX",
  "XXXXXX.......XXX",
  "XXXXXXX.....XXXX",
  "XXXXXXXX...XXXXX",
  "XXXX.XXXX.XXXXXX",
  "XXXX..XXXXXXXXXX",
  "XXXX...XXXXXXXXX",
  "XXXX....XXX.oXXX",
  "XXXX.....X..oXXX",
  "XXXX........oXXX",
  "XXXX........oXXX",
  "XXXX........oXXX",
  "XXXX........oXXX",
  "XXXX........oXXX",
];

/** 5×7 pixel letters, used to build words out of tiles. */
const GLYPHS: Record<string, string[]> = {
  I: ["XXXXX", "..X..", "..X..", "..X..", "..X..", "..X..", "XXXXX"],
  M: ["X...X", "XX.XX", "X.X.X", "X.X.X", "X...X", "X...X", "X...X"],
  A: [".XXX.", "X...X", "X...X", "XXXXX", "X...X", "X...X", "X...X"],
  G: [".XXXX", "X....", "X....", "X..XX", "X...X", "X...X", ".XXX."],
  N: ["X...X", "XX..X", "X.X.X", "X..XX", "X...X", "X...X", "X...X"],
  U: ["X...X", "X...X", "X...X", "X...X", "X...X", "X...X", ".XXX."],
};

export function wordMask(word: string): string[] {
  return Array.from({ length: 7 }, (_, y) =>
    [...word.toUpperCase()].map((ch) => (GLYPHS[ch] ?? GLYPHS.I)[y]).join("."),
  );
}
