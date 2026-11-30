// Starts the offline worker on the live site (not while developing, where it
// would serve stale files). The worker lives in public/sw.js.
export function startOffline() {
  if (!import.meta.env.PROD || typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {});
  });
}
