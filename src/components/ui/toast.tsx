import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ICONS, PixelArt, type IconName } from "../Pixel";

/**
 * Pixel toasts: a tiny event bus plus a <Toaster/> mounted once in the layout.
 * Call toast({ title, body, icon }) from anywhere.
 */
interface ToastItem {
  id: number;
  title: string;
  body?: string;
  icon?: IconName;
}

const listeners = new Set<(t: ToastItem) => void>();
let seq = 0;

export function toast(t: Omit<ToastItem, "id">) {
  const item = { ...t, id: ++seq };
  listeners.forEach((l) => l(item));
}

const LIFE = 3800;

/** Stepped 8-bit corners, `s` px per step. */
const pixelCorners = (s: number) =>
  `polygon(0 ${2 * s}px, ${s}px ${2 * s}px, ${s}px ${s}px, ${2 * s}px ${s}px, ${2 * s}px 0, calc(100% - ${2 * s}px) 0, calc(100% - ${2 * s}px) ${s}px, calc(100% - ${s}px) ${s}px, calc(100% - ${s}px) ${2 * s}px, 100% ${2 * s}px, 100% calc(100% - ${2 * s}px), calc(100% - ${s}px) calc(100% - ${2 * s}px), calc(100% - ${s}px) calc(100% - ${s}px), calc(100% - ${2 * s}px) calc(100% - ${s}px), calc(100% - ${2 * s}px) 100%, ${2 * s}px 100%, ${2 * s}px calc(100% - ${s}px), ${s}px calc(100% - ${s}px), ${s}px calc(100% - ${2 * s}px), 0 calc(100% - ${2 * s}px))`;

/** Motion that moves in hard steps, like a sprite. */
const stepped = (n: number) => (t: number) => Math.round(t * n) / n;

export function Toaster() {
  const [items, setItems] = useState<ToastItem[]>([]);

  useEffect(() => {
    const add = (t: ToastItem) => {
      // One toast at a time keeps it calm; a new one replaces the old.
      setItems([t]);
      window.setTimeout(() => setItems((all) => all.filter((x) => x.id !== t.id)), LIFE);
    };
    listeners.add(add);
    return () => {
      listeners.delete(add);
    };
  }, []);

  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[120] flex justify-center px-4 md:bottom-8">
      <AnimatePresence mode="wait">
        {items.map((t) => (
          <motion.div
            key={t.id}
            role="status"
            initial={{ y: 28, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ duration: 0.32, ease: stepped(5) }}
            className="pointer-events-auto w-full max-w-[420px] [filter:drop-shadow(5px_5px_0_rgba(3,8,69,0.35))]"
            onClick={() => setItems([])}
          >
            {/* Pixel border: an outer stepped plate in sky, inner plate in navy */}
            <div className="bg-cobalt-sky p-[3px]" style={{ clipPath: pixelCorners(3) }}>
              <div className="relative overflow-hidden bg-cobalt-deep" style={{ clipPath: pixelCorners(3) }}>
                <div className="dot-grid flex items-center gap-4 px-4 py-4 [--dot:rgba(255,255,255,0.08)]">
                  <span className="grid size-12 shrink-0 place-items-center bg-cobalt text-white" style={{ clipPath: pixelCorners(2) }}>
                    <PixelArt mask={ICONS[t.icon ?? "hourglass"]} tile={2.6} variant="solid" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-pixel text-[13px] font-bold uppercase tracking-[0.04em] text-white">
                      {t.title}
                      <span className="ml-1 animate-blink text-cobalt-sky">_</span>
                    </p>
                    {t.body && <p className="mt-1 text-[13.5px] leading-snug text-white/70">{t.body}</p>}
                  </div>
                </div>
                {/* Life bar that drains in pixel steps */}
                <div className="flex h-[5px] gap-[2px] bg-cobalt-deep px-[3px] pb-[3px]">
                  <motion.span
                    className="h-full origin-left bg-cobalt-sky"
                    style={{ width: "100%" }}
                    initial={{ scaleX: 1 }}
                    animate={{ scaleX: 0 }}
                    transition={{ duration: LIFE / 1000, ease: stepped(24) }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
