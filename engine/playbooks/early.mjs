// Playbooks for Worlds 1 and 2. Every step is a function of the save (see engine/context.mjs).
// The tables below are game data (costs, recipes, constellation goals), never player data.
import { cheapStamps } from '../boards/w1.mjs';
const VAULT_COST = [[8, 1.025], [14, 1.15], [10, 1.05], [15, 1.2], [25, 1.15], [40, 1.3], [90, 1.18], [777, 1.1], [777, 1.1], [777, 1.1], [170, 7.5], [200, 1.35], [250, 1.08], [300, 1.3], [300, 4.5], [1000, 6], [500, 1.2], [650, 1.28], [700, 1.17], [800, 1.25], [900, 1.1], [400, 1.1], [1150, 1.12], [1200, 1.55], [1300, 1.15], [1500, 1.28], [1600, 1.15], [1800, 1.13], [2000, 1.06], [2100, 1.06], [2200, 1.06], [3000, 1.1], [10000, 1.65], [5000, 4], [8000, 1.35], [15000, 1.5], [3000000, 1.85], [36000, 1.7], [55000, 1.35], [85000, 1.1], [120000, 1.14], [170000, 1.5], [245000, 25], [400000, 1.35], [50000000, 1], [580000, 1.1], [700000, 1.15], [1100000, 2.5], [1500000, 1.65], [2200000, 1.08], [3500000, 1.06], [5500000, 2.1], [100000000, 1], [15000000, 1.08], [25000000, 1.2], [40000000, 1.1], [70000000, 1.15], [112000000, 1.25], [175000000, 1.13], [300000000, 1.1], [600000000, 1.14], [1500000000, 2], [10000000000, 1.33], [25000000000, 1.2], [45000000000, 1.33], [90000000000, 1.23], [150000000000, 1.33], [300000000000, 1.25], [550000000000, 1.22], [850000000000, 1.33], [1200000000000, 4], [4600000000000, 1.33], [7500000000000, 1.35], [9000000000000, 3.15], [15000000000000, 15], [25000000000000, 1.35], [45000000000000, 3.5], [100000000000000, 1.33], [220000000000000, 1.23], [450000000000000, 40], [2000000000000000, 1.5], [6500000000000000, 1.22], [15000000000000000, 1.3], [65000000000000000, 1.2], [300000000000000000, 1.3], [2500000000000000000, 2.5], [40000000000000000000, 4], [200000000000000000000, 1.2], [5e+21, 1.3], [1.5e+22, 3.25]];
const SIGIL_COST = [[2, 100, 50000, 250000, 10000000], [3, 150, 60000, 300000, 20000000], [5, 200, 70000, 400000, 30000000], [8, 300, 90000, 500000, 50000000], [15, 700, 100000, 600000, 60000000], [24, 1250, 130000, 700000, 100000000], [60, 2500, 160000, 1000000, 250000000], [120, 4000, 200000, 1400000, 70000000], [250, 7000, 240000, 1700000, 200000000], [500, 10000, 280000, 2200000, 300000000], [700, 12000, 320000, 2600000, 600000000], [1300, 14000, 400000, 3000000, 1250000000], [2100, 15000, 420000, 3500000, 2500000000], [3000, 25000, 450000, 4300000, 6000000000], [4500, 33000, 480000, 5500000, 12000000000], [6300, 42000, 520000, 6700000, 25000000000], [7000, 50000, 560000, 8200000, 40000000000], [8000, 60000, 600000, 10000000, 60000000000], [9000, 70000, 650000, 12000000, 100000000000], [12000, 80000, 700000, 14000000, 200000000000], [17000, 120000, 750000, 15000000, 350000000000], [23000, 160000, 900000, 16000000, 500000000000], [26000, 200000, 1200000, 17000000, 700000000000], [30000, 250000, 2000000, 20000000, 1000000000000]];
const ZENITH_COST = [[1, 1.14, 250], [2, 6, 5], [5, 1.09, 200], [8, 1.17, 100], [15, 1.5, 25], [50, 1.7, 25], [250, 1.25, 50], [1000, 1.15, 100], [5000, 1.125, 30], [10000, 1.115, 100], [25000, 1.41, 100], [10000000, 1.25, 50]];
const CONSTELLATIONS = [
  ["A-1",0,0,4,3,"Reach Lv 30 on four players"],
  ["A-2",1,31,1,3,"AFK here for 1+ hours."],
  ["A-3",2,14,4,3,"Reach this star on 4 players"],
  ["A-4",3,28,3,4,"Reach this star on 3 players"],
  ["A-5",4,9,3,5,"Defeat Dr. Defecaus on 3 players"],
  ["A-6",5,7,1,3,"Reach this star as any Archer Class"],
  ["A-7",6,19,2,3,"AFK here for 2+ hours on 2 players"],
  ["A-8",7,36,3,4,"Clear the colosseum on 3 players"],
  ["A-9",8,29,3,5,"Defeat Amarok in under 20 seconds on 3 players"],
  ["A-10",9,11,1,4,"Reach this star as any Mage Class"],
  ["B-1",12,52,3,4,"Reach this star on 3 players"],
  ["B-2",13,55,1,4,"Reach this star as any Mage Class"],
  ["B-3",14,57,3,4,"AFK here for 4+ hours on 3 players"],
  ["B-4",15,60,4,5,"Reach this star on 4 players"],
  ["B-5",16,68,4,3,"Clear the colosseum on 4 players"],
  ["B-6",17,66,1,5,"Defeat Efaunt as any Beginner Class"],
  ["B-7",18,63,3,3,"AFK here for 8+ hours on 3 players"],
  ["B-8",19,50,4,4,"Reach Lv 65 on four players"],
  ["C-1",23,100,6,6,"Reach Lv 90 on 6 players"],
  ["C-2",24,101,4,4,"Defeat a sheepie barehanded on four players"],
  ["C-3",25,102,5,4,"Reach Lv 15 trapping on five players"],
  ["C-4",26,105,3,4,"AFK for 16+ hrs on 3 players"],
  ["C-5",27,107,4,5,"Reach wave 11 on 4 players"],
  ["C-6",28,109,9,5,"AFK for 10+ hrs on 9 players"],
  ["C-7",29,113,6,6,"Reach this star on 6 players"],
  ["C-8",30,117,4,5,"Kill a bloodbone on 4 players"],
  ["D-1",34,150,8,5,"Reach Lv 120 on 8 players"],
  ["D-2",35,151,3,3,"Defeat all mushrooms before any respawn on 3 players"],
  ["D-3",36,153,4,4,"Reach Lv 15 Cooking on 4 players"],
  ["D-4",37,156,3,4,"Reach this star on 3 players"],
  ["D-5",38,158,4,3,"Defeat all choccies before any respawn on 4 players"],
  ["D-6",39,159,4,3,"Reach this star on 4 players"],
  ["D-7",40,160,4,3,"Hit a megacrit on a Clammy on 4 players"],
  ["E-1",44,200,10,5,"Reach Lv 200 on 10 players"],
  ["E-2",45,202,6,4,"Defeat all maccies before any respawn on 6 players"],
  ["E-3",46,204,10,3,"Reach this star on 10 players"],
  ["E-4",47,206,3,4,"Successfully gather dandielogs on 3 players"],
  ["E-5",48,208,7,5,"Defeat all citringes before any respawn on 7 players"],
  ["E-6",49,211,10,5,"Reach this star on 10 players"],
  ["E-7",50,213,5,8,"Defeat 100 Wurms in under 100 sec from entering the map, on 5 players"],
  ["F-1",54,250,4,7,"Reach Lv 420 on 4 players"],
  ["F-2",55,251,3,6,"Take no damage on 3 players"],
  ["F-3",56,253,10,6,"Reach this star on 10 players"],
  ["F-4",57,255,3,6,"Defeat all Woodlins without a helmet or weapon equipped on 3 players. You must enter the map without helmet or weapon."],
  ["F-5",58,257,4,6,"Run from left portal to right portal without touching a lantern spirit, on 4 players. All mobs must be alive when you start."],
  ["F-6",59,259,5,7,"Defeat a Giant Leek Spirit on 5 players"],
  ["F-7",60,261,5,7,"Successfully gather Effervescent Logs on 5 players"],
  ["F-8",61,262,7,8,"Defeat all Royal Eggs before any respawn on 7 players"],
  ["F-9",62,264,8,9,"Defeat 100 Samurai Guardians within 100 seconds of entering the map, on 8 players"],
];
const SETS = [{"id":"MARBIGLASS_SET","name":"Marbiglass","armors":["EquipmentHats105","EquipmentShirts37","EquipmentPants29","EquipmentShoes37"],"tools":["EquipmentTools14","EquipmentToolsHatchet12","FishingRod11","CatchingNet11","TrapBoxSet9","WorshipSkull10"],"weapons":["EquipmentPunching10","EquipmentSword8","EquipmentBows13","EquipmentWands12"],"needTools":4},{"id":"GODSHARD_SET","name":"Godshard","armors":["EquipmentHats106","EquipmentShirts38","EquipmentPants30","EquipmentShoes38"],"tools":["EquipmentTools15","EquipmentToolsHatchet10","FishingRod12","CatchingNet12","TrapBoxSet10","WorshipSkull11"],"weapons":["EquipmentPunching11","EquipmentSword9","EquipmentBows14","EquipmentWands13"],"needTools":6}];
const RECIPES = {
  EquipmentHats105: {"EquipmentHats83":1,"Tree11":3000000,"MarbleBar":15000},
  EquipmentHats83: {"EquipmentHats77":1,"KrukPart":50,"KrukPart2":2},
  EquipmentHats77: {"EquipmentHats74":1,"Bug10":80000,"DreadloBar":2500},
  EquipmentShirts37: {"EquipmentShirts36":1,"Fish10":2000000,"MarbleBar":10000},
  EquipmentShirts36: {"EquipmentShirts35":1,"KrukPart":30},
  EquipmentShirts35: {"EquipmentShirts34":1,"LavaA3":900000,"DreadloBar":1200},
  EquipmentPants29: {"EquipmentPants27":1,"SpiA1":5000000,"MarbleBar":10000},
  EquipmentPants27: {"EquipmentPants26":1,"KrukPart":20},
  EquipmentPants26: {"EquipmentPants8":1,"LavaA4":1000000,"DreadloBar":1600},
  EquipmentShoes37: {"EquipmentShoes36":1,"Tree12":2500000,"MarbleBar":10000},
  EquipmentShoes36: {"EquipmentShoes35":1,"KrukPart":10},
  EquipmentShoes35: {"EquipmentShoes34":1,"LavaB3":1200000,"DreadloBar":2000},
  EquipmentTools14: {"EquipmentTools9":1,"MarbleBar":7500},
  EquipmentTools9: {"EquipmentTools12":1,"DreadloBar":600},
  EquipmentTools12: {"EquipmentTools8":1,"StarfireBar":500,"GalaxyC1b":5},
  EquipmentToolsHatchet12: {"EquipmentToolsHatchet9":1,"Tree11":3000000},
  EquipmentToolsHatchet9: {"EquipmentToolsHatchet8":1,"Tree9":250000},
  EquipmentToolsHatchet8: {"EquipmentToolsHatchet6":1,"Tree8":100000,"GalaxyC1b":5},
  FishingRod11: {"FishingRod10":1,"Fish9":2000000},
  FishingRod10: {"FishingRod9":1,"Fish8":250000},
  FishingRod9: {"Fish7":40000,"GalaxyC1b":5,"FishingRod8":1},
  CatchingNet11: {"CatchingNet10":1,"Bug11":2000000},
  CatchingNet10: {"CatchingNet9":1,"Bug9":250000},
  CatchingNet9: {"Bug8":100000,"GalaxyC1b":5,"CatchingNet8":1},
  TrapBoxSet9: {"TrapBoxSet8":1,"Critter5A":1000,"Refinery2":250000},
  TrapBoxSet8: {"TrapBoxSet7":1,"Critter10A":100,"Refinery6":10000},
  TrapBoxSet7: {"Critter10":100000,"TrapBoxSet6":1},
  WorshipSkull10: {"WorshipSkull9":1,"Soul6":3000000,"Refinery3":125000},
  WorshipSkull9: {"WorshipSkull8":1,"WorshipSkull7":1,"Soul6":125000,"Refinery6":10000},
  WorshipSkull7: {"Soul5":60000,"WorshipSkull6":1},
  EquipmentPunching10: {"EquipmentPunching9":1,"Bug11":10000000,"SpiA2b":5000},
  EquipmentPunching9: {"EquipmentPunching8":1,"KrukPart":100,"KrukPart2":4,"LavaC2":20000000},
  EquipmentPunching8: {"EquipmentPunching7":1,"FoodG10":1000,"LavaA5b":500},
  EquipmentSword8: {"EquipmentSword7":1,"Bug12":1000000,"SpiA3":4000000},
  EquipmentSword7: {"EquipmentSword6":1,"KrukPart":30,"KrukPart2":4,"LavaC1":3000000},
  EquipmentSword6: {"EquipmentSword5":1,"Tree10":500000,"LavaA5b":100},
  EquipmentBows13: {"EquipmentBows12":1,"Bug12":1000000,"SpiA4":4000000},
  EquipmentBows12: {"EquipmentBows11":1,"KrukPart":30,"KrukPart2":4,"LavaB6":4000000},
  EquipmentBows11: {"EquipmentBows10":1,"Tree10":500000,"LavaA5b":100},
  EquipmentWands12: {"EquipmentWands11":1,"Bug12":1000000,"SpiA5":4000000},
  EquipmentWands11: {"EquipmentWands10":1,"KrukPart":30,"KrukPart2":4,"LavaB4":5000000},
  EquipmentWands10: {"EquipmentWands9":1,"Tree10":500000,"LavaA5b":100},
  EquipmentHats106: {"EquipmentHats105":1,"Fish12":10000000,"SpiD2":10000000,"GodshardBar":50000},
  EquipmentShirts38: {"EquipmentShirts37":1,"Tree13":10000000,"SpiC1":10000000,"GodshardBar":40000},
  EquipmentPants30: {"EquipmentPants29":1,"Soul7":10000000,"SpiB4":10000000,"GodshardBar":30000},
  EquipmentShoes38: {"EquipmentShoes37":1,"Bug13":10000000,"SpiB3":10000000,"GodshardBar":30000},
  EquipmentTools15: {"EquipmentTools14":1,"SpiD1":5000000,"GodshardBar":10000},
  EquipmentToolsHatchet10: {"EquipmentToolsHatchet12":1,"SpiD2":10000000,"Tree13":10000000,"GodshardBar":30000},
  FishingRod12: {"FishingRod11":1,"Fish11":5000000,"GodshardBar":30000},
  CatchingNet12: {"CatchingNet11":1,"Bug13":5000000,"GodshardBar":40000},
  TrapBoxSet10: {"TrapBoxSet9":1,"Critter2A":25000,"GodshardBar":50000},
  WorshipSkull11: {"WorshipSkull10":1,"Soul7":5000000,"GodshardBar":50000},
  EquipmentPunching11: {"EquipmentPunching10":1,"SpiB2b":100000,"Refinery3":1000000,"GodshardBar":1000000},
  EquipmentSword9: {"EquipmentSword8":1,"Tree13":10000000,"GodshardBar":150000},
  EquipmentBows14: {"EquipmentBows13":1,"Tree13":10000000,"GodshardBar":150000},
  EquipmentWands13: {"EquipmentWands12":1,"Tree13":10000000,"GodshardBar":150000},
};
const OWL_RESTARTS = [6, 6, 7, 8, 9, 11, 12, 11, 12, 14, 16, 17, 18, 19, 21, 22, 23, 24, 25, 27, 28, 29, 30, 31, 32]; // restarts before each megafeather
const STAGE_UP = ['unlocked', 'boosted', 'ionized', 'ethereal', 'eclectic']; // name of sigil stage 0..4
const VIAL_COST = [0, 100, 1e3, 2500, 1e4, 5e4, 1e5, 5e5, 1000001, 5e6, 25e6, 1e8, 1e9]; // cost of going from this level to the next
const GREEN = 1e7;

// ---- helpers (pure)
const upTo = (arr, max, sep = ', ') => { let o = ''; for (const t of arr) { const n = o ? o + sep + t : t; if (n.length > max) break; o = n; } return o; };
const step = (doText, detail = '') => ({ do: doText, detail });
const missing = (x, id) => x.list(x.ladder(id)?.missing).filter((m) => m && m.label);
const next = (x, id) => x.list(x.ladder(id)?.toNextStage).filter((m) => m && m.label);
const uniq = (arr) => { const m = new Map(); for (const r of arr) { const o = m.get(r.label); if (!o || r.goal > o.goal) m.set(r.label, r); } return [...m.values()]; };
const NAMES = new WeakMap(); // item name -> raw ids, built once per catalog
const byName = (x) => { const c = x.C.itemNames || {}; if (!NAMES.has(c)) { const m = new Map(); for (const [r, n] of Object.entries(c)) m.has(n) ? m.get(n).push(r) : m.set(n, [r]); NAMES.set(c, m); } return NAMES.get(c); };
const rawOf = (x, name) => { const r = byName(x).get(name); return r?.length === 1 ? r[0] : null; };
const have = (x, raw) => { const h = x.own(raw); return h.chest + h.loose; };
const quest = (x, k) => x.chars.map((c) => x.num(x.s[`QuestComplete_${c.i}`]?.[k], -1)); // 1 done, 0 accepted, -1 not accepted
const questDone = (x, k) => quest(x, k).some((v) => v === 1);
const trophies = (x) => (x.list(x.s.Cards1).length ? pts(x, 10) : null);
const found = (x, raw) => x.list(x.s.Cards1).map(String).includes(raw);
const jobs = (x) => x.list(x.s.CauldronJobs1).slice(0, x.chars.length).map((v) => x.num(v, -1));
const named = (x, i) => x.chars[i]?.name || `Character ${i + 1}`;
const byClass = (x, re) => x.chars.filter((c) => re.test(c.cls)).map((c) => c.name);
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const pts = (x, i) => { const r = x.tome(i); return r && !r.locked && r.left > 0 ? r : null; };

// ---- stamps
const stampRows = (x) => ['combat', 'skills', 'misc'].flatMap((k, g) => x.list(x.C.stamps?.[k]).map((st, i) => ({ name: st.name, item: st.item, lv: x.num(x.s.StampLv?.[g]?.[i]), max: x.num(x.s.StampLvM?.[g]?.[i]) })));
const stampTargets = (x) => { const rows = stampRows(x); return missing(x, 'stamps').map((m) => ({ ...m, row: rows.find((r) => r.name === m.label) })).filter((m) => m.row); };
const toRaise = (x) => stampTargets(x).filter((m) => m.row.max < m.goal).map((m) => ({ ...m, raw: rawOf(x, m.row.item) })).filter((m) => m.raw);
// golden food the Beanstalk still wants (Ninja[102][9] lists bought Jade Emporium unlocks as letters)
const beanNeed = (x, raw) => {
  const i = x.list(x.C.goldFoods).indexOf(raw), shop = String(x.s.Ninja?.[102]?.[9] || '');
  if (i < 0 || i > 16 || !shop.includes('a')) return 0;
  const lv = x.num(x.s.Ninja?.[104]?.[i]);
  return lv === 0 ? 1e4 : lv === 1 && shop.includes('b') ? 1e5 : lv === 2 && shop.includes('b') && x.num(x.o[475]) >= 1 ? 1e6 : 0;
};
const beanHold = (x, m) => { const need = beanNeed(x, m.raw); return need > 0 && x.own(m.raw).total >= need * 0.25; };

// ---- vault
const bank = (x) => x.num(x.s.MoneyBANK) + x.chars.reduce((t, c) => t + x.num(x.s[`Money_${c.i}`]), 0);
const vaultLv = (x, i) => x.num(x.s.UpgVault?.[i]);
// Companion and Sushi discounts are left out, so this is an upper bound on the real price.
const vaultCost = (x, i, lv) => {
  const [a, b] = VAULT_COST[i] || [0, 0];
  const base = lv + (a + lv) * Math.pow(b, lv), darts = 1 / (1 + x.num(x.o[437]) / 100);
  return i < 33 ? Math.max(0.001, darts / (1 + (vaultLv(x, 13) * 4) / 100)) * base : Math.max(0.01, darts) * Math.pow(1.1, Math.max(0, i - 61)) * base;
};
const vaultRows = (x) => {
  const total = x.sum(x.s.UpgVault);
  return x.list(x.C.vault).map((v, i) => ({ i, name: v.name, lv: vaultLv(x, i), max: x.num(v.max), open: total >= x.num(v.unlock), cost: vaultCost(x, i, vaultLv(x, i)) })).filter((v) => v.open && v.lv < v.max && v.cost > 0);
};
// same, but each bought level shrinks the bank; returns [level reached, coins left]
const spendDown = (x, r, coins, share) => { let l = r.lv, c = coins; while (l < r.max) { const p = vaultCost(x, r.i, l); if (p > c * share) break; c -= p; l++; } return [l, c]; };
const levelsUnder = (x, r, cap) => { let l = r.lv; while (l < r.max && vaultCost(x, r.i, l) <= cap) l++; return l; };

// ---- star signs
const starRows = (x) => CONSTELLATIONS.map(([id, raw, map, need, points, goal]) => {
  const r = x.s.SSprog?.[raw];
  return { id, map, need, points, goal, n: String(r?.[0] ?? '').length, done: x.num(r?.[1]) === 1, known: Array.isArray(r) };
});
// only worlds where at least one constellation has been started
const openStars = (x) => {
  const all = starRows(x).filter((c) => c.known), letters = new Set(['A', ...all.filter((c) => c.done || c.n > 0).map((c) => c.id[0])]);
  return all.filter((c) => !c.done && letters.has(c.id[0]));
};
const mapName = (x, m) => String(x.C.mapNames?.[m] || 'map').replace(/_/g, ' ');
const GATHER = /^Reach|AFK|gather/i;
const starText = (x, c) => `${c.id} ${mapName(x, c.map)} ${c.n}/${c.need}: ${c.goal.replace(/\.$/, '')}`;
const SIGNS = [['Mr_No_Sleep', 4], ['Damarian_Major', 4], ['Killian_Maximus', 5], ['Blue_Hedgehog', 3], ['Gum_Drop', 2], ['Gum_Drop_Major', 3], ['The_OG_Skiller', 4], ['Trapezoidburg', 3], ['Preys_Bea', 3], ['The_Overachiever', 5], ['Divividov', 4]];
const hasSign = (x, n) => x.num(x.s.StarSg?.[n]) > 0;
const signName = (n) => n.replace(/_/g, ' ');

// ---- statues (opt 69 is the Statue Man tier: 2 allows onyx, 3 allows zenith)
const statueRows = (x) => x.list(x.C.statues).map((st, i) => {
  const g = x.num(x.s.StuG?.[i]), raw = `EquipmentStatues${i + 1}`, tier = x.num(x.o[69]);
  return { i, name: st.name, g, n: have(x, raw), need: i > 0 && g === 1 && tier >= 2 ? 2e4 : i > 0 && g === 2 && tier >= 3 ? 1e6 : 0 };
});
const zenithCost = (i, lv) => { const [a, b] = ZENITH_COST[i]; return Math.floor(lv + a * Math.pow(b, lv)); };

// ---- bubbles
const CAULDRONS = ['Orange', 'Green', 'Purple', 'Yellow'];
const bubbleRows = (x) => x.list(x.C.bubbles).flatMap((b, c) => x.list(b).map((z, i) => ({ name: z.name, item: z.item, lv: x.num(x.s.CauldronInfo?.[c]?.[i]) })));
const bubblesOpen = (x, c) => { const a = x.list(x.s.CauldronInfo?.[c]), k = a.findIndex((v) => x.num(v) <= 0); return k < 0 ? a.length : k; };
const brewPerTry = (n) => (n < 5 ? [0.01, 0.15, 0.75, 5, 20][n] : 1 + Math.pow(3 * (n - 3), 2.2) * Math.pow(1.3, n - 3));
const closest = (a, b) => a.goal / Math.max(1, a.cur) - b.goal / Math.max(1, b.cur);
const bubbleTargets = (arr) => uniq(arr).filter((m) => m.label !== 'Bubbles unlocked' && m.cur < m.goal).sort(closest);

// ---- vials
const vialRows = (x) => {
  return x.list(x.C.vials).map((v, i) => { const raw = rawOf(x, v.item); return { name: v.name, item: v.item, raw, lv: x.num(x.s.CauldronInfo?.[4]?.[i]), n: raw ? have(x, raw) : 0 }; });
};
const NO_MAX = ['Poison Froge', 'BobJoePickle', 'BallJoePickle'];
// locked vials whose item is in stock (the attempt counter goes negative after rapid drops)
const triesLeft = (x) => (x.resetPassed ? 3 + x.num(x.s.CauldronP2W?.[2]?.[0]) : Math.max(0, x.num(x.s.CauldronP2W?.[5]?.[0])));
const rollable = (x) => (x.list(x.s.CauldronInfo?.[4]).length ? vialRows(x).filter((v) => v.lv === 0 && v.n > 0) : []);
const ROLL_FIRST = ['Venison Malt', 'Turtle Tisane', 'Willow Sippy'];

// ---- sigils
const sigilRows = (x) => (x.list(x.s.CauldronP2W?.[4]).length ? x.list(x.C.sigils) : []).map((sg, i) => {
  const st = x.num(x.s.CauldronP2W?.[4]?.[2 * i + 1], -1), cur = x.num(x.s.CauldronP2W?.[4]?.[2 * i]), lore7 = x.num(x.s.Spelunk?.[0]?.[6]) > 0;
  const open = st < 1 || (st === 1 && String(x.s.Ninja?.[102]?.[9] || '').includes('E')) || (st === 2 && lore7) || (st === 3 && lore7 && x.num(x.s.Research?.[0]?.[128]) >= 1);
  const cost = open && st < 4 ? SIGIL_COST[i]?.[st + 1] ?? 0 : 0;
  return { i, name: sg.name, st, cur, cost, left: cost ? Math.max(0, cost - cur) : 0, to: STAGE_UP[st + 1], on: jobs(x).map((v, c) => (v >= 100 && Math.floor(v - 100) === i ? c : -1)).filter((c) => c >= 0 && c < 10) };
});
const bareLabel = (m) => m.label.replace(/ \(.*$/, '');
// ladder rung first, then Pea Pod (it speeds up every other sigil), then the rest by what is left
const sigilWanted = (x) => {
  const now = new Set(missing(x, 'sigils').map(bareLabel)), later = new Set(next(x, 'sigils').map(bareLabel));
  const rank = (r) => (now.has(r.name) ? 0 : r.name === 'Pea Pod' ? 1 : 2);
  return sigilRows(x).filter((r) => r.cost > 0 && (now.has(r.name) || later.has(r.name) || (r.name === 'Pea Pod' && r.st < 2))).sort((a, b) => rank(a) - rank(b) || a.left - b.left);
};
const sigilLine = (x, r) => `${r.name} ${x.fmt(r.cur)}/${x.fmt(r.cost)} to ${r.to}`;

// ---- armor sets (opt 380 Smithy unlocked, opt 379 list of unlocked sets)
const nextSet = (x) => { const got = String(x.o[379] ?? '').split(','); return x.num(x.o[380]) > 0 ? SETS.find((st) => !got.includes(st.id)) || null : null; };
const wornBy = (x, raw) => x.chars.filter((c) => [0, 1].some((k) => x.list(x.s[`EquipOrder_${c.i}`]?.[k]).includes(raw))).map((c) => c.name);
const gear = (x, raw) => have(x, raw) > 0 || wornBy(x, raw).length > 0;
const isGear = (raw) => /^(Equipment(?!Statues)|FishingRod|CatchingNet|TrapBoxSet|WorshipSkull)/.test(raw);
// what one piece still costs: bulk materials, the crafts in order, and parts whose recipe is not in the table
const bill = (x, raw, o = { mats: {}, crafts: [], parts: [] }) => {
  if (gear(x, raw)) return o;
  if (!RECIPES[raw]) { o.parts.push(raw); return o; }
  for (const [m, q] of Object.entries(RECIPES[raw])) if (isGear(m)) bill(x, m, o); else o.mats[m] = (o.mats[m] || 0) + q;
  o.crafts.push(raw);
  return o;
};
const shortBy = (x, raw) => { const b = bill(x, raw); return Object.entries(b.mats).reduce((t, [m, q]) => t + Math.max(0, 1 - have(x, m) / q), 0) + b.parts.length; };
const setPlan = (x) => {
  const st = nextSet(x);
  if (!st) return null;
  const cheap = (arr, n) => [...arr].sort((a, b) => shortBy(x, a) - shortBy(x, b) || (gear(x, b) ? 1 : 0) - (gear(x, a) ? 1 : 0)).slice(0, n);
  const pieces = [...st.armors, ...cheap(st.tools, st.needTools), ...cheap(st.weapons, 1)];
  const todo = pieces.filter((p) => !gear(x, p)), o = { mats: {}, crafts: [], parts: [] };
  todo.forEach((p) => bill(x, p, o));
  const lack = Object.entries(o.mats).map(([m, q]) => ({ raw: m, name: x.item(m), need: q, n: have(x, m) })).filter((m) => m.n < m.need).sort((a, b) => b.n / b.need - a.n / a.need);
  return { st, pieces, todo, lack, parts: o.parts };
};
// pieces that can all be made from the stock together, easiest first
const craftable = (x, p) => {
  const used = {};
  return [...p.todo].sort((a, b) => shortBy(x, a) - shortBy(x, b)).filter((raw) => {
    const b = bill(x, raw), m = Object.entries(b.mats);
    if (b.parts.length || !m.every(([k, q]) => have(x, k) - (used[k] || 0) >= q)) return false;
    m.forEach(([k, q]) => { used[k] = (used[k] || 0) + q; });
    return true;
  });
};

// ---- arcade
const ARCADE_FIRST = [54, 51, 73, 59, 55, 56, 61]; // prisma, emperor, lumi, meritocracy, amber, spelunk XP, Kruk
const arcadeRows = (x) => {
  const sale = x.list(x.s.servervars?.ArcadeBonuses).map((v) => x.num(v, -1)); // live reads carry no server data: sale is then unknown
  return (x.list(x.s.ArcadeUpg).length ? x.list(x.C.arcade) : []).map((n, i) => ({ i, name: String(n).replace(/^(\+?\{%?|\}x)\s*/, ''), lv: x.num(x.s.ArcadeUpg?.[i]), real: !/who.knows/i.test(String(n)), sale: sale.length ? sale.includes(i) : null }));
};
// gold ball price of the next level; late bonuses sit on steeper curves
const arcadeCost = (a) => {
  const { i, lv } = a, steep = (p) => 20 + 10 * lv + Math.pow(lv, p);
  return Math.round(i === 39 ? 5 + 3 * lv : i === 51 || i === 54 ? 10 + 5 * lv + Math.pow(lv, 1.43) : i >= 70 ? steep(1.92) : i >= 62 ? steep(1.69) : i >= 55 && i !== 60 && i !== 61 ? steep(1.83) : 5 + 3 * lv + Math.pow(lv, 1.3));
};
const ballsWaiting = (x) => {
  const last = x.num(x.s.TimeAway?.Arcade), h = (x.num(x.s.TimeAway?.GlobalTime) - last) / 3600, b = x.num(x.o[74]);
  return last && (h >= 8 || b > 0) ? `${h >= 1 ? `Last claim ${plural(Math.floor(h), 'hour')} before this save, ` : ''}${x.fmt(b)} balls in hand.` : null;
};

// ---- gem shop: this tracker's community order, "name:wanted copies"
const GEMS = ['Bleach Liquid Cauldrons:1', 'King Of All Winners:5', 'Legend Talent Pts:5', 'Instagrow Generator:1', 'Richelin Kitchen:1', 'Infinity Hammer:1', 'Crystal 3d Printer:1', 'Extra Card Slot:4', 'Divinity Sparkie:1', 'Gallery Showcases:6', 'Conjuror Pts:1', 'Shroom Familiar:1', 'Lava Sprouts:1', 'Royal Egg Cap:3', 'Bleach Liquid Cauldrons:2', 'Chest Sluggo:2'];
const gemRows = (x) => {
  const all = x.list(x.s.GemItemsPurchased).length ? Object.entries(x.C.gems || {}) : [], out = [];
  for (const g of GEMS) {
    const [n, w] = g.split(':'), e = all.find(([, v]) => v[0] === n);
    if (!e || out.some((r) => r.n === n)) continue;
    const bought = x.num(x.s.GemItemsPurchased?.[e[0]]), want = Math.min(x.num(w), x.num(e[1][1]));
    if (bought < want) out.push({ n, bought, want, cost: x.num(e[1][2]) + x.num(e[1][3]) * bought });
  }
  return out;
};

// ---- misc
const BOSSES = ['Amarok', 'Efaunt', 'Chizoar', 'Troll', 'Kattlekruk', 'Emperor'];
const trophyLine = (x) => { const t = x.tome(10); return `${t.q} of ${t.x1} trophies, ${t.left} Tome points left.`; };
const killroyShop = (x) => x.sum([228, 229, 230].map((i) => x.num(x.o[i]))) > 0;
const gorefestGoal = (x, t, add) => {
  const b = x.C.tome?.[t.i];
  if (!b || b.x2 !== 0) return null;
  const p = (q) => Math.ceil(Math.pow((1.7 * q) / (q + b.x1), 0.7) * b.x3);
  for (let w = Math.ceil(t.q) + 1; w < 2000; w++) if (p(w) >= t.points + add) return w;
  return null;
};

export default [
  {
    id: 'stamps', name: 'Stamps (incl. Tome: Stamp Total LV)', kind: 'ladder', leverage: 4, effort: 3,
    why: 'Stamps feed most multipliers, and total stamp levels raise both the Tome row and the Gilded Stamp chance (1% per 100 levels).',
    leverageReason: 'Feeds golden food, cards and crop evolution, and total levels raise the Gilded Stamp chance until 10,000.',
    mistakes: ['Spreading levels over every stamp when a rung is blocked by a few named ones.', 'Hunting Shiny Crab, Gear, SpoOoky, Prayday, Talent I or Talent V stamps: the reference tool lists them as unavailable.'],
    sources: ['arb/mysite/w1/stamps.py', 'arb/mysite/consts/w1/stamps.py', 'itb/data/website-data/quests.json', 'https://gameslikefinder.com/article/idleon-best-stamps/'],
    steps: [
      { id: 'buy-levels', when: 'once', minutes: 5, show(x) {
        const want = new Set(stampTargets(x).map((m) => m.label));
        const r = stampRows(x).filter((s) => s.max > s.lv && s.lv > 0).sort((a, b) => (want.has(b.name) ? 1 : 0) - (want.has(a.name) ? 1 : 0) || (b.max - b.lv) - (a.max - a.lv));
        if (!r.length) return null;
        const n = r.reduce((t, s) => t + s.max - s.lv, 0);
        return step(`On the Stamps screen, buy the ${plural(n, 'level')} whose max is already paid on ${plural(r.length, 'stamp')}.`, upTo(r.map((s) => `${s.name} ${s.lv}/${s.max}`), 160) + '. Only coins are needed.');
      } },
{ id: 'raise-max', when: 'weekly', minutes: 10, show(x) {
        const pays = cheapStamps(x), more = pays.reduce((n, r) => n + r.gain, 0);
        if (more >= 5) return step(`On the Stamps screen, raise the max of ${plural(pays.length, 'stamp')} your stock already pays for: +${x.fmt(more)} levels.`, `${upTo(pays.map((r) => `${r.name} to ${r.to} (${x.fmt(r.spent)} ${r.matName})`), 170)}. Only a quarter of each material is used.`);
        const t = toRaise(x).filter((m) => !beanHold(x, m)).sort((a, b) => a.row.max / a.goal - b.row.max / b.goal);
        if (!t.length) return null;
        const h = x.num(x.s.Atoms?.[0]), days = x.num(x.o[134]);
        return step(`On the Stamps screen, raise the max level of ${upTo(t.map((m) => `${m.label} (to ${m.goal})`), 78)}.`,
          upTo(t.map((m) => `${m.label} max ${m.row.max}: ${m.row.item} ${x.fmt(have(x, m.raw))}`), 110) + `. ${h > 0 ? `Hydrogen discount is ${Math.min(90, h * days)}%; any max upgrade resets it.` : 'The Hydrogen atom adds a growing discount.'}`);
      } },
      { id: 'hold-gold-food', when: 'once', minutes: 5, show(x) {
        const t = toRaise(x).find((m) => beanHold(x, m));
        if (!t) return null;
        return step(`Hold ${t.row.item} for the Beanstalk (Sneaking); raise ${t.label} to ${t.goal} only after that deposit.`, `You own ${x.fmt(x.own(t.raw).total)} of ${x.fmt(beanNeed(x, t.raw))}. The stamp max costs the same golden food.`);
      } },
      { id: 'carry-cap', when: 'weekly', minutes: 10, show(x) {
        if (!toRaise(x).length) return null;
        const c = byClass(x, /^(Journeyman|Maestro|Voidwalker|Infinilyte)$/), signs = ['Mr_No_Sleep', 'The_OG_Skiller', 'Pack_Mule'].filter((n) => hasSign(x, n)).map(signName);
        return step(`If carry capacity blocks a stamp max upgrade, do it on ${c[0] || 'a Journeyman-line character'}.`, `Use Extra Bags, Ruck Sack prayer on, Zerg Rushogen prayer off, Telekinetic Storage${signs.length ? `, and star signs you own: ${signs.join(', ')}` : ''}.`);
      } },
      { id: 'gilded', when: 'daily', minutes: 3, show(x) {
        const n = x.num(x.o[154]);
        if (!(n > 0)) return null;
        const t = toRaise(x).filter((m) => !beanHold(x, m));
        return step(`Use your ${plural(n, 'Gilded Stamp')} on the stamps with the costliest material, not on cheap ones.`, `Each cuts the material cost by 95% and applies by itself to the next max upgrade.${t.length ? ` Candidates: ${upTo(t.map((m) => m.label), 80)}.` : ''}`);
      } },
      { id: 'w7-quest-stamps', when: 'active', minutes: 40, show(x) {
        if (![...quest(x, 'Snootie1'), ...quest(x, 'Bloo_Radley1')].some((v) => v >= 0)) return null;
        const l = [];
        if (!questDone(x, 'Snootie1')) l.push('Snootie: find Pommsie in Pebble Cove');
        else if (!questDone(x, 'Snootie2')) l.push('Snootie: find a blue amber (Amber Stamp)');
        else if (!questDone(x, 'Snootie3')) l.push('Snootie: find Mister Jazzie, cave 7 (Gud EXP Stamp)');
        if (!questDone(x, 'Bloo_Radley1')) l.push('Bloo Radley: reach Pinpoint Summit (Hardhat Stamp)');
        else if (!questDone(x, 'Bloo_Radley2')) l.push('Bloo Radley: full-clear Demonblubs (Corale Stamp)');
        if (!l.length) return null;
        const acc = ['Snootie2', 'Snootie3', 'Bloo_Radley1', 'Bloo_Radley2'].filter((q) => !questDone(x, q)).flatMap((q) => quest(x, q).map((v, i) => (v === 0 ? named(x, i) : null))).filter(Boolean);
        return step('In World 7, finish the next stamp quests of Snootie and Bloo Radley.', `${l.join('. ')}.${acc.length ? ` Accepted on: ${upTo([...new Set(acc)], 50)}.` : ''}`);
      } },
    ],
  },
  {
    id: 'statues', name: 'Statues and Zenith clusters', kind: 'ladder', leverage: 3, effort: 4,
    why: 'Statue grades multiply statue levels, and Zenith clusters buy permanent account bonuses in the Zenith Market.',
    leverageReason: 'The first Kruk Bubbles purchases add daily levels to extra bubbles, but each cluster consumes 1,000,000 statues.',
    mistakes: ['Leaving cluster farming ON while a character outside town nears 1M of a statue you want for a Zenith upgrade.', 'Depositing statues for levels while collecting the same statue for its next grade.'],
    sources: ['itb/parsers/world-1/statues.ts', 'itb/parsers/world-2/alchemy.ts', 'itb/data/website-data/shared-data.json', 'https://gameslikefinder.com/article/idleon-statues-guide/'],
    steps: [
      { id: 'cluster-on', when: 'once', minutes: 2, show(x) {
        const z = statueRows(x).filter((r) => r.g >= 3).length;
        if (x.num(x.o[69]) < 3 || !z || x.num(x.o[487]) > 0 || statueRows(x).some((r) => r.need === 1e6 && r.n >= 5e5)) return null;
        return step('Talk to the Zenith Market NPC in W7 and turn cluster farming ON.', `You have ${plural(z, 'zenith statue')}. A cluster drops outside town when one inventory holds 1,000,000 of a zenith statue; that stack is consumed.`);
      } },
      { id: 'cluster-stack', when: 'weekly', minutes: 10, show(x) {
        if (x.num(x.o[69]) < 3) return null;
        const r = statueRows(x).filter((s) => s.g >= 3 && s.n >= 1e5).sort((a, b) => b.n - a.n);
        if (!r.length) return null;
        return step(`Put your ${r[0].name} statues into one character's inventory and top them up to 1,000,000 for a Zenith cluster.`, `${upTo(r.map((s) => `${s.name} ${x.fmt(s.n)}`), 80)} owned, already Zenith. Storage does not count. Take statues you save for a grade off that character.`);
      } },
      { id: 'farm', when: 'active', minutes: 60, show(x) {
        if (x.num(x.o[69]) < 3) return null;
        const c = byClass(x, /^(Royal Guardian|Divine Knight)$/);
        return step(`Farm statues actively on W3 Dedotated Ram with ${c[0] || 'a Divine Knight line character'} in a crystal setup.`, 'Time one run against W1 Frogs; a public guide prefers Frogs only when their respawn is below about 4 seconds.');
      } },
      { id: 'market', when: 'weekly', minutes: 3, show(x) {
        const hand = x.num(x.o[486]) + have(x, 'Quest110');
        if (hand < 1) return null;
        const kb = x.num(x.s.Spelunk?.[45]?.[1]), dc = x.num(x.s.Spelunk?.[45]?.[3]);
        const pick = kb < 2 ? ['Kruk Bubbles', zenithCost(1, kb), `at level ${kb}; level 1 adds Lotto Skills, level 2 Laaarrrryyyy`] : dc < ZENITH_COST[3][2] ? ['Double Cluster', zenithCost(3, dc), `at level ${dc}; it raises the chance of two clusters per drop`] : null;
        if (!pick) return null;
        return step(hand >= pick[1] ? `Hand in clusters at the Zenith Market in W7 and buy ${pick[0]} (${x.fmt(pick[1])} clusters).` : `Keep saving Zenith clusters for ${pick[0]} at the Zenith Market in W7.`, `${x.fmt(hand)} clusters (market plus carried), next level costs ${x.fmt(pick[1])}. ${pick[0]} is ${pick[2]}.`);
      } },
      { id: 'zenith-upgrade', when: 'weekly', minutes: 10, show(x) {
        const r = statueRows(x).filter((s) => s.need === 1e6 && s.n >= 2e5).sort((a, b) => b.n - a.n);
        if (!r.length) return null;
        return step(r[0].n >= 1e6 ? `Drop exactly 1,000,000 ${r[0].name} statues at the W1 town statue marble for Zenith.` : `Bring ${r[0].name} statues to 1,000,000 for Zenith; stop depositing them for levels.`,
          `${upTo(r.map((s) => `${s.name} ${x.fmt(s.n)}`), 90)} of 1M.${x.num(x.o[487]) > 0 ? ' Turn cluster farming OFF before one character holds the full stack outside town.' : ' Gather them in one pile.'}`);
      } },
      { id: 'onyx-upgrade', when: 'weekly', minutes: 10, show(x) {
        const r = statueRows(x).filter((s) => s.need === 2e4).sort((a, b) => b.n - a.n);
        if (!r.length) return null;
        return step(r[0].n >= 2e4 ? `Put exactly 20,000 ${r[0].name} statues on one character and drop them at the W1 town statue marble for Onyx.` : `Collect ${r[0].name} statues to 20,000, then drop them at the W1 town statue marble for Onyx.`, `${upTo(r.map((s) => `${s.name} ${x.fmt(s.n)}`), 120)} of 20K. Do not deposit these for levels meanwhile.`);
      } },
      { id: 'levels', when: 'once', minutes: 5, show(x) {
        const rows = statueRows(x);
        const t = missing(x, 'statues').filter((m) => / statue$/.test(m.label)).map((m) => ({ ...m, r: rows.find((s) => s.name === m.label.replace(/ statue$/, '')) })).filter((m) => m.r && m.r.n > 0 && !(m.r.need && m.r.n >= m.r.need * 0.2)).sort((a, b) => b.r.n - a.r.n);
        if (!t.length) return null;
        return step(`Deposit your ${t[0].r.name} statues at the W1 statue marble to level it toward ${t[0].goal}.`, upTo(t.map((m) => `${m.r.name} ${m.cur}/${m.goal}, ${x.fmt(m.r.n)} owned`), 130) + '. The same pile could become part of a cluster; pick one use.');
      } },
    ],
  },
  {
    id: 'vault', name: 'Upgrade Vault (incl. Tome: Vault)', kind: 'ladder', leverage: 3, effort: 4,
    why: 'Vault levels are permanent account bonuses, and every Teh TOM level is also +2 Tome points.',
    leverageReason: 'Permanent, but gated by coins: costs are exponential, so it is a steady coin sink.',
    mistakes: ['Spending a large share of the bank on one steep level such as Super Slab.', 'Saving for a full target: costs are exponential, so buy continuously.'],
    sources: ['itb/parsers/misc/upgradeVault.ts', 'itb/data/website-data/shared-data.json', 'arb/mysite/models/w1/darts.py'],
    steps: [
      { id: 'cheap', when: 'once', minutes: 3, show(x) {
        const b = bank(x);
        const r = b > 0 ? vaultRows(x).map((v) => ({ ...v, to: levelsUnder(x, v, b * 0.005) })).filter((v) => v.to > v.lv && v.name !== 'Teh TOM').sort((a, c) => a.cost - c.cost) : [];
        if (!r.length) return null;
        return step(`In the W1 Upgrade Vault, buy the cheap upgrades: ${upTo(r.map((v) => `${v.name} ${v.lv} to ${v.to}`), 80)}.`, `Each of these levels costs under 0.5% of your ${x.fmt(b)} coins. ${plural(r.length, 'upgrade')} qualify; buy from the cheapest up.`);
      } },
      { id: 'mastery-tom', when: 'once', minutes: 3, show(x) {
        const b = bank(x), rows = vaultRows(x), out = [];
        let left = b;
        for (const n of ['Vault Mastery III', 'Teh TOM']) { const v = rows.find((r) => r.name === n); if (v) { const [to, c] = spendDown(x, v, left, 0.1); left = c; if (to > v.lv) out.push(`${n} ${v.lv} to ${to}`); } }
        if (!out.length) return null;
        return step(`In the W1 Upgrade Vault, buy ${out.join(', then ')}.`, `Stop when one level costs over 10% of the coins left (bank ${x.fmt(b)}). Mastery III boosts most later upgrades; each Teh TOM level is +2 Tome points.`);
      } },
      { id: 'rung', when: 'daily', minutes: 3, show(x) {
        const b = bank(x), miss = new Map(missing(x, 'vault').map((m) => [m.label, m.goal]));
        const t = vaultRows(x).filter((v) => miss.has(v.name) && v.cost <= b * 0.1 && v.cost > b * 0.005 && v.name !== 'Vault Mastery III' && v.name !== 'Teh TOM').sort((a, c) => a.cost - c.cost);
        if (!t.length) return null;
        return step(`After collecting coins, buy vault rung upgrades cheapest first: ${upTo(t.map((v) => v.name), 70)}.`, upTo(t.map((v) => `${v.name} ${v.lv}/${miss.get(v.name)} (${x.fmt(v.cost)})`), 190) + '.');
      } },
      { id: 'darts', when: 'weekly', minutes: 5, show(x) {
        return x.sum([435, 436, 437, 438].map((i) => x.num(x.o[i]))) > 0 ? step('In the W1 Darts minigame upgrades, choose the one that makes all Vault upgrades cheaper.', `Vault discount level ${x.num(x.o[437])}. It divides every vault cost and has no listed cap.`) : null;
      } },
    ],
  },
  {
    id: 'starsigns', name: 'Star signs', kind: 'ladder', leverage: 2, effort: 2,
    why: 'Constellation points buy star signs. The reference tool ends on a list of notable signs, not on a raw count.',
    leverageReason: 'A few useful signs plus constellation bonuses; the main payoff comes earlier with Infinite Star Signs and Seraph Cosmos.',
    mistakes: ['Buying cheap filler signs only to reach a count.'],
    sources: ['itb/parsers/starSigns.ts', 'itb/data/website-data/shared-data.json', 'arb/mysite/consts/progression_tiers.py'],
    steps: [
      { id: 'claim-check', when: 'once', minutes: 3, show(x) {
        const r = openStars(x).filter((c) => c.n >= c.need);
        return r.length ? step(`At the Telescope, check ${upTo(r.map((c) => `${c.id} (${mapName(x, c.map)})`), 80)}.`, `Enough characters are recorded (${upTo(r.map((c) => `${c.id} ${c.n}/${c.need}`), 60)}), but not marked complete. Finish them there if it lets you.`) : null;
      } },
      { id: 'visits', when: 'active', minutes: 20, show(x) {
        const r = openStars(x).filter((c) => c.n < c.need && GATHER.test(c.goal)).sort((a, b) => b.n / b.need - a.n / a.need);
        return r.length ? step(`Finish the visit and gather constellations: ${upTo(r.map((c) => c.id), 60)}.`, upTo(r.map((c) => starText(x, c)), 215, '. ') + '.') : null;
      } },
      { id: 'fights', when: 'active', minutes: 45, show(x) {
        const r = openStars(x).filter((c) => c.n < c.need && !GATHER.test(c.goal) && c.id[0] === 'F').sort((a, b) => b.n / b.need - a.n / a.need);
        return r.length ? step(`Do the W6 task constellations: ${upTo(r.map((c) => `${c.id} (${c.n}/${c.need})`), 60)}.`, upTo(r.map((c) => starText(x, c)), 215, '. ') + '.') : null;
      } },
      { id: 'older', when: 'active', minutes: 10, show(x) {
        const r = openStars(x).filter((c) => c.n < c.need && !GATHER.test(c.goal) && c.id[0] !== 'F').sort((a, b) => a.need - a.n - (b.need - b.n));
        return r.length ? step(`Finish the older constellations: ${upTo(r.map((c) => `${c.id} (${c.n}/${c.need})`), 60)}.`, upTo(r.map((c) => starText(x, c)), 215, '. ') + '.') : null;
      } },
      { id: 'notable', when: 'once', minutes: 5, show(x) {
        if (!hasSign(x, 'Seraph_Cosmos')) return null;
        const r = SIGNS.filter(([n]) => !hasSign(x, n));
        return r.length ? step('At the Telescope, spend the star points you have on missing notable signs.', upTo(r.map(([n, c]) => `${signName(n)} (${c})`), 190) + '. Cost in brackets.') : null;
      } },
    ],
  },
  {
    id: 'owl', name: 'Orion (Owl)', kind: 'ladder', leverage: 1, effort: 2,
    why: 'Megafeathers give permanent EXP, damage and drop rate, plus a Tome row that slows down quickly.',
    leverageReason: 'Once the ladder is done only slow extra Megafeathers remain.',
    mistakes: ['Taking a Megafeather before the suggested number of Feather Restarts.'],
    sources: ['arb/mysite/w1/owl.py'],
    steps: [
      { id: 'megafeather', when: 'weekly', minutes: 3, show(x) {
        const mf = x.num(x.o[262]), r = x.num(x.o[258]), goal = OWL_RESTARTS[mf];
        if (!(x.num(x.o[254]) > 0) && mf < 1) return null;
        return step('At Orion in W1, buy all affordable feather upgrades and do Feather Restarts.', `Megafeathers ${mf}, restarts ${r}. ${!goal ? 'Past the reference list, so treat it as a check-in.' : r >= goal ? 'Enough restarts: take the next Megafeather.' : `Take the next Megafeather after about ${goal} restarts.`}`);
      } },
    ],
  },
  {
    id: 'bubbles', name: 'Alchemy bubbles (incl. Tome: Total Bubble LV)', kind: 'ladder', leverage: 5, effort: 5,
    why: 'Bubbles boost skilling efficiency, tools, damage and kills, and their total level feeds a large Tome row.',
    leverageReason: 'Bubbles multiply almost everything else, and the total feeds one of the largest Tome rows.',
    mistakes: ['Removing the last Kattlekruk link to pick another god.', 'Rolling new bubbles on a character or preset without Bubble Breakthrough.', 'Hand-leveling the lowest early bubbles: No Bubble Left Behind raises the lowest ones at level 2 or higher every day.'],
    sources: ['itb/parsers/world-2/alchemy.ts', 'itb/parsers/world-5/divinity.ts', 'https://www.digitaltq.com/wiki/idleon/kattlekruk-bubbles', 'https://gameslikefinder.com/article/idleon-alchemy-guide/'],
    steps: [
      { id: 'new-bubbles', when: 'once', minutes: 15, show(x) {
        const r = CAULDRONS.map((n, c) => { const k = bubblesOpen(x, c); return { n, k, left: x.list(x.C.bubbles?.[c]).length - k, tries: Math.floor(x.num(x.s.CauldronInfo?.[5]?.[c]) / brewPerTry(k)) }; }).filter((c) => c.left > 0 && c.tries >= 100).sort((a, b) => a.k - b.k);
        if (!r.length) return null;
        const bb = x.chars.map((c) => ({ c, lv: x.num(x.s[`SL_${c.i}`]?.[492]) })).sort((a, b) => b.lv - a.lv)[0];
        return step(`In the W2 brewing cauldrons, spend stored brew on New Bubble attempts${bb?.lv > 0 ? ` with ${bb.c.name}` : ''}.`, `${r.map((c) => `${c.n} ${x.fmt(c.tries)}`).join(', ')} tries stored at today's price.${bb?.lv > 0 ? ` Bubble Breakthrough is ${bb.lv} there.` : ''} Odds fall with every unlock.`);
      } },
      { id: 'brew-luck', when: 'weekly', minutes: 5, show(x) {
        if (!x.list(x.s.CauldUpgLVs).length) return null;
        const r = CAULDRONS.map((n, c) => ({ n, lv: x.num(x.s.CauldUpgLVs?.[4 * c + 1]), left: x.list(x.C.bubbles?.[c]).length - bubblesOpen(x, c) })).filter((c) => c.lv < 170 && c.left > 0).sort((a, b) => a.lv - b.lv);
        if (!r.length) return null;
        const brewing = jobs(x).filter((v) => v >= 0 && v < 4).length;
        return step('In Alchemy, assign brewers between sigil goals and raise each cauldron\'s Luck boost toward 170.', `Luck: ${r.map((c) => `${c.n} ${c.lv}`).join(', ')}. ${brewing ? plural(brewing, 'character') : 'No character'} brewing in a cauldron. Each level adds 5% of the base new-bubble chance.`);
      } },
      { id: 'rung', when: 'weekly', minutes: 10, show(x) {
        const t = bubbleTargets(missing(x, 'bubbles')), larry = bubbleRows(x).find((b) => b.name === 'Laaarrrryyyy'), first = larry && larry.lv > 0 && larry.lv < 150;
        if (!t.length) return null;
        return step(`In the W2 cauldrons, level ${first ? 'Laaarrrryyyy to 150, then ' : ''}the bubbles that complete this rung.`, `${first ? `Laaarrrryyyy ${larry.lv}/150. ` : ''}${upTo(t.map((m) => `${m.label} ${m.cur}/${m.goal}`), 120)}. Larry gives a chance that one upgrade counts twice.`);
      } },
      { id: 'particles', when: 'daily', minutes: 3, show(x) {
        const p = x.num(x.o[135]), t = bubbleTargets([...missing(x, 'bubbles'), ...next(x, 'bubbles')]);
        if (!(x.num(x.s.Atoms?.[4]) > 0) || !t.length || p <= 0) return null;
        return step(`Use the ${plural(p, 'particle upgrade')} left today on target bubbles in the W2 cauldrons.`, `Targets: ${upTo(t.map((m) => m.label), 80)}. Particles only appear for a first ingredient once one level costs 100M or more, and not for W6 items.`);
      } },
      { id: 'next-stage', when: 'weekly', minutes: 10, show(x) {
        const now = new Map(missing(x, 'bubbles').map((m) => [m.label, m.goal])), rows = bubbleRows(x);
        const t = bubbleTargets(next(x, 'bubbles')).filter((m) => m.goal !== now.get(m.label));
        if (!t.length) return null;
        const vials = vialRows(x).filter((v) => v.lv === 11 || v.lv === 12), clash = t.map((m) => ({ m, v: vials.find((v) => v.item === rows.find((b) => b.name === m.label)?.item) })).find((z) => z.v);
        return step(`Continue in the W2 cauldrons toward ${x.ladder('bubbles').nextStage || 'the next stage'}: ${upTo(t.map((m) => m.label), 60)}.`, `${upTo(t.map((m) => `${m.label} ${m.cur}/${m.goal}`), 120)}.${clash ? ` Max the ${clash.v.name} vial before spending ${clash.v.item} on ${clash.m.label}.` : ''}`);
      } },
      { id: 'kattlekruk', when: 'weekly', minutes: 5, show(x) {
        const slot = x.list(x.C.gods).findIndex((g) => g.name === 'Kattlekruk');
        if (slot < 0 || x.num(x.s.Divinity?.[25]) <= slot) return null;
        const on = x.chars.filter((c) => x.num(x.s.Divinity?.[12 + c.i], -1) === slot).map((c) => c.name);
        const ks = stampRows(x).find((r) => r.name === 'Kruker Stamp'), arc = x.num(x.s.ArcadeUpg?.[61]), z = x.num(x.s.Spelunk?.[45]?.[1]);
        if (on.length && arc >= 100 && z >= 5) return null;
        return step('Keep one character linked to Kattlekruk in Divinity and raise his daily bubble levels.', `${on.length ? `Linked: ${upTo(on, 40)}.` : 'No main link is on him; check the Divinity screen.'} Zenith Kruk Bubbles ${z}/5, Arcade Kruk Bubble LVs ${arc}/100${ks ? `, Kruker Stamp ${ks.lv}` : ''}.`);
      } },
    ],
  },
  {
    id: 'vials', name: 'Alchemy vials', kind: 'ladder', leverage: 3, effort: 5,
    why: 'Every locked vial is a missing bonus, and each maxed vial adds 2% to all vials through the Vial Mastery rift bonus.',
    leverageReason: 'Broad but individually small bonuses; unlocks are luck-gated and the last level needs 1B of an item.',
    mistakes: ['Depositing a vial item below 10M and losing a greenstack.', 'Spending a vial ingredient on bubbles right before that vial can be maxed.'],
    sources: ['arb/mysite/w2/alchemy_vials.py', 'itb/parsers/world-2/alchemy.ts', 'itb/data/website-data/vials.json', 'https://gameslikefinder.com/article/idleon-alchemy-guide/'],
    steps: [
      { id: 'roll-daily', when: 'daily', minutes: 3, show(x) {
        const n = rollable(x).length, left = triesLeft(x);
        if (!n) return null;
        return step(left > 0 ? 'At the W2 cauldron, drop several stacks of locked-vial items on it one right after another, every day.' : 'After the next daily reset, drop several stacks of locked-vial items on the W2 cauldron in quick succession.', `${plural(n, 'locked vial')} with items in stock, ${left > 0 ? `${left} attempt${left === 1 ? '' : 's'} ready` : 'no attempts left today'}. Rapid drops can exceed the daily count because each roll waits for its animation.`);
      } },
      { id: 'roll-order', when: 'daily', minutes: 2, show(x) {
        const rank = (v) => { const k = ROLL_FIRST.indexOf(v.name); return k >= 0 ? k : v.n >= GREEN ? 10 : 20; };
        const r = rollable(x).sort((a, b) => rank(a) - rank(b) || b.n - a.n);
        return r.length ? step(`Roll these locked vials first in Alchemy: ${upTo(r.slice(0, 3).map((v) => v.name), 70)}.`, upTo(r.map((v) => `${v.item} (${v.name}, ${x.fmt(v.n)})`), 210) + '.') : null;
      } },
      { id: 'max-now', when: 'once', minutes: 5, show(x) {
        const r = vialRows(x).filter((v) => v.lv >= 11 && v.lv < 13 && !NO_MAX.includes(v.item) && v.n >= VIAL_COST[v.lv] + GREEN).sort((a, b) => b.lv - a.lv);
        return r.length ? step(`Deposit now in the W2 vials: ${upTo(r.map((v) => `${v.name} ${v.lv} to ${v.lv + 1}`), 90)}.`, `${upTo(r.map((v) => `${v.item} ${x.fmt(v.n)}, cost ${x.fmt(VIAL_COST[v.lv])}`), 120)}. This still leaves a 10M greenstack.`) : null;
      } },
      { id: 'max-12', when: 'overnight', minutes: 5, show(x) {
        const r = vialRows(x).filter((v) => v.lv === 12 && !NO_MAX.includes(v.item) && v.n < VIAL_COST[12] + GREEN).sort((a, b) => b.n - a.n);
        return r.length ? step(`Stack ${r[0].item} to 1.01B for the last level of ${r[0].name} in the W2 vials.`, `Closest first: ${upTo(r.map((v) => `${v.name} (${v.item} ${x.fmt(v.n)})`), 130)}. The last level costs 1B; 10M keeps the greenstack.`) : null;
      } },
      { id: 'max-11', when: 'overnight', minutes: 5, show(x) {
        const r = vialRows(x).filter((v) => v.lv === 11 && !NO_MAX.includes(v.item) && v.n < VIAL_COST[11] + GREEN).sort((a, b) => b.n - a.n);
        return r.length ? step(`Stack ${r[0].item} to 110M for ${r[0].name} 11 to 12 in the W2 vials.`, `Closest first: ${upTo(r.map((v) => `${v.name} (${v.item} ${x.fmt(v.n)})`), 130)}. That level costs 100M; 10M keeps the greenstack.`) : null;
      } },
    ],
  },
  {
    id: 'sigils', name: 'Sigils', kind: 'ladder', leverage: 2, effort: 2,
    why: 'Sigils charge passively on the characters you assign. Pea Pod makes every later sigil faster.',
    leverageReason: 'Slow gains, but moving characters to the right sigil costs minutes.',
    mistakes: ['Pouring time into sigils far from their next stage while a ladder target has nobody on it.'],
    sources: ['itb/parsers/world-2/alchemy.ts', 'arb/mysite/models/w2/alchemy_p2w.py', 'itb/data/website-data/shared-data.json'],
    steps: [
      { id: 'staff-targets', when: 'once', minutes: 4, show(x) {
        const want = sigilWanted(x), wantSet = new Set(want.map((r) => r.name)), empty = want.filter((r) => !r.on.length).slice(0, 2);
        const away = sigilRows(x).filter((r) => r.on.length && !wantSet.has(r.name) && (!r.cost || r.cur / r.cost < 0.5));
        const idle = jobs(x).map((v, c) => (v < 0 && c < 10 ? c : -1)).filter((c) => c >= 0);
        if (!empty.length || (!away.length && !idle.length)) return null;
        const src = away.length ? `the characters on ${upTo(away.map((r) => r.name), 45, ' and ')}` : upTo(idle.map((c) => named(x, c)), 45);
        return step(`In the Alchemy Sigils tab, move ${src} to ${empty.map((r) => r.name).join(' and ')}.`, `${empty.map((r) => sigilLine(x, r)).join('; ')}.${away.length ? ` Characters now: ${upTo(away.map((r) => `${r.name} ${r.on.length}`), 60)}, far from their next stage.` : ''}`);
      } },
      { id: 'next-targets', when: 'weekly', minutes: 3, show(x) {
        const want = sigilWanted(x), near = sigilRows(x).filter((r) => r.on.length && r.cost && r.cur / r.cost >= 0.5);
        if (!want.length) return null;
        return step(`In the Alchemy Sigils tab, ${near.length ? `leave ${upTo(near.map((r) => r.name), 40)} staffed until done, then ` : ''}work through the targets in order.`, `${near.length ? `${upTo(near.map((r) => sigilLine(x, r)), 70)}. ` : ''}Order: ${upTo(want.map((r) => `${r.name} (${x.fmt(r.left)} left)`), 125)}.`);
      } },
      { id: 'eleventh', when: 'once', minutes: 1, show(x) {
        const r = jobs(x).map((v, c) => (v >= 100 && c >= 10 ? c : -1)).filter((c) => c >= 0);
        return r.length ? step(`Move ${r.map((c) => named(x, c)).join(', ')} from sigils to a brewing cauldron in Alchemy.`, 'Per the reference parser only the first 10 characters charge sigils, so later characters add nothing there.') : null;
      } },
      { id: 'lab-lit', when: 'weekly', minutes: 1, show(x) {
        return jobs(x).some((v) => v >= 100) ? step('After any Lab change, confirm the sigil bonus in the Lab mainframe is still lit.', 'Sigils of Olden Alchemy gates charging: the rate is zero when it is off.') : null;
      } },
      { id: 'speed', when: 'weekly', minutes: 5, show(x) {
        if (!sigilWanted(x).length) return null;
        const v = vialRows(x), out = ['Willow Sippy', 'Turtle Tisane'].map((n) => v.find((r) => r.name === n)).filter((r) => r && r.lv < 13).map((r) => `${r.name} vial ${r.lv}/13`);
        const st = stampRows(x).find((r) => r.name === 'Sigil Stamp'), arc = x.num(x.s.ArcadeUpg?.[43]), pea = sigilRows(x).find((r) => r.name === 'Pea Pod');
        if (pea && pea.st < 4) out.push(`Pea Pod ${STAGE_UP[pea.st] || 'locked'}`);
        if (arc < 100) out.push(`Arcade Sigil EXP ${arc}/100`);
        if (!out.length) return null;
        if (st) out.push(`Sigil Stamp ${st.lv}`);
        return step('Raise sigil speed when you can: Alchemy vials, stamp, Arcade and the Big Sig Fig legend talent.', out.join(', ') + '.');
      } },
    ],
  },
  {
    id: 'armorsets', name: 'Armor sets (Smithy)', kind: 'ladder', leverage: 3, effort: 4,
    why: 'Each Smithy set is a permanent account bonus: Marbiglass gives +10% All Stat, Godshard gives 1.15x Summoning winner bonuses.',
    leverageReason: 'Permanent account bonuses that only need materials and one fitting session.',
    mistakes: ['Crafting Marbiglass armor into Godshard before the Smithy shows Marbiglass unlocked.', 'Assuming a Slab entry is enough: the set is checked on pieces that are worn.'],
    sources: ['itb/parsers/world-3/armorSmithy.ts', 'itb/data/website-data/crafts.json', 'https://www.digitaltq.com/wiki/idleon/equipment-sets'],
    steps: [
      { id: 'bars', when: 'overnight', minutes: 10, show(x) {
        const p = setPlan(x), r = x.list(p?.lack).filter((m) => /Bar$/.test(m.raw));
        if (!r.length) return null;
        const ore = { MarbleBar: 'Marble', GodshardBar: 'Godshard', DreadloBar: 'Dreadlo' };
        return step(`Gather ore and smelt ${upTo(r.map((m) => m.name), 60)} at the forge for the ${p.st.name} set.`, r.map((m) => `${m.name} ${x.fmt(m.n)}/${x.fmt(m.need)}${x.C.itemNames?.[ore[m.raw]] ? `, ${x.item(ore[m.raw])} ${x.fmt(have(x, ore[m.raw]))}` : ''}`).join('; ') + '.');
      } },
      { id: 'materials', when: 'overnight', minutes: 5, show(x) {
        const p = setPlan(x), r = x.list(p?.lack).filter((m) => !/Bar$/.test(m.raw));
        return r.length ? step(`Gather the missing materials for the ${p.st.name} set: ${upTo(r.map((m) => m.name), 70)}.`, upTo(r.map((m) => `${m.name} ${x.fmt(m.n)}/${x.fmt(m.need)}`), 200) + '.') : null;
      } },
      { id: 'parts', when: 'once', minutes: 10, show(x) {
        const p = setPlan(x);
        return p?.parts.length ? step(`For the ${p.st.name} set, first craft the earlier gear it is built from at the Anvil.`, `Not owned: ${upTo([...new Set(p.parts)].map((r) => x.item(r)), 180)}.`) : null;
      } },
      { id: 'craft', when: 'once', minutes: 10, show(x) {
        const p = setPlan(x), c = p ? craftable(x, p) : [];
        if (!c.length) return null;
        const chain = [...new Set(c.flatMap((raw) => bill(x, raw).crafts))], base = [...new Set(chain.flatMap((raw) => Object.keys(RECIPES[raw]).filter((m) => isGear(m) && have(x, m) < 1 && wornBy(x, m).length)))];
        return step(`At the Anvil craft ${upTo(chain.map((r) => x.item(r)), 100, ', then ')}.`, `Materials for all of these are covered.${base.length ? ` Take off first: ${upTo(base.map((m) => `${x.item(m)} (${wornBy(x, m)[0]})`), 130)}.` : ''}`);
      } },
      { id: 'wear', when: 'once', minutes: 5, show(x) {
        const p = setPlan(x);
        if (!p || p.todo.length) return null;
        return step(`Wear the full ${p.st.name} set on one character, then check the W3 Armor-Set Smithy shows it as unlocked.`, `All ${p.pieces.length} pieces exist. Worn together: every armor piece, ${p.st.needTools} tools and one weapon of the set.`);
      } },
      { id: 'godshard-stock', when: 'overnight', minutes: 5, show(x) {
        const p = setPlan(x);
        if (!p || p.st.id !== 'MARBIGLASS_SET') return null;
        const need = {};
        SETS[1].armors.forEach((a) => Object.entries(RECIPES[a] || {}).forEach(([m, q]) => { if (!isGear(m) && !/Bar$/.test(m)) need[m] = (need[m] || 0) + q; }));
        const r = Object.entries(need).map(([m, q]) => ({ name: x.item(m), n: have(x, m), q })).filter((m) => m.n < m.q).sort((a, b) => a.n / a.q - b.n / b.q);
        return r.length ? step(`Start stacking the Godshard armor materials: ${upTo(r.map((m) => m.name), 80)}.`, upTo(r.map((m) => `${m.name} ${x.fmt(m.n)}/${x.fmt(m.q)}`), 130) + '. Godshard needs all 6 tools and consumes the Marbiglass armor.') : null;
      } },
    ],
  },
  {
    id: 'tome:80', name: 'Arcade gold ball shop (incl. Tome row)', kind: 'tome', leverage: 3, effort: 5,
    why: 'A linear Tome row: every shop level counts the same, and many late-system bonuses live here.',
    leverageReason: 'Permanent bonuses to prisma, Kruk, amber, research and villagers; slow daily income.',
    mistakes: ['Using Cosmic Balls on a minor bonus.', 'Buying the placeholder "who knows" rows.'],
    sources: ['itb/parsers/world-2/arcade.ts', 'ie/data/domain/world-2/arcade.tsx', 'https://gameslikefinder.com/article/idleon-arcade-shop-priority/', 'https://www.digitaltq.com/wiki/idleon/arcade'],
    steps: [
      { id: 'claim', when: 'daily', minutes: 5, show(x) {
        const w = ballsWaiting(x);
        return w && step('Claim arcade balls at the W2 Arcade and play them all.', `${w} Unclaimed balls stop after about 48 hours (up to 58 with a stamp).`);
      } },
      { id: 'priority', when: 'weekly', minutes: 3, show(x) {
        const rows = arcadeRows(x), gold = x.num(x.o[75]), all = ARCADE_FIRST.map((i) => rows[i]).filter((a) => a && a.lv < 100 && a.sale !== false);
        if (!all.length) return null;
        const can = all.filter((a) => arcadeCost(a) <= gold), r = can.length ? can : all;
        return step(`In the W2 gold ball shop, ${can.length ? 'buy' : 'save for'} ${all[0].sale === true ? 'these from the current selection' : 'these when they are on sale'}: ${upTo(r.map((a) => a.name), 55)}.`, `${x.fmt(gold)} gold balls. ${upTo(r.map((a) => `${a.name} ${a.lv} (${arcadeCost(a)})`), 130)}. Prices before the stamp discount.`);
      } },
      { id: 'cheap-levels', when: 'weekly', minutes: 3, show(x) {
        const t = pts(x, 80), rows = arcadeRows(x);
        if (!t || rows.some((a) => ARCADE_FIRST.includes(a.i) && a.lv < 100 && a.sale === true)) return null;
        const gold = x.num(x.o[75]), r = rows.filter((a) => a.real && a.lv < 100 && a.sale !== false && arcadeCost(a) <= gold).sort((a, b) => arcadeCost(a) - arcadeCost(b)).slice(0, 8);
        if (!r.length) return null;
        return step(rows.some((a) => a.sale === true) ? 'No priority bonus is on sale: buy the cheapest bonuses on sale in the W2 gold ball shop.' : 'When no priority bonus is on sale, buy the cheapest real bonuses on sale in the W2 gold ball shop.', `${x.fmt(gold)} gold balls. ${upTo(r.map((a) => `${a.name} ${a.lv} (${arcadeCost(a)})`), 110)}. Tome row: ${x.fmt(t.q)} levels, ${t.left} points left.`);
      } },
      { id: 'cosmic', when: 'once', minutes: 2, show(x) {
        const c = x.num(x.o[324]), g = arcadeRows(x)[39];
        if (!g || g.lv !== 100 || c <= 0) return null;
        return step(c < 5 ? 'Save Cosmic Balls for Gold Ball Gain in the W2 gold ball shop.' : g.sale === false ? 'Keep 5 Cosmic Balls for Gold Ball Gain until the W2 gold ball shop offers it.' : 'Spend 5 Cosmic Balls on Gold Ball Gain in the W2 gold ball shop.', `${c} held, 5 needed. Gold Ball Gain is 100; level 101 doubles its bonus.${g.sale === false ? ' It is not in the current selection.' : ''}`);
      } },
    ],
  },
  {
    id: 'tome:10', name: 'Trophies Found', kind: 'tome', leverage: 2, effort: 3,
    why: 'A linear Tome row: each new trophy is worth the same, up to 22. Trophies also work in the Gallery.',
    leverageReason: 'Good Tome points for a few single sittings.',
    mistakes: ['Expecting Heroic Spirit right after Emperor showdown 50: every earlier Potti quest must be done, including the crop count and the Godshard set.', 'Counting Trailblazer and Beach Bro: these come from paid packs.'],
    sources: ['https://www.digitaltq.com/wiki/idleon/trophies', 'itb/data/website-data/quests.json'],
    steps: [
      { id: 'dice', when: 'active', minutes: 15, show(x) {
        return trophies(x) && !found(x, 'Trophy5') ? step('Equip the Roll Da Dice star talent and keep rolling until you hit a 1 for the Dice Dynamo trophy.', trophyLine(x)) : null;
      } },
      { id: 'minigames', when: 'active', minutes: 20, show(x) {
        if (!trophies(x) || !(x.num(x.o[33]) > 0)) return null;
        const t = [];
        if (!found(x, 'Trophy21')) t.push('W1 Basketball at Valley of the Beans for 30+ points (Baller)');
        if (!found(x, 'Trophy24')) t.push('W1 Darts at Winding Willows for a nine-dart finish');
        return t.length ? step(`Play ${t.join(' and ')}.`, `${x.num(x.o[33])} daily minigame plays left. ${trophyLine(x)}`) : null;
      } },
      { id: 'royal-worm', when: 'active', minutes: 60, show(x) {
        if (!trophies(x) || found(x, 'Trophy19')) return null;
        const on = quest(x, 'Royal_Worm9').indexOf(0);
        return on >= 0 ? step(`Continue Royal Worm quest 9 on ${named(x, on)}: defeat 25,000 Crystal Custards in W4.`, 'Gives the Nebula Royal trophy. A long project: do it in blocks with a crystal setup.') : null;
      } },
      { id: 'picnic', when: 'daily', minutes: 3, show(x) {
        if (!trophies(x) || found(x, 'Trophy1')) return null;
        const best = x.chars.map((c) => { let n = 1; while (n <= 12 && x.num(x.s[`QuestComplete_${c.i}`]?.[`Picnic_Stowaway${n}`], -1) === 1) n++; return { c, n }; }).sort((a, b) => b.n - a.n)[0];
        if (!best || best.n < 2 || best.n > 12) return null;
        return step(`Continue the Picnic Stowaway quests in W1 on ${best.c.name}: ${best.n < 12 ? `quest ${best.n} of 12 is next` : 'bring 30 Picnic Tokens'}.`, `Quest 12 gives King of Food and needs 30 Picnic Tokens; you own ${x.fmt(have(x, 'Quest9'))}.`);
      } },
      { id: 'megalodon', when: 'daily', minutes: 5, show(x) {
        return trophies(x) && !found(x, 'Trophy12') && x.num(x.o[33]) > 0 ? step('Use leftover minigame plays on the Fishing minigame for the Megalodon trophy.', `${x.num(x.o[33])} daily minigame plays left. ${trophyLine(x)}`) : null;
      } },
    ],
  },
  {
    id: 'tome:44', name: 'Greenstacks', kind: 'tome', leverage: 1, effort: 5,
    why: 'The row records your best count of 10M stacks in storage at one time, so it only moves above that record.',
    leverageReason: 'Slow Tome points; the main value is materials you gather anyway.',
    mistakes: ['Expecting points from any new stack: the row only moves above your best count.', 'Splitting one item between storage and inventories; only storage counts.', 'Spending below 10M on vials, stamps, bubbles or crafts.'],
    sources: ['engine/tome.mjs', 'arb/mysite/w2/alchemy_vials.py', 'https://www.digitaltq.com/wiki/idleon/the-tome'],
    steps: [
      { id: 'near', when: 'overnight', minutes: 10, show(x) {
        const t = pts(x, 44);
        if (!t) return null;
        const q = [...new Set(x.list(x.s.ChestOrder).map(String))].filter((n) => n !== 'Blank' && n !== 'LockedInvSpace').map((n) => ({ n, c: x.own(n).chest }));
        const cnt = q.filter((r) => r.c >= GREEN).length, r = q.filter((z) => z.c >= GREEN * 0.75 && z.c < GREEN).sort((a, b) => b.c - a.c);
        if (!r.length) return null;
        return step(`Top up near greenstacks in storage: ${upTo(r.map((z) => x.item(z.n)), 85)}.`, `${cnt} stacks now, record ${t.q}: ${Math.max(1, t.q + 1 - cnt)} more before the row moves. ${upTo(r.map((z) => `${x.item(z.n)} ${x.fmt(z.c)}`), 120)}.`);
      } },
    ],
  },
  {
    id: 'tome:25', name: 'Arcade jackpots', kind: 'tome', leverage: 1, effort: 4,
    why: 'Each jackpot up to the fourth is worth Tome points and pays gems and gold balls.',
    leverageReason: 'Luck-driven; the only lever is not missing balls.',
    mistakes: ['Letting unclaimed balls hit the claim cap.'],
    sources: ['https://www.digitaltq.com/wiki/idleon/arcade'],
    steps: [
      { id: 'play', when: 'daily', minutes: 5, show(x) {
        const t = pts(x, 25), w = ballsWaiting(x);
        return t && w ? step('Claim and play all arcade balls at the W2 Arcade before the roughly two-day claim cap.', `${w} Jackpots ${t.q}/${t.x1}, ${t.left} Tome points left. No reliable odds are known.`) : null;
      } },
    ],
  },
  {
    id: 'tome:36', name: 'Goblin Gorefest (no duplicates)', kind: 'tome', leverage: 2, effort: 1,
    why: 'A one-sitting Worship tower defence record with at most one of each wizard type.',
    leverageReason: 'One of the better Tome points per minute while the record is low, but nothing else depends on it.',
    mistakes: ['Placing a second copy of a wizard out of habit: it invalidates the attempt.'],
    sources: ['https://www.digitaltq.com/wiki/idleon/the-tome', 'https://gameslikefinder.com/article/idleon-tower-defence-setup-guide/', 'engine/tome.mjs'],
    steps: [
      { id: 'run', when: 'once', minutes: 25, show(x) {
        const t = pts(x, 36);
        if (!t || t.frac > 0.7) return null;
        const built = Array.from({ length: 9 }, (_, k) => x.num(x.s.Tower?.[9 + k])).filter((v) => v > 0).length, w = gorefestGoal(x, t, 25);
        if (!built) return null;
        return step('Start Goblin Gorefest (W1 Worship, Forest Outskirts) and place at most one of each wizard type.', `Best no-duplicate wave ${t.q}, ${t.left} Tome points left${w ? `; wave ${w} is worth about +25` : ''}. ${built} of 9 wizard towers built.`);
      } },
      { id: 'placement', when: 'once', minutes: 5, show(x) {
        const t = pts(x, 36);
        return t && t.frac <= 0.7 && x.num(x.s.Tower?.[17]) > 0 ? step('In Gorefest, put Voidinator near the spawn portal, Kraken and Frozone to hold enemies, Poisonic Elder on the held group.', 'Public tower defence layout, with one tower of each type.') : null;
      } },
      { id: 'upgrades', when: 'once', minutes: 5, show(x) {
        const t = pts(x, 36);
        return t && t.frac <= 0.7 && x.num(x.s.Tower?.[17]) > 0 ? step('In Gorefest, spend the remaining points on wizard upgrades, Voidinator first.', 'Guide order: Voidinator B, Frozone A, Kraken one B then A, Poisonic two A then B, Stormcaller five B then A, Boulder B, Pulse A.') : null;
      } },
    ],
  },
  {
    id: 'weekly-battle', name: 'Weekly Battle (W2)', kind: 'system', leverage: 2, effort: 2,
    why: 'Skull tiers beaten for the first time in a week drop trophies; daily fights keep adding trophies and buffs.',
    leverageReason: 'Steady trophies for pocketwatches and a drop-rate star talent.',
    mistakes: ['Using a Gold Pocketwatch during an event (not allowed) or in a low-trophy week.', 'Assuming last week\'s order still works.'],
    sources: ['itb/parsers/world-2/weeklyBossFight.ts', 'itb/parsers/world-2/weeklyBosses.ts', 'https://gameslikefinder.com/article/idleon-weekly-battle-guide/'],
    steps: [
      { id: 'five-skulls', when: 'weekly', minutes: 10, show(x) {
        const k = x.num(x.o[189]);
        return x.o[189] != null && k < 5 ? step('In the W2 Weekly Battle, follow a computed five-skull action order for this week\'s boss.', `Best this week: ${k} of 5 skulls. The order changes with each boss; the Idleon Toolbox weekly bosses page solves it.`) : null;
      } },
      { id: 'daily', when: 'daily', minutes: 5, show(x) {
        return x.num(x.o[190], 1) === 0 ? step('Use the daily Weekly Battle attempt in W2 on a trophy-focused order.', `Daily reset not used in this save. ${x.fmt(x.num(x.o[188]))} trophies held.`) : null;
      } },
      { id: 'shop', when: 'weekly', minutes: 2, show(x) {
        const tr = x.num(x.o[188]), lv = x.maxOf(x.chars.map((c) => x.num(x.s[`SM_${c.i}`]?.[655])));
        if (tr < 2) return null;
        return step(lv < 80 && tr >= 25 ? 'In the Weekly Battle shop, buy the Boss Battle Spillover book (Trophy Starbook) when it is offered.' : 'In the Weekly Battle shop, buy pocketwatches with trophies when they are offered.', `${x.fmt(tr)} trophies, Boss Battle Spillover max level ${lv}. Book 25 trophies, Silver Pocketwatch 2; stock rotates.`);
      } },
    ],
  },
  {
    id: 'colosseum', name: 'Colosseum', kind: 'system', leverage: 1, effort: 1,
    why: 'Colosseum runs give chests. The Tome score is logarithmic, so it is not a Tome project.',
    leverageReason: 'Chests only; not a Tome project.',
    mistakes: ['Pressing Next Round into a crowded screen.'],
    sources: ['https://idleon.wiki/wiki/Colosseum'],
    steps: [
      { id: 'whimsical', when: 'weekly', minutes: 6, show(x) {
        const n = x.num(x.s.CYColosseumTickets);
        if (n < 30 || !(x.num(x.s.FamValColosseumHighscores?.[6]) > 0)) return null;
        return step('Run the Whimsical Colosseum at Picnic Bridgeways (30 tickets) and press Next Round when the screen is nearly empty.', `${x.fmt(n)} tickets banked. Multikills and Next Round raise the multiplier. Golden chests need all 50 waves and the boss within 5 minutes.`);
      } },
    ],
  },
  {
    id: 'killroy', name: 'Killroy', kind: 'system', leverage: 2, effort: 3,
    why: 'Three Tome rows share the same upgrades, and skulls buy small permanent boosts.',
    leverageReason: 'Skulls buy small permanent boosts (Gallery, masterclass drops, W7 EXP); score rows grow slowly.',
    mistakes: ['Letting skulls expire at the weekly reset.', 'Adding more than one point to Talent, Dungeon Credits or Pearls.'],
    sources: ['arb/mysite/w2/killroy.py', 'arb/mysite/models/w2/killroy.py', 'arb/mysite/consts/idleon/w2/killroy.py', 'https://gameslikefinder.com/article/idleon-killroy-guide/'],
    steps: [
      { id: 'fights', when: 'weekly', minutes: 8, show(x) {
        const rooms = x.num(x.o[227]) === 1 ? 3 : 2, v = x.num(x.o[113]), done = v > 0 ? String(v).length : 0; // 1, 21 or 321
        if (!(x.num(x.o[112]) > 0) || done >= rooms) return null;
        const l = [27, 28, 29].map((i) => pts(x, i)).filter(Boolean);
        return step(`Do the ${plural(rooms - done, 'Killroy fight')} left this week in W2 with your strongest area-damage character of each class.`, `${done} of ${rooms} done.${l.length ? ` Best scores: ${l.map((r) => `${r.name.replace(/^.* on an? /, '')} ${x.fmt(r.q)}`).join(', ')}.` : ''}`);
      } },
      { id: 'points', when: 'weekly', minutes: 1, show(x) {
        const t = x.num(x.o[106]), k = x.num(x.o[108]), fights = x.num(x.o[112]);
        if (fights < 16) return fights > 0 ? step('Put Killroy upgrade points into Timer until the Bonus Skulls upgrade unlocks.', `Timer ${t}. ${fights} of 16 fights done for Bonus Skulls.`) : null;
        const low = k / Math.max(1, t) < 2 / 3 && k < 900;
        if (!low && t >= 180) return null;
        const goal = low ? Math.min(900, Math.max(k + 2, Math.ceil((t * 2) / 3))) : Math.min(180, Math.max(t + 3, Math.ceil(k * 1.5)));
        return step(`Put the next Killroy upgrade points into ${low ? `Bonus Skulls (${k} to ${goal})` : `Timer (${t} to ${goal})`}.`, `Skulls ${k}, Timer ${t}. AutoReview keeps 2 Skulls per 3 Timer; a public guide pushes Timer to 160 first if you only want Tome scores.`);
      } },
      { id: 'third-fight', when: 'weekly', minutes: 4, show(x) {
        const sk = x.num(x.o[105]);
        if (x.num(x.o[227]) === 1 || sk < 4 || !killroyShop(x)) return null;
        return step('In the Killroy skull shop, buy the arcade balls first, then roll the 3rd weekly fight unlock.', `${x.fmt(sk)} skulls. Both cost 4; the unlock is 1% per roll, so about 100 rolls on average.`);
      } },
      { id: 'boosts', when: 'weekly', minutes: 2, show(x) {
        const sk = x.num(x.o[105]);
        if (sk < 6 || x.num(x.o[466]) < 3) return null;
        const buy = [[15, 'Gallery grade'], [6, 'W7 skill EXP'], [10, 'daily coral']].filter(([c]) => sk >= c).map(([, n]) => n);
        return step(`Spend leftover skulls in the Killroy skull shop: ${buy.join(', then ')}.`, `${x.fmt(sk)} skulls. Gallery 15 each (${x.num(x.o[467])} bought; the first two are a 5% roll each), W7 EXP 6 (${x.num(x.o[469])}), coral 10 (${x.num(x.o[470])}).`);
      } },
    ],
  },
  {
    id: 'gem-shop', name: 'Gem shop priorities', kind: 'system', leverage: 2, effort: 4,
    why: 'Free gems buy one permanent upgrade at a time, so the order matters.',
    leverageReason: 'Permanent purchases, but slow with free gems.',
    mistakes: ['Spending gems on consumables while permanent upgrades are open.'],
    sources: ['engine/coach.mjs', 'arb/mysite/general/active.py'],
    steps: [
      { id: 'buy', when: 'once', minutes: 2, show(x) {
        const g = x.num(x.s.GemsOwned), r = gemRows(x);
        return r.length && r[0].cost <= g ? step(`In the Gem Shop, buy ${r[0].n} (${r[0].cost} gems).`, `${x.fmt(g)} gems, ${r[0].bought} of ${r[0].want} bought. ${r.length > 1 ? `After it: ${upTo(r.slice(1).map((z) => `${z.n} (${z.cost})`), 90)}. ` : ''}Order is this tracker's community list.`) : null;
      } },
      { id: 'save', when: 'weekly', minutes: 1, show(x) {
        const g = x.num(x.s.GemsOwned), r = gemRows(x);
        return r.length && r[0].cost > g ? step(`Save gems for ${r[0].n} (${r[0].cost}) in the Gem Shop.`, `${x.fmt(g)} gems. In community order: ${upTo(r.map((z) => `${z.n} ${z.bought}/${z.want} (${z.cost})`), 150)}.`) : null;
      } },
      { id: 'boss-keys', when: 'daily', minutes: 10, show(x) {
        const k = x.list(x.s.CYKeysAll).map((v) => x.num(v)), tot = x.sum(k), kills = x.num(x.o[195]);
        if (tot < 1 || kills >= 300 || !(x.num(x.s.TaskZZ2?.[1]?.[4]) > 0)) return null; // gem drops need the W2 merit
        const r = k.map((n, i) => ({ n, name: BOSSES[i] || `World ${i + 1}` })).filter((b) => b.n > 0).sort((a, b) => b.n - a.n);
        return step('Use banked boss keys on world bosses for gems, up to the daily limit.', `${x.fmt(tot)} keys: ${upTo(r.map((b) => `${b.name} ${x.fmt(b.n)}`), 120)}.`);
      } },
    ],
  },
];
