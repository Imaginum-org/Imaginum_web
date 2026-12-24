import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check, Globe, Lock } from "lucide-react";
import { PROJECTS, type Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { Reveal } from "./ui/motion";
import { Status } from "./ui/primitives";
import ProjectMedia from "./ProjectMedia";
import { ICONS, PixelArt } from "./Pixel";
import { toast } from "./ui/toast";

/**
 * The one "View site" key. Live projects open their site; anything that
 * can't be opened right now answers with a pixel toast instead.
 */
export function SiteButton({ project, size = "md", light, className }: { project: Project; size?: "md" | "lg"; light?: boolean; className?: string }) {
  const cls = cn(
    "key inline-flex",
    light ? "key-white" : "key-blue",
    " items-center gap-2 font-medium",
    size === "lg" ? "h-14 px-6 text-[16px]" : "h-11 px-4 text-[14px]",
    className,
  );
  const label = (
    <>
      <span className="relative">View site</span>
      <ArrowUpRight className="relative size-4" />
    </>
  );
  if (project.status === "Live" && project.url)
    return (
      <a href={project.url} target="_blank" rel="noopener noreferrer" className={cls}>
        {label}
      </a>
    );
  return (
    <button
      type="button"
      className={cls}
      onClick={() =>
        toast({
          title: project.notice?.title ?? "Coming soon",
          body: project.notice?.body ?? `${project.name} is not public yet. Check back soon.`,
          icon: project.access === "Internal" ? "lock" : "hourglass",
        })
      }
    >
      {label}
    </button>
  );
}

/**
 * The site's address as a plain link, for public projects whose "View site"
 * key doesn't open it yet (e.g. launching soon, but the domain is up).
 */
export function SiteLink({ project, className }: { project: Project; className?: string }) {
  if (!project.url || project.access !== "Public" || project.status === "Live" || project.status === "Delivered") return null;
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("inline-flex items-center gap-1 font-mono text-[12px] underline decoration-dotted underline-offset-4 hover:decoration-solid", className)}
    >
      {project.url.replace(/^https?:\/\//, "")}
      <ArrowUpRight className="size-3.5" />
    </a>
  );
}

export function AccessChip({ access, className }: { access: Project["access"]; className?: string }) {
  const Icon = access === "Internal" ? Lock : Globe;
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border border-cobalt/15 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-cobalt/80", className)}>
      <Icon className="size-3" strokeWidth={2} />
      {access}
    </span>
  );
}

const card =
  "group rounded-[30px] bg-white p-2.5 shadow-[0_1px_0_rgba(10,26,156,0.05),0_24px_60px_-32px_rgba(10,26,156,0.45)] card-hover ring-1 ring-cobalt/[0.07] transition-[box-shadow] duration-500 ease-out hover:shadow-[0_1px_0_rgba(10,26,156,0.05),0_34px_70px_-30px_rgba(10,26,156,0.55)]";

/** Feature card: media on one side, story on the other. `reverse` flips sides. */
export default function ProjectCard({ project, reverse, index }: { project: Project; reverse?: boolean; index?: number }) {
  const highlights = project.built?.slice(0, 3) ?? [];
  return (
    <Reveal>
      <article id={project.slug} className={cn(card, "grid grid-cols-1 gap-2 lg:grid-cols-[1.45fr_1fr]", reverse && "lg:grid-cols-[1fr_1.45fr]")}>
        <Link to={`/work/${project.slug}`} aria-label={`${project.name}: view project`} className={cn("block", reverse && "lg:order-2")}>
          <ProjectMedia project={project} className="aspect-[4/3] md:aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[440px]" />
        </Link>

        <div className="flex flex-col px-4 pb-4 pt-6 md:px-8 md:py-8">
          <div className="flex items-center justify-between gap-3">
            <span className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-cobalt-soft px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-cobalt">{project.kind}</span>
              <AccessChip access={project.access} />
            </span>
            {index !== undefined && <span className="shrink-0 self-start whitespace-nowrap pt-1 font-mono text-[12px] text-muted">{String(index + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}</span>}
          </div>

          <Link to={`/work/${project.slug}`} className="mt-6 block">
            <h3 className="text-[34px] font-medium leading-none tracking-tight md:text-[44px]">{project.name}</h3>
            <p className="mt-3 text-[18px] leading-snug">{project.tagline}</p>
          </Link>
          <p className="mt-4 text-[15.5px] leading-relaxed text-muted">{project.summary}</p>

          {highlights.length > 0 && (
            <ul className="mt-6 space-y-2.5 border-t border-line pt-6">
              {highlights.map((h) => (
                <li key={h.title} className="flex items-center gap-3 text-[14.5px]">
                  <span className="grid size-5 shrink-0 place-items-center rounded-md bg-cobalt text-white">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  {h.title}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
            <span className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <Status status={project.status} className="text-muted" />
              <SiteLink project={project} className="text-cobalt" />
            </span>
            <SiteButton project={project} />
          </div>
        </div>
      </article>
    </Reveal>
  );
}

/** "We get ideas all day": a full-width invitation to be the next build. */
export function IdeasCard() {
  return (
    <Reveal>
      <Link to="/contact" className={cn(card, "block")}>
        <div className="dot-grid flex flex-col items-start gap-8 rounded-[22px] border-2 border-dashed border-cobalt/20 bg-cobalt-soft/50 p-8 transition-colors duration-500 group-hover:border-cobalt/40 md:flex-row md:items-center md:justify-between md:p-12">
          <div className="flex items-center gap-8">
            <span className="hidden text-cobalt sm:block">
              <PixelArt mask={ICONS.sparkle} tile={7} variant="solid" />
            </span>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-cobalt">
                Next build<span className="animate-blink">_</span>
              </p>
              <h3 className="mt-3 text-[30px] font-medium leading-tight tracking-tight md:text-[38px]">Your product could be next.</h3>
              <p className="mt-2 max-w-lg text-[16px] text-muted">We get ideas all day, and each one lands here once we start building. Tell us yours.</p>
            </div>
          </div>
          <span className="key key-blue inline-flex h-12 shrink-0 items-center gap-2 px-5 text-[15px] font-medium text-white">
            Pitch your idea <ArrowRight className="size-4" />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}
