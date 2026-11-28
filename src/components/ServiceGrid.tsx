import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { Reveal } from "./ui/motion";
import ServiceVisual from "./ServiceVisual";

/** White service cards, each with its own illustrated scene. */
export default function ServiceGrid() {
  return (
    <div className="swipe-row grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {SERVICES.map((s, i) => (
        <Reveal key={s.title} delay={(i % 3) * 0.08} className="h-full">
          <Link
            to={`/contact?service=${encodeURIComponent(s.title)}#brief`}
            data-tone="light"
            className="group flex h-full flex-col rounded-[26px] bg-white p-3 shadow-[0_20px_50px_-28px_rgba(3,8,69,0.6)] card-hover ring-1 ring-white/60 transition-shadow duration-500 [--bracket:#fff] hover:shadow-[0_30px_60px_-26px_rgba(3,8,69,0.75)]"
          >
            <ServiceVisual kind={s.visual} />
            <div className="flex flex-1 flex-col px-3 pb-3 pt-6">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-[23px] leading-tight tracking-tight">{s.title}</h3>
                <span className="font-mono text-[11px] text-muted">0{i + 1}</span>
              </div>
              <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{s.body}</p>
              <div className="mt-auto flex items-center justify-between pt-6">
                <span className="rounded-full bg-cobalt-soft px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-cobalt">{s.outcome}</span>
                <span className="key key-white grid size-9 place-items-center !rounded-lg text-cobalt">
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
