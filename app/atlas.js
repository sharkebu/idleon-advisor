// The seven world maps, as the game draws them, with your characters, jobs, goal and every system pinned where it stands.
import { $, S, esc, fmt, glyph, pic, face, api, WEB } from './core.js';

const PICS = !WEB || !!globalThis.ADVISOR_ICONS, NAMES = ['', 'Blunder Hills', 'Yum-Yum Desert', 'Frostbite Tundra', 'Hyperion Nebula', "Smolderin' Plateau", 'Spirited Valley', 'Shimmerfin Deep'];
const url = (w) => `${WEB ? '' : '/'}icons/UImap${w}.png`, W = 811, H = 433;
const M = (v) => (v >= 1e12 ? fmt(v) : v >= 1e9 ? `${+(v / 1e9).toFixed(1)}B` : v >= 1e6 ? `${+(v / 1e6).toFixed(1)}M` : v >= 1e4 ? `${Math.round(v / 1e3)}K` : fmt(Math.round(v)));
const nm = (i) => esc(S.R?.characters?.[i]?.name || `Character ${i + 1}`);

/** a cut of the world map with a pin in the middle, for anything that names a map */
export function cut(p, h = 132) {
  if (!p || !PICS) return '';
  return `<a class="mcut" href="#/map/${p.w}/${p.m}" style="--h:${h}px;--x:${p.x}px;--y:${p.y}px;--img:url('${url(p.w)}')" aria-label="Open the World ${p.w} map"><i></i><span>World ${p.w} map</span></a>`;
}
/** the same cut without a link, small enough for a place card */
export const mapThumb = (p) => (p && PICS ? `<span class="mthumb" style="--x:${p.x}px;--y:${p.y}px;--img:url('${url(p.w)}')"><i></i></span>` : '');

/** the whole map as a wide strip, the picture of a world */
export const strip = (w) => (PICS && NAMES[w] ? `<span class="wstrip" style="--img:url('${url(w)}')" aria-hidden="true"></span>` : '');

let got = null, names = null;
const load = async () => { const key = S.R?.key || ''; if (got?.key !== key) { for (let i = 0, n = 1; i < n; i++) n = (await api(`/api/round?part=${i}&map=1`)).parts; got = { key, v: await api('/api/atlas') }; } return got.v; };
export const atlas = load, SIZE = [W, H], mapUrl = (w) => (PICS && NAMES[w] ? url(w) : '');
// what your plan says about each map: jobs from Flow, and the road to the goal
function plans(A) {
  const jobs = {}, by = Object.fromEntries(A.maps.map((v) => [v.m, v])), brief = S.R?.brief, loose = {}, seat = {};
  for (const v of A.maps) for (const s of v.systems) (seat[s.board] ||= []).push(v);
  for (const c of brief?.flow || []) for (const j of c.items) {
    const m = j.place?.id?.startsWith('map:') ? +j.place.id.slice(4) : null, own = seat[j.board] || [], one = m != null ? by[m] : own.length === 1 ? own[0] : null;
    if (one) (jobs[one.m] ||= []).push(j); else (loose[c.w] ||= []).push(j);
  }
  const g = brief?.goal && !brief.goal.off ? brief.goal : null;
  return { jobs, loose, goal: g, stops: g ? g.stops.map((s) => s.m).filter((m) => by[m]) : [] };
}
const door = (d, on) => {
  if (!d.req) return `<li><a class="lnk" href="#/map/${Math.floor(d.to / 50) + 1}/${d.to}">${esc(d.name)}</a><small>always open</small></li>`;
  const shut = d.left.map((v, i) => [i, v]).filter((v) => v[1] > 0).sort((a, b) => a[1] - b[1]);
  return `<li><a class="lnk" href="#/map/${Math.floor(d.to / 50) + 1}/${d.to}">${esc(d.name)}</a><small>${d.left.length ? (shut.length ? `${d.left.length - shut.length} of ${d.left.length} opened it` : 'open for everyone') : ''} \u00b7 ${M(d.req)} kill${d.req === 1 ? '' : 's'}</small>${shut.filter(([i, v]) => on.includes(i) || v < d.req).slice(0, 3).map(([i, v]) => `<p>${face(i)}${nm(i)}<b>${M(v)} left</b></p>`).join('')}</li>`;
};
function side(v, P) {
  const jobs = P.jobs[v.m] || [], goal = P.goal?.target === v.m, k = P.stops.indexOf(v.m), thing = (o, note) => `<button class="res" data-e="${esc(o.id)}"><span class="slot">${pic(o.icon, 'monster')}</span><span><b>${esc(o.name)}</b>${note ? `<small>${note}</small>` : ''}</span></button>`, sys = {};
  for (const s of v.systems) (sys[s.board] ||= { ...s, notes: [] }).notes.push(s.note);
  const NOTE = { ready: 'ready', next: 'next', done: 'done', locked: 'locked' };
  return `<h2>${esc(v.name)}</h2>${goal ? `<p class="isgoal">Your goal${Number.isFinite(P.goal.best) ? `, ${P.goal.best < 1 ? 'open today' : `about ${Math.round(P.goal.best)} days away`}` : ''}. <a class="lnk" href="#/goal">Open the plan</a></p>` : k >= 0 ? `<p class="small">On the road to ${esc(P.goal.name)}.</p>` : ''}
    ${jobs.length ? `<h4>To do here</h4><ul class="mj">${jobs.map((j) => `<li><a class="lnk" href="${j.board ? `#/board/${esc(j.board)}` : '#/'}">${esc(j.title)}</a></li>`).join('')}</ul>` : ''}
    ${v.here.length ? `<h4>Here now</h4><p class="hh">${v.here.map((i) => `<span>${face(i)}${nm(i)}</span>`).join('')}</p>` : ''}
    ${v.mob || v.side ? `<h4>What you farm</h4>${v.mob ? thing(v.mob, v.mob.kind === 'monster' ? `HP ${M(v.mob.hp)}` : esc(v.mob.kind)) : ''}${v.side ? thing(v.side, '') : ''}` : ''}
    ${Object.keys(sys).length ? `<h4>What stands here</h4><ul class="mj">${Object.values(sys).map((s) => { const n = s.notes.filter(Boolean); return `<li>${pic(s.icon, 'system')}<span><a class="lnk" href="#/board/${esc(s.board)}">${esc(s.name)}</a>${n.length ? `<small>${esc(n.slice(0, 3).join(', '))}${n.length > 3 ? ` and ${n.length - 3} more` : ''}${NOTE[s.state] && n.length === 1 ? `, ${NOTE[s.state]}` : ''}</small>` : ''}</span></li>`; }).join('')}</ul>` : ''}
    ${v.npcs.length || v.shop ? `<h4>People</h4><p class="ppl">${v.npcs.map((o) => `<button class="lnk" data-e="${esc(o.id)}">${esc(o.name)}</button>`).join('')}${v.shop ? '<span>Shop</span>' : ''}</p>` : ''}
    ${v.quests?.length ? `<h4>Quests</h4><ul class="mj">${v.quests.map((q) => `<li><span><b>${esc(q.name)}</b>${q.note ? `<small>${esc(q.note)}</small>` : ''}</span></li>`).join('')}</ul>` : ''}
    ${v.doors.length ? `<h4>Doors</h4><ul class="drs">${v.doors.map((d) => door(d, v.here)).join('')}</ul>` : ''}`;
}
function overview(w, l, P) {
  const loose = P.loose[w] || [], jobs = l.filter((v) => P.jobs[v.m]), here = l.filter((v) => v.here.length);
  return `<h2>${esc(NAMES[w])}</h2><p class="small">Tap a map to see what is there.</p>
    ${w === 7 && P.goal ? `<p class="isgoal">Your goal is <a class="lnk" href="#/map/7/${P.goal.target}">${esc(P.goal.name)}</a>. The gold line is the way there.</p>` : ''}
    ${jobs.length || loose.length ? `<h4>To do in this world</h4><ul class="mj">${jobs.flatMap((v) => P.jobs[v.m].map((j) => `<li><span><b>${esc(j.title)}</b><small><a class="lnk" href="#/map/${w}/${v.m}">${esc(v.name)}</a></small></span></li>`)).join('')}${loose.map((j) => `<li><span><b>${esc(j.title)}</b><small>${j.board ? `<a class="lnk" href="#/board/${esc(j.board)}">See how</a>` : 'From a menu'}</small></span></li>`).join('')}</ul>` : ''}
    ${here.length ? `<h4>Your characters</h4><ul class="mj">${here.map((v) => `<li><span class="fcs">${v.here.map(face).join('')}</span><span><a class="lnk" href="#/map/${w}/${v.m}">${esc(v.name)}</a><small>${v.here.map(nm).join(', ')}</small></span></li>`).join('')}</ul>` : '<p class="small">None of your characters are in this world.</p>'}`;
}
// Names go where they cover the least: under, over or beside the dot. One that would sit on another stays hidden until you point at it.
function label(root) {
  const o = root.getBoundingClientRect(); if (!o.width) return;
  const dots = [...root.querySelectorAll('.mdot')], box = (r) => [r.left - o.left, r.top - o.top, r.right - o.left, r.bottom - o.top], area = (a, b) => Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1])), taken = [...root.querySelectorAll('.mdot, .mdot > em, .mhere')].map((d) => box(d.getBoundingClientRect()));
  const rank = (d) => (d.matches('.on') ? 0 : d.matches('.goal') ? 1 : d.querySelector('em, .mhere') ? 2 : d.matches('.town') ? 3 : 4);
  root.classList.add('sizing');
  for (const d of [...dots].sort((a, b) => rank(a) - rank(b))) {
    const b = d.lastElementChild, D = box(d.getBoundingClientRect()), s = b.getBoundingClientRect(), w = s.width, h = s.height, cx = (D[0] + D[2]) / 2, cy = (D[1] + D[3]) / 2; let best = null;
    for (const [k, x, y] of [['s', cx - w / 2, D[3] + 2], ['n', cx - w / 2, D[1] - h - 2], ['e', D[2] + 4, cy - h / 2], ['w', D[0] - w - 4, cy - h / 2]]) {
      const r = [x, y, x + w, y + h], out = Math.max(0, -x) + Math.max(0, x + w - o.width) + Math.max(0, -y) + Math.max(0, y + h - o.height), bad = taken.reduce((n, q) => n + area(r, q), 0) / (w * h) + out * 0.1;
      if (!best || bad < best.bad - 0.02) best = { k, r, bad };
    }
    d.dataset.l = best.k; d.classList.toggle('mute', best.bad > 0.16 && rank(d) > 1); if (!d.matches('.mute')) taken.push(best.r);
  }
  root.classList.remove('sizing');
}
export async function mapPage(view, id, sub) {
  const token = (mapPage.t = {}), home = S.R?.characters?.map((c) => c.mapId) || [], most = [7, 6, 5, 4, 3, 2, 1].map((w) => [w, home.filter((m) => Math.floor(m / 50) + 1 === w).length]).sort((a, b) => b[1] - a[1])[0][0];
  const w = +id >= 1 && +id <= 7 ? +id : most, m = sub == null ? null : +sub, same = view.dataset.b === `map${w}`;
  if (!same) view.innerHTML = '<h1>World map</h1><p>Placing everything your account knows on the maps.</p><div class="load"><i></i><i></i></div>';
  let A; try { A = await load(); } catch (e) { if (mapPage.t === token) view.innerHTML = `<h1>World map</h1><p>${esc(e.message)}</p>`; return; }
  if (mapPage.t !== token || !/^#\/?map/.test(location.hash)) return;
  names ??= (() => { try { return localStorage.getItem('advisor-mapnames') !== '0'; } catch { return true; } })();
  const l = A.maps.filter((v) => v.w === w), P = plans(A), sel = l.find((v) => v.m === m) || null, by = Object.fromEntries(l.map((v) => [v.m, v]));
  const old = $('.mscroll', view)?.scrollLeft, X = (v) => `${((v / W) * 100).toFixed(2)}%`, Y = (v) => `${((v / H) * 100).toFixed(2)}%`;
  const road = w === 7 ? P.stops.map((k) => by[k]).filter(Boolean) : [], edges = l.flatMap((v) => v.doors.filter((d) => by[d.to]).map((d) => [v, by[d.to]]));
  const dot = (v) => { const jobs = P.jobs[v.m]?.length || 0, goal = P.goal?.target === v.m, town = v.m % 50 === 0; return `<a class="mdot ${town ? 'town' : ''} ${goal ? 'goal' : ''} ${sel === v ? 'on' : ''}" href="#/map/${w}/${v.m}" style="left:${X(v.x)};top:${Y(v.y)}" ${sel === v ? 'aria-current="true"' : ''} aria-label="${esc(v.name)}${goal ? ', your goal' : ''}${jobs ? `, ${jobs} to do` : ''}" data-tip="${esc(v.name)}${v.mob ? `. ${esc(v.mob.name)}` : ''}">${v.mob ? pic(v.mob.icon, 'monster') : glyph(town ? 'pin' : 'target')}${jobs ? `<em>${jobs}</em>` : ''}${v.here.length ? `<span class="mhere">${v.here.slice(0, 3).map(face).join('')}${v.here.length > 3 ? `<u>+${v.here.length - 3}</u>` : ''}</span>` : ''}<b>${esc(v.name)}</b></a>`; };
  view.dataset.b = `map${w}`;
  view.innerHTML = `<div class="mhead"><h1>World map</h1><label class="mfind">${glyph('search')}<input type="search" placeholder="Find a map, monster or person" aria-label="Find a map, monster or person"></label><button class="btn ghost sm" data-names aria-pressed="${names}">Names</button></div><div class="mres" hidden></div>
    <nav class="mw" aria-label="World">${NAMES.slice(1).map((n, i) => `<a href="#/map/${i + 1}" ${w === i + 1 ? 'aria-current="page"' : ''}><i class="wdot w${i + 1}"></i>W${i + 1} <span>${esc(n)}</span></a>`).join('')}</nav>
    <div class="mgrid"><div class="mscroll" tabindex="-1"><div class="mapp ${names ? 'named' : ''} ${PICS ? '' : 'noimg'}">${PICS ? `<img src="${url(w)}" alt="" width="${W}" height="${H}">` : ''}<svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><g class="rds">${edges.map(([a, b]) => `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}"/>`).join('')}</g>${road.length > 1 ? `<polyline class="way" points="${road.map((v) => `${v.x},${v.y}`).join(' ')}"/>` : ''}</svg>${l.map(dot).join('').replaceAll(' loading="lazy"', '')}</div></div>
    <aside class="mside">${sel ? `<a class="up" href="#/map/${w}">All of World ${w}</a>${side(sel, P)}` : overview(w, l, P)}</aside></div>`;
  const box = $('.mscroll', view), im = $('.mapp img', view); if (im) im.onerror = () => { im.remove(); $('.mapp', view).classList.add('noimg'); };
  if (box.scrollWidth > box.clientWidth) { const t = sel || P.goal && w === 7 && by[P.goal.target] || l.find((v) => v.here.length); box.scrollLeft = same && old != null && !sel ? old : t ? (t.x / W) * box.scrollWidth - box.clientWidth / 2 : 0; }
  label($('.mapp', view)); if (!mapPage.ro) { mapPage.ro = new ResizeObserver(() => { const r = $('.mapp'); if (r) label(r); }); } mapPage.ro.disconnect(); mapPage.ro.observe($('.mapp', view));
  const res = $('.mres', view), inp = $('.mfind input', view);
  view.oninput = () => {
    const q = inp.value.trim().toLowerCase(); if (q.length < 2) { res.hidden = true; return; }
    const hit = A.maps.flatMap((v) => [[v.name, ''], [v.mob?.name, v.name], [v.side?.name, v.name], ...v.npcs.map((n) => [n.name, v.name]), ...v.systems.flatMap((s) => [[s.name, v.name], [s.note, v.name]])].filter(([n]) => n && n.toLowerCase().includes(q)).slice(0, 2).map(([n, at]) => ({ n, at, v }))).sort((a, b) => b.n.toLowerCase().startsWith(q) - a.n.toLowerCase().startsWith(q)).slice(0, 12);
    res.hidden = false; res.innerHTML = hit.map((h) => `<a href="#/map/${h.v.w}/${h.v.m}"><b>${esc(h.n)}</b><small>${h.at ? `${esc(h.at)}, ` : ''}World ${h.v.w}</small></a>`).join('') || '<p class="empty">Nothing on the maps by that name.</p>';
  };
  view.onclick = (e) => { if (e.target.closest('[data-names]')) { names = !names; try { localStorage.setItem('advisor-mapnames', names ? '1' : '0'); } catch { /* private window */ } $('.mapp', view).classList.toggle('named', names); $('[data-names]', view).setAttribute('aria-pressed', names); } };
}
