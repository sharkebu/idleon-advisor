// The Research grid (World 7): which squares a shape covers and where the shapes you own do the most. Outlines, sizes and the
// rule for "covered" are the game's own: a square counts when one of four points in it lies inside the shape.
import { seeded } from './jelly.js';
export const COLS = 20, STEP = 30, LEFT = 15, TOP = 24;
const O = ['16,0;32,29;16,59;0,30', '29,0;45,5;55,16;58,28;54,44;47,52;31,58;15,54;4,44;0,30;3,16;14,4', '1,1;31,1;31,31;1,31', '17,0;58,0;75,33;58,67;17,67;0,34', '0,0;111,0;111,80;0,80', '42,0;53,26;83,29;63,50;71,80;42,67;12,80;20,50;0,29;30,26', '110,0;141,63;0,58', '62,0;92,8;103,21;67,18;46,30;35,52;37,82;48,99;71,109;102,105;100,113;86,122;65,127;40,123;20,110;5,90;0,70;2,45;15,22;36,6', '20,0;31,3;35,7;39,3;50,0;63,5;70,19;64,34;35,63;4,32;0,18;7,5', '14,0;33,10;40,0;47,11;55,11;62,0;69,10;88,0;102,25;99,30;102,34;89,60;57,45;51,54;45,45;13,60;0,34;3,30;0,25'];
const D = [[33, 60, 25], [59, 59, 15], [33, 33, 50], [76, 68, 20], [111, 83, 20], [84, 82, 35], [142, 64, 25], [104, 128, 30], [71, 64, 35], [103, 61, 60]];
export const SHAPES = ['Purple Diamond', 'Blue Circle', 'Green Microsquare', 'Cyan Hexagon', 'Golden Rectangle', 'Orange Star', 'Maroon Triangle', 'White Moon', 'Pink Heart', 'Bat Symbol'].map((n, i) => ({ n, w: D[i][0], h: D[i][1], pct: D[i][2], pts: O[i].split(';').map((p) => p.split(',').map(Number)) }));
const rad = 0.01745329251994278;
/** the corners of shape s with its place at x, y, turned by r degrees */
export function outline(s, x, y, r = 0) { const v = SHAPES[s], cx = v.w / 2, cy = v.h / 2, c = Math.cos(rad * r), n = Math.sin(rad * r); return v.pts.map(([a, b]) => [Math.round(cx + x + (a - cx) * c - (b - cy) * n), Math.round(cy + y + (a - cx) * n + (b - cy) * c)]); }
function inside(px, py, l) { let on = false; for (let i = 0, j = l.length - 1; i < l.length; j = i++) { const [xi, yi] = l[i], [xj, yj] = l[j]; if (yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) on = !on; } return on; }
const hits = (l, q) => { const x = LEFT + STEP * (q % COLS) + 3, y = TOP + STEP * Math.floor(q / COLS) + 3; return inside(x, y, l) || inside(x + 21, y, l) || inside(x, y + 21, l) || inside(x + 21, y + 21, l); };
export function covers(s, x, y, r = 0) {
  const l = outline(s, x, y, r), xs = l.map((p) => p[0]), ys = l.map((p) => p[1]), out = [];
  const c0 = Math.max(0, Math.floor((Math.min(...xs) - LEFT) / STEP)), c1 = Math.min(19, Math.floor((Math.max(...xs) - LEFT) / STEP)), r0 = Math.max(0, Math.floor((Math.min(...ys) - TOP) / STEP)), r1 = Math.min(11, Math.floor((Math.max(...ys) - TOP) / STEP));
  for (let b = r0; b <= r1; b++) for (let a = c0; a <= c1; a++) if (hits(l, b * COLS + a)) out.push(b * COLS + a);
  return out;
}

// What a square is worth with a shape on it. Research EXP follows the formula of the game; the parts of its long sum that do not
// come from the grid are taken as +60%, which is close for a mid World 7 account and moves the answer very little.
export const EXP = [31, 50, 51, 52, 70, 72, 90, 93, 94, 110, 112];
const near = (a, b) => Math.abs(a - b) === 8 || (Math.abs(a - b) === 1 && Math.floor(a / 8) === Math.floor(b / 8));
export function expRate(d, on) {
  const g = (i) => (d.sq[i] ? d.sq[i].base * d.sq[i].lv * (1 + (on[i] || 0) / 100) : 0), kal = (30 + g(52) + g(72)) / 100, g93 = g(93);
  let lens = 0; for (const o of d.glass) lens += ((4 + o / 2 + Math.floor(o / 4)) * (1 + o ** (1 + (o / 15) * 0.4) / 10) + o ** 1.5 + 1.5 * o) * (1 + (g93 * (d.insight[o] || 0)) / 100) * (1 + kal * d.kal.filter((k) => near(k, o)).length);
  return (lens || 1) * (1.6 + (g(31) + g(50) + g(51) + g(90) + g(110) + g(94) * d.levels + g(112) * d.found) / 100) * (1 + g(70) / 100);
}
/** how good a set of covered squares is for what you picked: { square: % } */
export function worth(d, on, want) {
  let v = 0; if (want.exp) v += Math.log(expRate(d, on) / expRate(d, {}));
  for (const i of want.squares) if (on[i] && d.sq[i]?.boost && d.sq[i].lv > 0) { const b = (d.sq[i].base * d.sq[i].lv) / 100; v += Math.log((1 + b * (1 + on[i] / 100)) / (1 + b)) + on[i] * 1e-3; }
  return v;
}
export const owners = (d, l) => { const on = {}; l.forEach((p) => p && covers(p.s, p.x, p.y, p.r).forEach((q) => { on[q] ??= SHAPES[p.s].pct; })); return on; };

// Every different set of squares a shape can cover. The grid repeats every 30 pixels, so one tile of places is enough.
// The place kept for a set is the middle of all places that give it, so a few pixels of error do not matter.
const seen = {};
function patterns(s, turn) {
  const key = `${s}:${turn}`; if (seen[key]) return seen[key]; const by = new Map(), base = 5 * COLS + 8, X = LEFT + STEP * 8, Y = TOP + STEP * 5;
  for (const r of turn ? Array.from({ length: 24 }, (_, i) => i * 15) : [0]) for (let x = 0; x < 30; x += 3) for (let y = 0; y < 30; y += 3) {
    const c = covers(s, X + x, Y + y, r).map((q) => [(q % COLS) - 8, Math.floor(q / COLS) - 5]); const k = c.join(';'); if (!by.has(k)) by.set(k, { c, at: [] }); by.get(k).at.push([x, y, r]);
  }
  return (seen[key] = [...by.values()].map(({ c, at }) => { const mx = at.reduce((n, p) => n + p[0], 0) / at.length, my = at.reduce((n, p) => n + p[1], 0) / at.length; const [x, y, r] = [...at].sort((p, q) => Math.hypot(p[0] - mx, p[1] - my) - Math.hypot(q[0] - mx, q[1] - my))[0]; return { c, x, y, r, room: at.length }; }));
}
/** the best places for the shapes you own: want = { exp, squares: [..] } */
export function plan(d, want, { seed = 3, tries = 8 } = {}) {
  const own = Math.min(10, d.own), rnd = seeded(seed), order = [...Array(own).keys()].sort((a, b) => SHAPES[b].pct - SHAPES[a].pct), useful = new Set([...(want.exp ? EXP : []), ...want.squares].filter((i) => d.sq[i]?.lv > 0 && d.sq[i].boost));
  const lists = order.map((s) => { const best = new Map(); for (const p of patterns(s, d.turn)) for (let r = 0; r < 12; r++) for (let c = 0; c < COLS; c++) {
    const x = LEFT + STEP * c + p.x, y = TOP + STEP * r + p.y; if (x < 10 || x > 616 - SHAPES[s].w || y < 20 || y > 375 - SHAPES[s].h) continue;
    const q = p.c.map(([a, b]) => [c + a, r + b]).filter(([a, b]) => a >= 0 && a < COLS && b >= 0 && b < 12).map(([a, b]) => b * COLS + a), hit = q.filter((i) => useful.has(i)); if (!hit.length) continue;
    const extra = q.filter((i) => d.sq[i]?.lv > 0 && d.sq[i].boost).length, k = hit.join(), was = best.get(k); if (!was || extra > was.extra || (extra === was.extra && p.room > was.room)) best.set(k, { s, x, y, r: p.r, q, extra, room: p.room });
  } return [null, ...best.values()]; });
  const value = (l) => { const on = {}; let more = 0; for (const p of l) if (p) { for (const i of p.q) on[i] ??= SHAPES[p.s].pct; more += p.extra * 1e-5; } return worth(d, on, want) + more; };
  let top = order.map(() => null), max = value(top);
  for (let t = 0; t < tries; t++) {
    const l = order.map((_, k) => (t ? lists[k][(rnd() * lists[k].length) | 0] : null)); let v = value(l), again = true;
    while (again) { again = false; for (let k = 0; k < l.length; k++) for (const p of lists[k]) { const old = l[k]; if (p === old) continue; l[k] = p; const n = value(l); if (n > v + 1e-9) { v = n; again = true; } else l[k] = old; } }
    if (v > max) { max = v; top = [...l]; }
  }
  // a square belongs to the shape that was there first, so the strongest one is placed first
  return top.map((p, k) => p && { s: order[k], x: p.x, y: p.y, r: p.r }).filter(Boolean);
}
