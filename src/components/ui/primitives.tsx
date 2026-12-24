import { Link, useLocation } from "react-router-dom";
import { SITE } from "@/data/site";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { ProjectStatus } from "@/data/projects";
import { Reveal, Words } from "./motion";
import { HERO_ICONS, PixelArt, type IconName } from "../Pixel";
import { SnowCap } from "../Festive";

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
    legend && (size === "lg" ? "pl-8" : "pl-7"),
    variants[variant],
    className,
  );
  const inner = (
    <>
      <SnowCap seed={typeof children === "string" ? children.length : 0} />
      {legend && <span className="key-legend">{legend}</span>}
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

/** Secondary action: a ghost keycap with an arrow (glass on blue, white on light). */
export function ArrowLink({ to, href, children, className }: { to?: string; href?: string; children: ReactNode; className?: string }) {
  const Icon = href ? ArrowUpRight : ArrowRight;
  const inner = (
    <>
      <SnowCap seed={typeof children === "string" ? children.length : 0} />
      <span className="relative">{children}</span>
      <Icon className="relative size-4 transition-transform duration-300 group-hover/al:translate-x-0.5" strokeWidth={1.8} />
    </>
  );
  const cls = cn("key key-ghost group/al inline-flex h-11 items-center gap-2 px-4 text-[14.5px] font-medium", className);
  if (href) return <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>;
  return <Link to={to ?? "/"} className={cls}>{inner}</Link>;
}

/** Round arrow button used on cards. */
export function ArrowDot({ className, external }: { className?: string; external?: boolean }) {
  const Icon = external ? ArrowUpRight : ArrowRight;
  return (
    <span
      className={cn(
        "key key-white grid size-11 shrink-0 place-items-center text-cobalt",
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
      data-anim
      className={cn("relative pb-36 pt-24 md:pb-48 md:pt-32", grid && "dot-grid", lift && "z-[1] -mt-10 rounded-t-[36px] md:-mt-14 md:rounded-t-[56px]", className)}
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
/** Interior page hero: text on the left, the page's pixel icon on the right. */
export function PageHero({ label, title, intro, children, icon }: { label: string; title: string; intro: string; children?: ReactNode; icon?: IconName }) {
  return (
    <header data-tone="cobalt" data-anim className="dot-grid relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -right-32 -top-20 size-[760px] bg-[radial-gradient(closest-side,rgba(58,85,255,0.45),transparent)]" />
      <div className="container-x relative grid grid-cols-1 items-center gap-10 pb-24 pt-40 md:pb-32 md:pt-52 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <Reveal y={10}>
            <p className="eyebrow mb-8">{label} +</p>
          </Reveal>
          <Words as="h1" text={title} className="text-[clamp(3rem,7vw,6.25rem)] font-normal leading-[0.95] tracking-[-0.035em]" />
          <Reveal delay={0.25}>
            <p className="mt-8 max-w-xl text-[18px] leading-relaxed text-muted">{intro}</p>
            {children && <div className="mt-10 flex flex-wrap gap-4">{children}</div>}
          </Reveal>
        </div>
        {icon && (
          <div className="hidden justify-self-end text-white lg:block">
            <div data-anim className="animate-floaty will-change-transform [animation-duration:9s]">
              <PixelArt mask={HERO_ICONS[icon]} tile={Math.min(26, 360 / HERO_ICONS[icon][0].length)} />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

/* ---------- Small bits ---------- */

const statusColor: Record<ProjectStatus, string> = {
  Live: "bg-emerald-400",
  "Launching soon": "bg-amber-400",
  "In progress": "bg-sky-400",
  "Used internally": "bg-violet-400",
  Delivered: "bg-cobalt-light",
};

export function Status({ status, className }: { status: ProjectStatus; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em]", className)}>
      <span className="relative flex size-2">
        {status === "Live" && <span className={cn("absolute inset-0 animate-ping opacity-60", statusColor[status])} />}
        <span className={cn("relative size-2", statusColor[status])} />
      </span>
      {status}
    </span>
  );
}

/**
 * Per-page SEO: title, description, canonical URL, social cards and JSON-LD.
 * React 19 hoists the tags into <head>; the build pre-renders them into each
 * page's HTML so crawlers that don't run JavaScript see them too.
 */
export function Seo({
  title,
  description,
  noindex,
  schema,
  image = "/og.png",
}: {
  title: string;
  description: string;
  noindex?: boolean;
  schema?: object;
  image?: string;
}) {
  const { pathname } = useLocation();
  const full = title === "Imaginum" ? SITE.title : `${title} | Imaginum`;
  const url = SITE.url + (pathname === "/" ? "/" : pathname.replace(/\/$/, ""));
  const img = image.startsWith("http") ? image : SITE.url + image;
  return (
    <>
      <title>{full}</title>
      <meta name="description" content={description} />
      {noindex ? <meta name="robots" content="noindex, nofollow" /> : <meta name="robots" content="index, follow, max-image-preview:large" />}
      {!noindex && <link rel="canonical" href={url} />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={full} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={img} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@Imaginum_org" />
      <meta name="twitter:title" content={full} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={img} />
      {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />}
    </>
  );
}
