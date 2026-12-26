// Two small tables out of our own game database, carry bags with their sizes and the talents of each class: node tools/build-small.mjs
// Run it after tools/build-game.mjs. The engine reads the small files it writes, the database itself is only for the pages.
import fs from 'node:fs';
const at = (p) => new URL(`../${p}`, import.meta.url), { k } = JSON.parse(fs.readFileSync(at('app/game.json'), 'utf8'));
const by = {};
for (const [raw, v] of Object.entries(k.item)) if (v.g === 'aCarryBag' && v.lv > 0) (by[v.cls] ||= []).push([raw, v.lv, v.craft?.tab ?? 0, v.craft?.lv ?? 0]);
for (const l of Object.values(by)) l.sort((a, b) => a[1] - b[1]);
fs.writeFileSync(at('engine/bags.json'), `${JSON.stringify(by)}\n`);
console.log(Object.entries(by).map(([t, l]) => `${t} ${l.length}`).join(', '));
const cls = Object.fromEntries(Object.entries(k.class).map(([id, c]) => [id, (c.tabs || []).map((v) => v.l)]));
const used = new Set(Object.values(cls).flat(2)), grow = Object.fromEntries(Object.entries(k.talent).filter(([id, t]) => used.has(+id) && t.f).map(([id, t]) => [id, [t.f, t.f2 || 0, t.gain || '']]));
fs.writeFileSync(at('engine/talents.json'), `${JSON.stringify({ cls, grow })}\n`);
console.log(`${Object.keys(cls).length} classes`);
