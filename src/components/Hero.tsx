import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { EASE } from "./ui/motion";
import { useIntroDone } from "@/lib/intro";
import { Button } from "./ui/primitives";
import { PixelSnow, SantaHatArt, useFestive } from "./Festive";

export default function Hero() {
  // Everything waits for the pixel loader, then plays in.
  const ready = useIntroDone();
  const festive = useFestive();
  // The vertical wordmark slides out and fades over the first scroll
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 320], [1, 0]);
  const x = useTransform(scrollY, [0, 320], ["50%", "85%"]);

  return (
    <section data-tone="cobalt" data-anim className="dot-grid relative flex min-h-[100svh] flex-col overflow-hidden">
      {/* Soft light blooms */}
      <div aria-hidden className="pointer-events-none absolute -right-56 -top-10 size-[900px] bg-[radial-gradient(closest-side,rgba(58,85,255,0.42),transparent)]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-64 left-[15%] size-[820px] bg-[radial-gradient(closest-side,rgba(111,134,255,0.26),transparent)]" />

      {/* December: pixel snow */}
      <PixelSnow count={46} />

      {/* Hairline with the rounded corner: draws itself in from the left on load */}
      <HeroLine />

      {/* IMAGINUM, vertical, half past the right edge */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 hidden items-center md:flex">
        <motion.div style={{ x, opacity }} className="will-change-transform">
          <motion.span
            initial={{ y: 60, opacity: 0 }}
            animate={ready ? { y: 0, opacity: 1 } : undefined}
            transition={{ duration: 1.2, delay: 0.4, ease: EASE }}
            className="block font-pixel font-bold uppercase leading-none text-white/90 [writing-mode:vertical-rl]"
            style={{ fontSize: "clamp(5rem, 13.5svh, 9.5rem)" }}
          >
            Imaginum
          </motion.span>
        </motion.div>
      </div>

      <div className="container-x relative z-[2] flex flex-1 flex-col pt-36 md:pt-0">
        <div className="relative grid flex-1 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
            className="flex flex-col justify-center md:col-span-2 md:h-[54svh] md:pt-24"
          >
            {festive && (
              <span className="mb-6 inline-flex w-fit items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.08] py-1.5 pl-2.5 pr-3.5 font-mono text-[11px] uppercase tracking-[0.14em] text-white/90 backdrop-blur">
                <SantaHatArt tile={2.2} className="-mt-0.5 -rotate-12" />
                Happy holidays from Imaginum
              </span>
            )}
            <p className="max-w-[360px] text-[17px] leading-[1.45] text-white/95">
              We're a product studio that takes ideas from first call to launched product, and we prove it by running our own, like Unideals and iFlow.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button to="/contact" variant="light" size="lg" arrow legend="↵" className="w-full sm:w-[214px]">Start a project</Button>
              <Button to="/work" variant="outline" size="lg" arrow className="w-full sm:w-[214px]">See our work</Button>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : undefined}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-14 font-mono text-[12.5px] uppercase leading-[1.7] tracking-[0.14em] text-white/90 lg:absolute lg:left-[56%] lg:top-[44svh] lg:mt-0"
          >
            We build for founders
            <br />
            and for ourselves +
          </motion.p>
        </div>

        <h1 className="flex flex-wrap items-end gap-x-[2.5vw] gap-y-2 pb-12 pt-16 md:pb-20 md:pt-0" aria-label="Ideas, shipped.">
          {[
            { t: "Ideas", cls: "font-pixel text-[clamp(4.25rem,10vw,9rem)] font-bold uppercase leading-[0.78]", d: 0.2 },
            { t: "Shipped.", cls: "text-[clamp(3.5rem,9.5vw,8.5rem)] font-normal leading-[0.82] tracking-[-0.035em]", d: 0.32 },
          ].map((w) => (
            <span key={w.t} className="overflow-hidden pb-[0.06em]" aria-hidden>
              <motion.span className={`block ${w.cls}`} initial={{ y: "105%" }} animate={ready ? { y: "0%" } : undefined} transition={{ duration: 1.1, delay: w.d, ease: EASE }}>
                {w.t}
              </motion.span>
            </span>
          ))}
        </h1>
      </div>
    </section>
  );
}

/**
 * The hairline from the design: it starts at the left edge, runs right,
 * turns through the rounded corner and climbs to the top, drawn like a pen.
 */
function HeroLine() {
  const ready = useIntroDone();
  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setBox({ w: el.offsetWidth, h: el.offsetHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const r = 110;
  const d = box ? `M 0 ${box.h - 0.5} H ${box.w - r - 0.5} A ${r} ${r} 0 0 0 ${box.w - 0.5} ${box.h - r - 0.5} V 0` : "";

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute left-0 top-0 hidden h-[54%] w-[51%] lg:block">
      {box && (
        <svg width={box.w} height={box.h} className="absolute inset-0 overflow-visible">
          <motion.path
            d={d}
            fill="none"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth={1}
            initial={{ pathLength: 0 }}
            animate={ready ? { pathLength: 1 } : undefined}
            transition={{ duration: 2, ease: [0.65, 0, 0.35, 1], delay: 0.55 }}
          />
        </svg>
      )}
      {/* A pixel "pen tip" rides the line while it draws, then fades */}
      {box && (
        <motion.span
          className="absolute left-0 top-0 block size-[6px] bg-white shadow-[0_0_12px_rgba(255,255,255,0.9)]"
          style={{ offsetPath: `path("${d}")`, offsetRotate: "0deg" } as CSSProperties}
          initial={{ offsetDistance: "0%", opacity: 0 }}
          animate={ready ? { offsetDistance: "100%", opacity: [1, 1, 0] } : undefined}
          transition={{ duration: 2, ease: [0.65, 0, 0.35, 1], delay: 0.55, opacity: { duration: 2.5, delay: 0.55, times: [0, 0.8, 1] } }}
        />
      )}
    </div>
  );
}
