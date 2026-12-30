// "What raises it?": every source is found, stands in the right group and leads to a page that exists.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createService } from '../engine/service.mjs';
import { BOARDS } from '../engine/boards/index.mjs';
import { STATS } from '../engine/raise.mjs';
import { young, AGES } from './help/young.mjs';

const C = JSON.parse(fs.readFileSync(new URL('../app/catalog.json', import.meta.url)));
const D = new URL('../data/snapshots/', import.meta.url);
const file = fs.existsSync(D) ? fs.readdirSync(D).filter((f) => f.endsWith('.json')).sort().at(-1) : null;
const skip = file ? false : 'no save on this machine', raw = () => fs.readFileSync(new URL(file, D), 'utf8');
const service = (json) => createService({ C, store: { ids: () => ['a'], read: () => json, stamp: () => 1, add() {} }, keep: { user: { load: () => ({}), save() {} }, history: { load: () => ({}), save() {} } } });
const ask = (sv, stat) => sv.call('GET', '/api/raise', { stat }), names = (l) => l.map((v) => v.name);
const pages = new Set(BOARDS.map((b) => b.id));

test('the page knows the same stats as the engine', () => {
  const app = fs.readFileSync(new URL('../app/library.js', import.meta.url), 'utf8').match(/export const RAISE = (\[\[.*\]\]);/)[1];
  assert.deepEqual([...app.matchAll(/\['(\w+)', '([^']+)', '\w+'\]/g)].map((m) => [m[1], m[2]]), STATS.map((v) => [v.id, v.name]));
});
test('mining: what multiplies, what counts twice and what is only added', { skip }, () => {
  const g = ask(service(raw()), 'mining').groups;
  for (const n of ['Hearty Diggy', 'Copper Collector', 'Golden Peanut', 'Sharp Pickaxe, event shop', 'Quartz card']) assert.ok(names(g.alone).includes(n), n);
  for (const n of ['Stronk Tools', 'Slabi Orefish', 'Mining statue']) assert.ok(names(g.power).includes(n), n);
  for (const n of ['Copper Set', 'Void Vial', 'Dwarven Supplies box', 'Skilled Dimwit', 'Multi Tool, guild']) assert.ok(names(g.shared).includes(n), n);
  for (const n of ['Pickaxe Stamp', 'Multitool Stamp']) assert.ok(names(g.base).includes(n), n);
  assert.ok(!Object.values(g).flat().some((v) => /Total (Choppin|Fishing|Catching)/.test(v.text)), 'another skill slipped in');
});
test('what a source gives comes from the curve of the game, and stays empty where it scales with something else', { skip }, () => {
  const sv = service(raw()), all = (id) => Object.fromEntries(Object.values(ask(sv, id).groups).flat().map((v) => [`${v.name}`, v])), m = all('mining'), d = all('drop'), e = all('exp');
  assert.equal(m['Sharp Pickaxe, event shop'].gives, '2x'); assert.equal(m['Copper Set'].gives, '+60%'); assert.equal(m['Hearty Diggy'].gives, '');
  const lv = m['Dwarven Supplies box'].lv; assert.equal(m['Dwarven Supplies box'].gives, `+${Math.round(50 * lv / (lv + 200))}%`);
  assert.equal(d['Equinox dream 70'].gives, '1.05x'); assert.equal(d['Deathbringer Pack'].paid, true); assert.equal(e.Bunny.gives, '3x');
  for (const st of STATS) for (const v of Object.values(ask(sv, st.id).groups).flat()) assert.match(v.gives, /^$|^\+[\d,.]+%?$|^[\d,.]+x$/, `${st.id}, ${v.name}: ${v.gives}`);
});
test('every shared source of a skill has its group', { skip }, () => {
  const sv = service(raw()); for (const st of STATS.filter((v) => v.skill)) assert.deepEqual(names(ask(sv, st.id).groups.shared.filter((v) => v.pot === 'other')), [], st.id);
});
test('gear: better than what you own, within reach, and where to get it', { skip }, () => {
  const sv = service(raw()); for (const st of STATS) { const g = ask(sv, st.id).gear; if (st.id === 'spelunking') { assert.equal(g, null); continue; } for (const v of g.get) { assert.ok(v.from && !v.own && v.lv <= g.top, v.name); assert.match(v.text, /^\+[\d.]+% [A-Z a-z]/); } assert.ok(g.worn.every((c) => c.n >= 0)); }
});
test('a bonus that takes away is not a source', { skip }, () => {
  const sv = service(raw()), all = (id) => names(Object.values(ask(sv, id).groups).flat());
  assert.ok(!all('mining').includes('Maestro Transfusion')); assert.ok(!all('afk').includes('Mr No Sleep')); assert.ok(all('skillexp').includes('Maestro Transfusion'));
});
for (const age of [...Object.keys(AGES), 'grown']) test(`${age}: every row is readable, has a page and is open`, { skip }, () => {
  const sv = service(age === 'grown' ? raw() : young(raw(), C, age, 'gone')), w = AGES[age]?.w || 7;
  for (const st of STATS) {
    const r = ask(sv, st.id), now = Object.values(r.groups).flat(); assert.equal(r.name, st.name);
    for (const v of [...now, ...r.later]) {
      assert.ok(pages.has(v.page), `${v.name}: no page ${v.page}`);
      assert.ok(v.text.length > 5 && !/undefined|NaN|[{}|~@]|\bXx?\b(?! ?[A-Z])|\+ |[+-]% /.test(v.text), `${st.id}, ${v.name}: ${v.text}`);
      assert.ok(v.lv === null || (Number.isFinite(v.lv) && v.lv >= 0), `${v.name}: ${v.lv}`);
    }
    for (const v of now) assert.ok(v.world <= w, `${v.name} is for W${v.world}`);
    assert.equal(new Set(now.map((v) => `${v.name}/${v.text}`)).size, now.length, `${st.id}: the same row twice`);
  }
});
