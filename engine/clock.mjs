// The clock: what has filled up since the save, and what comes next. Two kinds of times, and the page says which is which:
// a timer runs on the game's own clock, so its end is exact. A bar has a pace, measured between two of your own saves.
// Nothing is guessed: a bar without two saves to measure has no time and is left out.
import { num, list, sum } from './parse.mjs';
import { traps, refinery, builds, flagged } from './boards/w3.mjs';
import { mons, layers, grotto, villReq, VILL } from './boards/w5.mjs';
import { shelf } from './boards/library.mjs';
import { happyTimes, questRows } from './boards/acct.mjs';
import { events } from './boards/live.mjs';
import { reached } from './early.mjs';

const H = 36e5;
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

// ---- exact timers: { id, name, note, icon, board, at }
const TIMERS = [
  (x, t) => {
    const by = {}; // traps set at the same time come up together, whoever set them
    for (const v of traps(x)) { const g = (by[Math.round(v.left / 1800)] ||= { left: 0, n: 0, raw: v.raw, who: new Set() }); g.left = Math.max(g.left, v.left); g.n++; g.who.add(v.c.i); }
    return Object.values(by).map((g) => ({ id: `traps:${Math.round(g.left / 60)}`, name: plural(g.n, 'trap'), act: `${g.who.size === 1 ? `Set by ${x.chars[[...g.who][0]].name}` : `Set by ${g.who.size} characters`}. A full trap earns nothing until you collect it.`, icon: g.raw, board: 'trapping', who: g.who.size === 1 ? [...g.who][0] : null, at: t + g.left * 1000 }));
  },
  (x, t) => mons(x).filter((m) => m.open).map((m) => ({ id: `monument:${m.t}`, name: `${m.n} monument`, act: 'From then on its reward grows slowly, so play a story.', icon: 'StampA1', board: 'cavern-monuments', at: t + (m.lin - m.sec) * 1000 })),
  (x, t) => (num(x.s.GamingSprout?.[30]?.[0]) > 0 ? { id: 'log', name: 'Log minigame', act: 'Play it in the Gaming garden.', icon: 'ClassIcons56', board: 'gaming', at: t + (8e4 - num(x.s.GamingSprout[30][1])) * 1000 } : null),
  (x, t) => x.chars.filter((c) => list(x.s[`Prayers_${c.i}`]).some((p) => /^Unending Energy/.test(x.C.prayers?.[num(p, -1)]?.name || '')) && num(x.s[`PTimeAway_${c.i}`]) > 0).map((c) => ({ id: `energy:${c.i}`, name: `${c.name} stops earning`, act: 'Its prayer Unending Energy pays for 10 hours of AFK at most. Log in on it.', icon: 'Soul1', board: 'prayers', who: c.i, at: num(x.s[`PTimeAway_${c.i}`]) * 1e6 + 10 * H })),
  (x, t) => (num(x.s.TimeAway?.ShopRestock) > 0 ? { id: 'reset', name: 'Daily reset', act: 'Shops, daily tasks and daily tries start over.', icon: 'Timecandy1', board: 'tasks', at: t + num(x.s.TimeAway.ShopRestock) * 1000, every: 24 * H } : null),
  (x, t) => (num(x.s.TimeAway?.PostOfficeRefresh) > 0 && reachedW(x) >= 2 ? { id: 'post', name: 'New post office orders', act: 'Fill them from storage.', icon: 'DeliveryBox', board: 'post-office', at: t + num(x.s.TimeAway.PostOfficeRefresh) * 1000, every: 24 * H } : null),
];
// the same for everybody, so they do not depend on the save's age
const WORLDWIDE = [
  (x, now) => events(x, now, 24 * 7).filter((e) => Math.floor(e.map / 50) + 1 <= reachedW(x)).slice(0, 2).map((e) => ({ id: `event:${e.at}`, name: e.name, act: 'A random event. It lasts until the hour ends.', icon: e.icon, board: 'random-events', at: e.at, end: e.at + H, map: e.map })),
  (x, now) => (num(x.o[71]) > 0 ? happyTimes(x).filter((v) => v + H > now).slice(0, 1).map((v) => ({ id: 'happy', name: 'Dungeon Happy Hour', act: 'Use your boosted runs now.', icon: 'LootDice', board: 'dungeons', at: v, end: v + H })) : null),
];

// ---- bars: { id, name, act, icon, board, cur, goal, lv, steady }. lv changes when the bar was emptied or raised in between.
// steady: its pace holds from day to day. Checked on a month of real saves: the Equinox bar hit every time and villagers
// came out 3% low, while salts (they run dry) and cavern layers (someone has to stand there) could not be told in advance.
// Those two only show up once they are full. Cog flags came out 9% early at the median; builds move with the cogs around them,
// so they too wait until they are full.
export const BARS = [
  (x) => { const tot = Math.min(1000, sum(list(x.s.Dream).slice(2, 16))); return tot > 0 && num(x.s.Dream[0]) >= 0 ? { id: 'equinox', name: 'Equinox bar', act: 'Take an upgrade. A full bar stands still.', icon: 'ClassIcons55', board: 'equinox', steady: true, cur: num(x.s.Dream[0]), goal: (120 + 40 * tot) * 1.02 ** tot, lv: tot } : null; },
  (x) => VILL.slice(0, 5).map((v, i) => ({ id: `villager:${i}`, name: `${v[0]}, ${v[1]}`, act: 'Click this villager in the Caverns village to level it up.', icon: 'EquipmentStatues29', board: 'cavern-village', steady: true, cur: num(x.s.Holes?.[2]?.[i]), goal: villReq(num(x.s.Holes?.[1]?.[i]), i), lv: num(x.s.Holes?.[1]?.[i]) })).filter((v) => v.lv > 0),
  (x) => refinery(x).filter((r) => r.open && r.on).map((r) => ({ id: `salt:${r.i}`, name: r.name, act: `Rank it up to ${r.rank + 1}, if the salt before it can pay the higher cost.`, icon: r.raw, board: 'refinery', cur: r.power, goal: r.cap, lv: r.rank })),
  (x) => layers(x).filter((l) => l.open).map((l) => ({ id: `layer:${l.t}`, name: `${l.name}, layer ${l.lv + 1}`, act: 'Break the layer for opals.', icon: 'HoleGshape0', board: 'caverns', cur: l.have, goal: l.req, lv: l.lv })),
  (x) => flagged(x).map((v) => ({ id: `flag:${v.i}`, name: `Cog square ${v.k}`, act: 'The flag opened it. Put a tiny cog there and move the flag.', icon: 'SmithingHammerChisel', board: 'cogs', steady: true, cur: v.cur, goal: v.goal, lv: 0 })),
  (x) => builds(x).filter((b) => !b.paid).map((b) => ({ id: `build:${b.i}`, name: `${b.name} ${b.lv + 1}`, act: 'The build is finished and waits for its salt.', icon: b.salt, board: 'buildings', cur: b.prog, goal: b.req, lv: b.lv })),
  (x) => { const g = grotto(x); return g.k > 0 ? { id: 'grotto', name: 'Grotto monarch', act: 'Enough kills are in. Fight it for an opal.', icon: 'HoleGshape0', board: 'caverns', cur: g.k, goal: g.need, lv: g.n } : null; },
];
// switched on, but a material is out. In a month of saves such a salt gained nothing until the next save two times in three;
// the rest were fed by the salt before them, so the page says short, not stopped
const dry = (x) => { const l = refinery(x).filter((r) => r.open && r.on && r.power < r.cap && r.cycles < 1); return l.length ? [{ id: 'dry', tag: 'Short', name: `${l.length === 1 ? l[0].name : plural(l.length, 'salt')} ran short`, act: l.map((r) => `${r.name} is on without enough ${r.need.filter((n) => n.have < n.qty).map((n) => x.item(n.raw)).join(' and ')}.`).join(' '), icon: l[0].raw, board: 'refinery' }] : []; };
const books = (x) => { const s = shelf(x); return s.open && s.books > 0 ? [{ id: 'books', name: `${plural(s.books, 'book')} at the Talent library`, act: 'Each raises the maximum of one talent.', icon: 'TalentBook1', board: 'library' }] : []; };
const run = (l, ...a) => l.flatMap((f) => { try { return f(...a) || []; } catch { return []; } }).filter(Boolean);
const reachedW = (x) => reached(x.s, x.chars, questRows(x));

// olds: contexts of earlier saves, newest first. The pace is the newest stretch in which the bar only rose.
export function pace(bar, x, olds) {
  for (const o of olds) {
    const gap = x.s.time - o.s.time; if (gap < 3 * H) continue;
    const was = run(BARS, o).find((v) => v.id === bar.id);
    if (!was || was.lv !== bar.lv) return null;
    if (bar.cur > was.cur) return { per: (bar.cur - was.cur) / gap, gap };
  }
  return null;
}

export function clock(x, now, olds = []) {
  const t = x.s.time, out = [];
  for (const v of run(TIMERS, x, t)) {
    if (!Number.isFinite(v.at)) continue;
    if (v.every && v.at <= now) { v.passed = true; out.push({ ...v, sure: true, id: `${v.id}:done`, at: v.at + Math.floor((now - v.at) / v.every) * v.every }); v.at += (Math.floor((now - v.at) / v.every) + 1) * v.every; }
    out.push({ ...v, sure: true });
  }
  for (const v of run(WORLDWIDE, x, now)) if (v.end > now) out.push({ ...v, sure: true });
  for (const v of run([dry, books], x)) out.push({ ...v, sure: true, at: t });
  for (const b of run(BARS, x)) {
    if (!(b.goal > 0) || !Number.isFinite(b.cur)) continue;
    const p = b.cur >= b.goal || !b.steady ? null : pace(b, x, olds);
    if (b.cur < b.goal && !p) continue;
    out.push({ ...b, sure: b.cur >= b.goal, at: p ? t + (b.goal - b.cur) / p.per : t, frac: Math.min(1, (b.cur + (p ? p.per * Math.max(0, now - t) : 0)) / b.goal), days: p ? p.gap / (24 * H) : null });
  }
  const rows = out.filter((v) => v.at < now + 14 * 24 * H).map(({ lv, cur, goal, every, steady, ...v }) => ({ ...v, ready: v.at <= now }));
  return { time: t, ready: rows.filter((v) => v.ready).sort((a, b) => b.at - a.at), next: rows.filter((v) => !v.ready).sort((a, b) => a.at - b.at) };
}
