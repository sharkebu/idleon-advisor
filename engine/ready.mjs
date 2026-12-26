// What you can do right now, read straight from the save: a gift that waits, an upgrade whose price you hold, a claim.
// A rule only speaks when the save proves it. Each one returns null or
// { id, w, when, title, sub, why, list, icon, who, board, minutes, value }.
import { num, list, sum } from './parse.mjs';
import { fmt } from './coach.mjs';
import { holdersOf, node, WORLD } from './world.mjs';
import { refinery } from './boards/w3.mjs';
import { mealName, mealDiscount, plateCost, unlockedMeals } from './boards/w4.mjs';
import { villReq, VILL } from './boards/w5.mjs';
import { EARLY, farOf } from './early.mjs';
import { loose } from './loose.mjs';
import { bagJob } from './boards/bags.mjs';
import { men, menRank, missions, boostCost, unlockCost, rankFor, BOOST, UNLOCK, spreePlan } from './boards/w7b.mjs';

const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
export const MUNCH_MAPS = [3, 25, 33, 34, 35, 44, 45];
const NAME_ORE = [1, 3, 6, 8, 10, 12, 14], RANK_REQ = [0, 0, 5, 15, 25];
export const eventShop = (x, i) => (x.C.letters?.[i] && String(x.o[311] ?? '').includes(x.C.letters[i]) ? 1 : 0);

// ---- daily gifts: the game's day turns at 08:00 UTC, a week starts on Sunday
export const giftDay = (ms) => Math.floor((ms / 1000 - 28800) / 86400);
export function gifts(x, now) {
  const g = x.s.DailyGift;
  if (!Array.isArray(g)) return null;
  const day = giftDay(now), week = 7 * Math.floor((day + 4) / 7) - 4, streak = num(g[1]?.[3]);
  return { streak, waiting: num(g[1]?.[4]) !== week || num(g[2]?.[day - week]) !== 1, unopened: Math.floor(list(g[3]).length / 2), dug: num(g[6]?.[1]) === 1, toDouble: 3 * Math.ceil((streak + 1) / 3) - streak };
}

// ---- Resource Fund: one-time purchases paid with ore from storage. Only the Mining and Class tabs are open.
export const FUND_TABS = [[0, 'Mining'], [4, 'Class']];
export function fund(x, purse = {}) {
  return FUND_TABS.map(([t, name]) => {
    const tab = x.C.fund?.[t], buys = list(tab?.buys).map(([n, raw, cost, kind, amount], i) => {
      const own = num(x.s.ResFund?.[t]?.[i]) === 1, have = purse[raw] ??= x.own(raw).chest, can = !own && have >= cost;
      return { i, n, raw, cost, own, have, can, gives: String(tab.effects[kind]).replace('{', amount).replace('}', (1 + amount / 100).toFixed(2)) };
    });
    // cheapest first, paying out of one purse, so the list is one you can buy in a single visit
    for (const b of [...buys].filter((v) => v.can).sort((a, c) => a.cost - c.cost)) { if (purse[b.raw] >= b.cost) { purse[b.raw] -= b.cost; b.now = true; } }
    return { t, name, buys, bought: buys.filter((b) => b.own).length };
  });
}

// ---- Ore Munchers: five multipliers on each of the seven new mining maps
export function munchers(x, purse = {}) {
  const P = list(x.s.Research?.[19]), L = list(x.s.Research?.[20]), data = x.C.munchers || [];
  if (!P.length || !data.length) return [];
  const lv = (m, u) => num(L[5 * m + u]), bon = (m, u) => num(data[m]?.[u]?.[3]) * lv(m, u);
  return data.map((ups, m) => {
    const rank = num(P[2 * m]), exp = num(P[2 * m + 1]);
    const cut = Math.max(0.001, 1 / (1 + (rank * (1 + bon(1, 1))) / 100) / (1 + bon(3, 1) / 100) / (1 + bon(5, 1) / 100) / (1 + 2 * eventShop(x, 70)));
    const rows = ups.map(([n, base, growth, per, text], u) => {
      const raw = `Ore${2 * m + 1 + Math.floor(u / 3)}`, l = lv(m, u), have = purse[raw] ??= x.own(raw).chest;
      return { u, n, raw, lv: l, per, have, base, growth, cost: cut * base * growth ** l, open: rank >= RANK_REQ[u], req: RANK_REQ[u], real: per > 0, buy: 0, text: String(text).replace(/\{%?/, `${bon(m, u)}%`).replace('}', (1 + bon(m, u) / 100).toFixed(2)).replace('$', fmt(m === 0 && u === 1 ? 1 + bon(0, 1) / 100 : bon(m, u))) };
    });
    // spend each ore on the cheapest next level until it runs out
    for (const raw of new Set(rows.map((r) => r.raw))) for (let k = 0; k < 300; k++) {
      const r = rows.filter((v) => v.raw === raw && v.open && v.real).sort((a, b) => cut * a.base * a.growth ** (a.lv + a.buy) - cut * b.base * b.growth ** (b.lv + b.buy))[0];
      const c = r ? cut * r.base * r.growth ** (r.lv + r.buy) : Infinity;
      if (!(purse[raw] >= c)) break;
      purse[raw] -= c; r.buy++;
    }
    return { m, name: `${String(x.item(`Ore${NAME_ORE[m]}`)).replace(/ Ore$/, '')} Muncher`, icon: `Ore${NAME_ORE[m]}`, map: MUNCH_MAPS[m], mapName: WORLD.mapNames[MUNCH_MAPS[m]] || '', rank, exp, need: rank * rank + 5 * 1.12 ** rank + 3 * rank, rows };
  });
}

// ---- Celestial Skulls: one Death Note monster at a time, five tasks each
export function skulls(x) {
  if (num(x.s.Rift?.[0]) < 66) return null;
  const n = num(x.o[670]), mob = x.C.deathNote[n];
  if (!mob) return null;
  const map = Object.entries(x.C.mapEnemies).find(([raw]) => raw === mob.raw)?.[1], req = num(list(x.C.mapPortals?.[map])[0]);
  const kills = x.chars.reduce((t, c) => t + Math.max(0, req - num(list(list(x.s[`KLA_${c.i}`])[map])[0], req)), 0);
  const need = 1e12 * 1.2 ** n, crystals = Math.round(1 + n + 2 * Math.floor(n / 10)), ko = list(x.C.knockouts).indexOf(mob.raw);
  const tasks = [
    { what: `${fmt(need)} kills`, done: kills > need, cur: kills, goal: need, how: 'All characters count.' },
    { what: 'Knocked out by a Death Bringer', done: ko < 0 ? num(x.o[334]) > 0 : num(x.o[334]) > ko, how: 'The Knockout talent of Wraith Form.' },
    { what: 'Its Compass medallion', done: list(x.s.Compass?.[3]).includes(mob.raw), how: 'A Wind Walker in Tempest Form.' },
    { what: 'Its Arcane Cultist map', done: list(x.s.Tess?.[0]).map(String).includes(`${map}_0`), how: 'An Arcane Cultist in Arcanist Form.' },
    { what: plural(crystals, 'Crystal Skull'), done: num(x.o[671]) >= crystals, cur: num(x.o[671]), goal: crystals, how: `They drop from kills at a rate of about 1 in ${fmt((1e4 + Math.min(3e4, 5e3 * n)) * 1.15 ** n)}, divided by your drop rate.` },
  ];
  return { n, mob, map, mapName: WORLD.mapNames[map] || '', tasks, ready: tasks.every((t) => t.done) };
}

// ---- things that are owned but not handed in yet
const holding = (x, raws, used) => raws.filter((r) => !used.has(r)).map((r) => ({ raw: r, h: holdersOf(x.s, r)[0] })).filter((v) => v.h).map((v) => ({ ...v, name: x.item(v.raw), line: `${x.item(v.raw)}: ${v.h.i < 0 ? 'in storage' : `${v.h.who}, ${v.h.where}`}` }));
export const vine = (x) => (Array.isArray(x.s.Spelunk?.[54]) ? { on: x.s.Spelunk[54], golden: 1 + num(x.o[669]) + eventShop(x, 69), nextLv: 1000 + 500 * num(x.o[669]), missing: holding(x, x.C.capes || [], new Set(x.s.Spelunk[54])) } : null);
export const rack = (x) => (Array.isArray(x.s.Spelunk?.[46]) ? { on: x.s.Spelunk[46], missing: holding(x, x.C.hats || [], new Set(x.s.Spelunk[46])) } : null);
// has the account been in the world of this map? Kill counters exist for every map, so they prove nothing
const far = (x, m) => farOf(x) >= Math.floor(m / 50) + 1;

export const RULES = [
  (x, now) => { const g = gifts(x, now); return g && (g.waiting || g.unopened) && { id: 'gift', w: 0, when: 'daily', title: g.unopened && !g.waiting ? `Open ${plural(g.unopened, 'gift')}` : 'Claim your Daily Gift', sub: `Streak ${g.streak}`, why: g.unopened ? `${plural(g.unopened, 'gift')} waiting to be opened.` : g.toDouble === 1 ? 'Today is a double gift day.' : `A double gift comes every third day in a row, the next one in ${plural(g.toDouble, 'day')}.`, icon: 'DG_Gift0', minutes: 1, value: 100 }; },
  (x, now) => { const g = gifts(x, now); return g && !g.dug && now < Date.UTC(2027, 0, 12) && { id: 'code', w: 0, when: 'ever', title: 'Enter code DIGDUGWOW', why: 'Type it at the top right of Daily Gifts for free gifts. Your save shows it unused.', icon: 'DG_Gift1', minutes: 1, value: 99 }; },
  (x, now) => now < num(x.C.event?.end) && x.C.event.code === 'Snowgoog' && { id: 'xmascode', w: 0, when: 'ever', title: 'Enter code MERRYXMAS', why: 'Six free plays of the Giftmas event, in the code box of the Gem Shop screen. The save does not show whether you used it, so tick it if you did.', icon: 'PremiumGem', minutes: 1, value: 98 },
  (x, now) => now < num(x.C.event?.end) && num(x.o[325]) > 0 && { id: 'event', w: 0, when: 'daily', title: `Play the event, ${plural(num(x.o[325]), 'play')} left`, why: `Event plays pay the currency of the event shop. You hold ${fmt(x.o[310])}.`, icon: 'PremiumGem', minutes: 5, value: 97 },
  (x) => {
    const purse = {}, f = fund(x, purse), now = f.flatMap((t) => t.buys.filter((b) => b.now).map((b) => ({ ...b, tab: t.name })));
    return Array.isArray(x.s.ResFund) && now.length > 0 && { id: 'fund', w: 1, when: 'now', title: `Buy ${now.length} from the Resource Fund`, sub: f.map((t) => `${t.name} ${t.bought}/${t.buys.length}`).join(', '), why: 'One-time purchases at Mr Pigibank, paid from storage. You hold the price of each one below.', list: now.sort((a, b) => (b.tab === 'Class') - (a.tab === 'Class') || a.cost - b.cost).slice(0, 12).map((b) => `${b.tab}: ${b.n}, ${fmt(b.cost)} ${x.item(b.raw)} (${b.gives})`), icon: 'Gold', board: 'munchers', minutes: 3, value: 96 };
  },
  (x) => {
    const purse = {}; fund(x, purse); // the fund's one-time purchases come first
    const m = munchers(x, purse), rows = m.flatMap((v) => v.rows.filter((r) => r.buy).map((r) => ({ ...r, who: v.name }))), n = sum(rows.map((r) => r.buy));
    return n > 0 && { id: 'munch', w: 1, when: 'now', title: `Buy ${plural(n, 'Ore Muncher level')}`, sub: rows.length === 1 ? rows[0].who : `${new Set(rows.map((r) => r.who)).size} munchers`, why: 'Permanent multipliers for the whole account, paid with the new ores in storage.', list: rows.sort((a, b) => b.buy - a.buy).map((r) => `${r.who}: ${r.n} ${r.lv} to ${r.lv + r.buy}, paid with ${x.item(r.raw)}`), icon: rows[0].raw, board: 'munchers', minutes: 3, value: 95 };
  },
  (x) => { const k = skulls(x); return k && k.ready && { id: 'skull', w: 3, when: 'now', title: `Claim the ${k.mob.name} Celestial Skull`, why: 'All five tasks are done. Open the Death Note in World 3.', icon: node(`monster:${k.mob.raw}`)?.i, board: 'deathnote', minutes: 1, value: 97 }; },
  (x) => { const v = vine(x); return v && far(x, 151) && v.missing.length > 0 && { id: 'vine', w: 4, when: 'now', title: `Hang ${plural(v.missing.length, 'cape')} on the Cape Vine`, sub: `${v.on.length} on the vine`, why: 'Talk to Catherine in World 4. Every cape on the vine counts for all characters and adds 1% to the whole vine. A worn cape no longer gives its own bonus.', list: v.missing.map((c) => c.line), icon: v.missing[0].raw, board: 'cape-vine', minutes: 2, value: 93 }; },
  (x) => { const v = vine(x), c = v && [...x.chars].map((k) => ({ ...k, l: k.lv(0) })).sort((a, b) => b.l - a.l)[0]; return v && c.l >= v.nextLv && { id: 'goldvine', w: 4, when: 'now', title: 'Unlock a Golden Vine slot', why: `${c.name} is class level ${c.l} and the next slot asks for ${v.nextLv}. Log in on it and use Ask Cathie at Catherine.`, icon: 'EquipmentCape3', who: c.i, board: 'cape-vine', minutes: 1, value: 94 }; },
  (x) => { const v = rack(x); return v && far(x, 101) && v.missing.length > 0 && { id: 'hats', w: 3, when: 'now', title: `Put ${plural(v.missing.length, 'hat')} on the Hat Rack`, sub: `${v.on.length} on the rack`, why: 'Hats on the rack give their bonus to every character.', list: v.missing.map((c) => c.line), icon: v.missing[0].raw, minutes: 2, value: 91 }; },
  (x) => {
    if (!Array.isArray(x.s.Spelunk?.[16]) || !far(x, 300)) return null;
    const tr = holding(x, Object.keys(x.C.itemNames).filter((r) => /^Trophy\d+$/.test(r)), new Set(list(x.s.Spelunk[16]).map((v) => `Trophy${v}`)));
    const tags = holding(x, Object.keys(x.C.itemNames).filter((r) => /^EquipmentNametag\d+[a-z]?$/.test(r)), new Set(list(x.s.Spelunk[17]).flatMap((v, i) => (num(v) > 0 ? [`EquipmentNametag${i}`] : []))));
    const all = [...tr, ...tags];
    return all.length > 0 && { id: 'gallery', w: 7, when: 'now', title: `Give ${plural(all.length, 'piece')} to the Gallery`, why: 'Trophies and nametags at Codfrey count for every character, worn or not.', list: all.map((c) => c.line), icon: all[0].raw, board: 'gallery', minutes: 2, value: 92 };
  },
  (x) => {
    if (!Array.isArray(x.s.Dream)) return null;
    const tot = Math.min(1000, sum(x.s.Dream.slice(2, 16))), req = (120 + 40 * tot) * 1.02 ** tot, bar = num(x.s.Dream[0]);
    return tot > 0 && bar >= req && { id: 'equinox', w: 3, when: 'now', title: 'Take an Equinox upgrade', why: 'The Equinox bar is full, and it stops filling until you pick an upgrade.', icon: 'ClassIcons55', board: 'equinox', minutes: 1, value: 90 };
  },
  (x) => { const up = refinery(x).filter((r) => r.up); return up.length > 0 && { id: 'rank', w: 3, when: 'now', title: `Rank up ${up.length === 1 ? up[0].name : plural(up.length, 'salt')}`, why: 'The power bar in the Refinery is full. Rank up only if the salt before it can pay the higher cost.', list: up.map((r) => `${r.name}: rank ${r.rank} to ${r.rank + 1}`), icon: up[0].raw, board: 'refinery', minutes: 1, value: 86 }; },
  (x) => {
    const d = mealDiscount(x), top = Math.max(0, ...unlockedMeals(x).map((m) => m.lv)), l = unlockedMeals(x).filter((m) => m.lv < top && m.have >= plateCost(m.lv) * d);
    return l.length > 0 && { id: 'meals', w: 4, when: 'now', title: `Level ${plural(l.length, 'meal')}`, why: 'The plates are already cooked.', list: l.slice(0, 10).map((m) => `${mealName(x, m.i)}: LV ${m.lv} to ${m.lv + 1}`), icon: `CookingM${l[0].i}`, board: 'cooking', minutes: 1, value: 92 };
  },
  (x) => { const left = 100 - num(x.o[100]); return Array.isArray(x.s.Territory) && num(x.o[85]) > 0 && (left > 0 || x.resetPassed) && { id: 'spice', w: 4, when: 'daily', title: 'Claim your spices', why: `Up to 100 spice claims a day at the territories. ${x.resetPassed ? 'A new day has started since your save.' : `${left} left today.`}`, icon: 'CookingSpice0', board: 'cooking', minutes: 2, value: 62 }; },
  (x) => {
    const lv = list(x.s.Holes?.[1]), exp = list(x.s.Holes?.[2]), l = VILL.slice(0, 5).map((v, i) => ({ n: v[0], job: v[1], i, lv: num(lv[i]) })).filter((v) => v.lv > 0 && num(exp[v.i]) >= villReq(v.lv, v.i));
    return l.length > 0 && { id: 'villager', w: 5, when: 'now', title: `Level up ${l.length > 2 ? plural(l.length, 'villager') : l.map((v) => v.n).join(' and ')}`, why: `${l.length > 1 ? 'Their EXP bars are' : 'The EXP bar of this villager is'} full. Click them in the Caverns village: leveling opens caverns, schematics or majiks.`, list: l.map((v) => `${v.n}, ${v.job}: LV ${v.lv} to ${v.lv + 1}`), icon: 'EquipmentStatues29', board: 'cavern-village', minutes: 1, value: 95 };
  },
  (x) => {
    if (!menRank(x)) return null;
    const c = missions(x).filter((m) => m.shown && m.claim), n = sum(c.map((m) => m.claim));
    return n > 0 && { id: 'missions', w: 7, when: 'now', title: `Claim ${plural(n, 'Menagerie mission')}`, why: 'Each claim is a Luminous Shell. Progress is not used up.', list: c.map((m) => `${m.name}${m.claim > 1 ? ` x${m.claim}` : ''}`), icon: 'w7B8', board: 'menagerie', minutes: 1, value: 95 };
  },
  (x) => {
    const r = menRank(x); if (!r) return null;
    const lumi = num(men(x, 0)[0]), un = UNLOCK.map(([n], i) => ({ n, cost: unlockCost(i), i })).filter((u) => r >= rankFor(1, u.i) && num(men(x, 2)[u.i]) < 1 && u.cost <= lumi);
    const bo = BOOST.map(([n], i) => ({ n, i, lv: num(men(x, 3)[i]), cost: boostCost(i, num(men(x, 3)[i])) })).filter((b) => r >= rankFor(2, b.i) && b.cost <= lumi).sort((a, b) => a.cost - b.cost);
    return (un.length || bo.length) && { id: 'lumi', w: 7, when: 'now', title: un.length ? `Unlock ${un[0].n}` : 'Spend your Lumi', sub: `${fmt(lumi)} Lumi`, why: un.length ? 'You hold the price of a new Menagerie unlock.' : 'You can pay for Menagerie boosts. Mission slots and Lumi per rank grow everything after them.', list: [...un.map((u) => `Unlock ${u.n}: ${fmt(u.cost)} Lumi`), ...bo.slice(0, 6).map((b) => `${b.n}: LV ${b.lv} to ${b.lv + 1}, ${fmt(b.cost)} Lumi`)], icon: 'w7B8', board: 'menagerie', minutes: 2, value: 90 };
  },
  (x) => { const free = Math.round(sum(x.s.FarmRank?.[0]) - sum(x.s.FarmRank?.[2])); return free > 0 && { id: 'landrank', w: 6, when: 'now', title: `Spend ${plural(free, 'Land Rank point')}`, why: 'Points from your plot ranks do nothing until you place them.', icon: 'FarmCrop19', board: 'farming', minutes: 2, value: 91 }; },
  (x) => { const used = num(x.o[416]), lore = num(x.s.Spelunk?.[0]?.[3]) > 0; return lore && (used < 4 || x.resetPassed) && { id: 'exotic', w: 6, when: 'daily', title: 'Buy at the Exotic Market', why: `At least 4 purchases a day, paid with crops. ${x.resetPassed ? 'A new day has started since your save.' : `${used} used today.`}`, icon: 'Quest80', board: 'farming', minutes: 2, value: 70 }; },
  (x) => { const p = spreePlan(x); return p.list.length > 0 && { id: 'spree', w: 8, when: 'daily', title: `Buy ${plural(p.used, 'master class level')} at 80% off`, why: `Daily Shopping Spree: the first ${p.all} levels a day in Grimoire, Tesseract, Compass and the Royal Armory cost a fifth. ${x.resetPassed ? 'A new day has started since your save.' : `${p.left} left today.`}`, list: p.list.map((q) => `${q.tree}: ${q.name} ${q.from} to ${q.to}`), icon: 'TalentBook1', board: p.list[0].page, minutes: 3, value: 84 }; },
  (x) => { const n = num(x.o[154]); return n > 0 && { id: 'gilded', w: 1, when: 'now', title: `Use ${plural(n, 'Gilded Stamp')}`, why: 'A Gilded Stamp cuts the material cost of one stamp max level by 95%. Spend it on the dearest one you can carry.', icon: 'StampA25', board: 'stamps', minutes: 3, value: 88 }; },
  (x) => { const d = num(x.o[171]); return d >= 12 && { id: 'crystalisle', w: 2, when: 'now', title: 'Visit Crystal Island', why: `${d} of 14 days are stored. Days past 14 are lost.`, icon: 'PremiumGem', minutes: 3, value: 80 }; },
  (x) => { const b = bagJob(x); return b && { id: 'bags', w: 0, when: 'now', title: `Use ${b.n === 1 ? 'a bigger bag' : `${b.n} bigger bags`}`, sub: plural(b.who, 'character'), why: 'A full slot stops collecting while you are away. You can make these bags now, or hold them already.', list: b.list, icon: b.icon, board: 'bags', minutes: Math.min(10, 2 + b.n), value: 90 }; },
  (x) => {
    const l = loose(x).filter((c) => c.list.length); if (!l.length) return null;
    const n = sum(l.map((c) => c.list.length)), one = l.length === 1;
    return { id: 'loose', w: 0, when: 'now', title: n === 1 ? l[0].list[0].text : one ? `Finish setting up ${l[0].name}` : `Finish setting up ${l.length} characters`, sub: n === 1 ? l[0].name : plural(n, 'small thing'), why: 'Points nobody spent and slots nobody filled. A minute each, and they help from then on.', list: l.flatMap((c) => c.list.map((v) => `${c.name}: ${v.text}`)), icon: 'SmithingHammerChisel', who: one ? l[0].i : null, minutes: Math.min(15, 1 + n), value: 89 };
  },
];

export function ready(x, now) {
  const run = (l, kind) => l.map((r) => { try { return r(x, now); } catch { return null; } }).filter(Boolean).map((v) => ({ kind, ...v }));
  return [...run(EARLY, 'way'), ...run(RULES, 'ready')]
    .map((v) => ({ who: null, board: null, sub: '', list: [], ...v, id: `ready:${v.id}` }))
    .filter((v) => !/NaN|undefined|Infinity|\[object/.test([v.title, v.sub, v.why, ...v.list].join(' ')));
}
