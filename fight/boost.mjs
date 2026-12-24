// Where a stat comes from and what raises it, asked from the installed game's own formula (see run.mjs). For every part the
// formula adds up: its value and what the stat loses without it. For every level you could raise: the stat afterwards.
// Nothing here knows what a bonus is worth; it changes one level in the loaded save, asks again, and puts it back.
export const STATS = {
  drop: { root: 'TotalStats', ask: (o) => o.call('TotalStats', 'Drop_Rarity'), gear: /DROP_RATE/, card: /^\+\{%_(Total_)?Drop_Rate(_Multi)?$/ },
  exp: { root: 'ExpMulti', ask: (o) => o.call('ExpMulti', 0), gear: /CLASS_EXP|XP_FROM_MONSTERS/, card: /Class_EXP|EXP_from_monsters/i },
};
const TABLE = ['BoxRewards', 'AlchBubbles', 'AlchVials', 'StarSigns', 'FamBonusQTYs'];
const NOISE = /^(Gallery|Dungon|DungeonStat|getLOG)\||ObolMISCmulti/;
const ONE = /CelestialSkullBonus|AdditionExtraEXPnDR|GlimboDRmulti|SuperBitType,24|^getbonus2\|1,4(29|34)|TotalTitanKills/; // multipliers: 1 is nothing
const ok = (v) => Number.isFinite(v);

// the first question after this rebuilds what the game remembers; the shrines answer 0 that first time, so they go first
export function clear(o) { for (const x of o.memo) delete o.G.DNSM.h[x]; o.fresh(); o.tryit('shrines', () => o.call('Shrine', -1)); }
const refill = (o) => { o.refill(); clear(o); };

// every helper the formula asks directly, its answer, and the share of the stat that goes with it
export function parts(o, { root, ask }) {
  o.fresh(); ask(o); // lets the game build its tables before they are watched
  const seen = new Map(), undo = []; let depth = 0, off = null;
  const note = (id, v) => { if (off === id) return ONE.test(id) ? 1 : 0; if (!off && !seen.has(id)) seen.set(id, v); return v; };
  for (const [n, K] of Object.entries(o.owner)) {
    const k = `_customBlock_${n}`, f = K[k]; if (typeof f !== 'function') continue;
    K[k] = function (...a) { const at = depth; depth++; try { const v = f.apply(this, a); return at === 1 && typeof v === 'number' && a.every((x) => typeof x !== 'object') ? note(`${n}|${a.join(',')}`, v) : v; } finally { depth = at; } };
    undo.push(() => { K[k] = f; });
  }
  for (const t of TABLE) {
    const m = o.G.DNSM.h[t], h = m?.h; if (!h) continue;
    m.h = new Proxy(h, { get: (x, k) => (depth === 1 && typeof k === 'string' && typeof x[k] === 'number' ? note(`${t}|${k}`, x[k]) : x[k]) }); undo.push(() => { m.h = h; });
  }
  try {
    const run = () => { o.fresh(); return ask(o); }, base = run(), list = [], none = [];
    for (const [id, v] of [...seen]) {
      if (NOISE.test(id) || id.startsWith(`${root}|Drop`)) continue;
      if (v === 0 || (v === 1 && ONE.test(id))) { none.push(id); continue; }
      off = id; const w = run(); off = null; const share = 1 - w / base; if (ok(share) && Math.abs(share) > 1e-6) list.push([id, +v.toPrecision(6), +share.toPrecision(4)]);
    }
    return { base, list: list.sort((a, b) => b[2] - a[2]), none };
  } finally { undo.reverse().forEach((f) => f()); o.fresh(); }
}

// which level of the save stands behind a part: [family, place, holder, key, step, highest level or null, refill the bonus tables]
const n0 = (v) => +v || 0;
export function levers(o, ids) {
  const { G } = o, L = G.CustomLists.h, R = G.Research, out = new Map();
  const cap = (f) => { try { const v = +f(); return v > 0 ? v : null; } catch { return null; } };
  const put = (fam, n, holder, key, step, max = null, fill = false) => { if (holder && key in holder && ok(+holder[key])) out.set(`${fam}:${n}`, { fam, n, holder, key, step, max, fill }); };
  const talent = (n) => { if (n0(G.SkillLevelsMAX?.[n]) > 0) put('talent', n, G.SkillLevels, n, 10, n0(G.SkillLevelsMAX[n])); };
  for (const id of ids) {
    const [f, rest] = id.split('|'), a = rest.split(','), n = +a[1];
    if (id.startsWith('Summoning|VaultUpgBonus')) { put('vault', n, G.UpgVault, n, 10, cap(() => L.UpgradeVault[n][4])); if (n !== 32) put('vault', 32, G.UpgVault, 32, 1, cap(() => L.UpgradeVault[32][4])); }
    else if (id.startsWith('Summoning|GrimoireUpgBonus')) put('grimoire', n, G.Grimoire, n, 10, cap(() => L.GrimoireUpg[n][4]));
    else if (id.startsWith('Summoning|WinBonus')) put('charm', 8, G.Ninja[107], 8, 1, 1);
    else if (id.startsWith('Ninja|PristineBon')) put('charm', n, G.Ninja[107], n, 1, 1);
    else if (id.startsWith('Summoning|TomeBonus,2')) put('tomequest', 197, G.OptionsListAccount, 197, 1, 1);
    else if (id.startsWith('ResearchStuff|Grid_Bonus')) put('grid', n, R[0], n, 1, cap(() => L.ResGridSquares[n][1]));
    else if (id.startsWith('Minehead|GlimboDRmulti')) put('grid', 168, R[0], 168, 1, cap(() => L.ResGridSquares[168][1]));
    else if (id.startsWith('Windwalker|CompassBonus')) put('compass', n, G.Compass[0], n, 10, cap(() => L.CompassUpg[n][4]));
    else if (id.startsWith('Thingies|LegendPTS_bonus')) put('legend', n, G.Spelunk[18], n, 1, cap(() => o.call('Thingies', 'LegendTalent_MaxLV', n, 0)));
    else if (id.startsWith('Thingies|ZenithMarketBonus')) put('zenith', n, G.Spelunk[45], n, 1);
    else if (id.startsWith('Thingies|DancingCoralBonus')) put('coralreef', n, G.TowerInfo, 18 + n, 5);
    else if (id.startsWith('Thingies|CoralKidUpgBonus')) put('coralkid', n, G.OptionsListAccount, 427 + n, 5);
    else if (id.startsWith('Spelunk|ShopUpgBonus')) put('spelunk', n, G.Spelunk[5], n, 1);
    else if (id.startsWith('FarmingStuffs|LankRankUpgBonus')) put('land', n, G.FarmRank[2], n, 10);
    else if (id.startsWith('FarmingStuffs|ExoticBonusQTY')) put('exotic', n, G.FarmUpg, 20 + n, 10);
    else if (id.startsWith('RoyalG|StatueBon')) put('royalstatue', n, G.RoyalG[0], n, 1);
    else if (id.startsWith('MenagerieStuff|BoostQTY')) put('menagerie', n, G.Menagerie[3], n, 1);
    else if (id.startsWith('Holes|MonumentROGbonuses')) put('monument', 10 * n + +a[2], G.Holes[15], 10 * n + +a[2], 100);
    else if (id.startsWith('Holes|MeasurementBonusTOTAL')) put('measure', n, G.Holes[22], n, 10);
    else if (id === 'Holes|B_UPG,82,20' || id === 'Holes|B_UPG,83,40') put('golems', 55, G.Holes[11], 55, 1);
    else if (/^Holes\|B_UPG,4[67]/.test(id)) put('gloomies', 26, G.Holes[11], 26, 1);
    else if (f === 'Labb' && a[0] === 'SigilBonus') put('sigil', +a[2], G.CauldronP2W[4], 1 + 2 * +a[2], 1, 4);
    else if (f === 'Shrine') put('shrine', +a[0], G.ShrineInfo?.[+a[0]], 3, 5);
    else if (f === 'ArcadeBonus') put('arcade', +a[0], G.ArcadeUpg, +a[0], n0(G.ArcadeUpg[+a[0]]) >= 100 ? 1 : 10, n0(G.ArcadeUpg[+a[0]]) >= 100 ? 102 : 100);
    else if (f === 'GuildBonuses') put('guild', +a[0], G.GuildTasks[0], +a[0], 5, cap(() => L.GuildBonuses[+a[0]][5]));
    else if (f === 'SaltLick') put('saltlick', +a[0], G.SaltLick, +a[0], 5, cap(() => L.SaltLicks[+a[0]][4]));
    else if (f === 'GetTalentNumber') talent(n);
    else if (/^ArbitraryCode\|StatueBonusGiven/.test(id)) { const s = +id.match(/Given(\d+)/)[1]; put('statue', s, G.StatueLevels[s], 0, 10); }
    else if (f === 'StampBonusOfTypeX') { for (let t = 0; t < 3; t++) for (const i of L.StampBonusIndex ? stampsFor(o, rest, t) : []) put('stamp', `${t}_${i}`, G.StampLevel[t], i, 10); }
    else if (id.startsWith('Dreamstuff|CloudBonus')) { if (G.WeeklyBoss?.h) { const k = `d_${a[1]}`; if (!(k in G.WeeklyBoss.h)) G.WeeklyBoss.h[k] = 0; if (+G.WeeklyBoss.h[k] !== -1) out.set(`dream:${n}`, { fam: 'dream', n, holder: G.WeeklyBoss.h, key: k, to: -1 }); } }
    else if (id.startsWith('ArcaneType|ArcaneMapMulti_bon')) { const m = G.MapBon[G.CurrentMap | 0]; if (m?.length >= 3) out.set(`arcmap:${n}`, { fam: 'arcmap', n, holder: m, key: n, to: 1e60, map: G.CurrentMap | 0 }); }
    else if (f === 'prayersReal' && a[1] === '0' && n0(G.PrayersUnlocked[+a[0]]) > 0 && !Array.from(G.PrayersActive).map(Number).includes(+a[0])) { const k = Array.from(G.PrayersActive).map(Number).indexOf(-1); if (k >= 0) out.set(`prayer:${a[0]}`, { fam: 'prayer', n: +a[0], holder: G.PrayersActive, key: k, to: +a[0] }); }
    else if (f === 'AlchBubbles') for (const [q, i] of bubblesFor(o, a[0])) put('bubble', `${q}_${i}`, G.CauldronInfo[q].h ?? G.CauldronInfo[q], i, 50, null, true);
    else if (f === 'AlchVials') { const v = L.AlchemyDescription[4]?.findIndex?.((x) => x[11] === a[0] || Array.from(x).includes(a[0])); if (v >= 0) put('vial', v, G.CauldronInfo[4].h ?? G.CauldronInfo[4], v, 1, 13, true); }
  }
  return [...out.values()].filter((v) => v.to !== undefined || v.max == null || +v.holder[v.key] < v.max);
}
const stampsFor = (o, key, t) => { const l = o.G.CustomLists.h.StampDescriptions?.[t] || [], r = []; for (let i = 0; i < l.length; i++) if (Array.from(l[i]).includes(key)) r.push(i); return r; };
const bubblesFor = (o, key) => { const D = o.G.CustomLists.h.AlchemyDescription, r = []; for (let q = 0; q < 4; q++) for (let i = 0; i < (D[q]?.length || 0); i++) if (Array.from(D[q][i]).includes(key)) r.push([q, i]); return r; };

const SLOT = { HELMET: [0], SHIRT: [2], PENDANT: [3], PANTS: [4], RING: [5, 7], SHOES: [6], PREMIUM_HELMET: [8], KEYCHAIN: [9, 11], TROPHY: [10], CAPE: [12], CHAT_RING: [13], NAMETAG: [14], ATTIRE: [15] };
// gear you own but do not wear, and cards you own but have not put on
export function swaps(o, stat, owned, now) {
  const { G } = o, Bag = o.A['haxe.ds.StringMap'], out = [], O = G.EquipmentOrder[0], M = G.EquipmentMap[0], lv = n0(G.Lv0[0]);
  for (const raw of owned) {
    const d = G.ItemDefinitionsGET.h[raw]?.h, slots = SLOT[d?.Type]; if (!slots || (!stat.gear.test(d.UQ1txt) && !stat.gear.test(d.UQ2txt)) || n0(d.lvReqToEquip) > lv || (d.Class && d.Class !== 'ALL') || slots.some((k) => O[k] === raw)) continue;
    let best = null;
    for (const k of slots) {
      if (!(k in O)) continue; const was = [O[k], M[k]], z = new Bag(); for (const q in (was[1]?.h || {})) z.h[q] = 0;
      O[k] = raw; M[k] = z; clear(o); o.tryit('gear', () => o.call('TotalStats', 'calcEtcBonuses')); const v = stat.ask(o); [O[k], M[k]] = was;
      if (v > now * 1.0005 && v > (best?.v || 0)) best = { v, off: String(was[0]) };
    }
    if (best) out.push({ fam: 'gear', n: raw, off: best.off, gain: +(best.v / now - 1).toPrecision(4) });
  }
  clear(o); o.tryit('gear', () => o.call('TotalStats', 'calcEtcBonuses'));
  const W = G.Cards[2], have = Object.values(G.CustomLists.h.CardStuff).flat().filter((x) => stat.card.test(String(x[3])) && n0(G.Cards[0].h[x[0]]) > 0 && !Array.from(W).includes(x[0]));
  // the worn card this stat misses least makes room; then the four strongest cards take that place in turn
  let slot = -1, left = 0; const wear = (k, id) => { const was = W[k]; W[k] = id; refill(o); const v = stat.ask(o); W[k] = was; return v; };
  if (have.length) for (let k = 0; k < W.length; k++) if (W[k] !== 'B') { const v = wear(k, 'B'); if (v > left) { left = v; slot = k; } }
  const size = (x) => +x[4] * (/Multi/.test(x[3]) ? 20 : 1) * n0(o.call('RunCodeOfTypeXforThingY', 'CardLv', x[0]));
  if (slot >= 0) for (const x of have.map((v) => [size(v), v]).sort((a, b) => b[0] - a[0]).slice(0, 4).map((v) => v[1])) { const v = wear(slot, x[0]); if (v > now * 1.0005) out.push({ fam: 'card', n: String(x[0]), off: String(W[slot]), gain: +(v / now - 1).toPrecision(4) }); }
  if (have.length) refill(o);
  return out;
}

const OWN = new Set(['talent', 'prayer', 'arcmap']); // these belong to one character, the rest is shared by the account
// what raises one stat: `own` asks for the character's side, otherwise for the account's
function raise(o, S, p, own, owned) {
  clear(o); const now = S.ask(o), ups = [];
  for (const v of levers(o, [...p.list.map((x) => x[0]), ...p.none])) {
    if (OWN.has(v.fam) !== own) continue;
    const { holder, key } = v, was = holder[key], from = n0(was), to = v.to !== undefined ? v.to : Math.min(from + v.step, v.max ?? Infinity);
    const at = (x) => { holder[key] = typeof was === 'string' ? String(x) : x; if (v.fill) refill(o); else clear(o); return S.ask(o); };
    let one = NaN, all = null, curse; try { one = at(to); if (v.fam === 'prayer') curse = n0(o.call('prayersReal', v.n, 1)); if (v.max != null && v.max > to && v.max < 1e4) all = at(v.max); } catch { /* a part this version of the game answers differently */ } finally { holder[key] = was; }
    if (v.fill) refill(o);
    const g = one / now - 1; if (ok(g) && g > 2e-5) ups.push({ fam: v.fam, n: v.n, ...(v.map != null ? { map: v.map } : v.to !== undefined ? {} : { from, to, max: v.max }), gain: +g.toPrecision(4), ...(curse ? { curse } : {}), ...(ok(all) && all > one ? { full: +(all / now - 1).toPrecision(4) } : {}) });
  }
  if (own) { clear(o); ups.push(...swaps(o, S, owned, now)); }
  clear(o); return { ups: ups.sort((a, b) => b.gain - a.gain), drift: +(S.ask(o) / now - 1).toPrecision(3) };
}
// everything of that kind lying in the chest and the bags
function belongings(sv, count) {
  const out = new Set(), add = (v) => { try { for (const x of Object.values(typeof v === 'string' ? JSON.parse(v) : v || {})) if (typeof x === 'string') out.add(x); } catch { /* unreadable list */ } };
  add(sv.ChestOrder); for (let c = 0; c < count; c++) add(sv[`InventoryOrder_${c}`]); return [...out];
}
// blood cells: what a cell hits for, and what each upgrade costs and does
function jelly(o) {
  const q = (k, t = 0, i = 0) => +o.call('JellyOperation', k, t, i), R = o.G.Research, order = Array.from(o.G.CustomLists.h.Research[44]).map(Number), D = o.G.CustomLists.h.JellyUPG;
  if (!R?.[17] || !D) return null;
  const read = () => { clear(o); return [q('CellDMG'), q('CurrencyMulti'), q('EXPMulti')]; }, now = read(), ups = [];
  for (let t = 0; t < D.length; t++) {
    const i = order[t], lv = n0(R[17][i]); if (!D[i] || lv >= +D[i][1] || (t > 0 && n0(R[17][order[t - 1]]) < 1)) continue;
    const cost = q('UpgCost', t); R[17][i] = lv + 1; const v = read(); R[17][i] = lv; ups.push({ i, lv, cost, dmg: +(v[0] / now[0] - 1).toPrecision(4), blood: +(v[0] * v[1] / (now[0] * now[1]) - 1).toPrecision(4), exp: +(v[2] / now[2] - 1).toPrecision(4) });
  }
  clear(o); return { dmg: now[0], blood: now[1], exp: now[2], held: n0(R[7][11]), tries: q('DailyTries'), slots: q('SlotPurchasesLeft'), ups };
}
export function boostAll(o, sv, only = null) {
  const owned = belongings(sv, o.count), chars = [], account = {}; let cells = null;
  for (let c = 0; c < o.count; c++) {
    if (only && !only.includes(c)) continue;
    o.who(c); const mine = {};
    if (!cells) cells = o.tryit('jelly', () => jelly(o)) || null;
    for (const [k, S] of Object.entries(STATS)) {
      const p = parts(o, S); if (!ok(p.base) || p.base <= 0) throw new Error('The game formula gave no usable answer for this save.');
      if (!account[k]) account[k] = { by: c, ...raise(o, S, p, false, owned) };
      mine[k] = { total: p.base, parts: p.list, none: p.none, ...raise(o, S, p, true, owned) };
    }
    chars.push({ i: c, map: o.G.CurrentMap | 0, ...mine });
  }
  return { chars, account, jelly: cells, lacks: o.lacks };
}
