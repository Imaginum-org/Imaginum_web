import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { finishIntro } from "@/lib/intro";
import { smooth } from "@/lib/smooth";
import { IM_MASK } from "../Pixel";

const SEGMENTS = 16;
const MIN_MS = 1500;

/** Deterministic jitter so the build order looks hand-placed, not random each load. */
const jitter = (i: number) => {
  const s = Math.sin(i * 78.233) * 43758.5453;
  return s - Math.floor(s);
};

/**
 * First-load intro: the pixel iM mark builds itself tile by tile while a
 * segmented bar fills, then the whole panel lifts away to reveal the page.
 */
export default function Loader() {
  const [pct, setPct] = useState(0);
  // The cover is a grid of big pixels; on exit they shrink away in a wave
  const [grid] = useState(() => {
    const W = window.innerWidth;
    const H = window.innerHeight;
    const size = Math.ceil(Math.max(W, H) / 13);
    return { size, cols: Math.ceil(W / size), rows: Math.ceil(H / size) };
  });

  useEffect(() => {
    // The static cover from index.html hands over to this loader
    document.getElementById("boot")?.remove();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finishIntro();
      return;
    }
    document.documentElement.style.overflow = "hidden";
    const raf = requestAnimationFrame(() => smooth.stop());

    const start = performance.now();
    let frame = 0;
    const tick = () => {
      const t = Math.min(1, (performance.now() - start) / MIN_MS);
      // Ease out so the last few percent settle rather than snap
      setPct(Math.round((1 - Math.pow(1 - t, 2.2)) * 100));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    // Wait for the minimum time and the fonts, whichever is later (capped)
    const fonts = Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => setTimeout(r, 2500))]);
    const min = new Promise((r) => setTimeout(r, MIN_MS + 220));
    let alive = true;
    Promise.all([fonts, min]).then(() => alive && finishIntro());

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      cancelAnimationFrame(frame);
      document.documentElement.style.overflow = "";
      smooth.start();
    };
  }, []);

  const w = IM_MASK[0].length;
  const h = IM_MASK.length;
  const tiles: { x: number; y: number; c: string; d: number }[] = [];
  IM_MASK.forEach((row, y) =>
    [...row].forEach((c, x) => {
      if (c === "X" || c === "o") tiles.push({ x, y, c, d: (x + y) * 0.026 + jitter(x * 31 + y) * 0.12 });
    }),
  );
  const lit = Math.round((pct / 100) * SEGMENTS);

  return (
    <motion.div
      role="status"
      aria-label="Loading Imaginum"
      className="fixed inset-0 z-[200] overflow-hidden"
      exit={{ opacity: 1 }}
      transition={{ duration: 1.1 }}
    >
      {/* Pixel cover */}
      {Array.from({ length: grid.cols * grid.rows }, (_, k) => {
        const col = k % grid.cols;
        const row = Math.floor(k / grid.cols);
        const delay = (col * 0.6 + (grid.rows - 1 - row) * 0.45) * 0.042 + jitter(k) * 0.07;
        return (
          <motion.span
            key={k}
            className="absolute block bg-cobalt will-change-transform"
            style={{ left: col * grid.size, top: row * grid.size, width: grid.size + 1, height: grid.size + 1 }}
            exit={{ scale: 0 }}
            transition={{ duration: 0.42, delay: 0.18 + delay, ease: [0.55, 0, 0.75, 0.2] }}
          />
        );
      })}

      {/* Dots + glow sit on the cover and fade as it breaks up */}
      <motion.div
        aria-hidden
        className="dot-grid absolute inset-0 dot-grid-white"
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
      >
        <div className="absolute left-1/2 top-1/2 size-[900px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(58,85,255,0.45),transparent)]" />
      </motion.div>

      <div className="absolute inset-0 grid place-items-center">

      <motion.div className="relative flex flex-col items-center" exit={{ opacity: 0, scale: 0.92 }} transition={{ duration: 0.25, ease: [0.4, 0, 1, 1] }}>
        <svg viewBox={`0 0 ${w} ${h}`} width={w * 7} height={h * 7} className="overflow-visible text-white" aria-hidden>
          {tiles.map(({ x, y, c, d }) => (
            <motion.rect
              key={`${x}-${y}`}
              x={x + 0.04}
              y={y + 0.04}
              width={0.92}
              height={0.92}
              fill="currentColor"
              initial={{ opacity: 0, y: -1.2 }}
              animate={{ opacity: c === "o" ? 0.45 : 1, y: 0 }}
              transition={{ duration: 0.28, delay: 0.1 + d, ease: [0.22, 1, 0.36, 1] }}
            />
          ))}
        </svg>

        {/* Segmented progress bar */}
        <div className="mt-12 flex gap-[3px]" aria-hidden>
          {Array.from({ length: SEGMENTS }, (_, i) => (
            <span key={i} className={i < lit ? "h-2.5 w-3 bg-white" : "h-2.5 w-3 bg-white/15"} />
          ))}
        </div>
        <div className="mt-4 flex w-full justify-between font-pixel text-[11px] font-bold uppercase tracking-[0.06em] text-white/70">
          <span>
            Loading<span className="animate-blink">_</span>
          </span>
          <span className="tabular-nums text-white">{String(pct).padStart(3, "0")}%</span>
        </div>
      </motion.div>
      </div>
    </motion.div>
  );
}
