import { useSyncExternalStore } from "react";

/**
 * Tracks whether the first-load intro (the pixel loader) has finished, so
 * hero animations can wait for it instead of playing underneath it.
 */
let done = false;
const subs = new Set<() => void>();

export function finishIntro() {
  if (done) return;
  done = true;
  subs.forEach((f) => f());
}

export function useIntroDone() {
  return useSyncExternalStore(
    (cb) => {
      subs.add(cb);
      return () => subs.delete(cb);
    },
    () => done,
    () => done,
  );
}
