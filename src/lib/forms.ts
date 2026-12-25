import { SITE } from "@/data/site";
import { track } from "./analytics";
import { DbError, rpc } from "./db";

const KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;

/** A message ready to send by hand: email, Gmail, WhatsApp or copy-paste. */
export interface Draft {
  subject: string;
  body: string;
}

export type SubmitResult = { ok: true } | { ok: false; reason: "slot_taken" | "failed"; draft: Draft };

/** Where each form lands in admin.imaginum.in. */
const KIND = { contact_submit: "lead", call_request: "call", career_apply: "application" } as const;
export type FormEventName = keyof typeof KIND;

/** Optional email copy to SITE.email, on when VITE_WEB3FORMS_KEY is set. */
async function emailCopy(subject: string, fields: Record<string, string>) {
  if (!KEY) return false;
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ access_key: KEY, subject, from_name: "Imaginum website", ...fields }),
      keepalive: true,
    });
    return !!(await res.json()).success;
  } catch {
    return false;
  }
}

/**
 * Saves a form to the database, where the team sees it at admin.imaginum.in,
 * and sends an email copy when a Web3Forms key is set. If neither works, it
 * returns a draft and the form shows the visitor ways to send it themselves
 * (Gmail, their email app, WhatsApp, copy), so nothing is ever lost.
 *
 * `extra` is saved with the form but left out of the email and draft.
 */
export async function submitForm(subject: string, data: Record<string, string>, event: FormEventName, extra: Record<string, string> = {}): Promise<SubmitResult> {
  // Honeypot: real people never fill this hidden field.
  if (data.botcheck) return { ok: true };
  const fields = Object.fromEntries(Object.entries(data).filter(([k, v]) => k !== "botcheck" && v));
  const draft: Draft = {
    subject,
    body: Object.entries(fields)
      .map(([k, v]) => `${k[0].toUpperCase()}${k.slice(1)}: ${v}`)
      .join("\n"),
  };

  try {
    await rpc("submit_form", { kind: KIND[event], data: { ...fields, ...extra } });
    void emailCopy(subject, fields);
  } catch (e) {
    if (e instanceof DbError && e.message === "slot_taken") return { ok: false, reason: "slot_taken", draft };
    if (!(await emailCopy(subject, fields))) {
      track(event, { via: "draft" });
      return { ok: false, reason: "failed", draft };
    }
  }
  track(event, { via: "api" });
  return { ok: true };
}

/* Ways to send a draft by hand ------------------------------------------- */

const enc = encodeURIComponent;

export const mailtoUrl = (d: Draft) => `mailto:${SITE.email}?subject=${enc(d.subject)}&body=${enc(d.body)}`;

/** Gmail's web composer: works with no mail app installed. */
export const gmailUrl = (d: Draft) => `https://mail.google.com/mail/?view=cm&fs=1&to=${enc(SITE.email)}&su=${enc(d.subject)}&body=${enc(d.body)}`;

export const whatsappUrl = (d?: Draft) =>
  SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}${d ? `?text=${enc(`${d.subject}\n\n${d.body}`)}` : ""}` : "";

/** tel: link for SITE.phone, or "" when no number is set. */
export const telUrl = () => (SITE.phone ? `tel:${SITE.phone.replace(/[^\d+]/g, "")}` : "");

export const formToObject = (form: HTMLFormElement) =>
  Object.fromEntries(Array.from(new FormData(form).entries()).map(([k, v]) => [k, String(v).trim()])) as Record<string, string>;
