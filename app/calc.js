// The maths of the calculators, kept apart from the page so the tests can run it. The curves and the drop rule are the
// game's own: they were read from its script, see tools/game-reader.mjs.
export function curve([x1, x2, f], lv) {
  if (lv <= 0) return 0;
  switch (f) {
    case 'add': return x2 ? ((x1 + x2) / x2 + 0.5 * (lv - 1)) / (x1 / x2) * lv * x1 : x1 * lv;
    case 'addDECAY': return lv <= 5e4 ? x1 * lv : x1 * 5e4 + (lv - 5e4) / (lv - 5e4 + 15e4) * x1 * 5e4;
    case 'decay': return x1 * lv / (lv + x2);
    case 'decayMulti': return 1 + x1 * lv / (lv + x2);
    case 'bigBase': return x1 + x2 * lv;
    case 'intervalAdd': return x1 + Math.floor(lv / x2);
    case 'reduce': return x1 - x2 * lv;
    default: return NaN;
  }
}
// the value a curve never passes, or null when it has none
export const ceiling = ([x1, , f]) => (f === 'decay' ? x1 : f === 'decayMulti' ? 1 + x1 : null);
// the level at which a curve has reached this share of its ceiling
export const levelFor = ([, x2, f], share) => (f === 'decay' || f === 'decayMulti' ? Math.ceil(share * x2 / (1 - share) - 1e-6) : null);
// the lowest level that still keeps this share of today's value; only for curves that flatten
export function keepLevel(f, lv, share = 0.95) {
  if (!['decay', 'decayMulti'].includes(f?.[2]) || lv <= 0) return lv;
  const y = share * lv / (lv + f[1]); return Math.min(lv, Math.max(1, Math.ceil(y * f[1] / (1 - y))));
}
const show = (v) => (Math.abs(v) >= 1e4 ? Math.round(v).toLocaleString('en-US') : String(+v.toFixed(Math.abs(v) < 10 ? 2 : 1)));
// puts the values into a text of the game: { is the first number, } the second one, or the first as a multiplier
export function fill(text, a, b) {
  const second = b != null ? show(b) : a != null ? show(1 + a / 100) : 'X';
  return String(text || '').replace(/\{\}/g, a == null ? '+X' : `+${show(a)}`).replace(/\{/g, a == null ? 'X' : show(a)).replace(/\}/g, second).replace(/\+\+/g, '+').replace(/\s+/g, ' ');
}

// ---- drops: chance per kill of one item from one monster.
// A direct drop is multiplied by Drop Rate. Inside a table only the table itself is; gems and time candy use the 0.2 power.
const SOFT = /PremiumGem|Timecandy/;
export function chanceFrom(drops, tables, raw, rate = 1, deep = 0) {
  let per = 0; const via = [];
  for (const [id, ch, qty, quest] of drops || []) {
    if (id === raw) { const p = deep ? ch : ch * (SOFT.test(id) ? rate ** 0.2 : rate); per += p; via.push({ p, qty, quest }); }
    else if (tables[id] && deep < 3) {
      const inn = chanceFrom(tables[id], tables, raw, rate, deep + 1);
      if (inn.per > 0) { const p = (deep ? ch : ch * rate) * inn.per; per += p; via.push(...inn.via.map((v) => ({ ...v, p: v.p * (deep ? ch : ch * rate), table: id }))); }
    }
  }
  return { per, via };
}
export const killsFor = (per, share) => (per <= 0 ? Infinity : per >= 1 ? 1 : Math.ceil(Math.log(1 - share) / Math.log1p(-per)));
// every monster that drops it, best first; `soft` marks gems and candy inside a table, whose rule is not simple enough to state
export function dropList(game, raw, rate = 1) {
  return Object.entries(game.k.monster).map(([id, m]) => ({ id, m, ...chanceFrom(m.drops, game.tables, raw, rate) })).filter((r) => r.per > 0)
    .map((r) => ({ ...r, soft: SOFT.test(raw) && r.via.some((v) => v.table), quest: r.via.find((v) => v.quest)?.quest || '' })).sort((a, b) => b.per - a.per);
}

// ---- crafting: the whole tree under one item. What you hold is used first, and only once.
export function craftTree(game, raw, qty, held = {}) {
  const left = { ...held }, base = {}, item = (id) => game.k.item[id] || game.k.stamp?.[id];
  const go = (id, need, path) => {
    const use = path.length ? Math.min(need, left[id] || 0) : 0; if (use) left[id] -= use;
    const miss = need - use, r = item(id)?.craft, node = { id, need, have: use, miss, of: [] };
    if (miss > 0 && r && !path.includes(id)) node.of = r.of.map(([m, q]) => go(m, q * miss, [...path, id]));
    else { const b = (base[id] ||= { id, need: 0, have: 0, miss: 0 }); b.need += need; b.have += use; b.miss += miss; }
    return node;
  };
  return { tree: go(raw, qty, []), base: Object.values(base).sort((a, b) => (b.miss > 0) - (a.miss > 0) || b.miss - a.miss) };
}
