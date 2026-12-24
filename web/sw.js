// Keeps the app itself on the device, so it opens without a connection. Saves live in the browser's own storage, not here,
// and nothing sent to or read from the game's server is ever kept by this file.
const VERSION = '__VERSION__', FILES = __FILES__, PICS = 'pictures';
self.addEventListener('install', (e) => e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((k) => k !== VERSION && k !== PICS).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url), base = new URL('./', location.href);
  if (e.request.method !== 'GET' || url.origin !== base.origin || !url.pathname.startsWith(base.pathname)) return;
  const name = url.pathname.slice(base.pathname.length) || 'index.html'; // some hosts redirect the bare folder, so the page has one name
  if (name.startsWith('icons/')) e.respondWith(caches.open(PICS).then(async (c) => (await c.match(e.request)) || fetch(e.request).then((r) => { if (r.ok) c.put(e.request, r.clone()); return r; })));
  else if (FILES.includes(name)) e.respondWith(caches.open(VERSION).then(async (c) => (await c.match(name)) || fetch(e.request)));
});
