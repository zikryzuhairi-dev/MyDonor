const CACHE_NAME = 'mydonor-cache-v1';
const ASSETS_TO_CACHE = [
  'index.html',
  'login.html',
  'register.html',
  'dashboard.html',
  'map.html',
  'statistics.html',
  'eligibility.html',
  'education.html',
  'history.html',
  'profile.html',
  'settings.html',
  'navbar.html',
  'style.css',
  'mapStyle.css',
  'statisticsStyle.css',
  'manifest.json',
  'auth.js',
  'analytics.js',
  'history.js',
  'eligibility.js',
  'settings.js',
  'loadNavbar.js',
  'blood_donations_state.csv',
  'blood_donations_state.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => Promise.all(
      cacheNames
        .filter(cacheName => cacheName !== CACHE_NAME)
        .map(cacheName => caches.delete(cacheName))
    ))
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') {
    return;
  }

  event.respondWith(
    caches.match(event.request).then(cachedResponse => {
      if (cachedResponse) {
        return cachedResponse;
      }

      return fetch(event.request).then(networkResponse => {
        if (!networkResponse || networkResponse.status !== 200) {
          return networkResponse;
        }

        const responseClone = networkResponse.clone();
        caches.open(CACHE_NAME).then(cache => {
          cache.put(event.request, responseClone);
        });

        return networkResponse;
      }).catch(() => caches.match('index.html'));
    })
  );
});
