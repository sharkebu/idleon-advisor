// The cog board: its rules, the search, the swap list, and the same layout asked of the installed game.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as K from '../app/cogs.js';
import { mine } from '../engine/mine.mjs';
import { loadSave, unwrap } from '../engine/parse.mjs';
import { open } from '../fight/run.mjs';
import { PACKAGE } from '../tools/game-reader.mjs';

const dir = new URL('../data/snapshots/', import.meta.url);
const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort() : [];
const game = { skip: fs.existsSync(PACKAGE) && files.length ? false : 'needs the installed game and a save' };
const cog = (at, o) => ({ at, n: 'Cog0A0', name: 'Cog', a: 0, b: 0, c: 0, d: 0, e: 0, f: 0, g: 0, h: '', ...o });
const man = (at, who, a, b) => cog(at, { n: 'Player_', who, a, b, c: a / 2 });
const every = Array.from({ length: 96 }, (_, i) => i);
const run = (b, o) => { let r; for (r of K.search(b, o)); return r; };
const ids = (at, spare, stay) => [...at, ...spare, ...stay].filter(Boolean).map((c) => c.id).sort((x, y) => x - y);

test('boosts reach the right squares and never wrap around the edge', () => {
  assert.deepEqual(K.reach('right', 11), []); assert.deepEqual([...K.reach('right', 0)].sort((a, b) => a - b), [1, 2, 13, 14]);
  assert.equal(K.reach('row', 30).length, 11); assert.equal(K.reach('column', 30).length, 7); assert.equal(K.reach('everything', 5).length, 95);
  const r = K.score(Object.assign(new Array(96).fill(null), { 0: cog(0, { h: 'right', e: 50, f: 100, d: 10 }), 1: man(1, 0, 100, 10), 40: cog(40, { a: 7, c: 4 }) }), [man(96, 1, 5, 3)], 2);
  assert.equal(r.build, 157); assert.equal(r.flag, 108); assert.ok(Math.abs(r.exp - 23 * 1.1) < 1e-9);
});
const small = () => ({ open: every.filter((i) => i !== 95), gem: 0, list: [man(0, 0, 1000, 50), cog(50, { h: 'adjacent', e: 100, f: 20 }), cog(51, { h: 'left', e: 40, g: 60 }), cog(60, { a: 30 }), ...[0, 1, 2, 3].map((q) => cog([2, 3, 14, 15][q], { n: `CogZA0${q}`, h: 'everything', e: 1.25, f: 20 })), man(96, 1, 500, 20), cog(110, { h: 'around', e: 80 })] });
test('the search improves the board, keeps every cog, the 2x2 block and the closed squares', () => {
  for (const goal of ['build', 'exp', 'flag', 'all']) {
    const b = K.fromSave(small()), now = K.totals(b, b.at, K.spares(b)), r = K.tidy(b, run(b, { goal, steps: 30000 }), goal), t = K.totals(b, r.at, r.spare);
    for (const k of K.GOALS[goal].length === 1 ? K.GOALS[goal] : []) assert.ok(t[k] > now[k], `${goal} went up`);
    assert.deepEqual(ids(r.at, r.spare, b.stay), ids(b.at, K.spares(b), b.stay)); assert.equal(r.at[95], null); assert.ok(!r.at.some((c) => c?.who === 1), 'the side row stays where it is');
    const z = r.at.findIndex((c) => c?.n === 'CogZA00'); assert.deepEqual([z + 1, z + 12, z + 13].map((i) => r.at[i]?.n), ['CogZA01', 'CogZA02', 'CogZA03']); assert.ok(z % 12 < 11);
    const st = K.route(b, r.at, goal); assert.deepEqual((st.at(-1)?.at || b.at).map((c) => c?.id), r.at.map((c) => c?.id), 'the swaps end at the layout shown');
  }
  const b = K.fromSave(small(), true), r = run(b, { steps: 30000 }); assert.ok(r.at.some((c) => c?.who === 1), 'the side row joins when asked');
});
test('a save without Construction has no cog board', () => assert.equal(mine({ charCount: 0 }).cogs, null));
test('the installed game adds the same layouts up to the same totals', game, () => {
  const raw = fs.readFileSync(new URL(files.at(-1), dir), 'utf8'), s = mine(loadSave(raw)).cogs; if (!s) return;
  const o = open(PACKAGE, { save: unwrap(raw) }), G = o.G; o.who(0); const desk = G.PixelHelperActor[8].behaviors.getBehavior('ActorEvents_481'), Bag = o.A['haxe.ds.StringMap']; while (desk._GenINFO.length < 120) desk._GenINFO.push(0);
  const names = Array.from(G.CogOrder), mult = o.call('WorkbenchStuff', 'ExtraConEXPmulti', 0, 0), blank = () => new Bag();
  const lay = (at, side) => { for (let i = 0; i < 228; i++) { const c = i < 96 ? at[i] : i < 108 ? side[i - 96] : null, m = blank(); if (c) for (const k of 'abcdefgh') if (c[k]) m.h[k] = c[k]; G.CogOrder[i] = c ? names[c.id] : 'Blank'; G.CogMap[i] = m; } desk._TRIGGEREDtext = 'm'; desk._customEvent_WorkbenchStuff2(); return Array.from(desk._GenINFO[12]); };
  for (const [goal, shelf] of [[null, false], ['all', false], ['build', true]]) {
    const b = K.fromSave(s, shelf), r = goal ? run(b, { goal, steps: 20000, runs: 1 }) : { at: b.at, spare: K.spares(b) }, side = [...r.spare.filter((c) => c.who != null), ...b.stay], [build, own, flag] = lay(r.at, side);
    // the game works the characters out afresh, so the model is given the same numbers before the two are compared
    const at = r.at.map((c, i) => (c?.who != null ? { ...c, a: +G.CogMap[i].h.a, c: +G.CogMap[i].h.c } : c)), t = K.score(at, [], b.gem);
    assert.ok(Math.abs(t.build / build - 1) < 1e-6 && Math.abs(t.flag / flag - 1) < 1e-6 && Math.abs(t.own * mult - own) < 1e-3 * own + 1e-6, `${goal}: ${t.build / build} ${t.flag / flag} ${t.own * mult / own}`);
  }
});
