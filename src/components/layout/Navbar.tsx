import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { NAV } from "@/data/site";
import { cn } from "@/lib/utils";
import { smooth } from "@/lib/smooth";
import { Magnetic } from "../ui/motion";
import { Button, type Tone } from "../ui/primitives";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("size-8", className)} aria-hidden>
      <rect width="32" height="32" rx="9" fill="currentColor" />
      <g className="fill-[var(--logo-ink,#0a1a9c)]">
        <rect x="13" y="6" width="6" height="5" />
        <rect x="9" y="13" width="10" height="4" />
        <rect x="13" y="17" width="6" height="6" />
        <rect x="9" y="23" width="14" height="4" />
      </g>
    </svg>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [tone, setTone] = useState<Tone>("cobalt");
  const [hovered, setHovered] = useState<string | null>(null);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  // Match the navbar to whatever section is underneath it.
  useEffect(() => {
    const check = () => {
      setScrolled(window.scrollY > 24);
      const els = document.elementsFromPoint(window.innerWidth / 2, 44);
      const under = els.find((el) => !el.closest("header[data-nav]") && el.closest("[data-tone]"));
      const t = under?.closest("[data-tone]")?.getAttribute("data-tone") as Tone | null;
      if (t) setTone(t);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    const id = window.setTimeout(check, 300);
    return () => {
      window.removeEventListener("scroll", check);
      clearTimeout(id);
    };
  }, [pathname]);

  useEffect(() => {
    if (open) smooth.stop();
    else smooth.start();
  }, [open]);

  const light = tone === "light" && !open;

  return (
    <header
      data-nav
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,color] duration-500",
        light ? "text-ink" : "text-white",
        scrolled && !open && (light ? "border-b border-cobalt/10 bg-paper/80 backdrop-blur-xl" : tone === "deep" ? "border-b border-white/10 bg-cobalt-deep/80 backdrop-blur-xl" : "border-b border-white/10 bg-cobalt/80 backdrop-blur-xl"),
        !scrolled && "border-b border-transparent",
      )}
    >
      <div className="container-x flex h-[76px] items-center justify-between gap-4 md:h-[92px]">
        <div className="flex items-center gap-10 xl:gap-[72px]">
          <Link to="/" className="flex items-center gap-2.5" aria-label="Imaginum home" style={{ ["--logo-ink" as string]: light ? "#f5f6fa" : "#0a1a9c" }}>
            <LogoMark className={light ? "text-ink" : "text-white"} />
            <span className="text-[22px] tracking-tight sm:text-[25px]">Imaginum</span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center rounded-2xl bg-cobalt-deep p-1.5 pb-2 ring-1 ring-white/15 shadow-[0_8px_30px_-10px_rgba(0,0,0,0.5)] lg:flex" onMouseLeave={() => setHovered(null)}>
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onMouseEnter={() => setHovered(item.to)}
                className={({ isActive }) => cn("relative rounded-lg px-3.5 py-2 text-[14px] transition-colors duration-300", isActive ? "text-cobalt" : "text-white/75 hover:text-white")}
              >
                {({ isActive }) => (
                  <>
                    {isActive && <motion.span layoutId="nav-active" className="key key-white absolute inset-0 !rounded-lg [--edge-h:3px]" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                    {!isActive && hovered === item.to && (
                      <motion.span layoutId="nav-hover" className="absolute inset-0 rounded-lg bg-white/10" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
                    )}
                    <span className="relative">{item.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Button variant={tone === "deep" && !open ? "outline" : "dark"} to="/contact#book">Book a call</Button>
          <Magnetic strength={0.25}>
            <Button variant={light ? "primary" : "light"} to="/contact">Start a project</Button>
          </Magnetic>
        </div>

        <button
          className={cn("key relative grid size-11 place-items-center lg:hidden", light ? "key-blue" : "key-white")}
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
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="dot-grid fixed inset-0 top-[76px] lg:hidden"
          >
            <nav aria-label="Mobile" className="container-x flex h-full flex-col pb-10 pt-6">
              {NAV.map((item, i) => (
                <motion.div key={item.to} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + 0.05 * i, duration: 0.5 }}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) => cn("flex items-baseline justify-between border-b border-line py-5 text-[40px] tracking-tight", isActive ? "text-white" : "text-white/60")}
                  >
                    {item.label}
                    <span className="font-mono text-[11px] text-white/40">0{i + 1}</span>
                  </NavLink>
                </motion.div>
              ))}
              <div className="mt-auto grid grid-cols-2 gap-3">
                <Button variant="dark" size="lg" to="/contact#book">Book a call</Button>
                <Button variant="light" size="lg" to="/contact">Start a project</Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
