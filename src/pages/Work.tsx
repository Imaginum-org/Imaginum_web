import ProjectCard, { IdeasCard } from "@/components/ProjectCard";
import CtaBand from "@/components/CtaBand";
import { Button, PageHero, Section, Seo } from "@/components/ui/primitives";
import { PROJECTS } from "@/data/projects";

export default function Work() {
  return (
    <>
      <Seo title="Work" description="Products Imaginum has built and launched: Unideals, Glyph, iFlow and the CSED VIT website." />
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
