// Builds engine/world.json: items, mobs, maps, and who drops / makes / needs what.
// Usage: node tools/build-world.mjs <path to an IdleonToolbox checkout>
// Reads only JSON data files from that checkout (GPL-3.0, see THIRD-PARTY.md). Never touches account data.
import fs from 'node:fs';
import path from 'node:path';

const src = process.argv[2];
if (!src) throw new Error('path to an IdleonToolbox checkout required');
const J = (f) => JSON.parse(fs.readFileSync(path.join(src, 'data', f + '.json'), 'utf8'));
const g = J('entity-graph'), sh = J('website-data/shared-data'), cards = J('website-data/cards'), items = J('website-data/items');
const nm = (s) => String(s ?? '').replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
// game text templates: stamp rows are CSV, and [ ] { } $ stand for numbers the game fills in
const prose = (d) => {
  const csv = d.split(',');
  if (csv.length > 11 && /^(add|decay|intervalAdd|bigBase|reduce)$/.test(csv[1])) d = csv[11].replace(/\{\}/g, '+').trim();
  return d.replace(/[[\]{}$#]+/g, 'X').replace(/\s+/g, ' ').trim();
};
const caps = (s) => (s === s.toUpperCase() && /[A-Z]{3}/.test(s) ? s.toLowerCase().replace(/(^|\s)\S/g, (c) => c.toUpperCase()) : s);
const icon = (p) => (/^\/data\/([\w-]+)\.png$/.exec(p || '') || [])[1] || '';
const KEEP = new Set(['item', 'monster', 'map', 'npc', 'quest', 'shop', 'station', 'chip', 'jewel', 'meal', 'spice', 'prayer', 'building', 'vault', 'god', 'artifact', 'jade', 'vial', 'bubble', 'statue', 'atom', 'dream', 'sailingisland', 'seed', 'researchsquare', 'observation', 'mineheadupgrade', 'mineheadopponent', 'sushiupgrade', 'sushi', 'jellyupgrade', 'menagerieunlock', 'menagerieboost', 'grimoireupgrade', 'compassupgrade', 'tesseractupgrade', 'armoryupgrade', 'legendtalent', 'zenithupgrade', 'armorset', 'achievement', 'totem', 'sneakfloor', 'ninjaitem', 'talent', 'class', 'marketupgrade', 'petupgrade', 'coveupgrade', 'bundle', 'spelunktunnel', 'spelunkupgrade', 'orbletupgrade']);

const nodes = {};
for (const [k, n] of Object.entries(g.nodes)) {
  if (!KEEP.has(n.kind)) continue;
  const o = { n: caps(nm(n.name)) };
  const ic = n.kind === 'monster' ? (cards[n.rawName] ? 'Cards' + cards[n.rawName].cardIndex : '') : icon(n.icon);
  if (ic) o.i = ic;
  if (n.kind === 'item') {
    const it = items[n.rawName];
    o.c = nm(n.category).toLowerCase();
    const d = it ? [1, 2, 3, 4, 5, 6, 7, 8].map((i) => it['desc_line' + i]).filter((v) => v && v !== 'Filler').map(nm).join(' ') : nm(n.description);
    if (d) o.d = prose(d).slice(0, 260);
  } else if (n.description) o.d = prose(nm(n.description)).slice(0, 200);
  if (n.kind === 'monster') {
    if (n.location) { o.m = n.location.mapIndex; o.w = n.location.world; }
    if (n.stats?.health) o.hp = n.stats.health;
    if (n.stats?.respawn) o.rs = n.stats.respawn;
    o.c = nm(n.category).toLowerCase();
  }
  if (n.kind === 'map') { const w = /World (\d)/.exec(n.category || ''); if (w) o.w = +w[1]; }
  if (n.kind === 'npc' && n.world) o.w = n.world;
  nodes[k] = o;
}

const REL = { craftedFrom: 'craft', rewards: 'reward', requires: 'need', sells: 'sell', buys: 'buy', refinedFrom: 'refine', produces: 'make', upgradedWith: 'up', yields: 'yield', harvests: 'trap', gathers: 'gather', locatedIn: 'in', spawns: 'spawn', gives: 'gives', hosts: 'hosts', hasShop: 'hasshop', setPiece: 'set', connectsTo: 'road' };
const edges = [], drops = {};
for (const e of g.edges) {
  if (!nodes[e.from] || !nodes[e.to]) continue;
  const m = e.meta || {};
  if (e.rel === 'drops') {
    // the same item can sit in several drop tables of one mob: add the expected amount up
    const k = `${e.from}|${e.to}`, d = (drops[k] ||= { per: 0, best: 0, q: 0 });
    d.per += (m.effectiveChance || 0) * (m.quantity || 1);
    if ((m.effectiveChance || 0) > d.best) { d.best = m.effectiveChance; d.q = m.quantity || 1; }
    if (m.questLink && m.questLink !== 'N/A') d.quest = 1;
  } else if (REL[e.rel]) edges.push([REL[e.rel], e.from, e.to, m.quantity ?? m.amount ?? m.price ?? m.baseCost ?? m.chance ?? m.efficiencyReq ?? m.count ?? 0]);
}
for (const [k, d] of Object.entries(drops)) { const [a, b] = k.split('|'); edges.push(['drop', a, b, +d.per.toPrecision(4), +d.best.toPrecision(4), d.q]); }

const out = {
  nodes, edges,
  // map index -> every mob standing there, and its portals
  portalDest: sh.mapPortalDestinations,
  mapNames: Object.fromEntries(Object.entries(sh.mapNames).map(([k, v]) => [k, nm(v)])),
  observations: sh.researchOccurrences.map((o) => ({ name: nm(o.name), lv: o.researchLvReq, map: o.mapId, x: o.x, y: o.y, threshold: o.threshold, desc: nm(o.description) })),
  meals: sh.cookingMenu.map((m) => ({ name: nm(m.name), req: m.cookReq, eff: nm(m.effect), raw: m.rawName, base: m.baseStat })),
  spices: sh.spiceNames.map(nm),
  trapping: sh.trappingInfo,
  atlas: Object.fromEntries(Object.entries(J('map-atlas')).map(([k, a]) => [k, { w: a.w, h: a.h, exits: (a.exits || []).map((e) => [e.box[0], e.box[1]]) }])),
};
const file = path.join(import.meta.dirname, '../engine/world.json');
fs.writeFileSync(file, JSON.stringify(out));
console.log('engine/world.json', fs.statSync(file).size, 'bytes', Object.keys(nodes).length, 'nodes', edges.length, 'edges');
