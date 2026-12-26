// Younger accounts, made from a grown one: the same save with everything of later worlds taken out and the rest scaled down.
// The app is used by people in every world, and one real account can only show what the end looks like.
import { decode } from '../../engine/parse.mjs';
import { node } from '../../engine/world.mjs';

// the save's keys, by the world that opens the system
export const KEYS = {
  2: ['CauldronInfo', 'CauldUpgLVs', 'CauldUpgXPs', 'CauldronBubbles', 'CauldronJobs0', 'CauldronJobs1', 'CauldronP2W', 'PostOfficeInfo0', 'PostOfficeInfo1', 'PostOfficeInfo2', 'ArcadeUpg', 'ObolInvOr', 'ObolInvOwn', 'ObolEqO1', 'ObolEqO2', 'ObolEqMAPz1', 'CYObolFragments', 'CYDeliveryBoxComplete', 'CYDeliveryBoxStreak', 'CYDeliveryBoxMisc', 'KRbest'],
  3: ['Refinery', 'Print', 'PrinterXtra', 'TotemInfo', 'SaltLick', 'PrayOwned', 'FlagU', 'FlagP', 'CogO', 'CogM', 'Tower', 'Atoms', 'Shrine', 'WeeklyBoss', 'Dream'],
  4: ['Cooking', 'CookMaster', 'Meals', 'Ribbon', 'Breeding', 'Pets', 'PetsStored', 'Lab', 'Territory', 'Rift'],
  5: ['Gaming', 'GamingSprout', 'Sailing', 'Captains', 'Boats', 'SailChests', 'Divinity', 'Holes', 'Jars'],
  6: ['Ninja', 'Summon', 'FarmPlot', 'FarmRank', 'FarmCrop', 'FarmUpg', 'Grimoire', 'Tess', 'Arcane', 'Compass'],
  7: ['Spelunk', 'Research', 'Bubba', 'Sushi', 'Menagerie', 'RoyalMaps', 'RoyalG'],
};
const PER_CHAR = { 3: ['Prayers', 'PldTraps'], 4: [], 2: ['ObolEqO0', 'ObolEqMAP'] };
// skill numbers in Lv0: mining, smithing, chopping | fishing, alchemy, catching | trapping, construction, worship | ...
const SKILL_WORLD = [1, 1, 1, 1, 2, 2, 2, 3, 3, 3, 4, 4, 4, 5, 5, 5, 6, 6, 6, 7, 7, 7];
const GATES = { Builder_Bird1: 1, Constructor_Crow1: 2, Carpenter_Cardinal1: 3 }; // these open the next world
export const AGES = {
  'first day': { w: 1, chars: 1, lv: 7, cls: [1], part: 0.004 },
  'world 1': { w: 1, chars: 3, lv: 28, cls: [7, 19, 31], part: 0.02 },
  'world 2': { w: 2, chars: 5, lv: 55, cls: [8, 9, 20, 32, 7], part: 0.06 },
  'world 3': { w: 3, chars: 7, lv: 110, cls: [10, 12, 22, 34, 8, 20, 32], part: 0.15 },
  'world 4': { w: 4, chars: 8, lv: 170, cls: [10, 12, 22, 25, 34, 36, 8, 20], part: 0.25 },
  'world 5': { w: 5, chars: 9, lv: 250, cls: [10, 12, 22, 25, 34, 36, 3, 8, 20], part: 0.4 },
  'world 6': { w: 6, chars: 10, lv: 400, part: 0.6 },
};

const isObj = (v) => !!v && typeof v === 'object';
const scale = (v, f) => (typeof v === 'number' ? (v > 1 ? Math.max(1, Math.floor(v * f)) : v) : typeof v === 'string' && /^-?\d+(\.\d+)?(e[+-]?\d+)?$/i.test(v) ? scale(Number(v), f) : Array.isArray(v) ? v.map((x) => scale(x, f)) : isObj(v) ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, scale(x, f)])) : v);
const zero = (v) => (typeof v === 'number' ? (v < 0 ? v : 0) : typeof v === 'string' ? (/^-?[\d.]/.test(v) ? 0 : 'Blank') : Array.isArray(v) ? v.map(zero) : isObj(v) ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, zero(x)])) : v);

// how: 'gone' leaves the keys of later worlds out, 'zero' keeps their shape with nothing in it. Real saves do both.
export function young(json, C, age, how = 'zero') {
  const a = AGES[age], src = JSON.parse(json), full = src.data?.OptLacc ? { ...src, ...src.data } : src, late = new Set(), s = {};
  for (const [w, ks] of Object.entries(KEYS)) if (w > a.w) ks.forEach((k) => late.add(k));
  for (const k in full) {
    const per = /^(.*)_(\d+)$/.exec(k);
    if (per && +per[2] >= a.chars) continue;
    if (k === 'data') continue;
    const v = decode(full[k]);
    if (late.has(k)) { if (how === 'zero') s[k] = zero(v); continue; }
    s[k] = v;
  }
  for (const k of [...Object.entries(KEYS).filter(([w]) => w <= a.w).flatMap(([, l]) => l), 'StampLv', 'StampLvM', 'ForgeLV', 'BribeStatus', 'UpgVault', 'GreenStacks', 'ChestQuantity', 'Guild', 'DungUpg', 'TaskZZ0', 'TaskZZ1', 'TaskZZ2', 'TaskZZ3', 'TaskZZ4', 'TaskZZ5', 'FamValColosseumHighscores', 'FamValMinigameHiscores', 'CYKeysAll', 'MapBon'])
    if (s[k] != null && !late.has(k)) s[k] = scale(s[k], a.part);
  s.OptLacc = s.OptLacc.map((v, i) => (i < 60 ? (typeof v === 'number' ? Math.floor(v * a.part) : v) : 0));
  s.MoneyBANK = 10 ** (2 + a.w * 2.2); s.GreenStacks = []; s.CYWorldTeleports = 3; s.BribeStatus = (s.BribeStatus || []).map((_, i) => (i < a.w * 6 ? 1 : 0));
  const near = (id) => { const n = node('item:' + id); return n && (n.w == null || n.w <= a.w); };
  const keep = (s.ChestOrder || []).map((id, i) => [id, s.ChestQuantity[i]]).filter(([id]) => near(id)).slice(0, 10 + a.w * 28);
  s.ChestOrder = keep.map((r) => r[0]); s.ChestQuantity = keep.map((r) => r[1]);
  s.Cards1 = (s.Cards1 || []).filter(near).slice(0, 20 + a.w * 130);
  s.Cards0 = Object.fromEntries(Object.entries(s.Cards0 || {}).filter(([m]) => (node('monster:' + m)?.w ?? 1) <= a.w).map(([m, n]) => [m, Math.floor(n * a.part)]));
  if (s.playerNames) s.playerNames = s.playerNames.slice(0, a.chars);
  // what belongs to the endgame although its key is old: new ores, rank points of later worlds, a pile of boss keys
  s.ChestQuantity = s.ChestQuantity.map((q, i) => (/^Ore\d/.test(s.ChestOrder[i]) ? 0 : q));
  s.TaskZZ2 = (s.TaskZZ2 || []).map((l, w) => (w + 1 > a.w || a.lv < 20 ? zero(l) : l)); s.TaskZZ4 = (s.TaskZZ4 || []).map((v, w) => (w > a.w || a.lv < 20 ? 0 : v));
  s.CYKeysAll = (s.CYKeysAll || []).map((v, w) => (w + 1 >= a.w ? 0 : Math.min(v, 30)));
  delete s.charNames; delete s.companions; delete s.companion;
  for (let i = 0; i < a.chars; i++) {
    const lv = Math.max(1, Math.round(a.lv * (1 - i * 0.06)));
    s[`Lv0_${i}`] = s[`Lv0_${i}`].map((v, k) => (k === 0 ? lv : (SKILL_WORLD[k] ?? 7) > a.w ? (how === 'zero' ? -1 : 0) : Math.max(1, Math.min(v, Math.round(lv * 0.6)))));
    if (a.cls) s[`CharacterClass_${i}`] = a.cls[i % a.cls.length];
    s[`CurrentMap_${i}`] = (a.w - 1) * 50 + 1 + (i % 5);
    s[`AFKtarget_${i}`] = Object.keys(C.mapEnemies).find((m) => C.mapEnemies[m] === s[`CurrentMap_${i}`]) || 'Nothing';
    for (const [w, ks] of Object.entries(PER_CHAR)) if (w > a.w) for (const k of ks) if (s[`${k}_${i}`] != null) { if (how === 'zero') s[`${k}_${i}`] = zero(s[`${k}_${i}`]); else delete s[`${k}_${i}`]; }
    // portals: nothing killed yet on maps of later worlds, half done in this one
    s[`KLA_${i}`] = s[`KLA_${i}`].map((v, m) => { const need = (C.mapPortals?.[m] || []).map(Number); return need.length && Math.floor(m / 50) + 1 > a.w ? need : need.length && Math.floor(m / 50) + 1 === a.w && m % 50 > 6 ? need : v; });
    s[`SL_${i}`] = Object.fromEntries(Object.entries(s[`SL_${i}`] || {}).filter(([t]) => +t < 100 || a.w > 3).map(([t, n]) => [t, Math.max(1, Math.floor(n * a.part))]));
    for (const k of ['QuestComplete', 'QuestStatus']) if (s[`${k}_${i}`]) s[`${k}_${i}`] = Object.fromEntries(Object.entries(s[`${k}_${i}`]).map(([q, v]) => { const n = node('npc:' + q.replace(/\d+$/, '')); return [q, k === 'QuestComplete' && ((n?.w ?? 1) >= a.w || GATES[q] >= a.w) ? -1 : v]; }));
    s[`StatueLevels_${i}`] = scale(s[`StatueLevels_${i}`], a.part);
  }
  return JSON.stringify(s);
}
