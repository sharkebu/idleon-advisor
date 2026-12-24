// The calculators that start from your own account: where a stat comes from and what raises it, and the best Jelly layout.
import { $, S, esc, fmt, glyph, pic, face } from './core.js';
import { G, ME, img, view, saved, keep, search, picker, who } from './library.js';
import { dropList, killsFor } from './calc.js';
import { CELLS, SHAPE, W, board, fromSave, covers, rate, search as layouts, bossHp } from './jelly.js';

const big = (v) => (v >= 1e12 ? `${(v / 1e12).toFixed(2)}T` : v >= 1e9 ? `${(v / 1e9).toFixed(2)}B` : v >= 1e6 ? `${(v / 1e6).toFixed(2)}M` : fmt(Math.round(v)));
const X = (v) => `\u00d7${v < 1000 ? v.toFixed(1) : fmt(Math.round(v))}`, P = (g) => `+${(g * 100).toFixed(g < 0.01 ? 2 : g < 0.1 ? 1 : 0)}%`;
const STAT = { drop: ['Drop Rate', 'Every direct drop falls this many times as often as its base chance.'], exp: ['Class EXP', 'The EXP of a monster is multiplied by this for your class level.'] };
const up = '<a class="up" href="#/tools">Calculators</a>';
const boost = () => S.R.brief?.boost;

export function headline(k) {
  if (k === 'jelly') return ME?.jelly ? [`Operation ${ME.jelly.op + 1}`, `${fromSave(ME.jelly).length} cells placed`] : null;
  const c = [...(boost()?.chars || [])].sort((a, b) => b[k].total - a[k].total)[0]; return c ? [X(c[k].total), who(c.i)] : null;
}

/* ---------------- a stat: what it is made of, what raises it ---------------- */
const rowName = (u) => { const v = u.wiki && G.k[u.wiki[0]]?.[u.wiki[1]]; return u.name || v?.n || String(u.n).replace(/_/g, ' '); };
const rowPic = (u) => (u.icon ? `<span class="slot">${pic(u.icon, 'item')}</span>` : u.wiki && G.k[u.wiki[0]]?.[u.wiki[1]] ? img(u.wiki[0], u.wiki[1], G.k[u.wiki[0]][u.wiki[1]]) : u.page && S.R.boards?.find((b) => b.id === u.page)?.icon ? `<span class="slot">${pic(S.R.boards.find((b) => b.id === u.page).icon, 'system')}</span>` : `<span class="slot">${glyph(u.fam === 'arcmap' ? 'map' : 'target')}</span>`);
function step(u) {
  if (u.fam === 'card') { const off = G.k.card[u.off]?.n; return off ? `instead of ${esc(off)}` : 'in the free place'; }
  if (u.fam === 'gear') { const off = G.k.item[u.off]?.n; return off ? `instead of ${esc(off)}` : 'in the free place'; }
  if (u.fam === 'charm' || u.fam === 'tomequest' || u.from == null) return '';
  if (u.fam === 'golems' || u.fam === 'gloomies') return `win number ${u.to}`;
  return u.from > 0 ? `level ${fmt(u.from)} to ${fmt(u.to)}` : u.to === 1 ? 'open it' : `up to level ${fmt(u.to)}`;
}
const curse = (u) => (u.fam === 'prayer' && u.curse ? (G.k.prayer[u.n]?.d.match(/Curse: (.*)/) || [])[1]?.replace('{', fmt(u.curse || 0)) : '');
export function statPage(arg) {
  const parts = location.hash.replace(/^#\/?/, '').split('/'), k = STAT[parts[2]] ? parts[2] : 'drop', b = boost(), [name, what] = STAT[k];
  const top = `${up}<h1>${name}</h1>`;
  if (!b) { view().innerHTML = `${top}<p>This one asks the formula of the game itself, so it needs IdleOn from Steam on the same PC as the tracker. The web version cannot do it yet. The Jelly layout works everywhere.</p>`; return; }
  const wait = b.state === 'busy' ? 'Working on your newest save. It takes a minute or two.' : b.state === 'failed' ? `The newest save could not be worked out: ${esc(b.error || '')}` : b.old ? 'These numbers are from an earlier save. They follow within the hour.' : '';
  if (!b.chars.length) { view().innerHTML = `${top}<p>${wait || 'Starting. The first answer takes a few minutes, right after the damage page.'}</p>`; return; }
  const best = [...b.chars].sort((x, y) => y[k].total - x[k].total)[0], c = b.chars.find((v) => String(v.i) === parts[3]) || best, st = c[k], key = `advisor-plan-${k}`;
  // the hidden Tome bonus is a job for today only with the seven pages in hand
  const pages = ME?.held?.Quest84 || 0, fit = (u) => (u.fam === 'tomequest' ? Object.assign(u, { free: pages >= 7, have: `You hold ${pages} now.` }) : u);
  const all = [...st.ups, ...b.shared[k]].map(fit).sort((x, y) => y.gain - x.gain), free = all.filter((u) => u.free && u.gain >= 0.0005), rest = all.filter((u) => !u.free && u.gain >= 0.001), small = all.filter((u) => !free.includes(u) && !rest.includes(u));
  const pid = (u) => (b.shared[k].includes(u) ? u.id : `${c.i}/${u.id}`), plan = new Set(saved(key, []));
  const row = (u) => { const cu = curse(u), s = step(u); return `<li><label><input type="checkbox" data-u="${esc(pid(u))}" ${plan.has(pid(u)) ? 'checked' : ''} aria-label="Add ${esc(rowName(u))} to the sum">${rowPic(u)}<span><b>${esc(rowName(u))}</b>${s ? `<i>${s}</i>` : ''}<small>${esc(u.how)}${u.have ? ` ${u.have}` : ''}${cu ? ` Curse: ${esc(cu)}` : ''}</small></span></label><em>${P(u.gain)}${u.full ? `<small>${P(u.full)} at its top</small>` : ''}</em>${u.page ? `<a class="go" href="#/board/${u.page}" aria-label="Open ${esc(rowName(u))}">${glyph('arrow')}</a>` : '<span class="go"></span>'}</li>`; };
  const widest = st.from[0]?.share || 1;
  view().innerHTML = `${top}<p>${what}</p>${wait ? `<p class="small">${wait}</p>` : ''}
    <nav class="whos" aria-label="Characters">${b.chars.map((v) => `<a href="#/tools/stats/${k}/${v.i}" ${v.i === c.i ? 'aria-current="true"' : ''} data-tip="${who(v.i)}">${face(v.i)}<span>${X(v[k].total)}</span></a>`).join('')}</nav>
    <div class="gauge"><div><small>${who(c.i)} now</small><b>${X(st.total)}</b></div><div id="then"></div>${k === 'drop' ? '<div id="aim"></div>' : ''}</div>
    ${free.length ? `<h2 class="th">You can do these today</h2><ul class="lifts">${free.map(row).join('')}</ul>` : ''}
    <h2 class="th">Worth building towards</h2><ul class="lifts">${rest.map(row).join('')}</ul>
    ${small.length ? `<details class="easy"><summary>${small.length} that barely move it now</summary><ul class="lifts">${small.map(row).join('')}</ul></details>` : ''}
    <p class="small">Sorted by size, not by price. Each gain was worked out on its own, with the rest of your account as it is.</p>
    <h2 class="th">Where it comes from</h2><p class="small">How much you would lose without each one. They multiply each other, so this adds up to more than 100%.</p>
    <ol class="mades">${st.from.filter((f) => f.share >= 0.005).map((f) => `<li><span>${esc(f.name)}</span><i><u style="width:${Math.max(1, f.share / widest * 100).toFixed(1)}%"></u></i><b>${(f.share * 100).toFixed(f.share < 0.1 ? 1 : 0)}%</b></li>`).join('')}</ol>
    ${b.lacks.length ? `<p class="small">Your saves carry no ${esc(b.lacks.join(' or '))}, so those bonuses are missing.</p>` : ''}`;
  const sum = () => all.filter((u) => plan.has(pid(u))).reduce((a, u) => a * (1 + u.gain), 1);
  const aim = () => { const m = sum(), n = all.filter((u) => plan.has(pid(u))).length;
    $('#then').innerHTML = n ? `<small>With the ${n === 1 ? 'one' : n} you ticked, about</small><b class="good">${X(st.total * m)}</b>` : '<small>Tick what you plan to do</small><b class="off">and see the sum</b>';
    if (k !== 'drop') return; const id = saved('advisor-aim', null), el = $('#aim');
    if (!id) { if (!$('input', el)) picker(el, 'Chasing an item?', '', find, (_, i) => { keep('advisor-aim', i); aim(); }); return; }
    const l = dropList(G, id, st.total).filter((r) => !r.soft && !r.quest)[0], after = dropList(G, id, st.total * m).filter((r) => !r.soft && !r.quest)[0], nm = (G.k.item[id] || G.k.stamp[id])?.n || id;
    el.innerHTML = `<small>${esc(nm)}${l ? ` from ${esc(G.k.monster[l.id]?.n || l.id)}, 9 in 10` : ''} <button class="lnk" data-clear>change</button></small><b>${l ? `${fmt(killsFor(l.per, 0.9))}${m > 1 ? ` <span class="good">${glyph('arrow')} ${fmt(killsFor(after.per, 0.9))}</span>` : ''} <small>kills</small>` : 'No direct drop'}</b>`; };
  const find = (q) => { const can = new Set([...Object.values(G.k.monster).flatMap((m) => m.drops || []), ...Object.values(G.tables).flat()].map((d) => d[0])); return [...search('item', q, 200).l, ...search('stamp', q, 60).l].filter((r) => can.has(r[2])).slice(0, 6).map((r) => r.slice(1)); };
  view().onchange = (e) => { const id = e.target.dataset.u; if (!id) return; if (e.target.checked) plan.add(id); else plan.delete(id); keep(key, [...plan]); aim(); };
  view().onclick = (e) => { if (e.target.closest('[data-clear]')) { keep('advisor-aim', null); $('#aim').innerHTML = ''; aim(); } };
  aim();
}

/* ---------------- Jelly Operator: the best layout ---------------- */
const GOAL = { dmg: ['Most damage', 'Breaks obstructions and brings the most blood.'], hits: ['Fastest levels', 'Cells learn from every hit, so this one hits as often as it can.'] };
let found = { key: null }, showing = 'dmg';
const TARGET = [61, 64, 115, 118]; // the obstruction sits here, four slots wide and high
function draw(b, units, start) {
  const open = [...b.open, ...TARGET], xs = open.map((k) => k % W), ys = open.map((k) => Math.floor(k / W)), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), at = new Map(), was = new Set(start.map((u) => `${u.t}:${u.at}`));
  units.forEach((u, i) => covers(u.t, u.at)?.forEach((k) => at.set(k, i)));
  let out = '';
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const k = y * W + x, i = at.get(k), u = units[i]; if (k === 61) { out += `<i class="wart" style="grid-area:${y - y0 + 1}/${x - x0 + 1}/span 4/span 4"><b>${b.op + 1}</b>Obstruction</i>`; continue; } if (x >= 7 && x <= 10 && y >= 3 && y <= 6) continue; const cell = `style="grid-area:${y - y0 + 1}/${x - x0 + 1}"`; if (!b.open.has(k)) { out += `<i ${cell}></i>`; continue; } if (!u) { out += `<i class="o" ${cell}></i>`; continue; }
    const same = (q, ok = true) => ok && at.get(q) === i, edge = [same(k - W) ? '' : 't', same(k + 1, x < W - 1) ? '' : 'r', same(k + W) ? '' : 'b', same(k - 1, x > 0) ? '' : 'l'].filter(Boolean).join(' ');
    out += `<i class="c${u.t} ${edge} ${was.has(`${u.t}:${u.at}`) ? 'kept' : ''}" ${cell}>${k === u.at ? CELLS[u.t][0] : ''}</i>`; }
  return `<div class="jelly" style="--n:${x1 - x0 + 1}" role="img" aria-label="${esc(count(units).map(([t, n]) => `${n} ${CELLS[t]}`).join(', '))}">${out}</div>`;
}
const count = (units) => Object.entries(units.reduce((a, u) => ((a[u.t] = (a[u.t] || 0) + 1), a), {})).map(([t, n]) => [+t, n]);
export function jellyPage() {
  const j = ME?.jelly, top = `${up}<h1>Jelly layout</h1>`;
  if (!j) { view().innerHTML = `${top}<p>The Jelly Operator is not open in your newest save. It comes with World 7.</p>`; return; }
  const b = board(j), start = fromSave(j), now = rate(b, start), k = JSON.stringify([j.op, j.blocks, j.cells, j.lv, j.up]), m = boost()?.jelly, hp = bossHp(b.op);
  if (found.key !== k) found = { key: k };
  view().innerHTML = `${top}<p>Every way to fill your ${b.open.size} slots gives a different operation. This tries tens of thousands of them with the rules of the game and keeps the best.</p>
    <div class="seg" role="tablist">${[['now', ['As it is']], ...Object.entries(GOAL)].map(([g, [n]]) => `<button role="tab" data-g="${g}">${n}</button>`).join('')}</div><div id="jb"></div><div id="ju"></div>`;
  const drawAll = () => {
    if (!$('#jb')) return; const f = found[showing], units = showing === 'now' ? start : f?.units || start, r = rate(b, units), x = (v, w) => (w > 0 ? `\u00d7${(v / w).toFixed(2)}` : ''), dmg = m ? r.dmg * m.dmg : 0;
    view().querySelectorAll('[data-g]').forEach((v) => v.setAttribute('aria-selected', v.dataset.g === showing));
    const fig = [showing === 'now' ? ['Damage in one operation', m ? big(dmg) : 'yours now'] : ['Damage in one operation', x(r.dmg, now.dmg), m ? big(dmg) : ''], showing === 'now' ? ['Blood in one operation', m ? big(dmg * m.blood) : 'yours now'] : ['Blood in one operation', x(r.dmg, now.dmg), m ? big(dmg * m.blood) : ''], ['Hits, so cell EXP', showing === 'now' ? fmt(Math.round(r.hits)) : x(r.hits, now.hits), showing === 'now' ? '' : `${fmt(Math.round(r.hits))} hits`]];
    const boss = !m ? '' : dmg >= hp * 1.05 ? `Enough for obstruction ${b.op + 1}, which has ${big(hp)} HP.` : dmg >= hp * 0.9 ? `Close to obstruction ${b.op + 1}, which has ${big(hp)} HP. Luck decides.` : `Not enough for obstruction ${b.op + 1}, which has ${big(hp)} HP.`;
    $('#jb').innerHTML = `${showing !== 'now' ? `<p>${GOAL[showing][1]}${f?.part < 1 ? ` <span class="small">Still trying, ${Math.round((f?.part || 0) * 100)}%</span>` : f && !f.sure ? ' <span class="small">Two searches ended slightly apart, so a little more may be possible.</span>' : ''}</p>` : ''}
      <div class="jgrid">${draw(b, units, start)}<div><dl class="figs">${fig.map(([n, v, s]) => `<div><dt>${n}</dt><dd>${v}${s ? `<small>${s}</small>` : ''}</dd></div>`).join('')}</dl>${boss ? `<p>${boss}</p>` : ''}
      <ul class="cells">${count(units).map(([t, n]) => `<li><i class="c${t}">${CELLS[t][0]}</i><b>${n}</b> ${CELLS[t]}<small>level ${b.lv[t] || 0}, ${SHAPE[t].length} slot${SHAPE[t].length > 1 ? 's' : ''}</small></li>`).join('')}</ul></div></div>
      <p class="small">The letter marks the middle of a cell. ${showing === 'now' ? '' : 'Dotted cells are already where they belong. '}Real operations swing by a few percent because hits start at random.</p>`;
  };
  const upgrades = () => { if (!m || !$('#ju')) return; const units = found.dmg?.units || start, base = rate(b, units).dmg;
    const l = m.ups.map((u) => { const lv = [...j.up]; lv[u.i] = (lv[u.i] || 0) + 1; const g = rate(board({ ...j, up: lv }), units).dmg / base * (1 + u.blood) - 1; return { ...u, g, opens: u.i < 8 }; }).filter((u) => u.opens || u.g > 1e-4 || u.exp > 1e-4).sort((a, c) => Math.max(c.g, c.exp / 3) / c.cost - Math.max(a.g, a.exp / 3) / a.cost);
    $('#ju').innerHTML = l.length ? `<h2 class="th">Where the next blood goes furthest</h2><p>You hold ${big(m.held)} blood.</p><ul class="lifts">${l.map((u) => `<li><span class="slot">${pic(`JellyUpg${u.i}`, 'item')}</span><span><b>${esc(u.name)}</b><i>level ${u.lv} to ${u.lv + 1}</i><small>${big(u.cost)} blood${u.cost <= m.held ? ', you can buy it now' : ''}</small></span><em>${u.opens ? 'New cell' : u.g > 1e-4 ? `${P(u.g)}<small>${u.dmg > 0 || u.g > u.blood * 1.5 ? 'damage' : 'blood'}</small>` : `${P(u.exp)}<small>cell EXP</small>`}</em></li>`).join('')}</ul>` : ''; };
  view().onclick = (e) => { const g = e.target.closest('[data-g]')?.dataset.g; if (g) { showing = g; drawAll(); } };
  drawAll(); upgrades();
  // the search runs in short turns so the page stays alive; leaving the page stops it
  const mine = (jellyPage.turn = (jellyPage.turn || 0) + 1);
  const run = async (goal) => { if (found[goal]?.part === 1) return; let last = 0, t = performance.now(); for (const r of layouts(b, start, { goal })) { if (jellyPage.turn !== mine || !$('#jb')) return; found[goal] = r; if (performance.now() - t > 24) { await new Promise((ok) => setTimeout(ok)); t = performance.now(); } if (showing === goal && (t - last > 300 || r.part === 1)) { last = t; drawAll(); } } };
  (async () => { await run('dmg'); if (jellyPage.turn === mine) upgrades(); await run('hits'); if (jellyPage.turn === mine) drawAll(); })();
}
