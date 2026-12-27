// Local only. Serves the tracker on 127.0.0.1, keeps every save it reads and runs the advisor. Nothing of a save is sent anywhere.
// The pictures are not part of the download: a missing one is fetched once from the published site and kept in data/icons.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { createService } from './engine/service.mjs';
import { createStore, writeAtomic } from './store.mjs';
import { createSync } from './sync.mjs';
import { watchFolders } from './watch.mjs';
import { unwrap } from './engine/parse.mjs';
import { createLink } from './phone/link.mjs';
import { createFight } from './fight/host.mjs';
import os from 'node:os';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.TRACKER_PORT || 3100);
const DATA = process.env.TRACKER_DATA || path.join(ROOT, 'data');
const USER = path.join(DATA, 'user.json'), HIST = path.join(DATA, 'history.json'), FIGHT = path.join(DATA, 'fight.json'), BOOST = path.join(DATA, 'boost.json'), ICONS = path.join(DATA, 'icons');
const CDP_PORT = Number(process.env.IDLEON_CDP_PORT || 32123);
const VERSION = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')).version;
const store = createStore(path.join(DATA, 'snapshots'));
const readJson = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return d; } };
const C = JSON.parse(fs.readFileSync(path.join(ROOT, 'app/catalog.json'), 'utf8'));

// Ticks, set-asides and focus live in user.json; a copy of the last good one is kept beside it.
function loadUser() {
  if (!fs.existsSync(USER)) return {};
  const u = readJson(USER, null);
  if (u && typeof u === 'object' && !Array.isArray(u)) return u;
  try { fs.copyFileSync(USER, `${USER}.bad-${Date.now()}`); } catch { /* nothing to keep */ }
  return readJson(USER + '.bak', {}) || {};
}
const svc = createService({
  C, store,
  keep: {
    user: { load: loadUser, save: (u) => { const text = JSON.stringify(u, null, 1); writeAtomic(USER, text); try { writeAtomic(USER + '.bak', text); } catch { /* best effort */ } } },
    history: { load: () => readJson(HIST, {}), save: (h) => writeAtomic(HIST, JSON.stringify(h)) },
  },
  extra: () => ({ sync: sync.status() }),
  fight: () => fight.view(),
  boost: () => boost.view(),
  onUser: (u) => { sync.setAuto(u.auto); tell('user', {}); },
});

// Damage and AFK kills, asked from the formula of the installed game. Live reads carry no companions or server values, so
// those come from the newest save that has them.
const newest = () => { const r = svc.report(); return r.empty ? null : { r, id: r.raw.now.id }; };
const latest = () => { const n = newest(); if (!n) return null; const from = (k) => [...n.r.sums].reverse().find((x) => x[k])?.id; return { id: n.id, stamp: store.stamp(n.id), read: () => unwrap(store.read(n.id)), fallback: () => { const a = from('companions'), b = from('cut'); return { companions: a && unwrap(store.read(a)).companions, servervars: b && unwrap(store.read(b)).servervars }; } }; };
const fight = createFight({
  latest,
  keep: { load: () => readJson(FIGHT, null), save: (v) => writeAtomic(FIGHT, JSON.stringify(v)) },
  onChange: () => tell('fight', {}),
});
// where Drop Rate and Class EXP come from and what raises them; it takes a minute or two, so it waits for the damage and runs less often
const boost = createFight({ latest, more: { boost: true }, gap: 60 * 60e3, keep: { load: () => readJson(BOOST, null), save: (v) => writeAtomic(BOOST, JSON.stringify(v)) }, onChange: () => tell('fight', {}) });
const count = () => fight.update().then(() => boost.update()).catch((e) => console.error(`Damage: ${e.message}`));

const listeners = new Set();
const tell = (event, data) => { for (const res of listeners) push(res, `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`); };
const push = (res, text) => { try { if (!res.writableEnded && !res.destroyed) res.write(text); } catch { listeners.delete(res); } };
export function add(json, opt) {
  const r = svc.add(json, opt);
  if (r.changed) { tell('save', { time: r.time }); count(); }
  return r;
}

const need = createRequire(import.meta.url);
export const sync = createSync({
  probe: async () => { try { return (await fetch(`http://127.0.0.1:${CDP_PORT}/json/version`, { signal: AbortSignal.timeout(1500) })).ok; } catch { return false; } },
  gameRunning: async () => (await need('./collector/game-process.js').detectIdleonProcess()).running === true,
  read: async () => { const r = await need('./collector/collector.js').createCollector()(CDP_PORT); return { ...r.data, ...(r.playerNames ? { playerNames: r.playerNames } : {}), ...(r.servervars ? { servervars: r.servervars } : {}) }; },
  store: (json) => add(json, { live: true }),
  onChange: (s) => tell('sync', s),
});

// signs in with Google once and hands that to a phone as a QR code; nothing of it is stored here
const link = createLink({ site: process.env.ADVISOR_SITE || 'https://sharkebu.github.io/idleon-advisor/' });

// Starts the game with the loopback-only debug port. The launcher never closes a game that is already open.
const play = async () => {
  if (process.platform === 'linux') {
    try {
      if ((await fetch(`http://127.0.0.1:${CDP_PORT}/json/version`, { signal: AbortSignal.timeout(1500) })).ok) return { ok: true };
    } catch { /* not listening yet */ }
    if ((await need('./collector/game-process.js').detectIdleonProcess()).running === true) {
      return { ok: true, note: 'IdleOn is already open. Close it, then press Play here so it can be read.' };
    }
    const args = ['-applaunch', '1476970', `--remote-debugging-port=${CDP_PORT}`, '--remote-debugging-address=127.0.0.1'];
    const launch = (cmd, argv) => new Promise((ok, no) => {
      const p = spawn(cmd, argv, { detached: true, stdio: 'ignore' });
      p.once('error', no);
      p.once('spawn', () => { p.unref(); ok({ ok: true, note: null }); });
    });
    try {
      return await launch('steam', args);
    } catch (e) {
      const hasFlatpakSteam = ['/var/lib/flatpak/app/com.valvesoftware.Steam', path.join(os.homedir(), '.local/share/flatpak/app/com.valvesoftware.Steam')].some((d) => fs.existsSync(d));
      if (e.code === 'ENOENT' && hasFlatpakSteam) {
        try { return await launch('flatpak', ['run', 'com.valvesoftware.Steam', ...args]); } catch { /* fall through */ }
      }
      throw new Error(`Could not start Steam. Launch IdleOn with --remote-debugging-port=${CDP_PORT} --remote-debugging-address=127.0.0.1.`);
    }
  }
  return new Promise((ok, no) => {
    const p = spawn('powershell.exe', ['-NoLogo', '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.join(ROOT, 'launcher.ps1'), '-LaunchIdleon', '-NoBrowser'], { windowsHide: true });
    let out = '';
    p.stdout.on('data', (d) => (out += d)); p.stderr.on('data', (d) => (out += d));
    p.on('error', no);
    // 'exit', not 'close': the game inherits the pipes and would keep them open
    p.on('exit', (code) => (code ? no(new Error(out.trim().split(/\r?\n/)[0] || 'The game could not be started.')) : ok({ ok: true, note: /already open/i.test(out) ? 'IdleOn is already open. Close it, then press Play here so it can be read.' : null })));
  });
};

const body = (req) => new Promise((ok, no) => {
  const parts = []; let n = 0;
  req.on('data', (c) => { n += c.length; if (n > 40e6) { no(new Error('File is over 40 MB.')); req.destroy(); } else parts.push(c); });
  req.on('end', () => ok(Buffer.concat(parts).toString('utf8'))); req.on('error', no);
});
const FILES = process.env.TRACKER_FILES ?? 'https://sharkebu.github.io/idleon-advisor/icons/', coming = new Map();
const isPicture = (b) => b.subarray(1, 4).toString() === 'PNG' || b.subarray(0, 4).toString() === 'wOFF';
function picture(name) {
  const file = path.join(ICONS, name);
  return fs.promises.readFile(file).catch(() => {
    if (!FILES) return null;
    if (!coming.has(name)) coming.set(name, (async () => {
      const r = await fetch(FILES + name, { signal: AbortSignal.timeout(15e3) }), b = r.ok ? Buffer.from(await r.arrayBuffer()) : null;
      if (!b || !isPicture(b)) return null;
      try { fs.mkdirSync(ICONS, { recursive: true }); writeAtomic(file, b); } catch { /* shown now, fetched again next time */ }
      return b;
    })().catch(() => null).finally(() => coming.delete(name)));
    return coming.get(name);
  });
}
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };

export const server = http.createServer(async (req, res) => {
  const send = (code, obj) => { res.writeHead(code, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }); res.end(JSON.stringify(obj)); };
  try {
    const url = new URL(req.url, 'http://x');
    // loopback host names only, so no web page can reach this through DNS tricks
    if (!/^(127\.0\.0\.1|localhost)(:\d+)?$/.test(req.headers.host || '')) return send(403, { error: 'local only' });
    if (url.pathname.startsWith('/api/')) {
      if (req.method === 'POST' && req.headers['x-tracker'] !== '1') return send(403, { error: 'missing header' });
      const at = `${req.method} ${url.pathname}`;
      if (at === 'GET /api/health') return send(200, { app: 'ebu-idleon-tracker', version: VERSION });
      if (at === 'GET /api/events') {
        res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-store', connection: 'keep-alive' });
        res.write(`retry: 3000\nevent: sync\ndata: ${JSON.stringify(sync.status())}\n\nevent: hello\ndata: "${svc.key}"\n\n`);
        res.on('error', () => listeners.delete(res));
        listeners.add(res); req.on('close', () => listeners.delete(res));
        return;
      }
      if (at === 'POST /api/import') return send(200, add(await body(req)));
      if (at === 'POST /api/live') return send(200, await sync.readNow());
      if (at === 'POST /api/play') return send(200, await play());
      if (at === 'GET /api/phone') return send(200, link.view());
      if (at === 'POST /api/phone') return send(200, await link.start());
      if (at === 'POST /api/phone/stop') return send(200, link.stop());
      if (at === 'POST /api/quit') { send(200, { ok: true }); setTimeout(() => process.exit(0), 200); return; }
      try {
        const r = await svc.call(req.method, url.pathname, Object.fromEntries(url.searchParams), req.method === 'POST' ? await body(req) : undefined);
        return r === undefined ? send(404, { error: 'unknown endpoint' }) : send(200, r);
      } catch (e) { if (e.status) return send(e.status, { error: e.message }); throw e; }
    }
    const pic = /^\/icons\/([\w-]{1,60}\.(?:png|woff))$/.exec(url.pathname);
    if (pic) {
      const buf = await picture(pic[1]);
      res.writeHead(buf ? 200 : 404, buf ? { 'content-type': pic[1].endsWith('f') ? 'font/woff' : 'image/png', 'cache-control': 'max-age=86400' } : { 'cache-control': 'no-store' });
      return res.end(buf || undefined);
    }
    const app = path.join(ROOT, 'app'), file = path.join(app, url.pathname === '/' ? 'index.html' : path.normalize(decodeURIComponent(url.pathname)));
    if (!file.startsWith(app + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404); return res.end('not found'); }
    const buf = await fs.promises.readFile(file);
    res.writeHead(200, { 'content-type': (TYPES[path.extname(file)] || 'application/octet-stream') + '; charset=utf-8', 'cache-control': 'no-cache' });
    res.end(buf);
  } catch (e) {
    if (res.headersSent) return res.end();
    send(400, { error: e instanceof SyntaxError ? 'That text is not complete JSON. Copy the whole export and try again.' : e.publicMessage || e.message });
  }
});

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  server.on('error', (e) => { console.error(e.code === 'EADDRINUSE' ? `Port ${PORT} is in use. The tracker may already be running.` : e.message); process.exit(1); });
  server.listen(PORT, '127.0.0.1', () => {
    console.log(`IdleOn tracker: http://127.0.0.1:${PORT}`);
    setInterval(() => { for (const r of listeners) push(r, ': ping\n\n'); }, 25e3).unref();
    if (svc.user.auto === false) sync.setAuto(false);
    sync.start();
    setTimeout(count, 1500).unref();
    // a save saved into Downloads or the inbox folder is read by itself
    watchFolders([path.join(os.homedir(), 'Downloads'), path.join(process.env.TRACKER_DATA ? DATA : ROOT, 'inbox')], add, (r) => console.log(`Imported ${r.file}${r.changed ? '' : ' (already stored)'}`));
  });
}
