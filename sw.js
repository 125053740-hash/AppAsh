const CACHE_NAME = "app-ashly-v2";

self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const url = event.request.url;
  // Nunca interceptar admin.html ni Firebase
  if (url.includes("admin.html") || url.includes("firebase") || url.includes("ipwho.is")) {
    return;
  }
  event.respondWith(
    fetch(event.request).catch(() =>
      caches.match(event.request).then((res) => res || Response.error())
    )
  );
});