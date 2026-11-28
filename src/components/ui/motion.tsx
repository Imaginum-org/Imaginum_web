import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from "react";
import { animate, motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Fade + rise when scrolled into view. */
export function Reveal({ children, delay = 0, className, y = 28 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Headline that slides up word by word.
 * Words wrapped in *asterisks* render in the pixel font (accent).
 */
export function Words({ text, className, delay = 0, as = "h2" }: { text: string; className?: string; delay?: number; as?: "h1" | "h2" | "p" }) {
  const Tag = motion[as];
  const words = text.split(" ");
  return (
    <Tag
      className={cn("flex flex-wrap gap-x-[0.24em]", className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
      transition={{ staggerChildren: 0.05, delayChildren: delay }}
      aria-label={text.replace(/\*/g, "")}
    >
      {words.map((w, i) => {
        const pixel = w.startsWith("*") && w.endsWith("*");
        return (
          <span key={i} className="inline-block overflow-hidden pb-[0.08em]" aria-hidden>
            <motion.span
              className={cn("inline-block", pixel && "font-pixel font-bold uppercase text-accent")}
              variants={{ hidden: { y: "110%" }, show: { y: "0%", transition: { duration: 0.8, ease: EASE } } }}
            >
              {pixel ? w.slice(1, -1) : w}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}

/** Pulls its child slightly toward the cursor. */
export function Magnetic({ children, strength = 0.3, className }: { children: ReactNode; strength?: number; className?: string }) {
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  function move(e: MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * strength);
    y.set((e.clientY - r.top - r.height / 2) * strength);
  }
  return (
    <motion.div className={cn("inline-block", className)} style={{ x, y }} onMouseMove={move} onMouseLeave={() => (x.set(0), y.set(0))}>
      {children}
    </motion.div>
  );
}

/** Counts up from 0 when visible. */
export function Counter({ to, suffix = "", className }: { to: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.4, ease: EASE, onUpdate: (v) => setVal(Math.round(v)) });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref} className={className}>
      {String(val).padStart(2, "0")}
      {suffix && <span className="ml-1 text-[0.4em] align-top">{suffix}</span>}
    </span>
  );
}

/** Soft radial glow that follows the cursor inside the element. */
export function Spotlight({ children, className, color = "rgba(255,255,255,0.12)" }: { children: ReactNode; className?: string; color?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  function move(e: MouseEvent<HTMLDivElement>) {
    const r = ref.current!.getBoundingClientRect();
    ref.current!.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current!.style.setProperty("--my", `${e.clientY - r.top}px`);
  }
  return (
    <div ref={ref} onMouseMove={move} className={cn("group/spot relative overflow-hidden", className)}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{ background: `radial-gradient(420px circle at var(--mx) var(--my), ${color}, transparent 60%)` }}
      />
      {children}
    </div>
  );
}
