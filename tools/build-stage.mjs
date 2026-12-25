// The painted places, the class cards, the small standing figures and the heavy lettering of the home screen, out of the installed game.
// Usage: node tools/build-stage.mjs [path to app.asar]   then: python tools/build-stage.py
// Writes to data/stage. The pictures belong to the game: data/ is git-ignored, and they only ship with the web build when --icons is given.
import fs from 'node:fs';
import zlib from 'node:zlib';
import { fromPackage, PACKAGE } from './game-reader.mjs';

const file = process.argv[2] || PACKAGE, src = fromPackage(file, 'distBuild/static/game/N.js').toString('utf8'), pak = fromPackage(file, 'distBuild/static/game/lib/default.pak');
const want = /^(data\/(\d+bg|Ccards\d+|CharFam\d+)\.png|graphics\/1x\/(background-(5|228|260|568)-0\.png|font-336\.(png|fnt)))$/; let n = 0;
fs.mkdirSync('data/stage', { recursive: true });
for (const [, at, name, size] of src.matchAll(/R0i(\d+)R1zR2R\d+(?:R3)?R4y\d+:assets%2F([^"]{1,90}?\.(?:png|fnt))R6i(\d+)/g)) {
  const real = decodeURIComponent(name); if (!want.test(real)) continue;
  let b = pak.subarray(+at, +at + +size); if (b[0] === 0x1f) b = zlib.gunzipSync(b);
  fs.writeFileSync(`data/stage/${real.replace(/.*\//, '')}`, b); n++;
}
if (n < 100) throw new Error(`only ${n} files found in this version of the game`);
console.log(`${n} files in data/stage`);
