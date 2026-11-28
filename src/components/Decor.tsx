import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Keycaps                                                             */
/* ------------------------------------------------------------------ */

type KeyTone = "white" | "blue" | "navy" | "glass";

export interface FloatKey {
  label: string;
  /** Position inside the parent, in % */
  x: number;
  y: number;
  size?: number;
  /** Width multiplier for wide keys like "Enter" */
  wide?: number;
  rotate?: number;
  tone?: KeyTone;
  /** Mouse-parallax depth: higher moves more */
  depth?: number;
  hideOnMobile?: boolean;
}

/** A single decorative keycap: floats, can be dragged, presses on click. */
export function Keycap({ label, size = 64, wide = 1, tone = "white", className }: { label: string; size?: number; wide?: number; tone?: KeyTone; className?: string }) {
  const [pressed, setPressed] = useState(false);
  return (
    <motion.button
      type="button"
      aria-hidden
      tabIndex={-1}
      drag
      dragSnapToOrigin
      dragElastic={0.6}
      whileDrag={{ scale: 1.08, cursor: "grabbing" }}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      data-pressed={pressed}
      className={cn("key grid cursor-grab select-none place-items-center font-pixel font-bold", `key-${tone}`, className)}
      style={{
        width: size * wide,
        height: size,
        fontSize: label.length > 2 ? size * 0.24 : size * 0.38,
        borderRadius: size * 0.2,
        ["--edge-h" as string]: `${Math.max(4, size * 0.09)}px`,
      }}
    >
      {label}
    </motion.button>
  );
}

/** A scattered set of keycaps with mouse parallax and gentle floating. */
export function FloatingKeys({ keys, className }: { keys: FloatKey[]; className?: string }) {
  const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });
  const my = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  return (
    <div className={cn("pointer-events-none absolute", className)}>
      {keys.map((k, i) => (
        <ParallaxKey key={`${k.label}-${i}`} k={k} i={i} mx={mx} my={my} />
      ))}
    </div>
  );
}

function ParallaxKey({ k, i, mx, my }: { k: FloatKey; i: number; mx: MotionValue<number>; my: MotionValue<number> }) {
  const depth = k.depth ?? 20 + (i % 3) * 12;
  const x = useTransform(mx, (v) => v * depth);
  const y = useTransform(my, (v) => v * depth);
  return (
    <motion.div
      className={cn("pointer-events-auto absolute", k.hideOnMobile && "hidden md:block")}
      style={{ left: `${k.x}%`, top: `${k.y}%`, x, y }}
      initial={{ opacity: 0, scale: 0.6, rotate: (k.rotate ?? 0) - 20 }}
      animate={{ opacity: 1, scale: 1, rotate: k.rotate ?? 0 }}
      transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.5 + i * 0.08 }}
    >
      <div className="animate-floaty" style={{ animationDelay: `${-i * 1.3}s`, animationDuration: `${5 + (i % 3)}s` }}>
        <Keycap label={k.label} size={k.size} wide={k.wide} tone={k.tone} />
      </div>
    </motion.div>
  );
}

/** Inline row of keys, e.g. ⌘ + S. */
export function KeyCombo({ keys, result, className }: { keys: string[]; result?: string; className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      {keys.map((k, i) => (
        <span key={i} className="flex items-center gap-3">
          {i > 0 && <span className="font-mono text-[18px] text-muted">+</span>}
          <Keycap label={k} size={58} tone={i === keys.length - 1 ? "blue" : "white"} />
        </span>
      ))}
      {result && (
        <>
          <span className="font-mono text-[18px] text-muted">=</span>
          <span className="text-[22px] tracking-tight">{result}</span>
        </>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Pixel art                                                           */
/* ------------------------------------------------------------------ */

const SHAPES = {
  cursor: ["1000000", "1100000", "1110000", "1111000", "1111100", "1111110", "1111000", "1001100", "0000110"],
  plus: ["0011100", "0011100", "1111111", "1111111", "1111111", "0011100", "0011100"],
  heart: ["0110110", "1111111", "1111111", "1111111", "0111110", "0011100", "0001000"],
  star: ["0001000", "0001000", "0011100", "1111111", "0011100", "0110110", "1100011"],
  bolt: ["0001110", "0011100", "0111000", "1111110", "0001110", "0011100", "0111000", "0100000"],
  smile: ["0111110", "1000001", "1010101", "1000001", "1100011", "1011101", "0111110"],
} as const;

export type PixelName = keyof typeof SHAPES;

export function Pixel({ name, size = 56, className }: { name: PixelName; size?: number; className?: string }) {
  const rows = SHAPES[name];
  const w = rows[0].length;
  const h = rows.length;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={size} height={(size * h) / w} className={className} aria-hidden shapeRendering="crispEdges">
      {rows.flatMap((r, y) => [...r].map((c, x) => (c === "1" ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="currentColor" /> : null)))}
    </svg>
  );
}

/** Pixel shape that drifts with scroll and floats. */
export function FloatingPixel({ name, size, className, speed = 60, delay = 0 }: { name: PixelName; size?: number; className?: string; speed?: number; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-8, 8]);
  return (
    <motion.div ref={ref} aria-hidden className={cn("pointer-events-none absolute", className)} style={{ y, rotate }}>
      <div className="animate-floaty" style={{ animationDelay: `${delay}s` }}>
        <Pixel name={name} size={size} />
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Spinning badge                                                      */
/* ------------------------------------------------------------------ */

export function SpinBadge({ text, size = 132, className, children }: { text: string; size?: number; className?: string; children?: ReactNode }) {
  const id = `badge-${text.replace(/\W/g, "")}`;
  return (
    <div className={cn("relative grid place-items-center", className)} style={{ width: size, height: size }} aria-hidden>
      <svg viewBox="0 0 100 100" className="absolute inset-0 animate-spin-slow">
        <defs>
          <path id={id} d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text className="fill-current font-mono text-[8.6px] uppercase tracking-[0.2em]">
          <textPath href={`#${id}`}>{text}</textPath>
        </text>
      </svg>
      {children}
    </div>
  );
}
