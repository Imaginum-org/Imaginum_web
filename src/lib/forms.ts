import { SITE } from "@/data/site";
import { track } from "./analytics";

const KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;

/** A message ready to send by hand: email, Gmail, WhatsApp or copy-paste. */
export interface Draft {
  subject: string;
  body: string;
}

export type SubmitResult =
  | { ok: true; via: "api" }
  | { ok: true; via: "draft"; draft: Draft }
  | { ok: false; error: string; draft: Draft };

/**
 * Sends a form to the team inbox (SITE.email).
 *
 * With VITE_WEB3FORMS_KEY set it posts to Web3Forms and lands in the inbox
 * directly. Without a key, or if that service fails, it returns a draft and
 * the form shows the visitor ways to send it themselves (Gmail, their email
 * app, WhatsApp, copy). We never rely on a mail app silently opening.
 */
export async function submitForm(subject: string, data: Record<string, string>, event: string): Promise<SubmitResult> {
  // Honeypot: real people never fill this hidden field.
  if (data.botcheck) return { ok: true, via: "api" };
  const fields = Object.fromEntries(Object.entries(data).filter(([k, v]) => k !== "botcheck" && v));
  const draft: Draft = {
    subject,
    body: Object.entries(fields)
      .map(([k, v]) => `${k[0].toUpperCase()}${k.slice(1)}: ${v}`)
      .join("\n"),
  };

  if (KEY) {
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: KEY, subject, from_name: "Imaginum website", ...fields }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message || "Submission failed");
      track(event, { via: "api" });
      return { ok: true, via: "api" };
    } catch (e) {
      return { ok: false, error: e instanceof Error ? e.message : "Something went wrong", draft };
    }
  }

  track(event, { via: "draft" });
  return { ok: true, via: "draft", draft };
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
