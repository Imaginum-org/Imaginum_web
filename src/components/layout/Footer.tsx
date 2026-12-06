import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { PROJECTS } from "@/data/projects";
import { NAV, SITE } from "@/data/site";
import { smooth } from "@/lib/smooth";
import { LogoMark } from "./Navbar";
import { Button } from "../ui/primitives";
import { wordMask } from "../Pixel";
import { HAT, HAT_RED, HAT_WHITE, PixelSnow, useFestive } from "../Festive";

export default function Footer() {
  return (
    <footer data-tone="deep" className="dot-grid relative z-[1] -mt-10 overflow-hidden rounded-t-[36px] md:-mt-14 md:rounded-t-[56px]">
      <PixelSnow count={36} />
      <div className="container-x relative">
        {/* Top row: brand + CTA, on the same grid as the rest of the site */}
        <div className="grid grid-cols-1 gap-10 border-b border-line pb-14 pt-20 md:pt-28 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Link to="/" className="flex items-center gap-2.5">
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
          <Col title="Say hello" className="col-span-2 md:col-span-3">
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
          <button onClick={() => smooth.to(0)} className="key key-ghost inline-flex h-9 w-fit items-center gap-2 px-3 text-[12px] text-white">
            <span className="relative">Back to top</span>
            <span className="relative">↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}

/**
 * IMAGINUM built from pixel tiles. When it scrolls in, the tiles drop into
 * place column by column (left to right, like a build compiling); after that
 * a soft "deploy" light sweeps across the word every few seconds.
 */
function Wordmark() {
  const festive = useFestive();
  const mask = wordMask("IMAGINUM");
  const w = mask[0].length;
  const h = mask.length;
  const tiles: { x: number; y: number }[] = [];
  mask.forEach((row, y) => [...row].forEach((c, x) => c === "X" && tiles.push({ x, y })));
  return (
    <div data-anim className={festive ? "pb-8 pt-[13%]" : "pb-8 pt-10"} aria-label="Imaginum">
      <svg viewBox={`0 0 ${w} ${h}`} className="block h-auto w-full overflow-visible" aria-hidden>
        {tiles.map(({ x, y }) => (
          <motion.rect
            key={`${x}-${y}`}
            x={x + 0.06}
            y={y + 0.06}
            width={0.88}
            height={0.88}
            rx={0.08}
            className="animate-deploy fill-white"
            style={{ animationDelay: `${2.4 + x * 0.035}s` }}
            initial={{ opacity: 0, y: -2.5 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px 0px" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: x * 0.03 + (h - y) * 0.015 }}
          />
        ))}
        {festive && <SantaHat />}
      </svg>
    </div>
  );
}

/** The pixel Santa hat on the first I, built from the same tiles as the word. */

function SantaHat() {
  const tiles: { x: number; y: number; c: string }[] = [];
  HAT.forEach((row, r) => [...row].forEach((c, i) => c !== "." && tiles.push({ x: i - 1, y: r - HAT.length, c })));
  return (
    <g transform="rotate(-6 2.5 0)">
      <motion.g
        initial={{ opacity: 0, y: -5 }}
        whileInView={{ opacity: 1, y: -0.25 }}
        viewport={{ once: true, margin: "-40px 0px" }}
        transition={{ type: "spring", stiffness: 170, damping: 11, delay: 1.3 }}
      >
        <title>Merry Christmas from Imaginum</title>
        {tiles.map(({ x, y, c }) => (
          <rect
            key={`${x}-${y}`}
            x={x + 0.06}
            y={y + 0.06}
            width={0.88}
            height={0.88}
            rx={0.08}
            fill={c === "R" ? HAT_RED : HAT_WHITE}
          />
        ))}
      </motion.g>
    </g>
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
