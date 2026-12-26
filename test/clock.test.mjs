// The clock, the round and the bags page: what is ready now and when the next thing is.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createService } from '../engine/service.mjs';
import { loadSave } from '../engine/parse.mjs';
import { boardContext } from '../engine/boards/index.mjs';
import { clock, pace } from '../engine/clock.mjs';
import { round } from '../engine/round.mjs';
import { pouches, missing } from '../engine/boards/bags.mjs';
import BAGS from '../engine/bags.json' with { type: 'json' };
import { young } from './help/young.mjs';

const C = JSON.parse(fs.readFileSync(new URL('../app/catalog.json', import.meta.url)));
const D = new URL('../data/snapshots/', import.meta.url), files = fs.existsSync(D) ? fs.readdirSync(D).filter((f) => f.endsWith('.json')).sort() : [];
const real = { skip: files.length ? false : 'no save on this machine' }, H = 36e5;
const read = (f) => { const s = loadSave(fs.readFileSync(new URL(f, D), 'utf8')); return boardContext(s, C, { rows: [] }, [], s.time); };
const service = (json, t) => createService({ C, now: t ? () => t : undefined, store: { ids: () => ['a'], read: () => json, stamp: () => 1, add() {} }, keep: { user: { load: () => ({}), save() {} }, history: { load: () => ({}), save() {} } } });

test('clock: a timer waits, then is ready, and a daily one starts over', real, () => {
  const x = read(files.at(-1)), t = x.s.time, a = clock(x, t), b = clock(x, t + 60 * H);
  const trap = a.next.find((v) => v.id.startsWith('traps:')); assert.ok(trap);
  assert.ok(clock(x, trap.at + 1).ready.some((v) => v.id === trap.id));
  const r = a.next.find((v) => v.id === 'reset'); assert.ok(r.at > t && r.at <= t + 24 * H);
  const later = b.next.find((v) => v.id === 'reset'); assert.equal((later.at - r.at) % (24 * H), 0); assert.ok(later.at > t + 60 * H);
  assert.ok(b.ready.some((v) => v.id === 'reset:done'));
  for (const v of [...a.ready, ...a.next, ...b.ready, ...b.next]) { assert.ok(v.name && v.act && v.board && Number.isFinite(v.at)); assert.doesNotMatch(v.name + v.act, /NaN|undefined|Infinity/); }
});

test('clock: a pace needs two saves of the same level, and only bars that keep their pace get a time', real, () => {
  const now = { s: { time: 20 * H, Dream: [500, 0, 5] } }, was = (v, lv) => ({ s: { time: 10 * H, Dream: [v, 0, lv] } }), bar = { id: 'equinox', cur: 500, goal: 900, lv: 5 };
  assert.equal(pace(bar, now, [was(400, 5)]).per, 100 / (10 * H));
  assert.equal(pace(bar, now, [was(400, 4)]), null); assert.equal(pace(bar, now, []), null);
  const l = files.slice(-3).map(read).reverse(), c = clock(l[0], l[0].s.time, l.slice(1));
  assert.ok(!c.next.some((v) => /^(salt|layer|grotto)/.test(v.id)));
});

test('round: reached worlds only, each job once', () => {
  const s = (title, state = 'ready') => ({ title, state, text: '' }), page = (id, world, ...items) => ({ id, world, name: id, icon: '', blocks: [{ type: 'steps', items }] });
  const x = { s: { CurrentMap_0: 60 }, C, chars: [{ i: 0, name: 'a', lv: () => 40 }], list: (v) => v || [], num: (v, d = 0) => (Number.isFinite(+v) ? +v : d), o: [], w: { WORLD: { nodes: {} }, incoming: () => [], outgoing: () => [], node: () => null } };
  const r = round(x, [page('a', 1, s('Spend 5 points'), s('Later', 'open')), page('b', 9, s('Spend 12 points')), page('c', 7, s('Not yet'))]);
  assert.deepEqual(r.map((c) => [c.w, c.jobs.length]), [[1, 1]]);
});

test('round: built in parts it is the same round', real, async () => {
  const json = fs.readFileSync(new URL(files.at(-1), D), 'utf8'), one = service(json), two = service(json), { parts } = await two.call('GET', '/api/round', { part: 0 });
  assert.ok(parts > 1); for (let i = 1; i < parts; i++) await two.call('GET', '/api/round', { part: i });
  assert.deepEqual(await two.call('GET', '/api/round'), await one.call('GET', '/api/round'));
});

test('bags: the biggest goes to whoever carries least, and nothing is promised twice', real, () => {
  const x = read(files.at(-1));
  for (const p of pouches(x)) {
    const n = new Map(); for (const g of p.give) { assert.ok(g.r.cap >= 1.25 * g.cap); n.set(g.r, (n.get(g.r) || 0) + 1); }
    for (const [r, k] of n) for (const m of r.needs) assert.ok((k - Math.min(k, r.spare)) * m.qty <= m.have / 2, r.raw); assert.equal(new Set(p.give.map((g) => g.c.i)).size, p.give.length);
  }
  for (const v of missing(x).bags) for (const c of v.lack) assert.equal(x.s[`InvBagsUsed_${c.i}`][+v.raw.slice(6) < 100 ? +v.raw.slice(6) - 1 : +v.raw.slice(6)], undefined);
  for (const l of Object.values(BAGS)) assert.deepEqual(l.map((b) => b[1]), l.map((b) => b[1]).toSorted((a, b) => a - b));
});

for (const age of ['first day', 'world 3']) test(`${age}: the clock and the round fit the account`, real, () => {
  const svc = service(young(fs.readFileSync(new URL(files.at(-1), D), 'utf8'), C, age, 'zero')), v = svc.view(), w = age === 'first day' ? 1 : 3;
  assert.deepEqual(v.brief.failed, []);
  for (const c of svc.call('GET', '/api/round')) assert.ok(c.w <= w || c.w === 9, `W${c.w}`);
});

test('secret classes: the page stands at the step the character is on', real, async () => {
  const { secretPath } = await import('../engine/boards/secret.mjs'), x = read(files.at(-1)), base = x.chars[0];
  const on = (cls, lv, quests, more = {}) => secretPath({ ...x, s: { ...x.s, QuestComplete_0: quests, ...more }, chars: [{ ...base, i: 0, cls, lv: (k) => (Array.isArray(lv) ? lv[k] : lv) }] }), step = (p) => p.steps.find((v) => v.state !== 'done');
  assert.equal(step(on('Beginner', 20, { Bushlyte1: 1, Bushlyte2: 1, Bushlyte3: 1 })).title, 'Wake Rocklyte');
  const j = on('Journeyman', [60, 40, 20, 40, 1, 1, 1], { Cactolyte1: 0 }); assert.equal(step(j).title, 'Super Skillage'); assert.equal(step(j).state, 'next'); assert.equal(step(j).note, 'Smithing 20 of 35');
  assert.equal(step(on('Journeyman', 40, { Cactolyte1: 0 })).state, 'ready');
  assert.equal(step(on('Maestro', 120, {})).note, 'Level 120 of 150');
  assert.ok(on('Voidwalker', 300, {}).all); assert.equal(on('Warrior', 60, {}).c, null);
});

test('talent library: growth follows the curves of the calculators, and only full talents are offered', real, async () => {
  const { shelf, growth } = await import('../engine/boards/library.mjs'), { curve } = await import('../app/calc.js'), T = (await import('../engine/talents.json', { with: { type: 'json' } })).default;
  for (const [t, [f]] of Object.entries(T.grow)) { const g = growth(t, 100, 300), want = curve(f, 300) / curve(f, 100); if (g && f[2] !== 'reduce') assert.ok(Math.abs(g.times - want) < 1e-9, `${t} ${f}`); }
  const x = read(files.at(-1)), s = shelf(x);
  for (const r of s.rows) for (const v of r.list) { assert.ok(v.m < s.top); assert.ok(Number(x.s[`SL_${r.c.i}`][v.t]) >= v.m); }
});

test('clock: a finished build waits for its salt, and a flag gets a time only from the pace of two saves', real, () => {
  const x = read(files.at(-1)), T = x.s.Tower, i = T.slice(54, 62).map(Number).find((v) => v >= 0); if (i === undefined) return;
  const make = (over, gap = 0) => boardContext({ ...x.s, time: x.s.time - gap, ...over }, C, { rows: [] }, [], x.s.time - gap), full = [...T]; full[66 + i] = 1e60; full[27 + i] = 0;
  assert.ok(clock(make({ Tower: full }), x.s.time).ready.some((v) => v.id === `build:${i}`));
  assert.ok(!clock(make({ Tower: Object.assign([...full], { [66 + i]: 0 }) }), x.s.time).ready.some((v) => v.id === `build:${i}`));
  const flags = (n) => ({ FlagP: [96, ...Array(23).fill(-1)], FlagU: Object.assign([...x.s.FlagU], { 96: n }) }), now = make(flags(4.9e6)), at = (olds) => clock(now, x.s.time, olds).next.find((v) => v.id === 'flag:96');
  assert.equal(at([]), undefined);
  assert.ok(Math.abs(at([make(flags(3.9e6), 10 * H)]).at - x.s.time - H) < 1e3);
});

test('the map knows the place of every page, also of those it does not solve', real, async () => {
  const svc = service(fs.readFileSync(new URL(files.at(-1), D), 'utf8')), page = await svc.call('GET', '/api/board', { id: 'jelly' }), at = page.blocks.find((b) => b.type === 'places')?.items[0]?.map; if (at == null) return;
  assert.ok(JSON.stringify(svc.call('GET', '/api/atlas').maps.find((m) => m.m === at)).includes('jelly'));
});
