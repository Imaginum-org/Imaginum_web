import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { PROJECTS } from "@/data/projects";
import { NAV, SITE } from "@/data/site";
import { smooth } from "@/lib/smooth";
import { LogoMark } from "./Navbar";

export default function Footer() {
  return (
    <footer data-tone="deep" className="relative overflow-hidden">
      <div className="container-x grid gap-14 pb-12 pt-20 md:grid-cols-[1.5fr_1fr_1fr_1fr] md:pt-28">
        <div>
          <Link to="/" className="flex items-center gap-2.5" style={{ ["--logo-ink" as string]: "#06106e" }}>
            <LogoMark className="text-white" />
            <span className="text-[24px] tracking-tight">Imaginum</span>
          </Link>
          <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-muted">A product studio from India. We build products for founders and teams, and run our own.</p>
          <a href={`mailto:${SITE.email}`} className="group mt-8 inline-flex flex-col text-[18px]">
            {SITE.email}
            <span className="mt-1 h-px w-full origin-left bg-white/30 transition-transform duration-500 group-hover:bg-white" />
          </a>
        </div>

        <Col title="Products">
          {PROJECTS.map((p) => (
            <FLink key={p.slug} to={`/work/${p.slug}`}>{p.name}</FLink>
          ))}
        </Col>
        <Col title="Studio">
          {NAV.map((n) => (
            <FLink key={n.to} to={n.to}>{n.label}</FLink>
          ))}
        </Col>
        <Col title="Follow">
          {SITE.socials.map((s) => (
            <FLink key={s.label} href={s.href}>{s.label} ↗</FLink>
          ))}
        </Col>
      </div>

      <div className="container-x">
        <motion.p
          aria-hidden
          initial={{ y: "40%", opacity: 0 }}
          whileInView={{ y: "0%", opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="select-none whitespace-nowrap font-pixel text-[clamp(2.5rem,12.5vw,11.5rem)] font-bold uppercase leading-[0.85] text-white"
        >
          Imaginum
        </motion.p>
      </div>

      <div className="border-t border-line">
        <div className="container-x flex flex-col justify-between gap-3 py-6 font-mono text-[12px] text-muted sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} Imaginum. All rights reserved.</span>
          <button onClick={() => smooth.to(0)} className="text-left hover:text-white">Back to top ↑</button>
        </div>
      </div>
    </footer>
  );
}

function Col({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <p className="eyebrow mb-6">{title}</p>
      <div className="flex flex-col gap-3.5">{children}</div>
    </div>
  );
}

function FLink({ to, href, children }: { to?: string; href?: string; children: ReactNode }) {
  const cls = "w-fit text-[15px] text-white/75 transition-[color,transform] duration-300 hover:translate-x-1 hover:text-white";
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{children}</a>
  ) : (
    <Link to={to!} className={cls}>{children}</Link>
  );
}
