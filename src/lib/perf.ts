/**
 * Pauses infinite CSS animations while their element is off screen.
 * Mark any animated element (or its wrapper) with `data-anim`; CSS in
 * index.css pauses everything inside it until it gets `data-onscreen`.
 */
export function installAnimationPause() {
  if (typeof window === "undefined" || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const el = e.target as HTMLElement;
        if (e.isIntersecting) el.setAttribute("data-onscreen", "");
        else el.removeAttribute("data-onscreen");
      }
    },
    { rootMargin: "120px 0px" },
  );
  const seen = new WeakSet<Element>();
  const scan = (root: ParentNode) => {
    root.querySelectorAll("[data-anim]").forEach((el) => {
      if (seen.has(el)) return;
      seen.add(el);
      io.observe(el);
    });
  };
  scan(document);
  let queued = false;
  new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      scan(document);
    });
  }).observe(document.body, { childList: true, subtree: true });
}
