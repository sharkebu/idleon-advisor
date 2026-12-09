import { WEB, $, $$, S, esc, fmt, day, ago, dur, pct, api, toast, glyph, pic, face, slot, chip, rich, bar, ring, stageTrack, whoWhere, holderChip, sourceLine, kindOf, loadLexicon, PER } from './core.js';
import { block } from './blocks.js';

const view = $('#view');
const WORLDS = [[1, 'Blunder Hills'], [2, 'Yum-Yum Desert'], [3, 'Frostbite Tundra'], [4, 'Hyperion Nebula'], [5, "Smolderin' Plateau"], [6, 'Spirited Valley'], [7, 'Shimmerfin Deep'], [8, 'Master classes'], [9, 'Account']];
const wname = (w) => WORLDS.find((v) => v[0] === +w)?.[1] || '';
window.__name = (i) => S.R?.characters?.[i]?.name;

/* ---------------- shell ---------------- */
function drawNav() {
  const p = location.hash.replace(/^#\/?/, '').split('/'), cur = p[0] || '', boards = S.R?.boards || [];
  const item = (href, ic, label, on, extra = '') => `<a href="#/${href}" ${on ? 'aria-current="page"' : ''}>${ic}<span>${label}</span>${extra}</a>`;
  const curB = cur === 'board' ? boards.find((b) => b.id === decodeURIComponent(p[1] || ''))?.world : cur === 'world' ? +p[1] : null;
  const html = `${item('', glyph('home'), 'Today', !cur)}${item('progress', glyph('trophy'), 'Progress', cur === 'progress')}${item('characters', glyph('people'), 'Characters', cur === 'characters')}${item('bag', glyph('bag'), 'Item finder', cur === 'bag')}
  <p class="navh">Worlds</p>${WORLDS.map(([w, n]) => { const todo = boards.filter((b) => b.world === w).reduce((t, b) => t + b.todo, 0); return item('world/' + w, `<i class="wdot w${w}"></i>`, w < 8 ? `<b>W${w}</b> ${n}` : n, curB === w, todo ? `<em>${todo}</em>` : ''); }).join('')}
  <p class="navh">More</p>${item('actions', glyph('list'), 'All findings', cur === 'actions')}${item('tome', glyph('book'), 'Tome', cur === 'tome')}${item('saves', glyph('sync'), 'Saves and sync', cur === 'saves')}`;
  if (drawNav.last !== html) { $('#nav').innerHTML = html; drawNav.last = html; }
  $('#tabs').innerHTML = [['', 'home', 'Today'], ['worlds', 'map', 'Worlds'], ['bag', 'bag', 'Items'], ['characters', 'people', 'Heroes'], ['more', 'list', 'More']].map(([h, g, n]) => `<a href="#/${h}" ${(h === cur || (h === 'worlds' && (cur === 'world' || cur === 'board')) || (h === 'more' && ['more', 'progress', 'actions', 'tome', 'saves'].includes(cur))) ? 'aria-current="page"' : ''}>${glyph(g)}<span>${n}</span></a>`).join('');
}
function drawSync() {
  if (WEB) { const html = `<span class="sst">${S.R && !S.R.empty ? `Save from ${ago(S.R.time)}` : 'No save yet'}<small>${esc(S.SY.message || 'Kept in this browser only')}</small></span>`; if (drawSync.last !== html) { $('#sync').innerHTML = html; drawSync.last = html; } return; }
  const { R, SY } = S, st = SY.state, can = st === 'offline' || st === 'noaccess';
  const html = `<span class="dot ${st === 'live' ? 'ok' : st === 'error' || st === 'gone' ? 'bad' : ''}"></span><span class="sst" data-tip="${esc([SY.message, SY.error].filter(Boolean).join(' '))}">${esc({ live: 'Live with the game', waiting: 'Waiting for sign-in', offline: 'Game closed', noaccess: 'Game open, not connected', paused: 'Auto-sync paused', error: 'Sync failed', gone: 'Tracker stopped' }[st] || '')}${R && !R.empty ? `<small>save ${ago(R.time)}</small>` : ''}</span>${st === 'live' || st === 'error' ? `<button class="btn ghost sm" data-s="live">${glyph('sync')}Sync</button>` : can ? `<button class="btn sm" data-s="play">${st === 'noaccess' ? 'Connect' : 'Play IdleOn'}</button>` : ''}`;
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
  return `<details class="quest ${t.focus ? 'foc' : ''} ${opt.done ? 'done' : ''} ${opt.aside ? 'aside' : ''}" data-id="${esc(t.id)}" data-title="${esc(t.title)}" data-kind="${esc(t.kind || t.when)}" data-minutes="${t.minutes || 0}" data-system="${esc(t.system)}">
  <summary><span class="ck"><input type="checkbox" aria-label="Done: ${esc(t.title)}" ${opt.done ? 'checked' : ''}></span>${lead ? slot({ ...lead, qty: undefined }, 'q') : `<span class="slot q">${pic(b?.icon || '', 'system')}</span>`}<span class="qb"><b class="qt">${esc(t.title)}</b>${t.why ? `<span class="qw">${esc(t.why)}</span>` : ''}${t.note ? `<span class="qn">${esc(t.note)}</span>` : ''}</span><span class="qm">${t.minutes ? `<em>${glyph('clock')}${dur(t.minutes)}</em>` : ''}<small>${esc(KINDL[t.kind || t.when] || '')}</small></span>${glyph('chevron', 'chev')}</summary>
  <div class="qx">${t.why ? `<p>${rich(t.why)}</p>` : ''}${it.length ? `<div class="wws">${it.map(whoWhere).join('')}</div>` : ''}${t.steps?.length ? `<ul class="ticks">${t.steps.map((s) => `<li>${rich(s)}</li>`).join('')}</ul>` : ''}<footer>${b ? `<a class="btn ghost sm" href="#/board/${encodeURIComponent(b.id)}">${pic(b.icon, 'system')}Open ${esc(b.name)}</a>` : ''}<button class="link" data-skip="${esc(t.id)}" data-name="${esc(t.title)}">${opt.aside ? '' : 'Hide for two weeks'}</button>${opt.aside ? `<button class="link" data-unskip="${esc(t.id)}">Bring back</button>` : ''}</footer></div></details>`;
}
const tileFor = (b) => `<a class="sys w${b.world} ${b.done ? 'isdone' : ''} ${b.locked ? 'islocked' : ''}" href="#/board/${encodeURIComponent(b.id)}"><span class="slot big">${pic(b.icon, 'system')}</span><span class="sysb"><b>${esc(b.name)}</b><em>${esc(b.headline || (b.done ? 'Finished' : b.tagline))}</em>${b.sub ? `<small>${esc(b.sub)}</small>` : ''}${b.stage != null ? stageTrack(b.stage, S.R.stages, S.R.ladders.find((l) => l.id === b.ladder)?.was) : b.goal ? bar(b.cur, b.goal) : ''}</span>${b.todo ? `<i class="todo" data-tip="${b.todo} step${b.todo === 1 ? '' : 's'} open">${b.todo}</i>` : ''}</a>`;

/* ---------------- Today ---------------- */
function today() {
  const { R } = S, b = R.brief, s = b.session, o = b.overnight, t = R.tome, prevTop = t.next ? t.tops[t.tops.indexOf(t.next.score) + 1] || 0 : 0;
  const p = t.next ? pct(t.total - prevTop, t.next.score - prevTop) : 100;
  view.innerHTML = `
  <section class="hero">
    <div class="hl"><p class="eye">${s.items.length ? `${s.items.length} quests, about ${dur(s.total)}` : 'All clear'}</p><h1>${esc(b.headline)}</h1><div class="seg" role="group" aria-label="Time you have">${[15, 30, 60, 120].map((m) => `<button data-m="${m}" aria-pressed="${m === s.minutes}">${dur(m)}</button>`).join('')}</div></div>
    <a class="rank" href="#/progress">${ring(t.next || t.rank ? p : 0, t.next ? `<b>${fmt(t.next.need)}</b><small>to go</small>` : t.rank ? `<b>Top</b><small>${esc(t.rank)}</small>` : '<small>rank<br>unknown</small>', 116)}<span><em>Tome score</em><b class="big">${t.total.toLocaleString('en-US')}</b><small>${t.next ? `Next: Top ${t.next.label}` : t.rank ? `Top ${t.rank}` : 'Paste a save with server data to see your rank'}</small><small>Typical system: ${esc(b.stage)}</small></span></a>
  </section>
  <div class="cols"><div class="main">
    <div class="sh"><h2>Today</h2>${s.done.length ? `<span class="pill good">${glyph('check')}${s.done.length} done</span>` : ''}</div>
    <div class="quests">${s.items.map((q) => quest(q)).join('') || `<p class="empty">${s.done.length ? 'Today is done. Pick more time for more.' : 'Nothing fits this much time. Pick a bit more.'}</p>`}</div>
    ${s.done.length ? `<details class="fold" data-id="done"><summary>Done today</summary><ul class="plain">${s.done.map((d) => `<li>${esc(d.title)} <button class="link" data-undo="${esc(d.id)}">undo</button></li>`).join('')}</ul></details>` : ''}
    ${s.later.length ? `<details class="fold" data-id="later"><summary>More to do (${s.later.length})</summary><div class="quests">${s.later.map((q) => quest(q)).join('')}</div></details>` : ''}
    ${b.set.length ? `<details class="fold" data-id="set"><summary>Set aside (${b.set.length})</summary><ul class="plain">${b.set.map((v) => `<li>${esc(v.title)} <small>until ${day(v.until)}</small> <button class="link" data-unskip="${esc(v.id)}">bring back</button></li>`).join('')}</ul></details>` : ''}
  </div><aside class="side">
    <div class="sh"><h2>Focus</h2></div>
    ${b.focus.map((f) => { const bd = R.boards.find((v) => v.ladder === f.id), g = f.goals[0], avg = f.goals.reduce((a, v) => a + pct(v.cur, v.goal), 0) / (f.goals.length || 1); return `<article class="foc w${bd?.world || 9}"><a href="#/board/${encodeURIComponent(bd?.id || f.id)}" class="foch">${ring(avg, `<span class="slot">${pic(bd?.icon || '', 'system')}</span>`, 74)}<span><b>${esc(f.name)}</b><small>${esc(f.stage)}, rung ${f.tier} of ${f.tiers}</small></span></a><div class="fgoals">${f.goals.slice(0, 3).map((v) => `<div class="fg"><span>${esc(v.label)}</span><b>${fmt(v.cur)}<i>/${fmt(v.goal)}</i></b>${bar(v.cur, v.goal)}</div>`).join('')}${f.goals.length > 3 ? `<small>+${f.goals.length - 3} more</small>` : ''}</div><button class="link" data-skip="focus:${f.id}" data-name="${esc(f.name)}">Set aside</button></article>`; }).join('')}
  </aside></div>
  ${o || b.afk.length ? `<div class="sh"><h2>${glyph('moon')}Overnight</h2>${o ? `<span class="pill">${o.total} mobs under ${o.goal}</span>` : ''}</div>
  ${o?.moves.length ? `<div class="moves">${o.moves.map((m) => { const i = R.characters.findIndex((c) => c.name === m.who); return `<div class="move">${face(i)}<b>${esc(m.who)}</b><span class="mf">${rich(m.from)}</span>${glyph('arrow')}<span class="mt"><i class="wdot w${m.w}"></i>${rich(m.to)}</span><small>${fmt(m.left)} kills left</small></div>`; }).join('')}</div>` : ''}
  <div class="quests two">${b.afk.map((q) => quest({ ...q, title: q.do, why: q.detail, steps: [], focus: true })).join('')}</div>` : ''}
  <div class="sh"><h2>${glyph('map')}Your account</h2><a class="link" href="#/worlds">All systems</a></div>
  <div class="heat">${[...R.ladders].sort((a, c) => a.stage - c.stage).map((l) => { const bd = R.boards.find((v) => v.ladder === l.id); return `<a class="ht st${l.stage}" href="#/board/${encodeURIComponent(bd?.id || l.id)}" data-tip="${esc(`${l.name}: ${R.stages[l.stage]}`)}"><span class="slot">${pic(bd?.icon || '', 'system')}</span><b>${esc(l.name.replace(/ \(.*/, ''))}</b><em>${esc(R.stages[l.stage])}</em></a>`; }).join('')}</div>`;
}

/* ---------------- worlds and boards ---------------- */
function more() { view.innerHTML = `<h1>More</h1><div class="sysgrid">${[['progress', 'trophy', 'Progress', 'Tome score, pace and every system'], ['actions', 'list', 'All findings', 'Every rule that fired on your save'], ['tome', 'book', 'Tome', 'All 124 scored rows'], ['saves', 'sync', 'Saves and sync', 'Add a save, backups, your data'], ['about', 'lock', 'How it works', 'Privacy, sources, credits']].map(([h, g, n, d]) => `<a class="sys w9" href="#/${h}"><span class="slot big">${glyph(g)}</span><span class="sysb"><b>${n}</b><em>${d}</em></span></a>`).join('')}</div>`; }
function worlds() { view.innerHTML = `<h1>Worlds</h1><div class="wgrid">${WORLDS.map(([w, n]) => { const l = S.R.boards.filter((b) => b.world === w); return `<a class="wcard w${w}" href="#/world/${w}"><b>${w < 8 ? `World ${w}` : ''}</b><h2>${n}</h2><span class="wi">${l.slice(0, 9).map((b) => `<span class="slot">${pic(b.icon, 'system')}</span>`).join('')}</span><small>${l.length} systems, ${l.reduce((t, b) => t + b.todo, 0)} open steps</small></a>`; }).join('')}</div>`; }
function worldPage(w) {
  const l = S.R.boards.filter((b) => b.world === +w).sort((a, b) => (a.done - b.done) || (a.stage ?? 4) - (b.stage ?? 4) || b.todo - a.todo);
  view.innerHTML = `<header class="wh w${w}"><p class="eye">${w < 8 ? `World ${w}` : ''}</p><h1>${esc(wname(w))}</h1></header><div class="sysgrid">${l.map(tileFor).join('') || '<p class="empty">Nothing here yet.</p>'}</div>`;
}
const stepItem = (p, st) => { const done = !!S.R.brief.hiding[st.id]?.tick; return quest({ id: st.id, title: st.do, why: st.detail, minutes: st.minutes, kind: st.when, system: p.name, items: st.items || [], steps: [] }, { done }); };
async function boardPage(id) {
  const token = (boardPage.t = {}), old = view.dataset.b === id;
  if (!old) view.innerHTML = '<div class="load"><i></i><i></i><i></i></div>';
  let b; try { b = await api('/api/board?id=' + encodeURIComponent(id)); } catch (e) { if (boardPage.t === token) view.innerHTML = `<h1>Not available</h1><p>${esc(e.message)}</p>`; return; }
  if (boardPage.t !== token) return;
  const R = S.R, l = b.next, l0 = R.ladders.find((v) => v.id === b.ladder), peers = R.boards.filter((v) => v.world === b.world), at = peers.findIndex((v) => v.id === b.id);
  const steps = b.play.flatMap((p) => p.steps.map((st) => stepItem(p, st)));
  const mist = b.play.flatMap((p) => p.mistakes);
  view.dataset.b = id;
  view.innerHTML = `<header class="bh w${b.world}"><a class="back" href="#/world/${b.world}">${glyph('arrow', 'flip')}${esc(wname(b.world))}</a><div class="bht"><span class="slot huge">${pic(b.icon, 'system')}</span><div><h1>${esc(b.name)}</h1><p>${esc(b.tagline)}</p></div>${b.headline ? `<div class="bhs"><b>${esc(b.headline)}</b>${b.sub ? `<small>${esc(b.sub)}</small>` : ''}${b.goal ? bar(b.cur, b.goal) : ''}</div>` : ''}</div>
  ${l0 ? `<div class="bhl"><span><b>${esc(R.stages[l0.stage])}</b> rung ${l0.tier} of ${l0.tiers}</span>${stageTrack(l0.stage, R.stages, l0.was)}</div>` : ''}</header>
  <nav class="peers" aria-label="Systems in this world">${peers.map((v) => `<a href="#/board/${encodeURIComponent(v.id)}" ${v.id === id ? 'aria-current="page"' : ''} data-tip="${esc(v.name)}"><span class="slot">${pic(v.icon, 'system')}</span><span>${esc(v.name)}</span></a>`).join('')}</nav>
  ${l && !l.done && l.missing.length ? `<section class="blk"><h3>Next rung</h3><div class="bars">${l.missing.map((m) => `<div class="barrow s-next"><span class="bl">${esc(m.label)}</span><span class="bn"><b>${fmt(m.cur)}</b> / ${fmt(m.goal)}</span>${bar(m.cur, m.goal)}</div>`).join('')}</div></section>` : ''}
  ${steps.length ? `<section class="blk"><h3>What to do now</h3><div class="quests ${steps.length > 3 ? 'two' : ''}">${steps.join('')}</div></section>` : ''}
  ${b.blocks.map(block).join('')}
  ${b.how.length ? `<section class="blk"><h3>How it works</h3><div class="how">${b.how.map((h, i) => `<article><span class="num">${h.icon ? pic(h.icon, 'system') : i + 1}</span><div><b>${esc(h.title)}</b><p>${rich(h.text)}</p></div></article>`).join('')}</div></section>` : ''}
  ${mist.length ? `<section class="blk"><h3>Avoid</h3><div class="tips">${mist.map((m) => `<div class="tip warn">${glyph('bolt')}<p>${rich(m)}</p></div>`).join('')}</div></section>` : ''}
  ${b.sources.length ? `<p class="srcs">Guides used: ${b.sources.filter((u) => /^https:\/\//.test(u)).map((u) => `<a href="${esc(u)}" target="_blank" rel="noreferrer">${esc(new URL(u).hostname.replace('www.', ''))}</a>`).join(', ')}</p>` : ''}
  <div class="pn">${peers[at - 1] ? `<a href="#/board/${encodeURIComponent(peers[at - 1].id)}">${glyph('arrow', 'flip')}${esc(peers[at - 1].name)}</a>` : '<span></span>'}${peers[at + 1] ? `<a href="#/board/${encodeURIComponent(peers[at + 1].id)}">${esc(peers[at + 1].name)}${glyph('arrow')}</a>` : ''}</div>`;
  $('.peers [aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'center' });
  restore();
}

/* ---------------- characters ---------------- */
function characters() {
  const R = S.R, best = {}; R.characters.forEach((c) => c.skills.forEach((k) => (best[k.n] = Math.max(best[k.n] || 0, k.lv))));
  view.innerHTML = `<h1>Characters</h1><div class="chars">${R.characters.map((c) => { const weak = c.skills.filter((k) => best[k.n] >= 20 && k.lv < best[k.n] * 0.35).sort((a, b) => a.lv / best[a.n] - b.lv / best[b.n]).slice(0, 3); return `<article class="hero-c"><header>${face(c.i)}<div><b>${esc(c.name)}</b><small>${esc(c.cls)}</small></div><span class="lvl">${c.level}${c.gained ? `<em>+${c.gained}</em>` : ''}</span></header>
  <div class="afk"><button class="chip" data-e="map:${c.mapId}">${glyph('pin')}<span>${esc(c.map)}</span></button><span class="${c.away > 20 ? 'flat' : ''}">${glyph('clock')}${c.away < 1 ? 'just claimed' : Math.round(c.away) + 'h away'}</span></div><p class="tgt">${c.target ? rich(c.target) : '<span class="flat">No AFK target</span>'}</p>
  <div class="foods">${c.foods.length ? c.foods.map(([n, q, raw]) => `<button class="slotbtn" data-e="item:${esc(raw)}" data-tip="${esc(`${n} ${fmt(q)}`)}">${slot({ icon: raw, kind: 'item', qty: q })}</button>`).join('') : '<small>No food</small>'}</div>
  ${c.prayers.length ? `<p class="small">${esc(c.prayers.join(', '))}</p>` : ''}${weak.length ? `<p class="weak">${weak.map((k) => `<span>${pic('ClassIcons' + (42 + c.skills.indexOf(k)), 'system')}${esc(k.n)} ${k.lv}<i>/${best[k.n]}</i></span>`).join('')}</p>` : ''}
  <details data-id="char-${c.i}"><summary>Skills</summary><div class="sk">${c.skills.map((k, i) => `<div data-tip="${esc(k.n)}">${pic('ClassIcons' + (42 + i), 'system')}<b>${k.lv}</b>${k.d ? `<em>+${k.d}</em>` : ''}${bar(k.lv, best[k.n] || 1)}</div>`).join('')}</div></details></article>`; }).join('')}</div>`;
}

/* ---------------- item finder ---------------- */
let BQ = '';
function bag() {
  const g = S.R.slab;
  view.innerHTML = `<h1>Item finder</h1><p class="lead">Any item, mob, map or meal: who has it, where it drops, what it is for.</p><label class="bigsearch">${glyph('search')}<input type="search" id="bq" placeholder="Golden Ribs, Litterfish, Puffpuff Overpass" aria-label="Search everything" value="${esc(BQ)}" autocomplete="off"></label><div id="br" class="results"></div>
  <div class="sh"><h2>Near a greenstack</h2><span class="pill">10M in storage</span></div><div class="tiles sz-m">${g.nearGreen.slice(0, 40).map(([n, q, raw]) => `<button class="tile s-open" data-e="item:${esc(raw)}"><span class="slot">${pic(raw)}</span><b class="tn">${esc(n)}</b><small>${fmt(q)}</small>${bar(q, 1e7)}</button>`).join('')}</div>`;
  const run = async () => { const q = BQ.trim(); if (!$('#br')) return; if (q.length < 2) { $('#br').innerHTML = ''; return; } const l = await api('/api/search?q=' + encodeURIComponent(q)).catch(() => []); if (q !== BQ.trim() || !$('#br')) return; $('#br').innerHTML = l.map((r) => `<button class="res" data-e="${esc(r.id)}">${slot(r)}<span><b>${esc(r.name)}</b><small>${esc(r.kind)}</small></span></button>`).join('') || '<p class="empty">Nothing by that name.</p>'; };
  let t; view.oninput = (e) => { if (e.target.id === 'bq') { BQ = e.target.value; clearTimeout(t); t = setTimeout(run, 120); } };
  run();
}

/* ---------------- progress ---------------- */
function lineChart(h) {
  const n = S.R.tome.next; if (h.length < 2) return '<p class="empty">Your score curve appears after the second save.</p>';
  const W = 760, H = 220, L = 46, B = 24, T = 16, Q = 62, xs = h.map((p) => p.time), vals = h.map((p) => p.total), lo = Math.floor(Math.min(...vals) / 5000) * 5000, hi = Math.ceil(Math.max(...vals, n?.score || 0) / 5000) * 5000;
  const X = (t) => L + ((t - xs[0]) / (xs.at(-1) - xs[0] || 1)) * (W - L - Q), Y = (v) => T + (1 - (v - lo) / (hi - lo || 1)) * (H - T - B), ticks = []; for (let v = lo; v <= hi; v += Math.max(5000, Math.round((hi - lo) / 20000) * 5000)) ticks.push(v);
  return `<svg class="line" viewBox="0 0 ${W} ${H}" role="img" aria-label="Tome score over time">${ticks.map((v) => `<line x1="${L}" x2="${W - Q}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${L - 8}" y="${Y(v) + 4}" text-anchor="end">${v / 1000}K</text>`).join('')}${n ? `<line class="goal" x1="${L}" x2="${W - Q}" y1="${Y(n.score)}" y2="${Y(n.score)}"/><text x="${W - Q + 6}" y="${Y(n.score) + 4}">Top ${n.label}</text>` : ''}<path d="M${h.map((p) => `${X(p.time)},${Y(p.total)}`).join('L')}"/>${h.map((p) => `<circle cx="${X(p.time)}" cy="${Y(p.total)}" r="4.5"/><circle class="hit" cx="${X(p.time)}" cy="${Y(p.total)}" r="14" data-tip="${day(p.time)}: ${p.total.toLocaleString('en-US')}"/>`).join('')}<text x="${L}" y="${H - 5}">${day(xs[0])}</text><text x="${W - Q}" y="${H - 5}" text-anchor="end">${day(xs.at(-1))}</text></svg>`;
}
function progress() {
  const R = S.R, b = R.brief, c = b.changes, t = R.tome, top = t.tops[0] * 1.04;
  view.innerHTML = `<h1>Progress</h1><div class="verdict">${b.verdict.map((v) => `<p>${esc(v)}</p>`).join('')}</div>
  <section class="blk"><div class="ruler"><span class="fill" style="width:${pct(t.total, top)}%"></span>${[[0, '0.1%'], [4, '10%'], [5, '25%'], [6, '50%']].filter(([i]) => t.tops[i]).map(([i, l]) => `<i style="left:${pct(t.tops[i], top)}%"><em>Top ${l}</em></i>`).join('')}<b style="left:clamp(3em, ${pct(t.total, top)}%, calc(100% - 3em))">You ${fmt(t.total)}</b></div>${lineChart(R.history)}</section>
  ${c ? `<div class="sh"><h2>Since ${day(c.since)}</h2><span class="pill ${c.points > 0 ? 'good' : ''}">${c.points >= 0 ? '+' : ''}${c.points.toLocaleString('en-US')} points</span></div><div class="cols even"><section class="blk"><h3>Biggest gains</h3><div class="bars">${c.rows.map((r) => `<div class="barrow"><span class="bl">${esc(r.name)}</span><span class="bn good">+${r.d}</span>${bar(r.d, c.rows[0].d, 'good')}</div>`).join('')}</div></section><section class="blk"><h3>Moved up</h3><ul class="plain">${c.ladders.map((l) => `<li>${esc(l.name)} <small>rung ${l.from} to ${l.to}${l.stage ? `, now ${esc(l.stage)}` : ''}</small></li>`).join('') || '<li>Nothing yet</li>'}</ul></section></div>` : ''}
  ${b.points.length ? `<section class="blk"><h3>Closest Tome points</h3><p class="note">Rows that pay 25 points soonest at your current speed.</p><div class="stats">${b.points.map((r) => `<div class="stat"><span><b>${r.days < 1 ? 'under a day' : `${Math.round(r.days)} day${Math.round(r.days) === 1 ? '' : 's'}`}</b><em>${esc(r.name)}</em><small>${fmt(r.q)} to ${fmt(r.need)}</small></span></div>`).join('')}</div></section>` : ''}
  <div class="sh"><h2>Every system</h2></div><div class="sysgrid">${R.boards.filter((v) => v.stage != null).sort((a, d) => a.stage - d.stage).map(tileFor).join('')}</div>
  ${b.wins.length ? `<section class="blk"><h3>Wins</h3><ul class="plain">${b.wins.map((w) => `<li>${esc(w.text)} <small>${day(w.time)}</small></li>`).join('')}</ul></section>` : ''}`;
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
function saves() {
  if (WEB) return webSaves();
  const R = S.R;
  view.innerHTML = `<h1>Saves and sync</h1><div class="cols even"><section class="blk"><h3>${glyph('sync')}Live from the game</h3><p class="note">Reads your cloud save every five minutes while IdleOn runs, read only. Start the game from here: that opens a connection on this PC which other programs on it could also use while the game runs.</p><p><label class="sw"><input type="checkbox" id="auto" ${S.SY.auto ? 'checked' : ''}> Auto-sync</label></p><p><button class="btn" data-a="play">Play IdleOn</button> <button class="btn ghost" data-a="live">Sync now</button> <button class="btn ghost" data-a="quit">Stop the tracker</button></p></section>
  <section class="blk"><h3>${glyph('scroll')}Paste a save</h3><p class="note">Raw JSON from IdleonToolbox or Idleon Efficiency. It stays on this PC.</p><div class="drop"><textarea aria-label="Save JSON" placeholder="Paste the whole JSON, or drop a .json file here"></textarea><p><button class="btn" data-a="paste">Add this save</button> <button class="btn ghost" data-a="file">Choose file</button><input type="file" accept=".json,.txt" hidden></p></div></section></div>
  <section class="blk"><h3>Stored</h3><table><tbody>${[...(R.history || [])].reverse().slice(0, 30).map((h) => `<tr><td>${day(h.time)}</td><td class="r">Tome ${h.total.toLocaleString('en-US')}</td></tr>`).join('') || '<tr><td>None yet.</td></tr>'}</tbody></table>${(R.bad || []).map((b) => `<p class="flat small">${esc(b.id)} could not be read: ${esc(b.error)}</p>`).join('')}</section>`;
  const go = async (fn, b) => { if (b) b.disabled = true; try { const r = await fn(); toast(r.changed === false ? 'That save was already stored.' : `Saved. ${r.characters.length} characters, ${day(r.time)}.`); await load(); location.hash = '#/'; } catch (e) { toast(e.message); } finally { if (b) b.disabled = false; } };
  const post = (text) => api('/api/import', { method: 'POST', body: text });
  view.onclick = (e) => { const a = e.target.dataset?.a; if (a === 'paste') { const v = $('textarea', view).value.trim(); v ? go(() => post(v), e.target) : toast('Paste your save first.'); } if (a === 'live') go(() => api('/api/live', { method: 'POST' }), e.target); if (a === 'play') play(e.target); if (a === 'quit') api('/api/quit', { method: 'POST' }).then(() => { view.innerHTML = '<h1>Stopped</h1><p>Open the tracker again with Open Tracker.cmd. This window reconnects by itself.</p>'; }, (x) => toast(x.message)); if (a === 'file') $('input[type=file]', view).click(); };
  view.onchange = async (e) => { if (e.target.id === 'auto') { const c = e.target; if (!(await saveUser({ auto: c.checked }))) c.checked = !c.checked; return; } if (e.target.type === 'file' && e.target.files[0]) { const t = await e.target.files[0].text(); e.target.value = ''; go(() => post(t)); } };
  const d = $('.drop', view);
  d.ondragover = (e) => { e.preventDefault(); d.classList.add('over'); }; d.ondragleave = () => d.classList.remove('over');
  d.ondrop = async (e) => { e.preventDefault(); d.classList.remove('over'); const f = e.dataTransfer.files[0]; if (f) { const t = await f.text(); go(() => post(t)); } };
}

/* ---------------- web version: getting a save in, keeping it private ---------------- */
const HOWTO = `<ol class="steps"><li><b>Idleon Efficiency:</b> load your account, open <em>Raw Data</em>, press <em>Copy Raw JSON</em>.</li><li><b>IdleonToolbox or another tool:</b> use its copy or export option for your raw save JSON.</li><li>Come back here and press <b>Paste save</b> at the top, or drop the file below.</li></ol>`;
function webSaves() {
  const R = S.R;
  view.innerHTML = `${R.empty ? `<section class="hero welcome"><div class="hl"><p class="eye">Your account, explained</p><h1>Paste your IdleOn save to start</h1><p class="lead">A daily plan sized to the time you have, every system on one page each, and for any item: who holds it and where it drops. Everything runs in this browser. Your save is never uploaded.</p><p><button class="btn" data-a="clip">Paste save from clipboard</button> <button class="btn ghost" data-a="file">Choose file</button> <a class="link" href="#/about">How it works</a></p></div></section>` : '<h1>Saves</h1>'}
  <div class="cols even"><section class="blk"><h3>${glyph('scroll')}Get your save JSON</h3>${HOWTO}<p class="note">Add a new save whenever you like. Each one is kept, so the app can show what moved.</p></section>
  <section class="blk"><h3>${glyph('bag')}Paste or drop</h3><div class="drop"><textarea aria-label="Save JSON" placeholder="Paste the whole JSON, or drop a .json file here"></textarea><p><button class="btn" data-a="paste">Add this save</button> <button class="btn ghost" data-a="file">Choose file</button><input type="file" accept=".json,.txt" hidden></p></div></section></div>
  ${R.empty ? '' : `<section class="blk"><h3>Stored in this browser</h3><table><tbody>${[...(R.history || [])].reverse().slice(0, 30).map((h) => `<tr><td>${day(h.time)}</td><td class="r">Tome ${h.total.toLocaleString('en-US')}</td></tr>`).join('')}</tbody></table></section>`}
  <section class="blk"><h3>${glyph('lock')}Your data</h3><p class="note">Saves, ticks and settings are kept in this browser's storage on this device only. Clearing site data removes them.</p><p><button class="btn ghost" data-a="export">Download a backup</button> <button class="btn ghost" data-a="import">Restore a backup</button> <button class="btn ghost danger" data-a="wipe">Delete everything</button><input type="file" accept=".json" hidden data-restore="1"></p></section>`;
  const go = async (fn, b) => { if (b) b.disabled = true; try { const r = await fn(); toast(r.changed === false ? 'That save was already stored.' : `Saved. ${r.characters.length} characters, ${day(r.time)}.`); await load(); location.hash = '#/'; route(); } catch (e) { toast(e.message); } finally { if (b) b.disabled = false; } };
  const post = (text) => api('api/import', { method: 'POST', body: text });
  view.onclick = async (e) => {
    const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return;
    if (a === 'paste') { const v = $('textarea', view).value.trim(); v ? go(() => post(v), e.target) : toast('Paste your save first.'); }
    if (a === 'clip') $('#paste').click();
    if (a === 'file') $('input[type=file]:not([data-restore])', view).click();
    if (a === 'import') $('input[data-restore]', view).click();
    if (a === 'export') { const d = await api('api/export'); const url = URL.createObjectURL(new Blob([JSON.stringify(d)], { type: 'application/json' })); const l = document.createElement('a'); l.href = url; l.download = `idleon-advisor-backup-${new Date().toISOString().slice(0, 10)}.json`; l.click(); setTimeout(() => URL.revokeObjectURL(url), 2000); }
    if (a === 'wipe' && confirm('Delete every save, tick and setting this site keeps in this browser? This cannot be undone.')) { await api('api/wipe', { method: 'POST' }); S.lex = null; S.lexRe = null; await load(); toast('Everything is deleted.'); route(); }
  };
  view.onchange = async (e) => {
    const f = e.target.files?.[0]; if (!f) return; const t = await f.text(); e.target.value = '';
    if (e.target.hasAttribute('data-restore')) { try { const d = JSON.parse(t); if (d.app !== 'idleon-advisor') throw new Error('not a backup'); for (const s of d.saves || []) await post(s.json); if (d.user) await saveUser(d.user); await load(); toast(`Restored ${(d.saves || []).length} saves.`); route(); } catch (x) { toast('That is not a backup from this app.'); } return; }
    go(() => post(t));
  };
  const d = $('.drop', view);
  d.ondragover = (e) => { e.preventDefault(); d.classList.add('over'); }; d.ondragleave = () => d.classList.remove('over');
  d.ondrop = async (e) => { e.preventDefault(); d.classList.remove('over'); const f = e.dataTransfer.files[0]; if (f) { const t = await f.text(); go(() => post(t)); } };
}
function about() {
  view.innerHTML = `<h1>How it works</h1><div class="how">${[
    ['Private by design', 'There is no server. The page runs in your browser and keeps your saves in its own storage on this device. Nothing is uploaded, and there are no accounts, ads or trackers.'],
    ['What it reads', 'The raw save JSON that IdleOn tools export. It reads it the way the community tools do, and never changes anything in your game.'],
    ['What it tells you', 'Where your account is behind, three systems to focus on, a daily list sized to the time you have, and for any item who holds it and where it drops.'],
    ['Where the knowledge comes from', 'Game data from IdleonToolbox (GPL-3.0), tier ideas from IdleOn AutoReview, and the community wiki and guides. Each page lists the guides it used.'],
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
  if (e.kind === 'item') body = `<div class="dtot"><b>${fmt(e.total)}</b><span>owned</span></div>${list('Who has it', e.holders, (h) => `<div class="hrow">${h.i < 0 ? `<span class="slot">${glyph('bag')}</span>` : face(h.i)}<span><b>${esc(h.who)}</b><small>${esc(h.where)}</small></span><b class="r">${fmt(h.qty)}</b></div>`) || '<section><h4>Who has it</h4><p class="empty">Nobody yet.</p></section>'}${list('Where to get it', e.sources, (s) => `<div class="srow">${sourceLine(s)}</div>`) || '<section><h4>Where to get it</h4><p class="empty">No source in the game data. It may come from an event or a quest chain.</p></section>'}${list('Used for', e.uses, (u) => R(u, `${esc(u.use)}${u.qty ? `, ${fmt(u.qty)}` : ''}`))}`;
  else if (e.kind === 'monster') body = `<div class="dfacts">${e.place ? `<span>${glyph('pin')}${e.place.map != null ? `<button class="lnk" data-e="map:${e.place.map}">${esc(e.place.place)}</button>` : esc(e.place.place)}${e.place.w ? ` W${e.place.w}` : ''}</span>` : ''}${e.hp ? `<span>HP ${fmt(e.hp)}</span>` : ''}${e.respawn ? `<span>Respawn ${fmt(e.respawn)}s</span>` : ''}${e.kills != null ? `<span>Your kills ${fmt(e.kills)}</span>` : ''}</div>${list('Parked here', e.here, (h) => `<div class="hrow">${face(h.i)}<b>${esc(h.who)}</b></div>`)}${list('Drops', e.drops, (d) => R(d, d.per ? `${PER(d.per)} before Drop Rate` : ''))}`;
  else if (e.kind === 'map') body = `<div class="dfacts">${e.world ? `<span>World ${e.world}</span>` : ''}</div>${list('Characters here', e.here, (h) => `<div class="hrow">${face(h.i)}<b>${esc(h.who)}</b></div>`)}${list('Mobs', e.mobs, (m) => R(m))}${list('Critters to trap', e.traps, (m) => R(m))}${list('Observations', e.observations, (o) => `<div class="hrow"><span class="slot">${glyph('target')}</span><span><b>${esc(o.name)}</b><small>Research LV ${o.lv}</small></span></div>`)}${list('People', e.npcs, (m) => R(m))}${list('Roads to', e.roads, (m) => R(m))}`;
  else body = `${list('Needs', [...e.needs, ...e.mats, ...e.wants], (m) => R(m, m.qty ? fmt(m.qty) : ''))}${list('Gives', e.gives, (m) => R(m, m.qty ? fmt(m.qty) : ''))}${list('From', e.from, (m) => R(m))}`;
  el.innerHTML = `<div class="dh"><button class="ib" data-d="back" aria-label="Back" ${back.length ? '' : 'hidden'}>${glyph('arrow', 'flip')}</button>${slot({ ...e, qty: undefined }, 'huge')}<div><b>${esc(e.name)}</b><small>${esc(e.cat)}</small></div><button class="ib" data-d="close" aria-label="Close">${glyph('x')}</button></div><div class="db">${e.desc ? `<p class="desc">${esc(e.desc)}</p>` : ''}${body}</div>`;
  el.hidden = false; document.body.classList.add('hasdrawer'); $('.db', el).scrollTop = 0; $('[data-d=close]', el).focus({ preventScroll: true });
}
function closeDrawer() { drawer.tok = null; const el = $('#drawer'); if (el.hidden) return; el.hidden = true; back.length = 0; drawer.id = null; document.body.classList.remove('hasdrawer'); opener?.isConnected && opener.focus({ preventScroll: true }); }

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
document.addEventListener('visibilitychange', () => { if (!document.hidden && S.R && !S.R.empty) refresh(); });
function listen() {
  // another tab changed the data: show it here too
  if (WEB) { addEventListener('advisor-changed', () => refresh()); return; }
  events = new EventSource('/api/events');
  events.addEventListener('sync', (e) => { S.SY = JSON.parse(e.data); drawSync(); });
  events.addEventListener('hello', (e) => { if (S.R && S.R.key && S.R.key !== JSON.parse(e.data)) refresh(); });
  events.addEventListener('user', () => S.R && refresh());
  events.addEventListener('save', () => refresh('New save read. Advice updated.'));
  events.onerror = () => { S.SY = { ...S.SY, state: 'gone', message: 'The tracker is not running. Open it again with Open Tracker.cmd.' }; drawSync(); };
}
async function play(b) { b.disabled = true; try { const r = await api('/api/play', { method: 'POST' }); toast(r.note || 'Starting IdleOn. Your save syncs once you are signed in.'); } catch (e) { toast(e.message); } finally { b.disabled = false; } }
$('#sync').onclick = async (e) => { const b = e.target.closest('[data-s]'); if (!b) return; if (b.dataset.s === 'play') return play(b); b.disabled = true; try { const r = await api('/api/live', { method: 'POST' }); toast(r.changed ? 'New save read.' : 'Nothing new since the last read.'); } catch (x) { toast(x.message); } b.disabled = false; };
// Sends only what changed. Returns false, and says so, when it could not be stored.
const saveUser = async (patch) => { edits++; try { await api('/api/user', { method: 'POST', body: JSON.stringify(patch) }); return true; } catch (x) { toast('Could not save that: ' + x.message); return false; } };

document.addEventListener('click', async (e) => {
  const t = e.target;
  if (t.matches?.('.quest input')) { e.stopPropagation(); return; }
  const d = t.closest?.('[data-d]'); if (d) { if (d.dataset.d === 'close') closeDrawer(); else if (back.length) { const id = back.pop(); drawer(id, false); } return; }
  const ent = t.closest?.('[data-e]'); if (ent) { e.preventDefault(); drawer(ent.dataset.e); return; }
  const m = t.closest?.('[data-m]'); if (m) { if (await saveUser({ minutes: Number(m.dataset.m) })) refresh(null, true); return; }
  const u = t.closest?.('[data-undo]'); if (u) { if (await saveUser({ done: { [u.dataset.undo]: null } })) refresh(null, true); return; }
  const us = t.closest?.('[data-unskip]'); if (us) { e.preventDefault(); if (await saveUser({ skip: { [us.dataset.unskip]: null } })) refresh('Back on the list.', true); return; }
  const sk = t.closest?.('[data-skip]'); if (sk) { e.preventDefault(); if (await saveUser({ skip: { [sk.dataset.skip]: { until: Date.now() + 14 * 864e5, title: sk.dataset.name } } })) refresh(`${sk.dataset.name} is set aside for two weeks.`, true); return; }
  const f = t.closest?.('.filter [data-f]'); if (f) { const box = f.closest('.blk'); $$('.filter button', box).forEach((b) => b.setAttribute('aria-pressed', String(b === f))); $$('.tile', box).forEach((x) => (x.hidden = f.dataset.f !== 'all' && x.dataset.s !== f.dataset.f)); return; }
  if (!$('#drawer').hidden && !t.closest?.('#drawer')) closeDrawer();
});
document.addEventListener('change', async (e) => {
  const d = e.target.closest?.('.quest'); if (!d || e.target.type !== 'checkbox') return;
  const c = e.target, { id, title, kind, minutes, system } = d.dataset;
  d.classList.toggle('done', c.checked);
  const ok = await saveUser(c.checked ? { done: { [id]: { t: Date.now(), title, kind, minutes: Number(minutes) || 0, system } } } : { done: { [id]: null } });
  if (!ok) { c.checked = !c.checked; d.classList.toggle('done', c.checked); return; }
  setTimeout(() => refresh(null, true), 350);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeDrawer();
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); location.hash = '#/bag'; setTimeout(() => $('#bq')?.focus(), 60); }
});
const tipAt = (t, x, y) => { const el = $('#tip'); if (!t || !t.dataset.tip) { el.hidden = true; return; } el.textContent = t.dataset.tip; el.hidden = false; el.style.left = Math.max(8, Math.min(innerWidth - el.offsetWidth - 10, x + 14)) + 'px'; el.style.top = Math.min(innerHeight - el.offsetHeight - 10, y + 18) + 'px'; };
document.addEventListener('pointermove', (e) => tipAt(e.target.closest?.('[data-tip]'), e.clientX, e.clientY));
document.addEventListener('focusin', (e) => { const t = e.target.closest?.('[data-tip]'); if (t && e.target.matches(':focus-visible')) { const r = t.getBoundingClientRect(); tipAt(t, r.left, r.bottom); } else tipAt(null); });

function route(quiet) {
  if (!S.R) return;
  const [p, id] = location.hash.replace(/^#\/?/, '').split('/');
  view.onclick = view.oninput = view.onchange = null; $('#tip').hidden = true;
  if (S.R.empty && !['saves', 'about'].includes(p)) { location.hash = '#/saves'; return; }
  if (!quiet) { keep = null; closeDrawer(); delete view.dataset.b; }
  boardPage.t = null; drawNav();
  const pages = { about, '': today, more, progress, characters, bag, worlds, world: () => worldPage(id), board: () => boardPage(decodeURIComponent(id || '')), actions, tome: tomePage, saves, update: saves, plan: actions, standing: progress, systems: worlds };
  (pages[p || ''] || today)();
  if (!quiet) { scrollTo(0, 0); if (route.was != null) view.focus({ preventScroll: true }); }
  route.was = location.hash;
}
addEventListener('hashchange', () => route());
// One click: whatever save is on the clipboard goes in.
$('#paste').onclick = async (e) => {
  const b = e.currentTarget; b.disabled = true;
  try {
    const text = (await navigator.clipboard.readText()).trim();
    if (!text) { toast('The clipboard is empty. Copy your save JSON first.'); return; }
    const r = await api('/api/import', { method: 'POST', body: text });
    toast(r.changed === false ? 'That save is already in.' : `Save added: ${day(r.time)}.`);
    await refresh(null, true);
  } catch (x) { toast(/permission|denied|not allowed/i.test(x.message) ? 'The browser blocked the clipboard. Use Saves and sync to paste it there.' : x.message); }
  finally { b.disabled = false; }
};
$('#find').onclick = () => { location.hash = '#/bag'; setTimeout(() => $('#bq')?.focus(), 60); };
listen();
setInterval(drawSync, 6e4); setInterval(() => { if (!document.hidden && S.R) refresh(); }, 30 * 6e4);
try { await load(); route(); } catch (e) { view.innerHTML = `<h1>Could not read your saves</h1><p>${esc(e.message)}</p><p>Trying again in a few seconds.</p>`; const again = setInterval(async () => { try { await load(); route(); clearInterval(again); } catch { /* keep trying */ } }, 5000); }
