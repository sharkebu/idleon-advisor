// What an upgrade really costs: the discounts read from a save, and every price compared with the installed game's own function.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadSave, unwrap } from '../engine/parse.mjs';
import { tome } from '../engine/tome.mjs';
import { ladders } from '../engine/ladders.mjs';
import { boardContext } from '../engine/boards/index.mjs';
import { spree, treeCut, compassPrice, summonCut, madeSushi } from '../engine/cuts.mjs';
import { stampMath, stampRows, cheapStamps } from '../engine/boards/w1.mjs';
import { sushiShop, jellyShop, mineShop } from '../engine/boards/w7a.mjs';
import { boostCost, unlockCost, spreePlan } from '../engine/boards/w7b.mjs';
import { open } from '../fight/run.mjs';
import { PACKAGE } from '../tools/game-reader.mjs';

const C = JSON.parse(fs.readFileSync(new URL('../app/catalog.json', import.meta.url), 'utf8')), dir = new URL('../data/snapshots/', import.meta.url);
const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort() : [];
const game = { skip: fs.existsSync(PACKAGE) && files.length ? false : 'needs the installed game and a save' };
const acc = (s = {}, o = {}, more = {}) => ({ s, o, chars: [], ...more });

test('the daily sale counts what was bought today, and starts again after the daily reset', () => {
  const s = { Spelunk: { 18: { 23: 4 } } };
  assert.equal(spree(acc(s, { 480: 10 })).left, 22); assert.equal(spree(acc(s, { 480: 10 }, { resetPassed: true })).left, 32); assert.equal(spree(acc()).left, 0);
});
test('discounts divide the price, and an empty account pays the list price', () => {
  assert.equal(treeCut(acc()), 1); assert.equal(summonCut(acc()), 1); assert.equal(compassPrice(acc(), 1, 100, 0, false), 100);
  assert.equal(treeCut(acc({}, { 499: 100 })), 0.5);
  assert.equal(madeSushi(acc({ Sushi: { 5: [0, 2, 0, -1, -1] } })), 3);
  assert.equal(summonCut(acc({ Sushi: { 5: Array(12).fill(0) } })), 0.7);
});
test('prices agree with the installed game', game, () => {
  const raw = fs.readFileSync(new URL(files.at(-1), dir), 'utf8'), o = open(PACKAGE, { save: unwrap(raw) }), G = o.G, s = loadSave(raw), x = boardContext(s, C, tome(s, C), ladders(s, C), Date.now()); o.who(0);
  const near = (a, b, t, why) => assert.ok(Math.abs(a / b - 1) < t, `${why}: ours ${a}, game ${b}`);
  for (let i = 0; i < 25; i++) { near(unlockCost(i), o.call('MenagerieStuff', 'Cost', 1, i), 1e-9, 'unlock ' + i); near(boostCost(i, x.num(s.Menagerie?.[3]?.[i])), o.call('MenagerieStuff', 'Cost', 2, i), 1e-9, 'boost ' + i); }
  const m = stampMath(x);
  for (const r of stampRows(x)) if (r.lv > 0 && r.known) { const was = G.StampLevelMAX[r.g][r.i]; G.StampLevelMAX[r.g][r.i] = r.lv + 99; near(m.coins(r, r.lv), o.call('StampCostss', r.g, r.i)[1], 1e-6, r.name); G.StampLevelMAX[r.g][r.i] = was; }
  const order = (l, f) => l.forEach((r, p) => { if (r.cur > 0 && r.cur < r.max && r.cost != null) near(r.cost, o.call(f, 'UpgCost', p, 0), 0.03, `${f} ${r.name}`); });
  order(sushiShop(x), 'SushiStuff'); order(jellyShop(x), 'JellyOperation'); order(mineShop(x), 'Minehead');
});
test('a plan never spends more than there is', game, () => {
  const s = loadSave(fs.readFileSync(new URL(files.at(-1), dir), 'utf8')), x = boardContext(s, C, tome(s, C), ladders(s, C), Date.now()), p = spreePlan(x);
  assert.ok(p.used <= p.left); assert.equal(p.list.reduce((t, q) => t + q.to - q.from, 0), p.used);
  const by = {}; for (const r of cheapStamps(x)) { assert.ok(r.to > r.lv); by[r.mat] = (by[r.mat] || 0) + r.spent; assert.ok(by[r.mat] <= r.have * 0.25 + 1, r.name); }
});
