import { SITE } from "@/data/site";
import { track } from "./analytics";

const KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;

export type SubmitResult = { ok: true; via: "api" | "email" } | { ok: false; error: string };

/**
 * Sends a form to imaginum.org@gmail.com.
 * With VITE_WEB3FORMS_KEY set it posts to Web3Forms (lands in the inbox directly).
 * Without it, it opens the visitor's email app with everything pre-filled.
 */
export async function submitForm(
  subject: string,
  data: Record<string, string>,
  event: string,
): Promise<SubmitResult> {
  // Honeypot: real people never fill this hidden field.
  if (data.botcheck) return { ok: true, via: "api" };
  const fields = Object.fromEntries(Object.entries(data).filter(([k, v]) => k !== "botcheck" && v));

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
      return { ok: false, error: e instanceof Error ? e.message : "Something went wrong" };
    }
  }

  const body = Object.entries(fields)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");
  window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  track(event, { via: "email" });
  return { ok: true, via: "email" };
}

export const formToObject = (form: HTMLFormElement) =>
  Object.fromEntries(
    Array.from(new FormData(form).entries()).map(([k, v]) => [k, String(v).trim()]),
  ) as Record<string, string>;
