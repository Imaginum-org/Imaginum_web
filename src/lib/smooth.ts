import Lenis from "lenis";

let lenis: Lenis | null = null;

export function startSmoothScroll() {
  if (lenis || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return lenis;
  lenis = new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 4), anchors: { offset: -88 } });
  const raf = (time: number) => {
    lenis?.raf(time);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);
  return lenis;
}

export const smooth = {
  to(target: number | string | HTMLElement, immediate = false) {
    // force: route changes must scroll even while Lenis is paused (e.g. the mobile menu was open)
    if (lenis) lenis.scrollTo(target, { immediate, force: true, offset: typeof target === "number" ? 0 : -88 });
    else if (typeof target === "number") window.scrollTo(0, target);
    else (typeof target === "string" ? document.querySelector(target) : target)?.scrollIntoView();
  },
  stop: () => lenis?.stop(),
  start: () => lenis?.start(),
};
