import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { Reveal } from "./ui/motion";
import { ArrowDot, Status } from "./ui/primitives";
import ProjectMedia from "./ProjectMedia";

export default function ProjectCard({ project, size = "md", delay = 0 }: { project: Project; size?: "lg" | "md"; delay?: number }) {
  return (
    <Reveal delay={delay}>
      <article className="group">
        <Link to={`/work/${project.slug}`} aria-label={`${project.name}: view project`} className="block">
          <ProjectMedia project={project} className={size === "lg" ? "aspect-[4/3] md:aspect-[21/10]" : "aspect-[4/3]"} />
        </Link>

        <div className="mt-6 flex items-start justify-between gap-6">
          <Link to={`/work/${project.slug}`} className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <h3 className={cn("font-medium tracking-tight", size === "lg" ? "text-3xl md:text-4xl" : "text-2xl md:text-[28px]")}>{project.name}</h3>
              <Status status={project.status} className="text-muted" />
            </div>
            <p className={cn("mt-2 text-muted", size === "lg" ? "text-[18px]" : "text-[16px]")}>{project.tagline}</p>
          </Link>
          <div className="flex items-center gap-3">
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-1.5 rounded-full border border-line px-4 py-2.5 text-[13.5px] transition-colors hover:border-fg sm:inline-flex"
              >
                Visit site <ArrowUpRight className="size-3.5" />
              </a>
            )}
            <Link to={`/work/${project.slug}`} aria-hidden tabIndex={-1}>
              <ArrowDot />
            </Link>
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
      <Link to="/contact" className="group block">
        <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-[22px] border-2 border-dashed border-line transition-colors duration-500 group-hover:border-cobalt group-hover:bg-cobalt">
          <div className="px-8 text-center transition-colors duration-500 group-hover:text-white">
            <p className="font-pixel text-[clamp(2.25rem,5vw,3.75rem)] font-bold uppercase leading-none">
              Your idea<span className="animate-blink">_</span>
            </p>
            <p className="mx-auto mt-5 max-w-xs text-[15px] leading-relaxed text-muted transition-colors duration-500 group-hover:text-white/80">
              We get ideas all day, and each one lands here once we start building it. Yours could be next.
            </p>
          </div>
        </div>
        <div className="mt-6 flex items-start justify-between gap-6">
          <div>
            <h3 className="text-2xl font-medium tracking-tight md:text-[28px]">Next build</h3>
            <p className="mt-2 text-[16px] text-muted">Pitch us your product idea.</p>
          </div>
          <ArrowDot />
        </div>
      </Link>
    </Reveal>
  );
}
