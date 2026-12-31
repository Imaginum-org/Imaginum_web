import { WORK } from "@/data/voxels";
import ProjectCard, { IdeasCard } from "@/components/ProjectCard";
import CtaBand from "@/components/CtaBand";
import { Button, PageHero, Section, Seo } from "@/components/ui/primitives";
import { breadcrumbs, graph, projectList } from "@/lib/seo";
import { PROJECTS } from "@/data/projects";

export default function Work() {
  return (
    <>
      <Seo
        title="Our Work: Products We've Built"
        description="Products built by Imaginum: Unideals, the campus marketplace; Termium, the terminal for coding agents; Frog, a quiet Windows browser; iFlow, a team workspace; Kagami, your Android phone on your PC; Nib, a pen for your Windows screen; Unlined, documents and diagrams on one page; the games KeyKO and Breachpoint; Glyph; and the official CSED VIT website."
        schema={graph(breadcrumbs([{ name: "Work", path: "/work" }]), projectList())}
      />
      <PageHero label="Work" models={WORK} title="*Proof* of work." intro="In-house products we run ourselves and client work we've delivered. Open any project for the full story.">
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
