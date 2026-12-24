import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import Macbook from "./Macbook";

/** The product's colours, its name in big pixel type, and a MacBook running its home page. */
export default function ProjectMedia({ project, className }: { project: Project; className?: string }) {
  const word = project.name.split(" ")[0];
  return (
    <div className={cn("relative isolate overflow-hidden rounded-[20px] [container-type:size]", className)} style={{ background: project.backdrop }}>
      <div aria-hidden className="dot-grid dot-grid-white absolute inset-0" />
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 select-none whitespace-nowrap text-center font-pixel font-bold uppercase leading-none text-white/35"
        style={{ fontSize: `min(${(112 / Math.max(word.length, 5)).toFixed(1)}cqw, 24cqh)` }}
      >
        {word}
      </span>
      <Macbook project={project} />
    </div>
  );
}
