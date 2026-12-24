import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { curve, ceiling, levelFor, keepLevel, fill, chanceFrom, dropList, killsFor, craftTree } from '../app/calc.js';
import { readBody, plain } from '../tools/game-reader.mjs';

const G = JSON.parse(fs.readFileSync(new URL('../app/game.json', import.meta.url), 'utf8'));
const C = JSON.parse(fs.readFileSync(new URL('../app/catalog.json', import.meta.url), 'utf8'));
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(b)), `${a} is not ${b}`);

test('the reader understands literals and refuses logic', () => {
  const run = (src, calls = []) => plain(readBody(src + '}', 0, (k, a) => calls.push([k, a])));
  assert.deepEqual(run('return["a b".split(" "),[1,-2.5e3,.5]]'), [['a', 'b'], [1, -2500, 0.5]]);
  assert.deepEqual(run('var e=new l,t;return e.h[5]="x",(t=new l).h.q=2,e.h.sub=t,e'), { 5: 'x', sub: { q: 2 } });
  const calls = []; run('var e;e=new l,e.h.a=1,O.addNewItem("Id",e)', calls); assert.deepEqual(calls, [['addNewItem', ['Id', { a: 1 }]]]);
  for (const bad of ['return a?1:2', 'for(;;){}', 'return b.run()', 'return this.x', 'if(1){return 2}']) assert.throws(() => run(bad), undefined, bad);
});
test('curves follow the game formula', () => {
  near(curve([50, 100, 'decay'], 100), 25); near(curve([2, 50, 'decayMulti'], 50), 2); near(curve([130, 3, 'bigBase'], 10), 160);
  near(curve([1, 5, 'intervalAdd'], 12), 3); near(curve([3, 0, 'add'], 7), 21); near(curve([1, 0, 'addDECAY'], 5e4), 5e4); near(curve([1, 0, 'addDECAY'], 2e5), 5e4 + 0.5 * 5e4);
  assert.equal(curve([50, 100, 'decay'], 0), 0); assert.equal(ceiling([50, 100, 'decay']), 50); assert.equal(levelFor([50, 100, 'decay'], 0.5), 100); assert.equal(levelFor([2, 50, 'decayMulti'], 0.9), 450);
  for (const lv of [1, 40, 300]) { const f = [50, 100, 'decay'], low = keepLevel(f, lv); assert.ok(curve(f, low) >= 0.95 * curve(f, lv) - 1e-9); assert.ok(low === 1 || curve(f, low - 1) < 0.95 * curve(f, lv)); }
});
test('texts are filled without leftovers', () => {
  assert.equal(fill('+{% Drop Rate', 12.345), '+12.3% Drop Rate'); assert.equal(fill('}x Worship Souls', 50), '1.5x Worship Souls'); assert.equal(fill('{} Base Damage', 5), '+5 Base Damage');
});
test('drop rule: tables count Drop Rate once, gems use the 0.2 power', () => {
  const tables = { DropTable9: [['b', 0.5, 1, '']] }, d = [['a', 0.01, 1, ''], ['DropTable9', 0.02, 1, ''], ['PremiumGem', 0.001, 1, '']];
  near(chanceFrom(d, tables, 'a', 10).per, 0.1); near(chanceFrom(d, tables, 'b', 10).per, 0.1); near(chanceFrom(d, tables, 'PremiumGem', 32).per, 0.002);
  assert.equal(killsFor(0.5, 0.5), 1); assert.equal(killsFor(0.01, 0.9), 230); assert.equal(killsFor(0, 0.9), Infinity);
});
test('craft tree uses what you hold once and never loops', () => {
  const g = { k: { item: { x: { craft: { of: [['y', 2], ['z', 3]] } }, y: { craft: { of: [['z', 5]] } }, z: {} } } }, r = craftTree(g, 'x', 1, { y: 1, z: 4 });
  assert.deepEqual(r.base.find((b) => b.id === 'z'), { id: 'z', need: 8, have: 4, miss: 4 });
  for (const [id, v] of Object.entries(G.k.item)) if (v.craft) { const t = craftTree(G, id, 1); assert.ok(t.base.length); assert.ok(t.base.every((b) => b.miss > 0 && Number.isFinite(b.need)), id); }
});
test('our database agrees with the data the advisor already uses', () => {
  const same = (l) => { const bad = l.filter(([, a, b]) => b != null && String(a).toLowerCase().replace(/[^a-z0-9]/g, '') !== String(b).toLowerCase().replace(/[^a-z0-9]/g, '')); assert.deepEqual(bad.slice(0, 3), []); };
  same(Object.entries(C.mobNames).map(([k, n]) => [k, n, G.k.monster[k]?.n])); same(C.artifacts.map((v, i) => [i, v.name, G.k.artifact[i]?.n])); same(C.vault.map((v, i) => [i, `${v.name}${v.max}`, G.k.vault[i] && `${G.k.vault[i].n}${G.k.vault[i].max}`]));
  C.bubbles.forEach((l, c) => l.forEach((b, i) => { const f = G.k.bubble[`${c}_${i}`].f; assert.deepEqual([f[0], f[1], f[2]], [b.x1, b.x2, b.func]); }));
});
test('no entry has broken text, and every link in it leads somewhere or is a plain name', () => {
  for (const [k, l] of Object.entries(G.k)) for (const [id, v] of Object.entries(l)) { assert.ok(v.n && v.n.length < 90, `${k} ${id}`); assert.doesNotMatch(JSON.stringify([v.n, v.d]), /undefined|DONTFILL|\[object|NaN|[\u3040-\u9fff]|_/, `${k} ${id}`); }
  for (const c of Object.values(G.k.class)) { assert.ok(c.tabs.length >= 1); for (const t of c.tabs) assert.ok(t.l.length >= 5 && t.l.length <= 15, `${c.n} ${t.n}`); }
  assert.ok(dropList(G, 'Grasslands1')[0].per > 0);
});
