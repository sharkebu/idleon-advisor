// The Research shapes and the world maps: the rules, the places found, and both compared with the installed game.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as R from '../app/grid.js';
import { mine } from '../engine/mine.mjs';
import { atlas } from '../engine/atlas.mjs';
import { WORLD, node, spot, entity } from '../engine/world.mjs';
import { loadSave, unwrap } from '../engine/parse.mjs';
import { open } from '../fight/run.mjs';
import { PACKAGE } from '../tools/game-reader.mjs';

const C = JSON.parse(fs.readFileSync(new URL('../app/catalog.json', import.meta.url), 'utf8')), dir = new URL('../data/snapshots/', import.meta.url);
const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort() : [];
const game = { skip: fs.existsSync(PACKAGE) && files.length ? false : 'needs the installed game and a save' };
const sq = (l) => Object.fromEntries(l.map((i) => [i, { n: `S${i}`, base: 10, lv: 1, boost: true }]));

test('a shape covers squares by the four points inside each of them', () => {
  assert.deepEqual(R.covers(2, 15 + 30 * 5, 24 + 30 * 5), [105]); assert.deepEqual(R.covers(2, 15 + 30 * 5 + 15, 24 + 30 * 5 + 15).length, 4);
  assert.ok(R.covers(4, 15, 24).length >= 12); assert.deepEqual(R.covers(2, 15 + 30 * 19 + 20, 30).every((i) => i % 20 === 19), true, 'nothing wraps to the next row');
});
test('the finder covers what was asked for and stays inside the grid', () => {
  const d = { own: 3, turn: false, sq: sq([109, 110, 129, 130, 60]), glass: [], kal: [], insight: [], levels: 0, found: 0 }, l = R.plan(d, { exp: false, squares: [109, 110, 129, 130] }), on = R.owners(d, l);
  for (const i of [109, 110, 129, 130]) assert.ok(on[i] >= 15, `square ${i} is covered`); assert.equal(l.length, 3); assert.equal(l[0].s, 2, 'the strongest shape goes first');
  for (const p of l) assert.ok(p.x >= 10 && p.y >= 20 && p.x <= 616 - R.SHAPES[p.s].w && p.y <= 375 - R.SHAPES[p.s].h && p.r === 0);
  assert.deepEqual(R.plan({ ...d, sq: { 110: { base: 10, lv: 0, boost: true } } }, { exp: true, squares: [110] }), [], 'a square without a level is not worth a shape');
});
test('every map on a world picture has a name, a world and doors that lead somewhere', () => {
  const a = atlas(null, C); assert.ok(a.maps.length > 140);
  for (const v of a.maps) { assert.ok(v.name && v.w >= 1 && v.w <= 7 && v.x > 0 && v.x < a.w && v.y > 0 && v.y < a.h, `${v.m}`); assert.equal(node('map:' + v.m).w, v.w); for (const d of v.doors) assert.ok(WORLD.mapNames[d.to]); }
  for (let w = 1; w < 8; w++) assert.ok(a.maps.filter((v) => v.w === w).length >= 16);
  assert.deepEqual(entity('map:320', null, C).spot, spot(320)); assert.equal(spot(4), null, 'maps the game hides have no place');
});
test('shapes and positions agree with the installed game', game, () => {
  const raw = fs.readFileSync(new URL(files.at(-1), dir), 'utf8'), o = open(PACKAGE, { save: unwrap(raw) }), G = o.G, L = G.CustomLists.h; o.who(0);
  for (const v of atlas(null, C).maps) { const p = L.MapDetails[v.m][2]; assert.deepEqual([v.x, v.y], [+p[0] - 59, +p[1] - 15]); }
  R.SHAPES.forEach((s, i) => { assert.equal(L.Research[0][i], s.pts.map((p) => p.join()).join(';')); assert.equal(L.Research[1][i], `${s.w},${s.h}`); assert.equal(+L.Research[5][i], s.pct); });
  const d = mine(loadSave(raw), C).grid; if (!d?.own || !d.glass.length) return; const tot = () => o.call('ResearchStuff', 'ResearchEXPrateTOT', 0, 0), lay = (l) => { for (let i = 0; i < 240; i++) G.Research[1][i] = -1; for (const p of l) for (const q of R.covers(p.s, p.x, p.y, p.r)) if (G.Research[1][q] === -1) G.Research[1][q] = p.s; return tot(); };
  const now = d.pos.slice(0, d.own).map(([x, y, r], s) => ({ s, x, y, r })), best = R.plan(d, { exp: true, squares: [] }), a = lay(now), b = lay(best), said = R.expRate(d, R.owners(d, best)) / R.expRate(d, R.owners(d, now));
  assert.ok(b >= a * 0.999, 'never worse than now'); assert.ok(Math.abs(b / a - said) < 0.03, `said ${said}, game ${b / a}`);
});
