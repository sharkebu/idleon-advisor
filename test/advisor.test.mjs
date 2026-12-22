import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { advise, dayStart } from '../engine/advisor.mjs';
import { analyse, summarise, pick } from '../engine/index.mjs';
import { BOOKS } from '../engine/playbooks/index.mjs';
import { createStore } from '../store.mjs';
import { loadSave } from '../engine/parse.mjs';

const C = JSON.parse(fs.readFileSync(new URL('../app/catalog.json', import.meta.url), 'utf8'));
const dir = new URL('../data/snapshots/', import.meta.url);
const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.json')) : [];
// the saves the app itself would compare; the other tests read every save
const every = files.map((f) => ({ id: f, json: fs.readFileSync(new URL(f, dir), 'utf8') }));
const used = new Set(Object.values(pick(every.map((r) => ({ id: r.id, time: loadSave(r.json).time })))).filter(Boolean).map((r) => r.id));
const raws = every.filter((r) => used.has(r.id));
const real = { skip: files.length ? false : 'no saves in data/snapshots' };
const D = 864e5, fresh = () => ({ done: {}, skip: {}, minutes: 30, focus: {}, wins: [] });
let base;
const run = (user, now, list = raws) => {
  const raw = list === raws ? (base ||= analyse(raws, C)) : analyse(list, C), n = raw.now, span = raw.prev ? (n.time - raw.prev.time) / D : 0;
  const rep = { time: n.time, days: span >= 2 ? span : null, prevTime: raw.prev?.time, tome: { ...n.tome, rows: n.tome.rows.map((r) => ({ ...r, prevQ: raw.prev?.tome.rows[r.i].q ?? null, plus25: null })) }, ladders: n.ladders, actions: raw.actions, characters: raw.characters, cutTime: n.time };
  const out = advise({ rep, raw, sums: list.map((r) => summarise(r.id, r.json, C)).sort((a, b) => a.time - b.time), C, books: BOOKS, user, now });
  assert.doesNotMatch(JSON.stringify(out.brief), /NaN|undefined|Infinity|\[object/);
  return out;
};
const noon = (t) => dayStart(t) + 8 * 36e5 + D;
const tick = (t, at) => ({ t: at, title: t.title, minutes: t.minutes, kind: t.kind, system: t.system });

test('day starts at 04:00', () => {
  const at = (d, h) => new Date(2026, 4, d, h).getTime();
  assert.equal(dayStart(at(3, 2)), at(2, 4)); assert.equal(dayStart(at(3, 5)), at(3, 4));
});
test('session fits the minutes, always serves the focus, and repeats no job', real, () => {
  const now = noon(base?.now.time ?? Date.now());
  for (const minutes of [15, 30, 60, 120]) {
    const { brief } = run({ ...fresh(), minutes }, now), s = brief.session, ids = [...s.items, ...s.later].map((t) => t.id);
    assert.ok(s.total <= minutes); assert.ok(s.items.some((t) => t.focus), String(minutes));
    assert.equal(new Set(ids).size, ids.length);
    for (const [a, b] of [['stampcoins', 'stamps:buy-levels'], ['beanstalk-dep', 'beanstalk:deposit'], ['gems', 'gem-shop:buy'], ['emperor', 'emperor:fight']]) assert.ok(!(ids.includes(a) && ids.includes(b)), a);
  }
});
test('focus is three systems and stays put between runs', real, () => {
  const now = noon(Date.now()), a = run(fresh(), now);
  assert.equal(Object.keys(a.focus).length, 3);
  const b = run({ ...fresh(), focus: a.focus }, now + 5 * D);
  assert.deepEqual(Object.keys(b.focus).sort(), Object.keys(a.focus).sort());
  assert.equal(Object.values(b.focus)[0].since, now);
});
test('ticks: a whole day is done, tomorrow is fresh, and recurring jobs are never accused', real, () => {
  const now = noon(Date.now()), u = fresh(), a = run(u, now).brief.session;
  for (const t of a.items) u.done[t.id] = tick(t, now + 11 * 36e5);
  const same = run(u, now + 11.5 * 36e5).brief.session; assert.equal(same.done.length, a.items.length); assert.equal(same.spent, a.total);
  const next = run(u, now + D).brief.session; assert.equal(next.spent, 0); assert.ok(next.items.length > 0);
  for (const t of [...next.items, ...next.later]) if (t.note) assert.ok(['once', 'week', 'project'].includes(t.kind), t.id);
});
test('ticking one twin hides the other; setting a system aside hides all of it', real, () => {
  const now = noon(Date.now()), all = (u) => { const b = run({ ...u, minutes: 120 }, now).brief; return { ids: [...b.session.items, ...b.session.later].map((t) => t.id), b }; };
  const u = fresh(); u.done['beanstalk-dep'] = { t: now - 1, title: 'x', minutes: 5, kind: 'now' };
  assert.ok(!all(u).ids.includes('beanstalk:deposit'));
  const v = fresh(), f = run(v, now).brief.focus[0]; v.skip['focus:' + f.id] = { until: now + D, title: f.name };
  const r = all(v); assert.ok(!r.b.focus.some((g) => g.id === f.id)); assert.ok(!r.ids.some((id) => id.startsWith(f.id + ':') || id === 'near-' + f.id)); assert.equal(r.b.set[0].title, f.name);
});
test('one save only: no pace, no changes, no crash; same-day pair gives no pace', real, () => {
  const one = run(fresh(), noon(Date.now()), raws.slice(-1)).brief; assert.equal(one.changes, null); assert.deepEqual(one.points, []); assert.doesNotMatch(one.verdict.join(' '), /points a day/);
  const j = JSON.parse(raws.at(-1).json), t = typeof j.TimeAway === 'string' ? JSON.parse(j.TimeAway) : j.TimeAway; t.GlobalTime += 300; j.TimeAway = JSON.stringify(t);
  assert.doesNotMatch(run(fresh(), noon(Date.now()), [raws.at(-1), { id: 'x', json: JSON.stringify(j) }]).brief.verdict.join(' '), /points a day/);
});
test('every playbook step survives an empty save and ids are unique', async () => {
  const { context, liveSteps } = await import('../engine/context.mjs');
  const x = context({ opt: [], names: [], charCount: 0, time: 0 }, C, { rows: C.tome.map((b, i) => ({ i, q: 0, points: 0, left: 0, max: 0 })) }, []);
  const ids = BOOKS.flatMap((b) => b.steps.map((s) => `${b.id}:${s.id}`)); assert.equal(new Set(ids).size, ids.length);
  for (const b of BOOKS) assert.ok(Array.isArray(liveSteps(b, x)), b.id);
});
test('store: imports and live reads of the same minute never destroy each other', () => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'st-')), st = createStore(d), t = new Date(2026, 8, 3, 10).getTime();
  const mk = (at, extra = {}) => JSON.stringify({ OptLacc: '[0]', TimeAway: JSON.stringify({ GlobalTime: at / 1000 }), Lv0_0: '[5]', ...extra });
  try {
    st.add(mk(t, { servervars: 1 })); assert.equal(st.add(mk(t), { live: true }).changed, false); assert.deepEqual(st.ids(), ['2026-09-03_1000.json']);
    st.add(mk(t + 12e4), { live: true }); st.add(mk(t + 12e4, { servervars: 1 })); assert.ok(st.ids().includes('2026-09-03_1002.json')); assert.ok(!st.ids().includes('2026-09-03_1002_live.json'));
    st.add(mk(t + 36e4), { live: true }); assert.equal(st.ids().length, 3);
  } finally { fs.rmSync(d, { recursive: true }); }
});
test('server: ticks merge, null removes, junk is refused', async () => {
  process.env.TRACKER_DATA = fs.mkdtempSync(path.join(os.tmpdir(), 'trk-'));
  const { server } = await import('../server.mjs?ticks');
  await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
  const u = `http://127.0.0.1:${server.address().port}/api/user`, post = (b) => fetch(u, { method: 'POST', body: JSON.stringify(b), headers: { 'x-tracker': '1' } });
  const now = Date.now(), read = () => JSON.parse(fs.readFileSync(path.join(process.env.TRACKER_DATA, 'user.json'), 'utf8'));
  try {
    await post({ done: { a: { t: now, title: 'A', minutes: 5, kind: 'now' } } }); await post({ done: { b: { t: now } } });
    assert.deepEqual(Object.keys(read().done), ['a', 'b']);
    await post({ done: { a: null, 'bad/id': { t: now }, c: 'junk' }, minutes: 7 }); assert.deepEqual(Object.keys(read().done), ['b']); assert.equal(read().minutes, 30);
    assert.equal((await fetch(u, { method: 'POST', body: '{}' })).status, 403);
  } finally { server.close(); fs.rmSync(process.env.TRACKER_DATA, { recursive: true }); }
});
