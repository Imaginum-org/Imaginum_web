import { useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { useIntroDone } from "@/lib/intro";
import { cn } from "@/lib/utils";
import { useTicker } from "./ui/motion";

/**
 * The site's keycaps, as a real macro pad seen from above. Keys press
 * themselves in turn while a small screen names each one; pointing at a key
 * presses it, clicking follows it. Drawn as one SVG, so between presses it
 * costs the browser nothing.
 */
export interface PadKey {
  /** Pixel icon (rows of "X"), or letters for the cap. */
  icon?: readonly string[];
  text?: string;
  /** What the pad's screen says while this key is down. */
  screen: string;
  /** Accessible name; needed when the key goes somewhere. */
  label?: string;
  to?: string;
  /** Width in keys, like a real space bar. */
  span?: number;
  /** Sky-coloured cap: the one that belongs to the visitor. */
  accent?: boolean;
  /** This key hovers over its empty socket and drops in on every other beat. */
  loose?: boolean;
}

/* ---------- Geometry: a flat plan (u to the right-down, v to the left-down) seen from above ---------- */

const AX = 0.84;
const AY = 0.5;
const PITCH = 100;
const CAP = 88;
const CAP_H = 30;
const TAPER = 7;
const TRAVEL = 15;
const MARGIN = 24;
const SCREEN_D = 62;
const BASE_H = 30;
const HEADROOM = 74;

type Pt = [number, number];
const at = (u: number, v: number, z = 0): Pt => [(u - v) * AX, (u + v) * AY - z];
/** Draws plan coordinates onto the plane at height z. */
const plane = (z: number) => `matrix(${AX} ${AY} ${-AX} ${AY} 0 ${-z})`;

/** Outline of a rounded rectangle on the plan, projected. */
function slab(u0: number, v0: number, u1: number, v1: number, r: number, z = 0): Pt[] {
  const corners: [number, number, number][] = [[u1 - r, v0 + r, -90], [u1 - r, v1 - r, 0], [u0 + r, v1 - r, 90], [u0 + r, v0 + r, 180]];
  return corners.flatMap(([cu, cv, from]) =>
    Array.from({ length: 9 }, (_, i) => {
      const a = ((from + (i * 90) / 8) * Math.PI) / 180;
      return at(cu + r * Math.cos(a), cv + r * Math.sin(a), z);
    }),
  );
}

/** Convex hull: the silhouette of a cap or the case, from its top and bottom outlines. */
function hull(points: Pt[]): Pt[] {
  const p = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = (list: Pt[]) => {
    const out: Pt[] = [];
    for (const c of list) {
      while (out.length > 1) {
        const [a, b] = out.slice(-2);
        if ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 0) break;
        out.pop();
      }
      out.push(c);
    }
    return out.slice(0, -1);
  };
  return [...half(p), ...half(p.reverse())];
}

const path = (points: Pt[]) => `M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}Z`;

/** All the outlines for a cap that is `span` keys wide. */
function cap(span: number) {
  const w = span * PITCH - (PITCH - CAP);
  const foot = slab(0, 0, w, CAP, 17);
  const face = slab(TAPER, TAPER, w - TAPER, CAP - TAPER, 14, CAP_H);
  return {
    w,
    socket: path(slab(-5, -5, w + 5, CAP + 5, 20)),
    body: path(hull([...foot, ...face])),
    face: path(face),
    dish: path(slab(TAPER + 5, TAPER + 5, w - TAPER - 5, CAP - TAPER - 5, 10, CAP_H)),
    // Everything above the case: hides the skirt of a cap as it goes down
    above: path(hull([...foot, ...slab(-30, -30, w + 30, CAP + 30, 17, 200)])),
    /** Where the two visible sides meet, as a share of the width. */
    corner: w / (w + CAP),
  };
}

const CAPS: Record<number, ReturnType<typeof cap>> = { 1: cap(1), 2: cap(2), 3: cap(3), 4: cap(4) };

function Legend({ k, w }: { k: PadKey; w: number }) {
  if (!k.icon) {
    const text = k.text ?? "";
    return (
      <text x={w / 2} y={CAP / 2} dy="0.36em" textAnchor="middle" className="font-pixel font-bold" fontSize={text.length > 1 ? 32 : 50}>
        {text}
      </text>
    );
  }
  const cols = k.icon[0].length;
  const rows = k.icon.length;
  const px = 50 / Math.max(cols, rows);
  let d = "";
  k.icon.forEach((row, y) => [...row].forEach((c, x) => (d += c === "X" ? `M${x} ${y}h1.02v1.02h-1.02z` : "")));
  return <path transform={`translate(${(w - cols * px) / 2} ${(CAP - rows * px) / 2}) scale(${px})`} d={d} />;
}

export default function Keypad({ keys, cols, beat = 1700, className, title }: { keys: readonly PadKey[]; cols: number; beat?: number; className?: string; title: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();
  const ready = useIntroDone();
  const t = useTicker(ref, beat, 0);
  const [held, setHeld] = useState<number | null>(null);

  const loose = keys.findIndex((k) => k.loose);
  const seated = loose < 0 || t % 3 === 2;
  const down = !ready ? -1 : (held ?? (loose < 0 ? t % keys.length : seated ? loose : -1));

  // Lay the keys out left to right, wrapping like a keyboard row
  let col = 0;
  let row = 0;
  const placed = keys.map((k, i) => {
    const span = k.span ?? 1;
    if (col + span > cols) {
      col = 0;
      row++;
    }
    const cell = { k, i, span, col, row };
    col += span;
    return cell;
  });
  const W = cols * PITCH + MARGIN * 2 - (PITCH - CAP);
  const top = MARGIN + SCREEN_D + 16;
  const D = top + (row + 1) * PITCH - (PITCH - CAP) + MARGIN;

  const caseTop = slab(0, 0, W, D, 40);
  const left = -D * AX;
  const width = (W + D) * AX;
  const height = (W + D) * AY + BASE_H + HEADROOM;
  const says = down >= 0 ? keys[down].screen : loose >= 0 ? "1 key missing" : "Imaginum";
  const spans = [...new Set(placed.map((p) => p.span))];

  return (
    <div ref={ref} className={cn("keypad", className)} data-ready={ready || undefined}>
      <svg viewBox={`${left - 4} ${-HEADROOM} ${width + 8} ${height + 26}`} className="block w-full overflow-visible" role="group" aria-label={title} onPointerLeave={() => setHeld(null)}>
        <defs>
          <linearGradient id={`${id}top`} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#3550ee" />
            <stop offset="1" stopColor="#1c33cb" />
          </linearGradient>
          <linearGradient id={`${id}side`}>
            <stop offset={W / (W + D) - 0.03} stopColor="#0f1f9c" />
            <stop offset={W / (W + D) + 0.03} stopColor="#07106a" />
          </linearGradient>
          <radialGradient id={`${id}ground`}>
            <stop stopColor="#020637" stopOpacity="0.55" />
            <stop offset="1" stopColor="#020637" stopOpacity="0" />
          </radialGradient>
          {spans.map((s) => (
            <g key={s}>
              <clipPath id={`${id}clip${s}`}>
                <path d={CAPS[s].above} />
              </clipPath>
              <linearGradient id={`${id}shade${s}`}>
                <stop offset={CAPS[s].corner - 0.09} stopColor="#040a52" stopOpacity="0" />
                <stop offset={CAPS[s].corner + 0.09} stopColor="#040a52" stopOpacity="0.2" />
              </linearGradient>
            </g>
          ))}
        </defs>

        {/* Case */}
        <g className="pad-case">
          <ellipse cx={left + width / 2} cy={((W + D) * AY) / 2 + BASE_H + 34} rx={width * 0.52} ry={(W + D) * AY * 0.56} fill={`url(#${id}ground)`} />
          <path d={path(hull([...caseTop, ...slab(0, 0, W, D, 40, -BASE_H)]))} fill={`url(#${id}side)`} />
          <path d={path(caseTop)} fill={`url(#${id}top)`} stroke="#8fa2ff" strokeOpacity={0.75} strokeWidth={1.4} />
          <path d={path(slab(10, 10, W - 10, D - 10, 32))} fill="none" stroke="#fff" strokeOpacity={0.1} />

          {/* Screen */}
          <path d={path(slab(MARGIN - 4, MARGIN - 4, W - MARGIN + 4, MARGIN + SCREEN_D, 14))} fill="#050c58" stroke="#8fa2ff" strokeOpacity={0.35} />
          <g transform={plane(0)} fill="#dbe2ff" className="font-pixel">
            <text key={says} x={MARGIN + 14} y={MARGIN + SCREEN_D / 2 - 2} dy="0.36em" fontSize={Math.min(34, (W - MARGIN * 2 - 44) / (says.length * 0.82))} className="pad-says uppercase">
              {says}
            </text>
            <rect x={W - MARGIN - 20} y={MARGIN + SCREEN_D / 2 - 7} width={9} height={9} fill="#7dffb0" className="animate-blink" />
          </g>
        </g>

        {/* Keys, back to front */}
        {[...placed]
          .sort((a, b) => a.col + a.span + a.row - (b.col + b.span + b.row) || a.row - b.row)
          .map(({ k, i, span, col: c, row: r }) => {
            const shape = CAPS[span];
            const [x, y] = at(MARGIN + c * PITCH, top + r * PITCH);
            const on = down === i;
            const body: ReactNode = (
              <g clipPath={k.loose ? undefined : `url(#${id}clip${span})`}>
                <g className="pad-cap" style={{ transform: `translateY(${on ? TRAVEL : k.loose && !seated && held === null ? -54 : 0}px)` }}>
                  <path d={shape.body} className="pad-body" />
                  <path d={shape.body} fill={`url(#${id}shade${span})`} />
                  <path d={shape.face} className="pad-face" />
                  <path d={shape.dish} className="pad-dish" />
                  <g transform={plane(CAP_H)} className="pad-ink">
                    <Legend k={k} w={shape.w} />
                  </g>
                </g>
              </g>
            );
            return (
              <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
                <path d={shape.socket} fill="#0a1780" className="pad-case" />
                <g className="pad-key" data-on={on || undefined} data-accent={k.accent || undefined} style={{ "--n": i } as CSSProperties} onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(i)}>
                  {k.to ? (
                    <Link to={k.to} aria-label={k.label ?? k.screen} onFocus={() => setHeld(i)} onBlur={() => setHeld(null)}>
                      {body}
                    </Link>
                  ) : (
                    body
                  )}
                </g>
                {/* Shipped: a copy of the legend lifts off the key */}
                {on && (
                  <g className="pad-ship" aria-hidden>
                    <g transform={plane(CAP_H)} fill="#fff">
                      <Legend k={k} w={shape.w} />
                    </g>
                  </g>
                )}
              </g>
            );
          })}
      </svg>
    </div>
  );
}
