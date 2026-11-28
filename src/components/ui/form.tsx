import { useState, type FormEvent, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Check, Loader2 } from "lucide-react";
import { formToObject, submitForm } from "@/lib/forms";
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

export type SendState = "idle" | "sending" | "sent" | "emailed";
export const EMAILED_BODY = `Your email app should have opened with everything filled in. Just hit send. If nothing opened, write to ${SITE.email}.`;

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
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setError("");
    setState("sending");
    const data = formToObject(form);
    const res = await submitForm(subject(data), data, event);
    if (res.ok) {
      if (res.via === "api") form.reset();
      setState(res.via === "api" ? "sent" : "emailed");
    } else {
      setState("idle");
      setError(res.error);
    }
  }

  if (state === "sent" || state === "emailed") {
    return <Success title={state === "sent" ? successTitle : "Almost there"} body={state === "sent" ? successBody : EMAILED_BODY} onReset={() => setState("idle")} />;
  }

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      {children}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />
      <div className="flex flex-col-reverse gap-4 pt-2 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] text-muted">We reply within 24 hours.</p>
        <Button type="submit" variant="primary" size="lg" disabled={state === "sending"} className="sm:min-w-[200px]" arrow={state !== "sending"}>
          {state === "sending" ? <Loader2 className="size-4 animate-spin" /> : submitLabel}
        </Button>
      </div>
      {error && (
        <p className="text-[14px] text-red-500 sm:col-span-2" role="alert">
          {error}. Please try again or email {SITE.email}.
        </p>
      )}
    </form>
  );
}
