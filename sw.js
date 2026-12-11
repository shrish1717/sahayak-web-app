/* Member 2 — Offline Service Worker Caching (Team-Wide Asset Precache) */
const CACHE_VERSION = 'v3';
const CACHE_NAME = `phone-helper-cache-${CACHE_VERSION}`;

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',

  /* Member 1: Styles, i18n, State, Onboarding, TTS & PWA Icons */
  './src/css/theme.css',
  './src/css/typography.css',
  './src/css/layout.css',
  './src/data/i18n-ui.js',
  './src/js/state-storage.js',
  './src/js/onboarding.js',
  './src/js/i18n-engine.js',
  './src/js/speech-tts.js',
  './src/assets/icons/icon-192.png',
  './src/assets/icons/icon-512.png',

  /* Member 2: Print CSS, Doubts Data, Routing, Search, Glossary/Print & App Shell */
  './src/css/print.css',
  './src/data/doubts.js',
  './src/js/router.js',
  './src/js/search-doubts.js',
  './src/js/glossary-print.js',
  './src/js/app.js',

  /* Member 3: Simulator CSS, Audio, Device & Security Lessons + Simulators */
  './src/css/simulators.css',
  './src/assets/audio/chime.mp3',
  './src/data/lessons-device-security.js',
  './src/js/simulators-device.js',

  /* Member 4: Comm & Safety Lessons, Simulator Host + Simulators */
  './src/data/lessons-comm-safety.js',
  './src/js/simulator-host.js',
  './src/js/simulators-comm-upi.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      // Cache each asset individually so missing/unmerged member files never abort installation
      await Promise.allSettled(
        CORE_ASSETS.map(async (assetUrl) => {
          try {
            const response = await fetch(assetUrl, { cache: 'reload' });
            if (response && response.status === 200) {
              await cache.put(assetUrl, response);
            }
          } catch (_err) {
            try {
              await cache.add(assetUrl);
            } catch (_ignored) {
              // Skip unreachable or not-yet-added team asset
            }
          }
        })
      );
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.startsWith('phone-helper-cache-') && key !== CACHE_NAME)
          .map((oldKey) => caches.delete(oldKey))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;

  if (request.method !== 'GET') {
    return;
  }

  const requestUrl = new URL(request.url);
  if (requestUrl.origin !== self.location.origin) {
    return;
  }

  // SPA navigation requests: network first with offline fallback to cached index.html
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const copy = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', copy));
          }
          return networkResponse;
        })
        .catch(async () => {
          const cachedExact = await caches.match(request, { ignoreSearch: true });
          if (cachedExact) return cachedExact;
          const cachedIndex = await caches.match('./index.html');
          if (cachedIndex) return cachedIndex;
          return caches.match('./');
        })
    );
    return;
  }

  // Static assets: cache-first, updating cache in background (stale-while-revalidate)
  event.respondWith(
    caches.match(request, { ignoreSearch: false }).then((cachedResponse) => {
      const networkFetch = fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
            const copy = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return networkResponse;
        })
        .catch(() => null);

      if (cachedResponse) {
        event.waitUntil(networkFetch);
        return cachedResponse;
      }

      return networkFetch.then((response) => {
        if (response) return response;
        return new Response('Offline — content not yet cached.', {
          status: 503,
          statusText: 'Service Unavailable',
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
      });
    })
  );
});