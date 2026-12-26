import { SITE } from "@/data/site";

/** Google Analytics 4 (visits, sources, pages) loads in index.html. Microsoft Clarity (heatmaps, recordings) loads here. */
type Gtag = (...args: unknown[]) => void;
const gtag = (): Gtag | undefined => (window as unknown as { gtag?: Gtag }).gtag;

let firstPage = true;

/** Reports a page change. Google's tag counts the page a visit opens on by itself, so the first call is skipped. */
export function pageview(path: string) {
  if (firstPage) {
    firstPage = false;
    return;
  }
  gtag()?.("event", "page_view", { page_path: path, page_location: window.location.href });
}

export function track(name: string, params: Record<string, unknown> = {}) {
  gtag()?.("event", name, params);
}

/** Starts Clarity once the page has settled, on the live site only and only when an ID is set. */
export function startHeatmaps() {
  if (!SITE.clarityId || !/(^|\.)imaginum\.in$/.test(window.location.hostname)) return;
  const load = () => {
    const w = window as unknown as { clarity?: { (...args: unknown[]): void; q?: unknown[] } };
    w.clarity ??= (...args: unknown[]) => {
      (w.clarity!.q ??= []).push(args);
    };
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.clarity.ms/tag/${SITE.clarityId}`;
    document.head.appendChild(script);
  };
  if (document.readyState === "complete") window.setTimeout(load, 1500);
  else window.addEventListener("load", () => window.setTimeout(load, 1500), { once: true });
}
