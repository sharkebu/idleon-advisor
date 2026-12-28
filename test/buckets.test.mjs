// The Damage page: what multiplies the damage on its own, read from the save, and the weekly vote the player picks.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createService } from '../engine/service.mjs';
import { young, AGES } from './help/young.mjs';

const C = JSON.parse(fs.readFileSync(new URL('../app/catalog.json', import.meta.url)));
const D = new URL('../data/snapshots/', import.meta.url);
const file = fs.existsSync(D) ? fs.readdirSync(D).filter((f) => f.endsWith('.json')).sort().at(-1) : null;
const skip = file ? false : 'no save on this machine', raw = () => fs.readFileSync(new URL(file, D), 'utf8');
const NOW = Date.parse('2026-12-28T12:00:00Z');
function service(json, clock = { t: NOW }) { let u = {}; return createService({ C, now: () => clock.t, store: { ids: () => ['a'], read: () => json, stamp: () => 1, add() {} }, keep: { user: { load: () => u, save: (v) => { u = v; } }, history: { load: () => ({}), save() {} } } }); }
const edit = (f) => { const j = JSON.parse(raw()), d = j.data?.OptLacc ? j.data : j, get = (k) => (typeof d[k] === 'string' ? JSON.parse(d[k]) : d[k]); f(d, get); return JSON.stringify(j); };
const all = (h) => [...h.missing, ...h.grow, ...h.week, ...h.full, ...h.later], one = (h, id) => all(h).find((v) => v.id === id);

test('Matching Scims is ten percent a level on its own, whatever the level', { skip }, () => {
  for (const [lv, now] of [[0, 1], [1, 1.1], [30, 4]]) {
    const h = service(edit((d, get) => { const v = get('Dream'); v[6] = lv; d.Dream = v; })).view().brief.hits, s = one(h, 'scims');
    assert.ok(Math.abs(s.now - now) < 1e-9); assert.equal(h.missing.includes(s), lv === 0);
  }
});
test('Killroy stops at triple, and says how many kills the next percent takes', { skip }, () => {
  const k = (n) => one(service(edit((d) => { d.KRbest = { mushG: n, SummzTrz0: 1e9 }; })).view().brief.hits, 'killroy');
  assert.equal(k(1000).now, 1 + Math.floor(1000 ** 0.4) / 100); assert.equal(k(1e7).now, 3); assert.equal(k(1e7).full, true);
});
for (const how of ['zero', 'gone']) for (const age in AGES) test(`${age} (${how}): nothing of a later world is called missing`, { skip }, () => {
  const v = service(young(raw(), C, age, how)).view().brief, h = v.hits, w = AGES[age].w;
  assert.ok(h, v.failed.join()); assert.ok(Number.isFinite(h.made) && h.made >= 1);
  for (const r of [...h.missing, ...h.grow, ...h.full]) assert.ok(r.world <= w, `${r.name} is for W${r.world}`);
  for (const r of all(h)) { assert.ok(r.how.length > 4 && !/NaN|undefined|Infinity|null/.test(r.how), r.how); assert.ok(r.now === null || r.now >= 1, r.name); if (r.to) assert.ok(r.to >= r.now, r.name); }
  for (const p of h.pots) assert.ok(p.w <= w && p.how && !/undefined|NaN/.test(p.how), p.name);
});
test('the vote the player picks counts for this week only', { skip }, () => {
  const clock = { t: NOW }, svc = service(edit((d) => { delete d.servervars; delete d.serverVars; }), clock), ballot = () => one(svc.view().brief.hits, 'ballot').now, page = () => svc.board('weekly-votes').blocks.find((b) => b.type === 'ballot');
  assert.equal(ballot(), 1); assert.equal(page().cur, 0); assert.ok(page().items.length > 30);
  svc.patchUser({ ballot: 1 }); assert.equal(ballot(), 1.25); assert.equal(page().cur, 1); assert.equal(page().use.page, 'damage');
  clock.t += 7 * 864e5; svc.bump(); assert.equal(ballot(), 1); assert.equal(page().cur, 0);
  svc.patchUser({ ballot: 1 }); svc.patchUser({ ballot: null }); assert.equal(ballot(), 1);
});
