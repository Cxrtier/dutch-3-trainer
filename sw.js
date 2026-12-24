// Offline cache. Raise N and the ?v= numbers in index.html when you upload new app files.
const N = "5", PREFIX = "dutch-3-", VERSION = PREFIX + "v" + N;
// Scripts carry the version in their address, so a new page can never run with an old script.
const JS = ["words", "sets", "own", "theory", "workbook", "game", "app"].map(f => f + ".js?v=" + N);
const SHELL = ["./", "index.html", "manifest.webmanifest", "frog-192.png", "frog-512.png", "frog-touch.png", ...JS];
const fill = () => caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, {cache: "reload"}))));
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
    e.respondWith(fetch(req.url, {cache: "no-cache"}).then(r => {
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
