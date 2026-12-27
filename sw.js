const CACHE = "livres-pretes-v13";
const ASSETS = ["./", "./index.html", "./sw.js",
  "https://unpkg.com/@ericblade/quagga2@1.14.1/dist/quagga.min.js"];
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
  const url = e.request.url;
  if (url.startsWith("https://cdn.jsdelivr.net") || url.startsWith("https://catalogue.bnf.fr") || url.startsWith("https://openlibrary.org") || url.startsWith("https://www.googleapis.com")) return;
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request)));
});
