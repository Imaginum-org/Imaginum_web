import { SERVICES_PAD } from "@/data/pads";
import { Check } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import ServiceGrid from "@/components/ServiceGrid";
import Process from "@/components/Process";
import { Reveal, Words } from "@/components/ui/motion";
import { Button, PageHero, Section, SectionHead, Seo } from "@/components/ui/primitives";
import { ENGAGEMENTS } from "@/data/services";
import { FAQ } from "@/data/site";
import { breadcrumbs, faqPage, graph, services } from "@/lib/seo";
import { cn } from "@/lib/utils";

export default function Services() {
  return (
    <>
      <Seo
        title="MVP, AI, Web & Mobile App Development Services"
        description="MVPs in weeks, AI-powered products, web platforms and SaaS, mobile apps, automation and launch websites, built end to end by Imaginum. Fixed-scope projects, MVP sprints and ongoing partnerships."
        schema={graph(breadcrumbs([{ name: "Services", path: "/services" }]), services(), faqPage(FAQ))}
      />
      <PageHero label="Services" pad={SERVICES_PAD} title="We *build* products that ship." intro="One team from idea to launch. Pick what you need, or let us own it end to end.">
        <Button to="/contact#book" variant="light" size="lg" arrow>Book a free call</Button>
        <Button to="/work" variant="outline" size="lg">See our work</Button>
      </PageHero>

      <Section tone="cobalt" className="pt-0 md:pt-0">
        <ServiceGrid />
      </Section>

      <Section tone="light" lift>
        <SectionHead
          index="01"
          label="Ways to work together"
          title="Pick the *model* that fits."
          intro="Every project starts with a free call and a written scope. We shape the plan with you once we understand what you need."
        />
        <div className="swipe-row grid grid-cols-1 gap-5 lg:grid-cols-3">
          {ENGAGEMENTS.map((e, i) => (
            <Reveal key={e.name} delay={i * 0.08} className="h-full">
              <div
                className={cn(
                  "card-hover flex h-full flex-col rounded-[24px] p-8",
                  e.featured ? "bg-cobalt text-white shadow-[0_30px_60px_-25px_rgba(10,26,156,0.6)]" : "bg-white shadow-[0_1px_0_rgba(0,0,0,0.04),0_20px_40px_-30px_rgba(0,0,0,0.25)]",
                )}
              >
                <div className="flex items-center justify-between">
                  <p className={cn("font-mono text-[11px] uppercase tracking-[0.14em]", e.featured ? "text-white/70" : "text-muted")}>{e.fit}</p>
                  {e.featured && <span className="rounded-full bg-white px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-cobalt">Popular</span>}
                </div>
                <h3 className="mt-10 text-[30px] tracking-tight">{e.name}</h3>
                <p className={cn("mt-3 text-[16px] leading-relaxed", e.featured ? "text-white/80" : "text-muted")}>{e.body}</p>
                <ul className={cn("mt-8 space-y-3 border-t pt-8 text-[15px]", e.featured ? "border-white/20" : "border-line")}>
                  {e.points.map((p) => (
                    <li key={p} className="flex items-center gap-3">
                      <span className={cn("grid size-5 place-items-center rounded-full", e.featured ? "bg-white text-cobalt" : "bg-cobalt text-white")}>
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-10">
                  <Button to="/contact#brief" variant={e.featured ? "light" : "dark"} size="lg" className="w-full" arrow>Tell us what you need</Button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Process index="02" lift />

      <Section tone="cobalt" grid lift>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div>
            <Reveal><p className="eyebrow mb-6"><span className="mr-2 text-fg">(03)</span>FAQ</p></Reveal>
            <Words text="Before you *ask.*" className="text-[clamp(2.25rem,5.2vw,4.25rem)] leading-[1.02] tracking-[-0.025em]" />
          </div>
          <Faq items={FAQ} />
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
