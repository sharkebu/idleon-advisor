// The seven world map pictures and where every map sits on them, out of the installed game.
// Usage: node tools/build-atlas.mjs [path to app.asar]
// Writes engine/atlas.json (positions only) and data/icons/UImap1..7.png. The pictures belong to the game: data/ is
// git-ignored, and they only ship with the web build when --icons is given.
import fs from 'node:fs';
import zlib from 'node:zlib';
import { fromPackage, readGame, PACKAGE } from './game-reader.mjs';

const file = process.argv[2] || PACKAGE, src = fromPackage(file, 'distBuild/static/game/N.js').toString('utf8'), { lists } = readGame(src);
const L = Object.assign({}, ...Object.values(lists)), D = L.MapDetails, mob = L.MapAFKtarget, side = L.MapAFKtargetSide;
if (!Array.isArray(D)) throw new Error('MapDetails was not readable in this version of the game');
// the picture is drawn at 75, 27 and the middle of a map dot is 16, 12 from its corner
const out = { w: 811, h: 433, at: {} };
D.forEach((d, m) => { const p = d?.[2]; if (m >= 350 || !p || !(+p[0] < 850) || !(+p[1] < 460)) return; const ok = (v) => (v && !/^(_|Nothing|0)$/.test(String(v)) ? String(v) : ''); out.at[m] = [+p[0] - 59, +p[1] - 15, ok(mob?.[m]), ok(side?.[m]?.[0])]; });
if (Object.keys(out.at).length < 140) throw new Error(`only ${Object.keys(out.at).length} maps found`);
fs.writeFileSync('engine/atlas.json', JSON.stringify(out));

const pak = fromPackage(file, 'distBuild/static/game/lib/default.pak'); let n = 0;
fs.mkdirSync('data/icons', { recursive: true });
for (const [, at, name, size] of src.matchAll(/R0i(\d+)R1zR2R3R4y\d+:assets%2Fdata%2F(UImap[1-7])\.pngR6i(\d+)/g)) {
  let b = pak.subarray(+at, +at + +size); if (b[0] === 0x1f) b = zlib.gunzipSync(b);
  if (b.toString('latin1', 1, 4) !== 'PNG') throw new Error(`${name} is not a picture`);
  fs.writeFileSync(`data/icons/${name}.png`, b); n++;
}
console.log(`${Object.keys(out.at).length} maps placed, ${n} pictures`);
