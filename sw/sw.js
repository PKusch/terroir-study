// ─── Offline worker ──────────────────────────────────────────────────────────
// Saves the whole app on the first visit, so it opens and works with no
// connection: on a train, in a tasting room, in an exam centre's car park.
// Pages are fetched fresh when online and fall back to the saved copy; the
// app's files never change once built (their names carry a hash), so the
// saved copy is used first. precache.json comes from vite.config.js.

const PREFIX = "terroir-";

// Which rule a request follows: "page" (network first), "asset" (saved copy
// first), "font" (saved copy, refreshed in the background) or "skip".
self.routeFor = function routeFor(url, method, mode, scope) {
  if (method !== "GET") return "skip";
  const u = new URL(url);
  if (u.hostname === "fonts.googleapis.com" || u.hostname === "fonts.gstatic.com") return "font";
  const s = new URL(scope);
  if (u.origin !== s.origin || !u.pathname.startsWith(s.pathname)) return "skip";
  if (mode === "navigate") return "page";
  if (u.pathname.endsWith("/precache.json") || u.pathname.endsWith("/sw.js")) return "skip";
  return "asset";
};

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const res = await fetch("precache.json", { cache: "no-store" });
    const { version, files } = await res.json();
    const cache = await caches.open(PREFIX + version);
    await cache.addAll(["./", ...files]);
    await self.skipWaiting();
  })());
});

// Keep only the newest saved copy of the app (fonts are kept).
self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const names = (await caches.keys()).filter((n) => n.startsWith(PREFIX) && n !== PREFIX + "fonts");
    for (const old of names.slice(0, -1)) await caches.delete(old);
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const route = self.routeFor(request.url, request.method, request.mode, self.registration.scope);
  if (route === "skip") return;
  if (route === "page") {
    event.respondWith(fetch(request).catch(async () => (await caches.match("./", { ignoreSearch: true })) ?? Response.error()));
  } else if (route === "asset") {
    // Built files never change once named, so a saved copy matches whatever
    // headers the request carries (script requests add an Origin header).
    event.respondWith((async () => {
      const saved = await caches.match(request, { ignoreVary: true, ignoreSearch: true });
      if (saved) return saved;
      // Not saved yet (a file from a build newer than the saved copy): fetch
      // it and keep it, so it works offline next time.
      const res = await fetch(request);
      if (res.ok) {
        const names = (await caches.keys()).filter((n) => n.startsWith(PREFIX) && n !== PREFIX + "fonts");
        if (names.length) (await caches.open(names.at(-1))).put(request, res.clone());
      }
      return res;
    })());
  } else {
    event.respondWith((async () => {
      const cache = await caches.open(PREFIX + "fonts");
      const saved = await cache.match(request);
      const fresh = fetch(request).then((r) => { if (r.ok || r.type === "opaque") cache.put(request, r.clone()); return r; }).catch(() => saved);
      return saved ?? fresh;
    })());
  }
});
