// Service worker: makes the library work offline.
// Notes, the paper list and pages: network first, cached copy when offline (so edits show up when online).
// PDFs, the viewer, fonts and libraries: cached copy first (they rarely change).
// "Save for offline" on the library page sends saveAll, which caches every file listed in files.json.
const CACHE = "mma-v1";
const FRESH = /\.(md|json|html)$|\/$/;

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (FRESH.test(url.pathname)) {
      try {
        const res = await fetch(e.request);
        if (res.ok) cache.put(e.request, res.clone());
        return res;
      } catch (err) {
        return (await cache.match(e.request, { ignoreSearch: true })) || Response.error();
      }
    }
    const hit = await cache.match(e.request, { ignoreSearch: true });
    if (hit) return hit;
    const res = await fetch(e.request);
    if (res.ok) cache.put(e.request, res.clone());
    return res;
  })());
});

self.addEventListener("message", e => {
  if (!e.data || e.data.type !== "saveAll") return;
  e.waitUntil((async () => {
    const files = await (await fetch("files.json", { cache: "no-store" })).json();
    const cache = await caches.open(CACHE);
    let done = 0, failed = 0;
    const say = msg => e.source && e.source.postMessage(msg);
    for (const f of files) {
      try {
        const res = await fetch(f, { cache: "no-store" });
        if (!res.ok) throw new Error(res.status);
        await cache.put(f, res);
      } catch (err) { failed++; }
      done++;
      if (done % 10 === 0 || done === files.length) say({ type: "progress", done, total: files.length });
    }
    say({ type: "done", total: files.length, failed });
  })());
});
