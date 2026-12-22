// Builds app/catalog.json: names, caps and curves the engine needs to read a save.
// Usage: node tools/build-catalog.mjs <path to an IdleonToolbox checkout>
// Only reads JSON data files from that checkout (GPL-3.0, see THIRD-PARTY.md). Never touches account data.
import fs from 'node:fs';
import path from 'node:path';

const src = process.argv[2];
if (!src) throw new Error('path to an IdleonToolbox checkout required');
const J = (f) => JSON.parse(fs.readFileSync(path.join(src, 'data/website-data', f + '.json'), 'utf8'));
const sh = J('shared-data');
const nm = (s) => String(s ?? '').replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
const ti = (s) => nm(s).toLowerCase().replace(/(^|[\s(/-])\S/g, (c) => c.toUpperCase());
const arr = (o) => (Array.isArray(o) ? o : Object.values(o));
const fix = (a, f) => arr(a).map(f);
const at = (s) => nm(s).replace(/@/g, ' ').replace(/\s+/g, ' ');
// the game writes owned upgrades as one letter each; the order of the letters is a plain list in the source
function letters(file) {
  const m = /number2letter = (\[[\s\S]*?\])/.exec(fs.readFileSync(file, 'utf8'));
  return [...m[1].matchAll(/(["'])(.*?)\1/g)].map((v) => v[2]);
}
const tomeRank = sh.ninjaExtraInfo[32];

const cat = {
  tome: sh.tomeData.map((t, i) => {
    const r = tomeRank.indexOf(String(i));
    return {
      name: nm(t.name).replace(/\(Tap for more info\)/, '').trim(), x1: t.x1, x2: t.x2, x3: t.x3,
      req: 40 * r + 5 * Math.max(0, r - 35) + 10 * Math.max(0, r - 60) + 10 * Math.max(0, r - 80) + 15 * Math.max(0, r - 100) + 350,
    };
  }),
  dungeonRankReq: J('randomList')[29].map(Number),
  cards: Object.fromEntries(Object.values(J('cards')).map((c) => [c.rawName, [c.perTier, nm(c.displayName), nm(c.effect), nm(c.category)]])),
  mapPortals: sh.mapPortals, mapNames: sh.mapNames, mapEnemies: sh.mapEnemies,
  deathNote: sh.deathNote.map((d) => ({ raw: d.rawName, name: nm(d.name), world: d.world })),
  pets: J('petStats').map((w) => w.map((p) => ({ name: nm(p.monsterName), passive: nm(p.passive) }))),
  stamps: Object.fromEntries(Object.entries(J('stamps')).map(([k, v]) => [k, arr(v).map((s) => ({ name: nm(s.displayName), effect: nm(s.effect), req: s.reqItemMultiplicationLevel, item: nm(s.itemReq?.[0]?.name) }))])),
  statues: fix(sh.statues, (s) => ({ name: ti(s.name), effect: at(s.effect) })),
  vault: fix(sh.upgradeVault, (u) => ({ name: nm(u.name), max: u.maxLevel, x5: u.x5, unlock: u.unlockLevel, desc: nm(u.description) })),
  grimoire: fix(sh.grimoire, (u) => ({ name: nm(u.name), max: u.x4, unlock: u.unlockLevel, desc: nm(u.description) })),
  tesseract: fix(sh.tesseract, (u) => ({ name: nm(u.name), max: u.x4, unlock: u.x6, desc: nm(u.description) })),
  compass: fix(J('compass'), (u) => ({ name: nm(u.name), max: u.x4, desc: nm(u.description) })),
  armory: fix(J('armoryUpgrades'), (u) => ({ name: nm(u.name), max: u.maxLevel, desc: at(u.description), unlock: u.unlockTotalLevels })),
  bubbles: ['power', 'quicc', 'high-iq', 'kazam'].map((c) => arr(J('cauldrons')[c]).map((b) => ({ name: ti(b.bubbleName), func: b.func, x1: b.x1, x2: b.x2, desc: at(b.desc), item: nm(b.itemReq?.[0]?.name) }))),
  vials: fix(J('vials'), (v) => ({ name: ti(v.name), desc: at(v.desc), item: nm(v.itemReq?.[0]?.name) })),
  sigils: fix(sh.sigils, (s) => ({ name: ti(s.name), eff: nm(s.effect) })),
  prayers: fix(sh.prayers, (p) => ({ name: nm(p.name), max: p.maxLevel, wave: p.unlockWave, zone: p.unlockZone, eff: nm(p.effect) })),
  saltLicks: fix(sh.saltLicks, (s) => ({ name: nm(s.desc), max: s.maxLevel })),
  atoms: fix(sh.atomsInfo, (a) => ({ name: nm(a.name), desc: at(a.desc) })),
  towers: Object.entries(sh.towers).map(([k, t]) => ({ name: nm(k), index: t.index, max: t.maxLevel })),
  refinery: fix(sh.refinery, (r) => nm(r.saltName)),
  labBonuses: fix(sh.labBonuses, (b) => ({ name: nm(b.name), desc: at(b.description) })),
  jewels: fix(sh.jewels, (j) => ({ name: nm(j.name), effect: at(j.effect) })),
  gods: fix(sh.gods, (g) => ({ name: nm(g.name), major: nm(g.majorBonus), blessing: nm(g.blessing) })),
  bribes: fix(sh.bribes, (b) => nm(b.name)),
  arcade: fix(sh.arcadeShop, (a) => nm(a.effect)),
  superbits: fix(sh.superbitsUpgrades, (s) => ({ name: nm(s.name), desc: nm(s.description) })),
  equinox: fix(sh.equinoxUpgrades, (e) => ({ name: nm(e.name), max: e.maxLevel, desc: nm(e.description) })),
  clouds: fix(sh.equinoxChallenges, (e) => ({ label: nm(e.label), goal: e.goal, reward: nm(e.reward) })),
  jade: fix(sh.jadeUpgrades, (j) => ({ name: nm(j.name), desc: at(j.description) })),
  legend: fix(sh.legendTalents, (l) => ({ name: nm(l.name), max: l.x1, desc: at(l.description) })),
  spelunkShop: fix(sh.spelunkingUpgrades, (u) => ({ name: nm(u.name), desc: at(u.description), max: u.x3 })),
  coral: fix(sh.coralReef, (c) => ({ name: nm(c.name), max: c.x2 })),
  zenith: fix(sh.zenithMarket, (z) => ({ name: ti(z.name), max: z.x3, x1: z.x1, x2: z.x2, desc: nm(z.description) })),
  rift: fix(sh.riftInfo, (r) => ({ mob: nm(r.monsterName), task: at(r.task) })),
  artifacts: fix(J('artifacts'), (a) => ({ name: nm(a.name), desc: at(a.description) })),
  exotic: fix(sh.exoticMarketInfo, (e) => ({ name: ti(e.name), bonus: nm(e.bonus) })),
  minehead: fix(sh.mineheadUpgrades, (m) => ({ name: nm(m.name), max: m.x4, desc: at(m.description) })),
  jelly: sh.jellyUpgrades.map((j) => ({ name: nm(j[0]), max: +j[1], desc: at(j[5]) })),
  sushi: sh.sushiUpgrades.map((s) => ({ name: nm(s[0]), max: +s[1], desc: at(s[5]) })),
  grid: J('researchGridSquares').map((g) => ({ name: nm(g.name), max: g.maxLv, desc: at(g.description) })),
  summon: fix(J('summoningUpgrades'), (u) => ({ name: nm(u.name), max: u.maxLvl, colour: u.colour, desc: at(u.bonus) })),
  tasks: J('tasks').map((w) => arr(w).map((t) => nm(t.name))),
  merits: sh.merits.map((w) => arr(w).map((m) => ({ d: nm(m.descLine1) + ' ' + nm(m.descLine2), max: m.totalLevels, cost: m.meritCost }))),
  ach: J('achievements').map((a) => [nm(a.name), a.quantity, nm(a.desc), (a.rewards || []).map(nm).join(', '), !(a.visualIndex === -1 || /FILLER/.test(a.name))]),
  starSigns: sh.starSigns.length,
  postOffice: fix(sh.postOffice, (p) => nm(p.name)),
  companions: J('companions').map((c) => ({ name: nm(c.name), effect: nm(c.effect), raw: c.rawName })),
  classes: arr(sh.classes).map(nm),
  schematics: fix(sh.holesBuildings, (h) => ({ name: nm(h.name), desc: at(h.description) })),
  sets: fix(sh.equipmentSets, (s) => ({ raw: s.setName, name: ti(s.setName), desc: nm(s.description) })),
  charms: fix(sh.pristineCharms, (p) => ({ name: nm(p.name), bonus: nm(p.bonus) })),
  gems: Object.fromEntries(J('gemShop').flatMap((g) => Object.values(g.sections).flat()).filter((g) => g.displayName !== 'NAME_OF_ITEM' && g.cost).map((g) => [g.globalIndex, [ti(g.displayName), g.maxPurchases, g.cost, g.costIncrement || 0]])),
  goldFoods: sh.ninjaExtraInfo[29].filter((v) => !/^-?\d+$/.test(v)),
  meals: J('../website-data/shared-data').cookingMenu.length,
  flurbo: fix(sh.dungeonFlurboStats, (d) => nm(d.effect)),
  market: fix(sh.marketInfo, (m) => ti(m.name)),
  mobNames: Object.fromEntries(Object.entries(J('monsters')).map(([k, m]) => [k, nm(m.Name)])),
  itemNames: Object.fromEntries(Object.entries(J('items')).map(([k, v]) => [k, nm(v.displayName)])),
  // the mining expansion of December 2026: [name, base cost, cost growth, bonus per level, effect] for five upgrades on each of seven munchers
  munchers: sh.oreMunchers.map((m) => m.map((u) => [nm(u.name), u.baseCost, u.costGrowth, u.bonus, nm(u.description)])),
  // Resource Fund: per tab the effects and the purchases [name, item, cost, effect index, amount]
  fund: J('resourceFund').map((t) => ({ effects: t.bonuses.map(nm), buys: t.upgrades.map((u) => [nm(u.name), u.rawName, u.cost, u.kind, u.bonus]) })),
  // hats the Hat Rack takes, capes the Cape Vine takes
  hats: Object.entries(J('items')).filter(([, v]) => v.Type === 'PREMIUM_HELMET' && v.typeGen === 'aHelmetMTX' && Number(v.lvReqToCraft) !== 69420).map(([k]) => k),
  capes: Object.entries(J('items')).filter(([, v]) => v.typeGen === 'aCape' && Number(v.lvReqToCraft) !== 69420).map(([k]) => k),
  knockouts: J('randomList')[104],
  letters: letters(path.join(src, 'utility/helpers.js')),
  event: { code: sh.gameTables.eventStatus?.code || '', end: sh.gameTables.eventStatus?.endTime || 0 },
  slab: J('slab'),
};
fs.writeFileSync('app/catalog.json', JSON.stringify(cat));
console.log('app/catalog.json', fs.statSync('app/catalog.json').size, 'bytes');
