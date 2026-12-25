// Home: the world itself, with your characters where they stand and one thing you could do next. No list, no clock, no count.
import { $, S, esc, glyph, pic, face } from './core.js';
import { atlas, mapUrl, SIZE } from './atlas.js';

const [W, H] = SIZE, worldOf = (m) => Math.floor(m / 50) + 1;
let turn = 0, last = null;

// where a job happens: its own map, else the spot its system stands on in that world
function spotOf(v, A) {
  const m = v?.place?.id?.startsWith('map:') ? +v.place.id.slice(4) : null;
  return A.maps.find((p) => p.m === m) || (v?.board && A.maps.find((p) => p.w === v.w && p.systems.some((s) => s.board === v.board))) || null;
}
const busiest = (A) => { const n = {}; for (const c of S.R.characters) if (A.maps.some((p) => p.m === c.mapId)) n[worldOf(c.mapId)] = (n[worldOf(c.mapId)] || 0) + 1; return +(Object.entries(n).sort((a, b) => b[1] - a[1])[0]?.[0] || 1); };

export async function scene(view, { deed, jobPic, tickAttrs, fallback }) {
  const token = (scene.t = {}); let A;
  try { A = await atlas(); } catch { if (scene.t === token) fallback(); return; }
  if (scene.t !== token || !/^(#\/?)?$/.test(location.hash)) return;
  const picks = S.R.brief.today?.picks || [], v = picks.length ? picks[turn % picks.length] : null, spot = spotOf(v, A), goal = S.R.brief.goal;
  const w = spot?.w || (v?.w >= 1 && v?.w <= 7 ? v.w : busiest(A)), maps = A.maps.filter((p) => p.w === w), at = {};
  S.R.characters.forEach((c, i) => { if (maps.some((p) => p.m === c.mapId)) (at[c.mapId] ||= []).push([c, i]); });
  const walker = v?.goal && v.who != null ? S.R.characters[v.who] : null, from = walker && maps.find((p) => p.m === walker.mapId);
  const pos = (p) => `left:${((p.x / W) * 100).toFixed(2)}%;top:${((p.y / H) * 100).toFixed(2)}%`;
  const crowd = (p) => `<div class="crowd" style="${pos(p)}">${at[p.m].map(([c, i]) => `<a href="#/characters" class="${walker === c ? 'me' : ''}" aria-label="${esc(`${c.name}, ${p.name}`)}">${c.gained ? `<em>+${c.gained} LV</em>` : ''}${face(i)}<b>${esc(c.name)}</b></a>`).join('')}</div>`;
  const gain = v?.gain ? (goal?.name && / sooner$/.test(v.gain) ? `You reach ${goal.name} ${v.gain}.` : v.gain) : '';
  const how = v?.board ? `#/board/${encodeURIComponent(v.board)}` : v?.goal ? '#/goal' : '';
  view.innerHTML = `<div class="scene"><div class="land2" style="${mapUrl(w) ? `background-image:url('${mapUrl(w)}')` : ''}">
      ${from && spot && from !== spot ? `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><line x1="${from.x}" y1="${from.y}" x2="${spot.x}" y2="${spot.y}"/></svg>` : ''}
      ${maps.filter((p) => at[p.m]).map(crowd).join('').replaceAll(' loading="lazy"', '')}
      ${spot ? `<div class="mark ${at[spot.m] ? 'busy' : ''}" style="${pos(spot)}"><i>!</i><b>${esc(spot.name)}</b></div>` : ''}</div>
    <section class="say quest" ${v ? tickAttrs(v) : ''} aria-live="polite">${v ? `<span class="port">${jobPic(v)}</span><div><h1>${esc(v.title)}</h1><p>${esc(walker ? `Now at ${walker.map}.` : deed(v))}</p>${gain ? `<p class="good">${esc(gain)}</p>` : ''}</div>
      <footer><button class="btn" data-tick>Done</button>${picks.length > 1 ? '<button class="btn ghost" data-other>Something else</button>' : ''}${how ? `<a class="lnk" href="${how}">Show me how</a>` : ''}</footer>`
    : `<span class="port">${glyph('moon')}</span><div><h1>All quiet</h1><p>Your team is farming on its own. Nothing here needs you today.</p></div><footer><a class="btn ghost" href="#/worlds">Look around</a></footer>`}</section></div>`;
  const box = $('.scene', view), land = $('.land2', view), say = $('.say', view), eye = spot || maps.find((p) => at[p.m]) || { x: W / 2, y: H / 2 };
  // close enough to recognise the place, never past the edge of the map, and clear of the speech box
  const aim = (p) => { const bw = box.clientWidth, bh = box.clientHeight, free = say.offsetTop, k = Math.max(bw / W, bh / H) * 1.3, rim = 11 * k, lim = (n, lo) => Math.min(-rim, Math.max(lo + rim, n)); // the picture has a wooden frame that stays out of sight
    land.style.width = `${W * k}px`; land.style.height = `${H * k}px`; land.style.transform = `translate(${lim(bw / 2 - p.x * k, bw - W * k)}px, ${lim(free / 2 - p.y * k, bh - H * k)}px)`; };
  if (last && last.w === w) { land.style.transition = 'none'; aim(last.eye); land.offsetWidth; land.style.transition = ''; }
  aim(eye); last = { w, eye };
  scene.ro?.disconnect(); scene.ro = new ResizeObserver(() => { if (box.isConnected) aim(eye); else scene.ro.disconnect(); }); scene.ro.observe(box);
  view.onclick = (e) => { if (e.target.closest('[data-other]')) { turn++; scene(view, { deed, jobPic, tickAttrs, fallback }).then(() => $('[data-other]', view)?.focus({ preventScroll: true })); } };
}
