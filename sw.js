const CACHE_NAME = "work-planner-v2";
const ASSETS = [
  "/WORK-SCHEDULE/",
  "/WORK-SCHEDULE/index.html",
  "/WORK-SCHEDULE/manifest.json",
  "/WORK-SCHEDULE/icon.png",
  "/WORK-SCHEDULE/icon-192.png",
  "/WORK-SCHEDULE/icon-512.png"
];

// Install: cache all core files
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

// Activate: remove old caches
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Fetch: try network first, fall back to cache (works offline)
self.addEventListener("fetch", event => {
  event.respondWith(
    fetch(event.request)
      .then(res => {
        const clone = res.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
