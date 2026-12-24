// W6 and masterclass playbooks: every step is a function of the save. Pure, no imports.
import { treeCut } from '../cuts.mjs';
// Game constants below come from the toolbox data (see sources); every player number is read from the save.

// Fighting maps: [map, mob, coin value (drives dust, bone and tachyon type), portal destinations]
const MAPS = [
  [1,'mushG',5,[2]], [2,'frogG',35,[14,39]], [8,'poopSmall',480,[15]], [9,'poopSmall',480,[38]], [13,'branch',270,[18,30]], [14,'beanG',70,[16,17]], [15,'ratB',550,[9]], [16,'slimeG',110,[19,13]], [17,'mushR',15], [18,'acorn',300,[31]], [19,'snakeG',150,[24]], [24,'carrotO',200,[26,37]], [26,'goblinG',250,[27]], [27,'plank',290,[37,28]], [28,'frogBIG',350], [30,'acorn',300], [31,'mushW',440], [51,'jarSand',310,[52]], [52,'mimicA',350,[53,67]], [53,'crabcake',380,[57]], [57,'coconut',400,[58]], [58,'sandcastle',430,[59]], [59,'pincermin',460,[60]], [60,'potato',490,[62]], [62,'steak',520,[63]], [63,'moonman',555,[64]], [64,'sandgiant',610,[65,69]], [65,'snailZ',670], [101,'sheep',730,[103]], [103,'flake',770,[104]], [104,'stache',800,[105,116]], [105,'bloque',830,[106]], [106,'mamoth',865,[107]], [107,'snowball',870,[108]], [108,'penguin',880,[109]], [109,'thermostat',920,[110]], [110,'glass',955,[111]], [111,'snakeB',985,[112]], [112,'speaker',1020,[113]], [113,'eye',1075], [116,'ram',1500,[117]], [117,'skele2',2500], [151,'mushP',1100,[152]], [152,'w4a2',1260,[153]], [153,'w4a3',1430,[154]], [154,'demonP',1660,[155]], [155,'w4b2',1850,[156]], [156,'w4b1',2100,[157]], [157,'w4b3',2300,[158]], [158,'w4b4',2500,[159]], [159,'w4b5',2700,[160]], [160,'w4c1',3100,[161]], [161,'w4c2',3500,[162]], [162,'w4c3',4500,[163]], [163,'w4c4',5000], [201,'w5a1',6000,[202]], [202,'w5a2',7000,[203]], [203,'w5a3',8500,[204,216]], [204,'w5a4',10000,[205]], [205,'w5a5',12500,[206]], [206,'w5b1',15000,[207]], [207,'w5b2',17000,[208]], [208,'w5b3',19000,[209]], [209,'w5b4',22000,[210]], [210,'w5b5',25000,[211]], [211,'w5b6',29000,[212]], [212,'w5c1',36000,[213]], [213,'w5c2',50000], [251,'w6a1',65000,[252]], [252,'w6a2',72000,[253]], [253,'w6a3',80000,[254]], [254,'w6a4',89000,[255]], [255,'w6a5',98500,[256]], [256,'w6b1',130000,[257]], [257,'w6b2',145000,[258]], [258,'w6b3',160000,[259]], [259,'w6b4',175000,[260]], [260,'w6c1',200000,[261]], [261,'w6c2',230000,[262]], [262,'w6d1',350000,[263]], [263,'w6d2',400000,[264]], [264,'w6d3',500000], [301,'w7a1',1100000,[302]], [302,'w7a2',1600000,[303]], [303,'w7a3',2500000,[307,304]], [304,'w7a4',3500000,[305]], [305,'w7a5',4700000,[315,306]], [306,'w7a6',7000000], [307,'w7a7',10000000,[310,308]], [308,'w7a8',13000000,[309]], [309,'w7a9',17000000], [310,'w7a10',25300000,[311,310]], [311,'w7a11',35000000,[312]], [312,'w7a12',50000000], [315,'w7b1',12500000,[316]], [316,'w7b2',35000000,[317]], [317,'w7b3',50000000,[325,318]], [318,'w7b4',70000000,[319]], [319,'w7b5',150000000,[320]], [320,'w7b6',250000000,[321]], [321,'w7b7',600000000,[322]], [322,'w7b8',2500000000,[323]], [323,'w7b9',3500000000,[324]], [324,'w7b10',5000000000,[324]], [325,'w7b11',500000000,[326]], [326,'w7b12',2000000000],
];
const GRIM = [[8,1.1,0],[8,1.04,0],[9,1.1,0],[10,1.07,0],[1000,1.3,0],[50,1.6,0],[25,1.11,0],[50,1.18,0],[70,1.15,0],[100,10,0],[150,1.25,0],[1500,1.8,1],[200,1.06,0],[450,1.45,1],[300,1.04,0],[500,1.12,1],[750,1.12,1],[2000,1.25,1],[3500,1.15,1],[4000,1.07,1],[5800,1.15,1],[6250,1.45,1],[7500,1.25,0],[8000,1.2,1],[8500,1.03,1],[10500,1.07,2],[11000,1.4,1],[12000,1.2,0],[13900,1.17,1],[15000,1.15,2],[14500,1.11,2],[16500,1.55,2],[18000,1.1,2],[19750,1.13,2],[21500,1.07,2],[23000,1.04,2],[27000,1.2,1],[34000,1.08,2],[42000,1.06,3],[50000,1.65,3],[57000,1.13,3],[63000,1.07,3],[75000,1.09,3],[85000,1.17,3],[100000,1.08,3],[120000,1.15,3],[150000,1.15,2],[200000,1.1,2],[300000,1.35,2],[500000,1.15,3],[600000,1.18,3],[750000,1.15,3],[1999999999,99999,1],[1999999999,99999,1],[1999999999,99999,1]];
const TESS = [[8,1.08,0],[8,1.1,0],[9,1.12,0],[10,1.07,0],[1000,1.15,0],[50,1.2,0],[25,1.11,0],[50,1.27,0],[70,1.4,0],[100,1.12,0],[1000,1.25,0],[150,1.15,1],[200,1.16,1],[350,1.35,1],[500,1.25,1],[800,1.11,2],[1200,5,1],[1550,1.23,1],[2000,1.55,2],[3500,1.13,2],[10000,1.07,2],[5800,1.15,2],[6250,1.18,1],[7500,1.2,3],[8000,1.21,1],[8500,1.8,2],[5000,1.15,3],[11000,1.28,0],[50000,1.2,3],[13900,1.16,2],[7000,1.55,3],[14500,1.15,2],[16500,1.16,3],[9000,1.11,3],[19750,1.26,1],[200000,1.07,3],[14000,1.04,3],[20000,1.35,4],[30000,1.08,3],[40000,2.35,4],[50000,150,4],[57000,1.25,2],[63000,1.17,3],[1500000,1.09,4],[85000,1.22,3],[10000,40,5],[120000,1.15,4],[150000,1.25,4],[50000,4.5,5],[300000,1.35,3],[500000,1.14,4],[600000,1.5,4],[750000,1.15,4],[950000,1.17,5],[1200000,1.8,5],[1500000,1.35,5],[2000000,1.8,4],[3000000,500,5],[5000000,200,5],[1999999999,99999,1],[1999999999,99999,1],[1999999999,99999,1],[1999999999,99999,1]];
const ABOM = [['Mushgloom', 1, 1], ['Bean of Eternal Boredom', 14, 1], ['Caroot the Sorrowful', 24, 1], ['Croakmaw', 28, 3], ['Oakguard the Large', 30, 2], ['Coilfur the Malformed', 15, 2], ['Puttputt the Ashen', 51, 2], ['The Baker', 53, 3], ['Dunecastle Duo', 58, 1], ['Dreadlord Pringle', 60, 1], ['Astralis the Forsaken', 63, 3], ['The Trapped Dozen', 61, 2], ['Grand Old Snelbie', 65, 0], ['Frostmire the Jagged', 103, 3], ['Baloqui the Melted', 105, 0], ['The Snowmatron', 107, 0], ['Bobo the Fractured', 110, 2], ['Overlord Oculon', 113, 3], ['Bloodbane the Conglomerate', 117, 0], ['Blightcap', 151, 2], ['Doughdough the Tired', 153, 3], ['Purple Flurp', 155, 2], ['Goregloop', 157, 1], ['The Watchful Spire', 159, 0], ['The Unblinking Eye', 163, 1], ['Cheezer Deluxe', 202, 2], ['Bignose the Fallen', 205, 0], ['Moltix and Cragg', 207, 3], ['Lyvii the Broken', 209, 3], ['Ouroboros the Consumer', 213, 0], ['Gigadew of the Valley', 251, 1], ['Splinteroot', 255, 0], ['Glanceron the Illuminator', 257, 1], ['Wisperius the Forgotten', 260, 2], ['Pyol the Estranged', 262, 1]];
const NINJA = [["Centurion Lineage",2,1.31,0],["Way of Bargain",100000000,1.13,0],["Respectful Minded",8500,1.12,8],["Mastery Loot",10000000,1.8,0],["Way of Haste",48000,1.35,2],["Mahjong Boosters",17500,1.25,15],["Gemstone Pilfer",40000000,1.35,0],["Kunai Knowledge",10000,1.45,12],["Currency Conduit",1250,1.1,14],["Name",10000,1.1,9],["Glove Ingenuity",10000000,1.55,11],["Charm Collector",250000,1.43,7],["Nunchaku Grip",350,1.43,13],["Way of Stealth",50,1.08,0],["Looting Ambition",80,1.3,13],["Thick Skin",3650,1.5,14],["Star Sweeping",25000,25,15],["Strange Symbols",10000000000000,3.1,0],["Cheaper Stealth",100000000000000,2.3,0],["Admiring the Art",1000000000000000,1.7,0],["Charming Symbols",10000000000000000,3.5,0],["Funeral Flowers",100000000000000000,5571.5,0],["Double Gemstones",1000000000000000000,9,0],["Shhhhhhhhhhh",1000000000000000000,1.15,0],["Cheaper Mastery",1000000000000000000,1.15,0],["Cheaper Haste",1000000000000000000,1.15,0],["Cheaper Bargain",1000000000000000000,2.3,0],["True Battering",1000000000000000000,1.3,0],["Jadevalanche",1000000000000000000,1.25,0],["Successful Symbols",1e+24,6.3,0],["Grievance Garlands",1e+28,323.5,0],["Omnijade Usable",100000000000000000000,1000000000000000,0]];
const EMP = [0,1,0,2,1,4,0,2,4,3,1,0,2,4,5,0,1,2,4,0,6,5,4,2,7,0,1,3,5,4,11,8,0,7,6,9,2,1,7,10,4,5,7,6,0,2,11,1];
// Compass upgrades: dust type of each node, one digit per upgrade
const CDUST = '00000011021210010001112333400000121032140000011121132232243400000011101011011002122122201313023310234444440133244223231001000142212332134010101421233331121122233332233344000';
const TACH = ['Purple', 'Brown', 'Green', 'Red', 'Silver', 'Gold'], BONE = ['Femur', 'Ribcage', 'Cranium', 'Bovinae'];
const DUST = ['Stardust', 'Moondust', 'Solardust', 'Cooldust', 'Novadust'], WEAK = ['Fire', 'Wind', 'Grass', 'Ice'];
const EMPN = ['Ninja Stealth', 'bones', 'cheaper Farming', 'an Opal', 'dust', 'Equinox fill', 'tachyons', 'bits', 'Summoning winner bonuses', 'a W7 bonus', 'a W7 bonus', 'drop rate'];
// Seeds: [name, first crop, last crop, Farming level]
const SEED = [['Basic', 0, 20, 1], ['Earthy', 21, 45, 10], ['Bulbo', 46, 60, 25], ['Sushi', 61, 83, 50], ['Mushie', 84, 106, 80], ['Glassy', 107, 229, 120], ['Medal', 230, 329, 120]];
// Farming market: [crop id, crop id per level, base cost, growth, crops found to unlock]
const MARKET = [[0, 2, 2, 2, 0], [1, 0.18, 2, 1.13, 3], [7, 0.15, 3, 1.12, 8], [21, 0.14, 6, 1.1, 14], [46, 0.09, 10, 1.1, 31], [30, 0.12, 15, 1.2, 42], [61, 0.11, 25, 1.15, 53], [84, 0.11, 30, 1.2, 80],
  [2, 0.1, 10, 1.1, 19], [2, 0.1, 15, 1.08, 25], [2, 0.1, 25, 1.155, 36], [2, 0.1, 40, 1.06, 48], [2, 0.1, 60, 1.095, 57], [2, 0.1, 80, 1.05, 61], [2, 0.1, 150, 1.125, 95], [2, 0.1, 250, 1.2, 109]];
const JADE_ROWS = [0, 12, 5, 8, 22, 27, 18, 1, 17, 24, 19, 25, 13, 16, 26, 7, 9, 23, 14, 20, 28, 2, 3, 15, 10, 11, 6, 21, 35, 30, 34, 37, 29, 31, 32, 4, 36, 33];
const STONES = [['White', 'Bamboo Laboredge', 25e4], ['Green', 'Lightway Path', 1e6], ['Yellow', 'Yolkrock Basin', 15e7], ['Blue', 'Equinox Valley', 1e7], ['Purple', 'Jelly Cube Bridge', 4e6], ['Red', 'Crawly Catacombs', 4e7], ['Cyan', "Emperor's Castle Doorstep", 5e8]];
const ENDLESS = [4, 5, 1, 6, 4, 0, 5, 6, 7, 8, 3, 10, 2, 9, 7, 1, 6, 5, 2, 8, 3, 4, 10, 6, 1, 7, 2, 0, 6, 3, 5, 8, 9, 4, 6, 2, 1, 5, 10, 8];
const MODS = [['Slow Motion', 'all units move at 60% speed'], ['Fast Forward', 'all units move at 170% speed'], ['Glass Cannon', 'both sides have one health point'], ['Zerg Surprise', 'he plays all his minions on turn 1'], ['Extra Time', 'both sides have doubled health'],
  ['Fair Play', 'hurting him damages all your units in that lane'], ['Invincibility', 'you must deal the final blow yourself'], ['Offsides Rule', 'when you hurt him, your units past midfield die'], ['Triple Overtime', 'ten times the health points'], ['Truce', 'no modifiers'], ['Uno Draw 7', 'you play with a 7 card hand']];
// Land Rank targets: [name, points, index], and the total ranks that open each
const RANKS = [['Evolution Boost', 25, 0], ['Evolution Megaboost', 25, 3], ['Soil Exp Boost', 50, 2], ['Soil Exp Megaboost', 50, 6], ['Overgrowth Boost', 75, 7], ['Production Boost', 100, 1], ['Production Megaboost', 100, 8]];
const RANK_AT = { 0: 1, 1: 5, 2: 20, 3: 30, 6: 125, 7: 180, 8: 250 };

// ---- small helpers
const low = (a) => a.reduce((m, v) => (m === null || v < m ? v : m), null);
const fit = (parts, n, sep = ', ') => { let t = ''; for (const p of parts) { const u = t ? t + sep + p : p; if (u.length > n) break; t = u; } return t; };
const tidy = (t) => String(t || '').replace(/_/g, ' ');
const mapName = (x, m) => tidy(x.C.mapNames?.[m]);
const mobName = (x, raw) => x.C.mobNames?.[raw] || raw;
const miss = (x, id) => x.ladder(id)?.missing || [];
const want = (x, id, label) => miss(x, id).find((m) => m.label === label) || null;
const opt = (x, i) => x.num(x.o[i]);
const LETTERS = '_abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
const jadeStr = (x) => String(x.s.Ninja?.[102]?.[9] ?? '');
const hasJade = (x, i) => !!LETTERS[i] && jadeStr(x).includes(LETTERS[i]);
// Jade Emporium price, by display row.
const jadeCost = (i) => { const k = JADE_ROWS.indexOf(i), r = k >= 0 ? k : i; return (300 + 500 * r + r ** 3) * 2.52 ** r * 3.07 ** Math.max(0, r - 28) * 160 ** Math.max(0, r - 38) * 300 ** Math.max(0, r - 44); };
const jadeHeld = (x) => x.num(x.s.Ninja?.[102]?.[1]);
// World w (0 = W1) merit points sit at w + 1; slot 0 is the task point pool.
const merit = (x, w, i) => { const m = x.C.merits?.[w]?.[i]; if (!m || !m.cost) return null; const lv = x.num(x.s.TaskZZ2?.[w]?.[i]); return lv >= m.max ? null : { lv, max: m.max, cost: m.cost, pts: x.num(x.s.TaskZZ4?.[w + 1]) }; };

// ---- farming
const crops = (x) => x.s.FarmCrop || {};
const found = (x) => Object.keys(crops(x)).filter((k) => /^\d+$/.test(k)).length;
const stocked = (x, n) => Object.entries(crops(x)).filter(([k, v]) => /^\d+$/.test(k) && x.num(v) >= n).length;
const farmLv = (x) => x.maxOf(x.chars.map((c) => c.lv(16)));
const lvl = (x, i) => x.num(x.s.FarmUpg?.[2 + i]);
const beans = (x) => x.num(x.s.FarmUpg?.[1]);
const inSeed = (x, sd) => Object.keys(crops(x)).filter((k) => +k >= sd[1] && +k <= sd[2]).length;
const cropName = (id) => { const sd = SEED.find((q) => id >= q[1] && id <= q[2]); return sd ? `${sd[0]} crop ${id - sd[1] + 1}` : `crop ${id + 1}`; };
// Upper bound of a market price: base Emperor discount only, the other discounts make it cheaper.
const price = (x, i, lv = lvl(x, i)) => {
  const kills = opt(x, 369), cyc = Math.floor(kills / 48), rest = kills % 48;
  const b = 20 * EMP.reduce((t, e, k) => t + (e === 2 ? cyc + (k < rest ? 1 : 0) : 0), 0);
  return MARKET[i][2] * Math.pow(MARKET[i][3], lv) * Math.max(0.001, 1 - b / (b + 100));
};
// Lower bound of a bean trade: exotic market, vault and achievement bonuses come on top.
const tradeFloor = (x) => {
  const v = Object.entries(crops(x)).reduce((t, [k, n]) => { const i = SEED.findIndex((q) => +k >= q[1] && +k <= q[2]); return i < 0 ? t : t + x.num(n) * Math.pow(2.5, i) * Math.pow(1.08, +k - SEED[i][1]); }, 0);
  return Math.sqrt(v) * (1 + (2 * lvl(x, 6)) / 100) * (hasJade(x, 15) ? 1.25 : 1);
};
// Evolution GMO levels one trade would buy, null when a trade is not worth it yet (restock first).
const tradeLevels = (x) => {
  const g = goal(x, 9), lv = lvl(x, 9);
  if (!open(x, 9) || lv >= g || beans(x) >= price(x, 9)) return null;
  let n = 0, left = beans(x) + tradeFloor(x);
  while (lv + n < g && left >= price(x, 9, lv + n)) { left -= price(x, 9, lv + n); n++; }
  return n >= 3 || (n && lv + n >= g) ? n : null;
};
const open = (x, i) => found(x) >= MARKET[i][4];
const goal = (x, i) => want(x, 'farming', `Market: ${x.C.market?.[i]}`)?.goal || 0;
const plots = (x) => x.list(x.s.FarmPlot).filter(Array.isArray);
const marketItem = (x, i) => {
  const lv = lvl(x, i), id = Math.floor(MARKET[i][0] + MARKET[i][1] * (i === 0 ? lv + 2 * Math.floor(lv / 3) + Math.floor(lv / 4) : lv));
  return { i, lv, id, cost: Math.ceil(price(x, i)), have: x.num(crops(x)[id]) };
};
const stickers = (x) => x.list(x.s.Research?.[9]);
const stickerOdds = (x, i) => { const n = x.num(stickers(x)[i]); return 5000 * Math.pow(7, i) * Math.pow(Math.max(10 - n, 5), n); };
const stickerSeed = (x) => {
  const c = [0, 1, 2, 3, 4, 5].filter((i) => farmLv(x) >= SEED[i][3]).map((i) => ({ i, odds: stickerOdds(x, i) }));
  return c.sort((a, b) => a.odds * Math.pow(1.5, a.i) - b.odds * Math.pow(1.5, b.i))[0] || null; // longer cycles roll less often
};
const depot = (x) => { const g = x.C.grid?.[88]; return g?.name === 'Sticker Depot' && x.s.Research ? { lv: x.num(x.s.Research[0]?.[88]), max: g.max } : null; };

// ---- golden food beanstalk
const food = (x, raw) => {
  if (!hasJade(x, 1)) return null;
  const i = x.list(x.C.goldFoods).indexOf(raw);
  if (i < 0 || i > 16) return null;
  const lv = x.num(x.s.Ninja?.[104]?.[i]);
  if (lv > 1 || (lv === 1 && !hasJade(x, 2))) return null;
  const h = x.own(raw), need = lv ? 1e5 : 1e4;
  return { raw, name: x.item(raw), lv, need, have: h.total, worn: h.worn, loose: h.loose + h.chest, ready: h.total >= need };
};
const foods = (x) => x.list(x.C.goldFoods).slice(0, 17).map((r) => food(x, r)).filter(Boolean);
// A food is worth farming when the first tier is open, or a quarter of the second is already there.
const short = (x, raw) => { const f = food(x, raw); return f && !f.ready && (f.lv === 0 || f.have >= f.need / 4) ? f : null; };
const farmFood = (raw, text, how) => (x) => { const f = short(x, raw); return f ? { do: text, detail: `${f.name}: ${x.fmt(f.have)} of ${x.fmt(f.need)}${f.worn ? ` (${x.fmt(f.worn)} of it equipped)` : ''}. ${how}` } : null; };

// ---- masterclass maps and prices
const tachType = (i) => {
  if (i === 5e5) return 5;
  if (i === 12500 || i === 4e5) return 4;
  if (i === 2500 || i === 1850) return 3;
  if ([770, 870, 1500, 22e3, 23e4].includes(i)) return 2;
  if (i === 6e3 || i === 2e5) return 1;
  if ([8500, 17e3, 175e3].includes(i)) return 0;
  if (i >= 1e4) return Math.min(Math.floor(i / 71) % 6, 5);
  if (i >= 4e3) return Math.min(Math.floor(i / 71) % 5, 4);
  if (i >= 2750) return Math.min(Math.floor(i / 35) % 4, 3);
  if (i >= 800) return Math.min(Math.floor(i / 35) % 3, 2);
  return i >= 250 ? Math.min(Math.floor(i / 35) % 2, 1) : 0;
};
const tachQty = (i) => {
  const t = tachType(i), p = (a, d, e) => Math.pow(Math.max(1, i - a) / d, e);
  return t >= 5 ? p(9999, 8, 0.83) : t === 4 ? p(3999, 6, 0.87) : t === 3 ? (i === 1850 ? 40 : i === 2500 ? 80 : Math.max(5, p(2749, 5, 0.9))) : t === 2 ? Math.max(3, p(799, 3, 0.9)) : t === 1 ? p(249, 2, 0.9) : p(0, 2, 0.9);
};
const boneType = (c) => ([6e3, 12500, 22e3, 35e4].includes(c) ? 0 : c === 4e5 ? 1 : c >= 3700 ? Math.floor(c / 27) % 4 : c >= 740 ? Math.floor(c / 27) % 3 : c >= 190 ? Math.floor(c / 27) % 2 : 0);
const boneQty = (c) => Math.pow(Math.max(1, c - [0, 189, 739, 3699][boneType(c)]), 0.9);
const dustType = (c) => ([145e3, 72e3, 2700].includes(c) ? 0 : [310, 770, 1500, 29e3].includes(c) ? 1 : [4e5, 98500, 865].includes(c) ? 2 : [89e3, 12500, 5e4].includes(c) ? 3 : c >= 5e3 ? Math.floor(c / 35) % 4 : c >= 1e3 ? Math.floor(c / 35) % 3 : c >= 350 ? Math.floor(c / 35) % 2 : 0);
const dustQty = (c) => { const t = dustType(c); return Math.pow(Math.max(1, c - [0, 349, 999, 4999][t]) / [2, 2, 3, 3][t], 0.9); };
const MAP = new Map(MAPS.map((m) => [m[0], m]));
// Towns: [next town, first fighting map]. The way to the first map is always open.
const TOWN = { 0: [50, 1], 50: [100, 51], 100: [150, 101], 150: [200, 151], 200: [250, 201], 250: [300, 251], 300: [null, 301] };
const dests = (m) => (TOWN[m] ? TOWN[m].slice(0, 1).filter(Boolean) : m === 60 ? [62, 61] : MAP.get(m)?.[3] || []);
// Maps an opened masterclass portal starts from or leads to.
const reach = (x, portals) => {
  const on = new Set(x.list(portals).length ? [0] : []);
  x.list(portals).forEach((p) => { const [m, d] = String(p).split('_').map(Number); if (!Number.isFinite(m)) return; on.add(m); const t = dests(m)[d]; if (t !== undefined) on.add(t); });
  Object.keys(TOWN).forEach((k) => { if (on.has(+k)) on.add(TOWN[k][1]); });
  if (on.has(60)) on.add(61); // that portal is always open
  return on;
};
// Doors (portal 0 of the map) that stay shut until this many characters cleared the map.
const CREW = { 255: 2, 259: 3, 261: 3, 303: 5, 305: 2, 311: 6, 317: 6, 320: 5, 324: 7, 325: 11 };
const shut = (x, m, d) => d === 0 && CREW[m] > x.chars.filter((c) => { const v = x.s[`KLA_${c.i}`]?.[m]; return Array.isArray(v) && x.num(v[0], 1) <= 0; }).length;
// Compass portal price and the dust type it takes.
const doorCost = (x, m, d) => { const w = Math.floor(m / 50), q = x.num(x.list(x.C.mapPortals?.[m])[d]); return m === 1 ? 50 : Math.min(2e9, Math.ceil(3 * (25 + 5 * m + q * Math.pow(1.3, (m - 50 * w) * Math.min(1, w + 0.2)) * Math.pow(4, w)))); };
const doorDust = (m) => Math.min(Math.floor(m / 100) + Math.floor(m / 249), 3);
// Shortest way from the opened maps to a map that passes `ok`: the first closed portal and the map it ends on.
const wayTo = (x, on, ok) => {
  const seen = new Set(on), q = [...on].sort((a, b) => b - a).map((m) => ({ m, first: null, hops: 0 }));
  while (q.length) {
    const { m, first, hops } = q.shift(), ds = dests(m);
    for (let i = 0; i < ds.length; i++) {
      if (seen.has(ds[i]) || shut(x, m, i)) continue;
      const f = first ?? { m, i };
      for (const d of TOWN[ds[i]] ? [ds[i], TOWN[ds[i]][1]] : [ds[i]]) { seen.add(d); if (ok(d)) return { from: f.m, door: f.i, to: d, hops: hops + 1 }; q.push({ m: d, first: f, hops: hops + 1 }); }
    }
  }
  return null;
};
const bestMap = (on, type, t, q) => MAPS.filter((m) => on.has(m[0]) && t(m[2]) === type).sort((a, b) => q(b[2]) - q(a[2]))[0] || null;
// List prices: treeCut() turns them into the price of the game.
const gPrice = (i, lv) => 3 * Math.pow(1.05, i) * (lv + (GRIM[i][0] + lv) * Math.pow(GRIM[i][1] + 0.01, lv));
const tPrice = (i, lv) => 3 * Math.pow(1.04, i) * (lv + (TESS[i][0] + lv) * Math.pow(TESS[i][1] + 0.01, lv));
const sumCost = (f, i, a, b) => { let t = 0; for (let l = a; l < b && l < a + 500; l++) t += f(i, l); return t; };
const G = { id: 'grimoire', lv: (x) => x.list(x.s.Grimoire), tab: GRIM, f: gPrice, held: (x, t) => opt(x, 330 + t), real: 52 };
const T = { id: 'tesseract', lv: (x) => x.list(x.s.Arcane), tab: TESS, f: tPrice, held: (x, t) => opt(x, 388 + t), real: 59 };
const nodes = (x, k) => {
  const lv = k.lv(x), total = x.sum(lv);
  return x.list(x.C[k.id]).slice(0, k.real).map((n, i) => ({ i, n: n.name, lv: x.num(lv[i]), max: n.max, at: x.num(n.unlock), open: total >= x.num(n.unlock), type: k.tab[i][2], cost: treeCut(x) * k.f(i, x.num(lv[i])), held: k.held(x, k.tab[i][2]) }));
};
const targets = (x, k) => miss(x, k.id).filter((m) => m.label !== 'Total levels').map((m) => { const n = nodes(x, k).find((q) => q.n === m.label); return n && { ...n, goal: m.goal, need: treeCut(x) * sumCost(k.f, n.i, n.lv, m.goal) }; }).filter(Boolean);
const cheap = (x, k) => nodes(x, k).filter((n) => n.open && n.lv < n.max && n.held > 0 && n.cost <= n.held).sort((a, b) => a.cost / a.held - b.cost / b.held);
const started = (x, k) => x.sum(k.lv(x)) > 0;
const cls = (x, name) => x.chars.filter((c) => c.cls === name);
const bubbleLv = (x, name) => { for (let c = 0; c < x.list(x.C.bubbles).length; c++) { const i = x.C.bubbles[c].findIndex((b) => b.name === name); if (i >= 0) return x.num(x.s.CauldronInfo?.[c]?.[i]); } return 0; };
const charm = (x, name) => { const i = x.list(x.C.charms).findIndex((c) => c.name === name); return i >= 0 && x.num(x.s.Ninja?.[107]?.[i]) > 0; };
const comp = (x, i) => x.num(x.s.Compass?.[0]?.[i]);
const killed = (x, map) => x.chars.some((c) => { const req = x.num(x.list(x.C.mapPortals?.[map])[0]), v = x.s[`KLA_${c.i}`]?.[map]; return Array.isArray(v) && req - x.num(v[0]) > 0; });
const abomHp = (i) => 400 + (123 + 2 * Math.pow(i, 3.5) + 50 * i * i) * Math.pow(2.4, i);
const abomWeak = (a) => WEAK[a[1] < 50 ? 0 : a[1] < 100 ? 3 : a[1] < 150 ? 2 : a[1] < 200 ? 1 : a[2]];
const alive = (x) => { const k = x.list(x.s.Compass?.[1]), on = reach(x, x.s.Compass?.[2]); return ABOM.map((a, i) => ({ i, a, hp: abomHp(i), on: on.has(a[1]), dead: x.num(k[i]) > 0 })).filter((q) => !q.dead).sort((p, q) => p.hp - q.hp); };
// Ninja Knowledge by price, as log10. Shared discounts cancel out, so only the order is meaningful.
const knowledge = (x) => {
  const lv = x.list(x.s.Ninja?.[103]).map((v) => x.num(v)), tier = opt(x, 232), spel = x.num(x.s.Spelunk?.[13]?.[3]);
  const pre = (i) => (i === 0 && tier >= 5 ? 1 : i === 1 && tier >= 3 ? 4 : i === 3 && tier >= 1 ? 5 : i === 6 && tier >= 1 ? 10 : NINJA[i][3]);
  const isOpen = (i) => (i > 16 ? spel > i - 17 : i === 13 || (pre(i) !== i && (lv[pre(i)] || 0) >= 1));
  const cent = 5 * ((lv[0] || 0) + x.num(x.s.Menagerie?.[7]?.[0])), mo = bubbleLv(x, 'Lo Cost Mo Jade');
  const cost = (i) => {
    const l = lv[i] || 0;
    let c = Math.log10(NINJA[i][1]) + l * Math.log10(NINJA[i][2]);
    if (i === 31) c += 55;
    else if (i > 16) c += Math.floor(2 * (i - 15));
    else if (i === 0) c += 45;
    else if (i === 13 || i === 1) c = Math.log10(NINJA[i][1]) + l * Math.log10(1 + (NINJA[i][2] - 1) / (1 + (lv[i === 13 ? 18 : 26] || 0) / 1500));
    else if (i === 3) c -= Math.log10(1 + (50 * (lv[24] || 0)) / 100);
    else if (i === 4) c -= Math.log10(1 + (15 * (lv[25] || 0)) / 100);
    else if (i === 8) c -= Math.log10(1 + (99 * mo) / (mo + 40) / 100);
    return c - Math.floor(l / 100) * Math.log10(1 + cent / 100);
  };
  return NINJA.map((n, i) => ({ i, n: n[0], lv: lv[i] || 0, open: isOpen(i), c: cost(i) })).filter((n) => n.open && n.n !== 'Name' && n.i !== 16).sort((a, b) => a.c - b.c);
};

export default [
  {
    id: 'farming', name: 'Farming: crops, evolution and the markets', kind: 'ladder', leverage: 5, effort: 3,
    why: 'Crop count feeds the Crop Scientist lines, and evolution chance decides how fast new crops appear.',
    leverageReason: 'Evolution GMO compounds once per stocked crop, so market levels and restocking multiply each other, and level 120 opens the Glassy seeds.',
    mistakes: ['Pushing evolutions right after a bean trade, before the depot is back to 200 of each crop.', 'Grinding the last Mushie evolutions before Farming level 120.', 'Spending Day Market crops below 200 of any kind.', 'Trading crops before reading the ticket preview.'],
    sources: ['ref/itb/parsers/world-6/farming.ts', 'ref/itb/data/website-data/shared-data.json', 'ref/arb/mysite/consts/progression_tiers.py', 'https://idleon.wiki/wiki/Farming', 'https://gameslikefinder.com/article/idleon-farming-guide/'],
    steps: [
      { id: 'evo-gmo', when: 'weekly', minutes: 5, show(x) {
        const g = goal(x, 9), lv = lvl(x, 9), p = price(x, 9);
        if (!open(x, 9) || lv >= g || beans(x) < p) return null;
        return { do: 'Buy Evolution GMO in the Night Market first.', detail: `Level ${lv}, next rung ${g}. The next level costs at most ${x.fmt(p)} beans and you hold ${x.fmt(beans(x))}.` };
      } },
      { id: 'bean-trade', when: 'weekly', minutes: 10, show(x) {
        const n = tradeLevels(x), lv = lvl(x, 9), pay = tradeFloor(x), t = x.own('Quest80').total;
        if (!n) return null;
        if (t < 1) return { do: 'Buy a Crop Transfer Ticket from a town shop; the next bean trade needs one.', detail: `A trade would pay at least ${x.fmt(pay)} beans: ${n} or more Evolution GMO levels (${lv} now).` };
        return { do: 'Let plots overgrow about a day, trade crops at Legumulyte (Troll Broodnest), then collect the plots.', detail: `Pays at least ${x.fmt(pay)} beans: ${n} or more Evolution GMO levels (${lv} now). Stored crops are lost, crops on plots stay. Hold a Crop Transfer Ticket (${x.fmt(t)} owned) to preview.` };
      } },
      { id: 'restock', when: 'daily', minutes: 5, show(x) {
        const lv = lvl(x, 9), f = found(x), n = stocked(x, 200);
        if (!lv || !f || n >= f || tradeLevels(x)) return null; // trade first, it empties the depot
        const by = SEED.map((sd) => [sd[0], Object.entries(crops(x)).filter(([k, v]) => +k >= sd[1] && +k <= sd[2] && x.num(v) < 200).length]).filter((q) => q[1]);
        return { do: 'Restock every crop in the Crop Depot to 200: replant its seed and lock the plot at that crop.', detail: `${n} of ${f} crops hold 200+, so Evolution GMO gives x${x.fmt(Math.pow(1 + (0.8 * lv) / 100, n))}; all of them would give x${x.fmt(Math.pow(1 + (0.8 * lv) / 100, f))}. Below 200: ${fit(by.map((q) => `${q[0]} ${q[1]}`), 70)}.` };
      } },
      { id: 'restock-1000', when: 'daily', minutes: 5, show(x) {
        const lv = lvl(x, 10), f = found(x), n = stocked(x, 1000);
        if (!lv || !f || stocked(x, 200) < f || n >= f) return null;
        return { do: 'Restock every crop in the Crop Depot to 1,000 for Speed GMO.', detail: `${n} of ${f} crops hold 1,000+. Each one adds ${x.fmt(0.3 * lv)}% growth speed.` };
      } },
      { id: 'locks', when: 'daily', minutes: 3, show(x) {
        const p = plots(x), locked = p.filter((q) => x.num(q[3]) === 1 && x.num(q[0], -1) >= 0).length, lv = farmLv(x);
        const gaps = SEED.slice(0, 6).filter((sd) => sd[3] <= lv && inSeed(x, sd) < sd[2] - sd[1] + 1).map((sd) => `${sd[0]} ${inSeed(x, sd)}/${sd[2] - sd[1] + 1}`);
        if (!locked || locked < p.length / 2 || !gaps.length) return null;
        return { do: 'Once the crop you lock for is stocked, unlock those plots so they can evolve again.', detail: `${locked} of ${p.length} plots are locked, and a locked plot never evolves. Crops found in unfinished seeds: ${fit(gaps, 90)}.` };
      } },
      { id: 'night-spare', when: 'weekly', minutes: 3, show(x) {
        const r = [10, 11, 14, 15].filter((i) => open(x, i) && lvl(x, i) < goal(x, i)).map((i) => ({ i, p: price(x, i) })).filter((q) => q.p <= beans(x)).sort((a, b) => a.p - b.p);
        if (!r.length || (lvl(x, 9) < goal(x, 9) && price(x, 9) <= beans(x))) return null;
        return { do: 'Spend spare beans in the Night Market on the listed upgrades, cheapest first.', detail: `${fit(r.map((q) => `${x.C.market[q.i]} ${lvl(x, q.i)} of ${goal(x, q.i)} (up to ${x.fmt(q.p)})`), 170)}. You hold ${x.fmt(beans(x))} beans.` };
      } },
      { id: 'day-market', when: 'daily', minutes: 3, show(x) {
        const r = [0, 1, 2, 4, 5, 6].filter((i) => open(x, i) && lvl(x, i) < goal(x, i)).map((i) => marketItem(x, i)).filter((q) => q.have - q.cost >= 200).sort((a, b) => a.cost / a.have - b.cost / b.have);
        if (!r.length) return null;
        return { do: 'Buy these Day Market levels; each leaves at least 200 of the crop it costs.', detail: fit(r.map((q) => `${x.C.market[q.i]} ${q.lv} of ${goal(x, q.i)}: ${x.fmt(q.cost)} of ${x.fmt(q.have)} ${cropName(q.id)}`), 215, '; ') };
      } },
      { id: 'merit', when: 'once', minutes: 1, show(x) {
        const m = merit(x, 5, 2);
        if (!m || m.pts < m.cost) return null;
        return { do: 'Buy the Farming EXP and OG chance merit in the W6 Merit Shop.', detail: `${m.lv} of ${m.max}; each level costs ${m.cost} and you hold ${m.pts} W6 merit points.${m.lv < 3 ? ' The first 3 also give a land plot each.' : ''}` };
      } },
      { id: 'level-120', when: 'daily', minutes: 5, show(x) {
        const lv = farmLv(x);
        if (!lv || lv >= 120 || !found(x) || !open(x, 3)) return null;
        const m = marketItem(x, 3);
        return { do: 'Level Farming to 120: raise Smarter Seeds (Day Market) and let plots overgrow before collecting.', detail: `Best Farming level ${lv}. Smarter Seeds ${m.lv}: next costs at most ${x.fmt(m.cost)} ${cropName(m.id)}, you hold ${x.fmt(m.have)}. Each overgrowth doubles crop value and EXP.` };
      } },
      { id: 'glassy', when: 'active', minutes: 15, show(x) {
        const sd = SEED[5], n = inSeed(x, sd), all = sd[2] - sd[1] + 1;
        if (farmLv(x) < 120 || n >= all) return null;
        return { do: 'Plant Glassy seeds on your highest-rank plots and keep them unlocked so they evolve.', detail: `Glassy crops found: ${n} of ${all}; all crops: ${found(x)}.${n ? '' : ' The first Glassy crop needs no evolution.'}` };
      } },
    ],
  },
  {
    id: 'farming-stickers-og', name: 'Farming stickers and overgrowth record', kind: 'system', leverage: 3, effort: 3,
    why: 'Stickers multiply class EXP, bits, crop evolution and more, and both stickers and the overgrowth record are Tome rows.',
    leverageReason: 'Account-wide multipliers, mostly from plots left alone, but the rolls are slow.',
    mistakes: ['Collecting every plot each login, which resets overgrowth.', 'Chasing high-seed stickers first.'],
    sources: ['ref/itb/parsers/world-6/farming.ts', 'ref/itb/data/website-data/researchGridSquares.json', 'https://idleon.wiki/wiki/Farming'],
    steps: [
      { id: 'depot', when: 'once', minutes: 2, show(x) {
        const d = depot(x);
        if (!d || d.lv > 0 || (!d.lv && ![68, 87, 89, 108].some((i) => x.num(x.s.Research[0]?.[i]) >= 1)) || x.maxOf(x.chars.map((c) => c.lv(20))) < 1) return null;
        return { do: d.lv ? 'Put your next free Research points into Sticker Depot on the Research grid.' : 'Put your next free Research point into Sticker Depot; it starts farming stickers.', detail: `Sticker Depot ${d.lv} of ${d.max}. Extra levels raise megacrop and sticker chance.` };
      } },
      { id: 'target', when: 'once', minutes: 3, show(x) {
        const t = depot(x)?.lv > 0 && found(x) ? stickerSeed(x) : null;
        if (!t) return null;
        const n = plots(x).filter((p) => x.num(p[0], -1) === t.i).length;
        if (n >= 3) return null;
        return { do: `Plant a few plots with ${SEED[t.i][0]} seeds and reserve them for the next sticker.`, detail: `${SEED[t.i][0]} stickers owned: ${x.num(stickers(x)[t.i])}; the next has base odds 1 in ${x.fmt(t.odds)} before your multipliers, the best per hour. Plots on that seed now: ${n}.` };
      } },
      { id: 'leave', when: 'overnight', minutes: 1, show(x) {
        const t = depot(x)?.lv > 0 && found(x) ? stickerSeed(x) : null, p = plots(x).filter((q) => t && x.num(q[0], -1) === t.i);
        if (p.length < 3) return null;
        return { do: `Leave your ${SEED[t.i][0]} plots uncollected overnight so overgrowth keeps rolling for stickers.`, detail: `${p.length} plots, highest overgrowth ${x.fmt(Math.pow(2, x.maxOf(p.map((q) => q[5]))))}x. Each gain rolls at base 1 in ${x.fmt(t.odds)}, times 2 per overgrowth reached. Stickers owned: ${x.fmt(x.sum(stickers(x)))}.` };
      } },
      { id: 'megacrop', when: 'daily', minutes: 1, show(x) {
        const n = x.list(x.s.Research?.[10]).filter((v) => x.num(v) !== 0).length;
        return n && depot(x)?.lv > 0 ? { do: 'Claim the grown megacrops on your farming plots.', detail: `Megacrops waiting: ${n}. A plot with an unclaimed megacrop cannot find stickers.` } : null;
      } },
      { id: 'og-record', when: 'overnight', minutes: 1, show(x) {
        const r = x.tome(67);
        if (!found(x) || !(lvl(x, 8) > 0) || !r || r.locked || r.left <= 0 || opt(x, 219) >= 30) return null; // overgrowth multiplier caps at 1e9
        const best = x.maxOf(plots(x).map((p) => p[5]));
        return { do: 'Leave a couple of Basic plots uncollected for days, with Land Rank points in Overgrowth Boost.', detail: `Record ${x.fmt(Math.pow(2, opt(x, 219)))}x; best plot right now ${x.fmt(Math.pow(2, best))}x. Each next overgrowth is 0.4 times as likely as the one before. Tome row: ${r.points} of ${r.max}.` };
      } },
    ],
  },
  {
    id: 'tome:77', name: 'Total Land Rank', kind: 'tome', leverage: 2, effort: 4,
    why: 'Rank points buy crop evolution, overgrowth, crop value, drop rate and all stat, and total ranks are a Tome row.',
    leverageReason: 'Supports evolution, but the row itself climbs slowly.',
    mistakes: ['Leaving Land Rank points unspent.', 'Leaving any owned plot empty.'],
    sources: ['ref/itb/parsers/world-6/farming.ts', 'ref/itb/data/website-data/shared-data.json', 'ref/arb/mysite/consts/progression_tiers.py'],
    steps: [
      { id: 'talents', when: 'once', minutes: 5, show(x) {
        const r = [[206, "Agricultural 'Preciation"], [207, 'Dank Ranks']].map(([k, n]) => {
          const db = cls(x, 'Death Bringer').map((c) => ({ c, lv: x.num(x.s[`SL_${c.i}`]?.[k]), max: x.num(x.s[`SM_${c.i}`]?.[k]) }));
          const now = x.maxOf(db.map((q) => q.lv)), top = db.sort((a, b) => b.max - a.max)[0];
          return top && now < top.max ? `${n}: best ${now}, ${top.c.name} can take it to ${top.max}` : null;
        }).filter(Boolean);
        return r.length && lvl(x, 13) ? { do: "Level Agricultural 'Preciation and Dank Ranks in your Death Bringer's talents.", detail: `${r.join('; ')}. They raise Land Rank EXP and all Land Rank bonuses.` } : null;
      } },
      { id: 'points', when: 'weekly', minutes: 5, show(x) {
        const total = x.sum(x.s.FarmRank?.[0]), up = x.list(x.s.FarmRank?.[2]), free = total - x.sum(up);
        if (!(free >= 1) || !lvl(x, 13)) return null;
        const r = RANKS.filter(([, g, i]) => total >= RANK_AT[i] && x.num(up[i]) < g).map(([n, g, i]) => `${n} ${x.num(up[i])}/${g}`);
        return { do: 'Spend the free points in the Land Rank database on the Farming screen.', detail: `${x.fmt(free)} points free of ${x.fmt(total)}. ${r.length ? 'Below the usual targets: ' + fit(r, 130) : 'The usual targets are met, so pick what you lack'}.` };
      } },
      { id: 'rank-boost', when: 'weekly', minutes: 3, show(x) {
        const lv = lvl(x, 7), g = goal(x, 7);
        if (!lvl(x, 13) || lv >= g) return null;
        const m = marketItem(x, 7);
        return { do: 'Buy Rank Boost in the Day Market when its crop is spare; rank EXP comes when you collect.', detail: `Rank Boost ${lv} of ${g}: next costs at most ${x.fmt(m.cost)} ${cropName(m.id)}, you hold ${x.fmt(m.have)}. Total ranks ${x.fmt(x.sum(x.s.FarmRank?.[0]))}.` };
      } },
      { id: 'empty', when: 'daily', minutes: 1, show(x) {
        const n = plots(x).filter((p) => x.num(p[0], -1) < 0).length;
        return n && lvl(x, 13) ? { do: 'Plant seeds on your empty farming plots.', detail: `Empty plots: ${n} of ${plots(x).length}. An empty plot earns no rank EXP.` } : null;
      } },
    ],
  },
  {
    id: 'beanstalk', name: 'Golden food beanstalk', kind: 'ladder', leverage: 4, effort: 2,
    why: 'Each golden food you deposit works on every character with no food slot and gives Tome points.',
    leverageReason: 'Class EXP, all stat, damage and AFK gains reach every character, and much of the food is often already owned.',
    mistakes: ['Crafting Golden Cake before your Nomwich and Hampter Gummy Candy deposits: each cake uses one of both.', 'Forgetting equipped stacks: golden food in food slots counts once you unequip it.'],
    sources: ['ref/itb/data/website-data/monsterDrops.json', 'ref/itb/data/website-data/crafts.json', 'ref/arb/mysite/consts/w6/beanstalk.py', 'https://gameslikefinder.com/article/idleon-golden-food-guide/'],
    steps: [
      { id: 'unlock', when: 'once', minutes: 2, show(x) {
        if (!jadeStr(x) || (hasJade(x, 1) && hasJade(x, 2))) return null;
        const c = jadeCost(hasJade(x, 1) ? 2 : 1), can = jadeHeld(x) >= c;
        return { do: `${can ? 'Buy' : 'Save jade for'} ${hasJade(x, 1) ? 'Supersized Gold Beanstacking' : 'Gold Food Beanstalk'} in the Jade Emporium.`, detail: `It costs ${x.fmt(c)} jade and you hold ${x.fmt(jadeHeld(x))}. ${hasJade(x, 1) ? 'It opens the second deposit of 100,000 per golden food.' : 'It opens the beanstalk and its first deposit of 10,000 per golden food.'}` };
      } },
      { id: 'deposit', when: 'once', minutes: 5, show(x) {
        const r = foods(x).filter((f) => f.ready);
        if (!r.length) return null;
        return { do: 'Merge and drop the ready golden food stacks on the beanstalk behind the ninja castle.', detail: `${fit(r.map((f) => `${f.name} ${x.fmt(f.need)} (${x.fmt(f.loose)} loose, ${x.fmt(f.worn)} equipped)`), 180)}.${r.some((f) => f.loose < f.need) ? ' Unequip food first.' : ''}` };
      } },
      { id: 'coupons', when: 'active', minutes: 45, show(x) {
        const tix = x.num(x.s.CYColosseumTickets), cp = x.own('Gfoodcoupon').total, r = foods(x).filter((f) => !f.ready).sort((a, b) => b.have / b.need - a.have / a.need);
        if (!r.length || (tix < 1 && cp < 1)) return null;
        return { do: 'Spend Colosseum tickets in the Whimsical Colosseum (W6) and redeem the Gold Food Coupons it drops.', detail: `Tickets ${x.fmt(tix)}, coupons ${x.fmt(cp)}. Bring an area-damage class. Closest: ${fit(r.map((f) => `${f.name} ${x.fmt(f.have)}/${x.fmt(f.need)}`), 120)}.` };
      } },
      { id: 'bread', when: 'active', minutes: 30, show: farmFood('FoodG6', 'Run the Molten Colosseum (W5) for Golden Bread from its gold chests.', 'Gold chests drop 100 Bread at 25%; Gold Food Coupons can also give it.') },
      { id: 'cheese', when: 'overnight', minutes: 5, show: farmFood('FoodG8', 'Park drop-rate characters on Bloodbone (W3) for Golden Cheese.', 'Crystal Cattle are far better per kill when you play actively.') },
      { id: 'ham', when: 'overnight', minutes: 5, show: farmFood('FoodG5', 'Park drop-rate characters on Bloodbone (W3) for Golden Ham.', 'Gold Food Coupons can also become Ham.') },
      { id: 'ribs', when: 'overnight', minutes: 5, show: farmFood('FoodG7', 'Park drop-rate characters on Demon Genie (W4) for Golden Ribs.', 'Crystal Custard is the better source when you play actively.') },
      { id: 'peanut', when: 'overnight', minutes: 10, show(x) {
        const f = short(x, 'PeanutG');
        if (!f) return null;
        const n = f.need - f.have, p = Math.max(0, 100 * n - x.own('Peanut').total);
        const m = [['FoodHealth3', 2 * p], ['Copper', p], ['BirchTree', p], ['GoldBar', 50 * n]].map(([r, q]) => ({ r, q, h: x.own(r).total })).filter((q) => q.h < q.q);
        const dogs = m.some((q) => q.r === 'FoodHealth3');
        return { do: dogs ? 'Farm Hot Dogs on Wode Board (W1), then bulk craft Peanuts and Golden Peanuts at the anvil.' : 'Bulk craft Peanuts, then Golden Peanuts, at the anvil.', detail: `Golden Peanut ${x.fmt(f.have)} of ${x.fmt(f.need)}. ${m.length ? 'Materials short: ' + fit(m.map((q) => `${x.item(q.r)} ${x.fmt(q.h)}/${x.fmt(q.q)}`), 130) : 'All raw materials are owned'}.` };
      } },
      { id: 'grilled', when: 'overnight', minutes: 5, show: farmFood('FoodG9', 'Park drop-rate characters on Tremor Wurm (W5) for Golden Grilled Cheese Nomwich.', 'Take equipped stacks off before depositing.') },
      { id: 'nigiri', when: 'overnight', minutes: 5, show: farmFood('FoodG11', 'Park drop-rate characters on Leek Spirit (W6) for Golden Nigiri.', 'Minichief Spirit drops Dumpling, not Nigiri.') },
      { id: 'butter', when: 'overnight', minutes: 5, show: farmFood('ButterBar', "Catch butterflies at Bandit Bob's Hideout (W2) for Butter Bars.", 'Use your catching character.') },
    ],
  },
  {
    id: 'grimoire', name: 'Grimoire (Death Bringer) and bones', kind: 'ladder', leverage: 4, effort: 2,
    why: 'Total levels open the Grimoire nodes, several of which pay the whole account; Writhing Grimoire then multiplies most of the tree.',
    leverageReason: 'Cheap levels of any kind count toward the next node; Tome, crop evolution and class EXP nodes are account-wide.',
    mistakes: ['Pouring bones into a node that already passed its rung while total levels are short.', 'Keeping monster-HP prayers such as Midas Minded or Jawbreaker on the Wraith.'],
    sources: ['ref/itb/parsers/class-specific/grimoire.ts', 'ref/itb/data/website-data/shared-data.json', 'https://gameslikefinder.com/article/idleon-death-bringer-build-guide/'],
    steps: [
      { id: 'cheapest', when: 'daily', minutes: 10, show(x) {
        const g = want(x, 'grimoire', 'Total levels'), c = nodes(x, G).filter((n) => n.open && n.lv < n.max && n.held > 0 && n.cost <= n.held).sort((a, b) => a.cost - b.cost);
        const r = [0, 1, 2, 3].map((k) => c.find((n) => n.type === k)).filter(Boolean).sort((a, b) => a.cost / a.held - b.cost / b.held); // cheapest node of each bone type
        if (!started(x, G) || !g || !r.length) return null;
        return { do: `Buy the cheapest Grimoire levels you can pay for until the total reads ${x.num(g.goal)}.`, detail: `Total ${x.num(g.cur)}. Cheapest per type: ${fit(r.map((n) => `${n.n} ${n.lv} (${x.fmt(n.cost)} of ${x.fmt(n.held)} ${BONE[n.type]})`), 155)}` };
      } },
      { id: 'targets', when: 'weekly', minutes: 5, show(x) {
        const r = started(x, G) ? targets(x, G).filter((n) => n.open && n.cost <= n.held).sort((a, b) => a.need / Math.max(1, a.held) - b.need / Math.max(1, b.held)) : [];
        if (!r.length) return null;
        return { do: 'Level the Grimoire nodes your next rung still lacks.', detail: `${fit(r.map((n) => `${n.n} ${n.lv} to ${n.goal}: ${x.fmt(n.need)} ${BONE[n.type]}, you hold ${x.fmt(n.held)}`), 185, '; ')}.` };
      } },
      { id: 'reserve', when: 'weekly', minutes: 1, show(x) {
        const r = started(x, G) ? targets(x, G).filter((n) => !n.open && n.held < 3 * n.need)[0] : null;
        if (!r) return null;
        return { do: `Keep ${BONE[r.type]} bones back for the Grimoire node ${r.n}, which your next rung needs.`, detail: `It opens at ${r.at} total levels (you have ${x.sum(x.s.Grimoire)}). Level ${r.lv} to ${r.goal} costs ${x.fmt(r.need)} ${BONE[r.type]}; you hold ${x.fmt(r.held)}.` };
      } },
      { id: 'farm-bone', when: 'overnight', minutes: 5, show(x) {
        if (!started(x, G) || !cls(x, 'Death Bringer').length) return null;
        const t = targets(x, G).filter((n) => n.need > n.held).sort((a, b) => b.need / Math.max(1, b.held) - a.need / Math.max(1, a.held))[0];
        const c = nodes(x, G).filter((n) => n.open && n.lv < n.max);
        const per = [0, 1, 2, 3].map((k) => ({ k, r: low(c.filter((n) => n.type === k).map((n) => n.cost)) })).filter((q) => q.r !== null).map((q) => ({ k: q.k, r: q.r / Math.max(1, G.held(x, q.k)) })).sort((a, b) => b.r - a.r)[0];
        const k = t ? t.type : per?.k;
        if (k === undefined) return null;
        const best = {};
        MAPS.forEach((m) => { if (m[0] < 100 || boneType(m[2]) !== k || !killed(x, m[0])) return; const w = Math.floor(m[0] / 50) + 1; if (!best[w] || boneQty(m[2]) > boneQty(best[w][2])) best[w] = m; });
        const l = Object.entries(best).sort((a, b) => boneQty(b[1][2]) - boneQty(a[1][2])).map(([w, m]) => `W${w} ${mobName(x, m[1])} ${x.fmt(boneQty(m[2]))}`);
        if (!l.length) return null;
        return { do: `Farm ${BONE[k]} bones with your Death Bringer on the highest map your Wraith kills quickly.`, detail: `You hold ${x.fmt(G.held(x, k))}${t ? `; ${t.n} needs ${x.fmt(t.need)}` : ', your scarcest type'}. Best base per kill: ${fit(l, 120)}. Compare rates in AFK Info.` };
      } },
      { id: 'charred', when: 'daily', minutes: 15, show(x) {
        const n = x.own('Quest97').total;
        if (!n || !cls(x, 'Death Bringer').length) return null;
        return { do: 'Use Charred Bones on the Death Bringer on your best bone map, right after a gravestone cycle.', detail: `You own ${x.fmt(n)}; each pays one hour at the AFK Info rate. Take Midas Minded and Jawbreaker off, let Detonation fire, then use them near the end of its cooldown.` };
      } },
      { id: 'fragments', when: 'overnight', minutes: 2, show(x) {
        const n = x.own('Quest98').total;
        if (!n || !cls(x, 'Death Bringer').length || x.own('Quest97').total) return null;
        return n >= 1000 ? { do: 'If AFK Bones is still locked, hold down on the Charred Fragments on your Death Bringer.', detail: `You own ${x.fmt(n)} of the 1,000 needed.` } : { do: 'If AFK Bones is still locked, collect 1,000 Charred Fragments on the Death Bringer.', detail: `You own ${x.fmt(n)} of 1,000.` };
      } },
      { id: 'multipliers', when: 'weekly', minutes: 10, show(x) {
        if (!started(x, G)) return null;
        const l = [`Bones o' Plenty ${x.num(x.s.Grimoire?.[23])}`, `Bone Bubble ${bubbleLv(x, 'Bone Bubble')}`, `Emperor clears ${opt(x, 369)}`, `Glimmerchain charm ${charm(x, 'Glimmerchain') ? 'owned' : 'missing'}`];
        return { do: 'Raise your weakest extra-bones factor: Grimoire, Alchemy, Emperor, Sneaking charm, gear or Gambit.', detail: `${l.join(', ')}. Charm, gear (max 1.5x) and Gambit (max 2x) multiply on their own.` };
      } },
      { id: 'next-nodes', when: 'weekly', minutes: 10, show(x) {
        const r = started(x, G) ? nodes(x, G).filter((n) => !n.open).sort((a, b) => a.at - b.at).slice(0, 4) : [];
        if (!r.length) return null;
        return { do: `Push Grimoire total levels toward the next node, ${r[0].n}.`, detail: `Total ${x.sum(x.s.Grimoire)}. Opening next: ${fit(r.map((n) => `${n.n} at ${n.at}`), 170)}.` };
      } },
    ],
  },
  {
    id: 'tesseract', name: 'Tesseract (Arcane Cultist) and tachyons', kind: 'ladder', leverage: 4, effort: 4,
    why: 'Doubled statue drops and golden food, opals and villager EXP. Each node costs one tachyon colour, and the maps you opened decide which colours you can farm.',
    leverageReason: 'Strong account-wide nodes, but map progress has to come first.',
    mistakes: ['Farming a colour that none of your missing nodes cost.', 'Expecting the Arcane Crystal to appear by itself after entering a map.'],
    sources: ['ref/itb/parsers/class-specific/tesseract.ts', 'ref/itb/data/website-data/shared-data.json', 'https://gameslikefinder.com/article/idleon-arcane-cultist-build-guide/'],
    steps: [
      { id: 'push', when: 'active', minutes: 40, show(x) {
        if (!started(x, T) || !cls(x, 'Arcane Cultist').length) return null;
        const on = reach(x, x.s.Tess?.[0]), need = [...new Set(targets(x, T).filter((n) => n.need > n.held).map((n) => n.type))];
        const c = need.filter((t) => !bestMap(on, t, tachType, tachQty)).map((t) => ({ t, w: wayTo(x, on, (d) => MAP.has(d) && tachType(MAP.get(d)[2]) === t) })).filter((q) => q.w).sort((a, b) => a.w.hops - b.w.hops)[0];
        if (!c) return null;
        const f = c.w.from, w = Math.floor(f / 50), kills = f < 25 ? 5 : { 151: 45, 159: 30 }[f] ?? [10, 20, 40, 70, 80, 100, 250, 250][w], sec = [360, 270, 230, 210, 200, 190, 180, 180][w];
        return { do: `Open the portal ${TOWN[f] ? `from ${mapName(x, f)} to the next world in Arcanist Form.` : `out of ${mapName(x, f)} in Arcanist Form, casting the Arcane Crystal yourself mid-map.`}`, detail: `It leads toward ${mapName(x, c.w.to)}, your nearest ${TACH[c.t]} tachyon map (${c.w.hops} portal${c.w.hops > 1 ? 's' : ''} away).${TOWN[f] ? '' : ` That portal asks ${kills} arcane kills in ${sec} seconds.`}` };
      } },
      { id: 'buy', when: 'once', minutes: 5, show(x) {
        const r = started(x, T) ? targets(x, T).filter((n) => n.open && n.cost <= n.held).sort((a, b) => a.cost / a.held - b.cost / b.held) : [];
        if (!r.length) return null;
        return { do: 'Buy the Tesseract nodes your next rung lacks and you can already pay for.', detail: `${fit(r.map((n) => `${n.n} ${n.lv} of ${n.goal}: next ${x.fmt(n.cost)} ${TACH[n.type]}, you hold ${x.fmt(n.held)}`), 185, '; ')}.` };
      } },
      { id: 'farm', when: 'overnight', minutes: 5, show(x) {
        if (!started(x, T) || !cls(x, 'Arcane Cultist').length) return null;
        const on = reach(x, x.s.Tess?.[0]);
        const r = targets(x, T).filter((n) => n.open && n.need > n.held).map((n) => ({ n, m: bestMap(on, n.type, tachType, tachQty) })).filter((q) => q.m).sort((a, b) => (a.n.need - a.n.held) / tachQty(a.m[2]) - (b.n.need - b.n.held) / tachQty(b.m[2]))[0];
        if (!r) return null;
        return { do: `Farm ${TACH[r.n.type]} tachyons on ${mobName(x, r.m[1])} (${mapName(x, r.m[0])}) for ${r.n.n}.`, detail: `${r.n.n} ${r.n.lv} to ${r.n.goal} costs ${x.fmt(r.n.need)} ${TACH[r.n.type]}; you hold ${x.fmt(r.n.held)}. Best opened map for it: ${x.fmt(tachQty(r.m[2]))} base per kill. Too tough? Use a weaker one.` };
      } },
      { id: 'cheapest', when: 'weekly', minutes: 10, show(x) {
        const keep = new Set(targets(x, T).filter((n) => n.need > n.held).map((n) => n.type)), r = started(x, T) ? cheap(x, T).filter((n) => !keep.has(n.type)) : [];
        if (!r.length || !miss(x, 'tesseract').length) return null;
        return { do: 'Spend spare tachyon colours on the cheapest Tesseract levels before the next portal try.', detail: `${fit(r.map((n) => `${n.n} ${n.lv} (${x.fmt(n.cost)} of ${x.fmt(n.held)} ${TACH[n.type]})`), 150)}.${keep.size ? ` Save ${[...keep].map((t) => TACH[t]).join(', ')}.` : ''}` };
      } },
      { id: 'multipliers', when: 'weekly', minutes: 10, show(x) {
        if (!started(x, T)) return null;
        return { do: 'Raise your weakest extra-tachyon factor: Tesseract, Alchemy, Emperor, Sneaking charm, gear or Backup Energy.', detail: `Ripple in Spacetime ${x.num(x.s.Arcane?.[17])}, Tachyon Bubble ${bubbleLv(x, 'Tachyon Bubble')}, Emperor clears ${opt(x, 369)}, Mystery Fizz charm ${charm(x, 'Mystery Fizz') ? 'owned' : 'missing'}. The charm and Backup Energy multiply on their own.` };
      } },
      { id: 'rocks', when: 'weekly', minutes: 3, show(x) {
        const n = x.own('Quest101').total;
        if (!n || !cls(x, 'Arcane Cultist').length) return null;
        return { do: 'Use Arcane Rocks on the Arcane Cultist only on your best tachyon map and loadout.', detail: `You own ${x.fmt(n)}; each pays one hour at the AFK Info rate.` };
      } },
      { id: 'fragments', when: 'overnight', minutes: 2, show(x) {
        const n = x.own('Quest107').total;
        if (!n || !cls(x, 'Arcane Cultist').length || x.own('Quest101').total) return null;
        return n >= 1000 ? { do: 'If AFK Tachyons is still locked, hold down on the Arcane Fragments on your Arcane Cultist.', detail: `You own ${x.fmt(n)} of the 1,000 needed.` } : { do: 'If AFK Tachyons is still locked, collect 1,000 Arcane Fragments on the Arcane Cultist.', detail: `You own ${x.fmt(n)} of 1,000.` };
      } },
    ],
  },
  {
    id: 'compass', name: 'Compass (Wind Walker) and dust', kind: 'ladder', leverage: 3, effort: 3,
    why: 'Abominations and medallions gate the Compass rungs, and medallions also raise Tempest damage.',
    leverageReason: 'Both counters move one kill or one drop at a time, but later bosses are long fights at low Tempest damage.',
    mistakes: ['Hunting medallions outside Tempest Form: none drop.', "Spending the daily Top of the Mornin' kills on a mob whose medallion you own.", 'Fighting an abomination with the wrong element.'],
    sources: ['ref/itb/parsers/class-specific/compass.ts', 'ref/itb/data/website-data/compass.json', 'ref/itb/data/website-data/shared-data.json', 'https://gameslikefinder.com/article/idleon-wind-walker-build-guide/'],
    steps: [
      { id: 'medallion', when: 'daily', minutes: 10, show(x) {
        if (!comp(x, 5) || !cls(x, 'Wind Walker').length) return null;
        const own = new Set(x.list(x.s.Compass?.[3])), on = reach(x, x.s.Compass?.[2]), seen = new Set();
        const r = MAPS.filter((m) => on.has(m[0]) && m[0] < 300 && !own.has(m[1]) && !seen.has(m[1]) && seen.add(m[1])).sort((a, b) => a[0] - b[0]);
        if (!r.length) return null;
        const k = Math.max(0, opt(x, 365));
        return { do: `In Tempest Form, hunt a missing medallion${k ? " with today's Top of the Mornin' kills" : ' on an easy mob'} and pick it up by hand.`, detail: `Medallions ${own.size}. Missing on opened maps: ${fit(r.map((m) => mobName(x, m[1])), 110)}.${k ? ` ${x.fmt(k)} of today's 200x kills left.` : ''}` };
      } },
      { id: 'luck', when: 'once', minutes: 10, show(x) {
        if (!want(x, 'compass', 'Medallions') || !comp(x, 5)) return null;
        const r = ['The Luck Factor', 'Medallion Drops', "Top of the Mornin'"].map((n) => [n, x.list(x.C.compass).findIndex((c) => c.name === n)]).filter(([, k]) => k >= 0 && comp(x, k) < x.num(x.C.compass[k].max));
        return r.length ? { do: 'Level the medallion nodes in the Compass and wear drop-rate gear for the hunt.', detail: `${r.map(([n, k]) => `${n} ${comp(x, k)}${x.C.compass[k].max < 999 ? '/' + x.C.compass[k].max : ''}`).join(', ')}. The Luck Factor passes part of your Drop Rate to medallions.` } : null;
      } },
      { id: 'abomination', when: 'active', minutes: 45, show(x) {
        const r = cls(x, 'Wind Walker').length && comp(x, 0) ? alive(x).filter((q) => q.on)[0] : null;
        if (!r) return null;
        const best = opt(x, 445), hits = r.hp / Math.max(1, best), bow = `${abomWeak(r.a) === 'Ice' ? 'an' : 'a'} ${abomWeak(r.a)} bow`;
        if (hits > 5000) return { do: `Raise Tempest damage before fighting ${r.a[0]} at ${mapName(x, r.a[1])}.`, detail: `The weakest one alive on your opened maps: about ${x.fmt(r.hp)} HP against a best recorded hit of ${x.fmt(best)}. Level damage in the Compass first, then use ${bow}.` };
        return { do: `Kill ${r.a[0]} at ${mapName(x, r.a[1])} with ${bow} in Tempest Form.`, detail: `About ${x.fmt(r.hp)} HP, the lowest alive on your opened maps; best recorded hit ${x.fmt(best)}. Two Tempest Rings of Power, no Midas Minded or Jawbreaker. Slain: ${x.list(x.s.Compass?.[1]).filter((v) => x.num(v) > 0).length}.` };
      } },
      { id: 'abomination-skipped', when: 'active', minutes: 20, show(x) {
        const l = cls(x, 'Wind Walker').length && comp(x, 0) ? alive(x) : [], near = l.find((q) => q.on), r = near ? l.filter((q) => !q.on && q.hp < near.hp) : [];
        if (!r.length) return null;
        return { do: `In Tempest Form, find the way to ${mapName(x, r[0].a[1])} and kill ${r[0].a[0]}.`, detail: `Weaker ones still alive: ${fit(r.map((q) => `${q.a[0]} (${mapName(x, q.a[1])}, ${x.fmt(q.hp)} HP, weak to ${abomWeak(q.a)})`), 150)}. No portal you opened leads there.` };
      } },
      { id: 'magnate', when: 'weekly', minutes: 5, show(x) {
        const n = x.list(x.s.Compass?.[3]).length;
        if (!n || !comp(x, 5)) return null;
        return { do: 'Buy Medallion Magnate in the Compass, then Fighter Path damage.', detail: `Medallion Magnate ${comp(x, 6)} with ${n} medallions: +${2 * comp(x, 6) * n}% Tempest damage and accuracy. Best Tempest hit ${x.fmt(opt(x, 445))}.` };
      } },
      { id: 'dust', when: 'overnight', minutes: 5, show(x) {
        if (!cls(x, 'Wind Walker').length || !comp(x, 0)) return null;
        const on = reach(x, x.s.Compass?.[2]), t = miss(x, 'compass').map((m) => x.list(x.C.compass).findIndex((c) => c.name === m.label)).filter((i) => i >= 0).map((i) => +CDUST[i]);
        const ks = [0, 1, 2, 3].map((k) => ({ k, m: bestMap(on, k, dustType, dustQty), h: opt(x, 357 + k) })).filter((q) => q.m);
        const p = ks.find((q) => t.includes(q.k)) || [...ks].sort((a, b) => a.h - b.h)[0];
        if (!p) return null;
        const w = wayTo(x, on, (d) => MAP.has(d) && dustType(MAP.get(d)[2]) === p.k && dustQty(MAP.get(d)[2]) >= 3 * dustQty(p.m[2]));
        const cost = w ? doorCost(x, w.from, w.door) : 0, can = w && w.hops === 1 && cost <= opt(x, 357 + doorDust(w.from));
        return { do: `Overnight, farm ${DUST[p.k]} with your Wind Walker on ${mobName(x, p.m[1])} (${mapName(x, p.m[0])}).`, detail: `Dust held: ${ks.map((q) => `${DUST[q.k]} ${x.fmt(q.h)}`).join(', ')}. That mob pays ${x.fmt(dustQty(p.m[2]))} base per kill, the best opened.${can ? ` ${mobName(x, MAP.get(w.to)[1])} pays ${x.fmt(dustQty(MAP.get(w.to)[2]))}: open the ${mapName(x, w.from)} portal (${x.fmt(cost)} ${DUST[doorDust(w.from)]}).` : ''}` };
      } },
      { id: 'aethermoons', when: 'weekly', minutes: 3, show(x) {
        const n = x.own('Quest96').total;
        return n && cls(x, 'Wind Walker').length ? { do: 'Use Aethermoons on the Wind Walker only on your best dust map and loadout.', detail: `You own ${x.fmt(n)}; each pays one hour at the AFK Info rate.` } : null;
      } },
    ],
  },
  {
    id: 'emperor', name: 'Emperor showdowns', kind: 'system', leverage: 3, effort: 1,
    why: 'Every clear gives a permanent bonus, and clears up to 100 also give Tome points.',
    leverageReason: 'Bones, dust, tachyons, stealth, farming discount and opals for minutes of play.',
    mistakes: ['Letting the attempt stack fill up, because refills past the limit are lost.', 'Using the difficulty reset at the portal: it removes bonuses already earned.'],
    sources: ['ref/itb/parsers/world-6/emperor.ts', 'ref/itb/data/website-data/shared-data.json', 'https://www.digitaltq.com/wiki/idleon/the-emperor-world-6-boss'],
    steps: [
      { id: 'fight', when: 'daily', minutes: 25, show(x) {
        const k = opt(x, 369), att = Math.round(1 - opt(x, 370)), pass = hasJade(x, 39) ? 1 : 0, ex = opt(x, 382), safe = 5 * pass + 6 * ex + 5 - (1 + ex) - pass;
        if (k < 1 || att < 1) return null;
        const next = [0, 1, 2, 3].map((i) => EMPN[EMP[(k + i) % 48]]);
        return { do: "Use your banked Emperor attempts at Emperor's Castle Doorstep (W6) on your highest-damage character.", detail: `${att} banked; ${att > safe ? 'refills can be lost now' : `refills can be lost from ${safe + 1}`}. Clear ${k + 1} has ${x.fmt(135e12 * Math.pow(1.52, k))} HP, then 1.52x each. Next: ${fit(next, 60)}. Dodge: his hits heal him.` };
      } },
      { id: 'stop', when: 'active', minutes: 2, show(x) {
        return opt(x, 369) >= 1 && Math.round(1 - opt(x, 370)) > 1 ? { do: 'Stop fighting the Emperor once a full attempt clearly falls short; return after a damage upgrade.', detail: 'Each clear multiplies his HP by 1.52, so a near miss is close and a wide miss is not.' } : null;
      } },
    ],
  },
  {
    id: 'summoning-stones', name: 'Summoning boss stones and career wins', kind: 'system', leverage: 3, effort: 3,
    why: "Each stone win raises many of that colour's summoning upgrades to (1 + wins)x, and both stone wins and career wins are Tome rows.",
    leverageReason: 'A stone win multiplies part of a whole colour, but each win makes that stone 4000x tougher.',
    mistakes: ['Retrying one colour while another stone shows far less HP.'],
    sources: ['ref/itb/parsers/world-6/summoning.ts', 'ref/itb/data/website-data/summoningEnemies.json', 'ref/itb/data/website-data/shared-data.json', 'https://gameslikefinder.com/article/idleon-summoning-guide/'],
    steps: [
      { id: 'lowest', when: 'active', minutes: 20, show(x) {
        const r = STONES.map((q, i) => { const w = x.num(x.s.KRbest?.[`SummzTrz${i}`]); return { q, w, hp: 2 * q[2] * Math.pow(4000, w), own: w > 0 || x.num(x.s.Summon?.[2]?.[i]) > 0 }; }).filter((q) => q.own).sort((a, b) => a.hp - b.hp);
        if (!r.some((q) => q.w)) return null;
        return { do: `Fight the ${r[0].q[0]} summoning stone at ${r[0].q[1]}, the one with the least HP.`, detail: `HP: ${fit(r.map((q) => `${q.q[0]} ${x.fmt(q.hp)} (${q.w} wins)`), 110)}. It is a timed damage check: spam units, and if it fails raise unit damage first.` };
      } },
      { id: 'discounts', when: 'weekly', minutes: 10, show(x) {
        const u = x.list(x.s.Summon?.[0]), e = x.list(x.s.Summon?.[2]);
        if (!(x.num(u[57]) > 0) && !(x.num(u[49]) > 0)) return null;
        return { do: 'Keep levelling Cost Deflation (Cyan) and Cost Crashing (Red) in Summoning upgrades, then unit damage.', detail: `Cost Deflation ${x.num(u[57])} with ${x.fmt(e[6])} Cyan essence; Cost Crashing ${x.num(u[49])} with ${x.fmt(e[5])} Red essence. They cheapen every colour.` };
      } },
      { id: 'endless', when: 'daily', minutes: 10, show(x) {
        const k = opt(x, 319), m = MODS[ENDLESS[k % 40]];
        return k > 0 ? { do: 'Use your daily Endless Summoning attempts, reading the modifier before each battle.', detail: `Endless wins ${k}, career wins ${x.list(x.s.Summon?.[1]).length + k}. Next battle: ${m[0]}, ${m[1]}.` } : null;
      } },
    ],
  },
  {
    id: 'ninja-knowledge', name: 'Ninja Knowledge', kind: 'system', leverage: 2, effort: 2,
    why: 'Total levels are a Tome row, and the upgrades raise jade, stealth and item levels.',
    leverageReason: 'Cheap daily levels, but the payoff stays mostly inside Sneaking.',
    mistakes: ['Saving jade for one expensive upgrade while cheap ones sit unbought.'],
    sources: ['ref/itb/parsers/world-6/sneaking.ts', 'ref/itb/data/website-data/shared-data.json', 'https://gameslikefinder.com/article/idleon-sneaking-guide/'],
    steps: [
      { id: 'cheapest', when: 'daily', minutes: 5, show(x) {
        const r = x.sum(x.s.Ninja?.[103]) ? knowledge(x) : [];
        return r.length ? { do: 'In Ninja Knowledge (Sneaking) buy the cheapest upgrades first, skipping Star Sweeping.', detail: `Cheapest first: ${fit(r.map((n) => `${n.n} ${n.lv}`), 120)}. Total levels ${x.fmt(x.sum(x.s.Ninja?.[103]))}; jade ${x.fmt(x.s.Ninja?.[102]?.[1])}.` } : null;
      } },
      { id: 'centurion', when: 'daily', minutes: 3, show(x) {
        const r = x.num(x.s.Ninja?.[103]?.[0]) > 0 ? knowledge(x).filter((n) => n.lv % 100 >= 90) : [];
        return r.length ? { do: 'Finish the Ninja Knowledge upgrades that sit just under a multiple of 100.', detail: `${fit(r.map((n) => `${n.n} ${n.lv}`), 130)}. Centurion Lineage cuts an upgrade's price at each 100 levels.` } : null;
      } },
      { id: 'core', when: 'weekly', minutes: 5, show(x) {
        const r = x.sum(x.s.Ninja?.[103]) ? knowledge(x).filter((n) => [1, 8, 26, 28].includes(n.i)) : [];
        return r.length ? { do: 'Keep the price and jade upgrades in Ninja Knowledge moving.', detail: `${fit(r.map((n) => `${n.n} ${n.lv}`), 110)}. Way of Bargain lowers every Knowledge price; Currency Conduit and Jadevalanche raise jade.` } : null;
      } },
      { id: 'twins', when: 'weekly', minutes: 10, show(x) {
        return x.sum(x.s.Ninja?.[103]) ? { do: 'Pick up each twin in the Ninja Castle to read its jade rate, then place it on the floor that pays most.', detail: 'The real rate depends on sneaking success, so the highest floor is not always best.' } : null;
      } },
    ],
  },
  {
    id: 'jade-emporium', name: 'Jade Emporium buys', kind: 'system', leverage: 1, effort: 4,
    why: 'Every Jade Emporium upgrade is permanent and each one is a step on a Tome row.',
    leverageReason: 'Few purchases remain late on and prices jump steeply; rows marked UNDER CONSTRUCTION are placeholders.',
    mistakes: ['Freezing Ninja Knowledge to save for a price many days away.'],
    sources: ['app/catalog.json', 'ref/itb/parsers/world-6/sneaking.ts', 'https://gameslikefinder.com/article/idleon-sneaking-guide/'],
    steps: [
      { id: 'next', when: 'weekly', minutes: 2, show(x) {
        if (!jadeStr(x)) return null;
        const r = x.list(x.C.jade).map((j, i) => ({ n: j.name, i, c: jadeCost(i) })).filter((q) => q.n !== 'UNDER CONSTRUCTION' && !hasJade(x, q.i)).sort((a, b) => a.c - b.c), jade = jadeHeld(x);
        if (!r.length) return null;
        return { do: jade >= r[0].c ? `Buy ${r[0].n} in the Jade Emporium.` : `Buy ${r[0].n} in the Jade Emporium when it costs 1-2 days of jade; until then buy Ninja Knowledge.`, detail: `It costs ${x.fmt(r[0].c)} jade and you hold ${x.fmt(jade)}. Upgrades left: ${r.length}.` };
      } },
    ],
  },
];
