// The cache is exclusive to v2-test, including on a shared GitHub Pages origin.
const prefix = 'gcc-autocontroles-v2-test-';
const cacheName = prefix + '2.4.0';
const files = [
  './',
  './assets/app-192.png',
  './assets/app-512.png',
  './app.webmanifest',
  './assets/logo-gcc-autocontroles.png',
  './v2/quality.css?v=2.4',
  './v2/ui.js?v=2.4',
  './v2/icons.js?v=2.3',
  './v2/chantier.svg',
  './v2/engine.js?v=2.1',
  './v2/gcc-templates.js?v=2.1',
  './report-pdf.js?v=2.4',
  './v2/report-data.js?v=2.4',
];
const urls = files.map((path) => new URL(path, self.registration.scope).href);
self.addEventListener('install', (event) =>
  event.waitUntil(
    caches
      .open(cacheName)
      .then((cache) => cache.addAll(urls.map((url) => new Request(url, { cache: 'reload' })))),
  ),
);
self.addEventListener('activate', (event) =>
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys())
        if (key.startsWith(prefix) && key !== cacheName) await caches.delete(key);
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  const url = new URL(request.url);
  const page = [self.registration.scope, self.registration.scope + 'index.html'].includes(
    url.origin + url.pathname,
  );
  if (!page && !urls.includes(request.url)) return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(cacheName);
      const key = page ? urls[0] : request.url;
      try {
        const result = await fetch(request);
        if (result.ok) return result;
        return (await cache.match(key)) || result;
      } catch {
        return (await cache.match(key)) || Response.error();
      }
    })(),
  );
});
