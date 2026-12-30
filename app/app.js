import { WEB, $, $$, S, esc, fmt, day, ago, dur, pct, api, toast, glyph, pic, face, portrait, slot, chip, rich, bar, ring, stageTrack, whoWhere, holderChip, sourceLine, kindOf, loadLexicon, PER } from './core.js';
import { block } from './blocks.js';
import { wiki, tools, builds, damage, raise, raisePages, askWiki, toolPages } from './library.js';
import { notSave, inApp } from './paste.js';
import { news, fresh, seen } from './news.js';
import { back as wback, greets } from './back.js';
import { phone, link, cloudBlock, phoneLine, pcList, pcButton, phoneAct, cloudSync, cloudTop } from './phone.js';

import { count, SAVED } from './count.js';
import { scene, gates, wall, painted, placeUrl } from './scene.js';
const view = $('#view');
import { cut, strip, mapPage } from './atlas.js';
import { guide, guideWorld } from './guide.js';
const WORLDS = [[1, 'Blunder Hills'], [2, 'Yum-Yum Desert'], [3, 'Frostbite Tundra'], [4, 'Hyperion Nebula'], [5, "Smolderin' Plateau"], [6, 'Spirited Valley'], [7, 'Shimmerfin Deep'], [8, 'Master classes'], [9, 'Account']];
const wname = (w) => WORLDS.find((v) => v[0] === +w)?.[1] || '';
window.__name = (i) => S.R?.characters?.[i]?.name;

/* ---------------- shell ---------------- */
function drawNav() {
  const cur = location.hash.replace(/^#\/?/, '').split('/')[0];
  const MAIN = [['', 'home', 'Home', []], ['team', 'people', 'Team', ['characters']], ['worlds', 'map', 'Worlds', ['world', 'board', 'map', 'w7']], ['bag', 'bag', 'Items', []], ['more', 'list', 'More', ['clock', 'list', 'progress', 'actions', 'tome', 'saves', 'about', 'goal', 'damage', 'raise', 'wiki', 'tools', 'builds', 'phone', 'news', 'back']]];
  if (S.R?.empty) MAIN.splice(0, 5, ['guide', 'book', 'Guide', []], ['map', 'map', 'Map', []], ['wiki', 'scroll', 'Wiki', []], ['tools', 'calc', 'Calculators', ['builds']], ['saves', 'bag', 'Add a save', ['about', 'phone', 'link', 'news', 'back']]);
  else MAIN[4][3].push('guide');
  const html = MAIN.map(([h, g, n, own]) => `<a href="#/${h}" ${h === cur || own.includes(cur) ? 'aria-current="page"' : ''}>${glyph(g)}<span>${n}</span></a>`).join('');
  if (drawNav.last !== html) { $('#nav').innerHTML = $('#tabs').innerHTML = html; drawNav.last = html; }
}
function drawSync() {
  if (WEB) { const html = cloudTop() || `<span class="sst">${S.R && !S.R.empty ? `Save from ${ago(S.R.time)}` : 'No save yet'}<small>${esc(S.SY.message || 'Kept in this browser only')}</small></span>`; if (drawSync.last !== html) { $('#sync').innerHTML = html; drawSync.last = html; } return; }
  const { R, SY } = S, st = SY.state, can = st === 'offline' || st === 'noaccess';
  const html = `<span class="dot ${st === 'live' ? 'ok' : st === 'error' || st === 'gone' ? 'bad' : ''}"></span><span class="sst" data-tip="${esc([SY.message, SY.error].filter(Boolean).join(' '))}"><span class="${R && !R.empty && can ? 'st1' : ''}">${esc({ live: 'Live with the game', waiting: 'Waiting for sign-in', offline: 'Game closed', noaccess: 'Game open, not connected', paused: 'Auto-sync paused', error: 'Sync failed', gone: 'Tracker stopped' }[st] || '')}</span>${R && !R.empty ? `<small>save ${ago(R.time)}</small>` : ''}</span>${st === 'live' || st === 'error' ? `<button class="btn ghost sm" data-s="live">${glyph('sync')}Sync</button>` : can ? `<button class="btn ghost sm" data-s="play">${st === 'noaccess' ? 'Connect' : 'Play IdleOn'}</button>` : ''}`;
  if (drawSync.last !== html) { $('#sync').innerHTML = html; drawSync.last = html; }
}

/* ---------------- shared bits ---------------- */
const isDone = (a) => !!S.R.brief.hiding[a.id]?.tick, isSkipped = (a) => !!S.R.brief.hiding[a.id]?.skip;
// the board a task belongs to: its playbook, else its ladder, else the system it names. No board beats a wrong one.
const sysBoard = (t) => {
  const B = S.R.boards, id = t.id.includes(':') ? t.id.slice(0, t.id.lastIndexOf(':')) : t.id.replace(/^(near|lag)-/, '');
  const lad = S.R.ladders.find((l) => l.name === t.system || l.id === id);
  return B.find((b) => b.books?.includes(id)) || B.find((b) => b.id === id) || (lad && B.find((b) => b.ladder === lad.id)) || B.find((b) => b.name === t.system) || null;
};
const KINDL = { now: 'Quick', once: 'Once', daily: 'Daily', week: 'This week', weekly: 'Weekly', active: 'Active play', overnight: 'Overnight', project: 'Long project' };
function quest(t, opt = {}) {
  const b = sysBoard(t), it = t.items || [], lead = it[0];
  return `<details class="quest ${opt.plain ? 'plain' : ''} ${opt.done ? 'done' : ''} ${opt.aside ? 'aside' : ''}" data-id="${esc(t.id)}" data-title="${esc(t.title)}" data-kind="${esc(t.kind || t.when)}" data-minutes="${t.minutes || 0}" data-system="${esc(t.system)}">
  <summary><span class="ck"><input type="checkbox" aria-label="Done: ${esc(t.title)}" ${opt.done ? 'checked' : ''}></span>${opt.plain ? '' : lead ? slot({ ...lead, qty: undefined }, 'q') : `<span class="slot q">${pic(b?.icon || '', 'system')}</span>`}<span class="qb"><b class="qt">${esc(t.title)}</b>${t.note ? `<span class="qn">${esc(t.note)}</span>` : ''}</span>${opt.plain ? '' : `<span class="qm">${t.minutes ? `<em>${glyph('clock')}${dur(t.minutes)}</em>` : ''}<small>${esc(KINDL[t.kind || t.when] || '')}</small></span>`}${glyph('chevron', 'chev')}</summary>
  <div class="qx">${t.why ? `<p>${rich(t.why)}</p>` : ''}${it.length ? `<div class="wws">${it.map(whoWhere).join('')}</div>` : ''}${t.steps?.length ? `<ul class="ticks">${t.steps.map((s) => `<li>${rich(s)}</li>`).join('')}</ul>` : ''}<footer>${b ? `<a class="btn ghost sm" href="#/board/${encodeURIComponent(b.id)}">${pic(b.icon, 'system')}Open ${esc(b.name)}</a>` : ''}<button class="link" data-skip="${esc(t.id)}" data-name="${esc(t.title)}">${opt.aside ? '' : 'Hide for two weeks'}</button>${opt.aside ? `<button class="link" data-unskip="${esc(t.id)}">Bring back</button>` : ''}</footer></div></details>`;
}
const tileFor = (b) => `<a class="sys w${b.world} ${b.done ? 'isdone' : ''} ${b.locked ? 'islocked' : ''}" href="#/board/${encodeURIComponent(b.id)}"><span class="slot big">${pic(b.icon, 'system')}</span><span class="sysb"><b>${esc(b.name)}${b.todo ? `<i class="todo" role="img" aria-label="Something to do">!</i>` : ''}</b><em>${esc(b.headline || (b.done ? 'Finished' : b.tagline))}</em>${b.sub ? `<small>${esc(b.sub)}</small>` : ''}${b.stage != null ? stageTrack(b.stage, S.R.stages, S.R.ladders.find((l) => l.id === b.ladder)?.was) : b.goal ? bar(b.cur, b.goal) : ''}</span></a>`;

/* ---------------- item goals ---------------- */
function goalsHtml() {
  const l = S.R.brief.goals || []; if (!l.length) return '';
  return `<div class="goals">${l.map((g) => { const d = g.eta == null ? null : Math.ceil(g.eta), done = g.have >= g.target; return `<article class="goal ${done ? 'gdone' : ''}"><button class="ww-h" data-e="item:${esc(g.raw)}">${slot({ icon: g.icon, kind: 'item' })}<span><b>${esc(g.name)}</b><small>Goal ${fmt(g.target)}</small></span></button><div class="gb"><span><b>${fmt(g.have)}</b> / ${fmt(g.target)}</span>${bar(g.have, g.target, done ? 'good' : '')}<small>${done ? 'Reached' : g.rate == null ? 'Pace shows after two saves' : g.rate.perDay > 0 ? `+${fmt(g.rate.perDay)} a day, about ${d} day${d === 1 ? '' : 's'} left` : 'Not growing lately'}</small></div><button class="link" data-goal="${esc(g.raw)}" data-off="1">remove</button></article>`; }).join('')}</div>`;
}

const home = () => scene(view, { deed, jobPic, tickAttrs, spot: spotOf, fallback: today });

/* ---------------- the whole list, for when you want it ---------------- */
const STOP = (w) => (w === 0 ? 'Start' : w === 8 ? 'Master class' : wname(w));
const VERB = { quest: 'people', boss: 'sword', fight: 'sword', system: 'bolt', new: 'star' };
const who = (i) => (i == null ? '' : `<span class="who1">${face(i)}<b>${esc(S.R.characters[i]?.name || '')}</b></span>`);
const tickAttrs = (v) => `data-id="${esc(v.id)}" data-title="${esc(v.title)}" data-kind="${esc(v.when)}" data-minutes="${v.minutes || 0}" data-system="${esc(v.sub || '')}"`;
const needRow = (n) => `<button class="nd ${n.have >= n.qty ? 'ok' : ''}" data-e="${esc(n.id)}">${slot({ ...n, qty: undefined })}<span><b>${esc(n.name)}</b><small>${fmt(n.have)} / ${fmt(n.qty)}</small></span></button>`;
const giveRow = (n) => `<button class="nd gv" data-e="${esc(n.id)}">${slot({ ...n, qty: undefined })}<span><b>${esc(n.name)}</b>${n.qty > 1 ? `<small>x${fmt(n.qty)}</small>` : ''}</span></button>`;
function stepMore(v) {
  const bd = S.R.boards.find((b) => b.id === v.board);
  return `${v.why ? `<p>${rich(v.why)}</p>` : ''}${v.list?.length ? `<ul class="ticks">${v.list.map((x) => `<li>${rich(x)}</li>`).join('')}</ul>` : ''}${v.gives?.length ? `<div class="nds"><em>Gives</em>${v.gives.map(giveRow).join('')}</div>` : ''}${v.items?.length ? `<div class="wws">${v.items.map(whoWhere).join('')}</div>` : ''}<footer>${bd ? `<a class="btn ghost sm" href="#/board/${encodeURIComponent(bd.id)}">${pic(bd.icon, 'system')}${esc(bd.name)}</a>` : ''}<button class="link" data-skip="${esc(v.id)}" data-name="${esc(v.title)}">Hide for two weeks</button>${pcButton(v)}</footer>`;
}
// what to press, in one line: the job's own instruction, else the first things on its list
const deed = (v) => { const l = v.list || [], one = String(v.act || v.why || '').split(/(?<=[a-z\d)%][.!?]) (?=[A-Z])/)[0]; return v.goal || (l.length && v.kind === 'ready') ? v.goal && v.who != null && l.length === 1 ? l[0].replace(/^[^:]*: /, 'From ') : `${l.slice(0, 2).join(', ')}${l.length > 2 ? `, and ${l.length - 2} more` : ''}` : one; };
// what the job gets you, always in sight: a step you follow without knowing why is not advice
const payLine = (v, tag = 'p') => (v.pays ? `<${tag} class="pay"><b>Why</b> ${esc(v.pays)}</${tag}>` : '');
const jobPic = (v) => (v.goal ? (v.who == null ? glyph('flag') : face(v.who)) : pic(v.icon, v.kind === 'boss' ? 'monster' : 'system'));
const nowCard = (v) => `<section class="now quest w${v.w || 9}" ${tickAttrs(v)}>
  <span class="slot giant">${jobPic(v)}</span>
  <div class="nowb"><h1>${esc(v.title)}</h1><p class="did">${rich(deed(v))}</p>${v.gain ? `<p class="gain g-${v.slot}">${esc(v.gain)}</p>` : ''}${payLine(v)}
    <div class="facts">${v.goal ? '' : who(v.who)}${v.place ? `<button class="chip" data-e="${esc(v.place.id)}">${glyph('pin')}<span>${esc(v.place.name)}</span></button>` : ''}<span class="t">${glyph('clock')}${dur(v.minutes || 5)}</span></div>
    ${v.needs?.length ? `<div class="nds">${v.needs.map(needRow).join('')}</div>` : ''}</div>
  <div class="nowa"><button class="btn go" data-tick>${glyph('check')}Done</button><button class="btn ghost" data-later="${esc(v.id)}" data-name="${esc(v.title)}">Later</button></div>
  <details class="more" data-id="now:${esc(v.id)}"><summary>Details</summary><div class="qx">${stepMore(v)}</div></details></section>`;
const flowRow = (v) => `<details class="quest fr" ${tickAttrs(v)}><summary><span class="ck"><input type="checkbox" aria-label="Done: ${esc(v.title)}"></span><span class="slot q">${jobPic(v)}</span><span class="qb"><b class="qt">${esc(v.title)}${v.fresh ? '<i class="fresh">New</i>' : ''}${v.gain ? `<small class="gain g-${v.slot}">${esc(v.gain)}</small>` : ''}</b><span class="did">${esc(deed(v))}</span>${payLine(v, 'span')}</span><span class="fw"><small>${dur(v.minutes || 5)}</small>${v.who == null ? '' : `<span data-tip="${esc(S.R.characters[v.who].name)}">${face(v.who)}</span>`}</span></summary><div class="qx">${v.needs?.length ? `<div class="nds"><em>Needs</em>${v.needs.map(needRow).join('')}</div>` : ''}${v.place ? `<div class="nds"><em>Where</em><button class="chip" data-e="${esc(v.place.id)}">${glyph('pin')}<span>${esc(v.place.name)}</span></button></div>` : ''}${stepMore(v)}</div></details>`;
const spotOf = (r) => (r.stay ? r.now.map : r.place ? r.place.name : r.role === 'Fighting' ? 'Any fight' : r.role.replace(/ leader$/, ''));
const parkRow = (r) => { const id = `team:${r.i}`, done = !!S.R.brief.hiding[id]?.tick, bd = S.R.boards.find((b) => b.id === r.board || b.ladder === r.board || b.books?.includes(r.board)); return `<details class="quest fr pk ${done ? 'done' : ''}" data-id="${id}" data-title="${esc(`${r.name}: ${r.role}`)}" data-kind="daily" data-minutes="2" data-system="Team plan"><summary><span class="ck"><input type="checkbox" aria-label="Done: ${esc(r.name)}" ${done ? 'checked' : ''}></span>${face(r.i)}<b class="qt">${esc(r.name)}<small>${esc(r.role)}</small></b><span class="dest ${r.stay ? 'stays' : ''}">${glyph(r.stay ? 'check' : 'arrow')}<span>${esc(spotOf(r))}${!r.stay && r.place?.w ? `<i>W${r.place.w}</i>` : ''}</span></span></summary><div class="qx"><p><em class="role ${KIND[r.kind]?.[1] || ''}">${esc(r.role)}</em></p><p>${rich(r.task)}</p><p>${rich(r.why)}</p>${r.detail ? `<p>${rich(r.detail)}</p>` : ''}${r.todo.length ? `<ul class="todo2">${r.todo.map((x) => `<li>${rich(x)}</li>`).join('')}</ul>` : ''}${bd ? `<footer><a class="btn ghost sm" href="#/board/${encodeURIComponent(bd.id)}">${pic(bd.icon, 'system')}${esc(bd.name)}</a></footer>` : ''}</div></details>`; };
const KIND = { push: ['Portal', 'good'], unique: ['Only this class', 'gold'], named: ['Named in advice', 'info'], move: ['Move', 'warn'], focus: ['For your focus', 'info'], skill: ['Skill job', 'good'], keep: ['Keep', ''] };
function today() {
  const b = S.R.brief, F = b.flow || [], team = b.team || [], moves = team.filter((r) => !r.stay), open = moves.filter((r) => !b.hiding[`team:${r.i}`]?.tick);
  const T = b.today || { picks: [], done: 0, minutes: 0 }, P = T.picks, mine = new Set(P.map((v) => v.id)), all = F.flatMap((c) => c.items), cur = P[0], done = F.reduce((t, c) => t + c.done, 0) + (moves.length - open.length), total = done + all.length + open.length;
  const stops = [...F.map((c) => ({ id: `s${c.w}`, w: c.w || 9, label: c.w === 0 ? 'Start' : c.w === 8 ? 'Class' : `W${c.w}`, left: c.items.filter((v) => !mine.has(v.id)).length })), { id: 'park', w: 9, label: 'Park', left: open.length }];
  const at = stops.findIndex((s) => s.left), groups = [...P.slice(1).reduce((m, v) => m.set(v.group, [...(m.get(v.group) || []), v]), new Map())];
  view.innerHTML = `<header class="dayh"><div><h1>${P.length ? 'Today' : T.done ? 'Done for today' : 'Nothing waits today'}</h1><p>${P.length ? `${P.length} job${P.length === 1 ? '' : 's'} left, about ${dur(T.minutes)}` : `${T.done} job${T.done === 1 ? '' : 's'} finished. Leave the team on its AFK and come back tomorrow.`}</p>${phoneLine()}</div><div class="seg" role="group" aria-label="Time for today">${[30, 60, 90, 120].map((m) => `<button data-day="${m}" aria-pressed="${m === T.budget}">${dur(m)}</button>`).join('')}</div></header>
  ${goalStrip()}
  ${cur ? nowCard(cur) : ''}
  ${groups.map(([n, l]) => `<section class="grp"><h2>${esc(n)}</h2><div>${l.map(flowRow).join('')}</div></section>`).join('')}
  ${pcList()}
  ${goalsHtml()}
  <details class="fold rest" data-id="rest"><summary>Everything else (${all.filter((v) => !mine.has(v.id)).length + open.length})</summary>
  <div class="fbar"><nav class="stops" aria-label="Route">${stops.map((s, i) => `<button data-jump="${s.id}" class="stop w${s.w} ${!s.left ? 'ok' : i === at ? 'on' : ''}">${s.left ? `<b>${s.left}</b>` : glyph('check')}<span>${s.label}</span></button>`).join('')}</nav><span class="cnt"><b>${done}</b> / ${total}</span></div>
  <div class="flow">${F.map((c) => { const l = c.items.filter((v) => !mine.has(v.id)); return l.length ? `<section class="chap w${c.w || 9}" id="s${c.w}"><h2><i>${c.w > 0 && c.w < 8 ? `W${c.w}` : glyph(c.w ? 'star' : 'home')}</i>${esc(STOP(c.w))}</h2><div>${l.map(flowRow).join('')}</div></section>` : ''; }).join('')}
  ${team.length ? `<section class="chap w9" id="park"><h2><i>${glyph('moon')}</i>Park the team</h2><div>${moves.map(parkRow).join('')}${team.length > moves.length ? `<details class="stayers" data-id="stayers"><summary><span>${team.filter((r) => r.stay).map((r) => face(r.i)).join('')}</span>${team.length - moves.length} stay</summary>${team.filter((r) => r.stay).map(parkRow).join('')}</details>` : ''}</div></section>` : ''}</div></details>
  ${b.session.done.length || b.set.length ? `<details class="fold" data-id="done"><summary>Done and hidden (${b.session.done.length + b.set.length})</summary><ul class="plain">${b.session.done.map((d) => `<li>${esc(d.title)} <button class="link" data-undo="${esc(d.id)}">undo</button></li>`).join('')}${b.set.map((v) => `<li>${esc(v.title)} <button class="link" data-unskip="${esc(v.id)}">bring back</button></li>`).join('')}</ul></details>` : ''}`;
  view.onclick = (e) => { const j = e.target.closest('[data-jump]'); if (j) ($('#' + j.dataset.jump, view) || $('.now', view)).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
}

/* ---------------- team ---------------- */
function team(notes) {
  const l = S.R.brief.team || []; if (painted() && !notes) { wall(view, l, spotOf, goalStrip()); return; }
  const mv = l.filter((r) => !r.stay), st = l.filter((r) => r.stay);
  view.innerHTML = `<h1>Team</h1>${goalStrip()}<div class="flow" style="margin-top:18px"><section class="chap w2"><h2><i>${glyph('arrow')}</i>Move</h2><div>${mv.map(parkRow).join('') || '<p class="empty">Everyone is in place.</p>'}</div></section><section class="chap w1"><h2><i>${glyph('check')}</i>Stay</h2><div>${st.map(parkRow).join('')}</div></section></div>`;
  if (S.peek != null) { const d = $(`[data-id="team:${S.peek}"]`, view); S.peek = null; if (d) { d.open = true; requestAnimationFrame(() => d.scrollIntoView({ block: 'center' })); } }
}

/* ---------------- goal: one World 7 map and the way down to it ---------------- */
const DAYS = (d) => (!Number.isFinite(d ?? NaN) ? 'never' : d < 1 ? 'under a day' : `${Math.round(d)} day${Math.round(d) === 1 ? '' : 's'}`);
const nm = (i) => esc(S.R.characters[i]?.name || '');
function goalStrip() {
  const g = S.R.brief.goal; if (!g) return ''; if (!g.chosen) return g.off ? `<p class="small">No goal set. <a class="lnk" href="#/goal">Pick a World 7 map</a> and the plan follows it.</p>` : '';
  const c = g.stops.filter((s) => s.end || s.opens > 0), at = c[0];
  return `<a class="gstrip" href="#/goal"><span class="gsd">${g.team.map(face).join('')}</span><span><b>${esc(g.name)}</b><small>${at.end ? 'Reached' : `Now at ${esc(at.name)}`}</small></span><strong>${DAYS(g.best)}</strong></a>`;
}
function moveRow(v, n) {
  const same = Number.isFinite(v.before ?? NaN) && DAYS(v.before) === DAYS(v.after), was = same ? `<span class="mvd"><b>${Math.round((v.before - v.after) * 24)} hours sooner</b></span>` : `<span class="mvd"><s>${DAYS(v.before)}</s>${glyph('arrow')}<b>${DAYS(v.after)}</b></span>`;
  if (v.id === 'send') return `<li><i>${n}</i><div><h3>Move ${v.who.length} character${v.who.length === 1 ? '' : 's'}</h3>${was}${v.who.map((w) => `<p class="mvw">${face(w.i)}<b>${nm(w.i)}</b><span>${esc(w.from)}</span>${glyph('arrow')}<button class="lnk" data-e="map:${w.to}">${esc(w.toName)}</button></p>`).join('')}</div></li>`;
  const up = `At least ${Math.floor(v.pct)}% more kills`;
  if (v.chip) { const c = v.chip, puts = c.put.map((p) => p.name).join(' and '), out = [...new Set(c.out)].map((n) => { const k = c.out.filter((q) => q === n).length; return k > 1 ? `both ${n}s` : n; }).join(' and '); return `<li><i>${n}</i><div><h3>Give ${nm(c.to)} the respawn chip</h3>${was}<p class="mvw">${c.from == null ? '' : `${face(c.from)}<b>${nm(c.from)}</b>${glyph('arrow')}`}${face(c.to)}<b>${nm(c.to)}</b></p><p>Move ${puts}${c.from == null ? ' from your spare chips' : ''}${out ? `, and take out ${out}` : ''}. ${c.from == null ? '' : `${nm(c.from)} is not fighting in World 7. `}${up} for ${nm(c.to)}${c.put.length > 1 ? ', before counting the AFK gain chip' : ''}. <a class="lnk" href="#/board/lab">Open the Lab</a></p></div></li>`; }
  if (v.merit) return `<li class="${v.held > 0 ? '' : 'later'}"><i>${n}</i><div><h3>World 7 respawn merit to ${v.merit.to}</h3>${was}<p>${up} for the whole team. It costs ${v.cost} World 7 merit point${v.cost === 1 ? '' : 's'} and you hold ${v.held}. <a class="lnk" href="#/board/tasks">Open Tasks</a></p></div></li>`;
  const can = v.held >= v.cost;
  return `<li class="${can ? '' : 'later'}"><i>${n}</i><div><h3>Buy the door to ${esc(v.door.to)}</h3>${was}<p>Your Wind Walker buys it in the Compass, once for everyone. ${can ? `You hold the ${fmt(v.cost)} Cooldust.` : `It costs ${fmt(v.cost)} Cooldust and you hold ${fmt(v.held)}.`}</p></div></li>`;
}
// what earlier setup changes did to the measured speed, next to stretches in which nothing changed
const LESSON = { reach: 'More AFK gain or respawn gear', multi: 'More multikill gear', none: 'Same gear' };
const chg = (v) => `${v >= 1 ? '+' : '-'}${Math.round(Math.abs(v - 1) * 100)}%`;
function lessonsHtml(l = []) {
  const base = l.find((v) => v.kind === 'none'), rest = l.filter((v) => v.kind !== 'none'); if (!base || !rest.length) return '';
  const clear = rest.filter((v) => v.mid - base.mid >= 0.1);
  return `<h2 class="gt2">What your past changes did</h2><p>${clear.length ? `${clear.map((v) => LESSON[v.kind]).join(' and ')} stood out from the usual rise.` : `No gear change clearly beat the usual rise.${rest.some((v) => v.times < 6) ? ' That is only a few tries, so take it as a hint.' : ''}`} Speed follows the number of mobs on a map and how fast they come back.</p>
    <table><thead><tr><th>Between two saves</th><th class="r">Times</th><th class="r">Typical speed</th></tr></thead><tbody>${[...rest, base].map((v) => `<tr><td>${LESSON[v.kind]}</td><td class="r">${v.times}</td><td class="r">${chg(v.mid)}</td></tr>`).join('')}</tbody></table>`;
}
function goal() {
  const g = S.R.brief.goal, R = S.R;
  if (!g) { view.innerHTML = '<h1>Goal</h1><p class="empty">The planner starts once a character has reached World 7.</p>'; return; }
  const h = g.hold, stuck = !Number.isFinite(g.best), rv = g.review, low = g.stops.filter((s) => !s.end && (stuck ? s.cleared < (s.need || 1) : s.opens > 0)), first = g.stops.length - low.length - 1;
  const why = stuck ? 'Too few of your characters have a measured speed yet. Leave them on a World 7 map for a day, claim, then add another save.'
    : !h ? 'The road is open. Walk in.'
    : h.need ? `The door out of ${esc(h.name)} opens after <b>${h.need} characters</b> clear that map${h.cleared ? `, ${h.cleared} have` : ''}. The last of them, <b>${nm(h.who)}</b>, sets the date.`
    : `The longest stretch is <b>${esc(h.name)}</b>: ${DAYS(h.days)} for <b>${nm(h.who)}</b>.${h.short ? ` Damage is what holds it back: full speed there needs \u00d7${h.short < 10 ? h.short.toFixed(1) : fmt(Math.round(h.short))}.` : ''}`;
  const trust = g.sure === 'measured' ? 'Every speed here is measured from your own saves.' : g.sure === 'compared' ? 'Some of these maps are new to your team. Their speed is a rough comparison with your other characters.' : g.sure === 'formula' ? 'Maps a character never farmed use the damage formula of the game, for the character as it is today. Every bit of damage you add brings the date closer. <a class="lnk" href="#/damage">See the damage</a>' : `Nobody on your account has farmed every map on this road. Those parts assume everyone keeps the speed they had last. Deeper mobs are tougher, so treat the date as the earliest. ${g.measured >= 1 ? `From day ${Math.round(g.measured)} on it is an assumption.` : ''}`;
  view.innerHTML = `<header class="gh"><label for="gt">World 7 goal</label><select id="gt">${g.options.map((o) => `<option value="${o.m}" ${o.m === g.target ? 'selected' : ''}>${esc(o.name)}${o.there ? ` (${o.there} of ${R.characters.length} there)` : ''}</option>`).join('')}</select>
    <h1>${stuck ? 'No date yet' : g.best < 1 ? 'Under a day' : `About ${DAYS(g.best)}`}</h1><p class="lead">${why}</p>
    <a class="btn ghost sm" href="#/map/7/${g.target}">${glyph('map')}Show it on the map</a>
    ${g.chosen ? '<p class="small">Home and Team follow this goal. <button class="link" data-gclear>Stop planning for it</button></p>' : g.off ? '<button class="btn" data-gset>Make this my goal</button>' : ''}</header>
  <div class="gcols"><section>${stuck ? '' : `<h2>What changes the date</h2>${g.moves.length ? `<ol class="mvs">${g.moves.slice(0, 4).map((v, k) => moveRow(v, k + 1)).join('')}</ol>` : '<p class="empty">Everyone who matters is in place. Keep claiming their AFK.</p>'}`}
    ${lessonsHtml(g.lessons)}${stuck ? '' : `<h2 class="gt2">Can you trust it?</h2><p>${trust}</p>`}
    ${rv.typical != null ? `<p class="small">On your past saves the plan was typically off by ${Math.round(rv.typical * 100)}%, on maps the character had already farmed. New maps can be off by far more.</p><details><summary>What it would have said, and what happened</summary><div class="scroll"><table><thead><tr><th>Character</th><th>Map</th><th class="r">Plan</th><th class="r">Real</th></tr></thead><tbody>${rv.rows.slice(0, 12).map((r) => `<tr><td>${nm(r.c)}</td><td>${esc(r.name)}</td><td class="r">${(r.said / 1e6).toFixed(1)}M</td><td class="r">${(r.was / 1e6).toFixed(1)}M</td></tr>`).join('')}</tbody></table></div></details>` : '<p class="small">More saves are needed before past plans can be checked.</p>'}</section>
  <section class="deep" aria-label="The road down">${first > 0 ? `<p class="open">${first} map${first === 1 ? ' above is' : 's above are'} open to the first to arrive</p>` : ''}${[...low, g.stops.at(-1)].map((s, k) => `<article class="lvl l${Math.min(k, 6)} ${s.end ? 'end' : ''}"><header><button class="lnk" data-e="map:${s.m}">${esc(s.name)}</button><span>${s.end ? (stuck ? '' : g.best < 1 ? 'today' : `day ${Math.round(g.best)}`) : ''}</span></header>
    ${s.walkers?.length ? `<ul>${s.walkers.map((w) => `<li>${face(w.i)}<b>${nm(w.i)}</b><span>${M(w.left)} left</span><em>${w.pace ? `${w.pace.how === 'measured' ? '' : '~'}${((w.pace.perHour * 24) / 1e6).toFixed(0)}M a day` : 'no speed yet'}</em></li>`).join('')}</ul>` : ''}
    ${s.end ? '' : `<p class="gate">${s.need ? `Door: ${s.need} characters with ${M(s.req)} kills each, ${s.cleared} done` : `Door: ${M(s.req)} kills`}${Number.isFinite(s.opens) ? `<b>opens ${s.opens < 1 ? 'today' : `day ${Math.round(s.opens)}`}</b>` : ''}</p>`}</article>`).join('')}</section></div>`;
  const set = async (target) => { if (await saveUser({ target })) await refresh(null, true); };
  $('#gt').onchange = (e) => set(+e.target.value);
  view.onclick = (e) => { if (e.target.closest('[data-gset]')) set(g.target); if (e.target.closest('[data-gclear]')) set(0); };
}

/* ---------------- W7 maps and portals ---------------- */
const M = (v) => (v >= 1e9 ? `${+(v / 1e9).toFixed(1)}B` : v >= 1e6 ? `${Math.round(v / 1e6)}M` : fmt(v));
function w7helpHtml(h) {
  if (!h) return '';
  const cool = h.dust.find((d) => d.n === 'Cooldust')?.held || 0, open = h.doors.filter((d) => !d.bought).sort((a, c) => a.cost - c.cost);
  return `<div class="sh"><h2>${glyph('bolt')}Skip the grind: buy doors</h2></div><p class="note">A Wind Walker can buy portal doors in the Compass, once for every character. W7 doors cost Cooldust, which a Wind Walker collects in Tempest Form on W7 maps. A bought door still needs its multi-character rule.</p>
  <div class="stats">${h.dust.filter((d) => d.held > 0 || d.n === 'Cooldust').map((d) => `<div class="stat ${d.n === 'Cooldust' ? (d.held >= 2e9 ? 'good' : 'warn') : ''}"><span><b>${fmt(d.held)}</b><em>${d.n}</em>${d.n === 'Cooldust' ? `<small>${d.held >= (open[0]?.cost || 2e9) ? `enough for ${Math.floor(d.held / (open[0]?.cost || 2e9))} door${Math.floor(d.held / (open[0]?.cost || 2e9)) === 1 ? '' : 's'}` : 'what W7 doors cost'}</small>` : ''}</span></div>`).join('')}</div>
  ${h.hasWW ? `<div class="bars" style="margin-top:10px">${open.slice(0, 8).map((d) => `<div class="barrow ${cool >= d.cost ? 's-ready' : ''}"><span class="bl">${esc(d.from)} → ${esc(d.toName)} <small>${d.need} character${d.need === 1 ? '' : 's'} still need it</small></span><span class="bn"><b>${fmt(Math.min(cool, d.cost))}</b> / ${fmt(d.cost)}</span>${bar(cool, d.cost)}</div>`).join('')}</div>` : '<p class="empty">No Wind Walker on the account, so doors cannot be bought.</p>'}
  <div class="sh"><h2>${glyph('sword')}Damage for World 7</h2></div><p class="note">W7 mobs need much more damage, and multikill only counts once your max damage is 5x the mob's HP. These multipliers are read from your save. <a href="#/damage">See all of them</a></p>
  <div class="bars">${h.checks.map((c) => `<div class="barrow ${c.cur >= c.goal ? 's-done' : ''}"><span class="bl">${esc(c.what)}</span><span class="bn"><b>${c.unit === 'x' ? 'x' + (+c.cur.toFixed(2)) : fmt(c.cur)}</b> / ${c.unit === 'x' ? 'x' + c.goal : fmt(c.goal)}</span>${bar(c.unit === 'x' ? c.cur - 1 : c.cur, c.unit === 'x' ? c.goal - 1 : c.goal)}<small>${esc(c.how)}</small></div>`).join('')}</div>`;
}
function w7() {
  const b = S.R.brief, g = b.w7, P = b.portals || [], R = S.R;
  if (!g) { view.innerHTML = '<h1>World 7 maps</h1><p class="empty">No World 7 data in this save yet.</p>'; return; }
  const push = P.filter((p) => p.next && p.w === 7).sort((a, c) => (a.eta ?? 1e9) - (c.eta ?? 1e9));
  view.innerHTML = `<header class="wh w7"><p class="eye">World 7</p><h1>Maps and portals</h1></header>
  <p class="lead">Portal kills count for each character on its own. Each card shows how many kills a character still needs, and its own speed measured between your saves.</p>
  ${push.length ? `<div class="sh"><h2>${glyph('target')}Opening next</h2></div><div class="team">${push.map((p) => { const c = R.characters[p.i], d = p.eta == null ? null : Math.ceil(p.eta); return `<article class="tm k-push"><header>${face(p.i)}<div><b>${esc(c.name)}</b><small>${esc(c.cls)}</small></div><em class="role ${d != null && d <= 14 ? 'good' : d != null && d > 45 ? 'warn' : 'info'}">${d == null ? 'pace unknown' : `about ${d} day${d === 1 ? '' : 's'}`}</em></header>
    <div class="route2"><span class="from">${glyph('pin')}${esc(p.mapName)}</span>${glyph('arrow')}<button class="chip" data-e="map:${p.next.to}">${glyph('pin')}<span>${esc(p.next.toName)}</span></button></div>
    <div class="fg"><span>Kills left</span><b>${M(p.next.left)}<i> / ${M(p.next.req)}</i></b>${bar(p.next.req - p.next.left, p.next.req)}</div>
    <p class="why">${p.rate?.perDay > 0 ? `${(p.rate.perDay / 1e6).toFixed(1)}M kills a day, measured over ${p.rate.days.toFixed(1)} days on this map.` : p.rate ? `No kills counted in the last ${p.rate.days.toFixed(1)} days. Kills only count when you claim its AFK, so log in on it.` : 'Its pace shows after two saves on this map.'}</p></article>`; }).join('')}</div>` : ''}
  <div class="sh"><h2>${glyph('map')}Who has opened what</h2></div><p class="note">Green: open for that character. Number: kills it still needs to open the next map from there. Gold ring: where it stands now.</p>
  <div class="scroll"><table class="w7t"><thead><tr><th></th>${g.maps.map((m) => `<th><button class="lnk" data-e="map:${m.m}" title="${esc(m.name)}">${esc(m.name.replace(/^(The|Where the) /, '').split(' ').slice(0, 2).join(' '))}</button></th>`).join('')}</tr></thead><tbody>${g.chars.map((c) => `<tr><th>${face(c.i)}<span>${esc(R.characters[c.i].name)}</span></th>${c.cells.map((cell, k) => { const m = g.maps[k], here = c.at === m.m; if (!cell) return `<td class="${here ? 'here' : ''}"><i class="no"></i></td>`; const left = cell.map((v, d) => ({ v, d })).filter((x) => m.req[x.d] > 0 && x.v > 0); return `<td class="${here ? 'here' : ''}" data-tip="${esc(`${m.name}: ${left.length ? left.map((x) => `${M(x.v)} left to ${g.maps.find((q) => q.m === m.dest[x.d])?.name || 'next map'}`).join(', ') : 'all portals open'}`)}">${left.length ? `<span class="kl">${M(Math.min(...left.map((x) => x.v)))}</span>` : '<i class="ok"></i>'}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div>
  ${w7helpHtml(b.w7help)}`;
}

/* ---------------- worlds and boards ---------------- */
/* ---------------- clock: what has filled up, and what comes next, by day ---------------- */
function clockPage() {
  const c = S.R.brief.clock || { ready: [], next: [] }, now = Date.now(), all = [...c.ready, ...c.next].filter((v) => !v.end || v.end > now), up = all.filter((v) => v.at <= now).sort((a, b) => a.at - b.at), next = all.filter((v) => v.at > now).sort((a, b) => a.at - b.at);
  const hm = (t) => new Date(t).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }).replace(' ', '\u00a0'), key = (t) => new Date(t).toDateString(), names = { [key(now)]: 'Today', [key(now + 864e5)]: 'Tomorrow' };
  const wait = (t) => { const m = Math.max(1, Math.round((t - now) / 6e4)); return m < 60 ? `in ${m} min` : m < 2880 ? `in ${Math.round(m / 60)} h` : `in ${Math.round(m / 1440)} days`; };
  const row = (v, time, sub) => `<li><a class="ck1" href="#/board/${esc(v.board)}"><span class="ckt"><b>${time}</b><small>${sub}</small></span><span class="slot">${pic(v.icon, 'system')}</span><span class="ckb"><b>${esc(v.name)}</b><em>${esc(v.act)}</em></span></a></li>`;
  const days = Object.entries(Object.groupBy ? Object.groupBy(next, (v) => key(v.at)) : next.reduce((o, v) => ((o[key(v.at)] ||= []).push(v), o), {}));
  view.innerHTML = `<header class="bh"><div class="bht"><span class="prop">${pic('Timecandy1', 'system')}</span><div><h1>Clock</h1><p class="bhn">${c.time ? `Read from your save of ${ago(c.time)}. If you collected something after that, add a new save.` : ''}</p></div></div></header>
  <div class="ckw"><section><h2>Waiting for you</h2>${up.length ? `<ol class="ckl">${up.map((v) => row(v, v.end ? 'Now' : v.tag || (v.sure ? 'Ready' : 'Likely'), v.end ? `until ${hm(v.end)}` : v.at > c.time + 6e4 ? `since ${key(v.at) === key(now) ? hm(v.at) : new Date(v.at).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric' })}` : 'in your save')).join('')}</ol>` : '<p class="empty">Nothing is full right now.</p>'}</section>
  <section>${days.map(([k, l]) => `<h2>${names[k] || new Date(k).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short' })}</h2><ol class="ckl">${l.map((v) => row(v, v.sure ? hm(v.at) : `about ${hm(v.at)}`, wait(v.at))).join('')}</ol>`).join('') || '<h2>Next</h2><p class="empty">No timers are running in this save.</p>'}</section></div>
  <section id="round"><h2>One round through the worlds</h2><p class="small">Looking through every page of your account.</p></section>
  <p class="note">Plain times follow the game's own clock. A time with "about" comes from the pace between two of your saves.</p>`;
  drawRound();
}
// every job the pages call ready, world by world; fetched once per save because it builds every page
let ROUND = null, roundKey = '';
async function drawRound() {
  if (roundKey !== S.R.key) { const key = S.R.key; try { for (let i = 0, n = 1; i < n; i++) { n = (await api(`/api/round?part=${i}`)).parts; if (!$('#round', view)) return; } ROUND = await api('/api/round'); roundKey = key; } catch { ROUND = []; } }
  const el = $('#round', view); if (!el) return; if (!ROUND.length) { el.innerHTML = ''; return; }
  const left = (c) => c.jobs.filter((v) => !isDone(v) && !isSkipped(v)), all = ROUND.reduce((t, c) => t + left(c).length, 0);
  el.innerHTML = `<h2>One round through the worlds</h2><p class="small">${all ? `${all} job${all === 1 ? '' : 's'} you can do right now, in walking order. None of them is a must.` : 'Everything here is done.'}</p>${ROUND.map((c) => { const l = left(c); return l.length ? `<details class="fold rw" data-id="round${c.w}"><summary>${c.w < 8 ? `World ${c.w}` : esc(wname(c.w))}<b>${l.length}</b></summary><div class="quests two">${l.map((v) => quest({ ...v, note: v.system })).join('')}</div></details>` : ''; }).join('')}`;
}
const morePages = () => [['clock', 'Timecandy1', 'Clock', 'What is ready to collect and what comes next'], ['guide', 'TalentBook5', 'Guide', 'What everything is, for new players'], ['back', 'Timecandy6', 'Welcome back', 'What came to the game since you last played'], ['list', 'Quest1', 'Full list', 'Everything the app would suggest, by reason'], ['map', 'ClassIcons29', 'World map', 'Every map, who stands there and what is there'], ...(S.R.brief.goal ? [['goal', 'Quest110', 'Goal', 'Pick a World 7 map, see when it opens']] : []), ...(S.R.brief.hits ? [['damage', 'WorshipSkull5', 'Damage', 'What multiplies your damage, and what is missing']] : []), ['raise', 'ClassIcons42', 'What raises it?', 'Everything that raises mining efficiency, drop rate and more'], ['wiki', 'TalentBook1', 'Wiki', 'Items, monsters, talents, quests'], ['tools', 'LootDice', 'Calculators', 'Drops, crafting, bonuses by level'], ['builds', 'TalentBook2', 'Builds', 'Your talents as a sheet you can plan on'], ['progress', 'Trophy6', 'Progress', 'Tome score, pace and every system'], ['characters', 'ClassIcons1', 'Characters', 'Class, map, food and skills'], ['actions', 'Quest69', 'All findings', 'Every rule that fired on your save'], ['tome', 'Quest84', 'Tome', 'All 124 scored rows'], ['saves', 'InvStorage1', 'Saves and sync', 'Add a save, backups, your data'], ...(WEB ? [] : [['phone', 'DeliveryBox', 'Phone', 'Follow your account without this PC']]), ['news', 'Quest1', 'What\'s new', 'What changed lately'], ['about', 'Quest52', 'How it works', 'Privacy, sources, credits']];
function more() { view.innerHTML = `<h1>More</h1><div class="sysgrid">${morePages().map(([h, g, n, d]) => `<a class="sys w9" href="#/${h}"><span class="slot big">${pic(g, 'system')}</span><span class="sysb"><b>${n}${h === 'news' && fresh() ? '<i class="todo" role="img" aria-label="New">!</i>' : ''}</b><em>${d}</em></span></a>`).join('')}</div>`; }
function worlds() { if (painted()) { gates(view, WORLDS); return; } view.innerHTML = `<div class="sh"><h1>Worlds</h1><a class="btn ghost sm" href="#/map">${glyph('map')}World map</a></div><div class="wgrid">${WORLDS.map(([w, n]) => { const l = S.R.boards.filter((b) => b.world === w || b.also?.includes(w)); return `<a class="wcard w${w}" href="#/world/${w}">${strip(w) || `<span class="wstrip none"><span class="wi">${l.slice(0, 12).map((b) => pic(b.icon, 'system')).join('')}</span></span>`}<h2>${w < 8 ? `${w}. ` : ''}${n}</h2><small>${l.length} systems</small></a>`; }).join('')}</div>`; }
function worldPage(w) {
  if (+w === 7) setTimeout(() => $('.sysgrid', view)?.insertAdjacentHTML('afterbegin', `<a class="sys w7" href="#/w7"><span class="slot big">${glyph('target')}</span><span class="sysb"><b>Maps and portals</b><em>Who has opened which W7 map, and when the next one opens</em></span></a>`));
  const l = S.R.boards.filter((b) => b.world === +w || b.also?.includes(+w)).sort((a, b) => (a.done - b.done) || (a.stage ?? 4) - (b.stage ?? 4) || b.todo - a.todo);
  view.innerHTML = `<header class="wh w${w}">${painted() ? '' : strip(+w)}<div class="whr"><h1>${w < 8 ? `${w}. ` : ''}${esc(wname(w))}</h1>${w < 8 ? `<a class="btn ghost sm" href="#/map/${w}">${glyph('map')}See the map</a>` : ''}</div></header><div class="sysgrid">${l.map(tileFor).join('') || '<p class="empty">Nothing here yet.</p>'}</div>`;
}
const stepItem = (p, st) => { const done = !!S.R.brief.hiding[st.id]?.tick; return quest({ id: st.id, title: st.do, why: st.detail, minutes: st.minutes, kind: st.when, system: p.name, items: st.items || [], steps: [] }, { done, plain: true }); };
const PART = {}, DUTY = {}, slim = matchMedia('(max-width: 860px)');
const iconOf = (v) => { for (const t of v.items || v.cells || []) { const i = t?.icon || t?.items?.[0]?.icon || (t?.i != null && S.R.characters[t.i] ? `ClassIcons${S.R.characters[t.i].ci}` : ''); if (i) return i; } for (const r of v.rows || []) for (const c of r) if (c?.icon) return c.icon; return ''; };
// a window with a menu of its parts on the left and the open part on the right; `key` remembers what was open
function win(name, parts, key) {
  if (!parts.length) return ''; const cur = parts.find((q) => q.key === PART[key]) || parts[0];
  return `<div class="gwin" data-win="${esc(key)}"><div class="gmenu" role="tablist" aria-label="Parts of ${esc(name)}">${parts.map((q) => `<button role="tab" id="t-${q.key}" data-part="${q.key}" aria-selected="${q === cur}" aria-controls="pane-${q.key}">${pic(q.icon, 'system').replace(' loading="lazy"', '')}<span>${esc(q.title)}</span>${q.mark ? '<i aria-label="Ready">!</i>' : ''}</button>`).join('')}</div><div class="gpane">${parts.map((q) => `<div class="pane" role="tabpanel" id="pane-${q.key}" aria-labelledby="t-${q.key}" ${q === cur ? '' : 'hidden'}>${/^<section class="blk/.test(q.html) ? q.html : `<section class="blk"><h3>${esc(q.title)}</h3>${q.html}</section>`}</div>`).join('')}</div></div>`;
}
// pages without parts of their own: what follows the title goes on one sheet of wood
const BARE = '.reach, .chars, .shelves, .toolrows, .flow';
function sheet() {
  if (!document.body.classList.contains('wood') || $('.sheet, .gwin', view)) return;
  const kids = [...view.children], at = kids.findIndex((e) => e.matches('h1') || $('h1', e)); if (at < 0) return;
  let from = at + 1; if (!$('.peers', kids[at])) while (kids[from]?.matches('p:not(.srcs)') && !$('button, input', kids[from])) from++;
  const rest = kids.slice(from); if (!rest.length) return;
  const was = document.activeElement, box = document.createElement('div'); box.className = `board sheet ${rest.some((e) => e.matches(BARE)) ? 'bare' : ''}`;
  rest[0].before(box); box.append(...rest); if (was !== document.activeElement && box.contains(was)) was.focus({ preventScroll: true });
}
new MutationObserver(sheet).observe(view, { childList: true }); // the library and the calculators draw when their data is in
// one thing to do in this system, with the rest a press away
const duty = (st, i, nth, n) => { const it = st.items || []; return `<article class="quest duty" data-id="${esc(st.id)}" data-title="${esc(st.do)}" data-kind="${esc(st.when || '')}" data-minutes="${st.minutes || 0}" data-system="${esc(st.system || '')}" ${i === nth ? '' : 'hidden'}><i class="bang" aria-hidden="true">!</i><div><h2>${esc(st.do)}</h2>${st.detail ? `<p>${rich(st.detail)}</p>` : ''}${it.length ? `<details class="fold" data-id="d-${esc(st.id)}"><summary>Where to get it</summary>${it.map(whoWhere).join('')}</details>` : ''}</div><footer><button class="chunk" data-tick>Done</button>${n > 1 ? '<button class="chunk dim" data-duty>Next</button>' : ''}</footer></article>`; };
// on a phone the open part sits right under its own button, on a wide screen beside the menu
function settle() { const w = $('.gwin', view); if (!w) return; $$('.pane', w).forEach((p) => { if (slim.matches) $(`[data-part="${p.id.slice(5)}"]`, w).after(p); else $('.gpane', w).append(p); }); }
slim.addEventListener('change', settle);
document.addEventListener('click', (e) => {
  const id = view.dataset.b, t = e.target.closest?.('[data-part]'), d = e.target.closest?.('[data-duty]');
  if (d) { const l = $$('.duty', view), i = (l.findIndex((x) => !x.hidden) + 1) % l.length; l.forEach((x, k) => (x.hidden = k !== i)); DUTY[id] = i; $('[data-duty]', l[i])?.focus({ preventScroll: true }); return; }
  if (!t) return; const w = t.closest('.gwin'), shut = slim.matches && t.getAttribute('aria-selected') === 'true';
  $$('[data-part]', w).forEach((b) => b.setAttribute('aria-selected', b === t && !shut)); $$('.pane', w).forEach((p) => (p.hidden = shut || p.id !== `pane-${t.dataset.part}`)); PART[w.dataset.win] = t.dataset.part;
  const y = (slim.matches ? t : w).getBoundingClientRect().top; if (slim.matches || y < 60) scrollBy({ top: y - 66 });
});
document.addEventListener('keydown', (e) => { const t = e.target.closest?.('.gmenu [data-part]'); if (!t || !/^Arrow(Up|Down)$/.test(e.key)) return; e.preventDefault(); const l = $$('[data-part]', t.closest('.gmenu')), n = l[(l.indexOf(t) + (e.key === 'ArrowDown' ? 1 : -1) + l.length) % l.length]; n.focus(); if (!slim.matches) n.click(); });
async function boardPage(id) {
  const token = (boardPage.t = {}), old = view.dataset.b === id;
  if (!old) view.innerHTML = `${id === 'weekly-battle' ? '<h1>Weekly battle</h1><p>Trying thousands of orders for your team. This takes a few seconds.</p>' : ''}<div class="load"><i></i><i></i><i></i></div>`;
  let b; try { b = await api('/api/board?id=' + encodeURIComponent(id)); } catch (e) { if (boardPage.t === token) view.innerHTML = `<h1>Not available</h1><p>${esc(e.message)}</p>`; return; }
  if (boardPage.t !== token) return;
  const R = S.R, l = b.next, l0 = R.ladders.find((v) => v.id === b.ladder), peers = R.boards.filter((v) => v.world === b.world), at = peers.findIndex((v) => v.id === b.id);
  const mist = b.play.flatMap((p) => p.mistakes), duties = b.play.flatMap((p) => p.steps.map((st) => ({ ...st, system: p.name }))).filter((st) => !R.brief.hiding[st.id]?.tick);
  // the page is one game window: a menu of its parts on the left, the open part on the right
  const parts = [], loose = [], add = (key, title, icon, html, mark) => html && parts.push({ key, title, icon, html, mark });
  if (l && !l.done && l.missing.length) add('rung', 'Next rung', b.icon, `<div class="bars">${l.missing.map((m) => `<div class="barrow s-next"><span class="bl">${esc(m.label)}</span><span class="bn"><b>${fmt(m.cur)}</b> / ${fmt(m.goal)}</span>${bar(m.cur, m.goal)}</div>`).join('')}</div>`);
  b.blocks.forEach((v, i) => { const h = block(v, i); if (!h) return; if (!v.title && v.type === 'stats' || (!v.title && v.type === 'tips')) loose.push(h); else add(`p${i}`, v.title || 'Details', iconOf(v) || h.match(/icons\/([^"?]+)\.png/)?.[1] || b.icon, h, (v.items || v.cells || []).some((t) => t?.state === 'ready')); });
  if (b.how.length) add('how', 'How it works', b.how.find((h) => h.icon)?.icon || b.icon, `<div class="how">${b.how.map((h, i) => `<article><span class="num">${h.icon ? pic(h.icon, 'system') : i + 1}</span><div><b>${esc(h.title)}</b><p>${rich(h.text)}</p></div></article>`).join('')}</div>`);
  if (mist.length) add('avoid', 'Avoid', '', `<div class="tips">${mist.map((m) => `<div class="tip warn">${glyph('bolt')}<p>${rich(m)}</p></div>`).join('')}</div>`);
  const nth = duties.length ? (DUTY[id] || 0) % duties.length : 0;
  view.dataset.b = id;
  view.innerHTML = `<div class="board w${b.world}"><header class="bh"><a class="back" href="#/world/${b.world}">${glyph('arrow', 'flip')}${esc(wname(b.world))}</a><div class="bht"><span class="prop">${pic(b.icon, 'system')}</span><div><h1>${esc(b.name)}</h1><p>${esc(b.tagline)}</p>${b.headline ? `<p class="bhn"><b>${esc(b.headline)}</b>${b.sub ? `<small>${esc(b.sub)}</small>` : ''}</p>` : ''}</div></div>
    ${l0 ? `<div class="bhl"><span><b>${esc(R.stages[l0.stage])}</b> rung ${l0.tier} of ${l0.tiers}</span>${stageTrack(l0.stage, R.stages, l0.was)}</div>` : b.goal ? `<div class="bhl">${bar(b.cur, b.goal)}</div>` : ''}</header>
  <nav class="peers" aria-label="Systems in this world">${peers.map((v) => `<a href="#/board/${encodeURIComponent(v.id)}" ${v.id === id ? 'aria-current="page"' : ''} aria-label="${esc(v.name)}" data-tip="${esc(v.name)}">${pic(v.icon, 'system').replace(' loading="lazy"', '')}${v.todo && v.id !== id ? '<i aria-hidden="true">!</i>' : ''}</a>`).join('')}</nav>
  ${duties.map((st, i) => duty(st, i, nth, duties.length)).join('')}
  ${loose.join('')}
  ${win(b.name, parts, id)}
  ${b.sources.length ? `<p class="srcs">Guides used: ${b.sources.filter((u) => /^https:\/\//.test(u)).map((u) => `<a href="${esc(u)}" target="_blank" rel="noreferrer">${esc(new URL(u).hostname.replace('www.', ''))}</a>`).join(', ')}</p>` : ''}
  <div class="pn">${peers[at - 1] ? `<a class="chunk dim" href="#/board/${encodeURIComponent(peers[at - 1].id)}">${esc(peers[at - 1].name)}</a>` : '<span></span>'}${peers[at + 1] ? `<a class="chunk dim" href="#/board/${encodeURIComponent(peers[at + 1].id)}">${esc(peers[at + 1].name)}</a>` : ''}</div></div>`;
  settle();
  tidy();
  $('.peers [aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'center' });
  restore();
}

/* ---------------- characters ---------------- */
// a new save leads to the names first when it came without them and nobody has said yet who is who
const landing = () => (S.R.who && !S.R.who.set ? '#/names' : greets() ? '#/back' : '#/');
// who is who, for a copied save that came without the names
function namesPage() {
  const w = S.R.who, C = S.R.characters;
  if (!w) { view.innerHTML = '<h1>Character names</h1><p>Your save already has them.</p>'; return; }
  const guessed = w.names.some(Boolean) && !w.set, field = (c) => { const v = w.names[c.i] || ''; return w.found.length ? `<select data-n="${c.i}" aria-label="Name of your ${esc(c.cls)}, level ${c.level}"><option value="">No name</option>${[...new Set([...w.found, ...(v ? [v] : [])])].map((n) => `<option ${n === v ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select>` : `<input data-n="${c.i}" value="${esc(v)}" maxlength="30" autocomplete="off" spellcheck="false" placeholder="Name" aria-label="Name of your ${esc(c.cls)}, level ${c.level}">`; };
  view.innerHTML = `<h1>Who is who?</h1><p>${w.found.length ? `The save you copied has no name list, but your Construction cogs carry the names. ${guessed ? 'This is our best guess from their levels. Characters with nearly the same Construction level can be swapped, so check it once.' : 'Pick the right one for each.'}` : 'The save you copied has no names in it. Type them in once.'} Later saves keep them.</p>
    <form class="whois"><ul>${C.map((c) => `<li>${portrait(c.i)}<span><b>${esc(c.cls)}</b><small>Level ${c.level}, ${esc(c.map)}</small></span>${field(c)}</li>`).join('')}</ul><p class="acts"><button class="chunk">Save names</button></p></form>`;
  const f = $('.whois', view), all = $$('[data-n]', f); let was = all.map((e) => e.value);
  // a name belongs to one character: picking it here hands the old one over
  f.onchange = (e) => { const k = all.indexOf(e.target); if (e.target.tagName === 'SELECT' && e.target.value) { const o = all.findIndex((v, n) => n !== k && v.value === e.target.value); if (o >= 0) all[o].value = was[k]; } was = all.map((v) => v.value); };
  f.onsubmit = async (e) => { e.preventDefault(); const names = []; for (const v of all) names[+v.dataset.n] = v.value.trim(); if (!names.some(Boolean)) { toast('Pick at least one name.'); return; } if (await saveUser({ names })) { S.lex = null; S.lexRe = null; await load(); toast('Names saved.'); location.hash = '#/'; } };
}
function characters() {
  const R = S.R, best = {}; R.characters.forEach((c) => c.skills.forEach((k) => (best[k.n] = Math.max(best[k.n] || 0, k.lv))));
  view.innerHTML = `<h1>Characters</h1>${R.who ? `<p><a class="lnk" href="#/names">${R.who.set ? 'Change names' : 'Add names'}</a></p>` : ''}<div class="chars">${R.characters.map((c) => { const weak = c.skills.filter((k) => best[k.n] >= 20 && k.lv < best[k.n] * 0.35).sort((a, b) => a.lv / best[a.n] - b.lv / best[b.n]).slice(0, 3); return `<article class="hero-c"><header>${portrait(c.i)}<div><b>${esc(c.name)}</b><small>${esc(c.cls)}</small></div><span class="lvl">${c.level}${c.gained ? `<em>+${c.gained}</em>` : ''}</span></header>
  <div class="afk"><button class="chip" data-e="map:${c.mapId}">${glyph('pin')}<span>${esc(c.map)}</span></button><span class="${c.away > 20 ? 'flat' : ''}">${glyph('clock')}${c.away < 1 ? 'just claimed' : Math.round(c.away) + 'h away'}</span></div><p class="tgt">${c.target ? rich(c.target) : '<span class="flat">No AFK target</span>'}</p>
  <div class="foods">${c.foods.length ? c.foods.map(([n, q, raw]) => `<button class="slotbtn" data-e="item:${esc(raw)}" data-tip="${esc(`${n} ${fmt(q)}`)}">${slot({ icon: raw, kind: 'item', qty: q })}</button>`).join('') : '<small>No food</small>'}</div>
  ${c.prayers.length ? `<p class="small">${esc(c.prayers.join(', '))}</p>` : ''}${weak.length ? `<p class="weak">${weak.map((k) => `<span>${pic('ClassIcons' + (42 + c.skills.indexOf(k)), 'system')}${esc(k.n)} ${k.lv}<i>/${best[k.n]}</i></span>`).join('')}</p>` : ''}
  <details data-id="char-${c.i}"><summary>Skills</summary><div class="sk">${c.skills.map((k, i) => `<div data-tip="${esc(k.n)}">${pic('ClassIcons' + (42 + i), 'system')}<b>${k.lv}</b>${k.d ? `<em>+${k.d}</em>` : ''}${bar(k.lv, best[k.n] || 1)}</div>`).join('')}</div></details></article>`; }).join('')}</div>`;
}

/* ---------------- search: pages and things ---------------- */
let BQ = '', BQ_AT = null;
function bag() {
  const g = S.R.slab;
  view.innerHTML = `<h1>Search</h1><p class="lead">Any page, upgrade, item, monster or map.</p><label class="bigsearch">${glyph('search')}<input type="search" id="bq" placeholder="Equinox, weekly ballot, Golden Ribs" aria-label="Search everything" value="${esc(BQ)}" autocomplete="off"></label><div id="br" class="results"></div>
  <div class="sh"><h2>Near a greenstack</h2><span class="pill">10M in storage</span></div><div class="tiles sz-m">${g.nearGreen.slice(0, 40).map(([n, q, raw]) => `<button class="tile s-open" data-e="item:${esc(raw)}"><span class="slot">${pic(raw)}</span>${bar(q, 1e7)}<b class="tn">${esc(n)}</b><small>${fmt(q)}</small></button>`).join('')}</div>`;
  // pages first, then things; pages that only show the word come in as they get built
  const page = (r) => `<a class="res" href="${esc(r.page)}"><span class="slot">${pic(r.icon, 'system')}</span><span><b>${esc(r.name)}</b><small>${esc(r.kind)}</small></span></a>`;
  const run = async () => {
    const q = BQ.trim(), low = q.toLowerCase(); if (!$('#br')) return; if (q.length < 2) { $('#br').innerHTML = ''; return; }
    const l = await api('/api/search?q=' + encodeURIComponent(q)).catch(() => []); if (q !== BQ.trim() || !$('#br')) return;
    const word = (t) => (' ' + t.toLowerCase()).includes(' ' + low), own = S.R.empty ? [] : [...morePages().map(([h, g, n, d]) => ({ page: '#/' + h, name: n, kind: d, icon: g })), ...toolPages(), ...raisePages()].filter((r) => word(r.name));
    const seen = new Set(), pages = [...own, ...l.filter((r) => r.page)].filter((r) => !seen.has(r.page) && seen.add(r.page)), things = l.filter((r) => !r.page);
    const sec = (h, l) => (l.length ? `<h2>${h}</h2>${l.join('')}` : ''), late = things.some((r) => r.name.toLowerCase().startsWith(low)), shown = pages.filter((r) => !(late && r.inside)).map(page);
    $('#br').innerHTML = sec('Pages', shown) + sec('Items, monsters and places', things.map((r) => `<button class="res" data-e="${esc(r.id)}">${slot(r)}<span><b>${esc(r.name)}</b><small>${esc(r.kind)}</small></span></button>`)) + (late ? sec('Also on these pages', pages.filter((r) => r.inside).map(page)) : '')
      + (pages.length || things.length ? '' : '<p class="empty">Nothing by that name.</p>') + `<p class="more"><a class="lnk" href="#/wiki" data-wiki>Look for it in the wiki too</a></p>`;
    fillIn();
  };
  const fillIn = async () => { if (BQ_AT === S.R.key || S.R.empty) return; BQ_AT = S.R.key; for (let i = 0, n = 1; i < n; i++) { n = (await api('/api/round?part=' + i).catch(() => ({}))).parts || 0; if (!$('#br')) { BQ_AT = null; return; } if (i % 3 === 2 || i === n - 1) run(); } };
  view.onclick = (e) => { if (e.target.closest('[data-wiki]')) askWiki(BQ.trim()); };
  let t; view.oninput = (e) => { if (e.target.id === 'bq') { BQ = e.target.value; clearTimeout(t); t = setTimeout(run, 120); } };
  run();
}

/* ---------------- progress ---------------- */
function lineChart(h) {
  const n = S.R.tome.next; if (h.length < 2) return '<p class="empty">Your score curve appears after the second save.</p>';
  const W = Math.max(280, Math.min(900, view.clientWidth - 2 * parseFloat(getComputedStyle(view).paddingLeft) - (slim.matches ? 30 : 370))), H = 220, L = 42, B = 24, T = 16, Q = 58, xs = h.map((p) => p.time), vals = h.map((p) => p.total), lo = Math.floor(Math.min(...vals) / 5000) * 5000, hi = Math.ceil(Math.max(...vals, n?.score || 0) / 5000) * 5000;
  const X = (t) => L + ((t - xs[0]) / (xs.at(-1) - xs[0] || 1)) * (W - L - Q), Y = (v) => T + (1 - (v - lo) / (hi - lo || 1)) * (H - T - B), ticks = []; for (let v = lo; v <= hi; v += Math.max(5000, Math.round((hi - lo) / 20000) * 5000)) ticks.push(v);
  return `<svg class="line" viewBox="0 0 ${W} ${H}" role="img" aria-label="Tome score over time">${ticks.map((v) => `<line x1="${L}" x2="${W - Q}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${L - 8}" y="${Y(v) + 4}" text-anchor="end">${v / 1000}K</text>`).join('')}${n ? `<line class="goal" x1="${L}" x2="${W - Q}" y1="${Y(n.score)}" y2="${Y(n.score)}"/><text x="${W - Q + 6}" y="${Y(n.score) + 4}">Top ${n.label}</text>` : ''}<path d="M${h.map((p) => `${X(p.time)},${Y(p.total)}`).join('L')}"/>${h.map((p) => `<circle cx="${X(p.time)}" cy="${Y(p.total)}" r="4.5"/><circle class="hit" cx="${X(p.time)}" cy="${Y(p.total)}" r="14" data-tip="${day(p.time)}: ${p.total.toLocaleString('en-US')}"/>`).join('')}<text x="${L}" y="${H - 5}">${day(xs[0])}</text><text x="${W - Q}" y="${H - 5}" text-anchor="end">${day(xs.at(-1))}</text></svg>`;
}
function progress() {
  const R = S.R, b = R.brief, c = b.changes, t = R.tome, top = t.tops[0] * 1.04, parts = [], add = (key, title, icon, html) => html && parts.push({ key, title, icon, html });
  add('score', 'Your score', 'Quest84', `<div class="verdict">${b.verdict.map((v) => `<p>${esc(v)}</p>`).join('')}</div>${lineChart(R.history)}`);
  if (c) add('since', `Since ${day(c.since)}`, 'Trophy6', `<p class="bigp">${c.points >= 0 ? '+' : ''}${c.points.toLocaleString('en-US')} <small>Tome points</small></p><h4>Biggest gains</h4><div class="bars">${c.rows.map((r) => `<div class="barrow"><span class="bl">${esc(r.name)}</span><span class="bn good">+${r.d}</span>${bar(r.d, c.rows[0].d, 'good')}</div>`).join('')}</div><h4>Moved up</h4><ul class="plain">${c.ladders.map((l) => `<li>${esc(l.name)} <small>rung ${l.from} to ${l.to}${l.stage ? `, now ${esc(l.stage)}` : ''}</small></li>`).join('') || '<li>Nothing yet</li>'}</ul>`);
  if (b.points.length) add('points', 'Closest Tome points', 'TalentBook1', `<p class="note">Rows that pay 25 points soonest at your current speed.</p><div class="stats">${b.points.map((r) => `<div class="stat"><span><b>${r.days < 1 ? 'under a day' : `${Math.round(r.days)} day${Math.round(r.days) === 1 ? '' : 's'}`}</b><em>${esc(r.name)}</em><small>${fmt(r.q)} to ${fmt(r.need)}</small></span></div>`).join('')}</div>`);
  if (b.focus.length) add('focus', 'Focus', 'Quest69', `<div class="focs">${b.focus.map((f) => { const bd = R.boards.find((v) => v.ladder === f.id), avg = f.goals.reduce((a, v) => a + pct(v.cur, v.goal), 0) / (f.goals.length || 1); return `<article class="foc w${bd?.world || 9}"><a href="#/board/${encodeURIComponent(bd?.id || f.id)}" class="foch"><span class="slot big">${pic(bd?.icon || '', 'system')}</span><span><b>${esc(f.name)}</b><small>rung ${f.tier} of ${f.tiers}</small>${bar(avg, 100)}</span></a><button class="link" data-skip="focus:${f.id}" data-name="${esc(f.name)}">Set aside</button></article>`; }).join('')}</div>`);
  add('all', 'Every system', 'SmithingHammerChisel', `<div class="sysgrid">${R.boards.filter((v) => v.stage != null).sort((a, d) => a.stage - d.stage).map(tileFor).join('')}</div>`);
  if (b.wins.length) add('wins', 'Wins', 'Trophy2', `<ul class="plain">${b.wins.map((w) => `<li>${esc(w.text)} <small>${day(w.time)}</small></li>`).join('')}</ul>`);
  view.innerHTML = `<div class="board"><header class="bh"><div class="bht"><span class="prop">${pic('Quest84', 'system')}</span><div><h1>Progress</h1><p class="bhn"><b>${t.total.toLocaleString('en-US')}</b><small>Tome points</small></p></div></div></header>
  <div class="ruler"><span class="fill" style="width:${pct(t.total, top)}%"></span>${[[0, '0.1%'], [4, '10%'], [5, '25%'], [6, '50%']].filter(([i]) => t.tops[i]).map(([i, l]) => `<i style="left:${pct(t.tops[i], top)}%"><em><span>Top </span>${l}</em></i>`).join('')}<b style="left:clamp(3em, ${pct(t.total, top)}%, calc(100% - 3em))">You ${fmt(t.total)}</b></div>
  ${win('Progress', parts, 'progress')}</div>`;
  settle();
}

/* ---------------- all findings, tome, saves ---------------- */
function actions() {
  const G = [['now', 'Quick'], ['week', 'This week'], ['project', 'Long projects']];
  view.innerHTML = `<h1>All findings</h1><p class="lead">Every rule that fired on your save of ${day(S.R.time)}.</p>` + G.map(([k, n]) => { const l = S.R.actions.filter((a) => a.kind === k).sort((a, b) => (isDone(a) || isSkipped(a)) - (isDone(b) || isSkipped(b)) || b.score - a.score); return l.length ? `<div class="sh"><h2>${n}</h2></div><div class="quests two">${l.map((a) => quest(a, { done: isDone(a), aside: isSkipped(a) })).join('')}</div>` : ''; }).join('');
}
let TS = { key: 'left', dir: -1, q: '', f: 'all' };
function tomePage() {
  const R = S.R, rows = R.tome.rows.map((r) => ({ ...r, dp: r.prevPts == null ? null : r.points - r.prevPts, stalled: r.prevQ != null && r.prevQ === r.q }));
  view.innerHTML = `<h1>Tome</h1><p class="lead">${R.tome.total.toLocaleString('en-US')} of ${R.tome.max.toLocaleString('en-US')} points.</p><div class="tools"><input type="search" placeholder="Filter rows" aria-label="Filter rows" value="${esc(TS.q)}"><select aria-label="Show"><option value="all">All rows</option><option value="stalled">Not moving</option><option value="locked">Locked</option></select></div><div class="scroll"><table><thead><tr></tr></thead><tbody></tbody></table></div>`;
  $('select', view).value = TS.f;
  const H = [['name', 'Metric', ''], ['q', 'Yours', 'r'], ['points', 'Points', 'r'], ['frac', 'Filled', ''], ['left', 'Left', 'r'], ['dp', 'Gained', 'r'], ['plus25', 'For +25', 'r']];
  const draw = () => {
    $('thead tr', view).innerHTML = H.map(([k, n, c]) => `<th class="${c}" aria-sort="${TS.key === k ? (TS.dir < 0 ? 'descending' : 'ascending') : 'none'}"><button data-k="${k}">${n}${TS.key === k ? (TS.dir < 0 ? ' ↓' : ' ↑') : ''}</button></th>`).join('');
    const l = rows.filter((r) => r.name.toLowerCase().includes(TS.q.toLowerCase()) && (TS.f === 'all' || (TS.f === 'locked' ? r.locked : r.stalled && !r.locked && r.left > 0)));
    l.sort((a, b) => (TS.key === 'name' ? a.name.localeCompare(b.name) : (a[TS.key] ?? -1) - (b[TS.key] ?? -1)) * TS.dir);
    $('tbody', view).innerHTML = l.map((r) => `<tr><td>${esc(r.name)}${r.locked ? ` <small>locked until account LV ${fmt(r.req)}</small>` : ''}</td><td class="r">${fmt(r.q)}</td><td class="r">${r.points} / ${r.max}</td><td>${bar(r.frac, 1)}</td><td class="r">${r.left}</td><td class="r">${r.dp == null ? '' : r.stalled && r.left > 0 ? '<span class="flat">still</span>' : r.dp > 0 ? `<span class="good">+${r.dp}</span>` : '0'}</td><td class="r">${r.plus25 ? fmt(r.plus25) : ''}</td></tr>`).join('') || '<tr><td colspan="7">No rows match.</td></tr>';
  };
  draw();
  view.oninput = (e) => { if (e.target.type === 'search') { TS.q = e.target.value; draw(); } };
  view.onchange = (e) => { if (e.target.matches('select')) { TS.f = e.target.value; draw(); } };
  view.onclick = (e) => { const k = e.target.dataset?.k; if (k) { TS = { ...TS, key: k, dir: TS.key === k ? -TS.dir : k === 'name' ? 1 : -1 }; draw(); } };
}
const DROP = `<div class="drop"><textarea aria-label="Save JSON" placeholder="${WEB ? 'Paste your save here' : 'Paste the whole JSON, or drop a .json file here'}"></textarea><p class="acts"><button class="chunk" data-a="paste">Add this save</button> <button class="chunk dim" data-a="file">Choose file</button><input type="file" accept=".json,.txt" hidden></p></div>`;
const storedRows = (R) => { const l = [...(R.history || [])].reverse().slice(0, 30); return l.length ? `<table><thead><tr><th>Saved</th><th class="r">Tome points</th><th class="r">Gained</th></tr></thead><tbody>${l.map((h, i) => `<tr><td>${day(h.time)}</td><td class="r">${h.total.toLocaleString('en-US')}</td><td class="r good">${l[i + 1] && h.total > l[i + 1].total ? `+${(h.total - l[i + 1].total).toLocaleString('en-US')}` : ''}</td></tr>`).join('')}</tbody></table>` : '<p class="empty">None yet.</p>'; };
function saves() {
  if (WEB) return webSaves();
  const R = S.R;
  const parts = [{ key: 'live', title: 'Live from the game', icon: 'InvStorage1', html: `<p class="note">Reads your cloud save every five minutes while IdleOn runs, read only. Start the game from here: that opens a connection on this PC which other programs on it could also use while the game runs.</p><p><label class="sw"><input type="checkbox" id="auto" ${S.SY.auto ? 'checked' : ''}> Auto-sync</label></p><p class="acts"><button class="chunk" data-a="play">Play IdleOn</button> <button class="chunk dim" data-a="live">Sync now</button> <button class="chunk dim" data-a="quit">Stop the tracker</button></p>` },
    { key: 'paste', title: 'Paste a save', icon: 'Quest1', html: `<p class="note">Raw JSON from IdleonToolbox or Idleon Efficiency. It stays on this PC.</p>${DROP}` },
    { key: 'stored', title: 'Stored saves', icon: 'Quest84', html: `${storedRows(R)}${(R.bad || []).map((b) => `<p class="flat small">${esc(b.id)} could not be read: ${esc(b.error)}</p>`).join('')}` }];
  view.innerHTML = `<div class="board"><header class="bh"><div class="bht"><span class="prop">${pic('InvStorage1', 'system')}</span><div><h1>Saves and sync</h1><p class="bhn"><b>${(R.history || []).length} saves</b><small>newest ${day(R.time)}</small></p></div></div></header>${win('Saves', parts, 'saves')}</div>`; settle();
  const go = async (fn, b) => { if (b) b.disabled = true; try { const r = await fn(); toast(r.changed === false ? 'That save was already stored.' : `Saved. ${r.characters.length} characters, ${day(r.time)}.`); await load(); location.hash = landing(); } catch (e) { toast(e.message); } finally { if (b) b.disabled = false; } };
  const post = (text) => api('/api/import', { method: 'POST', body: text });
  view.onclick = (e) => { const a = e.target.dataset?.a; if (a === 'paste') { const v = $('textarea', view).value.trim(); const no = notSave(v); no ? toast(v ? no : 'Paste your save first.') : go(() => post(v), e.target); } if (a === 'live') go(() => api('/api/live', { method: 'POST' }), e.target); if (a === 'play') play(e.target); if (a === 'quit') api('/api/quit', { method: 'POST' }).then(() => { view.innerHTML = '<h1>Stopped</h1><p>Open the tracker again with Open Tracker.cmd. This window reconnects by itself.</p>'; }, (x) => toast(x.message)); if (a === 'file') $('input[type=file]', view).click(); };
  view.onchange = async (e) => { if (e.target.id === 'auto') { const c = e.target; if (!(await saveUser({ auto: c.checked }))) c.checked = !c.checked; return; } if (e.target.type === 'file' && e.target.files[0]) { const t = await e.target.files[0].text(); e.target.value = ''; go(() => post(t)); } };
  const d = $('.drop', view);
  d.ondragover = (e) => { e.preventDefault(); d.classList.add('over'); }; d.ondragleave = () => d.classList.remove('over');
  d.ondrop = async (e) => { e.preventDefault(); d.classList.remove('over'); const f = e.dataTransfer.files[0]; if (f) { const t = await f.text(); go(() => post(t)); } };
}

/* ---------------- web version: getting a save in, keeping it private ---------------- */
const out = (url, name) => `<a href="${url}" target="_blank" rel="noreferrer">${name}</a>`;
const HOWTO = `<ol class="steps"><li>Open ${out('https://idleontoolbox.com', 'Idleon Toolbox')} and sign in. Press the account button at the top right there, then <em>Copy raw data</em>.</li><li>Come back here and press <b>Paste save</b>.</li></ol><p class="alt">Using ${out('https://www.idleonefficiency.com', 'Idleon Efficiency')}? Open <em>Raw Data</em>, then <em>Copy Raw JSON</em>.</p><p class="alt">Playing through Steam? Sign in with Steam there. Press nothing on the page it opens: copy the address of that page and paste it into Toolbox.</p>`;
// First visit: get a save there, bring it here. In that order, because nobody arrives with one copied.
// Phones get a box instead of a button: most of them do not let a button read what was copied.
const TOUCH = matchMedia('(pointer: coarse)').matches, INAPP = WEB && inApp(navigator.userAgent), MENU = `<span class="tbkey" role="img" aria-label="account button">${glyph('person')}</span>`;
// A phone's clipboard holds about a megabyte and a grown save can be longer. This way never touches the clipboard.
const byName = (name = '') => `<p>Open <a class="lnk" href="https://www.idleonefficiency.com/profile/upload" target="_blank" rel="noreferrer">Idleon Efficiency</a> and sign in. In the account menu choose <em>Public Profile</em>, then press <em>Upload</em>.</p><p>Come back and type the name of your first character.</p><form class="named"><input name="who" aria-label="Name of your first character" placeholder="First character" value="${esc(name)}" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="80"><button class="chunk">Get my save</button></form><p class="small">Anybody can look up a public profile. Efficiency leaves out how many gems you bought. You can upload again every 4 hours.</p>`;
const START = `${INAPP ? `<div class="warnbox"><p>You are in the small browser of another app. Copying a save often fails here. Open this page in ${/iPhone|iPad/.test(navigator.userAgent) ? 'Safari' : 'Chrome'} first.</p><button class="chunk" data-a="link">Copy the link</button></div>` : ''}<ol class="gsteps start"><li data-step="1"><i>1</i><div><b>Copy your save</b><p>Sign in there. Then tap ${MENU} at the top right and choose <em>Copy raw data</em>.</p><a class="chunk" href="https://idleontoolbox.com" target="_blank" rel="noreferrer" data-out>Open Idleon Toolbox</a><details class="steam"><summary>I sign in with Google</summary><p>Toolbox shows a code and opens a Google page. Enter the code there. Then go back to the Toolbox tab, not to this one.</p></details><details class="steam"><summary>I play through Steam</summary><p>Choose Steam there. Press nothing on the page it opens. Copy the address of that page and paste it into Toolbox.</p></details></div></li><li data-step="2"><i>2</i><div><b>Come back and paste</b>${TOUCH ? '<p>Hold your finger on this box, then tap <em>Paste</em>. Your save stays in this browser.</p><textarea class="here" rows="3" aria-label="Paste your save here" placeholder="Hold here"></textarea>' : '<p>Your save stays in this browser.</p><button class="chunk" data-a="clip">Paste save</button>'}<details class="steam byname"><summary>${TOUCH ? 'It comes in cut off' : 'My save is too long to copy'}</summary>${WEB ? byName() : ''}</details></div></li></ol>${TOUCH ? '<p class="elsewhere">Copying does not work, or you play on a computer? <button class="lnk" data-a="link">Send this page to your computer</button></p>' : ''}`;
// Coming back from Toolbox, the second step is the only one left. Remembered for the tab, because phones drop pages in the background.
const wentOut = (v) => { try { if (v) sessionStorage.setItem('advisor-out', '1'); return !!sessionStorage.getItem('advisor-out'); } catch { return false; } };
function backAgain() {
  if (!S.R?.empty || !wentOut() || document.hidden) return; const l = $('.start', view); if (!l) return;
  count.step('back', TOUCH); l.classList.add('back'); $('[data-step="2"]', l).scrollIntoView({ block: 'center' });
}
document.addEventListener('visibilitychange', backAgain);
let takePaste = null;
// A save that came in half shows the way that needs no copying. So does an empty clipboard on a phone that was at Toolbox:
// a copy that is too long can fail without a word.
function tooLong(no) {
  const half = /cut off/.test(no); if (!half && !(TOUCH && wentOut() && /^Nothing is copied/.test(no))) return; if (half && S.R?.empty) count.step('cut', TOUCH);
  const d = $('.byname', view); if (d) { d.open = true; d.scrollIntoView({ block: 'center' }); }
}
function webSaves() {
  const R = S.R;
  const parts = [{ key: 'paste', title: R.empty ? 'Paste by hand' : 'Add a save', icon: 'Quest1', html: `${R.empty ? `<p class="note">Did the button not work? Paste into the box, on a phone by holding a finger on it. The save goes in by itself. <a class="link" href="https://www.idleonefficiency.com" target="_blank" rel="noreferrer">Idleon Efficiency</a> works too: open Raw Data, then Copy Raw JSON.</p>` : HOWTO}${DROP}<p class="note">Add a new save whenever you like. Each one is kept, so the app can show what moved.</p>${count.site === 'github' ? `<p class="note">The advisor now lives at <a class="link" href="https://www.astrocom.space/idleon/index.html">astrocom.space</a>. This address keeps working. To move, download a backup under Your data and restore it there.</p>` : ''}` },
    ...(R.empty ? [] : [{ key: 'name', title: 'By character name', icon: 'ClassIcons1', html: `<p class="note">For phones that cannot copy a long save.</p>${byName(S.SY.profile)}` }]),
    { key: 'account', title: 'Your game account', icon: 'DeliveryBox', html: `<div>${cloudBlock()}</div>` },
    ...(R.empty ? [] : [{ key: 'stored', title: 'Stored in this browser', icon: 'Quest84', html: storedRows(R) }]),
    { key: 'data', title: 'Your data', icon: 'InvStorage1', html: `<p class="note">Saves, ticks and settings are kept in this browser's storage on this device only. Clearing site data removes them.</p>${count.counted ? `<label class="tally"><input type="checkbox" data-count ${count.off ? '' : 'checked'}> Count my visits, without anything from my save</label>` : ''}<p class="acts"><button class="chunk dim" data-a="export">Download a backup</button> <button class="chunk dim" data-a="import">Restore a backup</button> <button class="chunk dim danger" data-a="wipe">Delete everything</button><input type="file" accept=".json" hidden data-restore="1"></p>` }];
  view.innerHTML = `<div class="board">${R.empty ? `<section class="hero welcome"><div class="hl"><h1>Paste your IdleOn save to start</h1><p class="lead">See what to do next and where to park everyone. Free, no account.</p>${START}<p class="acts"><a class="chunk dim" href="#/guide">New here? Read the guide</a> <a class="chunk dim" href="#/back">Been away? See what is new</a></p><p class="small"><a class="link" href="#/about">How it works and what we keep</a> <a class="link" href="#/news">What's new</a></p></div></section>` : `<header class="bh"><div class="bht"><span class="prop">${pic('InvStorage1', 'system')}</span><div><h1>Saves</h1><p class="bhn"><b>${(R.history || []).length} saves</b><small>newest ${day(R.time)}</small></p></div></div></header>`}${win('Saves', parts, 'saves')}</div>`; settle(); backAgain();
  const go = async (fn, b) => { if (b) b.disabled = true; try { const r = await fn(); toast(r.changed === false ? 'That save was already stored.' : `Saved. ${r.characters.length} characters, ${day(r.time)}.`); await load(); location.hash = landing(); route(); } catch (e) { toast(e.message); } finally { if (b) b.disabled = false; } };
  const post = (text) => api('api/import', { method: 'POST', body: text });
  view.onclick = async (e) => {
    if (e.target.closest('[data-out]')) { wentOut(true); count.step('out', TOUCH); }
    const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return;
    if (a === 'link') {
      const url = location.origin + location.pathname;
      if (!INAPP && navigator.share) { navigator.share({ title: 'IdleOn Advisor', url }).catch(() => {}); return; }
      try { await navigator.clipboard.writeText(url); toast('Link copied.'); } catch { prompt('Copy this link:', url); }
      return;
    }
    if (a === 'paste') { const v = $('textarea', view).value.trim(); const no = notSave(v); no ? toast(v ? no : 'Paste your save first.') : go(() => post(v), e.target); }
    if (a === 'clip') $('#paste').click();
    if (a === 'file') $('input[type=file]:not([data-restore])', view).click();
    if (a === 'import') $('input[data-restore]', view).click();
    if (a === 'export') { const d = await api('api/export'); const url = URL.createObjectURL(new Blob([JSON.stringify(d)], { type: 'application/json' })); const l = document.createElement('a'); l.href = url; l.download = `idleon-advisor-backup-${new Date().toISOString().slice(0, 10)}.json`; l.click(); setTimeout(() => URL.revokeObjectURL(url), 2000); }
    if (a === 'wipe' && confirm('Delete every save, tick and setting this site keeps in this browser? This cannot be undone.')) { await api('api/wipe', { method: 'POST' }); S.lex = null; S.lexRe = null; await load(); toast('Everything is deleted.'); route(); }
  };
  $$('.named', view).forEach((f) => (f.onsubmit = (e) => {
    e.preventDefault(); const first = S.R.empty; toast('Reading your save from Efficiency.');
    go(async () => { const r = await api('api/profile', { method: 'POST', body: JSON.stringify({ name: f.who.value }) }); if (first) count.step('name', TOUCH); return r; }, $('button', f));
  }));
  view.onchange = async (e) => {
    if (e.target.hasAttribute('data-count')) { count.off = !e.target.checked; return; }
    const f = e.target.files?.[0]; if (!f) return; const t = await f.text(); e.target.value = '';
    if (e.target.hasAttribute('data-restore')) { try { const d = JSON.parse(t); if (d.app !== 'idleon-advisor') throw new Error('not a backup'); for (const s of d.saves || []) await post(s.json); if (d.user) await saveUser(d.user); await load(); toast(`Restored ${(d.saves || []).length} saves.`); route(); } catch (x) { toast('That is not a backup from this app.'); } return; }
    go(() => post(t));
  };
  // a pasted save goes straight in: a phone would struggle to show that much text in the box
  // Some keyboards put the text in without a paste event, so a finished save in the box counts as well.
  takePaste = (box) => {
    const take = (t, e) => { const no = notSave(t); e?.preventDefault(); if (S.R.empty) { count.step(no ? 'wrong' : 'try', TOUCH); if (!no) count.step('hand', TOUCH); } if (no) { toast(no); tooLong(no); return; } box.value = ''; toast('Reading your save.'); go(() => post(t)); };
    box.onpaste = (e) => { const t = e.clipboardData?.getData('text')?.trim(); if (t) take(t, e); };
    box.oninput = () => { const t = box.value.trim(); if (t.length > 2000 && t.endsWith('}') && !notSave(t)) take(t); };
  };
  takePaste($('.drop textarea', view)); if ($('.start .here', view)) takePaste($('.start .here', view)); if (R.empty && INAPP) count.step('inapp', TOUCH);
  const d = $('.drop', view);
  d.ondragover = (e) => { e.preventDefault(); d.classList.add('over'); }; d.ondragleave = () => d.classList.remove('over');
  d.ondrop = async (e) => { e.preventDefault(); d.classList.remove('over'); const f = e.dataTransfer.files[0]; if (f) { const t = await f.text(); go(() => post(t)); } };
}
function about() {
  view.innerHTML = `<h1>How it works</h1><div class="how">${[
    ['Private by design', 'There is no server. The page runs in your browser and keeps your saves in its own storage on this device. If you connect your game account, this device reads your save straight from the game\'s server. If you ask for a save by character name, only that name goes to Idleon Efficiency. Your save never comes to us, and there are no ads.'],
    ...(count.counted ? [['What we count', 'How many people come, which site sent them, which pages they open, how many jobs get ticked, how far a first visit gets (Toolbox opened, came back, pressed Paste, did it work) and your answer if we ask how much time it saved. It runs on GoatCounter, without cookies. Never your save, your names or which job it was. You can switch it off on the Saves page.']] : []),
    ['What it reads', 'The raw save JSON that IdleOn tools export. It reads it the way the community tools do, and never changes anything in your game.'],
    ['What it tells you', 'Where your account is behind, three systems to focus on, one route to follow world by world, and for any item who holds it and where it drops.'],
    ['Where the knowledge comes from', `The routes, the advice and the pages are our own work. The tiers were inspired by <a class="link" href="https://github.com/TwoSpookyBoos/IdleOnAutoReviewBot" target="_blank" rel="noreferrer">IdleOn AutoReview</a> by TwoSpookyBoos and contributors, and many of our target levels start from its tables. Game data comes from the game itself and from <a class="link" href="https://github.com/Morta1/IdleonToolbox" target="_blank" rel="noreferrer">IdleonToolbox</a> by Morta1 (GPL-3.0). The community wiki and guides fill in the rest, and each page lists the guides it used.`],
    ['Not official', 'A fan-made tool, not made or endorsed by Lavaflame2. Numbers can lag behind a game update.'],
  ].map(([h, t], i) => `<article><span class="num">${i + 1}</span><div><b>${h}</b><p>${t}</p></div></article>`).join('')}</div><p class="srcs">${globalThis.ADVISOR_REPO ? `Source code and licence: <a href="${esc(globalThis.ADVISOR_REPO)}" target="_blank" rel="noreferrer">${esc(globalThis.ADVISOR_REPO.replace(/^https:\/\//, ''))}</a>. ` : ''}Third-party notices: <a href="THIRD-PARTY.md" target="_blank">THIRD-PARTY.md</a>.</p>`;
}

/* ---------------- drawer ---------------- */
const back = [];
let opener = null;
async function drawer(id, push = true) {
  const el = $('#drawer');
  if (id.startsWith('char:')) { closeDrawer(); location.hash = '#/characters'; return; }
  const tok = (drawer.tok = {}); // the last click wins, and a close cancels a reply still on its way
  let e; try { e = await api('/api/entity?id=' + encodeURIComponent(id)); } catch (x) { if (drawer.tok === tok) toast(x.message); return; }
  if (drawer.tok !== tok) return;
  if (el.hidden) opener = document.activeElement;
  if (push && drawer.id && drawer.id !== id && !el.hidden) back.push(drawer.id);
  drawer.id = id;
  const list = (t, l, f) => (l?.length ? `<section><h4>${t} <small>${l.length}</small></h4>${l.map(f).join('')}</section>` : '');
  const R = (r, x = '') => `<button class="res" data-e="${esc(r.id)}">${slot({ ...r, qty: undefined })}<span><b>${esc(r.name)}</b>${x ? `<small>${x}</small>` : ''}</span></button>`;
  let body = '';
  const g0 = S.U.goals?.[id.slice(5)];
  if (e.kind === 'item') body = `<div class="dtot"><b>${fmt(e.total)}</b><span>owned</span></div><form class="setgoal" data-raw="${esc(id.slice(5))}"><label>Goal <input type="number" min="1" step="any" value="${g0 || ''}" placeholder="e.g. 100000" aria-label="Goal amount"></label><button class="btn sm">${g0 ? 'Update goal' : 'Set goal'}</button>${g0 ? '<button type="button" class="link" data-off="1">remove</button>' : ''}</form>${list('Who has it', e.holders, (h) => `<div class="hrow">${h.i < 0 ? `<span class="slot">${glyph('bag')}</span>` : face(h.i)}<span><b>${esc(h.who)}</b><small>${esc(h.where)}</small></span><b class="r">${fmt(h.qty)}</b></div>`) || '<section><h4>Who has it</h4><p class="empty">Nobody yet.</p></section>'}${list('Where to get it', e.sources, (s) => `<div class="srow">${sourceLine(s)}</div>`) || '<section><h4>Where to get it</h4><p class="empty">No source in the game data. It may come from an event or a quest chain.</p></section>'}${list('Used for', e.uses, (u) => R(u, `${esc(u.use)}${u.qty ? `, ${fmt(u.qty)}` : ''}`))}`;
  else if (e.kind === 'monster') body = `<div class="dfacts">${e.place ? `<span>${glyph('pin')}${e.place.map != null ? `<button class="lnk" data-e="map:${e.place.map}">${esc(e.place.place)}</button>` : esc(e.place.place)}${e.place.w ? ` W${e.place.w}` : ''}</span>` : ''}${e.hp ? `<span>HP ${fmt(e.hp)}</span>` : ''}${e.respawn ? `<span>Respawn ${fmt(e.respawn)}s</span>` : ''}${e.kills != null ? `<span>Your kills ${fmt(e.kills)}</span>` : ''}</div>${list('Parked here', e.here, (h) => `<div class="hrow">${face(h.i)}<b>${esc(h.who)}</b></div>`)}${list('Drops', e.drops, (d) => R(d, d.per ? `${PER(d.per)} before Drop Rate` : ''))}`;
  else if (e.kind === 'map') body = `<div class="dfacts">${e.world ? `<span>World ${e.world}</span>` : ''}</div>${list('Characters here', e.here, (h) => `<div class="hrow">${face(h.i)}<b>${esc(h.who)}</b></div>`)}${list('Mobs', e.mobs, (m) => R(m))}${list('Critters to trap', e.traps, (m) => R(m))}${list('Observations', e.observations, (o) => `<div class="hrow"><span class="slot">${glyph('target')}</span><span><b>${esc(o.name)}</b><small>Research LV ${o.lv}</small></span></div>`)}${list('People', e.npcs, (m) => R(m))}${list('Roads to', e.roads, (m) => R(m))}`;
  else body = `${list('Needs', [...e.needs, ...e.mats, ...e.wants], (m) => R(m, m.qty ? fmt(m.qty) : ''))}${list('Gives', e.gives, (m) => R(m, m.qty ? fmt(m.qty) : ''))}${list('From', e.from, (m) => R(m))}`;
  el.innerHTML = `<div class="dh"><button class="ib" data-d="back" aria-label="Back" ${back.length ? '' : 'hidden'}>${glyph('arrow', 'flip')}</button>${slot({ ...e, qty: undefined }, 'huge')}<div><b>${esc(e.name)}</b><small>${esc(e.cat)}</small></div><button class="ib" data-d="close" aria-label="Close">${glyph('x')}</button></div><div class="db">${cut(e.spot)}${e.desc ? `<p class="desc">${esc(e.desc)}</p>` : ''}${body}</div>`;
  el.hidden = false; document.body.classList.add('hasdrawer'); $('.db', el).scrollTop = 0; $('[data-d=close]', el).focus({ preventScroll: true });
}
function closeDrawer() { drawer.tok = null; const el = $('#drawer'); if (el.hidden) return; el.hidden = true; back.length = 0; drawer.id = null; document.body.classList.remove('hasdrawer'); opener?.isConnected && opener.focus({ preventScroll: true }); }

// Asked once, after a few jobs: only what people say themselves goes into the "time saved" number.
function askSaved() {
  if (!count.asks() || $('#saved')) return;
  const el = document.createElement('section'); el.id = 'saved'; el.setAttribute('aria-label', 'One question');
  el.innerHTML = `<p>How much time did the advisor save you today?</p><div>${SAVED.map((m) => `<button data-min="${m}">${m ? `${m}${m === SAVED.at(-1) ? '+' : ''} min` : 'None'}</button>`).join('')}<button class="no" data-min="">Skip</button></div>`;
  el.onclick = (e) => { const b = e.target.closest('button'); if (!b) return; count.answer(b.dataset.min === '' ? null : Number(b.dataset.min)); el.remove(); if (b.dataset.min !== '') toast('Thank you.'); };
  document.body.append(el);
}

/* ---------------- data, events ---------------- */
let edits = 0, events, pending = false;
async function load() {
  for (let i = 0; i < 3; i++) {
    const mine = edits, r = await api('/api/report');
    if (mine !== edits) continue; // something was ticked while it loaded: ask again
    S.R = r; S.U = r.user || S.U; S.SY = r.sync || S.SY; break;
  }
  if (!S.R.empty && !S.lex) await loadLexicon().catch(() => {});
  drawSync(); drawNav();
}
const busy = () => document.activeElement?.matches?.('input[type=search], textarea, select') || !!$('textarea', view)?.value;
const focusKey = () => { const e = document.activeElement; if (!e || e === document.body) return null; if (e.id) return '#' + CSS.escape(e.id); for (const k of ['skip', 'undo', 'unskip', 'm']) if (e.dataset?.[k]) return `[data-${k}="${CSS.escape(e.dataset[k])}"]`; const d = e.closest?.('details[data-id]'); return d ? `details[data-id="${CSS.escape(d.dataset.id)}"] ${e.matches('input') ? 'input' : 'summary'}` : null; };
let keep = null;
function restore() { if (!keep) return; const { y, key, open } = keep; keep = null; $$('details[data-id]', view).forEach((d) => { if (open.has(d.dataset.id)) d.open = true; }); scrollTo(0, y); if (key) $(key)?.focus({ preventScroll: true }); }
async function refresh(say, force) {
  if (!force && busy()) { pending = true; if (S.R) await load().catch(() => {}); return; }
  pending = false;
  try { await load(); } catch (e) { toast(e.message); return; }
  keep = { y: scrollY, key: focusKey(), open: new Set($$('details[open][data-id]', view).map((d) => d.dataset.id)) };
  route(true); if (!location.hash.startsWith('#/board/')) restore();
  if (say) toast(say);
}
document.addEventListener('focusout', () => { if (pending) setTimeout(() => { if (pending && !busy()) refresh(); }, 600); });
document.addEventListener('visibilitychange', () => { if (document.hidden || !S.R || S.R.empty) return; refresh(); if (WEB) cloudSync(false, refresh, drawSync); });
function listen() {
  // another tab changed the data: show it here too
  if (WEB) { addEventListener('advisor-changed', () => refresh()); return; }
  events = new EventSource('/api/events');
  events.addEventListener('sync', (e) => { S.SY = JSON.parse(e.data); drawSync(); });
  events.addEventListener('hello', (e) => { if (S.R && S.R.key && S.R.key !== JSON.parse(e.data)) refresh(); });
  events.addEventListener('user', () => S.R && refresh());
  events.addEventListener('fight', () => S.R && !S.R.empty && refresh());
  events.addEventListener('save', () => refresh('New save read. Advice updated.'));
  events.onerror = () => { S.SY = { ...S.SY, state: 'gone', message: 'The tracker is not running. Open it again with Open Tracker.cmd.' }; drawSync(); };
}
async function play(b) { b.disabled = true; try { const r = await api('/api/play', { method: 'POST' }); toast(r.note || 'Starting IdleOn. Your save syncs once you are signed in.'); } catch (e) { toast(e.message); } finally { b.disabled = false; } }
$('#sync').onclick = async (e) => { const b = e.target.closest('[data-s]'); if (!b) return; if (b.dataset.s === 'cloud') return cloudSync(true, refresh, drawSync); if (b.dataset.s === 'play') return play(b); b.disabled = true; try { const r = await api('/api/live', { method: 'POST' }); toast(r.changed ? 'New save read.' : 'Nothing new since the last read.'); } catch (x) { toast(x.message); } b.disabled = false; };
// Sends only what changed. Returns false, and says so, when it could not be stored.
// One tick is one job done; a restored backup brings many at once and is not counted.
const tally = (patch) => { const l = Object.entries(patch.done || {}); if (l.length === 1 && l[0][1] && Object.keys(patch).length === 1) { count.job(l[0][0]); askSaved(); } };
const saveUser = async (patch) => { edits++; try { await api('/api/user', { method: 'POST', body: JSON.stringify(patch) }); tally(patch); return true; } catch (x) { toast('Could not save that: ' + x.message); return false; } };

document.addEventListener('click', async (e) => {
  const t = e.target;
  if (t.matches?.('.quest input')) { e.stopPropagation(); return; }
  const d = t.closest?.('[data-d]'); if (d) { if (d.dataset.d === 'close') closeDrawer(); else if (back.length) { const id = back.pop(); drawer(id, false); } return; }
  const ent = t.closest?.('[data-e]'); if (ent) { e.preventDefault(); drawer(ent.dataset.e); return; }
  if (phoneAct(t, saveUser, refresh)) return;
  const dy = t.closest?.('[data-day]'); if (dy) { if (await saveUser({ day: Number(dy.dataset.day) })) refresh(null, true); return; }
  const m = t.closest?.('[data-m]'); if (m) { if (await saveUser({ minutes: Number(m.dataset.m) })) refresh(null, true); return; }
  const u = t.closest?.('[data-undo]'); if (u) { if (await saveUser({ done: { [u.dataset.undo]: null } })) refresh(null, true); return; }
  const us = t.closest?.('[data-unskip]'); if (us) { e.preventDefault(); if (await saveUser({ skip: { [us.dataset.unskip]: null } })) refresh('Back on the list.', true); return; }
  const go = t.closest?.('[data-tick]'); if (go) { const q = go.closest('.quest').dataset; go.disabled = true; if (await saveUser({ done: { [q.id]: { t: Date.now(), title: q.title, kind: q.kind, minutes: Number(q.minutes) || 0, system: q.system } } })) refresh(null, true); else go.disabled = false; return; }
  const la = t.closest?.('[data-later]'); if (la) { const d = new Date(); if (d.getHours() >= 4) d.setDate(d.getDate() + 1); d.setHours(4, 0, 0, 0); if (await saveUser({ skip: { [la.dataset.later]: { until: d.getTime(), title: la.dataset.name } } })) refresh(null, true); return; }
  const sk = t.closest?.('[data-skip]'); if (sk) { e.preventDefault(); if (await saveUser({ skip: { [sk.dataset.skip]: { until: Date.now() + 14 * 864e5, title: sk.dataset.name } } })) refresh(`${sk.dataset.name} is set aside for two weeks.`, true); return; }
  const al = t.closest?.('[data-all]'); if (al) { al.closest('.blk').classList.remove('cut'); al.remove(); return; }
  const f = t.closest?.('.filter [data-f]'); if (f) { const box = f.closest('.blk'); box.classList.remove('cut'); $('[data-all]', box)?.remove(); $$('.filter button', box).forEach((b) => b.setAttribute('aria-pressed', String(b === f))); $$('.tile', box).forEach((x) => (x.hidden = f.dataset.f !== 'all' && x.dataset.s !== f.dataset.f)); return; }
  if (!$('#drawer').hidden && !t.closest?.('#drawer')) closeDrawer();
});
document.addEventListener('change', async (e) => {
  if (e.target.matches?.('[data-ballot]')) { if (await saveUser({ ballot: +e.target.value || null })) refresh(+e.target.value ? 'Noted until the week is over.' : null, true); return; }
  const d = e.target.closest?.('.quest'); if (!d || e.target.type !== 'checkbox') return;
  const c = e.target, { id, title, kind, minutes, system } = d.dataset;
  d.classList.toggle('done', c.checked);
  const ok = await saveUser(c.checked ? { done: { [id]: { t: Date.now(), title, kind, minutes: Number(minutes) || 0, system } } } : { done: { [id]: null } });
  if (!ok) { c.checked = !c.checked; d.classList.toggle('done', c.checked); return; }
  setTimeout(() => refresh(null, true), 350);
});
document.addEventListener('submit', async (e) => {
  const f = e.target.closest?.('.setgoal'); if (!f) return; e.preventDefault();
  const v = Number($('input', f).value); if (!(v > 0)) { toast('Enter an amount above 0.'); return; }
  if (await saveUser({ goals: { [f.dataset.raw]: v } })) { toast('Goal set. You find it in the full list.'); await refresh(null, true); drawer('item:' + f.dataset.raw, false); }
});
document.addEventListener('click', async (e) => {
  const b = e.target.closest?.('[data-off]'); if (!b) return;
  const raw = b.dataset.goal || b.closest('.setgoal')?.dataset.raw; if (!raw) return;
  e.stopPropagation(); if (await saveUser({ goals: { [raw]: null } })) { toast('Goal removed.'); await refresh(null, true); if (!$('#drawer').hidden) drawer('item:' + raw, false); }
}, true);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeDrawer();
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); location.hash = '#/bag'; setTimeout(() => $('#bq')?.focus(), 60); }
});
const tipAt = (t, x, y) => { const el = $('#tip'); if (!t || !t.dataset.tip) { el.hidden = true; return; } el.textContent = t.dataset.tip; el.hidden = false; el.style.left = Math.max(8, Math.min(innerWidth - el.offsetWidth - 10, x + 14)) + 'px'; el.style.top = Math.min(innerHeight - el.offsetHeight - 10, y + 18) + 'px'; };
document.addEventListener('pointermove', (e) => tipAt(e.target.closest?.('[data-tip]'), e.clientX, e.clientY));
document.addEventListener('focusin', (e) => { const t = e.target.closest?.('[data-tip]'); if (t && e.target.matches(':focus-visible')) { const r = t.getBoundingClientRect(); tipAt(t, r.left, r.bottom); } else tipAt(null); });

// A long explanation folds away, a short one is simply there.
const KEEPTEXT = new Set(['clock', 'map', 'wiki', 'tools', 'builds', 'damage', 'raise', 'goal', 'saves', 'update', 'about', 'phone', 'link', 'guide', 'news', 'back']);
function tidy() {
  if (KEEPTEXT.has(location.hash.replace(/^#\/?/, '').split('/')[0])) return;
  $$('.note', view).forEach((p) => { if (p.closest('details.info') || p.textContent.length < 130) return; const d = document.createElement('details'); d.className = 'info'; d.innerHTML = '<summary>What this means</summary>'; p.replaceWith(d); d.append(p); });
}
function route(quiet) {
  if (!S.R) return;
  const [p, id, sub] = location.hash.replace(/^#\/?/, '').split('/');
  view.onclick = view.oninput = view.onchange = null; $('#tip').hidden = true;
  if (S.R.empty) seen(); // nothing to catch up on yet
  if (S.R.empty && !['link', 'phone', 'saves', 'about', 'wiki', 'tools', 'builds', 'map', 'guide', 'news', 'back'].includes(p)) { location.hash = '#/saves'; return; }
  if (!quiet) { keep = null; closeDrawer(); delete view.dataset.b; }
  boardPage.t = null; drawNav();
  const pages = { phone: () => (WEB ? saves() : phone()), link: () => (WEB ? link(id, async () => { await load(); location.hash = '#/'; route(); }) : phone()), wiki: () => wiki(id, sub == null ? null : decodeURIComponent(sub)), tools: () => tools(id, sub), builds: () => builds(id), damage: () => damage(id), raise: () => raise(id), news: () => news(view), back: () => wback(view), map: () => mapPage(view, id, sub), w7, goal, clock: clockPage, guide: () => guide(view, id, win, settle), team: () => team(id === 'notes'), about, '': home, list: today, more, progress, characters, names: namesPage, bag, worlds, world: () => worldPage(id), board: () => boardPage(decodeURIComponent(id || '')), actions, tome: tomePage, saves, update: saves, plan: actions, standing: progress, systems: worlds };
  if (p && !Object.hasOwn(pages, p)) { location.replace('#/'); return; } // an address nobody knows goes home
  document.body.classList.toggle('onmap', painted() && (!p || p === 'worlds'));
  const bw = p === 'guide' ? guideWorld(id) : p === 'world' ? +id : p === 'board' ? S.R.boards?.find((b) => b.id === decodeURIComponent(id || ''))?.world : p === 'w7' || p === 'goal' ? 7 : { list: 1, saves: 3, damage: 5, raise: 1, wiki: 6, tools: 4, tome: 8, bag: 2, builds: 8, characters: 8, names: 8 }[p] || 9, back = !document.body.classList.contains('onmap') ? placeUrl(S.R.empty && p !== 'guide' ? 6 : bw) : '';
  document.body.classList.toggle('wood', !['', 'guide', 'board', 'world', 'worlds', 'map', 'more'].includes(p) && !(p === 'team' && id !== 'notes'));
  document.body.classList.toggle('inner', !!back); document.body.style.setProperty('--place', back ? `url('${back}')` : 'none');
  (pages[p || ''] || home)(); tidy(); sheet();
  if (!quiet) { scrollTo(0, 0); if (route.was != null) view.focus({ preventScroll: true }); }
  route.was = location.hash; count.page(p, !S.R.empty);
}
addEventListener('hashchange', () => route());
// One click: whatever save is on the clipboard goes in.
$('#paste').onclick = async (e) => {
  const b = e.currentTarget; b.disabled = true;
  // the box is the way in when the button is not: bring it into view, ready to paste
  // On a first visit it opens right where the button was.
  const byHand = (why) => {
    const step = $('.start [data-step="2"] > div', view); let box = $('.here', step || view);
    if (step && !box) { step.insertAdjacentHTML('beforeend', `<p class="byhand">Your browser keeps the button out. ${TOUCH ? 'Hold your finger on this box, then tap <em>Paste</em>.' : 'Click this box and press Ctrl+V.'}</p><textarea class="here" rows="3" aria-label="Paste your save here" placeholder="Paste here"></textarea>`); box = $('.here', step); takePaste?.(box); }
    if (!box) { toast(why); box = $('.drop textarea', view); } if (!box) return;
    box.closest('.pane')?.hidden || (box.focus({ preventScroll: true }), box.scrollIntoView({ block: 'center' }));
  };
  try {
    if (S.R?.empty) count.step('try', TOUCH);
    // some browsers ask with a bubble of their own that is easy to miss
    const ask = setTimeout(() => toast('Your browser asks first: tap Paste in the small bubble.'), 900);
    let text; try { text = (await navigator.clipboard.readText()).trim(); } catch { if (S.R?.empty) count.step('blocked', TOUCH); byHand($('.drop textarea', view) ? `This browser does not let the button read what you copied. ${TOUCH ? 'Hold your finger on this box and choose Paste.' : 'Paste it into this box.'}` : 'This browser does not let the button read what you copied. Paste it into the box on the Saves page.'); return; } finally { clearTimeout(ask); }
    const no = notSave(text); if (no) { if (S.R?.empty && text) count.step('wrong', TOUCH); toast(no); tooLong(no); return; }
    toast('Reading your save.');
    const r = await api('/api/import', { method: 'POST', body: text });
    toast(r.changed === false ? 'That save is already in.' : `Save added: ${day(r.time)}.`);
    if (location.hash.startsWith('#/saves')) { await load(); location.hash = landing(); } else { await refresh(null, true); const to = landing(); if (to !== '#/') location.hash = to; }
  } catch (x) { toast(x.message); }
  finally { b.disabled = false; }
};
$('#find').onclick = () => { location.hash = '#/bag'; setTimeout(() => $('#bq')?.focus(), 60); };
listen();
setInterval(drawSync, 6e4); setInterval(() => { if (!document.hidden && S.R) refresh(); }, 30 * 6e4);
if (WEB && 'serviceWorker' in navigator && isSecureContext) {
  // the app opens without a connection too; a new version takes over on the next visit or reload
  const had = !!navigator.serviceWorker.controller; let once = false;
  navigator.serviceWorker.register('sw.js').catch(() => {});
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (had && !once && !busy() && !location.hash.startsWith('#/link')) { once = true; location.reload(); } });
}
try { await load(); route(); if (WEB) cloudSync(false, refresh, drawSync); } catch (e) { view.innerHTML = `<h1>Could not read your saves</h1><p>${esc(e.message)}</p><p>Trying again in a few seconds.</p>`; const again = setInterval(async () => { try { await load(); route(); clearInterval(again); } catch { /* keep trying */ } }, 5000); }
