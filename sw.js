// Offline cache. Bump VERSION when you upload new app files.
const PREFIX = "dutch-3-", VERSION = PREFIX + "v2";
const SHELL = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "words.js", "sets.js", "theory.js", "workbook.js", "game.js", "app.js"];
const fill = () => caches.open(VERSION).then(c => c.addAll(SHELL));
self.addEventListener("install", e => e.waitUntil(fill().then(() => self.skipWaiting())));
self.addEventListener("activate", e => {
  // Other apps on this github.io address share the cache storage: only remove our own old versions.
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET") return;
  if (url.origin !== location.origin && !/^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) return;
  if (req.mode === "navigate") {
    // Page: network first so updates arrive, cached copy when offline. Refill the cache if something cleared it.
    e.waitUntil(caches.has(VERSION).then(ok => ok || fill()).catch(() => {}));
    e.respondWith(fetch(req).then(r => {
      if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(VERSION).then(x => x.put("index.html", c))); }
      return r;
    }).catch(() => caches.open(VERSION).then(c => c.match("index.html"))));
    return;
  }
  e.respondWith(caches.open(VERSION).then(c => c.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok || r.type === "opaque") c.put(req, r.clone());
    return r;
  }))));
});
