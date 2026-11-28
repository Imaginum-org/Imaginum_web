import ProjectCard, { IdeasCard } from "@/components/ProjectCard";
import CtaBand from "@/components/CtaBand";
import { Button, PageHero, Section, Seo } from "@/components/ui/primitives";
import { PROJECTS } from "@/data/projects";

export default function Work() {
  const [flagship, ...rest] = PROJECTS;
  return (
    <>
      <Seo title="Work" description="Products Imaginum has built and launched: Unideals, Glyph, iFlow and the CSED VIT website." />
      <PageHero label="Work" icon="briefcase" title="*Proof* of work." intro="In-house products we run ourselves and client work we've delivered. Open any project for the full story.">
        <Button to="/contact#book" variant="light" size="lg" arrow>Book a free call</Button>
      </PageHero>
      <Section tone="light" lift>
        <div className="flex flex-col gap-16 md:gap-20">
          <ProjectCard project={flagship} size="lg" />
          <div className="grid grid-cols-1 gap-x-6 gap-y-16 md:grid-cols-2 md:gap-y-20">
            {rest.map((p, i) => <ProjectCard key={p.slug} project={p} delay={(i % 2) * 0.1} />)}
            <IdeasCard delay={0.1} />
          </div>
        </div>
      </Section>
      <CtaBand title="Your product could be *next.*" />
    </>
  );
}
