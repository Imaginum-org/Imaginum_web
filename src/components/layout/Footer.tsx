import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { PROJECTS } from "@/data/projects";
import { NAV, SITE } from "@/data/site";
import { smooth } from "@/lib/smooth";
import { LogoMark } from "./Navbar";
import { Button } from "../ui/primitives";
import { PixelSnow, useFestive } from "../Festive";
import Wordmark from "../Wordmark";

export default function Footer() {
  const festive = useFestive();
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

        <div className="pt-6 md:pt-12">
          <Wordmark />
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-x flex flex-col justify-between gap-3 py-6 font-mono text-[12px] text-muted sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} Imaginum. All rights reserved.{festive && " Happy holidays."}</span>
          <button onClick={() => smooth.to(0)} className="key key-ghost inline-flex h-9 w-fit items-center gap-2 px-3 text-[12px] text-white">
            <span className="relative">Back to top</span>
            <span className="relative">↑</span>
          </button>
        </div>
      </div>
    </footer>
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
