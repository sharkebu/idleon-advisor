// What the wiki, the calculators and the builds page need from the newest save: what you hold and your levels.
import { num, list } from './parse.mjs';
import { cogName } from './boards/w3.mjs';
import { gridData } from './boards/w7a.mjs';
// the cogs on the board (0 to 95), the characters beside it (96 to 107) and the spare cogs (108 to 227)
function cogs(s) {
  const O = list(s.CogO), M = s.CogM || {}, U = list(s.FlagU), open = Array.from({ length: 96 }, (_, i) => i).filter((i) => num(U[i]) === -11); if (!O.length || !open.length) return null;
  const all = O.slice(0, 228).map((raw, at) => { const n = String(raw ?? 'Blank'), m = M[at] || {}; if (n === 'Blank' || n.startsWith('CogSm')) return null; const man = n.startsWith('Player_'), c = { at, n: man ? 'Player_' : n, h: String(m.h || '') }; for (const k of 'abcdefg') c[k] = num(m[k]); if (man) c.who = list(s.names).indexOf(n.slice(7)); else c.name = cogName(n, c.h); return c; }).filter(Boolean);
  return { open, gem: num(s.GemItemsPurchased?.[118]), list: all };
}
export function mine(s, C) {
  const held = {}, add = (raw, q) => { if (raw && raw !== 'Blank' && raw !== 'LockedInvSpace' && num(q) > 0) held[raw] = (held[raw] || 0) + num(q); };
  list(s.ChestOrder).forEach((r, k) => add(r, s.ChestQuantity?.[k]));
  for (let c = 0; c < s.charCount; c++) list(s[`InventoryOrder_${c}`]).forEach((r, k) => add(r, s[`ItemQTY_${c}`]?.[k]));
  const lv = { bubble: {}, vial: {}, stamp: {}, statue: {}, meal: {}, arcade: {} };
  for (let c = 0; c < 4; c++) Object.entries(s.CauldronInfo?.[c] || {}).forEach(([i, v]) => { if (+i >= 0) lv.bubble[`${c}_${i}`] = num(v); });
  Object.entries(s.CauldronInfo?.[4] || {}).forEach(([i, v]) => { if (+i >= 0) lv.vial[i] = num(v); });
  ['A', 'B', 'C'].forEach((l, t) => Object.entries(s.StampLv?.[t] || {}).forEach(([i, v]) => { if (+i >= 0) lv.stamp[`Stamp${l}${+i + 1}`] = num(v); }));
  list(s.StatueLevels_0).forEach((v, i) => (lv.statue[i] = num(v?.[0])));
  list(s.Meals?.[0]).forEach((v, i) => (lv.meal[i] = num(v)));
  list(s.ArcadeUpg).forEach((v, i) => (lv.arcade[i] = num(v)));
  const talents = Array.from({ length: s.charCount }, (_, c) => ({ cls: num(s[`CharacterClass_${c}`]), lv: { ...(s[`SL_${c}`] || {}) }, max: { ...(s[`SM_${c}`] || {}) }, box: list(s[`POu_${c}`]).map((v) => num(v)) }));
  const R = s.Research, jelly = list(R?.[14]).length === 180 && list(R[17]).some((v) => num(v) > 0) ? { op: num(R[7]?.[9]), blood: num(R[7]?.[11]), record: num(R[7]?.[14]), blocks: list(R[18]).map(num), cells: list(R[14]).map(num), lv: list(R[16]).map(num), up: list(R[17]).map(num) } : null;
  return { held, lv, talents, jelly, cogs: cogs(s), grid: C ? gridData(s, C) : null };
}
