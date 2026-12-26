// Random events, the event shop, the Hat Rack, Apocalypse counts and the weekly boss route.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { eventAt, events, eventShopNow, hatRack, apocalypse } from '../engine/boards/live.mjs';
import { solve, weekOf } from '../engine/boards/w2.mjs';
import D from '../engine/live-data.mjs';

const C = JSON.parse(fs.readFileSync('app/catalog.json', 'utf8'));
const num = (v, d = 0) => (Number.isFinite(Number(v)) && v != null ? Number(v) : d), list = (v) => (Array.isArray(v) ? v : []);
const save = (s = {}, chars = []) => ({ s, C, o: s.opt || [], num, list, chars, own: () => ({ total: 0 }), item: (r) => r });

test('random events fall on the hours and maps the game used in December 2026', () => {
  const seen = [['2026-12-26T00', 'Mega Grumblo', 31], ['2026-12-27T02', 'Mega Grumblo', 59], ['2026-12-27T08', 'Glacial Guild', 104], ['2026-12-27T15', 'Glacial Guild'], ['2026-12-27T17', 'Angry Frogs'], ['2026-12-28T02', 'Meteorite'], ['2026-12-29T22', 'Snake Swarm']];
  for (const [at, name, map] of seen) { const e = eventAt(Date.parse(`${at}:00:00Z`) / 3600e3); assert.equal(e?.name, name, at); if (map) assert.equal(e.map, map, at); }
  assert.equal(events(save(), Date.parse('2026-12-26T00:10:00Z'), 97).length, 20, 'and on no other hour in between');
});

test('a shift from the server replaces the known one', () => {
  const now = Date.parse('2026-12-26T00:10:00Z'), a = events(save(), now), b = events(save({ servervars: { RandEvntHr: 6664 } }), now);
  assert.notDeepEqual(a.map((e) => e.at), b.map((e) => e.at));
});

test('the event shop opens shelf by shelf', () => {
  const opt = []; opt[310] = 100; opt[311] = '';
  const none = eventShopNow(save({ opt })); assert.deepEqual(none.shelves.map((s) => s.open), [true, false, false]);
  opt[311] = D.rotation.slice(0, 4).map((i) => C.letters[i]).join('');
  const one = eventShopNow(save({ opt })); assert.deepEqual(one.shelves.map((s) => s.open), [true, true, false]); assert.equal(one.owned, 4);
});

test('each hat lifts the rack by one percent', () => {
  const ids = Object.keys(D.hats).slice(0, 5), h = hatRack(save({ Spelunk: Object.assign([], { 46: ids }) }));
  assert.equal(h.multi, 1.05); assert.equal(h.miss.length, Object.keys(D.hats).length - 5);
});

test('Apocalypse counts only the kills of the character itself', () => {
  const [m] = D.fights.find(([k]) => list(C.mapPortals?.[k]).length), req = num(C.mapPortals[m][0]), row = []; row[m] = [req - 2e6];
  const l = apocalypse(save({ KLA_0: row, KLA_1: row }, [{ i: 0, name: 'A', cls: 'Blood Berserker' }, { i: 1, name: 'B', cls: 'Shaman' }]));
  assert.equal(l.length, 1); assert.deepEqual(l[0].tiers.map((t) => t.done), [1, 1, 0, 0]);
});

test('the weekly route can be played back and a wider search is never worse', () => {
  const time = Date.parse('2026-12-26T00:10:00Z') / 1000, chars = Array.from({ length: 10 }, (_, i) => ({ i, name: `C${i}`, lv: () => 200 })), x = { ...save({ time, TimeAway: { GlobalTime: time } }, chars) };
  let played = 0;
  for (let k = 0; k < 4; k++) {
    const w = weekOf(x, k); if (!w) continue; played++;
    const pows = chars.map((_, i) => 0.55 + 0.03 * i), small = solve(x, w, pows, 'skulls', { keep: 60 }), wide = solve(x, w, pows, 'skulls');
    assert.ok(wide.skull >= small.skull, w.name);
    assert.equal(solve(x, w, pows, 'skulls', { route: wide.steps.map((s) => s.op) }).skull, wide.skull, w.name);
  }
  assert.ok(played > 0, 'a weekly boss was found');
});
