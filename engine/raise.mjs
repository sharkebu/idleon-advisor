// What raises a stat: every source of it, whether you have it, what it gives and how it counts. A bonus that multiplies on
// its own is worth far more than one that is first added to a dozen others, and the game never says which is which. Which
// bonuses are added together was read from the formulas in efficiency.ts, character.ts and damage.ts of IdleonToolbox
// (GPL-3.0, https://github.com/Morta1/IdleonToolbox). The values come from the game's own growth curves in raise.json; they
// are the plain ones of the source itself, before other systems boost it, so they are never too high.
import { WORLD } from './world.mjs';
import { STAR_SIGNS } from './boards/w1.mjs';
import { hasJade } from './boards/w6.mjs';
import { bit } from './boards/w5.mjs';
import { cardPlace, cardRows, setRows, SETS } from './boards/acct.mjs';
import { shrines, cloud } from './boards/w3.mjs';
import LIVE from './live-data.mjs';
import { growth } from './boards/w2.mjs';
import N from './raise.json' with { type: 'json' };
import { gpic } from './boards/w7a.mjs';
import { fund, eventShop } from './ready.mjs';

const ALL = '(all|total) (specialized )?skill(s|ing)? (total |base )?effic|efficiency (for|of|in) all|total efficiency of all|skill effi?c|skilling effic';
const skill = (id, name, word, power) => ({ id, name: `${name} efficiency`, kind: 'skill', re: new RegExp(`(${word})[a-z' ]*(and [a-z]+ )?(eff[a-z]*c[a-z]*y|effncy)|efficiency for [^.]*(${word})`, 'i'), all: new RegExp(ALL, 'i'), skill: name, power });
export const STATS = [
  skill('mining', 'Mining', 'mining', ['Stronk Tools', 'Slabi Orefish', 'Endgame Eff I', 'Tool Proficiency']),
  skill('choppin', 'Choppin', "chopp?in'?g?|chop", ['Le Brain Tools', 'Slabe Logsoul', 'Endgame Eff Iii']),
  skill('fishing', 'Fishing', 'fishing', ['Stronk Tools', 'Slabi Orefish', 'Endgame Eff I']),
  skill('catching', 'Catching', 'catching', ['Sanic Tools', 'Slabo Critterbug', 'Endgame Eff Ii']),
  skill('trapping', 'Trapping', 'trapping', ['Sanic Tools', 'Slabo Critterbug', 'Endgame Eff Ii']),
  skill('worship', 'Worship', 'worship', ['Le Brain Tools', 'Slabe Logsoul', 'Endgame Eff Iii']),
  { id: 'spelunking', name: 'Spelunking efficiency', re: /spelunking efficiency/i },
  { id: 'drop', name: 'Drop Rate', re: /drop rate/i, not: /card drop|dungeon drop|marble|obols|gem drop|parchment|prisma|tempest|new bonus type/i },
  { id: 'exp', name: 'Class EXP', re: /class exp/i, not: /convert|is turned|button/i },
  { id: 'skillexp', name: 'Skill EXP', re: /(all )?skill(s)?\|? exp|exp gain (in|for) all skills/i, not: /convert/i },
  { id: 'afk', name: 'AFK gains', re: /afk gain/i, not: /research|cooking|gaming|spelunking|candy|shrine|spice|attack moves|claiming/i },
  { id: 'multikill', name: 'Multikill', re: /multi ?kill/i, not: /^boost.*here|cash per/i },
  { id: 'coins', name: 'Coins from monsters', re: /coins? (dropped|from (mobs|monsters))|(monster|mob) (cash|coins)|money from|cash from|% cash|coin gain/i, not: /jade coin/i },
];
const SETW = { 'Blunder Hills': 1, 'Yum Yum Desert': 2, 'Frostbite Tundra': 3, 'Hyperion Nebula': 4, "Smolderin' Plateau": 5, 'Spirited Valley': 6, 'Shimmerfin Deep': 7 };
// fifty map numbers to a world
const onMap = (name) => { const k = Object.keys(WORLD.mapNames).find((i) => String(WORLD.mapNames[i]).replace(/_/g, ' ') === name); return k == null ? 0 : Math.min(7, Math.floor(k / 50) + 1); };
const tidy = (t) => String(t || '').replace(/\|/g, ' ').replace(/\s*(-\s*)?Total bonus.*$/i, '').replace(/[{}](?=\d)/g, '+').replace(/\+\+/g, '+').replace(/\{\}|\}x/g, 'Xx').replace(/[{}$^]+/g, 'X').replace(/\+Xx/g, 'Xx').replace(/\s+/g, ' ').trim();
const nd = (id) => WORLD.nodes[id] || null;

// every bonus with a text: { name, text, world, page, icon, lv } — lv null when the save does not carry it
function sources(x) {
  const { s, C, num, list } = x, out = [], chars = x.chars.map((c) => c.i);
  const add = (name, text, world, page, icon, lv, more) => { if (name && text && !/filler|^swings/i.test(text)) out.push({ name: String(name).replace(/_/g, ' '), text: tidy(text), src: String(text).replace(/\|/g, ' '), world, page, icon: icon || '', lv: lv == null ? null : Math.max(0, lv), ...more }); };
  const each = (l, f) => list(l).forEach((v, i) => v && f(v, i)), top = (f) => Math.max(0, ...chars.map(f)), has = (v) => (v == null ? null : undefined);
  const lvOf = (l, i) => (l == null ? null : num(l[i]));
  ['combat', 'skills', 'misc'].forEach((k, g) => each(C.stamps?.[k], (v, i) => add(v.name, v.effect, 1, 'stamps', `Stamp${'ABC'[g]}${i + 1}`, lvOf(s.StampLv?.[g], i), { f: N.f.stamp[`Stamp${'ABC'[g]}${i + 1}`] })));
  each(C.statues, (v, i) => add(`${v.name} statue`, `+{${/^%/.test(v.effect) ? '' : ' '}${String(v.effect).trim().toLowerCase()}`, 1, 'statues', `EquipmentStatues${i + 1}`, top((c) => num(s[`StatueLevels_${c}`]?.[i]?.[0])), { f: N.f.statue[i] }));
  each(C.vault, (v, i) => add(v.name, v.desc, 1, 'vault', nd(`vault:VaultUpg${i}`)?.i, lvOf(s.UpgVault, i), { max: v.max, f: N.f.vault[i] }));
  for (const t of fund(x)) for (const [kind, text] of list(C.fund?.[t.t]?.effects).entries()) {
    const l = t.buys.filter((b) => list(C.fund[t.t].buys[b.i])[3] === kind), own = l.filter((b) => b.own).length;
    if (l.length && !/filler/i.test(text)) add(`Resource Fund, ${t.name}`, text, 1, 'munchers', 'Copper', own, { max: l.length, unit: 'bought' });
  }
  each(C.munchers, ([name, , , , text], i) => add(name, text, 1, 'munchers', `Ore${i + 1}`, num(s.Research?.[20]?.[i]) > 0 || num(s.Research?.[19]?.[i]) > 0 ? Math.max(1, num(s.Research?.[20]?.[i])) : 0, {}));
  for (const [raw, , , text] of STAR_SIGNS) add(raw, text, 1, 'starsigns', 'ClassIcons59', s.StarSg ? (num(s.StarSg[raw]) > 0 ? 1 : 0) : null, { unit: 'yes' });
  each(C.sets, (v) => add(v.name, v.desc, 1, 'armorsets', nd(`armorset:${v.raw}`)?.i, String(x.o[379] || '').split(',').includes(v.raw) ? 1 : 0, { unit: 'yes', f: N.f.set[v.raw] }));
  const cards = new Map(cardRows(x).map((c) => [c.raw, c]));
  Object.entries(C.cards || {}).forEach(([raw, [, name, text, set]]) => { const at = cardPlace(x, { raw, set }), w = +(/\bW(\d)/.exec(at)?.[1] || (at.startsWith('Spelunking') ? 7 : SETW[set] || onMap(at)) || 0); add(`${name} card`, text, w, 'cards', nd(`monster:${raw}`)?.i || 'CardPack1', s.Cards0 ? cards.get(raw).st + 1 : null, { unit: 'card level', card: true, f: N.f.card[raw], how: /^Tap for|^Event or|\(W0\)/.test(at) ? '' : `Where: ${at}.`, worn: /Passive/i.test(text) ? '' : 'Counts for whoever wears it.' }); });
  each(C.bubbles?.slice(0, 4), (b, c) => each(b, (v, i) => v.item !== 'Not Yet' && add(v.name, String(v.desc).split(/(?<=[a-z\d%!])[.!] (?=[A-Z])/)[0], 2, 'bubbles', `aUpgrades${'OGPY'[c]}${i}`, lvOf(s.CauldronInfo?.[c], i), { f: N.f.bubble[`${c}_${i}`] })));
  each(C.vials, (v, i) => add(v.name, v.desc, 2, 'vials', nd(`vial:${v.name.toUpperCase().replace(/ /g, '_')}`)?.i || nd(`vial:${v.name.toUpperCase()}`)?.i, lvOf(s.CauldronInfo?.[4], i), { max: 13, f: N.f.vial[i] }));
  each(C.sigils, (v, i) => add(`${v.name} sigil`, v.eff, 2, 'sigils', 'aUpgradesY1', s.CauldronP2W?.[4] ? num(s.CauldronP2W[4][2 * i + 1], -1) + 1 : null));
  each(C.arcade, (v, i) => !/who.knows/i.test(v) && add(`Arcade bonus ${i + 1}`, v, 2, 'arcade', 'Gold', lvOf(s.ArcadeUpg, i), { max: 100, f: N.f.arcade[i] }));
  each(C.ach, (v, i) => add(v[0], v[3], Math.min(7, Math.floor(i / 70) + 1), 'achievements', 'Trophy6', s.AchieveReg ? (num(s.AchieveReg[i]) === -1 ? 1 : 0) : null, { unit: 'yes', how: /secret/i.test(v[2]) ? 'A secret achievement.' : v[2] }));
  each(C.prayers, (v, i) => add(v.name, v.eff, 3, 'prayers', nd(`prayer:Prayer${i}`)?.i, lvOf(s.PrayOwned, i), { max: v.max }));
  each(C.atoms, (v, i) => add(v.name.split(' - ')[0], v.desc, 3, 'atoms', `Atom${i}`, lvOf(s.Atoms, i)));
  for (let i = 0; i < 90; i++) { const n = nd(`meal:CookingM${i}`); if (n) add(n.n, n.d, 4, 'cooking', n.i, lvOf(s.Meals?.[0], i), { f: N.f.meal[i] }); }
  each(C.jewels, (v, i) => add(v.name, v.effect, 4, 'lab', `ConsoleJwl${i}`, lvOf(s.Lab?.[14], i), { unit: 'yes' }));
  for (let i = 0; i < 40; i++) { const n = nd(`chip:ConsoleChip${i}`); if (n) add(n.n, n.d, 4, 'lab', n.i, s.Lab ? (num(s.Lab[15]?.[i]) > 0 ? 1 : 0) : null, { unit: 'yes', how: 'A chip for one character.', f: N.f.chip[i] }); }
  each(C.labBonuses, (v) => add(v.name, v.desc, 4, 'lab', 'ClassIcons53', null));
  C.pets?.forEach((w, k) => each(w, (v, i) => add(`Shiny ${v.name}`, v.passive, 4, 'breeding', 'ClassIcons52', s.Breeding?.[22 + k] ? (num(s.Breeding[22 + k][i]) > 0 ? 1 : 0) : null, { unit: 'yes' })));
  each(C.artifacts, (v, i) => add(v.name, v.desc, 5, 'sailing', `Arti${i}`, lvOf(s.Sailing?.[3], i), { unit: 'yes' }));
  each(C.gods, (v, i) => { add(v.name, v.major, 5, 'divinity', `DivGod${i}`, null); add(`${v.name}, blessing`, v.blessing, 5, 'divinity', `DivGod${i}`, null); });
  each(C.superbits, (v, i) => add(v.name, v.desc, 5, 'gaming', 'ClassIcons56', s.Gaming ? (bit(x, i) ? 1 : 0) : null, { unit: 'yes' }));
  each(C.schematics, (v, i) => add(v.name, v.desc, 5, 'cavern-village', 'ClassIcons57', s.Holes?.[13] ? (num(s.Holes[13][i]) > 0 ? 1 : 0) : null, { unit: 'yes' }));
  each(C.jade, (v, i) => add(v.name, v.desc, 6, 'jade', nd(`jade:NjJupg${i}`)?.i, s.Ninja ? (hasJade(x, i) ? 1 : 0) : null, { unit: 'yes' }));
  each(C.charms, (v, i) => add(`${v.name} charm`, v.bonus, 6, 'sneaking', 'ClassIcons58', lvOf(s.Ninja?.[107], i), { unit: 'yes' }));
  each(C.summon, (v, i) => add(v.name, v.desc, 6, 'summoning-upgrades', 'ClassIcons59', lvOf(s.Summon?.[0], i), { max: v.max }));
  const grid = s.Research?.[0]; each(C.grid, (v, i) => v.desc !== 'desc' && add(v.name, v.desc, 7, 'research-grid', gpic(x, i), lvOf(grid, i), { max: v.max }));
  each(C.spelunkShop, (v, i) => add(v.name, v.desc, 7, 'spelunk-shop', nd(`spelunkupgrade:SpelunkUpg${i}`)?.i, lvOf(s.Spelunk?.[5], i)));
  each(C.legend, (v, i) => add(v.name, v.desc, 7, 'legend-talents', nd(`legendtalent:LegendTalent${i}`)?.i, lvOf(s.Spelunk?.[18], i)));
  each(C.zenith, (v, i) => add(v.name, v.desc, 7, 'zenith', 'Quest110', lvOf(s.Spelunk?.[45], i)));
  each(C.grimoire, (v, i) => add(v.name, v.desc, 6, 'grimoire', nd(`grimoireupgrade:GrimoireUpg${i}`)?.i, lvOf(s.Grimoire, i)));
  each(C.compass, (v, i) => add(v.name, v.desc, 6, 'compass', nd(`compassupgrade:CompassUpg${i}`)?.i, lvOf(s.Compass?.[0], i)));
  each(C.tesseract, (v, i) => add(v.name, v.desc, 6, 'tesseract', nd(`tesseractupgrade:ArcaneUpg${i}`)?.i, lvOf(s.Arcane, i)));
  each(C.companions, (v) => v.effect && !/filler/i.test(v.name) && add(v.name, v.effect, 1, 'companions', 'PetEgg', s.companions ? (list(s.companions).some((c) => num(c?.id, -1) === C.companions.indexOf(v)) ? 1 : 0) : null, { unit: 'yes' }));
  C.merits?.forEach((w, k) => each(w, (v, i) => v.cost && add(`Merit, World ${k + 1}`, v.d, k + 1, 'tasks', 'Quest1', lvOf(s.TaskZZ2?.[k], i), { max: v.max })));
  for (const raw of list(C.goldFoods)) { const n = nd(`item:${raw}`); if (n?.d) add(n.n, n.d.split('.')[0], 1, 'beanstalk', n.i, x.own(raw).total > 0 ? 1 : 0, { unit: 'yes', how: 'Golden food. Wear the biggest stack you have.' }); }
  for (const [id, n] of Object.entries(WORLD.nodes)) if (id.startsWith('talent:') && n.d) { const t = +id.slice(7); add(n.n, n.d.split(/(?<=[a-z\d%])\. (?=[A-Z])/)[0], 0, 'library', n.i, top((c) => num(s[`SL_${c}`]?.[t])), { talent: true, f: N.f.talent[t], open: chars.some((c) => s[`SL_${c}`]?.[t] != null) }); }
  // ---- systems whose bonus has no text of its own in the catalogue
  const page = (name, text, world, at, icon, more) => add(name, text, world, at, icon, null, { ask: 'page', ...more });
  for (const [i, name, text, f] of N.box) add(/box$/i.test(name) ? name : `${name} box`, text, 2, 'post-office', 'DeliveryBox', top((c) => num(s[`POu_${c}`]?.[i])), { max: 400, f });
  for (const [i, name, text, most] of N.guild) add(`${name}, guild`, text, 1, 'guild', 'EquipmentNametag5', Array.isArray(s.Guild?.[0]) ? num(s.Guild[0][i]) : null, { max: most, f: N.f.guild[i], how: 'Your guild buys it with Guild Points.' });
  for (const r of setRows(x, [...cards.values()])) if (SETS[r.n]) add(`${r.n} card set`, SETS[r.n][0].replace(/^\{%/, '+{%'), SETW[r.n] || 1, 'cards', 'CardsetButton1', r.lv, { unit: 'set level', v: SETS[r.n][1] * r.lv, first: SETS[r.n][1], worn: 'One set per character.' });
  each(C.saltLicks, (v, i) => add(`Salt Lick ${i + 1}`, v.name, 3, 'saltlick', 'Refinery2', lvOf(s.SaltLick, i), { max: v.max }));
  for (const v of shrines(x)) add(v.name, `+{% ${v.eff === 'all EXP' ? 'Class EXP and Skill EXP' : v.eff === 'drop rate' ? 'Drop Rate' : v.eff}${/afk/i.test(v.eff) && !/gain/i.test(v.eff) ? ' Gain' : ''}`, 3, 'shrines', v.icon, v.lv, { v: v.bonus, worn: 'Counts on the map it stands on.' });
  [[3, '+5% Fight AFK Gain'], [24, '+2% Skill AFK Gain'], [29, '+15% Fishing Efficiency']].forEach(([i, text]) => add(`${C.bribes[i]} bribe`, text, 1, 'bribes', 'Cash', s.BribeStatus ? (num(s.BribeStatus[i], -1) === 1 ? 1 : 0) : null, { unit: 'yes' }));
  [69, 70].forEach((i) => add(`Equinox dream ${i + 1}`, C.clouds?.[i]?.reward, 3, 'equinox', 'Quest78', s.WeeklyBoss ? (cloud(x, i) === -1 ? 1 : 0) : null, { unit: 'yes', how: C.clouds?.[i]?.label }));
  add('Faux Jewels, Equinox', '+5% Drop Rate', 3, 'equinox', 'Quest78', lvOf(s.Dream, 2 + 8), { v: 5 * num(s.Dream?.[10]), first: 5 });
  each(C.flurbo, (n, i) => add(`Flurbo shop, ${n}`, `+{% ${{ 'Skilling Exp': 'Skill EXP', 'Monster Cash': 'Cash from Monsters', 'Class Exp': 'Class EXP' }[n] || n}`, 2, 'dungeons', 'Cash', s.DungUpg?.[5] ? num(s.DungUpg[5][i]) : null));
  [[50, 'Class EXP'], [59, 'Drop Rate']].forEach(([i, w]) => add(`${C.exotic?.[i]?.name}, exotic market`, `+{% ${w}`, 6, 'farming-markets', 'FarmCrop0', lvOf(s.FarmUpg, 20 + i)));
  const owl = num(x.o[255]); [[0, 'Class EXP'], [3, 'Skill EXP'], [4, 'Drop Rate']].forEach(([i, w]) => add('Bonuses of Orion', `+{% ${w}`, 1, 'owl', 'ExpBalloon1', Math.max(0, Math.ceil((owl - i) / 6))));
  [[5, 'Class EXP'], [6, 'Skill Efficiency']].forEach(([i, w]) => add('Shimmer shop', `+{% ${w}`, 2, 'islands', 'Island1', num(x.o[174 + i]), { v: num(x.o[174 + i]), first: 1 }));
  [[5, '+20% AFK Gains'], [9, '1.5x Coins from Monsters'], [20, '1.6x Coins from Monsters'], [68, '2x Mining Efficiency']].forEach(([i, text]) => add(`${LIVE.shop[i][0]}, event shop`, text, 1, 'event-shop', `EventShopBuy${i}`, x.o[311] == null ? null : eventShop(x, i), { unit: 'yes', how: 'Bought with event points.' }));
  add('Sneaking Mastery 1', '+30% Drop Rate', 6, 'sneaking', 'LootDice', num(x.o[232]) >= 1 ? 1 : 0, { unit: 'yes' });
  const made = (n) => { const l = list(s.Sushi?.[5]); let k = 0; while (k < l.length && num(l[k], -1) >= 0) k++; return s.Sushi ? (k > n ? 1 : 0) : null; };
  [[15, 'Tobiko Temaki', '1.25x Class EXP'], [48, 'Unagi Nigiri', '1.1x Drop Rate']].forEach(([i, n, text]) => add(`${n}, sushi`, text, 7, 'sushi', 'Sushi1', made(i), { unit: 'yes', how: `Make sushi number ${i + 1}.` }));
  add('First Minehead win', '1.1x Drop Rate', 7, 'minehead', 'MineH3', s.Research ? (num(s.Research[7]?.[4]) > 0 ? 1 : 0) : null, { unit: 'yes', how: 'Beat the first opponent in Depth Charge.' });
  [[1, 'Plutus', 'Drop Rate'], [3, 'Minerva', 'Class EXP']].forEach(([i, n, w]) => add(`Royal Statue of ${n}`, `Multiplies ${w}`, 7, 'royal-statues', 'ClassIcons15', s.RoyalG?.[0] ? num(s.RoyalG[0][i]) : null));
  add('Mega Mongo, sticker', 'Multiplies Class EXP', 7, 'farming-land', 'FarmCrop0', s.Research ? num(s.Research[9]?.[0]) : null, { v: 10 * num(s.Research?.[9]?.[0]), first: 10, unit: 'stickers' });
  const own = (c) => (x.chars.some((v) => v.cls === c) ? 1 : 0);
  [['Hunter', '+{% All Skill Efficiency', ['Hunter', 'Siege Breaker', 'Wind Walker', 'Beast Master']], ['Beast Master', '+{% Skill AFK Gain', ['Beast Master', 'Wind Walker']], ['Voidwalker', '+{% Fight AFK Gain', ['Voidwalker']], ['Royal Guardian', 'Multiplies Drop Rate', ['Royal Guardian']]].forEach(([c, text, l]) => add(`${c} family bonus`, text, { Hunter: 2, 'Royal Guardian': 6 }[c] || 4, 'characters', 'ClassIcons1', l.some(own) ? 1 : 0, { unit: 'yes', how: `Comes from the highest level ${c} you have.`, noPage: true }));
  for (const [i, m, w] of [[0, 'Bravery', 'Mining Efficiency'], [10, 'Justice', 'Catching Efficiency'], [20, 'Wisdom', 'Choppin Efficiency'], [16, 'Justice', 'Class EXP'], [26, 'Wisdom', 'Drop Rate']]) add(`${m} Monument`, `+{% ${w}`, 5, 'cavern-monuments', 'ClassIcons57', s.Holes?.[15] ? num(s.Holes[15][i]) : null);
  [['Mining Efficiency', 'Choppin Efficiency', 'Fishing Efficiency', 'Catching Efficiency', 'Drop Rate', 'Class EXP', 'AFK Gains', 'Cash from Monsters']].flat().forEach((w) => page('Weekly vote', `+{% ${w}`, 2, 'weekly-votes', 'ClassIcons1', { worn: 'In a week when this wins the vote.' }));
  ['Skill Efficiency', 'Drop Rate'].forEach((w) => page('Tome score', `+{% ${w}`, 4, 'tome-w4', 'Quest84'));
  page('Hidden Tome bonus', 'Multiplies Drop Rate', 4, 'tome-w4', 'Quest84');
  ['Skill Efficiency', 'Skill EXP', 'Drop Rate', 'Class EXP', 'Cash from Monsters'].forEach((w) => page('Friend bonus', `+{% ${w}`, 1, 'characters', 'EquipmentNametag5', { noPage: true, worn: 'From the friends list in the game.' }));
  ['Fishing Efficiency', 'AFK Gains', 'Cash from Monsters'].forEach((w) => page('Poppy the Kangaroo', `+{% ${w}`, 2, 'poppy', 'Fish1'));
  ['Skill Efficiency', ...['Mining', 'Choppin', 'Fishing', 'Catching', 'Trapping', 'Worship'].map((w) => `${w} Efficiency`), 'Skill EXP'].forEach((w) => page(/^Skill/.test(w) ? 'Skill mastery, every skill' : 'Skill mastery', `+{% ${w}`, 4, 'rift', 'XPskill', { worn: 'A Rift bonus that grows with your total skill levels.' }));
  page('Gaming palette', '+{% Skill Efficiency', 5, 'palette', 'ClassIcons56');
  ['Drop Rate', 'Cash from Monsters'].forEach((w) => page('Crop Depot', `+{% ${w}`, 6, 'farming', 'FarmCrop0', { worn: 'Grows with every new crop you find.' }));
  ['Class EXP', 'Drop Rate'].forEach((w) => page('Luminous Menagerie boost', `Multiplies ${w}`, 7, 'menagerie', 'ClassIcons61'));
  ['Class EXP', 'Drop Rate'].forEach((w) => page('Celestial Skulls', `Multiplies ${w}`, 3, 'deathnote', 'EquipmentStatues10'));
  ['Class EXP', 'Drop Rate', 'AFK Gains'].forEach((w) => page('Arcane bonus of the map', `Multiplies ${w}`, 6, 'tesseract', 'Quest101', { worn: 'Fills as an Arcane Cultist kills on that map.' }));
  ['Class EXP', 'Drop Rate'].forEach((w) => page('Jelly Operator', `Multiplies ${w}`, 7, 'jelly', 'w7B5'));
  page('Death Note', '+{% Multikill per Tier', 3, 'deathnote', 'EquipmentStatues10', { worn: 'Kills in each world raise it for that world.' });
  add('Death Note building', '+2% Multikill', 3, 'buildings', 'EquipmentStatues10', lvOf(s.Tower, 2), { v: 2 * num(s.Tower?.[2]), first: 2 });
  page('Cavern measurement', '+{% Multikill per Tier', 5, 'cavern-village', 'ClassIcons57'); page('Cavern measurement', '+{% Drop Rate', 5, 'cavern-village', 'ClassIcons57');
  page('Mob arena, waves 6 and 15', '+{% Cash from Monsters', 4, 'breeding-arena', 'ClassIcons52'); page('Seed of Loot, land rank', '+{% Drop Rate', 6, 'farming-land', 'FarmCrop0');
  page('Emperor showdowns', '+{% Drop Rate', 6, 'emperor', 'CardsZ22'); page('Bubba', 'Multiplies Class EXP', 7, 'bubba', 'Fish1'); page('Coral Kid', 'Multiplies Class EXP', 7, 'coral-kid', 'Coral1');
  page('Fountain', 'Multiplies Class EXP', 5, 'cavern-sentinel', 'ClassIcons57'); page('Big Fish', 'Multiplies Class EXP', 7, 'spelunking', 'Fish1'); page('Skill mastery', '+{% Spelunking Efficiency', 4, 'rift', 'XPskill', { worn: 'A Rift bonus that grows with your Spelunking level.' });
  // packs of the gem shop that cost real money: listed because they count, never as a job
  for (const [id, name, text] of [['bun_p', 'Island Explorer Pack', '1.2x Drop Rate'], ['bun_v', 'Deathbringer Pack', '+200% Drop Rate'], ['bun_q', 'Equinox Dreamer Pack', '1.2x Class EXP'], ['bun_u', 'Ancient Echoes Pack', '+30% AFK Gains'], ['bun_y', 'A gem shop pack', '3.5x Coins from Monsters']]) add(name, text, 1, 'gem-shop', 'PremiumGem', num(s.BundlesReceived?.[id]) > 0 ? 1 : 0, { unit: 'yes', paid: true, how: 'A pack for real money.' });
  return out;
}

// ---- where a source stands in the formula. Alone: multiplies by itself. A pot: its members are added together, then the pot multiplies.
const ALLPOTS = [[/^(Hunter family|Dabar Special|Frost Relic|Studious Quester)/, 'a1'], [/^(Easy Resources card set|Multi Tool, guild|Skilled Dimwit)/, 'a5'], [/^(Chaotic Troll card|Molti)/, 'a3'], [/^(Summoning wins)/, 'alone'],
  [/^(Corndog|Corn|Riceball|Whipped Cocoa|Ancient Multitool|Tome score|Gaming palette|Galvanic|Crystal Capybara card|Friend bonus|Skill mastery|Shimmer shop)|Trickledown/, 'a2']];
const POTS = {
  mining: [[/^(Hearty Diggy|Copper Collector|Golden Peanut|.*event shop|Arcade bonus 76)/, 'alone'], [/^(Dwarven Supplies|Right Hand)/, 's1'], [/^(Brute Efficiency|Resource Fund|Copper Set|Skill mastery|Weekly vote)/, 's2'], [/( card@|^Void Vial|Monument@|@starsigns|@vials)/, 's3']],
  choppin: [[/^Leaf Thief/, 'alone'], [/^(Taped Up|Right Hand)|@starsigns/, 's1'], [/^(Hocus Choppus|Wisdom)/, 's2'], [/^(Smart Efficiency|Copper Set|Skill mastery|Weekly vote)/, 's3'], [/( card@|@vials|@achievements)/, 's4']],
  fishing: [[/^(Golden Ribs|Brute Efficiency)|@starsigns/, 'alone'], [/^(Sealed Fish|Right Hand)/, 's1'], [/^(Skill Strengthen|Platinum Set|Fishermaster|Skelefish Stamp|Skill mastery|Weekly vote)/, 's2'], [/( card@|Poppy|@vials)/, 's3']],
  catching: [[/^(Teleki|Elusive Eff)/, 'alone'], [/^(Bug Hunting|Right Hand)|@starsigns/, 's1'], [/( card@|@vials|@achievements|^Justice|^Skill mastery|^Weekly vote|^Platinum Set)/, 's2']],
  trapping: [[/^(Invasive Species|Right Hand)/, 'alone'], [/^(Call Me Ash|Skill mastery)/, 's1'], [/( card@|@starsigns|^Elusive|^Trapping Lockbox|^Pen Pals)/, 's2']],
  worship: [[/^Sooouls/, 'alone'], [/^(Smart Eff|Skill mastery|Crate of|Right Hand)|@starsigns/, 's1']],
  spelunking: [[/^(Pit O|Manic|Skill mastery)/, 'alone']],
  drop: [[/^(Unagi|Jelly Operator)/, 'm1'], [/^(Archlord|Island Explorer|Royal Statue|Luminous|Royal Guardian|Mama Troll@|Crystal Glunko@|Celestial|Hidden Tome|First Minehead|Equinox dream|Cotton Candy|Shipinabottle|Mallay@|Glunko The|Arcane bonus)/i, 'alone'], [/^(Sneaking Mastery)/, 'flat']],
  exp: [[/^Legendary .* Fever/, 'm1'], [/^(Archlord|Equinox Dreamer|Noobie|Shiny Medal|Luminous|Jelly Operator|Mega Mongo|Experienced Gamer|Classy|Crabomayse|Slayer Abom|Big Fish|Dancing Coral|Coral Kid|Shimmerfin Deep card set|Celestial|Bubba|Tobiko|Gud Exp|Equinox dream|Fountain|Royal Statue|Arcane bonus|Arcade bonus 61)/i, 'alone']],
  skillexp: [[/^(Meritocracy|Skillium|Extreme Resources)/i, 'alone']],
  afk: [[/^Arcane bonus/, 'alone']],
  multikill: [],
  coins: [[/^Glimbo/, 'm1'], [/^(.*event shop|A gem shop pack|Gold Set|Gumball|Jawbreaker|Dustwalker)/i, 'alone'], [/^(Fungi Finger)/, 's1'], [/^(Maneki|Poppy|Weekly vote)/i, 's2'], [/^(Mob arena|Friend bonus|.* statue@)/i, 's3'], [/^(Crop Depot|Harriep)/, 's4']],
};
// the class bubbles only work for the skills of their own class line
const STR = /Brute|Strengthen/, AGI = /Elusive|Ambi/, WIS = /Smart|Wiz/, OWN = { mining: STR, fishing: STR, catching: AGI, trapping: AGI, choppin: WIS, worship: WIS };
const GEAR = {
  mining: { pot: ['Mining Efficincy', 'Skill Efficiency'], alone: ['Mining Eff Multi', 'Extra Mining Eff'] }, choppin: { pot: ['Chop Efficiency', 'Skill Efficiency'] }, fishing: { pot: ['Fishin Efficincy', 'Skill Efficiency'] },
  catching: { pot: ['Catch Efficincy', 'Skill Efficiency'] }, trapping: { pot: ['Skill Efficiency'] }, worship: { pot: ['Skill Efficiency'] },
  drop: { pot: ['Drop Rate'], alone: ['Drop Rate Multi', 'Bonus Drop Rate'] }, exp: { pot: ['Xp From Monsters'], alone: ['Class Exp Multi', 'Bonus Class Exp'] }, skillexp: { pot: ['Skill Exp'] },
  afk: { pot: ['All Afk Gain', 'Fight Afk Gain', 'Skill Afk Gain', 'Fish Afk Gain', 'Catch Afk Gain'], alone: ['Afk Gains Multi'] }, multikill: { pot: ['Multikill Per Tier', 'Multikill'] }, coins: { pot: ['Money'], alone: ['Bonus Money', 'Extra Money'] },
};
const SAYS = { 'Mining Efficincy': 'Mining Efficiency', 'Fishin Efficincy': 'Fishing Efficiency', 'Catch Efficincy': 'Catching Efficiency', 'Chop Efficiency': 'Choppin Efficiency', 'Xp From Monsters': 'EXP from monsters', 'Skill Exp': 'Skill EXP', 'Class Exp Multi': 'Class EXP multi', 'Bonus Class Exp': 'bonus Class EXP', 'Mining Eff Multi': 'Mining Efficiency multi', 'Extra Mining Eff': 'extra Mining Efficiency', Money: 'coins', 'Bonus Money': 'bonus coins', 'Extra Money': 'extra coins', 'Afk Gains Multi': 'AFK gains multi' };
const saysGear = (k) => SAYS[k] || k.replace('Afk', 'AFK').replace('Per Tier', 'per tier');
const worded = (t) => /\bXx\b|\d(\.\d+)?x |multiplier|\bmulti\b|multiplies|multiply/i.test(t);
// the part of a text that talks about the stat, and that part the way a player reads it: the numbers stand beside it
const clause = (t, re) => t.split(/[,.!](?!\d)\s*/).filter((c) => re.test(c)).join(' ') || t;
const read = (t, st) => { const l = t.split(/(?<=[A-Za-z\d%)][.!?]) +(?=[A-Z+])/), s = (l.find((c) => st.re.test(c) || st.all?.test(c)) || l[0]).replace(/^Xx /, 'Multiplies ').replace(/\bby Xx/g, 'as a multiplier').replace(/\bXx(?= (higher|more))/g, 'much').replace(/\bXx /g, 'multiplied ').replace(/ X% Coins$/, '').replace(/ by \+ ?(?=\.)/g, '').replace(/^\+?X%? (more )?/, 'More ').replace(/\+X%? (more )?/g, 'more ').replace(/-X%? /g, 'less ').replace(/by \+?X%/g, 'by a %').replace(/\ba X% /g, 'a ').replace(/first X /g, 'first ').replace(/\bX%? (?=higher|more|chance)/gi, '').replace(/: X$/, '.').replace(/ ?\(Passive\)/i, '').trim(); return s.length > 130 ? `${s.slice(0, s.lastIndexOf(' ', 124))}\u2026` : s; };
const curve = ([a, b, f], lv) => (f === 'add' && b ? ((a + b) / b + 0.5 * (lv - 1)) / (a / b) * lv * a : growth(f, lv, a, b));
// a bonus that scales with something else has no plain value, only what it scales with
const SCALES = /\b(every|each|based on|depending|total of|equal to|power of|times)\b|\bper (?!tier|multikill tier|damage tier)/i;
// what it gives at a level: { n, x } with x for a multiplier, or null when that cannot be said from the save
function gives(v, st, lv) {
  let k = 0; if (!/[{}]/.test(v.src)) v.src = v.src.replace(/\bX(?=%|x| )/g, () => (k++ ? '}' : '{'));
  const t = clause(v.src, st.re.test(v.src) || !st.all ? st.re : st.all), multi = worded(tidy(t)) && !/additive|not a multi/i.test(v.src);
  if (/Toilet Paper/.test(v.name)) return null;
  if (v.v != null) return { n: lv > 0 && v.lv > 0 ? v.v : v.first ?? v.v, x: multi };
  if (SCALES.test(v.src.replace(/if below.*$/i, ''))) return null;
  if (v.f) {
    if (v.f[2] === 'decayMulti') return { n: (curve(v.f, lv) - 1) * 100, x: true };
    if (!/[{}]/.test(t) || (/\}/.test(t) && !/\{/.test(t) && /\{/.test(v.src))) return null;
    return { n: curve(v.f, lv), x: /\}/.test(t) || multi };
  }
  const x = /(\d+(?:\.\d+)?)x /.exec(t), p = /(?:\+|^|[^-\d.])(\d+(?:\.\d+)?)%/.exec(t);
  return x && +x[1] > 1 ? { n: (x[1] - 1) * 100, x: true } : p && (v.unit === 'yes' || v.lv == null) ? { n: +p[1], x: multi } : null;
}
const show = (g, pct = true) => { if (!g || !(g.n > 0) || !Number.isFinite(g.n)) return ''; const n = g.x ? 1 + g.n / 100 : g.n, s = n >= 1000 ? Math.round(n).toLocaleString('en-US') : String(+n.toFixed(g.x ? (n < 1.1 ? 3 : 2) : n < 10 ? 1 : 0)); return g.x ? (s === '1' ? '' : `${s}x`) : s === '0' ? '' : `+${s}${pct ? '%' : ''}`; };

// gear and obols that carry the stat: what the characters wear now and the best ones that can still be had
function gear(x, id, far) {
  const want = GEAR[id]; if (!want) return null;
  const top = Math.max(1, ...x.chars.map((c) => c.lv(0))), byRaw = {}, wear = (c) => [0, 1].flatMap((r) => Object.values(x.s[`EquipOrder_${c}`]?.[r] || {})).concat(x.list(x.s[`ObolEqO0_${c}`]));
  for (const [kind, l] of Object.entries(want)) for (const k of l) for (const [raw, n, lv, obol] of N.gear[k] || []) (byRaw[raw] ||= { raw, lv, obol: !!obol, stats: [] }).stats.push({ k, n, alone: kind === 'alone' });
  const worn = x.chars.map((c) => ({ i: c.i, name: c.name, l: wear(c.i) })), family = x.list(x.s.ObolEqO1), spare = Object.values(x.s.ObolInvOr || {}).flatMap((v) => Object.values(v || {}));
  const sum = (l) => l.reduce((t, raw) => t + (byRaw[raw]?.stats.reduce((q, s) => q + (s.alone ? 0 : s.n), 0) || 0), 0), shared = sum(family);
  const rows = Object.values(byRaw).map((v) => {
    const item = WORLD.nodes[`item:${v.raw}`]; if (!item) return null;
    const by = worn.filter((c) => c.l.includes(v.raw)).length + (family.includes(v.raw) ? 1 : 0), own = by || (v.obol ? spare.includes(v.raw) : x.w.holdersOf(x.s, v.raw).length) ? 1 : 0, src = x.w.bestSources(v.raw, 1)[0];
    const from = !src ? '' : src.how === 'craft' ? 'Made at the anvil.' : `${src.label}: ${src.name}${src.place && src.place !== src.name ? `, ${src.place}` : ''}.`;
    return { raw: v.raw, name: item.n, icon: item.i || v.raw, lv: v.lv, obol: v.obol, by, own, from, w: src?.w || 0, alone: v.stats.some((s) => s.alone), n: Math.max(...v.stats.map((s) => s.n)), text: v.stats.map((s) => `+${s.n}% ${saysGear(s.k)}`).join(', ') };
  }).filter(Boolean).sort((a, b) => b.alone - a.alone || b.n - a.n);
  // only what beats the best piece of the same kind you own
  const kind = (v) => (v.obol ? v.raw : v.raw.replace(/\d+$/, '')), best = {}; for (const v of rows) if (v.own) best[kind(v)] = Math.max(best[kind(v)] || 0, v.n);
  return { top, worn: worn.map((c) => ({ i: c.i, name: c.name, n: Math.round((sum(c.l) + shared) * 10) / 10 })).sort((a, b) => b.n - a.n), have: rows.filter((v) => v.own).slice(0, 8), get: rows.filter((v) => !v.own && v.from && v.n > (best[kind(v)] || 0) && v.lv <= top && v.w <= far).slice(0, 6), high: rows.filter((v) => !v.own && v.from && (v.lv > top || v.w > far)).length, rare: rows.filter((v) => !v.own && !v.from).map((v) => v.name) };
}

export function raise(x, id, far = 7) {
  const st = STATS.find((v) => v.id === id) || STATS[0], S = st.skill, groups = { alone: [], power: [], shared: [], base: [] }, later = [];
  const bad = /not a multiplier|additive|curse|not multiplicative/i, flat = (t) => S && (/base effic/i.test(t) || !/%/.test(t));
  const pots = POTS[st.id] || [];
  const place = (v) => {
    const own = v.text.replace(/\b(for every|per (?!tier))[^.]*$/i, ''), hit = st.re.test(own) && !st.not?.test(v.text), less = new RegExp(`-(X|\\d+)% (all |total |fight |skill )?(${st.re.source}${st.all ? `|${st.all.source}` : ''})`, 'i').test(own), all = !!st.all?.test(own) && !st.re.test(own), pow = S && (st.power.includes(v.name) || (v.page === 'statues' && new RegExp(`${S} power`, 'i').test(v.text)));
    if ((!hit && !all && !pow) || less) return;
    const known = (all && !/(Brute|Smart|Elusive) Efficiency|Right Hand|Skill (Strengthen|Wiz|Ambi)/.test(v.name) ? ALLPOTS : pots).find(([re]) => re.test(`${v.name}@${v.page}`))?.[1];
    if (S && /(Brute|Smart|Elusive) Efficiency|^Skill (Strengthen|Wiz|Ambi)/.test(v.name) && !OWN[id].test(v.name)) return;
    const multi = (v.card && /\bmulti\b/i.test(v.text)) || (v.page === 'munchers' && /Xx/.test(v.text)), alone = multi || known === 'alone' || (!known && worded(clause(own, st.re)) && !bad.test(v.text) && !/Toilet Paper/.test(v.name));
    v.pot = known && known !== 'alone' ? known : /^(Skill (Strengthen|Wiz|Ambi)|Deforesting|Briar Patch)/.test(v.name) ? 'stat' : S ? 'other' : 'one';
    const g = pow ? 'power' : alone ? 'alone' : flat(own) ? 'base' : 'shared', now = gives(v, st, Math.max(1, v.lv || 0));
    v.gives = show(now, g !== 'power' && !(g === 'base' && !/%/.test(v.src))); v.n = now && !now.x && v.gives ? now.n : 0;
    (v.world > far || v.open === false ? later : groups[g]).push(v);
  };
  const list = sources(x);
  if (S) {
    list.push({ name: 'Summoning wins', text: '+X% All Skill Efficiency', src: '', world: 6, page: 'summoning', icon: 'ClassIcons59', lv: x.list(x.s.Summon?.[1]).length, unit: 'wins', worn: 'Some opponents pay it, for good.' });
    list.push({ name: `Better ${{ mining: 'pickaxe', choppin: 'hatchet', fishing: 'rod, line and bait', catching: 'net', trapping: 'traps', worship: 'skull' }[id] || 'tool'}`, text: `${S} power`, src: '', world: 1, page: 'smithing', icon: 'SmithingHammerChisel', lv: null, ask: 'page', tool: true });
  }
  for (const v of list) if (v.tool) groups.power.push({ ...v, text: `More ${S} power, and stones on it add to that`, gives: '' }); else place(v);
  for (const v of [...Object.values(groups).flat(), ...later]) { v.text = read(v.text, st).replace(/^\W*Also, (.)/, (_, c) => c.toUpperCase()).replace(/^multiplied /i, 'Multiplies ').replace(/\bmultiplied (?=(Class|Coin))/, 'more ').replace(/ effncy/i, ' Efficiency'); if (v.worn) v.text += `${/[.!?]$/.test(v.text) ? '' : '.'} ${v.worn}`; }
  const missing = (v) => v.lv === 0 && !v.paid, sort = (l) => l.sort((a, b) => missing(b) - missing(a) || !!a.paid - !!b.paid || (a.lv == null) - (b.lv == null) || a.world - b.world || a.name.localeCompare(b.name));
  const rows = [...groups.alone, ...groups.power, ...groups.shared, ...groups.base], slim = ({ src, f, v, first, n, worn, tool, ...r }) => r;
  // what a pot holds already: only what counts for everyone and can be read, so it is a floor
  const sums = {}; for (const v of groups.shared) if (v.lv > 0 && !v.card && !v.talent && !v.worn && v.n) sums[v.pot] = (sums[v.pot] || 0) + v.n;
  return { id: st.id, name: st.name, skill: S || null, have: rows.filter((v) => v.lv > 0).length, missing: rows.filter(missing).length, sums: Object.fromEntries(Object.entries(sums).map(([k, n]) => [k, Math.round(n)])), gear: gear(x, st.id, far), groups: Object.fromEntries(Object.entries(groups).map(([k, l]) => [k, sort(l).map(slim)])), later: later.sort((a, b) => a.world - b.world).map(slim) };
}
