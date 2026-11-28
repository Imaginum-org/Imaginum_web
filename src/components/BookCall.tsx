import { useMemo, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2, Phone, Video } from "lucide-react";
import { submitForm, formToObject } from "@/lib/forms";
import { SITE } from "@/data/site";
import { cn } from "@/lib/utils";
import { EMAILED_BODY, Field, Success, type SendState } from "./ui/form";
import { Button } from "./ui/primitives";

const SLOTS = ["11:00 AM", "1:00 PM", "4:00 PM", "6:00 PM", "8:00 PM"];

/** Next 8 days, skipping Sundays. */
function upcomingDays() {
  const days: Date[] = [];
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  while (days.length < 8) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) days.push(new Date(d));
  }
  return days;
}

/**
 * Pick a day, time and format; the request goes to the team inbox and
 * we confirm with a calendar invite.
 */
export default function BookCall() {
  const days = useMemo(upcomingDays, []);
  const [day, setDay] = useState<Date | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [mode, setMode] = useState<"Google Meet" | "Phone call">("Google Meet");
  const [state, setState] = useState<SendState>("idle");
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");

  const ready = day && slot;
  const dayLabel = (d: Date) => d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!day || !slot) return;
    setState("sending");
    setError("");
    const data: Record<string, string> = { ...formToObject(e.currentTarget), date: dayLabel(day), time: `${slot} IST`, format: mode };
    setEmail(data.email);
    const res = await submitForm(`Call request: ${data.date}, ${data.time} (${mode}) with ${data.name}`, data, "call_request");
    if (res.ok) setState(res.via === "api" ? "sent" : "emailed");
    else {
      setState("idle");
      setError(res.error);
    }
  }

  if (state === "sent" || state === "emailed") {
    return (
      <Success
        title={state === "sent" ? "Call requested" : "Almost there"}
        body={
          state === "sent"
            ? `We'll confirm ${dayLabel(day!)} at ${slot} IST with a ${mode === "Google Meet" ? "Google Meet invite" : "call"} to ${email}, usually within a few hours.`
            : EMAILED_BODY
        }
        onReset={() => {
          setState("idle");
          setSlot(null);
        }}
      />
    );
  }

  return (
    <form onSubmit={onSubmit}>
      <Step n="1" title="Pick a day" />
      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2" data-lenis-prevent>
        {days.map((d) => {
          const active = day?.toDateString() === d.toDateString();
          return (
            <button
              type="button"
              key={d.toISOString()}
              onClick={() => setDay(d)}
              className={cn(
                "flex w-[68px] shrink-0 flex-col items-center rounded-2xl border py-3 transition-all duration-300",
                active ? "border-cobalt bg-cobalt text-white shadow-[0_10px_30px_-10px_rgba(10,26,156,0.7)]" : "border-line bg-white hover:-translate-y-0.5 hover:border-cobalt/40",
              )}
            >
              <span className={cn("font-mono text-[10px] uppercase tracking-wider", active ? "text-white/70" : "text-muted")}>
                {d.toLocaleDateString("en-IN", { weekday: "short" })}
              </span>
              <span className="mt-1 text-[22px] font-medium leading-none">{d.getDate()}</span>
              <span className={cn("mt-1 text-[11px]", active ? "text-white/70" : "text-muted")}>{d.toLocaleDateString("en-IN", { month: "short" })}</span>
            </button>
          );
        })}
      </div>

      <Step n="2" title="Pick a time" hint="India time (IST)" />
      <div className="flex flex-wrap gap-2">
        {SLOTS.map((s) => (
          <button
            type="button"
            key={s}
            disabled={!day}
            onClick={() => setSlot(s)}
            className={cn(
              "rounded-xl border px-4 py-2.5 text-[14px] transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-40",
              slot === s ? "border-cobalt bg-cobalt text-white" : "border-line bg-white hover:border-cobalt/40",
            )}
          >
            {s}
          </button>
        ))}
      </div>

      <AnimatePresence initial={false}>
        {ready && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden pt-4">
            <Step n="3" title="Your details" />
            <div className="mb-5 grid grid-cols-2 gap-2 rounded-xl bg-white p-1.5">
              {(["Google Meet", "Phone call"] as const).map((m) => (
                <button
                  type="button"
                  key={m}
                  onClick={() => setMode(m)}
                  className={cn("flex items-center justify-center gap-2 rounded-lg py-2.5 text-[14px] transition-colors", mode === m ? "bg-cobalt text-white" : "text-muted hover:text-fg")}
                >
                  {m === "Google Meet" ? <Video className="size-4" /> : <Phone className="size-4" />} {m}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Name">
                <input name="name" required autoComplete="name" className="field" />
              </Field>
              <Field label="Email">
                <input name="email" type="email" required autoComplete="email" className="field" />
              </Field>
              {mode === "Phone call" && (
                <Field label="Phone" full>
                  <input name="phone" type="tel" required autoComplete="tel" className="field" placeholder="+91" />
                </Field>
              )}
              <Field label="What would you like to talk about?" full hint="optional">
                <input name="topic" className="field" placeholder="An MVP for my startup, an AI feature…" />
              </Field>
            </div>
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />
            <Button type="submit" variant="primary" size="lg" className="mt-6 w-full" disabled={state === "sending"} arrow={state !== "sending"}>
              {state === "sending" ? <Loader2 className="size-4 animate-spin" /> : `Request ${dayLabel(day!)}, ${slot}`}
            </Button>
            {error && <p className="mt-3 text-[14px] text-red-500" role="alert">{error}. Please email {SITE.email}.</p>}
          </motion.div>
        )}
      </AnimatePresence>

      {!ready && <p className="mt-6 text-[13px] text-muted">Can't find a time that works? Email {SITE.email} and we'll make one.</p>}
    </form>
  );
}

function Step({ n, title, hint }: { n: string; title: string; hint?: string }) {
  return (
    <div className="mb-3 mt-7 flex items-baseline justify-between first:mt-0">
      <p className="text-[15px] font-medium">
        <span className="mr-2 font-mono text-[12px] text-accent">{n}.</span>
        {title}
      </p>
      {hint && <span className="font-mono text-[11px] text-muted">{hint}</span>}
    </div>
  );
}
