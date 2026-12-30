// New Bubble tries are only worth a job when the stored brew should pay for a bubble that has a bonus.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { bubbleRolls } from '../engine/boards/w2.mjs';
import BOOKS from '../engine/playbooks/early.mjs';

const C = JSON.parse(fs.readFileSync(new URL('../app/catalog.json', import.meta.url), 'utf8')), num = (v, d = 0) => (Number.isFinite(v) ? v : d), list = (v) => (Array.isArray(v) ? v : []);
const REAL = C.bubbles.slice(0, 4).map((b) => b.filter((z) => z.item !== 'Not Yet').length);
const x = (open, brew) => ({ C, num, list, fmt: String, chars: [], o: [], s: { CauldronInfo: [...open.map((n) => Array.from({ length: 35 }, (_, i) => (i < n ? 100 : 0))), [], brew], CauldUpgLVs: [], CauldronP2W: [] } });
const step = (BOOKS.default || BOOKS).find((b) => b.id === 'bubbles').steps.find((s) => s.id === 'new-bubbles');

test('the last slots are placeholders, so a full cauldron asks for nothing', () => {
  assert.ok(REAL.every((n) => n < 35));
  assert.deepEqual(bubbleRolls(x(REAL, [1e30, 1e30, 1e30, 1e30])).map((c) => c.e), [0, 0, 0, 0]);
  assert.equal(step.show(x(REAL, [1e30, 1e30, 1e30, 1e30])), null);
});
test('many tries at a tiny chance are not a job, enough of them are', () => {
  const l = [28, 28, 28, 28], few = x(l, [1e9, 1e9, 1e9, 1e9]), r = bubbleRolls(few);
  assert.ok(r[0].tries >= 100 && r[0].e < 1, JSON.stringify(r[0])); assert.equal(step.show(few), null);
  assert.match(step.show(x(l, [1e9, 1e15, 0, 0])).detail, /^The stored brew pays for about \d+ in Green\./);
  assert.ok(bubbleRolls(x(l, [1e40, 0, 0, 0]))[0].e <= REAL[0] - 28);
});
