// Save files on disk. Imports are kept as they are; live reads keep one file per day, the newest of that day,
// so months of auto-sync stay small while progress can still be measured day by day.
import fs from 'node:fs';
import path from 'node:path';
import { loadSave, unwrap } from './engine/parse.mjs';

const p2 = (v) => String(v).padStart(2, '0');
export const dayKey = (t) => { const d = new Date(t); return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`; };

const pause = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
// Flushed, then renamed. Windows briefly locks files for virus scans and backups, so the rename is retried.
export function writeAtomic(file, text) {
  const tmp = `${file}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, text, { flush: true });
  for (let i = 0; ; i++) {
    try { return fs.renameSync(tmp, file); } catch (e) {
      if (i >= 5 || !['EPERM', 'EACCES', 'EBUSY'].includes(e.code)) { try { fs.unlinkSync(tmp); } catch { /* left behind, harmless */ } throw e; }
      pause(40 * (i + 1));
    }
  }
}
const drop = (file) => { try { fs.unlinkSync(file); } catch { /* locked: the next live read tries again */ } };

export function createStore(dir) {
  fs.mkdirSync(dir, { recursive: true });
  const ids = () => fs.readdirSync(dir).filter((f) => /^\d{4}-\d\d-\d\d_\d{4}(_live)?\.json$/.test(f)).sort();
  function add(json, { live = false } = {}) {
    const raw = unwrap(json), s = loadSave(raw);
    if (s.charCount < 1) throw new Error('The save has no characters in it.');
    if (!(s.time > 1.5e12)) throw new Error('The save has no usable timestamp.');
    if (s.time > Date.now() + 2 * 864e5) throw new Error('The save is dated in the future, so it was not added.');
    const d = new Date(s.time), base = `${dayKey(s.time)}_${p2(d.getHours())}${p2(d.getMinutes())}`;
    const text = JSON.stringify(raw), file = (f) => path.join(dir, f), known = new Set(ids());
    const imp = `${base}.json`, liv = `${base}_live.json`, id = live ? liv : imp;
    const done = (changed, at = id) => ({ id: at, exists: !changed, changed, time: s.time, characters: s.names });
    const timeOf = (f) => { try { return loadSave(fs.readFileSync(file(f), 'utf8')).time; } catch { return 0; } };
    // an import of the same moment is the richer file (cutoffs, names, companions), so a live read never replaces it
    if (live && known.has(imp) && timeOf(imp) >= s.time) return done(false, imp);
    const changed = !known.has(id) || fs.readFileSync(file(id), 'utf8') !== text;
    if (changed) writeAtomic(file(id), text);
    if (!live && known.has(liv) && timeOf(liv) <= s.time) drop(file(liv));
    if (live) { const day = ids().filter((f) => f.startsWith(dayKey(s.time)) && f.endsWith('_live.json')); for (const f of day.slice(0, -1)) drop(file(f)); }
    return done(changed);
  }
  return { add, ids, read: (id) => fs.readFileSync(path.join(dir, id), 'utf8'), stamp: (id) => fs.statSync(path.join(dir, id)).mtimeMs };
}
