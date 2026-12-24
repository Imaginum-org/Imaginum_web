import { useCallback, useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus, X } from "lucide-react";
import { TEAM, type Member } from "@/data/team";
import { smooth } from "@/lib/smooth";
import { cn } from "@/lib/utils";
import { EASE, Reveal } from "./ui/motion";
import { ICONS, PixelArt } from "./Pixel";


const isCofounder = (m: Member) => m.role.toLowerCase().includes("co-founder");
const num = (i: number) => String(i + 1).padStart(2, "0");

export default function TeamGrid() {
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + TEAM.length) % TEAM.length)), []);

  useEffect(() => {
    if (index === null) return;
    smooth.stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      smooth.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [index, close, step]);

  return (
    <>
      <div className="swipe-row grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {TEAM.map((m, i) => (
          <Reveal key={m.slug} delay={(i % 4) * 0.07}>
            <MemberCard member={m} i={i} onOpen={() => setIndex(i)} />
          </Reveal>
        ))}
        {/* The open seat stretches to finish its row, so the grid never ends in a hole */}
        <Reveal delay={(TEAM.length % 4) * 0.07} className={cn(TEAM.length % 2 === 0 && "sm:col-span-2", TEAM.length % 4 === 2 ? "lg:col-span-2" : "lg:col-span-1")}>
          <OpenSeat n={TEAM.length} />
        </Reveal>
      </div>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>{index !== null && <MemberModal index={index} onClose={close} onStep={step} />}</AnimatePresence>,
          document.body,
        )}
    </>
  );
}

const cardCls =
  "group relative block w-full rounded-[28px] bg-white p-2.5 text-left shadow-[0_1px_0_rgba(10,26,156,0.05),0_24px_60px_-32px_rgba(10,26,156,0.45)] card-hover ring-1 ring-cobalt/[0.07] transition-[box-shadow] duration-500 ease-out hover:shadow-[0_34px_70px_-30px_rgba(10,26,156,0.55)]";

/** A row of pixels that dissolves the photo panel into the white card. */
function Dither({ className }: { className?: string }) {
  const cols = 26;
  return (
    <svg viewBox={`0 0 ${cols} 3`} preserveAspectRatio="none" className={cn("block h-[14px] w-full", className)} aria-hidden shapeRendering="crispEdges">
      {Array.from({ length: cols * 3 }, (_, k) => {
        const x = k % cols;
        const y = Math.floor(k / cols);
        const on = y === 2 ? true : y === 1 ? (x + 1) % 2 === 0 : x % 3 === 0;
        return on ? <rect key={k} x={x} y={y} width={1} height={1} fill="currentColor" /> : null;
      })}
    </svg>
  );
}

function MemberCard({ member: m, i, onOpen }: { member: Member; i: number; onOpen: () => void }) {
  const first = m.name.split(" ")[0];
  return (
    <button onClick={onOpen} className={cardCls} aria-label={`About ${m.name}`}>
      <div className="dot-grid relative aspect-[4/4.1] overflow-hidden rounded-[20px] bg-cobalt dot-grid-white">
        <div aria-hidden className="absolute -right-24 -top-24 size-80 bg-[radial-gradient(closest-side,rgba(58,85,255,0.7),transparent)] transition-opacity duration-700 group-hover:opacity-100 opacity-80" />
        {/* First name in big pixel type, behind the portrait */}
        <span
          aria-hidden
          className="absolute inset-x-0 top-[14%] select-none text-center font-pixel text-[clamp(1.75rem,2.35vw,2.2rem)] font-bold uppercase leading-none text-transparent [background-clip:text] [-webkit-background-clip:text] bg-[linear-gradient(100deg,rgba(255,255,255,0.2)_35%,rgba(255,255,255,0.65)_50%,rgba(255,255,255,0.1)_65%)] bg-[length:300%_100%] bg-[position:100%_0] transition-[background-position,letter-spacing] duration-[1100ms] ease-out group-hover:bg-[position:0%_0] group-hover:tracking-[0.06em]"
        >
          {first}
        </span>
        <div className="absolute inset-x-4 top-4 flex items-start justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-white/70">
          <span>IMG—{num(i)}</span>
          {isCofounder(m) && <span className="bg-white px-2 py-1 font-pixel text-[10px] font-bold tracking-[0.04em] text-cobalt">Co-founder</span>}
        </div>
        <Portrait member={m} className="h-[84%]" />
        <Dither className="absolute inset-x-0 bottom-0 text-white" />
      </div>

      <div className="flex items-center justify-between gap-3 px-3 pb-2.5 pt-4">
        <div className="min-w-0">
          <p className="truncate text-[20px] font-medium tracking-tight">{m.name}</p>
          <p className="mt-0.5 truncate text-[13.5px] text-muted">{m.role}</p>
        </div>
        <span className="key key-white grid size-10 shrink-0 place-items-center !rounded-[10px] text-cobalt">
          <Plus className="relative size-4 transition-transform duration-500 group-hover:rotate-90" strokeWidth={2.2} />
        </span>
      </div>
    </button>
  );
}

/** The portrait, or a pixel avatar until a photo is added. */
function Portrait({ member: m, className, eager }: { member: Member; className?: string; eager?: boolean }) {
  if (m.image)
    return (
      <img
        src={m.image}
        alt={m.name}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className={cn("absolute inset-x-0 bottom-0 mx-auto w-auto object-contain object-bottom", className)}
        style={{ transformOrigin: "50% 100%" }}
      />
    );
  return (
    <div role="img" aria-label={m.name} className={cn("absolute inset-x-0 bottom-0 flex items-end justify-center pb-[14px] text-white/85", className)} style={{ transformOrigin: "50% 100%" }}>
      <PixelArt mask={ICONS.person} tile={1} variant="solid" className="h-[56%] max-h-[230px] w-auto" />
    </div>
  );
}

/** Seat pixels that haven't landed yet: they drift outside the figure until the card is hovered. */
const SEAT = ICONS.person.flatMap((row, y) => [...row].flatMap((c, x) => (c === "X" ? [{ x, y }] : [])));
const scatter = (i: number) => {
  const r = (n: number) => {
    const v = Math.sin((i + 1) * n) * 43758.5453;
    return v - Math.floor(v);
  };
  return r(12.9898) > 0.62 ? { x: (r(78.233) - 0.5) * 9, y: (r(37.719) - 0.75) * 7 } : { x: 0, y: 0 };
};

/**
 * The last card is the odd one out on purpose: no photo, no white card, just
 * a dashed frame someone has selected, a figure still being assembled and a
 * "You" cursor. Hover it and the missing pixels fall into place.
 */
function OpenSeat({ n }: { n: number }) {
  return (
    <Link
      to="/careers"
      aria-label="This could be you: see open roles"
      className="group relative flex h-full w-full flex-col rounded-[28px] bg-cobalt-soft/60 p-2.5 text-left transition-colors duration-500 hover:bg-cobalt-soft"
    >
      {/* Marching selection frame */}
      <svg aria-hidden data-anim className="pointer-events-none absolute inset-0 size-full overflow-visible text-cobalt/45 transition-colors duration-500 group-hover:text-cobalt">
        <rect x="1" y="1" rx="27" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="8 8" className="animate-[dash_1.1s_linear_infinite] [--dash:-16]" style={{ width: "calc(100% - 2px)", height: "calc(100% - 2px)" }} />
      </svg>

      <div className="dot-grid relative aspect-[4/4.1] overflow-hidden rounded-[20px] [container-type:inline-size] sm:aspect-[2/1] lg:aspect-auto lg:min-h-0 lg:flex-1">
        <span aria-hidden className="absolute left-[6%] top-1/2 hidden -translate-y-1/2 select-none font-pixel text-[15cqw] font-bold uppercase leading-[0.85] text-cobalt/[0.13] transition-colors duration-700 group-hover:text-cobalt/25 sm:block">
          Your
          <br />
          seat
        </span>
        <div className="absolute inset-x-4 top-4 flex items-start justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-cobalt/70">
          <span>IMG—{num(n)}</span>
          <span className="bg-cobalt px-2 py-1 font-pixel text-[10px] font-bold tracking-[0.04em] text-white">
            Open<span className="animate-blink">_</span>
          </span>
        </div>

        {/* The figure, a few pixels short */}
        <svg viewBox="-3 -5 17 16" className="absolute inset-x-0 bottom-0 mx-auto h-[82%] overflow-visible text-cobalt sm:left-[42%]" aria-hidden>
          {SEAT.map(({ x, y }) => (
            <rect key={`g-${x}-${y}`} x={x + 0.08} y={y + 0.08} width={0.84} height={0.84} fill="none" stroke="currentColor" strokeOpacity={0.28} strokeWidth={0.06} />
          ))}
          {SEAT.map(({ x, y }, i) => {
            const d = scatter(i);
            const loose = d.x !== 0;
            return (
              <rect
                key={`p-${x}-${y}`}
                x={x + 0.06}
                y={y + 0.06}
                width={0.88}
                height={0.88}
                fill="currentColor"
                className={cn("transition-[transform,opacity] duration-700 ease-out group-hover:[transform:none] group-hover:opacity-100", loose ? "opacity-40" : "opacity-90")}
                style={{ transform: loose ? `translate(${d.x.toFixed(2)}px, ${d.y.toFixed(2)}px)` : undefined, transitionDelay: `${(i % 9) * 25}ms` }}
              />
            );
          })}
        </svg>

        {/* Someone is already on the canvas */}
        <span className="absolute left-[58%] top-[34%] text-cobalt-light sm:left-[74%] transition-transform duration-700 ease-out group-hover:-translate-x-6 group-hover:translate-y-5">
          <svg viewBox="0 0 16 16" className="size-5 drop-shadow" aria-hidden>
            <path d="M1.5 1.5 L14 6.6 L8.4 8.4 L6.6 14 Z" fill="currentColor" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />
          </svg>
          <span className="absolute left-4 top-4 rounded-lg rounded-tl-none bg-cobalt-light px-2.5 py-1 text-[12.5px] font-medium text-white shadow-lg">You?</span>
        </span>
      </div>

      <div className="mt-auto flex items-center justify-between gap-3 px-3 pb-2.5 pt-4">
        <div className="min-w-0">
          <p className="truncate text-[20px] font-medium tracking-tight">This could be you</p>
          <p className="mt-0.5 truncate text-[13.5px] text-muted">Open seat · See roles</p>
        </div>
        <span className="key key-blue grid size-10 shrink-0 place-items-center !rounded-[10px]">
          <ArrowRight className="relative size-4 transition-transform duration-500 group-hover:translate-x-0.5" strokeWidth={2.2} />
        </span>
      </div>
    </Link>
  );
}

/** A keycap hint, e.g. [esc] close. */
function Kbd({ children, onClick, label }: { children: ReactNode; onClick: () => void; label: string }) {
  return (
    <button onClick={onClick} aria-label={label} className="key key-white grid h-9 min-w-9 place-items-center px-2.5 font-mono text-[11.5px] text-ink">
      <span className="relative flex items-center">{children}</span>
    </button>
  );
}

function MemberModal({ index, onClose, onStep }: { index: number; onClose: () => void; onStep: (d: number) => void }) {
  const m = TEAM[index];
  const first = m.name.split(" ")[0];

  return (
    <div className="fixed inset-0 z-[100] grid place-items-center p-3 md:p-8" role="dialog" aria-modal="true" aria-label={m.name}>
      <motion.div
        className="absolute inset-0 bg-cobalt-deep/70 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35 }}
        onClick={onClose}
      />

      <motion.div
        data-tone="light"
        data-lenis-prevent
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="no-scrollbar relative grid h-[calc(100svh-24px)] w-full max-w-[1040px] grid-cols-1 overflow-y-auto rounded-[30px] bg-white p-2.5 shadow-[0_40px_120px_-30px_rgba(3,8,69,0.8)] md:h-[min(660px,calc(100svh-64px))] md:grid-cols-[1.12fr_1fr] md:grid-rows-[100%] md:overflow-hidden"
      >
        {/* Portrait */}
        <div className="dot-grid relative aspect-[4/3.8] shrink-0 overflow-hidden rounded-[22px] bg-cobalt dot-grid-white md:aspect-auto md:h-full">
          <div aria-hidden className="absolute -right-28 -top-28 size-[420px] bg-[radial-gradient(closest-side,rgba(58,85,255,0.75),transparent)]" />
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={m.slug}
              className="absolute inset-0"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <span aria-hidden className="absolute inset-x-0 top-[12%] select-none text-center font-pixel text-[clamp(3rem,5.6vw,4.75rem)] font-bold uppercase leading-none text-white/[0.1]">
                {first}
              </span>
              <Portrait member={m} className="h-[94%] w-full object-cover object-top" eager />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-x-5 top-5 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-white/75">
            <span>IMG—{num(index)}</span>
            <span>
              {num(index)} / {num(TEAM.length - 1)}
            </span>
          </div>
          <Dither className="absolute inset-x-0 bottom-0 text-white" />
        </div>

        {/* Details */}
        <div className="no-scrollbar flex min-h-0 flex-col p-5 md:overflow-y-auto md:p-9">
          <div className="sticky top-0 z-10 -mx-5 -mt-5 flex items-center justify-between gap-3 bg-white px-5 pb-3 pt-5 md:static md:m-0 md:bg-transparent md:p-0">
            <p className="eyebrow">The team</p>
            <button onClick={onClose} className="key key-blue grid size-10 place-items-center !rounded-[10px]" aria-label="Close" autoFocus>
              <X className="relative size-4" />
            </button>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={m.slug}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="flex flex-1 flex-col"
            >
              <div className="mt-8 flex flex-wrap items-center gap-2">
                {isCofounder(m) && <span className="bg-cobalt px-2 py-1 font-pixel text-[10px] font-bold uppercase text-white">Co-founder</span>}
                <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-accent">{m.role.replace(/^Co-founder · /, "")}</span>
              </div>
              <h3 className="mt-4 text-[clamp(2.25rem,4vw,3rem)] font-medium leading-none tracking-tight">{m.name}</h3>
              <p className="mt-6 text-[16.5px] leading-relaxed text-muted">{m.bio}</p>

              {m.focus.length > 0 && <p className="eyebrow mb-3 mt-8">Focus</p>}
              <div className="flex flex-wrap gap-2">
                {m.focus.map((f) => (
                  <span key={f} className="rounded-full bg-cobalt-soft px-3.5 py-1.5 text-[13.5px] text-cobalt">
                    {f}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-2.5">
                {m.links.map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="key key-white inline-flex h-11 items-center gap-1.5 px-4 text-[14px] font-medium">
                    <span className="relative">{l.label}</span>
                    <ArrowUpRight className="relative size-4" />
                  </a>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Keyboard controls */}
          <div className="mt-10 flex items-center justify-between gap-3 border-t border-line pt-5">
            <div className="flex items-center gap-2">
              <Kbd onClick={() => onStep(-1)} label="Previous member">
                <ArrowLeft className="size-3.5" />
              </Kbd>
              <Kbd onClick={() => onStep(1)} label="Next member">
                <ArrowRight className="size-3.5" />
              </Kbd>
              <span className="ml-1 hidden font-mono text-[11px] uppercase tracking-[0.12em] text-muted sm:inline">Switch</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden font-mono text-[11px] uppercase tracking-[0.12em] text-muted sm:inline">Close</span>
              <Kbd onClick={onClose} label="Close">
                esc
              </Kbd>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
