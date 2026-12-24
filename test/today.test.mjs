import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createService } from '../engine/service.mjs';
import { createStore } from '../store.mjs';
import { today, goalJobs, DAY } from '../engine/today.mjs';

const C = JSON.parse(fs.readFileSync(new URL('../app/catalog.json', import.meta.url), 'utf8'));
const dir = new URL('../data/snapshots/', import.meta.url);
const real = { skip: fs.existsSync(dir) && fs.readdirSync(dir).some((f) => f.endsWith('.json')) ? false : 'no saves in data/snapshots' };
let h = {};
const service = () => createService({ C, store: createStore(dir.pathname.replace(/^\/(\w:)/, '$1').replace(/%20/g, ' ')), keep: { user: { load: () => ({}), save() {} }, history: { load: () => h, save: (v) => (h = v) } } });
const item = (id, when, value, extra = {}) => ({ id, kind: 'system', when, value, minutes: 5, title: id, ...extra });
const goal = { chosen: true, name: 'Deep', moves: [{ id: 'send', who: [{ i: 0, from: 'A', toName: 'B' }], before: null, after: 40 }, { id: 'door:1_0', door: { to: 'B' }, cost: 5, held: 0, before: 40, after: 20 }, { id: 'merit', merit: {}, cost: 1, held: 2, before: 40, after: 39.5 }] };

test('a day fills the time you have, one job per reason first, and the goal leads', () => {
  const flow = [{ w: 1, items: [...Array(6)].map((_, k) => item(`d:${k}`, 'daily', 200 - k)).concat(item('foc:a', 'once', 10), item('ready:x', 'now', 5, { kind: 'ready' })) }];
  const v = today({ flow, goal, focus: [{ id: 'foc', name: 'Focus (x)' }], budget: 30 });
  assert.ok(v.minutes <= 30);
  const ids = v.picks.map((p) => p.id); assert.deepEqual(ids.slice(0, 2), ['goal:send', 'goal:merit']); for (const id of ['foc:a', 'ready:x', 'd:0']) assert.ok(ids.includes(id), id);
  assert.match(v.picks[1].gain, /12 hours sooner/); assert.equal(v.rest, 8 - (ids.length - 2));
});
test('finished jobs use up the time, more time brings more jobs, and a long one never starves the day', () => {
  const past = (n) => [...Array(n)].map((_, k) => ({ id: `p:${k}`, kind: 'system', when: 'daily', minutes: 5 }));
  const items = [...Array(9)].map((_, k) => item(`d:${k}`, 'daily', 100 - k));
  const n = (k, budget) => today({ flow: [{ w: 1, items, past: past(k) }], budget }).picks.length;
  assert.equal(n(0, 30), 6); assert.equal(n(2, 30), 4); assert.equal(n(6, 30), 0); assert.equal(n(6, 60), 6); assert.equal(n(0), 9);
  const long = [item('long', 'once', 200, { minutes: 50 }), ...items], ids = today({ flow: [{ w: 1, items: long }], budget: 30 }).picks.map((p) => p.id);
  assert.ok(!ids.includes('long')); assert.equal(ids.length, 6);
  assert.equal(today({ flow: [{ w: 1, items: long.slice(0, 1) }], budget: 30 }).picks.length, 1);
});
test('goal moves you cannot pay for never become a job', () => {
  assert.deepEqual(goalJobs(goal, String).map((v) => v.id), ['goal:send', 'goal:merit']);
  assert.equal(goalJobs({ ...goal, chosen: false }, String).length, 0);
});
test('Goal, Team and Flow say the same about every character', real, () => {
  const svc = service();
  for (const target of [null, 311, 320, 325, 0]) {
    svc.patchUser({ target }); const b = svc.view().brief;
    assert.deepEqual(b.failed, []); assert.equal(b.goal.chosen, target !== 0 && Number.isFinite(b.goal.best));
    assert.ok(b.today.minutes <= DAY && b.today.minutes > DAY / 2); assert.doesNotMatch(JSON.stringify(b.today), /NaN|undefined|\[object/);
    if (!b.goal.chosen) { assert.ok(!b.today.picks.some((p) => p.goal)); continue; }
    const send = b.goal.moves.find((m) => m.id === 'send')?.who || [];
    for (const w of send) { const row = b.team.find((r) => r.i === w.i); assert.equal(row.stay, false, row.name); assert.equal(row.place.map, w.to); }
    assert.equal(b.today.picks.some((p) => p.id === 'goal:send'), send.length > 0);
  }
});
test('ticking a goal job hides it and the page keeps working', real, () => {
  const svc = service(), p = svc.view().brief.today.picks[0], n = svc.view().brief.today.picks.length;
  svc.patchUser({ done: { [p.id]: { t: Date.now(), title: p.title, kind: p.when } } });
  const t = svc.view().brief.today; assert.ok(!t.picks.some((v) => v.id === p.id)); assert.equal(t.done, 1); assert.ok(t.picks.length >= n - 2);
});
test('without a choice the goal is a new map within reach, not a far dream', real, () => {
  const g = service().view().brief.goal, there = g.options.find((v) => v.m === g.target).there;
  assert.ok(g.best <= 90, `${g.name}: ${g.best}`); assert.notEqual(g.sure, 'open'); assert.equal(there, 0);
});
