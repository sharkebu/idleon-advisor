import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { path, samples, speed, guess, walk, plan, review, goalView, road, TEAM_DOOR } from '../engine/goal.mjs';
import { SPAWNS, setup, respawnBonus, upgrades, lessons } from '../engine/speed.mjs';
import { loadSave } from '../engine/parse.mjs';

const C = JSON.parse(fs.readFileSync(new URL('../app/catalog.json', import.meta.url), 'utf8'));
const dir = new URL('../data/snapshots/', import.meta.url);
const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort().slice(-8) : [];
const real = { skip: files.length > 1 ? false : 'needs two saves in data/snapshots' };
const H = 36e5, req = (m, d) => C.mapPortals[m][d];
const at = (m, hours, left) => ({ m, at: hours * H, left });

test('the road to a map lists its doors in order and never loops', () => {
  assert.deepEqual(path(319).map((e) => [e.m, e.d]), [[300, 1], [301, 0], [302, 0], [303, 1], [304, 0], [305, 0], [315, 0], [316, 0], [317, 1], [318, 0]]);
  assert.deepEqual(path(310).slice(-2).map((e) => [e.m, e.d]), [[303, 0], [307, 0]]);
  assert.deepEqual(path(300), []);
});
test('speed counts claimed hours only and ignores shared or empty stretches', () => {
  const sums = [
    { time: 1, road: [at(307, 0, { 307: [250e6] }), at(307, 0, { 307: [250e6] }), at(307, 0, { 307: [250e6], 317: [900e6] })] },
    { time: 2, road: [at(307, 24, { 307: [240e6] }), at(307, 24, { 307: [250e6] }), at(307, 24, { 307: [240e6], 317: [880e6] })] },
  ], l = samples(sums);
  assert.equal(l.length, 1); assert.equal(l[0].c, 0);
  assert.equal(Math.round(speed(l, 0, 307).perHour * 24), 10e6);
  assert.equal(speed(l, 1, 307), null); assert.equal(guess(l, 1, 307, 3), null);
  assert.equal(guess(l, 0, 319, 3).how, 'open');
});
test('a new map is scaled by its mobs, and open when nobody has beaten a mob that tough', () => {
  const s = (c, m, kills) => ({ c, m, t: 1, hours: 24, kills });
  const l = [s(0, 307, 2400), s(1, 318, 10)], g = guess(l, 0, 318, 2);
  assert.equal(g.how, 'compared'); assert.equal(Math.round(g.perHour * 24), 2400 * SPAWNS[318] / SPAWNS[307]);
  assert.equal(guess(l, 0, 319, 2).how, 'open'); assert.equal(guess(l, 1, 307, 2).how, 'compared');
});
test('the respawn chip goes from a character that is not fighting to the one that sets the date', () => {
  const lab = (a, b, c) => [[], a, b, c];
  const s = { charCount: 3, Lab: lab([5, 5, 4, 9, 1, 2, 3], [10, 7, 1, 2, 3, 4, 9], [5, 11, 4, 9, 1, 2, 3]), AFKtarget_0: 'w7a7', AFKtarget_1: 'Ore3', AFKtarget_2: 'w7a7', TaskZZ2: [0, 0, 0, 0, 0, 0, [0, 8]], TaskZZ4: [0, 0, 0, 0, 0, 0, 0, 1] };
  s.Lab[15] = [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1];
  const u = upgrades(s, [0, 2], 0), chip = u.filter((v) => v.chip);
  assert.equal(chip.length, 1); assert.deepEqual([chip[0].chip.to, chip[0].chip.from], [0, 1]);
  assert.deepEqual(chip[0].chip.put.map((v) => v.i), [10, 7]); assert.deepEqual(chip[0].chip.out, ['Conductive Nanochip', 'Conductive Nanochip']);
  assert.equal(chip[0].boost[0], 1 + 6.5 / (100 + respawnBonus(s, 0)));
  const m = u.find((v) => v.merit); assert.equal(m.cost, 1); assert.equal(m.merit.to, 9);
  s.AFKtarget_1 = 'w7a7'; assert.equal(upgrades(s, [0, 2], 0).filter((v) => v.chip).length, 0);
});
test('past changes are only summed up after three of a kind', () => {
  const r = (k, afk, mk) => ({ c: 0, m: 307, t: k, hours: 24, kills: 100 + k, set: { afk, resp: 0, mk } });
  assert.deepEqual(lessons([r(1, 0, 0), r(2, 20, 0), r(3, 40, 0)]), []);
  const l = lessons([r(1, 0, 0), r(2, 0, 0), r(3, 0, 0), r(4, 0, 0)]); assert.equal(l[0].kind, 'none'); assert.equal(l[0].times, 3);
  assert.deepEqual(setup({ EquipOrder_0: [['Blank', 'x', 'x', 'EquipmentPendant30']], Lab: [[], [7, 10]] }, 0), { afk: 40, resp: 30, mk: 0 });
});
test('a team door waits for its last needed character', () => {
  assert.equal(TEAM_DOOR[320], 5);
  const now = [1, 2, 3, 4, 5, 6].map((d) => ({ m: 320, left: { 320: [d * 24] } })), rate = () => ({ perHour: 1 }), doors = [{ m: 320, d: 0, to: 321 }];
  const w = walk({ now, doors, rate, req, going: new Set([0, 1, 2, 3, 4, 5]) });
  assert.equal(w.arrive[0], 5); assert.equal(w.arrive[5], 6);
  assert.equal(walk({ now, doors, rate, req, going: new Set([0, 1, 2, 3]) }).arrive[0], Infinity);
  // four others cleared it before: only one more is needed
  const done = now.map((p, c) => (c > 0 && c < 5 ? { m: 320, left: { 320: [-1] } } : p));
  assert.equal(walk({ now: done, doors, rate, req, going: new Set([0]) }).arrive[0], 1);
});
test('the plan sends who is needed and every move brings the date closer', () => {
  const open = Object.fromEntries(path(318).map((e) => [e.m, C.mapPortals[e.m].map(() => -1)]));
  const p = (m, h, v) => at(m, h, { ...open, 318: [v] });
  const sums = [{ time: 1, road: [p(318, 0, 60e6), p(318, 0, 60e6)] }, { time: 2, road: [p(318, 24, 50e6), p(318, 24, 40e6)] }];
  const now = [p(318, 24, 50e6), p(216, 24, 40e6)], v = plan({ now, sums, C, target: 319 });
  assert.equal(Math.round(v.now), 5); assert.equal(Math.round(v.best), 2); assert.deepEqual(v.team, [1]);
  assert.equal(v.moves[0].id, 'send');
  for (const m of v.moves) assert.ok(m.after < m.before, m.id);
});
test('every goal holds on real saves', real, () => {
  let s; const sums = files.map((f) => { s = loadSave(fs.readFileSync(new URL(f, dir), 'utf8')); return { time: s.time, road: road(s) }; });
  const v = goalView(s, C, sums, null); assert.ok(v.options.length);
  for (const o of v.options) {
    const g = goalView(s, C, sums, o.m); assert.equal(g.target, o.m);
    assert.ok(g.best <= g.now, o.name); assert.doesNotMatch(JSON.stringify(g), /NaN|undefined/);
    for (const m of g.moves) assert.ok(m.after < m.before, `${o.name} ${m.id}`);
    if (Number.isFinite(g.best)) assert.ok(g.team.length > 0 && g.hold, o.name);
  }
  const r = review(sums); if (r.typical != null) assert.ok(r.typical < 0.5, String(r.typical));
});
test('a single save gives no date and sends nobody', () => {
  const now = [at(307, 0, { 307: [250e6] })], v = plan({ now, sums: [{ time: 1, road: now }], C, target: 310 });
  assert.equal(v.best, Infinity); assert.deepEqual(v.team, []); assert.deepEqual(v.moves, []); assert.equal(v.first, null);
  assert.ok(v.stops.every((s) => !s.walkers?.length));
});
test('no World 7 yet means no planner', () => { assert.equal(goalView({ charCount: 1, KLA_0: [[1]], CurrentMap_0: 5, opt: [] }, C, [], null), null); });
