// Works out damage and AFK kills with the formula of the game installed on this PC. Nothing of the game is copied into
// this project: its script is read from the installed package, started without its screens, given one save, and asked for
// numbers. It runs in a process of its own (see host.mjs) that may only read, and it never touches the running game.
// In: { package, save, companions, servervars } as JSON on stdin. Out: one JSON object on stdout.
import vm from 'node:vm';
import zlib from 'node:zlib';
import { pathToFileURL } from 'node:url';
import { fromPackage } from '../tools/game-reader.mjs';

const SCRIPT = 'distBuild/static/game/N.js', PAK = 'distBuild/static/game/lib/default.pak';
// the behaviours of the game's own interface that fill the bonus tables, by their place in the interface
const PARTS = [[6, 312], [0, 29], [1, 116], [2, 167], [3, 201], [4, 229], [5, 232], [7, 340], [8, 481], [9, 498], [10, 112], [11, 112], [12, 122], [16, 245], [19, 293], [20, 93], [21, 510], [22, 548], [23, 577], [24, 623], [25, 670], [26, 713], [27, 741], [28, 786]];
// tables the game keeps for the character on screen; these are refilled on purpose, not dropped
const KEEP = new Set(['CompanionLVz', 'CompanionBon', 'AlchBubbles', 'AlchVials', 'BoxRewards', 'FamBonusQTYs', 'CardBonusS', 'TotStatMAP', 'TotStatSkMAP', 'TotalStatsETCmap', 'CalcTalentMAP', 'StarSigns', 'LabMFbonuses', 'SailzArtiBonusL']);

// the default state of a new game, packed next to the script
function defaults(src, file) {
  const at = src.indexOf('data%2Fgame.mbsR6i'), size = +/R6i(\d+)/.exec(src.slice(at, at + 60))?.[1], pos = +/.*R0i(\d+)/.exec(src.slice(at - 160, at))?.[1];
  if (at < 0 || !size || !pos) throw new Error('The default state was not found in the game files.');
  return zlib.gunzipSync(fromPackage(file, PAK).subarray(pos, pos + size));
}
// values the game works out once and then remembers: found by the way it asks for them
function remembered(src) {
  const ask = '.getGameAttribute("DNSM")', out = new Set();
  for (let i = src.indexOf(ask); i >= 0; i = src.indexOf(ask, i + 1)) {
    const m = /^[;,)]?(?:return |if\(|!|\(|\w+=\w+,)*!?Object\.prototype\.hasOwnProperty\.call\(\w+\.h,"(\w+)"\)/.exec(src.slice(i + ask.length, i + ask.length + 120));
    if (m && !KEEP.has(m[1])) out.add(m[1]);
  }
  return [...out];
}
// stands in for pictures, sounds and screens
const nothing = () => { const f = function () {}, d = new Proxy(f, { get: (t, k) => (k === Symbol.toPrimitive ? () => 0 : k === Symbol.iterator ? undefined : k === 'length' ? 0 : k === 'h' ? {} : k === 'prototype' ? f.prototype : d), set: () => true, apply: () => d, construct: () => d }); return d; };

export function start(file) {
  let src = fromPackage(file, SCRIPT).toString('utf8');
  const state = defaults(src, file), memo = remembered(src);
  const swap = (re, from, by) => { const part = src.slice(from), m = re.exec(part); if (!m) throw new Error('The game script has changed: its start was not found.'); src = src.slice(0, from + m.index) + by(m) + part.slice(m.index + m[0].length); };
  swap(/,[\w$]+\.main\(\)\}/, src.lastIndexOf('.main()}') - 12, () => '}'); // loaded, never started
  swap(/([\w$]+)\.ApplicationMain=/, 0, (m) => `window.classes=${m[1]},${m[0]}`);
  const no = () => {}, el = () => new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => '' : k === 'data' ? new Uint8Array(4) : k === 'style' ? {} : el()), apply: () => el(), set: () => true });
  const quiet = { log: no, warn: no, error: no, info: no, debug: no };
  const box = { console: quiet, navigator: { userAgent: '', platform: '', language: 'en' }, document: { createElement: () => ({ style: {}, getContext: () => el() }), createElementNS: () => ({ style: {} }), addEventListener: no, documentElement: { style: {} } }, location: { protocol: 'file:', href: '', search: '' }, performance: { now: () => 0 }, setTimeout: no, clearTimeout: no, addEventListener: no, requestAnimationFrame: no, Image: function () {}, XMLHttpRequest: function () {}, HTMLElement: function () {}, Element: function () {}, AudioContext: undefined };
  box.window = box.self = box.top = box;
  const ctx = vm.createContext(box);
  vm.runInContext('window.Math=Math;window.Object=Object;', ctx);
  vm.runInContext(src, ctx, { filename: 'game' });
  box.lime.$scripts.N({}, box);
  const A = box.classes, all = Object.entries(A).filter(([n, K]) => n.startsWith('scripts.') && K), owner = {};
  for (const [, K] of all) for (const f of Object.getOwnPropertyNames(K)) if (f.startsWith('_customBlock_')) owner[f.slice(13)] ??= K;
  const reader = new A['mbs.io.MbsReader'](A['com.stencyl.io.mbs.Typedefs'].get(), false, true);
  reader.readData(new A['haxe.io.Bytes'](new Uint8Array(state).buffer));
  const G = A['com.stencyl.io.AttributeValues'].readMap(reader.getRoot().getGameAttributes()).h;
  return { A, G, ctx, box, all, owner, memo, failed: [], call: (name, ...a) => { if (!owner[name]) throw new Error(`The game no longer has ${name}.`); return owner[name]['_customBlock_' + name](...a); } };
}

export function open(file, { save, companions, servervars }) {
  const o = start(file), { A, G, ctx, box, all, owner, call } = o, d = nothing(), No = () => {};
  const Bag = A['haxe.ds.StringMap'], Script = A['com.stencyl.behavior.Script'], Engine = A['com.stencyl.Engine'], Cloud = A.FirebaseStorage, Scene = A['scripts.SceneEvents_10'];
  const sv = save.data ? { ...save.data, playerNames: save.playerNames || save.data.playerNames, companions: save.companions ?? save.data.companions, servervars: save.servervars ?? save.data.servervars } : save;
  let count = 0; while (`CharacterClass_${count}` in sv) count++;
  const names = Array.from({ length: count }, (_, i) => String(sv.playerNames?.[i] || `Player${i + 1}`));
  const tryit = (what, f) => { try { return f(); } catch (e) { o.failed.push(`${what}: ${e.message}`); return undefined; } };
  Object.assign(o, { count, names, tryit });

  // ---- the save, handed over through the game's own cloud loader (values must be built inside the context)
  const make = vm.runInContext(`(function(M,get,names,t){
    const wrap=(v)=>{ if(Array.isArray(v)) return v.map(wrap); if(v&&typeof v==='object'){ if('length' in v){const r=[];for(let i=0;i<v.length;i++)r.push(wrap(v[i]));return r;} const r=new M(); for(const k in v) r.h[k]=wrap(v[k]); return r;} return v; };
    const re=(j)=>wrap(JSON.parse(j)), raw=(k)=>{const v=get(k); if(v===undefined)return null; try{return re(typeof v==='string'?v:JSON.stringify(v))}catch(e){return v}}, arr=(v)=>Array.isArray(v)?v:v&&v.h?Object.values(v.h):[];
    t.getUserNameList=()=>JSON.parse(names); t.getLoad=(k)=>{const v=get(k);return v===undefined?null:v}; t.getLoadString=(k)=>{const v=get(k);return v==null?'':typeof v==='string'?v:JSON.stringify(v)};
    t.getLoadList=(k)=>arr(raw(k)); t.getLoadJsonList=(k)=>arr(raw(k)); t.getLoadMap=(k)=>{const v=raw(k);return v&&v.h?v:new M()};
    t.getLoadSparseList=(k,n)=>{const v=raw(k),out=[];for(let i=0;i<n;i++)out.push((v&&v.h?v.h[i]:Array.isArray(v)?v[i]:null)||new M());return out;};
    return re; })`, ctx)(Bag, (k) => sv[k], JSON.stringify(names), Cloud);
  o.make = (v) => make(JSON.stringify(v));
  Cloud.loadStatus = Cloud.loadVarStatus = () => 1; for (const f of ['init', 'switchLevels', 'startServerVarLoad', 'requestTime']) Cloud[f] = No;
  Cloud.getTime = () => Date.now(); if (Cloud.getPartyMembers) Cloud.getPartyMembers = () => o.make([]);
  const vars = sv.servervars || servervars || {}, pets = sv.companions || companions || [], sVar = (k) => { let v = vars[k]; if (typeof v === 'string') try { v = JSON.parse(v); } catch { /* plain text */ } return v; };
  Cloud.getServerVarLoad = (k) => sVar(k) ?? 0; Cloud.getServerVarLoadString = (k) => String(sVar(k) ?? '');
  Cloud.getServerVarLoadList = (k) => { const v = sVar(k); return o.make(Array.isArray(v) ? v : v && typeof v === 'object' ? Object.values(v) : v === undefined ? [] : [v]); };
  Cloud.getCompanionInfoMe = () => o.make((Array.isArray(pets) ? pets : Object.values(pets)).map((c) => (typeof c === 'object' ? `${c.id},0,0,0,${c.level || 0}` : `${c},0,0,0,0`)));
  o.lacks = [!(sv.companions || companions) && 'companions', !(sv.servervars || servervars) && 'server values'].filter(Boolean);

  // ---- no screens, no sounds, no timers
  const core = { gameAttributes: { h: G }, getGameAttribute: (k) => G[k], setGameAttribute: (k, v) => { G[k] = v; }, addTask() {}, runLater() {} };
  Engine.engine = Script.engine = core; Script.runLater = Script.addListener = Script.runPeriodically = No;
  for (const n of Object.getOwnPropertyNames(Script)) if (typeof Script[n] === 'function' && !/^(as|same|random|prototype|resetStatics|name|addListener|get(Step|GameAttr)|setGameAttr|__)/.test(n)) try { Script[n] = () => d; } catch { /* fixed */ }
  owner.addImgInst._customBlock_addImgInst = () => d; Script.getCurrentSceneName = () => 'scene';
  const scene = Object.assign(Object.create(Scene.prototype), { wrapper: { enabled: true }, nameMap: { h: {} }, actor: d, scene: d });
  tryit('lists', () => call('TalentCalc', -7044.5)); tryit('scene', () => scene.init());
  G.GetPlayersUsernames = Cloud.getUserNameList(); tryit('load', () => scene._customEvent_LoadAllData()); tryit('new stuff', () => scene._customEvent_AddNewStuff());

  // ---- the interface parts, asked once so they fill their bonus tables
  const later = []; Script.runLater = (ms, f) => { if (ms <= 1500 && typeof f === 'function') later.push(f); };
  for (const [, K] of all) if (K.prototype) for (const f of ['addListener', 'sayToScene', 'shoutToScene', 'switchScene', 'createActor', 'addCollisionListener', 'addKeyStateListener', 'addMousePressedListener']) if (f in K.prototype) K.prototype[f] = No;
  Engine.engine = Script.engine = new Proxy(core, { get: (e, k) => (k in e ? e[k] : d), set: (e, k, v) => { e[k] = v; return true; } });
  const Std = A.Std, text = Std.string; Std.string = (v) => (typeof v === 'function' ? '' : text(v));
  box.React = { createElement: (f) => (/List|Members|Keys/.test(f) ? [] : null) };
  A['js.Boot'].__cast = (v) => v;
  const parts = new Map(), calc = owner.TalentCalc;
  const part = (id) => {
    if (parts.has(id)) return parts.get(id);
    const K = A['scripts.' + id.split(':')[1]]; if (!K) return d;
    const s = Object.create(K.prototype), keep = calc._customBlock_TalentCalc; parts.set(id, s);
    try { K.call(s, 0, d, null); } catch { /* the engine side of it is missing on purpose */ }
    s.wrapper = { enabled: true }; s.actor = d; s.scene = d;
    calc._customBlock_TalentCalc = (x) => (x >= 0 ? keep(x) : 0); // its table fills call each other in circles here
    try { s.init(); } catch { /* drawing code */ } finally { calc._customBlock_TalentCalc = keep; }
    return s;
  };
  const actor = (i) => ({ behaviors: { getBehavior: (b) => part(`${i}:${b}`) }, getX: () => 0, getY: () => 0, getValue: () => 0, isAlive: () => true, shout: No, say: No, setAnimation: No, getAnimation: () => '', anchorToScreen: No, addFilter: No, clearFilters: No, moveToLayer: No, setX: No, setY: No, disableActorDrawing: No, enableActorDrawing: No });
  const seat = () => { for (let i = 0; i < 40; i++) G.PixelHelperActor[i] = actor(i); }; seat();
  let ready = false;
  const boot = () => {
    ready = true;
    // drawing the obol page locks slots by a level that is not known yet, so the family's obols are put back afterwards
    const obols = [1, 2].map((i) => [G.ObolEquippedOrder[i].slice(), G.ObolEquippedMap?.[i]?.slice?.()]);
    for (const [i, n] of PARTS) { part(`${i}:ActorEvents_${n}`); seat(); }
    for (const f of later.splice(0)) { try { f(d); } catch { /* drawing code */ } seat(); }
    tryit('tome', () => part('4:ActorEvents_229')._customEvent_TomeQTY()); tryit('lab', () => part('22:ActorEvents_548')._customEvent_Lab()); seat();
    obols.forEach(([order, map], i) => { G.ObolEquippedOrder[i + 1] = order; if (map) G.ObolEquippedMap[i + 1] = map; });
  };
  const TABLES = [-1, -2, -3, -4, -6, -7, -9], fill = () => TABLES.forEach((x) => tryit(`table ${x}`, () => call('TalentCalc', x)));
  // the same question with the top hit made x times as high
  const top = owner.DamageDealed, plain = top._customBlock_DamageDealed; let factor = 1;
  top._customBlock_DamageDealed = (k) => plain(k) * (k === 'Max' ? factor : 1);
  o.boosted = (x, f) => { factor = x; try { return f(); } finally { factor = 1; } };
  o.fresh = () => { G.DNSM.h.TotStatMAP = new Bag(); };
  // after a card, bubble or vial was changed: the bonus tables again, for the character that is on screen
  o.refill = () => { for (const x of o.memo) delete G.DNSM.h[x]; o.fresh(); fill(); o.fresh(); };
  // puts one character on screen and lets the game rebuild every bonus for it
  o.who = (c) => {
    const n = names[c]; G.UserInfo[0] = n; tryit('character', () => call('LoadPlayerInfo', n));
    for (const k of ['TotStatMAP', 'TotStatSkMAP', 'TotalStatsETCmap']) G.DNSM.h[k] = new Bag();
    G.OtherPlayers.h[n] = { ...actor('me'), behaviors: { getBehavior: () => ({ _TargetEnemy: null }) } };
    if (!ready) boot();
    tryit('stars', () => call('StarSigns', 0)); fill();
    for (let k = 0; k < 2; k++) { // twice: some tables feed the ones before them
      for (const x of o.memo) delete G.DNSM.h[x];
      delete G.DNSM.h.InitArtiBonz; tryit('artifacts', () => call('Sailing', 'ArtifactBonus', 0, 0));
      o.fresh(); tryit('gear', () => call('TotalStats', 'calcEtcBonuses')); fill();
    }
    o.fresh(); tryit('respawn', () => call('performETCaction', 'MonsterRespawnTimeReset'));
  };
  return o;
}

// ---- questions
const finite = (v) => (Number.isFinite(v) ? v : null);
export function hit(o) { // the average hit, the way the game counts it for AFK
  const max = o.call('DamageDealed', 'Max'), low = o.call('DamageDealed', 'Mastery'), crit = o.call('CritDamage'), chance = o.call('CritChance');
  return { max, low, crit, chance, avg: max * (low + (1 - low) / 2) * (1 + (Math.min(5, crit) - 1) * Math.min(1, chance / 100)) };
}
export const fights = (o, m) => { const t = String(o.G.CustomLists.h.MapAFKtarget[m]), mob = o.G.MonsterDefinitionsGET.h[t]; return !!mob && t !== 'Nothing' && mob.h.AFKtype === 'FIGHTING' && o.G.CustomLists.h.MapDetails[m]?.[1]?.[0] > 0; };
// one character on one map: kills per hour, the most the respawn allows, and how much more damage that would take
export function onMap(o, m) {
  const { G, call } = o, L = G.CustomLists.h, t = String(L.MapAFKtarget[m]), mob = G.MonsterDefinitionsGET.h[t].h;
  G.CurrentMap = m; G.AFKtarget = t;
  const list = o.make([]); list.push({ behaviors: { getBehavior: () => ({ _MonsterType: t, _MonsterHPtot: mob.MonsterHPTotal, _RespawnTime: mob.RespawnTime, _TargetEnemy: null }) } });
  G.MapMonstersList = list; G.MonstersOnScreen[m] = L.MapDetails[m][1][0]; o.fresh();
  call('HourlyKillRate', 'Fighting'); const { H, D, N, d, R, K, m: speed, r, A } = { ...G.DummyNumbersStatManager.h.HourlyKillsMAP.h };
  const live = call('HourlyKillRate', 'SurvivabilityPCT') / 100, gain = call('AFKgainrates', 'Fighting'), each = call('ArbitraryCode', 'KillPerKill');
  const cap = N / (R + 0.1), walk = d / (130 * speed), at = (dmg) => (A > 0 ? Math.min(cap, K / (walk + r * Math.max((H / dmg + 0.52) / (A / 100), 1))) : 0);
  const best = at(Infinity), aim = best * 0.95, hits = ((K / aim - walk) / r) * (A / 100) - 0.52, need = at(D) >= aim ? 1 : H / hits / D;
  const full = 3600 * best * gain * each;
  // kills jump each time the top hit passes another multiple of the mob's HP: 5 in World 7, 2 before it
  const times = m >= 300 ? 5 : 2, over = call('DamageDealed', 'Max') / H, x = 1.0001 * times ** Math.max(1, Math.floor(Math.log(over) / Math.log(times)) + 1) / over;
  const next = o.boosted(x, () => call('ArbitraryCode', 'KillPerKill')) * at(D * x) / (each * at(D));
  return { m, hp: H, perHour: finite(3600 * at(D) * live * gain * each), share: finite(at(D) / best) ?? 0, full: finite(full), live, need: finite(need), hit: A, step: next > 1.005 && Number.isFinite(next) ? { x, more: next - 1 } : null };
}
// what ten more levels of each talent do to the average hit, the rest left as it is
export function talents(o) {
  const S = o.G.SkillLevels, out = [], read = new Set();
  // only talents the formula looks at can change it, so note which ones it reads
  o.G.SkillLevels = new Proxy(S, { get: (t, k) => { if (typeof k === 'string' && +k >= 0) read.add(+k); return t[k]; } });
  o.fresh(); let now; try { now = hit(o).avg; } finally { o.G.SkillLevels = S; }
  for (const i of read) if (S[i] > 0) { const v = S[i]; S[i] = v + 10; o.fresh(); const g = hit(o).avg / now - 1; S[i] = v; if (g > 5e-5) out.push([i, +(g * 100).toFixed(3)]); }
  o.fresh(); return out.sort((a, b) => b[1] - a[1]).slice(0, 12);
}
export function answer(file, input) {
  const sv = input.save.data || input.save;
  if (!('CharacterClass_0' in sv)) throw new Error('The save has no characters.');
  const o = open(file, input), chars = [], at = Array.from({ length: o.count }, (_, c) => +sv[`CurrentMap_${c}`]);
  const world = Math.max(0, ...at.filter((m) => m >= 0 && m < 350).map((m) => Math.floor(m / 50)));
  for (let c = 0; c < o.count; c++) {
    o.who(c);
    const h = hit(o), stats = ['STR', 'AGI', 'WIS', 'LUK'].map((s) => o.call('TotalStats', s)), best = talents(o), maps = [];
    for (const m of new Set([...Array.from({ length: 27 }, (_, k) => world * 50 + k), at[c]])) if (m >= 0 && fights(o, m)) maps.push(o.tryit(`map ${m}`, () => onMap(o, m)));
    if (!Number.isFinite(h.avg) || h.avg <= 0) throw new Error('The game formula gave no usable damage for this save.');
    chars.push({ ...h, stats, hp: finite(o.call('PlayerHPmax')), maps: maps.filter((v) => v?.perHour != null), talents: best });
  }
  return { chars, lacks: o.lacks };
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const parts = []; for await (const p of process.stdin) parts.push(p);
  const input = JSON.parse(Buffer.concat(parts).toString('utf8'));
  const boosts = async () => { const { boostAll } = await import('./boost.mjs'), sv = input.save.data || input.save; if (!('CharacterClass_0' in sv)) throw new Error('The save has no characters.'); return boostAll(open(input.package, input), sv); };
  try { process.stdout.write(JSON.stringify(input.boost ? await boosts() : answer(input.package, input))); } catch (e) { process.stdout.write(JSON.stringify({ error: e.message })); }
}
