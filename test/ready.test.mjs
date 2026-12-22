import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { ready, gifts, giftDay, munchers, fund, skulls, vine } from '../engine/ready.mjs';
import { BOARDS, boardContext } from '../engine/boards/index.mjs';
import { loadSave } from '../engine/parse.mjs';
import { tome } from '../engine/tome.mjs';
import { ladders } from '../engine/ladders.mjs';

const C = JSON.parse(fs.readFileSync(new URL('../app/catalog.json', import.meta.url), 'utf8'));
const dir = new URL('../data/snapshots/', import.meta.url);
const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort() : [];
const real = { skip: files.length ? false : 'no saves in data/snapshots' };
const now = Date.UTC(2026, 11, 22, 12);
const fake = (s, chest = 0) => ({ s, C, o: [], num: (v, d = 0) => (Number.isFinite(+v) ? +v : d), chars: [], own: () => ({ total: chest, chest }), item: (r) => r, resetPassed: false });

test('the gift day turns at 08:00 UTC and a claimed day is not offered again', () => {
  assert.equal(giftDay(Date.UTC(2026, 11, 22, 8)) - giftDay(Date.UTC(2026, 11, 22, 7, 59)), 1);
  const day = giftDay(now), week = 7 * Math.floor((day + 4) / 7) - 4, flags = [0, 0, 0, 0, 0, 0, 0];
  const g = (f) => gifts(fake({ DailyGift: [[], [0, 0, 0, 5, week], f, [], [], [], [0, 1]] }), now);
  assert.equal(g(flags).waiting, true); assert.equal(g(flags).toDouble, 1);
  flags[day - week] = 1; assert.equal(g(flags).waiting, false);
  assert.equal(gifts(fake({}), now), null);
});
test('muncher levels are offered only when the ore in storage pays for them', () => {
  const s = { Research: Object.assign([], { 19: Array(14).fill(0), 20: Array(35).fill(0) }) };
  assert.equal(munchers(fake(s, 0)).flatMap((m) => m.rows).reduce((t, r) => t + r.buy, 0), 0);
  const m = munchers(fake(s, 1000));
  assert.equal(m.length, 7);
  for (const v of m) for (const r of v.rows) assert.ok(!r.buy || (r.open && r.real), r.n);
  assert.ok(m[0].rows[0].buy > 0);
});
test('fund purchases share one purse', () => {
  for (const t of fund(fake({ ResFund: [] }, 500))) { const by = {}; for (const b of t.buys.filter((v) => v.now)) by[b.raw] = (by[b.raw] || 0) + b.cost; for (const v of Object.values(by)) assert.ok(v <= 500); }
});
test('ready list and the new pages hold on a real and an empty save', real, () => {
  for (const s of [loadSave(fs.readFileSync(new URL(files.at(-1), dir), 'utf8')), loadSave('{"OptLacc":"[]","TimeAway":"{\\"GlobalTime\\":1798000000}","Lv0_0":"[1,1]"}')]) {
    const x = boardContext(s, C, tome(s, C), ladders(s, C), now), l = ready(x, now);
    assert.equal(new Set(l.map((v) => v.id)).size, l.length);
    for (const v of l) { assert.ok(v.title.length <= 45, v.title); assert.ok(v.icon, v.id); assert.doesNotMatch(JSON.stringify(v), /NaN|undefined|Infinity|\[object/, v.id); assert.ok(!v.board || BOARDS.some((b) => b.id === v.board), v.id); }
    skulls(x); vine(x);
  }
});
