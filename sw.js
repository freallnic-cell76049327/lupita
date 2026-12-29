const CACHE_NAME = 'quinta-lupita-pos-v1';
const ASSETS_TO_CACHE = [
  './',
  './lupita.html',
  './manifest.json',
  './lupita.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(ASSETS_TO_CACHE).catch(() => {
        // Si falta algún archivo opcional (como el ícono), no falla la instalación
        return Promise.resolve();
      });
    })
  );
  self.skipWaiting();
});
