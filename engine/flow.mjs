// The flow: one route through the account. Collect, then world by world (people, upgrades, bosses), then park everyone.
// What the save proves comes first in each world.
// Every step is a few words; the reason and the items wait behind a tap. Finished steps make room for the next ones.
import { num, list } from './parse.mjs';
import { itemsIn, node, ref } from './world.mjs';
import { questRows, ahead, worth, held } from './boards/acct.mjs';
import { fmt } from './coach.mjs';
import { TITLES, TIPS, QUIET, PRIME } from './titles.mjs';
import { ready } from './ready.mjs';
import { reached } from './early.mjs';
import { pays } from './pays.mjs';

const PER_WORLD = { quest: 1, system: 2 };
const ORDER = { once: 60, daily: 52, active: 44, weekly: 34 };
const BOSSES = [['Amarok', 'wolfA'], ['Efaunt', 'Boss2A'], ['Chizoar', 'Boss3A'], ['Massive Troll', 'Boss4A'], ['Kattlekruk', 'Boss5A']];
// a proven step replaces the playbook step that asks for the same thing
const SAME = { 'ready:gilded': ['stamps:gilded'], 'ready:spice': ['cooking:spices'], 'ready:meals': ['cooking:levels'], 'ready:missions': ['menagerie:claim'], 'ready:lumi': ['menagerie:unlock', 'menagerie:boosts'], 'ready:gallery': ['gallery:trophies', 'gallery:nametags'], 'ready:rank': ['saltlick:refinery'], 'ready:landrank': ['tome:77:points'] };
// rules that playbooks do not already cover, in a few words
const RULES = { 'beanstalk-dep': [6, () => 'Feed the Beanstalk'], statueup: [1, () => 'Upgrade your statues'], merits: [0, () => 'Spend merit points'], pray: [3, () => 'Equip missing prayers'], gear: [0, (a) => `Craft ${a.steps.length} gear upgrade${a.steps.length === 1 ? '' : 's'}`] };

// the world that opens an account-wide activity
const OPENS = { 'weekly-battle': 2, killroy: 2, colosseum: 1 };
// "In the W1 Upgrade Vault, buy the cheap upgrades: A, B" -> "Buy the cheap upgrades"
export function short(text, max = 52) {
  let t = String(text).replace(/\s*\([^)]*\)/g, '').replace(/\.$/, '').trim();
  t = t.replace(/^(?:In|At|On|With|After|From|Before|To|For|If|When|Between|Overnight)\b[^,:]{2,60},\s*(?:then\s+)?/, '');
  for (const cut of [/[;:]\s/, /,\s/, /\s(?:and|until|so|for|before|after|while|with|by|at|on|in|when|whose|that)\s/]) {
    if (t.length <= max) break;
    const hit = [...t.matchAll(new RegExp(cut.source, 'g'))].filter((m) => m.index >= 14 && m.index <= max).at(-1);
    if (hit) t = t.slice(0, hit.index);
  }
  if (t.length > max) t = t.slice(0, t.lastIndexOf(' ', max)) + '…';
  return t.charAt(0).toUpperCase() + t.slice(1);
}

export { reached } from './early.mjs';

// aside(step): true for a step that waits for another day or place, so it takes no room in the route
export function flow({ s, x, brief, boards, rep, books, now, aside = () => false }) {
  const chars = rep.characters.map((c) => ({ i: c.i, name: c.name, level: c.level, mining: num(s[`Lv0_${c.i}`]?.[1]) }));
  const gone = (id) => { const h = brief.hiding[id]; return !!(h && (h.tick || h.skip)); };
  const focus = new Set(brief.focus.map((f) => f.id)), steps = [];
  const today = new Set((brief.session.done || []).map((d) => d.id)), ticked = [];
  const rows = questRows(x), far = reached(s, chars, rows), far0 = far, late = far >= 6;
  const add = (st) => { if (today.has(st.id)) ticked.push(st); else if (!gone(st.id) && !aside(st)) steps.push(st); };
  const boardOf = (id) => boards.find((b) => b.books?.includes(id)) || boards.find((b) => b.id === id || b.ladder === id);

  // proven by the save: something waits, or its price is in storage. A tap on the matching playbook step is not needed then.
  const proven = ready(x, now), dup = new Set(proven.flatMap((v) => SAME[v.id] || []));
  if (rep.actions.some((a) => a.id === 'beanstalk-dep')) dup.add('beanstalk:deposit');
  proven.filter((v) => v.w === 0 || v.w <= far0).forEach(add);
  // people: hand-ins you can make now come first, then the best reward nobody has yet
  if (rows.some((q) => q.done || q.going.length)) for (const q of rows) {
    if (q.done || q.passed || !q.gives.length || !(q.w >= 1 && q.w <= far)) continue;
    if (late && q.w < 7 && worth(q) < 5) continue; // food and potions from an old errand are not worth the walk
    const c = chars.map((v) => ({ ...v, on: q.st[v.i] === 0, a: ahead(rows, q, v.i) })).sort((a, b) => b.on - a.on || a.a - b.a || b.level - a.level)[0];
    if (!c || c.a > 0) continue; // an earlier quest of this person is the step instead
    const needs = q.needs.map((n) => ({ ...ref(n.id), qty: n.qty, have: held(x, n.id.slice(5)) })), have = needs.length > 0 && needs.every((n) => n.have >= n.qty);
    if (late && !have && q.w < 7 && !(c.on && q.w === 6)) continue; // old errands wait on the Quests page until you can hand them in
    add({ id: `quest:${q.key}`, kind: 'quest', when: 'week', w: q.w, title: `${have ? 'Hand in to' : c.on ? 'Finish for' : 'Talk to'} ${q.npcName}`, sub: q.n, why: q.d.trim() || (have ? 'You already hold everything this quest asks for.' : ''), icon: q.gives[0] && node(q.gives[0].id)?.i, who: c.i, place: { id: `map:${q.map}`, name: q.place }, needs, gives: q.gives.map((g) => ({ ...ref(g.id), qty: g.qty })), board: 'quests', minutes: have ? 2 : 15, value: 50 + worth(q) * 3 + (have ? 40 : 0) + (c.on ? 12 : 0) });
  }

  const gate = proven.find((v) => v.id === 'ready:gate')?.entity; // that boss already has a line of its own
  // bosses: one line for the daily gem limit once the merit is bought, a stop per world before that
  const keys = list(s.CYKeysAll).slice(0, 5).map((k, i) => ({ n: num(k), name: BOSSES[i][0], raw: BOSSES[i][1], w: i + 1 })).filter((k) => k.n >= 1 && k.w <= far);
  const merit = num(s.TaskZZ2?.[1]?.[4]) > 0, gemsLeft = x.resetPassed ? 600 : Math.max(0, 600 - num(s.opt?.[195]));
  if (late || (merit && far >= 2)) {
    if (keys.length && merit && gemsLeft > 0) add({ id: 'boss:gems', kind: 'boss', when: 'daily', w: 0, title: 'Use boss keys for gems', sub: `${fmt(gemsLeft)} gems left today`, why: 'World bosses drop gems up to a daily limit. Use a strong fighter and spend the keys you have most of.', list: keys.sort((a, b) => b.n - a.n).map((k) => `${k.name} (W${k.w}): ${fmt(k.n)} keys`), icon: node(`monster:${keys[0].raw}`)?.i, who: null, board: 'gem-shop', minutes: 8, value: 60 });
  } else for (const k of keys) if (gate !== `monster:${k.raw}`) add({ id: `boss:${k.raw}`, kind: 'boss', when: 'daily', w: k.w, title: `Kill ${k.name}`, sub: `${fmt(k.n)} keys`, why: 'Use your strongest fighter and the highest difficulty it clears. Bosses drop cards, obols, trophies and statues.', icon: node(`monster:${k.raw}`)?.i, who: null, entity: `monster:${k.raw}`, board: null, minutes: 3, value: 60 });

  // rules without a playbook of their own
  for (const a of rep.actions) if (a.kind === 'now' && RULES[a.id]) {
    const [w, t] = RULES[a.id];
    add({ id: a.id, kind: 'system', when: 'now', w, title: t(a), why: a.why, list: a.steps, icon: boardOf(a.id)?.icon || { gear: 'SmithingHammerChisel', merits: 'Quest1' }[a.id] || '', who: null, board: boardOf(a.id)?.id || null, minutes: 5, value: 90 });
  }

  // upgrades and activities of every system. The boss keys line above replaces the gem shop's own.
  const named = chars.filter((c) => c.name.length >= 4).map((c) => ({ i: c.i, name: c.name, re: new RegExp(`(?<!\\w)${c.name.replace(/[^\w ]/g, '\\$&')}(?!\\w)`) }));
  for (const b of books) for (const st of brief.steps[b.id] || []) {
    if (!(st.when in ORDER) || st.id === 'gem-shop:boss-keys' || TIPS.has(st.id) || dup.has(st.id) || (late && QUIET.has(st.id))) continue;
    const bd = boardOf(b.id); if (!bd) continue;
    const w = bd.world === 9 ? 0 : bd.world;
    if (far < (OPENS[b.id] || 0) || /^(Save|Keep) /.test(st.do)) continue; // saving up is not something to tick off
    const who = named.find((c) => st.do.includes(c.name) && c.re.test(st.do));
    add({ id: st.id, kind: st.when === 'active' ? 'fight' : 'system', when: st.when, w, title: TITLES[st.id] || short(st.do, 40), sub: bd.name, act: st.do, why: [st.do, st.detail].filter(Boolean).map((v) => (/[.!?:]$/.test(v.trim()) ? v.trim() : `${v.trim()}.`)).join(' '), icon: bd.icon, who: who?.i ?? null, board: bd.id, minutes: st.minutes, value: ORDER[st.when] + (PRIME.has(st.id) ? 45 : 0) + (focus.has(b.id) ? 30 : 0) + b.leverage * 5 - b.effort * 2 });
  }

  // two rules can see the same empty prayer bars; the one that names the characters stays
  if (steps.some((v) => v.board === 'prayers' && v.id !== 'pray')) { const k = steps.findIndex((v) => v.id === 'pray'); if (k >= 0) steps.splice(k, 1); }

  // A fair share per stop, so no system fills the route. What you finish today uses up its share, so a stop empties and
  // you move on. When the whole route is empty a new lap starts with the next best steps.
  const group = (v) => (v.kind === 'system' || v.kind === 'fight' ? 'system' : v.kind);
  const lap = (full) => [0, 1, 2, 3, 4, 5, 6, 7, 8].map((w) => {
    const l = steps.filter((v) => v.w === w && (w === 8 ? far >= 6 : w <= far)).sort((a, b) => b.value - a.value || a.id.localeCompare(b.id)), past = ticked.filter((v) => v.w === w);
    const left = (g, n) => Math.max(0, n - (full ? 0 : past.filter((v) => group(v) === g).length));
    const used = new Set(), systems = [];
    for (const v of l.filter((q) => group(q) === 'system')) {
      if (systems.length >= left('system', w === 8 ? 1 : w === far && late ? 5 : PER_WORLD.system)) break;
      if (used.has(v.board || v.id)) continue;
      used.add(v.board || v.id); systems.push(v);
    }
    const of = (k) => l.filter((v) => v.kind === k);
    const items = [...of('way').sort((a, b) => b.value - a.value), ...of('ready').sort((a, b) => b.value - a.value), ...of('quest').slice(0, left('quest', PER_WORLD.quest)), ...systems.filter((v) => v.kind === 'system'), ...of('boss'), ...systems.filter((v) => v.kind === 'fight')];
    return { w, done: past.length, past: past.map(({ id, kind, when, minutes }) => ({ id, kind, when, minutes })), items: items.map((v) => ({ ...v, pays: pays(v), items: v.kind === 'quest' ? [] : itemsIn(v.why, 3) })) };
  }).filter((c) => c.items.length || c.done);
  const first = lap(false);
  return first.some((c) => c.items.length) ? first : lap(true);
}
