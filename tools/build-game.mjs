// Our own game database, made from the game installed on this PC: node tools/build-game.mjs [path to app.asar]
// Writes app/game.json for the wiki, the calculators and the builds page. See game-reader.mjs for how the tables are read.
import fs from 'node:fs';
import { fromPackage, readGame, PACKAGE } from './game-reader.mjs';

const file = process.argv[2] || PACKAGE;
const { lists, added, skipped } = readGame(fromPackage(file, 'distBuild/static/game/N.js').toString('utf8'));
const L = Object.assign({}, ...Object.values(lists)), N = (v) => (Number.isFinite(+v) ? +v : 0);
const none = (v) => v == null || /^(_|0|filler\w*|na|n\/a|blank|none|name|desc|no)$/i.test(String(v));
// the game writes spaces as _, line breaks as @ or |, and uses rare CJK letters as invisible markers
const T = (v) => (none(v) ? '' : String(v).replace(/[\u2e80-\u9fff\uac00-\ud7af\uf900-\ufaff]/g, '').replace(/\(Tap[_ ]for[_ ](?:more[_ ])?info\)/gi, '').replace(/[_|]+/g, ' ').replace(/\s*@\s*/g, ' ').replace(/([+-]\{%?) +/g, '$1 ').replace(/\s+/g, ' ').trim());
const small = new Set(['of', 'the', 'and', 'a', 'an', 'in', 'on', 'to', 'for', 'with']);
const title = (v) => { const t = T(v); return t && t === t.toUpperCase() ? t.toLowerCase().replace(/[a-z][a-z']*/g, (w, i) => (i && small.has(w) ? w : w[0].toUpperCase() + w.slice(1))) : t; };
const K = {}, put = (kind, id, v) => { if (!v.n) return; for (const k in v) if (v[k] === '' || v[k] == null || (Array.isArray(v[k]) && !v[k].length)) delete v[k]; (K[kind] ||= {})[id] = v; };
const GROW = new Set(['add', 'addDECAY', 'decay', 'decayMulti', 'bigBase', 'intervalAdd', 'reduce']);
const grow = (x1, x2, f) => (GROW.has(f) ? [N(x1), N(x2), f] : null);

// ---- items, with recipe and shops
const recipe = {};
L.ItemToCraftNAME.forEach((tab, t) => tab.forEach((id, k) => { const c = L.ItemToCraftCostTYPE[t]?.[k]; if (c && !recipe[id]) recipe[id] = { tab: t + 1, lv: N(L.ItemToCraftEXP[t]?.[k]?.[0]), xp: N(L.ItemToCraftEXP[t]?.[k]?.[1]), of: c.filter((r) => !none(r[0])).map(([r, q]) => [r, N(q)]) }; }));
const shop = {};
L.ShopNames.forEach((s, i) => s.forEach((id, k) => (shop[id] ||= []).push([L.ShopLocations[i], N(L.ShopQTY[i]?.[k])])));
const STAT = { Weapon_Power: 'Weapon Power', STR: 'STR', AGI: 'AGI', WIS: 'WIS', LUK: 'LUK', Defence: 'Defence', Speed: 'Speed', Reach: 'Reach' };
const setOf = {}; for (const [k, v] of Object.entries(L.EquipmentSets)) for (const id of v.slice(0, 3).flat()) if (!none(id)) setOf[id] = k;
for (const how of ['addNewEquip', 'addNewConsumable', 'addNewQuest', 'addNewItem']) for (const [id, d] of added[how]) {
  const c = d.common, e = d.equip, u = d.consumable, lines = u ? Object.keys(u).filter((k) => /^desc_line/.test(k)).map((k) => u[k]) : [];
  const v = { n: T(c.displayName), t: title(c.Type), g: c.typeGen, sell: N(c.sellPrice) || null, craft: recipe[id], shop: shop[id], set: setOf[id] };
  if (/ERROR/.test(v.n) || ['Blank', 'null', 'undefined'].includes(String(id))) continue;
  if (e) { v.lv = N(e.lvReqToEquip) || null; v.cls = e.Class === 'ALL' ? '' : title(e.Class); v.s = Object.entries(STAT).filter(([k]) => N(e[k])).map(([k, n]) => [n, N(e[k])]); v.u = [[e.UQ1txt, e.UQ1val], [e.UQ2txt, e.UQ2val]].filter(([t, x]) => !none(t) && N(x)).map(([t, x]) => [title(t), N(x)]); v.up = N(e.Upgrade_Slots_Left) || null; }
  if (c.typeGen === 'aStamp') { const p = String(lines[0]).split(','); v.d = T(p[11]); v.f = grow(p[2], p[3], p[1]); v.mat = p[5]; }
  else { v.d = T(lines.filter((x) => !none(x)).join(' ')).replace(/\[/g, String(u?.Amount ?? '')).replace(/\]/g, String(u?.Cooldown ?? '')); }
  put(c.typeGen === 'aStamp' ? 'stamp' : 'item', id, v);
}

// ---- monsters, drops and maps
const home = {}; L.MapAFKtarget.forEach((m, i) => { if (!none(m) && m !== 'Nothing') (home[m] ||= []).push(i); });
const drops = (l) => (l || []).map(([id, ch, q, quest]) => [id, N(ch), N(q), none(quest) ? '' : quest]);
for (const [id, m] of added.addNewMonster) {
  const at = home[id] || [], d = drops(L.MonsterDrops[id]);
  if (!at.length && !d.length) continue;
  put('monster', id, { n: T(m.Name), t: title(m.AFKtype), hp: m.MonsterHPTotal, xp: m.ExpGiven, def: m.Defence, dmg: m.Damages?.[0], re: m.RespawnTime, at, drops: d });
}
const tables = Object.fromEntries(Object.entries(L.DropTables).map(([k, v]) => [k, drops(v)]));
const mapId = new Map(L.MapName.map((n, i) => [n, i]));
L.MapDispName.forEach((n, i) => { if (none(n) || n === 'PlayerSelect' || /^(Z|z|filler)$/i.test(n)) return; put('map', i, { n: T(n), w: Math.floor(i / 50) + 1, mob: none(L.MapAFKtarget[i]) || L.MapAFKtarget[i] === 'Nothing' ? '' : L.MapAFKtarget[i], to: (L.SceneTransitions[i] || []).map((x) => mapId.get(x[1])).filter((x) => x != null) }); });

// ---- classes and talents
const chain = (c) => { const up = L.ClassPromotionChoices.findIndex((l, i) => i > 0 && l.map(Number).includes(c)); return up > 0 ? [...chain(up), c] : [c]; };
const talent = (i) => { const d = L.TalentDescriptions[i], g = d?.[1] || []; return { n: title(L.TalentIconNames[i]), d: T(d?.[0]?.[0]), gain: T(d?.[2]?.[0]), f: grow(g[0], g[1], g[2]), f2: grow(g[3], g[4], g[5]), atk: atk[L.TalentIconNames[i]] }; };
const atk = Object.fromEntries((added.addAtkMoveDef || []).map(([n, v]) => [n, { cd: v.cooldown, mana: v.manaCost, cast: v.castTime }]));
const bad = (n) => /^(blah|filler|nope|f|0|_)$/i.test(n);
const BASICS = { 7: 6, 19: 18, 31: 30 };
L.ClassNames.forEach((n, c) => {
  if (c < 1 || c > 41 || bad(n) || /BASICS|INFINILYTE/.test(n)) return;
  const way = chain(c).filter((x) => x > 1), pages = way.length ? [BASICS[way[0]] || 1, ...way] : [1], a = L.ClassAccountBonus[c] || [], fb = L.ClassFamilyBonuses[c] || [];
  const tabs = pages.map((p) => ({ c: p, n: title(L.ClassNames[p]), l: L.TalentOrder.slice((p - 1) * 15, p * 15).filter((i) => !bad(L.TalentIconNames[i])) }));
  if (tabs.at(-1).l.length < 5) return; // a class the game has named but not released
  put('class', c, { n: title(n), way: way.map((x) => title(L.ClassNames[x])), tabs, d: /NO_FAMILY/.test(fb[0]) ? '' : T(fb[0]), f: /NO_FAMILY/.test(fb[0]) ? null : grow(fb[1], fb[2], fb[3]) });
});
const cls = {}; for (const [c, v] of Object.entries(K.class)) for (const t of v.tabs) for (const i of t.l) (cls[i] ||= new Set()).add(t.n);
for (let i = 0; i < L.TalentIconNames.length; i++) { const v = talent(i); if (bad(L.TalentIconNames[i]) || !v.d) continue; v.cls = cls[i] ? [...cls[i]].join(', ') : i >= 615 ? 'Star talent' : ''; if (v.cls) put('talent', i, v); }

// ---- everything that gives a bonus
const CAULDRON = ['Power', 'Quicc', 'High-IQ', 'Kazam'];
L.AlchemyDescription.slice(0, 4).forEach((l, c) => l.forEach((b, i) => put('bubble', `${c}_${i}`, { n: title(b[0]).replace(/\]/g, '\u00b2'), t: `${CAULDRON[c]} cauldron, bubble ${i + 1}`, d: T(b[9]), f: grow(b[1], b[2], b[3]), of: [b[5], b[6], b[7], b[8]].filter((x) => !none(x) && !/^Liquid/.test(x)) })));
L.AlchemyDescription[4].forEach((b, i) => put('vial', i, { n: title(b[0]), d: T(b[9]), f: grow(b[1], b[2], b[3]), of: [b[5]].filter((x) => !none(x)) }));
L.StatueInfo.forEach((v, i) => put('statue', i, { n: `${title(v[0])} Statue`, d: `+{ ${T(v[1])}`.replace('{ %', '{% '), f: [N(v[3]), 0, 'add'], raw: `EquipmentStatues${i + 1}` }));
L.PrayerInfo.forEach((v, i) => put('prayer', i, { n: T(v[0]), d: `${T(v[1])}. Curse: ${T(v[2]) || 'none'}`, max: N(v[9]), wave: N(v[6]) }));
const cards = L.CardStuff; cards.forEach((l, s) => l.forEach((v) => put('card', v[0], { n: `${T(K.monster[v[0]]?.n || K.item[v[0]]?.n || v[0])} Card`, d: T(v[3]), f: [N(v[4]), 0, 'add'], per: N(v[2]), mob: v[0], raw: `Cards${v[1]}` })));
for (const v of Object.values(K.card)) if (K.item[v.raw]) { K.item[v.raw].n = v.n; K.item[v.raw].t = 'Card'; }
for (const [id, v] of Object.entries(K.item)) if (/^DONTFILL$/i.test(v.n)) delete K.item[id];
L.MealINFO.forEach((v, i) => put('meal', i, { n: T(v[0]), d: T(v[3]), f: [N(v[2]), 0, 'add'], say: T(v[4]) }));
L.PostOffUpgradeInfo.forEach((v, i) => put('box', i, { n: T(v[0]), t: 'Post Office box', parts: [0, 1, 2].map((k) => ({ d: `+{ ${T(v[4 + k * 4])}`.replace('{ %', '{% '), f: grow(v[1 + k * 4], v[2 + k * 4], v[3 + k * 4]) })).filter((p) => p.f) }));
L.StarSigns.forEach((v, i) => put('sign', i, { n: T(v[0]), d: v.slice(1).map(T).filter(Boolean).join(', ') }));
L.ArcadeShopInfo.forEach((v, i) => put('arcade', i, { n: `Arcade ball bonus ${i + 1}`, d: T(v[0]), f: grow(v[1], v[2], v[3]), max: 100 }));
L.GuildBonuses.forEach((v, i) => put('guild', i, { n: T(v[0]), d: T(v[3]), f: grow(v[4], v[5], v[6]), max: N(v[7]) }));
L.ArtifactInfo.forEach((v, i) => put('artifact', i, { n: T(v[0]), d: T(v[4]) }));
L.CompanionDB.forEach((v, i) => put('companion', i, { n: T(K.monster[v[0]]?.n || added.addNewMonster.find((m) => m[0] === v[0])?.[1].Name || v[0]), d: T(v[1]), mob: v[0] }));
L.GodsInfo.forEach((v, i) => put('god', i, { n: T(v[0]), d: `${T(v[1])} Minor link: ${T(v[2])}. Blessing: ${T(v[6])}` }));
L.ChipDesc.forEach((v, i) => put('chip', i, { n: T(v[0]), d: T(v[1]), f: [N(v[11]), 0, 'add'], max: 1 }));
L.JewelDesc.forEach((v, i) => put('jewel', i, { n: T(v[11]), d: T(v[3]) }));
L.AtomInfo.forEach((v, i) => put('atom', i, { n: T(v[0]), d: T(v[5]) }));
L.SaltLicks.forEach((v, i) => put('saltlick', i, { n: `Salt Lick ${i + 1}`, d: T(v[1]), max: N(v[4]), raw: v[0] }));
L.TowerInfo.forEach((v, i) => put('building', i, { n: T(v[0]), d: T(v[1]) }));
L.ShrineInfo.forEach((v, i) => put('shrine', i, { n: T(v[0]), d: T(v[1]) }));
L.SigilDesc.forEach((v, i) => put('sigil', i, { n: title(v[0]), d: T(v[6]) }));
L.BribeDescriptions.forEach((v, i) => put('bribe', i, { n: T(v[0]), d: T(v[1]), cost: N(v[2]) }));
for (const [kind, name, t] of [['vault', 'UpgradeVault', 'Upgrade Vault'], ['grimoire', 'GrimoireUpg', 'Grimoire'], ['tesseract', 'ArcaneUpg', 'Tesseract'], ['armory', 'ArmoryUpg', 'Royal Armory']]) L[name].forEach((v, i) => put(kind, i, { n: T(v[0]), t, d: T(v[9]), max: N(v[4]), f: kind === 'vault' ? [N(v[5]), 0, 'add'] : null })); // only the vault's step per level has been checked
L.CompassUpg.forEach((v, i) => put('compass', i, { n: T(v[0]), t: 'Compass', d: T(v[11]), max: N(v[4]) }));
L.RegAchieves.forEach((v, i) => put('achievement', i, { n: T(v[0]), d: T(v[2]), reward: T(String(v[3]).replace(/\*STEAM_EXCLUSIVE_&/, '').replace(/[*&]/g, ' ')), w: Math.floor(i / 70) + 1 }));
L.MTXinfo.flat(2).forEach((v) => Array.isArray(v) && put('gem', v[0], { n: title(v[1]), d: T(String(v[2]).replace(/_{3,}/g, ' ')), cost: N(v[3]), more: N(v[6]), max: N(v[5]) }));
for (const [k, v] of Object.entries(L.EquipmentSets)) put('set', k, { n: title(k), d: T(v[3]?.[3]), f: [N(v[3]?.[2]), 0, 'add'], of: v.slice(0, 3).flat().filter((x) => !none(x)) });

// ---- people and their quests, from the dialogue
const questName = Object.fromEntries(L.SceneNPCquestOrder.map((id, i) => [id, T(L.SceneNPCquestInfo[i]?.[0])]));
const line = (l) => l.args.find((a) => a && typeof a === 'object') || {};
for (const [who, l] of added.addDialogueFor) {
  const q = l.map((x) => ({ how: x.line, ...line(x) })).filter((x) => x.QuestName);
  if (q.length) put('person', who, { n: T(who), quests: q.map((x) => ({ n: questName[x.QuestName] || T(x.QuestName), d: T(String(x.DialogueText).replace(/^.*QUEST:_?/s, '')), need: x.ItemTypeReq?.map((r, k) => [r, N(x.ItemNumReq?.[k])]), gives: (() => { const r = x.Rewards || [], o = []; for (let k = 0; k < r.length; k += 2) o.push([r[k], N(r[k + 1])]); return o; })() })) });
}
// what a stamp costs and gives: [bonus rule, x1, x2, levels per raise, material, material base, growth, coin base, growth]
const stamps = {}; for (const [id, d] of added.addNewQuest) if (/^Stamp[ABC]\d+$/.test(id)) { const p = String(d.consumable?.desc_line1).split(','); if (p.length > 11) stamps[id] = [p[1], N(p[2]), N(p[3]), N(p[4]), p[5], N(p[6]), N(p[7]), N(p[8]), N(p[9])]; }
if (Object.keys(stamps).length < 120) throw new Error('stamp costs were not readable in this version of the game');
fs.writeFileSync(new URL('../engine/stamps.json', import.meta.url), JSON.stringify(stamps));
const out = { v: 1, built: new Date(fs.statSync(file).mtimeMs).toISOString().slice(0, 10), tables, k: K };
fs.writeFileSync(new URL('../app/game.json', import.meta.url), JSON.stringify(out));
console.log(`app/game.json: ${(fs.statSync(new URL('../app/game.json', import.meta.url)).size / 1e6).toFixed(2)} MB, ${Object.values(lists).reduce((t, l) => t + Object.keys(l).length, 0)} game tables read, ${skipped.length} skipped`);
console.log(Object.entries(K).map(([k, v]) => `${k} ${Object.keys(v).length}`).join(', '));
