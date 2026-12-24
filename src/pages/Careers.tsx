import { ICONS, PixelArt, type IconName } from "@/components/Pixel";
import { SnowCap } from "@/components/Festive";
import { CAREERS_PAD } from "@/data/pads";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ApplyForm from "@/components/ApplyForm";
import { Reveal, Words } from "@/components/ui/motion";
import { ArrowDot, Button, PageHero, Section, SectionHead, Seo } from "@/components/ui/primitives";
import { ROLES, type RoleType } from "@/data/roles";
import { breadcrumbs, graph } from "@/lib/seo";
import { cn } from "@/lib/utils";

const PERKS: { icon: IconName; title: string; body: string }[] = [
  { icon: "rocket", title: "Ship real products", body: "Your work goes live on Unideals, iFlow and client projects, not practice repos." },
  { icon: "people", title: "Learn from founders", body: "Direct mentorship and honest reviews from the core team, every week." },
  { icon: "browser", title: "Remote & flexible", body: "Work around your classes. We care about what you ship, not hours online." },
  { icon: "document", title: "A portfolio that speaks", body: "Live links and a recommendation for strong work." },
];

const HIRING = [
  { step: "01", title: "Apply", body: "Send your best work. We read every application." },
  { step: "02", title: "Intro call", body: "20 minutes about you and what you want to build." },
  { step: "03", title: "Small task", body: "A short, practical task close to the real work." },
  { step: "04", title: "Ship", body: "Onboarding, your first task and your first release." },
];

const TYPES: ("All" | RoleType)[] = ["All", "Internship", "Contract", "Part-time", "Full-time"];

export default function Careers() {
  const [filter, setFilter] = useState<(typeof TYPES)[number]>("All");
  const roles = useMemo(() => (filter === "All" ? ROLES : ROLES.filter((r) => r.type === filter)), [filter]);
  const types = TYPES.filter((t) => t === "All" || ROLES.some((r) => r.type === t));

  return (
    <>
      <Seo
        title="Careers & Internships"
        description="Join Imaginum. Internships, contract and part-time roles for developers and designers who want to ship real products with a small team."
        schema={graph(breadcrumbs([{ name: "Careers", path: "/careers" }]))}
      />
      <PageHero
        label="Careers"
        pad={CAREERS_PAD}
        cols={2}
        title="*Build* with us."
        intro="We're a young studio shipping real products. If you'd rather ship than just study, we'd love to hear from you."
      >
        <Button to="/careers#roles" variant="light" size="lg" arrow>See open roles</Button>
        <Button to="/careers#apply" variant="outline" size="lg">Open application</Button>
      </PageHero>

      <Section tone="light" lift>
        <SectionHead index="01" label="Why join" title="Real work, *real* growth." />
        <div className="swipe-row grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PERKS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08} className="h-full">
              <div className="h-full rounded-[22px] bg-white p-7 shadow-[0_1px_0_rgba(0,0,0,0.04),0_20px_40px_-30px_rgba(0,0,0,0.25)] card-hover">
                <div className="flex items-start justify-between">
                  <span className="key key-blue grid size-14 place-items-center">
                    <SnowCap seed={i} />
                    <PixelArt mask={ICONS[p.icon]} tile={p.icon === "document" ? 2.9 : 2.5} variant="solid" />
                  </span>
                  <span className="font-mono text-[12px] text-muted">0{i + 1}</span>
                </div>
                <h3 className="mt-12 text-[22px] tracking-tight">{p.title}</h3>
                <p className="mt-2 text-[15.5px] leading-relaxed text-muted">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="roles" tone="deep" lift>
        <SectionHead index="02" label="Open roles" title="Open *positions.*" />
        {ROLES.length > 0 && (
          <div className="mb-8 flex flex-wrap gap-2">
            {types.map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={cn("key h-10 px-4 text-[14px]", filter === t ? "key-white" : "key-ghost")}
              >
                <span className="relative">{t}</span>
              </button>
            ))}
          </div>
        )}
        {roles.length > 0 ? (
          <div className="border-t border-line">
            {roles.map((r) => (
              <Link key={r.slug} to={`/careers/${r.slug}`} className="group grid items-center gap-4 border-b border-line py-8 md:grid-cols-[1.6fr_1fr_auto] md:gap-8">
                <div>
                  <p className="text-[26px] tracking-tight transition-transform duration-500 group-hover:translate-x-2">{r.title}</p>
                  <p className="mt-1 text-[15px] text-muted">{r.summary}</p>
                </div>
                <p className="eyebrow">{[r.type, r.location, r.duration, r.pay].filter(Boolean).join(" · ")}</p>
                <ArrowDot />
              </Link>
            ))}
          </div>
        ) : (
          <Reveal>
            <div className="dot-grid rounded-[24px] border border-dashed border-white/25 p-10 sm:p-14">
              <p className="relative font-pixel text-[clamp(1.75rem,4vw,2.75rem)] font-bold uppercase leading-tight">
                No openings right now<span className="animate-blink">_</span>
              </p>
              <p className="relative mt-5 max-w-lg text-[17px] leading-relaxed text-muted">
                We open internship and contract roles as projects come in. Send an open application and you'll be first in line when something fits.
              </p>
              <div className="relative mt-8"><Button to="/careers#apply" variant="light" size="lg" arrow>Send an open application</Button></div>
            </div>
          </Reveal>
        )}
      </Section>

      <Section tone="light" lift>
        <SectionHead index="03" label="How we hire" title="Four simple *steps.*" />
        <div className="grid gap-px overflow-hidden rounded-[24px] bg-line md:grid-cols-2 lg:grid-cols-4">
          {HIRING.map((h, i) => (
            <Reveal key={h.step} delay={i * 0.08} className="h-full bg-paper">
              <div className="group h-full p-8">
                <span className="key key-blue grid size-12 place-items-center font-pixel text-[15px] font-bold">{h.step}</span>
                <h3 className="mt-10 text-[24px] tracking-tight">{h.title}</h3>
                <p className="mt-2 text-[15.5px] leading-relaxed text-muted">{h.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="apply" tone="cobalt" grid lift>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal><p className="eyebrow mb-6"><span className="mr-2 text-fg">(04)</span>Apply</p></Reveal>
            <Words text="*Open* application." className="text-[clamp(2.25rem,5.2vw,4.25rem)] leading-[1.02] tracking-[-0.025em]" />
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-sm text-[17px] leading-relaxed text-muted">Don't see your role? Tell us what you're great at. Links to real work beat long resumes.</p>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <div data-tone="light" className="rounded-[24px] p-6 shadow-2xl sm:p-10">
              <ApplyForm />
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
