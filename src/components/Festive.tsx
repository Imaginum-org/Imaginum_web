import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Seasonal touches. Everything here switches itself on from 1 December to
 * 6 January and off the rest of the year: no deploy needed either way.
 */
export function isFestive(d = new Date()) {
  return d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 6);
}

/** Decided after mount, so the pre-rendered HTML never mismatches. */
export function useFestive() {
  const [on, setOn] = useState(false);
  useEffect(() => setOn(isFestive()), []);
  return on;
}

/**
 * Pixel Santa hat. R = red, W = white trim / pom-pom. The brim is the last
 * row; the tip flops over to the right with the pom-pom hanging off it.
 */
export const HAT = [
  "...RRRR..",
  "..RRRRRR.",
  "..RRRR.RW",
  ".RRRRR.WW",
  "WWWWWWW..",
];

export const HAT_RED = "#e5383b";
export const HAT_WHITE = "#eef2ff";

/**
 * The hat as a standalone pixel icon, `tile` px per pixel. `rounded` draws
 * spaced, rounded tiles to match the large PixelArt icons and the wordmark.
 * `onLight` outlines the white trim so it still reads on pale backgrounds.
 */
export function SantaHatArt({ tile = 4, rounded, onLight, className }: { tile?: number; rounded?: boolean; onLight?: boolean; className?: string }) {
  const inset = rounded ? 0.07 : 0;
  const w = HAT[0].length;
  const h = HAT.length;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={w * tile} height={h * tile} className={className} aria-hidden shapeRendering={rounded ? undefined : "crispEdges"}>
      {HAT.flatMap((row, y) =>
        [...row].map((c, x) =>
          c === "." ? null : (
            <rect
              key={`${x}-${y}`}
              x={x + inset}
              y={y + inset}
              width={1 - inset * 2}
              height={1 - inset * 2}
              rx={rounded ? 0.12 : 0}
              fill={c === "R" ? HAT_RED : onLight ? "#ffffff" : HAT_WHITE}
              {...(onLight && c === "W" && { stroke: "#0a1a9c", strokeOpacity: 0.35, strokeWidth: 0.07 })}
            />
          ),
        ),
      )}
    </svg>
  );
}

/** Snow settling along the top of a button. Goes inside any `.key`; `seed` shifts the drift so no two look alike. */
export function SnowCap({ seed = 0 }: { seed?: number }) {
  if (!useFestive()) return null;
  return <span aria-hidden className="snow-cap" style={{ ["--snow-x" as string]: `${-3 * ((seed * 23) % 122)}px` }} />;
}

const BULBS = ["#ff5a5f", "#ffd166", "#ffffff", "#8ea2ff"];

/** Pixel lights hung along an SVG path wherever it runs level: each bulb switches on in turn, then twinkles. */
export function PixelLights({ d, ready, gap = 54 }: { d: string; ready: boolean; gap?: number }) {
  const festive = useFestive();
  if (!festive || !ready) return null;
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", d);
  const bulbs: { x: number; y: number }[] = [];
  for (let at = gap / 2; at < path.getTotalLength(); at += gap) {
    const p = path.getPointAtLength(at);
    const q = path.getPointAtLength(at + 1);
    if (q.x - p.x < 0.62) break; // too steep to hang from
    bulbs.push({ x: Math.round(p.x), y: Math.round(p.y) });
  }
  return (
    <g>
      <defs>
        {BULBS.map((c, i) => (
          <radialGradient key={c} id={`bulb-${i}`}>
            <stop offset="0" stopColor={c} stopOpacity={0.5} />
            <stop offset="0.45" stopColor={c} stopOpacity={0.14} />
            <stop offset="1" stopColor={c} stopOpacity={0} />
          </radialGradient>
        ))}
      </defs>
      {/* The bulbs twinkle in three groups; one animation per bulb would be one layer per bulb */}
      {[0, 1, 2].map((g) => (
        <g key={g} className="animate-bulbs" style={{ animationDelay: `${3 + g * 0.95}s` }}>
          {bulbs.map(({ x, y }, i) =>
            i % 3 !== g ? null : (
              <g key={i} transform={`translate(${x} ${y})`} shapeRendering="crispEdges">
                <path d="M-2 0h4v4h-4z" fill="#c3ceff" />
                <g className="animate-bulb-on" style={{ animationDelay: `${0.7 + (i / bulbs.length) * 1.7}s` }}>
                  <circle cy={11} r={30} fill={`url(#bulb-${i % BULBS.length})`} shapeRendering="auto" />
                  <path d="M-4 4h8v10h-8zM-2 14h4v2h-4z" fill={BULBS[i % BULBS.length]} />
                  <path d="M-4 4h2v4h-2z" fill="#ffffff" opacity={0.8} />
                </g>
              </g>
            ),
          )}
        </g>
      ))}
    </g>
  );
}

/** 7×7 pixel snowflake, for use with <PixelArt />. */
export const SNOWFLAKE = [
  "...X...",
  ".X.X.X.",
  "..XXX..",
  "XXX.XXX",
  "..XXX..",
  ".X.X.X.",
  "...X...",
];

/** Small deterministic PRNG, so the snow looks the same on every visit. */
function rand(seed: number) {
  let t = seed + 0x6d2b79f5;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

/** One repeating sheet of square flakes, as an SVG image. */
function sheet(seed: number, w: number, h: number, count: number, [min, max]: [number, number]) {
  const flakes = Array.from({ length: count }, (_, i) => {
    const r = (k: number) => rand(seed + i * 7 + k);
    const s = Math.round(min + r(1) * (max - min));
    return `<path opacity='${(0.25 + r(2) * 0.55).toFixed(2)}' d='M${Math.round(r(3) * (w - s))} ${Math.round(r(4) * (h - s))}h${s}v${s}h-${s}z'/>`;
  });
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' fill='#fff' shape-rendering='crispEdges'>${flakes.join("")}</svg>`)}")`;
}

/** Far flakes are small and slow, near ones bigger and faster. */
const SHEETS = [
  { w: 940, h: 760, s: 34, img: sheet(3, 940, 760, 17, [2, 3]) },
  { w: 1180, h: 900, s: 23, img: sheet(400, 1180, 900, 13, [4, 6]) },
];

/**
 * Gentle pixel snowfall over a section. Two sheets of flakes slide down and
 * loop, so the whole snowfall costs the browser two layers, however many
 * flakes there are.
 */
export function PixelSnow({ className }: { className?: string }) {
  const festive = useFestive();
  if (!festive) return null;
  return (
    <div aria-hidden data-anim className={cn("pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden", className)}>
      {SHEETS.map(({ w, h, s, img }) => (
        <div
          key={w}
          className="absolute inset-x-0 bottom-0 animate-snow"
          style={{ top: -h, backgroundImage: img, backgroundSize: `${w}px ${h}px`, animationDuration: `${s}s`, ["--fall" as string]: `${h}px` }}
        />
      ))}
    </div>
  );
}
