// HepatoTwin Patient App Service Worker
const CACHE_NAME = "hepatotwin-patient-v1";
const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./manifest.json",
  "../assets/img/logo_main.png",
  "../assets/img/logo_icon.png",
  "../assets/img/twin_after.webp",
  "../assets/img/recon_before.webp"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
