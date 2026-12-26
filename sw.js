const CACHE = "livres-pretes-v2";
const ASSETS = ["./", "./index.html", "./sw.js",
  "https://unpkg.com/@zxing/library@0.21.3/umd/index.min.js"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)));
  self.skipWaiting();
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});
self.addEventListener("fetch", (e) => {
  if (e.request.url.startsWith("https://openlibrary.org")) return; // toujours réseau
  e.respondWith(
    caches.match(e.request).then((hit) => hit || fetch(e.request))
  );
});
