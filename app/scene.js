// Home: a stage. One of your characters fills the screen in the place they are at, the rest of the team waits below,
// and there is one thing you could do next. No list, no clock, no count.
import { $, S, esc, glyph, pic, ART, PICS } from './core.js';

const art = (n) => `${ART}${n}.png`, calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
// painted places of each world, in the order you walk through them, with what drifts through the air there
const PLACES = { 1: [[6, 'leaf'], [5, 'leaf'], [37, 'dust'], [10, 'leaf']], 2: [[13, 'dust'], [9, 'dust'], [14, 'dust'], [15, 'dust']], 3: [[16, 'snow'], [17, 'snow'], [18, 'snow'], [19, 'snow']], 4: [[8, 'star'], [21, 'star'], [22, 'star']], 5: [[24, 'ember'], [40, 'star'], [25, 'ember']], 6: [[27, 'leaf'], [28, 'leaf'], [31, 'dust'], [29, 'leaf']], 7: [[32, 'bubble'], [33, 'bubble'], [33, 'bubble'], [35, 'dust']] };
const LAST = { 1: 37, 2: 74, 3: 122, 4: 165, 5: 217, 6: 266, 7: 326 };
const worldOf = (m) => Math.min(7, Math.floor(m / 50) + 1);
const placeOf = (m, w) => { const l = PLACES[w], a = (w - 1) * 50; return l[m == null ? 0 : Math.min(l.length - 1, Math.max(0, Math.floor(((m - a) / (LAST[w] - a + 1)) * l.length)))]; };

let turn = 0, chosen = null, before = null;

// who should be on stage for a job: the one it names, else someone already in that world, else whoever has waited longest
function casting(picks) {
  const C = S.R.characters, used = {}, take = (i) => { used[i] = (used[i] || 0) + 1; return i; };
  return picks.map((v) => { const own = v.cast?.who ?? v.who; if (own != null && C[own]) return take(own); const rank = C.map((c, i) => [(used[i] || 0) * 3 + (c.mapId != null && worldOf(c.mapId) === v.w ? 0 : 2), i]).sort((a, b) => a[0] - b[0] || a[1] - b[1]); return take(rank[0][1]); });
}

export async function scene(view, { deed, jobPic, tickAttrs, spot, fallback }) {
  const C = S.R.characters || []; if (!PICS || !C.length) { fallback(); return; }
  const picks = S.R.brief.today?.picks || [], cast = casting(picks), goal = S.R.brief.goal;
  let v = null, i;
  if (chosen != null && C[chosen]) { i = chosen; const r = (S.R.brief.team || []).find((k) => k.i === i && !k.stay), own = picks.findIndex((k) => (k.cast?.how === 'own' ? k.cast.who : k.who) === i), mine = own >= 0 ? own : cast.indexOf(i); v = mine >= 0 ? picks[mine] : null; if (v) turn = mine; if (own < 0 && r && !S.R.brief.hiding[`team:${i}`]?.tick) v = { id: `team:${i}`, title: `Move to ${spot(r)}`, act: r.task, when: 'daily', minutes: 2, sub: 'Team plan', goal: true, own: true, w: null }; }
  else if (picks.length) { turn %= picks.length; v = picks[turn]; i = cast[turn]; }
  else i = C.reduce((b, c, k) => ((c.gained || 0) > (C[b].gained || 0) ? k : b), 0);
  const c = C[i], here = c.mapId != null ? worldOf(c.mapId) : 1, w = v?.w >= 1 && v.w <= 7 ? v.w : here, [place, air] = placeOf(w === here ? c.mapId : null, w);
  const gain = v?.gain ? (goal?.name && / sooner$/.test(v.gain) ? `You reach ${goal.name} ${v.gain}.` : v.gain) : '', how = v?.board ? `#/board/${encodeURIComponent(v.board)}` : v?.own ? '#/team/notes' : v?.goal ? '#/goal' : '';
  // who the job is for, unless it is this very character's own
  const how1 = v?.cast?.how, anyone = { any: 'Any of your characters can do this', team: 'For the whole team', strong: 'Bring your hardest hitter', class: `Needs a ${v?.cast?.cls}`, best: `Your best at ${v?.cast?.skill}` }[how1];
  const doing = c.target && c.target !== 'Nothing' ? `${c.target}, ${c.map}` : c.map || '';
  let st = $('.stage', view); if (!st) before = null;
  const swap = before && before.i !== i, first = !before;
  if (!st) {
    view.innerHTML = `<div class="stage"><div class="places"></div><canvas class="air" aria-hidden="true"></canvas><div class="heroes" aria-hidden="true"></div><section class="words" aria-live="polite"></section><div class="troop" role="group" aria-label="Your team"></div></div>`;
    st = $('.stage', view);
    $('.troop', st).innerHTML = C.map((k, n) => `<button data-hero="${n}" aria-label="${esc(`${k.name}, ${k.cls}, level ${k.level}`)}"><img src="${art('Stand' + k.ci)}" alt=""><b>${esc(k.name)}</b></button>`).join('');
    drift(st, () => st.dataset.air); lean(st); new ResizeObserver(() => fit(st)).observe(st);
  }
  st.dataset.air = air;
  // the place fades over, the hero walks off and the next one walks on
  const old = $('.places', st), src = art('Place' + place);
  if (old.lastElementChild?.dataset.p !== String(place)) { const im = new Image(); im.alt = ''; im.dataset.p = place; im.src = src; old.append(im); im.decode().catch(() => {}).then(() => { im.classList.add('on'); setTimeout(() => { while (old.children.length > 1 && old.firstElementChild !== im) old.firstElementChild.remove(); }, 700); }); }
  const hs = $('.heroes', st);
  if (!before || before.i !== i) { for (const h of hs.children) { h.classList.add('off'); setTimeout(() => h.remove(), 340); } hs.insertAdjacentHTML('beforeend', `<div class="hero1"><img src="${art('Hero' + c.ci)}" alt=""></div>`); const im = hs.lastElementChild.firstElementChild; im.onerror = () => { im.onerror = null; im.src = art('Stand' + c.ci); im.classList.add('small1'); }; }
  $('.troop', st).querySelectorAll('button').forEach((b, n) => { const on = n === i; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); if (on && b.parentElement.scrollWidth > b.parentElement.clientWidth) b.parentElement.scrollTo({ left: b.offsetLeft - b.parentElement.clientWidth / 2 + b.offsetWidth / 2, behavior: calm() || first ? 'auto' : 'smooth' }); });

  $('.words', st).className = `words quest ${swap || first ? 'new1' : 'same1'}`;
  const words = $('.words', st); for (const k of ['id', 'title', 'kind', 'minutes', 'system']) delete words.dataset[k];
  if (v) { const t = document.createElement('template'); t.innerHTML = `<i ${tickAttrs(v)}></i>`; Object.assign(words.dataset, t.content.firstChild.dataset); }
  words.innerHTML = `<h1 aria-label="${esc(c.name)}">${[...c.name].map((l, n) => `<span aria-hidden="true" style="--n:${n}">${l === ' ' ? '&nbsp;' : esc(l)}</span>`).join('')}</h1>
    <p class="cls"><b>Lv ${c.level}</b>${c.gained ? `<em>+${c.gained}</em>` : ''}<span>${esc(c.cls)}</span>${S.R.who && !S.R.who.set ? '<a class="nameit" href="#/names">Add names</a>' : ''}</p><p class="at1">${esc(anyone || (doing && w !== here ? `Now at ${doing}` : doing))}</p>
    <div class="ask">${v ? `<h2><i>${v.goal ? glyph('flag') : jobPic(v)}</i>${esc(v.title)}</h2><p>${esc((v.goal && v.who != null) || v.own ? `Now at ${c.map}.` : deed(v))}</p>${gain ? `<p class="win1">${esc(gain)}</p>` : v.pays ? `<p class="why1">${esc(v.pays)}</p>` : ''}
      <footer><button class="chunk" data-tick>Done</button>${picks.length > 1 ? '<button class="chunk dim" data-other>Next</button>' : ''}${how ? `<a class="chunk dim" href="${how}">Show me</a>` : ''}</footer>`
    : `<h2>${picks.length ? 'Doing fine' : 'All quiet'}</h2><p>${picks.length ? `Nothing needs ${esc(c.name)} right now.` : `Your team is farming on its own.${soon()}`}</p><footer>${picks.length ? '<button class="chunk" data-other>Who needs me?</button>' : '<a class="chunk" href="#/clock">Clock</a>'}<a class="chunk dim" href="#/team">Team</a></footer>`}</div>`;
  before = { i }; fit(st);

  const again = () => scene(view, { deed, jobPic, tickAttrs, spot, fallback }), pick = (n) => { chosen = (n + C.length) % C.length; again(); };
  view.onclick = (e) => {
    const h = e.target.closest('[data-hero]'); if (h) { pick(+h.dataset.hero); return; }
    if (e.target.closest('[data-other]')) { if (chosen == null || cast[turn] === chosen) turn++; chosen = null; again().then(() => $('[data-other]', view)?.focus({ preventScroll: true })); }
  };
  scene.keys?.abort(); scene.keys = new AbortController();
  addEventListener('keydown', (e) => { if (!st.isConnected) { scene.keys.abort(); return; } if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName) || !$('#drawer').hidden) return; if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); pick(i + (e.key === 'ArrowRight' ? 1 : -1)); } }, { signal: scene.keys.signal });
}

// whole steps only, so that every pixel of the drawing and of the lettering stays square
function fit(st) {
  const W = st.clientWidth, H = st.clientHeight, small = W <= 860, n = $('.words h1', st)?.children.length || 8;
  st.style.setProperty('--k', small ? Math.max(1.5, Math.min(W / 192, Math.floor((H - 54) * 0.55 / 87.5) / 2)) : Math.max(2, Math.min(Math.floor((H - 40) / 175), Math.floor(W * 0.56 / 192))));
  st.style.setProperty('--u', Math.max(1.5, Math.min(small ? 2.5 : 5, Math.floor(((small ? W - 32 : W * 0.5) / (n * 17)) * 2) / 2)));
}

// the place and the hero shift a little against each other as the pointer moves
function lean(st) {
  if (calm() || !matchMedia('(hover: hover)').matches) return;
  st.addEventListener('pointermove', (e) => { st.style.setProperty('--mx', (e.clientX / innerWidth - 0.5).toFixed(3)); st.style.setProperty('--my', (e.clientY / innerHeight - 0.5).toFixed(3)); });
}

// what drifts through the air, drawn in the same big pixels as the characters
const AIR = { bubble: { n: 34, c: ['#d8fbff', '#9fe6ee', '#ffffff'], vy: -0.55, vx: 0.05, s: [1, 3], ring: true }, snow: { n: 70, c: ['#ffffff', '#dbeeff'], vy: 0.5, vx: -0.22, s: [1, 2] }, ember: { n: 48, c: ['#ffb03a', '#ff6a2a', '#ffe27a'], vy: -0.7, vx: 0.2, s: [1, 2] }, leaf: { n: 22, c: ['#b8e05a', '#7cbf3f', '#f4f0a0'], vy: 0.35, vx: -0.6, s: [1, 2], sway: 1.2 }, dust: { n: 40, c: ['#fff0c4', '#ffdc92'], vy: -0.05, vx: 0.35, s: [1, 1] }, star: { n: 46, c: ['#ffffff', '#e6b8ff', '#a9d4ff'], vy: -0.12, vx: 0.04, s: [1, 2], blink: true } };
function drift(st, kind) {
  const cv = $('.air', st), g = cv.getContext('2d'), P = 3; let bits = [], was = '', last = 0;
  const make = (a, any) => ({ x: Math.random() * cv.width, y: any ? Math.random() * cv.height : a.vy < 0 ? cv.height + 3 : -3, s: a.s[0] + Math.floor(Math.random() * (a.s[1] - a.s[0] + 1)), c: a.c[Math.floor(Math.random() * a.c.length)], k: 0.5 + Math.random(), f: Math.random() * 6.3 });
  const frame = (t) => {
    if (!st.isConnected) return; requestAnimationFrame(frame); if (t - last < 33) return; last = t;
    const W = Math.ceil(st.clientWidth / P), H = Math.ceil(st.clientHeight / P); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; was = ''; }
    const a = AIR[kind()] || AIR.dust; if (was !== kind()) { was = kind(); bits = Array.from({ length: Math.round(a.n * Math.min(1, W / 330)) }, () => make(a, true)); }
    g.clearRect(0, 0, W, H);
    bits.forEach((b, n) => {
      b.x += a.vx * b.k + Math.sin(t / 900 + b.f) * 0.18 * (a.sway || 1); b.y += a.vy * b.k; if (b.y < -4 || b.y > H + 4 || b.x < -4 || b.x > W + 4) bits[n] = a.vy && Math.abs(a.vy) > 0.2 ? make(a) : { ...make(a, true), x: a.vx > 0 ? -2 : W + 2 };
      if (a.blink && Math.sin(t / 500 * b.k + b.f) < -0.2) return;
      const x = Math.round(b.x), y = Math.round(b.y); g.fillStyle = b.c;
      if (a.ring && b.s > 1) { const r = b.s + 1; g.fillRect(x + 1, y, r - 1, 1); g.fillRect(x + 1, y + r, r - 1, 1); g.fillRect(x, y + 1, 1, r - 1); g.fillRect(x + r, y + 1, 1, r - 1); } else g.fillRect(x, y, b.s, b.s);
    });
  };
  if (!calm()) requestAnimationFrame(frame);
}

/* ---------------- the other pages on the same stage ---------------- */
const FACE = { 1: 6, 2: 9, 3: 16, 4: 22, 5: 24, 6: 27, 7: 32, 8: 15, 9: 37 };
export const choose = (i) => { chosen = i; };
export const painted = () => PICS && S.R?.characters?.length > 0;
export const placeUrl = (w) => (PICS && FACE[w] ? art('Place' + FACE[w]) : '');
const stands = (k) => `<img src="${art('Stand' + k.ci)}" alt="" title="${esc(k.name)}">`;

// Worlds: seven painted gates side by side, with whoever is there standing in front
// with every job done, the one thing that fills up next
const soon = () => { const c = S.R.brief.clock, now = Date.now(), v = c && [...c.ready, ...c.next].filter((q) => !/^(event|happy|reset|dry|books)/.test(q.id)).sort((a, b) => a.at - b.at)[0]; return v ? ` ${v.at <= now ? 'Waiting for you' : 'Next to fill up'}: ${esc(v.name)}.` : ''; };
export function gates(view, WORLDS) {
  const at = {}; for (const k of S.R.characters) if (k.mapId != null) (at[worldOf(k.mapId)] ||= []).push(k);
  view.innerHTML = `<div class="gates"><h1 class="sr">Worlds</h1>${WORLDS.filter(([w]) => w < 8).map(([w, n]) => `<a href="#/world/${w}" aria-label="${esc(`World ${w}, ${n}${at[w] ? `, ${at[w].map((k) => k.name).join(', ')} here` : ''}`)}"><span class="gp" style="background-image:url('${placeUrl(w)}')"></span><span class="gn"><i>${w}</i><b>${esc(n)}</b></span><span class="gs">${(at[w] || []).map(stands).join('')}</span></a>`).join('')}</div>
    <nav class="gmore" aria-label="More places"><a class="chunk dim" href="#/map">Map</a><a class="chunk dim" href="#/world/8">Classes</a><a class="chunk dim" href="#/world/9">Account</a></nav>`;
}

// Team: everyone where they stand. Whoever should move comes first and says where to.
export function wall(view, rows, spot, goal) {
  const C = S.R.characters, open = (r) => !r.stay && !S.R.brief.hiding[`team:${r.i}`]?.tick, l = [...rows].sort((a, b) => open(b) - open(a)), n = l.filter(open).length;
  view.innerHTML = `<header class="wallh"><h1>Team</h1><p>${n ? `${n === 1 ? 'One of you wants' : `${n} of you want`} to move.` : 'Everyone is in the right place.'}</p></header><div class="wall">${l.map((r) => { const c = C[r.i], go = open(r), [p] = placeOf(c.mapId, c.mapId != null ? worldOf(c.mapId) : 1); return `<button class="card1 ${go ? 'go1' : ''}" data-hero="${r.i}" style="background-image:url('${art('Place' + p)}')"><img src="${art('Hero' + c.ci)}" alt="" loading="lazy"><span><b>${esc(c.name)}</b><small>Lv ${c.level}, ${esc(go ? r.role : c.map || '')}</small>${go ? `<em>${glyph('arrow')}${esc(spot(r))}</em>` : r.hint ? `<small class="maybe">or ${esc(r.hint)}</small>` : ''}</span></button>`; }).join('')}</div>${goal}<p class="small"><a class="lnk" href="#/team/notes">Why each one is where they are</a></p>`;
  view.onclick = (e) => { const b = e.target.closest('[data-hero]'); if (!b) return; chosen = +b.dataset.hero;
    S.peek = rows.find((r) => r.i === chosen && r.stay && r.hint) ? chosen : null; location.hash = S.peek == null ? '#/' : '#/team/notes'; }; // a hint opens its reason
}
