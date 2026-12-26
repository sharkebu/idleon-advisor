// Writes engine/live-data.mjs from the game installed on this PC: node tools/build-live.mjs [path to app.asar]
// Holds the random event maps, the event shop, the two weekly votes and what each premium hat gives.
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { fromPackage, readGame, PACKAGE } from './game-reader.mjs';

const src = fromPackage(process.argv[2] || PACKAGE, 'distBuild/static/game/N.js').toString('utf8');
const { lists, added } = readGame(src), L = Object.assign({}, ...Object.values(lists)), N = (v) => (Number.isFinite(+v) ? +v : 0);
const T = (v) => String(v).replace(/[⺀-鿿가-힯豈-﫿]/g, '').replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
const must = (v, what) => { if (!v?.length) throw new Error(`The game no longer has ${what}.`); return v; };
const mapId = (scene) => { const i = L.MapName.indexOf(scene); if (i < 0) throw new Error(`No map is called ${scene}.`); return i; };
const threes = (l) => must(l, 'a vote list').reduce((a, v, i) => (i % 3 ? a : [...a, [T(v), N(l[i + 1])]]), []);

const shop = must(L.NinjaInfo?.[39], 'the event shop'), rotation = must(/"EventShop_Rotation"==\w+\)return"([\d,]+)"/.exec(src)?.[1], 'the event shop rotation').split(',').map(Number);
const mobs = new Map(added.addNewMonster);
const out = {
  prizes: [82, 83, 84, 85, 86].map((i) => must(L.RANDOlist?.[i], 'the event prizes').map((id) => [id, N(L.RandoMap?.[id])])),
  fights: L.MapAFKtarget.reduce((a, m, i) => (mobs.get(m)?.AFKtype === 'FIGHTING' ? [...a, [i, m]] : a), []), // the maps whose kills Zow and Chow count
  eventMaps: [68, 69, 70].map((i) => must(L.RANDOlist?.[i], 'the event maps').map(mapId)),
  shop: shop.reduce((a, v, i) => { if (i % 2 === 0) { const [n, d] = T(v).split(/ ?@ ?/); a.push([n, d || '', N(shop[i + 1])]); } return a; }, []),
  rotation, ballot: threes(L.NinjaInfo[38]), merit: threes(L.NinjaInfo[41]), hats: {},
};
const defs = new Map(added.addNewEquip), def = (id) => { const d = defs.get(id); return d && Object.assign({}, ...Object.values(d).filter((v) => v && typeof v === 'object')); };
const STATS = { Weapon_Power: 'Weapon Power', STR: 'STR', AGI: 'AGI', WIS: 'WIS', LUK: 'LUK', Defence: 'Defence' };
const catalog = JSON.parse(fs.readFileSync('app/catalog.json', 'utf8'));
for (const id of catalog.hats) {
  const d = def(id); if (!d) continue;
  const b = Object.entries(STATS).filter(([k]) => N(d[k])).map(([k, n]) => [n, N(d[k])]);
  for (const q of [1, 2]) if (N(d[`UQ${q}val`])) b.push([T(d[`UQ${q}txt`]), N(d[`UQ${q}val`])]);
  out.hats[id] = b;
}
if (Object.values(out.hats).filter((b) => b.length).length < 80) throw new Error(`Only ${Object.values(out.hats).filter((b) => b.length).length} hats have bonuses.`);
fs.writeFileSync('engine/live-data.mjs', `// Made by tools/build-live.mjs from the installed game. Do not edit by hand.\nexport default ${JSON.stringify(out)};\n`);
console.log(`events ${out.eventMaps.map((m) => m.length)}, shop ${out.shop.length}, rotation ${rotation.length}, ballot ${out.ballot.length}, merit ${out.merit.length}, hats ${Object.keys(out.hats).length}`);

// their pictures, out of the game's own picture file; data/ is git-ignored
const pak = fromPackage(process.argv[2] || PACKAGE, 'distBuild/static/game/lib/default.pak'), want = out.shop.map((_, i) => `EventShopBuy${i}`);
let pictures = 0;
for (const n of want) {
  const m = new RegExp(`R0i(\\d+)R1zR2R3R4y\\d+:assets%2Fdata%2F${n}\\.pngR6i(\\d+)`).exec(src), z = m && pak.subarray(+m[1], +m[1] + +m[2]), b = z?.[0] === 0x1f ? gunzipSync(z) : z;
  if (b?.subarray(1, 4).toString() === 'PNG') { fs.writeFileSync(`data/icons/${n}.png`, b); pictures++; }
}
console.log(`${pictures} of ${want.length} pictures`);
