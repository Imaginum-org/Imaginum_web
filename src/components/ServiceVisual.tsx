import type { JSX } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import type { ServiceVisual as Kind } from "@/data/services";
import { ICONS, PixelArt } from "./Pixel";

const view = { once: true, margin: "-40px" } as const;
const ease = [0.22, 1, 0.36, 1] as const;

/** Small illustrated UI scene for each service. Animates once in view. */
export default function ServiceVisual({ kind }: { kind: Kind }) {
  const scenes: Record<Kind, () => JSX.Element> = { mvp: Mvp, ai: Ai, platform: Platform, mobile: Mobile, automation: Automation, website: Website };
  const Scene = scenes[kind];
  return (
    <div className="dot-grid relative h-[200px] overflow-hidden rounded-2xl bg-cobalt-soft text-ink" style={{ ["--dot" as string]: "rgba(10,26,156,0.1)" }}>
      <Scene />
    </div>
  );
}

/** Idea → Launch timeline that fills in. */
function Mvp() {
  const steps = ["Idea", "Design", "Build", "Launch"];
  return (
    <div className="absolute inset-0 flex flex-col justify-center px-6">
      <div className="relative">
        <div className="absolute left-2 right-2 top-[11px] h-[3px] rounded bg-cobalt/15" />
        <motion.div
          className="absolute left-2 right-2 top-[11px] h-[3px] origin-left rounded bg-cobalt"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={view}
          transition={{ duration: 1.6, ease, delay: 0.2 }}
        />
        <div className="relative flex justify-between">
          {steps.map((s, i) => (
            <motion.div
              key={s}
              className="flex flex-col items-center gap-2"
              initial={{ opacity: 0.3 }}
              whileInView={{ opacity: 1 }}
              viewport={view}
              transition={{ delay: 0.3 + i * 0.4 }}
            >
              <span className={`grid size-6 place-items-center rounded-md ${i === 3 ? "bg-cobalt text-white" : "bg-white text-cobalt ring-1 ring-cobalt/20"}`}>
                {i === 3 ? <PixelArt mask={ICONS.rocket} tile={1.2} variant="solid" /> : <Check className="size-3.5" strokeWidth={3} />}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-ink/70">{s}</span>
            </motion.div>
          ))}
        </div>
      </div>
      <motion.div
        className="mx-auto mt-7 rounded-full bg-white px-3.5 py-1.5 text-[12px] shadow-sm"
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={view}
        transition={{ delay: 1.8 }}
      >
        🚀 Live with first users in week 6
      </motion.div>
    </div>
  );
}

/** A chat: question, typing, helpful answer. */
function Ai() {
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-2.5 px-5">
      <motion.div
        className="ml-auto max-w-[78%] rounded-2xl rounded-br-md bg-cobalt px-3.5 py-2 text-[12.5px] text-white"
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={view}
      >
        Which orders are delayed this week?
      </motion.div>
      <motion.div
        className="flex max-w-[86%] items-start gap-2"
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={view}
        transition={{ delay: 0.5 }}
      >
        <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-md bg-white text-cobalt ring-1 ring-cobalt/15">
          <PixelArt mask={ICONS.sparkle} tile={1.2} variant="solid" />
        </span>
        <div className="rounded-2xl rounded-bl-md bg-white px-3.5 py-2 text-[12.5px] shadow-sm">
          <motion.span initial={{ opacity: 1 }} whileInView={{ opacity: 0 }} viewport={view} transition={{ delay: 1.6, duration: 0.2 }} className="absolute">
            <span className="inline-flex gap-1 py-1.5">
              {[0, 1, 2].map((d) => (
                <span key={d} className="size-1.5 animate-bounce rounded-full bg-cobalt/50" style={{ animationDelay: `${d * 0.15}s` }} />
              ))}
            </span>
          </motion.span>
          <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={view} transition={{ delay: 1.8 }}>
            3 orders are late. I've drafted updates for each customer.
          </motion.span>
        </div>
      </motion.div>
    </div>
  );
}

/** Mini dashboard with growing bars. */
function Platform() {
  const bars = [38, 52, 44, 66, 58, 80, 92];
  return (
    <div className="absolute inset-x-5 bottom-0 top-6 flex overflow-hidden rounded-t-xl bg-white shadow-[0_10px_30px_-10px_rgba(10,26,156,0.35)]">
      <div className="flex w-12 flex-col gap-2 border-r border-cobalt/10 p-2.5">
        <span className="size-5 rounded-md bg-cobalt" />
        {[0, 1, 2].map((i) => <span key={i} className="h-1.5 rounded bg-cobalt/15" />)}
      </div>
      <div className="flex flex-1 flex-col p-3">
        <div className="flex items-center justify-between">
          <span className="text-[11px] text-ink/60">Active users</span>
          <span className="rounded bg-emerald-100 px-1.5 py-0.5 font-mono text-[10px] text-emerald-700">▲ growing</span>
        </div>
        <div className="mt-auto flex h-[100px] items-end gap-1.5">
          {bars.map((h, i) => (
            <motion.span
              key={i}
              className={`flex-1 origin-bottom rounded-t ${i === bars.length - 1 ? "bg-cobalt" : "bg-cobalt/25"}`}
              style={{ height: `${h}%` }}
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={view}
              transition={{ duration: 0.7, ease, delay: 0.1 + i * 0.08 }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/** Phone with a list and a notification sliding in. */
function Mobile() {
  return (
    <div className="absolute inset-0 flex items-end justify-center">
      <div className="relative h-[178px] w-[120px] rounded-t-[22px] border-[5px] border-b-0 border-ink bg-white px-2.5 pt-4">
        <span className="absolute left-1/2 top-1.5 h-1 w-8 -translate-x-1/2 rounded bg-ink/80" />
        {[0, 1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className="mt-2 flex items-center gap-1.5"
            initial={{ opacity: 0, x: -6 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={view}
            transition={{ delay: 0.15 + i * 0.1 }}
          >
            <span className={`size-5 shrink-0 rounded-md ${i === 0 ? "bg-cobalt" : "bg-cobalt/20"}`} />
            <span className="flex-1 space-y-1">
              <span className="block h-1.5 w-full rounded bg-ink/15" />
              <span className="block h-1.5 w-2/3 rounded bg-ink/10" />
            </span>
          </motion.div>
        ))}
      </div>
      <motion.div
        className="absolute right-[12%] top-6 flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-[11.5px] shadow-lg"
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={view}
        transition={{ delay: 0.9, type: "spring", stiffness: 200 }}
      >
        <span className="size-2 rounded-full bg-cobalt" /> New order received
      </motion.div>
      <motion.div
        className="absolute left-[10%] top-16 rounded-xl bg-white px-3 py-2 text-[11.5px] shadow-lg"
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={view}
        transition={{ delay: 1.3, type: "spring", stiffness: 200 }}
      >
        iOS · Android ✓
      </motion.div>
    </div>
  );
}

/** Three-step flow with a moving dashed connector. */
function Automation() {
  const nodes = ["Form submitted", "Synced to sheet", "Email sent"];
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-0 px-6">
      {nodes.map((n, i) => (
        <div key={n}>
          <motion.div
            className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[12.5px] ${i === 2 ? "bg-cobalt text-white" : "bg-white shadow-sm"}`}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={view}
            transition={{ delay: i * 0.45 }}
          >
            {n}
            <span className={`font-mono text-[10px] ${i === 2 ? "text-white/80" : "text-cobalt"}`}>{i === 2 ? "✓ done" : `step ${i + 1}`}</span>
          </motion.div>
          {i < nodes.length - 1 && (
            <svg className="ml-6 block h-4 w-2" viewBox="0 0 2 16" aria-hidden>
              <line x1="1" y1="0" x2="1" y2="16" stroke="#0a1a9c" strokeWidth="1.5" strokeDasharray="2 2" className="animate-dash" />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}

/** A browser with a landing page assembling. */
function Website() {
  const blocks = [
    { cls: "h-3 w-3/4 bg-ink/80", d: 0.1 },
    { cls: "h-3 w-1/2 bg-ink/80", d: 0.2 },
    { cls: "h-1.5 w-2/3 bg-ink/20", d: 0.35 },
    { cls: "h-1.5 w-1/2 bg-ink/20", d: 0.45 },
  ];
  return (
    <div className="absolute inset-x-5 bottom-0 top-6 overflow-hidden rounded-t-xl bg-white shadow-[0_10px_30px_-10px_rgba(10,26,156,0.35)]">
      <div className="flex h-6 items-center gap-1 border-b border-cobalt/10 px-2.5">
        {[0, 1, 2].map((i) => <span key={i} className="size-1.5 rounded-full bg-cobalt/25" />)}
        <span className="ml-auto rounded bg-emerald-100 px-1.5 font-mono text-[9px] text-emerald-700">SEO ✓</span>
      </div>
      <div className="flex gap-4 p-4">
        <div className="flex flex-1 flex-col gap-2">
          {blocks.map((b, i) => (
            <motion.span key={i} className={`block rounded ${b.cls}`} initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={view} transition={{ delay: b.d }} />
          ))}
          <motion.span
            className="mt-2 block h-6 w-20 rounded-md bg-cobalt"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={view}
            transition={{ delay: 0.65, type: "spring" }}
          />
        </div>
        <motion.div
          className="grid w-[38%] place-items-center rounded-lg bg-cobalt-soft text-cobalt"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={view}
          transition={{ delay: 0.5 }}
        >
          <PixelArt mask={ICONS.browser} tile={4} variant="solid" />
        </motion.div>
      </div>
    </div>
  );
}
