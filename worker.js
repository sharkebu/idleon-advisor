// The web version's "server": runs the same service as the local app, inside the browser.
// Saves and settings live in this browser's IndexedDB and never leave the device.
import { createService } from './engine/service.mjs';
import { loadSave, unwrap } from './engine/parse.mjs';
import { readCloud, unlock } from './engine/cloud.mjs';
import { readProfile } from './engine/profile.mjs';
import C from './catalog.json' with { type: 'json' };

const DB = 'idleon-advisor', KEEP_SAVES = 90;
const open = () => new Promise((ok, no) => {
  const r = indexedDB.open(DB, 1);
  r.onupgradeneeded = () => { r.result.createObjectStore('saves'); r.result.createObjectStore('kv'); };
  r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
});
const tx = (db, store, mode, f) => new Promise((ok, no) => { const t = db.transaction(store, mode), s = t.objectStore(store), out = f(s); t.oncomplete = () => ok(out?.result ?? out); t.onerror = () => no(t.error); t.onabort = () => no(t.error); });
const all = (db, store) => new Promise((ok, no) => { const out = new Map(), r = db.transaction(store).objectStore(store).openCursor(); r.onsuccess = () => { const c = r.result; if (!c) return ok(out); out.set(c.key, c.value); c.continue(); }; r.onerror = () => no(r.error); });

const p2 = (v) => String(v).padStart(2, '0');
const idOf = (t) => { const d = new Date(t); return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}_${p2(d.getHours())}${p2(d.getMinutes())}.json`; };

let svc, db, saves, kv, failed = null;
// Writes go to IndexedDB in the background, one after another; reads come from memory.
let queue = Promise.resolve();
// other tabs of this site run their own worker: tell them when something changed, so nobody works on stale data
const bus = typeof BroadcastChannel === 'function' ? new BroadcastChannel('idleon-advisor') : null;
const persist = (f) => {
  if (!db) return; // storage is blocked: this visit keeps everything in memory, and the page already says so
  queue = queue.then(f).catch((e) => postMessage({ type: 'warn', message: 'This browser did not keep the last change: ' + (e?.message || e) }));
};

const store = {
  ids: () => [...saves.keys()].sort(),
  read: (id) => saves.get(id).json,
  stamp: (id) => saves.get(id).at,
  add(json) {
    const raw = unwrap(json), s = loadSave(raw);
    if (s.charCount < 1) throw new Error('The save has no characters in it.');
    if (!(s.time > 1.5e12)) throw new Error('The save has no usable timestamp.');
    if (s.time > Date.now() + 2 * 864e5) throw new Error('The save is dated in the future, so it was not added.');
    const id = idOf(s.time), text = JSON.stringify(raw), had = saves.get(id), changed = !had || had.json !== text;
    if (changed) {
      const rec = { json: text, at: Date.now() };
      saves.set(id, rec); persist(() => tx(db, 'saves', 'readwrite', (o) => o.put(rec, id)));
      // keep the newest few months, so the browser's storage stays small
      const old = store.ids().slice(0, -KEEP_SAVES);
      for (const k of old) { saves.delete(k); persist(() => tx(db, 'saves', 'readwrite', (o) => o.delete(k))); }
    }
    return { id, exists: !!had, changed, time: s.time, characters: s.names };
  },
};
const kvKeep = (k) => ({ load: () => kv.get(k), save: (v) => { kv.set(k, v); persist(() => tx(db, 'kv', 'readwrite', (o) => o.put(v, k))); } });

const fresh = () => createService({ C, store, keep: { user: kvKeep('user'), history: kvKeep('history') }, extra: () => ({ sync: { state: 'web', message: failed || '', auto: false, cloud: cloudState(), profile: kv.get('profile') || '' } }) });
async function reload() { [saves, kv] = await Promise.all([all(db, 'saves'), all(db, 'kv')]); svc = fresh(); }
// The game account of this phone, if one was connected. The page only ever learns that there is one, never the sign-in itself.
const cloudState = () => { const c = kv.get('cloud'); return c ? { last: c.last || null, error: c.error || null, out: !!c.out } : null; };
const keepCloud = (c) => { if (c) kv.set('cloud', c); else kv.delete('cloud'); persist(() => tx(db, 'kv', 'readwrite', (o) => (c ? o.put(c, 'cloud') : o.delete('cloud')))); };
let reading = null;
function cloudRead(first) {
  return (reading ||= (async () => {
    const c = first || kv.get('cloud');
    if (!c || c.out) throw new Error('No game account is connected on this device.');
    try {
      const r = await readCloud(c.session), added = svc.add(r.save);
      if (first || kv.get('cloud')) keepCloud({ session: r.session, last: Date.now() });
      return added;
    } catch (e) {
      // a lost connection says nothing about the sign-in; one that ran out is thrown away
      if (!first && kv.get('cloud')) keepCloud(e.code === 'signedout' ? { out: true, last: c.last, error: e.message } : { ...c, error: e.message });
      throw e;
    }
  })().finally(() => (reading = null)));
}
let ready = (async () => {
  try { db = await open(); await reload(); } catch (e) {
    // private windows and blocked storage: work for this visit only
    failed = 'This browser blocks storage here, so saves are kept only until you close the tab.';
    saves = new Map(); kv = new Map(); db = null; svc = fresh();
  }
})();
if (bus) bus.onmessage = () => { if (!db) return; ready = ready.then(reload).then(() => postMessage({ type: 'changed' })).catch(() => {}); };

self.onmessage = async ({ data: { id, method, path, params, body } }) => {
  try {
    await ready;
    let r;
    if (path === '/api/wipe') {
      saves.clear(); kv.clear();
      if (db) await Promise.all([tx(db, 'saves', 'readwrite', (o) => o.clear()), tx(db, 'kv', 'readwrite', (o) => o.clear())]);
      svc = fresh();
      r = { ok: true };
    } else if (path === '/api/cloud/link') {
      const { text, code } = JSON.parse(body);
      r = await cloudRead({ session: await unlock(text, code) });
      if (svc.user.phone == null) svc.patchUser({ phone: true });
    } else if (path === '/api/cloud/read') {
      r = await cloudRead();
    } else if (path === '/api/cloud/out') {
      keepCloud(null); r = { ok: true };
    } else if (path === '/api/profile') {
      const p = await readProfile(JSON.parse(body).name);
      r = svc.add(p.save); kv.set('profile', p.name); persist(() => tx(db, 'kv', 'readwrite', (o) => o.put(p.name, 'profile')));
    } else if (path === '/api/export') {
      r = { app: 'idleon-advisor', v: 1, saves: store.ids().map((k) => ({ id: k, json: saves.get(k).json })), user: kv.get('user') || null };
    } else {
      r = await svc.call(method, path, params, body);
      if (r === undefined) throw Object.assign(new Error('Not available in the web version.'), { status: 404 });
    }
    // only a change the player made is announced; the advisor's own bookkeeping would make two tabs echo forever
    if (method === 'POST' && db) queue.then(() => bus?.postMessage('changed'));
    postMessage({ id, ok: true, r });
  } catch (e) {
    postMessage({ id, ok: false, error: e instanceof SyntaxError ? 'That text is not complete JSON. Copy the whole export and try again.' : e.message || String(e) });
  }
};
