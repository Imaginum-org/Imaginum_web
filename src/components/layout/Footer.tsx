import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { PROJECTS } from "@/data/projects";
import { NAV, SITE } from "@/data/site";
import { smooth } from "@/lib/smooth";
import { LogoMark } from "./Navbar";
import { Button } from "../ui/primitives";

export default function Footer() {
  return (
    <footer data-tone="deep" className="dot-grid relative z-[1] -mt-10 overflow-hidden rounded-t-[36px] md:-mt-14 md:rounded-t-[56px]">
      <div className="container-x">
        {/* Top row: brand + CTA, on the same grid as the rest of the site */}
        <div className="grid grid-cols-1 gap-10 border-b border-line pb-14 pt-20 md:pt-28 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Link to="/" className="flex items-center gap-2.5" style={{ ["--logo-ink" as string]: "#06106e" }}>
              <LogoMark className="text-white" />
              <span className="text-[24px] tracking-tight">Imaginum</span>
            </Link>
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-muted">A product studio from India. We build products for founders and teams, and run our own.</p>
          </div>
          <div className="flex flex-wrap gap-4 lg:col-span-5 lg:justify-end">
            <Button to="/contact#book" variant="light" size="lg" arrow>Book a free call</Button>
            <Button href={`mailto:${SITE.email}`} variant="outline" size="lg">Email us</Button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10 py-14 md:grid-cols-12">
          <Col title="Products" className="md:col-span-3">
            {PROJECTS.map((p) => <FLink key={p.slug} to={`/work/${p.slug}`}>{p.name}</FLink>)}
          </Col>
          <Col title="Studio" className="md:col-span-3">
            {NAV.map((n) => <FLink key={n.to} to={n.to}>{n.label}</FLink>)}
          </Col>
          <Col title="Follow" className="md:col-span-3">
            {SITE.socials.map((s) => <FLink key={s.label} href={s.href}>{s.label} ↗</FLink>)}
          </Col>
          <Col title="Say hello" className="md:col-span-3">
            <FLink href={`mailto:${SITE.email}`}>{SITE.email}</FLink>
            <FLink to="/contact#book">Book a call</FLink>
            <FLink to="/careers">Join the team</FLink>
          </Col>
        </div>

        <Wordmark />
      </div>

      <div className="border-t border-line">
        <div className="container-x flex flex-col justify-between gap-3 py-6 font-mono text-[12px] text-muted sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} Imaginum. All rights reserved.</span>
          <button onClick={() => smooth.to(0)} className="text-left transition-colors hover:text-white">Back to top ↑</button>
        </div>
      </div>
    </footer>
  );
}

/**
 * IMAGINUM in pixel type. Letters hop once in sequence when they scroll in;
 * hovering a letter bumps it like a ? block and pops a little pixel coin.
 */
function Wordmark() {
  const letters = [..."IMAGINUM"];
  return (
    <motion.div aria-label="Imaginum" className="flex select-none justify-between pb-6 pt-10" initial="rest" whileInView="hop" viewport={{ once: true, margin: "-40px" }}>
      {letters.map((l, i) => (
        <Letter key={i} l={l} i={i} />
      ))}
    </motion.div>
  );
}

function Letter({ l, i }: { l: string; i: number }) {
  const [coins, setCoins] = useState<number[]>([]);
  const bump = () => setCoins((c) => [...c.slice(-2), Date.now()]);
  return (
    <span className="relative" onMouseEnter={bump}>
      <motion.span
        aria-hidden
        className="block font-pixel text-[clamp(2.4rem,11.6vw,10.5rem)] font-bold uppercase leading-[0.85] text-white"
        variants={{
          rest: { y: 0 },
          hop: { y: [0, -14, 0], transition: { delay: 0.3 + i * 0.07, duration: 0.5, ease: "easeOut" } },
        }}
        whileHover={{ y: [0, -12, 0], transition: { duration: 0.35, ease: "easeOut" } }}
      >
        {l}
      </motion.span>
      <AnimatePresence>
        {coins.map((id) => (
          <motion.span
            key={id}
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 block size-3 -translate-x-1/2 bg-amber-300 shadow-[inset_-2px_-2px_0_#d97706] md:size-4"
            initial={{ y: 0, opacity: 1 }}
            animate={{ y: -60, opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            onAnimationComplete={() => setCoins((c) => c.filter((x) => x !== id))}
          />
        ))}
      </AnimatePresence>
    </span>
  );
}

function Col({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <p className="eyebrow mb-6">{title}</p>
      <div className="flex flex-col gap-3.5">{children}</div>
    </div>
  );
}

function FLink({ to, href, children }: { to?: string; href?: string; children: ReactNode }) {
  const cls = "w-fit break-all text-[15px] text-white/75 transition-colors duration-300 hover:text-white";
  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className={cls}>{children}</a>
  ) : (
    <Link to={to!} className={cls}>{children}</Link>
  );
}
