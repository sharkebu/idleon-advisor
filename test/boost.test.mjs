// Where a stat comes from, what raises it, and the best Jelly layout.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { boostView, sources } from '../engine/boost.mjs';
import { mine } from '../engine/mine.mjs';
import { STATS, parts, clear, levers } from '../fight/boost.mjs';
import { open } from '../fight/run.mjs';
import { PACKAGE } from '../tools/game-reader.mjs';
import { unwrap } from '../engine/parse.mjs';
import { SHAPE, W, board, fromSave, covers, openSlots, rate, search, bossHp } from '../app/jelly.js';

const dir = new URL('../data/snapshots/', import.meta.url);
const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort() : [];
const game = { skip: fs.existsSync(PACKAGE) && files.length ? false : 'needs the installed game and a save' };

const stat = (ups) => ({ total: 100, parts: [['CardBonusREAL|10', 5, 0.1], ['CardBonusREAL|11', 5, 0.1], ['Odd|1', 1, 0.2], ['Down|1', 1, -0.1]], none: [], drift: 0, ups });
test('the stat view names every source, keeps one card a place, and is absent without the game', () => {
  assert.equal(boostView(null), null); assert.equal(boostView({ state: 'no-game' }), null);
  assert.deepEqual(boostView({ state: 'busy', chars: null }).chars, []);
  const card = (n, gain) => ({ fam: 'card', n, off: 'x', gain }), v = boostView({ state: 'ready', chars: [{ i: 0, drop: stat([card('a', 0.03), card('b', 0.02), { fam: 'unknown', n: 1, gain: 1 }]) }], account: { drop: { ups: [{ fam: 'legend', n: 1, from: 2, to: 3, max: 5, gain: 0.1 }, { fam: 'stamp', n: '0_37', from: 1, to: 11, gain: 0.1 }] } }, jelly: null });
  assert.deepEqual(v.chars[0].drop.ups.map((u) => u.n), ['a']); assert.equal(v.shared.drop[0].name, 'Greatest Drop Party Ever'); assert.deepEqual(v.shared.drop[1].wiki, ['stamp', 'StampA38']);
  const s = sources(v.chars.length && stat([]).parts); assert.equal(s[0].name, 'Cards'); assert.ok(Math.abs(s[0].share - 0.19) < 1e-9); assert.equal(s.at(-1).rest, true);
});

const up = (o = {}) => Object.assign(new Array(45).fill(0), { 0: 1, 1: 1, 2: 1, 3: 1 }, o);
const jelly = (o = {}) => ({ op: 19, blocks: [15, 24, 28, 27], cells: new Array(180).fill(-1), lv: [30, 33, 27, 24], up: up({ 14: 1, 28: 1, 36: 1 }), ...o });
test('jelly: cells stay on open slots, never overlap and never wrap around the edge', () => {
  assert.equal(covers(1, 17), null); assert.equal(covers(3, 0), null); assert.deepEqual(covers(2, 5), [5, 23, 41]);
  assert.equal(openSlots([], 0).size, 4); assert.equal(openSlots([], 5).size, 8);
  const b = board(jelly()); let r; for (r of search(b, [], { steps: 6000 })); const all = r.units.flatMap((u) => covers(u.t, u.at));
  assert.equal(new Set(all).size, all.length); assert.ok(all.every((k) => b.open.has(k))); assert.ok(r.units.every((u) => SHAPE[u.t])); assert.equal(r.part, 1);
});
test('jelly: passives and neighbours count the way the game counts them', () => {
  const b = board(jelly({ up: up(), op: 0 })), one = rate(b, [{ t: 0, at: 77 }]);
  // one Amoeba: 5 damage, +30% from its level, +10% of its own passive, every 217.5 ticks at 39 a second
  assert.ok(Math.abs(one.dps - 5 * 1.3 * 1.1 * 39 / 217.5) < 1e-9); assert.equal(one.time, 30); assert.ok(Math.abs(one.dmg - one.dps * 30) < 1e-9);
  const near = rate(b, [{ t: 3, at: 77 }, { t: 0, at: 79 }]), far = rate(b, [{ t: 3, at: 77 }, { t: 0, at: 81 }]); assert.ok(near.dps > far.dps);
  assert.equal(W, 18); assert.equal(bossHp(0), 100); assert.ok(bossHp(20) > bossHp(19));
});
test('jelly: the search beats a plain filling and never returns something worse than the start', () => {
  const b = board(jelly()), plain = [...b.open].map((at) => ({ t: 0, at })), p = rate(b, plain); let r;
  for (r of search(b, plain, { steps: 8000 })); assert.ok(rate(b, r.units).dmg > p.dmg * 1.1);
  for (r of search(b, r.units, { steps: 1000, goal: 'hits' })); assert.ok(rate(b, r.units).hits >= p.hits);
  assert.equal(mine({ charCount: 0 }).jelly, null);
});
test('the installed game: a stat is taken apart and every level it tried is back in place', game, () => {
  const o = open(PACKAGE, { save: unwrap(fs.readFileSync(new URL(files.at(-1), dir), 'utf8')) }), S = STATS.drop; o.who(0);
  o.fresh(); const first = S.ask(o); clear(o); assert.ok(Math.abs(S.ask(o) / first - 1) < 1e-9, 'clearing what the game remembers does not move the stat');
  const p = parts(o, S); assert.ok(p.base > 1 && p.list.length > 10); assert.ok(Math.abs(p.base / first - 1) < 1e-9);
  const l = levers(o, [...p.list.map((x) => x[0]), ...p.none]); assert.ok(l.length > 10); assert.equal(new Set(l.map((v) => `${v.fam}:${v.n}`)).size, l.length);
  const j = o.G.Research; if (j?.[14]?.length === 180) { const b = board({ op: +j[7][9], blocks: Array.from(j[18]).map(Number), cells: [], lv: Array.from(j[16]).map(Number), up: Array.from(j[17]).map(Number) }); for (let i = 0; i < 180; i++) assert.equal(b.open.has(i), !!+o.call('JellyOperation', 'SlotUnlocked', i, 0), `slot ${i}`); assert.ok(Math.abs(bossHp(b.op) / +o.call('JellyOperation', 'BossHP', b.op, 0) - 1) < 1e-9); }
});
test('every module the pages import is part of the web build', () => {
  const list = fs.readFileSync(new URL('../tools/build-web.mjs', import.meta.url), 'utf8'), app = new URL('../app/', import.meta.url);
  for (const f of ['app.js', 'library.js', 'bench.js', 'jelly.js', 'cogs.js', 'grid.js', 'atlas.js', 'scene.js', 'guide.js', 'blocks.js', 'calc.js']) for (const [, m] of fs.readFileSync(new URL(f, app), 'utf8').matchAll(/from '\.\/([\w-]+\.js)'/g)) assert.ok(list.includes(`'${m}'`), `${m} is missing from the web build`);
});
