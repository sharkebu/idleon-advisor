// Welcome back: the list of what came to the game, and what it says to accounts of every size.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { SINCE, FIRST, leftAt, months, missed } from '../app/since.js';
import { BOARDS } from '../engine/boards/index.mjs';

const D = 864e5, now = Date.parse('2026-12-29T12:00:00Z');
test('entries run oldest first, with real pages and worlds', () => {
  const app = fs.readFileSync(new URL('../app/app.js', import.meta.url), 'utf8');
  assert.deepEqual(SINCE.map((v) => v.day), SINCE.map((v) => v.day).sort());
  for (const v of SINCE) {
    assert.match(v.day, /^\d{4}-\d\d-\d\d$/); assert.ok(v.day >= FIRST && v.w >= 1 && v.w <= 7 && v.text && v.icon && v.rank, v.name);
    const [, page, id] = v.page.split('/'); if (!page) continue;
    if (page === 'board') { const b = BOARDS.find((k) => k.id === id); assert.ok(b, v.page); if (b.world < 8) assert.ok(v.w >= b.world, `${v.name} opens before World ${b.world}`); } else assert.match(app, new RegExp(`\\b${page}\\b`));
  }
});
test('three to start with, only from worlds that are open, one line per page', () => {
  for (let far = 1; far <= 7; far++) for (const k of months(now)) {
    const m = missed(k, far), l = [...m.first, ...m.rest, ...m.later], p = l.map((v) => v.page).filter(Boolean);
    assert.equal(l.length, m.all); assert.equal(new Set(p).size, p.length); assert.ok(m.first.length <= 3 && [...m.first, ...m.rest].every((v) => v.w <= far) && m.later.every((v) => v.w > far));
  }
  assert.equal(missed('2024-01', 1).first[0].name, 'Upgrade Vault'); assert.equal(missed('2026-01', 7).first[0].name, 'Upgrade Vault, third part');
});
test('a finished page never leads', () => { const m = missed('2024-01', 7, [{ id: 'vault', done: true, headline: 'x' }]); assert.ok(m.first.length === 3 && !m.first.some((v) => v.page.endsWith('/vault')) && m.rest.at(-1).page.endsWith('/vault')); });
test('a break is read from the save, and a daily player has none', () => {
  const h = (d) => d * 24;
  assert.equal(leftAt({ time: now, away: [h(0), h(0.2), h(1)], now }), null);
  assert.equal(leftAt({ time: now, away: [h(0), h(1), h(400)], now }), null, 'one forgotten character is no break');
  assert.equal(leftAt({ time: now, away: [h(0), h(657), h(660), h(700)], now }), now - 657 * D, 'just back, one character opened');
  assert.equal(leftAt({ time: now - 300 * D, away: [h(0)], now }), now - 300 * D, 'not opened yet');
  assert.equal(leftAt({ time: now, away: [NaN, 5e5], now }), null, 'a character never collected says nothing');
});
test('a visit that already happened does not lead', () => { const m = missed('2025-03', 4, [{ id: 'greenstacks', headline: '170 items stacked' }, { id: 'hat-rack', headline: '0 hats' }]); assert.ok(!m.first.some((v) => v.name === 'Greenstacks stay') && m.first.some((v) => v.name === 'Hat Rack')); });
