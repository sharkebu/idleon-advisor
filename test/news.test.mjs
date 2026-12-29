import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { BOARDS } from '../engine/boards/index.mjs';

// news.js draws with the browser, so only its list is read here
const src = fs.readFileSync(new URL('../app/news.js', import.meta.url), 'utf8'), app = fs.readFileSync(new URL('../app/app.js', import.meta.url), 'utf8');
const NEWS = Function(`return ${src.match(/export const NEWS = (\[[\s\S]*?\n\]);/)[1]}`)();
test('days run newest first, each once', () => { const d = NEWS.map((n) => n.day); assert.deepEqual(d, [...new Set(d)].sort().reverse()); for (const v of d) assert.match(v, /^\d{4}-\d\d-\d\d$/); });
test('every link leads to a page that exists', () => {
  for (const [, h] of NEWS.flatMap((n) => n.list)) { if (!h) continue; const [, page, id] = h.split('/'); if (page === 'board') assert.ok(BOARDS.some((b) => b.id === id), h); else assert.match(app, new RegExp(`\\b${page}\\b`), h); }
});
test('the invite is a Discord address or nothing', () => { assert.match(src.match(/DISCORD = '([^']*)'/)[1], /^(https:\/\/discord\.gg\/\w+)?$/); });
