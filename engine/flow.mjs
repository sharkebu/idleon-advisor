// The flow: one route through the account. Collect, then world by world (people, upgrades, bosses), then park everyone.
// Every step is a few words; the reason and the items wait behind a tap. Finished steps make room for the next ones.
import { num, list } from './parse.mjs';
import { itemsIn, node, ref } from './world.mjs';
import { questRows, ahead, worth, held } from './boards/acct.mjs';
import { fmt } from './coach.mjs';
import { TITLES, TIPS } from './titles.mjs';

const D = 864e5, PER_WORLD = { quest: 2, system: 3 };
const ORDER = { once: 60, daily: 52, active: 44, weekly: 34 };
const BOSSES = [['Amarok', 'wolfA'], ['Efaunt', 'Boss2A'], ['Chizoar', 'Boss3A'], ['Massive Troll', 'Boss4A'], ['Kattlekruk', 'Boss5A']];
// rules that playbooks do not already cover, in a few words
const RULES = { 'beanstalk-dep': [6, () => 'Feed the Beanstalk'], statueup: [1, () => 'Upgrade your statues'], merits: [0, () => 'Spend merit points'], pray: [3, () => 'Equip missing prayers'], gear: [0, (a) => `Craft ${a.steps.length} gear upgrade${a.steps.length === 1 ? '' : 's'}`] };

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

// The mining expansion of 13 Dec 2026. Only what the patch notes say: the game data for it is not out yet.
const PATCH = Date.UTC(2026, 11, 13);
function patchSteps(s, chars, now) {
  if (now < PATCH) return [];
  const miner = [...chars].sort((a, b) => b.mining - a.mining)[0], out = [];
  const add = (id, w, when, title, why, icon, who = null) => out.push({ id: `new:${id}`, w, when, title, why, icon, who, kind: 'new', fresh: true, minutes: 3, value: 95 });
  add('gift', 0, 'daily', 'Open your Daily Gift', 'Claiming on consecutive days raises the number of gifts.', 'PremiumGem');
  if (now < PATCH + 30 * D) add('code', 0, 'ever', 'Enter code DIGDUGWOW', 'Type it at the top right of Daily Gifts for free giftboxes.', 'PremiumGem');
  if (miner) add('maps', 1, 'ever', 'Visit the new mining maps', `Seven new maps in World 1 open with Mining level. ${miner.name} is your best miner at LV ${miner.mining}. The patch notes do not list the levels needed.`, 'ClassIcons42', miner.i);
  add('muncher', 1, 'week', 'Feed the Ore Munchers', 'One on each new mining map, each with five multiplier bonuses for the whole account.', 'Copper', miner?.i ?? null);
  add('fund', 1, 'week', 'Trade at Mr Pigibank', 'His new Resource Fund turns resources into skill and class bonuses. Mining and Class tabs are open.', 'Gold');
  const rift = num(s.Rift?.[0]);
  if (rift >= 50 && rift < 66) add('rift', 4, 'week', 'Clear Rift 66', `Your save shows rift ${rift}. Celestial Skulls, the new last Death Note skull, open after Rift 66.`, 'CardsG12');
  return out;
}

// The furthest world the account has been in: a quest taken there or a character standing there. Nothing known means no limit.
export function reached(s, chars, rows) {
  const quest = rows.filter((q) => q.w <= 7 && q.st.some((v) => v >= 0)).map((q) => q.w);
  const maps = chars.map((c) => num(s[`CurrentMap_${c.i}`], -1)).filter((m) => m >= 0).map((m) => Math.floor(m / 50) + 1).filter((w) => w <= 7);
  return quest.length || maps.length ? Math.max(1, ...quest, ...maps) : 7;
}

export function flow({ s, x, brief, boards, rep, books, now }) {
  const chars = rep.characters.map((c) => ({ i: c.i, name: c.name, level: c.level, mining: num(s[`Lv0_${c.i}`]?.[1]) }));
  const gone = (id) => { const h = brief.hiding[id]; return !!(h && (h.tick || h.skip)); };
  const focus = new Set(brief.focus.map((f) => f.id)), steps = [];
  const today = new Set((brief.session.done || []).map((d) => d.id)), ticked = [];
  const add = (st) => { if (today.has(st.id)) ticked.push(st); else if (!gone(st.id)) steps.push(st); };
  const boardOf = (id) => boards.find((b) => b.books?.includes(id)) || boards.find((b) => b.id === id || b.ladder === id);

  patchSteps(s, chars, now).forEach(add);
  // people: hand-ins you can make now come first, then the best reward nobody has yet
  const rows = questRows(x), far = reached(s, chars, rows);
  if (rows.some((q) => q.done || q.going.length)) for (const q of rows) {
    if (q.done || q.passed || !q.gives.length || !(q.w >= 1 && q.w <= far)) continue;
    const c = chars.map((v) => ({ ...v, on: q.st[v.i] === 0, a: ahead(rows, q, v.i) })).sort((a, b) => b.on - a.on || a.a - b.a || b.level - a.level)[0];
    if (!c || c.a > 0) continue; // an earlier quest of this person is the step instead
    const needs = q.needs.map((n) => ({ ...ref(n.id), qty: n.qty, have: held(x, n.id.slice(5)) })), have = needs.length > 0 && needs.every((n) => n.have >= n.qty);
    add({ id: `quest:${q.key}`, kind: 'quest', when: 'week', w: q.w, title: `${have ? 'Hand in to' : c.on ? 'Finish for' : 'Talk to'} ${q.npcName}`, sub: q.n, why: q.d.trim(), icon: q.gives[0] && node(q.gives[0].id)?.i, who: c.i, place: { id: `map:${q.map}`, name: q.place }, needs, gives: q.gives.map((g) => ({ ...ref(g.id), qty: g.qty })), board: 'quests', minutes: have ? 2 : 15, value: 50 + worth(q) * 3 + (have ? 40 : 0) + (c.on ? 12 : 0) });
  }

  // bosses: banked keys, one stop per world
  list(s.CYKeysAll).slice(0, 5).forEach((k, i) => {
    if (num(k) < 1) return;
    const [name, raw] = BOSSES[i];
    add({ id: `boss:${raw}`, kind: 'boss', when: 'daily', w: i + 1, title: `Kill ${name}`, sub: `${fmt(num(k))} keys`, why: 'Use your strongest fighter and the highest difficulty it clears. Bosses drop cards, obols, trophies and statues, and gems up to the daily limit once the merit is bought.', icon: node(`monster:${raw}`)?.i, who: null, entity: `monster:${raw}`, board: 'gem-shop', minutes: 3, value: 60 });
  });

  // rules without a playbook of their own
  for (const a of rep.actions) if (a.kind === 'now' && RULES[a.id]) {
    const [w, t] = RULES[a.id];
    add({ id: a.id, kind: 'system', when: 'now', w, title: t(a), why: a.why, list: a.steps, icon: boardOf(a.id)?.icon || { gear: 'SmithingHammerChisel', merits: 'TaskSc1' }[a.id] || '', who: null, board: boardOf(a.id)?.id || null, minutes: 5, value: 90 });
  }

  // upgrades and activities of every system. The boss keys line above replaces the gem shop's own.
  for (const b of books) for (const st of brief.steps[b.id] || []) {
    if (!(st.when in ORDER) || st.id === 'gem-shop:boss-keys' || TIPS.has(st.id)) continue;
    const bd = boardOf(b.id); if (!bd) continue;
    const w = bd.world === 9 ? 0 : bd.world;
    const who = chars.find((c) => c.name.length >= 4 && new RegExp(`(?<!\\w)${c.name.replace(/[^\w ]/g, '\\$&')}(?!\\w)`).test(st.do));
    add({ id: st.id, kind: st.when === 'active' ? 'fight' : 'system', when: st.when, w, title: TITLES[st.id] || short(st.do, 40), sub: bd.name, why: [st.do, st.detail].filter(Boolean).join(' '), icon: bd.icon, who: who?.i ?? null, board: bd.id, minutes: st.minutes, value: ORDER[st.when] + (focus.has(b.id) ? 30 : 0) + b.leverage * 5 - b.effort * 2 });
  }

  // A fair share per stop, so no system fills the route. What you finish today uses up its share, so a stop empties and
  // you move on. When the whole route is empty a new lap starts with the next best steps.
  const group = (v) => (v.kind === 'system' || v.kind === 'fight' ? 'system' : v.kind);
  const lap = (full) => [0, 1, 2, 3, 4, 5, 6, 7, 8].map((w) => {
    const l = steps.filter((v) => v.w === w && (w === 8 ? far >= 6 : w <= far)).sort((a, b) => b.value - a.value || a.id.localeCompare(b.id)), past = ticked.filter((v) => v.w === w);
    const left = (g, n) => Math.max(0, n - (full ? 0 : past.filter((v) => group(v) === g).length));
    const used = new Set(), systems = [];
    for (const v of l.filter((q) => group(q) === 'system')) {
      if (systems.length >= left('system', w === 8 ? 1 : PER_WORLD.system)) break;
      if (used.has(v.board || v.id)) continue;
      used.add(v.board || v.id); systems.push(v);
    }
    const of = (k) => l.filter((v) => v.kind === k);
    const items = [...of('new'), ...of('quest').slice(0, left('quest', PER_WORLD.quest)), ...systems.filter((v) => v.kind === 'system'), ...of('boss'), ...systems.filter((v) => v.kind === 'fight')];
    return { w, done: past.length, items: items.map(({ value, ...v }) => ({ ...v, items: v.kind === 'quest' ? [] : itemsIn(v.why, 3) })) };
  }).filter((c) => c.items.length || c.done);
  const first = lap(false);
  return first.some((c) => c.items.length) ? first : lap(true);
}
