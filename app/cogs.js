// Construction (World 3): what the cog board gives, and a search for a better arrangement. The rules are the game's own.
// A cog is { n: name, a: build rate, b: EXP of a character, c: flaggy rate, d: construct EXP, e/f/g: boost of a/b/c, h: which squares it boosts }.
import { seeded } from './jelly.js';
export const W = 12, H = 8, N = 96;
const REACH = {
  diagonal: [[-1, -1], [1, -1], [-1, 1], [1, 1]], adjacent: [[-1, 0], [0, 1], [1, 0], [0, -1]], up: [[-1, -2], [0, -2], [1, -2], [-1, -1], [0, -1], [1, -1]], down: [[-1, 2], [0, 2], [1, 2], [-1, 1], [0, 1], [1, 1]],
  right: [[2, -1], [2, 0], [2, 1], [1, -1], [1, 0], [1, 1]], left: [[-2, -1], [-2, 0], [-2, 1], [-1, -1], [-1, 0], [-1, 1]], corners: [[-2, -2], [2, -2], [-2, 2], [2, 2]],
  around: [[0, -2], [-1, -1], [0, -1], [1, -1], [-2, 0], [-1, 0], [1, 0], [2, 0], [-1, 1], [0, 1], [1, 1], [0, 2]],
};
const memo = {};
export function reach(shape, i) {
  if (!shape) return []; const m = (memo[shape] ||= []); if (m[i]) return m[i];
  const x = i % W, y = Math.floor(i / W), all = Array.from({ length: N }, (_, k) => k).filter((k) => k !== i);
  return (m[i] = shape === 'row' ? all.filter((k) => Math.floor(k / W) === y) : shape === 'column' ? all.filter((k) => k % W === x) : shape === 'everything' ? all : (REACH[shape] || []).map(([a, b]) => [x + a, y + b]).filter(([a, b]) => a >= 0 && a < W && b >= 0 && b < H).map(([a, b]) => b * W + a));
}
const PIECE = /^CogZA0([0-3])$/, isMan = (c) => !!c && c.n.startsWith('Player_');
const v = (x) => (x > 0 ? x : 0);

// totals of a full layout: at[square] is a cog or null, `side` the characters in the row beside the board
export function score(at, side = [], flagGem = 0) {
  const E = new Float64Array(N), F = new Float64Array(N), G = new Float64Array(N); let build = 0, flag = 0, own = 0, men = 0;
  for (let i = 0; i < N; i++) { const c = at[i]; if (c?.h && (c.e || c.f || c.g)) for (const k of reach(c.h, i)) { E[k] += v(c.e); F[k] += v(c.f); G[k] += v(c.g); } }
  for (let i = 0; i < N; i++) { const c = at[i]; if (!c) continue; build += v(c.a) * (1 + E[i] / 100); flag += v(c.c) * (1 + G[i] / 100); own += v(c.d); if (isMan(c)) men += v(c.b) * (1 + F[i] / 100); }
  for (const c of side) if (isMan(c)) men += v(c.b);
  return { build, flag: flag * (1 + flagGem / 2), exp: men * (1 + own / 100), own, E, F, G };
}
/** the board of a save, s = { open: [squares], gem, list: [cogs with their place in `at`] }. Characters in the side row make
 *  new cogs there, so they only take part when `shelf` is on. */
export function fromSave(s, shelf = false) {
  const at = new Array(N).fill(null), side = [], bag = [];
  for (const c of s.list) { const k = { ...c, id: c.at }; if (c.at < N) at[c.at] = k; else if (c.at < 108) side.push(k); else bag.push(k); }
  // the save keeps the EXP of a character with its boosts already in it
  const r = score(at, side); at.forEach((c, i) => { if (isMan(c)) c.b /= (1 + r.F[i] / 100) * (1 + r.own / 100); }); side.forEach((c) => { c.b /= 1 + r.own / 100; });
  return { at, side: shelf ? side : [], stay: shelf ? [] : side, bag, open: new Set(s.open), gem: +s.gem || 0 };
}
/** what a layout gives, with whoever is not on the board */
export const totals = (b, at, spare) => score(at, [...spare.filter(isMan), ...b.stay], b.gem);
export const spares = (b) => [...b.bag, ...b.side];
export const GOALS = { all: ['build', 'exp', 'flag'], build: ['build'], exp: ['exp'], flag: ['flag'] };
const worth = (r, goal) => GOALS[goal].reduce((m, k) => m + Math.log(r[k] + 1e-9), 0);
const spots = (open) => Array.from({ length: N }, (_, i) => i).filter((i) => i % W < W - 1 && i < N - W && [i, i + 1, i + W, i + W + 1].every((k) => open.has(k)));
const pieces = (i) => [i, i + 1, i + W, i + W + 1];

// Search by swapping two squares, or a square with a spare cog. The four Excogia pieces only work as one block, so they
// move as one. Ties go to the layout that leaves more cogs where they are.
export function* search(b, { goal = 'build', steps = 260000, runs = 3, seed = 5, hot = 0.01 } = {}) {
  const squares = [...b.open], loose = spares(b), spare0 = loose.filter((c) => !PIECE.test(c.n)), pinned = loose.filter((c) => PIECE.test(c.n)), fits = spots(b.open);
  const start = b.at.slice(), home = b.at.map((c) => c?.id ?? -1), use = GOALS[goal], wB = use.includes('build'), wF = use.includes('flag'), wE = use.includes('exp');
  const block0 = fits.find((i) => pieces(i).every((k, q) => start[k]?.n === `CogZA0${q}`)) ?? -1, still = b.stay.reduce((n, c) => n + v(c.b), 0);
  // per cog: what it gives and what it lifts, for the three totals at once
  const sheet = new Map([...start, ...loose].filter(Boolean).map((c) => [c, { a: wB ? v(c.a) : 0, b: wE && isMan(c) ? v(c.b) : 0, c: wF ? v(c.c) : 0, e: wB && c.h ? v(c.e) / 100 : 0, f: wE && c.h ? v(c.f) / 100 : 0, g: wF && c.h ? v(c.g) / 100 : 0 }])), eps = 6e-4 * use.length;
  let best = start, bench = spare0, top = -Infinity; const ends = [];
  for (let run = 0; run < runs; run++) {
    const rnd = seeded(seed + run), at = new Array(N).fill(null), is = new Array(N).fill(null), spare = spare0.slice(), E = new Float64Array(N), F = new Float64Array(N), G = new Float64Array(N);
    let block = block0, build = 0, flag = 0, men = 0, own = 0, kept = 0;
    const put = (i, s, h, sign) => { if (!(s.e || s.f || s.g)) return; for (const k of reach(h, i)) { E[k] += sign * s.e; F[k] += sign * s.f; G[k] += sign * s.g; const o = is[k]; if (o) { build += sign * o.a * s.e; men += sign * o.b * s.f; flag += sign * o.c * s.g; } } };
    const add = (i, c) => { if (!c) return; const s = sheet.get(c); put(i, s, c.h, 1); at[i] = c; is[i] = s; build += s.a * (1 + E[i]); men += s.b * (1 + F[i]); flag += s.c * (1 + G[i]); own += v(c.d); if (c.id === home[i]) kept++; };
    const cut = (i) => { const c = at[i]; if (!c) return null; const s = is[i]; build -= s.a * (1 + E[i]); men -= s.b * (1 + F[i]); flag -= s.c * (1 + G[i]); own -= v(c.d); if (c.id === home[i]) kept--; at[i] = is[i] = null; put(i, s, c.h, -1); return c; };
    start.forEach((c, i) => add(i, c)); let off = wE ? spare.filter(isMan).reduce((n, c) => n + v(c.b), still) : 0;
    const now = () => (wB ? Math.log(build + 1e-9) : 0) + (wE ? Math.log((men + off) * (1 + own / 100) + 1e-9) : 0) + (wF ? Math.log(flag + 1e-9) : 0) + eps * kept;
    let cur = now(), peak = cur; if (cur > top) { top = cur; best = at.slice(); bench = spare.slice(); }
    const free = () => { let i; do i = squares[(rnd() * squares.length) | 0]; while (block >= 0 && pieces(block).includes(i)); return i; };
    for (let k = 0; k < steps; k++) {
      const heat = hot * (1 - k / steps) ** 2 + 2e-6, m = rnd(); let undo;
      if (block >= 0 && m < 0.01) {
        const to = fits[(rnd() * fits.length) | 0], from = block, P = pieces(from), Q = pieces(to); if (P.some((x) => Q.includes(x))) continue;
        const move = (x, y) => { const p = x.map((i) => cut(i)), q = y.map((i) => cut(i)); x.forEach((i, z) => add(i, q[z])); y.forEach((i, z) => add(i, p[z])); };
        move(P, Q); block = to; undo = () => { move(P, Q); block = from; };
      } else if (spare.length && m < 0.12) {
        const i = free(), j = (rnd() * spare.length) | 0; if (!at[i] && !spare[j]) continue;
        const flip = () => { const c = cut(i), s = spare[j]; add(i, s); spare[j] = c; if (wE) off += (isMan(c) ? v(c.b) : 0) - (isMan(s) ? v(s.b) : 0); }; flip(); undo = flip;
      } else {
        const i = free(), j = free(); if (i === j || at[i] === at[j]) continue;
        const flip = () => { const c = cut(i), d = cut(j); add(i, d); add(j, c); }; flip(); undo = flip;
      }
      const nx = now(); if (nx >= cur || rnd() < Math.exp((nx - cur) / heat)) { cur = nx; if (nx > peak) peak = nx; if (nx > top + 1e-9) { top = nx; best = at.slice(); bench = spare.slice(); } } else undo();
      if (k % 4000 === 3999) yield { at: best, spare: [...bench, ...pinned], part: (run + (k + 1) / steps) / runs, sure: false };
    }
    ends.push(peak);
  }
  yield { at: best, spare: [...bench, ...pinned], part: 1, sure: Math.max(...ends) - Math.min(...ends) < 0.01 * use.length };
}

/** puts cogs back where they are today when moving them brings next to nothing (under 0.05% a swap) */
export function tidy(b, r, goal = 'build', least = 5e-4) {
  const at = r.at.slice(), rest = r.spare.slice(), value = () => worth(totals(b, at, rest.filter(Boolean)), goal); let now = value(), again = true;
  while (again) {
    again = false; let pick = null;
    for (let i = 0; i < N; i++) {
      const c = b.at[i], o = at[i]; if (o === c || !c || PIECE.test(c.n) || (o && PIECE.test(o.n))) continue; const w = at.indexOf(c), k = w < 0 ? rest.indexOf(c) : -1; if (w < 0 && k < 0) continue;
      const flip = () => { const x = at[i]; if (w >= 0) { at[i] = at[w]; at[w] = x; } else { at[i] = rest[k]; rest[k] = x; } }; flip(); const val = value(); flip(); if (val > now - least && (!pick || val > pick.val)) pick = { flip, val };
    }
    if (pick) { pick.flip(); now = pick.val; again = true; }
  }
  return { at, spare: rest.filter(Boolean) };
}

/** the swaps that lead from the board of today to a layout, the most useful first. `from` is a square, or -1 for a cog that is not on the board. */
export function route(b, goalAt, goal = 'build') {
  const at = b.at.slice(), rest = spares(b), out = [], value = () => worth(totals(b, at, rest.filter(Boolean)), goal);
  const flip = (i, w) => { const c = at[i]; if (w >= 0) { at[i] = at[w]; at[w] = c; } else { at[i] = rest[-1 - w]; rest[-1 - w] = c; } };
  let now = value(); const place = (c) => { const i = at.indexOf(c); return i >= 0 ? i : -1 - rest.indexOf(c); };
  // a 2x2 block gives nothing until it is whole, so its pieces go first and the gain of the whole block is on the last one
  for (let guard = 0; guard < 200; guard++) {
    const open = goalAt.map((c, i) => [c, i]).filter(([c, i]) => c && at[i] !== c), first = open.filter(([c]) => PIECE.test(c.n)); let pick = null;
    for (const [c, i] of first.length ? first : open) { const w = place(c); flip(i, w); const val = value(); flip(i, w); if (!pick || val > pick.val) pick = { i, w, val, c }; }
    if (!pick) break;
    const off = at[pick.i]; flip(pick.i, pick.w); out.push({ to: pick.i, from: pick.w >= 0 ? pick.w : -1, cog: pick.c, off, x: Math.exp(pick.val - now), at: at.slice(), spare: rest.filter(Boolean) }); now = pick.val;
  }
  return out;
}
