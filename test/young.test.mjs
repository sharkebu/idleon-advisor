// People in every world use the app. These are younger accounts made from a grown save: the advice has to fit them too.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createService } from '../engine/service.mjs';
import { BOARDS } from '../engine/boards/index.mjs';
import { road, SLOT } from '../engine/early.mjs';
import { young, AGES } from './help/young.mjs';

const C = JSON.parse(fs.readFileSync(new URL('../app/catalog.json', import.meta.url)));
const D = new URL('../data/snapshots/', import.meta.url);
const file = fs.existsSync(D) ? fs.readdirSync(D).filter((f) => f.endsWith('.json')).sort().at(-1) : null;
const service = (json) => createService({ C, store: { ids: () => ['a'], read: () => json, stamp: () => 1, add() {} }, keep: { user: { load: () => ({}), save() {} }, history: { load: () => ({}), save() {} } } });

test('the main road of each world runs from its first map to the last one before the boss', () => {
  for (const [w, n] of [[1, 7], [2, 10], [3, 11], [4, 12], [5, 12]]) {
    const r = road(w); assert.equal(r.length, n, `W${w}`);
    r.forEach((s, i) => { if (i) assert.equal(s.m, r[i - 1].to); assert.ok(Number(C.mapPortals[s.m][s.d]) > 0, `door ${s.m}`); });
  }
  assert.deepEqual(Object.values(SLOT), [...Object.values(SLOT)].sort((a, b) => a - b));
});

for (const how of ['zero', 'gone']) for (const age in AGES) test(`${age} (${how}): the advice fits the account`, { skip: file ? false : 'no save on this machine' }, () => {
  const { w } = AGES[age], svc = service(young(fs.readFileSync(new URL(file, D), 'utf8'), C, age, how)), v = svc.view(), b = v.brief;
  assert.deepEqual(b.failed, []); assert.ok(!v.bad?.length);
  for (const k of BOARDS) assert.ok(svc.board(k.id), k.id);
  const steps = b.flow.flatMap((c) => c.items), picks = b.today.picks;
  for (const s of [...steps, ...picks]) { assert.ok(s.w <= w || s.w === 8, `${s.title} is for W${s.w}`); assert.ok(s.title.length <= 60, s.title); }
  assert.equal(new Set(picks.map((p) => p.title)).size, picks.length, 'a job stands there once');
  assert.ok(picks.length > 0);
  if (w < 6) assert.equal(picks[0].kind, 'way', `first: ${picks[0].title}`);
  for (const l of v.ladders) if ((l.world <= 7 ? l.world : 6) > w) assert.equal(l.open, false, l.id);
  for (const f of b.focus) assert.ok(v.ladders.find((l) => l.id === f.id).world <= w, f.id);
  if (w < 6) assert.doesNotMatch([b.headline, ...b.verdict].join(' '), /Before W6|balanced/);
  for (const t of b.team) assert.doesNotMatch(`${t.why} ${t.task}`, /W7|NaN|undefined/, t.name);
});

test('loose ends: only what the save shows, and nothing for a character that is set up', async () => {
  const { loose } = await import('../engine/loose.mjs');
  const x = (s) => ({ s: { Cards0: { a: 1, b: 1, c: 1 }, StarSg: { S: 1 }, CYDeliveryBoxComplete: 40, ...s }, C: {}, o: [], num: (v) => Number(v) || 0, list: (v) => (Array.isArray(v) ? v : []), sum: (l) => l.reduce((t, v) => t + v, 0), chars: [0, 1].map((i) => ({ i, name: 'AB'[i], lv: () => 30 })) });
  const good = { AnvilPAstats: [1, 5], AnvilPAselect: [2, -1], CardEquip: ['a', 'b', 'B'], EquipOrder: [[], [], ['FoodHealth1', 'Blank']], PVtStarSign: '3,_,', POu: [40, 0] };
  const bad = { AnvilPAstats: [9, 5], AnvilPAselect: [-1, -1], CardEquip: ['a', 'B', 'B'], EquipOrder: [[], [], ['Blank', 'Blank']], PVtStarSign: '_,_,', POu: [0, 0] };
  const s = {}; for (const k in good) { s[`${k}_0`] = good[k]; s[`${k}_1`] = bad[k]; }
  const [a, b] = loose(x(s));
  assert.deepEqual(a.list, []);
  assert.deepEqual(b.list.map((v) => v.text), ['Spend 9 anvil points', 'Pick something for its anvil to make', 'Equip 1 more card', 'Give it food', 'Equip a star sign', 'Spend 40 post office boxes']);
  assert.deepEqual(loose(x({})).map((c) => c.list), [[], []], 'an unknown value is never called empty');
});
