// Draws the blocks a board returns. One function per block type.
import { mapThumb } from './atlas.js';
import { esc, fmt, pct, pic, slot, chip, rich, bar, glyph, face, portrait, kindOf, whoWhere, dur } from './core.js';

const STATE = { done: 'Done', ready: 'Do it now', next: 'Next', open: 'Open', locked: 'Locked' };
const open = (id) => (id ? ` data-e="${esc(id)}"` : '');
const tag = (id) => (id ? 'button' : 'div');
const val = (v) => (typeof v === 'number' ? fmt(v) : esc(v));

// rows with nothing in them above the first real one are left out
const trim = (b) => { const c = b.cols || 10, k = b.cells.findIndex(Boolean); return k > 0 ? b.cells.slice(k - (k % c)) : b.cells; };
const DRAW = {
  stats: (b) => `<div class="stats">${b.items.map((s) => `<${tag(s.id)} class="stat ${s.tone || ''}"${open(s.id)}>${s.icon ? pic(s.icon, kindOf(s.id)) : ''}<span><b>${val(s.value)}</b><em>${esc(s.label)}</em>${s.sub ? `<small>${esc(s.sub)}</small>` : ''}</span></${tag(s.id)}>`).join('')}</div>`,

  ballot: (b) => `<div class="vote"><p>${b.cur ? 'The winner counts for everybody until the week is over.' : 'The game keeps this on its server, so a pasted save does not know it. Look at the voting slime in the World 2 town and pick it here.'}</p><label><span class="vh">This week\'s Bonus Ballot</span><select data-ballot><option value="0">${b.cur ? 'I do not know' : 'Pick the bonus'}</option>${b.items.map(({ i, name: n }) => `<option value="${i}" ${i === b.cur ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select></label>${b.use ? `<p class="voteuse"><b>Make the most of it</b>${esc(b.use.text)} <a class="lnk" href="${b.use.page === 'damage' || b.use.page === 'bag' ? '#/' : '#/board/'}${b.use.page}">Open</a></p>` : ''}</div>`,

  tiles(b) {
    const counts = {}; b.items.forEach((t) => (counts[t.state || 'open'] = (counts[t.state || 'open'] || 0) + 1));
    const keys = Object.keys(STATE).filter((k) => counts[k]);
    return `${keys.length > 1 && b.items.length > 10 ? `<div class="filter" role="group" aria-label="Filter">${[['all', 'All', b.items.length], ...keys.map((k) => [k, STATE[k], counts[k]])].map(([k, n, c], i) => `<button data-f="${k}" aria-pressed="${i === 0}">${n} <b>${c}</b></button>`).join('')}</div>` : ''}
    <div class="tiles sz-${b.size || 'm'}">${b.items.map((t) => `<${tag(t.id)} class="tile s-${t.state || 'open'} ${t.icon ? '' : 'noicon'}"${open(t.id)} data-s="${t.state || 'open'}" data-tip="${esc([t.name, t.note].filter(Boolean).join('. '))}">${t.top != null && t.top !== '' ? `<i class="tb">${val(t.top)}</i>` : ''}<span class="slot">${pic(t.icon, kindOf(t.id))}</span>${t.goal ? bar(t.cur, t.goal) : ''}<b class="tn">${esc(t.name)}</b>${t.bottom != null && t.bottom !== '' ? `<small>${val(t.bottom)}</small>` : t.goal ? `<small>${fmt(t.cur)} / ${fmt(t.goal)}</small>` : ''}</${tag(t.id)}>`).join('')}</div>`;
  },

  farm: (b) => `<div class="farm">${b.items.map((it) => `<article class="fitem"><header><button class="ww-h" data-e="${esc(it.id)}">${slot({ ...it, qty: undefined })}<span><b>${esc(it.name)}</b>${it.label ? `<em>${esc(it.label)}</em>` : ''}</span></button>${it.need ? `<span class="need"><b class="${it.total >= it.need ? 'good' : ''}">${fmt(it.total)}</b> / ${fmt(it.need)}</span>` : `<span class="need"><b>${fmt(it.total)}</b></span>`}</header>${it.need ? bar(it.total, it.need, it.total >= it.need ? 'good' : '') : ''}${whoWhere(it).replace(/<button class="ww-h"[\s\S]*?<\/button>/, '')}${it.note ? `<p class="small">${rich(it.note)}</p>` : ''}</article>`).join('')}</div>`,

  recipes: (b) => `<div class="recipes">${b.items.map((r) => `<article class="recipe s-${r.state || 'open'}"><${tag(r.id)} class="res"${open(r.id)}>${slot({ icon: r.icon, id: r.id, qty: undefined }, 'big')}<b>${esc(r.name)}</b>${r.state ? `<em class="st">${STATE[r.state] || ''}</em>` : ''}</${tag(r.id)}><span class="eq" aria-hidden="true">${glyph('arrow', 'flip')}</span><div class="parts">${r.parts.map((p) => `<${tag(p.id)} class="part ${p.have != null && p.qty != null ? (p.have >= p.qty ? 'ok' : 'short') : ''}"${open(p.id)}>${slot({ icon: p.icon, id: p.id, qty: undefined })}<span><b>${esc(p.name)}</b>${p.qty != null ? `<small>${p.have != null ? `${val(p.have)} / ` : 'x'}${val(p.qty)}</small>` : ''}</span></${tag(p.id)}>`).join('')}</div>${r.note ? `<p class="small">${rich(r.note)}</p>` : ''}</article>`).join('')}</div>`,

  places(b) {
    const by = {}; b.items.forEach((p) => (by[p.world || 0] ||= []).push(p));
    return Object.keys(by).sort((a, c) => a - c).map((w) => `<div class="plw w${w}"><h4>${+w ? `World ${w}` : 'Elsewhere'}</h4><div class="places">${by[w].map((p) => `<article class="place s-${p.state || 'open'}"><button class="mini" data-e="${p.map != null ? `map:${p.map}` : esc(p.id)}" aria-label="${esc(p.place || p.name)}">${p.spot && !Number.isFinite(p.x) && mapThumb(p.spot) || mini(p)}</button><div><b>${p.icon ? pic(p.icon, kindOf(p.id)) : ''}${p.id ? `<button class="lnk" data-e="${esc(p.id)}">${esc(p.name || p.place)}</button>` : esc(p.name || p.place)}</b>${p.place && p.name && p.place !== p.name ? `<span class="plc">${glyph('pin')}${esc(p.place)}</span>` : ''}${p.req ? `<small class="req">${esc(p.req)}</small>` : ''}${p.note ? `<small>${rich(p.note)}</small>` : ''}${p.here?.length ? `<span class="here">${p.here.map((h) => `<span data-tip="${esc(h.who)} is here">${face(h.i)}</span>`).join('')}</span>` : ''}</div>${p.state && p.state !== 'open' ? `<em class="st">${STATE[p.state]}</em>` : ''}</article>`).join('')}</div></div>`).join('');
  },

  grid: (b) => `<div class="scroll"><div class="bgrid" style="--c:${b.cols || 10}">${trim(b).map((c) => (c ? `<${tag(c.id)} class="cell s-${c.state || 'open'}"${open(c.id)} data-tip="${esc([c.name, c.note].filter(Boolean).join('. '))}" ${c.id ? '' : 'tabindex="0"'}>${c.icon ? pic(c.icon, kindOf(c.id)) : ''}<span>${esc(c.text ?? (c.goal ? `${c.cur}/${c.goal}` : ''))}</span></${tag(c.id)}>` : '<span class="cell empty"></span>')).join('')}</div></div>`,

  table(b) {
    const cols = (b.cols || []).map((c) => (typeof c === 'string' ? { label: c } : c));
    const cell = (c) => (c && typeof c === 'object' ? (c.id ? chip(c.id, c.name ?? c.text, c.icon) : `<span class="${c.tone || ''}">${c.icon ? pic(c.icon) : ''}${esc(c.text ?? c.name ?? '')}</span>`) : typeof c === 'number' ? fmt(c) : rich(c));
    return `<div class="scroll"><table><thead><tr>${cols.map((c) => `<th class="${c.num ? 'r' : ''}">${esc(c.label)}</th>`).join('')}</tr></thead><tbody>${b.rows.map((r) => `<tr>${r.map((c, i) => `<td class="${cols[i]?.num ? 'r' : ''}">${cell(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  },

  steps: (b) => `<ol class="route">${b.items.map((s) => `<li class="s-${s.state || 'open'}"><span class="dotn">${s.state === 'done' ? glyph('check') : ''}</span><div><b>${rich(s.title)}</b>${s.minutes ? `<em class="mn">${glyph('clock')}${dur(s.minutes)}</em>` : ''}${s.text ? `<p>${rich(s.text)}</p>` : ''}${s.items?.length > 1 ? `<details class="fold"><summary>Who holds it and where to get it (${s.items.length})</summary>${s.items.map(whoWhere).join('')}</details>` : s.items?.length ? whoWhere(s.items[0]) : ''}</div></li>`).join('')}</ol>`,

  bars: (b) => `<div class="bars">${b.items.map((r) => `<${tag(r.id)} class="barrow s-${r.state || 'open'}"${open(r.id)}>${r.icon || r.id ? pic(r.icon, kindOf(r.id)) : ''}<span class="bl">${esc(r.label ?? r.name)}</span><span class="bn"><b>${fmt(r.cur)}</b> / ${fmt(r.goal)}</span>${bar(r.cur, r.goal, r.cur >= r.goal ? 'good' : '')}${r.note ? `<small>${esc(r.note)}</small>` : ''}</${tag(r.id)}>`).join('')}</div>`,

  track(b) {
    const ms = (b.marks || []).filter((m) => Number.isFinite(m.at)).sort((a, c) => a.at - c.at); if (!ms.length) return '';
    const nextI = ms.findIndex((m) => m.at > b.cur);
    return `<div class="track"><p><b class="big">${fmt(b.cur)}</b> ${esc(b.unit || '')}</p><ol>${ms.map((m, i) => `<li class="${b.cur >= m.at ? 'on' : i === nextI ? 'nx' : ''}"><b>${fmt(m.at)}</b><span>${esc(m.label)}</span>${m.note ? `<small>${esc(m.note)}</small>` : ''}${i === nextI ? bar(b.cur - (ms[i - 1]?.at || 0), m.at - (ms[i - 1]?.at || 0)) : ''}</li>`).join('')}</ol></div>`;
  },

  chars: (b) => `<div class="clist">${b.items.map((c) => `<article class="cmini s-${c.state || 'open'}">${portrait(c.i)}<div><b>${esc(c.who || window.__name?.(c.i) || c.name || '')}</b><p>${rich(c.text)}</p>${c.note ? `<small>${rich(c.note)}</small>` : ''}</div>${c.id ? `<button class="slotbtn" data-e="${esc(c.id)}" aria-label="${esc(c.name || 'Details')}">${slot({ icon: c.icon, id: c.id })}</button>` : ''}</article>`).join('')}</div>`,

  tips: (b) => `<div class="tips">${b.items.map((t) => `<div class="tip ${t.tone || ''}">${glyph(t.tone === 'warn' ? 'bolt' : 'star')}<div>${t.title ? `<b>${esc(t.title)}</b>` : ''}<p>${rich(t.text)}</p></div></div>`).join('')}</div>`,
};

// A tiny plan of the map: its real proportions, the exits, and a pin.
function mini(p) {
  const a = p.size; const w = a?.w || 962, h = a?.h || 540, px = Number.isFinite(p.x) ? p.x : null, py = Number.isFinite(p.y) ? p.y : null;
  const W = Math.max(w, px ?? 0) , H = Math.max(h, py ?? 0);
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><rect class="land" width="${W}" height="${H}" rx="${W / 24}"/><path class="hill" d="M0 ${H * 0.78} C ${W * 0.2} ${H * 0.62}, ${W * 0.32} ${H * 0.9}, ${W * 0.52} ${H * 0.72} S ${W * 0.84} ${H * 0.6}, ${W} ${H * 0.76} V ${H} H 0 Z"/>${(a?.exits || []).map((e) => `<rect class="exit" x="${e[0]}" y="${e[1]}" width="${W / 26}" height="${H / 7}" rx="${W / 120}"/>`).join('')}${px != null && py != null ? `<circle class="halo" cx="${px}" cy="${py}" r="${W / 14}"/><circle class="pin" cx="${px}" cy="${py}" r="${W / 34}"/>` : ''}</svg>`;
}

// A long list shows its start and a button for the rest.
const HEAD = { tiles: 40, table: 12, farm: 4, recipes: 6, steps: 6, bars: 12, chars: 12, places: 12, tips: 6 }, PART = { tiles: /<(?:button|div) class="tile /g, table: /<tr>(?=<td)/g, farm: /<article class="fitem"/g, recipes: /<article class="recipe /g, steps: /<li class="s-/g, bars: /<(?:button|div) class="barrow /g, chars: /<article class="cmini /g, places: /<article class="place /g, tips: /<div class="tip /g };
function shorten(b, html) {
  const n = (b.items || b.rows || []).length, top = HEAD[b.type]; if (!top || n <= top + 3) return [html, ''];
  let k = 0; return [html.replace(PART[b.type], (m) => (k++ < top ? m : `${m.replace(/^<\w+/, '$& data-x')}`)), `<button class="chunk dim all" data-all>Show all ${n}</button>`];
}
const draw = (b, i, shut) => { const [html, more] = shorten(b, DRAW[b.type](b)); const [tag, head] = shut && b.title ? ['details', `<summary><h3>${esc(b.title)}</h3></summary>`] : ['section', b.title ? `<h3>${esc(b.title)}</h3>` : '']; return `<${tag} class="blk t-${b.type} ${more ? 'cut' : ''} ${tag === 'details' ? 'part2' : ''}" data-i="${i}" ${tag === 'details' ? `data-id="b-${i}"` : ''}>${head}${b.note ? `<p class="note">${rich(b.note)}</p>` : ''}${html}${more}</${tag}>`; };
export const block = (b, i, shut = false) => (DRAW[b.type] ? draw(b, i, shut) : '');
export { STATE };
