// Characters in the Laboratory or at the altar stay there: players send them on purpose, often for the week's vote.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createService } from '../engine/service.mjs';
import { plan } from '../engine/goal.mjs';

const C = JSON.parse(fs.readFileSync(new URL('../app/catalog.json', import.meta.url), 'utf8')), dir = new URL('../data/snapshots/', import.meta.url);
const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort().slice(-3) : [], real = { skip: files.length ? false : 'no saves in data/snapshots' };
const view = (change) => {
  const saves = new Map(files.map((f) => { const j = JSON.parse(fs.readFileSync(new URL(f, dir), 'utf8')); change(j.data || j, j); return [f, JSON.stringify(j)]; }));
  return createService({ C, store: { ids: () => [...saves.keys()], read: (id) => saves.get(id), stamp: (id) => id, add() {} }, keep: { user: { load: () => ({}), save() {} }, history: { load: () => ({}), save() {} } } }).view();
};
const send = (s, who, where) => who.forEach((i) => { s[`AFKtarget_${i}`] = where; s[`CurrentMap_${i}`] = where === 'Laboratory' ? 150 : 200; });

test('nobody is moved out of the Laboratory or Divinity', real, () => {
  const lab = [1, 3, 5], altar = [0, 2, 4], v = view((s) => { send(s, lab, 'Laboratory'); send(s, altar, 'Divinity'); }), t = v.brief.team;
  assert.deepEqual(v.brief.failed, []);
  for (const i of [...lab, ...altar]) { const r = t.find((q) => q.i === i); assert.ok(r.stay, `${i}: ${r.task}`); assert.equal(r.role, lab.includes(i) ? 'Laboratory' : 'Divinity'); }
  const names = [...lab, ...altar].map((i) => v.characters[i].name);
  for (const m of v.brief.overnight?.moves || []) assert.ok(!names.includes(m.who), `${m.who} to ${m.to}`);
  for (const l of Object.values(v.brief.steps)) for (const st of l.filter((q) => q.when === 'overnight')) for (const n of names) assert.ok(!new RegExp(`(Put|Keep|Move) ${n}\\b`).test(st.do), st.do);
});
test('the vote is named only when the save carries it', real, () => {
  const why = (vote) => view((s, j) => { send(s, [1], 'Laboratory'); if (vote == null) delete j.servervars; else j.servervars = { voteCategories: [vote, 1, 2, 3] }; }).brief.team.find((r) => r.i === 1).why;
  assert.match(why(31), /Bonus Ballot adds at least 90% Lab EXP/); assert.doesNotMatch(why(23), /Ballot/); assert.doesNotMatch(why(null), /Ballot/);
});
test('a goal the app picked leaves the Lab alone, one the player asked for may call on it', () => {
  const now = [{ m: 1, at: 0, left: { 301: [5e6] }, post: 'Laboratory' }], fight = [{ maps: Array.from({ length: 27 }, (_, k) => ({ m: 300 + k, perHour: 1e6 })) }], go = (asked) => plan({ now, sums: [{ time: 1, road: now }], C, target: 302, fight, asked });
  assert.deepEqual(go(false).team, []); assert.deepEqual(go(true).team, [0]);
});
test('a parked character with a clearly better job gets a hint and still stays', real, () => {
  const at = (vote, near) => view((s, j) => {
    send(s, [0, 1, 2], 'Laboratory'); const kla = JSON.parse(typeof s.KLA_1 === 'string' ? s.KLA_1 : JSON.stringify(s.KLA_1)), cp = kla.map((m) => m.map((v) => (v > 0 ? 9e15 : v)));
    if (near) cp[320] = [1.5e6, ...cp[320].slice(1)]; for (const i of [0, 1, 2]) { s[`KLA_${i}`] = JSON.stringify(i === 1 ? cp : kla.map((m) => m.map((v) => (v > 0 ? 9e15 : v)))); const lv = JSON.parse(typeof s[`Lv0_${i}`] === 'string' ? s[`Lv0_${i}`] : JSON.stringify(s[`Lv0_${i}`])); lv[12] = i === 0 ? 200 : 50; s[`Lv0_${i}`] = JSON.stringify(lv); s[`CharacterClass_${i}`] = 7; }
    if (vote == null) delete j.servervars; else j.servervars = { voteCategories: [vote, 1, 2, 3] };
  }).brief.team.filter((r) => r.i < 3).sort((a, b) => a.i - b.i);
  const plain = at(null, false), near = at(null, true), other = at(5, true), own = at(31, true);
  for (const l of [plain, near, other, own]) assert.ok(l.every((r) => r.stay));
  assert.ok(plain.every((r) => !r.hint)); assert.equal(near[0].hint, null); assert.equal(near[2].hint, null);
  assert.match(near[1].detail, /^If it is not here for the weekly bonus, .+ more kills open .+ for it\.$/); assert.match(other[1].detail, /^The weekly bonus is a different one now/); assert.equal(own[1].hint, null);
});
test('nobody is sent to the Lab while everyone already counts as in it', real, () => {
  const sent = (change) => view((s, j) => {
    const P = (k) => (typeof s[k] === 'string' ? JSON.parse(s[k]) : s[k]), put = (k, f) => { const v = P(k); if (v) { f(v); s[k] = JSON.stringify(v); } };
    for (let i = 0; i < 12; i++) { if (s[`AFKtarget_${i}`] === 'Laboratory') s[`AFKtarget_${i}`] = 'mushG'; put(`SL_${i}`, (v) => { v[505] = 0; }); }
    put('Divinity', (v) => { for (let i = 12; i < 24; i++) v[i] = 0; }); put('Research', (v) => { v[0][173] = 0; }); put('Holes', (v) => { v[11][29] = v[11][30] = -1; }); put('OptLacc', (v) => { v[425] = 0; }); j.companion = undefined; delete s.companions; delete j.companions;
    change(put, s, j);
  }).brief.team.filter((r) => r.role === 'Laboratory').length;
  assert.equal(sent(() => {}), 1);
  assert.equal(sent((put) => put('Research', (v) => { v[0][173] = 1; })), 0, 'Divine Design');
  assert.equal(sent((put) => put('Holes', (v) => { v[11][29] = 1; })), 0, 'Pocket Divinity');
  assert.equal(sent((put) => put('OptLacc', (v) => { v[425] = 2; })), 0, 'Coral Kid');
  assert.equal(sent((put) => put('Divinity', (v) => { v[14] = 1; })), 0, 'one Arctis link');
  assert.equal(sent((put, s, j) => { j.companions = [{ id: 0, level: 1 }]; if (j.data) s.companions = j.companions; }), 0, 'King Doot');
});
test('nobody is sent to the Barnacle Curb tunnel without a way there, and beginners start in the first one', real, () => {
  const go = (shut) => view((s) => {
    const put = (k, f) => { const v = typeof s[k] === 'string' ? JSON.parse(s[k]) : s[k]; if (v) { f(v); s[k] = JSON.stringify(v); } };
    put('Spelunk', (v) => { v[8][1] = 1; v[8][6] = 5; v[8][7] = 0; });
    for (let i = 0; i < 12; i++) { if (!s[`KLA_${i}`]) continue; s[`AFKtarget_${i}`] = 'mushG'; s[`CurrentMap_${i}`] = 1; put(`Lv0_${i}`, (v) => { v[19] = i === 0 ? 40 : 1; }); put(`KLA_${i}`, (v) => { for (const m of [301, 302, 303]) v[m] = v[m].map(() => (shut ? 5e6 : 0)); for (let m = 304; m < 330; m++) if (v[m]) v[m] = v[m].map(() => 0); }); }
  }).brief.team.filter((r) => r.role === 'Spelunking');
  assert.ok(go(true).every((r) => r.place?.map !== 304));
  for (const r of go(false)) assert.equal(r.place?.map, r.i === 0 ? 304 : 301, `${r.i}: ${r.task}`);
});
