// Run: npm test. Real saves in data/snapshots are used when present; they never leave this machine.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { decode, loadSave, unwrap } from '../engine/parse.mjs';
import { pct, maxPts, quantityForPoints, shinyLevel, cardStars } from '../engine/tome.mjs';
import { analyse, STAGES } from '../engine/index.mjs';

const C = JSON.parse(fs.readFileSync(new URL('../app/catalog.json', import.meta.url), 'utf8'));
const dir = new URL('../data/snapshots/', import.meta.url);
const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.json')) : [];
const raws = files.map((f) => ({ id: f, json: fs.readFileSync(new URL(f, dir), 'utf8') }));
const real = { skip: files.length ? false : 'no saves in data/snapshots' };

test('decode unpacks nested JSON strings and {0:..,length} arrays', () => {
  assert.deepEqual(decode('[1,"[2]"]'), [1, [2]]);
  assert.deepEqual(decode({ 0: 5, 1: '[7]', length: 2 }), [5, [7]]);
  assert.equal(decode('_abc'), '_abc');
});
test('non-saves are refused with a readable message', () => {
  assert.throws(() => unwrap('{"a":1}'), /does not look like an IdleOn save/);
  assert.throws(() => unwrap('{"a":'), SyntaxError);
});
test('toolbox style { data, charNames } wrapper is accepted', () => {
  const s = loadSave({ charNames: ['Zed'], data: { OptLacc: '[0]', TimeAway: '{"GlobalTime":1796073982}', Lv0_0: '[5]' } });
  assert.deepEqual([s.charCount, s.names[0], s.time], [1, 'Zed', 1796073982000]);
});
test('tome curves: bounds, monotonic, and inverse', () => {
  for (const b of C.tome) {
    const q = b.x2 === 3 ? [5 * b.x1, b.x1, 0] : [1, b.x1, b.x1 * 50];
    const p = q.map((v) => pct(b, v) * b.x3);
    assert.ok(p[0] <= p[1] + 1e-9 && p[1] <= p[2] + 1e-9, b.name);
    assert.ok(Math.ceil(p[2]) <= maxPts(b), b.name);
  }
  const b = C.tome[0], need = quantityForPoints(b, 8000, 25);
  assert.equal(Math.ceil(pct(b, need) * b.x3), Math.ceil(pct(b, 8000) * b.x3) + 25);
  assert.equal(quantityForPoints(C.tome[45], 49, 25), null);
});
test('level helpers', () => {
  assert.equal(shinyLevel(0), 0); assert.equal(shinyLevel(1), 1); assert.equal(shinyLevel(1e30), 20);
  assert.equal(cardStars(10, 0, 'x'), -1); assert.equal(cardStars(10, 5, 'x'), 0); assert.equal(cardStars(10, 11, 'x'), 1);
});
test('real saves: one quantity per tome row, no NaN anywhere in the report', real, () => {
  const r = analyse(raws, C);
  for (const x of r.reports) {
    assert.equal(x.tome.rows.length, C.tome.length);
    for (const row of x.tome.rows) assert.ok(Number.isFinite(row.q) && Number.isFinite(row.points) && row.points <= row.max, row.name);
    for (const l of x.ladders) { assert.ok(STAGES[l.stage], l.id); for (const m of l.missing) assert.ok(Number.isFinite(m.cur) && m.cur < m.goal, l.id); }
  }
  assert.doesNotMatch(JSON.stringify(r.actions), /NaN|undefined|Infinity/);
  assert.equal(new Set(r.actions.map((a) => a.id)).size, r.actions.length);
});
test('real saves: progress never runs backwards between snapshots', real, () => {
  const t = analyse(raws, C).reports.map((x) => x.tome);
  for (let i = 1; i < t.length; i++) for (const k of [0, 5, 11, 22, 23, 38, 42, 103])
    assert.ok(t[i].rows[k].q >= t[i - 1].rows[k].q, t[i].rows[k].name);
  // Left out, because the game itself lowers them: Items Found (65) lost entries in the 13 Dec 2026 update, and Unique
  // Quests (4) drops when the Picnic Stowaway quests reset for the day
});
test('server: stores once, refuses junk, cross-site posts and foreign hosts', real, async () => {
  process.env.TRACKER_DATA = fs.mkdtempSync(path.join(os.tmpdir(), 'trk-'));
  const { server } = await import('../server.mjs');
  await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
  const u = `http://127.0.0.1:${server.address().port}`, h = { 'x-tracker': '1' };
  const post = (b, hd = h) => fetch(u + '/api/import', { method: 'POST', body: b, headers: hd });
  try {
    assert.equal((await (await fetch(u + '/api/report')).json()).empty, true);
    assert.equal((await post(raws[0].json, {})).status, 403);
    assert.match((await (await post('{"x":')).json()).error, /not complete JSON/);
    assert.match((await (await post('{}')).json()).error, /does not look like/);
    assert.equal((await (await post(raws.at(-1).json)).json()).exists, false);
    assert.equal((await (await post(raws.at(-1).json)).json()).exists, true);
    const rep = await (await fetch(u + '/api/report')).json();
    assert.ok(rep.tome.total > 0); assert.equal(rep.prevTime, null);
    assert.equal((await fetch(u + '/..%2f..%2fserver.mjs')).status, 404);
  } finally { server.close(); fs.rmSync(process.env.TRACKER_DATA, { recursive: true }); }
});
