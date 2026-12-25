import { useEffect, useMemo, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2, Phone, Video } from "lucide-react";
import { rpc } from "@/lib/db";
import { submitForm, formToObject, telUrl, type Draft } from "@/lib/forms";
import { SITE } from "@/data/site";
import { cn } from "@/lib/utils";
import { Field, SendDraft, Success, type SendState } from "./ui/form";
import { Button } from "./ui/primitives";

/** Also listed in the database (private.slots) and the admin (src/lib.ts). */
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

const ymd = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/**
 * Pick a day, time and format; the request goes to admin.imaginum.in and we
 * confirm with a calendar invite. Times already booked or blocked there can't
 * be picked.
 */
export default function BookCall() {
  const days = useMemo(upcomingDays, []);
  const [day, setDay] = useState<Date | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [mode, setMode] = useState<"Google Meet" | "Phone call">("Google Meet");
  const [state, setState] = useState<SendState>("idle");
  const [draft, setDraft] = useState<{ draft: Draft; note?: string } | null>(null);
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState<string[]>([]);
  const [taken, setTaken] = useState(false);

  useEffect(() => {
    // If this fails every time stays open, and the database still refuses a double booking
    rpc<string[]>("busy_slots").then(setBusy).catch(() => {});
  }, []);
  const isBusy = (d: Date, s: string) => busy.includes(`${ymd(d)}|${s}`);

  // Stays open after "that time was just booked", so nothing typed is lost
  const ready = day && (slot || taken);
  const dayLabel = (d: Date) => d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!day || !slot) return;
    setState("sending");
    const data: Record<string, string> = { ...formToObject(e.currentTarget), date: dayLabel(day), time: `${slot} IST`, format: mode };
    setEmail(data.email);
    const res = await submitForm(`Call request: ${data.date}, ${data.time} (${mode}) with ${data.name}`, data, "call_request", { day: ymd(day), slot });
    if (res.ok) {
      setBusy((b) => [...b, `${ymd(day)}|${slot}`]);
      setState("sent");
    } else if (res.reason === "slot_taken") {
      setBusy((b) => [...b, `${ymd(day)}|${slot}`]);
      setSlot(null);
      setTaken(true);
      setState("idle");
    } else {
      setDraft({ draft: res.draft, note: "Our form didn't go through just now, so send your request directly. Everything is already filled in." });
      setState("draft");
    }
  }

  if (state === "sent") {
    return (
      <Success
        title="Call requested"
        body={`We'll confirm ${dayLabel(day!)} at ${slot} IST with a ${mode === "Google Meet" ? "Google Meet invite" : "call"} to ${email}, usually within a few hours.`}
        onReset={() => {
          setState("idle");
          setSlot(null);
          setTaken(false);
        }}
      />
    );
  }

  return (
    <>
    {state === "draft" && draft && <SendDraft draft={draft.draft} note={draft.note} event="call_request" onBack={() => setState("idle")} />}
    {/* Stays mounted while choosing how to send, so "Edit details" keeps the picks */}
    <form onSubmit={onSubmit} className={state === "draft" ? "hidden" : undefined}>
      <Step n="1" title="Pick a day" />
      <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-2">
        {days.map((d) => {
          const active = day?.toDateString() === d.toDateString();
          const full = SLOTS.every((s) => isBusy(d, s));
          return (
            <button
              type="button"
              key={d.toISOString()}
              disabled={full}
              onClick={() => {
                setDay(d);
                if (slot && isBusy(d, slot)) setSlot(null);
              }}
              className={cn(
                "key my-1 flex w-[68px] shrink-0 flex-col items-center !rounded-2xl py-3 disabled:cursor-not-allowed disabled:opacity-40",
                active ? "key-blue" : "key-white",
              )}
            >
              <span className={cn("relative font-mono text-[10px] uppercase tracking-wider", active ? "text-white/70" : "text-muted")}>
                {d.toLocaleDateString("en-IN", { weekday: "short" })}
              </span>
              <span className="relative mt-1 text-[22px] font-medium leading-none">{d.getDate()}</span>
              <span className={cn("relative mt-1 text-[11px]", active ? "text-white/70" : "text-muted")}>{d.toLocaleDateString("en-IN", { month: "short" })}</span>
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
            disabled={!day || isBusy(day, s)}
            onClick={() => {
              setSlot(s);
              setTaken(false);
            }}
            className={cn(
              "key px-4 py-2.5 text-[14px] disabled:cursor-not-allowed disabled:opacity-40",
              slot === s ? "key-blue" : "key-white",
            )}
          >
            {s}
          </button>
        ))}
      </div>

      {taken && <p role="alert" className="mt-4 text-[14px] text-red-700">Someone just booked that time. Please pick another one, your details are still here.</p>}

      <AnimatePresence initial={false}>
        {ready && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden pt-4">
            <Step n="3" title="Your details" />
            <div className="mb-6 grid grid-cols-2 gap-2.5">
              {(["Google Meet", "Phone call"] as const).map((m) => (
                <button
                  type="button"
                  key={m}
                  onClick={() => setMode(m)}
                  className={cn("key flex items-center justify-center gap-2 py-2.5 text-[14px]", mode === m ? "key-blue" : "key-white")}
                >
                  {m === "Google Meet" ? <Video className="relative size-4" /> : <Phone className="relative size-4" />} <span className="relative">{m}</span>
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
            <Button type="submit" variant="primary" size="lg" className="mt-6 w-full" disabled={state === "sending" || !slot} arrow={state !== "sending"}>
              {state === "sending" ? <Loader2 className="size-4 animate-spin" /> : slot ? `Request ${dayLabel(day!)}, ${slot}` : "Pick another time"}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {!ready && (
        <p className="mt-6 text-[13px] text-muted">
          Can't find a time that works? Email{" "}
          <a href={`mailto:${SITE.email}`} className="text-fg underline decoration-dotted underline-offset-4 hover:decoration-solid">{SITE.email}</a>
          {SITE.phone ? (
            <>
              {" "}or call{" "}
              <a href={telUrl()} className="text-fg underline decoration-dotted underline-offset-4 hover:decoration-solid">{SITE.phone}</a>
            </>
          ) : null}{" "}
          and we'll make one.
        </p>
      )}
    </form>
    </>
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
