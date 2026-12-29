// Offline support. The shell and Gospels are saved on install; other books on first use,
// or all at once from Settings.
const CACHE = "lumen-4";
const SHELL = ["./", "app.css", "manifest.webmanifest", "icons/icon.svg", "icons/icon-192.png", "js/app.js", "js/config.js", "js/views.js", "js/ui.js", "js/store.js", "js/bible.js", "js/calendar.js", "js/saints.js", "js/prayers.js", "js/devotions.js", "js/rose.js",
  "data/lectionary.json", ...["MAT", "MRK", "LUK", "JHN", "PSA", "ACT", "ISA"].map((b) => `data/bible/web/${b}.json`),
  ...["grenze-gotisch-latin-500-normal", "alegreya-latin-400-normal", "alegreya-latin-400-italic", "alegreya-latin-700-normal", "alegreya-latin-ext-400-normal", "alegreya-sans-latin-400-normal", "alegreya-sans-latin-500-normal", "alegreya-sans-latin-700-normal"].map((f) => `fonts/${f}.woff2`)];

self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("lumen-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(e.request, { ignoreSearch: true });
    const fresh = () => fetch(e.request).then((r) => { if (r.ok) cache.put(e.request, r.clone()); return r; });
    if (hit && url.pathname.includes("/data/bible/")) return hit; // the text never changes
    if (hit) { e.waitUntil(fresh().catch(() => {})); return hit; } // show now, refresh for next time
    try { return await fresh(); } catch (err) { if (e.request.mode === "navigate") return cache.match("./"); throw err; }
  })());
});
