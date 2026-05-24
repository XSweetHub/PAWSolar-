const CACHE_NAME = 'solar-v1';
const ASSETS = [
  './',
  './index.html',
  './css/base.css',
  './css/themes.css',
  './css/components/header.css',
  './css/components/verdict.css',
  './css/components/weather-cards.css',
  './css/components/timeline.css',
  './css/components/tabs.css',
  './css/components/stats.css',
  './css/components/chart.css',
  './css/components/days-list.css',
  './css/components/settings.css',
  './css/components/forms.css',
  './js/config.js',
  './js/state.js',
  './js/utils/dom.js',
  './js/utils/math.js',
  './js/utils/format.js',
  './js/utils/storage.js',
  './js/api/open-meteo.js',
  './js/api/forecast-solar.js',
  './js/api/openweather.js',
  './js/api/geocoding.js',
  './js/ui/renderer.js',
  './js/ui/chart.js',
  './js/ui/timeline.js',
  './js/ui/days.js',
  './js/ui/stats.js',
  './js/ui/settings-ui.js',
  './js/ui/theme.js',
  './js/app.js',
  './manifest.json'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
    ))
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  // Only cache same-origin requests (not API calls)
  if (new URL(e.request.url).origin !== self.location.origin) {
    return;
  }
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});