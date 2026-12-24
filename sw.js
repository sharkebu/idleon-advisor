// Keeps the app itself on the device, so it opens without a connection. Saves live in the browser's own storage, not here,
// and nothing sent to or read from the game's server is ever kept by this file.
const VERSION = '194acea6610f', FILES = ["app.js","app.webmanifest","blocks.js","calc.js","catalog.json","core.js","engine/advisor.mjs","engine/boards/acct.mjs","engine/boards/index.mjs","engine/boards/patch.mjs","engine/boards/w1.mjs","engine/boards/w2.mjs","engine/boards/w3.mjs","engine/boards/w4.mjs","engine/boards/w5.mjs","engine/boards/w6.mjs","engine/boards/w7a.mjs","engine/boards/w7b.mjs","engine/cloud.mjs","engine/coach.mjs","engine/context.mjs","engine/damage.mjs","engine/flow.mjs","engine/gather.json","engine/gear.mjs","engine/goal.mjs","engine/index.mjs","engine/ladders.mjs","engine/mine.mjs","engine/parse.mjs","engine/phone.mjs","engine/playbooks/early.mjs","engine/playbooks/index.mjs","engine/playbooks/middle.mjs","engine/playbooks/w6.mjs","engine/playbooks/w7.mjs","engine/progress.mjs","engine/ready.mjs","engine/service.mjs","engine/speed.mjs","engine/team.mjs","engine/titles.mjs","engine/today.mjs","engine/tome.mjs","engine/world.json","engine/world.mjs","game.json","icon-192.png","icon-512.png","./","library.js","phone.js","qr.js","style.css","worker.js"], PICS = 'pictures';
self.addEventListener('install', (e) => e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((k) => k !== VERSION && k !== PICS).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url), base = new URL('./', location.href);
  if (e.request.method !== 'GET' || url.origin !== base.origin || !url.pathname.startsWith(base.pathname)) return;
  const name = url.pathname.slice(base.pathname.length) || './';
  if (name.startsWith('icons/')) e.respondWith(caches.open(PICS).then(async (c) => (await c.match(e.request)) || fetch(e.request).then((r) => { if (r.ok) c.put(e.request, r.clone()); return r; })));
  else if (FILES.includes(name)) e.respondWith(caches.open(VERSION).then(async (c) => (await c.match(name === 'index.html' ? './' : name)) || fetch(e.request)));
});
