import { TEAM_SET } from "@/data/voxels";
import TeamGrid from "@/components/TeamGrid";
import { Reveal, Words } from "@/components/ui/motion";
import { breadcrumbs, graph, people } from "@/lib/seo";
import { Button, PageHero, Section, SectionHead, Seo } from "@/components/ui/primitives";

const STORY = [
  { when: "Year 2", what: "A few friends in college start building together as one team." },
  { when: "First client", what: "We ship the official website for CSED at VIT." },
  { when: "Unideals", what: "Our campus marketplace idea grows into a real product." },
  { when: "iFlow", what: "We build the workspace we wished we had, and run our own work on it." },
  { when: "Now", what: "Imaginum: building our own products, and taking on founding clients." },
];

export default function Team() {
  return (
    <>
      <Seo title="Team & Founders" description="Meet the team behind Imaginum: co-founders Sarthak Krishak and Kamal Sinha, with Anurag Adarsh, Aditya Narayan, Ashutosh Dash and Utkarsh Raj." schema={graph(breadcrumbs([{ name: "Team", path: "/team" }]), people())} />
      <PageHero
        label="Team"
        models={TEAM_SET}
        title="The *people* behind it."
        intro="A small team that started building together in college and never stopped. Two co-founders, a growing core team, and room for more."
      />

      <Section tone="light" lift>
        <TeamGrid />
      </Section>

      <Section tone="deep" lift>
        <SectionHead index="01" label="Our story" title="How we got *here.*" />
        <ol className="border-t border-line">
          {STORY.map((s, i) => (
            <Reveal key={s.when} delay={i * 0.05}>
              <li className="group grid gap-3 border-b border-line py-8 md:grid-cols-[220px_1fr_auto] md:items-center md:gap-10">
                <p className="font-pixel text-[20px] font-bold uppercase text-accent">{s.when}</p>
                <p className="text-[clamp(1.3rem,2.4vw,1.9rem)] leading-snug tracking-tight transition-transform duration-500 group-hover:translate-x-2">{s.what}</p>
                <span className="hidden font-mono text-[12px] text-muted md:block">0{i + 1}</span>
              </li>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section tone="cobalt" grid lift>
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow mb-6">Join us +</p>
            <Words text="Want to build *with us?*" className="text-[clamp(2.5rem,6vw,5rem)] leading-[1] tracking-[-0.03em]" />
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-md text-[17px] leading-relaxed text-muted">We're always looking for curious builders: interns, contract developers and designers who want to ship real products.</p>
            </Reveal>
          </div>
          <Button to="/careers" variant="light" size="lg" arrow>See careers</Button>
        </div>
      </Section>
    </>
  );
}
