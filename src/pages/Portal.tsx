import { useEffect, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CalendarDays, Check, LogOut, Mail } from "lucide-react";
import { Reveal, Words, EASE } from "@/components/ui/motion";
import { Section, Seo, Status } from "@/components/ui/primitives";
import type { MilestoneState, PortalProject } from "@/data/portal";
import { TEAM } from "@/data/team";
import { SITE } from "@/data/site";
import { logout, refreshAccount, useAccount } from "@/lib/auth";
import { cn } from "@/lib/utils";

const SEGMENTS = 20;

export default function Portal() {
  const account = useAccount();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const projects = account?.projects ?? [];
  const [slug, setSlug] = useState<string | null>(null);

  useEffect(() => {
    void refreshAccount();
  }, []);

  if (!account) return <Navigate to={`/login?next=${encodeURIComponent(pathname)}`} replace />;

  const current = projects.find((p) => p.slug === slug) ?? projects[0];
  const first = account.name.split(" ")[0];

  return (
    <>
      <Seo title="Client portal" description="Imaginum client portal." noindex />

      <header data-tone="cobalt" data-anim className="dot-grid relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute -right-56 -top-20 size-[900px] bg-[radial-gradient(closest-side,rgba(58,85,255,0.42),transparent)]" />
        <div className="container-x relative pb-20 pt-36 md:pb-24 md:pt-44">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <Reveal y={10}>
                <p className="eyebrow mb-6">
                  Client portal <span className="ml-2 bg-white px-2 py-0.5 font-pixel text-[10px] font-bold text-cobalt">{account.kind === "client" ? "Client" : "Team"}</span>
                </p>
              </Reveal>
              <Words as="h1" text={`Welcome back, *${first}.*`} className="text-[clamp(2.75rem,6vw,5rem)] font-normal leading-[0.95] tracking-[-0.035em]" />
              <Reveal delay={0.2}>
                <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-muted">
                  {account.kind === "client" ? "Everything about your project: where it stands, what's next and every link you need." : "Every project we're running, in one place. Post updates from admin.imaginum.in."}
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.25}>
              <button
                onClick={() => {
                  logout();
                  navigate("/login", { replace: true });
                }}
                className="key key-ghost inline-flex h-11 items-center gap-2 px-4 text-[14px] font-medium"
              >
                <LogOut className="relative size-4" /> <span className="relative">Log out</span>
              </button>
            </Reveal>
          </div>

          {projects.length > 1 && (
            <Reveal delay={0.3}>
              <div className="no-scrollbar -mx-1 mt-12 flex gap-2.5 overflow-x-auto px-1 pb-2" role="tablist" aria-label="Projects">
                {projects.map((p) => (
                  <button
                    key={p.slug}
                    role="tab"
                    aria-selected={p.slug === current?.slug}
                    onClick={() => setSlug(p.slug)}
                    className={cn("key my-1 inline-flex h-11 shrink-0 items-center gap-2.5 px-4 text-[14px] font-medium", p.slug === current?.slug ? "key-white text-cobalt" : "key-ghost")}
                  >
                    <span className="relative">{p.name}</span>
                  </button>
                ))}
              </div>
            </Reveal>
          )}
        </div>
      </header>

      <Section tone="light" lift className="!pt-16 md:!pt-20">
        {current ? (
          <AnimatePresence mode="wait">
            <motion.div key={current.slug} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35, ease: EASE }}>
              <ProjectBoard project={current} />
            </motion.div>
          </AnimatePresence>
        ) : (
          <div className="rounded-[24px] border-2 border-dashed border-cobalt/20 p-12 text-center">
            <p className="text-[22px] tracking-tight">No projects yet</p>
            <p className="mt-2 text-muted">Your project will appear here as soon as we kick off.</p>
          </div>
        )}
      </Section>
    </>
  );
}

const panel = "rounded-[24px] bg-white p-6 shadow-[0_1px_0_rgba(10,26,156,0.05),0_24px_60px_-36px_rgba(10,26,156,0.45)] ring-1 ring-cobalt/[0.07] md:p-8";

function ProjectBoard({ project: p }: { project: PortalProject }) {
  const done = p.milestones.filter((m) => m.state === "done").length;
  const active = p.milestones.some((m) => m.state === "active") ? 0.5 : 0;
  const pct = Math.round(((done + active) / (p.milestones.length || 1)) * 100);
  const lit = Math.round((pct / 100) * SEGMENTS);
  const nextUp = p.milestones.find((m) => m.state === "active") ?? p.milestones.find((m) => m.state === "next");

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.5fr_1fr]">
      <div className="space-y-5">
        {/* Overview */}
        <div className={panel}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="rounded-full bg-cobalt-soft px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-cobalt">{p.client}</span>
            <Status status={p.status} className="text-muted" />
          </div>
          <h2 className="mt-6 text-[clamp(2rem,4vw,3rem)] font-medium leading-none tracking-tight">{p.name}</h2>
          <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-muted">{p.summary}</p>

          <div className="mt-8 border-t border-line pt-6">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Progress</p>
                <p className="mt-2 text-[15px]">
                  Phase: <span className="font-medium">{p.phase}</span>
                  {nextUp && <span className="text-muted"> · Now: {nextUp.title}</span>}
                </p>
              </div>
              <p className="font-pixel text-[34px] font-bold leading-none text-cobalt">{pct}%</p>
            </div>
            <div className="mt-4 flex gap-[3px]" aria-hidden>
              {Array.from({ length: SEGMENTS }, (_, i) => (
                <motion.span
                  key={i}
                  className={cn("h-3 flex-1", i < lit ? "bg-cobalt" : "bg-cobalt/10")}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.15 + i * 0.03 }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Milestones */}
        <div className={panel}>
          <p className="eyebrow mb-6">Milestones</p>
          <ol className="relative">
            {p.milestones.map((m, i) => (
              <li key={m.title} className="relative flex gap-4 pb-6 last:pb-0">
                {i < p.milestones.length - 1 && <span aria-hidden className={cn("absolute left-[13px] top-8 h-[calc(100%-24px)] w-[2px]", m.state === "done" ? "bg-cobalt" : "bg-cobalt/15")} />}
                <MilestoneDot state={m.state} />
                <div className="pt-0.5">
                  <p className={cn("text-[17px] tracking-tight", m.state === "next" && "text-muted")}>{m.title}</p>
                  <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                    {m.state === "done" ? "Done" : m.state === "active" ? "In progress" : "Up next"}
                    {m.note && ` · ${m.note}`}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Updates */}
        <div className={panel}>
          <p className="eyebrow mb-6">Latest updates</p>
          <div className="divide-y divide-line">
            {!p.updates.length && <p className="text-[15px] text-muted">Nothing posted yet. Your first update will show up here.</p>}
            {p.updates.map((u, i) => (
              <div key={i} className="grid gap-2 py-5 first:pt-0 last:pb-0 md:grid-cols-[110px_1fr] md:gap-6">
                <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-muted">{u.date ?? "Latest"}</p>
                <div>
                  <p className="text-[17px] tracking-tight">{u.title}</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-muted">{u.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-5">
        {/* Links */}
        <div className={panel}>
          <p className="eyebrow mb-5">Links</p>
          <div className="flex flex-col gap-2.5">
            {p.links.map((l) => {
              const ext = l.href.startsWith("http");
              const cls = "key key-white flex h-12 items-center justify-between gap-3 px-4 text-[14.5px] font-medium";
              const inner = (
                <>
                  <span className="relative truncate">{l.label}</span>
                  <ArrowUpRight className="relative size-4 shrink-0 text-cobalt" />
                </>
              );
              return ext ? (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={cls}>
                  {inner}
                </a>
              ) : (
                <Link key={l.href} to={l.href} className={cls}>
                  {inner}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Need something */}
        <div className={cn(panel, "bg-cobalt text-white ring-0")} data-tone="cobalt">
          <p className="eyebrow mb-4">Need something?</p>
          <p className="text-[20px] leading-snug tracking-tight">Ask for a change, or get on a call with the team.</p>
          <div className="mt-6 flex flex-col gap-2.5">
            <a href={`mailto:${SITE.email}?subject=${encodeURIComponent(`[${p.name}] Change request`)}`} className="key key-white inline-flex h-12 items-center gap-2 px-4 text-[14.5px] font-medium">
              <Mail className="relative size-4 text-cobalt" /> <span className="relative">Request a change</span>
            </a>
            <Link to="/contact#book" className="key key-ghost inline-flex h-12 items-center gap-2 px-4 text-[14.5px] font-medium">
              <CalendarDays className="relative size-4" /> <span className="relative">Book a call</span>
            </Link>
          </div>
        </div>

        {/* Team */}
        <div className={panel}>
          <p className="eyebrow mb-5">Your team</p>
          <div className="flex flex-wrap gap-3">
            {TEAM.map((m) => (
              <div key={m.slug} className="flex items-center gap-2.5 rounded-full bg-cobalt-soft py-1 pl-1 pr-3.5">
                <span className="grid size-8 place-items-center overflow-hidden rounded-full bg-cobalt font-pixel text-[11px] font-bold text-white">
                  {m.image ? <img src={m.image} alt="" className="h-full w-full origin-[50%_25%] scale-[1.9] object-cover object-top" /> : m.name[0]}
                </span>
                <span className="text-[13.5px]">{m.name.split(" ")[0]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MilestoneDot({ state }: { state: MilestoneState }) {
  if (state === "done")
    return (
      <span className="relative z-[1] grid size-7 shrink-0 place-items-center bg-cobalt text-white">
        <Check className="size-3.5" strokeWidth={3} />
      </span>
    );
  if (state === "active")
    return (
      <span className="relative z-[1] grid size-7 shrink-0 place-items-center border-2 border-cobalt bg-white">
        <span className="size-2.5 animate-blink bg-cobalt" />
      </span>
    );
  return <span className="relative z-[1] size-7 shrink-0 border-2 border-cobalt/20 bg-white" />;
}
