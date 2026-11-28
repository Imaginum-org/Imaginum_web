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

  useEffect(() => {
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
      data-tone="cobalt"
      role="status"
      aria-label="Loading Imaginum"
      className="dot-grid fixed inset-0 z-[200] grid place-items-center overflow-hidden"
      exit={{ y: "-100%", borderBottomLeftRadius: 80, borderBottomRightRadius: 80 }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 size-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3a55ff] opacity-40 blur-[140px]" />

      <motion.div className="relative flex flex-col items-center" exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.4, ease: [0.4, 0, 1, 1] }}>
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
    </motion.div>
  );
}
