// Measured speed: how fast each character opens its portals and how fast items pile up, from the saves you already have.
import { num, list } from './parse.mjs';
import { owned } from './coach.mjs';
import { WORLD, node } from './world.mjs';

const D = 864e5;
// what one save records for later: every character's map and the portal kills left there, and item totals
export function track(s) {
  const chars = Array.from({ length: s.charCount }, (_, c) => { const m = num(s[`CurrentMap_${c}`], -1); return { m, left: list(list(s[`KLA_${c}`])[m]).map((v) => Math.round(num(v))) }; });
  const own = {};
  for (const [raw, q] of Object.entries(owned(s))) if (q.total >= 1) own[raw] = Math.round(q.total);
  return { chars, own };
}

// kills per day on the map a character stands on now: the newest pair of saves where it stood there in both
function killRate(sums, c) {
  const l = sums.filter((x) => x.track?.chars?.[c]), now = l.at(-1);
  if (!now) return null;
  const m = now.track.chars[c].m;
  for (let k = l.length - 2; k >= 0; k--) {
    const a = l[k].track.chars[c], days = (now.time - l[k].time) / D;
    if (a.m !== m) break;
    if (days < 0.5) continue;
    const done = num(a.left[0]) - num(now.track.chars[c].left[0]);
    return done > 0 ? { perDay: done / days, days } : { perDay: 0, days };
  }
  return null;
}

const UNUSED = /^(unused|filler)?\s*$/i;
const DEST = () => WORLD.portalDest || {};
// Every character's portal situation on the map it stands on, with a time estimate from its own measured pace.
export function portals(s, C, sums) {
  return Array.from({ length: s.charCount }, (_, c) => {
    const m = num(s[`CurrentMap_${c}`], -1), row = list(list(s[`KLA_${c}`])[m]), reqs = list(C.mapPortals?.[m]), dest = DEST()[m] || [];
    const exits = dest.map((to, d) => ({ to, toName: WORLD.mapNames[to] || '', req: num(reqs[d]), left: Math.max(0, num(row[d])) })).filter((e) => e.req > 0 && e.to !== m && !UNUSED.test(e.toName));
    const open = exits.filter((e) => e.left > 0).sort((a, b) => a.left - b.left), rate = killRate(sums, c);
    const next = open[0] || null;
    return { i: c, map: m, mapName: WORLD.mapNames[m] || '', w: node('map:' + m)?.w ?? null, exits, next, rate, eta: next && rate?.perDay > 0 ? next.left / rate.perDay : null };
  });
}

// Every W7 map against every character: opened, in progress, or not reached.
export function w7grid(s, C) {
  const maps = Object.keys(WORLD.mapNames).map(Number).filter((m) => m >= 300 && m < 350 && !UNUSED.test(WORLD.mapNames[m] || '') && !/filler/i.test(WORLD.mapNames[m])).sort((a, b) => a - b);
  return {
    maps: maps.map((m) => ({ m, name: WORLD.mapNames[m], req: list(C.mapPortals?.[m]).map((v) => num(v)), dest: DEST()[m] || [] })),
    chars: Array.from({ length: s.charCount }, (_, c) => ({ i: c, at: num(s[`CurrentMap_${c}`], -1), cells: maps.map((m) => { const r = list(list(s[`KLA_${c}`])[m]); return r.length ? r.map((v) => Math.round(num(v))) : null; }) })),
  };
}

// Goals the player set: amount now, measured pace, and days left at that pace.
export function goals(s, sums, wanted) {
  const own = owned(s), l = sums.filter((x) => x.track?.own);
  return Object.entries(wanted || {}).map(([raw, target]) => {
    const have = Math.round(own[raw]?.total || 0), n = node('item:' + raw);
    let rate = null;
    const now = l.at(-1), base = [...l].reverse().find((x) => now && now.time - x.time >= 2 * D) || (l.length > 1 ? l[0] : null);
    if (now && base && now !== base) { const days = (now.time - base.time) / D; rate = { perDay: (num(now.track.own[raw]) - num(base.track.own[raw])) / days, days }; }
    return { raw, name: n?.n || raw, icon: n?.i || '', target, have, rate, eta: rate?.perDay > 0 && have < target ? (target - have) / rate.perDay : null };
  });
}

// Doors a Wind Walker can buy in the Compass, and the W7 damage checks worth doing first.
const DUST = ['Stardust', 'Moondust', 'Solardust', 'Cooldust', 'Novadust'];
export function w7help(s, C) {
  const bought = new Set(list(s.Compass?.[2]).map(String)), cost = (m, d) => {
    const w = Math.floor(m / 50), req = num(list(C.mapPortals?.[m])[d]);
    const v = 3 * (25 + 5 * m + req * Math.pow(1.3, (m - 50 * w) * Math.min(1, w + 0.2)) * Math.pow(4, w));
    return v < 2e9 ? Math.ceil(v) : 2e9;
  };
  const type = (m) => Math.min(Math.floor(m / 100) + Math.floor(m / 249), 3), held = (t) => num(s.opt?.[357 + t]);
  const doors = [];
  for (const [m, dest] of Object.entries(WORLD.portalDest || {})) {
    const map = +m; if (map < 300 || map >= 350) continue;
    list(dest).forEach((to, d) => {
      if (!(to > 0 && to !== map && num(list(C.mapPortals?.[map])[d]) > 0)) return;
      // only doors some character still has to open: the characters that reached the map and have kills left on it
      const need = Array.from({ length: s.charCount }, (_, c) => list(list(s[`KLA_${c}`])[map])).filter((r) => r.length && num(r[d]) > 0).length;
      if (need) doors.push({ map, d, to, from: WORLD.mapNames[map], toName: WORLD.mapNames[to] || '', cost: cost(map, d), dust: DUST[type(map)], bought: bought.has(`${map}_${d}`), need });
    });
  }
  const hasWW = Array.from({ length: s.charCount }, (_, c) => C.classes[num(s[`CharacterClass_${c}`])]).includes('Wind Walker');
  // damage checks: each value read from the save, with the bar it is measured against
  const sushi = (() => { let n = 0; for (const v of list(s.Sushi?.[5])) { if (num(v, -1) < 0) break; n++; } return n; })();
  // best Killroy kills summed over the monster rooms (not the summoning stones), then x^0.4
  const kr = Math.pow(Object.entries(s.KRbest || {}).filter(([k]) => !/^Summz/.test(k)).reduce((t, [, v]) => t + Math.max(0, num(v)), 0), 0.4);
  const checks = [
    { what: 'Killroy damage multiplier', cur: Math.min(3, 1 + Math.floor(kr) / 100), goal: 3, unit: 'x', how: 'Run Killroy every week with your strongest characters. Better best scores raise a total damage multiplier, capped at x3.' },
    { what: 'Unique sushi in a row', cur: sushi, goal: 50, unit: '', how: 'At 50 unique sushi in a row the Sushi Station adds a total damage multiplier. Make new tiers at the Sushi Station.' },
    { what: 'Mr Minehead opponents beaten', cur: num(s.Research?.[7]?.[4]), goal: 32, unit: '', how: 'Each win in Depth Charge raises Minehead damage bonuses. Use the daily tries.' },
    { what: 'Weekly Battle damage buff', cur: 1 + Math.min(150, num(s.WeeklyBoss?.g)) / 100, goal: 2.5, unit: 'x', how: 'A buff from the Weekly Battle in World 2. It lasts for the week and stacks up to x2.5, so repeat the daily fight and pick the action that gives it.' },
    { what: 'Big Fish: Murder One', cur: num(list(s.Spelunk?.[11])[1]), goal: 100, unit: '', how: 'At the Advice Fish in Doodle Reef (left side, down the coral steps). Up to +10% W7 kill per kill, so portals open faster. It costs coins.' },
  ];
  return { doors, hasWW, dust: DUST.map((n, t) => ({ n, held: held(t) })), checks };
}
