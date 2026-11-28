import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { PROCESS } from "@/data/services";
import { cn } from "@/lib/utils";
import { Reveal } from "./ui/motion";
import { Section, SectionHead } from "./ui/primitives";
import { ICONS, PixelArt } from "./Pixel";

const STEP_MS = 3600;

/**
 * Live stepper: a pixel marker travels along the track and the active step
 * lights up as a white card with a timer bar. Advances by itself once in view;
 * clicking a step jumps to it.
 */
export default function Process({ index, lift }: { index?: string; lift?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-120px" });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!inView || paused) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % PROCESS.length), STEP_MS);
    return () => clearTimeout(id);
  }, [active, inView, paused]);

  // On phones the cards are a swipe row: keep the active card in view,
  // unless the visitor has started swiping themselves.
  const row = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  useEffect(() => {
    const el = row.current;
    if (!el || touched.current || el.scrollWidth <= el.clientWidth || !inView) return;
    const card = el.children[active] as HTMLElement | undefined;
    if (card) el.scrollTo({ left: card.offsetLeft - 16, behavior: "smooth" });
  }, [active, inView]);

  const pos = (i: number) => `${((i + 0.5) / PROCESS.length) * 100}%`;

  return (
    <Section id="process" tone="deep" lift={lift} grid>
      <SectionHead index={index} label="How we work" title="From first call to *launch.*" intro="A simple, transparent process. You always know what's happening and what's next." />

      <div ref={ref} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        {/* Track with travelling pixel marker */}
        <div className="relative mb-8 hidden h-6 lg:block" aria-hidden>
          <div className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-white/10" />
          <motion.div
            className="absolute left-0 top-1/2 h-[2px] -translate-y-1/2 bg-gradient-to-r from-cobalt-sky/40 to-cobalt-sky"
            animate={{ width: pos(active) }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />
          {PROCESS.map((p, i) => (
            <span
              key={p.step}
              className={cn("absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 transition-colors duration-500", i <= active ? "bg-cobalt-sky" : "bg-white/20")}
              style={{ left: pos(i) }}
            />
          ))}
          <motion.span
            className="absolute top-1/2 -ml-[11px] -mt-[11px] grid size-[22px] place-items-center bg-white shadow-[0_0_24px_rgba(159,176,255,0.9)]"
            animate={{ left: pos(active) }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="size-2 bg-cobalt" />
          </motion.span>
        </div>

        <div ref={row} className="swipe-row relative grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4" onTouchStart={() => (touched.current = true)}>
          {PROCESS.map((p, i) => {
            const on = i === active;
            const done = i < active;
            return (
              <Reveal key={p.step} delay={i * 0.08} className="h-full">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  data-tone={on ? "light" : undefined}
                  className={cn(
                    "relative flex h-full w-full flex-col overflow-hidden rounded-[24px] p-6 text-left transition-[box-shadow,transform] duration-500",
                    on
                      ? "-translate-y-1 bg-white shadow-[0_30px_60px_-25px_rgba(159,176,255,0.55)]"
                      : "border border-white/[0.12] bg-white/[0.04] hover:bg-white/[0.07]",
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className={cn("key grid size-12 place-items-center", on ? "key-blue" : "key-white text-cobalt")}>
                      <PixelArt mask={ICONS[p.icon]} tile={p.icon === "browser" || p.icon === "rocket" ? 2.2 : 2.5} variant="solid" />
                    </span>
                    <span className={cn("font-mono text-[11px] uppercase tracking-[0.14em]", on ? "text-cobalt" : done ? "text-cobalt-sky" : "text-white/50")}>
                      {done ? "✓ Done" : p.time}
                    </span>
                  </div>
                  <p className={cn("mt-8 font-mono text-[12px]", on ? "text-ink/50" : "text-white/45")}>Step {p.step}</p>
                  <h3 className={cn("mt-1.5 text-[24px] tracking-tight", on ? "text-ink" : "text-white")}>{p.title}</h3>
                  <p className={cn("mt-3 text-[15px] leading-relaxed", on ? "text-ink/70" : "text-white/60")}>{p.body}</p>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
                    {p.tags.map((t) => (
                      <span key={t} className={cn("rounded-full px-2.5 py-1 font-mono text-[10.5px]", on ? "bg-cobalt-soft text-cobalt" : "bg-white/[0.07] text-white/60")}>
                        {t}
                      </span>
                    ))}
                  </div>
                  {/* Timer bar for the active step */}
                  {on && !paused && (
                    <motion.span
                      key={active}
                      className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-cobalt"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: STEP_MS / 1000, ease: "linear" }}
                    />
                  )}
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
