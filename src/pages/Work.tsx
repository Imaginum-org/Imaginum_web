import ProjectCard, { IdeasCard } from "@/components/ProjectCard";
import CtaBand from "@/components/CtaBand";
import { Button, PageHero, Section, Seo } from "@/components/ui/primitives";
import { breadcrumbs, graph, projectList } from "@/lib/seo";
import { PROJECTS } from "@/data/projects";

export default function Work() {
  return (
    <>
      <Seo
        title="Work"
        description="Products built by Imaginum: Unideals, the campus marketplace for verified students; Termium, the terminal for coding agents; KeyKO, a typing fighting game; Glyph; iFlow, our internal workspace; and the official CSED VIT website."
        schema={graph(breadcrumbs([{ name: "Work", path: "/work" }]), projectList())}
      />
      <PageHero label="Work" icon="briefcase" title="*Proof* of work." intro="In-house products we run ourselves and client work we've delivered. Open any project for the full story.">
        <Button to="/contact#book" variant="light" size="lg" arrow>Book a free call</Button>
      </PageHero>
      <Section tone="light" lift>
        <div className="flex flex-col gap-8 md:gap-10">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} reverse={i % 2 === 1} />
          ))}
          <IdeasCard />
        </div>
      </Section>
      <CtaBand title="Your product could be *next.*" />
    </>
  );
}
