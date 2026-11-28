import { PROJECTS } from "@/data/projects";
import { Status } from "./ui/primitives";

/**
 * Logo-strip style marquee: a fixed label on the left, products scrolling
 * behind faded edges. Pauses on hover.
 */
export default function Marquee() {
  const items = [...PROJECTS, ...PROJECTS];
  return (
    <div data-tone="deep" className="relative border-y border-line">
      <div className="container-x flex items-center gap-8 py-6">
        <p className="eyebrow hidden shrink-0 leading-relaxed md:block">
          Shipped by
          <br />
          Imaginum
        </p>
        <span aria-hidden className="hidden h-10 w-px shrink-0 bg-line md:block" />
        <div className="group relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <div className="flex w-max animate-marquee items-center group-hover:[animation-play-state:paused]">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center" aria-hidden={dup === 1}>
                {items.map((p, i) => (
                  <div key={`${p.slug}-${i}`} className="flex items-center gap-4 px-8">
                    <span className="grid size-10 place-items-center rounded-xl border border-white/15 bg-white/[0.06] font-pixel text-[15px] font-bold">
                      {p.name[0]}
                    </span>
                    <span>
                      <span className="block whitespace-nowrap text-[17px] tracking-tight text-white">{p.name}</span>
                      <span className="mt-0.5 flex items-center gap-2 whitespace-nowrap text-[12.5px] text-white/55">
                        {p.kind}
                        <span className="text-white/25">·</span>
                        <Status status={p.status} className="text-[10px] text-white/55" />
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
