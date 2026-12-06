import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { GlyphDemo, KeykoDemo, TermiumDemo, UnidealsDemo } from "./ProjectDemo";

/** Brand backdrop with the product floating in a browser window. */
export default function ProjectMedia({ project, className }: { project: Project; className?: string }) {
  return (
    <div className={cn("group/media relative isolate overflow-hidden rounded-[20px]", className)} style={{ background: project.backdrop }}>
      <Media project={project} />
    </div>
  );
}

function Media({ project }: { project: Project }) {
  switch (project.visual) {
    case "unideals":
      return <UnidealsDemo />;
    case "termium":
      return <TermiumDemo />;
    case "keyko":
      return <KeykoDemo />;
    case "glyph":
      return <GlyphDemo />;
    case "iflow":
      return <IflowVisual />;
  }
  return project.image ? <BrowserShot project={project} /> : null;
}

function BrowserShot({ project }: { project: Project }) {
  const host = project.url?.replace(/^https?:\/\//, "");
  return (
    <div className="absolute inset-x-[7%] bottom-0 top-[11%] overflow-hidden rounded-t-xl bg-white shadow-[0_30px_80px_-20px_rgba(3,8,69,0.55)]">
      <div className="flex h-7 items-center gap-1.5 border-b border-cobalt/10 bg-[#f1f3fb] px-3 sm:h-8">
        <span className="size-2 rounded-full bg-[#ff5f57]" />
        <span className="size-2 rounded-full bg-[#febc2e]" />
        <span className="size-2 rounded-full bg-[#28c840]" />
        {host && <span className="mx-auto rounded-md bg-white px-3 py-0.5 font-mono text-[10px] text-ink/50">{host}</span>}
      </div>
      <img src={project.image} alt={`${project.name} website`} loading="lazy" decoding="async" className="w-full object-cover object-top" />
    </div>
  );
}

/** iFlow brand panel: navy and amber. */
function IflowVisual() {
  const chips = [
    { t: "Checkout page", s: "Approved", c: "text-emerald-300", pos: "left-[8%] top-[16%]" },
    { t: "Onboarding flow", s: "In review", c: "text-amber-300", pos: "right-[7%] top-[30%]" },
    { t: "Wiki · Release notes", s: "Updated", c: "text-sky-300", pos: "left-[14%] bottom-[14%]" },
  ];
  return (
    <div className="absolute inset-0 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,rgba(234,179,8,0.22),transparent_55%)]" />
      <div className="absolute inset-0 grid place-items-center">
        <div className="text-center">
          <svg viewBox="0 0 40 60" className="mx-auto h-16 w-auto sm:h-20" fill="none" stroke="#eab308" strokeWidth="2.2" strokeLinejoin="round">
            <path d="M8 4h22v18L14 31l16 9v16H6" />
          </svg>
          <p className="mt-4 text-[clamp(2rem,5vw,3.5rem)] font-medium tracking-tight">iFlow</p>
        </div>
      </div>
      {chips.map((c) => (
        <div key={c.t} className={cn("absolute hidden rounded-xl border border-white/10 bg-white/[0.07] px-3.5 py-2.5 backdrop-blur sm:block", c.pos)}>
          <p className="text-[12px] text-white/90">{c.t}</p>
          <p className={cn("mt-0.5 font-mono text-[10px] uppercase tracking-wider", c.c)}>● {c.s}</p>
        </div>
      ))}
    </div>
  );
}
