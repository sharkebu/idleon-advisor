// What the big upgrade trees really cost: the discounts of the installed game's own price formulas, read from the save.
// The list price alone is up to 100 times too high, so a page built on it hides most of what a player can buy.
const n = (v, d = 0) => { const x = Number(v); return Number.isFinite(x) ? x : d; };
const sum = (l) => (Array.isArray(l) ? l.reduce((t, v) => t + Math.max(0, n(v)), 0) : 0);

// Legend talent "Daily Shopping Spree": the first ones bought each day in any master class tree or the Royal Armory cost 80% less.
export function spree(x) {
  const all = Math.round(8 * n(x.s.Spelunk?.[18]?.[23])), used = x.resetPassed ? 0 : n(x.o?.[480]);
  return { all, left: Math.max(0, all - used), cut: 0.2 };
}
const every = (x) => (n(x.s.BundlesReceived?.bon_p) === 1 ? 0.25 : 1) / (1 + Math.floor(10 * n(x.s.RoyalG?.[23]?.[7])) / 100);
// Grimoire, Compass and Tesseract share a discount that the Research square "o' cheaper" grows every day, and one of the armory.
const first3 = (x) => 1 / (1 + n(x.o?.[499]) / 100) / (1 + (n(x.s.RoyalG?.[3]?.[2]) * n(x.s.RoyalG?.[2]?.[79])) / 100);
export const treeCut = (x) => every(x) * first3(x);
// slot: where the game looks this shelf up in its own order, -1 when it is not there (the game then counts the discount twice)
export const armoryCut = (x, slot) => { const j = n(x.s.Research?.[7]?.[9]), g = (i, v) => (j > i ? v : 0); return every(x) / (1 + (Math.max(0, Math.ceil((5 - slot) / 5)) * g(11, JELLY[11]) + Math.max(0, Math.ceil((10 - slot) / 10)) * g(26, JELLY[26])) / 100); };
const JELLY = { 11: 50, 22: 10, 26: 30 };

const SALE = { 45: [[151, 5], [152, 10], [153, 20]], 43: [[154, 5], [156, 10]], 48: [[155, 5], [157, 10], [158, 15]], 57: [[159, 5], [160, 10], [161, 15], [168, 20]], 51: [[162, 5], [163, 10], [164, 15], [166, 20], [167, 25]], 54: [[165, 5], [169, 10]] };
// a Compass node: base is the list price without the server's dust factor, lv its level, root whether it opens a path
export function compassPrice(x, i, base, lv, root) {
  const c = x.s.Compass?.[0] || [], circle = 1 + (n(c[39]) + n(c[80])) / 100, sale = 1 + (circle * (SALE[i] || []).reduce((t, [k, q]) => t + q * n(c[k]), 0)) / 100;
  return treeCut(x) * ((root ? ((3 * lv) ** 2 + 12 * lv) * 1.1 ** lv : 0) + base / (1 + (n(c[36]) + n(c[77])) / 100) / sale);
}
export function spelunkCut(x, uniqueSushi) {
  const jelly = n(x.s.Research?.[7]?.[9]) > 22 ? JELLY[22] : 0;
  const royal = sum(x.s.RoyalG?.[0]), hoard = Math.max(0, ...(x.chars || []).map((c) => { const l = n(x.s[`SL_${c.i}`]?.[235]); return (50 * l) / (200 + l); }));
  const meal = 0.03 * n(x.s.Meals?.[0]?.[68]), lv = Math.max(0, ...(x.chars || []).slice(0, 1).map((c) => n(x.s[`Lv0_${c.i}`]?.[19])));
  return (1 / (1 + (hoard * royal) / 100)) * (1 / (1 + (meal * Math.max(1, Math.min(2, 1 + Math.floor(lv / 50)))) / 100)) * Math.max(0.1, 1 - Math.max(uniqueSushi > 6 ? 30 : 0, uniqueSushi > 27 ? 50 : 0) / 100 - jelly / 100);
}

// The best level of a talent on the account. The game adds bonus levels from gear, bubbles and more, so a price made from this is an upper limit.
export const talent = (x, id) => Math.max(0, ...(x.chars || []).map((c) => n(x.s[`SL_${c.i}`]?.[id])));
const decay = (a, b, l) => (l > 0 ? (a * l) / (b + l) : 0);
export const madeSushi = (x) => { const l = x.s.Sushi?.[5] || []; let k = 0; while (k < l.length && n(l[k], -1) >= 0) k++; return k; };
export function summonCut(x) {
  const sushi = madeSushi(x), jelly = n(x.s.Research?.[7]?.[9]), total = Math.floor(sum(x.s.Summon?.[0]) / 100);
  return (1 / (1 + (decay(500, 220, talent(x, 595)) * total) / 100)) * (jelly > 27 ? 1 / 3 : 1) * (1 - (sushi > 34 ? 50 : sushi > 9 ? 30 : 0) / 100) / (1 + (n(x.s.Arcane?.[54]) * n(x.o?.[319])) / 100);
}
