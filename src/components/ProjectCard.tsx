import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { Reveal } from "./ui/motion";
import { Status } from "./ui/primitives";
import ProjectMedia from "./ProjectMedia";
import { ICONS, PixelArt } from "./Pixel";

const card =
  "group flex h-full flex-col rounded-[28px] bg-white p-2.5 shadow-[0_1px_0_rgba(10,26,156,0.05),0_24px_60px_-32px_rgba(10,26,156,0.45)] ring-1 ring-cobalt/[0.07] transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_1px_0_rgba(10,26,156,0.05),0_34px_70px_-30px_rgba(10,26,156,0.55)]";

export default function ProjectCard({ project, size = "md", delay = 0 }: { project: Project; size?: "lg" | "md"; delay?: number }) {
  const lg = size === "lg";
  return (
    <Reveal delay={delay} className="h-full">
      <article className={cn(card, lg && "md:grid md:grid-cols-[1.6fr_1fr] md:gap-2")}>
        <Link to={`/work/${project.slug}`} aria-label={`${project.name}: view project`} className="block">
          <ProjectMedia project={project} className={lg ? "aspect-[4/3] md:aspect-auto md:h-full md:min-h-[460px]" : "aspect-[16/11]"} />
        </Link>

        <div className={cn("flex flex-1 flex-col px-4 pb-4 pt-6", lg && "md:px-8 md:py-8")}>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-cobalt-soft px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-cobalt">{project.kind}</span>
            <span className="rounded-full px-1 py-1"><Status status={project.status} className="text-muted" /></span>
          </div>
          <Link to={`/work/${project.slug}`}>
            <h3 className={cn("mt-5 font-medium tracking-tight", lg ? "text-4xl md:text-5xl" : "text-[28px]")}>{project.name}</h3>
            <p className={cn("mt-2 leading-snug", lg ? "text-[19px]" : "text-[16px]")}>{project.tagline}</p>
          </Link>
          {lg && <p className="mt-4 text-[15.5px] leading-relaxed text-muted">{project.summary}</p>}

          <div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
            <Link to={`/work/${project.slug}`} className="key key-blue inline-flex h-11 items-center gap-2 px-4 text-[14px] font-medium">
              View project <ArrowRight className="size-4" />
            </Link>
            {project.url && (
              <a href={project.url} target="_blank" rel="noopener noreferrer" className="key key-white inline-flex h-11 items-center gap-1.5 px-4 text-[14px] font-medium">
                Visit site <ArrowUpRight className="size-4" />
              </a>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

/** "We get ideas all day": invites the visitor to be the next build. */
export function IdeasCard({ delay = 0 }: { delay?: number }) {
  return (
    <Reveal delay={delay} className="h-full">
      <Link to="/contact" className={card}>
        <div className="dot-grid relative grid aspect-[16/11] place-items-center overflow-hidden rounded-[20px] border-2 border-dashed border-cobalt/20 bg-cobalt-soft/60 text-cobalt transition-colors duration-500 group-hover:border-cobalt/40">
          <div className="text-center">
            <div className="mx-auto w-fit transition-transform duration-700 ease-out group-hover:-translate-y-1.5">
              <PixelArt mask={ICONS.sparkle} tile={9} variant="solid" />
            </div>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em]">
              Your idea goes here<span className="animate-blink">_</span>
            </p>
          </div>
        </div>
        <div className="flex flex-1 flex-col px-4 pb-4 pt-6">
          <span className="w-fit rounded-full bg-cobalt-soft px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-cobalt">Next build</span>
          <h3 className="mt-5 text-[28px] font-medium tracking-tight">Your product?</h3>
          <p className="mt-2 text-[16px] leading-snug text-muted">We get ideas all day, and each one lands here once we start building. Yours could be next.</p>
          <div className="mt-auto pt-7">
            <span className="key key-blue inline-flex h-11 items-center gap-2 px-4 text-[14px] font-medium text-white">
              Pitch your idea <ArrowRight className="size-4" />
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
