import { Link } from "react-router-dom";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import ProjectCard, { IdeasCard } from "@/components/ProjectCard";
import TeamGrid from "@/components/TeamGrid";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import ServiceGrid from "@/components/ServiceGrid";
import Process from "@/components/Process";
import { FloatingPixel, KeyCombo, Keycap, Pixel, SpinBadge } from "@/components/Decor";
import { Counter, Reveal, Words } from "@/components/ui/motion";
import { ArrowLink, Section, SectionHead, Seo } from "@/components/ui/primitives";
import { PROJECTS } from "@/data/projects";
import { FAQ, STATS } from "@/data/site";

const WHY = [
  { n: "01", title: "We think like founders", body: "We run our own products, so we care about users and growth, not just finishing tickets." },
  { n: "02", title: "One team, start to finish", body: "No hand-offs between agencies. The people on your first call are the people who build it." },
  { n: "03", title: "A working link every week", body: "You see real progress on a live link every week, never a slide deck." },
  { n: "04", title: "We stay after launch", body: "Fixes, improvements and a retainer if you want us to keep shipping." },
];

export default function Home() {
  const [flagship, ...rest] = PROJECTS;
  return (
    <>
      <Seo
        title="Imaginum"
        description="Imaginum is a product studio. We take ideas from first call to launched product for founders and teams, and run our own, like Unideals and iFlow."
      />
      <Hero />
      <Marquee />

      {/* Intro statement + stats */}
      <Section tone="light" className="pb-0 md:pb-0">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[220px_1fr]">
          <div className="relative">
            <Reveal><p className="eyebrow pt-3">(About) Imaginum</p></Reveal>
            <div className="relative mt-10 hidden h-56 lg:block">
              <FloatingPixel name="cursor" size={64} className="left-2 top-2 text-cobalt" speed={40} />
              <div className="absolute left-16 top-28 rotate-6"><Keycap label="I" size={60} tone="blue" /></div>
              <FloatingPixel name="star" size={30} className="left-36 top-6 text-cobalt-sky" speed={70} delay={1} />
            </div>
          </div>
          <div>
            <Words
              text="We're four founders who started building in our second year of college. Today we take products from *idea* to launch for founders and teams, and run our own."
              className="text-[clamp(1.9rem,3.8vw,3.4rem)] font-normal leading-[1.12] tracking-[-0.02em]"
            />
            <div className="mt-16 grid grid-cols-2 border-t border-line md:grid-cols-4">
              {STATS.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.08} className="border-line py-8 pr-4 max-md:[&:nth-child(odd)]:border-r md:border-r md:px-6 md:first:pl-0 md:last:border-r-0">
                  <Counter to={s.value} suffix={s.suffix} className="font-pixel text-[52px] font-bold leading-none text-cobalt md:text-[64px]" />
                  <p className="mt-4 text-[14px] text-muted">{s.label}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Work */}
      <Section id="work" tone="light">
        <SectionHead
          index="01"
          label="Selected work"
          title="*Proof,* not promises."
          intro="Products we've built and launched, for clients and for ourselves."
          action={<ArrowLink to="/work">View all work</ArrowLink>}
        />
        <div className="flex flex-col gap-16 md:gap-20">
          <ProjectCard project={flagship} size="lg" />
          <div className="grid grid-cols-1 gap-x-6 gap-y-16 md:grid-cols-2 md:gap-y-20">
            {rest.map((p, i) => <ProjectCard key={p.slug} project={p} delay={(i % 2) * 0.1} />)}
            <IdeasCard delay={0.1} />
          </div>
        </div>
      </Section>

      {/* Services */}
      <Section id="services" tone="cobalt" grid lift>
        <FloatingPixel name="plus" size={54} className="-top-4 right-0 hidden text-white/25 md:block" />
        <FloatingPixel name="heart" size={40} className="-bottom-16 left-[38%] hidden text-white/20 md:block" speed={90} delay={2} />
        <SectionHead
          index="02"
          label="Services"
          title="What we *build* for you."
          intro="From a launch site to a full product with AI built in. One team takes you from idea to launch."
          action={<ArrowLink to="/services">Services & pricing</ArrowLink>}
        />
        <ServiceGrid />
      </Section>

      {/* Why us */}
      <Section tone="light" lift>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal><p className="eyebrow mb-6"><span className="mr-2 text-fg">(03)</span>Why Imaginum</p></Reveal>
            <Words text="We build your product like it's *ours.*" className="text-[clamp(2.25rem,5.2vw,4.25rem)] font-normal leading-[1.02] tracking-[-0.025em]" />
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-md text-[17px] leading-relaxed text-muted">
                Because we run our own products, we know what it takes to launch something people come back to.
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <KeyCombo keys={["⌘", "S"]} result="Shipped." className="mt-12" />
            </Reveal>
          </div>
          <div className="border-t border-line">
            {WHY.map((w, i) => (
              <Reveal key={w.n} delay={i * 0.06}>
                <div className="group grid grid-cols-[48px_1fr] gap-4 border-b border-line py-9 transition-colors">
                  <span className="font-mono text-[13px] text-muted transition-colors group-hover:text-cobalt">{w.n}</span>
                  <div>
                    <h3 className="text-[24px] tracking-tight transition-transform duration-500 group-hover:translate-x-1.5">{w.title}</h3>
                    <p className="mt-2 max-w-md text-[16px] leading-relaxed text-muted">{w.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Process index="04" lift />

      {/* Team */}
      <Section id="team" tone="light" lift>
        <SectionHead
          index="05"
          label="The team"
          title="*Four* founders, one studio."
          intro="Tap a card to meet us. On every project, you work with us directly."
          action={<ArrowLink to="/team">Meet the team</ArrowLink>}
        />
        <TeamGrid />
      </Section>

      {/* FAQ */}
      <Section tone="cobalt" grid lift>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div>
            <Reveal><p className="eyebrow mb-6"><span className="mr-2 text-fg">(06)</span>FAQ</p></Reveal>
            <Words text="Good *questions.*" className="text-[clamp(2.25rem,5.2vw,4.25rem)] font-normal leading-[1.02] tracking-[-0.025em]" />
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-sm text-[17px] leading-relaxed text-muted">
                Something else on your mind? <Link to="/contact" className="text-fg underline underline-offset-4">Ask us directly</Link>.
              </p>
            </Reveal>
            <Reveal delay={0.25} className="mt-14 hidden lg:block">
              <SpinBadge text="Ask us anything • Reply in 24h • " size={150} className="text-white">
                <Pixel name="smile" size={34} className="text-white" />
              </SpinBadge>
            </Reveal>
          </div>
          <Faq items={FAQ} />
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
