// The goal planner. Pick a World 7 map; this works out who should walk there, what holds the date back and what each
// move is worth. Every speed is kills per claimed AFK hour, measured between your own saves. What was never measured
// is called an estimate or left open, never made up.
import { num, list, parkedAt } from './parse.mjs';
import { WORLD } from './world.mjs';
import { MUNCH_MAPS } from './ready.mjs';
import { SPAWNS, setup, upgrades, lessons } from './speed.mjs';

const H = 36e5, DAY = 24, FIRST = 300, LAST = 326;
// door 0 of these maps stays shut until this many characters have cleared the map (game: MapMulticharReq)
export const TEAM_DOOR = { 303: 5, 305: 2, 311: 6, 317: 6, 320: 5, 324: 7, 325: 11 };
const HP = {};
for (const [k, n] of Object.entries(WORLD.nodes)) if (k.startsWith('monster:w7') && n.m) HP[n.m] = Math.max(HP[n.m] || 0, num(n.hp));
const hp = (m) => HP[m] ?? Infinity;
const name = (m) => WORLD.mapNames[m] || `map ${m}`;

// ---- what one save records: where each character stands, when it was last claimed, and the kills left on every W7 door
export function road(s) {
  return Array.from({ length: s.charCount }, (_, c) => {
    const left = {}, k = list(s[`KLA_${c}`]);
    for (let m = FIRST; m <= LAST; m++) if (list(k[m]).length) left[m] = k[m].map((v) => Math.round(num(v)));
    return { m: num(s[`CurrentMap_${c}`], -1), at: num(s[`PTimeAway_${c}`]) * 1e6, left, set: setup(s, c) };
  });
}

// ---- the doors from the W7 town to a map, in order
const PARENT = {};
for (const [m, to] of Object.entries(WORLD.portalDest || {})) list(to).forEach((t, d) => { if (+m >= FIRST && +m <= LAST && t > FIRST && t !== +m) PARENT[t] = { m: +m, d }; });
export function path(target) {
  const l = [], seen = new Set();
  for (let t = target; PARENT[t] && !seen.has(t); t = PARENT[t].m) { seen.add(t); l.unshift({ ...PARENT[t], to: t }); }
  return l;
}

// ---- measured speed
// One sample per character and pair of saves in a row in which it stood on the same map both times.
export function samples(sums) {
  const l = sums.filter((x) => x.road).sort((a, b) => a.time - b.time), out = [];
  for (let k = 1; k < l.length; k++) l[k].road.forEach((b, c) => {
    const a = l[k - 1].road[c]; if (!a || a.m !== b.m || !b.left[b.m] || !a.left[b.m]) return;
    const hours = (b.at - a.at) / H, kills = num(a.left[b.m][0]) - num(b.left[b.m][0]);
    // kills on another W7 map mean the hours were shared, and no kills at all mean it was never here. A short trip to an
    // older world stays in: that is how the character is really played.
    const away = Object.keys(b.left).reduce((t, m) => t + (+m === b.m || !a.left[m] ? 0 : Math.abs(a.left[m][0] - b.left[m][0])), 0);
    if (hours >= 3 && kills > 0 && away < kills * 0.05) out.push({ c, m: b.m, t: l[k].time, hours, kills, set: b.set });
  });
  return out;
}
// kills per hour from the newest samples, going back until they cover a day
export function speed(all, c, m, before = Infinity) {
  let hours = 0, kills = 0, n = 0;
  for (const x of all.filter((v) => v.c === c && v.m === m && v.t < before).sort((a, b) => b.t - a.t)) { if (hours >= DAY) break; hours += x.hours; kills += x.kills; n++; }
  return n && kills > 0 ? { perHour: kills / hours, hours, how: 'measured' } : null;
}
const median = (l) => { const s = [...l].sort((a, b) => a - b), k = s.length >> 1; return s.length % 2 ? s[k] : (s[k - 1] + s[k]) / 2; };
// A map this character never farmed: its newest speed, scaled by the mobs on each map. Tested on past saves this misses
// by about half as much as the plain speed did. If nobody on the account has beaten a mob that tough yet, it is open.
// With the game on this PC its own damage formula answers instead (fight = one entry per character), corrected by how it did
// on the map this character farmed last.
export function guess(all, c, m, n, before = Infinity, fight = null) {
  const own = speed(all, c, m, before); if (own) return own;
  const said = (k) => fight?.[c]?.maps.find((v) => v.m === k), f = said(m);
  if (f) {
    const last = all.filter((v) => v.c === c && v.hours >= 6 && said(v.m)?.perHour > 0).sort((a, b) => b.t - a.t)[0];
    const fix = last ? Math.min(1.5, Math.max(0.5, last.kills / last.hours / said(last.m).perHour)) : 1;
    return { perHour: f.perHour * fix, how: 'formula', need: f.need };
  }
  let hours = 0, per = 0;
  for (const x of all.filter((v) => v.c === c && v.t < before && SPAWNS[v.m]).sort((a, b) => b.t - a.t)) { if (hours >= DAY) break; hours += x.hours; per += x.kills / SPAWNS[x.m]; }
  if (!hours || !SPAWNS[m]) return null;
  const beaten = Math.max(0, ...all.filter((v) => v.t < before).map((v) => hp(v.m)));
  return { perHour: (per / hours) * SPAWNS[m], how: hp(m) <= beaten ? 'compared' : 'open' };
}

// ---- the walk: when every door opens if the given characters stay on the road all day
// A team door opens when its Nth character has cleared the map, so everyone waits there for the slowest of those N.
export function walk({ now, doors, rate, going, req, bought = new Set() }) {
  const free = now.map(() => 0), legs = [];
  for (const { m, d, to } of doors) {
    const need = d === 0 ? TEAM_DOOR[m] || 0 : 0, key = `${m}_${d}`;
    const fin = now.map((p, c) => {
      const left = Math.max(0, num(p.left[m]?.[d], req(m, d)));
      if (left <= 0) return 0; // cleared long ago
      if (bought.has(key) && !need) return free[c];
      const v = going.has(c) ? rate(c, m) : null;
      return v ? free[c] + left / v.perHour / DAY : Infinity;
    });
    const gate = need ? [...fin].sort((a, b) => a - b)[need - 1] ?? Infinity : 0;
    fin.forEach((t, c) => { free[c] = Math.max(t, gate); });
    legs.push({ m, d, to, need, cleared: now.filter((p) => num(p.left[m]?.[d], req(m, d)) <= 0).length, fin, gate });
  }
  return { arrive: free, legs };
}

const BUSY = new Set([...MUNCH_MAPS, 216]);
const onRoad = (p, doors) => doors.some((e) => e.m === p.m && num(p.left[e.m]?.[e.d]) > 0);

// ---- the plan for one target
export function plan({ now, sums, C, target, dust = 0, doorCost = 2e9, own = new Set(), up = null, fight = null, asked = true }) {
  const doors = path(target), all = samples(sums), n = now.length, memo = {}, req = (m, d) => num(list(C.mapPortals?.[m])[d]);
  const rate = (c, m) => (memo[`${c}_${m}`] ??= guess(all, c, m, n, Infinity, fight) || { none: true });
  const pace = (c, m) => { const r = rate(c, m); return r.none ? null : r; };
  const there = now.flatMap((p, c) => (doors.every((e) => num(p.left[e.m]?.[e.d], req(e.m, e.d)) <= 0) ? [c] : []));
  const run = (going, bought = own) => walk({ now, doors, rate: pace, going: new Set(going), req, bought });
  // the date that counts: the first character to arrive that is not there yet
  const first = (w) => { let best = Infinity, who = null; w.arrive.forEach((t, c) => { if (!there.includes(c) && t < best) { best = t; who = c; } }); return { days: best, who }; };
  const today = now.flatMap((p, c) => (onRoad(p, doors) ? [c] : [])), everyone = now.map((_, c) => c);
  const a = first(run(today)), full = first(run(everyone.filter((c) => asked || !now[c].post)));

  // The smallest team that makes the best date within a tenth, about what the measured speeds are good for. Characters
  // with a post of their own are let go first, then those who would have to move, then the slowest.
  // Nobody leaves the Lab or the altar for a goal the app picked by itself, only for one the player asked for.
  const able = everyone.filter((c) => asked || !now[c].post); let team = able.filter((c) => !there.includes(c));
  if (Number.isFinite(full.days)) {
    const all0 = run(able).arrive, cost = (c) => (BUSY.has(now[c].m) || now[c].post ? 2 : today.includes(c) ? 0 : 1);
    const order = [...team].sort((p, q) => cost(q) - cost(p) || all0[q] - all0[p]);
    for (const c of order) { const t = team.filter((v) => v !== c); if (first(run(t)).days <= full.days * 1.1) team = t; }
  }
  else team = []; // no date means nobody is sent anywhere
  const best = run(team), b = first(best);

  // ---- moves, each with the date before and after
  const moves = [], send = team.filter((c) => !today.includes(c));
  const spot = (c) => doors.find((e) => num(now[c].left[e.m]?.[e.d], req(e.m, e.d)) > 0);
  const nextOf = send.map((c) => ({ c, e: spot(c), from: now[c].m })).filter((v) => v.e);
  if (nextOf.length && b.days < a.days) moves.push({ id: 'send', who: nextOf.map((v) => ({ i: v.c, to: v.e.m, toName: name(v.e.m), from: name(v.from), pace: pace(v.c, v.e.m)?.how || null })), before: a.days, after: b.days });
  // a door a Wind Walker can buy saves everyone its kills, but a team door still counts the characters that cleared it
  for (const e of doors) {
    const key = `${e.m}_${e.d}`; if (own.has(key) || TEAM_DOOR[e.m] && e.d === 0) continue;
    const t = first(run(team, new Set([...own, key]))).days;
    if (b.days - t >= 0.5) moves.push({ id: `door:${key}`, door: { from: name(e.m), to: name(e.to) }, cost: doorCost, held: dust, before: b.days, after: t });
  }
  const faster = (boost) => first(walk({ now, doors, req, bought: own, going: new Set(team), rate: (c, m) => { const r = pace(c, m); return r && (r.need > 1 ? r : { ...r, perHour: r.perHour * (boost[c] || 1) }); } })).days;
  const last = b.who == null ? null : best.legs.reduce((w, l) => (l.need && l.gate > l.fin[b.who] ? l.fin.indexOf(l.gate) : w), b.who);
  for (const { boost, ...v } of up && Number.isFinite(b.days) ? up(team, last) : []) { const t = faster(boost); if (b.days - t >= 0.25) moves.push({ ...v, pct: (Math.min(...Object.values(boost)) - 1) * 100, before: b.days, after: t }); }
  const open = (v) => v.cost == null || v.held >= v.cost; // what can be done now comes before what must be saved up for
  moves.sort((p, q) => (q.id === 'send') - (p.id === 'send') || open(q) - open(p) || (q.before - q.after) - (p.before - p.after));

  // ---- what decides the date: the longest wait on the road of the character that arrives first
  let hold = null, prev = 0;
  if (b.who != null) for (const l of best.legs) {
    const t = Math.max(l.fin[b.who], l.gate), wait = t - prev, decider = l.need && l.gate > l.fin[b.who] ? l.fin.indexOf(l.gate) : b.who;
    if (!hold || wait > hold.days) hold = { m: l.m, name: name(l.m), toName: name(l.to), days: wait, need: l.need, cleared: l.cleared, who: decider, short: pace(decider, l.m)?.need > 1 ? pace(decider, l.m).need : null };
    prev = t;
  }
  const how = new Set(team.flatMap((c) => doors.filter((e) => num(now[c].left[e.m]?.[e.d], req(e.m, e.d)) > 0).map((e) => pace(c, e.m)?.how || 'none')));
  const measured = (() => { let t = 0; if (b.who != null) for (const l of best.legs) { if (l.fin[b.who] > t && pace(b.who, l.m)?.how === 'open') break; t = Math.max(t, l.fin[b.who], l.gate); } return t; })();
  return {
    target, name: name(target), there, team, today, now: a.days, best: b.days, first: b.who, hold, moves, sure: how.has('open') || how.has('none') ? 'open' : how.has('compared') ? 'compared' : how.has('formula') ? 'formula' : 'measured', measured,
    stops: [...doors.map((e, k) => ({ m: e.m, name: name(e.m), to: e.to, req: req(e.m, e.d), need: best.legs[k].need, cleared: best.legs[k].cleared, own: own.has(`${e.m}_${e.d}`), opens: b.who == null ? Infinity : Math.max(best.legs[k].fin[b.who], best.legs[k].gate),
      here: now.flatMap((p, c) => (p.m === e.m ? [c] : [])), walkers: team.filter((c) => spot(c)?.m === e.m).map((c) => ({ i: c, left: num(now[c].left[e.m]?.[e.d], req(e.m, e.d)), pace: pace(c, e.m) })) })), { m: target, name: name(target), end: true, here: now.flatMap((p, c) => (p.m === target ? [c] : [])) }],
  };
}

// ---- did the numbers hold? For every stretch on one map, what the saves before it would have said against what happened.
export function review(sums) {
  const all = samples(sums), l = [];
  for (const x of all) { const p = speed(all, x.c, x.m, x.t); if (p && x.hours >= 6) l.push({ c: x.c, m: x.m, name: name(x.m), t: x.t, hours: x.hours, said: p.perHour * x.hours, was: x.kills }); }
  const off = l.map((v) => Math.abs(v.said - v.was) / Math.max(v.was, 1));
  return { rows: l.sort((a, b) => b.t - a.t), typical: off.length >= 4 ? median(off) : null };
}

// ---- everything the page needs
const SEASON = 90; // days
export function goalView(s, C, sums, target, fight = null) {
  const now = road(s).map((p, c) => ({ ...p, post: parkedAt(s, c) })), maps = Object.keys(PARENT).map(Number).filter((m) => !/^unused|filler/i.test(name(m)) && path(m)[0]?.m === FIRST), reach = (m) => now.filter((p) => path(m).every((e) => num(p.left[e.m]?.[e.d], num(list(C.mapPortals?.[e.m])[e.d])) <= 0)).length;
  if (!now.some((p) => Object.keys(p.left).length)) return null;
  const options = maps.map((m) => ({ m, name: name(m), there: reach(m), depth: path(m).length })).filter((v) => v.there < now.length).sort((a, b) => a.depth - b.depth || a.m - b.m);
  if (!options.length) return null;
  const own = new Set(list(s.Compass?.[2]).map(String));
  // without a choice of yours: the deepest new map that opens within about a season
  // and whose speeds are known, else the soonest one
  const make = (m) => plan({ now, sums, C, target: m, dust: num(s.opt?.[360]), own, fight, asked: !!target, up: (team, hold) => upgrades(s, team, hold) });
  let pick = options.find((v) => v.m === target), got = pick && make(pick.m);
  if (!pick) {
    const fresh = options.filter((v) => !v.there), tried = (fresh.length ? fresh : options).map((v) => ({ v, p: make(v.m) })).filter((q) => Number.isFinite(q.p.best) && q.p.best > 0);
    const near = tried.filter((q) => q.p.best <= SEASON && q.p.sure !== 'open'), best = near.length ? near.reduce((a, b) => (b.v.depth > a.v.depth || (b.v.depth === a.v.depth && b.p.best < a.p.best) ? b : a)) : tried.sort((a, b) => a.p.best - b.p.best)[0];
    pick = best?.v || options[0]; got = best?.p || make(pick.m);
  }
  return { ...got, options, review: review(sums), lessons: lessons(samples(sums).sort((a, b) => a.t - b.t)) };
}
