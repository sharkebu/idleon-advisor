// What the damage calculation means for each character: which maps it farms at full speed, where its damage falls short,
// and how well the formula agreed with the kills between your own saves. The numbers come from fight/run.mjs, which asks
// the installed game's formula; without the game on this PC there is nothing to show and nothing is estimated here.
import { num } from './parse.mjs';
import { WORLD } from './world.mjs';
import { samples } from './goal.mjs';

const FRESH = 5 * 864e5; // older kills were made by a weaker character
export const FULL = 0.95; // counts as full speed: the mobs' respawn sets the pace, not your damage
const name = (m) => WORLD.mapNames[m] || `Map ${m}`;
const median = (l) => { const s = [...l].sort((a, b) => a - b), k = s.length >> 1; return s.length % 2 ? s[k] : (s[k - 1] + s[k]) / 2; };

export function damageView(fight, sums = [], at = []) {
  if (!fight || fight.state === 'no-game') return null;
  const base = { state: fight.state, error: fight.error || null, old: !!fight.old, lacks: fight.lacks || [], chars: [], check: null };
  if (!fight.chars) return base;
  base.chars = fight.chars.map((c, i) => {
    const maps = c.maps.filter((v) => !/^unused|filler/i.test(name(v.m))).map((v) => ({ ...v, name: name(v.m), here: at[i] === v.m })).sort((a, b) => a.hp - b.hp || a.m - b.m);
    const full = maps.filter((v) => v.share >= FULL), next = maps.find((v) => v.share < FULL) || null;
    return { i, avg: c.avg, max: c.max, talents: c.talents || [], maps, deepest: full.at(-1) || null, next };
  });
  // the newest measured stretch of every character on a map it farms at full speed, against the formula
  const seen = new Set(), off = [], since = Math.max(0, ...sums.map((s) => num(s.time))) - FRESH;
  for (const s of samples(sums).sort((a, b) => b.t - a.t)) {
    if (s.hours < 6 || s.t < since || seen.has(s.c)) continue; seen.add(s.c);
    const v = base.chars[s.c]?.maps.find((q) => q.m === s.m); if (v && v.share >= FULL && num(v.perHour) > 0) off.push(Math.abs(v.perHour * s.hours / s.kills - 1));
  }
  if (off.length >= 3) base.check = { n: off.length, typical: median(off), worst: Math.max(...off) };
  return base;
}
