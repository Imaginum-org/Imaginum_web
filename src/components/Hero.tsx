import type { MouseEvent } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { EASE, Magnetic } from "./ui/motion";
import { ArrowLink, Button } from "./ui/primitives";
import { FloatingKeys, Pixel, SpinBadge, type FloatKey } from "./Decor";

const KEYS: FloatKey[] = [
  { label: "⌘", x: 58, y: 17, size: 78, rotate: -9, tone: "white", hideOnMobile: true },
  { label: "I", x: 69.5, y: 11, size: 62, rotate: 7, tone: "glass", hideOnMobile: true },
  { label: "D", x: 79, y: 21, size: 72, rotate: -4, tone: "white", hideOnMobile: true },
  { label: "E", x: 89, y: 12, size: 56, rotate: 11, tone: "glass", hideOnMobile: true },
  { label: "A", x: 65, y: 31, size: 58, rotate: 13, tone: "navy", hideOnMobile: true },
  { label: "S", x: 90, y: 30, size: 64, rotate: -12, tone: "white", hideOnMobile: true },
  { label: "Enter ↵", x: 74, y: 35, size: 64, wide: 2.1, rotate: -3, tone: "white", hideOnMobile: true },
];

const MOBILE_KEYS: FloatKey[] = [
  { label: "⌘", x: 62, y: 0, size: 52, rotate: -9, tone: "white", depth: 8 },
  { label: "↵", x: 80, y: 18, size: 46, rotate: 10, tone: "glass", depth: 8 },
];

export default function Hero() {
  const mx = useSpring(useMotionValue(-999), { stiffness: 120, damping: 24 });
  const my = useSpring(useMotionValue(-999), { stiffness: 120, damping: 24 });
  const glow = useMotionTemplate`radial-gradient(560px circle at ${mx}px ${my}px, rgba(140,160,255,0.3), transparent 65%)`;

  function move(e: MouseEvent<HTMLElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  }

  return (
    <section data-tone="cobalt" onMouseMove={move} className="dot-grid relative flex min-h-[100svh] flex-col overflow-hidden">
      <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: glow }} />
      {/* Soft light blooms */}
      <div aria-hidden className="pointer-events-none absolute -right-40 top-10 size-[620px] rounded-full bg-[#3a55ff] opacity-40 blur-[140px]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 left-1/4 size-[520px] rounded-full bg-[#6f86ff] opacity-25 blur-[140px]" />

      {/* Hairline panel with the rounded corner, from the design */}
      <motion.div
        aria-hidden
        initial={{ clipPath: "inset(0 100% 100% 0)" }}
        animate={{ clipPath: "inset(0 0% 0% 0)" }}
        transition={{ duration: 1.4, ease: EASE, delay: 0.1 }}
        className="pointer-events-none absolute left-0 top-0 hidden h-[54%] w-[51%] rounded-br-[110px] border-b border-r border-white/20 md:block"
      />
      {/* Badge sitting on the panel's corner */}
      <div className="absolute left-[51%] top-[54%] z-[2] hidden -translate-x-[78%] -translate-y-[78%] md:block">
        <motion.div initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.1, duration: 0.8, ease: EASE }}>
        <SpinBadge text="Ideas • Shipped • Since year two • " size={128} className="rounded-full bg-cobalt text-white">
          <Pixel name="bolt" size={26} className="text-white" />
        </SpinBadge>
        </motion.div>
      </div>

      <FloatingKeys keys={KEYS} className="inset-0 z-[1]" />

      <div className="container-x relative z-[2] flex flex-1 flex-col pt-32 md:pt-0">
        <div className="relative grid flex-1 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
            className="flex flex-col justify-center md:h-[54svh] md:pt-24"
          >
            <p className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-white/90 backdrop-blur">
              <span className="relative flex size-1.5">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-300" />
                <span className="relative size-1.5 rounded-full bg-emerald-300" />
              </span>
              Taking on founding clients
            </p>
            <p className="max-w-[360px] text-[17px] leading-[1.45] text-white/95">
              We're a product studio that takes ideas from first call to launched product, and we prove it by running our own, like Unideals and iFlow.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Magnetic>
                <Button to="/contact" variant="light" size="lg" arrow legend="↵">Start a project</Button>
              </Magnetic>
              <ArrowLink to="/work">See our work</ArrowLink>
            </div>
          </motion.div>

          <div className="relative mt-14 md:mt-0">
            <FloatingKeys keys={MOBILE_KEYS} className="inset-0 md:hidden" />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="font-mono text-[12.5px] uppercase leading-[1.7] tracking-[0.14em] text-white/90 md:absolute md:left-[50%] md:top-[60svh]"
            >
              We build for founders
              <br />
              and for ourselves +
            </motion.p>
          </div>
        </div>

        <h1 className="flex flex-wrap items-end gap-x-[2.5vw] gap-y-2 pb-12 pt-16 md:pb-20 md:pt-0" aria-label="Ideas, shipped.">
          {[
            { t: "Ideas", cls: "font-pixel text-[clamp(4.25rem,10vw,9rem)] font-bold uppercase leading-[0.78]", d: 0.2 },
            { t: "Shipped.", cls: "text-[clamp(3.5rem,9.5vw,8.5rem)] font-normal leading-[0.82] tracking-[-0.035em]", d: 0.32 },
          ].map((w) => (
            <span key={w.t} className="overflow-hidden pb-[0.06em]" aria-hidden>
              <motion.span className={`block ${w.cls}`} initial={{ y: "105%" }} animate={{ y: "0%" }} transition={{ duration: 1.1, delay: w.d, ease: EASE }}>
                {w.t}
              </motion.span>
            </span>
          ))}
        </h1>
      </div>
    </section>
  );
}
