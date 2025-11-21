importScripts('https://storage.googleapis.com/workbox-cdn/releases/6.5.4/workbox-sw.js');

if (workbox) {
  // Precaching placeholders - update during build or list important assets manually
  workbox.precaching.precacheAndRoute([
    {url: '/', revision: null},
    {url: '/index.html', revision: null},
    {url: '/src/main.jsx', revision: null},
    {url: '/src/index.css', revision: null},
    {url: '/manifest.webmanifest', revision: null}
  ]);

  // Cache-first for same-origin static assets
  workbox.routing.registerRoute(
    ({request}) => request.destination === 'script' || request.destination === 'style' || request.destination === 'image' || request.destination === 'document',
    new workbox.strategies.CacheFirst({
      cacheName: 'static-resources-v1',
      plugins: [
        new workbox.expiration.ExpirationPlugin({ maxEntries: 100, maxAgeSeconds: 30 * 24 * 60 * 60 })
      ]
    })
  );

  // Network-first for IBGE GeoJSON API (keep fresh)
  workbox.routing.registerRoute(
    ({url}) => url.hostname.includes('servicodados.ibge.gov.br'),
    new workbox.strategies.NetworkFirst({
      cacheName: 'ibge-api-cache-v1',
      networkTimeoutSeconds: 10,
      plugins: [
        new workbox.expiration.ExpirationPlugin({ maxEntries: 50, maxAgeSeconds: 24 * 60 * 60 })
      ]
    })
  );

  // Fallback to offline page (if needed) - optional: not precached here
  self.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
      self.skipWaiting();
    }
  });

} else {
  console.log('Workbox failed to load');
}
