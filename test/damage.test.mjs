import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { damageView } from '../engine/damage.mjs';
import { guess, plan } from '../engine/goal.mjs';
import { createFight, ask } from '../fight/host.mjs';
import { open, onMap, hit, talents } from '../fight/run.mjs';
import { PACKAGE } from '../tools/game-reader.mjs';
import { unwrap, decode } from '../engine/parse.mjs';

const dir = new URL('../data/snapshots/', import.meta.url);
const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort() : [];
const game = { skip: fs.existsSync(PACKAGE) && files.length ? false : 'needs the installed game and a save' };
const map = (m, hp, share, perHour, need) => ({ m, hp, share, perHour, need, live: 1, step: null });
const chars = [{ avg: 1, max: 2, talents: [], maps: [map(318, 4e26, 1, 400, 1), map(307, 3e21, 1, 500, 1), map(320, 2e28, 0.03, 10, 33), map(313, 1, 1, 5, 1)] }];

test('the page needs the game: without it there is no damage view, and a wait or an error is told', () => {
  assert.equal(damageView(null), null); assert.equal(damageView({ state: 'no-game' }), null);
  assert.deepEqual(damageView({ state: 'busy', chars: null }).chars, []);
  assert.equal(damageView({ state: 'failed', error: 'x', chars: null }).error, 'x');
});
test('maps go from easy to tough, with the deepest one at full speed and the first one that is not', () => {
  const v = damageView({ state: 'ready', chars }, [], [307]).chars[0];
  assert.deepEqual(v.maps.map((q) => q.m), [307, 318, 320]); // 313 is not a real map
  assert.equal(v.deepest.m, 318); assert.equal(v.next.m, 320); assert.equal(v.next.need, 33); assert.equal(v.maps[0].here, true);
});
test('a map never farmed uses the formula, corrected by the last measured map; a measured speed always wins', () => {
  const l = [{ c: 0, m: 307, t: 1, hours: 24, kills: 24 * 550 }];
  const g = guess(l, 0, 318, 1, Infinity, chars);
  assert.equal(g.how, 'formula'); assert.equal(Math.round(g.perHour), 440);
  assert.equal(guess(l, 0, 307, 1, Infinity, chars).how, 'measured');
  assert.equal(guess([], 0, 320, 1, Infinity, chars).need, 33); // no measured speed at all is fine
  assert.equal(guess([], 0, 320, 1), null);
});
test('faster respawn does not move the date where damage is what is missing', () => {
  const C = { mapPortals: {} }; for (let m = 300; m < 327; m++) C.mapPortals[m] = [1000, 1000];
  const low = [{ ...chars[0], maps: Array.from({ length: 27 }, (_, k) => map(300 + k, k, 0.1, 10, 9)) }];
  const p = plan({ now: [{ m: 301, left: {} }], sums: [], C, target: 302, fight: low, up: () => [{ id: 'merit', boost: { 0: 1.5 } }] });
  assert.ok(Number.isFinite(p.best)); assert.deepEqual(p.moves.filter((v) => v.id === 'merit'), []);
  assert.equal(p.sure, 'formula'); assert.equal(p.hold.short, 9);
});
test('one calculation per save, none twice, and at most one every quarter hour', async () => {
  let id = 'a', t = 1e12, runs = 0; const saved = [];
  const f = createFight({ latest: () => ({ id, stamp: 1, read: () => ({}), fallback: () => ({}) }), keep: { load: () => null, save: (v) => saved.push(v) }, file: new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1').replaceAll('%20', ' '), now: () => t, run: async () => { runs++; if (id === 'c') throw new Error('broken'); return { chars: [], lacks: [] }; } });
  await f.update(); await f.update(); assert.equal(runs, 1); assert.equal(f.view().state, 'ready'); assert.equal(saved.length, 1);
  id = 'b'; await f.update(); assert.equal(runs, 1); assert.equal(f.view().old, true);
  t += 16 * 60e3; await f.update(); assert.equal(runs, 2); assert.equal(f.view().old, false);
  id = 'c'; t += 16 * 60e3; await f.update(); await f.update(); assert.equal(runs, 3); assert.equal(f.view().state, 'failed'); assert.ok(f.view().chars);
  assert.equal(createFight({ latest: () => null, keep: { load: () => null }, file: 'nowhere' }).view().state, 'no-game');
});
test('the installed game agrees with the stats it wrote into the save', game, () => {
  const read = (f) => unwrap(fs.readFileSync(new URL(f, dir), 'utf8')), all = files.map((f) => [f, read(f)]), [, save] = all.at(-1);
  const from = (k) => all.map(([, s]) => s[k]).filter(Boolean).at(-1), o = open(PACKAGE, { save, companions: from('companions'), servervars: from('servervars') });
  // stats are written when a character is played, so only the one played last must match
  const at = Array.from({ length: o.count }, (_, c) => +save[`PTimeAway_${c}`]), c = at.indexOf(Math.max(...at)); o.who(c);
  const was = decode(save[`PVStatList_${c}`]);
  ['STR', 'AGI', 'WIS', 'LUK'].forEach((s, i) => { const r = o.call('TotalStats', s) / was[i]; assert.ok(r > 0.92 && r < 1.08, `${s} is ${r.toFixed(3)} of the saved value`); });
  const h = hit(o); assert.ok(h.avg > 0 && h.avg < h.max * 5 && Number.isFinite(h.max));
  const easy = onMap(o, 1), hard = onMap(o, 325); assert.equal(easy.share, 1); assert.ok(hard.share <= easy.share && hard.need >= 1);
  assert.ok(talents(o).every(([, g]) => g > 0)); assert.equal(hit(o).max, h.max); // trying talents leaves nothing behind
});
test('the calculation runs apart: a broken save is an error, not a crash', game, async () => {
  await assert.rejects(ask({ save: {} }), (e) => e instanceof Error && e.message.length > 0);
});
