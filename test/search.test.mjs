// Search finds pages and what is on them, and a page shows in every world where it stands in the game.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createService } from '../engine/service.mjs';
import { young } from './help/young.mjs';

const C = JSON.parse(fs.readFileSync(new URL('../app/catalog.json', import.meta.url)));
const dir = new URL('../data/snapshots/', import.meta.url), file = fs.existsSync(dir) && fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort().at(-1);
const service = (json) => createService({ C, store: { ids: () => (json ? ['a'] : []), read: () => json, stamp: () => 1, add() {} }, keep: { user: { load: () => ({}), save() {} }, history: { load: () => ({}), save() {} } } });
const raw = file && fs.readFileSync(new URL(file, dir), 'utf8'), opt = { skip: !file && 'needs a save' };
const pages = (s, q) => s.search(q).filter((r) => r.page).map((r) => r.page.slice(8));

test('a page is found by its name and by its tagline', opt, () => {
  const s = service(raw);
  for (const [q, id] of [['equinox', 'equinox'], ['stamps', 'stamps'], ['ballot', 'weekly-votes'], ['Weekly Votes', 'weekly-votes'], ['meritocracy', 'weekly-votes'], ['killroy', 'killroy'], ['event shop', 'event-shop']]) assert.equal(pages(s, q)[0], id, q);
});

test('an upgrade leads to its page once the pages are built, and things are still found', opt, () => {
  const s = service(raw);
  assert.deepEqual(pages(s, 'scims'), []);
  for (let i = 0, n = 1; i < n; i++) n = s.call('GET', '/api/round', { part: String(i) }).parts;
  assert.deepEqual(pages(s, 'scims'), ['equinox']);
  assert.match(s.search('scims')[0].kind, /^has Matching Scims$/);
  const l = s.search('copper'); assert.ok(l.some((r) => r.id?.startsWith('item:'))); assert.ok(l.filter((r) => r.page).length <= 9);
  assert.equal(new Set(l.filter((r) => r.page).map((r) => r.page)).size, l.filter((r) => r.page).length);
});

test('without a save only things are found', () => {
  const l = service(null).search('copper'); assert.ok(l.length); assert.ok(l.every((r) => r.id));
});

test('pages that belong to other worlds of the game say so, and exist once', opt, () => {
  for (const json of [raw, young(raw, C, 'world 2', 'zero')]) {
    const b = service(json).view().boards, also = Object.fromEntries(b.filter((v) => v.also.length).map((v) => [v.id, v.also]));
    assert.deepEqual(also, { 'weekly-votes': [2, 7], dungeons: [1, 2], 'secret-class': [1] });
    assert.equal(new Set(b.map((v) => v.id)).size, b.length);
  }
});
