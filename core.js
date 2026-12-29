// Shared pieces: formatting, server calls, icons, chips.
export const $ = (q, e = document) => e.querySelector(q);
export const $$ = (q, e = document) => [...e.querySelectorAll(q)];
export const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const fmt = (v) => {
  v = Number(v) || 0; const a = Math.abs(v);
  if (a < 10000) return v.toLocaleString('en-US', { maximumFractionDigits: a < 100 ? 1 : 0 });
  const u = ['', 'K', 'M', 'B', 'T', 'Q', 'QQ', 'QQQ'], e = Math.floor(Math.log10(a) / 3);
  return e < u.length ? +(v / 10 ** (3 * e)).toPrecision(3) + u[e] : v.toExponential(1);
};
export const day = (t) => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
export const ago = (t) => { const h = (Date.now() - t) / 36e5; return h < 1 ? 'just now' : h < 48 ? `${Math.round(h)}h ago` : `${Math.round(h / 24)} days ago`; };
export const dur = (m) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}`);
export const pct = (c, g) => Math.max(0, Math.min(100, (Number(c) / Number(g || 1)) * 100));
// The web version has no server: the same calls go to a worker that keeps everything in this browser.
export const WEB = !!globalThis.ADVISOR_WEB;
// the web build carries the game's pictures only when it was made with --icons
export const PICS = !WEB || !!globalThis.ADVISOR_ICONS;
// where the pictures are: next to this file, which may be on another host than the page (see tools/build-web.mjs)
export const ART = WEB ? new URL('./icons/', import.meta.url).href : '/icons/';
let worker, seq = 0;
const waiting = new Map();
function viaWorker(u, opt) {
  if (!worker) {
    // a worker has to start from the page's own host, so one from elsewhere is started by a few lines that import it;
    // they keep what is asked in the meantime, and take the page's own copy when the other host does not answer
    const at = new URL('./worker.js', import.meta.url).href, own = new URL('worker.js', document.baseURI).href;
    const start = () => URL.createObjectURL(new Blob([`const q = [], keep = (e) => q.push(e); onmessage = keep;
import(${JSON.stringify(at)}).catch(() => import(${JSON.stringify(own)})).then(() => q.forEach((e) => onmessage(e)), (e) => setTimeout(() => { throw e; }));`], { type: 'text/javascript' }));
    worker = new Worker(at.startsWith(location.origin + '/') ? at : start(), { type: 'module' });
    worker.onmessage = ({ data }) => { if (data.type === 'warn') { toast(data.message); return; } if (data.type === 'changed') { dispatchEvent(new Event('advisor-changed')); return; } const w = waiting.get(data.id); if (!w) return; waiting.delete(data.id); data.ok ? w.ok(data.r) : w.no(new Error(data.error)); };
    worker.onerror = (e) => { for (const w of waiting.values()) w.no(new Error('The page could not start: ' + (e.message || 'this browser may be too old.'))); waiting.clear(); };
  }
  const url = new URL(u, location.href), id = ++seq;
  return new Promise((ok, no) => { waiting.set(id, { ok, no }); worker.postMessage({ id, method: opt?.method || 'GET', path: url.pathname.replace(/^.*\/api\//, '/api/'), params: Object.fromEntries(url.searchParams), body: opt?.body }); });
}
export const api = async (u, opt) => { if (WEB) return viaWorker(u, opt); const r = await fetch(u, opt && { ...opt, headers: { 'x-tracker': '1' } }); const j = await r.json(); if (!r.ok) throw new Error(j.error); return j; };
export const toast = (m) => { const t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => (t.hidden = true), Math.max(4500, m.length * 65)); };

// One shared store, so every module sees the newest report.
export const S = { R: null, U: { done: {}, skip: {}, minutes: 30 }, SY: { state: 'offline', message: '', auto: true }, lex: null, lexRe: null };

// ---- line icons for things the game has no picture for
const P = {
  phone: 'M7 2h10v20H7zM11 19h2', person: 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM5 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1',
  today: 'M4 5l2 2 3-4M4 13l2 2 3-4M4 21l2 2 3-4M13 5h8M13 13h8M13 21h8', calc: 'M5 3h14v18H5zM8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01', flag: 'M6 21V4h12l-3 4 3 4H6', chart: 'M4 20h16M6 16l4-5 4 3 5-8',
  home: 'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10', bag: 'M6 8h12l1 12H5L6 8zM9 8V6a3 3 0 0 1 6 0v2', people: 'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20c0-4 3-6 6-6s6 2 6 6M16 11a3 3 0 1 0 0-6M17 14c3 0 5 2 5 6',
  book: 'M4 4h7a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4V4zM20 4h-5a2 2 0 0 0-2 2M20 4v14h-5a2 2 0 0 0-2 2', sync: 'M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5', search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5',
  check: 'M4 12l5 6L20 5', pin: 'M12 21s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12zM12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z', moon: 'M20 14A8 8 0 1 1 10 4a7 7 0 0 0 10 10z', target: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l4 2',
  lock: 'M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3', star: 'M12 3l2.7 6 6.3.6-4.8 4.2 1.5 6.2L12 16.700l-5.700 3.300 1.500-6.200L3 9.600l6.300-.6L12 3z', map: 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6zM9 4v14M15 6v14', chevron: 'M9 5l7 7-7 7', arrow: 'M4 12h15M13 6l6 6-6 6', x: 'M5 5l14 14M19 5L5 19', sword: 'M5 19l4-4M4 15l5 5M9 13L19 3h2v2L11 15z', grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z', list: 'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01', bolt: 'M13 2L4 14h6l-1 8 9-12h-6l1-8z', trophy: 'M7 4h10v5a5 5 0 0 1-10 0V4zM7 6H4c0 3 1 5 3 5M17 6h3c0 3-1 5-3 5M12 14v4M8 20h8', scroll: 'M6 4h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4zM6 4a2 2 0 0 0-2 2v2h2M9 9h7M9 13h7',
};
export const glyph = (n, c = '') => `<svg class="gl ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n] || P.star}"/></svg>`;
const KIND = { map: 'map', npc: 'people', quest: 'scroll', meal: 'star', monster: 'sword', item: 'bag', char: 'people', achievement: 'trophy', shop: 'bag' };
// Game picture, pixel-sharp; a missing file turns into a line icon.
// the web version ships without the game's pictures
// These pictures are empty in the game's own files, so a visible one stands in.
const EMPTY = { W6item0: 'W6item0_x1', Motherlode: 'EquipmentStatues3' };
export const pic = (icon, kind = 'item', cls = '') => (icon && PICS ? `<img class="px ${cls}" src="${ART}${esc(EMPTY[icon] || icon)}.png" alt="" loading="lazy" data-k="${kind}">` : `<span class="px nopic ${cls}">${glyph(KIND[kind] || 'star')}</span>`);
document.addEventListener('error', (e) => { const t = e.target; if (t.tagName === 'IMG' && t.classList.contains('px')) { const s = document.createElement('span'); s.className = t.className + ' nopic'; s.innerHTML = glyph(KIND[t.dataset.k] || 'star'); t.replaceWith(s); } }, true);
export const kindOf = (id) => (id || '').split(':')[0];
// the big drawing of a character's class, cropped to the head
export const portrait = (i) => { const c = S.R?.characters?.[i]; return c && PICS ? `<span class="portrait"><img src="${ART}Hero${esc(c.ci)}.png" alt="" loading="lazy"></span>` : face(i); };
export const face = (i) => { const c = S.R?.characters?.[i]; return c ? pic('ClassIcons' + c.ci, 'char', 'face') : pic('', 'char', 'face'); };
export const slot = (o, cls = '') => `<span class="slot ${cls}">${pic(o.icon, o.kind || kindOf(o.id))}${o.qty != null && o.qty !== '' ? `<b>${typeof o.qty === 'number' ? fmt(o.qty) : esc(o.qty)}</b>` : ''}</span>`;

// Clickable name with its picture.
export const chip = (id, name, icon, extra = '') => `<button class="chip" data-e="${esc(id)}">${pic(icon, kindOf(id))}<span>${esc(name)}</span>${extra}</button>`;
export async function loadLexicon() {
  S.lex = await api('/api/lexicon');
  const names = Object.keys(S.lex).sort((a, b) => b.length - a.length).map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  S.lexRe = new RegExp(`(?<![\\w'])(?:${names.join('|')})(?![\\w])`, 'g');
}
// Text in, text with every known item, mob, map and character turned into a chip out.
export function rich(text) {
  const t = String(text ?? '');
  if (!S.lexRe) return esc(t);
  let out = '', at = 0;
  for (const m of t.matchAll(S.lexRe)) {
    out += esc(t.slice(at, m.index)); at = m.index + m[0].length;
    const [id, ic] = S.lex[m[0]];
    out += id.startsWith('char:') ? `<button class="chip who" data-e="${id}">${face(+id.slice(5))}<span>${esc(m[0])}</span></button>` : chip(id, m[0], ic);
  }
  return out + esc(t.slice(at));
}

export const bar = (cur, goal, cls = '') => `<span class="bar ${cls}" role="img" aria-label="${Math.round(pct(cur, goal))}%"><i style="width:${pct(cur, goal)}%"></i></span>`;
export const ring = (p, inner, size = 92, cls = '') => {
  const r = 42, c = 2 * Math.PI * r;
  return `<span class="ring ${cls}" style="--s:${size}px"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="${r}"/><circle class="on" cx="50" cy="50" r="${r}" stroke-dasharray="${(c * Math.max(0, Math.min(100, p))) / 100} ${c}"/></svg><span>${inner}</span></span>`;
};
export const stageTrack = (stage, stages, was) => `<span class="stg" data-tip="${esc(stages[stage])}${was != null && was < stage ? `, was ${esc(stages[was])}` : ''}" role="img" aria-label="${esc(stages[stage])}">${stages.map((_, i) => `<i class="${i <= stage ? (was != null && i > was ? 'gain' : 'on') : ''}"></i>`).join('')}</span>`;

export const PER = (p) => (p >= 1 ? `${fmt(p)} each kill` : p >= 1e-3 ? `1 in ${fmt(1 / p)}` : `1 in ${fmt(1 / p)}`);
export const sourceLine = (s) => `<span class="src h-${s.how}">${s.how === 'craft' || s.how === 'refine' ? `<em>${esc(s.label)}</em>${(s.mats || []).map((m) => chip(m.id, m.name, m.icon, `<small>x${fmt(m.qty)}</small>`)).join('')}` : `<em>${esc(s.label)}</em>${chip(s.id, s.name, s.icon)}${s.place && s.place !== s.name ? (s.map != null ? `<button class="plc" data-e="map:${s.map}">${glyph('pin')}${s.w ? `W${s.w} ` : ''}${esc(s.place)}</button>` : `<span class="plc">${glyph('pin')}${esc(s.place)}</span>`) : ''}${s.per && !['gather', 'trap'].includes(s.how) ? `<small data-tip="Average per kill before your Drop Rate">${PER(s.per)}</small>` : ''}${s.note ? `<small>${esc(s.note)}</small>` : ''}`}</span>`;
export const holderChip = (h) => `<span class="hold">${h.i < 0 ? glyph('bag') : face(h.i)}<span>${esc(h.who)}</span><b>${fmt(h.qty)}</b><small>${esc(h.where)}</small></span>`;
// The who-and-where strip under anything that mentions an item.
export const whoWhere = (it) => `<div class="ww"><button class="ww-h" data-e="${esc(it.id)}">${slot({ ...it, qty: it.total || undefined })}<b>${esc(it.name)}</b></button><div class="ww-b">${it.holders.length ? `<div class="line"><em class="lab">Held by</em>${it.holders.map(holderChip).join('')}${it.more ? `<small>+${it.more} more</small>` : ''}</div>` : '<div class="line"><em class="lab">Held by</em><small>nobody yet</small></div>'}${it.sources.length ? `<div class="line"><em class="lab">Get it</em>${it.sources.map(sourceLine).join('')}</div>` : ''}</div></div>`;
