import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTicker } from "./ui/motion";

/** Glyph has no public site yet, so its screen is live: an AI agent CLI assembled from Glyph's terminal components. */

/** Drawn at this width, then scaled to the MacBook's screen. */
const DESIGN = 960;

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


export default function GlyphScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const s = useTicker(ref, 1050, 8) % 12;
  const tag = GLYPH_TAGS[Math.min(s, GLYPH_TAGS.length - 1)];
  const [box, setBox] = useState({ scale: 0.6, h: 560 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      const scale = el.clientWidth / DESIGN;
      if (scale > 0) setBox({ scale, h: el.clientHeight / scale });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden" style={{ background: G.bg }}>
      <div className="absolute left-0 top-0 flex origin-top-left flex-col" style={{ width: DESIGN, height: box.h, transform: `scale(${box.scale})`, color: G.fg }}>
      {/* Header banner */}
      <div className="flex shrink-0 items-center justify-between px-7 pt-5 font-mono text-[17px]">
        <span className="font-bold text-transparent [-webkit-background-clip:text] [background-clip:text]" style={{ backgroundImage: G.gradient }}>
          ✦ Glyph Agent
        </span>
        <span style={{ color: G.subtle }}>v0.2 · demo</span>
      </div>

      {/* Transcript: newest at the bottom, older lines scroll off the top */}
      <div className="flex min-h-0 flex-1 flex-col justify-end gap-2 overflow-hidden px-7 pb-3 font-mono text-[16.5px] leading-[1.6]">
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
                <div className="mt-1.5 overflow-hidden rounded">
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
      <div className="shrink-0 px-6 pb-5">
        <div className="flex items-center gap-2 rounded-lg border px-4 py-3 font-mono text-[16px]" style={{ borderColor: G.border }}>
          <span style={{ color: G.accent }}>❯</span>
          <span style={{ color: G.subtle }}>Reply…  (/ for commands)</span>
          <span className="inline-block h-5 w-2.5 animate-blink" style={{ background: G.fg }} />
        </div>
        <div className="mt-1.5 flex items-center justify-between gap-3 px-1 font-mono text-[14px]" style={{ color: G.subtle }}>
          <span className="inline">? for shortcuts</span>
          <span className="flex items-center gap-1.5">
            context
            <span className="relative h-1.5 w-28 overflow-hidden rounded-full" style={{ background: G.border }}>
              <span
                className="absolute inset-y-0 left-0 rounded-full transition-[width] duration-700"
                style={{ width: `${18 + Math.min(s, 8) * 6}%`, backgroundImage: G.gradient }}
              />
            </span>
            {18 + Math.min(s, 8) * 6}%
          </span>
        </div>
      </div>

        {/* The Glyph component on screen right now */}
        <AnimatePresence mode="wait">
          <motion.span
            key={tag}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="absolute right-7 top-16 inline-flex items-center gap-2.5 rounded-xl bg-white px-4 py-2.5 font-mono text-[16px] text-ink"
          >
            <span className="size-2.5 rounded-full" style={{ backgroundImage: G.gradient }} />
            &lt;{tag} /&gt;
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}
