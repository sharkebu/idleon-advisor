// Progress ladders: each system is a list of rungs. A rung is a set of requirements; you stand on the
// highest rung you have fully cleared. `stages` says which rung is normal for each stage of the game,
// which puts 25+ unrelated systems on one comparable scale.
// Rung numbers follow the community tier tables published by IdleOn AutoReview (see THIRD-PARTY.md).
import { num, sum, list, maxOf } from './parse.mjs';
import { mapKills, shinyLevel, shinyCap } from './tome.mjs';

export const STAGES = ['Before W6', 'Early W6', 'Mid W6', 'Late W6', 'Early W7', 'Mid W7', 'Late W7', 'Endgame'];

const key = (t) => String(t).toLowerCase().replace(/[^a-z0-9²]/g, '');
const finder = (cat, levels) => {
  const m = new Map(cat.map((x, i) => [key(x.name ?? x), i]));
  return (name) => {
    const i = m.get(key(name));
    if (i === undefined) throw new Error('Catalog has no entry called ' + name);
    return num(levels[i]);
  };
};
const rungsFrom = (get, defs, unit) => defs.map((d) => Object.entries(d).map(([n, goal]) => ({ label: n, cur: get(n), goal, unit })));

export function accessors(s, C) {
  const flat = (o) => list(o);
  const stampCat = [...C.stamps.combat, ...C.stamps.skills, ...C.stamps.misc];
  const pad = (a, n) => Array.from({ length: n }, (_, i) => num(a?.[i]));
  const stampLv = ['combat', 'skills', 'misc'].flatMap((k, i) => pad(flat(s.StampLv?.[i]), C.stamps[k].length));
  const bubbleCat = C.bubbles.flat(), bubbleLv = C.bubbles.flatMap((b, i) => pad(list(s.CauldronInfo?.[i]), b.length));
  const statueLv = C.statues.map((_, i) => maxOf(Array.from({ length: s.charCount }, (_, c) => s[`StatueLevels_${c}`]?.[i]?.[0])));
  return {
    stamp: finder(stampCat, stampLv), bubble: finder(bubbleCat, bubbleLv), statue: finder(C.statues, statueLv),
    statueGrade: finder(C.statues, list(s.StuG)), vault: finder(C.vault, list(s.UpgVault)), grim: finder(C.grimoire, list(s.Grimoire)),
    tess: finder(C.tesseract, list(s.Arcane)), comp: finder(C.compass, list(s.Compass?.[0])), atom: finder(C.atoms, list(s.Atoms)),
    art: finder(C.artifacts, list(s.Sailing?.[3])), sigil: finder(C.sigils, C.sigils.map((_, i) => num(s.CauldronP2W?.[4]?.[2 * i + 1]) + 1)),
    market: finder(C.market, list(s.FarmUpg).slice(2)), stampLv, bubbleLv, statueLv, stampCat, bubbleCat,
  };
}

export function skull(kills) {
  for (const [k, r] of [[1e9, 20], [1e8, 10], [5e6, 7], [1e6, 5], [5e5, 4], [25e4, 3], [1e5, 2], [25e3, 1]]) if (kills >= k) return r;
  return 0;
}
export function worldKills(s, C) {
  const k = mapKills(s, C);
  return [0, 1, 2, 3, 4, 5, 6].map((w) => C.deathNote.filter((d) => d.world === w).map((d) => ({ name: d.name, kills: num(k[C.mapEnemies[d.raw]]) })));
}

export function ladders(s, C) {
  const A = accessors(s, C), o = s.opt;
  const out = [];
  const add = (id, name, world, stages, rungs, why, how) => {
    let tier = 0;
    while (tier < rungs.length && rungs[tier].every((r) => r.cur >= r.goal)) tier++;
    let stage = 0;
    stages.forEach((t, i) => { if (tier >= t && t > 0) stage = i + 1; });
    if (tier >= rungs.length) stage = Math.max(stage, 7);
    const next = rungs[tier];
    // the rungs standing between you and the next stage up
    const target = stages.findIndex((t, i) => i + 1 > stage && t > tier);
    out.push({
      id, name, world, tier, tiers: rungs.length, stage, next: next || null, done: !next, why, how,
      missing: (next || []).filter((r) => r.cur < r.goal),
      nextStage: target >= 0 ? STAGES[target + 1] : null,
      toNextStage: target >= 0 ? rungs.slice(tier, stages[target]).flat().filter((r) => r.cur < r.goal) : [],
    });
  };
  const rung = (...r) => r.map(([label, cur, goal]) => ({ label, cur, goal }));

  // ---- W1
  const st = (o2) => Object.entries(o2).map(([n, g]) => ({ label: n, cur: A.stamp(n), goal: g }));
  const total = sum(A.stampLv);
  add('stamps', 'Stamps', 1, [12, 13, 14, 15, 16, 17, 20], [
    ...[50, 100, 150, 200, 250, 300, 400, 500, 600, 700, 800, 1000].map((g) => rung(['Total stamp levels', total, g])),
    [...rung(['Total stamp levels', total, 2500]), ...st({ 'Matty Bag Stamp': 100, Crystallin: 60, 'Pickaxe Stamp': 65, 'Hatchet Stamp': 65, 'Card Stamp': 100 })],
    [...rung(['Total stamp levels', total, 4000]), ...st({ 'Bugsack Stamp': 80, 'Bag o Heads Stamp': 80, 'Pickaxe Stamp': 75, 'Hatchet Stamp': 75, 'Drippy Drop Stamp': 85, Crystallin: 100 })],
    [...rung(['Total stamp levels', total, 5500]), ...st({ 'Matty Bag Stamp': 150, 'Card Stamp': 150, 'Ladle Stamp': 100, 'Potion Stamp': 20, 'Pickaxe Stamp': 85, 'Hatchet Stamp': 85, 'Mason Jar Stamp': 52, 'Golden Apple Stamp': 40, 'Crop Evo Stamp': 20 })],
    [...rung(['Total stamp levels', total, 7500]), ...st({ 'Matty Bag Stamp': 200, Crystallin: 150, 'Bugsack Stamp': 120, 'Bag o Heads Stamp': 120, 'Multitool Stamp': 100, 'Drippy Drop Stamp': 100, 'Potion Stamp': 40, 'Golden Apple Stamp': 60, 'Pickaxe Stamp': 95, 'Hatchet Stamp': 95, 'Ladle Stamp': 180, 'Forge Stamp': 100 })],
    [...rung(['Total stamp levels', total, 9200]), ...st({ 'Mason Jar Stamp': 80, 'Bugsack Stamp': 168, 'Bag o Heads Stamp': 168, 'Multitool Stamp': 210, 'Pickaxe Stamp': 105, 'Hatchet Stamp': 105, 'Drippy Drop Stamp': 110, 'Potion Stamp': 60, 'Card Stamp': 200, 'Captalist Stats Stamp': 1 })],
    [...rung(['Total stamp levels', total, 11000]), ...st({ 'Mason Jar Stamp': 88, 'Matty Bag Stamp': 280, Crystallin: 250, 'Golden Apple Stamp': 100 })],
    [...rung(['Total stamp levels', total, 13000]), ...st({ 'Golden Sixes Stamp': 120, 'Maxo Slappo Stamp': 98, 'Sashe Sidestamp': 98, Intellectostampo: 98, 'Mason Jar Stamp': 92, 'Matty Bag Stamp': 320, Crystallin: 260, 'Triad Essence Stamp': 80 })],
    st({ 'Mason Jar Stamp': 96, 'Matty Bag Stamp': 380, Crystallin: 270, "Lil' Mining Baggy Stamp": 280, 'Summoner Stone Stamp': 120, 'Drippy Drop Stamp': 155, 'Golden Apple Stamp': 112 }),
  ], 'Stamps feed almost every multiplier: capacity, golden food, card bonuses, farming evolution.', 'Wait for the Hydrogen atom discount to build up, then raise the max level of the listed stamps. Carry capacity is the usual limiter.');

  const sg = (names, g) => names.map((n) => ({ label: `${n} statue ${['', 'gold', 'onyx', 'zenith'][g]}`, cur: A.statueGrade(n), goal: g }));
  const sl = (names, g) => names.map((n) => ({ label: `${n} statue`, cur: A.statue(n), goal: g }));
  const core = ['Power', 'Speed', 'Mining', 'Feasty', 'Health', 'Lumberbob', 'Ol Reliable', 'Exp', 'Anvil', 'Cauldron', 'Beholder', 'Pecunia', 'Mutton', 'Egg'];
  const late = ['Thicc Skin', 'Ehexpee', 'Battleaxe', 'Spiral', 'Boat', 'Compost', 'Stealth', 'Essence'];
  add('statues', 'Statues', 1, [1, 2, 3, 4, 5, 7, 11], [
    sl(core, 20), sg([...core, 'Kachow', 'Thicc Skin', 'Oceanman', 'Bullseye', 'Box', 'Twosoul', 'Seesaw', 'Ehexpee'], 1), sg(core, 2), sg(late, 2),
    sg(['Kachow', 'Oceanman', 'Bullseye', 'Box', 'Twosoul', 'Seesaw'], 2), sl([...core, ...late, 'Oceanman', 'Box', 'Twosoul', 'Seesaw'], 40),
    sl(['Mining', 'Feasty', 'Lumberbob'], 150), sl(['Mining', 'Feasty', 'Lumberbob'], 200), sl(['Mining', 'Feasty', 'Lumberbob'], 240),
    sl(['Speed', 'Oceanman', 'Ol Reliable', 'Anvil', 'Cauldron', 'Beholder', 'Ehexpee', 'Pecunia', 'Mutton', 'Egg', 'Battleaxe', 'Spiral', 'Boat', 'Compost', 'Stealth', 'Essence'], 80),
    sl(['Mining', 'Feasty', 'Lumberbob'], 280).concat(sl(['Villager'], 100), sl(['Dragon'], 150), sg(['Villager', 'Dragon'], 2)),
  ], 'Statue levels multiply with onyx and zenith grades and feed EXP, skilling and damage.', 'Bubba, Voidwalker statue AFK and the statue vault upgrades. Zenith needs 1,000,000 of one statue.');

  const v = (o2) => Object.entries(o2).map(([n, g]) => ({ label: n, cur: A.vault(n), goal: g }));
  add('vault', 'Upgrade Vault', 1, [0, 1, 2, 3, 4, 5, 7], [
    v({ 'Vault Mastery': 40, 'Stamp Bonanza': 100 }), v({ 'Major Discount': 80, 'Monster Tax': 500, 'All Armoured Up': 100 }), v({ 'Vault Mastery II': 50, 'Lab Knowledge': 100, 'Breeding Knowledge': 100 }),
    v({ 'Wicked Smart': 278, Bullseye: 359, 'Kitchen Dream-mare': 215, 'Teh TOM': 170, 'Cooking Knowledge': 273, 'Artifact Find Chance': 176, 'Go Go Bubba the Seal': 149, 'Sailing Loot': 132, 'Mega Bits': 144, 'Smarter Villagers': 24, 'Super Slab': 10, 'Croppius Evolvius': 105, 'Raw Damage': 50, 'Finders Keepers': 91, 'White Essentials': 85, 'Bigger Better Beans': 15, '24 Karat Foods': 8, 'Rest of the Essentials': 39, 'Topheavy Charms': 16, 'Vault Mastery III': 4 }),
    v({ 'Wicked Smart': 387, Bullseye: 500, 'Kitchen Dream-mare': 327, 'Teh TOM': 261, 'Cooking Knowledge': 428, 'Artifact Find Chance': 250, 'Go Go Bubba the Seal': 247, 'Sailing Loot': 200, 'Mega Bits': 246, 'Smarter Villagers': 41, 'Super Slab': 18, 'Croppius Evolvius': 203, 'Raw Damage': 100, 'Finders Keepers': 193, 'White Essentials': 196, 'Bigger Better Beans': 37, '24 Karat Foods': 22, 'Rest of the Essentials': 150, 'Topheavy Charms': 93, 'Vault Mastery III': 21 }),
    v({ 'Wicked Smart': 497, 'Kitchen Dream-mare': 438, 'Teh TOM': 352, 'Raw Damage': 150, 'Finders Keepers': 250, 'Vault Mastery III': 38 }),
    v({ 'Kitchen Dream-mare': 500, 'Teh TOM': 443, 'Raw Damage': 200, 'Vault Mastery III': 50 }),
  ], 'Coins go up by orders of magnitude with W7 mobs, so the vault is a free power sink.', 'Spend bank coins. Vault Mastery III first, then whatever is cheapest.');

  add('starsigns', 'Star signs', 1, [3, 4, 4, 5, 5, 6, 6], [13, 24, 32, 58, 64, 72].map((g) => rung(['Star signs unlocked', Object.keys(s.StarSg || {}).length, g])),
    'Infinite star signs make every sign you own passive.', 'Complete constellations (Telescope in town).');
  add('owl', 'Orion (Owl)', 1, [1, 2, 2, 2, 2, 2, 3], [rung(['Megafeathers', num(o[262]), 1]), rung(['Megafeathers', num(o[262]), 9]), rung(['Megafeathers', num(o[262]), 17], ['Bonuses of Orion', num(o[255]), 23]), rung(['Megafeathers', num(o[262]), 24], ['Bonuses of Orion', num(o[255]), 29])],
    'Permanent EXP, damage and drop rate.', 'Buy feather upgrades in bulk, then restart for megafeathers.');

  // ---- W2
  const b = (o2) => Object.entries(o2).map(([n, g]) => ({ label: n, cur: A.bubble(n), goal: g }));
  const bu = num(list(s.CauldronInfo).slice(0, 4).reduce((t, c) => t + list(c).filter((x) => num(x) > 0).length, 0));
  add('bubbles', 'Alchemy bubbles', 2, [3, 4, 5, 7, 9, 10, 12], [
    ...[[10], [20], [40], [60]].map(([g]) => rung(['Bubbles unlocked', bu, g])),
    [...rung(['Bubbles unlocked', bu, 80]), ...b({ 'Roid Ragin': 150, 'Warriors Rule': 75, 'Hearty Diggy': 150, 'Stronk Tools': 105, 'Swift Steppin': 150, 'Archer Or Bust': 75, 'Stable Jenius': 150, 'Le Brain Tools': 105, 'Hammer Hammer': 100, 'All For Kill': 100 })],
    [...rung(['Bubbles unlocked', bu, 100]), ...b({ 'Warriors Rule': 117, 'Hearty Diggy': 234, 'Stronk Tools': 164, Multorange: 70, 'Archer Or Bust': 117, 'Fly In Mind': 94, 'Mage Is Best': 117, 'Le Brain Tools': 164, 'All For Kill': 150, 'Name I Guess': 100 })],
    [...rung(['Bubbles unlocked', bu, 120]), ...b({ 'Warriors Rule': 200, 'Hearty Diggy': 400, 'Stronk Tools': 280, Multorange: 120, 'Archer Or Bust': 200, 'Mage Is Best': 200, 'Hocus Choppus': 400, 'Le Brain Tools': 280, Severapurple: 120, 'Tree Sleeper': 160, Laaarrrryyyy: 150, 'Hammer Hammer': 150, 'Cookin Roadkill': 105, 'All For Kill': 167 })],
    b({ 'Warriors Rule': 284, 'Hearty Diggy': 567, 'Stronk Tools': 397, Multorange: 170, 'Dream Of Ironfish': 170, 'Mage Is Best': 284, 'Hocus Choppus': 567, 'Le Brain Tools': 397, Severapurple: 170, 'Tree Sleeper': 227, 'Hammer Hammer': 180 }),
    b({ 'Warriors Rule': 450, 'Hearty Diggy': 900, 'Stronk Tools': 630, Multorange: 270, 'Dream Of Ironfish': 270, 'Archer Or Bust': 450, Premigreen: 270, 'Mage Is Best': 450, 'Hocus Choppus': 900, 'Le Brain Tools': 630, Severapurple: 270, 'Tree Sleeper': 360, Laaarrrryyyy: 501, 'Cookin Roadkill': 630, 'Startue Exp': 240, 'Hammer Hammer': 300, 'Droppin Loads': 280, 'Buff Boi Talent': 100 }),
    b({ 'Warriors Rule': 950, Multorange: 570, 'Mage Is Best': 950, Severapurple: 570, Laaarrrryyyy: 900, 'Big P': 540, 'Call Me Bob': 1000, Carpenter: 450, 'Big Game Hunter': 270, 'Mr Massacre': 450, 'Grind Time': 500, 'Power Trione': 450, 'Power Tritwo': 450, 'Power Trithree': 450 }),
    b({ 'Cropius Mapper': 630, 'Buff Boi Talent': 200, 'Call Me Bob': 3000, 'Big Game Hunter': 570, 'Lo Cost Mo Jade': 760, 'Cookin Roadkill': 1330, 'Big P': 940, Laaarrrryyyy: 1900, 'Diamond Chef': 890 }),
    b({ 'Big P': 1440, 'Call Me Bob': 5000, 'Nickel Of Wisdom': 120, 'Penny Of Strength': 120, 'Dollar Of Agility': 120, 'Buff Boi Talent': 300, 'Droppin Loads': 1330, 'Startue Exp': 1140, 'Grind Time': 5000 }),
  ], 'Bubbles multiply almost everything else the account does.', 'Level the listed bubbles with materials and atom particles. Laaarrrryyyy gives each upgrade a chance to count twice.');

  const vl = list(s.CauldronInfo?.[4]).map((x) => num(x)), un = vl.filter((x) => x > 0).length, mx = vl.filter((x) => x >= 13).length;
  add('vials', 'Alchemy vials', 2, [8, 9, 10, 12, 20, 25, 26], [
    ...[[7, 0], [14, 0], [19, 0], [27, 0], [33, 0], [38, 0], [51, 0], [63, 0], [67, 0], [70, 0], [70, 4], [70, 8], [72, 12], [72, 16], [72, 20], [72, 24], [72, 28], [72, 32], [72, 36], [72, 40], [72, 44], [72, 48], [72, 52], [72, 56], [72, 60], [82, 65]]
      .map(([u, m]) => [...rung(['Vials unlocked', un, u]), ...(m ? rung(['Vials maxed (13)', mx, m]) : [])]),
  ], 'Maxed vials multiply each other through the rift, and every locked vial is a missing bonus.', 'Use every daily vial attempt. Put one unit of each missing item in and roll until it unlocks.');

  const sgl = (o2) => Object.entries(o2).map(([n, g]) => ({ label: `${n} (${['', 'unlocked', 'boosted', 'ionized', 'ethereal', 'eclectic'][g]})`, cur: A.sigil(n), goal: g }));
  add('sigils', 'Sigils', 2, [0, 0, 1, 2, 3, 4, 8], [
    sgl({ 'Big Muscle': 1, 'Pumped Kicks': 1, 'Odd Litearture': 1, 'Good Fortune': 1, 'Plunging Sword': 1, 'Wizardly Hat': 1, 'Envelope Pile': 1 }),
    sgl({ 'Shiny Beacon': 1, 'Metal Exterior': 1, 'Two Starz': 1, 'Pipe Gauge': 1, Trove: 1, 'Pea Pod': 1, 'Envelope Pile': 2, 'Odd Litearture': 2, 'Big Muscle': 2, 'Pumped Kicks': 2 }),
    sgl({ 'Tuft Of Hair': 1, 'Emoji Veggie': 1, 'Vip Parchment': 1, 'Dream Catcher': 1, 'Duster Studs': 1, 'Garlic Glove': 1, 'Lab Tesstube': 1, 'Peculiar Vial': 1, 'Pea Pod': 2, 'Pipe Gauge': 2, 'Good Fortune': 2, 'Plunging Sword': 2 }),
    sgl({ 'Loot Pile': 1, 'Div Spiral': 1, 'Cool Coin': 1, 'Peculiar Vial': 2, 'Emoji Veggie': 2, Trove: 2 }),
    sgl({ 'Cool Coin': 2, 'Div Spiral': 2, 'Dream Catcher': 2, 'Shiny Beacon': 2 }),
    sgl({ 'Pea Pod': 3, 'Envelope Pile': 3, 'Emoji Veggie': 3 }), sgl({ Trove: 3, 'Pipe Gauge': 3, 'Dream Catcher': 3 }),
    sgl({ 'Peculiar Vial': 3, 'Big Muscle': 3, 'Pumped Kicks': 3, 'Odd Litearture': 3 }),
  ], 'Pea Pod, Envelope Pile, Pipe Gauge and Trove are account-wide gains.', 'Put more lab characters on sigils and use Sigil Syrup from Spelunking.');

  // ---- W3
  const set = (n) => (String(o[379] || '').split(',').includes(n) ? 1 : 0);
  const sets = (...n) => n.map((x) => ({ label: C.sets.find((q) => q.raw === x)?.name || x, cur: set(x), goal: 1 }));
  add('armorsets', 'Armor sets (Smithy)', 3, [0, 1, 2, 3, 4, 5, 6], [
    rung(['Smithy unlocked', num(o[380]), 1]), sets('COPPER_SET', 'IRON_SET', 'GOLD_SET', 'PLATINUM_SET', 'DEMENTIA_SET', 'AMAROK_SET'), sets('VOID_SET', 'EFAUNT_SET', 'CHIZOAR_SET'),
    sets('LUSTRE_SET', 'DIABOLICAL_SET', 'TROLL_SET', 'MAGMA_SET'), sets('KATTLEKRUK_SET', 'MARBIGLASS_SET', 'GODSHARD_SET'), sets('EMPEROR_SET', 'PREHISTORIC_SET'),
  ], 'Each set is a permanent account bonus without wearing the gear.', 'Find every piece once (Slab), then register the set at the Smithy.');

  const doot = list(s.companions).some((c) => num(c?.id) === 0);
  const disc = [1, 1, 1, 0.7, 0.7, 0.7, 0.75, 0.8, 0.85, 0.9, 0.9];
  add('sampling', '3D printer samples', 3, [3, 4, 5, 6, 7, 8, 10], [[150, 60, 50, 50, 20], [1e3, 700, 100, 100, 70], [8e3, 1e4, 500, 500, 500], [3e5, 5e5, 5e3, 5e3, 4e5], [16e6, 20e6, 2e6, 9e5, 1e6], [2e8, 1.6e8, 2e7, 9e6, 2.5e6], [1.5e9, 1.2e9, 1.5e8, 6.8e7, 1e7], [1e10, 8e9, 1e9, 4.54e8, 2e7], [2.2e10, 1.5e10, 2e9, 1e9, 3e7], [1e11, 2.5e11, 1e10, 8e9, 4e7]]
    .map((g, i) => [['Oak logs', 211], ['Copper ore', 212], ['Goldfish', 214], ['Fly', 215], ['Spore caps', 213]].map(([n, k], j) => ({ label: n + ' sample', cur: num(o[k]), goal: g[j] * (doot ? 1 : disc[i + 1]) }))),
  'Samples print every hour, forever. They fund refinery, stamps, bubbles and vials at once.', 'Full skilling loadout per sample: gear, Royal Sampler prayer, skilling cards, star signs, god links, golden foods, then re-sample.');

  add('saltlick', 'Salt Lick', 3, [3, 4, 5, 6, 7, 8, 9], [['+4 Obol', 8], ['3D printer', 20], ['talent books', 10], ['Tower D', 10], ['Multikill', 10], ['Class EXP', 100], ['Liquid', 100], ['Total Damage', 250], ['Refinery Speed', 100], ['Cooking Mastery', 100]]
    .map(([n, g]) => { const i = C.saltLicks.findIndex((x) => x.name.includes(n)); return rung([C.saltLicks[i].name.replace(/[{%]/g, '').slice(0, 46), num(s.SaltLick?.[i]), g]); }), 'Cheap permanent bonuses.', 'Deposit salts from the refinery.');

  const wk = worldKills(s, C), low = wk.map((w) => Math.min(...w.map((m) => skull(m.kills))));
  const dnR = [[1, 1, 1], [2, 2, 2], [3, 3, 3, 1], [4, 4, 4, 2], [5, 5, 5, 3], [7, 5, 5, 4], [10, 7, 5, 5, 1], [10, 10, 7, 5, 2], [10, 10, 10, 5, 3], [10, 10, 10, 7, 4], [10, 10, 10, 10, 5], [10, 10, 10, 10, 7], [10, 10, 10, 10, 10], [10, 10, 10, 10, 10], [10, 10, 10, 10, 10], [20, 10, 10, 10, 10], [20, 20, 10, 10, 10, 1], [20, 20, 20, 10, 10, 2], [20, 20, 20, 20, 10, 3], [20, 20, 20, 20, 20, 4], [20, 20, 20, 20, 20, 10], [20, 20, 20, 20, 20, 20]];
  add('deathnote', 'Death Note', 3, [5, 5, 6, 10, 17, 21, 22], dnR.map((r) => r.map((g, w) => ({ label: `W${w + 1} lowest skull (${{ 1: 'normal', 5: 'platinum', 7: 'lava', 10: 'lava+ 100M', 20: 'eclipse 1B' }[g] || 'rank ' + g})`, cur: low[w], goal: g }))),
    'Multikill per world is a direct multiplier on drops, coins, EXP and masterclass currency.', 'Park idle characters one night each on the lowest mobs. 100M per mob first, 1B later.');

  const at = (o2) => Object.entries(o2).map(([n, g]) => ({ label: n, cur: A.atom(C.atoms.find((x) => x.name.startsWith(n)).name), goal: g }));
  add('atoms', 'Atom Collider', 3, [0, 3, 5, 6, 8, 10, 13], [at({ Hydrogen: 5, Helium: 1 }), at({ Lithium: 1 }), at({ Boron: 1, Helium: 2 }), at({ Helium: 3 }), at({ Nitrogen: 1, Oxygen: 1 }), at({ Hydrogen: 18, Helium: 4 }), at({ Fluoride: 3, Helium: 5 }), at({ Fluoride: 7, Helium: 6 }), at({ Fluoride: 11, Helium: 7 }), at({ Fluoride: 15 }), at({ Helium: 8, Fluoride: 20 }), at({ Helium: 9 }), at({ Boron: 30, Hydrogen: 30, Neon: 30, Fluoride: 30 })],
    'Cheaper stamps, stronger star talents, cheaper bubbles.', 'Daily particle clicks plus Boron. Helium is the big one.');

  const pr = (n) => num(s.PrayOwned?.[C.prayers.findIndex((p) => p.name === n)]);
  add('prayers', 'Prayers', 3, [4, 5, 6, 7, 7, 7, 7], [{ 'The Royal Sampler': 1 }, { 'Skilled Dimwit': 20 }, { 'Balance of Pain': 11 }, { 'Skilled Dimwit': 35, 'Balance of Pain': 20 }, { 'Midas Minded': 20 }, { 'Skilled Dimwit': 50, 'Midas Minded': 50, 'Balance of Pain': 30 }, { 'Shiny Snitch': 50, 'Zerg Rushogen': 20, Jawbreaker: 50, 'Ruck Sack': 50 }].map((d) => Object.entries(d).map(([n, g]) => ({ label: n, cur: pr(n), goal: g }))), 'Upside for the right activity.', 'Worship souls.');

  const clouds = C.clouds.map((c, i) => ({ ...c, i, done: num(s.WeeklyBoss?.['d_' + i]) === -1, cur: num(s.WeeklyBoss?.['d_' + i]) }));
  const cloudsDone = clouds.filter((c) => c.done).length;
  add('equinox', 'Equinox dreams', 3, [10, 12, 15, 18, 21, 25, 31], Array.from({ length: 31 }, (_, i) => rung(['Dream challenges done', cloudsDone, i + 1])),
    'Every dream raises an upgrade cap or unlocks the next Equinox upgrade.', 'Only the first five open clouds count, so a stuck cloud blocks everything behind it.');

  // ---- W4
  const cap = shinyCap(s), pas = {};
  C.pets.forEach((w, wi) => w.forEach((p, pi) => { const k2 = p.passive.replace(/[+{%]/g, '').trim(); pas[k2] = (pas[k2] || 0) + shinyLevel(s.Breeding?.[22 + wi]?.[pi], cap); }));
  const sh = (o2) => Object.entries(o2).map(([n, g]) => ({ label: `Shiny levels: ${n}`, cur: pas[n] ?? 0, goal: g }));
  const arena = num(o[89]);
  add('breeding', 'Breeding (shinies)', 4, [3, 4, 5, 6, 8, 9, 11], [
    rung(['Arena wave', arena, 3]), rung(['Arena wave', arena, 15]), rung(['Arena wave', arena, 50]), rung(['Arena wave', arena, 100]), rung(['Arena wave', arena, 125]),
    sh({ 'Faster Shiny Mob Lv Up Rate': 24, 'Bonuses from All Meals': 10, 'Infinite Star Signs': 25, 'Base Efficiency for All Skills': 20 }),
    sh({ 'Base Critters per Trap': 10, 'Drop Rate': 15, 'Faster Refinery Speed': 15, 'Lower Minimum Travel Time for Sailing': 5 }),
    sh({ 'Multikill Per Tier': 20, 'Higher Artifact Find Chance': 15, 'Faster Shiny Mob Lv Up Rate': 28, 'Infinite Star Signs': 37, 'Summoning EXP gain': 10 }),
    sh({ 'Bonuses from All Meals': 26, 'Base Efficiency for All Skills': 48 }), sh({ 'Drop Rate': 36, 'Base Critters per Trap': 22 }), sh({ 'Summoning EXP gain': 22, 'Faster Refinery Speed': 33, 'Multikill Per Tier': 44 }),
  ], 'Shinies are passive and permanent: meals, drop rate, multikill, refinery.', 'Fenceyard slots on the next passive, all on one world at a time.');

  add('rift', 'Rift', 4, [4, 6, 8, 9, 10, 11, 11], [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55].map((g) => rung(['Rift level', num(s.Rift?.[0]), g])), '', '');
  const mealsUnlocked = list(s.Meals?.[0]).filter((m) => num(m) > 0).length, mealLv = sum(s.Meals?.[0]);
  add('cooking', 'Cooking meals', 4, [4, 5, 6, 7, 8, 9, 11], [[10, 100], [20, 300], [30, 500], [40, 1000], [49, 1500], [56, 2000], [60, 3000], [63, 4200], [67, 5400], [70, 6000], [74, 6700]].map(([a, c]) => rung(['Meals unlocked', mealsUnlocked, a], ['Total meal levels', mealLv, c])),
    'Meals are cheap once the Fluoride atom and No Meal Left Behind are running.', 'Ladle new recipes with the newest spices to unlock the missing meals.');

  // ---- W5
  const div = Array.from({ length: s.charCount }, (_, i) => num(s[`Lv0_${i}`]?.[14]));
  add('divinity', 'Divinity', 5, [7, 8, 9, 10, 11, 12, 12], [...Array.from({ length: 10 }, (_, i) => rung(['Gods unlocked', Math.min(10, num(s.Divinity?.[25])), i + 1])), rung(['Best divinity level', maxOf(div), 50]), rung(['Lowest divinity level', Math.min(...div), 40])], '', '');
  const ar = (names, g) => names.map((n) => ({ label: `${n} artifact`, cur: A.art(n), goal: g }));
  const base = ['Moai Head', 'Maneki Kat', 'Ruble Cuble', 'Genie Lamp', 'Emerald Relic', 'Fun Hippoete', 'Arrowhead', 'Ashen Urn', 'Triagulon', 'Frost Relic', 'Causticolumn', 'Jade Rock', 'Gummy Orb', 'Weatherbook', 'Trilobite Rock', 'Opera Mask', 'The True Lantern'];
  add('sailing', 'Sailing artifacts', 5, [1, 2, 3, 5, 7, 8, 9], [ar(base, 1), ar(['Fauxory Tusk', '10 AD Tablet', 'Fury Relic'], 3), ar(['Crystal Steak', 'Socrates', 'Amberite', 'Gold Relic', 'Chilled Yarn'], 3), ar(base, 2), ar(base, 3), ar(['Fauxory Tusk', 'Fury Relic', 'Gold Relic', 'Amberite'], 4), ar(['The Onyx Lantern', 'The Winz Lantern'], 4), ar([...base, 'Socrates', 'Crystal Steak'], 4), ar(['Deathskull', 'Obsidian', 'Pointagon', 'Ender Pearl', 'Fang of the Gods', 'Nomenclature', 'Me First Dollar', 'Bloodclot'], 4)],
    'Artifacts are account-wide and several read other systems.', `Sail the newest islands (${num(s.Research?.[0]?.[106]) >= 1 ? "The Maw, World's End" : "World's End"}) with your best artifact-find captains.`);

  // ---- W6
  const crops = Object.keys(s.FarmCrop || {}).length, farmLv = maxOf(Array.from({ length: s.charCount }, (_, c) => s[`Lv0_${c}`]?.[16]));
  const mk = (o2) => Object.entries(o2).map(([n, g]) => ({ label: `Market: ${n}`, cur: A.market(n), goal: g }));
  const lr = list(s.FarmRank?.[2]);
  add('farming', 'Farming', 6, [0, 0, 1, 2, 3, 4, 9], [
    [...rung(['Crops discovered', crops, 19]), ...mk({ 'Land Plots': 4, 'Stronger Vines': 6 })],
    [...rung(['Crops discovered', crops, 61], ['Best farming level', farmLv, 50]), ...mk({ 'Land Plots': 7, 'Product Doubler': 12 })],
    [...rung(['Crops discovered', crops, 116], ['Best farming level', farmLv, 120]), ...mk({ 'Land Plots': 11, 'Stronger Vines': 56, 'Nutritious Soil': 54, 'Biology Boost': 45, 'Product Doubler': 28, 'More Beenz': 28, 'Rank Boost': 19, 'Evolution Gmo': 30, 'Speed Gmo': 25, 'Og Fertilizer': 10 })],
    [...rung(['Crops discovered', crops, 123]), ...mk({ 'Land Plots': 12, 'Stronger Vines': 62, 'Nutritious Soil': 60, 'Biology Boost': 56, 'Product Doubler': 35, 'More Beenz': 37, 'Rank Boost': 24, 'Evolution Gmo': 40, 'Og Fertilizer': 20, 'Super Gmo': 10, 'Value Gmo': 1 })],
    rung(['Crops discovered', crops, 126]), [...rung(['Crops discovered', crops, 127]), ...mk({ 'Land Plots': 16, 'Product Doubler': 50, 'Evolution Gmo': 65 })], [...rung(['Crops discovered', crops, 127]), ...mk({ 'Evolution Gmo': 88, 'Speed Gmo': 50, 'Super Gmo': 30 })], rung(['Crops discovered', crops, 160]), rung(['Crops discovered', crops, 180]),
  ], 'Crop count feeds Crop Scientist (EXP, damage, cash, all stat) and the new-world multipliers.', 'Stack 1,000 of each crop for Evolution and Speed GMO, then push evolution with overgrowth.');
  const bs = list(s.Ninja?.[104]);
  const gf = (c, t) => C.goldFoods.slice(0, 17).map((raw, i) => ({ raw, i })).filter((x) => c.includes(x.raw)).map((x) => ({ label: C.itemNames[x.raw] || x.raw, cur: num(bs[x.i]), goal: t }));
  const tier1 = ['PeanutG', 'FoodG1', 'FoodG3', 'FoodG4', 'FoodG5', 'FoodG6', 'FoodG7', 'FoodG8', 'FoodG9', 'FoodG10', 'FoodG11', 'FoodG12', 'FoodG2'];
  add('beanstalk', 'Golden food beanstalk', 6, [0, 0, 0, 1, 2, 3, 4], [gf(tier1, 1), gf([...tier1, 'FoodG13'], 1), gf(tier1, 2), gf([...tier1, 'FoodG13'], 2)],
    'Golden foods on the beanstalk work for every character with no food slot.', 'Deposit 10,000 of each golden food, then 100,000. A third deposit of 1,000,000 opens later.');

  // ---- master classes
  const gT = sum(s.Grimoire), gr = (o2) => Object.entries(o2).map(([n, g]) => ({ label: n, cur: A.grim(n), goal: g }));
  add('grimoire', 'Grimoire (Death Bringer)', 8, [0, 2, 4, 6, 8, 9, 10], [
    [...rung(['Total levels', gT, 100]), ...gr({ 'Ribbon Shelf': 1 })], [...rung(['Total levels', gT, 380]), ...gr({ 'Ribbon Winning': 15, 'Pure Opals': 5, 'Sacrifice of Harvest': 20 })], [...rung(['Total levels', gT, 900]), ...gr({ 'Ribbon Winning': 20, 'Pure Opals': 10, 'Sacrifice of Harvest': 40, 'Grey Tome Book': 5 })],
    [...rung(['Total levels', gT, 1900]), ...gr({ 'Ribbon Winning': 30, 'Pure Opals': 15, 'Sacrifice of Harvest': 70, 'Grey Tome Book': 30, 'Supreme Head Chef Status': 10 })],
    [...rung(['Total levels', gT, 3150]), ...gr({ 'Ribbon Winning': 35, 'Pure Opals': 20, 'Sacrifice of Harvest': 120, 'Grey Tome Book': 50, 'Supreme Head Chef Status': 20, 'Villager Extraciricular': 30, 'Talents for Me, not for Thee': 10 })],
    [...rung(['Total levels', gT, 4100]), ...gr({ 'Ribbon Winning': 50, 'Pure Opals': 25, 'Sacrifice of Harvest': 150, 'Grey Tome Book': 70, 'Villager Extraciricular': 40, 'Talents for Me, not for Thee': 40, 'Writhing Grimoire': 10 })],
    [...rung(['Total levels', gT, 4600]), ...gr({ 'Sacrifice of Harvest': 210, 'Grey Tome Book': 90, 'Talents for Me, not for Thee': 60, 'Writhing Grimoire': 18, 'Skull of Major Talent': 30 })],
    [...rung(['Total levels', gT, 5850]), ...gr({ 'Sacrifice of Harvest': 250, 'Skull of Major Droprate': 50, 'Ok fine, Talents for Thee too': 40 })],
    [...rung(['Total levels', gT, 7500]), ...gr({ 'Skull of Major Droprate': 100, 'Death of the Atom Price': 70 })], [...rung(['Total levels', gT, 11000]), ...gr({ 'Skull of Major Droprate': 270, 'Death of the Atom Price': 120 })],
  ], 'Ribbons, opals, talents and drop rate. Keeps paying across the whole account.', 'Active Wraith farming on the highest mob you one-shot; spend bones on the listed nodes first.');
  const tT = sum(s.Arcane), te = (o2) => Object.entries(o2).map(([n, g]) => ({ label: n, cur: A.tess(n), goal: g }));
  add('tesseract', 'Tesseract (Arcane Cultist)', 8, [0, 2, 4, 6, 8, 9, 10], [
    rung(['Total levels', tT, 130]), [...rung(['Total levels', tT, 415]), ...te({ 'Parallel Statues': 10 })], [...rung(['Total levels', tT, 1250]), ...te({ 'Parallel Statues': 20, 'Ethereal Opals': 10, 'Parallel Golden Food': 10 })],
    [...rung(['Total levels', tT, 1650]), ...te({ 'Parallel Statues': 25, 'Ethereal Opals': 20, 'Parallel Golden Food': 20, 'My Talents, and Mine Alone': 30, 'Villager Indoctrination': 20 })],
    [...rung(['Total levels', tT, 2750]), ...te({ 'Parallel Statues': 40, 'Ethereal Opals': 25, 'Parallel Golden Food': 40, 'My Talents, and Mine Alone': 60, 'Villager Indoctrination': 60, 'Fractal Tesseract': 10 })],
    [...rung(['Total levels', tT, 4000]), ...te({ 'My Talents, and Mine Alone': 100, 'Villager Indoctrination': 100, 'Fractal Tesseract': 21, 'Astrology Cultism': 3, 'Pinnacle of Prisma': 3 })],
    [...rung(['Total levels', tT, 4900]), ...te({ 'Fractal Tesseract': 26, 'Gambit Grandmaster': 20, 'Vicar of the Emperor': 8 })], [...rung(['Total levels', tT, 5700]), ...te({ 'Fractal Tesseract': 32, 'Drop Rate Crossfire': 20 })], [...rung(['Total levels', tT, 6500]), ...te({ 'Drop Rate Crossfire': 50 })], [...rung(['Total levels', tT, 7600]), ...te({ 'Drop Rate Crossfire': 80, 'Universe Talent': 5 })],
  ], 'Parallel Golden Food, Ethereal Opals, Prisma bubbles and an account drop-rate node.', 'Give the Arcane Cultist active time on the best tachyon map; take Parallel Golden Food and Parallel Statues first.');
  const cp = (o2) => Object.entries(o2).map(([n, g]) => ({ label: n, cur: A.comp(n), goal: g }));
  const abom = sum(s.Compass?.[1]), med = list(s.Compass?.[3]).length;
  add('compass', 'Compass (Wind Walker)', 8, [0, 2, 4, 6, 8, 9, 10], [
    cp({ Pathfinder: 1, Worldfinder: 1 }), [...cp({ 'Elemental Path': 4, 'Fighter Path': 2, 'Survival Path': 3, 'Medallion Collection': 1 }), ...rung(['Abominations slain', abom, 6], ['Medallions', med, 10])],
    [...cp({ 'Elemental Path': 7, 'Fighter Path': 6, 'Survival Path': 8, 'Nomadic Path': 4, 'Exalted Stamps': 1 }), ...rung(['Abominations slain', abom, 13], ['Medallions', med, 24])],
    [...cp({ 'Elemental Path': 15, 'Fighter Path': 13, 'Survival Path': 13, 'Nomadic Path': 8, 'Exalted Stamps': 3, 'Medallion Magnate': 2 }), ...rung(['Abominations slain', abom, 19], ['Medallions', med, 39])],
    [...cp({ 'Elemental Path': 20, 'Fighter Path': 22, 'Survival Path': 18, 'Nomadic Path': 20, 'Exalted Stamps': 6, 'Moon of Damage': 120, 'Opa Opa Opa!': 8 }), ...rung(['Abominations slain', abom, 25], ['Medallions', med, 50])],
    [...cp({ 'Elemental Path': 24, 'Fighter Path': 31, 'Survival Path': 26, 'Nomadic Path': 38, 'Exalted Stamps': 8, 'Moon of Damage': 220, 'Atomic Potential': 12 }), ...rung(['Abominations slain', abom, 28], ['Medallions', med, 57])],
    [...cp({ 'Exalted Stamps': 10, 'Opa Opa Opa!': 25, 'Atomic Potential': 20, 'Moon of Damage': 300 }), ...rung(['Abominations slain', abom, 30], ['Medallions', med, 64])],
    [...cp({ 'Exalted Stamps': 13, 'Talented Masters': 150 }), ...rung(['Abominations slain', abom, 32], ['Medallions', med, 84])], [...cp({ 'Exalted Stamps': 15 }), ...rung(['Abominations slain', abom, 35], ['Medallions', med, 104])], [...cp({ 'Exalted Stamps': 16 }), ...rung(['Medallions', med, 121])],
  ], 'Exalted stamps (a 100% bonus on a stamp each), opals, atom discounts, damage moon.', 'Kill the next abomination on the list, and sweep new maps in Tempest form for medallions.');

  // a system the account has not reached is not "behind": it is simply not open yet
  const cls = new Set(Array.from({ length: s.charCount }, (_, c) => C.classes[num(s[`CharacterClass_${c}`])]));
  const has = (v) => Array.isArray(v) ? v.length > 0 : v && typeof v === 'object' ? Object.keys(v).length > 0 : num(v) > 0;
  const OPEN = {
    breeding: () => has(s.Breeding), rift: () => has(s.Rift), cooking: () => has(s.Meals) || has(s.Cooking), divinity: () => has(s.Divinity),
    sailing: () => has(s.Sailing) || has(s.Boats), farming: () => has(s.FarmCrop) || has(s.FarmPlot), beanstalk: () => has(s.Ninja?.[104]) || has(s.Ninja),
    grimoire: () => cls.has('Death Bringer'), tesseract: () => cls.has('Arcane Cultist'), compass: () => cls.has('Wind Walker'),
    equinox: () => num(s.Dream?.[2]) > 0 || Object.entries(s.WeeklyBoss || {}).some(([k, v]) => k.startsWith('d_') && num(v) === -1), atoms: () => has(s.Atoms), sampling: () => has(s.Print), saltlick: () => has(s.SaltLick),
    deathnote: () => true, prayers: () => has(s.PrayOwned), sigils: () => has(s.CauldronP2W?.[4]), armorsets: () => num(o?.[380]) > 0 || has(o?.[379]),
  };
  for (const l of out) { try { l.open = OPEN[l.id] ? !!OPEN[l.id]() : true; } catch { l.open = true; } }
  return out;
}
