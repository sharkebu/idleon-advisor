// The Tome: the game's own account score. 124 metrics, each with an official scoring curve.
// This is the fairest "where am I behind" ruler there is, because every player is scored on it.
import { num, sum, list, maxOf, lavaLog } from './parse.mjs';

export const SKILLS = ['Character', 'Mining', 'Smithing', 'Chopping', 'Fishing', 'Alchemy', 'Catching', 'Trapping', 'Construction', 'Worship', 'Cooking', 'Breeding', 'Laboratory', 'Sailing', 'Divinity', 'Gaming', 'Farming', 'Sneaking', 'Summoning', 'Spelunking', 'Research'];

export function pct(b, q) {
  q = num(q);
  if (b.x2 === 0) return q < 0 ? 0 : Math.pow((1.7 * q) / (q + b.x1), 0.7);
  if (b.x2 === 1) return (2.4 * lavaLog(q)) / (2 * lavaLog(q) + b.x1);
  if (b.x2 === 2) return Math.min(1, q / b.x1);
  if (b.x2 === 3) return q > 5 * b.x1 ? 0 : Math.pow((1.2 * (6 * b.x1 - q)) / (7 * b.x1 - q), 5);
  if (b.x2 === 4) { const m = Math.min(b.x1, q); return Math.pow((2 * m) / (m + b.x1), 0.7); }
  return 0;
}
export const maxPts = (b) => Math.ceil(({ 0: Math.pow(1.7, 0.7), 1: 1.2, 2: 1, 3: 1.1512569953, 4: 1 }[b.x2] ?? 0) * b.x3);

// tiers: stars the account can reach, 4 plus the Ruby (rift 45) and Majestic (Spelunking) unlocks
export function cardStars(perTier, amount, name, five, six, tiers = 6) {
  if (amount <= 0) return -1;
  let lv = 0;
  for (let i = 0; i < tiers; i++) {
    const need = name === 'Boss3B' ? 1.5 * Math.pow(i + 1 + Math.floor(i / 3), 2)
      : perTier * Math.pow(i + 1 + (Math.floor(i / 3) + (16 * Math.floor(i / 4) + 100 * Math.floor(i / 5))), 2);
    if (amount > need) lv = i + 2;
  }
  if (six && lv < 7) return 6;
  if (five && lv < 6) return 5;
  return lv > 0 ? lv - 1 : 0;
}

export const shinyLevel = (progress, cap = 20) => {
  const p = num(progress);
  if (!p) return 0;
  let lv = 1;
  for (let i = 0; i < cap - 1; i++) if (p > Math.floor((1 + Math.pow(i + 1, 1.6)) * Math.pow(1.7, i + 1))) lv = i + 2;
  return lv;
};
export const shinyCap = (s) => (num(s.Menagerie?.[2]?.[11]) >= 1 ? 30 : 20);
export const breedLevel = (v) => Math.min(9, Math.floor(Math.pow(Math.log(Math.max(1, Math.pow(num(v) + 1, 0.725))), 0.8)) + 1);

// Kills per map across every character: portal requirement minus what is left on the counter.
export function mapKills(s, C) {
  const out = {};
  for (let c = 0; c < s.charCount; c++)
    list(s[`KLA_${c}`]).forEach((row, m) => {
      const req = num(list(C.mapPortals?.[m])[0]);
      out[m] = (out[m] || 0) + Math.max(0, req - num(row?.[0]));
    });
  return out;
}

export function tomeQuantities(s, C) {
  const o = s.opt;
  const chars = Array.from({ length: s.charCount }, (_, i) => i);
  const spelunk = s.Spelunk || [], research = s.Research || [], holes = s.Holes || [], ninja = s.Ninja || [], breeding = s.Breeding || [];
  const x = holes[11] || [];
  const starCards = String(o[155] || ''), sixCards = String(o[603] || '');
  const cards = s.Cards0 || {};
  const cardTiers = 4 + (num(s.Rift?.[0]) >= 45) + (num(list(spelunk[0])[2]) >= 1);
  let cardLv = 0;
  for (const k in C.cards) {
    const st = cardStars(C.cards[k][0], num(cards[k]), k, starCards.split(',').includes(k), sixCards.split(',').includes(k), cardTiers);
    if (st >= 0) cardLv += st + 1;
  }
  const bestTalent = {};
  chars.forEach((c) => { for (const [k, v] of Object.entries(s[`SM_${c}`] || {})) bestTalent[k] = Math.max(bestTalent[k] || 0, num(v)); });
  const quests = new Set();
  chars.forEach((c) => { for (const [k, v] of Object.entries(s[`QuestComplete_${c}`] || {})) if (num(v) === 1) quests.add(k); });
  const looty = list(s.Cards1);
  const has = (t) => looty.filter((n) => String(n).includes(t)).length;
  const kills = mapKills(s, C);
  const skills = chars.reduce((t, c) => t + sum(list(s[`Lv0_${c}`]).slice(1, 21).map((v) => Math.max(0, num(v)))), 0);
  const starPts = Math.max(...chars.map((c) => Object.entries(s[`SL_${c}`] || {}).reduce((t, [k, v]) => t + (+k >= 615 ? num(v) : 0), 0)));
  const shiny = breeding.slice(22, 26), cap = shinyCap(s);
  let shinyTot = 0, breedTot = 0;
  C.pets.forEach((w, wi) => w.forEach((_, pi) => {
    shinyTot += Math.max(1, shinyLevel(shiny[wi]?.[pi], cap));
    breedTot += breedLevel(breeding[13 + wi]?.[pi]);
  }));
  const powers = [s.Pets, s.PetsStored].flatMap((p) => list(p).map((r) => num(r?.[2])));
  const fam = list(s.Summon?.[4]).reduce((a, v, i) => ({ t: a.t + a.m * num(v), m: a.m * (i + 3) }), { t: 0, m: 1 }).t;
  const tott = list(s.ChestOrder).reduce((t, n, i) => t + (n === 'Critter11A' ? num(s.ChestQuantity?.[i]) : 0), 0);
  const rankIdx = C.dungeonRankReq.findIndex((r) => num(o[71]) < r);
  const uniq = list(research && s.Sushi?.[5]);
  let sushi = 0; uniq.forEach((v, i) => { if (num(v, -1) >= 0) sushi = i + 1; });
  const outposts = list(s.RoyalMaps).filter((m) => Array.isArray(m) && m.length >= 3);
  const floors = num(o[232]) > 0 ? 12 * num(o[232]) : 12;

  return [
    Object.values(s.StampLv || {}).reduce((t, g) => t + sum(g), 0),
    maxOf(chars.map((c) => list(s[`StatueLevels_${c}`]).reduce((t, r) => t + num(r?.[0]), 0))),
    cardLv,
    sum(Object.values(bestTalent)),
    quests.size,
    sum(chars.map((c) => s[`Lv0_${c}`][0])),
    list(s.TaskZZ1).reduce((t, w) => t + sum(list(w).slice(0, 8)), 0),
    list(s.AchieveReg).filter((v) => num(v) === -1).length,
    Math.max(num(o[198]), num(s.MoneyBANK)), o[208], has('Trophy'), skills, o[201], s.TaskZZ0?.[0]?.[2], o[172], starPts,
    1 / num(o[202], 1), rankIdx < 0 ? C.dungeonRankReq.length : rankIdx, o[200],
    list(s.SSprog).filter((r) => num(r?.[1]) === 1).length, o[203], has('Obol'),
    list(s.CauldronInfo).slice(0, 4).reduce((t, c) => t + sum(c), 0), sum(s.CauldronInfo?.[4]),
    list(s.CauldronP2W?.[4]).reduce((t, v, i) => t + (i % 2 ? num(v) + 1 : 0), 0),
    o[199], Math.round(num(s.CYDeliveryBoxComplete)) + Math.round(num(s.CYDeliveryBoxStreak)) + Math.round(num(s.CYDeliveryBoxMisc)),
    o[204], o[205], o[206], 1000 - num(o[207]), o[211], o[212], o[213], o[214], o[215], o[209],
    sum(s.TotemInfo?.[0]),
    C.deathNote.reduce((t, d) => t + Math.ceil(lavaLog(kills[C.mapEnemies[d.raw]])), 0)
      + list(ninja[105]).reduce((t, v) => t + Math.ceil(lavaLog(v)), 0),
    Object.entries(s.WeeklyBoss || {}).filter(([k, v]) => k.startsWith('d_') && num(v) === -1).length,
    list(s.Refinery).slice(3, 9).reduce((t, r) => t + num(r?.[1]), 0),
    sum(s.Atoms), sum(list(s.Tower).slice(0, 27)), tott, o[224], s.Rift?.[0], maxOf(powers), 1000 - num(o[220]),
    list(s.Cooking).reduce((t, k) => t + num(k?.[6]) + num(k?.[7]) + num(k?.[8]), 0),
    shinyTot, sum(s.Meals?.[0]), breedTot, list(s.Lab?.[15]).reduce((t, v) => t + Math.max(0, num(v)), 0),
    sum(list(s.FamValColosseumHighscores).slice(1, 7)), o[217], num(o[69]) < 2 ? 0 : list(s.StuG).filter((v) => num(v) >= 2).length, 1000 - num(o[218]),
    list(s.Boats).reduce((t, b) => t + num(b?.[3]) + num(b?.[5]), 0), Math.max(0, num(s.Divinity?.[25]) - 10),
    s.GamingSprout?.[28]?.[1], sum(s.Sailing?.[3]), s.Sailing?.[1]?.[0],
    maxOf(list(s.Captains).slice(0, 30).map((c) => c?.[3])), Math.max(num(s.GamingSprout?.[32]?.[1]), num(o[210])), s.Gaming?.[8],
    looty.length, s.Gaming?.[0], Math.pow(2, num(o[219])), Object.keys(s.FarmCrop || {}).length, sum(ninja[104]),
    sum(s.Summon?.[0]), list(s.Summon?.[1]).length + num(o[319]), floors, fam, String(ninja[102]?.[9] || '').length,
    sum(list(s.FamValMinigameHiscores).slice(0, 4)) + num(o[99]), sum(s.PrayOwned), sum(s.FarmRank?.[0]), o[221], o[222],
    sum(list(s.ArcadeUpg).slice(0, C.arcade.length)), Math.min(1500, num(s.UpgVault?.[57]) * num(C.vault[57]?.x5, 1)),
    sum([65, 66, 67, 68, 69, 70].map((i) => x[i])), list(holes[9]).reduce((t, v) => t + Math.ceil(lavaLog(v)), 0), sum(holes[1]),
    o[262], o[279], x[73], x[74], x[75], o[356], x[8],
    [1, 3, 5, 7].reduce((t, i) => t + Math.round(Math.max(0, num(x[i]))), 0), sum(holes[7]),
    Math.round(Math.min(12, num(o[353])) + 1), o[369], summonStoneKills(s),
    sum(spelunk[13]), maxOf(spelunk[1]), sum(ninja[103]), o[445], o[446], maxOf(spelunk[2]),
    list(spelunk[5]).reduce((t, v) => t + Math.max(0, num(v)), 0), list(spelunk[6]).length,
    maxOf(chars.map((c) => s[`Lv0_${c}`][19])), o[443], has('EquipmentNametag'), s.Bubba?.[1]?.[8], list(spelunk[46]).length,
    research[7]?.[4], list(research[11]).length, sum(research[9]), o[498], sum(research[0]), sum(research[12]), sushi, o[594],
    list(s.RoyalG?.[0]).reduce((t, v) => t + Math.max(0, num(v)), 0), outposts.length, sum(s.RoyalG?.[5]),
    research[7]?.[9], s.Menagerie?.[0]?.[2], sum(s.Menagerie?.[3]),
  ].map((v) => num(v));
}

export const summonStoneKills = (s) => Array.from({ length: 8 }, (_, i) => num(s.KRbest?.[`SummzTrz${i}`])).reduce((a, b) => a + b, 0);

export const TOP_LABELS = ['0.1%', '0.5%', '1%', '5%', '10%', '25%', '50%', '60%', '70%', '80%', '90%', '95%'];

export function tome(s, C, cutoffs) {
  const q = tomeQuantities(s, C);
  const acct = q[5];
  const rows = C.tome.map((b, i) => {
    const locked = acct < b.req;
    const p = locked ? 0 : pct(b, q[i]);
    const points = Math.ceil(p * b.x3), max = maxPts(b);
    return { i, name: b.name, q: q[i], points, max, locked, req: b.req, frac: max ? points / max : 0, left: max - points, curve: b.x2, x1: b.x1 };
  });
  const total = rows.reduce((t, r) => t + r.points, 0);
  const tops = list(cutoffs).map((v) => num(v)).sort((a, b) => b - a);
  let rank = tops.findIndex((v) => total >= v);
  return {
    rows, total, max: rows.reduce((t, r) => t + r.max, 0), tops,
    rank: rank >= 0 ? TOP_LABELS[rank] : null, rankIndex: rank,
    next: rank > 0 ? { label: TOP_LABELS[rank - 1], score: tops[rank - 1], need: tops[rank - 1] - total } : null,
  };
}

// What quantity is needed for a bump of `pts` Tome points on this row (binary search on the curve).
export function quantityForPoints(b, q, pts) {
  const cur = Math.ceil(pct(b, q) * b.x3), goal = cur + pts;
  if (goal > maxPts(b)) return null;
  if (b.x2 === 3) {
    let lo = 0, hi = q;
    for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (Math.ceil(pct(b, m) * b.x3) >= goal) lo = m; else hi = m; }
    return lo > 0 ? lo : null;
  }
  let hi = Math.max(1, q);
  for (let i = 0; i < 400 && Math.ceil(pct(b, hi) * b.x3) < goal; i++) hi *= 1.5;
  if (Math.ceil(pct(b, hi) * b.x3) < goal) return null;
  let lo = q;
  for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (Math.ceil(pct(b, m) * b.x3) >= goal) hi = m; else lo = m; }
  return hi;
}
