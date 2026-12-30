// Today: the best use of the time you have, not a number of jobs. The goal comes first, because its gain is worked out in
// days. Then one job per reason, so a short day is not only chores, and then whatever gives the most until the time is full.
export const DAYS = [30, 60, 90, 120], DAY = 90;
const SLOTS = { way: 1, paid: 1, focus: 1, daily: 1 };
const round = (d) => (d >= 10 ? Math.round(d) : +d.toFixed(1));
const days = (d) => (d < 1 ? 'under a day' : `${round(d)} day${round(d) === 1 ? '' : 's'}`);

// moves of the goal you can make now; doors and merits you cannot pay for stay on the Goal page
export function goalJobs(goal, name) {
  if (!goal?.chosen) return [];
  const out = [];
  for (const m of goal.moves || []) {
    const gain = !Number.isFinite(m.before ?? NaN) ? `${goal.name} opens in about ${days(m.after)}` : m.before - m.after < 1 ? `${Math.max(1, Math.round((m.before - m.after) * 24))} hours sooner` : `${days(m.before - m.after)} sooner`;
    const base = { kind: 'goal', when: 'week', w: 7, slot: 'goal', gain, icon: '', who: null, items: [], board: null, goal: true };
    if (m.id === 'send') out.push({ ...base, id: 'goal:send', ...(m.who.length === 1 ? { who: m.who[0].i, place: { id: `map:${m.who[0].to}`, name: m.who[0].toName } } : {}), title: m.who.length === 1 ? `Move ${name(m.who[0].i)} to ${m.who[0].toName}` : `Send ${m.who.length} characters toward ${goal.name}`, why: `The door to ${goal.name} waits for them. The time is only for walking them over: the kills go on while they are away.`, list: m.who.map((v) => `${name(v.i)}: ${v.from} to ${v.toName}`), minutes: 2 * m.who.length });
    else if (m.chip) out.push({ ...base, id: `goal:${m.id}`, title: `Give ${name(m.chip.to)} the respawn chip`, why: 'In the Laboratory, World 4.', list: [`Put in: ${m.chip.put.map((p) => p.name).join(', ')}`, ...(m.chip.from == null ? [] : [`From: ${name(m.chip.from)}`]), ...(m.chip.out.length ? [`Take out: ${m.chip.out.join(', ')}`] : [])], who: m.chip.to, board: 'lab', minutes: 3 });
    else if (m.held >= m.cost) out.push({ ...base, id: `goal:${m.id}`, ...(m.door ? { title: `Buy the door to ${m.door.to}`.slice(0, 60), why: 'Your Wind Walker buys it in the Compass, once for everyone.', board: 'compass' } : { title: 'Raise the World 7 respawn merit', why: 'On the Task Board. It helps the whole team.', board: 'tasks' }), minutes: 2 });
  }
  return out;
}

export function slotOf(v, focus) {
  if (v.kind === 'goal' || v.id.startsWith('goal:')) return 'goal';
  if (v.kind === 'way') return 'way';
  if ((v.kind === 'ready' && v.when !== 'daily') || (v.kind === 'quest' && v.minutes <= 2) || v.when === 'now') return 'paid';
  if (focus.has(v.id.split(':')[0])) return 'focus';
  return v.when === 'daily' ? 'daily' : 'other';
}
// why a job is on today's list; the page prints it once, above the jobs that share it
const REASON = { goal: () => 'For your goal', way: () => 'Your way forward', paid: () => 'Paid for already, just take it', focus: (v, f) => `Your focus: ${f}`, daily: () => 'Before the daily reset', other: () => 'Worth doing next' };

export function today({ flow, goal, focus = [], done = [], hiding = {}, aside = () => false, budget = DAY, name = (i) => `Character ${i + 1}` }) {
  const names = new Map(focus.map((f) => [f.id, f.name.replace(/ \(.*/, '')])), used = {}, seen = new Set(), picks = [];
  const past = [...flow.flatMap((c) => c.past || []), ...done.filter((d) => d.id.startsWith('goal:'))];
  for (const v of past) { const k = slotOf(v, names); used[k] = (used[k] || 0) + 1; }
  const long = (v) => v.minutes || 5;
  let left = budget - past.reduce((t, v) => t + long(v), 0);
  const all = flow.flatMap((c) => c.items).map((v) => ({ ...v, slot: slotOf(v, names) })).sort((a, b) => b.value - a.value || a.minutes - b.minutes || a.id.localeCompare(b.id));
  const take = (v) => { if (seen.has(v.id) || (long(v) > left && (picks.length || past.length))) return; seen.add(v.id); left -= long(v); picks.push({ ...v, group: REASON[v.slot](v, names.get(v.id.split(':')[0])) }); };
  goalJobs(goal, name).filter((v) => !hiding[v.id] && !aside(v)).forEach(take);
  const lead = picks.length;
  for (const k of ['way', 'focus', 'paid', 'daily']) all.filter((v) => v.slot === k).slice(0, Math.max(0, SLOTS[k] - (used[k] || 0))).forEach(take);
  for (const v of all) take(v);
  picks.push(...picks.splice(lead).sort((a, b) => b.value - a.value || a.id.localeCompare(b.id)));
  return { picks, budget, done: past.length, minutes: picks.reduce((t, v) => t + (v.minutes || 5), 0), rest: all.filter((v) => !seen.has(v.id)).length };
}
