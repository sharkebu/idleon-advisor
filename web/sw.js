// Keeps the app itself on the device, so it opens without a connection. Saves live in the browser's own storage, not here,
// and nothing sent to or read from the game's server is ever kept by this file.
const VERSION = '__VERSION__', FILES = __FILES__, PICS = 'pictures';
// Where the files come from: this folder, or GitHub Pages when this address has a request limit (see tools/build-web.mjs).
const BASE = new URL('./', location.href).href, FROM = __LIMITED__.test(location.hostname) ? __BIG__ : BASE;
const local = (name) => new URL(name, BASE).href;
// a file from the other host is kept as if it were ours, under its name in this folder
const get = async (name, opt, tag = '') => {
  let r = null; try { r = await fetch(FROM + name + tag, opt); } catch { /* the page's own address is tried below */ }
  if (FROM !== BASE && (!r || r.status >= 429)) r = await fetch(local(name), opt);
  if (!r) throw new TypeError('no connection');
  return FROM === BASE || !r.ok ? r : new Response(r.body, { headers: { 'content-type': r.headers.get('content-type') || '' } });
};
self.addEventListener('install', (e) => e.waitUntil(caches.open(VERSION).then((c) => Promise.all(FILES.map(async (f) => { const r = await get(f, { cache: 'reload' }, '?v=' + VERSION); if (!r.ok) throw new Error(f); await c.put(local(f), r); }))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((k) => k !== VERSION && k !== PICS).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const url = e.request.url.split(/[?#]/)[0], at = [BASE, FROM].find((b) => url.startsWith(b));
  if (e.request.method !== 'GET' || !at) return;
  const name = decodeURI(url.slice(at.length)) || 'index.html'; // some hosts redirect the bare folder, so the page has one name
  if (name.startsWith('icons/')) e.respondWith(caches.open(PICS).then(async (c) => (await c.match(local(name))) || get(name).then((r) => { if (r.ok) c.put(local(name), r.clone()); return r; })));
  else if (FILES.includes(name)) e.respondWith(caches.open(VERSION).then(async (c) => (await c.match(local(name))) || get(name)));
});
