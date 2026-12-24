// Jelly Operator (World 7): how strong a layout of blood cells is, and a search for a stronger one. The rules are the
// game's own, read from its script: shapes, attack times, passives, who speeds up whom, and how the obstruction hits back.
export const W = 18, H = 10, N = W * H;
export const CELLS = ['Amoeba', 'Plasmid', 'Ribosome', 'Organelle', 'Immunoid', 'Virus', 'Mitochondria', 'Gigacyst'];
export const SHAPE = [[0], [0, 1], [0, 18, 36], [0, 1, -1, 18, -18], [0, 1, 18, 19], [0], [0, 1, 2, 3, 18, 19, 20, 21, 36, 37, 38, 39, 54, 55, 56, 57], [-36, -19, -18, -17, -2, -1, 0, 1, 2, 17, 18, 19, 36]];
const WAIT = [145, 60, 400, 160, 750, 200, 10, 20], HIT = [1, 1.2, 12, 6, 20, 1, 2, 4];
const NEAR = new Set([43, 44, 45, 46, 60, 65, 78, 83, 96, 101, 114, 119, 133, 134, 135, 136]);
const BLOCKS = [[0, 5, 1], [5, 4, 1], [9, 4, 1], [13, 3, 1], [16, 2, 1], [18, 5, 1], [23, 4, 1], [27, 4, 1], [31, 3, 1], [34, 2, 1], [36, 5, 1], [41, 4, 1], [45, 4, 1], [49, 3, 1], [52, 2, 1], [54, 7, 1], [65, 2, 1], [67, 1, 4], [68, 4, 1], [72, 3, 2], [83, 2, 2], [86, 2, 2], [88, 2, 1], [106, 2, 1], [108, 7, 1], [119, 2, 1], [122, 4, 1], [126, 5, 1], [131, 5, 1], [136, 4, 1], [140, 1, 3], [141, 1, 3], [142, 1, 3], [143, 1, 3], [144, 5, 1], [149, 5, 1], [154, 4, 1], [162, 5, 1], [167, 5, 1], [172, 4, 1]];
const HP = [100, 200, 400, 1000, 2000, 4000, 6000, 10000, 15000, 30000, 50000, 100000];
export const bossHp = (t) => (t < 12 ? HP[t] : 1e5 * 1.65 ** (t - 11) * (1 + 0.9 * Math.floor((t - 11) / 12)));

export function openSlots(blocks, op) {
  const s = new Set([77, 95, 78, 96, ...(op > 0 ? [76, 94] : []), ...(op > 1 ? [75, 93] : [])]);
  for (const b of blocks) { const [at, w, h] = BLOCKS[b] || []; for (let y = 0; y < (h || 0); y++) for (let x = 0; x < w; x++) s.add(at + x + W * y); }
  return s;
}
// the slots a cell covers there, or null where it does not fit; it never runs over the edge into the next row
const col = (k) => ((k % W) + W) % W;
export function covers(type, at) {
  const out = [];
  for (const d of SHAPE[type]) { const k = at + d; if (k < 0 || k >= N || Math.abs(col(k) - col(at)) > 3) return null; out.push(k); }
  return out;
}
/** state: { op, blocks: [], cells: [type or -1 per slot], lv: [], up: [] } as the save has it */
export function board(j) {
  const op = Math.max(0, +j.op || 0), up = (i) => +j.up[i] || 0, open = openSlots(j.blocks, op), fits = CELLS.map((_, t) => (t < 8 && up(t) >= 1 ? [...open].filter((k) => covers(t, k)?.every((q) => open.has(q))) : []));
  return { op, open, fits, lv: j.lv.map((v) => +v || 0), three: up(14) >= 1, near: up(13) >= 1 ? 1 + up(13) / 100 : 1, each: 1 + up(17), weak: up(28) >= 1, last: up(36) >= 1, virus: 1 + up(15), time: 30 + 5 * Math.floor(op / 12), strike: Math.max(10, 120 - op / 6 * 20) / 60, fast: +j.fast || 1.5 };
}
export const fromSave = (j) => j.cells.flatMap((t, at) => (t >= 0 && t < 8 ? [{ t: +t, at }] : []));

// damage and hits of one whole operation, before the account's own damage multiplier
export function rate(b, units) {
  const n = new Array(9).fill(0); let slots = 0, stun = 0; const quick = new Set(), sick = new Set();
  for (const u of units) {
    n[u.t]++; slots += SHAPE[u.t].length; if (u.t === 4) stun += 4; const c = u.at % W;
    if (u.t === 3) { for (const d of [-36, -19, -17, 17, 19, 36]) quick.add(u.at + d); if (c > 1) quick.add(u.at - 2); if (c < 16) quick.add(u.at + 2); }
    if (u.t === 5) { sick.add(u.at - W); sick.add(u.at + W); if (c > 0) sick.add(u.at - 1); if (c < 17) sick.add(u.at + 1); }
  }
  if (b.three) for (let t = 0; t < 9; t++) if (t !== 5) n[t] += Math.floor(n[t] / 3);
  let dps = 0, hits = 0, soft = 0, ill = 0;
  for (const u of units) {
    let q = false, s = false; const S = SHAPE[u.t]; for (let k = 0; k < S.length; k++) { q ||= quick.has(u.at + S[k]); s ||= sick.has(u.at + S[k]); }
    if (s) ill += S.length; const adj = NEAR.has(u.at) ? b.near : 1, r = 39 * (q ? b.fast : 1) * adj / (1.5 * WAIT[u.t]);
    hits += r; dps += r * 5 * HIT[u.t] * (1 + (b.lv[u.t] || 0) * b.each / 100) * adj; if (u.t === 0) soft += r;
  }
  const speed = (1 + n[6] / 2) * (1 + (25 * n[3] + 15 * n[1]) / 100), power = (1 + 2 * n[7]) * (1 + (50 * n[2] + 10 * n[0]) / 100) * (1 + ill / 10);
  dps *= speed * power; hits *= speed; soft *= b.weak ? speed / 100 : 0;
  // every hit of an Amoeba softens the target by 1%; when time is up the target breaks one covered slot after another
  let dmg = dps * (b.time + soft * b.time * b.time / 2), all = hits * b.time, extra = soft * b.time, t = b.time;
  if (b.last) {
    const calm = stun * b.strike * 3, rest = slots - stun; // Immunoids are broken first and stun for two more strikes each time
    if (calm) { dmg += dps * calm * (1 + extra + soft * calm / 2); all += hits * calm; extra += soft * calm; t += calm; }
    for (let k = 0; k < rest; k++) { const left = 1 - k / rest; dmg += dps * left * b.strike * (1 + extra); all += hits * left * b.strike; extra += soft * left * b.strike; t += b.strike; }
  }
  return { dmg, hits: all, dps, time: t, slots };
}

export function seeded(a) { return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
// simulated annealing: put a cell somewhere or push one along, drop what is in its way, fill the gaps with the smallest
// cell, and keep the result when it is better or when it is still early. Several starts have to agree on the answer.
export function* search(b, start, { goal = 'dmg', steps = 30000, runs = 2, seed = 7 } = {}) {
  const types = b.fits.map((l, t) => (l.length ? t : -1)).filter((t) => t >= 0), any = (l, r) => l[(r * l.length) | 0], score = (u) => Math.log(rate(b, u)[goal] + 1e-9);
  let best = start.slice(), top = start.length ? score(start) : -Infinity; const ends = [];
  if (!types.length) { yield { units: best, part: 1, sure: true }; return; }
  const small = types.includes(0) ? 0 : -1, can = b.fits.map((l) => new Set(l));
  for (let run = 0; run < runs; run++) {
    const rnd = seeded(seed + run); let now = [], at = -Infinity, peak = -Infinity;
    for (let k = 0; k < steps; k++) {
      const heat = 0.05 * (1 - k / steps) ** 2 + 1e-5, m = rnd(); let next = now, t, pos;
      if (m < 0.25 && now.length) { const u = any(now, rnd()); t = u.t; pos = u.at + any([1, -1, W, -W], rnd()); if (can[t].has(pos)) next = now.filter((x) => x !== u); else t = -1; } else { t = any(types, rnd()); pos = any(b.fits[t], rnd()); }
      if (t >= 0) {
        const c = SHAPE[t].map((d) => pos + d); next = next.filter((u) => !SHAPE[u.t].some((d) => c.includes(u.at + d)));
        if (t === 5 && next.filter((u) => u.t === 5).length >= b.virus) { const old = next.find((u) => u.t === 5); next = next.filter((u) => u !== old); }
        next.push({ t, at: pos });
        if (m > 0.5 && small === 0) { const full = new Set(); for (const u of next) for (const d of SHAPE[u.t]) full.add(u.at + d); for (const s of b.open) if (!full.has(s)) next.push({ t: 0, at: s }); }
        const v = score(next);
        if (v >= at || rnd() < Math.exp((v - at) / heat)) { now = next; at = v; if (v > peak) peak = v; if (v > top + 1e-9) { top = v; best = next; } }
      }
      if (k % 1000 === 999) yield { units: best, part: (run + (k + 1) / steps) / runs, sure: false };
    }
    ends.push(peak);
  }
  yield { units: best, part: 1, sure: Math.max(...ends) - Math.min(...ends) < 0.005 };
}
