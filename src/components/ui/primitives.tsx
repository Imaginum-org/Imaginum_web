import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { ProjectStatus } from "@/data/projects";
import { Reveal, Words } from "./motion";
import { FloatingKeys, type FloatKey } from "../Decor";

/* ---------- Buttons ---------- */

/** Every button is a keyboard keycap (see .key in index.css). */
type Variant = "primary" | "light" | "dark" | "outline";
const variants: Record<Variant, string> = {
  primary: "key key-blue",
  light: "key key-white",
  dark: "key key-navy",
  outline: "key key-ghost",
};

interface BtnProps {
  to?: string;
  href?: string;
  variant?: Variant;
  size?: "md" | "lg";
  className?: string;
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  arrow?: boolean;
  /** Tiny keycap legend in the top-left corner, e.g. "↵" or "⌘". */
  legend?: string;
}

export function Button({ to, href, variant = "light", size = "md", className, children, onClick, type = "button", disabled, arrow, legend }: BtnProps) {
  const cls = cn(
    "group/btn inline-flex items-center justify-center gap-2 font-medium disabled:cursor-not-allowed disabled:opacity-50",
    size === "lg" ? "h-14 px-6 text-[16px]" : "h-11 px-4 text-[14.5px]",
    legend && (size === "lg" ? "pl-9" : "pl-7"),
    variants[variant],
    className,
  );
  const inner = (
    <>
      {legend && <span className="absolute left-2.5 top-1.5 font-mono text-[10px] leading-none opacity-55">{legend}</span>}
      <span className="relative">{children}</span>
      {arrow && <ArrowRight className="relative size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5" />}
    </>
  );
  if (to) return <Link to={to} className={cls} onClick={onClick}>{inner}</Link>;
  if (href) {
    const ext = href.startsWith("http");
    return (
      <a href={href} className={cls} onClick={onClick} {...(ext && { target: "_blank", rel: "noopener noreferrer" })}>
        {inner}
      </a>
    );
  }
  return <button type={type} className={cls} onClick={onClick} disabled={disabled}>{inner}</button>;
}

/** Text link with an underline that draws in on hover. */
export function ArrowLink({ to, href, children, className }: { to?: string; href?: string; children: ReactNode; className?: string }) {
  const Icon = href ? ArrowUpRight : ArrowRight;
  const inner = (
    <>
      <span className="relative">
        {children}
        <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-500 ease-out group-hover/al:origin-left group-hover/al:scale-x-100" />
      </span>
      <Icon className="size-[18px] transition-transform duration-300 group-hover/al:translate-x-0.5" strokeWidth={1.6} />
    </>
  );
  const cls = cn("group/al inline-flex items-center gap-2 text-[16px] text-fg", className);
  if (href) return <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>;
  return <Link to={to ?? "/"} className={cls}>{inner}</Link>;
}

/** Round arrow button used on cards. */
export function ArrowDot({ className, external }: { className?: string; external?: boolean }) {
  const Icon = external ? ArrowUpRight : ArrowRight;
  return (
    <span
      className={cn(
        "grid size-11 shrink-0 place-items-center rounded-full border border-line transition-all duration-500 ease-out group-hover:-rotate-45 group-hover:border-transparent group-hover:bg-cobalt group-hover:text-white",
        external && "group-hover:rotate-0",
        className,
      )}
    >
      <Icon className="size-[18px]" strokeWidth={1.6} />
    </span>
  );
}

/* ---------- Sections ---------- */

export type Tone = "cobalt" | "light" | "deep";

/** `lift` rounds the top and slides the section over the one above it. */
export function Section({ id, tone = "light", children, className, grid, lift }: { id?: string; tone?: Tone; children: ReactNode; className?: string; grid?: boolean; lift?: boolean }) {
  return (
    <section
      id={id}
      data-tone={tone}
      className={cn("relative py-24 md:py-32", grid && "dot-grid", lift && "z-[1] -mt-10 rounded-t-[36px] md:-mt-14 md:rounded-t-[56px]", className)}
    >
      <div className="container-x relative">{children}</div>
    </section>
  );
}

/** Eyebrow + word-reveal heading. Wrap words in *stars* for the pixel accent. */
export function SectionHead({ index, label, title, intro, action, className }: { index?: string; label: string; title: string; intro?: string; action?: ReactNode; className?: string }) {
  return (
    <div className={cn("mb-14 grid gap-8 md:mb-20 lg:grid-cols-[1fr_auto] lg:items-end", className)}>
      <div className="max-w-4xl">
        <Reveal y={10}>
          <p className="eyebrow mb-6">
            {index && <span className="mr-2 text-fg">({index})</span>}
            {label}
          </p>
        </Reveal>
        <Words text={title} className="text-[clamp(2.25rem,5.2vw,4.25rem)] font-normal leading-[1.02] tracking-[-0.025em]" />
        {intro && (
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted">{intro}</p>
          </Reveal>
        )}
      </div>
      {action && <Reveal delay={0.2}>{action}</Reveal>}
    </div>
  );
}

/** Interior page hero, in the home hero's language. */
/** Slots for the page-name keycaps in the empty lower-right of each page hero. */
const HERO_SLOTS = [
  { x: 58, y: 60, size: 70, rotate: -8 },
  { x: 67, y: 50, size: 62, rotate: 6 },
  { x: 76, y: 62, size: 74, rotate: -3 },
  { x: 85, y: 49, size: 60, rotate: 10 },
  { x: 92, y: 64, size: 56, rotate: -10 },
  { x: 71, y: 76, size: 54, rotate: 12 },
];
const TONES = ["white", "glass", "white", "navy", "white", "glass"] as const;

export function PageHero({ label, title, intro, children, keys }: { label: string; title: string; intro: string; children?: ReactNode; keys?: string }) {
  const caps: FloatKey[] = [...(keys ?? label.toUpperCase().slice(0, 5))].map((c, i) => ({
    label: c,
    ...HERO_SLOTS[i % HERO_SLOTS.length],
    tone: TONES[i % TONES.length],
    hideOnMobile: true,
  }));
  return (
    <header data-tone="cobalt" className="dot-grid relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -right-32 -top-20 size-[560px] rounded-full bg-[#3a55ff] opacity-40 blur-[140px]" />
      <FloatingKeys keys={caps} className="inset-0 hidden lg:block" />
      <div className="container-x relative pb-20 pt-40 md:pb-28 md:pt-52">
        <Reveal y={10}>
          <p className="eyebrow mb-8">{label} +</p>
        </Reveal>
        <Words as="h1" text={title} className="text-[clamp(3rem,8.5vw,7.5rem)] font-normal leading-[0.92] tracking-[-0.035em]" />
        <Reveal delay={0.25}>
          <p className="mt-8 max-w-xl text-[18px] leading-relaxed text-muted">{intro}</p>
          {children && <div className="mt-10 flex flex-wrap gap-3">{children}</div>}
        </Reveal>
      </div>
    </header>
  );
}

/* ---------- Small bits ---------- */

const statusColor: Record<ProjectStatus, string> = {
  Live: "bg-emerald-400",
  "Launching soon": "bg-amber-400",
  "In the works": "bg-sky-400",
};

export function Status({ status, className }: { status: ProjectStatus; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em]", className)}>
      <span className="relative flex size-2">
        {status === "Live" && <span className={cn("absolute inset-0 animate-ping rounded-full opacity-60", statusColor[status])} />}
        <span className={cn("relative size-2 rounded-full", statusColor[status])} />
      </span>
      {status}
    </span>
  );
}

/** Per-page <title>/<meta>. React 19 hoists these into <head>. */
export function Seo({ title, description }: { title: string; description: string }) {
  const full = title === "Imaginum" ? "Imaginum — Product studio that designs, builds & ships" : `${title} — Imaginum`;
  return (
    <>
      <title>{full}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={full} />
      <meta property="og:description" content={description} />
    </>
  );
}
