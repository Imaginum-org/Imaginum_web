import { useRef, type JSX, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Globe, Loader2, Mail, MessageSquare, MousePointer2, Table2, UserPlus } from "lucide-react";
import type { ServiceVisual as Kind } from "@/data/services";
import { cn } from "@/lib/utils";
import { ICONS, PixelArt } from "./Pixel";
import { useTicker } from "./ui/motion";

const ease = [0.22, 1, 0.36, 1] as const;
const spring = { type: "spring", stiffness: 220, damping: 24 } as const;
const float = "shadow-[0_18px_40px_-14px_rgba(2,6,55,0.75)]";

/**
 * A small looping scene for each service: white product UI floating on a lit
 * cobalt stage. `t` ticks only while the scene is on screen; with reduced
 * motion each scene rests on its finished frame.
 */
const SCENES: Record<Kind, { ms: number; still: number; Scene: (p: { t: number }) => JSX.Element }> = {
  mvp: { ms: 1500, still: 3, Scene: Mvp },
  ai: { ms: 850, still: 7, Scene: Ai },
  platform: { ms: 2600, still: 1, Scene: Platform },
  mobile: { ms: 2200, still: 0, Scene: Mobile },
  automation: { ms: 800, still: 6, Scene: Automation },
  website: { ms: 2400, still: 0, Scene: Website },
};

export default function ServiceVisual({ kind }: { kind: Kind }) {
  const ref = useRef<HTMLDivElement>(null);
  const { ms, still, Scene } = SCENES[kind];
  const t = useTicker(ref, ms, still);
  return (
    <div
      ref={ref}
      data-anim
      aria-hidden
      className="dot-grid dot-grid-white relative h-[244px] overflow-hidden rounded-2xl bg-cobalt text-ink"
    >
      <div className="absolute -right-20 -top-24 size-72 bg-[radial-gradient(closest-side,rgba(86,112,255,0.75),transparent)] transition-transform duration-1000 ease-out group-hover:-translate-x-10 group-hover:translate-y-6" />
      <div className="absolute -bottom-32 -left-16 size-72 bg-[radial-gradient(closest-side,rgba(58,85,255,0.45),transparent)]" />
      <Scene t={t} />
    </div>
  );
}

/* ---------- MVP: a sticky note becomes a wireframe, then a product, then it ships ---------- */

const STAGES = ["Idea", "Design", "Build", "Live"];

function Mvp({ t }: { t: number }) {
  const s = t % 5; // the last stage holds for two beats
  const stage = Math.min(s, 3);
  const line = (cls: string, on: string, wire = "border border-dashed border-cobalt/40") => <span className={cn("block rounded transition-colors duration-500", cls, stage === 1 ? wire : on)} />;
  return (
    <div className="absolute inset-0">
      <div className="absolute inset-x-0 top-6 grid h-[142px] place-items-center">
        <AnimatePresence mode="popLayout" initial={false}>
          {stage === 0 ? (
            <motion.div
              key="note"
              initial={{ opacity: 0, rotate: -14, scale: 0.8 }}
              animate={{ opacity: 1, rotate: -5, scale: 1 }}
              exit={{ opacity: 0, rotate: 6, scale: 0.9 }}
              transition={spring}
              className={cn("relative h-[118px] w-[128px] bg-[#ffe27a] p-3.5", float)}
            >
              <span className="absolute -top-2 left-1/2 h-4 w-12 -translate-x-1/2 rotate-2 bg-white/60" />
              <p className="font-mono text-[10px] uppercase tracking-wider text-ink/50">The idea</p>
              <svg viewBox="0 0 100 50" className="mt-2 w-full" fill="none" stroke="#0b1446" strokeWidth="3" strokeLinecap="round">
                {["M4 8 C20 2 40 14 58 7 S86 9 94 6", "M4 24 C24 18 38 30 74 22", "M4 41 C18 35 30 45 48 39"].map((d, i) => (
                  <motion.path key={d} d={d} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: 0.15 + i * 0.25 }} />
                ))}
              </svg>
            </motion.div>
          ) : (
            <motion.div
              key="app"
              initial={{ opacity: 0, y: 16, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={spring}
              className={cn("relative h-[140px] w-[224px] rounded-xl bg-white", float)}
            >
              <div className="flex h-6 items-center gap-1 border-b border-cobalt/10 px-2.5">
                {[0, 1, 2].map((i) => <span key={i} className="size-1.5 rounded-full bg-cobalt/25" />)}
              </div>
              <div className="grid grid-cols-[1.1fr_1fr] gap-3 p-3">
                <div className="space-y-2">
                  {line("h-3 w-full", "bg-ink")}
                  {line("h-3 w-2/3", "bg-ink")}
                  {line("h-1.5 w-11/12", "bg-ink/20")}
                  {line("h-1.5 w-3/4", "bg-ink/20")}
                  {line("!mt-3 h-6 w-16 rounded-md", "bg-cobalt")}
                </div>
                <div className={cn("grid h-[88px] place-items-center rounded-lg transition-colors duration-500", stage === 1 ? "border border-dashed border-cobalt/40 text-cobalt/30" : "bg-[linear-gradient(140deg,#dfe5ff,#9fb0ff)] text-cobalt")}>
                  <PixelArt mask={ICONS.rocket} tile={4} variant="solid" className={cn("transition-transform duration-700 ease-out", stage === 3 && "-translate-y-1")} />
                </div>
              </div>
              {stage === 1 && (
                <motion.span initial={{ x: 200, y: 110, opacity: 0 }} animate={{ x: 78, y: 92, opacity: 1 }} transition={{ duration: 0.9, ease }} className="absolute left-0 top-0 text-cobalt-light">
                  <MousePointer2 className="size-4" fill="currentColor" />
                </motion.span>
              )}
              {stage === 3 && (
                <motion.span
                  initial={{ opacity: 0, scale: 1.6, rotate: 10 }}
                  animate={{ opacity: 1, scale: 1, rotate: 4 }}
                  transition={{ type: "spring", stiffness: 340, damping: 16 }}
                  className="absolute -right-4 -top-3 inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-2.5 py-1.5 font-pixel text-[11px] font-bold uppercase text-white shadow-lg"
                >
                  <span className="size-1.5 animate-pulse bg-white" /> Live
                </motion.span>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Stages */}
      <div className="absolute inset-x-6 bottom-5 grid grid-cols-4 gap-1.5">
        {STAGES.map((n, i) => (
          <div key={n}>
            <div className="h-1 overflow-hidden rounded-full bg-white/20">
              <motion.div className="h-full origin-left bg-white" initial={false} animate={{ scaleX: i <= stage ? 1 : 0 }} transition={{ duration: 0.6, ease }} />
            </div>
            <p className={cn("mt-2 font-mono text-[10px] uppercase tracking-wider transition-colors duration-500", i <= stage ? "text-white" : "text-white/45")}>{n}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- AI: a question, the agent's steps, a useful answer ---------- */

const AI_STEPS = ["Checked 214 orders", "Found 3 running late", "Drafted 3 updates"];

function Ai({ t }: { t: number }) {
  const s = t % 11;
  return (
    <div className="absolute inset-x-5 bottom-5 top-5 flex flex-col justify-end gap-2.5">
      <motion.div key={`q-${Math.floor(t / 11)}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={spring} className="ml-auto max-w-[82%] rounded-2xl rounded-br-md bg-white/15 px-3.5 py-2 text-[12.5px] text-white ring-1 ring-white/20">
        Which orders are delayed this week?
      </motion.div>

      <motion.div layout transition={spring} className={cn("rounded-2xl rounded-bl-md bg-white p-3.5", float)}>
        <motion.div layout="position" className="flex items-center gap-2 text-[11.5px] font-medium">
          <span className="grid size-5 place-items-center rounded-md bg-cobalt text-white">
            <PixelArt mask={ICONS.sparkle} tile={0.95} variant="solid" />
          </span>
          Your assistant
          <span className="ml-auto font-mono text-[9.5px] font-normal uppercase tracking-wider text-ink/45">{s >= 5 ? "Done" : "Working"}</span>
        </motion.div>
        <ul className="mt-2.5 space-y-1.5">
          {AI_STEPS.map((label, i) => {
            const done = s >= i + 2;
            if (s < i + 1) return null;
            return (
              <motion.li key={label} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-2 text-[11.5px] text-ink/70">
                {done ? (
                  <span className="grid size-3.5 place-items-center rounded bg-emerald-500 text-white"><Check className="size-2.5" strokeWidth={3.5} /></span>
                ) : (
                  <Loader2 className="size-3.5 animate-spin text-cobalt" />
                )}
                {label}
              </motion.li>
            );
          })}
        </ul>
        {s >= 5 && (
          <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ ...spring, delay: 0.1 }} className="mt-3 flex items-center justify-between gap-2 border-t border-cobalt/10 pt-3">
            <span className="text-[12px] leading-snug">Ready to send to 3 customers.</span>
            <motion.span
              animate={s >= 7 ? { scale: [1, 0.92, 1] } : { scale: 1 }}
              transition={{ duration: 0.35 }}
              className={cn("shrink-0 rounded-lg px-2.5 py-1.5 text-[11px] font-medium text-white transition-colors duration-300", s >= 7 ? "bg-emerald-500" : "bg-cobalt")}
            >
              {s >= 7 ? "Sent ✓" : "Send all"}
            </motion.span>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}

/* ---------- Platform: a dashboard whose chart morphs between views ---------- */

const RANGES = [
  { label: "Week", users: "1,284", orders: "312", line: [62, 54, 58, 40, 44, 26, 18] },
  { label: "Month", users: "5,906", orders: "1,431", line: [70, 66, 46, 50, 30, 24, 10] },
  { label: "Year", users: "48,210", orders: "12,870", line: [74, 70, 64, 52, 40, 22, 6] },
];
const curve = (ys: number[]) => {
  const dx = 200 / (ys.length - 1);
  return ys.map((y, i) => (i ? `C ${(i - 0.5) * dx} ${ys[i - 1]} ${(i - 0.5) * dx} ${y} ${i * dx} ${y}` : `M 0 ${y}`)).join(" ");
};

function Platform({ t }: { t: number }) {
  const n = t % RANGES.length;
  const r = RANGES[n];
  const d = curve(r.line);
  return (
    <div className={cn("absolute inset-x-5 -bottom-2 top-7 flex overflow-hidden rounded-t-xl bg-white", float)}>
      <div className="flex w-11 shrink-0 flex-col items-center gap-2.5 border-r border-cobalt/10 bg-[#f7f8fd] py-3">
        <span className="size-5 rounded-md bg-cobalt" />
        {[0, 1, 2, 3].map((i) => <span key={i} className={cn("size-4 rounded transition-colors duration-500", i === n ? "bg-cobalt/35" : "bg-cobalt/10")} />)}
      </div>
      <div className="flex min-w-0 flex-1 flex-col p-3.5">
        <div className="flex items-center justify-between">
          <span className="text-[12px] font-medium">Overview</span>
          <span className="relative flex rounded-lg bg-cobalt-soft p-0.5 font-mono text-[9.5px]">
            {RANGES.map((x, i) => (
              <span key={x.label} className={cn("relative px-2 py-1 transition-colors duration-300", i === n ? "text-white" : "text-ink/55")}>
                {i === n && <motion.span layoutId="platform-range" transition={spring} className="absolute inset-0 rounded-md bg-cobalt" />}
                <span className="relative">{x.label}</span>
              </span>
            ))}
          </span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {[["Active users", r.users], ["Orders", r.orders]].map(([k, v]) => (
            <div key={k} className="overflow-hidden rounded-lg bg-[#f7f8fd] px-2.5 py-2">
              <p className="text-[9.5px] text-ink/50">{k}</p>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.p key={v} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} transition={{ duration: 0.45, ease }} className="text-[16px] font-medium leading-tight tracking-tight">
                  {v}
                </motion.p>
              </AnimatePresence>
            </div>
          ))}
        </div>
        <svg viewBox="0 0 200 84" preserveAspectRatio="none" className="mt-3 min-h-0 w-full flex-1 overflow-visible">
          <defs>
            <linearGradient id="svc-area" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#2a3fd6" stopOpacity="0.32" />
              <stop offset="1" stopColor="#2a3fd6" stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path initial={false} animate={{ d: `${d} L 200 84 L 0 84 Z` }} transition={{ duration: 0.9, ease }} fill="url(#svc-area)" />
          <motion.path initial={false} animate={{ d }} transition={{ duration: 0.9, ease }} fill="none" stroke="#0a1a9c" strokeWidth={2.4} vectorEffect="non-scaling-stroke" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}

/* ---------- Mobile: one build on two phones, swiping in sync ---------- */

const APP_SCREENS = [
  { title: "Home", tint: "bg-[linear-gradient(140deg,#2a3fd6,#0a1a9c)]" },
  { title: "Orders", tint: "bg-[linear-gradient(140deg,#ffb27a,#f97316)]" },
  { title: "Profile", tint: "bg-[linear-gradient(140deg,#6ee7a8,#10b981)]" },
];

function Phone({ n, android, className }: { n: number; android?: boolean; className?: string }) {
  return (
    <div className={cn("relative h-[212px] w-[112px] overflow-hidden border-[4px] border-ink bg-white", android ? "rounded-[16px]" : "rounded-[22px]", float, className)}>
      <span className={cn("absolute left-1/2 top-1.5 z-[1] -translate-x-1/2 bg-ink", android ? "size-1.5 rounded-full" : "h-2 w-8 rounded-full")} />
      <motion.div className="flex h-full w-[300%]" initial={false} animate={{ x: `${(-100 / 3) * n}%` }} transition={{ duration: 0.75, ease }}>
        {APP_SCREENS.map((a, i) => (
          <div key={a.title} className="w-1/3 px-2 pt-5">
            <p className="text-[10px] font-medium">{a.title}</p>
            <div className={cn("mt-1.5 h-[52px] rounded-lg", a.tint)} />
            {[0, 1, 2].map((k) => (
              <div key={k} className="mt-2 flex items-center gap-1.5">
                <span className={cn("size-5 shrink-0", i === 2 ? "rounded-full" : "rounded-md", "bg-cobalt/15")} />
                <span className="flex-1 space-y-1">
                  <span className="block h-1.5 w-full rounded bg-ink/15" />
                  <span className="block h-1.5 w-2/3 rounded bg-ink/10" />
                </span>
              </div>
            ))}
          </div>
        ))}
      </motion.div>
      <div className="absolute inset-x-0 bottom-0 flex justify-center gap-2.5 bg-white/95 py-2">
        {APP_SCREENS.map((a, i) => <span key={a.title} className={cn("h-1.5 rounded-full transition-all duration-500", i === n ? "w-4 bg-cobalt" : "w-1.5 bg-cobalt/20")} />)}
      </div>
    </div>
  );
}

function Mobile({ t }: { t: number }) {
  const n = t % 3;
  return (
    <div className="absolute inset-0">
      <div className="absolute inset-x-0 top-7 flex justify-center gap-5 transition-[gap] duration-700 ease-out group-hover:gap-8">
        <Phone n={n} className="-rotate-6" />
        <Phone n={n} android className="mt-5 rotate-6" />
      </div>
      <AnimatePresence>
        {n === 1 && (
          <motion.div
            initial={{ opacity: 0, y: -18, scale: 0.92, x: "-50%" }}
            animate={{ opacity: 1, y: 0, scale: 1, x: "-50%" }}
            exit={{ opacity: 0, y: -10, x: "-50%" }}
            transition={{ ...spring, delay: 0.35 }}
            className={cn("absolute left-1/2 top-4 flex w-max items-center gap-2 rounded-xl bg-white px-3 py-2 text-[11.5px]", float)}
          >
            <span className="grid size-5 place-items-center rounded-md bg-cobalt text-[10px] font-bold text-white">1</span> Your order is on its way
          </motion.div>
        )}
      </AnimatePresence>
      <div className="absolute inset-x-5 bottom-3.5 flex justify-between">
        {["iOS", "Android"].map((p) => <span key={p} className="rounded-full bg-white px-2.5 py-1 font-mono text-[10px] text-cobalt">{p} ✓</span>)}
      </div>
    </div>
  );
}

/* ---------- Automation: one event fans out, pulses run along the wires ---------- */

const JOBS = [
  { y: 46, label: "Sheet updated", Icon: Table2 },
  { y: 122, label: "Team notified", Icon: MessageSquare },
  { y: 198, label: "Welcome sent", Icon: Mail },
];

function Automation({ t }: { t: number }) {
  const s = t % 9;
  const run = Math.floor(t / 9);
  const wire = (y: number) => `M 158 122 C 196 122 172 ${y} 204 ${y}`;
  const node = (on: boolean) => cn("flex items-center gap-1.5 rounded-xl px-2 text-[11.5px] transition-colors duration-500", on ? "bg-white text-ink" : "bg-white/10 text-white/80 ring-1 ring-white/20");
  return (
    <div className="absolute left-1/2 top-0 h-[244px] w-[340px] -translate-x-1/2 max-sm:scale-[0.88]">
      <svg viewBox="0 0 340 244" className="absolute inset-0 size-full" fill="none">
        <path d="M 60 122 H 112" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeDasharray="3 4" />
        {JOBS.map((j) => <path key={j.y} d={wire(j.y)} stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeDasharray="3 4" />)}
        {s === 1 && <Pulse key={`in-${run}`} d="M 60 122 H 112" />}
        {JOBS.map((j, i) => s === i + 3 && <Pulse key={`${j.y}-${run}`} d={wire(j.y)} />)}
      </svg>

      <motion.div animate={s === 0 ? { scale: [1, 1.12, 1] } : { scale: 1 }} transition={{ duration: 0.5 }} className={cn("absolute left-2 top-[94px] grid size-14 place-items-center rounded-2xl bg-white text-cobalt", float)}>
        <UserPlus className="size-5" strokeWidth={1.8} />
        <span className="absolute -bottom-6 whitespace-nowrap font-mono text-[10px] text-white/80">New sign-up</span>
      </motion.div>

      <div className="absolute left-[110px] top-[98px] grid size-12 place-items-center rounded-2xl bg-white/10 text-white ring-1 ring-white/30">
        <PixelArt mask={ICONS.sparkle} tile={1.8} variant="solid" className={cn(s >= 2 && s <= 6 && "animate-[spin_2.4s_linear_infinite]")} />
      </div>

      {JOBS.map((j, i) => {
        const on = s >= i + 4;
        return (
          <motion.div key={j.label} animate={on ? { x: [0, 4, 0] } : { x: 0 }} transition={{ duration: 0.4 }} className={cn("absolute left-[204px] h-10 w-[134px]", node(on), on && float)} style={{ top: j.y - 20 }}>
            <j.Icon className={cn("size-3.5 shrink-0", on && "text-cobalt")} />
            <span className="truncate text-[11px]">{j.label}</span>
            {on && <Check className="ml-auto size-3 shrink-0 text-emerald-500" strokeWidth={3.5} />}
          </motion.div>
        );
      })}
    </div>
  );
}

function Pulse({ d }: { d: string }) {
  return <motion.path d={d} stroke="#fff" strokeWidth="3" strokeLinecap="round" initial={{ pathLength: 0.18, pathOffset: 0, opacity: 1 }} animate={{ pathOffset: 1, opacity: [1, 1, 0] }} transition={{ duration: 0.75, ease: "easeInOut" }} />;
}

/* ---------- Website: one page, reflowing from desktop to phone ---------- */

function Website({ t }: { t: number }) {
  const phone = t % 2 === 1;
  const move = { duration: 0.9, ease } as const;
  const Block = ({ children, className }: { children?: ReactNode; className?: string }) => <span className={cn("block rounded", className)}>{children}</span>;
  return (
    <div className="absolute inset-0">
      <motion.div
        initial={false}
        animate={{ width: phone ? 122 : 268 }}
        transition={move}
        className={cn("absolute left-1/2 top-6 h-[172px] -translate-x-1/2 overflow-hidden rounded-xl bg-white", float)}
      >
        <div className="flex h-6 items-center gap-1 border-b border-cobalt/10 px-2.5">
          {[0, 1, 2].map((i) => <span key={i} className="size-1.5 shrink-0 rounded-full bg-cobalt/25" />)}
          <span className="ml-1.5 flex min-w-0 items-center gap-1 rounded bg-cobalt-soft px-1.5 py-0.5 font-mono text-[8.5px] text-cobalt">
            <Globe className="size-2 shrink-0" /> <span className="truncate">yourbrand.com</span>
          </span>
        </div>
        <motion.div
          animate={{ height: phone ? 148 : 82 }}
          initial={false}
          transition={move}
          className="relative bg-[linear-gradient(130deg,#0a1a9c,#3e58f2)] p-3"
        >
          <div className="w-[88px] space-y-1.5">
            <Block className="h-2.5 w-full bg-white" />
            <Block className="h-2.5 w-2/3 bg-white" />
            <Block className="h-1.5 w-5/6 bg-white/40" />
            <Block className="!mt-2.5 h-4 w-12 rounded-md bg-white" />
          </div>
          <motion.div
            initial={false}
            animate={phone ? { left: 14, top: 86, width: 94, height: 52 } : { left: 160, top: 12, width: 96, height: 58 }}
            transition={move}
            className="absolute grid place-items-center rounded-lg bg-white/15 text-white ring-1 ring-white/25"
          >
            <PixelArt mask={ICONS.sparkle} tile={2.6} variant="solid" />
          </motion.div>
        </motion.div>
        <div className="grid w-[268px] grid-cols-3 gap-2 p-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="space-y-1.5 rounded-lg bg-cobalt-soft p-2">
              <Block className="size-3.5 bg-cobalt/40" />
              <Block className="h-1.5 w-full bg-ink/15" />
              <Block className="h-1.5 w-2/3 bg-ink/10" />
            </div>
          ))}
        </div>
      </motion.div>

      <div className="absolute inset-x-0 bottom-3.5 flex justify-center gap-1.5">
        {["Fast", "Search-ready", phone ? "Phone" : "Desktop"].map((c, i) => (
          <span key={i} className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px]", i === 2 ? "bg-white text-cobalt" : "bg-white/15 text-white")}>
            <Check className="size-2.5" strokeWidth={3.5} /> {c}
          </span>
        ))}
      </div>
    </div>
  );
}
