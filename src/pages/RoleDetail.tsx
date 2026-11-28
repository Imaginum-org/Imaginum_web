import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import ApplyForm from "@/components/ApplyForm";
import { Reveal, Words } from "@/components/ui/motion";
import { Section, Seo } from "@/components/ui/primitives";
import { getRole } from "@/data/roles";
import NotFound from "./NotFound";

export default function RoleDetail() {
  const { slug } = useParams();
  const role = getRole(slug);
  if (!role) return <NotFound />;
  const meta = [role.type, role.location, role.duration, role.pay].filter(Boolean) as string[];

  return (
    <>
      <Seo title={`${role.title} (${role.type})`} description={role.summary} />
      <header data-tone="cobalt" className="dot-grid">
        <div className="container-x pb-20 pt-36 md:pt-48">
          <Reveal y={10}>
            <Link to="/careers" className="eyebrow inline-flex items-center gap-2 hover:text-white">
              <ArrowLeft className="size-3.5" /> All roles
            </Link>
          </Reveal>
          <Words as="h1" text={role.title} className="mt-8 max-w-4xl text-[clamp(2.75rem,6.5vw,5.5rem)] leading-[1] tracking-[-0.03em]" />
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap gap-2">
              {meta.map((m) => (
                <span key={m} className="rounded-full bg-cobalt-deep px-4 py-2 font-mono text-[12px] uppercase tracking-wider">{m}</span>
              ))}
            </div>
            <p className="mt-8 max-w-2xl text-[18px] leading-relaxed text-muted">{role.summary}</p>
          </Reveal>
        </div>
      </header>

      <Section tone="light" lift>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div className="space-y-14">
            <List title="What you'll do" items={role.responsibilities} />
            <List title="What we're looking for" items={role.requirements} />
            {role.niceToHave && <List title="Nice to have" items={role.niceToHave} />}
          </div>
          <div className="h-fit rounded-[24px] bg-white p-6 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.3)] sm:p-9 lg:sticky lg:top-28">
            <p className="mb-6 text-[22px] tracking-tight">Apply for this role</p>
            <ApplyForm role={role.title} />
          </div>
        </div>
      </Section>
    </>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <Reveal>
      <p className="eyebrow mb-5">{title}</p>
      <ul className="border-t border-line">
        {items.map((i) => (
          <li key={i} className="flex gap-4 border-b border-line py-5 text-[17px] leading-relaxed">
            <span className="mt-2.5 size-1.5 shrink-0 bg-cobalt" /> {i}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
