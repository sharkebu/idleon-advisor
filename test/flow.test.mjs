import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createService } from '../engine/service.mjs';
import { createStore } from '../store.mjs';
import { reached, short } from '../engine/flow.mjs';
import { TITLES } from '../engine/titles.mjs';
import { MASTER } from '../engine/advisor.mjs';

const C = JSON.parse(fs.readFileSync(new URL('../app/catalog.json', import.meta.url), 'utf8'));
const dir = new URL('../data/snapshots/', import.meta.url);
const real = { skip: fs.existsSync(dir) && fs.readdirSync(dir).some((f) => f.endsWith('.json')) ? false : 'no saves in data/snapshots' };
let h = {}; // the per-save records are kept between tests, as the app keeps them on disk
const service = () => { return createService({ C, store: createStore(dir.pathname.replace(/^\/(\w:)/, '$1').replace(/%20/g, ' ')), keep: { user: { load: () => ({}), save() {} }, history: { load: () => h, save: (v) => (h = v) } } }); };
const all = (v) => v.brief.flow.flatMap((c) => c.items);

test('flow titles are a few words', () => {
  for (const [id, t] of Object.entries(TITLES)) assert.ok(t.length <= 30, `${id}: ${t}`);
  assert.equal(short('In the W1 Upgrade Vault, buy the cheap upgrades: Artifact Find Chance 226 to 234, Kitchen Dream-mare 265 to 273.', 40), 'Buy the cheap upgrades');
  assert.ok(short('x'.repeat(10) + ' word'.repeat(40), 40).length <= 41);
});
test('flow mixes people, bosses and systems in world order, with one master class line at most', real, () => {
  const v = service().view(), l = all(v), w = v.brief.flow.map((c) => c.w);
  assert.deepEqual(w, [...w].sort((a, b) => a - b));
  assert.deepEqual(v.brief.failed, []); assert.equal(v.brief.team.length, v.characters.length);
  for (const k of ['quest', 'ready', 'system']) assert.ok(l.some((s) => s.kind === k), k);
  assert.ok(l.filter((s) => MASTER.includes(s.board)).length <= 1);
  assert.ok(v.brief.focus.filter((f) => MASTER.includes(f.id)).length <= 1);
  assert.equal(new Set(l.map((s) => s.id)).size, l.length);
  for (const s of l) { assert.ok(s.title.length <= 45, s.title); assert.doesNotMatch(JSON.stringify(s), /NaN|undefined|\[object/, s.id); }
});
test('ticking a flow step removes it and uses up its stop', real, () => {
  const svc = service(), first = all(svc.view()).find((s) => s.kind === 'system' && s.w > 0), at = (v) => v.brief.flow.find((c) => c.w === first.w), before = at(svc.view());
  svc.patchUser({ done: { [first.id]: { t: Date.now(), title: first.title, kind: first.when } } });
  const after = at(svc.view());
  assert.ok(!after.items.some((s) => s.id === first.id));
  assert.equal(after.items.length, before.items.length - 1);
  assert.equal(after.done, before.done + 1);
});

test('flow stops at the furthest world the account has reached', () => {
  const q = (w, ...st) => ({ w, st });
  assert.equal(reached({ CurrentMap_0: 12 }, [{ i: 0 }], [q(1, 1), q(2, 0), q(3, -1)]), 2);
  assert.equal(reached({ CurrentMap_0: 105 }, [{ i: 0 }], [q(1, 1)]), 3);
  assert.equal(reached({}, [{ i: 0 }], []), 7);
});
