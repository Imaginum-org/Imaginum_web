import { motion } from "framer-motion";
import { EASE } from "./ui/motion";
import { ArrowLink, Button } from "./ui/primitives";
import { LOGO_MASK, PixelArt } from "./Pixel";

export default function Hero() {
  return (
    <section data-tone="cobalt" className="dot-grid relative flex min-h-[100svh] flex-col overflow-hidden">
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

      {/* The Imaginum mark, built from pixels, on the right */}
      <div aria-hidden className="pointer-events-none absolute right-[6%] top-[15%] hidden text-white md:block">
        <div className="animate-floaty [animation-duration:10s]">
          <PixelArt mask={LOGO_MASK} tile={11} className="h-auto w-[min(30vw,380px)]" />
        </div>
      </div>

      <div className="container-x relative z-[2] flex flex-1 flex-col pt-36 md:pt-0">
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
              <Button to="/contact" variant="light" size="lg" arrow>Start a project</Button>
              <ArrowLink to="/work">See our work</ArrowLink>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-14 font-mono text-[12.5px] uppercase leading-[1.7] tracking-[0.14em] text-white/90 md:absolute md:left-[56%] md:top-[62svh] md:mt-0"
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
