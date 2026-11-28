import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { PROCESS } from "@/data/services";
import { Reveal } from "./ui/motion";
import { Section, SectionHead } from "./ui/primitives";
import { ICONS, PixelArt } from "./Pixel";

/** Deep-navy section: four steps joined by a line that fills as you scroll. */
export default function Process({ index, lift }: { index?: string; lift?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 60%"] });
  const scaleX = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <Section id="process" tone="deep" lift={lift} grid>
      <SectionHead index={index} label="How we work" title="From first call to *launch.*" intro="A simple, transparent process. You always know what's happening and what's next." />
      <div ref={ref} className="relative">
        <div className="absolute left-0 right-0 top-[27px] hidden h-px bg-white/10 lg:block" />
        <motion.div className="absolute left-0 right-0 top-[27px] hidden h-px origin-left bg-accent lg:block" style={{ scaleX }} />
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {PROCESS.map((p, i) => (
            <Reveal key={p.step} delay={i * 0.1}>
              <div className="group">
                <span className="key key-white relative grid size-14 place-items-center text-cobalt">
                  <PixelArt mask={ICONS[p.icon]} tile={p.icon === "browser" || p.icon === "rocket" ? 2.4 : 2.8} variant="solid" />
                </span>
                <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">{p.step} · {p.time}</p>
                <h3 className="mt-3 text-[26px] tracking-tight">{p.title}</h3>
                <p className="mt-3 max-w-xs text-[15.5px] leading-relaxed text-muted">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
