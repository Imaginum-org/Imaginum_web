import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { TEAM } from "@/data/team";
import { EASE } from "./ui/motion";
import { ArrowLink, Button } from "./ui/primitives";

export default function Hero() {
  // The vertical wordmark slides out and fades over the first scroll
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 320], [1, 0]);
  const x = useTransform(scrollY, [0, 320], ["50%", "85%"]);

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

      {/* IMAGINUM, vertical, half past the right edge */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 hidden items-center md:flex">
        <motion.div style={{ x, opacity }}>
          <motion.span
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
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
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
            className="flex flex-col justify-center md:h-[54svh] md:pt-24"
          >
            <FoundersPill />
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
            className="mt-14 font-mono text-[12.5px] uppercase leading-[1.7] tracking-[0.14em] text-white/90 md:absolute md:left-[56%] md:top-[44svh] md:mt-0"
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

/** Availability pill: the four founders, status, and a link to book. */
function FoundersPill() {
  return (
    <Link
      to="/contact#book"
      className="group mb-7 inline-flex w-fit items-center gap-3 rounded-full border border-white/20 bg-white/[0.08] py-1.5 pl-1.5 pr-2 shadow-[0_8px_30px_-12px_rgba(3,8,69,0.6)] backdrop-blur-md transition-colors duration-300 hover:bg-white/[0.14]"
    >
      <span className="flex -space-x-2">
        {TEAM.map((m) => (
          <span key={m.slug} className="block size-7 overflow-hidden rounded-full bg-cobalt-soft ring-2 ring-cobalt">
            <img src={m.image} alt="" className="h-full w-full origin-[50%_28%] scale-[2.1] object-cover object-top" />
          </span>
        ))}
      </span>
      <span className="flex items-center gap-2 text-[13px]">
        <span className="relative flex size-1.5">
          <span className="absolute inset-0 animate-ping rounded-full bg-emerald-300" />
          <span className="relative size-1.5 rounded-full bg-emerald-300" />
        </span>
        <span className="font-medium text-white">Founding client slots open</span>
        <span className="hidden text-white/60 sm:inline">· work with the founders</span>
      </span>
      <span className="grid size-6 place-items-center rounded-full bg-white text-cobalt transition-transform duration-300 group-hover:translate-x-0.5">
        <ArrowRight className="size-3.5" />
      </span>
    </Link>
  );
}
