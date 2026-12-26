// The Talent Book Library: how many books wait and which talents would gain most. A book raises how far one talent can go.
import T from '../talents.json' with { type: 'json' };

const FAR = 40; // fewer levels than this are not worth a book while others are far behind
// how a talent grows with its level, by the game's own formulas
const at = ([a, b, f], l) => ({ add: b ? (((a + b) / b + 0.5 * (l - 1)) / (a / b)) * l * a : l * a, decay: (a * l) / (l + b), decayMulti: 1 + (a * l) / (l + b), bigBase: a + b * l, intervalAdd: a + Math.floor(l / b) })[f];
// what grows matters too: more kills or efficiency help the account, more health hardly does
const weigh = (t) => (/HP|MP|mana|radius|defen|move|accuracy/i.test(t) ? 0.2 : /kill|damage|dmg|drop|exp|effic|afk|sample|ladle|coin|cash|crystal/i.test(t) ? 1 : 0.6);
export function growth(t, from, to) {
  const g = T.grow[t]; if (!g) return null;
  const r = [g[0], g[1]].filter(Boolean).map((f) => at(f, to) / at(f, from)).filter((v) => Number.isFinite(v) && v > 0);
  return r.length ? { times: r[0], score: Math.log(Math.max(1, r[0])) * weigh(g[2]) } : null;
}
// The level books reach today is read off the save: the highest maximum that several talents share. A few talents go
// beyond it by other means, and those stand alone.
export function shelf(x) {
  const all = {}, tabs = (c) => T.cls[x.num(x.s[`CharacterClass_${c.i}`])] || [];
  const max = (c, t) => x.num(x.s[`SM_${c.i}`]?.[t]);
  for (const c of x.chars) for (const t of new Set(tabs(c).flat())) { const m = max(c, t); if (m > 0) all[m] = (all[m] || 0) + 1; }
  const top = Math.max(0, ...Object.entries(all).filter(([, n]) => n >= 3).map(([m]) => +m));
  const rows = x.chars.map((c) => {
    const seen = new Set(), list = [];
    tabs(c).forEach((ids) => ids.forEach((t) => {
      if (seen.has(t) || !x.w.node(`talent:${t}`)) return; seen.add(t);
      const m = max(c, t), lv = x.num(x.s[`SL_${c.i}`]?.[t]);
      if (!(m > 0 && lv >= m && top - m >= FAR)) return;
      const g = growth(t, m, top); if (g && g.times >= 1.1) list.push({ t, m, name: x.w.node(`talent:${t}`).n, ...g });
    }));
    return { c, list: list.sort((a, b) => b.score - a.score || a.m - b.m) };
  });
  return { books: Math.floor(x.num(x.o[55])), open: x.num(x.s.Tower?.[1]) >= 1, top, rows };
}

const names = (l) => (l.length > 4 ? `${l.slice(0, 3).join(', ')} and ${l.length - 3} more` : l.join(', '));
export default [{
  id: 'library', name: 'Talent library', world: 3, icon: 'TalentBook1', tagline: 'Books that raise the ceiling of a talent', books: [],
  how: [
    { title: 'What a book does', text: 'Every talent has a maximum level. A book from the library raises that maximum for one talent of one character. The points still come from you.', icon: 'TalentBook1' },
    { title: 'Books come with time', text: 'The library writes books while you are away. Upgrades of the building, a bubble, a stamp and meals make it faster and raise the level a book can reach.', icon: 'Timecandy1' },
    { title: 'Spend on full talents', text: 'A higher maximum only helps where all levels are already filled. This page puts those first that grow most from their level now to the best book.', icon: 'ClassIcons40' },
    { title: 'When books get better', text: 'Once the library reaches a higher level, older books can be raised again. Go for the talents that are furthest behind, not for the last few levels.', icon: 'TalentBook5' },
  ],
  summary(x) {
    const s = shelf(x); if (!s.open) return { headline: 'Not built yet', sub: 'A building at the Construction Table in World 3', locked: true };
    const n = s.rows.reduce((t, r) => t + r.list.length, 0);
    return { headline: `${s.books} book${s.books === 1 ? '' : 's'} ready`, sub: n ? `${n} full talents would gain from one` : 'No full talent is far behind' };
  },
  build(x) {
    const s = shelf(x); if (!s.open) return { blocks: [{ type: 'tips', items: [{ title: 'Not built yet', text: 'Build the Talent Book Library at the Construction Table in World 3.' }] }] };
    const rows = s.rows.filter((r) => r.list.length), left = rows.flatMap((r) => r.list.map((v) => ({ c: r.c, ...v }))).sort((a, b) => b.score - a.score || a.m - b.m).slice(0, s.books);
    const by = [...left.reduce((m, v) => m.set(v.c, [...(m.get(v.c) || []), v]), new Map())];
    return { blocks: [
      { type: 'stats', items: [{ label: 'Books ready', value: s.books, tone: s.books ? 'gold' : '', icon: 'TalentBook1' }, { label: 'Highest book level so far', value: s.top || '?' }, { label: 'Full talents far below it', value: rows.reduce((t, r) => t + r.list.length, 0) }] },
      ...(left.length ? [{ type: 'steps', title: 'Take these books', items: [{ title: `Take ${left.length} book${left.length === 1 ? '' : 's'} at the library`, text: `${names(by.map(([c]) => c.name))} gain most. The list below says which talents.`, state: 'ready', minutes: 1 + Math.ceil(left.length / 3), when: 'daily' }] },
        { type: 'chars', title: 'Who takes which', note: 'The talents that grow most, best first. The number is the maximum now.', items: by.map(([c, l]) => ({ i: c.i, state: 'ready', text: l.map((v) => `${v.name} (${v.m})`).join(', '), note: `${l.length} book${l.length === 1 ? '' : 's'}` })) }] : []),
      ...rows.map((r) => ({ type: 'tiles', title: r.c.name, note: 'Full talents whose maximum is far below the best book. The number is how much stronger the talent gets there.', size: 'm', items: r.list.slice(0, 24).map((v) => ({ id: `talent:${v.t}`, name: v.name, bottom: `x${v.times.toFixed(1)}`, state: left.some((q) => q.c === r.c && q.t === v.t) ? 'ready' : 'open', note: `Maximum ${v.m}, books reach ${s.top}. ${v.times.toFixed(2)} times as strong there.` })) })),
    ] };
  },
  sources: ['https://idleon.wiki/wiki/Talent_Book_Library'],
}];
