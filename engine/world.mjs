// Answers "what is this, who has it, where do I get it, what is it for" for anything in the game.
import { num, list } from './parse.mjs';
import { fmt } from './coach.mjs';

import W from './world.json' with { type: 'json' };
import A from './atlas.json' with { type: 'json' };
import G0 from './gather.json' with { type: 'json' };
export const WORLD = W;
// where skilling nodes and fish are, checked by hand because the game data does not say
const G = { nodes: {}, fish: {}, ...G0 };
const inn = Object.create(null), out = Object.create(null);
const has = (id) => (Object.hasOwn(W.nodes, id) ? W.nodes[id] : null);
for (const e of W.edges) { (inn[e[2]] ||= []).push(e); (out[e[1]] ||= []).push(e); }
export const node = (id) => has(id);
export const incoming = (id, rel) => (inn[id] || []).filter((e) => !rel || e[0] === rel);
export const outgoing = (id, rel) => (out[id] || []).filter((e) => !rel || e[0] === rel);
export const ref = (id, extra) => { const n = has(id); return n ? { id, name: n.n, icon: n.i || '', kind: id.split(':')[0], ...extra } : null; };

const CRYSTAL_WORLD = Object.fromEntries(Array.from({ length: 7 }, (_, i) => ['Crystal' + i, i + 1]));
const CHEST = { ChestA: 'Bronze', ChestB: 'Silver', ChestC: 'Gold' };
const COLO = ['Dewdrop', 'Sandstone', 'Chillsnap', 'Astro', 'Molten', 'Whimsical', 'Coralcave'];
const EVENT = /Event|dung|Giftmas|Giant_Rose|snakeZ|iceBoss|frogG|frogW|frogR|steakR|potatoB|caveA|caveB|caveC|caveD|totem$|rocky|cactus|target|frogP|frogN|frogD|frogY|iceknight|Boulder/;
const BOSS = /^(wolf[ABC]|Boss\d[ABC])$/;

// Where a mob is fought, in words, and how you fight it.
export function mobPlace(raw) {
  const n = W.nodes['monster:' + raw];
  if (!n) return null;
  if (CRYSTAL_WORLD[raw]) return { how: 'crystal', place: `Crystal mobs in World ${CRYSTAL_WORLD[raw]}`, w: CRYSTAL_WORLD[raw] };
  const ch = /^(Chest[ABC])(\d)$/.exec(raw);
  if (ch) return { how: 'colosseum', place: `${CHEST[ch[1]]} chest, ${COLO[ch[2] - 1] || 'World ' + ch[2]} Colosseum`, w: +ch[2] };
  if (BOSS.test(raw)) return { how: 'boss', place: n.m != null ? W.mapNames[n.m] : 'World boss', w: n.w || (/^wolf/.test(raw) ? 1 : +raw[4]) };
  if (EVENT.test(raw)) return { how: 'event', place: 'Event or dungeon', w: 0 };
  const gath = outgoing('monster:' + raw, 'gather')[0], spot = G.nodes[raw];
  if (gath && spot?.maps?.length) return { how: 'gather', place: W.mapNames[spot.maps[0]], map: spot.maps[0], w: spot.w || 0 };
  if (gath && n.m == null) { const sp = incoming('monster:' + raw, 'spawn')[0]; return { how: 'gather', place: sp ? W.nodes[sp[1]].n : 'Skilling spot', map: sp ? +sp[1].split(':')[1] : undefined, w: sp ? W.nodes[sp[1]].w || 0 : 0 }; }
  if (n.m == null) return { how: n.c === 'critter' ? 'trap' : 'special', place: n.c === 'critter' ? 'Trapping' : 'Special fight', w: n.w || 0 };
  if (gath) return { how: 'gather', place: W.mapNames[n.m], map: n.m, w: n.w || 0 };
  return { how: /^mini|babayaga|poopBig|slimeB|babaHour|babaMummy/.test(raw) ? 'miniboss' : 'afk', place: W.mapNames[n.m], map: n.m, w: n.w || 0 };
}

const HOW = { afk: 'AFK', crystal: 'Active, crystals', boss: 'Boss key', miniboss: 'Mini boss', colosseum: 'Colosseum', event: 'Event only', trap: 'Trapping', special: 'Special', gather: 'AFK skilling', craft: 'Craft', shop: 'Shop', refine: 'Refinery', make: 'Machine', npc: 'NPC', quest: 'Quest', yield: 'Opens from', bundle: 'Bundle' };
const RANK = { afk: 0, gather: 0, trap: 0, crystal: 1, craft: 1, refine: 1, make: 1, colosseum: 2, miniboss: 2, boss: 2, special: 3, yield: 3, shop: 3, quest: 4, event: 6, bundle: 7 };

// Every way to get an item, best first inside each kind. `per` is the expected amount per kill before Drop Rate.
export function sources(raw) {
  const id = 'item:' + raw, l = [];
  for (const e of incoming(id)) {
    const [rel, from, , a, best, q] = e, fr = from.split(':')[1];
    if (rel === 'drop') {
      const p = mobPlace(fr);
      if (p) l.push({ how: p.how, ...ref(from), place: p.place, map: p.map, w: p.w, per: a, chance: best, qty: q, hp: W.nodes[from].hp });
    } else if (rel === 'gather') { const p = mobPlace(fr); l.push({ how: 'gather', ...ref(from), place: p?.place || '', map: p?.map, w: p?.w || 0, per: 1 }); }
    else if (rel === 'trap') l.push({ how: 'trap', ...ref(from), place: W.nodes[from].n, map: +fr, w: W.nodes[from].w || 0, per: 1, note: a ? `${fmt(a)} trapping efficiency` : '' });
    else if (rel === 'sell') { const maps = incoming(from, 'hasshop'); l.push({ how: 'shop', ...ref(from), place: W.nodes[from].n, w: 0, per: 0, note: a ? `${fmt(a)} coins` : '', map: maps[0] ? +maps[0][1].split(':')[1] : undefined }); }
    else if (rel === 'reward' && from.startsWith('quest:')) { const npc = incoming(from, 'gives')[0]; l.push({ how: 'quest', ...ref(from), place: npc ? W.nodes[npc[1]].n : '', w: npc ? W.nodes[npc[1]].w || 0 : 0, per: 0, note: a > 1 ? `gives ${fmt(a)}` : '' }); }
    else if (rel === 'make') l.push({ how: 'make', ...ref(from), place: W.nodes[from].n, w: 0, per: 0 });
    else if (rel === 'yield') l.push({ how: from.startsWith('bundle') ? 'bundle' : 'yield', ...ref(from), place: W.nodes[from].n, w: 0, per: 0 });
  }
  for (const m of G.fish[raw]?.maps || []) l.push({ how: 'gather', ...ref('map:' + m), name: W.mapNames[m], place: 'Fishing', w: G.fish[raw].w || 0, per: 1, note: G.fish[raw].note || '' });
  const mats = outgoing(id, 'craft').map((e) => ref(e[2], { qty: e[3] })).filter(Boolean);
  if (mats.length) l.push({ how: 'craft', id, name: W.nodes[id].n, icon: W.nodes[id].i || '', kind: 'item', place: 'Anvil', w: 1, per: 0, mats });
  const ref2 = outgoing(id, 'refine').map((e) => ref(e[2], { qty: e[3] })).filter(Boolean);
  if (ref2.length) l.push({ how: 'refine', id, name: W.nodes[id].n, icon: W.nodes[id].i || '', kind: 'item', place: 'Refinery', w: 3, per: 0, mats: ref2 });
  const seen = new Set();
  return l.filter((s) => { const k = s.how + s.id + s.place; return !seen.has(k) && seen.add(k); })
    .map((s) => ({ ...s, label: HOW[s.how] })).sort((a, b) => RANK[a.how] - RANK[b.how] || (b.per || 0) - (a.per || 0));
}
// The few worth showing inline: best AFK spot, best active spot, craft, then anything else.
export function bestSources(raw, n = 3) {
  const all = sources(raw).filter((s) => !['event', 'bundle'].includes(s.how)), pickd = [];
  for (const group of [['afk', 'gather', 'trap'], ['crystal', 'colosseum', 'boss', 'miniboss'], ['craft', 'refine', 'make'], ['shop', 'yield', 'quest', 'special']]) {
    const s = all.filter((v) => group.includes(v.how)).sort((a, b) => (b.per || 0) - (a.per || 0))[0];
    if (s) pickd.push(s);
  }
  return pickd.slice(0, n);
}

// Exactly who has an item, and where they carry it.
export function holdersOf(s, raw) {
  const l = [], put = (who, i, where, qty) => { if (num(qty) > 0) l.push({ who, i, where, qty: num(qty) }); };
  let chest = 0, slots = 0;
  list(s.ChestOrder).forEach((n, k) => { if (n === raw) { chest += num(s.ChestQuantity?.[k]); slots++; } });
  if (chest) l.push({ who: 'Storage', i: -1, where: slots > 1 ? `${slots} stacks` : 'storage chest', qty: chest });
  for (let c = 0; c < s.charCount; c++) {
    let bag = 0;
    list(s[`InventoryOrder_${c}`]).forEach((n, k) => { if (n === raw) bag += num(s[`ItemQTY_${c}`]?.[k]); });
    put(s.names[c], c, 'inventory', bag);
    ['worn', 'tool slot', 'food slot'].forEach((where, row) => list(s[`EquipOrder_${c}`]?.[row]).forEach((n, k) => { if (n === raw) put(s.names[c], c, row === 2 ? `food slot ${k + 1}` : where, row === 2 ? s[`EquipQTY_${c}`]?.[2]?.[k] : 1); }));
  }
  return l.sort((a, b) => b.qty - a.qty);
}

const USE = { craft: 'Crafting', up: 'Upgrades', need: 'Quest', buy: 'Trade', refine: 'Refining', set: 'Armor set' };
export function usesOf(raw) {
  return incoming('item:' + raw).filter((e) => ['need', 'buy', 'set'].includes(e[0]) || ((e[0] === 'craft' || e[0] === 'refine' || e[0] === 'up') && e[2] === 'item:' + raw))
    .map((e) => ({ use: USE[e[0]], ...ref(e[1]), qty: e[3] || 0 })).filter((u) => u.id);
}

/** where a map sits on the picture of its world; null when the game does not show it there */
export const spot = (m) => { const p = A.at[m]; return p ? { m: +m, w: Math.floor(m / 50) + 1, x: p[0], y: p[1] } : null; };

// Everything the drawer shows for one thing.
export function entity(id, s, C) {
  const n = has(String(id));
  if (!n) return null;
  const [kind, raw] = [id.slice(0, id.indexOf(':')), id.slice(id.indexOf(':') + 1)], base = { ...ref(id), desc: n.d || '', cat: n.c || kind };
  if (kind === 'item') {
    const h = s ? holdersOf(s, raw) : [];
    return { ...base, total: h.reduce((t, v) => t + v.qty, 0), holders: h, sources: sources(raw).slice(0, 24), uses: usesOf(raw).slice(0, 40) };
  }
  if (kind === 'monster') {
    const p = mobPlace(raw), here = s ? Array.from({ length: s.charCount }, (_, i) => i).filter((i) => s[`AFKtarget_${i}`] === raw).map((i) => ({ i, who: s.names[i] })) : [];
    let kills = null;
    if (s && n.m != null && C) { const req = num(list(C.mapPortals?.[n.m])[0]); kills = 0; for (let c = 0; c < s.charCount; c++) { const k = list(s[`KLA_${c}`])[n.m]; if (k) kills += Math.max(0, req - num(k[0])); } }
    return { ...base, place: p, spot: p?.map != null ? spot(p.map) : null, hp: n.hp, respawn: n.rs, here, kills, drops: outgoing(id, 'drop').map((e) => ref(e[2], { per: e[3], chance: e[4], qty: e[5] })).filter(Boolean).sort((a, b) => b.per - a.per).slice(0, 40) };
  }
  if (kind === 'map') {
    const here = s ? Array.from({ length: s.charCount }, (_, i) => i).filter((i) => String(s[`CurrentMap_${i}`]) === raw).map((i) => ({ i, who: s.names[i] })) : [];
    return { ...base, world: n.w, spot: spot(raw), here, mobs: outgoing(id, 'spawn').map((e) => ref(e[2])).filter(Boolean), npcs: outgoing(id, 'hosts').map((e) => ref(e[2])).filter(Boolean), roads: outgoing(id, 'road').map((e) => ref(e[2])).filter(Boolean), traps: outgoing(id, 'trap').map((e) => ref(e[2])).filter(Boolean), observations: W.observations.map((o, i) => ({ ...o, i })).filter((o) => String(o.map) === raw) };
  }
  return { ...base, needs: outgoing(id, 'up').map((e) => ref(e[2], { qty: e[3] })).filter(Boolean), mats: outgoing(id, 'craft').map((e) => ref(e[2], { qty: e[3] })).filter(Boolean), gives: outgoing(id, 'reward').map((e) => ref(e[2], { qty: e[3] })).filter(Boolean), wants: outgoing(id, 'need').map((e) => ref(e[2], { qty: e[3] })).filter(Boolean), from: incoming(id, 'gives').map((e) => ref(e[1])).filter(Boolean) };
}

// Names the page can turn into clickable chips. Only names that cannot be mistaken for ordinary words.
const STOP = new Set('Power Speed Mining Health Exp Box Egg Boat Compost Stealth Essence Dragon Villager Spiral Copper Iron Gold Platinum Storage Arcade Forge Anvil Cauldron Sailing Gaming Farming Breeding Cooking Alchemy Construction Worship Research Spelunking Summoning Sneaking Divinity Lab Laboratory Trapping Catching Fishing Choppin Smithing Damage Accuracy Defence Coins Gems Filler Amber Feather Compass Tesseract Grimoire Stamps Statues Bubbles Vials Equinox Emperor Cards Card Salad Plank Frog Snake Totem Skull Target Wood Candle Map Bar Food Tickets Ticket Mobs Boss Bits Trophy Trophies Rat Crystal Basic Sushi Meal Meals Amoeba Filler Penguin Potato Soda Bloque Wurm Nothing Lumi Level Royal Kruk Mystery Orblet Godshard Ladle Ladles Amarok Efaunt Chizoar'.split(' '));
export function lexicon(names) {
  const pri = { item: 0, monster: 1, map: 2, npc: 3 }, m = {};
  for (const [id, n] of Object.entries(W.nodes)) {
    const k = id.split(':')[0];
    // pets, fishing pools, ore and tree nodes share names with ordinary words and talents
    if (k === 'monster' && ['pet', 'fish', 'ore', 'tree', 'bug', 'critter'].includes(n.c)) continue;
    if (!(k in pri) || n.n.length < 4 || /^(Filler|Blank|None|NPC|Name\d)/.test(n.n)) continue;
    const oneWord = !/[\s'-]/.test(n.n);
    if (oneWord && (STOP.has(n.n) || (k === 'item' && n.n.length < 7) || (k === 'map'))) continue;
    if (k === 'npc' && oneWord) continue;
    if (!m[n.n] || pri[k] < pri[m[n.n][0].split(':')[0]]) m[n.n] = [id, n.i || ''];
  }
  names.forEach((n, i) => { if (n && n.length >= 4 && !/^Character /.test(n)) m[n] = ['char:' + i, '']; });
  return m;
}

// Items named in a piece of text, longest names first, each once.
let LEX = null;
export function itemsIn(text, max = 4) {
  LEX ||= Object.entries(lexicon([])).filter(([, v]) => v[0].startsWith('item:')).sort((a, b) => b[0].length - a[0].length);
  const found = []; let t = ' ' + text + ' ';
  for (const [name, [id]] of LEX) {
    const at = t.indexOf(name);
    if (at < 0 || /\w/.test(t[at - 1]) || /[A-Za-z]/.test(t[at + name.length]) && !/^s\b/.test(t.slice(at + name.length))) continue;
    found.push([at, id]); t = t.slice(0, at) + ' '.repeat(name.length) + t.slice(at + name.length);
  }
  return found.sort((a, b) => a[0] - b[0]).slice(0, max).map((f) => f[1].slice(5));
}
// Who and where, ready for a card.
export function brief(s, raw) {
  const h = holdersOf(s, raw);
  return { ...ref('item:' + raw), total: h.reduce((t, v) => t + v.qty, 0), holders: h.slice(0, 4), more: Math.max(0, h.length - 4), sources: bestSources(raw) };
}
