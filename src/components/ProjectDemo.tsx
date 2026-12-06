import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { BadgeCheck, Bike, BookOpen, Calculator, Check, CookingPot, FlaskConical, MapPin, Search, Shirt } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Animated product demos for the work cards, in the same language as the
 * service card scenes: a soft cobalt dot grid with small UI pieces on it.
 * Each demo loops only while it is on screen; with reduced motion it shows
 * one representative frame.
 */

const DOTS =
  "url(\"data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2714%27 height=%2714%27%3E%3Ccircle cx=%277%27 cy=%277%27 r=%271%27 fill=%27%230a1a9c%27 fill-opacity=%27.12%27/%3E%3C/svg%3E\")";

function Stage({ children, stageRef }: { children: ReactNode; stageRef: RefObject<HTMLDivElement | null> }) {
  return (
    <div ref={stageRef} className="dot-grid absolute inset-0 bg-cobalt-soft text-ink" style={{ ["--dot-img" as string]: DOTS }}>
      {children}
    </div>
  );
}

/** A counter that ticks every `ms` while the element is in view. */
function useTicker(ref: RefObject<HTMLElement | null>, ms: number, still: number) {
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

const Keycap = ({ children }: { children: ReactNode }) => (
  <kbd className="rounded-[5px] border border-b-2 border-cobalt/20 bg-white px-1.5 py-px font-mono text-[9.5px] text-ink/70">{children}</kbd>
);

/* ------------------------------------------------------------------ */
/* Termium: agents side by side, one needs you, edits land live.       */
/* ------------------------------------------------------------------ */

type AgentState = "Working" | "Needs you" | "Done" | "Idle";

const STATE_STYLE: Record<AgentState, string> = {
  Working: "bg-cobalt-soft text-cobalt",
  "Needs you": "bg-amber-100 text-amber-700",
  Done: "bg-emerald-100 text-emerald-700",
  Idle: "bg-ink/[0.06] text-ink/50",
};

const TERM_LINES = [
  { t: "> Add rate limiting to the public API", c: "text-white" },
  { t: "✻ Reading src/server.ts", c: "text-white/60" },
  { t: "✻ Editing src/limit.ts", c: "text-white/60" },
  { t: "✻ Running tests…", c: "text-white/60" },
  { t: "✓ 7 passed · 1 warning", c: "text-emerald-300" },
];

export function TermiumDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const s = useTicker(ref, 1100, 4) % 9;

  const agents: { name: string; repo: string; state: AgentState }[] = [
    { name: "Claude Code", repo: "acme-web", state: s < 5 ? "Working" : "Done" },
    { name: "Codex", repo: "acme-web", state: s < 2 || s > 7 ? "Working" : "Needs you" },
    { name: "Gemini CLI", repo: "api", state: s < 1 ? "Idle" : "Working" },
  ];
  const lines = TERM_LINES.slice(0, Math.min(s + 1, TERM_LINES.length));
  const toast =
    s >= 2 && s <= 4
      ? { key: "codex", title: "Codex needs you", body: "acme-web · wants to run a command", dot: "bg-amber-400" }
      : s >= 5 && s <= 7
        ? { key: "claude", title: "Claude Code finished", body: "acme-web · 2m 14s", dot: "bg-emerald-500" }
        : null;

  return (
    <Stage stageRef={ref}>
      <div className="absolute inset-x-[6%] bottom-0 top-[12%] flex flex-col overflow-hidden rounded-t-xl bg-white shadow-[0_24px_60px_-24px_rgba(10,26,156,0.45)] ring-1 ring-cobalt/10">
        {/* Title bar */}
        <div className="flex h-8 shrink-0 items-center gap-2 border-b border-cobalt/10 bg-[#f7f8fd] px-3">
          <span className="grid size-4 place-items-center rounded bg-ink font-mono text-[8px] font-bold text-white">&gt;_</span>
          <span className="text-[11.5px] font-medium">Termium</span>
          <span className="ml-2 hidden items-center gap-1 sm:flex">
            <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[10px] text-ink/70 ring-1 ring-cobalt/10">acme-web</span>
            <span className="px-2 py-0.5 font-mono text-[10px] text-ink/40">api</span>
          </span>
          <span className="ml-auto flex gap-3 font-mono text-[10px] text-ink/35">
            <span>—</span>
            <span>▢</span>
            <span>✕</span>
          </span>
        </div>

        <div className="flex min-h-0 flex-1">
          {/* Agents sidebar */}
          <div className="hidden w-[36%] max-w-[220px] shrink-0 flex-col gap-1.5 border-r border-cobalt/10 p-2.5 sm:flex">
            <p className="px-1 pb-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink/45">Agents</p>
            {agents.map((a, i) => (
              <div key={a.name} className={cn("rounded-lg px-2.5 py-2", i === 0 ? "bg-cobalt-soft/70" : "bg-white")}>
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-[11.5px] font-medium">{a.name}</span>
                  <motion.span
                    key={a.state}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={cn("inline-flex shrink-0 items-center gap-1 rounded-full px-1.5 py-0.5 font-mono text-[8.5px] uppercase tracking-wide", STATE_STYLE[a.state])}
                  >
                    {(a.state === "Working" || a.state === "Needs you") && <span className="size-1 animate-pulse rounded-full bg-current" />}
                    {a.state}
                  </motion.span>
                </div>
                <p className="mt-0.5 font-mono text-[9.5px] text-ink/40">{a.repo}</p>
              </div>
            ))}
            <AnimatePresence>
              {s >= 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-auto flex items-center gap-1.5 rounded-lg border border-dashed border-cobalt/20 px-2.5 py-2 text-[10.5px] text-ink/60"
                >
                  <span className="grid size-3.5 place-items-center rounded bg-cobalt text-white">
                    <Check className="size-2.5" strokeWidth={3} />
                  </span>
                  Checkpoint saved
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Terminal + code view */}
          <div className="flex min-w-0 flex-1 flex-col gap-2 p-2.5">
            <div className="flex-1 overflow-hidden rounded-lg bg-ink p-3 font-mono text-[10.5px] leading-[1.7] sm:text-[11px]">
              <p className="text-white/35">PS C:\code\acme-web&gt; claude</p>
              {lines.map((l) => (
                <motion.p key={l.t} initial={{ opacity: 0, x: -4 }} animate={{ opacity: 1, x: 0 }} className={cn("truncate", l.c)}>
                  {l.t}
                </motion.p>
              ))}
              <span className="inline-block h-3 w-1.5 translate-y-0.5 animate-blink bg-white/80" />
            </div>

            <div className="hidden shrink-0 overflow-hidden rounded-lg ring-1 ring-cobalt/10 md:block">
              <div className="flex items-center justify-between border-b border-cobalt/10 bg-[#f7f8fd] px-3 py-1.5">
                <span className="font-mono text-[10px] text-ink/60">src/server.ts</span>
                <span className="font-mono text-[9.5px] uppercase tracking-wide text-ink/40">Code view</span>
              </div>
              <div className="py-1.5 font-mono text-[10.5px] leading-[1.75]">
                <CodeLine n={1}>import express from &apos;express&apos;;</CodeLine>
                <CodeLine n={2} added={s >= 3}>import {"{ rateLimit }"} from &apos;./limit&apos;;</CodeLine>
                <CodeLine n={3}>const app = express();</CodeLine>
                <CodeLine n={4} added={s >= 4}>app.use(rateLimit({"{ max: 100 }"}));</CodeLine>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Notification */}
      <AnimatePresence mode="wait">
        {toast && (
          <motion.div
            key={toast.key}
            initial={{ opacity: 0, y: -10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="absolute right-[3%] top-[4%] z-10 w-[min(250px,62%)] rounded-xl bg-white px-3.5 py-2.5 shadow-[0_16px_40px_-14px_rgba(10,26,156,0.45)] ring-1 ring-cobalt/10"
          >
            <p className="flex items-center gap-2 text-[12px] font-medium">
              <span className={cn("size-2 rounded-full", toast.dot)} />
              {toast.title}
            </p>
            <p className="mt-0.5 truncate font-mono text-[10px] text-ink/50">{toast.body}</p>
            {toast.key === "codex" && (
              <p className="mt-1.5 flex items-center gap-1 text-[10px] text-ink/50">
                <Keycap>Ctrl</Keycap>+<Keycap>Shift</Keycap>+<Keycap>J</Keycap>
                <span className="ml-1">jump to it</span>
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </Stage>
  );
}

function CodeLine({ n, added, children }: { n: number; added?: boolean; children: ReactNode }) {
  if (added === false) return null;
  return (
    <motion.div
      initial={added ? { opacity: 0, backgroundColor: "rgba(16,185,129,0.35)" } : false}
      animate={added ? { opacity: 1, backgroundColor: "rgba(16,185,129,0.12)" } : undefined}
      transition={{ duration: 0.6 }}
      className={cn("flex gap-3 px-3", added ? "text-emerald-800" : "text-ink/70")}
    >
      <span className="w-3 text-right text-ink/30">{n}</span>
      <span className="w-2 text-emerald-600">{added ? "+" : ""}</span>
      <span className="truncate">{children}</span>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* KeyKO: every word typed is a punch.                                 */
/* ------------------------------------------------------------------ */

const WORDS = ["jab", "hook", "counter", "uppercut", "swing"];
const dmg = (w: string) => 8 + w.length * 3;

interface Frame {
  wi: number; // current word
  ci: number; // letters typed in it
  cpu: number;
  you: number;
  hits: number;
  hurt: number;
  ko: boolean;
}

/** The whole bout, precomputed: the demo just plays frames in a loop. */
const FRAMES: Frame[] = (() => {
  const f: Frame[] = [];
  let cpu = 100;
  let you = 100;
  let hits = 0;
  let hurt = 0;
  WORDS.forEach((w, wi) => {
    for (let ci = 0; ci <= w.length; ci++) f.push({ wi, ci, cpu, you, hits, hurt, ko: false });
    cpu = Math.max(0, cpu - dmg(w));
    hits++;
    for (let k = 0; k < 3; k++) f.push({ wi: wi + 1, ci: 0, cpu, you, hits, hurt, ko: cpu === 0 });
    if (wi === 1) {
      // the CPU lands one back
      you -= 14;
      hurt++;
      for (let k = 0; k < 3; k++) f.push({ wi: wi + 1, ci: 0, cpu, you, hits, hurt, ko: false });
    }
  });
  for (let k = 0; k < 18; k++) f.push({ ...f[f.length - 1], ko: true });
  return f;
})();

const BLUE = "#0a1a9c";
const RED = "#d6453d";
const GUARD = "M70 47 L80 51 L84 42";
const PUNCH = "M70 47 L84 46 L99 45";

/** The lead arm: snaps out to PUNCH each time `strikes` goes up, then back to guard. */
function Arm({ strikes }: { strikes: number }) {
  return (
    <g key={strikes}>
      <motion.path d={GUARD} initial={strikes ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={{ duration: 0.12, delay: 0.22 }} />
      {strikes > 0 && <motion.path d={PUNCH} initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ duration: 0.12, delay: 0.22 }} />}
    </g>
  );
}

/** A stick fighter facing right, standing at x = 70. */
function Stickman({ color, arm }: { color: string; arm: ReactNode }) {
  return (
    <g stroke={color} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <circle cx={70} cy={33} r={7} />
      <path d="M70 40 L69 64" />
      <path d="M69 64 L61 86 M69 64 L79 86" />
      <path d="M70 47 L62 54 L67 45" />
      {arm}
    </g>
  );
}

export function KeykoDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const t = useTicker(ref, 105, 24);
  const fr = FRAMES[t % FRAMES.length];
  const word = WORDS[fr.wi];
  const lastHit = WORDS[fr.hits - 1];

  return (
    <Stage stageRef={ref}>
      <div className="absolute inset-x-[6%] bottom-0 top-[12%] flex flex-col overflow-hidden rounded-t-xl bg-[#fbf7ee] shadow-[0_24px_60px_-24px_rgba(10,26,156,0.45)] ring-1 ring-cobalt/10">
        {/* HUD */}
        <div className="flex shrink-0 items-center gap-3 border-b border-ink/10 px-3 py-2.5 sm:px-4">
          <HpBar label="You" value={fr.you} color={BLUE} />
          <div className="shrink-0 text-center">
            <p className="font-pixel text-[10px] font-bold uppercase text-ink/70">Round 1</p>
            <p className="font-mono text-[9.5px] text-ink/45">Backyard Brawl</p>
          </div>
          <HpBar label="CPU" value={fr.cpu} color={RED} flip />
        </div>

        {/* Ring */}
        <div className="relative min-h-0 flex-1">
          <svg viewBox="0 0 200 100" preserveAspectRatio="xMidYMax meet" className="absolute inset-0 h-full w-full" aria-hidden>
            {/* crowd */}
            {Array.from({ length: 16 }, (_, i) => (
              <circle key={i} cx={8 + i * 12.3} cy={i % 2 ? 14 : 18} r={3.2} fill="none" stroke="#1b1b1f" strokeOpacity={0.12} strokeWidth={1.2} />
            ))}
            {/* hand-drawn ring floor and ropes */}
            <path d="M8 87 C50 85 150 89 192 86" stroke="#1b1b1f" strokeOpacity={0.55} strokeWidth={1.6} fill="none" strokeLinecap="round" />
            <path d="M14 30 C70 28 130 31 186 29 M12 50 C70 48 130 51 188 49" stroke={RED} strokeOpacity={0.18} strokeWidth={1.2} fill="none" />

            {/* You */}
            <motion.g key={`you-${fr.hurt}`} initial={fr.hurt ? { x: -7 } : false} animate={{ x: 0 }} transition={{ duration: 0.35 }}>
              <Stickman
                color={BLUE}
                arm={<Arm strikes={fr.hits} />}
              />
            </motion.g>

            {/* CPU, mirrored */}
            <motion.g
              animate={fr.ko ? { rotate: 72, x: 10, y: 2 } : { rotate: 0, x: 0, y: 0 }}
              transition={{ type: "spring", stiffness: 120, damping: 14 }}
              style={{ originX: 0.5, originY: 1 }}
            >
              <motion.g key={`cpu-${fr.hits}`} initial={fr.hits ? { x: 7 } : false} animate={{ x: 0 }} transition={{ duration: 0.35, delay: 0.05 }}>
                <g transform="translate(200 0) scale(-1 1)">
                  <Stickman color={RED} arm={<Arm strikes={fr.hurt} />} />
                </g>
              </motion.g>
            </motion.g>
          </svg>

          {/* Damage pop */}
          <AnimatePresence>
            {fr.hits > 0 && !fr.ko && (
              <motion.span
                key={fr.hits}
                initial={{ opacity: 1, y: 0 }}
                animate={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.9 }}
                className="absolute right-[30%] top-[18%] font-pixel text-[13px] font-bold"
                style={{ color: RED }}
              >
                -{lastHit ? dmg(lastHit) : 0}
              </motion.span>
            )}
          </AnimatePresence>

          {/* Combo */}
          {fr.hits >= 2 && !fr.ko && (
            <span className="absolute left-3 top-2 -rotate-3 rounded-md bg-white px-2 py-1 font-pixel text-[10px] font-bold uppercase text-cobalt shadow-sm">
              x{fr.hits} combo
            </span>
          )}

          <AnimatePresence>
            {fr.ko && (
              <motion.div
                initial={{ opacity: 0, scale: 2.2, rotate: -8 }}
                animate={{ opacity: 1, scale: 1, rotate: -6 }}
                exit={{ opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 16 }}
                className="absolute inset-0 grid place-items-center"
              >
                <span className="font-pixel text-[clamp(2.2rem,6vw,3.6rem)] font-bold leading-none" style={{ color: RED, textShadow: "3px 3px 0 #fbf7ee, 5px 5px 0 rgba(27,27,31,0.15)" }}>
                  K.O.!
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Typing line */}
        <div className="flex shrink-0 items-center justify-between gap-3 border-t border-ink/10 bg-white/70 px-3 py-2.5 sm:px-4">
          <div className="flex min-w-0 items-baseline gap-3 font-mono text-[14px] sm:text-[16px]">
            {word ? (
              <>
                <span>
                  <span className="text-cobalt">{word.slice(0, fr.ci)}</span>
                  <span className="inline-block h-[1.05em] w-[2px] translate-y-[3px] animate-blink bg-cobalt" />
                  <span className="text-ink/35">{word.slice(fr.ci)}</span>
                </span>
                {WORDS.slice(fr.wi + 1, fr.wi + 3).map((w) => (
                  <span key={w} className="hidden text-ink/20 sm:inline">{w}</span>
                ))}
              </>
            ) : (
              <span className="text-ink/45">You win the bout 🏆</span>
            )}
          </div>
          <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-ink/45">1 word = 1 hit</span>
        </div>
      </div>
    </Stage>
  );
}

function HpBar({ label, value, color, flip }: { label: string; value: number; color: string; flip?: boolean }) {
  return (
    <div className={cn("flex min-w-0 flex-1 flex-col gap-1", flip && "items-end")}>
      <span className="font-pixel text-[9.5px] font-bold uppercase" style={{ color }}>
        {label}
      </span>
      <div className="h-2 w-full overflow-hidden rounded-full border border-ink/15 bg-white">
        <div
          className={cn("h-full rounded-full transition-[width] duration-300 ease-out", flip && "ml-auto")}
          style={{ width: `${value}%`, background: color }}
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Glyph: an AI agent CLI assembled from Glyph's terminal components.  */
/* ------------------------------------------------------------------ */

const G = {
  bg: "#09090D",
  surface: "#14141C",
  border: "#33333F",
  fg: "#E4E4EC",
  muted: "#A0A0B4",
  subtle: "#62627A",
  accent: "#A78BFA",
  success: "#6EE7A8",
  warning: "#FBC56A",
  danger: "#FB7185",
  addedBg: "#0F2A1E",
  removedBg: "#311622",
  gradient: "linear-gradient(90deg,#7DD3FC,#A78BFA,#F472B6)",
};

/** Which Glyph component is on screen at each step. */
const GLYPH_TAGS = ["PromptInput", "ThinkingIndicator", "ToolCall", "ToolCall", "DiffView", "DiffView", "PermissionPrompt", "PermissionPrompt", "ChatMessage"];

function ToolLine({ name, arg, result, running }: { name: string; arg: string; result?: ReactNode; running: boolean }) {
  return (
    <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}>
      <p className="truncate">
        <span className={running ? "animate-pulse" : ""} style={{ color: running ? G.warning : G.success }}>●</span>{" "}
        <b style={{ color: G.fg }}>{name}</b>
        <span style={{ color: G.muted }}>({arg})</span>
      </p>
      {!running && result && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pl-3" style={{ color: G.muted }}>
          <span style={{ color: G.subtle }}>⎿ </span>
          {result}
        </motion.div>
      )}
    </motion.div>
  );
}

export function GlyphDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const s = useTicker(ref, 1050, 8) % 12;
  const tag = GLYPH_TAGS[Math.min(s, GLYPH_TAGS.length - 1)];

  return (
    <Stage stageRef={ref}>
      <div
        className="absolute inset-x-[6%] bottom-0 top-[12%] flex flex-col overflow-hidden rounded-t-xl shadow-[0_24px_60px_-24px_rgba(10,26,156,0.55)] ring-1 ring-black/20"
        style={{ background: G.bg, color: G.fg }}
      >
        {/* Window chrome */}
        <div className="flex h-8 shrink-0 items-center gap-1.5 border-b px-3" style={{ borderColor: G.border, background: G.surface }}>
          <span className="size-2 rounded-full bg-[#ff5f57]" />
          <span className="size-2 rounded-full bg-[#febc2e]" />
          <span className="size-2 rounded-full bg-[#28c840]" />
          <span className="mx-auto font-mono text-[10px]" style={{ color: G.subtle }}>
            acme-cli — glyph agent
          </span>
        </div>

        {/* Header banner */}
        <div className="flex shrink-0 items-center justify-between px-4 pt-3 font-mono text-[11px]">
          <span className="font-bold text-transparent [-webkit-background-clip:text] [background-clip:text]" style={{ backgroundImage: G.gradient }}>
            ✦ Glyph Agent
          </span>
          <span style={{ color: G.subtle }}>v0.2 · demo</span>
        </div>

        {/* Transcript: newest at the bottom, older lines scroll off the top */}
        <div className="flex min-h-0 flex-1 flex-col justify-end gap-2 overflow-hidden px-4 pb-2 font-mono text-[10.5px] leading-[1.6] sm:text-[11px]">
          <p className="truncate">
            <span style={{ color: G.accent }}>❯</span> Make the services table responsive
          </p>

          {s === 1 && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="truncate">
              <span className="animate-pulse" style={{ color: G.accent }}>✻</span>{" "}
              <span className="text-transparent [-webkit-background-clip:text] [background-clip:text]" style={{ backgroundImage: G.gradient }}>
                Thinking…
              </span>{" "}
              <span style={{ color: G.subtle }}>3s · ↓ 1.2k tokens · esc to interrupt</span>
            </motion.p>
          )}

          {s >= 2 && <ToolLine name="Read" arg="src/components/table.tsx" result="Read 186 lines" running={s === 2} />}
          {s >= 3 && <ToolLine name="Search" arg="stackBelow|stacked" result="Found 4 matches in 2 files" running={s === 3} />}
          {s >= 4 && (
            <ToolLine
              name="Update"
              arg="src/components/table.tsx"
              running={s === 4}
              result={
                <>
                  Updated with 2 additions and 1 removal
                  <div className="mt-1 hidden overflow-hidden rounded sm:block">
                    <p className="truncate px-2" style={{ background: G.removedBg, color: G.danger }}>- if (width &lt; 80) stacked = true;</p>
                    <p className="truncate px-2" style={{ background: G.addedBg, color: G.success }}>+ const {"{ below }"} = useBreakpoint();</p>
                    <p className="truncate px-2" style={{ background: G.addedBg, color: G.success }}>+ const stacked = below(&apos;md&apos;);</p>
                  </div>
                </>
              }
            />
          )}

          <AnimatePresence>
            {(s === 6 || s === 7) && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0 } }}
                className="rounded-lg border px-3 py-2"
                style={{ borderColor: G.accent }}
              >
                <p style={{ color: G.fg }}>
                  <b>Bash command</b>
                </p>
                <p className="truncate pl-2" style={{ color: G.warning }}>pnpm test --run</p>
                <p className="truncate pl-2" style={{ color: G.subtle }}>Run the test suite to verify the change</p>
                <div className="mt-1.5 flex flex-wrap gap-x-4">
                  {["Yes", "Yes, always", "No"].map((o, i) => (
                    <span key={o} style={{ color: i === 0 ? G.accent : G.muted }}>
                      {i === 0 ? "❯ " : "  "}
                      {i + 1}. {o}
                      {i === 0 && s === 7 && <span style={{ color: G.success }}> ✓</span>}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {s >= 8 && (
            <>
              <ToolLine name="Bash" arg="pnpm test --run" result="128 passed" running={false} />
              <motion.p initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="truncate">
                <span style={{ color: G.success }}>✓</span> All <b>128 tests</b> pass
              </motion.p>
            </>
          )}
        </div>

        {/* Prompt input + context meter */}
        <div className="shrink-0 px-3 pb-3">
          <div className="flex items-center gap-2 rounded-lg border px-3 py-2 font-mono text-[10.5px]" style={{ borderColor: G.border }}>
            <span style={{ color: G.accent }}>❯</span>
            <span style={{ color: G.subtle }}>Reply…  (/ for commands)</span>
            <span className="inline-block h-3 w-1.5 animate-blink" style={{ background: G.fg }} />
          </div>
          <div className="mt-1.5 flex items-center justify-between gap-3 px-1 font-mono text-[9.5px]" style={{ color: G.subtle }}>
            <span className="hidden sm:inline">? for shortcuts</span>
            <span className="flex items-center gap-1.5">
              context
              <span className="relative h-1 w-16 overflow-hidden rounded-full" style={{ background: G.border }}>
                <span
                  className="absolute inset-y-0 left-0 rounded-full transition-[width] duration-700"
                  style={{ width: `${18 + Math.min(s, 8) * 6}%`, backgroundImage: G.gradient }}
                />
              </span>
              {18 + Math.min(s, 8) * 6}%
            </span>
          </div>
        </div>
      </div>

      {/* The component on screen right now */}
      <AnimatePresence mode="wait">
        <motion.span
          key={tag}
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          className="absolute right-[3%] top-[4%] z-10 inline-flex items-center gap-2 rounded-xl bg-white px-3 py-2 font-mono text-[11px] text-ink shadow-[0_16px_40px_-14px_rgba(10,26,156,0.45)] ring-1 ring-cobalt/10"
        >
          <span className="size-2 rounded-full" style={{ backgroundImage: G.gradient }} />
          &lt;{tag} /&gt;
        </motion.span>
      </AnimatePresence>
    </Stage>
  );
}

/* ------------------------------------------------------------------ */
/* Unideals: find it on campus, chat, deal done.                       */
/* ------------------------------------------------------------------ */

const U = { brand: "#4b4ef0", deep: "#3b3ff5", soft: "#eef0ff" };

const LISTINGS = [
  { key: "calc", name: "Casio fx-991EX", price: "₹650", meta: "Electronics · 2d", Icon: Calculator, tint: "bg-sky-100 text-sky-600" },
  { key: "cycle", name: "Hero Sprint cycle", price: "₹2,400", meta: "Vehicles · 5h", Icon: Bike, tint: "bg-violet-100 text-violet-600" },
  { key: "book", name: "Engg. Drawing kit", price: "₹180", meta: "Study Material · 1d", Icon: BookOpen, tint: "bg-amber-100 text-amber-600" },
  { key: "kettle", name: "Electric kettle", price: "₹299", meta: "Hostel Essentials · 3h", Icon: CookingPot, tint: "bg-rose-100 text-rose-500" },
  { key: "coat", name: "Lab coat (M)", price: "₹220", meta: "Lab Equipment · 1d", Icon: FlaskConical, tint: "bg-emerald-100 text-emerald-600" },
  { key: "hoodie", name: "Riviera hoodie", price: "₹349", meta: "Clothing · 4d", Icon: Shirt, tint: "bg-indigo-100 text-indigo-500" },
];

export function UnidealsDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const s = useTicker(ref, 1150, 5) % 10;
  const query = s >= 1 ? "cycle" : "";
  const sold = s >= 5;

  return (
    <Stage stageRef={ref}>
      <div className="absolute inset-x-[6%] bottom-0 top-[12%] flex flex-col overflow-hidden rounded-t-xl bg-white shadow-[0_24px_60px_-24px_rgba(10,26,156,0.45)] ring-1 ring-cobalt/10">
        {/* App bar */}
        <div className="flex h-11 shrink-0 items-center gap-2.5 border-b border-cobalt/10 px-3">
          <span className="grid size-6 place-items-center rounded-lg text-[12px] font-bold text-white" style={{ background: U.brand }}>
            U
          </span>
          <span className="hidden text-[12.5px] font-medium sm:inline">Unideals</span>
          <span className="hidden items-center gap-1 rounded-full bg-ink/[0.04] px-2 py-1 text-[10px] text-ink/60 md:inline-flex">
            <MapPin className="size-3" /> VIT Vellore
          </span>
          <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-lg bg-ink/[0.04] px-2.5 py-1.5 text-[11px]">
            <Search className="size-3 shrink-0 text-ink/40" />
            {query ? (
              <motion.span key="q" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="truncate text-ink">
                {query}
                <span className="ml-px inline-block h-3 w-px translate-y-0.5 animate-blink bg-ink" />
              </motion.span>
            ) : (
              <span className="truncate text-ink/40">Search for &ldquo;textbooks&rdquo;</span>
            )}
          </div>
          <span className="shrink-0 rounded-lg px-2.5 py-1.5 text-[10.5px] font-medium text-white" style={{ background: U.brand }}>
            Sell
          </span>
        </div>

        {/* Categories */}
        <div className="flex shrink-0 gap-1.5 overflow-hidden px-3 pt-2.5">
          {["All", "Electronics", "Study Material", "Hostel Essentials", "Vehicles"].map((c, i) => (
            <span
              key={c}
              className={cn("shrink-0 rounded-full px-2.5 py-1 text-[10px]", i === 0 ? "text-white" : "bg-ink/[0.04] text-ink/60")}
              style={i === 0 ? { background: U.brand } : undefined}
            >
              {c}
            </span>
          ))}
        </div>

        {/* Listings */}
        <div className="grid min-h-0 flex-1 auto-rows-max grid-cols-2 content-start gap-2.5 overflow-hidden p-3 sm:grid-cols-3">
          {LISTINGS.map((l, i) => {
            const picked = query && l.key === "cycle";
            const dim = query && !picked;
            return (
              <motion.div
                key={l.key}
                animate={{ opacity: dim ? 0.4 : 1, scale: picked ? 1.03 : 1 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className={cn("relative flex flex-col overflow-hidden rounded-xl bg-white ring-1", picked ? "ring-2" : "ring-cobalt/10", i === 2 && "hidden sm:flex")}
                style={picked ? { ["--tw-ring-color" as string]: U.brand } : undefined}
              >
                <div className={cn("grid aspect-[16/9] place-items-center", l.tint)}>
                  <l.Icon className="size-6 sm:size-7" strokeWidth={1.6} />
                </div>
                <div className="px-2.5 py-2">
                  <p className="truncate text-[11.5px] font-medium">{l.name}</p>
                  <div className="mt-0.5 flex items-center justify-between gap-1">
                    <span className="text-[12px] font-semibold" style={{ color: U.brand }}>{l.price}</span>
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-50 px-1.5 py-px text-[8.5px] text-emerald-700">
                      <BadgeCheck className="size-2.5" /> Verified
                    </span>
                  </div>
                  <p className="mt-0.5 hidden truncate text-[9.5px] text-ink/40 md:block">{l.meta}</p>
                </div>
                <AnimatePresence>
                  {picked && sold && (
                    <motion.span
                      initial={{ opacity: 0, scale: 1.8, rotate: -4 }}
                      animate={{ opacity: 1, scale: 1, rotate: -12 }}
                      exit={{ opacity: 0 }}
                      transition={{ type: "spring", stiffness: 320, damping: 18 }}
                      className="absolute left-1/2 top-[30%] -translate-x-1/2 rounded-md border-2 border-emerald-600 bg-white/90 px-2 py-0.5 font-pixel text-[13px] font-bold text-emerald-600"
                    >
                      SOLD
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Chat */}
      <div className="absolute bottom-[6%] right-[3%] z-10 flex w-[min(250px,64%)] flex-col items-end gap-1.5">
        <AnimatePresence>
          {s >= 2 && (
            <motion.div
              key="buyer"
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="w-full rounded-2xl rounded-bl-md bg-white px-3 py-2 shadow-[0_16px_40px_-14px_rgba(10,26,156,0.45)] ring-1 ring-cobalt/10"
            >
              <p className="flex items-center gap-1.5 text-[10.5px] font-medium">
                Kamal <BadgeCheck className="size-3 text-emerald-600" />
                <span className="ml-auto font-normal text-ink/40">now</span>
              </p>
              <p className="mt-0.5 text-[11.5px] leading-snug text-ink/80">Is the cycle still available? I can meet at SJT after 4.</p>
            </motion.div>
          )}
          {s === 3 && (
            <motion.div key="typing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0 } }} className="rounded-2xl rounded-br-md px-3 py-2" style={{ background: U.brand }}>
              <span className="inline-flex gap-1">
                {[0, 1, 2].map((d) => (
                  <span key={d} className="size-1.5 animate-bounce rounded-full bg-white/80" style={{ animationDelay: `${d * 0.15}s` }} />
                ))}
              </span>
            </motion.div>
          )}
          {s >= 4 && (
            <motion.div
              key="seller"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="max-w-[85%] rounded-2xl rounded-br-md px-3 py-2 text-[11.5px] text-white"
              style={{ background: U.brand }}
            >
              Yes! See you at SJT 👍
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Deal toast */}
      <AnimatePresence>
        {sold && (
          <motion.span
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute right-[3%] top-[4%] z-10 inline-flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-[11.5px] font-medium shadow-[0_16px_40px_-14px_rgba(10,26,156,0.45)] ring-1 ring-cobalt/10"
          >
            <span className="grid size-4 place-items-center rounded-full bg-emerald-500 text-white">
              <Check className="size-2.5" strokeWidth={3} />
            </span>
            Deal done · ₹2,400
          </motion.span>
        )}
      </AnimatePresence>
    </Stage>
  );
}
