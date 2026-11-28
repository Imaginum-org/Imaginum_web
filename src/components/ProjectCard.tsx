import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { PROJECTS, type Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { Reveal } from "./ui/motion";
import { Status } from "./ui/primitives";
import ProjectMedia from "./ProjectMedia";
import { ICONS, PixelArt } from "./Pixel";

const card =
  "group rounded-[30px] bg-white p-2.5 shadow-[0_1px_0_rgba(10,26,156,0.05),0_24px_60px_-32px_rgba(10,26,156,0.45)] ring-1 ring-cobalt/[0.07] transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_1px_0_rgba(10,26,156,0.05),0_34px_70px_-30px_rgba(10,26,156,0.55)]";

/** Feature card: media on one side, story on the other. `reverse` flips sides. */
export default function ProjectCard({ project, reverse, index }: { project: Project; reverse?: boolean; index?: number }) {
  const highlights = project.built?.slice(0, 3) ?? [];
  return (
    <Reveal>
      <article className={cn(card, "grid grid-cols-1 gap-2 md:grid-cols-[1.45fr_1fr]", reverse && "md:grid-cols-[1fr_1.45fr]")}>
        <Link to={`/work/${project.slug}`} aria-label={`${project.name}: view project`} className={cn("block", reverse && "md:order-2")}>
          <ProjectMedia project={project} className="aspect-[4/3] md:aspect-auto md:h-full md:min-h-[440px]" />
        </Link>

        <div className="flex flex-col px-4 pb-4 pt-6 md:px-8 md:py-8">
          <div className="flex items-center justify-between gap-3">
            <span className="rounded-full bg-cobalt-soft px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-cobalt">{project.kind}</span>
            {index !== undefined && <span className="font-mono text-[12px] text-muted">{String(index + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}</span>}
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
            <Status status={project.status} className="text-muted" />
            <div className="flex flex-wrap gap-3">
              {project.url && (
                <a href={project.url} target="_blank" rel="noopener noreferrer" className="key key-white inline-flex h-11 items-center gap-1.5 px-4 text-[14px] font-medium">
                  Visit site <ArrowUpRight className="size-4" />
                </a>
              )}
              <Link to={`/work/${project.slug}`} className="key key-blue inline-flex h-11 items-center gap-2 px-4 text-[14px] font-medium">
                View project <ArrowRight className="size-4" />
              </Link>
            </div>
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
            <span className="hidden text-cobalt transition-transform duration-700 ease-out group-hover:-translate-y-1 sm:block">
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
