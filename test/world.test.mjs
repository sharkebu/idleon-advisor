import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { entity, lexicon, sources, holdersOf, node } from '../engine/world.mjs';
import { BOARDS, boardContext } from '../engine/boards/index.mjs';
import { loadSave } from '../engine/parse.mjs';
import { tome } from '../engine/tome.mjs';
import { ladders } from '../engine/ladders.mjs';

const C = JSON.parse(fs.readFileSync(new URL('../app/catalog.json', import.meta.url), 'utf8'));
const dir = new URL('../data/snapshots/', import.meta.url);
const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort() : [];
const real = { skip: files.length ? false : 'no saves in data/snapshots' };
const bad = /NaN|undefined|Infinity|\[object/;

test('lookups ignore object prototype names', () => {
  for (const k of ['constructor', '__proto__', 'toString', 'item:constructor']) { assert.equal(entity(k, null, C), null); assert.equal(node(k), null); }
});
test('the linkifier never turns pets, fishing pools or ore nodes into chips', () => {
  const l = lexicon([]);
  for (const [name, [id]] of Object.entries(l)) if (id.startsWith('monster:')) assert.ok(!['pet', 'fish', 'ore', 'tree', 'bug', 'critter'].includes(node(id).c), name);
  for (const w of ['Power', 'Speed', 'Kraken', 'Whale', 'Void']) assert.ok(!l[w] || !l[w][0].startsWith('monster:'), w);
});
test('golden food has a farm source and descriptions are readable', () => {
  assert.ok(sources('FoodG8').some((s) => s.how === 'afk'));
  assert.doesNotMatch(node('item:StampA4').d, /[,{}[\]]/);
});
test('every board builds and summarises on a real and an empty save', real, () => {
  const s = loadSave(fs.readFileSync(new URL(files.at(-1), dir), 'utf8')), t = tome(s, C), l = ladders(s, C);
  const x = boardContext(s, C, t, l, Date.now());
  const e = { opt: [], names: [], charCount: 0, time: 0 }, xe = boardContext(e, C, { rows: C.tome.map((b, i) => ({ i, q: 0, points: 0, left: 0, max: 0 })) }, [], 0);
  assert.equal(new Set(BOARDS.map((b) => b.id)).size, BOARDS.length);
  for (const b of BOARDS) {
    const r = b.build(x); assert.ok(r.blocks.length > 0, b.id);
    assert.doesNotMatch(JSON.stringify([r, b.summary?.(x)]), bad, b.id);
    assert.doesNotThrow(() => { b.build(xe); b.summary?.(xe); }, b.id);
  }
  assert.ok(holdersOf(s, 'FoodG2').length > 0);
});
