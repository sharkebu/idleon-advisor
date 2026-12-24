// Turns the answers of fight/boost.mjs into something to act on: what raises Drop Rate or Class EXP, by how much, where
// it is done and what it costs you. The gains come from the installed game's formula; only the wording lives here.
import { WORLD } from './world.mjs';

const nd = (k, i) => WORLD.nodes[`${k}:${i}`] || null;
const map = (m) => WORLD.mapNames[m] || `Map ${m}`;
const CHARM = { 3: 'Cotton Candy', 8: 'Crystal Comb' }, LAND = { 9: 'Seed of Loot' }, EXOTIC = { 50: 'Intelleaf', 59: 'Pommelion Seed' };
const MONUMENT = ['Bravery', 'Justice', 'Wisdom'];
// family: [name, how, page]. Names left out here come from the wiki on the page itself. `free` needs no saving up.
const FAMILY = {
  gear: { free: true, how: () => 'You own it. This compares only this one stat, with the item as it comes, without stones.' },
  card: { free: true, page: 'cards', how: () => 'You own this card. This compares only this one stat, so mind what the other card does.' },
  prayer: { free: true, page: 'prayers', how: () => 'Unlocked, and there is a free prayer slot. Read its curse before you wear it.' },
  talent: { free: true, how: () => 'Move talent points here.' },
  tomequest: { free: true, name: () => 'Hidden Tome bonus', page: 'tome-w4', how: () => `Drop a stack of exactly 7 Red Tome Pages in ${map(150)}. The right spot is one platform only, and a message tells you when it worked. From then on your Tome score also gives Drop Rate.` },
  land: { name: (n) => LAND[n] || `Land rank upgrade ${n + 1}`, page: 'farming-land', how: () => 'Spend land rank points on it in the World 6 farm.' },
  vault: { node: 'vault:VaultUpg', page: 'vault', how: () => 'Coins, in the Upgrade Vault.' },
  grimoire: { node: 'grimoireupgrade:GrimoireUpg', page: 'grimoire', how: () => 'Bones, in the Grimoire of your Death Bringer.' },
  compass: { node: 'compassupgrade:CompassUpg', page: 'compass', how: () => 'Dust, in the Compass of your Wind Walker.' },
  grid: { node: 'researchsquare:ResGrid', page: 'research-grid', how: () => 'Research grid points in World 7.' },
  legend: { node: 'legendtalent:LegendTalent', page: 'legend-talents', how: () => 'Legend Talent points, from Whallamus in World 7.' },
  zenith: { node: 'zenithupgrade:ZenithMarket', page: 'zenith', how: () => 'The Zenith Market in World 7.' },
  menagerie: { node: 'menagerieboost:MenaBoost', page: 'menagerie', how: () => 'A boost you choose in the Luminous Menagerie.' },
  spelunk: { node: 'spelunkupgrade:SpelunkUpg', page: 'spelunk-shop', how: () => 'Amber, in the Spelunking shop.' },
  charm: { name: (n) => (CHARM[n] ? `${CHARM[n]} charm` : `Pristine charm ${n + 1}`), page: 'sneaking', how: () => 'A pristine charm. Your ninjas find it while Sneaking, and it stays yours once it is in the collection.' },
  dream: { name: (n) => `Equinox dream ${n + 1}`, page: 'equinox', how: (n) => nd('dream', `Dream${n + 1}`)?.d || 'Finish this dream.' },
  royalstatue: { name: (n) => `Royal Statue ${n + 1}`, page: 'royal-statues', how: (n, u) => (u.from > 0 ? 'Takes Parchments of Enchantment from the rats in the Royal Castle, with a Royal Guardian playing actively.' : 'Opens with marble of that world. Each try is luck, and the later statues are the rarest.') },
  coralreef: { page: 'buildings', how: () => 'Levels of this World 3 building above 200 count here, through the Dancing Coral.' },
  coralkid: { name: (n) => `Coral Kid upgrade ${n + 1}`, page: 'coral-kid', how: () => 'Bought at Coral Kid in World 7.' },
  monument: { name: (n) => `Monument of ${MONUMENT[Math.floor(n / 10)] || 'the caverns'}`, page: 'cavern-monuments', how: () => 'Its bonus levels grow with the time you leave characters there.' },
  measure: { name: (n) => `Cavern measurement ${n + 1}`, page: 'cavern-village', how: () => 'Levels of the Measurer in the cavern village.' },
  golems: { name: () => 'The big golem of The Temple', page: 'caverns', how: () => 'Beat it once more. The bonus counts how often you did.' },
  gloomies: { name: () => 'The Monarch of the Grotto', page: 'caverns', how: () => 'Beat it once more. The bonus counts how often you did.' },
  exotic: { name: (n) => EXOTIC[n] || `Exotic plant ${n + 1}`, page: 'farming-markets', how: () => 'The exotic market of the World 6 farm, on days that offer it.' },
  sigil: { page: 'sigils', how: () => 'Leave a character in the lab with the sigil picked.' },
  shrine: { page: 'shrines', how: () => 'Shrines level while characters claim AFK time next to them.' },
  arcade: { page: 'arcade', how: () => 'Arcade balls, in World 2.' },
  guild: { page: 'guild', how: () => 'Guild Points.' },
  saltlick: { page: 'saltlick', how: () => 'Refinery salts, in the Salt Lick.' },
  statue: { page: 'statues', how: () => 'Hand in more of this statue.' },
  stamp: { page: 'stamps', how: () => 'Coins, and materials at every tier.' },
  bubble: { page: 'bubbles', how: () => 'Liquid and materials, in your cauldrons.' },
  vial: { page: 'vials', how: (n, u) => (u.from > 0 ? 'Materials, in the vials of World 2.' : 'Not open yet. Vials open with a lucky roll of the materials.') },
  arcmap: { name: () => 'Arcane bonus of the map', how: (n, u) => `The most ${map(u.map)} can give. It fills as an Arcane Cultist kills there, so choose the map you farm longest.` },
};
// where the wiki on the page keeps the name and the picture
const WIKI = { gear: 'item', coralreef: 'building', ...Object.fromEntries(['card', 'prayer', 'talent', 'sigil', 'shrine', 'arcade', 'guild', 'saltlick', 'statue', 'stamp', 'bubble', 'vial'].map((k) => [k, k])) };
const wiki = (u) => (WIKI[u.fam] ? [WIKI[u.fam], u.fam === 'coralreef' ? 18 + u.n : u.fam === 'stamp' ? `Stamp${'ABC'[+String(u.n)[0]]}${+String(u.n).slice(2) + 1}` : u.n] : null);
const pub = (u) => { const f = FAMILY[u.fam]; if (!f) return null;
  const name = f.node ? nd(f.node.split(':')[0], f.node.split(':')[1] + u.n)?.n : f.name?.(u.n), text = f.node ? nd(f.node.split(':')[0], f.node.split(':')[1] + u.n)?.i : null;
  return { ...u, id: `${u.fam}:${u.n}`, name: name || null, icon: text || null, how: f.how(u.n, u), page: f.page || null, wiki: wiki(u), free: !!f.free }; };

// what a part of the formula is called; parts without a name here are added up as the rest
const SOURCE = [
  [/^EtcBonuses\||^EquipmentStats/, 'Gear and gallery'], [/^RoyalG\|/, 'Royal statues and armory'], [/LegendPTS/, 'Legend Talents'], [/^FarmingStuffs\|LankRank/, 'Land ranks'], [/^FarmingStuffs/, 'Farming'],
  [/AdditionExtraEXPnDR/, 'Plunderous mob kills'], [/^Minehead\|/, 'Minehead'], [/^getbonus2|TotalTitanKills/, 'Talents'], [/^SushiStuff/, 'Sushi Station'], [/^Bubba/, 'Bubba'], [/^Holes2/, 'Caverns'], [/^Divinity/, 'Divinity'], [/^GamingStat/, 'Gaming'], [/^Dreamstuff\|AllShim/, 'Equinox dreams'], [/^ExpMulti\|999/, 'Class EXP bonuses'], [/WinBonus/, 'Summoning wins'], [/VaultUpg/, 'Upgrade Vault'], [/Grimoire/, 'Grimoire'], [/OwlBonuses/, 'Orion the owl'], [/EmperorBon/, 'Emperor fights'], [/FamBonus/, 'Family bonus'],
  [/^Card|CardLv/, 'Cards'], [/^JellyOperation/, 'Jelly Operator'], [/SigilBonus/, 'Sigils'], [/^Holes\|/, 'Caverns'], [/^GetTalentNumber/, 'Talents'], [/\|LUK$/, 'LUK'], [/^Shrine/, 'Shrines'], [/^AlchBubbles/, 'Bubbles'], [/^AlchVials/, 'Vials'], [/^StarSigns/, 'Star signs'],
  [/^BoxRewards/, 'Post Office'], [/FriendBonus/, 'Friends'], [/^StampBonus/, 'Stamps'], [/^Breeding/, 'Shiny pets'], [/^ResearchStuff/, 'Research grid'], [/^GetSetBonus/, 'Armor sets'], [/^prayers/, 'Prayers'], [/^ArcadeBonus/, 'Arcade'], [/^GuildBonuses/, 'Guild'], [/^AchieveStatus/, 'Achievements'], [/^Spelunk/, 'Spelunking'],
  [/^Companions|^CompLV/, 'Companions'], [/^GoldFood/, 'Golden food'], [/PristineBon/, 'Pristine charms'], [/CoralKid|DancingCoral/, 'Corals'], [/Compass/, 'Compass'], [/^Menagerie/, 'Menagerie'], [/^ArbitraryCode\|Statue/, 'Statues'], [/^SaltLick/, 'Salt Lick'], [/Zenith/, 'Zenith Market'], [/ArcaneMap/, 'Arcane map bonus'], [/CloudBonus/, 'Equinox dreams'],
];
export function sources(list) {
  const by = new Map(); let rest = 0;
  // shares of one name are joined the way they lie in the formula: each is what is lost without it
  for (const [id, , share] of list) { if (!(share > 0)) continue; const n = SOURCE.find(([re]) => re.test(id))?.[1]; if (n) by.set(n, 1 - (1 - (by.get(n) || 0)) * (1 - share)); else rest = 1 - (1 - rest) * (1 - share); }
  const l = [...by].map(([name, share]) => ({ name, share: +share.toFixed(4) })).sort((a, b) => b.share - a.share);
  if (rest > 0.0005) l.push({ name: 'Everything else', share: +rest.toFixed(4), rest: true }); return l;
}
export function boostView(b) {
  if (!b || b.state === 'no-game') return null;
  const out = { state: b.state, error: b.error || null, old: !!b.old, lacks: b.lacks || [], chars: [], shared: {}, jelly: b.jelly || null };
  if (out.jelly) out.jelly = { ...out.jelly, ups: out.jelly.ups.map((u) => { const v = nd('jellyupgrade', `JellyUpg${u.i}`); return { ...u, name: v?.n || `Upgrade ${u.i + 1}`, text: v?.d || '' }; }) };
  if (!b.chars || !b.account) return out;
  for (const k of Object.keys(b.account)) out.shared[k] = b.account[k].ups.map(pub).filter(Boolean);
  out.chars = b.chars.map((c) => ({ i: c.i, ...Object.fromEntries(Object.keys(b.account).map((k) => {
    // one card and one piece of gear a slot: only the best of those that fight for the same place
    const taken = new Set(), ups = c[k].ups.map(pub).filter((u) => { if (!u) return false; if (u.fam !== 'card' && u.fam !== 'gear') return true; const s = `${u.fam}:${u.off}`; if (taken.has(s)) return false; taken.add(s); return true; });
    return [k, { total: c[k].total, from: sources(c[k].parts), ups }];
  })) }));
  return out;
}
