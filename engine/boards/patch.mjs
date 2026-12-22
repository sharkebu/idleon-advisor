// The systems of late 2026: Ore Munchers with the Resource Fund and Daily Gifts (13 Dec), the Cape Vine (1 Nov).
import { munchers, fund, gifts, vine } from '../ready.mjs';

const f = (x, v) => x.fmt(Math.ceil(v));
// what each open upgrade gives per ore spent: the relative gain of its multiplier for one more level, per 1,000 ore
const flat = (x) => munchers(x).flatMap((m) => m.rows.filter((r) => r.real).map((r) => ({ ...r, m })));
const plugged = (x, m) => x.chars.filter((c) => x.num(x.s[`CurrentMap_${c.i}`], -1) === m.map);

export default [{
  id: 'munchers', name: 'Ore Munchers and Resource Fund', world: 1, icon: 'Ore3', tagline: 'Seven mining maps that pay the whole account', books: [],
  how: [
    { title: 'Get the ore', icon: 'Ore1', text: 'The new ores come from AFK mining on the seven new maps. Munchers and the Resource Fund take ore from storage, so deposit it first.' },
    { title: 'Ranks', icon: 'Ore3', text: 'A muncher earns EXP for every AFK hour claimed. Each rank lowers its feed cost, and ranks 5, 15 and 25 open its last three upgrades.' },
    { title: 'Resource Fund', icon: 'Gold', text: 'Mr Pigibank sells one-time bonuses for ore. The Class tab helps everyone, the Mining tab helps every other mining goal. Each purchase is bought once.' },
    { title: 'Daily Gifts', icon: 'DG_Gift0', text: 'Claim on days in a row: every third day gives two gifts. Plushies from gifts add mining bonuses. The day turns at 08:00 UTC.' },
  ],
  summary(x) {
    const l = flat(x); if (!l.length) return { headline: 'Not started', sub: 'Mine on the new World 1 maps', locked: !Array.isArray(x.s.Research?.[19]) };
    const can = l.filter((r) => r.open && r.have >= r.cost).length, fu = fund(x);
    return { headline: can ? `${can} upgrades affordable` : `${x.sum(l.map((r) => r.lv))} muncher levels`, sub: fu.map((t) => `${t.name} fund ${t.bought}/${t.buys.length}`).join(', '), cur: fu.reduce((t, v) => t + v.bought, 0), goal: fu.reduce((t, v) => t + v.buys.length, 0) };
  },
  build(x) {
    const M = munchers(x), fu = fund(x), g = gifts(x, Date.now()), l = flat(x);
    const need = new Map();
    const going = (m) => m.rank > 0 || m.rows.some((r) => r.lv > 0) || plugged(x, m).length > 0;
    for (const r of l.filter((v) => v.open && v.have < v.cost && going(v.m))) { const c = need.get(r.raw); if (!c || r.cost < c.cost) need.set(r.raw, r); }
    return { blocks: [
      { type: 'stats', items: [{ label: 'Muncher levels', value: x.sum(l.map((r) => r.lv)), icon: 'Ore3' }, { label: 'Munchers ranked', value: `${M.filter((m) => m.rank > 0).length} / ${M.length}` }, ...fu.map((t) => ({ label: `${t.name} fund`, value: `${t.bought} / ${t.buys.length}` })), g && { label: 'Gift streak', value: g.streak, icon: 'DG_Gift0', sub: g.toDouble === 1 ? 'next claim is double' : `double in ${g.toDouble} days` }] },
      { type: 'farm', title: 'Ore to collect next', note: 'The cheapest open upgrade for each ore.', items: [...need.values()].sort((a, b) => a.cost - b.cost).slice(0, 6).map((r) => ({ raw: r.raw, need: Math.ceil(r.cost), label: r.n, note: r.text })) },
      ...M.filter((m) => m.rank > 0 || m.rows.some((r) => r.lv > 0) || plugged(x, m).length).map((m) => ({ type: 'bars', title: `${m.name}, rank ${m.rank}`, note: `${m.mapName}. ${f(x, m.need - m.exp)} EXP to rank ${m.rank + 1}.${plugged(x, m).length ? ` ${plugged(x, m).map((c) => c.name).join(', ')} here.` : ''}`, items: m.rows.filter((r) => r.real).map((r) => ({ id: 'item:' + r.raw, icon: r.raw, label: `${r.n} LV ${r.lv}`, cur: Math.min(r.have, r.cost), goal: Math.ceil(r.cost), note: r.open ? r.text : `Opens at muncher rank ${r.req}. ${r.text}`, state: !r.open ? 'locked' : r.have >= r.cost ? 'ready' : 'next' })) })),
      { type: 'tiles', title: 'Not started yet', size: 'm', note: 'These maps have no feeding or rank in your save.', items: M.filter((m) => !(m.rank > 0 || m.rows.some((r) => r.lv > 0) || plugged(x, m).length)).map((m) => ({ id: 'map:' + m.map, icon: m.icon, name: m.mapName, bottom: 'rank 0', state: 'open', note: m.rows.filter((r) => r.real).map((r) => r.text.replace(/ (by|gain)? ?[+]?[\d.]+[x%]?.*$/, '')).join('. ') })) },
      ...fu.map((t) => ({ type: 'tiles', title: `${t.name} fund, next purchases`, size: 'm', note: `${t.bought} of ${t.buys.length} bought.`, items: t.buys.filter((b) => !b.own).sort((a, b) => b.can - a.can || a.cost - b.cost).slice(0, 24).map((b) => ({ id: 'item:' + b.raw, icon: b.raw, name: b.gives, bottom: x.fmt(b.cost), cur: Math.min(b.have, b.cost), goal: b.cost, state: b.can ? 'ready' : 'next', note: `${b.n}. You hold ${x.fmt(b.have)} ${x.item(b.raw)}` })) })),
    ] };
  },
  sources: ['https://idleon.wiki/wiki/Mining', 'https://idleon.wiki/wiki/Changelog/2026'],
}, {
  id: 'cape-vine', name: 'Cape Vine', world: 4, icon: 'EquipmentCape3', tagline: 'Every cape you own, on every character', books: [],
  how: [
    { title: 'Hand capes in', icon: 'EquipmentCape3', text: 'Give each cape to Catherine once. The vine then pays its bonus to all characters, and every cape adds 1% to the whole vine. The cape you wear gives nothing on its own any more, so wear any you like.' },
    { title: 'Golden slots', icon: 'EquipmentCape13', text: 'A cape in a golden slot pays its full bonus, any other cape a quarter. Put your strongest capes in the golden slots.' },
    { title: 'Ask Cathie', icon: 'ClassIcons1', text: 'Opens the next golden slot. The character you are on needs class level 1000 for the first, then 500 more each time.' },
  ],
  summary(x) {
    const v = vine(x); if (!v) return { headline: 'Not in this save', sub: 'Talk to Catherine in World 4', locked: true };
    return { headline: v.missing.length ? `${v.missing.length} to hand in` : `${v.on.length} capes on the vine`, sub: `${v.golden} golden slot${v.golden === 1 ? '' : 's'}`, cur: v.on.length, goal: x.C.capes.length };
  },
  build(x) {
    const v = vine(x); if (!v) return { blocks: [{ type: 'tips', items: [{ title: 'Not started', text: 'Catherine in World 4 looks after the vine.' }] }] };
    const top = Math.max(0, ...x.chars.map((c) => c.lv(0))), on = new Set(v.on), miss = new Map(v.missing.map((m) => [m.raw, m]));
    return { blocks: [
      { type: 'stats', items: [{ label: 'On the vine', value: `${v.on.length} / ${x.C.capes.length}`, tone: 'gold' }, { label: 'Golden slots', value: v.golden }, { label: 'Class LV for the next slot', value: v.nextLv, sub: `your best is ${top}` }] },
      { type: 'tiles', title: 'In your bags, not on the vine', size: 'm', items: v.missing.map((m) => ({ id: 'item:' + m.raw, icon: m.raw, name: m.name, bottom: 'hand in', state: 'ready', note: m.line })) },
      { type: 'tiles', title: 'On the vine, in slot order', size: 'm', note: `The first ${v.golden} pay in full.`, items: v.on.map((r, i) => ({ id: 'item:' + r, icon: r, name: x.item(r), top: i < v.golden ? 'golden' : '', state: 'done' })) },
      { type: 'tiles', title: 'Capes you do not have', size: 'm', note: 'Open one to see where it comes from.', items: x.C.capes.filter((r) => !on.has(r) && !miss.has(r)).map((r) => ({ id: 'item:' + r, icon: r, name: x.item(r), state: 'open' })) },
    ] };
  },
  sources: ['https://idleon.wiki/wiki/Changelog/2026'],
}];
