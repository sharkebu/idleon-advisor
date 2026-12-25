// The guide for new players: every entry belongs to a real system and names people who stand where it says.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { BOARDS } from '../engine/boards/index.mjs';

const text = fs.readFileSync(new URL('../app/guide.js', import.meta.url), 'utf8');
const world = JSON.parse(fs.readFileSync(new URL('../engine/world.json', import.meta.url), 'utf8'));
const rows = [...text.matchAll(/^ {4}\['([\w-]+)', '([^']+)', '([\w]+)', (['"])(.+?)\4, (['"])(.+)\6\]/gm)].map((m) => ({ id: m[1], title: m[2], icon: m[3], what: m[5], first: m[7] }));

test('guide: every system exists, has cards behind it and says what it is and what to do', () => {
  assert.ok(rows.length >= 50, `${rows.length} rows read`);
  assert.equal(new Set(rows.map((r) => r.id)).size, rows.length);
  for (const r of rows) {
    const b = BOARDS.find((v) => v.id === r.id);
    assert.ok(b, r.id); assert.ok(b.how?.length, `${r.id} has no cards`);
    assert.ok(r.what.length > 30 && r.first.length > 15 && r.what.length < 200 && r.first.length < 200, r.id);
  }
});
test('guide: people stand on the map it names', () => {
  const at = new Set(world.edges.map((e) => JSON.stringify(e)).filter((t) => t.includes('npc:') && t.includes('map:')).map((t) => `${t.match(/npc:([^"]+)/)[1]}@${world.mapNames[t.match(/map:(\d+)/)[1]]}`));
  for (const [who, map] of [['Scripticus', 'Blunder Hills'], ['Mr_Pigibank', 'Blunder Hills'], ['Grasslands_Gary', 'Blunder Hills'], ['Builder_Bird', 'Blunder Hills'], ['Glumlee', 'Tunnels Entrance'], ['Promotheus', 'Valley Of The Beans'], ['Dog_Bone', 'Encroaching Forest Villas'], ['Typhoon', 'Froggy Fields'], ['Cowbo_Jones', 'YumYum Grotto'], ['Postboy_Pablob', 'YumYum Grotto'], ['Hoggindaz', 'Frostbite Towndra'], ['Lord_of_the_Hunt', 'Trappers Folley'], ['Gobo', 'Outer World Town'], ['Rift_Ripper', 'The Untraveled Octopath'], ['Lafu_Shi', 'Spirit Village'], ['Toobus_Goobus', 'Shimmerfin Grove']]) {
    assert.ok(at.has(`${who}@${map}`), `${who} is not on ${map}`);
    assert.ok(text.includes(who.replace(/_/g, ' ')) && text.includes(map), `${who} or ${map} is not in the guide`);
  }
});
