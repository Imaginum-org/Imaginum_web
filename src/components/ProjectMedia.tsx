import { useState, type MouseEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

/**
 * Brand backdrop with the product floating in a browser window.
 * A "View project" bubble follows the cursor on hover.
 */
export default function ProjectMedia({ project, className, bubble = "View project" }: { project: Project; className?: string; bubble?: string | null }) {
  const [hover, setHover] = useState(false);
  const x = useSpring(useMotionValue(0), { stiffness: 350, damping: 30 });
  const y = useSpring(useMotionValue(0), { stiffness: 350, damping: 30 });

  // Subtle 3D tilt toward the cursor
  const rx = useSpring(useMotionValue(0), { stiffness: 150, damping: 20 });
  const ry = useSpring(useMotionValue(0), { stiffness: 150, damping: 20 });

  function move(e: MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
    if (bubble) {
      ry.set(((e.clientX - r.left) / r.width - 0.5) * 5);
      rx.set(-((e.clientY - r.top) / r.height - 0.5) * 5);
    }
  }

  return (
    <motion.div
      onMouseMove={move}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => {
        setHover(false);
        rx.set(0);
        ry.set(0);
      }}
      className={cn("group/media relative isolate overflow-hidden rounded-[22px]", bubble && "cursor-none", className)}
      style={{ background: project.backdrop, rotateX: rx, rotateY: ry, transformPerspective: 1400 }}
    >
      {project.image ? <BrowserShot project={project} /> : project.visual === "glyph" ? <GlyphVisual /> : <IflowVisual />}

      {bubble && (
        <AnimatePresence>
          {hover && (
            <motion.div
              className="pointer-events-none absolute left-0 top-0 z-20 hidden md:block"
              style={{ x, y }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <span className="block -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-white px-4 py-2.5 text-[13px] font-medium text-ink shadow-xl">
                {bubble} →
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </motion.div>
  );
}

function BrowserShot({ project }: { project: Project }) {
  const host = project.url?.replace(/^https?:\/\//, "");
  return (
    <div className="absolute inset-x-[7%] bottom-0 top-[11%] overflow-hidden rounded-t-xl bg-white shadow-[0_30px_80px_-20px_rgba(0,0,0,0.5)] transition-transform duration-700 ease-out group-hover/media:-translate-y-2 group-hover/media:scale-[1.015]">
      <div className="flex h-7 items-center gap-1.5 border-b border-black/5 bg-[#f3f3f5] px-3 sm:h-8">
        <span className="size-2 rounded-full bg-[#ff5f57]" />
        <span className="size-2 rounded-full bg-[#febc2e]" />
        <span className="size-2 rounded-full bg-[#28c840]" />
        {host && <span className="mx-auto rounded-md bg-white px-3 py-0.5 font-mono text-[10px] text-black/50">{host}</span>}
      </div>
      <img src={project.image} alt={`${project.name} website`} loading="lazy" className="w-full object-cover object-top" />
    </div>
  );
}

function GlyphVisual() {
  return (
    <div className="dot-grid absolute inset-0 grid place-items-center" style={{ ["--dot" as string]: "rgba(255,255,255,0.09)" }}>
      <div className="text-center text-white">
        <p className="font-pixel text-[clamp(3rem,9vw,6.5rem)] font-bold uppercase leading-none transition-[letter-spacing] duration-700 ease-out group-hover/media:tracking-[0.08em]">
          Glyph
        </p>
        <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
          Coming soon<span className="animate-blink">_</span>
        </p>
      </div>
    </div>
  );
}

/** iFlow brand panel: charcoal and amber, the product's own colors. */
function IflowVisual() {
  const chips = [
    { t: "Checkout page", s: "Approved", c: "text-emerald-300", pos: "left-[8%] top-[16%]", d: "group-hover/media:-translate-y-2" },
    { t: "Onboarding flow", s: "In review", c: "text-amber-300", pos: "right-[7%] top-[30%]", d: "group-hover/media:translate-y-2" },
    { t: "Wiki · Release notes", s: "Updated", c: "text-sky-300", pos: "left-[14%] bottom-[14%]", d: "group-hover/media:-translate-x-2" },
  ];
  return (
    <div className="absolute inset-0 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,rgba(234,179,8,0.22),transparent_55%)]" />
      <div className="absolute inset-0 grid place-items-center">
        <div className="text-center">
          <svg viewBox="0 0 40 60" className="mx-auto h-16 w-auto sm:h-20" fill="none" stroke="#eab308" strokeWidth="2.2" strokeLinejoin="round">
            <path d="M8 4h22v18L14 31l16 9v16H6" />
          </svg>
          <p className="mt-4 text-[clamp(2rem,5vw,3.5rem)] font-medium tracking-tight">iFlow</p>
        </div>
      </div>
      {chips.map((c) => (
        <div
          key={c.t}
          className={cn(
            "absolute hidden rounded-xl border border-white/10 bg-white/[0.06] px-3.5 py-2.5 backdrop-blur transition-transform duration-700 ease-out sm:block",
            c.pos,
            c.d,
          )}
        >
          <p className="text-[12px] text-white/90">{c.t}</p>
          <p className={cn("mt-0.5 font-mono text-[10px] uppercase tracking-wider", c.c)}>● {c.s}</p>
        </div>
      ))}
    </div>
  );
}
