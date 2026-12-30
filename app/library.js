// The library: a wiki, calculators and a builds page on our own game database (app/game.json). They work without a save;
// with one they also show what you hold and your own levels.
import { $, S, esc, fmt, api, glyph, pic, face, bar } from './core.js';
import { statPage, jellyPage, cogPage, shapesPage, headline } from './bench.js';
import { curve, ceiling, levelFor, keepLevel, fill, dropList, killsFor, craftTree } from './calc.js';

let G = null, ME = null, meKey = null;
export { G, ME, img, view, saved, keep, search, picker, who, itemLink };
const view = () => $('#view');
async function load() {
  G ||= await fetch(new URL('./game.json', import.meta.url)).then((r) => { if (!r.ok) throw new Error('The game database did not load.'); return r.json(); });
  const key = S.R?.empty ? 'none' : S.R?.time;
  if (meKey !== key) { ME = await api('/api/mine').catch(() => null); if (ME?.empty) ME = null; meKey = key; }
}
const here = (page) => location.hash.replace(/^#\/?/, '').split('/')[0] === page;
async function open(page, draw) {
  if (!G) view().innerHTML = '<div class="load"><i></i><i></i><i></i></div>';
  try { await load(); } catch (e) { if (here(page)) view().innerHTML = `<h1>Not available</h1><p>${esc(e.message)}</p>`; return; }
  if (here(page)) draw();
}

const KINDS = [
  ['The world', [['item', 'Items', 'bag'], ['monster', 'Monsters', 'sword'], ['map', 'Maps', 'map'], ['person', 'People and quests', 'people'], ['card', 'Cards', 'book'], ['set', 'Armor sets', 'lock']]],
  ['Characters', [['class', 'Classes', 'people'], ['talent', 'Talents', 'star'], ['sign', 'Star signs', 'star'], ['prayer', 'Prayers', 'moon'], ['box', 'Post Office boxes', 'bag'], ['companion', 'Companions', 'people']]],
  ['Account', [['stamp', 'Stamps', 'list'], ['statue', 'Statues', 'trophy'], ['bubble', 'Bubbles', 'bolt'], ['vial', 'Vials', 'bolt'], ['sigil', 'Sigils', 'star'], ['arcade', 'Arcade bonuses', 'target'], ['bribe', 'Bribes', 'bag'], ['guild', 'Guild bonuses', 'people'], ['vault', 'Upgrade Vault', 'lock'], ['achievement', 'Achievements', 'trophy'], ['gem', 'Gem shop', 'star']]],
  ['Later worlds', [['building', 'Buildings', 'home'], ['shrine', 'Shrines', 'home'], ['atom', 'Atoms', 'target'], ['saltlick', 'Salt Lick', 'star'], ['meal', 'Meals', 'star'], ['chip', 'Lab chips', 'bolt'], ['jewel', 'Lab jewels', 'star'], ['god', 'Gods', 'moon'], ['artifact', 'Artifacts', 'trophy'], ['grimoire', 'Grimoire', 'book'], ['tesseract', 'Tesseract', 'target'], ['compass', 'Compass', 'map'], ['armory', 'Royal Armory', 'sword']]],
];
const LABEL = Object.fromEntries(KINDS.flatMap(([, l]) => l.map(([k, n, g]) => [k, { n, g }])));
const L4 = 'OGPY';
const icon = (k, id, v) => ({ item: id, stamp: id, monster: G.k.card[id]?.raw, talent: `UISkillIcon${id}`, bubble: `aUpgrades${L4[String(id)[0]]}${String(id).slice(2)}`, statue: v.raw, prayer: `Prayer${id}`, card: v.raw, meal: `CookingM${id}`, class: `ClassIcons${id}`, artifact: `Arti${id}`, chip: `ConsoleChip${id}`, jewel: `ConsoleJwl${id}`, atom: `Atom${id}`, building: `ConTower${id}`, vault: `VaultUpg${id}`, grimoire: `GrimoireUpg${id}`, tesseract: `ArcaneUpg${id}`, compass: `CompassUpg${id}`, gem: id, saltlick: v.raw, vial: v.of?.[0] }[k] || '');
const img = (k, id, v) => { const i = icon(k, id, v); return `<span class="slot">${i ? pic(i, k === 'monster' ? 'monster' : k === 'class' ? 'char' : 'item') : glyph(LABEL[k]?.g || 'star')}</span>`; };
const link = (k, id, extra = '') => { const v = G.k[k]?.[id]; return v ? `<a class="lib" href="#/wiki/${k}/${encodeURIComponent(id)}">${img(k, id, v)}<span><b>${esc(v.n)}</b>${extra ? `<small>${extra}</small>` : ''}</span></a>` : `<span class="lib"><span class="slot">${glyph('bag')}</span><span><b>${esc(String(id).replace(/_/g, ' '))}</b>${extra ? `<small>${extra}</small>` : ''}</span></span>`; };
const itemLink = (id, extra) => link(G.k.item[id] ? 'item' : G.k.stamp[id] ? 'stamp' : 'item', id, extra);
const about = (k, v) => (v.f && ['talent', 'class'].includes(k) ? fill(v.d, null) : ['set', 'chip', 'card'].includes(k) && v.f ? fill(v.d, v.f[0]) : v.d ? fill(v.d, null) : k === 'item' ? [v.t, v.lv ? `LV ${v.lv}` : ''].filter(Boolean).join(', ') : k === 'monster' ? `${v.hp ? `${fmt(v.hp)} HP` : ''}${v.at?.length ? `, ${G.k.map[v.at[0]]?.n || ''}` : ''}` : k === 'map' ? `World ${v.w}` : k === 'person' ? `${v.quests.length} quest${v.quests.length === 1 ? '' : 's'}` : k === 'box' ? v.parts.map((p) => fill(p.d, null)).join(', ') : '');
const search = (kind, q, max = 60) => {
  const w = q.toLowerCase().split(/\s+/).filter(Boolean), out = [];
  for (const k of kind ? [kind] : Object.keys(LABEL)) for (const [id, v] of Object.entries(G.k[k] || {})) { const n = v.n.toLowerCase(), all = `${n} ${(v.d || '').toLowerCase()} ${(v.t || '').toLowerCase()} ${(v.u || []).map((u) => u[0]).join(' ').toLowerCase()}`; if (w.every((x) => all.includes(x))) out.push([w.every((x) => n.includes(x)) ? (n.startsWith(w[0] || '') ? 0 : 1) : 2, k, id, v]); }
  return { n: out.length, l: (q ? out.sort((a, b) => a[0] - b[0] || a[3].n.length - b[3].n.length) : out).slice(0, max) };
};

/* ---------------- wiki ---------------- */
export function wiki(kind, id) { open('wiki', () => (id != null && G.k[kind]?.[id] ? entry(kind, id) : browse(LABEL[kind] ? kind : ''))); }
const Q = {};
export const askWiki = (q) => { Q[''] = q; };
function browse(kind) {
  const el = view(); let max = 60;
  el.innerHTML = `${kind ? `<a class="up" href="#/wiki">Wiki</a>` : ''}<h1>${kind ? LABEL[kind].n : 'Wiki'}</h1><label class="bigsearch">${glyph('search')}<input type="search" id="wq" placeholder="${kind ? `Search ${Object.keys(G.k[kind]).length} entries` : 'Name or effect, e.g. drop rate'}" aria-label="Search the wiki" value="${esc(Q[kind] || '')}" autocomplete="off"></label><div id="wr"></div>
    ${kind ? '' : `<div class="shelves">${KINDS.map(([t, l]) => `<section><h2>${t}</h2><ul>${l.map(([k, n]) => `<li><a href="#/wiki/${k}">${n}</a><span>${Object.keys(G.k[k] || {}).length}</span></li>`).join('')}</ul></section>`).join('')}</div>`}
    <p class="small">Read from the game files of ${esc(G.built)}. The game and its texts belong to Lavaflame2.</p>`;
  const run = () => { const q = Q[kind] || '', r = kind || q.length > 1 ? search(kind, q, max) : null; $('#wr').innerHTML = r ? `<p class="small">${r.n} found</p><div class="libs">${r.l.map(([, k, i, v]) => link(k, i, esc(`${kind ? '' : `${LABEL[k].n}. `}${about(k, v)}`.slice(0, 110)))).join('')}</div>${r.n > r.l.length ? '<button class="btn ghost" data-more>Show more</button>' : ''}` : ''; };
  let t; el.oninput = (e) => { if (e.target.id === 'wq') { Q[kind] = e.target.value; max = 60; clearTimeout(t); t = setTimeout(run, 120); } };
  el.onclick = (e) => { if (e.target.closest('[data-more]')) { max += 120; run(); } };
  run();
}
const facts = (l) => `<dl class="facts2">${l.filter((v) => v && v[1] != null && v[1] !== '').map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
const part = (t, l, f, cap = 40) => (l?.length ? `<section class="lpart"><h2>${t}</h2><div class="libs">${l.slice(0, cap).map(f).join('')}</div>${l.length > cap ? `<p class="small">and ${l.length - cap} more</p>` : ''}</section>` : '');
const pct = (p) => (p >= 1 ? `${+p.toFixed(1)} per kill` : p >= 0.01 ? `${+(p * 100).toFixed(1)}%` : `1 in ${fmt(Math.round(1 / p))}`);
function entry(k, id) {
  const v = G.k[k][id], own = ME?.lv?.[k]?.[id], held = ['item', 'stamp'].includes(k) ? ME?.held?.[id] : null, out = [];
  if (k === 'item' || k === 'stamp') {
    out.push(facts([['Type', esc(v.t)], ['Level', v.lv], ['Class', esc(v.cls)], ...(v.s || []).map(([n, x]) => [n, fmt(x)]), ...(v.u || []).map(([n, x]) => ['Bonus', `${esc(n)} ${n.startsWith('%') ? `+${x}%` : `+${x}`}`.replace('% ', '')]), ['Upgrade slots', v.up], ['Sells for', v.sell ? fmt(v.sell) : ''], ['You hold', held ? fmt(held) : ME ? '0' : '']]));
    if (v.craft) out.push(part(`Recipe, Anvil tab ${v.craft.tab}, Smithing LV ${v.craft.lv}`, v.craft.of, ([m, q]) => itemLink(m, `${fmt(q)}${ME ? `, you hold ${fmt(ME.held[m] || 0)}` : ''}`)), `<p><a class="btn ghost sm" href="#/tools/craft/${encodeURIComponent(id)}">Plan this craft</a></p>`);
    if (v.mat && G.k.item[v.mat]) out.push(part('Upgraded with', [v.mat], (m) => itemLink(m)));
    const d = dropList(G, id); out.push(part('Dropped by', d, (r) => link('monster', r.id, `${r.soft ? 'rare, from a table' : pct(r.per)}${r.quest ? ', only for a quest' : ''}`), 12));
    if (d.length) out.push(`<p class="small">Chance before Drop Rate. <a class="lnk" href="#/tools/drops/${encodeURIComponent(id)}">Work it out with yours</a></p>`);
    if (v.shop) out.push(facts(v.shop.map(([m, q]) => ['Sold in', `${esc(G.k.map[m]?.n || `World ${Math.floor(m / 50) + 1}`)}, ${fmt(q)} a day`])));
    out.push(part('Used to craft', Object.entries(G.k.item).filter(([, x]) => x.craft?.of.some(([m]) => m === id)), ([i, x]) => itemLink(i, `needs ${fmt(x.craft.of.find(([m]) => m === id)[1])}`)));
    if (v.set) out.push(part('Part of', [v.set], (x) => link('set', x, esc(about('set', G.k.set[x] || {})))));
  } else if (k === 'monster') {
    out.push(facts([['HP', fmt(v.hp)], ['EXP', fmt(v.xp)], ['Damage', fmt(v.dmg)], ['Defence', fmt(v.def)], ['Respawn', `${v.re}s`]]), part('Lives in', v.at, (m) => link('map', m, `World ${Math.floor(m / 50) + 1}`)));
    const flat = (v.drops || []).filter(([i]) => !G.tables[i]), tabs = (v.drops || []).filter(([i]) => G.tables[i]);
    out.push(part('Drops', flat, ([i, c, q, quest]) => itemLink(i, `${pct(c)}${q > 1 && q < 1e5 ? `, x${fmt(q)}` : ''}${quest ? ', only for a quest' : ''}`)));
    for (const [t, c] of tabs) out.push(`<details class="fold"><summary>Rare drop table, ${pct(c)} (${G.tables[t].length} entries)</summary><div class="libs">${G.tables[t].map(([i, x]) => (G.tables[i] ? `<span class="lib"><span class="slot">${glyph('list')}</span><span><b>Another table</b><small>${pct(c * x)}</small></span></span>` : itemLink(i, pct(c * x)))).join('')}</div></details>`);
    if (G.k.card[id]) out.push(part('Card', [id], (c) => link('card', c, esc(about('card', G.k.card[c])))));
  } else if (k === 'map') {
    out.push(facts([['World', v.w]]), part('Monster', v.mob ? [v.mob] : [], (m) => link('monster', m, `${fmt(G.k.monster[m]?.hp || 0)} HP`)), part('Leads to', v.to, (m) => link('map', m)));
  } else if (k === 'person') {
    out.push(...v.quests.map((q, i) => `<details class="fold" ${i ? '' : 'open'}><summary>${i + 1}. ${esc(q.n)}</summary><p>${esc(q.d)}</p>${part('Bring', q.need, ([m, n]) => itemLink(m, `${fmt(n)}${ME ? `, you hold ${fmt(ME.held[m] || 0)}` : ''}`))}${part('Reward', q.gives, ([m, n]) => (/^Experience/.test(m) ? `<span class="lib"><span class="slot">${glyph('star')}</span><span><b>EXP</b><small>${fmt(n)}</small></span></span>` : itemLink(m, fmt(n))))}</details>`));
  } else if (k === 'class') {
    out.push(facts([['Path', esc((v.way || [v.n]).join(', '))], ['Family bonus', esc(fill(v.d, null))]]), ...v.tabs.map((t) => part(esc(t.n), t.l.filter((i) => G.k.talent[i]), (i) => link('talent', i, esc(fill(G.k.talent[i].d, null).slice(0, 90))))));
  } else if (k === 'card') out.push(facts([['Per card level', fill(v.d, v.f[0])], ['Cards for the first star', v.per]]), part('Dropped by', dropList(G, v.raw), (r) => link('monster', r.id, pct(r.per)), 8));
  else if (k === 'set') out.push(part('Pieces', v.of, (m) => itemLink(m, ME?.held[m] ? 'you hold one' : '')));
  else if (k === 'companion' && G.k.monster[v.mob]) out.push(part('Monster', [v.mob], (m) => link('monster', m)));
  else out.push(facts([['Class', esc(v.cls)], ['Where', esc(v.t)], ['Maximum level', v.max > 1 && v.max < 9e5 ? v.max : ''], ['From wave', v.wave], ['Cost', v.cost ? fmt(v.cost) : ''], ['More per purchase', v.more ? fmt(v.more) : ''], ['Reward', esc(v.reward)], ['Cooldown', v.atk?.cd ? `${v.atk.cd}s` : ''], ['Mana', v.atk?.mana]]), part('Upgraded with', v.of, (m) => itemLink(m, ME ? `you hold ${fmt(ME.held[m] || 0)}` : '')));
  const curved = !['set', 'chip', 'card', 'class'].includes(k) && (v.f || v.parts);
  const lvs = k === 'talent' ? Math.max(0, ...(ME?.talents || []).map((c) => +c.lv[id] || 0)) : own;
  view().innerHTML = `<a class="up" href="#/wiki/${k}">${LABEL[k].n}</a><header class="ent">${img(k, id, v).replace('"slot"', '"slot giant"')}<div><h1>${esc(v.n)}</h1>${v.d && !['card', 'class'].includes(k) ? `<p>${esc(about(k, v))}</p>` : ''}${v.say ? `<p class="small">${esc(v.say)}</p>` : ''}</div></header>${out.filter(Boolean).join('')}${curved ? `<section class="lpart"><h2>By level</h2><div id="gr"></div></section>` : ''}`;
  if (curved) growth($('#gr'), v, lvs || 0);
}

/* ---------------- one bonus by level ---------------- */
function growth(el, v, mine) {
  const parts = v.parts || [{ d: v.d, f: v.f, f2: v.f2 }]; let lv = mine || 100;
  const row = (p) => { const at = (n) => fill(p.d, curve(p.f, n), p.f2 ? curve(p.f2, n) : null), now = curve(p.f, lv), top = ceiling(p.f), next = curve(p.f, lv + 10) - now;
    return `<p class="big2">${esc(at(lv))}</p>${facts([['10 more levels', `${next >= 0 ? '+' : ''}${+next.toFixed(3)}`], ...(top ? [['Never passes', +top.toFixed(2)], ['Share reached', `${Math.round((now - (p.f[2] === 'decayMulti' ? 1 : 0)) / (top - (p.f[2] === 'decayMulti' ? 1 : 0)) * 100)}%`], ['Half at', `LV ${levelFor(p.f, 0.5)}`], ['90% at', `LV ${fmt(levelFor(p.f, 0.9))}`]] : [])])}`; };
  const draw = () => { $('#go', el).innerHTML = parts.map(row).join(''); };
  el.innerHTML = `<label class="lvl2">Level <input type="number" min="1" max="1000000" value="${lv}" id="gl">${mine ? `<small>yours is ${fmt(mine)}</small>` : ''}</label><div id="go"></div><p class="small">The bonus itself, before other bonuses that multiply it.</p>`;
  el.oninput = (e) => { if (e.target.id === 'gl') { lv = Math.max(0, Math.min(1e6, Math.floor(+e.target.value || 0))); draw(); } };
  draw();
}

/* ---------------- calculators ---------------- */
const saved = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const keep = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private window */ } };
export function tools(which, id) { open('tools', () => ({ stats: statPage, jelly: jellyPage, cogs: cogPage, shapes: shapesPage, drops: dropTool, craft: craftTool, level: levelTool }[which] || toolList)(id && decodeURIComponent(id))); }
const TOOLS = [['/board/weekly-battle', 'Weekly boss', 'Which button each character presses for the most skulls', 'target', () => headline('weekly')], ['stats/drop', 'Drop Rate', 'What yours is made of, what raises it and by how much', 'target', () => headline('drop')], ['stats/exp', 'Class EXP', 'The same for the EXP your characters get from monsters', 'star', () => headline('exp')], ['/board/random-events', 'Random events', 'Which boss comes to which map, for the whole week', 'target', () => headline('events')], ['/board/event-shop', 'Event shop', 'What your event points can buy and what opens next', 'star', () => headline('eshop')], ['jelly', 'Jelly layout', 'Finds the blood cell layout that hits hardest on your own slots', 'grid', () => headline('jelly')], ['cogs', 'Cog board', 'Finds the best places for the cogs you own, swap by swap', 'grid', () => headline('cogs')], ['shapes', 'Research shapes', 'Where to put your grid shapes for what you want more of', 'grid', () => headline('shapes')], ['/board/research', 'Lens board', 'Where your Research lenses bring the most EXP', 'grid', () => headline('lens')],
  ['drops', 'Drop chance', 'How many kills an item takes, and which monster is best', 'bag'], ['craft', 'Craft planner', 'The whole recipe tree, with what you already hold taken off', 'list'], ['level', 'Bonus by level', 'What any talent, bubble, stamp or statue gives at any level, and when it stops paying', 'bolt']];
const TPIC = { '/board/weekly-battle': 'Trophy2', '/board/random-events': 'CardsX7', '/board/event-shop': 'EventShopBuy9', 'stats/drop': 'LootDice', 'stats/exp': 'ClassIcons1', jelly: 'CardsJ17', cogs: 'ClassIcons49', shapes: 'ClassIcons61', '/board/research': 'CardsJ1', drops: 'InvStorage1', craft: 'SmithingHammerChisel', level: 'TalentBook1' };
// every calculator carries the others above it, the way a system page carries its neighbours
export const rack = (cur) => `<nav class="peers" aria-label="Calculators">${TOOLS.map(([h, n]) => `<a href="#${h[0] === '/' ? h : `/tools/${h}`}" ${h === cur ? 'aria-current="page"' : ''} aria-label="${n}" data-tip="${n}">${pic(TPIC[h], 'system').replace(' loading="lazy"', '')}</a>`).join('')}</nav>`;
export const toolPages = () => TOOLS.map(([h, n, d]) => ({ page: `#${h[0] === '/' ? h : `/tools/${h}`}`, name: n, kind: d, icon: TPIC[h] }));
function toolList() { const row = ([h, n, d, , f]) => { const v = f?.(); return `<li><a href="#${h[0] === '/' ? h : `/tools/${h}`}"><span class="slot">${pic(TPIC[h], 'system')}</span><span><b>${n}</b><small>${d}</small></span>${v ? `<em>${v[0]}<small>${v[1]}</small></em>` : ''}</a></li>`; };
  view().innerHTML = `<h1>Calculators</h1><h2 class="th">On your own account</h2><ul class="toolrows">${TOOLS.slice(0, 9).map(row).join('')}</ul><h2 class="th">For any item or bonus</h2><ul class="toolrows">${TOOLS.slice(9).map(row).join('')}</ul>`; }
// a search field that lists matches and calls back with the chosen one
function picker(el, label, value, find, done) {
  el.innerHTML = `<label class="bigsearch">${glyph('search')}<input type="search" placeholder="${label}" aria-label="${label}" value="${esc(value)}" autocomplete="off"></label><div class="libs pk2"></div>`;
  let t; const list = $('.pk2', el), inp = $('input', el);
  inp.oninput = () => { clearTimeout(t); t = setTimeout(() => { const q = inp.value.trim(); list.innerHTML = q.length < 2 ? '' : find(q).map(([k, id, v]) => `<button class="lib" data-k="${k}" data-i="${esc(id)}">${img(k, id, v)}<span><b>${esc(v.n)}</b><small>${esc(about(k, v).slice(0, 70))}</small></span></button>`).join('') || '<p class="empty">Nothing by that name.</p>'; }, 120); };
  list.onclick = (e) => { const b = e.target.closest('[data-i]'); if (b) done(b.dataset.k, b.dataset.i); };
}
const head = (n, k) => `<div class="board"><a class="up" href="#/tools">Calculators</a><h1>${n}</h1>${rack(k)}</div><div id="pk"></div>`;
const named = (id) => (G.k.item[id] || G.k.stamp[id])?.n || '';
function dropTool(id) {
  // your own Drop Rate where the game could be asked, a number you type otherwise
  const set = { rate: 1, kph: 0, who: null, ...saved('advisor-drops', {}) }, own = S.R.brief?.boost?.chars || [], dr = (i) => own.find((c) => c.i === +i)?.drop?.total;
  if (own.length && set.who == null) set.who = String([...own].sort((a, b) => b.drop.total - a.drop.total)[0].i);
  const rate = () => (own.length && set.who !== 'own' && dr(set.who)) || set.rate;
  view().innerHTML = `${head('Drop chance', 'drops')}<div class="tools">${own.length ? `<label>Drop Rate of <select id="dw">${own.map((c) => `<option value="${c.i}" ${set.who === String(c.i) ? 'selected' : ''}>${who(c.i)}, \u00d7${c.drop.total.toFixed(1)}</option>`).join('')}<option value="own" ${set.who === 'own' ? 'selected' : ''}>A number I type</option></select></label>` : ''}<label id="dl" ${own.length && set.who !== 'own' ? 'hidden' : ''}>Drop Rate multiplier <input type="number" min="1" step="any" id="dr" value="${set.rate}"></label><label>Kills an hour <input type="number" min="0" step="any" id="kph" value="${set.kph || ''}" placeholder="optional"></label></div><div id="dres"></div>`;
  let ids = null; const can = () => (ids ||= new Set([...Object.values(G.k.monster).flatMap((m) => m.drops || []), ...Object.values(G.tables).flat()].map((d) => d[0])));
  picker($('#pk'), 'Which item?', named(id), (q) => [...search('item', q, 200).l, ...search('stamp', q, 60).l].filter((r) => can().has(r[2])).slice(0, 12).map((r) => r.slice(1)), (k, i) => (location.hash = `#/tools/drops/${encodeURIComponent(i)}`));
  const draw = () => {
    if (!id) { $('#dres').innerHTML = '<p class="empty">Pick an item to see who drops it.</p>'; return; }
    const l = dropList(G, id, rate()), time = (n) => (!set.kph ? '' : n / set.kph < 48 ? `${+(n / set.kph).toFixed(1)} h` : `${fmt(Math.round(n / set.kph / 24))} days`);
    $('#dres').innerHTML = `<header class="ent">${img('item', id, {})}<div><h2>${esc(named(id))}</h2></div></header>${l.length ? `<div class="scroll"><table><thead><tr><th>Monster</th><th class="r">Per kill</th><th class="r">Even odds</th><th class="r">9 in 10</th>${set.kph ? '<th class="r">Time, 9 in 10</th>' : ''}</tr></thead><tbody>${l.slice(0, 40).map((r) => `<tr><td>${link('monster', r.id, `${esc(G.k.map[r.m.at?.[0]]?.n || 'Boss or event')}${r.quest ? ', only for a quest' : ''}`)}</td>${r.soft ? `<td class="r" colspan="${set.kph ? 4 : 3}">not calculated</td>` : `<td class="r">${pct(r.per)}</td><td class="r">${fmt(killsFor(r.per, 0.5))}</td><td class="r">${fmt(killsFor(r.per, 0.9))}</td>${set.kph ? `<td class="r">${time(killsFor(r.per, 0.9))}</td>` : ''}`}</tr>`).join('')}</tbody></table></div>` : '<p class="empty">No monster drops this.</p>'}
    <p class="small">Drop Rate multiplies a direct drop. For a drop inside a rare table it multiplies the chance of the table only. Gems and time candy barely grow with it. Bonuses that double drops are not counted.${own.length ? ` <a class="lnk" href="#/tools/stats/drop">What raises your Drop Rate</a>` : ''}</p>`;
  };
  view().oninput = (e) => { if (e.target.id === 'dr') set.rate = Math.max(1, +e.target.value || 1); else if (e.target.id === 'dw') { set.who = e.target.value; $('#dl').hidden = set.who !== 'own'; } else if (e.target.id === 'kph') set.kph = Math.max(0, +e.target.value || 0); else return; keep('advisor-drops', set); draw(); };
  draw();
}
function craftTool(id) {
  let qty = 1, use = !!ME;
  view().innerHTML = `${head('Craft planner', 'craft')}<div class="tools"><label>How many <input type="number" min="1" id="cq" value="1"></label>${ME ? '<label class="chk"><input type="checkbox" id="cu" checked> Use what I hold</label>' : ''}</div><div id="cres"></div>`;
  picker($('#pk'), 'What do you want to craft?', named(id), (q) => [...search('item', q, 300).l, ...search('stamp', q, 60).l].filter((r) => r[3].craft).slice(0, 12).map((r) => r.slice(1)), (k, i) => (location.hash = `#/tools/craft/${encodeURIComponent(i)}`));
  const node = (n, d = 0) => `<li>${itemLink(n.id, `${fmt(n.need)} needed${use && d ? `, ${n.miss ? `${fmt(n.miss)} missing` : 'you have it'}` : ''}`)}${n.of.length ? `<ul>${n.of.map((x) => node(x, d + 1)).join('')}</ul>` : ''}</li>`;
  const draw = () => {
    if (!id || !(G.k.item[id] || G.k.stamp[id])?.craft) { $('#cres').innerHTML = '<p class="empty">Pick something the Anvil can make.</p>'; return; }
    const r = craftTree(G, id, qty, use ? ME.held : {}), miss = r.base.filter((b) => b.miss > 0);
    $('#cres').innerHTML = `<h2>${use ? (miss.length ? `Still missing ${miss.length} material${miss.length === 1 ? '' : 's'}` : 'You can craft it now') : 'Materials in total'}</h2><div class="libs">${r.base.map((b) => itemLink(b.id, use ? (b.miss ? `${fmt(b.miss)} missing of ${fmt(b.need)}` : `${fmt(b.need)}, you have it`) : fmt(b.need))).join('')}</div><h2>Step by step</h2><ul class="ctree">${node(r.tree)}</ul>`;
  };
  view().oninput = (e) => { if (e.target.id === 'cq') qty = Math.max(1, Math.floor(+e.target.value || 1)); else if (e.target.id === 'cu') use = e.target.checked; else return; draw(); };
  draw();
}
function levelTool(id) {
  const [k, i] = (id || '').split(':'), v = G.k[k]?.[i], kinds = ['talent', 'bubble', 'vial', 'stamp', 'statue', 'meal', 'arcade', 'guild', 'vault', 'box'];
  view().innerHTML = `${head('Bonus by level', 'level')}<div id="lres">${v ? `<header class="ent">${img(k, i, v)}<div><h2><a class="lnk" href="#/wiki/${k}/${i}">${esc(v.n)}</a></h2><p>${esc(LABEL[k].n)}</p></div></header><div id="gr"></div>` : '<p class="empty">Pick a talent, bubble, stamp, statue, meal, vial, arcade or guild bonus.</p>'}</div>`;
  picker($('#pk'), 'Which bonus?', v?.n || '', (q) => kinds.flatMap((x) => search(x, q, 200).l).filter((r) => r[3].f || r[3].parts).sort((a, b) => a[0] - b[0]).slice(0, 14).map((r) => r.slice(1)), (a, b) => (location.hash = `#/tools/level/${encodeURIComponent(`${a}:${b}`)}`));
  if (v) growth($('#gr'), v, k === 'talent' ? Math.max(0, ...(ME?.talents || []).map((c) => +c.lv[i] || 0)) : ME?.lv?.[k]?.[i] || 0);
}

/* ---------------- damage: where each character can fight, from the formula of the installed game ---------------- */
const X = (v) => (v == null ? '' : `\u00d7${v < 10 ? v.toFixed(1) : v < 1000 ? Math.round(v) : fmt(v)}`);
const big = (v) => (v >= 1e9 ? `${(v / 1e9).toFixed(1)}B` : v >= 1e7 ? `${Math.round(v / 1e6)}M` : v >= 1e6 ? `${(v / 1e6).toFixed(1)}M` : fmt(Math.round(v)));
const who = (i) => esc(S.R.characters?.[i]?.name || `Character ${i + 1}`);
// no address: what multiplies the damage. With a character: the maps it can fight on, which needs the installed game.
export function damage(id) { open('damage', () => (id != null && id !== '' ? fights(id) : hits())); }
const times = (v) => `\u00d7${v >= 100 ? fmt(Math.round(v)) : +v.toFixed(2)}`;
function hits() {
  const h = S.R.brief?.hits, maps = S.R.brief?.damage;
  if (!h) { view().innerHTML = '<h1>Damage</h1><p>This page could not be worked out from your save.</p>'; return; }
  const row = (v) => { const now = v.now, next = v.to && now && v.to > now + 0.004 ? v.to : null;
    return `<li><span class="slot">${pic(v.icon, 'system')}</span><span><b>${esc(v.name)}</b>${v.world > 1 ? `<i>World ${v.world}</i>` : ''}<small>${esc(v.how)}</small></span>${now == null ? '<em></em>' : now === 1 ? `<em>${next ? times(next) : ''}${next ? '<small>when you have it</small>' : ''}</em>` : `<em>${times(now)}${v.least ? '<small>or more, now</small>' : next ? `<small>next ${times(next)}</small>` : v.top > now ? `<small>up to ${times(v.top)}</small>` : ''}</em>`}<a class="go" href="#/board/${v.page}" aria-label="Open ${esc(v.name)}">${glyph('arrow')}</a></li>`; };
  const list = (t, l, p = '') => (l.length ? `<h2 class="th">${t}</h2>${p ? `<p class="small">${p}</p>` : ''}<ul class="lifts hits">${l.map(row).join('')}</ul>` : '');
  const have = [...h.grow, ...h.full, ...h.week].filter((v) => v.now > 1).sort((a, b) => b.now - a.now), wide = Math.log(have[0]?.now || 2), first = h.missing.slice(0, 6), rest = h.missing.slice(6);
  const lates = Object.entries(Object.groupBy ? Object.groupBy(h.later, (v) => v.world) : h.later.reduce((o, v) => ((o[v.world] ||= []).push(v), o), {}));
  view().innerHTML = `<h1>Damage</h1><p>Most damage bonuses are added together first, so one more of them hardly shows. The ones on this page multiply everything you have. If your damage feels stuck, look for one that is still missing.</p>
    <div class="gauge"><div><small>These multiply your damage by</small><b>${times(h.made)}</b></div><div><small>Still missing</small><b class="${h.missing.length ? 'good' : 'off'}">${h.missing.length || 'none for now'}</b></div></div>
    ${maps ? `<p><a class="btn" href="#/damage/0">See where each character can fight</a></p>` : ''}
    ${list('Missing', first, 'Most useful first. Late in the game some of these are squeezed, so a smaller number can stand above a bigger one.')}${rest.length ? `<details class="easy"><summary>${rest.length} more that start small</summary><ul class="lifts hits">${rest.map(row).join('')}</ul></details>` : ''}
    ${list('You can raise these', h.grow)}
    ${have.length ? `<h2 class="th">What you have</h2><ol class="mades">${have.map((v) => `<li><span>${esc(v.name)}</span><i><u style="width:${Math.max(2, Math.log(v.now) / wide * 100).toFixed(1)}%"></u></i><b>${times(v.now)}</b></li>`).join('')}</ol>` : ''}
    ${list('This week', h.week)}
    ${h.pots.length ? `<details class="easy"><summary>${h.pots.length} smaller bonuses you do not have yet</summary><p class="small">These are added to others before they multiply. Take them along when they are easy.</p><ul class="lifts hits">${h.pots.map((v) => `<li><span><b>${esc(v.name)}</b><small>${esc(v.how)}</small></span><em>${esc(v.plus)}</em><a class="go" href="#/board/${v.page}" aria-label="Open ${esc(v.name)}">${glyph('arrow')}</a></li>`).join('')}</ul></details>` : ''}
    ${h.later.length ? `<details class="easy"><summary>${h.later.length} that open later</summary><ul class="lifts hits">${lates.flatMap(([, l]) => l).map(row).join('')}</ul></details>` : ''}
    <h2 class="th">Good to know</h2><ul class="tipl"><li>Once your multipliers add up to a lot, the game squeezes many of them. In the last worlds only part of an extra multiplier reaches your hits.</li><li>Weapons and gear with % Damage Multi or % Damage Bonus multiply on their own too, outside of that squeeze.</li><li>Crit damage above 500% is turned into plain damage, so it is never wasted.</li></ul>
    <p class="small">Read from your save. Gear, talents, stats and pets are not counted here. How the game multiplies was checked with the damage formula of <a href="https://github.com/Morta1/IdleonToolbox" target="_blank" rel="noreferrer">Idleon Toolbox</a>.</p>`;
}
function gains(c, n) {
  const mine = ME?.talents?.[c.i], l = c.talents.filter(([i, g]) => G.k.talent[i] && g >= 0.05).slice(0, n); if (!l.length) return '';
  return `<ul class="gains">${l.map(([i, g]) => { const lv = +mine?.lv[i] || 0, room = (+mine?.max[i] || 0) - lv; return `<li><a href="#/wiki/talent/${i}">${img('talent', i, G.k.talent[i])}<b>${esc(G.k.talent[i].n)}</b></a><span>Level ${fmt(lv)}${room > 0 ? `, ${fmt(room)} more allowed` : ', at its max'}</span><em>+${g.toFixed(g < 1 ? 2 : 1)}%</em></li>`; }).join('')}</ul>`;
}
function fights(id) {
  const d = S.R.brief?.damage;
  if (!d) { view().innerHTML = '<a class="up" href="#/damage">Damage</a><h1>Where each character can fight</h1><p>This page asks the damage formula of the game itself, so it needs IdleOn from Steam on the same PC as the tracker. The web version cannot do it.</p>'; return; }
  const wait = d.state === 'busy' ? 'Working on your newest save. It takes about half a minute, longer when the PC is busy.' : d.state === 'failed' ? `The newest save could not be worked out: ${esc(d.error || '')}` : d.old ? 'These numbers are from an earlier save. They follow within 15 minutes.' : '';
  if (!d.chars.length) { view().innerHTML = `<a class="up" href="#/damage">Damage</a><h1>Where each character can fight</h1><p>${wait || 'Starting. The first answer takes about half a minute.'}</p>`; return; }
  const c = d.chars[+id] || d.chars[0], end = c.maps.findIndex((v) => v.share < 0.001), rows = end < 0 ? c.maps : c.maps.slice(0, end + 1);
  // the edge of what this character can farm comes first; the maps it has long outgrown are folded away
  const from = Math.max(0, c.maps.findIndex((v) => v.m === c.deepest?.m) - 3), edge = rows.filter((v, k) => k >= from || v.here), past = rows.filter((v) => !edge.includes(v));
  const line = (v) => `<li class="${v.share >= 0.95 ? 'full' : v.share >= 0.2 ? 'part' : 'low'}"><div><button class="lnk" data-e="map:${v.m}">${esc(v.name)}</button>${v.here ? '<i>here now</i>' : ''}<small>${v.share >= 0.95 ? (v.step?.x <= 10 ? `${X(v.step.x)} damage gives ${Math.round(v.step.more * 100)}% more kills` : 'Full speed') : `Needs ${X(v.need)} damage for full speed`}</small></div><span class="rb"><i style="width:${Math.max(1, Math.round(v.share * 100))}%"></i></span><b>${big(v.perHour * 24)}</b></li>`;
  view().innerHTML = `<a class="up" href="#/damage">Damage</a><h1>Where each character can fight</h1><p>Full speed means the respawn sets the pace and a tougher map is open to them.</p>${wait ? `<p class="small">${wait}</p>` : ''}
    <div class="reach"><nav class="rteam" aria-label="Characters">${d.chars.map((v) => `<a href="#/damage/${v.i}" ${v.i === c.i ? 'aria-current="true"' : ''}>${face(v.i)}<span><b>${who(v.i)}</b><small>${v.deepest ? `Full speed to ${esc(v.deepest.name)}` : 'No map at full speed'}</small></span>${v.next?.need > 1 ? `<em>${X(v.next.need)}<small>to go deeper</small></em>` : ''}</a>`).join('')}</nav>
    <section><h2>${who(c.i)}</h2><p class="small">Top hit ${fmt(c.max)}. Kills are for a day of claimed AFK.</p>
      <ol class="rmaps">${edge.map(line).join('')}</ol>${past.length ? `<details class="easy"><summary>${past.length} easier maps, all at full speed</summary><ol class="rmaps">${past.map(line).join('')}</ol></details>` : ''}
      <h2>Ten more talent levels</h2>${gains(c, 8) || '<p class="empty">No talent moves the damage of this character.</p>'}<p class="small">How much the average hit grows, each talent on its own.</p>
      <h2>Can you trust it?</h2><p>${d.check ? `On the maps your characters farm now it was typically ${Math.max(1, Math.round(d.check.typical * 100))}% off the kills in your saves, ${Math.round(d.check.worst * 100)}% at worst.` : 'There are not enough saves yet to compare it with real kills.'} Where damage falls short it is a rougher guess, because gear, food and prayers you change in between count for more there.${d.lacks.length ? ` Your saves carry no ${d.lacks.join(' or ')}, so those bonuses are missing.` : ''}</p></section></div>`;
  // on a phone the maps sit under the team, so picking someone goes straight to them
  if (id != null && id !== '' && fights.at !== location.hash && innerWidth <= 860) setTimeout(() => $('.reach section')?.scrollIntoView());
  fights.at = location.hash;
}

/* ---------------- what raises a stat: every source of it, and which ones really multiply ---------------- */
export const RAISE = [['mining', 'Mining efficiency', 'ClassIcons42'], ['choppin', 'Choppin efficiency', 'ClassIcons44'], ['fishing', 'Fishing efficiency', 'ClassIcons45'], ['catching', 'Catching efficiency', 'ClassIcons47'], ['trapping', 'Trapping efficiency', 'ClassIcons48'], ['worship', 'Worship efficiency', 'ClassIcons50'], ['spelunking', 'Spelunking efficiency', 'ClassIcons60'], ['drop', 'Drop Rate', 'LootDice'], ['exp', 'Class EXP', 'ClassIcons1'], ['skillexp', 'Skill EXP', 'ClassIcons43'], ['afk', 'AFK gains', 'Timecandy1'], ['multikill', 'Multikill', 'CardsG12'], ['coins', 'Coins from monsters', 'Coins5']];
export const raisePages = () => RAISE.map(([id, n, icon]) => ({ page: `#/raise/${id}`, name: n, kind: 'Everything that raises it', icon }));
export function raise(id) { open('raise', () => raised(RAISE.find((v) => v[0] === id) || RAISE[0])); }
const POT = { one: 'Everything else', m1: 'A small group that multiplies', flat: 'Added at the very end', stat: 'Through your main stat', other: 'Others' };
const potName = (k, skill, all) => POT[k] || `${k[0] === 'a' ? 'Every skill, group' : skill ? `${skill}, group` : 'Group'} ${all.filter((v) => v[0] === k[0] && !POT[v]).indexOf(k) + 1}`;
async function raised([id, name]) {
  const at = location.hash, r = await api(`/api/raise?stat=${id}`).catch(() => null); if (location.hash !== at) return;
  const nav = `<nav class="whos" aria-label="Stats">${RAISE.map(([k, n, g]) => `<a href="#/raise/${k}" ${k === id ? 'aria-current="true"' : ''}>${pic(g, 'system').replace(' loading="lazy"', '')}<span>${n.replace(' efficiency', '').replace(' from monsters', '')}</span></a>`).join('')}<a href="#/damage">${pic('WorshipSkull5', 'system').replace(' loading="lazy"', '')}<span>Damage</span></a></nav>`;
  if (!r?.groups) { view().innerHTML = `<h1>What raises it?</h1>${nav}<p>This page could not be worked out from your save.</p>`; return; }
  const level = (v) => (v.unit === 'yes' ? 'have it' : v.max && v.lv >= v.max ? 'max' : v.unit === 'card level' || v.unit === 'set level' ? `${v.unit} ${fmt(v.lv)}` : v.unit ? `${fmt(v.lv)}${v.max ? ` of ${fmt(v.max)}` : ''} ${v.unit}` : `level ${fmt(v.lv)}${v.max ? ` of ${fmt(v.max)}` : ''}`);
  const cell = (big, small, cls = '') => `<em${cls && ` class="${cls}"`}>${big}${small ? `<small>${small}</small>` : ''}</em>`;
  const state = (v) => (v.lv == null ? cell(v.ask ? 'See its page' : 'Not in your save', v.gives && `gives ${v.gives}`, 'na') : v.lv === 0 ? cell(v.paid ? 'Real money' : 'Missing', v.gives && `${v.unit === 'yes' ? 'gives' : 'starts at'} ${v.gives}`, v.paid ? 'na' : 'no') : v.gives ? cell(v.gives, level(v)) : cell(level(v).replace(/^./, (c) => c.toUpperCase()), ''));
  const row = (v) => `<li><span class="slot">${pic(v.icon, 'system')}</span><span><b>${esc(v.name)}</b>${v.world ? `<i>World ${v.world}</i>` : ''}<small>${esc(v.text)}${v.how && !(v.lv > 0) ? `${/[.!?]$/.test(v.text) ? '' : '.'} ${esc(v.how)}` : ''}</small></span>${state(v)}<a class="go" href="#/board/${v.page}" aria-label="Open ${esc(v.name)}">${glyph('arrow')}</a></li>`;
  const ul = (l, f = row) => `<ul class="lifts hits rais">${l.map(f).join('')}</ul>`, head = (t, p) => `<h2 class="th">${t}</h2><p class="small">${p}</p>`;
  const fold = (l) => { const long = l.length > 16, top = long ? l.filter((v) => v.lv === 0 && !v.paid) : l, rest = long ? l.filter((v) => !top.includes(v)) : []; return `${top.length ? ul(top) : ''}${rest.length ? `<details class="easy"><summary>${top.length ? `The ${rest.length} others` : `All ${rest.length}, none missing`}</summary>${ul(rest)}</details>` : ''}`; };
  const part = (k, t, p) => (r.groups[k]?.length ? head(t, p) + fold(r.groups[k]) : '');
  // a group of bonuses that are added up: the more it holds, the less one more of it does
  const adds = !['afk', 'multikill'].includes(id), least = (n) => `at least +${fmt(n)}%`, lift = (n) => { const v = 1000 / (100 + n); return v >= 1 ? v.toFixed(1).replace('.0', '') : v.toFixed(2); };
  const pot = (k) => { const l = r.groups.shared.filter((v) => v.pot === k), n = adds && !['stat', 'other', 'flat'].includes(k) ? r.sums[k] : 0, miss = l.filter((v) => v.lv === 0 && !v.paid).length;
    return `<details class="easy" ${miss || l.length === r.groups.shared.length ? 'open' : ''}><summary>${potName(k, r.skill, order)}: ${l.length} ${l.length === 1 ? 'source' : 'sources'}${miss ? `, ${miss} missing` : ''}${n ? `, you have ${least(n)}` : ''}</summary>${n >= 20 ? `<p class="small">Another +10% in this group raises your total by ${lift(n)}% at most.</p>` : ''}${fold(l)}</details>`; };
  const order = ['s1', 's2', 's3', 's4', 'm1', 'one', 'a1', 'a2', 'a3', 'a4', 'a5', 'stat', 'flat', 'other'].filter((k) => r.groups.shared.some((v) => v.pot === k));
  const shared = !order.length ? '' : head(r.skill ? 'These are added to each other first' : 'The other sources', id === 'afk' ? 'AFK gains are simply added up, so every one of these helps the same, early and late.' : r.skill || order.length > 1 ? 'Inside a group everything is added, then the groups multiply each other. So a bonus in a small group does more than the same bonus in a big one.' : 'All of these are added together, so each one does less the more you have.') + order.map(pot).join('');
  const g = r.gear, item = (v) => `<li><span class="slot">${pic(v.icon, 'item')}</span><span><b>${esc(v.name)}</b>${v.lv > 1 ? `<i>Level ${v.lv}</i>` : ''}<small>${esc(v.text)}.${v.alone ? ' Multiplies on its own.' : ''}${v.own ? '' : ` ${esc(v.from)}`}</small></span>${v.by ? cell('Worn', v.by > 1 ? `${v.by} times` : '') : v.own ? cell('Not worn', 'you own it', 'no') : cell('Missing', '', 'no')}<button class="go" type="button" data-e="item:${esc(v.raw)}" aria-label="Open ${esc(v.name)}">${glyph('arrow')}</button></li>`;
  const best = g?.worn[0], low = g?.worn.at(-1);
  const wears = !g ? '' : head('Gear and obols', `${best?.n ? `Most worn now: +${fmt(best.n)}% on ${esc(best.name)}${low.n < best.n ? `, least +${fmt(low.n)}% on ${esc(low.name)}` : ''}. ` : 'Nobody wears any of it now. '}Stones you added to an item are not counted here.`) + (g.get.length ? ul(g.get, item) : '') + (g.have.length ? `<details class="easy" ${g.get.length ? '' : 'open'}><summary>The best ${g.have.length} you own</summary>${ul(g.have, item)}</details>` : '') + (g.rare.length ? `<details class="easy"><summary>${g.rare.length} from events, packs or a place we do not know</summary><p class="small">${g.rare.map(esc).join(', ')}.</p></details>` : '') + (g.high ? `<p class="small">${g.high} more ${g.high === 1 ? 'needs' : 'need'} a higher level or a later world.</p>` : '');
  const miss = r.groups.alone.filter((v) => v.lv === 0 && !v.paid).length;
  view().innerHTML = `<h1>What raises it?</h1><p>Pick a stat to see everything in the game that raises it, what you have and what it gives.</p>${nav}
    <div class="gauge"><div><small>${esc(name)}, sources you have</small><b>${r.have}</b></div><div><small>Still missing</small><b class="${r.missing ? 'good' : 'off'}">${r.missing || 'none for now'}</b></div>${miss ? `<div><small>Missing ones that multiply</small><b class="good">${miss}</b></div>` : ''}</div>
    ${part('alone', 'These multiply everything', 'Each one multiplies all the rest, so start with the ones you are missing.')}
    ${r.skill ? part('power', `${r.skill} power counts twice`, 'It sets your base and then multiplies as well. Tools, statues and these bubbles are the steady way up.') : ''}
    ${wears}${shared}
    ${part('base', 'These raise the base', 'Flat numbers that go in before everything else multiplies.')}
    ${r.later.length ? `<details class="easy"><summary>${r.later.length} that open later</summary>${ul(r.later)}</details>` : ''}
    <p class="small">Each number is what the source gives by itself. Boosts from the Lab, exalted stamps and the like come on top, so your real value can be higher. ${r.skill ? `${esc(r.skill)} efficiency also grows with your skill level and main stat. ` : id === 'spelunking' ? 'A twentieth of your all-skill efficiency counts here too. ' : ''}Where a bonus scales with something else, only its level is shown. What multiplies and what is added was read from the formulas in <a href="https://github.com/Morta1/IdleonToolbox" target="_blank" rel="noreferrer">Idleon Toolbox</a>.</p>`;
  $('.whos [aria-current]', view())?.scrollIntoView({ block: 'nearest', inline: 'center' });
}

/* ---------------- builds: your talents as a sheet you can change ---------------- */
export function builds(who) { open('builds', () => sheet(who)); }
function sheet(who) {
  const chars = ME?.talents || [], own = /^\d+$/.test(who || '') && chars[+who] ? +who : who?.startsWith('class-') || !chars.length ? null : 0;
  const c = own != null ? chars[own].cls : G.k.class[(who || '').slice(6)] ? +who.slice(6) : +Object.keys(G.k.class).at(-1), K = G.k.class[c];
  if (!K) { view().innerHTML = '<h1>Builds</h1><p class="empty">This character has no class yet.</p>'; return; }
  const key = `advisor-build-${own != null ? `c${own}-` : ''}${c}`, mine = own != null ? chars[own].lv : {}, max = own != null ? chars[own].max : {}, plan = saved(key, {});
  const at = (i) => plan[i] ?? (+mine[i] || 0), stars = own != null ? Object.keys(mine).filter((i) => +i >= 615 && G.k.talent[i] && +mine[i] > 0).map(Number) : [];
  const tabs = [...K.tabs, ...(stars.length ? [{ n: 'Star talents', l: stars }] : [])];
  const spare = own == null ? [] : K.tabs.flatMap((t) => t.l).filter((i) => G.k.talent[i]?.f && !(G.k.talent[i].f2)).map((i) => { const f = G.k.talent[i].f, lv = +mine[i] || 0, low = keepLevel(f, lv); return { i, lv, low, free: lv - low }; }).filter((v) => v.free >= 20).sort((a, b) => b.free - a.free).slice(0, 6);
  const row = (i) => { const v = G.k.talent[i]; if (!v) return ''; const lv = at(i), was = +mine[i] || 0, val = (n) => (v.f && n > 0 ? fill(v.d, curve(v.f, n), v.f2 ? curve(v.f2, n) : null) : fill(v.d, null));
    return `<li data-t="${i}"><a href="#/wiki/talent/${i}" aria-label="${esc(v.n)}">${img('talent', i, v)}</a><div><b>${esc(v.n)}</b><small>${esc(val(lv))}</small></div><label><input type="number" min="0" max="5000" value="${lv}" aria-label="${esc(v.n)} level"><small>${own != null ? (lv === was ? `max ${fmt(+max[i] || 0)}` : `was ${fmt(was)}`) : ''}</small></label></li>`; };
  const sum = (t) => { const p = t.l.reduce((n, i) => n + (G.k.talent[i] ? at(i) : 0), 0), w = t.l.reduce((n, i) => n + (G.k.talent[i] ? +mine[i] || 0 : 0), 0); return `${fmt(p)} points${own != null && p !== w ? `, ${p > w ? '+' : ''}${fmt(p - w)} against now` : ''}`; };
  view().innerHTML = `<h1>Builds</h1><p>Your talents as the save has them. Change a level to see what it gives, and the sheet remembers your plan. It never changes your game.</p>
    <div class="tools">${chars.length ? `<label>Character <select id="bw">${chars.map((v, i) => `<option value="${i}" ${i === own ? 'selected' : ''}>${esc(S.R.characters?.[i]?.name || `Character ${i + 1}`)}, ${esc(G.k.class[v.cls]?.n || '')}</option>`).join('')}${own == null ? '<option selected value="">None</option>' : ''}</select></label>` : ''}<label>Any class <select id="bc"><option value="">Choose</option>${Object.entries(G.k.class).map(([i, v]) => `<option value="${i}" ${own == null && +i === c ? 'selected' : ''}>${esc(v.n)}</option>`).join('')}</select></label>${Object.keys(plan).length ? '<button class="btn ghost sm" data-reset>Back to my levels</button>' : ''}</div>
    ${spare.length ? `<section class="lpart"><h2>Points that do little</h2><p>These bonuses flatten out. The lower level keeps 95% of what you have now.</p><ul class="spare">${spare.map((v) => `<li>${img('talent', v.i, {})}<b>${esc(G.k.talent[v.i].n)}</b><span>${fmt(v.lv)} to ${fmt(v.low)}</span><em>${fmt(v.free)} points free</em></li>`).join('')}</ul><p class="small">Only the curve is known here. Keep a talent high if your class needs every bit of it.</p></section>` : ''}
    ${own != null && S.R.brief?.damage?.chars[own] ? `<section class="lpart"><h2>Best for damage</h2><p>What ten more levels add to the average hit. <a class="lnk" href="#/damage/${own}">Where this character can fight</a></p>${gains(S.R.brief.damage.chars[own], 5)}</section>` : ''}
    ${tabs.map((t, n) => `<section class="btab"><h2>${esc(t.n)}<small data-sum="${n}">${sum(t)}</small></h2><ul>${t.l.map(row).join('')}</ul></section>`).join('')}`;
  view().onchange = (e) => {
    if (e.target.id === 'bw') { if (e.target.value) location.hash = `#/builds/${e.target.value}`; return; }
    if (e.target.id === 'bc') { if (e.target.value) location.hash = `#/builds/class-${e.target.value}`; return; }
    const li = e.target.closest('[data-t]'); if (!li) return;
    const i = +li.dataset.t, lv = Math.max(0, Math.min(5000, Math.floor(+e.target.value || 0)));
    if (lv === (+mine[i] || 0)) delete plan[i]; else plan[i] = lv; keep(key, plan);
    li.outerHTML = row(i); tabs.forEach((t, n) => ($(`[data-sum="${n}"]`).textContent = sum(t)));
  };
  view().onclick = (e) => { if (e.target.closest('[data-reset]')) { localStorage.removeItem(key); sheet(who); } };
}
