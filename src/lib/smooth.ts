/**
 * Scrolling is the browser's own: it runs off the main thread, so it stays
 * smooth even while the page is busy. This only adds glides to an anchor and
 * a lock for the loader, the mobile menu and dialogs.
 */
const NAV_OFFSET = 88;
const locks = new Set<string>();

export const smooth = {
  to(target: number | HTMLElement, immediate = false) {
    const top = typeof target === "number" ? target : window.scrollY + target.getBoundingClientRect().top - NAV_OFFSET;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: immediate || reduce ? "instant" : "smooth" });
  },
  /** Several things can hold the page still at once; it moves again when all of them let go. */
  lock(who: string) {
    locks.add(who);
    document.documentElement.classList.add("scroll-locked");
  },
  unlock(who: string) {
    locks.delete(who);
    if (!locks.size) document.documentElement.classList.remove("scroll-locked");
  },
};
