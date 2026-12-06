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

/**
 * Gentle pixel snowfall over a section. Square flakes, in the site's tile
 * language. Each flake rides a full-height column that slides down through
 * the section, so the speed adapts to any section height.
 */
export function PixelSnow({ count = 40, className }: { count?: number; className?: string }) {
  const festive = useFestive();
  if (!festive) return null;
  return (
    <div aria-hidden data-anim className={cn("pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden", className)}>
      {Array.from({ length: count }, (_, i) => {
        const r = (k: number) => rand(i * 7 + k);
        const size = 2 + Math.round(r(1) * 4);
        const duration = 14 + r(2) * 16;
        return (
          <span
            key={i}
            className="absolute inset-y-0 animate-snow"
            style={{
              left: `${r(3) * 100}%`,
              animationDuration: `${duration}s`,
              animationDelay: `-${r(4) * duration}s`,
              ["--drift" as string]: `${Math.round((r(5) - 0.5) * 80)}px`,
            }}
          >
            <i className="absolute bottom-0 block bg-white" style={{ width: size, height: size, opacity: 0.25 + r(6) * 0.55 }} />
          </span>
        );
      })}
    </div>
  );
}
