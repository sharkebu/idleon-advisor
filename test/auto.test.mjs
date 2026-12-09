import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createSync } from '../sync.mjs';
import { createStore } from '../store.mjs';
import { pick } from '../engine/index.mjs';

const mk = (t, extra = {}) => JSON.stringify({ OptLacc: '[0]', TimeAway: JSON.stringify({ GlobalTime: t / 1000 }), Lv0_0: '[5]', ...extra });
const at = (d, h) => new Date(2026, 8, d, h).getTime();

test('sync: follows the game from closed to live, reads on schedule, survives failures', async () => {
  let port = false, run = false, clock = 1e6, fail = null, reads = 0;
  const seen = [];
  const y = createSync({ probe: async () => port, gameRunning: async () => run, now: () => clock, read: async () => { reads++; if (fail) throw fail; return {}; }, store: () => ({ time: 5, changed: true }), onChange: (s) => seen.push(s.state) });
  await y.tick(); assert.equal(y.status().state, 'offline');
  run = true; await y.tick(); assert.equal(y.status().state, 'noaccess');
  port = true; fail = Object.assign(new Error('x'), { code: 'FIREBASE_SESSION_NOT_READY' });
  await y.tick(); assert.equal(y.status().state, 'waiting'); assert.equal(reads, 1);
  await y.tick(); assert.equal(reads, 1, 'waits before retrying');
  fail = null; clock += 46e3; await y.tick(); assert.equal(y.status().state, 'live'); assert.equal(reads, 2);
  clock += 60e3; await y.tick(); assert.equal(reads, 2); clock += 5 * 60e3; await y.tick(); assert.equal(reads, 3);
  fail = new Error('boom'); clock += 6 * 60e3; await y.tick(); assert.equal(y.status().state, 'error'); assert.equal(y.status().error, 'boom');
  port = run = false; await y.tick(); assert.equal(y.status().state, 'offline'); assert.equal(y.status().error, null);
  port = true; fail = null; await y.setAuto(false); const n = reads; await y.tick(); assert.equal(reads, n); assert.equal(y.status().state, 'paused');
  await y.setAuto(true); assert.equal(reads, n + 1); assert.ok(seen.includes('live'));
});
test('sync: two reads at once are one read', async () => {
  let n = 0;
  const y = createSync({ probe: async () => true, gameRunning: async () => true, read: async () => { n++; await new Promise((r) => setTimeout(r, 20)); return {}; }, store: () => ({ time: 1, changed: false }) });
  await Promise.all([y.readNow(), y.readNow()]); assert.equal(n, 1);
});
test('store: live reads keep one file per day, imports are never removed, bad saves never land', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'st-')), st = createStore(dir);
  try {
    st.add(mk(at(1, 9)));
    st.add(mk(at(1, 10)), { live: true }); st.add(mk(at(1, 12)), { live: true }); st.add(mk(at(2, 8)), { live: true });
    assert.equal(st.ids().length, 3);
    assert.ok(st.ids()[0].endsWith('_0900.json')); assert.ok(st.ids()[1].endsWith('_1200_live.json'));
    const again = st.add(mk(at(2, 8)), { live: true }); assert.equal(again.changed, false);
    assert.throws(() => st.add(mk(Date.now() + 9 * 864e5)), /future/); assert.throws(() => st.add('{}'), /does not look like/);
    assert.equal(st.ids().length, 3); assert.equal(fs.readdirSync(dir).length, 3);
  } finally { fs.rmSync(dir, { recursive: true }); }
});
test('store: an older live read never replaces a newer one', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'st-')), st = createStore(dir);
  try { st.add(mk(at(1, 12)), { live: true }); st.add(mk(at(1, 10)), { live: true }); assert.ok(st.ids().some((f) => f.includes('_1200'))); } finally { fs.rmSync(dir, { recursive: true }); }
});
test('pick: baseline is a week back, last visit is an earlier session', () => {
  const s = [1, 8, 20, 27, 28].map((d) => ({ id: d, time: at(d, 10) }));
  const p = pick(s); assert.deepEqual([p.now.id, p.base.id, p.last.id, p.old.id], [28, 20, 27, 1]);
  assert.deepEqual(pick([]), {}); const one = pick(s.slice(0, 1)); assert.equal(one.base, null); assert.equal(one.last, null);
});
test('watch: a save written into a watched folder is imported once, other JSON is ignored', async () => {
  const { watchFolders } = await import('../watch.mjs');
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'wt-')), got = [];
  const w = watchFolders([d], (t) => { got.push(t.length); return { changed: true }; });
  try {
    fs.writeFileSync(path.join(d, 'other.json'), JSON.stringify({ a: 'x'.repeat(3000) }));
    fs.writeFileSync(path.join(d, 'save.json'), JSON.stringify({ OptLacc: '[0]', pad: 'x'.repeat(3000) }));
    await new Promise((r) => setTimeout(r, 2500));
    assert.equal(got.length, 1);
  } finally { w.close(); fs.rmSync(d, { recursive: true }); }
});
