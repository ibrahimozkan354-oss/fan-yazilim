// Basit servis calisani: uygulamanin yuklenebilir olmasi icin gerekli. Her seferinde internetten ceker.
self.addEventListener("install", function (e) { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function (e) {
  e.respondWith(fetch(e.request).catch(function () {
    return new Response("Internet yok", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  }));
});
