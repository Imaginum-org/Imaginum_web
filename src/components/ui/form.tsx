import { useState, type FormEvent, type ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Check, Copy, Loader2, Mail, MessageCircle, Phone } from "lucide-react";
import { formToObject, gmailUrl, mailtoUrl, submitForm, telUrl, whatsappUrl, type Draft } from "@/lib/forms";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { SITE } from "@/data/site";
import { Button } from "./primitives";

export function Field({ label, hint, children, full }: { label: string; hint?: string; children: ReactNode; full?: boolean }) {
  return (
    <label className={full ? "block sm:col-span-2" : "block"}>
      <span className="mb-2.5 flex items-baseline justify-between gap-3 text-[14px] font-medium">
        {label}
        {hint && <span className="font-mono text-[11px] font-normal text-muted">{hint}</span>}
      </span>
      {children}
    </label>
  );
}

export function Success({ title, body, onReset }: { title: string; body: string; onReset: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="py-10 text-center" role="status">
      <motion.span
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
        className="mx-auto grid size-16 place-items-center rounded-full bg-cobalt text-white"
      >
        <Check className="size-7" strokeWidth={2} />
      </motion.span>
      <h3 className="mt-8 text-[30px] font-medium tracking-tight">{title}</h3>
      <p className="mx-auto mt-3 max-w-sm text-[16px] leading-relaxed text-muted">{body}</p>
      <button onClick={onReset} className="key key-ghost mt-8 inline-flex h-11 items-center px-4 text-[14.5px] font-medium">
        <span className="relative">Send another</span>
      </button>
    </motion.div>
  );
}

export type SendState = "idle" | "sending" | "sent" | "draft";

/**
 * "One last step": the message is written, the visitor picks how to send it.
 * Shown when forms can't deliver on their own (no form key, or the service
 * is down), so a request is never lost to a mail app that didn't open.
 */
export function SendDraft({ draft, note, event, onBack }: { draft: Draft; note?: string; event: string; onBack: () => void }) {
  const [copied, setCopied] = useState<"" | "message" | "email">("");
  const copy = async (what: "message" | "email") => {
    const text = what === "email" ? SITE.email : `To: ${SITE.email}\nSubject: ${draft.subject}\n\n${draft.body}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(what);
      track(`${event}_copy`, { what });
      window.setTimeout(() => setCopied(""), 2200);
    } catch {
      /* clipboard blocked: the address is still shown below */
    }
  };
  const go = (via: string) => () => track(`${event}_send`, { via });

  const channels = [
    { label: "Send with Gmail", sub: "Opens a ready-to-send email", href: gmailUrl(draft), Icon: Mail, primary: true, via: "gmail" },
    { label: "Use my email app", sub: "Outlook, Apple Mail…", href: mailtoUrl(draft), Icon: Mail, via: "mailto" },
    ...(SITE.whatsapp ? [{ label: "Send on WhatsApp", sub: "Message us directly", href: whatsappUrl(draft), Icon: MessageCircle, via: "whatsapp" }] : []),
    ...(SITE.phone ? [{ label: "Call us instead", sub: SITE.phone, href: telUrl(), Icon: Phone, via: "call" }] : []),
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} role="status" className="sm:col-span-2">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">One last step</p>
      <h3 className="mt-3 text-[28px] font-medium leading-tight tracking-tight">Your message is ready. Pick how to send it.</h3>
      <p className="mt-3 max-w-md text-[15.5px] leading-relaxed text-muted">
        {note ?? "Everything you entered is already filled in, so it's one tap to send. It goes straight to the team."}
      </p>

      <div className="mt-7 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {channels.map((c) => (
          <a
            key={c.label}
            href={c.href}
            target={c.href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            onClick={go(c.via)}
            className={cn("key flex items-center gap-3 px-4 py-3.5 text-left", c.primary ? "key-blue" : "key-white")}
          >
            <c.Icon className="relative size-[18px] shrink-0" strokeWidth={1.8} />
            <span className="relative min-w-0">
              <span className="block text-[15px] font-medium leading-tight">{c.label}</span>
              <span className={cn("block truncate text-[12.5px]", c.primary ? "text-white/70" : "text-muted")}>{c.sub}</span>
            </span>
          </a>
        ))}
        <button type="button" onClick={() => copy("message")} className="key key-white flex items-center gap-3 px-4 py-3.5 text-left">
          {copied === "message" ? <Check className="relative size-[18px] shrink-0 text-emerald-600" /> : <Copy className="relative size-[18px] shrink-0" strokeWidth={1.8} />}
          <span className="relative min-w-0">
            <span className="block text-[15px] font-medium leading-tight">{copied === "message" ? "Copied" : "Copy the message"}</span>
            <span className="block truncate text-[12.5px] text-muted">Paste it anywhere you like</span>
          </span>
        </button>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5 text-[13.5px] text-muted">
        <span>
          Or write to{" "}
          <button type="button" onClick={() => copy("email")} className="text-fg underline decoration-dotted underline-offset-4 hover:decoration-solid">
            {SITE.email}
          </button>
          {copied === "email" && <span className="ml-2 text-emerald-600">copied</span>}
        </span>
        <button type="button" onClick={onBack} className="inline-flex items-center gap-1.5 text-fg hover:underline">
          <ArrowLeft className="size-3.5" /> Edit details
        </button>
      </div>
    </motion.div>
  );
}

/** Fields + submit, honeypot, loading, error and success states. */
export function SmartForm({
  subject,
  event,
  submitLabel,
  successTitle,
  successBody,
  children,
}: {
  subject: (data: Record<string, string>) => string;
  event: string;
  submitLabel: string;
  successTitle: string;
  successBody: string;
  children: ReactNode;
}) {
  const [state, setState] = useState<SendState>("idle");
  const [draft, setDraft] = useState<{ draft: Draft; note?: string } | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    const data = formToObject(form);
    const res = await submitForm(subject(data), data, event);
    if (res.ok && res.via === "api") {
      form.reset();
      setState("sent");
    } else {
      setDraft({ draft: res.draft, note: res.ok ? undefined : "Our form didn't go through just now, so send it directly. Everything you entered is already filled in." });
      setState("draft");
    }
  }

  if (state === "sent") return <Success title={successTitle} body={successBody} onReset={() => setState("idle")} />;

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      {/* Kept mounted (hidden) while choosing how to send, so "Edit details" keeps what was typed */}
      {state === "draft" && draft && <SendDraft draft={draft.draft} note={draft.note} event={event} onBack={() => setState("idle")} />}
      <div className={cn("contents", state === "draft" && "hidden")}>
      {children}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />
      <div className="flex flex-col-reverse gap-4 pt-2 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] text-muted">We reply within 24 hours.</p>
        <Button type="submit" variant="primary" size="lg" disabled={state === "sending"} className="sm:min-w-[200px]" arrow={state !== "sending"}>
          {state === "sending" ? <Loader2 className="size-4 animate-spin" /> : submitLabel}
        </Button>
      </div>
      </div>
    </form>
  );
}
