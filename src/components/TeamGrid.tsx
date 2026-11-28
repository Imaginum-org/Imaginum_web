import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Plus, X } from "lucide-react";
import { TEAM, type Member } from "@/data/team";
import { smooth } from "@/lib/smooth";
import { Reveal } from "./ui/motion";

export default function TeamGrid() {
  const [active, setActive] = useState<Member | null>(null);

  useEffect(() => {
    if (!active) return;
    smooth.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => {
      smooth.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  return (
    <>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {TEAM.map((m, i) => (
          <Reveal key={m.slug} delay={i * 0.08}>
            <button
              onClick={() => setActive(m)}
              className="group block w-full rounded-[26px] bg-white p-2.5 text-left shadow-[0_24px_60px_-32px_rgba(10,26,156,0.45)] ring-1 ring-cobalt/[0.07] transition-transform duration-500 ease-out hover:-translate-y-1"
              aria-label={`About ${m.name}`}
            >
              <div className="relative aspect-[4/4.4] overflow-hidden rounded-[19px] bg-cobalt-soft">
                <div className="absolute inset-0 bg-cobalt opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                <img
                  src={m.image}
                  alt={m.name}
                  loading="lazy"
                  className="absolute inset-x-0 bottom-0 mx-auto h-[90%] w-auto object-contain grayscale transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:grayscale-0"
                />
              </div>
              <div className="flex items-center justify-between gap-3 px-3 pb-2 pt-4">
                <div>
                  <p className="text-[19px] font-medium tracking-tight">{m.name}</p>
                  <p className="mt-0.5 text-[13.5px] text-muted">{m.role}</p>
                </div>
                <span className="key key-white grid size-9 shrink-0 place-items-center !rounded-lg text-cobalt">
                  <Plus className="size-4 transition-transform duration-500 group-hover:rotate-90" strokeWidth={2} />
                </span>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>{active && <Drawer member={active} onClose={() => setActive(null)} />}</AnimatePresence>
    </>
  );
}

function Drawer({ member, onClose }: { member: Member; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label={member.name}>
      <motion.div className="absolute inset-0 bg-cobalt-deep/50 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.aside
        data-tone="light"
        data-lenis-prevent
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="absolute right-0 top-0 h-full w-full max-w-[540px] overflow-y-auto"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-paper/90 px-6 py-5 backdrop-blur">
          <p className="eyebrow">The team</p>
          <button onClick={onClose} className="key key-blue grid size-10 place-items-center !rounded-full" aria-label="Close" autoFocus>
            <X className="size-4" />
          </button>
        </div>

        <div className="p-6">
          <div className="relative aspect-[5/4] overflow-hidden rounded-[22px] bg-cobalt">
            <img src={member.image} alt={member.name} className="absolute inset-x-0 bottom-0 mx-auto h-[94%] w-auto object-contain" />
          </div>

          <h3 className="mt-8 text-[36px] font-medium leading-none tracking-tight">{member.name}</h3>
          <p className="mt-3 font-mono text-[12px] uppercase tracking-[0.14em] text-accent">{member.role}</p>
          <p className="mt-6 text-[17px] leading-relaxed text-muted">{member.bio}</p>

          <p className="eyebrow mb-4 mt-10">Focus</p>
          <div className="flex flex-wrap gap-2">
            {member.focus.map((f) => (
              <span key={f} className="rounded-full bg-white px-4 py-2 text-[14px] shadow-[0_1px_0_rgba(0,0,0,0.04)]">{f}</span>
            ))}
          </div>

          <p className="eyebrow mb-2 mt-10">Find {member.name.split(" ")[0]} on</p>
          <div className="border-t border-line">
            {member.links.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between border-b border-line py-5 text-[17px]">
                {l.label}
                <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.6} />
              </a>
            ))}
          </div>
        </div>
      </motion.aside>
    </div>
  );
}
