// The advisor: reads the whole report and decides. It picks a small focus and stays on it, builds today's session to
// the time you have, plans the overnight AFK, and tells you what your last session changed. Pure: same input, same advice.
import { num, list, parkedAt } from './parse.mjs';
import { fmt } from './coach.mjs';
import { worldKills, STAGES } from './ladders.mjs';
import { context, liveSteps } from './context.mjs';

const H = 36e5, D = 24 * H;
// How long a tick hides an item. After that, if the save still shows it, it comes back.
// Daily kinds end at the next 04:00 instead.
export const HIDE = { now: D, daily: D, active: D, overnight: D, weekly: 6.5 * D, week: 3 * D, project: 7 * D, once: 3 * D, ever: 59 * D };
const MINUTES = { 'beanstalk-dep': 5, stampcoins: 5, emperor: 10, gems: 3, claim: 10, statueup: 5, merits: 2, pray: 5, flat: 25, dungeon: 30, colo: 20, keys: 20, arena: 25, 'near-saltlick': 3, vials: 5, 'vials-max': 5 };
// Actions that a playbook step already covers in more detail once that system is in focus.
const COVERED = { vials: ['vials-max', 'near-vials'], bubbles: ['bubbles', 'near-bubbles'], beanstalk: ['beanstalk-dep', 'beanstalk-soon', 'near-beanstalk'], stamps: ['near-stamps'], deathnote: ['dn-100', 'near-deathnote'], equinox: ['equinox'] };
const FOCUS_COUNT = 3, WIN_KEEP = 40;
// The three master class systems ask for the same kind of farming, so only one of them may be in focus at a time.
export const MASTER = ['grimoire', 'tesseract', 'compass'];
const oneMaster = (l) => { let seen = false; return l.filter((v) => !MASTER.includes(v.id) || (!seen && (seen = true))); };

// A tick on one counts for the other: the same job, found by a rule and described by a playbook.
const TWIN = { 'beanstalk-dep': 'beanstalk:deposit', stampcoins: 'stamps:buy-levels', gems: 'gem-shop:buy', emperor: 'emperor:fight', 'near-saltlick': 'saltlick:next', vials: 'vials:roll-daily' };
const TWIN_OF = Object.fromEntries(Object.entries(TWIN).flatMap(([a, b]) => [[a, b], [b, a]]));
const DAILY = ['now', 'daily', 'active', 'overnight'];
// A day starts at 04:00, so a late evening still counts as the same day.
export function dayStart(t) { const d = new Date(t); if (d.getHours() < 4) d.setDate(d.getDate() - 1); d.setHours(4, 0, 0, 0); return d.getTime(); }
const dayEnd = (t) => { const d = new Date(dayStart(t)); d.setDate(d.getDate() + 1); return d.getTime(); };

const median = (a) => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];
const mean = (a) => (a.length ? a.reduce((t, v) => t + v, 0) / a.length : 0);
const tickEnd = (e, kind) => (!e ? 0 : DAILY.includes(kind) ? dayEnd(e.t) : e.t + (HIDE[kind] ?? HIDE.week));
const tickOf = (user, id) => user.done[id] || user.done[TWIN_OF[id]];
const ticked = (user, id, kind, now) => tickEnd(tickOf(user, id), kind) > now;
const hidden = (user, id, kind, now) => ticked(user, id, kind, now) || [id, TWIN_OF[id]].some((k) => k && user.skip[k]?.until > now);

export function advise({ rep, raw, sums, C, books, user, now }) {
  const { ladders, actions, tome, time, days } = rep, s = raw.now.s, far = raw.now.far ?? 7;
  const x = context(s, C, raw.now.tome, raw.now.ladders, now);
  const live = Object.fromEntries(books.map((b) => [b.id, liveSteps(b, x)])), book = Object.fromEntries(books.map((b) => [b.id, b]));
  const reach = ladders.filter((l) => l.open !== false), med = median((reach.length ? reach : ladders).map((l) => l.stage));
  const lastBy = Object.fromEntries((raw.last?.ladders || []).map((l) => [l.id, l])), baseBy = Object.fromEntries((raw.prev?.ladders || []).map((l) => [l.id, l]));

  const gap = (l) => Math.max(0, med - l.stage), rating = (l) => ({ lev: book[l.id]?.leverage ?? 3, eff: book[l.id]?.effort ?? 3 });
  const score = (l) => {
    const { lev, eff } = rating(l), close = mean((l.missing || []).map((m) => Math.min(1, num(m.cur) / m.goal)));
    return +(Math.min(4, gap(l) + 0.5) * lev / (1 + 0.35 * eff) + close).toFixed(4);
  };

  // ---- wins and focus memory
  const focus = { ...user.focus }, wins = [...user.wins];
  const win = (w) => { if (!wins.some((v) => v.key === w.key)) wins.unshift({ ...w, time }); };
  for (const [id, f] of Object.entries(focus)) {
    const l = ladders.find((v) => v.id === id);
    if (!l) { delete focus[id]; continue; }
    if (l.stage > f.stage) win({ key: `stage:${id}:${l.stage}`, text: `${l.name} reached ${STAGES[l.stage]}` });
    else if (l.tier > f.tier) win({ key: `tier:${id}:${l.tier}`, text: `${l.name} cleared rung ${l.tier} of ${l.tiers}` });
    if (l.tier > f.tier || l.stage > f.stage) focus[id] = { ...f, stage: l.stage, tier: l.tier };
  }
  const pool = reach.filter((l) => !l.done && !(user.skip['focus:' + l.id]?.until > now) && (live[l.id]?.length || l.missing.length));
  const lag = pool.filter((l) => gap(l) >= 1), from = lag.length >= FOCUS_COUNT ? lag : pool;
  const ranked = [...from].sort((a, b) => score(b) - score(a) || a.name.localeCompare(b.name));
  const floor = (ranked[FOCUS_COUNT - 1] ? score(ranked[FOCUS_COUNT - 1]) : 0) * 0.6;
  // keep what you have been on for a day or more while it is still worth it; after four weeks it has to win its place again
  const keep = ranked.filter((l) => focus[l.id] && score(l) >= floor && now - focus[l.id].since > D && now - focus[l.id].since < 28 * D).slice(0, FOCUS_COUNT);
  const chosen = oneMaster([...keep, ...ranked.filter((l) => !keep.includes(l))]).slice(0, FOCUS_COUNT).sort((a, b) => score(b) - score(a));
  for (const id of Object.keys(focus)) if (!chosen.some((l) => l.id === id)) delete focus[id];
  for (const l of chosen) focus[l.id] ||= { since: now, stage: l.stage, tier: l.tier };

  const was = (by, l, label) => [...(by[l.id]?.missing || []), ...(by[l.id]?.toNextStage || [])].find((m) => m.label === label)?.cur ?? null;
  const goals = (l) => dedupe(l.missing).map((m) => {
    const before = was(baseBy, l, m.label), rate = before != null && days > 0 ? (m.cur - before) / days : 0;
    const d = was(lastBy, l, m.label);
    return { label: m.label, cur: m.cur, goal: m.goal, delta: d != null && m.cur > d ? m.cur - d : 0, eta: rate > 0 ? Math.ceil((m.goal - m.cur) / rate) : null };
  });
  const focusOut = chosen.map((l) => ({
    id: l.id, name: l.name, stage: STAGES[l.stage], next: l.nextStage || null, tier: l.tier, tiers: l.tiers, since: focus[l.id].since,
    why: book[l.id]?.why || l.why, reason: focusReason(l, gap(l), rating(l), med), goals: goals(l),
    steps: (live[l.id] || []).map((st) => ({ ...st, done: !!hidden(user, st.id, st.when, now) })), mistakes: book[l.id]?.mistakes || [], how: l.how,
  }));

  // ---- today's session, built to the minutes you have
  const focusIds = chosen.map((l) => l.id), aside = new Set(ladders.filter((l) => user.skip['focus:' + l.id]?.until > now).map((l) => l.id));
  const covered = new Set(focusIds.filter((id) => (live[id] || []).some((st) => !hidden(user, st.id, st.when, now))).flatMap((id) => [...(COVERED[id] || []), 'near-' + id]).concat(focusIds.map((id) => 'lag-' + id)));
  for (const id of aside) [...(COVERED[id] || []), 'near-' + id, 'lag-' + id, ...Object.keys(TWIN).filter((a) => TWIN[a].startsWith(id + ':'))].forEach((a) => covered.add(a));
  const tasks = [];
  for (const a of actions) {
    if (a.kind === 'project' || covered.has(a.id)) continue;
    tasks.push({ id: a.id, kind: a.kind, title: a.title, why: a.why, steps: a.steps, system: a.system, minutes: MINUTES[a.id] ?? (a.kind === 'now' ? 5 : 20), value: a.kind === 'now' ? 100 + a.score : a.score });
  }
  focusOut.forEach((f, rank) => f.steps.filter((st) => st.when !== 'overnight').forEach((st, i) => tasks.push({
    id: st.id, kind: st.when, title: st.do, why: st.detail, steps: [], system: f.name, focus: true, minutes: st.minutes,
    value: (st.when === 'once' ? (st.minutes <= 10 ? 180 : 90) : st.when === 'daily' ? 94 : st.when === 'weekly' ? 84 : 78) - rank * 4 - i * 0.5,
  })));
  // daily and one-off steps of systems outside the focus still belong in longer sessions
  for (const b of books) if (!focusIds.includes(b.id) && !aside.has(b.id)) for (const st of live[b.id].filter((v) => (v.when === 'once' || v.when === 'daily') && v.minutes <= 10)) {
    tasks.push({ id: st.id, kind: st.when, title: st.do, why: st.detail, steps: [], system: b.name, minutes: st.minutes, value: 40 + b.leverage * 6 - b.effort });
  }
  // one job, one line: keep the playbook's wording, the rule's urgency and its list of details
  for (const [act, stp] of Object.entries(TWIN)) {
    const a = tasks.findIndex((t) => t.id === act), b = tasks.find((t) => t.id === stp);
    if (a < 0 || !b) continue;
    b.value = Math.max(b.value, tasks[a].value); b.steps = tasks[a].steps; b.minutes = Math.max(b.minutes, tasks[a].minutes);
    tasks.splice(a, 1);
  }
  tasks.sort((a, b) => b.value - a.value || a.id.localeCompare(b.id));
  const open = tasks.filter((t) => !hidden(user, t.id, t.kind, now)), today = dayStart(now);
  // from the ticks themselves, so a job the next save confirms still counts as done today
  const doneToday = Object.entries(user.done).filter(([, e]) => e.t >= today).map(([id, e]) => ({ id, title: e.title || id, minutes: e.kind === 'overnight' ? 0 : e.minutes || 0, kind: e.kind }));
  for (const t of open) { const e = tickOf(user, t.id); if (e && ['once', 'week', 'project'].includes(t.kind) && e.title === t.title && now - e.t < 45 * D && time > e.t + H) t.note = 'You ticked this before, but your newest save still shows it.'; }
  const spent = doneToday.reduce((t, v) => t + v.minutes, 0);
  const session = []; let left = Math.max(0, user.minutes - spent);
  const take = (t) => { session.push(t); left -= t.minutes; };
  // the top focus always gets a place, so quick chores cannot crowd it out
  const anchor = open.find((t) => t.focus && t.minutes <= left);
  if (anchor) left -= anchor.minutes;
  for (const t of open) { if (t === anchor) { session.push(t); continue; } if (t.minutes <= left && session.length < 9) take(t); }
  session.sort((a, b) => b.value - a.value);
  const later = open.filter((t) => !session.includes(t)).slice(0, 12);

  return {
    focus, wins: wins.slice(0, WIN_KEEP),
    brief: {
      far, headline: headline(chosen, med, far), verdict: verdict({ far, rep, tome, chosen, med, ladders, sums, now }),
      stage: STAGES[med], focus: focusOut, session: { minutes: user.minutes, total: session.reduce((t, v) => t + v.minutes, 0), items: session, later, done: doneToday, spent },
      overnight: far < 6 ? null : overnight(s, C, rep), // a hundred million kills of one monster is a goal for later
      afk: spread(focusOut.map((f) => f.steps.filter((st) => st.when === 'overnight' && !st.done).map((st) => ({ ...st, system: f.name })))).slice(0, 6), changes: changes(rep, raw), points: cheapPoints(rep), wins: wins.slice(0, 8),
      ignore: reach.filter((l) => l.done || l.stage >= med + 2).map((l) => ({ id: l.id, name: l.name, done: l.done })), ageHours: (now - time) / H,
      steps: live, set: Object.entries(user.skip).filter(([, v]) => v.until > now).map(([id, v]) => ({ id, title: v.title || id.replace('focus:', ''), until: v.until })),
      hiding: Object.fromEntries([...new Set([...Object.keys(user.done), ...Object.keys(user.skip), ...actions.map((a) => a.id)])].map((id) => [id, { tick: ticked(user, id, actions.find((a) => a.id === id)?.kind || user.done[id]?.kind || 'week', now), skip: [id, TWIN_OF[id]].some((k) => k && user.skip[k]?.until > now) }]).filter(([, v]) => v.tick || v.skip)),
    },
  };
}

// first of each list, then second of each, and so on
const spread = (lists) => Array.from({ length: Math.max(0, ...lists.map((l) => l.length)) }, (_, i) => lists.map((l) => l[i]).filter(Boolean)).flat();
const dedupe = (l) => { const m = new Map(); for (const v of l) { const o = m.get(v.label); if (!o || v.goal < o.goal) m.set(v.label, v); } return [...m.values()]; };
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const join = (a) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`);

function focusReason(l, g, { lev, eff }, med) {
  const a = g >= 1 ? `${plural(g, 'stage')} behind your typical ${STAGES[med]}` : `level with the rest, but worth pushing`;
  return `${a}, ${lev >= 4 ? 'with a big account-wide payoff' : lev === 3 ? 'with a solid payoff' : 'with a small payoff'} for ${eff <= 2 ? 'little effort' : eff === 3 ? 'moderate effort' : 'a long effort'}.`;
}
function headline(chosen, med, far = 7) {
  if (far < 6) return `Open the next map${chosen.length ? `, and raise ${join(chosen.map((l) => l.name.replace(/ \(.*/, '')))} on the way` : ''}.`;
  if (!chosen.length) return 'Every tracked system is finished.';
  const behind = chosen.filter((l) => l.stage < med);
  return behind.length ? `Work on ${join(chosen.map((l) => l.name))}.` : `Nothing is badly behind. Push ${join(chosen.map((l) => l.name))}.`;
}
function verdict({ far = 7, rep, tome, ladders, med, sums, now }) {
  const out = [], behind = ladders.filter((l) => l.open !== false && !l.done && l.stage <= med - 2).length;
  if (far < 6) out.push(`You are in World ${far}. Every new world opens systems that help all your characters, so the road ahead comes first and the old worlds get a little of your time each day.`);
  else out.push(`Your typical system is at ${STAGES[med]}.${behind ? ` ${plural(behind, 'system')} ${behind === 1 ? 'sits' : 'sit'} two or more stages lower, and that is where effort pays most.` : ' Nothing sits two stages lower, so the account is balanced.'}`);
  const base = [...sums].reverse().find((v) => rep.time - v.time > 6.5 * D) || (sums.length > 1 ? sums[0] : null);
  const rate = base && rep.time - base.time >= 2 * D ? (tome.total - base.total) / ((rep.time - base.time) / D) : 0;
  if (far < 4) return out; // the Tome stands in World 4
  const pos = tome.rank ? `You are in the Top ${tome.rank} bracket with ${tome.total.toLocaleString('en-US')} Tome points` : `You have ${tome.total.toLocaleString('en-US')} Tome points`;
  out.push(`${pos}${tome.next ? `, ${tome.next.need.toLocaleString('en-US')} short of Top ${tome.next.label}` : ''}.${rate > 0 ? ` At your recent ${Math.round(rate)} points a day${tome.next ? ` that is about ${plural(Math.ceil(tome.next.need / rate), 'day')} away` : ''}.` : ''}`);
  if (tome.rank && rep.cutTime && rep.time - rep.cutTime > 14 * D) out.push(`Those cutoffs are from ${new Date(rep.cutTime).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}. Paste a fresh IdleonToolbox export on the Saves page to refresh them.`);
  const h = (now - rep.time) / H;
  if (h > 36) out.push(`Your newest save is ${h > 72 ? plural(Math.round(h / 24), 'day') : plural(Math.round(h), 'hour')} old, so some of this may already be done.`);
  return out;
}

function changes(rep, raw) {
  if (!raw.last) return null;
  const n = raw.now, p = raw.last, gone = [];
  const ids = new Set(rep.actions.map((a) => a.id));
  // an action that needs a baseline cannot be compared, and "claim" only says whether you logged in
  for (const a of raw.lastActions) if (!ids.has(a.id) && !['flat', 'claim', 'beanstalk-soon', 'vials-max', 'gems'].includes(a.id) && !/^(lag|near)-/.test(a.id)) gone.push(a.title);
  const rows = n.tome.rows.map((r, i) => ({ name: r.name, d: r.points - p.tome.rows[i].points, from: p.tome.rows[i].q, to: r.q })).filter((r) => r.d > 0).sort((a, b) => b.d - a.d);
  return {
    since: p.time, days: (n.time - p.time) / D, points: n.tome.total - p.tome.total, rows: rows.slice(0, 6), moved: rows.length,
    ladders: n.ladders.map((l) => ({ l, o: p.ladders.find((v) => v.id === l.id) })).filter(({ l, o }) => o && l.tier > o.tier).map(({ l, o }) => ({ name: l.name, from: o.tier, to: l.tier, tiers: l.tiers, stage: l.stage > o.stage ? STAGES[l.stage] : null })),
    cleared: gone.slice(0, 8),
  };
}

// Tome rows that will pay 25 points soonest at the speed you are already moving.
function cheapPoints(rep) {
  if (!rep.days) return [];
  return rep.tome.rows.filter((r) => !r.locked && r.plus25 != null && r.prevQ != null && r.curve !== 3 && r.q > r.prevQ)
    .map((r) => ({ name: r.name, q: r.q, need: r.plus25, days: (r.plus25 - r.q) / ((r.q - r.prevQ) / rep.days) }))
    .filter((r) => r.days > 0 && r.days < 60).sort((a, b) => a.days - b.days).slice(0, 6);
}

// Which unfinished Death Note mobs to park on tonight, and who looks free to go.
function overnight(s, C, rep) {
  const kills = worldKills(s, C), all = kills.slice(0, 6).flatMap((w, i) => w.filter((m) => m.kills > 0).map((m) => ({ ...m, w: i + 1 }))); // only mobs someone has fought
  const goal = all.some((m) => m.kills < 1e8) ? 1e8 : 1e9;
  // worlds the Death Note rung waits for come first
  const waits = new Set((rep.ladders.find((l) => l.id === 'deathnote')?.missing || []).map((m) => Number(/^W(\d)/.exec(m.label)?.[1])));
  const targets = all.filter((m) => m.kills < goal).sort((a, b) => waits.has(b.w) - waits.has(a.w) || b.kills - a.kills);
  if (!targets.length || !rep.ladders.some((l) => l.id === 'deathnote')) return null;
  const need = new Set(targets.map((m) => m.name)), crowd = {};
  rep.characters.forEach((c) => (crowd[c.target] = (crowd[c.target] || 0) + 1));
  const parked = rep.characters.filter((c) => need.has(c.target));
  // only characters that share a mob with others are suggested, so one always stays on each current spot
  const spare = [], used = {};
  const nearly = (c) => { const m = s[`CurrentMap_${c.i}`], need2 = num(list(C.mapPortals?.[m])[0]), left2 = num(list(list(s[`KLA_${c.i}`])[m])[0], -1); return need2 > 0 && left2 > 0 && left2 < need2 * 0.25; };
  for (const c of rep.characters.filter((v) => !nearly(v) && !parkedAt(s, v.i)).sort((a, b) => b.away - a.away)) if (!need.has(c.target) && crowd[c.target] - (used[c.target] || 0) > 1) { used[c.target] = (used[c.target] || 0) + 1; spare.push(c); }
  const busy = new Set(parked.map((c) => c.target)), todo = targets.filter((m) => !busy.has(m.name));
  const n = Math.min(todo.length, Math.max(1, Math.ceil(spare.length / 2)), spare.length);
  return {
    goal: fmt(goal), total: targets.length, parked: parked.map((c) => ({ name: c.name, target: c.target })),
    moves: todo.slice(0, n).map((m, i) => ({ who: spare[i].name, from: spare[i].target, to: m.name, w: m.w, left: goal - m.kills })),
    crowds: Object.entries(crowd).filter(([t, k]) => k > 2 && !need.has(t) && !rep.characters.some((c) => c.target === t && parkedAt(s, c.i))).map(([target, k]) => ({ target, n: k })),
  };
}
