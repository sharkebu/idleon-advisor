// A small QR code maker (byte mode, lowest error level), so no outside service ever sees what is in the code.
const EC = [0, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30];
const BLOCKS = [0, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25];
const mul = (a, b) => { let r = 0; for (let i = 7; i >= 0; i--) { r = (r << 1) ^ ((r >>> 7) * 0x11d); r ^= ((b >>> i) & 1) * a; } return r; };
const raw = (v) => { let n = (16 * v + 128) * v + 64; if (v >= 2) { const a = Math.floor(v / 7) + 2; n -= (25 * a - 10) * a - 55; if (v >= 7) n -= 36; } return n; };
const room = (v) => (raw(v) >> 3) - EC[v] * BLOCKS[v];
const spots = (v) => { if (v === 1) return []; const n = Math.floor(v / 7) + 2, step = v === 32 ? 26 : Math.ceil((v * 4 + 4) / (n * 2 - 2)) * 2, l = [6]; for (let p = v * 4 + 10; l.length < n; p -= step) l.splice(1, 0, p); return l; };

function words(bytes, v) {
  const bits = [], put = (x, n) => { for (let i = n - 1; i >= 0; i--) bits.push((x >>> i) & 1); }, cap = room(v) * 8;
  put(4, 4); put(bytes.length, v < 10 ? 8 : 16); for (const b of bytes) put(b, 8);
  put(0, Math.min(4, cap - bits.length)); put(0, (8 - (bits.length % 8)) % 8);
  for (let p = 0xec; bits.length < cap; p ^= 0xfd) put(p, 8);
  const data = []; for (let i = 0; i < bits.length; i += 8) data.push(parseInt(bits.slice(i, i + 8).join(''), 2));
  const div = Array(EC[v]).fill(0); div[EC[v] - 1] = 1;
  for (let i = 0, root = 1; i < EC[v]; i++) { for (let j = 0; j < EC[v]; j++) { div[j] = mul(div[j], root); if (j + 1 < EC[v]) div[j] ^= div[j + 1]; } root = mul(root, 2); }
  const all = raw(v) >> 3, n = BLOCKS[v], short = n - (all % n), size = Math.floor(all / n) - EC[v], parts = [];
  for (let i = 0, k = 0; i < n; i++) {
    const d = data.slice(k, (k += size + (i < short ? 0 : 1))), rem = Array(EC[v]).fill(0);
    for (const b of d) { const f = b ^ rem.shift(); rem.push(0); div.forEach((c, j) => (rem[j] ^= mul(c, f))); }
    parts.push([d, rem]);
  }
  const out = [];
  for (let i = 0; i <= size; i++) for (const [d] of parts) if (i < d.length) out.push(d[i]);
  for (let i = 0; i < EC[v]; i++) for (const [, e] of parts) out.push(e[i]);
  return out;
}

const MASK = [(x, y) => (x + y) % 2, (x, y) => y % 2, (x) => x % 3, (x, y) => (x + y) % 3, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2, (x, y) => ((x * y) % 2) + ((x * y) % 3), (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2, (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2];
/** text -> rows of 0/1 */
export function qr(text) {
  const bytes = new TextEncoder().encode(text); let v = 1;
  while (v <= 40 && 4 + (v < 10 ? 8 : 16) + bytes.length * 8 > room(v) * 8) v++;
  if (v > 40) throw new Error('Too long for a QR code.');
  const n = v * 4 + 17, m = Array.from({ length: n }, () => Array(n).fill(0)), fixed = Array.from({ length: n }, () => Array(n).fill(false));
  const set = (x, y, b) => { if (x >= 0 && y >= 0 && x < n && y < n) { m[y][x] = b ? 1 : 0; fixed[y][x] = true; } };
  for (let i = 0; i < n; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
  for (const [cx, cy] of [[3, 3], [n - 4, 3], [3, n - 4]]) for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const d = Math.max(Math.abs(dx), Math.abs(dy)); set(cx + dx, cy + dy, d !== 2 && d !== 4); }
  const at = spots(v), last = at.length - 1;
  at.forEach((x, i) => at.forEach((y, j) => { if ((i === 0 && j === 0) || (i === 0 && j === last) || (i === last && j === 0)) return; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(x + dx, y + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1); }));
  const format = (mask) => {
    const d = (1 << 3) | mask; let r = d; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
    const b = ((d << 10) | r) ^ 0x5412, bit = (i) => (b >>> i) & 1;
    for (let i = 0; i <= 5; i++) set(8, i, bit(i)); set(8, 7, bit(6)); set(8, 8, bit(7)); set(7, 8, bit(8)); for (let i = 9; i < 15; i++) set(14 - i, 8, bit(i));
    for (let i = 0; i < 8; i++) set(n - 1 - i, 8, bit(i)); for (let i = 8; i < 15; i++) set(8, n - 15 + i, bit(i)); set(8, n - 8, 1);
  };
  format(0);
  if (v >= 7) { let r = v; for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1f25); const b = (v << 12) | r; for (let i = 0; i < 18; i++) { const a = n - 11 + (i % 3), c = Math.floor(i / 3); set(a, c, (b >>> i) & 1); set(c, a, (b >>> i) & 1); } }
  const w = words(bytes, v); let i = 0;
  for (let right = n - 1; right >= 1; right -= 2) { if (right === 6) right = 5; for (let s = 0; s < n; s++) for (let j = 0; j < 2; j++) { const x = right - j, y = ((right + 1) & 2) === 0 ? n - 1 - s : s; if (!fixed[y][x] && i < w.length * 8) { m[y][x] = (w[i >>> 3] >>> (7 - (i & 7))) & 1; i++; } } }
  const flip = (k) => { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!fixed[y][x] && MASK[k](x, y) === 0) m[y][x] ^= 1; };
  const cost = () => {
    let c = 0, dark = 0;
    for (const get of [(a, b) => m[a][b], (a, b) => m[b][a]]) for (let a = 0; a < n; a++) { let line = '', len = 0, was = -1; for (let b = 0; b < n; b++) { const g = get(a, b); line += g; if (g === was) { len++; if (len === 5) c += 3; else if (len > 5) c++; } else { was = g; len = 1; } } for (const p of ['10111010000', '00001011101']) for (let k = line.indexOf(p); k >= 0; k = line.indexOf(p, k + 1)) c += 40; }
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { dark += m[y][x]; if (x && y && m[y][x] === m[y - 1][x] && m[y][x] === m[y][x - 1] && m[y][x] === m[y - 1][x - 1]) c += 3; }
    return c + Math.floor(Math.abs((dark * 20) / (n * n) - 10)) * 10;
  };
  let best = 0, low = Infinity;
  for (let k = 0; k < 8; k++) { format(k); flip(k); const c = cost(); if (c < low) { low = c; best = k; } flip(k); }
  format(best); flip(best);
  return m;
}
export function qrSvg(text) {
  const m = qr(text), n = m.length + 8;
  return `<svg class="qr" viewBox="0 0 ${n} ${n}" role="img" aria-label="QR code for your phone" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h${n}v${n}H0z"/><path fill="#000" d="${m.map((r, y) => r.map((b, x) => (b ? `M${x + 4} ${y + 4}h1v1h-1z` : '')).join('')).join('')}"/></svg>`;
}
