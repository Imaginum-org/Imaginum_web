import { useEffect, useRef, useState, type PointerEvent, type ReactNode, type RefObject } from "react";
import { motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import type { Project, Screen } from "@/data/projects";
import { cn } from "@/lib/utils";
import GlyphScreen from "./GlyphScreen";

/** Seconds: the lid swings open, then the screen wakes, then the page starts moving. */
const OPEN = 1.25;
const WAKE = 0.75;

/** A laptop at rest needs no 3D: dropping the transform hands its layer back to the browser. */
const flatAtRest = ({ rotateX = 0, rotateY = 0 }: { rotateX?: string | number; rotateY?: string | number }, transform: string) =>
  Math.abs(parseFloat(String(rotateX))) < 0.02 && Math.abs(parseFloat(String(rotateY))) < 0.02 ? "none" : transform;

/**
 * A MacBook with the project's real home page on it. When it scrolls into view
 * the lid opens and the screen wakes; the page then scrolls itself, pausing at
 * the best parts. On desktop the whole laptop leans towards the pointer.
 *
 * Every size inside is in container units, so it scales like an image.
 */
export default function Macbook({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.35 });
  const playing = useInView(ref, { amount: 0.25 });
  // Drawn into its own layer shortly before it scrolls in, so the lid can swing
  // without redrawing the screen on every frame; handed back once it has opened.
  const near = useInView(ref, { margin: "500px 0px" });
  const [opened, setOpened] = useState(false);
  const reduce = !!useReducedMotion();
  const open = seen || reduce;

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 90, damping: 18, mass: 0.6 };
  const x = useSpring(px, spring);
  const y = useSpring(py, spring);
  const rotateY = useTransform(x, [-0.5, 0.5], [-7, 7]);
  const rotateX = useTransform(y, [-0.5, 0.5], [5, -5]);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <div ref={ref} className="absolute inset-0 [container-type:size]" onPointerMove={onMove} onPointerLeave={onLeave}>
      <div className="absolute inset-0 grid translate-y-[3%] place-items-center">
        <motion.div className="relative [container-type:inline-size]" transformTemplate={flatAtRest} style={{ width: "min(90cqw, 136cqh)", rotateX, rotateY, transformPerspective: 1400 }}>
          {/* Shadow on the desk */}
          <div aria-hidden className="absolute -bottom-[5cqw] left-[3%] right-[3%] h-[9cqw] bg-[radial-gradient(closest-side,rgba(3,6,30,0.55),transparent)]" />

          {/* Lid */}
          <motion.div
            className="relative mx-auto w-[84%] rounded-[2.3cqw_2.3cqw_0.6cqw_0.6cqw] bg-[#0a0b10] p-[1.05cqw] shadow-[0_0_0_0.16cqw_#b9bdca,0_0_0_0.3cqw_#6d7180]"
            style={{ transformOrigin: "50% 100%", transformPerspective: 1500, willChange: near && !opened ? "transform" : "auto" }}
            onAnimationComplete={() => open && setOpened(true)}
            transformTemplate={flatAtRest}
            initial={reduce ? false : { rotateX: -90 }}
            animate={{ rotateX: open ? 0 : -90 }}
            transition={{ duration: OPEN, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          >
            <div className="relative flex aspect-[16/10] flex-col overflow-hidden rounded-[1.3cqw_1.3cqw_0.2cqw_0.2cqw] bg-black">
              <BrowserBar project={project} />
              <div className="relative min-h-0 flex-1 overflow-hidden">
                <Display project={project} open={open} near={near} playing={playing && open} reduce={reduce} />
              </div>

              {/* Notch */}
              <div aria-hidden className="absolute left-1/2 top-0 z-[2] grid h-[2cqw] w-[11cqw] -translate-x-1/2 place-items-center rounded-b-[0.8cqw] bg-[#0a0b10]">
                <span className="size-[0.55cqw] rounded-full bg-[#1d2440] ring-[0.12cqw] ring-[#23262f]" />
              </div>

              {/* The screen wakes up */}
              <motion.div
                aria-hidden
                className="pointer-events-none absolute inset-0 z-[3] bg-black"
                initial={reduce ? false : { opacity: 1 }}
                animate={{ opacity: open ? 0 : 1 }}
                transition={{ duration: 0.7, delay: WAKE, ease: "easeOut" }}
              />
              <Glare x={x} />
            </div>
          </motion.div>

          {/* Base */}
          <div aria-hidden className="relative h-[2.2cqw] w-full rounded-[0.3cqw_0.3cqw_2.4cqw_2.4cqw/0.3cqw_0.3cqw_1.7cqw_1.7cqw] bg-[linear-gradient(180deg,#eef0f5_0%,#c3c7d2_22%,#a4a9b7_60%,#6f7484_100%)]">
            <div className="absolute inset-x-0 top-0 h-[0.25cqw] bg-white/70" />
            <div className="absolute left-1/2 top-0 h-[0.95cqw] w-[14%] -translate-x-1/2 rounded-b-[0.9cqw] bg-[linear-gradient(90deg,#8b90a0,#c9ccd6_18%,#c9ccd6_82%,#8b90a0)]" />
          </div>
        </motion.div>
      </div>

      {project.chip && <Chip chip={project.chip} x={x} y={y} show={open} reduce={reduce} />}
    </div>
  );
}

/** A soft diagonal reflection that slides across the glass as the laptop leans. */
function Glare({ x }: { x: MotionValue<number> }) {
  const left = useTransform(x, [-0.5, 0.5], ["-18%", "18%"]);
  return (
    <motion.div
      aria-hidden
      style={{ x: left }}
      className="pointer-events-none absolute -inset-x-1/4 inset-y-0 z-[4] bg-[linear-gradient(112deg,transparent_38%,rgba(255,255,255,0.09)_46%,rgba(255,255,255,0.02)_56%,transparent_57%)]"
    />
  );
}

function BrowserBar({ project }: { project: Project }) {
  const dark = project.screen?.bar !== "light";
  const host = project.url?.replace(/^https?:\/\//, "") ?? `${project.name.toLowerCase()} · preview`;
  return (
    <div className={cn("flex h-[3.5cqw] shrink-0 items-center gap-[0.65cqw] px-[1.3cqw]", dark ? "bg-[#1b1d25]" : "bg-[#eceef6]")}>
      {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
        <span key={c} className="size-[0.95cqw] rounded-full" style={{ background: c }} />
      ))}
      <span className={cn("ml-[0.9cqw] rounded-[0.6cqw] px-[1.1cqw] py-[0.35cqw] font-mono text-[1.35cqw] leading-none", dark ? "bg-white/[0.09] text-white/75" : "bg-white text-ink/65")}>{host}</span>
    </div>
  );
}

/** What's on the screen: the page capture, a set of shots, or a live component. */
function Display({ project, open, near, playing, reduce }: { project: Project; open: boolean; near: boolean; playing: boolean; reduce: boolean }) {
  const { screen, visual } = project;
  const alt = `${project.name} home page`;
  if (visual === "glyph") return <GlyphScreen />;
  if (!screen) return null;
  if (screen.more?.length) return <Slides screen={screen} alt={alt} playing={playing && !reduce} />;
  if (screen.stops && screen.stops.length > 1) return <ScrollingPage screen={screen} alt={alt} near={near} playing={playing && !reduce} />;
  return (
    <motion.div className="absolute inset-0" initial={reduce ? false : { scale: 1.12 }} animate={{ scale: open ? 1 : 1.12 }} transition={{ duration: 2.4, delay: WAKE, ease: [0.22, 1, 0.36, 1] }}>
      <Shot file={screen.file} screen={screen} alt={alt} className="h-full object-cover" />
    </motion.div>
  );
}

function Shot({ file, screen, alt, className, imgRef }: { file: string; screen: Screen; alt: string; className?: string; imgRef?: RefObject<HTMLImageElement | null> }) {
  return (
    <img
      ref={imgRef}
      src={`/work/${file}.webp`}
      srcSet={`/work/${file}-sm.webp 800w, /work/${file}.webp ${screen.width}w`}
      sizes="(min-width: 1024px) 720px, 70vw"
      width={screen.width}
      height={screen.height}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={cn("block w-full max-w-none", className)}
    />
  );
}

const HOLD = 2000;
const MOVE = 1500;

/** Scrolls the page from stop to stop, then glides back to the top. Runs on the compositor. */
function ScrollingPage({ screen, alt, near, playing }: { screen: Screen; alt: string; near: boolean; playing: boolean }) {
  const img = useRef<HTMLImageElement>(null);
  const anim = useRef<Animation | null>(null);
  const at0 = useRef<CSSNumberish | null>(null);

  // Off screen the animation is dropped, with its place kept for next time
  useEffect(() => {
    const el = img.current;
    if (!near || !el?.animate) return;
    // Distances are a share of the image's own height, so they hold at any size
    const at = (px: number) => `translate3d(0, ${(-px / screen.height) * 100}%, 0)`;
    const stops = [...(screen.stops ?? []), 0];
    const total = (stops.length - 1) * (HOLD + MOVE);
    const frames: Keyframe[] = [];
    stops.forEach((s, i) => {
      const arrive = i * (HOLD + MOVE);
      frames.push({ transform: at(s), offset: arrive / total });
      if (i < stops.length - 1) frames.push({ transform: at(s), offset: (arrive + HOLD) / total, easing: "cubic-bezier(0.65, 0, 0.35, 1)" });
    });
    const a = el.animate(frames, { duration: total, iterations: Infinity, delay: (OPEN + 0.2) * 1000 });
    a.pause();
    if (at0.current !== null) a.currentTime = at0.current;
    anim.current = a;
    return () => {
      at0.current = a.currentTime;
      a.cancel();
      anim.current = null;
    };
  }, [screen, near]);

  useEffect(() => {
    if (playing) anim.current?.play();
    else anim.current?.pause();
  }, [playing, near]);

  return <Shot imgRef={img} file={screen.file} screen={screen} alt={alt} className={cn("h-auto", near && "will-change-transform")} />;
}

/** Fades between shots, for screens that don't scroll. The first shot stays put underneath, so the screen never dims mid-fade. */
function Slides({ screen, alt, playing }: { screen: Screen; alt: string; playing: boolean }) {
  const files = [screen.file, ...(screen.more ?? [])];
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % files.length), 4200);
    return () => window.clearInterval(id);
  }, [playing, files.length]);
  return (
    <>
      {files.map((f, n) => (
        <motion.div
          key={f}
          className="absolute inset-0"
          initial={false}
          animate={{ opacity: n === 0 || n === i ? 1 : 0 }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
        >
          <Shot file={f} screen={screen} alt={n === 0 ? alt : ""} className="h-full object-cover object-top" />
        </motion.div>
      ))}
    </>
  );
}

/** A notification from the product, floating in front of the laptop. */
function Chip({ chip, x, y, show, reduce }: { chip: NonNullable<Project["chip"]>; x: MotionValue<number>; y: MotionValue<number>; show: boolean; reduce: boolean }): ReactNode {
  const tx = useTransform(x, [-0.5, 0.5], [14, -14]);
  const ty = useTransform(y, [-0.5, 0.5], [10, -10]);
  return (
    <motion.div style={{ x: tx, y: ty }} className="absolute bottom-[7%] right-[4%] z-10 hidden sm:block">
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 24, scale: 0.9 }}
        animate={show ? { opacity: 1, y: 0, scale: 1 } : undefined}
        transition={{ type: "spring", stiffness: 240, damping: 20, delay: reduce ? 0 : OPEN + 0.55 }}
        className="flex items-center gap-3 rounded-2xl bg-white py-2.5 pl-3 pr-4 text-ink shadow-[0_24px_50px_-16px_rgba(3,6,30,0.6)]"
      >
        <span className="grid size-8 shrink-0 place-items-center rounded-[10px]" style={{ background: `${chip.dot}1f` }}>
          <span className="size-2.5" style={{ background: chip.dot }} />
        </span>
        <span>
          <span className="block text-[13px] font-medium leading-tight">{chip.title}</span>
          <span className="mt-0.5 block text-[12px] leading-tight text-ink/60">{chip.body}</span>
        </span>
      </motion.div>
    </motion.div>
  );
}
