// What changes with the calendar or needs a count nobody wants to do by hand: random events, the event shop, the two
// weekly votes, the Hat Rack and the Apocalypse talents. The tables come from the game (tools/build-live.mjs).
import { farOf } from '../early.mjs';
import D from '../live-data.mjs';
import { eventShop } from '../ready.mjs';

const HOUR = 3600e3, DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], two = (n) => String(n).padStart(2, '0');
const when = (ms) => { const d = new Date(ms); return `${DAYS[d.getDay()]} ${two(d.getHours())}:${two(d.getMinutes())}`; };
const until = (ms, now) => { const m = Math.max(0, Math.round((ms - now) / 60e3)), h = Math.floor(m / 60); return m < 60 ? `${m}m` : h < 24 ? `${h}h ${m % 60}m` : `${Math.floor(h / 24)}d ${h % 24}h`; };
const say = (d, v) => String(d).replace('{', +v.toFixed(2)).replace('}', (1 + v / 100).toFixed(2));

// ---- random events: every hour the game rolls one number for everybody. The roll starts from the hour plus a shift the game keeps on its server.
export const SHIFT = 6663; // checked against 20 events of December 2026
const EVENTS = [['Meteorite', 'EquipmentHats78'], ['Mega Grumblo', 'CardsX7'], ['Glacial Guild', 'CardsX17'], ['Snake Swarm', 'CardsX11'], ['Angry Frogs', 'CardsX3']];
const hash = (n) => {
  let e = Math.imul(n, -862048943), t = 5381;
  e = Math.imul((e << 15) | (e >>> 17), 461845907); t ^= e; t = (Math.imul((t << 13) | (t >>> 19), 5) - 430675100) | 0;
  t = Math.imul(t ^ (t >> 16), -2048144789); t = Math.imul(t ^ (t >> 13), -1028477387); return t ^ (t >> 16);
};
const roll = (n) => { let a = n || 1, b = hash(n) || 1; a = 36969 * (65535 & a) + (a >> 16); b = 18000 * (65535 & b) + (b >> 16); return ((1073741823 & ((a << 16) + b)) % 10007) / 10007; };
export function eventAt(hour, shift = SHIFT) {
  const r = roll(hour + shift), type = [0.045, 0.087, 0.129, 0.171, 0.213].findIndex((v) => r < v);
  if (type < 0) return null;
  const [w1, w2, w3] = D.eventMaps, maps = [[...w1, ...w2, ...w3], [...w1, ...w2], w3, [...w1, ...w2], w1][type];
  return { type, name: EVENTS[type][0], icon: EVENTS[type][1], map: maps[Math.min(Math.floor(roll(hour + shift + 1) * maps.length), maps.length - 1)], at: hour * HOUR };
}
const shiftOf = (x) => { const v = x.s.servervars?.RandEvntHr; return v == null ? SHIFT : x.num(v, SHIFT); };
export const events = (x, now, hours = 24 * 7) => Array.from({ length: hours }, (_, i) => eventAt(Math.floor(now / HOUR) + i, shiftOf(x))).filter(Boolean);
const slab = (x, raw) => x.list(x.s.Cards1).includes(raw) || x.own(raw).total > 0;

// ---- event shop
export function eventShopNow(x) {
  const pts = x.num(x.o[310]), item = (i) => { const [n, d, cost] = D.shop[i]; return { i, n, d, cost, own: !!eventShop(x, i), can: pts >= cost }; };
  const shelves = ['Regular', 'Black market', 'Forbidden aisle'].map((name, k) => ({ name, items: D.rotation.slice(4 * k, 4 * k + 4).map(item) }));
  shelves.forEach((s, k) => { s.open = !k || shelves.slice(0, k).every((q) => q.items.every((i) => i.own)); });
  return { pts, shelves, off: D.shop.map((_, i) => i).filter((i) => !D.rotation.includes(i)).map(item), owned: D.shop.filter((_, i) => eventShop(x, i)).length };
}

// ---- hat rack: 1% per hat, plus a companion, an event shop buy, Minehead and sushi, which only the game adds up
export function hatRack(x) {
  const on = x.list(x.s.Spelunk?.[46]).map(String), set = new Set(on), sum = {};
  for (const id of on) for (const [n, v] of D.hats[id] || []) sum[n] = (sum[n] || 0) + v;
  const multi = 1 + (on.length + 10 * eventShop(x, 30)) / 100;
  return { on, sum, multi, bag: Object.keys(D.hats).filter((id) => !set.has(id) && x.own(id).total > 0), miss: Object.keys(D.hats).filter((id) => !set.has(id)) };
}
const gives = (id) => (D.hats[id] || []).map(([n, v]) => bonus(n, v)).join(', ');
const bonus = (n, v) => (n[0] === '%' ? `+${+v.toFixed(2)}% ${n.slice(2).toLowerCase().replace(/\b(xp|exp|afk)\b/g, (c) => c.toUpperCase()).replace(/^\w/, (c) => c.toUpperCase())}` : `+${+v.toFixed(1)} ${n}`);

// ---- Apocalypse talents: fighting maps this character has taken past a kill count
const TIERS = [['Zow', 1e5, '100K'], ['Chow', 1e6, '1M'], ['Super Chow', 1e8, '100M'], ['Wow', 1e9, '1B']];
const BARB = ['Barbarian', 'Blood Berserker', 'Death Bringer'], THIRD = ['Blood Berserker', 'Death Bringer'];
export function apocalypse(x) {
  return x.chars.filter((c) => BARB.includes(c.cls)).map((c) => {
    const rows = D.fights.filter(([m]) => x.s[`KLA_${c.i}`]?.[m] != null).map(([map, raw]) => ({ map, raw, kills: Math.max(0, x.num(x.list(x.C.mapPortals?.[map])[0]) - x.num(x.list(x.s[`KLA_${c.i}`][map])[0])) }));
    return { c, rows, tiers: TIERS.filter((_, i) => !i || THIRD.includes(c.cls)).map(([name, at, word]) => ({ name, at, word, done: rows.filter((r) => r.kills >= at).length, left: rows.filter((r) => r.kills < at).sort((a, b) => b.kills - a.kills) })) };
  });
}

// ---- the two weekly votes
const week = (x) => {
  const sv = x.s.servervars || {}, ids = (k, l) => x.list(sv[k]).map((v) => x.num(v, -1)).filter((v) => l[v]);
  return { ballot: ids('voteCategories', D.ballot), merit: ids('voteCat2', D.merit), meritNow: x.num(x.o[453], -1), voted: x.num(x.o[472]) === 1 };
};

// what each ballot bonus is good for: [world it needs, page, what to do with the week]
const USE = { 1: [1, 'damage', 'Open the maps and beat the bosses that just stopped you.'], 2: [1, 'damage', 'Stats raise damage and skilling at once. Try the maps and bosses that just stopped you.'], 3: [1, 'characters', 'Try the map where your hits miss or you die too fast.'], 4: [1, 'guild', 'Log in every day, and spend the guild points.'],
  5: [1, 'deathnote', 'Leave fighters where a portal or a Death Note count is still open.'], 6: [1, 'characters', 'Everyone earns more while away. Make sure nobody stands idle.'], 7: [1, 'smithing', 'Put your miner on the best ore it can mine.'], 8: [2, 'islands', 'Put your fisher to work.'], 9: [1, 'characters', 'Put your chopper on the best tree it can cut.'], 10: [2, 'characters', 'Put your bug catcher to work.'],
  11: [3, 'printer', 'Take your best samples first, then let the printer run all week.'], 12: [2, 'cauldrons', 'Spend liquids as they fill, on bubbles and vials.'], 13: [4, 'cooking', 'Upgrade meals and finish the new ones.'], 14: [2, 'dungeons', 'Spend your saved dungeon runs this week.'], 15: [1, 'characters', 'Move fighters to their best EXP map.'], 16: [4, 'breeding', 'Keep the incubator full of eggs, and level Breeding.'],
  17: [2, 'sigils', 'Put characters in the Lab with a sigil picked.'], 18: [3, 'buildings', 'Fill every building slot, and swap in your best cogs.'], 19: [3, 'shrines', 'Place your shrines where people claim AFK time.'], 20: [5, 'sailing', 'Send your best boats to the islands with artifacts left.'], 21: [5, 'gaming', 'Use your DNA on new species.'], 22: [5, 'gaming', 'Dig with the shovel.'], 23: [5, 'divinity', 'Collect Divinity points and unlock or bless a god.'], 24: [5, 'sailing', 'Level your captains.'],
  25: [6, 'sneaking', 'Send your ninjas a floor deeper.'], 26: [1, 'beanstalk', 'Equip your golden food while you farm.'], 27: [1, 'bag', 'Farm the rare drop you have been waiting for.'], 28: [6, 'summoning', 'Gather essence and buy Summoning upgrades.'], 29: [6, 'farming', 'Trade crops at the end of the week, and go for new ones.'], 30: [3, 'trapping', 'Collect your traps, and spend worship charge.'], 31: [4, 'lab', 'Leave one more character in the Lab.'],
  32: [3, 'equinox', 'Take every full Equinox bar right away. A full bar stops filling.'], 33: [3, 'refinery', 'Turn on every salt you can feed.'], 34: [1, 'stamps', 'Farm coins this week, then buy stamps and upgrades.'] };

export default [{
  id: 'random-events', name: 'Random events', world: 9, icon: 'EquipmentHats78', tagline: 'Which boss turns up where, hour by hour', books: [],
  how: [
    { title: 'One hour, one map', icon: 'CardsX7', text: 'An event starts on the hour on one map and is gone when the hour ends. Everybody sees the same event at the same time.' },
    { title: 'Who can join', icon: 'CardsX3', text: 'The character on that map needs class level 14. After you beat an event boss, no other shows up for you until the daily reset.' },
    { title: 'Bring friends', icon: 'CardsX11', text: 'The boss gets more health with every player on the map, and the chance of a second round of loot grows too.' },
    { title: 'Prizes', icon: 'CardsX17', text: 'Each boss rolls for its own rare items, 1 in 60 to 1 in 120, and may add gems, Golden Food coupons, statues, EXP balloons and pearls.' },
  ],
  summary(x) {
    const n = Date.now(), e = events(x, n)[0], all = D.prizes.flat();
    return { headline: e ? `${e.name} ${e.at <= n ? 'now' : when(e.at)}` : 'Nothing this week', sub: e ? x.w.WORLD.mapNames[e.map] || '' : '', cur: all.filter(([id]) => slab(x, id)).length, goal: all.length };
  },
  build(x) {
    const now = Date.now(), l = events(x, now), all = D.prizes.flat().map(([id, odds]) => ({ id, odds, own: slab(x, id) })), miss = (e) => D.prizes[e.type].filter(([id]) => !slab(x, id)).map(([id]) => x.item(id));
    const done = x.num(x.o[137]) === 1 && !x.resetPassed, want = l.find((e) => miss(e).length);
    return { blocks: [
      { type: 'stats', items: [
        l[0] && { label: l[0].at <= now ? 'Running now' : 'Next event', value: l[0].name, sub: l[0].at <= now ? `${until(l[0].at + HOUR, now)} left` : `in ${until(l[0].at, now)}`, icon: l[0].icon, tone: 'gold' },
        want && { label: 'Next with a prize you miss', value: want.name, sub: `${when(want.at)}: ${miss(want).join(', ')}`, icon: want.icon },
        { label: 'Rare prizes found', value: `${all.filter((a) => a.own).length} / ${all.length}` },
        { label: 'Your event today', value: done ? 'Done' : 'Open', tone: done ? 'good' : 'warn', sub: done ? 'the next one counts after the reset' : 'one boss a day' },
      ].filter(Boolean) },
      { type: 'places', title: 'The next three', note: 'In your own time. Each lasts until the hour ends.', items: l.slice(0, 3).map((e, i) => ({ map: e.map, id: `map:${e.map}`, icon: e.icon, name: `${e.name}, ${when(e.at)}`, req: e.at <= now ? 'now' : `in ${until(e.at, now)}`, state: e.at <= now ? 'ready' : i < 2 ? 'next' : 'open', note: miss(e).length ? `You still miss ${miss(e).join(' and ')}` : 'You have its rare prizes' })) },
      { type: 'table', title: 'The whole week', note: 'A name in gold can still drop a prize you miss.', cols: ['Starts', 'In', 'Event', 'Map'], rows: l.map((e) => [when(e.at), e.at <= now ? 'now' : until(e.at, now), { icon: e.icon, text: e.name, tone: miss(e).length ? 'gold' : '' }, x.w.WORLD.mapNames[e.map] || '']) },
      { type: 'tiles', title: 'Rare prizes', size: 'm', items: D.prizes.flatMap((p, t) => p.map(([id, odds]) => ({ id: `item:${id}`, icon: id, name: x.item(id), bottom: `1 in ${odds}`, state: slab(x, id) ? 'done' : 'open', note: `From ${EVENTS[t][0]}, 1 in ${odds} per boss` }))) },
    ] };
  },
  sources: ['https://idleon.wiki/wiki/Random_Events'],
}, {
  id: 'event-shop', name: 'Event shop', world: 9, icon: 'EventShopBuy9', tagline: 'Permanent upgrades for event points', books: [],
  how: [
    { title: 'Points', icon: 'EventShopBuy9', text: 'Points come from the event that is running. They stay when it ends, so what you do not spend now buys something from the next event.' },
    { title: 'Three shelves', icon: 'EventShopBuy3', text: 'Own all four on the first shelf and the second opens. Own those too and the third opens.' },
    { title: 'Bought once', icon: 'EventShopBuy10', text: 'Each upgrade is bought once and works for the whole account, forever. What an event sells changes with every event.' },
  ],
  summary(x) { const e = eventShopNow(x), can = e.shelves.filter((s) => s.open).flatMap((s) => s.items).filter((i) => !i.own && i.can).length; return { headline: can ? `${can} you can buy` : `${e.pts} points`, sub: can ? `${e.pts} points` : 'Save up for the next one', cur: e.owned, goal: D.shop.length }; },
  build(x) {
    const e = eventShopNow(x), left = (s) => s.items.filter((i) => !i.own), need = left(e.shelves[0]).reduce((t, i) => t + i.cost, 0), next = e.shelves.filter((s) => s.open).flatMap(left).sort((a, b) => a.cost - b.cost)[0];
    const tile = (i, open) => ({ icon: `EventShopBuy${i.i}`, name: i.n, bottom: i.own ? 'owned' : `${i.cost}`, state: i.own ? 'done' : !open ? 'locked' : i.can ? 'ready' : 'next', note: `${i.d}${/[.!?]$/.test(i.d) ? '' : '.'} ${i.own ? 'You own it.' : i.can ? `${i.cost} points, you can pay.` : `${i.cost} points, ${i.cost - e.pts} more needed.`}` });
    return { blocks: [
      { type: 'stats', items: [{ label: 'Event points', value: e.pts, tone: 'gold' }, { label: 'Upgrades owned', value: `${e.owned} / ${D.shop.length}` }, next && { label: 'Cheapest open one', value: next.n, sub: next.can ? 'you can pay now' : `${next.cost - e.pts} more to go`, icon: `EventShopBuy${next.i}` }, need > 0 && { label: 'To open the black market', value: `${Math.max(0, need - e.pts)} points`, sub: `${left(e.shelves[0]).length} left on the first shelf` }].filter(Boolean) },
      ...e.shelves.map((s, k) => ({ type: 'tiles', title: s.name, size: 'l', note: s.open ? (left(s).length ? 'Open for you.' : 'You own all four.') : `Opens when you own everything on the ${k === 1 ? 'first shelf' : 'first two shelves'}.`, items: s.items.map((i) => tile(i, s.open)) })),
      { type: 'tiles', title: 'Not on sale in this event', size: 'm', note: 'They come back with later events.', items: e.off.filter((i) => !i.own).sort((a, b) => a.cost - b.cost).map((i) => ({ ...tile(i, true), state: 'open' })) },
      { type: 'tiles', title: 'Yours', size: 'm', items: [...e.off, ...e.shelves.flatMap((s) => s.items)].filter((i) => i.own).map((i) => tile(i, true)) },
    ] };
  },
  sources: ['https://idleon.wiki/wiki/Changelog/2026'],
}, {
  id: 'weekly-votes', name: 'Weekly votes', world: 9, also: [2, 7], icon: 'Timecandy1', tagline: 'Bonus Ballot in World 2, Meritocracy in World 7', books: [],
  how: [
    { title: 'Bonus Ballot', icon: 'ClassIcons1', text: 'Players vote each week on one of a few bonuses. The winner works for everybody for the next week, whoever you voted for.' },
    { title: 'Meritocracy', icon: 'ClassIcons30', text: 'A second vote in World 7 with much stronger bonuses. It pays a quarter for those who may not vote, and in full once you may.' },
    { title: 'Play to the week', icon: 'Timecandy1', text: 'Look at this week\'s winner first: on a Cooking or Breeding week push those, on an EXP or damage week push levels and bosses.' },
  ],
  // the ballot is the one that stands in World 2, so it speaks first; when nobody told us the winner, that is the thing to do
  summary(x) { const w = week(x), m = w.meritNow > 0 && D.merit[w.meritNow], b = D.ballot[w.ballot[0]]; return b ? { headline: 'Bonus Ballot', sub: say(...b).slice(0, 58) } : { headline: 'Which bonus won the ballot?', sub: m ? `Meritocracy: ${say(m[0], m[1])}`.slice(0, 70) : 'Pick it here and see what to do with it' }; },
  build(x) {
    const w = week(x), b = w.ballot, m = w.meritNow > 0 ? D.merit[w.meritNow] : null, meritVote = w.merit.slice(1);
    const pay = m && (w.voted ? m[1] : m[1] / 4), short = ([d, v]) => (d.includes('}') ? `${(1 + v / 100).toFixed(2)}x` : `+${+v.toFixed(2)}%`);
    const row = (l, i, tone) => { const [d, v] = l[i]; return tone ? { text: say(d, v), tone } : say(d, v); };
    const use = USE[b[0]];
    return { blocks: [
      { type: 'ballot', title: 'What won this week?', cur: b[0] || 0, items: D.ballot.map((v, i) => ({ i, name: say(...v) })).slice(1), use: use && use[0] <= farOf(x) ? { text: use[2], page: use[1] } : null },
      { type: 'stats', items: [
        b.length && { label: 'Ballot this week', value: short(D.ballot[b[0]]), sub: say(...D.ballot[b[0]]), tone: 'gold' }, m && { label: 'Meritocracy this week', value: short([m[0], pay]), sub: say(m[0], pay), tone: 'gold' },
        { label: 'Your Meritocracy share', value: w.voted ? 'Full' : 'A quarter', tone: w.voted ? 'good' : 'warn' },
      ].filter(Boolean) },
      { type: 'steps', title: 'On the ballot for next week', note: 'Vote for the one that helps what you push.', items: b.slice(1).map((i) => ({ title: say(...D.ballot[i]), state: 'open' })) },
      { type: 'steps', title: 'Up for the next Meritocracy', items: meritVote.map((i) => ({ title: say(...D.merit[i]), state: 'open' })) },
      { type: 'table', title: 'Every ballot bonus', note: 'Base strength. Your own multipliers come on top.', cols: ['Bonus'], rows: D.ballot.map((v, i) => [row(D.ballot, i, i === b[0] ? 'good' : '')]) .slice(1) },
      { type: 'table', title: 'Every Meritocracy bonus', cols: ['Bonus'], rows: D.merit.map((v, i) => [row(D.merit, i, i === w.meritNow ? 'good' : '')]).slice(1) },
    ].filter(Boolean) };
  },
  sources: ['https://idleon.wiki/wiki/Bonus_Ballot', 'https://idleon.wiki/wiki/Meritocracy'],
}, {
  id: 'hat-rack', name: 'Hat Rack', world: 3, icon: 'EquipmentHats21', tagline: 'Every premium hat works at once', books: [],
  how: [
    { title: 'Hand hats in', icon: 'EquipmentHats21', text: 'Give each premium hat to the rack in World 3 once. Its bonus then works on every character, so what a character wears in that slot is only looks.' },
    { title: 'Each hat lifts all', icon: 'EquipmentHats78', text: 'Every hat on the rack adds 1% to the whole rack. Even a hat with a bonus you do not need is worth handing in.' },
    { title: 'Where hats come from', icon: 'EquipmentHats78', text: 'Events, random event bosses, the weekly battle shop, bosses and the Gem Shop. Open a hat to see where it drops.' },
  ],
  summary(x) { const h = hatRack(x); return Array.isArray(x.s.Spelunk?.[46]) ? { headline: h.bag.length ? `${h.bag.length} to hand in` : `${h.on.length} hats`, sub: `${h.multi.toFixed(2)}x on all of them`, cur: h.on.length, goal: Object.keys(D.hats).length } : { headline: 'Not in this save', sub: 'Found in World 3', locked: true }; },
  build(x) {
    const h = hatRack(x), hat = (id, state, bottom) => ({ id: `item:${id}`, icon: id, name: x.item(id), bottom, state, note: gives(id) || 'No bonus of its own, still 1% for the rack' });
    const all = Object.entries(h.sum).sort((a, b) => (a[0][0] === '%' ? 0 : 1) - (b[0][0] === '%' ? 0 : 1) || b[1] - a[1]);
    return { blocks: [
      { type: 'stats', items: [{ label: 'Hats on the rack', value: `${h.on.length} / ${Object.keys(D.hats).length}`, tone: 'gold' }, { label: 'Rack multiplier', value: `${h.multi.toFixed(2)}x`, sub: 'from hats and the event shop' }, { label: 'In your bags', value: h.bag.length, tone: h.bag.length ? 'warn' : 'good' }] },
      { type: 'tiles', title: 'Hand these in now', size: 'm', items: h.bag.map((id) => hat(id, 'ready', 'hand in')) },
      { type: 'table', title: 'What the rack gives you', cols: ['Bonus', { label: 'You get', num: true }], rows: all.map(([n, v]) => [bonus(n, v * h.multi).replace(/^\S+ /, ''), bonus(n, v * h.multi).split(' ')[0]]) },
      { type: 'tiles', title: 'Hats you miss', size: 'm', note: 'Open one to see where it comes from.', items: h.miss.filter((id) => !h.bag.includes(id)).map((id) => hat(id, 'open')) },
      { type: 'tiles', title: 'On the rack', size: 'm', items: h.on.map((id) => hat(id, 'done')) },
    ] };
  },
  sources: ['https://idleon.wiki/wiki/Changelog/2025'],
}, {
  id: 'apocalypse', name: 'Zow, Chow and Wow', world: 9, icon: 'ClassIcons8', tagline: 'Kill counts of the Barbarian line', books: [],
  how: [
    { title: 'Zow', icon: 'ClassIcons8', text: 'A Barbarian talent: more damage for every map where this character has 100,000 kills.' },
    { title: 'Chow', icon: 'ClassIcons10', text: 'A Blood Berserker talent: more Cooking EXP and speed for every map with 1 million kills. Super Chow, from Enhancement on the Voidwalker, multiplies it by 1.1 for every map with 100 million.' },
    { title: 'Wow', icon: 'ClassIcons14', text: 'Better Golden Food for every map with 1 billion kills. It works for the whole account.' },
    { title: 'Only its own kills', icon: 'WorshipSkull5', text: 'Death Note adds up all characters, these talents do not. The kills must come from this one, AFK or active, so finish the closest map first.' },
  ],
  summary(x) { const l = apocalypse(x); if (!l.length) return { headline: 'No Barbarian line', sub: 'Needs a Barbarian', locked: true }; const best = l[0], t = best.tiers.find((v) => v.left.length) || best.tiers[0]; return { headline: `${t.name} ${t.done} of ${best.rows.length}`, sub: `${best.c.name}, ${t.word} kills per map`, cur: t.done, goal: best.rows.length }; },
  build(x) {
    const l = apocalypse(x); if (!l.length) return { blocks: [{ type: 'tips', items: [{ title: 'No Barbarian line yet', text: 'These talents belong to the Barbarian and what it grows into.' }] }] };
    const cell = (v, k) => { const t = v.tiers[k]; return t ? `${t.done} / ${v.rows.length}` : ''; };
    return { blocks: [{ type: 'table', title: 'Maps counted so far', note: 'How many fighting maps each one has taken past the mark.', cols: ['Character', ...TIERS.map(([n, , w]) => ({ label: `${n} ${w}`, num: true }))], rows: l.map((v) => [v.c.name, ...TIERS.map((_, k) => cell(v, k))]) }, ...l.flatMap(({ c, tiers }) => tiers.filter((t) => t.left.length).slice(0, 2).map((t) => ({ type: 'bars', title: `${c.name}: closest maps for ${t.name}`, note: `${t.left.length} maps are under ${t.word} kills.`, items: t.left.slice(0, 12).map((r) => ({ id: `monster:${r.raw}`, label: x.w.WORLD.mapNames[r.map] || '', cur: Math.floor(r.kills), goal: t.at, note: `${x.fmt(Math.ceil(t.at - r.kills))} kills to go`, state: r.kills >= t.at * 0.5 ? 'next' : 'open' })) })))] };
  },
  sources: ['https://idleon.wiki/wiki/Barbarian', 'https://idleon.wiki/wiki/Blood_Berserker'],
}];
