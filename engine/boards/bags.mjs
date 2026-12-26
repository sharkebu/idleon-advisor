// Bags and storage: how much each character can carry of each kind, which inventory bags it has not used yet and which
// storage chests are missing. Sizes and recipes come from the game's own files, what was used comes from the save.
import DATA from '../bags.json' with { type: 'json' };
import { reached } from '../early.mjs';
import { questRows } from './acct.mjs';

const KIND = { Foods: ['Food', 'food in every food slot'], bCraft: ['Materials', 'monster drops'], Mining: ['Mining', 'ores and bars'], Chopping: ['Chopping', 'logs and leaves'], Fishing: ['Fishing', 'fish'], Bugs: ['Catching', 'bugs'], Critters: ['Trapping', 'critters'], Souls: ['Worship', 'souls'] };
const size = (x, i, t) => x.num(x.s[`MaxCarryCap_${i}`]?.[t]);
const names = (l) => (l.length > 4 ? `${l.slice(0, 3).join(', ')} and ${l.length - 3} more` : l.join(', '));
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

// The biggest bag of each kind that somebody on the account can make right now, and who would gain from it.
export function pouches(x) {
  const spent = {}, tabs = x.num(x.s.CYAnvilTabsOwned), smith = Math.max(0, ...x.chars.map((c) => c.lv(2))), who = x.chars.filter((c) => x.s[`MaxCarryCap_${c.i}`]);
  return Object.entries(DATA).map(([t, l]) => {
    const rows = l.map(([raw, cap, tab, lv]) => {
      const needs = x.w.outgoing(`item:${raw}`, 'craft').map((e) => ({ raw: e[2].slice(5), qty: e[3] })).map((n) => ({ ...n, have: x.own(n.raw).chest }));
      const spare = x.w.holdersOf(x.s, raw).reduce((n, h) => n + h.qty, 0);
      return { raw, cap, tab, lv, needs, spare, n: 0, can: tab > 0 && tab <= tabs && lv <= smith && needs.length > 0 };
    });
    // the biggest bag comes first and goes to whoever carries least; what is left over gets the next size down.
    // A fifth more room is not worth the material, and no more than half of what is in the chest is spent: the salts are
    // shared by all kinds, and golden food or bars are wanted elsewhere too.
    const open = who.map((c) => ({ c, cap: size(x, c.i, t) })).sort((a, b) => a.cap - b.cap), give = [];
    const pay = (r) => r.can && r.needs.every((n) => (spent[n.raw] || 0) + n.qty <= n.have / 2) && (r.needs.forEach((n) => { spent[n.raw] = (spent[n.raw] || 0) + n.qty; }), true);
    for (const r of [...rows].reverse()) while (open.length && r.cap >= 1.25 * open[0].cap && (r.n < r.spare || pay(r))) { r.n++; give.push({ ...open.shift(), r }); }
    return { t, name: KIND[t]?.[0] || t, rows, give, best: rows.filter((r) => r.can).at(-1) || null, who: who.map((c) => ({ c, cap: size(x, c.i, t) })) };
  });
}

const far = (x) => reached(x.s, x.chars, questRows(x));
const SHOP = [1, 1, 2, 2, 3, 4, 5, 6, 7], shopWorld = (id) => SHOP[+id.split(':')[1]] ?? 9; // shops 0 and 1 both stand in World 1
const event = /^Inv(Bag112|Bag9|Bag2[2-6]|Storage(3[2-9]|4\d|[HLZ]|99))$/;
const LETTER = { F: 100, S: 101, C: 102, D: 103, N: 104 };
const from = (x, raw) => {
  const w = x.w, l = w.incoming(`item:${raw}`), sell = l.find((e) => e[0] === 'sell' && e[1] !== 'shop:gem'), quest = l.find((e) => e[0] === 'reward'), drop = l.filter((e) => e[0] === 'drop').sort((a, b) => b[3] - a[3])[0], craft = w.outgoing(`item:${raw}`, 'craft');
  if (sell) return { how: 'shop', w: shopWorld(sell[1]), cost: sell[3], text: `${w.node(sell[1])?.n || 'Shop'}, ${x.fmt(sell[3])} coins` };
  if (quest) { const q = w.node(quest[1]); return { how: 'quest', w: q?.w || 1, text: `Quest: ${q?.n || quest[1].slice(6)}` }; }
  if (craft.length) { const parts = craft.map((e) => ({ raw: e[2].slice(5), qty: e[3] })); return { how: 'craft', w: 1, parts, text: 'Craft it at the anvil' }; }
  if (drop) return { how: 'drop', w: 1, text: `Drops from ${w.node(drop[1])?.n || 'monsters'}` };
  return l.some((e) => e[1] === 'shop:gem') ? { how: 'gem', w: 1, text: 'Gem Shop' } : null;
};
// inventory bags are used once per character, storage chests once per account
export function missing(x) {
  const w = far(x), money = x.num(x.s.MoneyBANK), all = Object.keys(x.C.itemNames), who = x.chars.filter((c) => x.s[`InvBagsUsed_${c.i}`]);
  const row = (raw, extra) => ({ raw, name: x.item(raw), from: from(x, raw), ...extra });
  const bags = all.filter((r) => /^InvBag\d+$/.test(r) && !event.test(r)).map((raw) => { const n = +raw.slice(6), key = n < 100 ? n - 1 : n; return row(raw, { lack: who.filter((c) => x.s[`InvBagsUsed_${c.i}`][key] == null), spare: x.w.holdersOf(x.s, raw).reduce((t, h) => t + h.qty, 0) }); });
  const used = x.s.InvStorageUsed, chests = used ? all.filter((r) => /^InvStorage/.test(r) && !event.test(r)).map((raw) => { const v = raw.slice(10), key = LETTER[v] ?? +v - 1; return row(raw, { lack: used[key] == null, spare: x.w.holdersOf(x.s, raw).reduce((t, h) => t + h.qty, 0) }); }) : [];
  const buy = (v) => v.from?.how === 'shop' && v.from.w <= w && v.from.cost <= money / 2;
  return { bags: bags.filter((v) => v.lack.length && v.from), chests: chests.filter((v) => v.lack && v.from), buy, far: w, who };
}

// one line for the jobs of the day: only when it changes much for somebody
export function bagJob(x) {
  const l = pouches(x).filter((p) => p.t === 'Foods' || p.t === 'bCraft').flatMap((p) => p.give.filter((g) => g.r.cap >= 4 * Math.max(25, g.cap)).map((g) => ({ ...g, name: p.name })));
  return l.length ? { who: new Set(l.map((g) => g.c.i)).size, list: l.map((g) => `${g.c.name}: ${x.item(g.r.raw)}, ${g.name.toLowerCase()} ${x.fmt(g.cap)} to ${x.fmt(g.r.cap)}`), icon: l[0].r.raw, n: l.length } : null;
}

export default [{
  id: 'bags', name: 'Bags and storage', world: 9, icon: 'MaxCapBagM8', tagline: 'Room to carry more and store more', books: [],
  how: [
    { title: 'Carry bags', text: 'A carry bag raises how much of one kind of item fits in a slot. Each character uses its own. You can skip sizes, only the biggest one counts.', icon: 'MaxCapBagM8' },
    { title: 'Why it matters', text: 'A full slot stops collecting while you are away. Bigger slots also let a character carry enough material to raise a stamp.', icon: 'StampA1' },
    { title: 'Start with food and materials', text: 'Every character eats and every fighter picks up drops. Skill bags only matter for the characters that do the skill.', icon: 'MaxCapBagF8' },
    { title: 'Inventory bags', text: 'Each inventory bag adds slots to one character, once. The shop bags are the easy ones, the rest come from quests, crafting and rare drops.', icon: 'InvBag1' },
    { title: 'Storage chests', text: 'A storage chest adds slots for the whole account. Buy the ones in the town shops as soon as you can pay for them.', icon: 'InvStorage1' },
  ],
  summary(x) {
    const p = pouches(x), n = p.reduce((t, v) => t + v.give.length, 0);
    if (!p.some((v) => v.who.length)) return { headline: 'Not in this save', locked: true };
    return { headline: n ? `${plural(n, 'bigger bag')} to use` : 'Bags are up to date', sub: `${plural(missing(x).chests.length, 'storage chest')} missing` };
  },
  build(x) {
    const p = pouches(x), m = missing(x), steps = [];
    if (!p.some((v) => v.who.length)) return { blocks: [{ type: 'tips', items: [{ title: 'No bags in this save', text: 'The save does not list what your characters can carry.' }] }] };
    const give = p.flatMap((v) => v.give.map((g) => ({ ...g, t: v.t, name: v.name })));
    for (const v of p.filter((q) => q.give.length)) {
      const group = Map.groupBy ? [...Map.groupBy(v.give, (g) => g.r)] : [...v.give.reduce((o, g) => o.set(g.r, [...(o.get(g.r) || []), g]), new Map())];
      steps.push({ title: `Make ${v.name.toLowerCase()} bags for ${plural(v.give.length, 'character')}`, text: group.map(([r, l]) => `${x.item(r.raw)} (${x.fmt(r.cap)}) for ${names(l.map((g) => g.c.name))}${r.spare >= l.length ? ', already made' : ''}.`).join(' '), state: 'ready', minutes: 1 + v.give.length, items: [group[0][0].raw], w: Math.max(...v.give.map((g) => g.r.cap / Math.max(10, g.cap))) * (v.t === 'Foods' || v.t === 'bCraft' ? 9 : 1) });
    }
    steps.sort((a, b) => b.w - a.w).forEach((v) => delete v.w);
    const shop = m.bags.filter(m.buy), chest = m.chests.filter(m.buy), hold = [...m.bags, ...m.chests].filter((v) => v.spare > 0);
    if (hold.length) steps.unshift({ title: `Use ${hold.length === 1 ? hold[0].name : `${hold.length} bags you already hold`}`, text: hold.map((v) => (Array.isArray(v.lack) ? `${v.name}, for ${names(v.lack.map((c) => c.name))}.` : `${v.name}.`)).join(' '), state: 'ready', minutes: 2, items: hold.map((v) => v.raw) });
    if (chest.length) steps.push({ title: `Buy ${plural(chest.length, 'storage chest')}`, text: chest.map((v) => `${v.name}: ${v.from.text}.`).join(' '), state: 'ready', minutes: 3, items: chest.map((v) => v.raw) });
    if (shop.length) steps.push({ title: 'Buy inventory bags from the shops', text: shop.map((v) => `${v.name} at ${v.from.text}, for ${names(v.lack.map((c) => c.name))}.`).join(' '), state: 'ready', minutes: 5, items: shop.map((v) => v.raw) });
    const state = (v) => (v.spare > 0 || m.buy(v) ? 'ready' : v.from.w > m.far ? 'locked' : 'open');
    return { blocks: [
      { type: 'steps', title: 'Do next', items: steps },
      { type: 'table', title: 'What each character can carry', note: 'Per slot, from bags alone. Stamps, prayers and the gem shop multiply it.', cols: ['Character', ...p.map((v) => ({ label: v.name, num: true }))],
        rows: x.chars.map((c) => [{ name: c.name, text: c.name }, ...p.map((v) => { const cap = size(x, c.i, v.t), g = v.give.some((q) => q.c.i === c.i); return { text: x.fmt(cap), tone: g ? 'warn' : '' }; })]) },
      { type: 'recipes', title: 'The biggest bags you can make', note: 'Parts for one bag. Your highest Smithing level and your anvil tabs decide the size. The advice above never spends more than half of a material.', items: p.filter((v) => v.best).map((v) => { const n = v.give.filter((g) => g.r === v.best).length; return { id: `item:${v.best.raw}`, state: n ? 'ready' : v.who.every((q) => q.cap >= v.best.cap) ? 'done' : 'open', note: n ? `${x.fmt(v.best.cap)} a slot. ${plural(n, 'character')} can use one now.` : `${x.fmt(v.best.cap)} a slot.`, parts: v.best.needs.map((q) => ({ id: `item:${q.raw}`, qty: q.qty, have: q.have })) }; }) },
      { type: 'tiles', title: 'Storage chests you lack', size: 'm', items: m.chests.map((v) => ({ id: `item:${v.raw}`, state: state(v), note: `${v.from.text}.` })) },
      { type: 'tiles', title: 'Inventory bags not everyone has used', note: 'The number is how many characters lack it.', size: 'm', items: m.bags.sort((a, b) => (state(b) === 'ready') - (state(a) === 'ready') || a.lack.length - b.lack.length).map((v) => ({ id: `item:${v.raw}`, top: String(v.lack.length), state: state(v), note: `${v.from.text}. For ${names(v.lack.map((c) => c.name))}.` })) },
    ] };
  },
  sources: ['https://idleon.wiki/wiki/Carry_Bags'],
}];
