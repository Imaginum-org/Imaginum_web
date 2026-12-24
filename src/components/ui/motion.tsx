import { Fragment, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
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
  // *wrapped* words (one or several) render in the pixel accent
  let inPixel = false;
  const words = text.split(" ").map((raw) => {
    const opens = raw.startsWith("*");
    const closes = raw.endsWith("*") && (raw.length > 1 || inPixel);
    const pixel = inPixel || opens;
    if (opens) inPixel = true;
    if (closes) inPixel = false;
    return { w: raw.replace(/\*/g, ""), pixel };
  });
  return (
    <Tag
      className={cn("flex flex-wrap gap-x-[0.24em]", className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
      transition={{ staggerChildren: 0.05, delayChildren: delay }}
      aria-label={text.replace(/\*/g, "")}
    >
      {words.map(({ w, pixel }, i) => {
        return (
          <Fragment key={i}>
            {/* The flex gap spaces the words on screen; this space is for crawlers and copy-paste */}
            {i > 0 && " "}
            <span className="inline-block overflow-hidden pb-[0.08em]" aria-hidden>
              <motion.span
                className={cn("inline-block", pixel && "font-pixel font-bold uppercase text-accent")}
                variants={{ hidden: { y: "110%" }, show: { y: "0%", transition: { duration: 0.8, ease: EASE } } }}
              >
                {w}
              </motion.span>
            </span>
          </Fragment>
        );
      })}
    </Tag>
  );
}

/** Counts up from 0 when visible. The pre-rendered HTML carries the final number. */
export function Counter({ to, suffix = "", className }: { to: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(typeof window === "undefined" ? to : 0);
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

/**
 * A counter that ticks every `ms` while the element is on screen: the clock
 * behind every looping scene. With reduced motion it stays on `still`.
 */
export function useTicker(ref: RefObject<HTMLElement | null>, ms: number, still: number) {
  const inView = useInView(ref, { margin: "-60px" });
  const reduce = useReducedMotion();
  const [t, setT] = useState(0);
  useEffect(() => {
    if (!inView || reduce) return;
    const id = window.setInterval(() => setT((x) => x + 1), ms);
    return () => window.clearInterval(id);
  }, [inView, reduce, ms]);
  return reduce ? still : t;
}
