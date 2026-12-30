// Everything the app asks for, independent of where saves are kept. The local server backs it with files,
// the web version with the browser's own storage. Storage calls are synchronous; persistence may lag behind.
import { analyse, summarise, pick, STAGES, ENGINE_VERSION } from './index.mjs';
import { quantityForPoints } from './tome.mjs';
import { advise, HIDE } from './advisor.mjs';
import { BOOKS } from './playbooks/index.mjs';
import { actor } from './cast.mjs';
import { BOARDS, boardContext, boardSummary, buildBoard } from './boards/index.mjs';
import { entity, lexicon, itemsIn, brief as itemBrief, WORLD, ref } from './world.mjs';
import { teamPlan } from './team.mjs';
import { flow } from './flow.mjs';
import { today, DAYS, DAY } from './today.mjs';
import { waitsForPc } from './phone.mjs';
import { mine } from './mine.mjs';
import { nameGuess, cleanNames } from './names.mjs';
import { clock } from './clock.mjs';
import { round } from './round.mjs';
import { atlas } from './atlas.mjs';
import { goalView } from './goal.mjs';
import { damageView } from './damage.mjs';
import { boostView } from './boost.mjs';
import { buckets } from './buckets.mjs';
import { raise } from './raise.mjs';
import { farOf } from './early.mjs';
import { portals, w7grid, w7help, goals as goalList } from './progress.mjs';

const weekOf = (t) => Math.floor(t / 6048e5);
const isObj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
const entry = (v) => (Number.isFinite(v) ? { t: v } : isObj(v) && Number.isFinite(v.t) ? { t: v.t, title: String(v.title ?? '').slice(0, 240), minutes: Math.min(240, Math.max(0, Number(v.minutes) || 0)), kind: v.kind in HIDE ? v.kind : 'now', system: String(v.system ?? '').slice(0, 80) } : null);
const aside = (v) => (Number.isFinite(v) ? { until: v, title: '' } : isObj(v) && Number.isFinite(v.until) ? { until: v.until, title: String(v.title ?? '').slice(0, 240) } : null);
const clean = (o, f) => Object.fromEntries(Object.entries(isObj(o) ? o : {}).map(([k, v]) => [k, f(v)]).filter(([k, v]) => v && /^[\w:.-]{1,80}$/.test(k)));
export function tidyUser(u = {}, now = Date.now()) {
  const done = clean(u.done, entry), skip = clean(u.skip, aside);
  for (const k in done) if (done[k].t < now - 60 * 864e5) delete done[k];
  for (const k in skip) if (skip[k].until < now) delete skip[k];
  const focus = Object.fromEntries(Object.entries(isObj(u.focus) ? u.focus : {}).filter(([, v]) => isObj(v) && Number.isFinite(v.since)));
  return { done, skip, minutes: [15, 30, 60, 120].includes(u.minutes) ? u.minutes : 30, day: DAYS.includes(u.day) ? u.day : DAY, target: u.target === 0 || (Number.isInteger(u.target) && u.target > 300 && u.target < 327) ? u.target : null, auto: u.auto !== false, phone: typeof u.phone === 'boolean' ? u.phone : null, ballot: isObj(u.ballot) && Number.isInteger(u.ballot.i) && u.ballot.i > 0 && u.ballot.i < 60 && u.ballot.w === weekOf(now) ? { i: u.ballot.i, w: u.ballot.w } : null, names: cleanNames(u.names), pc: Object.fromEntries(Object.entries(isObj(u.pc) ? u.pc : {}).filter(([k, v]) => /^[\w:.-]{1,80}$/.test(k) && typeof v === 'boolean')), focus, wins: Array.isArray(u.wins) ? u.wins.filter((w) => isObj(w) && w.key) : [], goals: Object.fromEntries(Object.entries(isObj(u.goals) ? u.goals : {}).filter(([k, v]) => /^[\w-]{1,60}$/.test(k) && Number.isFinite(v) && v > 0).slice(0, 30)) };
}
// counts come in whole steps: round a target up (or down for lower-is-better rows)
const whole = (r, v) => (v == null || !Number.isInteger(r.q) ? v : r.curve === 3 ? Math.floor(v + 1e-9) : Math.ceil(v - 1e-9));

/**
 * store: { ids(), read(id), stamp(id), add(json, opt) -> {id, changed, time, characters} }
 * keep:  { user: { load(), save(u) }, history: { load(), save(h) } }
 * fight(), boost(): the damage and the stat calculation of the newest save, where there is one (the local server only)
 * extra(): fields merged into every report (sync state and the like)
 */
export function createService({ C, store, keep, extra = () => ({}), fight = () => null, boost = () => null, onUser = () => {}, now = Date.now }) {
  let cache = null, rev = 0, lastBrief = null, user = tidyUser(keep.user.load() || {}, now()), dirty = false;
  const BOOT = now().toString(36);
  const saveUser = () => { user = tidyUser(user, now()); dirty = true; keep.user.save(user); dirty = false; };

  // One small record per save, kept so a year of saves does not have to be re-read.
  function history(bad) {
    const h = keep.history.load() || {}, old = h.version === ENGINE_VERSION ? h.saves || {} : {}, saves = {};
    let changed = h.version !== ENGINE_VERSION;
    for (const id of store.ids()) {
      const at = store.stamp(id);
      if (old[id]?.at === at) { saves[id] = old[id]; continue; }
      changed = true;
      try { saves[id] = { at, ...summarise(id, store.read(id), C) }; } catch (e) { bad.push({ id, error: e.message }); }
    }
    if (changed || Object.keys(old).length !== Object.keys(saves).length) try { keep.history.save({ version: ENGINE_VERSION, saves }); } catch { /* only a cache */ }
    return Object.values(saves).sort((a, b) => a.time - b.time);
  }

  function report() {
    if (cache) return cache;
    const bad = [], sums = history(bad), { now: n0, base, last, old } = pick(sums);
    if (!n0) return { empty: true, bad };
    const find = (k) => [...sums].reverse().find((x) => x[k])?.[k];
    const ids = [...new Set([n0, base, last, old].filter(Boolean).map((x) => x.id))];
    const r = analyse(ids.map((id) => ({ id, json: store.read(id) })), C, { names: find('names') || user.names, cut: find('cut'), companions: find('companions') });
    const n = r.now;
    // a pasted save does not say what the weekly vote gave: what the player picked counts until the week is over
    if (user.ballot?.w === weekOf(now())) n.s.servervars = { ...n.s.servervars, voteCategories: [user.ballot.i, ...(n.s.servervars?.voteCategories?.[0] === user.ballot.i ? n.s.servervars.voteCategories.slice(1) : [])] };
    // no save says what the characters are called: what the player set, or a guess to check
    const own = find('names') ? null : nameGuess(n.s), who = own && { set: !!user.names, found: own.found, names: user.names ? own.guess.map((_, i) => user.names[i] || '') : own.guess };
    // a baseline under two days old is too short to call a pace
    const span = r.prev ? (n.time - r.prev.time) / 864e5 : 0, days = span >= 2 ? span : null;
    cache = {
      cutTime: [...sums].reverse().find((x) => x.cut)?.time ?? null, stages: STAGES, time: n.time, prevTime: r.prev?.time ?? null, days, bad, raw: r, sums,
      tome: { ...n.tome, rows: n.tome.rows.map((x) => ({ ...x, prevQ: r.prev?.tome.rows[x.i].q ?? null, prevPts: r.prev?.tome.rows[x.i].points ?? null, plus25: x.locked ? null : whole(x, quantityForPoints(C.tome[x.i], x.q, 25)) })) },
      history: sums.map((x) => ({ id: x.id, time: x.time, total: x.total, stages: x.stages })),
      ladders: n.ladders.map((l) => ({ ...l, was: r.prev?.ladders.find((p) => p.id === l.id)?.stage ?? null })),
      actions: r.actions, characters: r.characters, slab: r.slab, who,
    };
    return cache;
  }

  // The report plus the advisor's read of it. The advisor remembers its focus, so that is stored when it changes.
  function view() {
    const rep = report();
    if (rep.empty) return { ...rep, ...extra() };
    const { raw, sums, ...pub } = rep, s = raw.now.s, t = now();
    const { brief, focus, wins } = advise({ rep, raw, sums, C, books: BOOKS, user, now: t });
    if (JSON.stringify([focus, wins]) !== JSON.stringify([user.focus, user.wins])) { user.focus = focus; user.wins = wins; dirty = true; }
    if (dirty) try { saveUser(); } catch { /* kept in memory, saved on the next view */ }
    // who has it and where to get it, for every item a task mentions
    const withItems = (x) => ({ ...x, items: itemsIn([x.title || x.do, x.why || x.detail, ...(x.steps || []).slice(0, 4)].join(' | '), 3).map((r) => itemBrief(s, r)) });
    for (const k of ['items', 'later']) brief.session[k] = brief.session[k].map(withItems);
    pub.actions = pub.actions.map(withItems);
    brief.afk = brief.afk.map(withItems);
    const x = boardContext(s, C, raw.now.tome, raw.now.ladders, t);
    lastBrief = brief;
    brief.failed = []; // a part that breaks is left out of the page; the tests check that this stays empty
    try { brief.portals = portals(s, C, sums); } catch (e) { brief.portals = []; brief.failed.push(`portals: ${e.message}`); }
    try { brief.w7 = w7grid(s, C); brief.w7help = w7help(s, C); } catch (e) { brief.w7 = null; brief.failed.push(`w7: ${e.message}`); }
    try { brief.goals = goalList(s, sums, user.goals); } catch (e) { brief.goals = []; brief.failed.push(`goals: ${e.message}`); }
    let dmg = null;
    try { dmg = fight(); brief.damage = damageView(dmg, sums, rep.characters.map((c) => c.mapId)); } catch (e) { brief.damage = null; brief.failed.push(`damage: ${e.message}`); }
    try { brief.hits = buckets(x, brief.far); } catch (e) { brief.hits = null; brief.failed.push(`hits: ${e.message}`); }
    try { brief.boost = boostView(boost()); } catch (e) { brief.boost = null; brief.failed.push(`boost: ${e.message}`); }
    try { brief.goal = brief.far < 7 ? null : goalView(s, C, sums, user.target, dmg?.chars || null); if (brief.goal) brief.goal.chosen = user.target !== 0 && Number.isFinite(brief.goal.best); if (brief.goal) brief.goal.off = user.target === 0; } catch (e) { brief.goal = null; brief.failed.push(`goal: ${e.message}`); }
    try { brief.team = teamPlan({ s, C, rep, brief, x }); } catch (e) { brief.team = []; brief.failed.push(`team: ${e.message}`); }
    try { brief.clock = clock(x, t, [raw.last, raw.prev].filter(Boolean).map((r) => boardContext(r.s, C, r.tome, r.ladders, r.time))); } catch (e) { brief.clock = { time: s.time, ready: [], next: [] }; brief.failed.push(`clock: ${e.message}`); }
    // on the phone, jobs for the PC leave the day and gather on their own list
    const pc = new Map(), aside = (v) => { const w = user.phone === true && waitsForPc(v, user.pc); if (w) pc.set(v.id, { id: v.id, title: v.title, sub: v.sub || '', icon: v.icon || '', w: v.w, minutes: v.minutes || 5, value: v.value || 0 }); return w; };
    const boards = BOARDS.map((b) => boardSummary(b, x, brief));
    try { brief.flow = flow({ s, x, brief, boards, rep, books: BOOKS, now: t, aside }).map((c) => ({ ...c, items: c.items.map((v) => ({ ...v, items: v.items.map((r) => itemBrief(s, r)) })) })); } catch (e) { brief.flow = []; brief.failed.push(`flow: ${e.message}`); }
    try { brief.today = today({ flow: brief.flow, goal: brief.goal, focus: brief.focus, done: brief.session.done, hiding: brief.hiding, aside, budget: user.day, name: (i) => rep.characters[i]?.name || `Character ${i + 1}` }); } catch (e) { brief.today = { picks: [], done: 0, minutes: 0, rest: 0 }; brief.failed.push(`today: ${e.message}`); }
    for (const v of brief.today.picks) v.cast = actor(v, rep.characters, brief.team);
    brief.pc = [...pc.values()].sort((a, b) => b.value - a.value);
    return { ...pub, boards, key: `${BOOT}:${rev}`, brief, books: BOOKS.map(({ id, name, kind, why, mistakes, sources }) => ({ id, name, kind, why, mistakes, sources })), user: { done: user.done, skip: user.skip, minutes: user.minutes, goals: user.goals, phone: user.phone }, ...extra() };
  }

  function board(id) {
    const b = BOARDS.find((v) => v.id === id), rep = report();
    if (!b || rep.empty) return null;
    if (!lastBrief) view();
    return buildBoard(b, boardContext(rep.raw.now.s, C, rep.raw.now.tome, rep.raw.now.ladders, now()), lastBrief, BOOKS);
  }

  // Every page built once. That takes a moment, so it is kept until the next save.
  let all = null;
  function pages(l) {
    const rep = report(); if (!lastBrief) view();
    if (all?.at !== rev) all = { at: rev, by: new Map(), x: boardContext(rep.raw.now.s, C, rep.raw.now.tome, rep.raw.now.ladders, now()) };
    return l.map((b) => { if (!all.by.has(b.id)) all.by.set(b.id, buildBoard(b, all.x, lastBrief, BOOKS)); return all.by.get(b.id); });
  }
  // the weekly boss is solved turn by turn, which takes longer than all other pages together, and it is on Home anyway
  const QUICK = BOARDS.filter((b) => b.id !== 'weekly-battle'), MAPPED = QUICK.map((b) => (b.spots ? { ...b, id: `${b.id}:spots`, build: b.spots } : b)), PARTS = 10; // a page that searches gives the map its places alone
  const rounds = () => { if (report().empty) return []; const l = pages(QUICK); return round(all.x, l); };
  // the same pages a tenth at a time, so a page the player opens meanwhile does not wait for all of them
  const warm = (n, map) => { if (report().empty) return { parts: 0 }; pages((map ? MAPPED : QUICK).filter((b, i) => i % PARTS === n)); return { parts: PARTS }; };

  // The world maps, with the places every page knows.
  let maps = null;
  function worldMaps() {
    const rep = report(), at = rep.empty ? 'none' : String(rev);
    if (maps?.at === at) return maps.v;
    if (rep.empty) { maps = { at, v: atlas(null, C) }; return maps.v; }
    const l = pages(MAPPED).map((r) => ({ id: r.id.replace(':spots', ''), name: r.name, icon: r.icon, places: r.blocks.filter((v) => v.type === 'places').flatMap((v) => v.items) }));
    maps = { at, v: atlas(rep.raw.now.s, C, l) };
    return maps.v;
  }

  // name search over everything, whole-word starts first
  function search(q) {
    q = String(q || '').trim().toLowerCase();
    if (q.length < 2) return [];
    const kinds = { item: 0, monster: 1, map: 2, npc: 3, meal: 4, vial: 5, bubble: 5, quest: 6, artifact: 6, achievement: 7 }, l = [];
    for (const [id, n] of Object.entries(WORLD.nodes)) { const k = kinds[id.split(':')[0]]; if (k == null) continue; const v = n.n.toLowerCase(), at = v.indexOf(q); if (at >= 0) l.push([v === q ? 0 : at === 0 ? 1 : v[at - 1] === ' ' ? 2 : 3, k, n.n.length, id]); }
    const things = l.sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]).slice(0, 30).map((v) => ref(v[3]));
    return [...pagesFor(q, things.length ? 3 : 8), ...things];
  }

  // Pages by their name or tagline, then pages that show something of that name. The second kind needs built pages, so the
  // page asks for those a part at a time (warm) and searches again.
  const LISTS = new Set(['slab', 'greenstacks', 'cards', 'quests', 'characters', 'bags']); // these name nearly every item
  function pagesFor(q, most) {
    if (report().empty) return [];
    const word = (t) => (' ' + String(t || '').toLowerCase().replace(/[^a-z0-9%']+/g, ' ')).includes(' ' + q), row = (b, has = '') => ({ page: '#/board/' + b.id, inside: !!has, name: b.name, kind: has ? 'has ' + has : b.tagline || '', icon: b.icon || '' });
    const named = BOARDS.filter((b) => word(b.name)), told = BOARDS.filter((b) => !named.includes(b) && word(b.tagline)), first = [...named, ...told].slice(0, 6), inside = [];
    if (q.length > 2 && all?.at === rev) for (const b of BOARDS) {
      if (first.includes(b) || LISTS.has(b.id)) continue;
      const hit = (all.by.get(b.id)?.blocks || []).flatMap((v) => v.items || v.cells || []).map((v) => v?.name || v?.title).filter((n) => n && n.length < 48 && word(n)).sort((a, c) => a.length - c.length)[0];
      if (hit) inside.push([hit.length, row(b, hit)]);
    }
    return [...first.map((b) => row(b)), ...inside.sort((a, b) => a[0] - b[0]).slice(0, most).map((v) => v[1])];
  }

  // The page sends changes, not whole lists, so two open windows never overwrite each other. null removes an entry.
  function patchUser(u) {
    for (const [k, f] of [['done', entry], ['skip', aside]]) if (isObj(u?.[k])) {
      for (const id in u[k]) if (u[k][id] === null) delete user[k][id];
      Object.assign(user[k], clean(u[k], f));
    }
    if ([15, 30, 60, 120].includes(u?.minutes)) user.minutes = u.minutes;
    if (DAYS.includes(u?.day)) user.day = u.day;
    if (typeof u?.auto === 'boolean') user.auto = u.auto;
    if (typeof u?.phone === 'boolean') user.phone = u.phone;
    if (cleanNames(u?.names)) { user.names = cleanNames(u.names); cache = null; rev++; }
    // the bonus that won this week's ballot, null takes it back
    if (u?.ballot === null || Number.isInteger(u?.ballot)) { user.ballot = u.ballot > 0 ? { i: u.ballot, w: weekOf(now()) } : null; cache = null; rev++; }
    // { id: true } leaves a job for the PC, { id: false } keeps it on the phone
    if (isObj(u?.pc)) for (const [k, v] of Object.entries(u.pc)) { if (v === null) delete user.pc[k]; else user.pc[k] = v; }
    // the World 7 map to plan for; null leaves the choice to the planner, 0 turns the goal off
    if (u?.target === null || u?.target === 0 || (Number.isInteger(u?.target) && u.target > 300 && u.target < 327)) user.target = u.target;
    // item goals: { raw: amount } sets one, { raw: null } removes it
    if (isObj(u?.goals)) for (const [k, v] of Object.entries(u.goals)) { if (v === null) delete user.goals[k]; else if (/^[\w-]{1,60}$/.test(k) && Number.isFinite(v) && v > 0) user.goals[k] = Math.round(v); }
    saveUser();
    onUser(user);
    return { ok: true };
  }

  function add(json, opt) {
    const r = store.add(json, opt);
    if (r.changed) { cache = null; rev++; }
    return r;
  }

  const emptyS = () => { const rep = report(); return rep.empty ? null : rep.raw.now.s; };
  // One entry point for both the HTTP server and the web worker.
  function call(method, path, params = {}, body) {
    const at = `${method} ${path}`;
    if (at === 'GET /api/report') return view();
    if (at === 'GET /api/board') return board(params.id) || Promise.reject(Object.assign(new Error('No such page.'), { status: 404 }));
    if (at === 'GET /api/guide') return Object.fromEntries(BOARDS.map((b) => [b.id, b.how || []]));
    if (at === 'GET /api/entity') return entity(params.id || '', emptyS(), C) || Promise.reject(Object.assign(new Error('Nothing found under that name.'), { status: 404 }));
    if (at === 'GET /api/atlas') return worldMaps();
    if (at === 'GET /api/raise') { const rep = report(); if (rep.empty) return { empty: true }; const x = boardContext(rep.raw.now.s, C, rep.raw.now.tome, rep.raw.now.ladders, now()); return raise(x, params.stat, farOf(x)); }
    if (at === 'GET /api/round') return params.part != null ? warm(+params.part, params.map) : rounds();
    if (at === 'GET /api/search') return search(params.q);
    if (at === 'GET /api/lexicon') { const s = emptyS(); return lexicon(s ? s.names : []); }
    if (at === 'GET /api/mine') { const s = emptyS(); return s ? mine(s, C) : { empty: true }; }
    if (at === 'POST /api/user') return patchUser(typeof body === 'string' ? JSON.parse(body) : body);
    if (at === 'POST /api/import') return add(body);
    return undefined;
  }

  return { call, report, view, board, search, patchUser, add, get user() { return user; }, get key() { return `${BOOT}:${rev}`; }, bump() { cache = null; rev++; } };
}
