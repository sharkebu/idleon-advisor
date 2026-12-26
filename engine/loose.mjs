// Loose ends per character: points nobody spent and slots nobody filled. Each one is a minute in the game and helps from
// then on. Only what the save shows; a single leftover point is not worth a visit.
import { num, list } from './parse.mjs';
import { poFree } from './boards/w2.mjs';

const filled = (l) => l.filter((v) => v && v !== 'B' && v !== 'Blank').length;
export function loose(x) {
  const s = x.s, cards = x.chars.map((c) => filled(list(s[`CardEquip_${c.i}`]))), owned = Object.values(s.Cards0 || {}).filter((n) => num(n) > 0).length;
  return x.chars.map((c) => {
    const out = [], add = (what, text) => out.push({ what, text }), lv = c.lv(0);
    const st = list(s[`AnvilPAstats_${c.i}`]), sel = [].concat(s[`AnvilPAselect_${c.i}`] ?? []).map((v) => num(v, -1)), pts = num(st[0]);
    if (pts >= 5) add('anvil', `Spend ${pts} anvil points`);
    if (st.length && sel.length && lv >= 5 && sel.every((v) => v < 0)) add('anvil', 'Pick something for its anvil to make');
    // nobody is asked for more slots than a character of the same level or lower already fills
    const best = Math.max(0, ...x.chars.filter((o) => o.i !== c.i && o.lv(0) <= lv).map((o) => cards[o.i])), free = Math.min(owned, Math.max(best, 1)) - cards[c.i];
    if (Array.isArray(s[`CardEquip_${c.i}`]) && free > 0) add('cards', `Equip ${free} more card${free === 1 ? '' : 's'}`);
    const eq = s[`EquipOrder_${c.i}`]?.[2];
    if (Array.isArray(eq) && lv >= 5 && !filled(eq)) add('food', 'Give it food');
    else if (Array.isArray(eq) && num(s[`FoodSlO_${c.i}`]) > 0) { const n = eq.slice(0, num(s[`FoodSlO_${c.i}`])).filter((v) => v === 'Blank').length; if (n) add('food', `Fill ${n} empty food slot${n === 1 ? '' : 's'}`); }
    const tools = x.chars.map((o) => s[`EquipOrder_${o.i}`]?.[1]), mine = s[`EquipOrder_${c.i}`]?.[1];
    if (Array.isArray(mine) && lv >= 5) {
      // a tool slot counts as open once most of the others use it
      const n = [0, 1, 2, 3, 4, 5].filter((k) => mine[k] === 'Blank' && tools.filter((l) => l && filled([l[k]])).length * 2 > x.chars.length).length;
      if (n) add('tools', `Put a tool in ${n} empty slot${n === 1 ? '' : 's'}`);
    }
    const god = (i) => num(s.Divinity?.[i + 12], -1);
    if (Array.isArray(s.Divinity) && god(c.i) < 0 && c.lv(14) > 1 && x.chars.some((o) => o.i !== c.i && god(o.i) >= 0)) add('god', 'Link it to a god');
    const bub = s.CauldronBubbles?.[c.i], most = Math.max(0, ...x.chars.map((o) => list(s.CauldronBubbles?.[o.i]).filter((v) => v && v !== '_').length));
    if (Array.isArray(bub) && lv >= 20) { const n = Math.min(bub.length, most) - bub.filter((v) => v && v !== '_').length; if (n > 0) add('bubbles', `Equip ${n} more bubble${n === 1 ? '' : 's'}`); }
    const signs = String(s[`PVtStarSign_${c.i}`] ?? '');
    if (/^[_,]+$/.test(signs) && Object.values(s.StarSg || {}).some((v) => num(v) > 0)) add('sign', 'Equip a star sign');
    const box = poFree(x, c);
    if (box >= 10) add('boxes', `Spend ${Math.floor(box).toLocaleString('en-US')} post office boxes`);
    return { i: c.i, name: c.name, list: out };
  });
}
