// Tiny bridge between the page loader and the animations that should wait for it.

declare global {
  interface Window {
    __labLoaded?: boolean;
  }
}

const EVENT = "lab:loaded";

export function markLoaded() {
  window.__labLoaded = true;
  window.dispatchEvent(new Event(EVENT));
}

/** Runs `cb` once the loader has finished (immediately if it already has). Returns a cleanup. */
export function onLoaded(cb: () => void) {
  if (window.__labLoaded) {
    cb();
    return () => {};
  }
  window.addEventListener(EVENT, cb, { once: true });
  return () => window.removeEventListener(EVENT, cb);
}
