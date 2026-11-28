import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { Reveal, Spotlight } from "./ui/motion";

/** Service tiles with a cursor spotlight. Each links to Contact with the service preselected. */
export default function ServiceGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {SERVICES.map((s, i) => (
        <Reveal key={s.title} delay={(i % 3) * 0.08} className="h-full">
          <Link to={`/contact?service=${encodeURIComponent(s.title)}#brief`} className="group block h-full">
            <Spotlight className="flex h-full min-h-[300px] flex-col rounded-[22px] border border-white/15 bg-white/[0.04] p-7 transition-colors duration-500 group-hover:border-white/40 sm:p-8">
              <div className="relative flex items-start justify-between">
                <span className="font-pixel text-[44px] font-bold leading-none text-white/90">0{i + 1}</span>
                <span className="grid size-10 place-items-center rounded-full bg-white/10 transition-all duration-500 group-hover:rotate-45 group-hover:bg-white group-hover:text-cobalt">
                  <ArrowUpRight className="size-4" />
                </span>
              </div>
              <div className="relative mt-auto pt-14">
                <h3 className="text-[26px] leading-tight tracking-tight">{s.title}</h3>
                <p className="mt-3 text-[15.5px] leading-relaxed text-white/70">{s.body}</p>
                <p className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white/90">
                  <span className="size-1.5 bg-white" /> {s.outcome}
                </p>
              </div>
            </Spotlight>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
