// What makes a character open World 7 doors faster. Mobs here respawn slowly, so a strong enough character waits for
// them: kills follow the number of spawns on the map and the respawn speed. Your own saves are the check on that.
import { num, list } from './parse.mjs';

// mobs on the map at once (game: MapDetails); every one of them respawns in 45 seconds before bonuses
export const SPAWNS = { 301: 9, 302: 12, 303: 16, 304: 16, 305: 16, 307: 20, 308: 19, 310: 25, 311: 20, 315: 16, 316: 18, 317: 23, 318: 16, 319: 21, 320: 18, 321: 19, 322: 20, 323: 16, 324: 22, 325: 33 };
export const SOFTWARE = 7, NANO = 10; // lab chips: +15% fight AFK gain, +10% mob respawn
const RESPAWN_MERIT = 1, W7 = 6;

// worn gear: [AFK gain, mob respawn, multikill] in percent. Trophies, nametags, premium hats and capes are left out: the
// Gallery, the Hat Rack and the Cape Vine give those to every character.
const GEAR = { EquipmentHats106: [0, 0, 22], EquipmentHats119: [0, 0, 30], EquipmentHats123: [25, 0, 0], EquipmentPunching7: [0, 10, 0], EquipmentPunching8: [0, 10, 0], EquipmentPunching9: [0, 15, 0], EquipmentSword5: [0, 8, 0], EquipmentSword6: [0, 10, 0], EquipmentSword7: [0, 12, 0], EquipmentBows10: [0, 8, 0], EquipmentBows11: [0, 10, 0], EquipmentBows12: [0, 12, 0], EquipmentWands9: [0, 8, 0], EquipmentWands10: [0, 10, 0], EquipmentWands11: [0, 12, 0], EquipmentShirts36: [0, 8, 0], EquipmentShirts38: [0, 0, 16], EquipmentShirts39: [0, 0, 25], EquipmentShirts41: [20, 0, 0], EquipmentPants27: [0, 4, 0], EquipmentPants30: [0, 0, 14], EquipmentPants31: [0, 0, 20], EquipmentPants32: [15, 0, 0], EquipmentShoes38: [0, 0, 12], EquipmentShoes40: [0, 0, 20], EquipmentShoes41: [10, 0, 0], EquipmentPendant6: [8, 0, 0], EquipmentPendant21: [0, 10, 0], EquipmentPendant22: [0, 0, 30], EquipmentPendant24: [0, 3, 0], EquipmentPendant25: [0, 5, 0], EquipmentPendant28: [0, 5, 0], EquipmentPendant30: [25, 20, 0], EquipmentPendant31: [0, 20, 0], EquipmentRings13: [2, 0, 0], EquipmentRings28: [2, 0, 0], EquipmentRings35: [4, 0, 0], EquipmentKeychain16: [0, 0, 12], EquipmentKeychain19: [5, 0, 0], EquipmentKeychain22: [0, 6, 0] };

const chips = (s, c) => list(s.Lab?.[1 + c]).slice(0, 7).map((v) => num(v, -1));
// the setup one character wore in one save
export function setup(s, c) {
  const t = [0, 0, 0], mods = s[`EMm0_${c}`] || {};
  list(list(s[`EquipOrder_${c}`])[0]).forEach((raw, k) => {
    const g = GEAR[raw]; if (g) g.forEach((v, i) => { t[i] += v; });
    if ((k > 7 && k !== 9 && k !== 11) || !mods[k]) return; // stones add to the item's bonus
    for (const q of ['UQ1', 'UQ2']) { const x = String(mods[k][`${q}txt`] || ''), i = /RESPAWN/.test(x) ? 1 : /MULTIKILL/.test(x) ? 2 : /(ALL|FIGHT)_AFK/.test(x) ? 0 : -1; if (i >= 0 && g) t[i] += num(mods[k][`${q}val`]); }
  });
  const l = chips(s, c);
  return { afk: t[0] + (l.includes(SOFTWARE) ? 15 : 0), resp: t[1] + 10 * l.filter((v) => v === NANO).length, mk: t[2] };
}

// ---- respawn in World 7: 65% of the usual bonuses, plus the Big Fish and the merit in full
// 15 is added for the parts not read here (star signs, the shrine's card), so a gain is never overstated
export function respawnBonus(s, c) {
  const sh = list(s.Shrine?.[7]), lv = num(sh[3]), shrine = lv > 0 && (num(s.Sailing?.[3]?.[0]) > 0 || num(sh[0]) >= 300) ? 4 + lv : 0;
  const fish = num(s.Spelunk?.[11]?.[0]);
  return 0.65 * (setup(s, c).resp + shrine + (num(s.Holes?.[13]?.[44]) > 0 ? 10 : 0) + 15) + (10 * fish) / (100 + fish) + num(s.TaskZZ2?.[W7]?.[RESPAWN_MERIT]);
}
const gain = (s, c, add) => 1 + add / (100 + respawnBonus(s, c));

// ---- upgrades for a team, each with how much faster every character gets
const SPARE = [5, 0, 13, 11, 8, 3]; // chips that do nothing for a fight, best to take out first
const CHIPNAME = ['Grounded Nanochip', 'Grounded Motherboard', 'Grounded Software', 'Grounded Processor', 'Potato Chip', 'Conductive Nanochip', 'Conductive Motherboard', 'Conductive Software', 'Conductive Processor', 'Chocolatey Chip', 'Galvanic Nanochip', 'Galvanic Motherboard', 'Galvanic Software', 'Galvanic Processor'];
export function upgrades(s, team, hold) {
  const out = [], all = Array.from({ length: s.charCount }, (_, c) => chips(s, c));
  const used = (i) => all.reduce((t, l) => t + l.filter((v) => v === i).length, 0), fights = (c) => /^w7/.test(String(s[`AFKtarget_${c}`]));
  // whoever sets the date gets the chip first
  const free = { [SOFTWARE]: num(s.Lab?.[15]?.[SOFTWARE]) - used(SOFTWARE), [NANO]: num(s.Lab?.[15]?.[NANO]) - used(NANO) }, taken = new Set();
  for (const c of [...team].sort((a, b) => (b === hold) - (a === hold))) {
    if (all[c].length < 7 || all[c].includes(NANO)) continue;
    const room = all[c].map((v, k) => ({ v, k })).filter((e) => e.v < 0 || SPARE.includes(e.v)).sort((a, b) => (a.v < 0 ? -1 : SPARE.indexOf(a.v)) - (b.v < 0 ? -1 : SPARE.indexOf(b.v))), put = [];
    if (!room.length) continue;
    const donor = free[NANO] > 0 ? null : all.findIndex((l, d) => !team.includes(d) && !fights(d) && !taken.has(d) && l.includes(NANO));
    if (donor === -1) continue;
    put.push(NANO); if (donor == null) free[NANO]--; else taken.add(donor);
    if (room.length > 1 && !all[c].includes(SOFTWARE) && (donor == null ? free[SOFTWARE]-- > 0 : all[donor].includes(SOFTWARE))) put.push(SOFTWARE);
    out.push({ id: `chip:${c}`, chip: { to: c, from: donor, put: put.map((i) => ({ i, name: CHIPNAME[i] })), out: room.slice(0, put.length).filter((e) => e.v >= 0).map((e) => CHIPNAME[e.v]) }, boost: { [c]: gain(s, c, 6.5) } });
  }
  const lv = num(s.TaskZZ2?.[W7]?.[RESPAWN_MERIT]), pts = num(s.TaskZZ4?.[W7 + 1]), left = pts > 0 ? Math.min(10 - lv, pts) : 10 - lv; // one point a level
  if (left > 0) out.push({ id: 'merit', merit: { lv, to: lv + left, max: 10 }, cost: left, held: pts, boost: Object.fromEntries(team.map((c) => [c, gain(s, c, left)])) });
  return out;
}

// ---- what past changes did. `rows` are the measured stretches in time order; speed is compared per spawn.
const mid = (l) => { const v = [...l].sort((a, b) => a - b), k = v.length >> 1; return v.length % 2 ? v[k] : (v[k - 1] + v[k]) / 2; };
export function lessons(rows) {
  const last = {}, kinds = { reach: [], multi: [], none: [] };
  for (const r of rows) {
    const n = SPAWNS[r.m]; if (!n || r.hours < 6 || !r.set) continue;
    const v = r.kills / r.hours / n, p = last[r.c]; last[r.c] = { v, set: r.set };
    if (!p) continue;
    const near = r.set.afk + r.set.resp - p.set.afk - p.set.resp, mk = r.set.mk - p.set.mk, x = v / p.v;
    if (near >= 10) kinds.reach.push(x); else if (Math.abs(near) < 10 && mk >= 15) kinds.multi.push(x); else if (Math.abs(near) < 10 && Math.abs(mk) < 15) kinds.none.push(x);
  }
  return Object.entries(kinds).filter(([, l]) => l.length >= 3).map(([kind, l]) => ({ kind, times: l.length, mid: mid(l), low: Math.min(...l), high: Math.max(...l) }));
}
