import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { NAV } from "@/data/site";
import { cn } from "@/lib/utils";
import { smooth } from "@/lib/smooth";
import { useIntroDone } from "@/lib/intro";
import { useAccount } from "@/lib/auth";
import { Home, User } from "lucide-react";
import { Button, type Tone } from "../ui/primitives";
import { IM_MASK, PixelArt } from "../Pixel";
import { SnowCap } from "../Festive";

/** The pixelated iM mark, drawn in currentColor. */
export function LogoMark({ className }: { className?: string }) {
  return <PixelArt mask={IM_MASK} tile={1.25} variant="solid" className={cn("h-[23px] w-auto", className)} />;
}

/**
 * Floating navigation bar, exactly as wide as the page content. It adapts to
 * the section beneath it and tucks away once the footer comes into view.
 */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [tone, setTone] = useState<Tone>("cobalt");
  const [hovered, setHovered] = useState<string | null>(null);
  const [tucked, setTucked] = useState(false);
  const ready = useIntroDone();
  const account = useAccount();
  const { pathname } = useLocation();
  // The account key: login, the portal, or (when already in the portal) back home
  const inPortal = pathname.startsWith("/portal");
  const acct = inPortal
    ? { to: "/", label: "Home", Icon: Home }
    : account
      ? { to: "/portal", label: "Portal", Icon: User }
      : { to: "/login", label: "Client login", Icon: User };

  useEffect(() => setOpen(false), [pathname]);

  // Tone under the bar, without per-scroll work: observe a 1px line at y=40
  // across the top-level sections; the last one in page order wins (lifted
  // sections overlap the one before them).
  useEffect(() => {
    let io: IntersectionObserver | null = null;
    const hits = new Set<Element>();
    const setup = () => {
      io?.disconnect();
      hits.clear();
      const tops = [...document.querySelectorAll("main [data-tone], footer[data-tone]")].filter((el) => !el.parentElement?.closest("[data-tone]"));
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) hits.add(e.target);
            else hits.delete(e.target);
          }
          const last = tops.filter((el) => hits.has(el)).pop();
          const t = last?.getAttribute("data-tone") as Tone | undefined;
          if (t) setTone(t);
        },
        { rootMargin: `-40px 0px -${Math.max(0, window.innerHeight - 41)}px 0px` },
      );
      tops.forEach((el) => io!.observe(el));
    };
    const timers = [50, 600, 1500].map((ms) => window.setTimeout(setup, ms));
    window.addEventListener("resize", setup);
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("resize", setup);
      io?.disconnect();
    };
  }, [pathname]);

  // Slide the bar up and away once the footer fills the lower part of the
  // screen. Read straight from the footer's position (at most once a frame)
  // rather than an IntersectionObserver: during a page change the footer
  // briefly jumps or hides while the new page loads, and an observer could
  // be left reporting "visible", keeping the bar hidden on a fresh page.
  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const footer = document.querySelector("footer");
      if (!footer || footer.offsetHeight === 0) return setTucked(false);
      setTucked(footer.getBoundingClientRect().top < window.innerHeight * 0.65);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    // Re-check as the new page renders and the scroll resets
    const timers = [0, 150, 500, 1200].map((ms) => window.setTimeout(queue, ms));
    return () => {
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    smooth.lock("menu");
    return () => smooth.unlock("menu");
  }, [open]);

  const light = tone === "light" && !open;

  return (
    <motion.header
      data-nav
      className="container-x pointer-events-none fixed inset-x-0 top-0 z-50 pt-3 md:pt-4"
      initial={{ y: -30, opacity: 0 }}
      animate={!ready ? undefined : tucked && !open ? { y: "-130%", opacity: 0 } : { y: 0, opacity: 1 }}
      transition={{ duration: tucked ? 0.5 : 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className={cn(
          "pointer-events-auto grid h-[60px] grid-cols-[1fr_auto] items-center gap-4 rounded-2xl border pl-4 pr-2 transition-colors duration-500 lg:grid-cols-[1fr_auto_1fr]",
          light
            ? "border-cobalt/10 bg-white/[0.97] text-ink shadow-[0_10px_40px_-18px_rgba(10,26,156,0.35)]"
            : "border-white/15 bg-[#081587]/[0.96] text-white shadow-[0_10px_40px_-18px_rgba(3,8,69,0.7)]",
        )}
      >
        <Link to="/" className="flex w-fit shrink-0 items-center gap-2.5" aria-label="Imaginum home">
          <LogoMark className={light ? "text-cobalt" : "text-white"} />
          <span className="text-[19px] tracking-tight">Imaginum</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex" onMouseLeave={() => setHovered(null)}>
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onMouseEnter={() => setHovered(item.to)}
              className={({ isActive }) =>
                cn(
                  "relative rounded-[10px] px-4 py-2 text-[14px] transition-colors duration-300",
                  isActive ? (light ? "text-white" : "text-cobalt") : light ? "text-ink/70 hover:text-ink" : "text-white/75 hover:text-white",
                )
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className={cn("key absolute inset-0 !rounded-[10px] [--edge-h:2px]", light ? "key-blue" : "key-white")}
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    />
                  )}
                  {!isActive && hovered === item.to && (
                    <motion.span
                      layoutId="nav-hover"
                      className={cn("absolute inset-0 rounded-[10px]", light ? "bg-cobalt/[0.07]" : "bg-white/10")}
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 justify-self-end lg:flex">
          <Link
            to={acct.to}
            aria-label={acct.label}
            className={cn("key inline-flex h-10 items-center gap-2 px-3 text-[14px] font-medium xl:px-3.5", light ? "key-outline" : "key-ghost")}
          >
            <SnowCap seed={3} />
            <acct.Icon className="relative size-4" strokeWidth={1.8} />
            <span className="relative hidden xl:inline">{acct.label}</span>
          </Link>
          <Button variant={light ? "primary" : "light"} to="/contact" className="h-10" legend="↵">Start a project</Button>
        </div>

        <button
          className={cn("key relative grid size-10 place-items-center justify-self-end lg:hidden", light ? "key-blue" : "key-white")}
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <span className={cn("absolute h-[1.5px] w-4 bg-current transition-transform duration-300", open ? "rotate-45" : "-translate-y-[4px]")} />
          <span className={cn("absolute h-[1.5px] w-4 bg-current transition-transform duration-300", open ? "-rotate-45" : "translate-y-[4px]")} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            data-tone="cobalt"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="dot-grid pointer-events-auto mt-2 overflow-hidden rounded-2xl border border-white/15 shadow-2xl lg:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col p-3">
              {NAV.map((item, i) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    cn("flex items-baseline justify-between rounded-xl px-4 py-4 text-[26px] tracking-tight", isActive ? "bg-white/10 text-white" : "text-white/75")
                  }
                >
                  {item.label}
                  <span className="font-mono text-[11px] text-white/40">0{i + 1}</span>
                </NavLink>
              ))}
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <Button variant="outline" size="lg" to={acct.to}>{acct.label}</Button>
                <Button variant="light" size="lg" to="/contact">Start a project</Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
