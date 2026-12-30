// Every job says what it gets you: no step of a playbook and no proven job is left without a reason.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { BOOKS } from '../engine/playbooks/index.mjs';
import { TITLES, TIPS } from '../engine/titles.mjs';
import { pays, KNOWN } from '../engine/pays.mjs';

const ids = (f) => [...fs.readFileSync(new URL(`../engine/${f}`, import.meta.url), 'utf8').matchAll(/\{ id: '([a-z]+)', w/g)].map((m) => `ready:${m[1]}`);
test('every step and every proven job has a reason', () => {
  for (const b of BOOKS) assert.ok(KNOWN.SYSTEM[b.id], b.id);
  for (const id of [...Object.keys(TITLES).filter((k) => !TIPS.has(k)), ...ids('ready.mjs'), ...ids('early.mjs')]) assert.ok(pays({ id, kind: 'system' }), id);
});
test('quests name what they pay, bosses say what they are for', () => {
  assert.equal(pays({ id: 'quest:a', kind: 'quest', gives: [{ name: 'Copper Ore', qty: 1500 }, { name: 'Gem', qty: 5 }] }), 'You get 1,500 Copper Ore and 5 Gems.');
  assert.equal(pays({ id: 'quest:a', kind: 'quest', gives: [] }), ''); assert.ok(pays({ id: 'boss:wolfA', kind: 'boss' }));
});
test('the reasons are short, plain sentences', () => {
  for (const [id, t] of [...Object.entries(KNOWN.STEP), ...Object.entries(KNOWN.SYSTEM)]) { assert.match(t, /^[A-Z].*\.$/, id); assert.ok(t.length <= 115, `${id}: ${t.length}`); assert.ok(!/[—–;]/.test(t), id); }
});
