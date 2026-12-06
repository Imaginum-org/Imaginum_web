import { useSearchParams } from "react-router-dom";
import { ArrowUpRight, CalendarDays, Mail, MessageCircle, Phone } from "lucide-react";
import BookCall from "@/components/BookCall";
import { Reveal, Words } from "@/components/ui/motion";
import { Field, SmartForm } from "@/components/ui/form";
import { PageHero, Section, Seo } from "@/components/ui/primitives";
import { SITE } from "@/data/site";
import { breadcrumbs, graph } from "@/lib/seo";
import { telUrl } from "@/lib/forms";
import { SERVICES } from "@/data/services";

const BUDGETS = ["Under ₹50k", "₹50k – ₹2L", "₹2L – ₹5L", "₹5L+", "Not sure yet"];
const TIMELINES = ["As soon as possible", "Within a month", "1–3 months", "Just exploring"];

export default function Contact() {
  const [params] = useSearchParams();
  const preset = params.get("service") ?? "";

  const direct = [
    { icon: Mail, label: "Email us", value: SITE.email, href: `mailto:${SITE.email}` },
    ...(SITE.phone ? [{ icon: Phone, label: "Call us", value: SITE.phone, href: telUrl() }] : []),
    ...(SITE.whatsapp ? [{ icon: MessageCircle, label: "WhatsApp", value: "Chat with us", href: `https://wa.me/${SITE.whatsapp}` }] : []),
    ...(SITE.calendarUrl ? [{ icon: CalendarDays, label: "Live calendar", value: "Pick any open slot", href: SITE.calendarUrl }] : []),
    ...SITE.socials.slice(0, 2).map((s) => ({ icon: ArrowUpRight, label: s.label, value: s.href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""), href: s.href })),
  ];

  return (
    <>
      <Seo
        title="Contact"
        description="Book a free 30-minute call with the Imaginum team, or send a project brief. We reply within 24 hours."
        schema={graph(breadcrumbs([{ name: "Contact", path: "/contact" }]), { "@type": "ContactPage", url: `${SITE.url}/contact`, about: { "@id": `${SITE.url}/#organization` } })}
      />
      <PageHero
        label="Contact"
        icon="chat"
        title="Let's *talk.*"
        intro="We're taking on our first founding clients, so you'll talk to the people who build, not a sales team. Book a call, or send a brief if you prefer writing."
      />

      {/* Book a call */}
      <Section id="book" tone="light" lift>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal><p className="eyebrow mb-6"><span className="mr-2 text-fg">(01)</span>Meet us</p></Reveal>
            <Words text="Book a free *30-min* call." className="text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] tracking-[-0.025em]" />
            <Reveal delay={0.15}>
              <ul className="mt-10 space-y-5">
                {[
                  "Talk directly with the team about your idea",
                  "Get honest advice on scope, timeline and budget",
                  "Leave with clear next steps, whether or not we work together",
                ].map((t, i) => (
                  <li key={t} className="flex items-start gap-4 text-[17px]">
                    <span className="mt-0.5 font-mono text-[12px] text-accent">0{i + 1}</span>
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <div className="rounded-[28px] bg-paper p-6 shadow-[0_1px_0_rgba(0,0,0,0.04),0_40px_80px_-40px_rgba(10,26,156,0.35)] ring-1 ring-black/5 sm:p-9" style={{ background: "linear-gradient(180deg,#fff 0%,#f5f6fa 100%)" }}>
              <div className="mb-8 flex items-center justify-between border-b border-line pb-6">
                <div>
                  <p className="text-[20px] font-medium tracking-tight">Intro call with Imaginum</p>
                  <p className="mt-1 text-[14px] text-muted">30 min · Google Meet or phone · Free</p>
                </div>
                <span className="grid size-12 place-items-center rounded-2xl bg-cobalt text-white">
                  <CalendarDays className="size-5" />
                </span>
              </div>
              <BookCall />
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Send a brief */}
      <Section id="brief" tone="cobalt" grid lift>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal><p className="eyebrow mb-6"><span className="mr-2 text-fg">(02)</span>Prefer writing?</p></Reveal>
            <Words text="Send us a *brief.*" className="text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] tracking-[-0.025em]" />
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-sm text-[17px] leading-relaxed text-muted">The more context you share, the more useful our first reply. No commitment, no sales pitch.</p>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <div data-tone="light" className="rounded-[28px] p-6 shadow-2xl sm:p-10">
              <SmartForm
                event="contact_submit"
                subject={(d) => `New project brief: ${d.name}${d.company ? ` (${d.company})` : ""}`}
                submitLabel="Send brief"
                successTitle="Brief received"
                successBody="Thanks for reaching out. The team will read it and get back to you within 24 hours."
              >
                <Field label="Your name"><input name="name" required autoComplete="name" className="field" /></Field>
                <Field label="Email"><input name="email" type="email" required autoComplete="email" className="field" /></Field>
                <Field label="Company" hint="optional"><input name="company" autoComplete="organization" className="field" /></Field>
                <Field label="What do you need?">
                  <select name="service" required defaultValue={preset} className="field">
                    <option value="" disabled>Choose one</option>
                    {SERVICES.map((s) => <option key={s.title}>{s.title}</option>)}
                    <option>Something else</option>
                  </select>
                </Field>
                <Field label="Budget">
                  <select name="budget" required defaultValue="" className="field">
                    <option value="" disabled>Choose a range</option>
                    {BUDGETS.map((b) => <option key={b}>{b}</option>)}
                  </select>
                </Field>
                <Field label="Timeline">
                  <select name="timeline" required defaultValue="" className="field">
                    <option value="" disabled>When do you want to start?</option>
                    {TIMELINES.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </Field>
                <Field label="Tell us about the project" full>
                  <textarea name="message" required rows={5} className="field resize-y" placeholder="What are you building, who is it for, and what does success look like?" />
                </Field>
              </SmartForm>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Direct channels */}
      <Section tone="light" lift>
        <Reveal><p className="eyebrow mb-8"><span className="mr-2 text-fg">(03)</span>Or reach us directly</p></Reveal>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {direct.map((d, i) => (
            <Reveal key={d.label} delay={i * 0.06}>
              <a
                href={d.href}
                target={d.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="group flex items-center gap-5 rounded-[22px] bg-white p-5 shadow-[0_20px_50px_-30px_rgba(10,26,156,0.45)] card-hover ring-1 ring-cobalt/[0.07] transition-shadow duration-500 hover:shadow-[0_26px_56px_-28px_rgba(10,26,156,0.55)]"
              >
                <span className="key key-blue grid size-12 shrink-0 place-items-center">
                  <d.icon className="size-5" strokeWidth={1.6} />
                </span>
                <div className="min-w-0">
                  <p className="eyebrow">{d.label}</p>
                  <p className="mt-1.5 truncate text-[17px]">{d.value}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
