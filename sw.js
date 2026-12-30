// Keeps the app itself on the device, so it opens without a connection. Saves live in the browser's own storage, not here,
// and nothing sent to or read from the game's server is ever kept by this file.
const VERSION = '0c7e95572df4', FILES = ["app.js","app.webmanifest","atlas.js","back.js","bench.js","blocks.js","calc.js","catalog.json","cogs.js","core.js","count.js","engine/advisor.mjs","engine/atlas.json","engine/atlas.mjs","engine/bags.json","engine/boards/acct.mjs","engine/boards/bags.mjs","engine/boards/index.mjs","engine/boards/library.mjs","engine/boards/live.mjs","engine/boards/patch.mjs","engine/boards/secret.mjs","engine/boards/w1.mjs","engine/boards/w2.mjs","engine/boards/w3.mjs","engine/boards/w4.mjs","engine/boards/w5.mjs","engine/boards/w6.mjs","engine/boards/w7a.mjs","engine/boards/w7b.mjs","engine/boost.mjs","engine/buckets.mjs","engine/cast.mjs","engine/clock.mjs","engine/cloud.mjs","engine/coach.mjs","engine/context.mjs","engine/cuts.mjs","engine/damage.mjs","engine/early.mjs","engine/flow.mjs","engine/gather.json","engine/gear.mjs","engine/goal.mjs","engine/index.mjs","engine/ladders.mjs","engine/live-data.mjs","engine/loose.mjs","engine/mine.mjs","engine/names.mjs","engine/parse.mjs","engine/pays.mjs","engine/phone.mjs","engine/playbooks/early.mjs","engine/playbooks/index.mjs","engine/playbooks/middle.mjs","engine/playbooks/w6.mjs","engine/playbooks/w7.mjs","engine/profile.mjs","engine/progress.mjs","engine/raise.json","engine/raise.mjs","engine/ready.mjs","engine/round.mjs","engine/service.mjs","engine/speed.mjs","engine/stamps.json","engine/talents.json","engine/team.mjs","engine/titles.mjs","engine/today.mjs","engine/tome.mjs","engine/world.json","engine/world.mjs","game.json","grid.js","guide.js","icon-192.png","icon-512.png","index.html","jelly.js","library.js","news.js","paste.js","phone.js","qr.js","scene.js","since.js","style.css","worker.js"], PICS = 'pictures';
// Where the files come from: this folder, or GitHub Pages when this address has a request limit (see tools/build-web.mjs).
const BASE = new URL('./', location.href).href, FROM = /(^|\.)astrocom\.space$/.test(location.hostname) ? "https://sharkebu.github.io/idleon-advisor/" : BASE;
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
