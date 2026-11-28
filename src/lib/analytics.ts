type Gtag = (...args: unknown[]) => void;
const gtag = (): Gtag | undefined => (window as unknown as { gtag?: Gtag }).gtag;

export const GA_ID = "G-1NRDVMKDDE";

export function pageview(path: string) {
  gtag()?.("event", "page_view", { page_path: path, page_location: window.location.href });
}

export function track(name: string, params: Record<string, unknown> = {}) {
  gtag()?.("event", name, params);
}
