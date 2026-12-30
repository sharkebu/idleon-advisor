// The team plan: one job for every character, in the order to log in. Master classes first take the farm only they can
// do, then the Lab, the skill leader and the places your focus asks for; the rest keep pushing kills.
import { num, list, parkedAt } from './parse.mjs';
import D from './live-data.mjs';

const FARMS = { 'Arcane Cultist': ['tesseract', 'Tachyons'], 'Death Bringer': ['grimoire', 'Bones'], 'Wind Walker': ['compass', 'Stardust'] };
import { lexicon, node, WORLD } from './world.mjs';
import { gearUps } from './gear.mjs';
import { munchers, MUNCH_MAPS } from './ready.mjs';
import { farOf, nextDoor } from './early.mjs';
import { loose } from './loose.mjs';
import { fmt } from './coach.mjs';
import { mainframe } from './boards/w4.mjs';
import { atCrevasse } from './playbooks/w7.mjs';

const SKILL = { 1: 'Mining', 3: 'Choppin', 4: 'Fishing', 6: 'Catching' };
let MOBS = null;
// a whole-word mention: 'Mage' must not match inside 'BigMage2'
const says = (text, name) => { for (let k = text.indexOf(name); k >= 0; k = text.indexOf(name, k + 1)) if (!/\w/.test(text[k - 1] || '') && !/\w/.test(text[k + name.length] || '')) return true; return false; };
// the first monster or map a piece of advice names
function placeIn(text) {
  MOBS ||= Object.entries(lexicon([])).filter(([, v]) => /^(monster|map):/.test(v[0])).sort((a, b) => b[0].length - a[0].length);
  // the place mentioned first in the sentence is the one it is about
  let best = null;
  for (const [name, [id]] of MOBS) {
    for (let k = text.indexOf(name); k >= 0; k = text.indexOf(name, k + 1)) {
      if (/\w/.test(text[k - 1] || '') || /\w/.test(text[k + name.length] || '')) continue;
      if (!best || k < best.k) best = { k, name, id };
      break;
    }
  }
  if (best) {
    const n = node(best.id), mob = best.id.startsWith('monster:');
    return { id: best.id, name: best.name, raw: mob ? best.id.slice(8) : null, map: mob ? n?.m : +best.id.slice(4), w: n?.w };
  }
  return null;
}

export function teamPlan({ s, C, rep, brief, x }) {
  const chars = rep.characters.map((c) => ({ ...c, raw: s[`AFKtarget_${c.i}`], lv: list(s[`Lv0_${c.i}`]).map((v) => num(v)) }));
  const of = (cls) => chars.filter((c) => c.cls === cls).sort((a, b) => b.level - a.level);
  const free = new Set(chars.map((c) => c.i)), plan = {};
  const steps = (id) => brief.steps?.[id] || [];
  const step = (book, sid) => steps(book).find((x) => x.id === `${book}:${sid}`);
  const ladder = (id) => rep.ladders.find((l) => l.id === id);
  const give = (c, job) => { if (!c || !free.has(c.i)) return false; free.delete(c.i); plan[c.i] = job; return true; };
  const pick = (want, l = chars) => l.filter((c) => free.has(c.i)).sort((a, b) => want(b) - want(a))[0];
  // a job that names a mob or map: who is already there wins, so nobody moves without need
  const placeJob = (text, base) => {
    const p = placeIn(text);
    return { ...base, place: p, keep: false };
  };
  const at = (c, p) => !!p && ((p.raw && c.raw === p.raw) || (!p.raw && p.map != null && c.mapId === p.map));

  // portal pushers: a character opening the next map keeps doing it. Portal kills count per character.
  const P = Object.fromEntries((brief.portals || []).map((p) => [p.i, p]));
  const days = (p) => (p?.eta == null ? null : Math.ceil(p.eta));
  const pushJob = (c) => {
    const p = P[c.i], d = days(p), per = p.rate?.perDay;
    return { role: 'Working on the next map', why: `${Math.round(p.next.left / 1e6)}M of ${Math.round(p.next.req / 1e6)}M kills left on ${p.mapName} to open ${p.next.toName}.${per > 0 ? ` At its pace (${(per / 1e6).toFixed(1)}M a day) that is about ${d} day${d === 1 ? '' : 's'}.` : p.rate ? ' No kills counted lately: they only count when you claim its AFK.' : ' Its pace shows after two saves on this map.'}${d > 45 ? ' That is slow: one stronger character opening it first and the rest following may be quicker.' : ''}`, task: `Keep it on ${c.target} (${p.mapName}) until ${p.next.toName} opens.`, detail: 'It also earns W7 EXP here.', place: null, board: null, kind: 'push', eta: d };
  };
  const pushing = (c) => !!P[c.i]?.next && P[c.i].w === 7;
  const soon = (c) => pushing(c) && days(P[c.i]) != null && days(P[c.i]) <= 7;

  // 0. the map the player chose on the Goal page: the team that decides its date walks there first
  const G = brief.goal?.chosen ? brief.goal : null;
  for (const stop of G?.stops || []) for (const w of stop.walkers || []) {
    const c = chars[w.i], mob = Object.entries(C.mapEnemies || {}).find(([, m]) => m === stop.m)?.[0], n = mob && node('monster:' + mob);
    if (c) give(c, { role: `Goal: ${G.name}`, why: `One of the ${G.team.length === 1 ? 'characters' : G.team.length} your goal waits for. ${Math.ceil(w.left / 1e6)}M kills left on ${stop.name}.`, task: c.mapId === stop.m ? `Keep it on ${stop.name}.` : `Move it to ${stop.name}.`, detail: '', place: { id: `map:${stop.m}`, name: stop.name, raw: null, map: stop.m, w: 7, mob: n?.n }, board: null, kind: c.mapId === stop.m ? 'push' : 'move' });
  }

  // 0b. places a player only parks on purpose: the Ore Muncher maps and The Hole. Nobody is pulled out of them.
  const M = chars.some((c) => MUNCH_MAPS.includes(c.mapId)) ? munchers(x) : [];
  for (const c of chars) {
    const m = M.find((v) => v.map === c.mapId);
    if (m) give(c, { role: 'Ore Muncher', why: `Every AFK hour here feeds the ${m.name}, rank ${m.rank}. The ore pays for its upgrades and the Resource Fund.`, task: `Keep it on ${c.target} (${c.map}).`, detail: '', place: null, board: 'munchers', kind: 'keep' });
    else if (c.mapId === 216 && c.raw && c.raw !== 'Nothing') give(c, { role: 'The Hole', why: c.raw === 'caveC' ? 'Ancient Golems drop torches for the Temple.' : 'Its cavern only grows while someone stands in it.', task: `Keep it on ${c.target} in The Hole.`, detail: '', place: null, board: 'caverns', kind: 'keep' });
  }

  // 0c. the Laboratory and the altar are such places too. The week's vote is named when the save carries it.
  const vote = num(list(s.servervars?.voteCategories)[0], -1), POST = {
    Laboratory: { role: 'Laboratory', why: 'It gains Lab EXP here, and Lab reach grows with it.', vote: 31, says: 'Lab EXP', board: 'lab' },
    Divinity: { role: 'Divinity', why: 'It gains Divinity EXP and points here.', vote: 23, says: 'Divinity EXP', board: 'divinity' },
  };
  for (const c of chars) {
    const p = POST[parkedAt(s, c.i)]; if (!p) continue;
    give(c, { role: p.role, why: `${p.why}${vote === p.vote ? ` This week's Bonus Ballot adds at least ${D.ballot[vote][1]}% ${p.says}.` : ''}`, task: `Keep it in ${c.raw === 'Laboratory' ? 'the Laboratory' : 'Divinity'}.`, detail: '', place: null, board: p.board, kind: 'keep' });
  }

  // 1. farms only one class can do
  const farm = (cls, book, sid, role, why) => {
    const l = of(cls), st = step(book, sid), lad = ladder(book);
    if (!l.length || (lad && lad.done)) return;
    // one master class farm at a time: the one in focus. The others only keep farming if they already stand there.
    const focused = brief.focus?.some((f) => f.id === book);
    const p = st ? placeIn(`${st.do} ${st.detail}`) : null, f = l.filter((v) => free.has(v.i)), c = f.find((v) => at(v, p)) || f.find((v) => !soon(v)) || f[0];
    if (!c) return;
    if (!focused && !at(c, p)) return;
    if (soon(c)) { give(c, { ...pushJob(c), why: `${pushJob(c).why} After that, back to ${role.toLowerCase()}: ${why}` }); return; }
    give(c, { role, why, task: st ? st.do : `AFK in your farm form on your best ${role.toLowerCase()} map.`, detail: st?.detail || '', place: p, board: book, kind: 'unique' });
  };
  farm('Arcane Cultist', 'tesseract', 'farm', 'Tachyons', 'Only an Arcane Cultist in Arcanist Form collects tachyons for the Tesseract.');
  farm('Death Bringer', 'grimoire', 'farm-bone', 'Bones', 'Only a Death Bringer in Wraith Form collects bones for the Grimoire.');
  farm('Wind Walker', 'compass', 'dust', 'Stardust', 'Only a Wind Walker in Tempest Form collects dust for the Compass.');

  // 2. one Laboratory character: the highest Lab level. Nobody is sent when somebody already counts as in the Lab: standing
  // there, linked to Arctis, or everyone at once (Divine Design, Pocket Divinity, Coral Kid, King Doot).
  const tubed = Array.isArray(s.Lab?.[0]) && mainframe(x).P.length > 0;
  const lab = tubed || chars.some((c) => c.raw === 'Laboratory') ? null : pick((c) => c.lv[12]);
  if (lab && lab.lv[12] > 0) give(lab, { role: 'Laboratory', why: `Nobody counts as in the Lab in this save, so its bonuses are off. Highest Lab level on the account (${lab.lv[12]}).`, task: 'Set AFK target to the Laboratory and keep it there.', detail: '', place: null, board: 'lab', kind: 'skill', target: 'Laboratory' });

  // 2b. overnight advice that names a character (finish a portal) keeps that character on it; play-time advice becomes a note
  const play = {};
  for (const [book, l] of Object.entries(brief.steps || {})) for (const st of l) {
    if (!['overnight', 'active'].includes(st.when)) continue;
    const text = `${st.do} ${st.detail}`, c = chars.find((v) => v.name && v.name.length >= 4 && says(st.do, v.name));
    if (!c) continue;
    if (st.when === 'active' || !free.has(c.i)) { (play[c.i] ||= []).push(st.do); continue; }
    give(c, { role: book.replace(/^tome:(\d+)$/, (_, n) => (book === 'tome:117' ? 'Working on the next map' : C.tome?.[n]?.name || 'Tome')).replace(/^\w/, (x) => x.toUpperCase()), why: st.detail || st.do, task: st.do, detail: '', place: placeIn(text), board: book.startsWith('tome:') ? null : book, kind: 'named' });
  }

  // 3. the Voidwalker raises the gathering skill it trails most narrowly: Right Hand and Left Hand only help characters below it
  const vw = of('Voidwalker').find((c) => free.has(c.i));
  if (vw) {
    const gaps = Object.entries(SKILL).map(([k, n]) => ({ n, gap: Math.max(...chars.map((c) => c.lv[k])) - vw.lv[k], lv: vw.lv[k] })).filter((g) => g.gap > 0).sort((a, b) => a.gap - b.gap);
    if (gaps.length) give(vw, { role: `${gaps[0].n} leader`, why: `Right Hand of Action and Left Hand of Learning only help characters below the Voidwalker. It is ${gaps[0].gap} level${gaps[0].gap === 1 ? '' : 's'} behind your top ${gaps[0].n} (${gaps[0].lv}).`, task: `AFK it on the best ${gaps[0].n} spot it can reach.`, detail: gaps.length > 1 ? `After that: ${gaps.slice(1).map((g) => `${g.n} (${g.gap} behind)`).join(', ')}.` : '', place: null, kind: 'skill' });
  }

  // 3b. everyone opening a W7 map keeps going
  for (const c of chars) if (free.has(c.i) && pushing(c)) give(c, pushJob(c));

  // 4. what today's focus and the Death Note want people parked on
  for (const m of brief.overnight?.moves || []) {
    const c = chars.find((v) => v.name === m.who);
    give(c, { role: 'Death Note', why: `${m.to} still needs about ${Math.round(m.left / 1e6)}M kills for its next skull.`, task: `Move ${m.from ? `from ${m.from} ` : ''}to ${m.to} (W${m.w}).`, detail: '', place: placeIn(m.to), board: 'deathnote', kind: 'move' });
  }
  for (const a of brief.afk || []) {
    if (/^(tesseract|grimoire|compass):/.test(a.id)) continue;
    const p = placeIn(`${a.do} ${a.detail}`); if (!p) continue;
    const c = pick((v) => (at(v, p) ? 100 : 0) + (v.cls === 'Siege Breaker' || v.cls === 'Elemental Sorcerer' ? 2 : 0) + (v.cls === 'Death Bringer' ? 1 : 0));
    give(c, { role: a.system.replace(/ \(.*/, ''), why: a.detail || a.do, task: a.do, detail: '', place: p, board: a.id.split(':')[0], kind: 'focus' });
  }
  // Spelunking tunnels want the best Spelunkers
  const sp = step('spelunking', 'chapter-two') || step('spelunking', 'low-levels');
  if (sp) for (let k = 0; k < 2; k++) {
    const deep = placeIn(sp.do)?.map === 304, ok = deep ? new Set(atCrevasse(x).map((v) => v.i)) : null, top = Math.max(...chars.map((v) => v.lv[19]));
    const c = pick((v) => (pushing(v) ? 0 : v.lv[19]), chars.filter((v) => !ok || ok.has(v.i)));
    if (!c || c.lv[19] <= 0 || pushing(c)) break;
    // a beginner next to grown Spelunkers starts in the first tunnel, which asks 25 times less efficiency
    if (c.lv[19] < top / 2 && deep) { give(c, { role: 'Spelunking', why: `Spelunking LV ${c.lv[19]}, your best is ${top}. The first tunnel asks for far less efficiency than the next one.`, task: `AFK it in the Spelunking tunnel in ${WORLD.mapNames[301]}.`, detail: '', place: { id: 'map:301', name: WORLD.mapNames[301], raw: null, map: 301, w: 7 }, board: 'spelunking', kind: 'skill' }); continue; }
    give(c, { role: 'Spelunking', why: `Spelunking LV ${c.lv[19]}, one of your best. Tunnels earn the pages that power your chapters.`, task: sp.do, detail: sp.detail, place: placeIn(sp.do), board: 'spelunking', kind: 'skill' });
  }

  // what fighting on this map is good for, in an account that is still opening worlds
  const far = farOf(x), use = (c) => {
    if (far >= 7) return 'Kills here feed W7 portals, the Death Note and drops.';
    const w = Math.floor(c.mapId / 50) + 1, d = w === far ? nextDoor(x, c.i, w) : null;
    if (d && d.m === c.mapId) return `${Math.round(d.left).toLocaleString('en-US')} more kills here open ${d.toName} for it.`;
    return d ? `Coins, EXP and drops come in here. Its next closed door is on ${d.name}, move it there once it kills those monsters easily.` : 'Coins, EXP and drops for the whole account.';
  };
  // 5. everyone else keeps fighting where they are, or goes back to a fight if idle
  for (const c of chars) if (free.has(c.i)) {
    const idle = !c.raw || c.raw === 'Nothing';
    give(c, idle
      ? { role: 'Fighting', why: 'It has no AFK target, so it earns nothing.', task: far >= 7 ? 'Give it an AFK target: your newest W7 map, or a Death Note mob.' : 'Give it an AFK target: the furthest monster it beats easily.', detail: '', place: placeIn(step('tome:117', 'followers')?.do || ''), board: far >= 3 ? 'deathnote' : null, kind: 'move' }
      : { role: 'Fighting', why: use(c), task: `Keep it on ${c.target} (${c.map}).`, detail: '', place: null, kind: 'keep' });
  }

  // 6. a parked character with something clearly better to do gets a hint, not an order: a pasted save rarely says why it is
  // there. Silent in the week of its own vote, and for the best Lab character, whose place is the Lab.
  const bought = new Set(list(s.Compass?.[2]).map(String)), W0 = (far - 1) * 50, inLab = chars.filter((c) => c.raw === 'Laboratory').sort((a, b) => b.lv[12] - a.lv[12])[0], taken = new Set();
  const nearDoor = (c) => {
    let best = null;
    for (let m = W0; m < W0 + 50; m++) list(list(s[`KLA_${c.i}`])[m]).forEach((v, d) => {
      const req = num(list(C.mapPortals?.[m])[d]), left = num(v), to = list(WORLD.portalDest?.[m])[d], name = WORLD.mapNames[to];
      if (!(req > 0 && left > 0 && left < req * 0.25) || to === m || !name || /^(unused|filler)/i.test(name) || bought.has(`${m}_${d}`)) return;
      if (!best || left / req < best.share) best = { share: left / req, left, m, name };
    });
    return best;
  };
  for (const c of chars) {
    const p = POST[parkedAt(s, c.i)], j = plan[c.i]; if (!p || j.kind !== 'keep' || vote === p.vote || c === inLab) continue;
    const [book, what] = FARMS[c.cls] || [], lad = book && ladder(book), door = nearDoor(c), unless = D.ballot[vote] ? 'The weekly bonus is a different one now, so ' : 'If it is not here for the weekly bonus, ';
    if (book && lad && !lad.done && brief.focus?.some((f) => f.id === book) && !taken.has(book) && !chars.some((o) => plan[o.i].kind === 'unique' && plan[o.i].board === book)) { taken.add(book); j.hint = what; j.detail = `${unless}${what} would be worth more: only ${/^A/.test(c.cls) ? 'an' : 'a'} ${c.cls} can farm ${what === 'Stardust' ? 'it' : 'them'}.`; }
    else if (door) { j.hint = WORLD.mapNames[door.m]; j.detail = `${unless}${j.hint} is the better place: ${fmt(Math.ceil(door.left))} more kills open ${door.name} for it.`; }
  }

  // the small things to fix the next time you log in on a character
  const jobs = list(s.CauldronJobs1), pocket = num(s.Divinity?.[25]), ups = gearUps(s).filter((g) => g.ready && g.slot === 'Weapon');
  const ends = loose(x);
  const rows = chars.map((c) => {
    const j = plan[c.i], p = j.place, todo = [];
    if (j.kind !== 'push' && pushing(c)) todo.push(`Its own portal on ${P[c.i].mapName} waits: ${Math.round(P[c.i].next.left / 1e6)}M kills left`);
    for (const x of play[c.i] || []) todo.push(`When you play it: ${x}`);
    for (const g of ups.filter((u) => u.c === c.i)) todo.push(`Craft ${g.toName} from its ${g.fromName}: the materials are in storage`);
    for (const v of ends[c.i]?.list || []) todo.push(v.text);
    if (c.away > 20) todo.push(`Claim ${Math.round(c.away)}h of AFK`);
    if (pocket > 0 && num(s.Divinity?.[12 + c.i], -1) < 0) todo.push('Link it to a Divinity god');
    if (c.i < 10 && jobs.length && num(jobs[c.i], -1) === -1) todo.push('Put it in a cauldron or on a sigil');
    const traps = list(s[`PldTraps_${c.i}`]).filter((t) => Array.isArray(t) && num(t[0], -1) >= 0).length;
    if (list(s[`PldTraps_${c.i}`]).length && traps === 0) todo.push('Place traps');
    const stay = j.kind === 'keep' || j.kind === 'push' || (p && at(c, p)) || (j.target && c.raw === j.target);
    return { i: c.i, name: c.name, cls: c.cls, ci: c.ci, level: c.level, now: { target: c.target || 'nothing', map: c.map, mapId: c.mapId }, role: j.role, why: j.why, task: j.task, detail: j.detail, hint: j.hint || null, place: p ? { id: p.id, name: p.name, map: p.map, w: p.w, mapName: WORLD.mapNames[p.map] || '' } : null, board: j.board || null, kind: j.kind, stay: !!stay, todo };
  });
  // log in on the characters that need you first: moves, then unique farms, then the rest
  const order = (r) => (!r.stay ? 0 : r.kind === 'unique' ? 1 : r.kind === 'push' ? 2 : r.todo.length ? 3 : 4);
  return rows.sort((a, b) => order(a) - order(b) || a.i - b.i);
}
