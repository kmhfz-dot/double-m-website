/* Double M: cache only public, same-site GET assets. Never cache enquiries or external links. */
const VERSION = '20261222-11';
const PREFIX = 'double-m-pwa-';
const CORE = PREFIX + 'core-' + VERSION;
const MEDIA = PREFIX + 'media-' + VERSION;
const ROOT = new URL(self.registration.scope);
const url = path => new URL(path, ROOT).href;
const HOME = url('index.html');
const CORE_ASSETS = [
  'index.html', 'style.css', 'studio.css?v=20261221-4',
  'experience.css?v=20261221-8', 'planner.css?v=20261221-9',
  'app.js?v=20261221-4', 'studio.js?v=20261221-4',
  'experience.js?v=20261221-8', 'planner.js?v=20261221-9',
  'install-app.css?v=20261222-10', 'install-app.js?v=20261222-10',
  'villa-tools.css?v=20261222-11', 'villa-tools.js?v=20261222-11',
  'manifest.webmanifest', 'favicon.svg', 'app-icon-192.png',
  'app-icon-512.png', 'app-icon-maskable-512.png', 'apple-touch-icon.png',
  'fonts/DMSans_400Regular.ttf', 'fonts/DMSans_700Bold.ttf',
  'images/hero.webp', 'images/tour-villa-cover.webp'
];
const CORE_URLS = new Set(CORE_ASSETS.map(url));
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CORE);
    await cache.addAll(CORE_ASSETS.map(path => new Request(url(path), {cache: 'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith(PREFIX) && name !== CORE && name !== MEDIA).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});
const successful = response => response.ok && response.type !== 'opaque' && response.status === 200;
async function store(name, key, response) {
  if (!successful(response)) return;
  try { await (await caches.open(name)).put(key, response.clone()); } catch (_) { /* Storage quotas must not block the site. */ }
}
async function navigation(request) {
  try {
    const response = await fetch(request);
    if (successful(response)) await store(CORE, HOME, response);
    if (response.status < 500) return response;
  } catch (_) {}
  return (await caches.match(HOME, {cacheName: CORE})) || Response.error();
}
async function freshAsset(request) {
  try {
    const response = await fetch(request);
    if (successful(response)) await store(CORE, request, response);
    if (response.status < 500) return response;
  } catch (_) {}
  return (await caches.match(request, {cacheName: CORE})) || Response.error();
}
async function media(request) {
  const cached = await caches.match(request, {cacheName: CORE}) || await caches.match(request, {cacheName: MEDIA});
  if (cached) return cached;
  try {
    const response = await fetch(request);
    await store(MEDIA, request, response);
    const cache = await caches.open(MEDIA);
    const all = await cache.keys();
    if (all.length > 120) await Promise.all(all.slice(0, all.length - 120).map(key => cache.delete(key)));
    return response;
  } catch (_) { return Response.error(); }
}
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.headers.has('range')) return;
  const address = new URL(request.url);
  if (address.origin !== ROOT.origin || !address.pathname.startsWith(ROOT.pathname)) return;
  const path = address.pathname.slice(ROOT.pathname.length);
  if (request.mode === 'navigate' && (path === '' || path === 'index.html')) {
    event.respondWith(navigation(request));
  } else if (/^(images|fonts)\//.test(path) || path === 'company-profile.pdf') {
    event.respondWith(media(request));
  } else if (CORE_URLS.has(address.href) || /\.(?:js|css|webmanifest)$/.test(path) || /^(?:app-icon-|apple-touch-icon|favicon)/.test(path)) {
    event.respondWith(freshAsset(request));
  }
});
