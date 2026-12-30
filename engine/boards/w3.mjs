// World 3 boards: printer, refinery, salt lick, buildings, cogs, shrines, Death Note, atoms, prayers, worship, Equinox, trapping.
// Formulas and tables follow IdleOn Toolbox parsers (world-3) and IdleOn AutoReview; nothing about the player is written here.

import { skulls } from '../ready.mjs';

// ---- small helpers
const pct = (a, b) => (b > 0 ? Math.min(100, Math.floor((a / b) * 100)) : 0);
const hrs = (h) => (!(h >= 0) || h > 1e6 ? '' : h < 1 ? `${Math.max(1, Math.round(h * 60))} min` : h < 48 ? `${Math.round(h)} h` : `${Math.round(h / 24)} days`);
const cap = (t, n) => { const s = String(t ?? '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 3).trim() + '...' : s; };
const pack = (l, n = 5) => (l.length > n ? `${l.slice(0, n).join(', ')} and ${l.length - n} more` : l.join(', '));
const uniq = (l) => [...new Set(l)];
const clean = (t) => String(t ?? '').replace(/[{}%$<>]/g, '').replace(/\s+/g, ' ').replace(/^ ?\+ ?/, '').trim();
const iname = (x, raw) => x.w.node('item:' + raw)?.n || x.item(raw);
const mname = (x, m) => x.w.WORLD.mapNames[m] || x.w.node('map:' + m)?.n || `map ${m}`;
const missing = (x, id) => x.ladder(id)?.missing || [];
const tower = (x, i) => x.num(x.s.Tower?.[i]);
const rift = (x) => x.num(x.s.Rift?.[0]);
const superbit = (x, i) => { const c = '_abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'[i]; return !!c && String(x.s.Gaming?.[12] ?? '').includes(c); };
const legend = (x, i) => x.num(x.s.Spelunk?.[18]?.[i]);
const bubble = (x, name) => { let lv = 0; x.C.bubbles.forEach((g, k) => { const i = g.findIndex((b) => b.name === name); if (i >= 0) lv = x.num(x.s.CauldronInfo?.[k]?.[i]); }); return lv; };
const stamp = (x, name) => { let lv = 0; ['combat', 'skills', 'misc'].forEach((k, g) => { const i = x.C.stamps[k].findIndex((b) => b.name === name); if (i >= 0) lv = x.num(x.s.StampLv?.[g]?.[i]); }); return lv; };
const total = (a, b, f) => { let t = 0; for (let i = a; i < b && i < a + 400; i++) t += f(i); return t; };
const mapOf = (x, c) => x.num(x.s[`CurrentMap_${c.i}`], -1);
const byLv = (x, k, n = 3) => [...x.chars].sort((a, b) => b.lv(k) - a.lv(k)).slice(0, n).filter((c) => c.lv(k) > 0).map((c) => `${c.name} ${c.lv(k)}`).join(', ');
// what the game counts as owned: storage, plus salts waiting in the refinery
const stock = (x, raw) => { const at = x.list(x.s.Refinery?.[1]).indexOf(raw); return x.own(raw).chest + (at >= 0 ? x.num(x.s.Refinery?.[2]?.[at]) : 0); };
export const cloud = (x, i) => x.num(x.s.WeeklyBoss?.['d_' + i]); // -1 = finished
const kills = (x) => {
  const out = {};
  for (let c = 0; c < x.s.charCount; c++)
    x.list(x.s[`KLA_${c}`]).forEach((row, m) => { out[m] = (out[m] || 0) + Math.max(0, x.num(x.list(x.C.mapPortals?.[m])[0]) - x.num(row?.[0])); });
  return x.C.deathNote.map((d) => ({ name: d.name, raw: d.raw, w: d.world, map: x.C.mapEnemies[d.raw], kills: x.num(out[x.C.mapEnemies[d.raw]]) }));
};

// ---- printer
const SAMPLE = [['Oak logs', 'OakTree', 211, 3, 'Mage lines'], ['Copper ore', 'Copper', 212, 1, 'Warrior lines'], ['Spore caps', 'Grasslands1', 213, 0, 'Hunter line or Beginner line'], ['Goldfish', 'Fish1', 214, 4, 'Barbarian line'], ['Fly', 'Bug1', 215, 6, 'Bowman line']];
const pairs = (x, a) => { const l = x.list(a), o = []; for (let k = 0; k + 1 < l.length; k += 2) if (l[k] && l[k] !== 'Blank' && x.num(l[k + 1]) > 0) o.push({ raw: String(l[k]), qty: x.num(l[k + 1]) }); return o; };
const printer = (x) => x.chars.map((c) => {
  const row = x.list(x.s.Print).slice(5 + c.i * 14, 19 + c.i * 14);
  return { c, stored: [...pairs(x, row.slice(0, 10)), ...pairs(x, x.list(x.s.PrinterXtra).slice(c.i * 10, c.i * 10 + 10))], on: pairs(x, row.slice(10, 14)) };
});
const merge = (l) => Object.values(l.reduce((m, v) => { (m[v.raw] ||= { raw: v.raw, qty: v.qty, n: 0 }).n++; return m; }, {}));
const printed = (x) => { const m = {}; for (const p of printer(x)) for (const r of p.on) { (m[r.raw] ||= { qty: 0, who: [] }).qty += r.qty; m[r.raw].who.push(p.c.name); } return m; };

// ---- refinery: salts and their cost per cycle at rank 1
const SALTS = [
  ['Refinery1', [['Grasslands1', 10], ['Copper', 5]]], ['Refinery2', [['Forest3', 10], ['ForestTree', 5], ['Refinery1', 2]]],
  ['Refinery3', [['DesertA1', 50], ['Fish1', 30], ['Bug1', 40], ['Refinery2', 2]]], ['Refinery4', [['SnowA1', 10], ['Soul2', 2], ['Critter3', 1], ['Refinery3', 1]]],
  ['Refinery5', [['SnowB4', 25], ['Fish4', 5], ['Bug3', 5], ['Critter4', 5], ['Refinery4', 2]]], ['Refinery6', [['SnowC4', 50], ['VoidBar', 5], ['Tree7', 5], ['Bug6', 5], ['Soul4', 5], ['Refinery5', 2]]],
  ['Refinery7', [['SpiB2', 10], ['Soul7', 2], ['Critter11', 1], ['Refinery6', 1]]], ['Refinery8', [['w7A1', 25], ['Fish12', 5], ['Bug15', 5], ['PrehistriumBar', 5], ['Refinery7', 2]]],
];
const POWER_CAP = [50, 50, 200, 800, 3000, 8000, 14e3, 2e4, 3e4, 4e4, 5e4, 65e3, 8e4, 1e5, 2e5, 3e5, 4e5, 5e5, 6e5, 7e5, 8e5, 9e5, 1e6, 1e6, 1e6];
export const refinery = (x) => {
  const open = x.num(x.s.Refinery?.[0]?.[0]), task = x.num(x.s.TaskZZ2?.[2]?.[6]);
  return SALTS.map(([raw, cost], i) => {
    const r = i < open ? x.list(x.s.Refinery?.[3 + i]) : [], rank = Math.max(0, x.num(r[1])), makes = Math.floor(Math.min(25e4, Math.pow(rank, 1.3)));
    const need = cost.map(([m, q]) => ({ raw: m, qty: Math.floor(Math.pow(Math.max(rank, 1), /^Refinery/.test(m) && i <= task ? 1.3 : 1.5)) * q, have: stock(x, m) }));
    const top = POWER_CAP[Math.min(Math.floor(rank), POWER_CAP.length - 1)] ?? 1e6, power = x.num(r[0]);
    return { i, raw, name: iname(x, raw), open: i < open && rank > 0, rank, makes, need, power, cap: top, on: x.num(r[3]) === 1, up: i < open && rank > 0 && top - power <= makes / 2,
      cycles: Math.min(...need.map((n) => Math.floor(n.have / Math.max(1, n.qty)))) };
  });
};
const printable = (raw) => !/^(Refinery|Soul|Critter)|Bar$/.test(raw);

// ---- salt lick: price base and growth
const LICK = [[5, 1.5], [10, 2.3], [5, 1.15], [10, 1.2], [5, 2.2], [10, 1.122], [5, 2.1], [10, 1.4], [5, 2.2], [10, 1.04], [100, 1.22]];
const LICK_NAME = ['3D printer sample size', 'Obol storage', 'Refinery speed', 'Class and skill EXP', 'Talent book max LV', 'Liquid rate and cap', 'Worship TD points', 'Move speed', 'Multikill', 'Total damage', 'Cooking Mastery EXP'];

// ---- buildings: salt, salt amount, build growth, build base
const BUILD = [
  [1, 3, 1, 3], [1, 6, 1.18, 200], [2, 10, 1.23, 2250], [2, 20, 2, 12e3], [2, 25, 1.27, 25e3], [3, 20, 1.106, 6e4], [3, 30, 1.95, 1e5], [3, 50, 4, 15e4], [6, 10, 1.14, 5e7],
  [1, 2, 1.365, 5], [1, 4, 1.33, 100], [2, 4, 1.276, 700], [2, 7, 1.246, 5000], [3, 5, 1.23, 4e4], [3, 9, 1.222, 125e3], [4, 7, 1.22, 4e5], [5, 10, 1.21, 1e6], [6, 20, 1.4, 3.5e6],
  [1, 2, 1.16, 10], [1, 5, 1.15, 250], [2, 4, 1.13, 1000], [2, 7, 1.115, 7500], [3, 5, 1.11, 4e4], [3, 10, 1.106, 2e5], [4, 12, 1.106, 2e6], [5, 14, 1.1, 7e6], [6, 10, 1.09, 6e7],
];
const USEFUL = { 1: 101, 6: 20, 9: 70, 10: 70, 11: 70, 12: 70, 13: 90, 14: 70, 15: 90, 16: 90, 17: 40 };
const WHAT = ['Printer slots', 'Checkout speed and talent book max', 'Multikill in every world', 'Opens Salt Lick upgrades', 'Storage slots', 'Cheaper buildings', 'More critters, remote traps', 'Automation switches', 'Atoms, 0.1% cheaper per LV'];
const levelSum = (x) => Array.from({ length: 27 }, (_, i) => tower(x, i)).reduce((a, b) => a + b, 0);
// the Gambit cavern bonus "+1 Trim Slot and +100 Wiz Max LV"; points here are before multipliers, so "no" can be wrong near the line
const gambit9 = (x) => {
  const base = [0, 1, 2, 3, 4, 5].map((k) => x.num(x.s.Holes?.[11]?.[65 + k])).reduce((a, v, k) => a + (v > 0 ? (k ? 200 : 100) * (v + 3 * Math.floor(v / 10) + 10 * Math.floor(v / 60)) : 0), 0);
  return cloud(x, 48) === -1 || Math.max(base, cloud(x, 48)) >= 226127;
};
// unique sushi made, counted in order until the first gap (ITB sushiStation.ts)
const sushiTypes = (x) => { const l = x.list(x.s.Sushi?.[5]); let k = 0; while (k < l.length && x.num(l[k], -1) >= 0) k++; return k; };
const buildCap = (x, i) => {
  const base = x.C.towers[i]?.max ?? 0, sum = levelSum(x), m = rift(x) >= 40, coral = x.num(x.s.Spelunk?.[4]?.[6]);
  if (i >= 9 && i <= 17) return base + 2 * x.num(x.s.Atoms?.[5]) + (m && sum >= 2500 ? 30 : 0) + (gambit9(x) ? 100 : 0);
  if (i >= 18) return base + (m && sum >= 1500 ? 100 : 0) + (coral > i - 18 ? 100 : 0) + (sushiTypes(x) > 58 ? 10 : 0) + 10 * x.num(x.s.Menagerie?.[3]?.[5]);
  if (i === 1) return base + (m && sum >= 1000 ? 100 : 0);
  if (i === 6) return base + (m && sum >= 500 ? 35 : 0);
  return base;
};
const buildReq = (i, lv) => (i === 0 ? 2 * Math.pow(lv + 1, 2) * Math.pow(1.3, lv + 1) : BUILD[i][3] * Math.pow(BUILD[i][2], lv));
const saltCost = (x, i, lv) => { const cc = tower(x, 5), red = Math.max(0.2, 1 - ((cc > 0 ? 0.1 : 0) + Math.max(0, cc - 1) / 100)); return Math.floor(red * BUILD[i][1] * (lv + 1)); };
const slots = (x) => Math.min(8, 2 + x.num(x.s.GemItemsPurchased?.[117]) + Math.ceil(x.num(x.s.TaskZZ2?.[2]?.[0]) / 2));
const buildings = (x) => x.C.towers.slice(0, 27).map((t, i) => {
  const lv = tower(x, i), at = x.list(x.s.Tower).slice(54, 62).findIndex((v) => x.num(v, -1) === i);
  return { i, id: 'building:' + t.name.replace(/ /g, '_'), name: t.name, lv, cap: buildCap(x, i), slot: at, prog: x.num(x.s.Tower?.[66 + i]), req: buildReq(i, lv), paid: x.num(x.s.Tower?.[27 + i]) === lv + 1, salt: 'Refinery' + BUILD[i][0] };
});

// ---- cog board (12 wide, 8 tall, top row first)
const SHAPE = {
  diagonal: [[-1, -1], [1, -1], [-1, 1], [1, 1]], adjacent: [[-1, 0], [0, 1], [1, 0], [0, -1]], up: [[-1, -2], [0, -2], [1, -2], [-1, -1], [0, -1], [1, -1]], down: [[-1, 2], [0, 2], [1, 2], [-1, 1], [0, 1], [1, 1]],
  right: [[2, -1], [2, 0], [2, 1], [1, -1], [1, 0], [1, 1]], left: [[-2, -1], [-2, 0], [-2, 1], [-1, -1], [-1, 0], [-1, 1]], corners: [[-2, -2], [2, -2], [-2, 2], [2, 2]],
  around: [[0, -2], [-1, -1], [0, -1], [1, -1], [-2, 0], [-1, 0], [1, 0], [2, 0], [-1, 1], [0, 1], [1, 1], [0, 2]],
};
const targets = (shape, i) => {
  const px = i % 12, py = Math.floor(i / 12), all = Array.from({ length: 96 }, (_, k) => k).filter((k) => k !== i);
  if (shape === 'row') return all.filter((k) => Math.floor(k / 12) === py);
  if (shape === 'column') return all.filter((k) => k % 12 === px);
  if (shape === 'everything') return all;
  return (SHAPE[shape] || []).map(([a, b]) => [px + a, py + b]).filter(([a, b]) => a >= 0 && a < 12 && b >= 0 && b < 8).map(([a, b]) => b * 12 + a);
};
const cogStats = (x) => {
  const O = x.list(x.s.CogO), M = x.s.CogM || {}, boost = Array(96).fill(0), flag = Array(96).fill(0);
  for (let i = 0; i < 96; i++) { const c = M[i]; if (c && (c.e || c.g)) for (const t of targets(c.h, i)) { boost[t] += x.num(c.e); flag[t] += x.num(c.g); } }
  let build = 0, fl = 0;
  for (let i = 0; i < 96; i++) { if (!O[i] || O[i] === 'Blank') continue; build += Math.max(0, x.num(M[i]?.a) * (1 + boost[i] / 100)); fl += Math.max(0, x.num(M[i]?.c) * (1 + flag[i] / 100)); }
  return { build, flag: fl * (1 + 0.5 * x.num(x.s.GemItemsPurchased?.[118])) };
};
// what the clock follows: buildings in a slot, and flags on squares that are still closed
export const builds = (x) => (levelSum(x) ? buildings(x).filter((b) => b.slot >= 0 && b.lv < b.cap && b.req > 0) : []);
export const flagged = (x) => [...new Set(x.list(x.s.FlagP).map((v) => x.num(v, -1)))].filter((i) => i >= 96 && i < 120 && x.num(x.s.FlagU?.[i]) !== -11).map((i) => ({ i, k: i - 95, cur: Math.max(0, x.num(x.s.FlagU?.[i])), goal: extraReq(i) }));
const ARROW = { up: '↑', down: '↓', left: '←', right: '→', row: '↔', column: '↕', diagonal: '×', adjacent: '+', corners: '⁘', around: '◎', everything: '✱' };
const TIER = { 0: 'Nooby', 1: 'Decent', 2: 'Superb', 3: 'Ulti' };
const GRADE = { A0: '', A1: 'Average', A2: 'Spur', A3: 'Stacked', A4: 'Deckered', B0: 'Double', B1: 'Trips', B2: 'Trabble', B3: 'Quad', B4: 'Penta' };
export const cogName = (n, shape) => (/^CogCry/.test(n) ? 'Jewel Cog' : /^CogY/.test(n) ? 'Yang Cog' : /^CogZ/.test(n) ? 'Excogia piece' : `${TIER[n[3]] ?? 'Special'} ${shape ? shape + ' boost' : GRADE[n.slice(4, 6)] ?? ''} Cog`.replace(/ +/g, ' '));
const tiny = (n) => { const m = /^CogSm([_ab])(\d+)$/.exec(String(n ?? '')); if (!m) return null; const t = '_ab'.indexOf(m[1]), lv = +m[2], b = (25 + 25 * lv * lv) * (1 + lv / 5); return { t, lv, kind: ['Flaggy rate', 'Build rate', 'Construct EXP'][t], pct: Math.round(b * [2, 4, 1][t]) }; };
const extraReq = (i) => { const k = i - 96; return 5e6 * (1 + Math.min(9, 9 * k) + Math.max(0, 10 * (k - 1))) * Math.pow(4, k); };
const who = (x, n) => (/^Player_/.test(String(n)) ? x.chars.find((c) => c.name === String(n).slice(7)) : null);

// ---- shrines: effect, base, per level, icon
const SHRINE = [['total damage', 12, 3, 'EquipmentStatues1'], ['max HP and defence', 12, 3, 'EquipmentStatues5'], ['shrine EXP', 20, 4, 'EquipmentStatues14'], ['carry capacity', 10, 2, 'InvBag7'], ['drop rate', 15, 3, 'EquipmentStatues10'], ['all EXP', 6, 1, 'XP'], ['crystal and giant spawn', 50, 7.5, 'Timecandy5'], ['respawn rate', 5, 1, 'WorshipSkull5'], ['AFK gain rate', 1, 0.1, 'DoubleAFKtix']];
const shrineHours = (lv) => Math.floor(20 * (lv - 1) + 6 * lv * Math.pow(1.63, lv - 1));
export const shrines = (x) => SHRINE.map(([eff, base, per, icon], k) => {
  const r = x.list(x.s.Shrine?.[k]), lv = Math.min(200, x.num(r[3]));
  return { k, eff, icon, name: x.C.towers[18 + k]?.name || 'Shrine', map: x.num(r[0]), placed: lv > 0 && !(x.num(r[0]) === 0 && x.num(r[1]) === 0), lv, prog: x.num(r[4]), req: lv > 0 ? Math.max(1, shrineHours(lv)) : 1, bonus: lv > 0 ? base + (lv - 1) * per : 0, next: base + lv * per, tower: tower(x, 18 + k) };
});

// ---- Death Note
const RANK = [[25e3, 'Normal', 1], [1e5, 'Copper', 2], [25e4, 'Iron', 3], [5e5, 'Gold', 4], [1e6, 'Plat', 5], [5e6, 'Dementia', 7], [1e8, 'Lava', 10], [1e9, 'Eclipse', 20]];
const MINI = [[100, 'Normal', 1], [250, 'Copper', 2], [1e3, 'Iron', 3], [5e3, 'Gold', 4], [25e3, 'Plat', 5], [1e5, 'Dementia', 7], [1e6, 'Lava', 10]];
const BOSSES = ['slimeB', 'poopBig', 'babayaga', 'babaHour', 'babaMummy', 'mini3a', 'mini4a', 'mini5a', 'mini6a', 'fm_rat'];
const skull = (k, t) => { const n = t.filter(([r]) => (r >= 1e9 ? k > r : k >= r)).length; return { now: t[n - 1] || null, next: t[n] || null }; };
const ranks = (x) => (rift(x) >= 20 ? RANK : RANK.slice(0, 7));
const GOAL = Object.fromEntries(RANK.map(([k, , p]) => [p, k]));
const blockers = (x, all) => missing(x, 'deathnote').flatMap((m) => {
  const w = parseInt(/^W(\d)/.exec(m.label)?.[1], 10) - 1, goal = GOAL[m.goal];
  return goal ? all.filter((q) => q.w === w && q.kills < goal).map((q) => ({ ...q, goal })) : [];
}).sort((a, b) => b.kills / b.goal - a.kills / a.goal);
const targeting = (x, raw) => x.chars.filter((c) => x.s[`AFKtarget_${c.i}`] === raw);

// ---- atoms: cost numbers x1, x2, x3, effect in short, an icon of what it helps
const ATOM = [
  [1, 1.35, 2, 'Stamp max LV discount, per login day, to 90%', 'StampA1'], [0, 10, 10, 'Free powers of 10 on resource talents', 'TalentPoint1'], [10, 1.25, 25, 'Bubble leveling chance', 'aUpgradesO1'], [20, 1.26, 75, 'Post boxes a day from silver pens', 'SilverPen'],
  [70, 1.37, 175, 'Daily bubble levels paid in particles', 'aUpgradesP1'], [250, 1.27, 500, 'Wizard tower max LV, 2 each', 'Refinery3'], [500, 1.25, 1000, 'Trimmed build slot speed', 'SmithingHammerChisel'], [1000, 1.24, 3250, 'Library checkout speed', 'TalentBook1'],
  [2500, 1.23, 2500, 'Cooking speed per LV 30+ meal', 'Ladle'], [5000, 1.22, 5000, 'Total damage and cheaper atoms', 'EquipmentStatues1'], [12e3, 2, 12e3, 'Safer snail upgrades', 'ClassIcons56'], [3e4, 1.6, 3e4, 'Critters, per day without placing traps', 'Critter1'],
  [2e5, 1.45, 2e5, 'Stamp doublers', 'StampB1'], [5e4, 1.3, 25e4, 'Minehead currency', 'ClassIcons61'], [1e5, 1.45, 4e5, 'Sushi bucks', 'ClassIcons61'], [5e5, 1.5, 1.5e6, 'Jelly bloodcells', 'ClassIcons61'], [5e6, 1.65, 1e7, 'Lumi per hour', 'ClassIcons61'],
];
const atomCut = (x) => [['Neon atom', x.num(x.s.Atoms?.[9])], ['Atom Redux superbit', superbit(x, 21) ? 10 : 0], ['Atom Collider building', tower(x, 8) / 10], ['W5 merit', 7 * x.num(x.s.TaskZZ2?.[4]?.[6])], ['Atomic Cost Crash (Compass)', x.num(x.s.Compass?.[0]?.[50])],
  ['Atom Split bubble', +((14 * bubble(x, 'Atom Split')) / (bubble(x, 'Atom Split') + 40)).toFixed(1)], ['Atomic Stamp', +((20 * stamp(x, 'Atomic Stamp')) / (stamp(x, 'Atomic Stamp') + 80)).toFixed(1)], ['Death of the Atom Price (Grimoire)', x.num(x.s.Grimoire?.[51])]];
const atomCost = (i, lv, cut) => ((ATOM[i][2] + ATOM[i][0] * lv) * Math.pow(ATOM[i][1], lv)) / (1 + cut / 100);
export const atomPrice = (x, i) => atomCost(i, x.num(x.s.Atoms?.[i]), x.sum(atomCut(x).map((c) => c[1])));
// ITB atomCollider.ts unlockSources: Compass 47 and 58, Jelly bonus 17 (Research[7][9] obstructions beaten), Minehead bonus 7
// (Research[7][4] opponents beaten), Sushi bonus 22 (unique sushi), Menagerie unlock 16
const atomUnlocks = (x) => {
  const mh = x.num(x.s.Research?.[7]?.[4]), jl = x.num(x.s.Research?.[7]?.[9]), su = sushiTypes(x);
  return [
    ['Compass upgrade "Magnesium Atom"', 'The Compass, Wind Walker', x.num(x.s.Compass?.[0]?.[47]) > 0, 'Buy it in the Compass upgrade list'], ['Compass upgrade "Aluminium Atom"', 'The Compass, Wind Walker', x.num(x.s.Compass?.[0]?.[58]) > 0, 'Buy it in the Compass upgrade list'],
    ['Beat Minehead opponent 8', 'Minehead, Depth Charge (W7)', mh > 7, `${Math.min(mh, 8)} of 8 opponents beaten`], ['Make 23 kinds of sushi', 'Sushi Station (W7)', su > 22, `${Math.min(su, 23)} of 23 kinds made`],
    ['Clear 18 obstructions', 'Jelly Operator (W7)', jl > 17, `${Math.min(jl, 18)} of 18 cleared`], ['Buy the atom unlock (17th)', 'Luminous Menagerie (W7)', x.num(x.s.Menagerie?.[2]?.[16]) >= 1, 'Menagerie unlock list'],
  ];
};

// ---- prayers and worship: totem name, map, mob, efficiency, level, charge
const TOTEM = [['Goblin Gorefest', 26, 'goblinG', 60, 1, 25], ['Wakawaka War', 63, 'moonman', 250, 10, 40], ['Acorn Assault', 30, 'acorn', 1000, 30, 60], ['Frosty Firefight', 107, 'snowball', 3000, 40, 90], ['Clash of Cans', 155, 'w4b2', 8000, 50, 120], ['Citric Conflict', 208, 'w5b3', 2e4, 60, 250], ['Breezy Battle', 259, 'w6b4', 15e4, 80, 500], ['Pufferblob Brawl', 308, 'w7a8', 2.5e6, 100, 1000]];
const TIP = ['Pulse Mage A first, then Frozone A. Fireball Lobber is fine on this small map.', 'Invisible enemies: Voidinator is a must. Spread Boulder and Frozone before it.', 'Bosses heal a lot: Boulder and Frozone first, then Stormcaller and Voidinator.', 'Many small enemies and stunners: build Kraken early.', 'Fast enemies stun towers: spread them out until Voidinator is down.', 'Few tower spots, so damage matters most. Keep Voidinator a little away from the portal.', 'Needs many Krakens and early Party Starter speed. Let nothing slip past Voidinator.', 'Party Starter for range, stall towers on the rear platform, Stormcallers if enemies survive.'];
// what a prayer gives and what its curse costs at level 1: each level adds a tenth
const PRAY_VAL = [[30, 250], [30, 20], [25, 10], [20, 15], [5, 12], [10, 10], [30, 5], [20, 250], [40, 200], [15, 30], [700, 9], [10, 15], [30, 15], [30, 15], [10, 10], [20, 10], [8, 15], [30, 20], [30, 20]];
const prayAt = (x, i, k, part = 1) => Math.round(part * PRAY_VAL[i][k] * Math.max(1, 1 + (x.num(x.s.PrayOwned?.[i]) - 1) / 10));
// Which prayers a job wants, best first. A kill or farm job is told apart by whether the mob's next skull is still open.
const PRAY_JOB = { skill: ['Skilling, for materials', [4, 1], 'Skilled Dimwit gives efficiency and takes skill EXP. Zerg Rushogen cuts carry capacity, so mind full bags.'], exp: ['Skilling, for levels', [17, 4], 'Balance of Proficiency gives skill EXP and takes efficiency.'], kill: ['Kills for skulls and portals', [13, 4, 16], 'Fibers of Absence and Balance of Pain take damage or accuracy: check that it still one-shots.'], drop: ['Drops and cards', [4, 7, 15], 'Midas Minded gives monsters far more HP: check that it still one-shots.'], trap: ['Critter traps', [3, 1], 'Shiny Snitch: bigger bundles, fewer of them.'], sample: ['Taking a printer sample', [9, 1], 'Only for the moment of the sample. It cuts EXP.'], class: ['Class EXP', [0, 2, 4], 'Unending Energy ends AFK time at 10 hours: only if you claim twice a day.'] };
const jobOf = (x, c) => { const t = String(x.s[`AFKtarget_${c.i}`] || ''), e = x.w?.node?.('monster:' + t); if (!t || /^(Laboratory|cave|Nothing|Divinity|Cooking|Spelunk|_)/i.test(t)) return null; if (/^(Ore|Tree|Fish|Bug|Spelunk)/i.test(t)) return 'skill'; return e || x.C.mobNames[t] ? 'drop' : null; };
const PRAY = [['Soul1', 100], ['Soul1', 300], ['Soul1', 600], ['Soul1', 1000], ['Soul1', 3000], ['Soul2', 100], ['Soul2', 250], ['Soul2', 700], ['Soul2', 1500], ['Soul3', 100], ['Soul3', 600], ['Soul3', 2000], ['Soul3', 4500], ['Soul4', 100], ['Soul4', 10], ['Soul4', 5000], ['Soul5', 100], ['Soul5', 1000], ['Soul5', 7000]];
const prayCost = (i, lv) => { const m = PRAY[i][1]; if (lv < 6) return Math.round(m * (1 + (4 + i / 25) * lv)); const [b, d, g] = i === 9 ? [2, 20, 1.3] : [1, 20, 1.12]; return Math.round(Math.min(2e9, m * (1 + (b + i / d) * lv) * Math.pow(g, lv - 5))); };
// prayer text with its number placeholders taken out, reworded so it still reads
const tidyP = (t) => { const s = clean(t).replace(/^- ?/, 'Lower ').replace(/ of instead/, ' instead').replace(/ is now x lower/, ' is lower').replace(/^chance/, 'Chance').replace(/[ .]+$/, ''); return s; };
const prayers = (x) => PRAY.map(([soul], i) => {
  const p = x.C.prayers[i] || {}, lv = x.num(x.s.PrayOwned?.[i]), d = x.w.node('prayer:Prayer' + i)?.d || p.eff || '', [eff, curse] = d.split('Curse:');
  return { i, name: p.name || 'Prayer', max: p.max || 1, lv, soul, zone: p.zone || '', wave: p.wave || 0, eff: tidyP(eff), curse: tidyP(curse), cost: prayCost(i, lv), have: stock(x, soul) };
});
const waves = (x, i) => x.num(x.s.TotemInfo?.[0]?.[i]);
const worn = (x, i) => x.chars.filter((c) => x.list(x.s[`Prayers_${c.i}`]).some((p) => x.num(p, -1) === i));
const bare = (x) => x.chars.filter((c) => Array.isArray(x.s[`Prayers_${c.i}`]) && !x.s[`Prayers_${c.i}`].some((p) => x.num(p, -1) >= 0));

// ---- Equinox: icon, how, items
const DREAM = {
  0: ['InvStorageF', 'One storage stack of 10M makes a greenstack. Print or AFK farm cheap materials.'], 1: ['WorshipSkull5', 'Play Killroy with the character that one-shots the list.'], 2: ['XP', 'Level every character.'], 3: ['Refinery1', 'Rank up salts in the refinery.'],
  4: ['OakTree', 'Oak logs are the easiest large sample.'], 5: ['WorshipSkull5', 'See the Worship board.'], 6: ['Trophy1', 'Weekly Battle in W2: clear all five difficulties.'],
  7: ['DungCredits2', 'Dungeon menu, Flurbo Shop: take the cheapest stats to 50, nothing else.'],
  8: ['DungCredits1', 'The W1 dungeon boss, 4th difficulty.'], 9: ['ClassIcons49', 'Keep one character on the cog board.'], 10: ['XP', 'Level every character.'], 11: ['InvStorageF', 'More 10M stacks.'], 12: ['Ladle', 'Blood Berserker line talent, used in the W4 kitchen.'], 13: ['EquipmentStatues14', 'Time candy on a shrine map helps.'],
  14: ['DungCredits1', 'W2 dungeon, entered at Heaty Hole in Yum-Yum Desert. Each set of five rooms needs a 100% pass: break every skull statue or tombstone, or the next boss stays shut.'],
  15: ['SmithingHammerChisel', 'Make Ulti cogs and place the Double ones.'], 16: ['Trophy1', 'Time candy on a high ore with a Beginner line class and drop rate.'], 17: ['Refinery2', 'Rank up salts in the refinery.'],
  18: ['Ladle', 'Save 100K ladles in one stack, then hold the stack down to use it in one go. Ladles come from AFK in the W4 town kitchen.', ['Ladle']],
  19: ['DungCredits1', 'W3 dungeon, Glacial Basement. Follow the job text in each room and reach 100% before the boss.'],
  20: ['PetEgg', 'Mob Arena with four mobs: Looter, Peapeapod, Refiller, Borger.'], 21: ['BobJoePickle', 'Alchemy vial, needs Bobjoepickles.', ['BobJoePickle']], 22: ['XP', 'Level every character.'],
  23: ['ClassIcons56', 'Gaming (W5): open the Chemical mutation, the 8th, then stop picking Chemical plants until 15 stand. The garden holds 25.'],
  24: ['WorshipSkull5', 'Killroy: take the respawn choice (Shades of K upgrade) after each run and use your best multikill setup.'],
  25: ['Grasslands1', 'Park your best killers on Green Mushroom, Spore Meadows. All characters count together.'],
  26: ['OakTree', 'Re-sample your largest material in a full skilling loadout, see the 3D Printer board.', ['OakTree']],
  27: ['WorshipSkull7', 'See the Worship board for towers and who has charge.'],
  28: ['InvStorageF', 'Print cheap items in spare slots and AFK the rest. A greenstack is 10M in storage.'],
  29: ['Grasslands1', 'Stand at Wood Mushrooms (W1) with max damage, respawn and drop rate, then sample.'],
  30: ['CardPack1', 'Ruby cards are 5 star and open at rift 45. Upgrade cards you already pass with crystal runs.'],
  31: ['ClassIcons57', 'Megafeathers: Orion the Great Owl. Megafish: Poppy. Restart each for the next one.'],
  32: ['ClassIcons4', 'Voidwalker Speedrun talent, move speed and kills per portal.'],
  33: ['Ladle', 'Cooking (W4): raise the cheapest meals.'], 34: ['ClassIcons58', 'Sneaking (W6): hats drop on floors, the Funky Hat in the lobby. Keep inventory room there.'],
  35: ['WorshipSkull5', 'Killroy Prime in the Rift shows which monsters are short.'], 36: ['ClassIcons61', 'Minehead, Depth Charge (W7).'], 37: ['ClassIcons61', 'Sushi Station (W7).'], 38: ['ClassIcons61', 'Clamworks (W7).'],
  39: ['ClassIcons59', "Emperor's Castle (W6)."], 40: ['SmithingHammerChisel', 'A Duper superbit in Gaming turns Ulti cogs into one Jewel Cog a day. The Cog Lover legend talent raises that.'], 41: ['XP', ''], 42: ['ClassIcons56', 'Gaming palette (W5).'], 43: ['ClassIcons56', 'King Rat in Gaming.'],
  44: ['Quest36', 'Finish open quests in every world.'], 45: ['ClassIcons56', 'Caverns: villager level.'], 46: ['ClassIcons56', 'Caverns: The Harp.'], 47: ['ClassIcons59', 'Summoning (W6), Endless mode.'], 48: ['ClassIcons56', 'Caverns: Gambit.'], 49: ['ClassIcons56', 'Gaming palette (W5).'], 50: ['ClassIcons56', 'Caverns: Temple.'], 51: ['ClassIcons56', 'Caverns: Dawg Den.'], 52: ['ClassIcons57', 'Farming (W6).'],
  53: ['ClassIcons58', 'Sneaking (W6).'], 54: ['FoodG1', 'Golden food beanstalk (W6).'], 55: ['Fish1', 'Bubba the Seal (W7).'], 56: ['InvStorageF', 'See the Slab for missing items.'], 57: ['ClassIcons56', 'Gaming palette (W5).'], 58: ['WorshipSkull5', 'Grimoire or Tesseract, master classes.'], 59: ['ClassIcons56', 'Gaming nuggets. Metal Detector helps.'], 60: ['SmithingHammerChisel', 'Tiny cogs come from W7 research at daily reset.'], 61: ['XP', ''], 62: ['Trophy1', 'Gallery (W7).'], 63: ['ClassIcons61', 'The Button (W7).'],
  64: ['ClassIcons61', 'Sushi Station (W7).'], 65: ['ClassIcons56', 'King Rat in Gaming.'], 66: ['ClassIcons61', 'Clamworks (W7).'], 67: ['ClassIcons61', 'Minehead, Depth Charge (W7).'], 68: ['ClassIcons57', 'Farming (W6).'], 69: ['Fish1', 'Bubba the Seal (W7).'], 70: ['ClassIcons56', 'Gaming palette (W5).'], 71: ['ClassIcons60', 'Spelunking (W7).'], 72: ['ClassIcons61', ''], 73: ['Trophy1', ''], 74: ['ClassIcons60', 'Spelunking (W7).'], 75: ['ClassIcons58', 'Sneaking (W6).'], 76: ['WorshipSkull5', 'Killroy Prime in the Rift shows which monsters are short.'],
};
const deep = (x) => x.num(x.s.Research?.[0]?.[86]) > 0;
const pending = (x) => x.C.clouds.map((c, i) => i).filter((i) => cloud(x, i) !== -1 && (i < 36 || deep(x)));
export const openDreams = (x) => (x.s.WeeklyBoss ? pending(x).slice(0, Math.max(0, Math.min(5, x.num(x.s.Dream?.[2])))) : []);
const flurbos = (x) => (Array.isArray(x.s.DungUpg?.[5]) ? x.C.flurbo.map((n, i) => ({ n, lv: x.num(x.s.DungUpg[5][i]) })) : []);
const bigSample = (x) => x.maxOf([211, 212, 213, 214, 215].map((k) => x.o[k]));
// progress where the save shows it outside the Equinox screen
const dreamCur = (x, i) => {
  const c = Math.max(0, cloud(x, i));
  if (i === 7) return Math.max(c, flurbos(x).filter((f) => f.lv >= 50).length);
  if (i === 27 && Array.isArray(x.s.TotemInfo?.[0])) return Math.max(c, TOTEM.slice(0, 6).filter((t, k) => waves(x, k) >= 121).length);
  if (i === 28) return Math.max(c, x.list(x.s.GreenStacks).length);
  if (i === 40) return Math.max(c, x.list(x.s.CogO).slice(0, 96).filter((n) => /^CogCry/.test(n)).length);
  return c;
};
// [current, goal] for goals the save stores as a plain yes or no
const dreamBar = (x, i) => (i === 18 ? [x.own('Ladle').total, 1e5] : i === 25 ? [x.num(kills(x).find((m) => m.raw === 'mushG')?.kills), 1e11] : i === 26 ? [bigSample(x), 1e9] : [dreamCur(x, i), Math.max(1, x.num(x.C.clouds[i]?.goal, 1))]);
const mets = (x, i) => { if (i === 18 || i === 14 || i === 19 || i === 23) return cloud(x, i) >= x.num(x.C.clouds[i]?.goal, 1); const [a, b] = dreamBar(x, i); return a >= b || cloud(x, i) >= x.num(x.C.clouds[i]?.goal, 1); };
const dreamLive = (x, i) => {
  if (i === 7) { const f = flurbos(x), l = f.filter((v) => v.lv < 50).sort((a, b) => b.lv - a.lv), m = f.length - l.length; return l.length ? `${m} of 5 at 50. Next: ${l.slice(0, Math.max(1, 5 - m)).map((v) => `${v.n} ${v.lv}`).join(', ')}. ${x.fmt(x.num(x.o[73]))} flurbos held.` : ''; }
  if (i === 14 || i === 19) return 'Alone or in a party both count.';
  if (i === 23) return `${x.num(x.s.Gaming?.[4])} of 8 mutations open.`;
  if (i === 27) return `Short: ${TOTEM.slice(0, 6).map((t, k) => [t[0], waves(x, k)]).filter(([, v]) => v < 121).map(([n, v]) => `${n} ${v}`).join(', ') || 'none'}.`;
  const [a, b] = dreamBar(x, i);
  return b > 1 ? `Now ${x.fmt(Math.floor(a))} of ${x.fmt(b)}.` : '';
};
const EQ_ICON = ['ClassIcons55', 'Refinery1', 'WorshipSkull5', 'aUpgradesP1', 'EquipmentStatues1', 'WorshipSkull7', 'ClassIcons53', 'ClassIcons56', 'EquipmentStatues10', 'FoodG1', 'TalentPoint1', 'Trophy1', 'ClassIcons61'];
const EQ_WHAT = ['Open dream slots', 'New vial resource', 'Killroy choices', 'Invests spare liquid', 'Damage, its own multiplier', 'Worship tower damage per second', 'Lab range', 'Nugget size', 'Drop rate', 'Cheaper meals', 'All talent levels', 'Better ballot bonus', 'Research EXP'];
const UNLOCK = [0, 2, 5, 7, 10, 13, 17, 20, 23, 28, 31, 36];
// cap from dreams alone; Summoning wins and the Equinox Unending superbit can add more to upgrades 5 to 12
export const eqCap = (x, i) => { const c = (k) => (cloud(x, k) === -1 ? 1 : 0); return x.num(x.C.equinox[i]?.max) + (i === 3 ? 3 * c(6) + 4 * c(15) : i === 4 ? 5 * c(12) + 10 * (c(18) + c(34) + c(39)) : i === 5 ? 6 * c(32) : i === 8 ? 5 * c(21) + 10 * c(26) : i === 9 ? 4 * c(25) : i === 10 ? 4 * c(30) : i === 11 ? 15 * c(35) : 0); };

// ---- trapping
const TRAPLV = [0, 1, 5, 15, 20, 30, 40, 48, 55, 70, 85, 100];
const TRAPTYPE = ['Cardboard', 'Silkskin', 'Wooden', 'Natural', 'Steel', 'Meaty', 'Royal'];
const setOf = (x, c) => Math.min(11, parseInt(/^TrapBoxSet(\d+)$/.exec(String(x.s[`EquipOrder_${c.i}`]?.[1]?.[4] ?? ''))?.[1] ?? '0', 10));
export const traps = (x) => x.chars.flatMap((c) => x.list(x.s[`PldTraps_${c.i}`]).filter((t) => Array.isArray(t) && x.num(t[0], -1) >= 0 && typeof t[3] === 'string' && x.w.node('item:' + t[3])).map((t) => ({ c, map: x.num(t[0]), raw: t[3], qty: x.num(t[4]), type: x.num(t[5]), time: x.num(t[6]), left: x.num(t[6]) - x.num(t[2]) })));
const trapRows = (x) => {
  const t = traps(x), ash = bubble(x, 'Call Me Ash') > 0 ? 1 : 0;
  return x.chars.map((c) => { const set = setOf(x, c), l = c.lv(7), mine = t.filter((v) => v.c.i === c.i), wear = TRAPLV.filter((v, i) => i && l >= v).length, best = Math.min(7, Math.max(set, wear)); return { c, set, l, mine, got: Math.max(mine.length, Math.min(7, set) + ash), best, gain: Math.max(0, best - Math.min(7, set)) }; });
};

export default [
  {
    id: 'printer', name: '3D Printer', world: 3, icon: 'OakTree', tagline: 'Copies a sample of any resource every hour', ladder: 'sampling', books: ['sampling'],
    how: [
      { title: 'What a sample is', icon: 'TalentPoint1', text: 'The Printer Sampling star talent saves part of what the character gathers right now, up to 90%. So the loadout on the day decides the size, not the printer.' },
      { title: 'Sample in one sitting', icon: 'SilverPen', text: 'Several printer boosts grow each day without a new sample (Gold Relic, Compass, legend and event bonuses). One sample resets days of growth, so prepare everyone and sample together.' },
      { title: 'Skilling loadout', icon: 'ClassIcons42', text: 'Skilled Dimwit and Zerg Rushogen prayers, skill efficiency cards, large skilling bubbles, best tool, skill speed food and golden foods. The Royal Sampler only helps while the rate is under 90%.' },
      { title: 'Kill loadout', icon: 'WorshipSkull5', text: 'For spore caps and other drops: multikill card set and bubble, Balance of Pain and Zerg Rushogen, AFK gain gear. Pick the character that one-shots with the most kills per hour.' },
      { title: 'What to print', icon: 'Refinery1', text: 'First the refinery inputs nobody prints, then your stamp and vial costs, then the biggest samples (oak, copper) so the overflow becomes particles in the Atom Collider.' },
    ],
    summary(x) {
      if (!tower(x, 0)) return { headline: 'Locked', sub: 'Build the 3D Printer in Construction (W3)', locked: true };
      const m = [...missing(x, 'sampling')].sort((a, b) => b.cur / b.goal - a.cur / a.goal), t = SAMPLE.length;
      return { headline: m.length ? `${m.length} samples behind` : 'Samples on target', sub: m[0] ? `Closest: ${m[0].label.replace(' sample', '')} ${x.fmt(m[0].cur)} of ${x.fmt(m[0].goal)}` : 'All five sample targets met', cur: t - Math.min(t, m.length), goal: t };
    },
    build(x) {
      if (!tower(x, 0) && !x.list(x.s.Print).length) return { blocks: [] };
      const rows = printer(x), m = missing(x, 'sampling'), on = printed(x), used = uniq(refinery(x).filter((s) => s.open).flatMap((s) => s.need.map((n) => n.raw))).filter(printable);
      const best = (raw) => rows.flatMap((r) => r.stored.filter((v) => v.raw === raw).map((v) => ({ n: r.c.name, q: v.qty }))).sort((a, b) => b.q - a.q)[0];
      const need = SAMPLE.map(([label, raw, opt, sk, line]) => ({ label, raw, sk, line, rec: x.num(x.o[opt]), miss: m.find((r) => r.label === label + ' sample') }));
      const note = (t) => { const b = best(t.raw), lv = t.sk ? byLv(x, t.sk, 3) : ''; return `${b ? `Best stored: ${b.n}. ` : ''}${lv ? `Highest skill: ${lv}. ` : ''}Usual class: ${t.line}.`; };
      const rates = [['Salt Lick sample size', x.num(x.s.SaltLick?.[0]), 20, 'Refinery1'], ['Sample It bubble', bubble(x, 'Sample It'), 200, 'aUpgradesY1'], ['Amplestample Stamp', stamp(x, 'Amplestample Stamp'), 32, 'StampC1'], ['Stample Stamp', stamp(x, 'Stample Stamp'), 60, 'StampC1'], ['W3 printer merit', x.num(x.s.TaskZZ2?.[2]?.[4]), 10, 'TalentBook1'], ['The Royal Sampler prayer', x.num(x.s.PrayOwned?.[9]), 20, 'Soul3']];
      const FULL = 5e8, dry = used.filter((r) => !on[r] && x.own(r).chest < FULL).sort((a, b) => x.own(a).chest - x.own(b).chest);
      return { blocks: [
        { type: 'bars', title: 'Sample targets', note: 'Your record against the next rung', items: need.map((t) => ({ id: 'item:' + t.raw, label: t.label, cur: t.rec, goal: t.miss ? t.miss.goal : Math.max(1, t.rec), state: t.miss ? 'next' : 'done', note: note(t) })) },
        { type: 'tiles', title: 'Refinery inputs', note: 'Do it now = a salt eats it, nobody prints it and storage is under 500M. Top: sample size printing. Bottom: in storage.', size: 'm', items: used.map((raw) => ({ id: 'item:' + raw, top: on[raw] ? x.fmt(on[raw].qty) : 'none', bottom: x.fmt(x.own(raw).chest), state: on[raw] ? 'done' : x.own(raw).chest >= FULL ? 'open' : 'ready', note: on[raw] ? `Printed by ${pack(uniq(on[raw].who), 3)}` : x.own(raw).chest >= FULL ? 'Nobody prints it, but storage is deep' : 'Nobody prints it and storage is low' })) },
        { type: 'chars', title: 'Who prints what', note: 'Sample per slot before printer boosts', items: rows.map((r) => { const rest = r.stored.filter((v) => !r.on.some((o) => o.raw === v.raw)); return { i: r.c.i, text: r.on.length ? merge(r.on).map((v) => `${iname(x, v.raw)} ${x.fmt(v.qty)}${v.n > 1 ? ` in ${v.n} slots` : ''}`).join(', ') : 'Printing nothing', state: r.on.length ? 'open' : 'ready', id: r.on[0] ? 'item:' + r.on[0].raw : undefined, note: rest.length ? `Also stored: ${rest.map((v) => `${iname(x, v.raw)} ${x.fmt(v.qty)}`).join(', ')}` : r.stored.length ? '' : 'No sample stored yet' }; }) },
        { type: 'farm', title: 'Where to take the missing samples', note: 'Stand on the spot, wear the loadout, use the talent', items: [...need.filter((t) => t.miss).map((t) => ({ raw: t.raw, label: `${x.fmt(t.rec)} of ${x.fmt(t.miss.goal)}`, note: note(t) })), ...dry.slice(0, 4).map((raw) => ({ raw, label: 'Refinery input, not printed', note: 'Sample it with any character that has a free stored slot.' }))] },
        { type: 'stats', items: [
          { label: 'Largest sample', value: x.fmt(x.maxOf(rows.flatMap((r) => r.stored.map((v) => v.qty)))), icon: 'OakTree' }, { label: 'Slots printing', value: rows.reduce((a, r) => a + r.on.length, 0), sub: `${rows.filter((r) => !r.on.length).length} characters idle` },
          { label: 'Days since a sample', value: x.num(x.o[125]), sub: 'Boosts grow until you sample', tone: 'gold' }, { label: 'Printer building', value: `LV ${tower(x, 0)} of 11`, sub: 'One character slot each' }] },
        { type: 'bars', title: 'Sample rate sources', note: 'They only matter while the sampling character is under 90%', items: rates.map(([label, cur, goal, icon]) => ({ label, cur, goal, icon, state: cur >= goal ? 'done' : 'open' })) },
        { type: 'tips', items: [{ title: 'Royal Sampler', text: 'To take it off you must remove every sample on that character. Write the sizes down first.', tone: 'warn' }, ...(rows.some((r) => r.on.length < 2) ? [{ title: 'Second slot', text: `${pack(rows.filter((r) => r.on.length < 2).map((r) => r.c.name), 4)} print${rows.filter((r) => r.on.length < 2).length > 1 ? '' : 's'} in fewer than two slots. A gem shop purchase adds a second printing slot to each character.` }] : [])] },
      ] };
    },
    sources: ['https://gameslikefinder.com/article/idleon-3d-printer-guide/'],
  },
  {
    id: 'refinery', name: 'Refinery', world: 3, icon: 'Refinery3', tagline: 'Salts for buildings, Salt Lick and crafts', books: [],
    how: [
      { title: 'Cycles', icon: 'Refinery1', text: 'Redox, Explosive and Spontaneity run on Combustion (base 15 min). Dioxide, Purple and Nullo run on Synthesis (base 1 h). Crosslink and later run on Polymerize, a far longer cycle.' },
      { title: 'Ranks', icon: 'Refinery3', text: 'Each cycle fills the power meter. At the cap you rank up by hand. Output grows as rank^1.3 and most inputs as rank^1.5. A full meter stays full, so rank up soon.' },
      { title: 'Keep the chain fed', icon: 'Refinery5', text: 'Each salt eats the one before it. If it eats more per cycle than the one before makes, the chain runs dry. Keep the first salts at a higher rank than the later ones.' },
      { title: 'W3 merit', icon: 'TalentBook1', text: 'The refinery merit on the W3 task board makes one more salt type pay salt costs in step with its output (rank^1.3) instead of rank^1.5.' },
      { title: 'Speed', icon: 'aUpgradesO1', text: 'Salt Lick refinery speed, Red Malt vial, Pipe Gauge sigil, stamps, shiny pets, the Divine Knight family bonus and the Gilded Cyclical Tubing lab bonus (3x) all shorten cycles.' },
      { title: 'Polymer tab', icon: 'Refinery7', text: 'The Polymer Refinery square on the W7 research grid opens Polymerization. Its salts need W6 and W7 materials: lanterns, souls and Tuttle critters first.' },
    ],
    summary(x) {
      const l = refinery(x).filter((s) => s.open), up = l.filter((s) => s.up), off = l.filter((s) => !s.on), rank = x.sum(l.map((s) => s.rank)), low = l.filter((s) => s.cycles < 1);
      if (!l.length) return { headline: 'Locked', sub: 'Opens with Construction in World 3', locked: true };
      return { headline: up.length ? `${up.length} rank up${up.length > 1 ? 's' : ''} ready` : low.length ? `${low.length} salt${low.length > 1 ? 's lack' : ' lacks'} inputs` : off.length ? `${off.length} salts off` : `Total rank ${rank}`, sub: up.length ? pack(up.map((s) => s.name), 2) : low.length ? pack(low.map((s) => s.name), 2) : `Total rank ${rank}, ${l.length} salts open`, cur: l.length - low.length, goal: l.length };
    },
    build(x) {
      const all = refinery(x), l = all.filter((s) => s.open), on = printed(x), todo = [];
      if (!l.length) return { blocks: [] };
      for (const s of l) if (s.up) todo.push({ title: `Rank up ${s.name}`, text: `Power ${x.fmt(s.power)} of ${x.fmt(s.cap)}. Rank ${s.rank} to ${s.rank + 1}.`, state: 'ready', minutes: 1 });
      for (const s of l) if (!s.on) todo.push({ title: `Turn on ${s.name}`, text: 'Its switch is off in the refinery.', state: 'ready', minutes: 1 });
      const bal = l.filter((s) => s.i > 0 && s.i < 6).map((s) => { const p = all[s.i - 1], eat = s.need.find((n) => n.raw === p.raw)?.qty || 0, make = p.makes * (s.i === 3 ? 4 : 1); return { s, p, eat, make }; });
      // a salt short only of the salt before it is explained by the balance step below
      for (const s of l) { const b = s.need.filter((n) => n.have < n.qty); if (b.length && !b.every((n) => /^Refinery/.test(n.raw) && bal.some((q) => q.s.i === s.i && q.eat > q.make))) todo.push({ title: `${s.name} lacks inputs`, text: `A cycle needs ${b.map((n) => `${x.fmt(n.qty)} ${iname(x, n.raw)} (${x.fmt(n.have)} in storage)`).join(', ')}.`, state: 'next', items: b.map((n) => n.raw) }); }
      // highest rank whose salt cost still fits what the salt before makes in the same time (ITB refinery.ts solveMaxRank)
      const safe = (b) => { const q = SALTS[b.s.i][1].find(([m]) => m === b.p.raw)?.[1] || 1, e = b.s.i <= x.num(x.s.TaskZZ2?.[2]?.[6]) ? 1.3 : 1.5; let r = 0; while (r < 500 && Math.floor(Math.pow(r + 1, e)) * q <= b.make) r++; return r; };
      for (const b of bal) if (b.eat > b.make) todo.push({ title: `${b.s.name} eats more ${b.p.name} than you make`, text: `Eats ${x.fmt(b.eat)} a cycle, you make ${x.fmt(b.make)}. The chain holds up to rank ${safe(b)} of ${b.s.name} (now ${b.s.rank}): stop ranking it and rank ${b.p.name} (rank ${b.p.rank}) first. ${x.fmt(stock(x, b.p.raw))} in stock.`, state: 'next', items: [b.p.raw] });
      const mats = {};
      for (const s of l) for (const n of s.need) { const c = Math.floor(n.have / Math.max(1, n.qty)); if (!mats[n.raw] || c < mats[n.raw].c) mats[n.raw] = { raw: n.raw, c, qty: n.qty, s: s.name }; }
      const short = Object.values(mats).filter((v) => !/^Refinery/.test(v.raw)).sort((a, b) => a.c - b.c);
      return { blocks: [
        { type: 'steps', title: 'Do now', items: todo.length ? todo.slice(0, 8) : [{ title: 'Nothing is blocked', text: 'Every open salt runs, has inputs and is below its power cap.', state: 'done' }] },
        { type: 'recipes', title: 'Salts', note: 'Inputs for one cycle at your rank, against storage', items: all.map((s) => ({ id: 'item:' + s.raw, name: s.open ? `${s.name}, rank ${s.rank}` : s.name, state: !s.open ? 'locked' : s.up ? 'ready' : s.cycles < 1 ? 'next' : 'open', note: s.open ? `Makes ${x.fmt(s.makes)} a cycle. ${s.cycles < 1 ? 'Cannot run a cycle now.' : `Storage covers ${x.fmt(s.cycles)} cycles.`}${s.on ? '' : ' Switched off.'}` : s.i > 5 ? 'Opens through the Polymer Refinery research square (W7) and the salt before it.' : 'Opens by ranking the salt before it.', parts: s.need.map((n) => ({ id: 'item:' + n.raw, qty: n.qty, have: s.open ? n.have : undefined })) })) },
        { type: 'bars', title: 'Power to the next rank', items: l.map((s) => ({ id: 'item:' + s.raw, label: `${s.name} ${s.rank}`, cur: s.power, goal: s.cap, state: s.up ? 'ready' : 'open', note: s.up ? 'Rank up now' : `${x.fmt(Math.ceil((s.cap - s.power) / Math.max(1, s.makes)))} cycles left` })) },
        { type: 'farm', title: 'Inputs that run out first', note: 'Bar: stock for 100 cycles. Shows who holds it, where it drops and who prints it.', items: short.slice(0, 10).map((v) => ({ raw: v.raw, need: v.qty * 100, label: `${x.fmt(v.c)} cycles left`, note: `${x.fmt(v.qty)} a cycle for ${v.s}. ${on[v.raw] ? `Printed by ${pack(uniq(on[v.raw].who), 3)}.` : printable(v.raw) ? 'Nobody prints it: set a sample.' : /^Soul/.test(v.raw) ? 'From worship.' : /^Critter/.test(v.raw) ? 'From traps.' : 'From the forge.'}` })) },
        { type: 'table', title: 'Salt balance', note: 'Output against what the next salt eats, on the same cycle length', cols: ['Salt', { label: 'You make', num: true }, 'Eaten by', { label: 'Eats', num: true }, 'Verdict'], rows: bal.map((b) => [{ id: 'item:' + b.p.raw, name: b.p.name }, b.make, b.s.name, b.eat, { text: b.eat > b.make ? 'Short' : 'Fine', tone: b.eat > b.make ? 'warn' : 'good' }]) },
        { type: 'stats', items: [{ label: 'Total rank', value: x.sum(l.map((s) => s.rank)), sub: 'Equinox dreams count it' }, { label: 'Salts open', value: `${l.length} of ${all.length}` }, { label: 'Waiting in the refinery', value: x.fmt(x.sum(x.s.Refinery?.[2])), sub: 'Move it to storage' }, { label: 'Refinery cost merit', value: x.num(x.s.TaskZZ2?.[2]?.[6]), sub: 'W3 task board' }] },
      ] };
    },
    sources: ['https://www.digitaltq.com/wiki/idleon/construction-refinery-guide'],
  },
  {
    id: 'saltlick', name: 'Salt Lick', world: 3, icon: 'Refinery2', tagline: 'Permanent bonuses paid in refinery salts', ladder: 'saltlick', books: ['saltlick'],
    how: [
      { title: 'Where', icon: 'Refinery2', text: 'Construction in W3 town, Salt Lick building. Each building level opens one more upgrade, 11 in all.' },
      { title: 'What counts', icon: 'InvStorageF', text: 'Salts in your storage and the salts still waiting in the refinery both count as owned, so you can pay straight away.' },
      { title: 'Order', icon: 'Refinery5', text: 'Printer sample size, talent books and multikill first, then refinery speed, liquid rate and damage. Cooking Mastery EXP only helps once Cooking Mastery is open (Rift 61).' },
      { title: 'More salt', icon: 'Refinery1', text: 'If one salt holds you back, rank that salt and the ones before it in the refinery. Each level costs a fixed step more than the last, so the last levels are the bulk of the cost.' },
    ],
    summary(x) {
      if (!tower(x, 3)) return { headline: 'Locked', sub: 'Build the Salt Lick in Construction (W3)', locked: true };
      const full = x.C.saltLicks.slice(0, 11).filter((u, i) => x.num(x.s.SaltLick?.[i]) >= u.max).length, buy = x.C.saltLicks.slice(0, 11).filter((u, i) => i < tower(x, 3) && x.num(x.s.SaltLick?.[i]) < u.max && stock(x, 'Refinery' + (Math.floor(i / 2) + 1)) >= LICK[i][0] * Math.pow(LICK[i][1], x.num(x.s.SaltLick?.[i]))).length;
      return { headline: buy ? `${buy} upgrades affordable` : `${full} of 11 maxed`, sub: buy ? `${full} of 11 already maxed` : full >= 11 ? 'Everything bought' : 'Make more salt for the rest', cur: full, goal: 11 };
    },
    build(x) {
      const b = tower(x, 3), mis = missing(x, 'saltlick');
      if (!b) return { blocks: [] };
      const l = x.C.saltLicks.slice(0, 11).map((u, i) => {
        const lv = x.num(x.s.SaltLick?.[i]), raw = 'Refinery' + (Math.floor(i / 2) + 1), f = (k) => LICK[i][0] * Math.pow(LICK[i][1], k), have = stock(x, raw); let can = 0, t = 0;
        while (lv + can < u.max && t + f(lv + can) <= have) { t += f(lv + can); can++; }
        return { i, u, lv, raw, have, can: i < b ? can : 0, open: i < b, next: f(lv), all: total(lv, u.max, f), want: mis.find((m) => u.name.replace(/[{%]/g, '').slice(0, 46) === m.label) };
      });
      const todo = l.filter((v) => v.lv < v.u.max && v.open && (v.i !== 10 || rift(x) >= 60)).sort((p, q) => !!q.want - !!p.want || q.can - p.can);
      return { blocks: [
        { type: 'recipes', title: 'Buy next', note: 'Salt to finish each upgrade. The ladder target comes first.', items: todo.map((v) => ({ id: 'item:' + v.raw, name: `${LICK_NAME[v.i]} ${v.lv} of ${v.u.max}`, state: v.can ? 'ready' : v.want ? 'next' : 'open', note: `${v.can ? `You can buy ${v.can} level${v.can > 1 ? 's' : ''} now. ` : ''}Next level costs ${x.fmt(v.next)}.${v.want ? ` The ladder asks for ${v.want.goal}.` : ''}`, parts: [{ id: 'item:' + v.raw, qty: Math.ceil(v.all), have: v.have }] })) },
        { type: 'tiles', title: 'All upgrades', size: 'm', items: l.map((v) => ({ id: 'item:' + v.raw, name: LICK_NAME[v.i], cur: v.lv, goal: v.u.max, top: v.can ? `+${v.can}` : '', state: v.lv >= v.u.max ? 'done' : !v.open ? 'locked' : v.can ? 'ready' : 'open', note: `${clean(v.u.name)} Paid in ${iname(x, v.raw)}` })) },
        { type: 'farm', title: 'Salts you need', note: 'Made in the refinery, see the Refinery board for what holds it back', items: uniq(todo.map((v) => v.raw)).map((raw) => ({ raw, need: Math.ceil(todo.filter((v) => v.raw === raw).reduce((a, v) => a + v.all, 0)), note: `${x.fmt(stock(x, raw))} counting the refinery output.` })) },
      ] };
    },
    sources: ['https://idleon.wiki/wiki/Salt_Lick'],
  },
  {
    id: 'buildings', name: 'Construction buildings', world: 3, icon: 'SmithingHammerChisel', tagline: 'Utility buildings, wizard towers and shrine levels', books: ['tome:42'],
    how: [
      { title: 'Two costs', icon: 'Refinery1', text: 'First pay salts to allow a level, then put the building in a build slot. The slot fills with your cog board build rate. Cost Cruncher only cuts the salt part.' },
      { title: 'Trimmed slots', icon: 'SmithingHammerChisel', text: 'Trimmed slots build at least 3x faster. Nitrogen atom, Sapphire Rhinestone jewel, Gambit bonus, event shop, a legend talent and Minehead add them. The first slots are the trimmed ones.' },
      { title: 'Construct Mastery', icon: 'TalentBook1', text: 'After rift 40 the sum of all building levels pays: Drone cap +35 at 500, library cap +100 at 1000, shrine caps +100 at 1500, wizard caps +30 at 2500, plus refinery speed, damage and build speed.' },
      { title: 'Wizard tower caps', icon: 'WorshipSkull7', text: 'Base 50. Carbon atom adds 2 per level, Construct Mastery 30 and the Gambit cavern bonus 100. Tower levels are a main driver of worship waves.' },
      { title: 'Shrine building caps', icon: 'EquipmentStatues14', text: 'Base 100, +100 from Construct Mastery, +100 for the matching Coral Reef coral (W7), and the Menagerie Shrine max LV boost adds 10 per level.' },
      { title: 'Order now', icon: 'Refinery6', text: 'Take every building to its useful level, then whatever is quickest. The Tome counts every level the same, and Atom Collider levels cut atom costs up to LV 200.' },
    ],
    summary(x) {
      const sum = levelSum(x);
      if (!sum) return { headline: 'Locked', sub: 'Opens in World 3 town', locked: true };
      const l = buildings(x), used = l.filter((b) => b.slot >= 0).length, n = slots(x), room = l.filter((b) => b.lv < b.cap).length;
      return { headline: used < n ? `${n - used} build slots empty` : `${x.fmt(sum)} levels`, sub: `${Math.min(used, n)} of ${n} slots busy, ${room} buildings below cap`, cur: used, goal: n };
    },
    build(x) {
      if (!levelSum(x)) return { blocks: [] };
      const l = buildings(x), sum = levelSum(x), rate = cogStats(x).build, n = slots(x), busy = l.filter((b) => b.slot >= 0).sort((a, b) => a.slot - b.slot);
      const left = (b) => (rate > 0 ? hrs(Math.max(0, b.req - b.prog) / rate) : '');
      const idle = l.filter((b) => b.slot < 0 && b.lv < b.cap && b.lv > 0).map((b) => ({ ...b, want: b.lv < Math.min(b.cap, USEFUL[b.i] || (b.i > 17 ? 200 : 0)), t: rate > 0 ? Math.max(0, b.req - b.prog) / rate : 1e9 })).sort((a, b) => b.want - a.want || a.t - b.t);
      const tile = (b) => ({ id: b.id, icon: b.salt, name: b.name, cur: b.lv, goal: b.cap, top: b.slot >= 0 ? `slot ${b.slot + 1}` : '', state: b.lv >= b.cap ? 'done' : b.slot >= 0 ? 'next' : b.lv <= 0 ? 'locked' : b.lv < Math.min(b.cap, USEFUL[b.i] || 0) ? 'ready' : 'open', note: `${b.i < 9 ? WHAT[b.i] : b.i < 18 ? 'Worship tower' : 'Shrine leveling speed, +10% per LV'}. ${b.lv >= b.cap ? 'At its cap' : `Next level: ${x.fmt(saltCost(x, b.i, b.lv))} ${iname(x, b.salt)}${left(b) ? `, about ${left(b)} untrimmed` : ', a very long build'}`}` });
      const full = busy.filter((b) => b.prog >= b.req), slow = busy.filter((b) => rate > 0 && b.prog < b.req && (b.req - b.prog) / rate > 24 * 14), todo = [];
      // a full bar levels up once the salt for that level is paid (ITB construction.ts: nextLevel = Tower[27 + i] === level + 1)
      const owe = full.filter((b) => !b.paid), can = owe.filter((b) => stock(x, b.salt) >= saltCost(x, b.i, b.lv));
      if (owe.length) todo.push({ title: `Pay salt for ${owe.length} finished build${owe.length > 1 ? 's' : ''}`, text: `${pack(owe.map((b) => `${b.name} ${b.lv + 1}: ${x.fmt(saltCost(x, b.i, b.lv))} ${iname(x, b.salt)}`), 4)}. The bar is full and waits for this. ${can.length === owe.length ? 'You hold enough.' : `Short for ${pack(owe.filter((b) => !can.includes(b)).map((b) => b.name), 3)}: see the Refinery board.`}`, state: can.length ? 'ready' : 'next', minutes: 2, items: uniq(owe.map((b) => b.salt)) });
      if (full.length > owe.length) todo.push({ title: 'Open Construction to level up', text: `${pack(full.filter((b) => b.paid).map((b) => `${b.name} ${b.lv + 1}`), 4)}: salt paid and bar full. It should level by itself; check it in Construction.`, state: 'ready', minutes: 1 });
      if (busy.length < n) todo.push({ title: `Fill ${n - busy.length} empty build slot${n - busy.length === 1 ? '' : 's'}`, text: `Start with ${pack(idle.slice(0, n - busy.length).map((b) => b.name), 4) || 'any building below its cap'}.`, state: 'ready', minutes: 2 });
      slow.forEach((b) => todo.push({ title: `${b.name} ${b.lv + 1} is a slow build`, text: `About ${left(b)} untrimmed. Keep it only in a trimmed slot (the first slots); otherwise quick levels from the list below pay more Tome and mastery points.`, state: 'next' }));
      const quick = idle.filter((b) => b.t < 1);
      if (quick.length >= 3) { const need = {}; quick.forEach((b) => { if (!b.paid) need[b.salt] = (need[b.salt] || 0) + saltCost(x, b.i, b.lv); }); const lack = Object.entries(need).filter(([s, q]) => stock(x, s) < q * 5); todo.push({ title: `${quick.length} buildings build in under an hour`, text: `At your build rate salt is the limit, not time. Pay and rotate them through the slots each visit: ${pack(quick.map((b) => b.name), 4)}.${lack.length ? ` Thin salt: ${pack(lack.map(([s]) => iname(x, s)), 3)}.` : ''}`, state: 'open', items: Object.keys(need).slice(0, 4) }); }
      if (idle.some((b) => b.want)) todo.push({ title: 'Below useful level', text: `${pack(idle.filter((b) => b.want).map((b) => `${b.name} ${b.lv}`), 5)}. Useful level: towers 70, Kraken, Poisonic and Stormcaller 90, Voidinator 40, shrines 200.`, state: 'open' });
      return { blocks: [
        { type: 'steps', title: 'Do now', items: todo.length ? todo : [{ title: 'Every slot is busy', text: 'Nothing has a full bar and nothing is a very slow build.', state: 'done' }] },
        { type: 'bars', title: 'In the build slots', note: busy.length < n ? `${n - busy.length} slots are empty. Fill them from the list below.` : 'Times use your untrimmed build rate. Trimmed slots are at least 3x faster.', items: busy.map((b) => ({ id: b.id, icon: b.salt, label: `${b.name} ${b.lv + 1}`, cur: b.prog, goal: b.req, state: b.prog >= b.req ? 'ready' : 'next', note: `Slot ${b.slot + 1}${left(b) ? `, about ${left(b)} left untrimmed` : ''}` })) },
        { type: 'recipes', title: 'Put in next', note: 'Below useful level first, then the quickest to build', items: idle.slice(0, 8).map((b) => ({ id: b.id, icon: b.salt, name: `${b.name} ${b.lv + 1}`, state: b.want ? 'next' : 'open', note: `${left(b) ? `About ${left(b)} untrimmed. ` : 'A very long build. '}${b.paid ? 'Salt already paid.' : 'Pay the salt first.'}`, parts: b.paid ? [{ id: 'item:' + b.salt }] : [{ id: 'item:' + b.salt, qty: saltCost(x, b.i, b.lv), have: stock(x, b.salt) }] })) },
        { type: 'tiles', title: 'Utility', note: 'The picture is the salt it costs', size: 'm', items: l.slice(0, 9).map(tile) },
        { type: 'tiles', title: 'Wizard towers', note: 'Levels of the worship towers', size: 'm', items: l.slice(9, 18).map(tile) },
        { type: 'tiles', title: 'Shrine buildings', note: 'They speed up shrine leveling. Shrine levels are on the Shrines board.', size: 'm', items: l.slice(18).map(tile) },
        { type: 'track', title: 'Construct Mastery', note: rift(x) >= 40 ? 'Sum of all building levels' : 'Opens at rift 40', cur: sum, unit: 'building levels', marks: [{ at: 500, label: 'Trapper Drone +35' }, { at: 750, label: 'Damage from here' }, { at: 1000, label: 'Library +100' }, { at: 1250, label: 'Build speed from here' }, { at: 1500, label: 'Shrines +100' }, { at: 2500, label: 'Wizard towers +30' }] },
        { type: 'stats', items: [{ label: 'Build rate per hour', value: x.fmt(rate), sub: 'Cog board, untrimmed' }, { label: 'Build slots', value: `${Math.min(busy.length, n)} of ${n}`, sub: 'Gem shop and W3 merit add slots' }, { label: 'Carbon atom', value: x.num(x.s.Atoms?.[5]), sub: '+2 tower cap each', icon: 'Refinery3' }, { label: 'Gambit +100 towers', value: gambit9(x) ? 'Yes' : 'Not seen', sub: 'Gambit cavern, 226K points', tone: gambit9(x) ? 'good' : 'warn' }] },
      ] };
    },
    sources: ['https://gameslikefinder.com/article/idleon-construction-guide/'],
  },
  {
    id: 'cogs', name: 'Cog board', world: 3, icon: 'ClassIcons49', tagline: 'Build rate, flags and construction EXP', books: [],
    how: [
      { title: 'Who goes on the board', icon: 'ClassIcons49', text: 'The usual setup is the Squire line on the board and everyone else on the cog shelf making cogs. A character on the board gains Construction EXP, which then raises build rate.' },
      { title: 'Aim the cogs', icon: 'SmithingHammerChisel', text: 'Arrow cogs boost the squares they point at. Point the ones that give player construct EXP at your characters and fill the rest with the best plain cogs.' },
      { title: 'Premium shapes', icon: 'PremiumGem', text: 'Yang cogs boost the squares around them, so keep them by your characters. A finished 2x2 Excogia reaches the whole board and can sit anywhere.' },
      { title: 'Flags', icon: 'SilverPen', text: 'Flags open squares with your flaggy rate. Once all 96 board squares are open they fill the side slots for tiny cogs, each at least 4x dearer than the last.' },
      { title: 'Tiny cogs', icon: 'ClassIcons61', text: 'W7 research adds tiny cogs to the cog inventory at daily reset. They multiply total flaggy rate, build rate or construct EXP. Keep the highest tiers in the side slots.' },
      { title: 'Jewel cogs', icon: 'ClassIcons56', text: 'A Duper superbit in Gaming turns Ulti cogs into one Jewel Cog a day. The Cog Lover legend talent raises that. 48 Jewel Cogs are also an Equinox dream.' },
    ],
    summary(x) {
      const O = x.list(x.s.CogO);
      if (!O.length) return { headline: 'Locked', sub: 'Opens with Construction in World 3', locked: true };
      const open = x.list(x.s.FlagU).filter((v) => x.num(v) === -11).length;
      return { headline: open < 96 ? `${open} of 96 squares open` : `${open - 96} of 24 side slots open`, sub: `${O.slice(0, 96).filter((n) => /^Player_/.test(n)).length} characters on the board`, cur: open, goal: 120 };
    },
    build(x) {
      const O = x.list(x.s.CogO).map((n) => String(n ?? 'Blank')), M = x.s.CogM || {}, F = x.list(x.s.FlagU), P = x.list(x.s.FlagP).map((v) => x.num(v, -1));
      if (!O.length) return { blocks: [] };
      const st = cogStats(x), isOpen = (i) => x.num(F[i]) === -11;
      const cells = Array.from({ length: 96 }, (_, i) => {
        const n = O[i], c = M[i] || {}, p = who(x, n);
        if (!isOpen(i)) return { name: 'Locked square', text: P.includes(i) ? 'flag' : '', state: P.includes(i) ? 'next' : 'locked', note: P.includes(i) ? 'A flag is filling it' : 'Needs a flag' };
        if (!n || n === 'Blank') return { name: 'Empty square', text: '', state: 'ready', note: 'Place a cog' };
        if (/^Player_/.test(n)) return { name: p?.name || 'Character', icon: p ? 'ClassIcons' + x.num(x.s[`CharacterClass_${p.i}`]) : '', text: p ? '' : 'P', state: 'next', note: `${x.fmt(x.num(c.a))} build rate per hour` };
        const jewel = /^CogCry/.test(n), v = (k, t) => (x.num(c[k]) ? `+${x.fmt(x.num(c[k]))}${t}` : ''), b = [v('e', '% build rate'), v('f', '% player construct EXP'), v('g', '% flaggy rate'), v('d', '% construct EXP'), c.h ? '' : v('a', ' build rate')].filter(Boolean).join(', ');
        return { name: cogName(n, c.h), text: ARROW[c.h] || (jewel ? 'J' : (GRADE[n.slice(4, 6)] || 'A').slice(0, 2)), state: c.h || jewel ? 'done' : 'open', note: b };
      });
      const side = (from, flag, label) => Array.from({ length: 12 }, (_, k) => { const t = tiny(O[from + k]), op = isOpen(flag + k), f = P.includes(flag + k); return { icon: t ? ['SilverPen', 'SmithingHammerChisel', 'XP'][t.t] : '', name: t ? t.kind : `${label} ${k + 1}`, top: t ? `T${t.lv + 1}` : '', bottom: t ? `+${x.fmt(t.pct)}%` : op ? 'empty' : f ? 'flag' : 'locked', state: t ? 'done' : op ? 'ready' : f ? 'next' : 'locked', note: t ? `Tier ${t.lv + 1} tiny cog` : op ? 'Put a tiny cog here' : f ? 'A flag is filling it' : 'Needs a flag' }; });
      const placed = O.slice(228, 252).map(tiny).filter(Boolean), bag = O.slice(108, 228).map(tiny).filter(Boolean).sort((a, b) => b.lv - a.lv), free = Array.from({ length: 24 }, (_, k) => k).filter((k) => isOpen(96 + k) && !tiny(O[228 + k])).length;
      const swap = bag.filter((b) => placed.some((p) => p.t === b.t && p.lv < b.lv)), todo = [], label = (b) => `T${b.lv + 1} ${b.kind}`;
      if (free && bag.length) todo.push({ title: `Put ${Math.min(free, bag.length)} tiny cogs in free side slots`, text: `In your cog inventory: ${pack(bag.map(label), 4)}.`, state: 'ready', minutes: 2 });
      if (!free && swap.length) todo.push({ title: 'Swap in better tiny cogs', text: `${pack(uniq(swap.map(label)), 4)} beats one you use.`, state: 'ready', minutes: 2 });
      const empty = cells.filter((c) => c.state === 'ready').length;
      if (empty) todo.push({ title: `Fill ${empty} empty squares`, text: 'Any cog beats an empty square.', state: 'ready', minutes: 2 });
      const fl = uniq(P.filter((v) => v >= 0)), flags = fl.filter((i) => i >= 96 && i < 120 && !isOpen(i)).map((i) => ({ i, cur: Math.max(0, x.num(F[i])), goal: extraReq(i) })).sort((a, b) => b.cur / b.goal - a.cur / a.goal);
      if (!fl.length && x.list(F).length && Array.from({ length: 120 }, (_, i) => i).some((i) => !isOpen(i))) todo.push({ title: 'Place your flags', text: 'No flag is placed, so your flaggy rate does nothing.', state: 'ready', minutes: 1 });
      const stale = fl.filter((i) => isOpen(i));
      if (stale.length) todo.push({ title: `Move ${stale.length} flag${stale.length === 1 ? '' : 's'}`, text: `${stale.length === 1 ? 'It stands on a square that is' : 'They stand on squares that are'} already open.`, state: 'ready', minutes: 1 });
      const makers = [0, 1, 2, 3].map((m) => { const pr = x.num(x.s.Tower?.[62 + m]); let k = 0; while (k < 100 && pr >= [30, 200, 1500, 1e4][m] * Math.pow(2 + m, k)) k++; return { m, k, names: [0, 1, 2].map((j) => who(x, O[96 + 3 * m + j])?.name).filter(Boolean) }; });
      const ready = makers.filter((m) => m.k > 0);
      if (ready.length) todo.push({ title: 'Claim cogs from the makers', text: `${ready.map((m) => `${m.k} ${TIER[m.m]}`).join(', ')} waiting. Keep the ones that beat your board.`, state: 'open', minutes: 5 });
      const jew = O.slice(0, 96).filter((n) => /^CogCry/.test(n)).length, ulti = O.slice(0, 96).filter((n) => /^Cog3B0/.test(n)).length;
      return { blocks: [
        { type: 'steps', title: 'Do now', items: todo.length ? todo : [{ title: 'Board is in order', text: 'All open squares hold a cog and your best tiny cogs are placed.', state: 'done' }] },
        { type: 'bars', title: 'Flags', note: 'What your flags are filling now', items: flags.map((f) => ({ icon: 'SilverPen', label: `${f.i < 108 ? 'Left' : 'Right'} side slot ${((f.i - 96) % 12) + 1}`, cur: f.cur, goal: f.goal, state: 'next' })) },
        { type: 'grid', title: 'Your board', note: 'Arrows boost the squares they point at. Faces are your characters. Do and Tr are plain Double and Trips cogs.', cols: 12, cells },
        { type: 'tiles', title: 'Left side slots', size: 's', items: side(228, 96, 'Left') }, { type: 'tiles', title: 'Right side slots', size: 's', items: side(240, 108, 'Right') },
        { type: 'chars', title: 'Where everyone is', items: x.chars.map((c) => { const at = O.indexOf('Player_' + c.name), bd = at >= 0 && at < 96, mk = at >= 96 && at < 108; return { i: c.i, text: bd ? `On the board, row ${Math.floor(at / 12) + 1}, column ${(at % 12) + 1}` : mk ? `Making ${TIER[Math.floor((at - 96) / 3)]} cogs` : at >= 0 ? 'In the cog inventory, doing nothing' : 'Not found, see the cog board in game', state: bd ? 'next' : at >= 108 ? 'ready' : 'open', note: `Construction ${c.lv(8)}` }; }) },
        { type: 'stats', items: [{ label: 'Build rate per hour', value: x.fmt(st.build) }, { label: 'Flaggy rate per hour', value: x.fmt(st.flag), sub: 'Before speed to flags' }, { label: 'Jewel cogs placed', value: `${jew} of 48`, sub: openDreams(x).includes(40) ? 'Equinox dream' : cloud(x, 40) === -1 ? 'Equinox dream, done' : 'later Equinox dream' }, { label: 'Ulti Double cogs', value: ulti }, ...ready.slice(0, 2).map((m) => ({ label: `${TIER[m.m]} cogs to claim`, value: m.k, sub: cap(m.names.join(', '), 40) }))] },
      ] };
    },
    sources: ['https://gameslikefinder.com/article/idleon-construction-guide/'],
  },
  {
    id: 'shrines', name: 'Shrines', world: 3, icon: 'EquipmentStatues14', tagline: 'Map bonuses that level from AFK time', books: [],
    how: [
      { title: 'Leveling', icon: 'DoubleAFKtix', text: 'A shrine gains hours when a character claims AFK time on its map. Every character there adds its own hours, so a crowd on one map levels it fastest.' },
      { title: 'Reach', icon: 'EquipmentStatues14', text: 'The Moai Head artifact (Sailing) gives the bonuses on every map. Shrine World Tour (Lab) lets the whole world level a shrine. The Shrine World Order Bill legend talent does it from anywhere.' },
      { title: 'Crystal Shrine', icon: 'Timecandy5', text: 'It speeds up the leveling a character gives while its bonus reaches that character: on its map, or everywhere with Moai Head.' },
      { title: 'Moving', icon: 'SmithingHammerChisel', text: 'Moving a shrine drops the progress to its next level unless you own Shrine Collective Bargaining Agreement in the Jade Emporium (W6).' },
      { title: 'Speed', icon: 'Refinery3', text: 'Shrine building level (+10% each), Shrine Speed superbit, Golden Cheese, the Construction Container post office box, Construction skill mastery and the ballot vote all speed it up.' },
    ],
    summary(x) {
      const l = shrines(x).filter((s) => s.lv > 0);
      if (!l.length) return { headline: 'Locked', sub: 'Build a shrine in Construction (W3)', locked: true };
      const c = [...l].sort((a, b) => b.prog / b.req - a.prog / a.req)[0];
      return { headline: `${x.sum(l.map((s) => s.lv))} shrine levels`, sub: `${c.name} next, ${pct(c.prog, c.req)}% to LV ${c.lv + 1}`, cur: pct(c.prog, c.req), goal: 100 };
    },
    build(x) {
      const l = shrines(x), bill = legend(x, 38) > 0, moai = x.num(x.s.Sailing?.[3]?.[0]) > 0, built = l.filter((s) => s.lv > 0), maps = uniq(built.filter((s) => s.placed).map((s) => s.map)), crystal = l[2], todo = [];
      if (!built.length) return { blocks: [] };
      const on = (s) => x.chars.filter((c) => mapOf(x, c) === s.map).length;
      built.filter((s) => !s.placed).forEach((s) => todo.push({ title: `Place ${s.name}`, text: 'It is built but not on a map. Use the shrine item from Construction on a map.', state: 'ready' }));
      if (!bill) built.filter((s) => s.placed && !on(s)).slice(0, 3).forEach((s) => todo.push({ title: `Send someone to the ${s.name}`, text: `No character is on ${mname(x, s.map)}. Send one, or check that Shrine World Tour is on in the Lab (then the same world is enough).`, state: 'ready' }));
      if (!moai) todo.push({ title: 'Get the Moai Head artifact', text: 'Sailing (W5). Until then a shrine only helps characters on its map or tour world.', state: 'next' });
      if (!bill) todo.push({ title: 'Shrine World Order Bill legend talent', text: 'W7 Legend Talents: level every shrine from any map.', state: 'open' });
      if (!superbit(x, 8)) todo.push({ title: 'Shrine Speed superbit', text: 'Gaming (W5): +50% leveling.', state: 'open' });
      if (crystal.placed && !moai) { const off = built.filter((s) => s.placed && s.map !== crystal.map); if (off.length) todo.push({ title: 'Shrines away from the Crystal Shrine', text: `${pack(off.map((s) => s.name), 4)}. It stands on ${mname(x, crystal.map)}.`, state: 'open' }); }
      const low = built.filter((s) => s.tower < buildCap(x, 18 + s.k)).sort((a, b) => a.tower - b.tower).slice(0, 3);
      if (low.length) todo.push({ title: 'Raise the lowest shrine buildings', text: `${low.map((s) => `${s.name} ${s.tower} of ${buildCap(x, 18 + s.k)}`).join(', ')}. +10% leveling speed per level.`, state: 'next' });
      return { blocks: [
        { type: 'steps', title: 'Speed them up', items: todo },
        { type: 'bars', title: 'Hours to the next level', note: bill ? 'Every character levels every shrine from anywhere (legend talent owned)' : 'Only characters near the shrine add hours', items: [...built].sort((a, b) => b.prog / b.req - a.prog / a.req).map((s) => ({ icon: s.icon, label: `${s.name} ${s.lv}`, cur: s.prog, goal: s.req, state: 'open', note: `+${x.fmt(s.bonus)}% ${s.eff}, then +${x.fmt(s.next)}%` })) },
        { type: 'tiles', title: 'All shrines', note: 'Bonus before shrine cards', size: 'm', items: l.map((s) => ({ id: 'building:' + s.name.replace(/ /g, '_'), icon: s.icon, name: s.name, top: s.lv ? `LV ${s.lv}` : '', bottom: s.lv ? `+${x.fmt(s.bonus)}%` : 'not built', state: !s.lv ? 'locked' : s.placed ? 'open' : 'ready', note: `${s.eff}. Building LV ${s.tower}` })) },
        { type: 'places', title: 'Where they stand', items: maps.map((m) => ({ map: m, icon: 'EquipmentStatues14', name: `${built.filter((s) => s.placed && s.map === m).length} shrines`, state: 'open', req: `${x.chars.filter((c) => mapOf(x, c) === m).length} characters here`, note: pack(built.filter((s) => s.placed && s.map === m).map((s) => s.name.replace(' Shrine', '')), 9) })) },
        { type: 'stats', items: [{ label: 'Moai Head', value: moai ? 'Owned' : 'Missing', sub: 'Bonuses on every map', tone: moai ? 'good' : 'warn' }, { label: 'World Order Bill', value: bill ? 'Owned' : 'Missing', sub: 'Level from any map', tone: bill ? 'good' : 'warn' }, { label: 'Shrine Speed superbit', value: superbit(x, 8) ? 'Owned' : 'Missing', sub: '+50% leveling', tone: superbit(x, 8) ? 'good' : 'warn' }] },
      ] };
    },
    sources: ['https://gameslikefinder.com/article/idleon-construction-guide/'],
  },
  {
    id: 'deathnote', name: 'Death Note', world: 3, icon: 'WorshipSkull5', tagline: 'Kill counts raise multikill in each world', ladder: 'deathnote', books: ['deathnote'],
    how: [
      { title: 'What it pays', icon: 'WorshipSkull5', text: 'Each mob earns skull points from the total kills of all characters. The points of a world add up into multikill for that world, so drops, coins and EXP all rise there.' },
      { title: 'Skull steps', icon: 'WorshipSkull7', text: '25K, 100K, 250K, 500K and 1M kills, 5M (Dementia, 7 points), 100M (Lava, 10) and 1B (Eclipse, 20). Eclipse opens with rift bonus 20 and each W1 to W6 Eclipse adds 5% damage.' },
      { title: 'Fastest way', icon: 'DoubleAFKtix', text: 'One character per map overnight, best multikill first on the mobs furthest from the goal. Kills grow with multikill and respawn, so a character that one-shots by far gets the most.' },
      { title: 'Kill loadout', icon: 'Soul4', text: 'Fibers of Absence adds Death Note kills, Zerg Rushogen AFK gains, Balance of Pain multikill. Their curses cut damage, accuracy or carry: drop one if you stop one-shotting.' },
      { title: 'Order', icon: 'WorshipSkull6', text: 'Close the mobs your ladder waits for, then bring every W1 to W6 mob to 100M, then push 1B from World 1 up. Later worlds come along with normal AFK play.' },
      { title: 'Mini bosses', icon: 'WorshipSkull9', text: 'Mini bosses have their own steps: 100, 250, 1K, 5K, 25K, 100K and 1M kills. The count grows with normal mini boss runs.' },
    ],
    summary(x) {
      if (!tower(x, 2)) return { headline: 'Locked', sub: 'Build the Death Note in Construction (W3)', locked: true };
      const all = kills(x), b = blockers(x, all), lava = all.filter((k) => k.kills >= 1e8).length;
      return { headline: b.length ? `${b.length} mob${b.length === 1 ? ' blocks' : 's block'} the rung` : `${lava} mobs at 100M`, sub: b[0] ? `Closest: ${b[0].name}, ${x.fmt(b[0].kills)} of ${x.fmt(b[0].goal)}` : `${all.filter((k) => k.kills > 1e9).length} Eclipse skulls`, cur: lava, goal: all.length };
    },
    build(x) {
      if (!tower(x, 2)) return { blocks: [] };
      const all = kills(x), b = blockers(x, all), T = ranks(x), bl = new Map(b.map((k) => [k.raw, k.goal]));
      const tile = (k) => { const s = skull(k.kills, T), t = targeting(x, k.raw), n = s.next; return { id: 'monster:' + k.raw, name: k.name, top: s.now ? s.now[1] : 'none', bottom: x.fmt(k.kills), cur: k.kills, goal: n ? n[0] : Math.max(1, k.kills), state: !n ? 'done' : bl.has(k.raw) ? 'next' : k.kills <= 0 ? 'locked' : 'open', note: `${mname(x, k.map)}. ${n ? `${x.fmt(n[0] - k.kills)} kills to ${n[1]}` : 'Top skull'}. ${t.length ? `Parked: ${t.map((c) => c.name).join(', ')}` : 'Nobody parked'}` }; };
      const near = all.filter((k) => k.kills > 0 && !bl.has(k.raw)).map((k) => ({ ...k, n: skull(k.kills, T).next })).filter((k) => k.n && k.n[0] >= 1e8 && (k.n[0] < 1e9 || k.w < 6)).sort((p, q) => q.kills / q.n[0] - p.kills / p.n[0]);
      const place = (k, goal, state) => { const t = targeting(x, k.raw); return { map: k.map, id: 'monster:' + k.raw, name: k.name, state, req: `${x.fmt(k.kills)} of ${x.fmt(goal)}`, note: `${x.fmt(goal - k.kills)} to go. ${t.length ? `${t.map((c) => c.name).join(', ')} farming it` : 'Nobody parked'}` }; };
      const mini = x.list(x.s.Ninja?.[105]), done = all.filter((k) => k.kills > 1e9).length;
      const parked = x.chars.map((c) => { const k = all.find((m) => m.raw === x.s[`AFKtarget_${c.i}`]), s = k && skull(k.kills, T), t = x.s[`AFKtarget_${c.i}`]; return { i: c.i, id: k ? 'monster:' + k.raw : undefined, text: k ? `${k.name}, ${x.fmt(k.kills)} kills` : `${x.C.mobNames[t] || 'No AFK target'}, not in the Death Note`, note: k ? (s.next ? `${x.fmt(s.next[0] - k.kills)} to ${s.next[1]}` : 'Top skull already, free to move') : 'Free for a Death Note night', state: k && bl.has(k.raw) ? 'next' : k && s.next ? 'open' : 'ready' }; });
      const want = (b.length ? b : near.map((k) => ({ ...k, goal: k.n[0] }))).filter((k) => !targeting(x, k.raw).length), free = parked.filter((p) => p.state === 'ready');
      const moves = free.slice(0, want.length).map((p, k) => ({ i: p.i, id: 'monster:' + want[k].raw, text: `Move to ${want[k].name}, ${mname(x, want[k].map)}`, note: `${x.fmt(want[k].goal - want[k].kills)} kills to the next skull. Now on: ${p.text}. Only if it one-shots there.`, state: 'ready' }));
      const sk = skulls(x);
      return { blocks: [
        ...(sk ? [{ type: 'bars', title: `Celestial Skull ${sk.n + 1}: ${sk.mob.name || x.C.mobNames[sk.mob.raw] || ''}`, note: `${sk.mapName}. One monster at a time: finish all five, then claim it in the Rift.`, items: sk.tasks.map((t) => ({ id: 'monster:' + sk.mob.raw, label: t.what, cur: t.goal ? Math.min(t.cur, t.goal) : t.done ? 1 : 0, goal: t.goal || 1, note: t.how, state: t.done ? 'done' : 'next' })) }] : []),
        { type: 'places', title: b.length ? 'Park characters here' : 'Closest next skulls', note: b.length ? 'Your ladder waits for these mobs. Closest first in each world.' : 'No mob blocks your ladder. These give the next points.', items: b.length ? b.slice(0, 12).map((k) => place(k, k.goal, 'next')) : near.slice(0, 9).map((k) => place(k, k.n[0], 'open')) },
        { type: 'chars', title: 'Suggested moves', note: 'Characters whose AFK spot no longer earns skulls, matched to the mobs above', items: moves },
        { type: 'chars', title: 'Who is parked where', items: parked },
        ...(b.length ? [{ type: 'bars', title: 'Closest other skulls', items: near.slice(0, 8).map((k) => ({ id: 'monster:' + k.raw, label: `${k.name} (W${k.w + 1})`, cur: k.kills, goal: k.n[0], note: `${k.n[1]} skull, ${mname(x, k.map)}`, state: 'open' })) }] : []),
        { type: 'stats', items: [{ label: 'Eclipse skulls', value: done, sub: rift(x) >= 20 ? 'More than 1B kills' : 'Open at rift 20', tone: 'gold' }, { label: 'At 100M or more', value: `${all.filter((k) => k.kills >= 1e8).length} of ${all.length}` }, { label: 'Death Note building', value: `LV ${tower(x, 2)} of 51`, sub: 'Base multikill everywhere' }, { label: 'Total kills', value: x.fmt(x.sum(all.map((k) => k.kills))) }] },
        ...uniq(all.map((k) => k.w)).sort((p, q) => p - q).map((w) => { const l = all.filter((k) => k.w === w); return { type: 'tiles', title: `World ${w + 1}`, note: `${l.filter((k) => k.kills >= 1e8).length} of ${l.length} at 100M, ${l.filter((k) => k.kills > 1e9).length} Eclipse. Lowest ${x.fmt(Math.min(...l.map((k) => k.kills)))}.`, size: 'm', items: l.map(tile) }; }),
        { type: 'tiles', title: 'Mini bosses', note: 'Steps are lower here: 100 kills to 1M', size: 'm', items: BOSSES.map((raw, i) => { const k = x.num(mini[i]), s = skull(k, MINI); return { id: 'monster:' + raw, name: x.w.node('monster:' + raw)?.n || raw, top: s.now ? s.now[1] : 'none', bottom: x.fmt(k), cur: k, goal: s.next ? s.next[0] : Math.max(1, k), state: !s.next ? 'done' : k ? 'open' : 'locked', note: s.next ? `${x.fmt(s.next[0] - k)} kills to ${s.next[1]}` : 'Top skull' }; }) },
      ] };
    },
    sources: ['https://idleon.wiki/wiki/Death_Note'],
  },
  {
    id: 'atoms', name: 'Atom Collider', world: 3, icon: 'Refinery6', tagline: 'Turns storage overflow into particles', ladder: 'atoms', books: ['atoms'],
    how: [
      { title: 'Particles', icon: 'OakTree', text: 'With the collider on, printed resources past the storage limit you set turn into particles, 1 per 10M. Big oak and copper prints make the most.' },
      { title: 'Keep it safe', icon: 'InvStorageF', text: 'Set the limit to 1050M and turn the switch on only while you collect. A low limit eats material you still need for stamps and vials.' },
      { title: 'Helium first', icon: 'TalentPoint1', text: 'Helium adds free powers of 10 to every talent that scales with resources owned. Each level costs ten times the last, so save up instead of spreading.' },
      { title: 'Hydrogen', icon: 'StampA1', text: 'Its stamp discount grows each login day up to 90% and drops to 0 on any max level upgrade. Wait for it, then raise your most expensive stamp, not a cheap one.' },
      { title: 'Cheaper atoms', icon: 'EquipmentStatues1', text: 'All discounts add into one divisor: W5 merit (7% each), Neon, Atom Split bubble, Atomic Stamp, Atom Redux superbit, Compass, Grimoire, Bubba and Atom Collider building levels.' },
      { title: 'Levels and new atoms', icon: 'ClassIcons61', text: 'Max LV is 20 plus Isotope Discovery (+10), Atomic Potential on the Compass, an event shop buy (+20) and a Menagerie boost. 11 atoms start open. Two Compass upgrades and four W7 systems each open one more.' },
    ],
    summary(x) {
      if (!tower(x, 8)) return { headline: 'Locked', sub: 'Build the Atom Collider in Construction (W3)', locked: true };
      const m = missing(x, 'atoms')[0], p = x.num(x.s.Divinity?.[39]), cut = x.sum(atomCut(x).map((c) => c[1])), i = m ? x.C.atoms.findIndex((a) => a.name.startsWith(m.label)) : -1, cost = i >= 0 && i < 17 ? atomCost(i, x.num(x.s.Atoms?.[i]), cut) : 0;
      return { headline: m ? `${m.label} ${m.cur} of ${m.goal}` : `${x.sum(x.s.Atoms)} atom levels`, sub: cost ? `${x.fmt(p)} of at most ${x.fmt(cost)} particles` : `${x.fmt(p)} particles held`, cur: cost ? Math.min(p, cost) : undefined, goal: cost || undefined };
    },
    build(x) {
      if (!tower(x, 8)) return { blocks: [] };
      const cuts = atomCut(x), cut = x.sum(cuts.map((c) => c[1])), p = x.num(x.s.Divinity?.[39]), un = atomUnlocks(x), known = 11 + un.filter((u) => u[2]).length;
      const found = 20 + (superbit(x, 23) ? 10 : 0) + x.num(x.s.Compass?.[0]?.[53]) + (String(x.o[311] ?? '').includes('B') ? 20 : 0) + x.num(x.s.Menagerie?.[3]?.[17]), top = Math.max(found, x.maxOf(x.list(x.s.Atoms).slice(0, 17)));
      const ms = missing(x, 'atoms');
      const l = x.C.atoms.slice(0, 17).map((a, i) => { const lv = x.num(x.s.Atoms?.[i]), cost = atomCost(i, lv, cut); return { i, n: a.name.split(' - ')[0], lv, cost, open: i < known || lv > 0, max: lv >= top, want: ms.find((m) => a.name.startsWith(m.label)) }; });
      const tile = (v) => ({ id: 'atom:Atom' + v.i, icon: ATOM[v.i][4], name: v.n, cur: v.lv, goal: top, top: v.open ? `LV ${v.lv}` : '', bottom: !v.open ? 'locked' : v.max ? 'max' : x.fmt(v.cost), state: !v.open ? 'locked' : v.max ? 'done' : v.want ? 'next' : p >= v.cost ? 'ready' : 'open', note: `${ATOM[v.i][3]}. ${!v.open ? 'Not open yet, see new atoms below' : v.max ? 'At the cap' : `Next level costs at most ${x.fmt(v.cost)}`}` });
      const nx = l.filter((v) => v.want && v.open && !v.max), buy = l.filter((v) => v.open && !v.max && p >= v.cost && !v.want).sort((a, b) => a.cost - b.cost), cheap = pack(buy.slice(0, 5).map((v) => `${v.n} ${x.fmt(v.cost)}`), 5);
      const on = x.o[132] === true || x.num(x.o[132]) === 1, lim = ['15M', '25M', '100M', '250M', '1050M'][Math.max(0, Math.min(4, Math.floor(x.num(x.o[133]))))], feed = Object.entries(printed(x)).sort((a, b) => b[1].qty - a[1].qty).slice(0, 8);
      const steps = [...nx.map((v) => ({ title: p >= v.cost ? `Buy ${v.n} ${v.lv + 1}` : `Save for ${v.n} ${v.lv + 1}`, text: `Costs at most ${x.fmt(v.cost)} particles, you hold ${x.fmt(p)}. ${ATOM[v.i][3]}.`, state: p >= v.cost ? 'ready' : 'next' })), ...(on ? [{ title: 'The collider switch is on', text: `Limit ${lim}. Turn it off when you are done collecting.`, state: 'open' }] : []), ...(x.o[133] !== undefined && x.num(x.o[133]) < 4 ? [{ title: 'Raise the storage limit to 1050M', text: `It is ${lim} now.`, state: 'ready' }] : []),
        ...(buy.length ? [{ title: nx.length ? 'Cheap levels you could take' : 'Buy what is affordable', text: `${cheap}.${nx.length ? ' Only if it does not delay the target.' : ''}`, state: nx.length ? 'open' : 'ready' }] : []),
        ...(known < 17 ? [{ title: `Open atom ${known + 1}: ${x.C.atoms[known]?.name?.split(' - ')[0] || 'next atom'}`, text: `Any one source below opens it. ${pack(un.filter((u) => !u[2]).map((u) => `${u[0]} in ${u[1]} (${u[3]})`), 3)}.`, state: 'open' }] : [])];
      return { blocks: [
        { type: 'steps', title: 'Next', items: steps },
        { type: 'tiles', title: 'Atoms', note: `Prices are upper limits with the ${x.fmt(cut)}% discount read from the save. The collider shows the exact price.`, size: 'l', items: l.map(tile) },
        { type: 'tiles', title: 'Biggest prints', note: 'Their overflow becomes particles. Top: sample. Bottom: in storage.', size: 'm', items: feed.map(([raw, v]) => ({ id: 'item:' + raw, top: x.fmt(v.qty), bottom: x.fmt(x.own(raw).chest), state: 'open', note: `Printed by ${pack(uniq(v.who), 3)}` })) },
        { type: 'table', title: 'New atoms', note: `11 atoms are open from the start. Each source, in any order, opens the next locked atom. ${un.filter((u) => u[2]).length} of ${un.length} done.`, cols: ['Do this', 'Where', 'Now', 'State'], rows: un.map((u) => [u[0], u[1], u[3], { text: u[2] ? 'Done' : 'Not yet', tone: u[2] ? 'good' : 'warn' }]) },
        { type: 'table', title: 'Discounts', note: 'Added together. A palette colour, Bubba and an exalted stamp can lower it a bit more.', cols: ['Source', { label: 'Now', num: true }, 'To raise it'], rows: [['Neon atom', { text: `${cuts[0][1]}%` }, 'Buy Neon'], ['Atom Redux', { text: `${cuts[1][1]}%` }, 'Gaming superbit (W5)'], ['Atom Collider building', { text: `${x.fmt(cuts[2][1])}%` }, 'Construction, up to LV 200'], ['W5 merit', { text: `${cuts[3][1]}%` }, 'W5 task board'], ['Atomic Cost Crash', { text: `${cuts[4][1]}%` }, 'Compass (Wind Walker)'], ['Atom Split bubble', { text: `${cuts[5][1]}%` }, `Alchemy, LV ${bubble(x, 'Atom Split')}`], ['Atomic Stamp', { text: `${cuts[6][1]}%` }, `Stamps, LV ${stamp(x, 'Atomic Stamp')}`], ['Death of the Atom Price', { text: `${cuts[7][1]}%` }, 'Grimoire (Death Bringer)']] },
        { type: 'stats', items: [{ label: 'Particles', value: x.fmt(p), tone: 'gold' }, { label: 'Atoms open', value: `${l.filter((v) => v.open).length} of 17` }, { label: 'Max level', value: top, sub: 'Base 20 plus bonuses found' }, { label: 'Hydrogen discount', value: `${Math.min(90, x.num(x.s.Atoms?.[0]) * x.num(x.o[134]))}%`, sub: 'On the next stamp max LV' }] },
      ] };
    },
    sources: ['https://idleon.wiki/wiki/Atom_Collider'],
  },
  {
    id: 'prayers', name: 'Prayers', world: 3, icon: 'Soul3', tagline: 'Upside with a curse, bought with souls', ladder: 'prayers', books: ['prayers'],
    how: [
      { title: 'Unlock', icon: 'WorshipSkull5', text: 'Each prayer opens when you reach a wave on its totem in Worship. The tiles show the totem and wave. Levels are then bought with souls.' },
      { title: 'No prayers worn', icon: 'ClassIcons56', text: 'With No more Praying or Prayers Begone (Gaming superbits) a character with an empty bar gets a fifth of every levelled prayer, no curses. Each of those two and Prayers Aint Meta adds another fifth.' },
      { title: 'Wear by job', icon: 'DoubleAFKtix', text: 'Kills: Zerg Rushogen, Balance of Pain, Beefy For Real. Drops: Midas Minded. Skilling: Skilled Dimwit and Zerg Rushogen. Shiny critters: Shiny Snitch when you collect the traps.' },
      { title: 'Curses that bite', icon: 'WorshipSkull9', text: 'Unending Energy caps AFK at 10 hours. Midas Minded and Jawbreaker raise monster HP. The Royal Sampler cuts EXP and only comes off if you remove the samples of that character.' },
      { title: 'Level order', icon: 'Soul1', text: 'Raise the ones you wear, then the ones a superbit pays for free. Past level 5 each level multiplies the price by about 1.12, The Royal Sampler by 1.3.' },
    ],
    summary(x) {
      const l = prayers(x), open = l.filter((p) => p.lv > 0), done = l.filter((p) => p.lv >= p.max).length;
      if (!open.length) return { headline: 'Locked', sub: 'Reach wave 10 on Goblin Gorefest in Worship', locked: true };
      const buy = open.filter((p) => p.lv < p.max && p.have >= p.cost), lock = l.filter((p) => !p.lv);
      return { headline: buy.length ? `${buy.length} levels affordable` : `${done} of ${l.length} maxed`, sub: lock[0] ? `${lock[0].name}: ${lock[0].zone} wave ${lock[0].wave}` : `${bare(x).length} character${bare(x).length === 1 ? '' : 's'} wear none`, cur: done, goal: l.length };
    },
    build(x) {
      if (!(x.sum(x.s.PrayOwned) > 0)) return { blocks: [] };
      // ITB prayers.ts: an empty bar pays only with No more Praying (9) or Prayers Begone (39); each of the three adds a fifth
      const l = prayers(x), nsup = [9, 39, 53].filter((i) => superbit(x, i)).length, sup = superbit(x, 9) || superbit(x, 39) ? nsup : 0;
      const zone = (p) => TOTEM.findIndex((t) => t[0] === p.zone), st = (p) => (p.lv >= p.max ? 'done' : !p.lv ? (zone(p) >= 0 && waves(x, zone(p)) >= p.wave ? 'ready' : 'locked') : p.have >= p.cost ? 'ready' : 'open');
      const lock = l.filter((p) => !p.lv), up = l.filter((p) => p.lv > 0 && p.lv < p.max).sort((a, b) => (b.have >= b.cost) - (a.have >= a.cost));
      return { blocks: [
        { type: 'places', title: 'Unlock these', note: 'Reach the wave on that totem', items: lock.filter((p) => zone(p) >= 0 && p.wave < 999).map((p) => { const t = zone(p), got = waves(x, t) >= p.wave; return { map: TOTEM[t][1], id: 'prayer:Prayer' + p.i, icon: p.soul, name: p.name, state: got ? 'ready' : 'next', req: `${p.zone}: wave ${p.wave}, your best ${waves(x, t)}`, note: got ? `Wave reached. Buy level 1 in the Prayers menu for ${x.fmt(p.cost)} ${iname(x, p.soul)}. ${p.eff}.` : `${p.eff}. ${TIP[t]}` }; }) },
        { type: 'recipes', title: 'Levels left', note: 'Price of the next level', items: up.slice(0, 8).map((p) => ({ id: 'prayer:Prayer' + p.i, icon: p.soul, name: `${p.name} ${p.lv} of ${p.max}`, state: st(p), parts: [{ id: 'item:' + p.soul, qty: p.cost, have: p.have }] })) },
        { type: 'chars', title: 'Who wears what', note: sup ? `An empty bar pays ${sup * 20}% of every levelled prayer except Tachion, with no curse. Wear prayers only where the full bonus beats that.` : 'An empty bar gives nothing until the Gaming superbit No more Praying or Prayers Begone (W5).', items: x.chars.map((c) => { const w = uniq(x.list(x.s[`Prayers_${c.i}`]).map((v) => x.num(v, -1)).filter((v) => v >= 0 && v < PRAY.length)); return { i: c.i, id: w.length ? 'prayer:Prayer' + w[0] : undefined, icon: w.length ? PRAY[w[0]][0] : undefined, text: w.length ? w.map((v) => x.C.prayers[v]?.name).filter(Boolean).join(', ') : 'None worn', state: w.length || sup ? 'open' : 'ready', note: `AFK: ${x.C.mobNames[x.s[`AFKtarget_${c.i}`]] || 'nothing'}${!w.length && jobOf(x, c) ? `. Wear ${PRAY_JOB[jobOf(x, c)][1].filter((i) => x.num(x.s.PrayOwned?.[i]) > 0).slice(0, 2).map((i) => x.C.prayers[i].name).join(', then ')}` : ''}` }; }) },
        { type: 'table', title: 'What to wear for each job', note: `Best first, as many as you have slots for. Your real numbers: worn${sup ? ', against what an empty bar already pays' : ''}. The curse counts only while worn.`, cols: ['Job', 'Wear', 'Worth knowing'], rows: Object.values(PRAY_JOB).map(([job, ids, why]) => [job, ids.filter((i) => x.num(x.s.PrayOwned?.[i]) > 0).map((i) => `${x.C.prayers[i].name} +${prayAt(x, i, 0)}%${sup ? ` (empty bar ${prayAt(x, i, 0, sup / 5)}%)` : ''}`).join(', ') || 'None unlocked yet', why]) },
        { type: 'tiles', title: 'All prayers', note: 'The picture is the soul it costs', size: 'm', items: l.map((p) => { const w = worn(x, p.i); return { id: 'prayer:Prayer' + p.i, icon: p.soul, name: p.name, cur: p.lv, goal: p.max, top: w.length ? `${w.length} worn` : '', state: st(p), note: `${p.eff}${p.curse ? `. Curse: ${p.curse}` : ''}. Opens at ${p.zone} wave ${p.wave}` }; }) },
        { type: 'farm', title: 'Souls you still need', items: uniq([...lock, ...up].map((p) => p.soul)).map((raw) => ({ raw, need: up.filter((p) => p.soul === raw).reduce((a, p) => a + total(p.lv, p.max, (k) => prayCost(p.i, k)), 0) || null, note: `Claim at ${TOTEM[parseInt(raw.slice(4), 10) - 1]?.[0] || 'its totem'} in Worship.` })) },
        { type: 'stats', items: [{ label: 'Maxed', value: `${l.filter((p) => p.lv >= p.max).length} of ${l.length}` }, { label: 'Characters with none', value: bare(x).length }, { label: 'Prayer superbits', value: `${nsup} of 3`, sub: sup ? `Empty bar pays ${sup * 20}%` : 'Gaming (W5)', tone: sup ? 'good' : '' }] },
      ] };
    },
    sources: ['https://idleon.wiki/wiki/Prayers', 'https://gameslikefinder.com/article/idleon-3d-printer-guide/'],
  },
  {
    id: 'worship', name: 'Worship totems', world: 3, icon: 'WorshipSkull7', tagline: 'Tower defence for souls, prayers and waves', books: ['tome:37'],
    how: [
      { title: 'Charge', icon: 'WorshipSkull5', text: 'Each character builds its own charge over time, faster with a better skull. A totem costs charge to start. Any class can play. Charge Syphon (Wizard line) pulls charge from the others.' },
      { title: 'Souls', icon: 'Soul1', text: 'Claim with the WORSHIP button. Pay grows with your best wave on that totem and with worship efficiency over the totem requirement, so a new best wave raises every later claim.' },
      { title: 'Opening', icon: 'Refinery1', text: 'Start with damage: Pulse Mage A, then Boulder Roller B, later Poisonic Elder. Add Kraken and Frozone to hold enemies, then Party Starter and Stormcaller.' },
      { title: 'High waves', icon: 'Refinery6', text: 'Voidinator near the portal removes enemy colours and is the core. Call waves fast up to the boss wave, then let Slow Roast Wiz stack before you go on.' },
      { title: 'Upgrade paths', icon: 'TalentBook1', text: 'Voidinator all B. Kraken one B then A. Frozone all A. Poisonic two A then B. Stormcaller five B across towers then A. Party Starter A until Kraken speed is about 0.30, then B.' },
      { title: 'Before you spend charge', icon: 'SmithingHammerChisel', text: 'Wizard tower levels in Construction matter most, then Slow Roast Wiz (Equinox) and Salt Lick TD points. The Hunter line is strong here: Stop Right There and Kung Fu Kick.' },
      { title: 'Why waves', icon: 'ClassIcons56', text: 'The sum of best waves feeds the MSA Totalizer (Gaming) and the Tome. Every wave counts the same there, so the lowest totem is usually the cheapest gain.' },
    ],
    summary(x) {
      const t = TOTEM.map((v, i) => ({ n: v[0], w: waves(x, i) })), open = t.filter((v) => v.w > 0).sort((a, b) => a.w - b.w);
      if (!open.length) return x.maxOf(x.chars.map((c) => c.lv(9))) > 0 ? { headline: 'No waves yet', sub: 'Start Goblin Gorefest at Forest Outskirts (W1)', cur: 0, goal: 6 } : { headline: 'Locked', sub: 'Worship opens in World 3', locked: true };
      return { headline: `${x.sum(t.map((v) => v.w))} waves total`, sub: `Lowest: ${open[0].n}, wave ${open[0].w}`, cur: t.slice(0, 6).filter((v) => v.w >= 121).length, goal: 6 };
    },
    build(x) {
      const lv = x.maxOf(x.chars.map((c) => c.lv(9))), P = prayers(x), dream = openDreams(x).includes(27), later = !!x.s.WeeklyBoss && cloud(x, 27) !== -1 && !dream;
      if (!lv) return { blocks: [] };
      const rows = TOTEM.map(([n, map, mob, eff, req, charge], i) => { const w = waves(x, i), pr = P.filter((p) => p.zone === n && !p.lv && p.wave > w).sort((a, b) => a.wave - b.wave)[0]; return { n, map, mob, eff, req, charge, i, w, pr, goal: pr ? pr.wave : dream && i < 6 && w < 121 ? 121 : w + 10, can: lv >= req }; });
      const ch = x.chars.map((c) => { const q = x.num(x.s[`PlayerStuff_${c.i}`]?.[0]), l = c.lv(9), sk = String(x.s[`EquipOrder_${c.i}`]?.[1]?.[5] ?? ''); return { i: c.i, name: c.name, q, l, can: rows.filter((r) => l >= r.req && q >= r.charge).at(-1), sk: /^WorshipSkull\d+$/.test(sk) ? sk : '' }; }).filter((c) => c.l > 0).sort((a, b) => b.q - a.q);
      const starters = (r) => ch.filter((c) => c.l >= r.req), order = rows.filter((r) => r.can).sort((a, b) => a.w - b.w);
      const state = (r) => (!r.can ? 'locked' : r === order[0] ? 'next' : r.w >= 121 ? 'done' : 'open');
      const todo = [], top = ch[0], low = order.filter((r) => r.w > 0)[0];
      rows.filter((r) => r.can && r.pr).sort((a, b) => a.pr.wave - a.w - (b.pr.wave - b.w)).forEach((r) => todo.push({ title: `${r.n}: wave ${r.w} to ${r.pr.wave}`, text: `Opens the prayer ${r.pr.name}. ${TIP[r.i]}`, state: 'next', minutes: 20 }));
      if (dream) { const d = rows.slice(0, 6).filter((r) => r.can && r.w < 121 && !r.pr); if (d.length) todo.push({ title: 'Wave 121 for the Equinox dream', text: `Still short: ${d.map((r) => `${r.n} ${r.w}`).join(', ')}. The dream counts the first six totems.`, state: 'open', minutes: 20 }); }
      // Charge Syphon (Wizard and Elemental Sorcerer) lets one character pull the charge of the others past its own max (ITB worship.ts getChargeWithSyphon)
      const pool = x.sum(ch.map((c) => Math.floor(c.q))), wiz = ch.filter((c) => [32, 34].includes(x.num(x.s[`CharacterClass_${c.i}`])));
      rows.filter((r) => r.can && !r.w).forEach((r) => { const best = ch.filter((c) => c.l >= r.req).sort((a, b) => b.q - a.q)[0], w = wiz.find((c) => c.l >= r.req); todo.push({ title: `Run ${r.n} for the first time`, text: `Needs ${r.charge} charge and Worship ${r.req}. ${best ? `Best placed: ${best.name} with ${x.fmt(Math.floor(best.q))}. ` : ''}${best && best.q < r.charge ? (w && pool >= r.charge ? `All characters hold ${x.fmt(pool)} together: ${w.name} can pull it in with the Charge Syphon talent.` : 'Raise max charge with a better skull, worship level and Gospel Leader bubble.') : ''}`, state: best && best.q >= r.charge ? 'ready' : 'next' }); });
      if (low && !todo.length) todo.push({ title: `Push ${low.n}, your lowest wave`, text: `Best wave ${low.w}. Every wave counts the same for the Tome and the Totalizer.`, state: 'next' });
      const nos = ch.filter((c) => !c.sk && c.l >= 10);
      if (nos.length) todo.push({ title: 'Equip a worship skull', text: `${pack(nos.map((c) => c.name), 4)} wear no skull, so their charge grows slowly.`, state: 'ready', minutes: 3 });
      return { blocks: [
        { type: 'steps', title: 'Do now', note: top ? `Most charge now: ${top.name}, ${x.fmt(Math.floor(top.q))}` : '', items: todo.slice(0, 6) },
        { type: 'places', title: 'Totems', note: 'Next = your lowest wave. Level and charge are per character.', items: rows.map((r) => ({ map: r.map, id: 'monster:' + r.mob, icon: 'Soul' + (r.i + 1), name: r.n, state: state(r), req: `Best wave ${r.w}. Needs Worship ${r.req}, ${r.charge} charge, ${x.fmt(r.eff)} efficiency`, note: `${r.pr ? `Wave ${r.pr.wave} opens ${r.pr.name}. ` : ''}${starters(r).length ? (starters(r).length > 3 ? `${starters(r).length} characters have the level. ` : `Level reached by ${starters(r).map((c) => c.name).join(', ')}. `) : 'Nobody has the level yet. '}${TIP[r.i]}` })) },
        { type: 'bars', title: 'Best waves', note: dream ? 'Goal: the next prayer, wave 121 for the Equinox dream, or ten more' : 'Goal: the next prayer or ten more waves', items: rows.filter((r) => r.can).map((r) => ({ icon: 'Soul' + (r.i + 1), id: 'item:Soul' + (r.i + 1), label: r.n, cur: r.w, goal: r.goal, state: state(r) === 'done' ? 'open' : state(r), note: r.pr ? `Prayer: ${r.pr.name}` : r.goal === 121 ? 'Equinox dream' : 'Ten more' })) },
        { type: 'chars', title: 'Who can start a totem', note: 'Charge as saved for that character, it has grown since. Check efficiency in the worship menu.', items: ch.map((c) => ({ i: c.i, text: c.can ? `${x.fmt(Math.floor(c.q))} charge, up to ${c.can.n}` : `${x.fmt(Math.floor(c.q))} charge, not enough yet`, note: `Worship ${c.l}${c.sk ? `, ${iname(x, c.sk)}` : ', no skull equipped'}`, state: !c.sk ? 'ready' : c.can ? 'open' : 'locked', id: c.sk ? 'item:' + c.sk : undefined })) },
        { type: 'tiles', title: 'Wizard towers', note: 'Raise them in Construction before a big session', size: 'm', items: buildings(x).slice(9, 18).map((b) => ({ id: b.id, icon: b.salt, name: b.name, cur: b.lv, goal: b.cap, state: !b.lv ? 'locked' : b.lv >= b.cap ? 'done' : b.slot >= 0 ? 'next' : 'open', note: b.lv >= b.cap ? 'At its cap' : b.slot >= 0 ? 'Being built now' : 'Not in a build slot' })) },
        { type: 'farm', title: 'Souls', note: 'Prayers, salts and stamps use them', items: rows.filter((r) => r.can).map((r) => ({ raw: 'Soul' + (r.i + 1), label: r.n })) },
        { type: 'stats', items: [{ label: 'Total waves', value: x.sum(rows.map((r) => r.w)), tone: 'gold' }, { label: 'At wave 121', value: `${rows.slice(0, 6).filter((r) => r.w >= 121).length} of 6`, sub: dream ? 'Equinox dream' : later ? 'later Equinox dream' : 'Equinox dream, done' }, { label: 'Slow Roast Wiz', value: `LV ${x.num(x.s.Dream?.[7])}`, sub: 'Equinox upgrade' }, { label: 'Best worshipper', value: byLv(x, 9, 1) || 'none' }] },
      ] };
    },
    sources: ['https://gameslikefinder.com/article/idleon-tower-defence-setup-guide/', 'https://idleon.wiki/wiki/Worship'],
  },
  {
    id: 'equinox', name: 'Equinox', world: 3, icon: 'ClassIcons55', tagline: 'Dream challenges and their upgrades', ladder: 'equinox', books: ['equinox'],
    how: [
      { title: 'How it opens', icon: 'ClassIcons55', text: 'Only the first unfinished dreams are open, as many as your Equinox Dreams upgrade gives (up to 5). Nothing further down counts as done until the ones before make room.' },
      { title: 'Claim', icon: 'SilverPen', text: 'A dream counts when you open the Equinox screen with the goal met. The save only updates then, so open it after a long session.' },
      { title: 'The bar', icon: 'DoubleAFKtix', text: 'The bar fills by the hour and each fill is one upgrade level. Dreams, vials, Arcade, penguins, the ballot vote, event shop and Emperor bonuses speed it up. Each level makes the next bar longer.' },
      { title: 'Upgrade order', icon: 'TalentPoint1', text: 'Equinox Symbols, then Faux Jewels, then the four Equinox Resources vials. Matching Scims if damage stops you. Nonstop Studies for W7 research. Voter Rights and Laboratory Fuse last.' },
      { title: 'New upgrades', icon: 'Trophy1', text: 'Some dreams reward Unlock next Equinox upgrade. Do those first among the open ones: they open the strong upgrades further down the list.' },
      { title: 'Nightmares', icon: 'ClassIcons61', text: 'Dreams 37 and later need a W7 research grid square first. Many of them count things you already do in W5 to W7.' },
    ],
    summary(x) {
      if (!x.s.WeeklyBoss || !x.num(x.s.Dream?.[2])) return { headline: 'Locked', sub: 'Open the Equinox in World 3', locked: true };
      const done = x.C.clouds.filter((c, i) => cloud(x, i) === -1).length, o = openDreams(x), met = o.filter((i) => mets(x, i));
      return { headline: met.length ? `${met.length} dreams to claim` : `${done} dreams done`, sub: o.length ? `Open dreams: ${o.map((i) => i + 1).join(', ')}` : 'No open dream', cur: done, goal: x.C.clouds.length };
    },
    build(x) {
      if (!x.s.WeeklyBoss || !Array.isArray(x.s.Dream) || !x.num(x.s.Dream[2])) return { blocks: [] };
      const o = openDreams(x), pend = pending(x), later = pend.slice(o.length, o.length + 6), U = x.C.equinox.slice(0, 13), tot = Math.min(1000, x.sum(x.s.Dream.slice(2, 16))), req = (120 + 40 * tot) * Math.pow(1.02, tot), bar = x.num(x.s.Dream[0]);
      const unl = UNLOCK.filter((k) => cloud(x, k) === -1).length, done = x.C.clouds.filter((c, i) => cloud(x, i) === -1).length, sq = x.C.grid[86]?.name || 'a research square';
      const opens = (i) => /Unlock next/.test(x.C.clouds[i].reward), bars = x.C.clouds.map((c, i) => dreamBar(x, i));
      const step = (i, state) => ({ title: `${i + 1}. ${cap(x.C.clouds[i].label, 95)}`, text: `${DREAM[i]?.[1] || ''} ${dreamLive(x, i)} Reward: ${x.C.clouds[i].reward}.`.trim(), state, items: DREAM[i]?.[2] || [] });
      const sorted = [...o].sort((a, b) => mets(x, b) - mets(x, a) || opens(b) - opens(a));
      const far = x.C.clouds.map((c, i) => i).filter((i) => cloud(x, i) !== -1 && !o.includes(i) && bars[i][1] > 1 && bars[i][0] >= bars[i][1] * 0.5).sort((a, b) => bars[b][0] / bars[b][1] - bars[a][0] / bars[a][1]);
      return { blocks: [
        { type: 'steps', title: 'Open dreams', note: 'Ones that open a new upgrade come first', items: sorted.map((i, n) => { const s = step(i, mets(x, i) ? 'ready' : n === 0 ? 'next' : 'open'); return mets(x, i) ? { ...s, text: `Goal looks met: open the Equinox screen. ${s.text}` } : s; }) },
        { type: 'bars', title: 'Progress', items: sorted.map((i) => ({ icon: DREAM[i]?.[0], label: `Dream ${i + 1}`, cur: bars[i][0], goal: bars[i][1], state: mets(x, i) ? 'ready' : 'next', note: cap(x.C.clouds[i].label, 70) })) },
        { type: 'tiles', title: 'Equinox upgrades', note: `${Math.min(U.length, unl + 1)} of ${U.length} open. ${bar >= req ? 'The bar is full: buy a level.' : `Bar ${pct(bar, req)}% full.`}`, size: 'm', items: U.map((u, i) => { const lv = x.num(x.s.Dream[2 + i]), c = eqCap(x, i), open = i <= unl; return { icon: EQ_ICON[i], name: u.name, top: open ? `LV ${lv}` : '', bottom: !open ? 'locked' : i < 4 && lv >= c ? 'max' : '', state: !open ? 'locked' : i < 4 && lv >= c ? 'done' : bar >= req ? 'ready' : 'open', note: `${EQ_WHAT[i]}. ${!open ? 'Opens with the next dream that unlocks an upgrade' : i < 4 ? `Cap ${c}` : lv < c ? `Cap at least ${c}` : 'Check the cap in game, Summoning wins raise it'}` }; }) },
        { type: 'steps', title: 'Opening next', note: 'Prepare these while you wait', items: later.map((i) => step(i, 'locked')) },
        { type: 'tiles', title: 'Every dream', note: deep(x) ? 'Hover for the goal, the way and the reward' : `Hover for the goal and the way. 37 and later open with ${sq} on the research grid (W7).`, size: 's', items: x.C.clouds.map((c, i) => { const fin = cloud(x, i) === -1; return { icon: DREAM[i]?.[0] || '', name: `Dream ${i + 1}`, cur: fin ? bars[i][1] : Math.min(bars[i][0], bars[i][1]), goal: bars[i][1], bottom: fin ? 'done' : `${pct(bars[i][0], bars[i][1])}%`, state: fin ? 'done' : o.includes(i) ? (mets(x, i) ? 'ready' : 'next') : pend.includes(i) ? 'open' : 'locked', note: `${c.label}. ${DREAM[i]?.[1] || ''} Reward: ${c.reward}` }; }) },
        { type: 'table', title: 'Later dreams already well on the way', note: 'Progress as last counted by the game', cols: ['Dream', { label: 'Now', num: true }, { label: 'Goal', num: true }, 'Reward'], rows: far.slice(0, 14).map((i) => [`${i + 1}. ${cap(x.C.clouds[i].label, 60)}`, Math.floor(bars[i][0]), bars[i][1], cap(x.C.clouds[i].reward, 50)]) },
        { type: 'stats', items: [{ label: 'Dreams done', value: `${done} of ${x.C.clouds.length}`, tone: 'gold' }, { label: 'Equinox bar', value: `${pct(bar, req)}%`, sub: `${x.fmt(bar)} of ${x.fmt(req)}` }, { label: 'Open slots', value: o.length }, { label: 'Upgrade levels', value: tot }] },
      ] };
    },
    sources: ['https://gameslikefinder.com/article/idleon-equinox-guide/', 'https://www.digitaltq.com/wiki/idleon/equinox-dreams', 'https://idleon.wiki/wiki/Equinox'],
  },
  {
    id: 'trapping', name: 'Trapping', world: 3, icon: 'Critter11A', tagline: 'Critters and shinies from placed traps', books: ['tottoise'],
    how: [
      { title: 'Slots', icon: 'TrapBoxSet7', text: 'Better trap boxes hold more traps: one per tier up to Royal (7). The Call Me Ash bubble adds one for everyone, always. Boxes past Royal add power, not slots.' },
      { title: 'Pick the timer by habit', icon: 'TrapBoxSet6', text: 'Royal 20 min pays the most per hour if you collect all the time, but a trap stops when full. If you collect once a day, Royal 10 h or 40 h pays far more. The rift vacuum collects every 24 h.' },
      { title: 'Magnesium', icon: 'Critter1', text: 'The Magnesium atom adds critters for each day without a new trap, up to 60 days. Placing one resets it, so leave good traps running and only collect.' },
      { title: 'Shinies', icon: 'Critter11A', text: 'Shiny chance is rolled per trap and saved when you place it, so place with your best shiny setup. Collect with Shiny Snitch on: shinies come in bundles, at a lower chance. Short timers roll more often.' },
      { title: 'EXP traps', icon: 'TrapBoxSet4', text: 'Natural traps give only EXP: 8 h or 20 h. Use them on the Beginner line characters, whose talents use trapping level, until they are high.' },
      { title: 'Efficiency', icon: 'ClassIcons48', text: 'Each spot has an efficiency requirement, and efficiency is saved when the trap goes down. Place with the Hunter line at its best trapping setup.' },
    ],
    summary(x) {
      const rows = trapRows(x), t = rows.flatMap((r) => r.mine), gain = rows.reduce((a, r) => a + r.gain, 0), ready = t.filter((v) => v.left <= 0).length;
      if (!x.maxOf(rows.map((r) => r.l))) return { headline: 'Locked', sub: 'Trapping opens in World 3', locked: true };
      return { headline: ready ? `${ready} traps ready` : `${t.length} traps running`, sub: gain ? `${gain} more slots with better trap boxes` : `${(x.w.WORLD.trapping || []).filter((p) => x.own(p.critterName).total > 0).length} of 11 critters owned`, cur: t.length, goal: Math.max(1, rows.reduce((a, r) => a + r.got + r.gain, 0)) };
    },
    build(x) {
      const rows = trapRows(x), t = rows.flatMap((r) => r.mine), ash = bubble(x, 'Call Me Ash') > 0, vac = rift(x) >= 5, places = x.w.WORLD.trapping || [], todo = [];
      if (!x.maxOf(rows.map((r) => r.l))) return { blocks: [] };
      const up = rows.filter((r) => r.gain > 0).sort((a, b) => b.gain - a.gain), ready = t.filter((v) => v.left <= 0), quick = t.filter((v) => v.time === 1200 && v.type === 6), free = rows.filter((r) => r.mine.length < r.got);
      if (up.length) todo.push({ title: `Craft better trap boxes for ${up.length} character${up.length === 1 ? '' : 's'}`, text: `${up.map((r) => `${r.c.name} +${r.gain}`).join(', ')} slots. Their trapping level already allows it. Craft the boxes at the anvil (recipes below), then wear them in the tool slot.`, state: 'ready', minutes: 10, items: [...new Set(up.map((r) => 'TrapBoxSet' + r.best))].slice(0, 3) });
      if (ready.length) todo.push({ title: `Collect ${ready.length} finished traps`, text: vac ? 'The rift vacuum also collects every 24 hours, but a finished trap earns nothing while it waits.' : 'A finished trap earns nothing while it waits. Eagle Eye (Hunter line) collects them all.', state: 'ready', minutes: 2 });
      if (quick.length) todo.push({ title: `${quick.length} Royal traps are on 20 minutes`, text: 'Best only if you collect many times a day: each pays 2x per collect. Collecting once a day, 10 h pays 21x and 40 h pays 70x every two days.', state: 'next', minutes: 10 });
      if (free.length) todo.push({ title: 'Fill empty trap slots', text: pack(free.map((r) => `${r.c.name} ${r.mine.length} of ${r.got}`), 6), state: 'ready', minutes: 5 });
      if (!ash) todo.push({ title: 'Level the Call Me Ash bubble', text: 'One extra trap for everyone, even when it is not equipped.', state: 'next' });
      // Magnesium atom: +LV% critters per day since the last new trap, capped at 60 days, reset by placing a trap (atom text)
      const mg = x.num(x.s.Atoms?.[11]), days = Math.min(60, x.num(x.o[363]));
      if (mg > 0 && days < 60) todo.push({ title: `Magnesium is at day ${days} of 60`, text: `Traps give +${x.fmt(mg * days)}% critters now, +${x.fmt(mg * 60)}% at day 60. Placing any new trap resets it to 0, so only collect, and re-place traps on one planned day.`, state: 'open' });
      const closed = places.findIndex((p) => !(x.own(p.critterName).total > 0));
      const spot = (p, i) => { const n = t.filter((v) => v.map === p.mapId), own = x.own(p.critterName).total; return { map: p.mapId, id: 'item:' + p.critterName, state: i === closed ? 'next' : n.length ? 'open' : own > 0 ? 'done' : 'locked', req: `${x.fmt(p.efficiencyReq)} efficiency`, note: `${n.length ? `${n.length} traps by ${pack(uniq(n.map((v) => v.c.name)), 3)}. ` : 'No traps. '}Base shiny ${p.shinyChance}%. Owned ${x.fmt(own)}, shiny ${x.fmt(x.own(p.critterName + 'A').total)}` }; };
      const lab = Array.isArray(x.s.Lab?.[14]), jewel = x.num(x.s.Lab?.[14]?.[20]) === 1;
      const run = Object.values(t.reduce((m, v) => { const k = v.raw + v.type + '-' + v.time; m[k] ||= { ...v, n: 0, sum: 0, who: [] }; m[k].n++; m[k].sum += v.qty; m[k].who.push(v.c.name); return m; }, {}));
      const boxes = up.length ? uniq([...up.map((r) => r.best), 8]).sort((a, b) => a - b) : [];
      return { blocks: [
        { type: 'steps', title: 'Do now', items: todo },
        { type: 'places', title: 'Trap spots', note: 'Done = you own it but no trap is there now', items: places.map(spot) },
        { type: 'chars', title: 'Who traps what', items: rows.map((r) => ({ i: r.c.i, id: r.set ? 'item:TrapBoxSet' + r.set : undefined, text: r.mine.length ? `${r.mine.length} traps: ${uniq(r.mine.map((v) => iname(x, v.raw))).join(', ')}` : 'No traps', note: `Trapping ${r.l}, ${r.set ? iname(x, 'TrapBoxSet' + r.set) : 'no trap box'}${r.gain > 0 ? `. Can wear ${iname(x, 'TrapBoxSet' + r.best)} for +${r.gain} slots` : ''}`, state: r.gain > 0 || r.mine.length < r.got ? 'ready' : 'open' })) },
        { type: 'farm', title: 'Trap boxes to craft', note: 'Royal (LV 48) gives every slot. The next ones add power.', items: boxes.map((k) => ({ raw: 'TrapBoxSet' + k, label: `Trapping ${TRAPLV[k]}`, note: `Fits: ${pack(rows.filter((r) => r.set < k && r.l >= TRAPLV[k]).map((r) => r.c.name), 8) || 'nobody yet'}.` })) },
        { type: 'tiles', title: 'Critters and shinies', note: 'Click for holders and spots', size: 's', items: places.flatMap((p) => [p.critterName, p.critterName + 'A'].map((raw) => { const n = x.own(raw).total; return { id: 'item:' + raw, bottom: x.fmt(n), state: n > 0 ? 'done' : 'locked', note: n > 0 ? `${x.fmt(n)} owned` : /A$/.test(raw) ? 'Shiny, none owned' : 'None owned' }; })) },
        { type: 'table', title: 'Traps in the ground', cols: ['Critter', 'Trap', { label: 'Traps', num: true }, { label: 'Total catch', num: true }, 'Who', 'State'], rows: run.slice(0, 20).map((v) => [{ id: 'item:' + v.raw, name: iname(x, v.raw) }, `${TRAPTYPE[v.type] || 'Trap'} ${hrs(v.time / 3600)}`, v.n, v.sum, pack(uniq(v.who), 3), { text: v.left <= 0 ? 'Ready' : `${hrs(v.left / 3600)} left`, tone: v.left <= 0 ? 'good' : '' }]) },
        ...(lab && !jewel ? [{ type: 'recipes', title: 'What Tottoise is for', items: [{ id: 'jewel:ConsoleJwl20', icon: 'Critter11A', name: 'Pure Opal Rhombol (Lab jewel)', state: 'open', note: `W4 Lab, boosts all Crop Depot bonuses. ${stock(x, 'Critter11A') >= 5000 ? 'Tottoise is already enough. ' : 'Tottoise is the shiny from Bamboo Laboredge (W6): short traps and Shiny Snitch there. '}Bill Jack Pep is a meal: learn it, then cook it (Cooking board). Lullaby Airway spice comes from the Breeding territory of that name.`, parts: [{ id: 'item:Critter11A', qty: 5000, have: stock(x, 'Critter11A') }, { id: 'meal:CookingM62', icon: 'Ladle', qty: 1e8, have: Math.max(0, x.num(x.s.Meals?.[2]?.[62])) }, { id: 'spice:CookingSpice22', qty: 1e4, have: Math.max(0, x.num(x.s.Meals?.[3]?.[22])) }] }] }] : []),
        { type: 'table', title: 'Royal traps by timer', note: 'Catch as a multiple of the base 20 minute catch', cols: ['Timer', { label: 'Per trap', num: true }, { label: 'Per hour, collected on time', num: true }, { label: 'Per day, collected once a day', num: true }], rows: [['20 min', 2, 6, 2], ['1 h', 4, 4, 4], ['10 h', 21, 2.1, 21], ['40 h', 70, 1.8, 35], ['6.7 days', 250, 1.6, 36], ['28 days', 550, 0.8, 20]] },
        { type: 'stats', items: [{ label: 'Traps down', value: t.length, sub: `${ready.length} ready` }, { label: 'Trapper Drone', value: `LV ${tower(x, 6)} of ${buildCap(x, 6)}`, sub: 'Construction building' }, { label: 'Rift vacuum', value: vac ? 'Yes' : 'No', sub: 'Collects every 24 h, rift 5' }, { label: 'Magnesium', value: x.num(x.s.Atoms?.[11]) ? `${x.num(x.o[363])} of 60 days` : 'Not bought', sub: `+${x.num(x.s.Atoms?.[11])}% a day` }, { label: 'Tottoise', value: x.fmt(x.own('Critter11A').total), id: 'item:Critter11A', icon: 'Critter11A' }] },
      ] };
    },
    sources: ['https://idleon.wiki/wiki/Trapping', 'https://www.digitaltq.com/wiki/idleon/trapping-skill-guide'],
  },
];
