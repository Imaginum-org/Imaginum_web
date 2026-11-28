import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="border-t border-line">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className="border-b border-line">
            <button className="group flex w-full items-center justify-between gap-6 py-7 text-left" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen}>
              <span className="flex items-baseline gap-5">
                <span className="font-mono text-[12px] text-muted">0{i + 1}</span>
                <span className="text-[19px] tracking-tight transition-transform duration-300 group-hover:translate-x-1 sm:text-[22px]">{item.q}</span>
              </span>
              <span className={cn("relative grid size-9 shrink-0 place-items-center rounded-full border border-line transition-colors duration-300", isOpen && "border-transparent bg-white text-cobalt")}>
                <span className="absolute h-px w-3.5 bg-current" />
                <span className={cn("absolute h-3.5 w-px bg-current transition-transform duration-300", isOpen && "rotate-90 opacity-0")} />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-8 pl-10 text-[16.5px] leading-relaxed text-muted">{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
