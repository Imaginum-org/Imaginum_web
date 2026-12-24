import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import ProjectMedia from "@/components/ProjectMedia";
import { SiteButton, SiteLink } from "@/components/ProjectCard";
import CtaBand from "@/components/CtaBand";
import { Reveal, Words } from "@/components/ui/motion";
import { ArrowDot, Section, Seo, Status } from "@/components/ui/primitives";
import { PROJECTS, getProject } from "@/data/projects";
import { breadcrumbs, graph, projectSchema } from "@/lib/seo";
import NotFound from "./NotFound";

export default function CaseStudy() {
  const { slug } = useParams();
  const project = getProject(slug);
  if (!project) return <NotFound />;
  const next = PROJECTS[(PROJECTS.indexOf(project) + 1) % PROJECTS.length];

  return (
    <>
      <Seo
        title={`${project.name} case study`}
        description={`${project.name}: ${project.tagline} ${project.summary}`}
        image={`/work/og/${project.slug}.jpg`}
        schema={graph(breadcrumbs([{ name: "Work", path: "/work" }, { name: project.name, path: `/work/${project.slug}` }]), projectSchema(project))}
      />

      <header data-tone="cobalt" className="dot-grid">
        <div className="container-x pb-16 pt-36 md:pt-48">
          <Reveal y={10}>
            <Link to="/work" className="key key-ghost inline-flex h-10 items-center gap-2 px-3.5 text-[13.5px] font-medium">
              <ArrowLeft className="relative size-3.5" /> <span className="relative">All work</span>
            </Link>
          </Reveal>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              {/* Pixel type is wide: long names step down so they always fit the column and the phone */}
              <div style={{ fontSize: `min(clamp(3.25rem, 10vw, 8.5rem), ${(68 / project.name.length).toFixed(2)}rem, calc((100vw - 2.5rem) / ${project.name.length}))` }}>
                <Words as="h1" text={`*${project.name.replace(/ /g, " ")}*`} className="leading-[0.85]" />
              </div>
              <Reveal delay={0.2}>
                <p className="mt-6 max-w-xl text-[clamp(1.35rem,2.4vw,2rem)] leading-snug tracking-tight">{project.tagline}</p>
              </Reveal>
            </div>
            <Reveal delay={0.3}>
              <dl className="grid grid-cols-3 gap-6 border-t border-line pt-6">
                <div>
                  <dt className="eyebrow">Type</dt>
                  <dd className="mt-2 text-[16px]">{project.kind}</dd>
                </div>
                <div>
                  <dt className="eyebrow">Status</dt>
                  <dd className="mt-2"><Status status={project.status} /></dd>
                </div>
                <div>
                  <dt className="eyebrow">Access</dt>
                  <dd className="mt-2 text-[16px]">{project.access}</dd>
                </div>
              </dl>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <SiteButton project={project} size="lg" light />
                <SiteLink project={project} className="text-[13px] text-white" />
              </div>
            </Reveal>
          </div>
        </div>
        <div className="container-x pb-16">
          <Reveal delay={0.2}>
            <ProjectMedia project={project} className="aspect-[4/3] md:aspect-[16/8]" />
          </Reveal>
        </div>
      </header>

      <Section tone="light" lift>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[220px_1fr]">
          <p className="eyebrow pt-2">(01) Overview</p>
          <div className="max-w-4xl">
            <Words text={project.summary} className="text-[clamp(1.6rem,3vw,2.6rem)] leading-[1.2] tracking-[-0.015em]" />
            {project.problem && (
              <Reveal delay={0.1}>
                <div className="mt-14 grid gap-4 border-t border-line pt-10 md:grid-cols-[180px_1fr]">
                  <p className="eyebrow">The problem</p>
                  <p className="text-[18px] leading-relaxed text-muted">{project.problem}</p>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </Section>

      {project.built && (
        <Section tone="deep" lift>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[220px_1fr]">
            <p className="eyebrow pt-2">(02) What we built</p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {project.built.map((b, i) => (
                <Reveal key={b.title} delay={(i % 2) * 0.08} className="h-full">
                  <div className="h-full rounded-[22px] border border-line bg-white/[0.03] p-7 transition-colors duration-500 hover:border-white/30">
                    <span className="font-pixel text-[32px] font-bold text-accent">0{i + 1}</span>
                    <h3 className="mt-10 text-[24px] tracking-tight">{b.title}</h3>
                    <p className="mt-3 text-[16px] leading-relaxed text-muted">{b.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Section>
      )}

      <section data-tone="cobalt" className="dot-grid relative z-[1] -mt-10 rounded-t-[36px] pb-20 md:-mt-14 md:rounded-t-[56px] md:pb-28">
        <Link to={`/work/${next.slug}`} className="container-x group grid items-end gap-8 pb-16 pt-24 md:grid-cols-[1fr_auto]">
          <div>
            <p className="eyebrow">Next project</p>
            <p className="mt-5 text-[clamp(3rem,8vw,6.5rem)] font-medium leading-none tracking-[-0.035em] transition-transform duration-700 ease-out group-hover:translate-x-3">
              {next.name}
            </p>
            <p className="mt-4 text-[17px] text-muted">{next.tagline}</p>
          </div>
          <ArrowDot className="size-16" />
        </Link>
      </section>

      <CtaBand title="Want something *like this?*" />
    </>
  );
}
