// Starts the offline worker on the live site (not while developing, where it
// would serve stale files). The worker is written by the build from sw/sw.js.
//
// When a newer version takes over while the page is open, it fires the
// "terroir-update" event so the page can offer a reload.
export const UPDATE_EVENT = "terroir-update";

export function startOffline() {
  if (!import.meta.env.PROD || typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
  // A worker already in charge means this is a return visit; a change of
  // worker then means a new version, not the first install.
  const returning = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (returning) window.dispatchEvent(new Event(UPDATE_EVENT));
  });
  window.addEventListener("load", () => {
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {});
  });
}
