// The Chapter Two job says how many pages to collect, how many there are and what they are for.
import test from 'node:test';
import assert from 'node:assert/strict';
import books, { atCrevasse } from '../engine/playbooks/w7.mjs';

const steps = books.find((b) => b.id === 'spelunking').steps, step = (id) => steps.find((s) => s.id === id);
const x = ({ pow = 0, amber = 0, pages = 0, maps = [1, 1, 1, 1], reads = 0 }) => {
  const list = (v) => (Array.isArray(v) ? v : []), num = (v, d = 0) => (Number.isFinite(+v) && v !== null && v !== '' ? +v : d), s = { Spelunk: Array.from({ length: 10 }, () => []) };
  s.Spelunk[0] = [1]; s.Spelunk[8] = [0, 1, 0, 0, 0, 1, pow, amber, 1];
  maps.forEach((m, i) => { s[`CurrentMap_${i}`] = m; s[`KLA_${i}`] = { 303: [0, 0], 307: [5] }; });
  return { s, C: { mapNames: { 301: 'Refraction Bend' } }, o: { 410: reads }, num, list, fmt: (v) => v.toLocaleString('en-US'), own: () => ({ total: pages }), chars: maps.map((_, i) => ({ i, name: `C${i}`, lv: () => 1 })) };
};

test('it names the number to stop at and what is held', () => {
  const a = step('chapter-two').show(x({ pow: 16, pages: 1200 }));
  assert.match(a.do, /200,000 Chapter Two pages.*Barnacle Curb/); assert.match(a.detail, /You hold 1,200 now.*press Done.*amber bonus, now LV 0/);
  assert.match(step('chapter-two').show(x({ pages: 50 })).do, /10,000 Chapter Two pages/);
});
test('characters already there stay there', () => { const a = step('chapter-two').show(x({ pow: 16, maps: [304, 304, 304, 304] })); assert.match(a.do, /^Keep 4 characters in the Barnacle Curb tunnel/); assert.doesNotMatch(a.detail, /press Done/); });
test('a big enough stack turns into a read', () => {
  const v = x({ pow: 16, pages: 250000 }); assert.equal(step('chapter-two').show(v), null); assert.match(step('page-reads').show(v).do, /^Read your Chapter Two pages for the amber bonus/);
  assert.equal(step('page-reads').show(x({ pow: 16, pages: 250000, reads: 5 })), null);
});
test('a fresh World 7 account starts with the easy tunnel', () => {
  const v = x({}); v.s.Spelunk[8] = []; assert.match(step('chapter-two').show(v).do, /2,000 Chapter One pages.*Refraction Bend/);
  const held = x({ pages: 5000 }); held.s.Spelunk[8] = []; assert.match(step('chapter-two').show(held).do, /Chapter Two pages/);
});
test('only characters with every door open can go to the second tunnel', () => {
  const v = x({}); v.s.KLA_0 = { 301: [0], 302: [-5], 303: [9, 0] }; v.s.KLA_1 = { 301: [0], 302: [3], 303: [0, 0] };
  assert.deepEqual(atCrevasse(v).map((c) => c.i), [0]);
});
