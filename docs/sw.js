/* Service worker: offline-first app shell. a621138a87 is replaced by build.py (content hash),
   so each new build gets a fresh cache and old ones are deleted. */
const CACHE = "a2chem-a621138a87";
const CORE = ["./", "index.html", "brand.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/icon.svg", "fonts/a2chem-charges.woff2", "fonts/a2chem-math.woff2", "fonts/sofia-sans-400-700.woff2", "fonts/sofia-sans-italic-400.woff2", "fonts/sofia-sans-xc-600-900.woff2"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith("a2chem-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Stale-while-revalidate for the app (same-origin only); everything else passes through.
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET") return;
  if (url.origin !== location.origin) return;
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => {
    const net = fetch(req).then(res => {
      if (res && (res.ok || res.type === "opaque")) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
      }
      return res;
    }).catch(() => hit || (req.mode === "navigate" ? caches.match("index.html") : Response.error()));
    return hit || net;
  }));
});
