// World 7 and Research playbooks. Every step is a function of the save; only game constants are literal.
// Save layout follows the parsers of IdleOn Toolbox and IdleOn AutoReview (see THIRD-PARTY.md).

// ---- game constants
// Shop rows: name, max level, price growth per level, price factor (0 counts as 1).
const SUSHI = [['Sushi Slot', 50, 3.5, 0], ['Fuel Capacity I', 9999, 1.08, 0], ['Fuel Capacity II', 9999, 1.1, 0], ['Fuel Capacity III', 9999, 1.12, 0], ['Fuel Capacity IV', 9999, 1.13, 0], ['Fuel Capacity V', 9999, 1.15, 0], ['Superior Sushi Skillz', 45, 3.8, 0.2], ['Quality Freshness', 25, 6.5, 0], ['Fastburn Fuel I', 9999, 1.1, 0], ['Fastburn Fuel II', 9999, 1.12, 0], ['Fastburn Fuel III', 9999, 1.14, 0], ['Fastburn Fuel IV', 9999, 1.16, 0], ['Fastburn Fuel V', 9999, 1.17, 0], ['Seared Knowledge', 1, 1.1, 1.5], ['Hot Slot', 20, 20, 0], ['Cold Slot', 8, 150, 0], ['Milktoast Slot', 12, 70, 0], ['Salt Shaker', 1, 1.1, 2], ['Pepper Shaker', 1, 1.1, 3], ['Saffron Shaker', 1, 1.1, 4], ["Shake N' Bake", 10, 100, 0], ['Bottomless Shakers', 20, 12, 0], ['Sasaphrax Saffron', 23, 11, 0], ['Charcoal Fireplace', 15, 40, 0], ['Copper Firelighter', 1, 1.1, 3], ['Potassium Firelighter', 1, 1.1, 5], ['Lithium Firelighter', 1, 1.1, 4], ['Barium Firelighter', 1, 1.1, 2], ['Overtuned Fuel', 1, 1.1, 0], ['Heat of the East Wind', 1, 1.1, 0], ['Customer Surcharge I', 9999, 1.14, 0], ['Customer Surcharge II', 9999, 1.16, 0], ['Customer Surcharge III', 9999, 1.17, 0], ['Customer Surcharge IV', 9999, 1.19, 0], ['Customer Surcharge V', 9999, 1.2, 0], ['Quickpay Fee', 120, 2, 0], ['Wholesale Pricing', 9999, 1.15, 0], ['2nd Degree Searing', 9999, 1.35, 0], ['3rd Degree Searing', 9999, 1.15, 0], ['Combo Meter', 1, 1.1, 0], ['No Tax on Tips', 9999, 1.2, 0], ['Hourly Wage Meter', 9999, 1.08, 0], ['Movement Mittens', 1, 1.1, 0.3], ['Sushi Tier Vision', 9999, 1.2, 0], ['Sushi Service Bonuses', 1, 1.1, 0]];
const SUSHI_ORDER = [41, 8, 44, 1, 30, 9, 0, 6, 2, 43, 17, 31, 39, 14, 42, 13, 23, 35, 10, 3, 20, 32, 7, 18, 16, 27, 29, 11, 36, 21, 4, 37, 24, 19, 15, 12, 22, 33, 28, 26, 5, 25, 40, 38, 34];
const JELLY = [['Amoeba Cell', 1, 1, 0], ['Plasmid Cell', 1, 1, 2], ['Ribosome Cell', 1, 1, 3], ['Organelle Cell', 1, 1, 1.3], ['Immunoid Cell', 1, 1, 5], ['Virus Cell', 1, 1, 20], ['Mitochondria Cell', 1, 1, 30], ['Gigacyst Cell', 1, 1, 50], ['Another Unlock', 25, 11.5, 7], ['Slot Unlocking', 1, 1, 0], ['Cell Biology', 9999, 1.21, 0], ['Cell Evolution', 9999, 1.65, 0], ['DPS Biometrics', 1, 1, 1.5], ['Proximity Stimulus', 5, 2000, 0], ['Cells of Three', 1, 1, 0], ['Viral Injection', 4, 10000, 0], ['Feverizer', 6, 250, 0.04], ['Cell Mutilation', 20, 40, 0.2], ['Cell Destruction I', 9999, 1.15, 0], ['Cell Destruction II', 9999, 1.22, 0], ['Cell Destruction III', 9999, 1.51, 0], ['Cell Desolation I', 9999, 1.35, 0], ['Cell Desolation II', 9999, 2.1, 0], ['Bloodcell Coagulation', 9999, 1.1, 0], ['Bloodletting I', 9999, 1.15, 0], ['Bloodletting II', 9999, 1.32, 0], ['Blood Tribunal I', 9999, 1.4, 0], ['Blood Tribunal II', 9999, 1.85, 0], ['Immuno Weakening', 1, 1, 0], ['Stronkroid', 150, 1.3, 0], ['Cell Adaptation I', 9999, 1.12, 0], ['Cell Adaptation II', 9999, 1.18, 0], ['Cell Metabolism', 10, 65, 0], ['Cell Dialysis', 25, 5.5, 0], ['Lower Cholesterol', 9999, 1.45, 0], ['Revival Shots', 5, 1500, 0], ['Critical Status', 1, 1, 0], null, ['Daily Transfusion', 20, 2.5, 0.15], ['Operational Bonuses', 1, 1.1, 0]];
// Display order; the game's unbuyable joke row (37) comes after these.
const JELLY_ORDER = [0, 23, 39, 1, 18, 9, 8, 24, 2, 12, 19, 38, 10, 33, 3, 17, 28, 36, 16, 25, 4, 14, 20, 29, 31, 5, 15, 32, 21, 27, 6, 13, 30, 34, 7, 35, 22, 26, 11];
const JELLY_HP = [100, 200, 400, 1000, 2000, 4000, 6000, 10000, 15000, 30000, 50000, 100000];
const MINE = [['Base Damage I', 9999, 1.1], ['Numbahs', 17, 6], ['Grid Expansion', 16, 7.5], ['Bettah Numbahs', 9999, 1.15], ['Mega Damage I', 9999, 1.12], ['Miney Farmey I', 9999, 1.1], ['Extra Lives', 7, 250], ['Base Damage II', 9999, 1.1], ['Golden Tiles', 16, 8], ['Big Hit Combos', 9999, 1.3], ['Boom Blocker', 2, 1e9], ['Final Round Fury', 9999, 1.3], ['Multiplier Madness', 10, 35], ["Moar Moar Multi's", 9999, 1.15], ['Triple Crown Hunter', 250, 1.16], ['Crown Craze', 100, 1.4], ['Legal Cheating Button', 20, 6], ['Awesome Additives', 10, 35], ['Always Adding', 9999, 1.15], ['Clutch Overtime Block', 1, 1e5], ['Classic Flags', 8, 500], ['Mega Damage II', 9999, 1.1], ['Miney Farmey II', 9999, 1.15], ['Jackpot Time', 9999, 1.14], ['Record Breaking Jackpots', 6, 1000], ['Base Damage III', 9999, 1.1], ["El' Cheapo Upgrado", 9999, 1.15], ['Mega Damage III', 9999, 1.12], ['Miney Damagey Synergy', 9999, 1.25]];
const OPPONENTS = [20, 3, 19, 16, 21, 17, 1, 12, 14, 26, 8, 2, 13, 9, 28, 5, 15, 10, 7, 24, 0, 6, 18, 4, 22, 11, 23, 25, 27, 29, 30, 31];
const OPP_NAMES = 'Brainhead Basshead Goldhead Gemhead Baldhead Screamhead Raspberryhead Blindhead Clownhead Ironhead Grosshead Stouthead Kelphead Maizehead Snouthead Ballhead Sashimihead Saturnhead Leopahead Yarnhead Bronzehead Bleckhead Royalhead Chillhead Detahead Summerhead Threadhead Tentahead Purrhead Humungohead Mr_Minehead Boghead'.split(' ').map((n) => n.replace('_', ' '));
// Observations: name, Research LV to study, map.
const OBS = [['Bored Tree', 1, 14], ['Shopping Oyseter', 3, 300], ['Bridge Plank', 5, 51], ['Carrot Patch', 6, 24], ['Salty Seawebs', 8, 301], ['Dogbone Tombstone', 10, 27], ['Ominous Signage', 11, 19], ['Canyon Pointerino', 13, 59], ['Corange Coral', 15, 302], ['Oasis Erosion', 17, 73], ['Barnacle Brothers', 20, 304], ['Green Shallowrock', 22, 303], ['Broken Spacerocks', 24, 154], ['Meenie Cactus', 27, 69], ['Coraltree Branch', 30, 305], ['Useless Anchor', 31, 61], ['Oboe Coral Trio', 34, 308], ['Spadespire', 37, 70], ['Seaswept Ruins', 40, 307], ['Tetrino Stones', 42, 65], ['Stalagtite', 45, 118], ['OG Secret Rock', 48, 64], ['Happy Piggy', 50, 157], ['Treeception', 52, 18], ['Keymaster', 55, 12], ['Space Drip', 57, 159], ['Coralcave Coral', 60, 311], ['Unblinking Eye', 63, 163], ['Monster Decoy', 66, 315], ['Standard Stump', 70, 16], ['Big Ol Reef', 72, 309], ['Oasis Palm', 74, 53], ['Stalagmite', 76, 110], ['Rope Lamp', 78, 62], ['Unremarkable Rock', 80, 312], ['Standard Mine', 82, 316], ['Ancient Chainrope', 84, 11], ['Birchtree Bitty', 87, 17], ['Unreachable Grate', 90, 15], ['Genuine Deadwood', 92, 26], ['Rifty Crystals', 94, 166], ['Pirate Flag', 97, 316], ['Happy Tree', 100, 1]];
const MILESTONES = { 10: 'a Magnifier', 20: 'a shape', 30: 'a shape', 40: 'two lenses per observation', 50: 'a shape', 60: 'an extra grid point every 10 levels', 70: 'three lenses per observation', 80: 'a shape', 90: 'shape rotation', 100: 'a Magnifier', 110: 'a shape', 120: 'four lenses per observation', 130: 'a Magnifier', 140: 'a Magnifier' };
const GRID_ORDER = [[70, 4], [72, 4], [52, 3], [91, 2], [92, 1], [93, 3], [94, 4], [90, 4], [110, 2]];
const POW_SHOP = [[0, 'Learning the POW', 0.07, 1.5, 0, 0], [1, 'Discovering the POW', 10, 1.11, 0, 1], [2, 'Depthing the POW', 600, 1.13, 0, 2], [3, 'Hauling the POW', 15000, 1.12, 0, 3]];
const AMBER_SHOP = [[7, 'Amber on the Rocks', 0.034, 1.08, 2, 0], [8, 'Amber on the Brain', 1, 1.11, 2, 1], [9, 'Amber from the Depths', 1000, 1.15, 2, 2], [10, "Amber from 'Em All", 150000, 1.14, 2, 3]];
const CAVES = [['Scoundrel Pommsie', 'Pebblecove', '50', 7, 'the Omnipotent artifact tier in Sailing'], ['Esquire Numbo', 'Sedimeadow', '15K', 11, 'the second Superbit page'], ['Sentinelbot 447', 'Rustbelt', '200K', 20, '6-star cards'], ['Greg', 'Blushpit', '200M', 30, 'the Exotic Market'], ['Blind Gallopera', 'Chucklemire', '200B', 40, 'Teal Summoning'], ['Esquire Skuumbus', 'Lunarheim', '80Q', 50, '+30 max meal LV'], ['Mister Jazzie', 'Bizarrio', '20QQ', 70, 'Ethereal sigils'], ['Bah Dazzul', 'Glitter End', '13QQQ', 100, 'a new Research shape']];
// Glimbo trades: vault upgrade, item, price growth, 1 if Glimbo BOGO Offer applies.
const GLIMBO = [[2, 'Coral3', 1.06, 1], [3, 'Pearl6', 1.005, 1], [13, 'Refinery3', 1.2, 0], [21, 'Refinery4', 1.1, 1], [32, 'w7B1b', 1.4, 0], [43, 'Critter7A', 1.06, 0], [45, 'Refinery5', 1.1, 1], [50, 'Coral4', 1.06, 1], [54, 'Refinery6', 1.1, 1], [56, 'Critter9A', 1.05, 1], [57, 'Timecandy5', 1.01, 0], [58, 'Refinery7', 1.1, 1], [61, 'Refinery8', 1.3, 0], [63, 'Soul8', 1.35, 1], [65, 'Quest110', 1.35, 1], [68, 'w7B11b', 1.25, 1], [71, 'Critter10A', 1.07, 1], [75, 'Ladle', 1.25, 1], [81, 'Critter11', 1.2, 1], [85, 'Spelunking4', 1.25, 1], [87, 'SilverPen', 1.5, 1], [89, 'Refinery9', 1.5, 0]];
// Menagerie missions: name, claim increment, first requirement, progress (null = the save does not show it plainly).
const MISSIONS = [
  ['account LV', 2000, 4000, (x) => x.tome(5)?.q], ['Sneaking Mastery', 1, 1, (x) => x.num(x.o[232])], ['total Spelunking depths', 500, 500, (x) => x.sum(sp(x, 1)) + x.sum(sp(x, 47))],
  ['crops discovered', 25, 200, (x) => Object.keys(x.s.FarmCrop || {}).length], ['Endless Summoning wins', 50, 50, (x) => x.num(x.o[319])], ['total best Worship waves', 200, 500, (x) => x.sum(x.s.TotemInfo?.[0])],
  ['God Rank', 5, 5, (x) => Math.round(x.num(x.s.Divinity?.[25]) - 10)], ['Turkey meal LV', 10, 100, (x) => x.num(x.s.Meals?.[0]?.[0])], ['Clamworks worker class', 1, 3, (x) => x.num(x.o[464])],
  ['Minehead opponents beaten', 3, 9, (x) => x.num(res(x, 7)[4])], ['sushi types', 5, 40, sushiTypes], ['Jelly obstructions removed', 4, 14, clears], ['opals earned', 50, 400, null],
  ['Glimbo trades', 200, 1000, (x) => x.sum(res(x, 12))], ['Button presses', 25, 150, (x) => x.num(x.o[594])], ['Farming stickers', 10, 80, (x) => x.sum(res(x, 9))], ['Tome score', 5000, 35000, tomeTotal],
  ['Rat King crowns', 5, 60, (x) => res(x, 11).length], ['artifact findings', 15, 210, (x) => x.list(x.s.Sailing?.[3]).reduce((t, v) => t + Math.max(0, x.num(v)), 0)], ['Slab items', 50, 1700, (x) => x.list(x.s.Cards1).length],
  ['Copper sample digits', 2, 10, null], ['greenstacks', 30, 250, (x) => x.list(x.s.GreenStacks).length], ['Emperor Showdown', 25, 100, (x) => x.num(x.o[369])], ['cavern layers', 20, 60, (x) => [1, 3, 5, 7].reduce((t, i) => t + x.num(x.s.Holes?.[11]?.[i]), 0)],
];
const BOOSTS = ['+1 Menagerie mission', 'Lumi per rank', '+1 Black Star', 'Research EXP', 'Cooking Speed', 'Shrine max LV', '+1 Organic Label', 'Summoning cost', '+1 Minehead doubler', 'Sailing Treasure', '+1 Sushi doubler', 'Forge Speed', '+1 Jelly doubler', 'Shiny Critter value', 'Summoning Essence', 'Slow Roast Wiz', "Orion's first upgrade", 'Atom max LV', "Poppy's first upgrade", 'Land Rank EXP', "Bubba's first upgrade", 'Cooking Mastery EXP', 'Spelunking POW', 'Class EXP', 'Drop Rate'];
const UNLOCKS = ['Verisimilitude Artifacts', 'Spelunking shortcuts', 'Singularity Mode (Coral Kid)', 'Pink Jellyfish', 'Musselini upgrades', 'Blue Jellyfish', 'Omega Arcade Balls', 'Red Jellyfish', 'Crucible Mode', 'Pillar Coral +3 max LV', 'Silver Jellyfish', '+10 max Shiny LV', 'Yellow Jellyfish', 'Nightmariners', '2 Legend Talents', 'Keep Stim on delves', 'new Atom', 'Elegant Flair', 'Wizard trait doubler', 'Legend Talent max LV', '+10 max Cooking LV', 'T11 Tiny Cogs', 'multi Stickers', 'Green Jellyfish', 'new Magnifier'];
const BUTTON_ORDER = [42, 89, 15, 63, 28, 91, 3, 76, 54, 11, 68, 24, 95, 37, 80, 1, 59, 22, 73, 14, 66, 9, 83, 31, 47, 70, 5, 98, 26, 61, 18, 85, 34, 72, 0, 56, 13, 92, 40, 77, 21, 64, 8, 99, 30, 52, 17, 69, 2, 88, 45, 12, 79, 33, 94, 6, 57, 25, 81, 39, 67, 4, 90, 53, 19, 74, 29, 87, 10, 62, 36, 96, 23, 58, 41, 78, 16, 65, 32, 84, 27, 7, 71, 44, 93, 20, 60, 35, 82, 48, 97, 38, 75, 50, 86, 43, 55, 49, 46, 51];
const L = 'linear', S = 'step', E = 'exponent';
const best = (k) => (x) => x.maxOf(x.chars.map((c) => c.lv(k)));
const opt = (i) => (x) => x.num(x.o[i]);
const statue = (i) => (x) => x.maxOf(x.chars.map((c) => x.s[`StatueLevels_${c.i}`]?.[i]?.[0]));
const bubble = (k) => (x) => x.num(x.s.CauldronInfo?.[k]?.[0]);
// Button demands: text, base, growth kind, growth, progress where the save shows it plainly.
const BUTTON = [['{ STR', 1000, E, 1.045], ['{ AGI', 1000, E, 1.045], ['{ WIS', 1000, E, 1.045], ['{ LUK', 400, E, 1.04], ['{ first-type Bones (Grimoire)', 5000, E, 1.18, opt(330)], ['{ second-type Dust (Compass)', 3000, E, 1.16, opt(358)], ['{ third-type Tachyons (Tesseract)', 1500, E, 1.14, opt(390)], ['{ fourth-type Tachyons (Tesseract)', 1000, E, 1.12, opt(391)],
  ['Dragon Statue LV {', 100, L, 1.5, statue(29)], ['Mining Statue LV {', 100, L, 1.5, statue(2)], ['Lumberbob Statue LV {', 100, L, 1.5, statue(6)], ['Oceanman Statue LV {', 100, L, 1.5, statue(8)], ['Ol Reliable Statue LV {', 100, L, 1.5, statue(9)], ['Box Statue LV {', 100, L, 1.5, statue(15)], ['Twosoul Statue LV {', 100, L, 1.5, statue(16)],
  ['{x Class EXP', 100, E, 1.15], ['{x Drop Rate', 25, E, 1.031], ['Crystallin Stamp LV {', 25, L, 1.6, (x) => x.num(x.s.StampLv?.[2]?.[2])], ['Roid Ragin bubble LV {', 200, E, 1.035, bubble(0)], ['Swift Steppin bubble LV {', 200, E, 1.035, bubble(1)], ['Stable Jenius bubble LV {', 200, E, 1.035, bubble(2)], ['Construction Build Rate {/hr', 5e7, E, 1.13], ['Copper sample {/hr', 1e5, E, 1.15], ['{ Orion Feathers', 1e9, E, 1.5, opt(253)], ['{ total Worship waves', 500, L, 3.5, (x) => x.sum(x.s.TotemInfo?.[0])], ['a pet with { power in storage slot 1', 25000, E, 1.023], ['Desert Oasis foraging speed {', 1e5, E, 1.047], ['Tier { ribbon on Yumi Peachring', 5, S, 20], ['Sausy Sausage meal LV {', 25, S, 2.5, (x) => x.num(x.s.Meals?.[0]?.[56])], ['Tome score {', 5000, E, 1.011, tomeTotal],
  ['Laboratory LV {', 100, L, 3, best(12)], ['Sneaking LV {', 200, L, 4.3, best(17)], ['Spelunking LV {', 25, L, 1.3, best(19)], ['Mining LV {', 75, S, 2, best(1)], ['Choppin LV {', 75, S, 2, best(3)], ['Divinity LV {', 100, L, 2.5, best(14)], ['{ Divinity PTS', 1e6, E, 1.1, (x) => x.num(x.s.Divinity?.[24])], ['{ gold bars in Sailing', 1e6, E, 1.13], ['Artifact Find Chance {x', 1000, E, 1.037], ['{ Gaming Bits', 1e9, E, 3, (x) => x.num(x.s.Gaming?.[0])], ['{ plants evolved in Gaming', 1000, E, 1.042], ['Palette Multi {x', 10, E, 1.021], ['{ Slab items', 500, L, 6, (x) => x.list(x.s.Cards1).length], ['{ White Essence', 1e9, E, 1.3], ['{ Summoning career wins', 50, L, 2], ['a Crop Transfer worth { beans', 10000, E, 1.06], ['{ Jade', 1e6, E, 2.5], ['{% Golden Food Bonus', 500, L, 100], ['{ crops found', 70, L, 1, (x) => Object.keys(x.s.FarmCrop || {}).length], ['{ max crystal damage', 100, E, 1.09], ['{ Spelunking POW', 1e9, E, 1.22], ['Chucklemire depth {', 40, S, 2, (x) => x.num(sp(x, 1)[4])], ['{ Coins', 1e9, E, 1.55], ['Emperor Showdown {', 25, S, 2, (x) => x.num(x.o[369]) + 1], ['{ Sushi Bucks', 1e6, E, 1.34, (x) => x.num(su(x, 4)[3])], ['{ Poppy Fish', 1e9, E, 1.28, opt(267)], ['{ Bubba Meat Slices', 1e6, E, 1.15, (x) => x.num(x.s.Bubba?.[0]?.[0])]];
// Portals from Balloon Bay to the Button: map, which of its portals, characters the game's table lists there.
const BUTTON_ROAD = [[305, 0, 2], [315, 0, 0], [316, 0, 0], [317, 1, 6], [318, 0, 0], [319, 0, 0], [320, 0, 5]];
const ZENITH = [['True Zen', 1, 1.14, 250], ['Kruk Bubbles', 2, 6, 5], ['Lamp Boost', 5, 1.09, 200], ['Double Cluster', 8, 1.17, 100], ['Bubble Boost', 15, 1.5, 25], ['Super Dupers', 50, 1.7, 25], ['Most Grandiose', 250, 1.25, 50], ['Giga Symbols', 1000, 1.15, 100], ['Woozle Wuzzle', 5000, 1.125, 30], ['Classy Gogo', 10000, 1.115, 100], ['Kingdomercial', 25000, 1.41, 100], ['Lumilicious', 1e7, 1.25, 50]];
const ZENITH_ORDER = [3, 0, 2, 5, 4, 6, 1, 7, 8, 9, 10, 11];
const REEF = [['Grind Time reef', 15, 10, 1.25], ['Shell reef', 13, 5000, 2.7], ['Tome Epilogue reef', 10, 15, 1.75], ['Ninja Knowledge reef', 12, 10, 1.65], ['Gallery reef', 10, 40, 1.6]];
const ARMORY_SHELVES = [30, 46, 58, 31, 9, 41, 70, 37, 78, 35, 27, 71, 20, 60, 32, 19, 79, 2, 61, 57, 23, 0, 47, 10, 80, 28, 21, 68, 73, 24, 50, 56, 38, 81, 42, 43, 3, 62, 18, 11, 52, 36, 29, 72, 22, 76, 44, 69, 48, 74, 25, 17, 33, 39, 4, 63, 12, 75, 26, 77, 53, 49, 40, 1, 51, 82, 59, 45, 55];
const JELLY_PTS = [[3, 5], [15, 4], [32, 3], [43, 3], [48, 3], [52, 3]]; // per world: obstruction, outpost PTS
const ROYAL_FIRST = [25, 50, 100, 250];
const ROYAL = ['total damage', 'drop rate', 'extra kills', 'Class EXP'];
const FEVER = [[130, 'Yellow', [2, 13, 3, 18, 5]], [131, 'Red', [9, 23, 33, 1, 16]], [132, 'Brown', [20, 31, 19, 27, 8]], [152, 'Green', [34, 30, 29, 6, 26]]];
// Outpost maps per world: kingdom maps that are not towns, shops or minigames.
const OUTPOST_MAPS = [22, 16, 15, 14, 13, 14, 23];
// Bubba upgrades: id, name, price factor, price growth.
const BUBBA = { 3: ['Bubba Boon', 1, 10], 4: ['Bargain', 1, 1.12], 8: ['Megaflesh', 1.6, 125], 18: ['Cost Saver', 1, 1.23], 26: ['Perma Sale', 1, 1.3] };
const FEVER_MENAGERIE = [35, 33, 36, 0, 20, 31, 15, 32, 6];

// ---- save lookups
function sp(x, i) { return x.list(x.s.Spelunk?.[i]); }
function res(x, i) { return x.list(x.s.Research?.[i]); }
function su(x, i) { return x.list(x.s.Sushi?.[i]); }
function men(x, i) { return x.list(x.s.Menagerie?.[i]); }
function rg(x, i) { return x.list(x.s.RoyalG?.[i]); }
function clears(x) { return x.num(res(x, 7)[9]); }
function sushiTypes(x) {
  const l = su(x, 5);
  let n = 0;
  while (n < l.length && x.num(l[n], -1) >= 0) n++;
  return n;
}
function tomeTotal(x) {
  let t = 0;
  for (let i = 0; x.tome(i); i++) t += x.num(x.tome(i).points);
  return t;
}
const grid = (x, i) => x.num(res(x, 0)[i]);
const gridMax = (x, i) => x.num(x.C.grid?.[i]?.max);
// A square can be bought when it has a level, sits in the free middle, or touches a square with a level.
const gridReach = (x, i) => grid(x, i) > 0 || (i % 20 >= 9 && i % 20 <= 10 && i >= 100 && i <= 140) || grid(x, i - 20) > 0 || grid(x, i + 20) > 0 || (i % 20 > 0 && grid(x, i - 1) > 0) || (i % 20 < 19 && grid(x, i + 1) > 0);
// The first rows, in order, that one budget pays for together.
function basket(rows, budget, max) {
  const out = [];
  for (const row of rows) if (out.length < max && row.cost <= budget) { out.push(row); budget -= row.cost; }
  return out.map((row) => row.name).join(', ');
}
const resLv = (x) => x.maxOf(x.chars.map((c) => c.lv(20)));
const spelunkOpen = (x) => sp(x, 0).some((v) => x.num(v) > 0);
const menRank = (x) => x.num(men(x, 0)[2]);
const armoryTotal = (x) => x.sum(rg(x, 2));
const tomeLeft = (x, i) => { const r = x.tome(i); return !!r && !r.locked && r.left > 0; };
const map = (x, m) => String(x.C.mapNames?.[m] || 'the next map').replace(/_/g, ' ');
const f = (x, v) => x.fmt(v);
const plural = (n, word, many = word + 's') => `${n} ${n === 1 ? word : many}`;
const nextLv = (lv, step) => step * (Math.floor(lv / step) + 1);
// Joins items until the text would pass the length limit.
function fit(head, items, tail = '.', max = 216) {
  let out = head, n = 0;
  for (const it of items) {
    const next = out + (n ? ', ' : '') + it;
    if (next.length + tail.length > max) break;
    out = next; n++;
  }
  return n || !items.length ? out + tail : head.trim().replace(/[:,]$/, '') + tail;
}

const sushiReq = (t) => Math.floor(1 + Math.min(2, t) + Math.min(4, t) + 3 * t - Math.max(0, t - 4) - Math.max(0, t - 8) + Math.floor(t / 6) + Math.floor(t / 17));
const jellyReq = (p) => 15 + 2 * p + Math.floor(p / 15) - Math.floor(p / 11);
const mineReq = (i) => 1 + 3 * i + Math.floor(i / 3) + Math.floor(i / 11);

// Highest possible price: the knowledge discount is left out, so anything listed as affordable really is.
function sushiShop(x) {
  const lv = su(x, 2), types = sushiTypes(x);
  const off = (types > 44 ? 0.5 : types > 26 ? 0.75 : 1) / (1 + x.num(lv[36]) / 100) / (clears(x) > 18 ? 1.25 : 1);
  return SUSHI_ORDER.map((id, p) => {
    const [name, max, exp, dn] = SUSHI[id], cur = x.num(lv[id]);
    const cost = (dn || 1) * (5 + p + Math.max(0, p - 1) ** 2) * (1.5 + Math.max(0, p - 3) / 16) ** Math.max(0, p - 4) * 1.3 ** Math.max(0, p - 20) * off * exp ** cur;
    return { id, name, max, cur, cost, req: sushiReq(p) };
  });
}
function jellyShop(x) {
  const lv = res(x, 17), off = 1 / (1 + x.num(lv[34]) / 100);
  return JELLY_ORDER.map((id, p) => {
    const [name, max, exp, dn] = JELLY[id], cur = x.num(lv[id]);
    const cost = p === 0 ? 0 : Math.max(0.1, dn || 1) * (1 + p / 7) * (6 + 5 * p + p * p) * (1.4 + Math.max(0, p - 3) / 30) ** Math.max(0, p - 4) * 1.3 ** Math.max(0, p - 20) * off * exp ** cur;
    return { id, name, max, cur, cost, req: jellyReq(p), open: p === 0 || x.num(lv[JELLY_ORDER[p - 1]]) >= 1 };
  });
}
// Later Minehead prices depend on a server value the save may lack: those have cost null.
function mineShop(x) {
  const lv = res(x, 8), types = sushiTypes(x), server = x.num(x.s.servervars?.A_MineCost);
  const off = (types > 16 ? 0.5 : types > 1 ? 0.7 : 1) / (1 + x.num(lv[26]) / 100);
  return MINE.map(([name, max, exp], i) => {
    const cur = x.num(lv[i]);
    const cost = i <= 9 || server >= 1 ? (5 + i + Math.max(0, i - 2) ** 1.3) * 2 ** Math.max(0, i - 4) * (i <= 9 ? 1 : server ** (i - 9)) * off * exp ** cur : null;
    return { id: i, name, max, cur, cost, req: mineReq(i) };
  });
}
const spelunkCost = (lv, [, , x1, x2, a, b]) => 0.25 * (10 + lv) * x1 * 9.5 ** a * 6.3 ** b * x2 ** lv + lv * lv + 5 * lv;
// Prices leave out the meal and Royal Guardian discounts, which can be large, so they only rank the upgrades.
function shopStep(x, rows, word) {
  if (!spelunkOpen(x)) return null;
  const lv = sp(x, 5), amber = x.num(sp(x, 4)[0]);
  const all = rows.filter((r) => x.num(lv[r[0]], -1) >= 0).map((r) => ({ name: r[1], lv: x.num(lv[r[0]]), cost: spelunkCost(x.num(lv[r[0]]), r) })).sort((a, b) => a.cost - b.cost);
  if (!all.length || amber <= 0) return null;
  return { do: `In the Spelunk Shop, put spare amber into ${word} upgrades, cheapest first: ${all[0].name}`, detail: fit(`You hold ${f(x, amber)} amber. Cheapest first: `, all.map((r) => `${r.name} LV ${r.lv}`), '. Keep their prices about level.') };
}
function boostCost(i, lv) {
  const exp = [8, 10, 12].includes(i) ? 35 : [17, 5, 2].includes(i) ? 22.8 : i === 6 ? 3.5 : [0, 1, 7].includes(i) ? 2.1 : 1.3;
  return 3 * lv + lv ** 1.5 + (5 + i ** 1.5) * Math.max(1.45, 2.25 + (i / 4) * -0.15) ** i * exp ** lv;
}
const unlockCost = (i) => (10 + i * i) * Math.max(1.6, 2.5 + (i / 4) * -0.15) ** i;
const shownUnlocks = (rank) => Math.min(UNLOCKS.length, Math.min(7, rank) + Math.floor(Math.max(0, rank - 7) / 2));
const shownBoosts = (rank) => Math.min(BOOSTS.length, Math.min(6, rank) + Math.floor(Math.max(0, rank - 6) / 2));
const shellReq = (r) => Math.min(15, 1 + Math.min(1, Math.floor(r / 3)) + Math.min(1, r) + Math.min(8, Math.floor(Math.max(0, r - 5) / 5)) + Math.min(1, Math.floor(r / 8)) + Math.min(2, Math.floor(r / 22)));
// Missions that are certainly visible: the other sources (Jade Emporium, a bundle) can only add more.
const shownMissions = (x) => 1 + x.num(men(x, 3)[0]) + grid(x, 164);
function missions(x) {
  const shown = shownMissions(x);
  return MISSIONS.map(([name, inc, base, get], i) => {
    const cur = get ? get(x) : NaN, claims = x.num(men(x, 1)[i]);
    if (!Number.isFinite(cur)) return null;
    const goal = base + inc * claims;
    return { i, name, cur, goal, claimable: cur >= goal ? Math.floor((cur - base) / inc) + 1 - claims : 0, gap: 1 - cur / goal, shown: i < shown };
  }).filter(Boolean);
}
// How far a character is on the portals to the Button: number opened, and the kills left on the next one.
function roads(x) {
  return x.chars.map((c) => {
    for (let n = 0; n < BUTTON_ROAD.length; n++) {
      const left = x.list(x.s[`KLA_${c.i}`]?.[BUTTON_ROAD[n][0]])[BUTTON_ROAD[n][1]];
      if (left === undefined || left === null) return null;
      if (x.num(left) > 0) return { c, n, left: x.num(left) };
    }
    return { c, n: BUTTON_ROAD.length, left: 0 };
  }).filter(Boolean).sort((a, b) => b.n - a.n || a.left - b.left);
}
const buttonReached = (x) => x.num(x.o[594]) > 0 || roads(x).some((r) => r.n === BUTTON_ROAD.length);
function demand(x, presses) {
  const [text, base, kind, g, prog] = BUTTON[BUTTON_ORDER[presses % 100] % BUTTON.length];
  const need = kind === L ? Math.ceil(base + presses * g) : kind === S ? Math.ceil(base + presses / g) : base * g ** presses;
  return { text: text.replace('{', f(x, need)), need, cur: prog ? x.num(prog(x)) : null };
}
const glimboOpen = (x) => grid(x, 149) >= 1;
// Prices are before the event shop and companion discounts, so the counts are a lower bound.
// the characters two overnight steps already claim, so no third step asks for them
const portalChar = (x) => { const r = roads(x)[0]; return r && r.n >= 1 && tomeLeft(x, 117) && !buttonReached(x) ? r.c.i : -1; };
const chapterChar = (x) => (x.num(sp(x, 8)[8]) > 0 ? -1 : x.chars.map((c) => ({ i: c.i, left: x.num(x.list(x.s[`KLA_${c.i}`]?.[307])[0], NaN) })).filter((r) => Number.isFinite(r.left) && r.i !== portalChar(x)).sort((a, b) => a.left - b.left)[0]?.i ?? -1);
function glimboRows(x) {
  const done = res(x, 12);
  return GLIMBO.map(([vault, raw, g, flag], i) => {
    const t = x.num(done[i]), own = x.own(raw).total * (/^Refinery\d/.test(raw) ? 0.1 : 1), cost = (k) => Math.floor(Math.max(1, (1 + 2.5 * k) * g ** k));
    let n = 0, spent = 0;
    while (n < 500 && own - spent >= cost(t + n)) { spent += cost(t + n); n++; }
    return { vault, raw, flag, name: x.item(raw), t, own, n, spent, next: cost(t) };
  });
}
function outposts(x) {
  const lv = rg(x, 2), rankOf = (exp) => { let r = 0; while (r < 1000 && exp >= (10 + 5 * r) * 1.3 ** r) r++; return r; };
  return x.list(x.s.RoyalMaps).map((m, i) => ({ m, i })).filter(({ m }) => Array.isArray(m) && m.length > 3).map(({ m, i }) => {
    const w = Math.min(7, Math.floor(i / 50)), rank = rankOf(x.num(m[3])), jelly = JELLY_PTS[w], trade = x.num(lv[71]);
    const pts = 2 + x.num(lv[9 + w]) + rank + (x.num(m[12]) >= 1 ? 10 : 0) + (jelly && clears(x) > jelly[0] ? jelly[1] : 0) + (trade >= 1 ? Math.floor(rank / (11 - trade)) : 0);
    return { w, map: i, free: Math.round(pts - 12 * x.num(m[0]) - 2 * x.num(m[1]) - x.num(m[2])), idle: x.num(m[8], -1) < 0 && x.num(m[9], -1) < 0 };
  });
}
const openWorlds = (x) => {
  const posts = outposts(x);
  return OUTPOST_MAPS.map((max, w) => ({ w, max, have: posts.filter((o) => o.w === w).length })).slice(0, 1 + [2, 3, 4, 5, 6, 7].filter((i) => x.num(rg(x, 2)[i]) >= 1).length);
};
// Armory shelves open by count: total levels reaching the next threshold opens the next shelf, whatever sits on it.
function nextShelves(x) {
  const total = armoryTotal(x), need = x.list(x.C.armory).map((a) => x.num(a.unlock)).sort((a, b) => a - b);
  const open = need.filter((v) => v <= total).length;
  return ARMORY_SHELVES.slice(open).map((id, k) => ({ id, name: x.C.armory?.[id]?.name, at: need[open + k] })).filter((r) => r.name);
}
function armoryBuyable(x, ids) {
  const shut = new Set(nextShelves(x).map((r) => r.id));
  return ids.filter((id) => ARMORY_SHELVES.includes(id) && !shut.has(id) && x.num(rg(x, 2)[id]) < x.num(x.C.armory?.[id]?.max));
}
const armoryName = (x, id) => `${x.C.armory?.[id]?.name} LV ${x.num(rg(x, 2)[id])}`;
const looseItems = (x, re) => [...new Set([...x.list(x.s.ChestOrder), ...x.chars.flatMap((c) => x.list(x.s[`InventoryOrder_${c.i}`]))].map(String).filter((n) => re.test(n)))];
function legendMax(x, i) {
  const fever = FEVER.find(([, , t]) => t.includes(i));
  return x.num(x.C.legend?.[i]?.max) + (fever ? Math.floor(grid(x, fever[0])) : 0) + (x.num(men(x, 2)[19]) >= 1 && FEVER_MENAGERIE.includes(i) ? 3 : 0);
}
// Bubba price before the event shop discount.
function bubbaPrice(x, i) {
  const b = x.s.Bubba, lv = (k) => x.num(b?.[1]?.[k]) + x.num(b?.[2]?.[k]), n = x.num(b?.[1]?.[i]), [, x1, x2] = BUBBA[i];
  const rizz = (x.num(b?.[0]?.[15]) === 2 ? 3 : 1) * x.num(b?.[3]?.[1]) * 2 * (1 + lv(13) / 100);
  return (((i + 1) ** 2 * n + (2.4 + i / 3.65) ** i * x2 ** n) * x1) / (x.num(res(x, 7)[4]) > 5 ? 2 : 1) / (1 + lv(4) / 100) / (1 + (2 * lv(18)) / 100) / (1 + (4 * lv(26)) / 100) / (1 + rizz / 100);
}
// Meat production that opens a Bubba upgrade.
const bubbaOpen = (x, i) => x.num(x.s.Bubba?.[0]?.[4]) >= 50 * (2.8 + i / 3.55) ** (i - Math.min(1, Math.floor(i / 4)));
const nearStack = (x, grade, min) => x.list(x.C.statues).map((st, i) => ({ i, name: st.name, own: x.own(`EquipmentStatues${i + 1}`).total }))
  .filter((r) => r.i > 0 && x.num(x.s.StuG?.[r.i]) === grade && r.own >= min).sort((a, b) => b.own - a.own);
function lenses(x) {
  const raw = res(x, 5), out = [];
  for (let i = 0; i + 3 < raw.length; i += 4) if (x.num(raw[i + 2], -1) >= 0) out.push({ o: x.num(raw[i + 2]), t: x.num(raw[i + 3]) });
  return out;
}
const openObs = (lv) => Math.min(OBS.length, 5 * Math.floor((lv + 10) / 10) - Math.floor(lv / 20) - Math.floor(lv / 30) - Math.floor(lv / 50));

// ---- playbooks
export default [
  {
    id: 'spelunking', name: 'Spelunking: chapters, POW and lore bosses', kind: 'system', leverage: 5, effort: 4,
    why: 'Each lore boss opens a whole feature elsewhere, and the POW and amber behind it move several Tome rows at once.',
    leverageReason: 'Chapter POW and amber bonuses are multipliers of their own, so early levels there beat more shop levels.',
    mistakes: ['Reading a Chapter Two stack below 10,000 pages: the POW bonus cannot level from it.', 'Starting boss runs with drained crews instead of full stamina.', 'Dumping all amber into one upgrade instead of keeping POW costs level.'],
    sources: ['https://gameslikefinder.com/article/idleon-spelunking-guide/', 'https://www.digitaltq.com/wiki/idleon/spelunking', 'ref/itb/parsers/world-7/spelunking.ts'],
    steps: [
      { id: 'chapter-two', when: 'overnight', minutes: 5, show(x) {
        if (!spelunkOpen(x) || !x.chars.some((c) => x.num(x.list(x.s[`KLA_${c.i}`]?.[303])[1], 1) <= 0)) return null;
        const pow = x.num(sp(x, 8)[6]), amber = x.num(sp(x, 8)[7]);
        if (pow >= 1000 && amber >= 1000) return null;
        return { do: 'AFK 2-4 characters at the Spelunking tunnel in Barnacle Curb and stockpile Chapter Two pages',
          detail: `Chapter Two POW LV ${pow} (needs a stack of 10,000+), amber LV ${amber} (200,000+). Both follow 1 + 4*L/(L+1000), so LV 1000 gives 3x. A stack that size only gives a chance.` };
      } },
      { id: 'page-reads', when: 'daily', minutes: 2, show(x) {
        const left = 5 - x.num(x.o[410]), lv = sp(x, 8), deep = x.chars.some((c) => x.num(x.list(x.s[`KLA_${c.i}`]?.[307])[0], 1) <= 0);
        if (!spelunkOpen(x) || left <= 0) return null;
        const zero = [['Chapter One total efficiency', 1, '2,000+'], ['Chapter Two EXP', 5, '2,500+'], ['Chapter Two POW', 6, '10,000+'], ['Chapter Two amber', 7, '200,000+'], ['Chapter Three stamina', 8, '100+']].filter((r) => !x.num(lv[r[1]]) && (r[1] < 8 || deep));
        return { do: `Use your daily page reads (at least ${left} left) by holding down on a page stack`,
          detail: zero.length ? fit('Still LV 0, with the stack it needs: ', zero.map((r) => `${r[0]} ${r[2]}`), '. A mastery raises 5 reads to 8.') : 'Read a stack above the threshold of the bonus you want. A Spelunking mastery raises 5 reads a day to 8.' };
      } },
      { id: 'pow-shop', when: 'daily', minutes: 5, show: (x) => shopStep(x, POW_SHOP, 'first-column POW') },
      { id: 'amber-shop', when: 'daily', minutes: 5, show: (x) => shopStep(x, AMBER_SHOP, 'third-column amber') },
      { id: 'low-levels', when: 'overnight', minutes: 3, show(x) {
        const l = x.chars.map((c) => ({ c, lv: Math.max(0, c.lv(19)) })).sort((a, b) => a.lv - b.lv), top = x.num(l.at(-1)?.lv), busy = [portalChar(x), chapterChar(x)], low = l.filter((r) => r.lv < 0.75 * top && !busy.includes(r.c.i)).slice(0, 3);
        if (!spelunkOpen(x) || !low.length) return null;
        return { do: 'Rotate your lowest Spelunkers into an AFK Spelunking tunnel', detail: fit('', low.map((r) => `${r.c.name} (${r.c.cls}) LV ${r.lv}`), `. Your best is LV ${top}. Each level gives +1 max stamina and feeds Learning the POW.`) };
      } },
      { id: 'merits', when: 'weekly', minutes: 2, show(x) {
        const pow = x.num(x.s.TaskZZ2?.[6]?.[0]), sta = x.num(x.s.TaskZZ2?.[6]?.[2]);
        if (!spelunkOpen(x) || (pow >= 15 && sta >= 5)) return null;
        return { do: `When you have W7 merit points, put them into Spelunking ${pow < 15 ? 'POW' : 'max Stamina'} at the Task Board`, detail: `Spelunking POW ${pow}/15 (+15% each, its own multiplier), max Stamina ${sta}/5 (+20 for every character each).` };
      } },
      { id: 'chapter-three', when: 'overnight', minutes: 3, show(x) {
        if (!spelunkOpen(x) || x.num(sp(x, 8)[8]) > 0) return null;
        const l = x.chars.map((c) => ({ c, left: x.num(x.list(x.s[`KLA_${c.i}`]?.[307])[0], NaN) })).filter((r) => Number.isFinite(r.left) && r.c.i !== portalChar(x)).sort((a, b) => a.left - b.left);
        if (!l.length || !l.some((r) => r.left < x.num(x.list(x.C.mapPortals?.[307])[0]))) return null;
        if (l[0].left <= 0) return { do: 'AFK a character at the Chapter Three tunnel in Middle of Nowhere', detail: `${l[0].c.name} can get there. Chapter Three gives up to +25 max stamina (100+ stacks) and +50% stamina regeneration (10,000+ stacks).` };
        return { do: `${x.num(x.s[`CurrentMap_${l[0].c.i}`]) === 307 ? 'Keep' : 'Put'} ${l[0].c.name} on Plastic Basin to finish the portal to Middle of Nowhere`, detail: `${f(x, l[0].left)} kills left there, the fewest of your characters. It leads to Chapter Three: up to +25 max stamina and +50% stamina regeneration.` };
      } },
      { id: 'next-boss', when: 'active', minutes: 20, show(x) {
        const k = CAVES.findIndex((_, i) => !(x.num(sp(x, 0)[i]) > 0));
        if (!spelunkOpen(x) || k < 0) return null;
        const [boss, cave, pow, depth, reward] = CAVES[k];
        return { do: `Aim for ${boss} in ${cave}: attempt it at about ${pow} POW with full stamina`, detail: `Best ${cave} depth is ${x.num(sp(x, 1)[k])}; the boss waits around depth ${depth}. Reward: ${reward}. Bring your POW elixirs on that run.` };
      } },
    ],
  },
  {
    id: 'research', name: 'Research grid and leveling', kind: 'system', leverage: 5, effort: 4,
    why: 'Research LV gates Minehead, Sushi and Jelly upgrades and supplies the grid points.',
    leverageReason: 'Every few levels open upgrades in three other systems at once, and each tenth level adds extra points.',
    mistakes: ['Buying Palettable Crowns or Better Button expecting an unlock: they only boost what you already earn.', 'Scattering points before the Research EXP squares are full.'],
    sources: ['https://gameslikefinder.com/article/idleon-research-guide/', 'ref/itb/parsers/world-7/research.ts'],
    steps: [
      { id: 'next-levels', when: 'daily', minutes: 2, show(x) {
        const lv = resLv(x), to = nextLv(lv, 10);
        if (lv < 1) return null;
        const rows = [['Minehead', mineShop(x)], ['Sushi', sushiShop(x)], ['Jelly', jellyShop(x)]].flatMap(([sys, shop]) => shop.filter((r) => !r.cur && r.req > lv && r.req <= to + 1).map((r) => [r.req, `${r.name} (${sys})`]));
        if (MILESTONES[to]) rows.push([to, MILESTONES[to]]);
        rows.sort((a, b) => a[0] - b[0]);
        return { do: `Push Research from LV ${lv} towards LV ${to}`, detail: fit('', rows.length ? rows.map((r) => `LV ${r[0]}: ${r[1]}`) : ['Every tenth level adds extra grid points']) };
      } },
      { id: 'observations', when: 'daily', minutes: 5, show(x) {
        const lv = resLv(x), found = res(x, 2), miss = OBS.slice(0, openObs(lv)).map((o, i) => ({ o, i })).filter((r) => x.num(found[r.i]) < 1);
        const rolls = x.num(res(x, 7)[2]);
        if (lv < 1 || !x.num(found[0]) || !miss.length || rolls < 1) return null;
        return { do: `Roll for the ${plural(miss.length, 'observation')} you can still find in Research`, detail: fit(`${plural(rolls, 'roll')} left in the save. Missing: `, miss.map((r) => `#${r.i + 1} ${r.o[0]} at ${map(x, r.o[2])} (study at LV ${r.o[1]})`)) };
      } },
      { id: 'skip-hunting', when: 'weekly', minutes: 1, show(x) {
        const lv = resLv(x), found = res(x, 2), open = openObs(lv), next = OBS.slice(open, open + 4);
        if (lv < 10 || !next.length || OBS.slice(0, open).some((_, i) => x.num(found[i]) < 1)) return null;
        return { do: `Skip observation rolls until Research LV ${nextLv(lv, 10)}: all ${open} available ones are found`, detail: fit('Next ones: ', next.map((o, k) => `#${open + k + 1} ${o[0]} at ${map(x, o[2])} (study at LV ${o[1]})`)) };
      } },
      { id: 'grid-order', when: 'weekly', minutes: 3, show(x) {
        const next = GRID_ORDER.map(([i, goal]) => ({ i, name: x.C.grid?.[i]?.name, cur: grid(x, i), goal: Math.min(goal, gridMax(x, i)) }))
          .filter((r) => r.cur < r.goal && gridReach(x, r.i));
        if (resLv(x) < 1 || !next.length) return null;
        return { do: `Put free Research grid points into ${next[0].name}`, detail: fit('Order: ', next.map((r) => `${r.name} ${r.cur}/${r.goal}`), '. Research EXP squares first, then your current bottleneck.') };
      } },
      { id: 'magnifiers', when: 'once', minutes: 10, show(x) {
        const lv = resLv(x), l = lenses(x), glass = l.filter((g) => g.t === 0);
        if (lv < 10 || !glass.length) return null;
        const cap = 1 + (lv >= 40) + (lv >= 70) + (lv >= 120), low = Math.min(...glass.map((g) => g.o));
        const free = OBS.map((o, i) => ({ o, i })).filter((r) => r.i > low && x.num(res(x, 2)[r.i]) >= 1 && r.o[1] <= lv && l.filter((g) => g.o === r.i).length < cap);
        // Observations close together can differ by insight and Kaleidoscopes, so only a clear gap counts.
        const up = free.at(-1);
        if (!up || up.i - low < 2) return null;
        return { do: `Move a Magnifying Glass from observation #${low + 1} to #${up.i + 1} ${up.o[0]}`, detail: `#${low + 1} is your lowest studied one and #${up.i + 1} has room (${plural(cap, 'lens', 'lenses')} per observation at your level). Higher observations give far more EXP.` };
      } },
      { id: 'kaleidoscopes', when: 'once', minutes: 5, show(x) {
        const l = lenses(x), lone = l.filter((k) => k.t === 2 && !l.some((g) => g.t !== 2 && ((g.o === k.o + 1 && k.o % 8 !== 7) || (g.o === k.o - 1 && k.o % 8 !== 0) || Math.abs(g.o - k.o) === 8)));
        if (!lone.length || !l.some((g) => g.t !== 2)) return null;
        return { do: `Move the Kaleidoscope on observation #${lone[0].o + 1} beside a Magnifying Glass`, detail: 'A Kaleidoscope only boosts observations directly left, right, above or below it, and this one has no lens next to it.' };
      } },
      { id: 'shapes', when: 'weekly', minutes: 5, show: (x) => (resLv(x) < 20 ? null : { do: 'In Adjust Shapes, check that shapes cover your leveled Research EXP squares without overlapping', detail: `Each square is boosted by one shape only. ${resLv(x) >= 90 ? 'You can rotate shapes.' : `Rotation opens at Research LV 90 (now ${resLv(x)}).`}` }) },
    ],
  },
  {
    id: 'tome:117', name: 'The Button', kind: 'tome', leverage: 3, effort: 5,
    why: 'Presses permanently raise Research EXP, Minehead currency, Sushi bucks, artifact odds, Spelunking, cooking speed, crop evolution and Class EXP.',
    leverageReason: 'Strong bonuses, but the Button stands at Trench Precipice behind a long portal chain.',
    mistakes: ['Spending grid points on Better Button or Insta Skips before the Button is reachable.', 'Pressing a skill demand on a low-skill character.'],
    sources: ['ref/itb/parsers/world-7/button.ts', 'https://www.digitaltq.com/wiki/idleon/the-button'],
    steps: [
      { id: 'portals', when: 'overnight', minutes: 3, show(x) {
        const r = roads(x)[0];
        if (!r || r.n < 1 || !tomeLeft(x, 117) || buttonReached(x)) return null;
        const [m, , multi] = BUTTON_ROAD[r.n];
        return { do: `${x.num(x.s[`CurrentMap_${r.c.i}`]) === m ? 'Keep' : 'Put'} ${r.c.name} on ${map(x, m)} and work through its portal`, detail: `${f(x, r.left)} kills left there, then ${plural(BUTTON_ROAD.length - r.n - 1, 'more portal')} to Trench Precipice.${multi ? ` The game lists ${multi} characters for this map, so check the portal tooltip.` : ''}` };
      } },
      { id: 'followers', when: 'overnight', minutes: 5, show(x) {
        const l = roads(x), back = l.filter((r) => r.n >= 1 && r.n < l[0].n), group = back.filter((r) => r.n === back[0].n);
        if (!group.length || !tomeLeft(x, 117) || buttonReached(x)) return null;
        return { do: `Move your other strong killers to ${map(x, BUTTON_ROAD[back[0].n][0])} and open its portal`, detail: fit('Kills left there: ', group.slice(0, 5).map((r) => `${r.c.name} ${f(x, r.left)}`), '. Later maps list several characters.') };
      } },
      { id: 'demand', when: 'weekly', minutes: 3, show(x) {
        if (!tomeLeft(x, 117) || !roads(x).some((r) => r.n >= 1)) return null;
        const p = x.num(x.o[594]), l = Array.from({ length: 5 }, (_, k) => demand(x, p + k)), short = l.find((d) => d.cur !== null && d.cur < d.need);
        if (buttonReached(x)) return { do: l[0].cur !== null && l[0].cur >= l[0].need ? `Press the Button at Trench Precipice: the save meets ${l[0].text}` : `At the Button, meet the next demand: ${l[0].text}`, detail: fit(`${l[0].cur === null ? '' : `You have ${f(x, l[0].cur)}. `}After that: `, l.slice(1).map((d) => d.text), '. Skill demands read the logged-in character. Trust the in-game text.') };
        if (!short) return null;
        return { do: `Prepare the first Button demands: work on ${short.text}`, detail: fit(`You have ${f(x, short.cur)}. In order: `, l.map((d) => d.text), '. Skill demands read the logged-in character.') };
      } },
    ],
  },
  {
    id: 'tome:110', name: 'Minehead (Depth Charge)', kind: 'tome', leverage: 3, effort: 3,
    why: 'Every opponent beaten is a permanent bonus elsewhere: Research AFK, Sushi bucks, Magnifiers and more.',
    leverageReason: 'Wins pay Tome points, a bonus for another system and Menagerie shell claims.',
    mistakes: ['Letting daily tries lapse.', 'Opening many tiles with no block or Golden Tiles left.'],
    sources: ['https://gameslikefinder.com/article/idleon-minehead-guide/', 'ref/itb/parsers/world-7/minehead.ts'],
    steps: [
      { id: 'tries', when: 'daily', minutes: 10, show(x) {
        const left = x.num(res(x, 7)[8]), t = x.num(res(x, 7)[4]), server = x.num(x.s.servervars?.A_MineHP);
        if (left <= 0 || !grid(x, 129) || !tomeLeft(x, 110)) return null;
        const hp = t > 9 && server < 1 ? null : (5 + 2 * t + t * t) * 1.8 ** t * 1.85 ** Math.floor(Math.max(0, t - 4) / 3) * 4 ** Math.floor(Math.max(0, t - 5) / 7) * Math.max(1, server) ** Math.max(0, t - 9);
        return { do: `Use your daily tries (${left} left) in Mr Minehead's Depth Charge`, detail: `Next is ${OPP_NAMES[OPPONENTS[t]] || 'a new opponent'}${hp ? ` with about ${f(x, hp)} HP` : ''}; your best hit ever is ${f(x, x.num(res(x, 7)[6]))}. ${t} beaten so far.` };
      } },
      { id: 'turn', when: 'active', minutes: 10, show(x) {
        const gold = x.num(res(x, 8)[8]), block = x.num(res(x, 8)[10]);
        if (x.num(res(x, 7)[8]) <= 0 || !grid(x, 129) || !tomeLeft(x, 110)) return null;
        return { do: block ? 'In Depth Charge, reveal tiles until a charge spends your block, then click Golden Tiles and attack' : gold ? 'In Depth Charge, click your Golden Tiles and attack' : 'In Depth Charge, reveal one tile and attack', detail: `Boom Blocker LV ${block}, Golden Tiles LV ${gold}. Golden Tiles are always safe. With neither left, the low-risk play is one tile and attack.` };
      } },
      { id: 'upgrades', when: 'daily', minutes: 2, show(x) {
        const have = x.num(res(x, 7)[5]), lv = resLv(x), open = mineShop(x).filter((r) => r.req <= lv && r.cur < r.max && r.cost !== null);
        const buy = open.filter((r) => r.cost <= have).sort((a, b) => ([5, 22, 28].includes(b.id) - [5, 22, 28].includes(a.id)) || a.cost - b.cost), gold = open.find((r) => r.id === 8 && r.cost > have);
        if (!grid(x, 129) || !buy.length) return null;
        return { do: `In Minehead upgrades, buy ${basket(buy, have, 2)}`, detail: fit(`You hold ${f(x, have)}. Affordable: `, buy.map((r) => `${r.name} LV ${r.cur} (${f(x, r.cost)})`), gold ? `. Next Golden Tiles: ${f(x, gold.cost)}.` : '.') };
      } },
      { id: 'grid', when: 'weekly', minutes: 1, show(x) {
        const a = grid(x, 147), b = grid(x, 148);
        const open = [[147, a, 'Depth Charge Rematch!'], [148, b, 'More of that Minehead Money Pls']].filter(([i, lv]) => lv < gridMax(x, i) && gridReach(x, i));
        if (!grid(x, 129) || !open.length || !tomeLeft(x, 110)) return null;
        return { do: open.length > 1 ? 'Put spare grid points into Depth Charge Rematch! if you use every try, else More of that Minehead Money Pls' : `Put spare Research grid points into ${open[0][2]}`, detail: `Depth Charge Rematch! ${a}/${gridMax(x, 147)}, More of that Minehead Money Pls ${b}/${gridMax(x, 148)}. Research EXP squares come first.` };
      } },
    ],
  },
  {
    id: 'tome:115', name: 'Glimbo trades', kind: 'tome', leverage: 3, effort: 1,
    why: "Each trade raises a Vault upgrade's max level, and Insider Trading Secrets pays drop rate per 100 trades.",
    leverageReason: 'It spends items that usually sit unused in storage and takes minutes.',
    mistakes: ['Draining salts your refinery needs.', "Pushing Silver Pens: that trade's base cost climbs 1.5x each time."],
    sources: ['ref/itb/parsers/world-7/minehead.ts', 'ref/arb/mysite/models/w7/glimbo.py'],
    steps: [
      { id: 'best', when: 'once', minutes: 10, show(x) {
        const r = glimboRows(x).sort((a, b) => b.n - a.n)[0];
        if (!glimboOpen(x) || r.n < 3) return null;
        return { do: `Trade ${r.name} at Glimbo first`, detail: `${plural(r.t, 'trade')} done, next cost ${f(x, r.next)}, you hold ${f(x, r.own)}. At least ${r.n} trades are payable for ${f(x, r.spent)}; stop early enough to keep what you need elsewhere.` };
      } },
      { id: 'rest', when: 'once', minutes: 10, show(x) {
        const l = glimboRows(x).sort((a, b) => b.n - a.n), all = l.reduce((t, r) => t + r.n, 0), rest = l.slice(l[0].n >= 3 ? 1 : 0).filter((r) => r.n > 0), done = x.sum(res(x, 12)), goal = nextLv(done, 100);
        if (!glimboOpen(x) || !rest.length) return null;
        return { do: 'Make the other payable trades at Glimbo', detail: fit(`${done} trades done, ${all} more payable in all${done + all >= goal && grid(x, 168) ? `, enough for the ${goal} drop-rate step` : ''}: `, rest.map((r) => `${r.name} x${r.n}`)) };
      } },
      { id: 'first-trades', when: 'weekly', minutes: 5, show(x) {
        const l = glimboRows(x).filter((r) => r.t === 0 && r.n === 0);
        if (!glimboOpen(x) || !l.length) return null;
        return { do: 'Bring one of each untouched trade item to Glimbo as you get it', detail: fit('The first trade of each costs a single item: ', l.map((r) => r.name)) };
      } },
      { id: 'vault', when: 'once', minutes: 5, show(x) {
        if (!glimboOpen(x)) return null;
        const lv = x.list(x.s.UpgVault), total = x.sum(lv), room = glimboRows(x).map((r) => {
          const v = x.C.vault?.[r.vault], base = x.num(v?.max);
          return { name: v?.name, cur: x.num(lv[r.vault]), base, cap: base + (r.flag ? 1 + grid(x, 169) : 1) * r.t, open: total >= x.num(v?.unlock) };
        }).filter((r) => r.name && r.open && r.cur >= r.base && r.cur < r.cap).sort((a, b) => (b.cap - b.cur) - (a.cap - a.cur));
        if (!room.length) return null;
        return { do: 'Buy the levels your Glimbo trades opened in the Upgrade Vault', detail: fit('Trades raise max levels only. Room: ', room.map((r) => `${r.name} ${r.cur}/${r.cap}`)) };
      } },
    ],
  },
  {
    id: 'tome:116', name: 'Sushi Station', kind: 'tome', leverage: 3, effort: 3,
    why: 'Every new sushi tier is a permanent account bonus plus 1.10x bucks.',
    leverageReason: 'New tiers feed Minehead, Research, Rat King and farming, and bucks compound on themselves.',
    mistakes: ['Cooking in the middle of a combo.', 'Emptying the bank right before new Research levels open upgrades.'],
    sources: ['https://www.digitaltq.com/wiki/idleon/sushi-station', 'ref/itb/parsers/world-7/sushiStation.ts'],
    steps: [
      { id: 'unlocks', when: 'once', minutes: 3, show(x) {
        const bucks = x.num(su(x, 4)[3]), lv = resLv(x), l = sushiShop(x).filter((r) => r.max === 1 && !r.cur && r.req <= lv && r.cost <= bucks).sort((a, b) => a.cost - b.cost);
        if (!sushiTypes(x) || !l.length) return null;
        return { do: `Buy ${l[0].name} in the Sushi Station`, detail: fit(`You hold ${f(x, bucks)} bucks. Affordable one-time unlocks, at most: `, l.map((r) => `${r.name} ${f(x, r.cost)}`)) };
      } },
      { id: 'upgrades', when: 'daily', minutes: 5, show(x) {
        const bucks = x.num(su(x, 4)[3]), lv = resLv(x), shop = sushiShop(x);
        const keep = Math.min(bucks / 2, shop.filter((r) => !r.cur && r.req > lv && r.req <= lv + 5).reduce((t, r) => t + r.cost, 0));
        const l = shop.filter((r) => r.max > 1 && r.cur < r.max && r.req <= lv && r.cost <= bucks - keep).sort((a, b) => a.cost - b.cost);
        if (!sushiTypes(x) || !l.length) return null;
        return { do: `In the Sushi Station, buy ${basket(l, bucks - keep, 3)}`, detail: fit(`${f(x, bucks)} bucks held${keep ? `, keep ${f(x, keep)} for what opens by Research LV ${lv + 5}` : ''}. Prices, at most: `, l.map((r) => `${r.name} ${f(x, r.cost)}`)) };
      } },
      { id: 'new-tier', when: 'daily', minutes: 10, show(x) {
        const n = sushiTypes(x), salt = x.num(su(x, 2)[17]) >= 1, pepper = x.num(su(x, 2)[18]) >= 1;
        if (!n || !tomeLeft(x, 116)) return null;
        return { do: `In the Sushi Station, cook and merge towards sushi type ${n + 1}`, detail: `${n} types so far.${salt ? ' Use the Salt Shaker when fuel is at 0.' : ''}${pepper ? ' Use the Pepper Shaker on a board full of your top tier.' : ''}${salt || pepper ? ' Unused shaker uses carry over.' : ''}` };
      } },
      { id: 'layout', when: 'weekly', minutes: 5, show(x) {
        const up = su(x, 2);
        if (!x.num(up[42]) || !x.num(up[14]) || !x.num(up[23])) return null;
        return { do: 'With Movement Mittens, line Hot Slots up over fireplaces and leave your top tiers there before going AFK', detail: `You have ${plural(x.num(up[14]), 'Hot Slot')} and ${plural(x.num(up[23]), 'Fireplace')}. Charcoal fires pay fuel per sushi tier in their column${x.num(up[27]) ? '; Barium fires pay bucks' : ''}.` };
      } },
      { id: 'combo', when: 'active', minutes: 20, show(x) {
        const c = x.num(su(x, 4)[8]);
        if (!x.num(su(x, 2)[39]) || c >= 3000) return null;
        return { do: `Do one long Sushi combo to beat your best of ${f(x, c)}${c < 1500 ? ' and aim past 1,500' : ''}`, detail: 'Pre-stack pairs and keep merging; cooking ends the combo. Score adds the tier created. A second bucks bonus starts above 1,500.' };
      } },
    ],
  },
  {
    id: 'tome:121', name: 'Jelly Operator', kind: 'tome', leverage: 4, effort: 3,
    why: 'Clears pay permanent bonuses across the account: POW, Spelunk Shop discounts, Research EXP, outpost PTS.',
    leverageReason: 'Operations are short, daily and repeatable, and unspent bloodcells are lost growth.',
    mistakes: ['Leaving large piles of bloodcells unspent.', 'Unlocking slots in separate pockets where Organelles touch little.'],
    sources: ['https://www.digitaltq.com/wiki/idleon/jelly-operator-guide', 'ref/itb/parsers/world-7/jellyOperator.ts'],
    steps: [
      { id: 'operations', when: 'daily', minutes: 10, show(x) {
        const left = x.num(res(x, 7)[10]), n = clears(x);
        if (left <= 0 || !tomeLeft(x, 121)) return null;
        const hp = n < JELLY_HP.length ? JELLY_HP[n] : 1e5 * 1.65 ** (n - 11) * (1 + 0.9 * Math.floor((n - 11) / 12));
        return { do: `Run your daily Jelly operations (${left} left)`, detail: `${n} obstructions removed. The next one has about ${f(x, hp)} HP. Daily Operating Procedure is ${grid(x, 186)}/${gridMax(x, 186)} on the grid.` };
      } },
      { id: 'unlocks', when: 'once', minutes: 2, show(x) {
        const cells = x.num(res(x, 7)[11]), lv = resLv(x), l = jellyShop(x).filter((r) => r.max <= 6 && !r.cur && r.open && r.req <= lv && r.cost <= cells).sort((a, b) => a.cost - b.cost);
        if (!cells || !l.length) return null;
        return { do: `Buy ${l[0].name} in the Jelly Operator`, detail: fit(`You hold ${f(x, cells)} bloodcells. Open and affordable: `, l.map((r) => `${r.name} ${f(x, r.cost)}`)) };
      } },
      { id: 'spend', when: 'daily', minutes: 3, show(x) {
        const cells = x.num(res(x, 7)[11]), lv = resLv(x), shop = jellyShop(x);
        const keep = Math.min(cells / 2, shop.filter((r) => !r.cur && r.max <= 6 && r.req > lv && r.req <= lv + 4).reduce((t, r) => t + r.cost, 0));
        const l = shop.filter((r) => (r.cur >= 1 || (r.open && r.max > 6)) && r.cur < r.max && r.req <= lv && r.cost <= cells - keep).sort((a, b) => ((b.id === 38) - (a.id === 38)) || a.cost - b.cost);
        if (!cells || !l.length) return null;
        return { do: `In the Jelly Operator, buy ${basket(l, cells - keep, 3)}`, detail: fit(`${f(x, cells)} bloodcells held${keep ? `, keep ${f(x, keep)} for unlocks by Research LV ${lv + 4}` : ''}. Prices: `, l.map((r) => `${r.name} ${f(x, r.cost)}`)) };
      } },
      { id: 'slots', when: 'once', minutes: 5, show(x) {
        const lv = res(x, 17), used = res(x, 18).length, left = x.num(lv[8]) + x.num(lv[9]) + (clears(x) > 44 ? 1 : 0) - used;
        if (!x.num(lv[9]) || left <= 0) return null;
        return { do: `Use your unspent slot unlocks (at least ${left}) in the Jelly Operator`, detail: `${used} used so far. Open slots beside the ones you have so Organelles touch more cells.` };
      } },
      { id: 'layout', when: 'once', minutes: 10, show(x) {
        const lv = res(x, 17), placed = res(x, 14).map((v) => x.num(v, -1)), miss = [[3, 'an Organelle'], [2, 'a Ribosome']].filter(([id]) => x.num(lv[id]) && !placed.includes(id)).map((r) => r[1]);
        if (!placed.some((v) => v >= 0) || !miss.length) return null;
        return { do: `Place ${miss.join(' and ')} in the Jelly Operator`, detail: 'Organelles give about 1.5x attack speed to cells they touch, each other included. One Ribosome gives +50% damage to all cells.' };
      } },
      { id: 'grid', when: 'weekly', minutes: 1, show(x) {
        const a = grid(x, 185);
        if (!a || a >= gridMax(x, 185) || !tomeLeft(x, 121)) return null;
        return { do: 'After the Research EXP squares, finish Cellular Warfare on the Research grid', detail: `${a}/${gridMax(x, 185)}. It multiplies all cell damage, and obstruction HP grows about 1.65x per clear.` };
      } },
    ],
  },
  {
    id: 'menagerie', name: 'Luminous Menagerie rank and boosts', kind: 'system', leverage: 5, effort: 4,
    why: 'Lumi buys Research EXP multipliers and unlocks for other systems, and rank and boosts are two large Tome rows.',
    leverageReason: 'Missions pay shells for progress made elsewhere, so ranks often only wait to be claimed.',
    mistakes: ['Buying the Shrine max LV boost while your shrines are far below their cap.', 'Planning on the Pink or Blue Jellyfish before a character can reach the late W7 maps.'],
    sources: ['ref/itb/parsers/world-7/menagerie.ts', 'ref/arb/mysite/models/w7/menagerie/shells.py'],
    steps: [
      { id: 'claim', when: 'daily', minutes: 2, show(x) {
        const l = missions(x).filter((m) => m.claimable > 0 && m.shown);
        if (!menRank(x) || !l.length) return null;
        return { do: 'Claim finished missions in the Luminous Menagerie', detail: fit('Each claim is +1 shell: ', l.map((m) => `${m.name} ${f(x, m.cur)}/${f(x, m.goal)}${m.claimable > 1 ? ` (x${m.claimable})` : ''}`)) };
      } },
      { id: 'rank', when: 'daily', minutes: 1, show(x) {
        const r = menRank(x), shells = x.num(men(x, 0)[1]);
        if (!r || shells < shellReq(r)) return null;
        return { do: `Use your shells in the Menagerie to reach Rank ${r + 1}`, detail: `You hold ${shells} and need ${shellReq(r)}. Ranks reveal more unlocks and boosts.` };
      } },
      { id: 'nearest', when: 'weekly', minutes: 10, show(x) {
        const r = menRank(x), l = missions(x).filter((m) => m.shown && !m.claimable && m.cur > 0).sort((a, b) => a.gap - b.gap).slice(0, 5);
        if (!r || !l.length) return null;
        return { do: `Work on the nearest Menagerie mission: ${l[0].name}`, detail: fit(`Rank ${r + 1} needs ${shellReq(r)} shells, you hold ${x.num(men(x, 0)[1])}. Nearest: `, l.map((m) => `${m.name} ${f(x, m.cur)}/${f(x, m.goal)}`)) };
      } },
      { id: 'hidden', when: 'once', minutes: 2, show(x) {
        const a = grid(x, 164), m = missions(x).find((r) => !r.shown && r.claimable > 0 && r.i < shownMissions(x) + gridMax(x, 164) - a);
        if (!menRank(x) || !a || a >= gridMax(x, 164) || !m) return null;
        return { do: `If the ${m.name} mission is not visible, put grid points into Menagerie Missionary`, detail: `${a}/${gridMax(x, 164)} now. At least ${shownMissions(x)} missions show; this is number ${m.i + 1} and already done at ${f(x, m.cur)}/${f(x, m.goal)}. It also raises Lumi per hour.` };
      } },
      { id: 'unlock', when: 'once', minutes: 2, show(x) {
        const lumi = x.num(men(x, 0)[0]), l = UNLOCKS.slice(0, shownUnlocks(menRank(x))).map((name, i) => ({ i, name, cost: unlockCost(i) })).filter((u) => x.num(men(x, 2)[u.i]) < 1 && u.cost <= lumi);
        if (!l.length) return null;
        return { do: `Buy the Menagerie unlock: ${l[0].name}`, detail: fit(`You hold ${f(x, lumi)} Lumi. Affordable: `, l.map((u) => `${u.name} ${f(x, u.cost)}`)) };
      } },
      { id: 'boosts', when: 'daily', minutes: 2, show(x) {
        const r = menRank(x), lumi = x.num(men(x, 0)[0]), next = shownUnlocks(r + 1) > shownUnlocks(r) ? shownUnlocks(r) : -1, close = shellReq(r) - x.num(men(x, 0)[1]) - missions(x).filter((m) => m.shown).reduce((t, m) => t + m.claimable, 0) <= 1;
        // Right before a rank opens a new unlock, only the Lumi above its price is spare.
        const keep = next >= 0 && close && x.num(men(x, 2)[next]) < 1 ? unlockCost(next) : 0;
        const l = [3, 1, 0, 22, 23, 24, 4].filter((i) => i < shownBoosts(r)).map((i) => ({ i, lv: x.num(men(x, 3)[i]) })).map((b) => ({ ...b, cost: boostCost(b.i, b.lv) })).filter((b) => b.cost <= lumi - keep);
        if (!r || !l.length) return null;
        return { do: `Buy Menagerie boosts, ${BOOSTS[l[0].i]} first`, detail: fit(`${f(x, lumi)} Lumi held. ${keep ? `Rank ${r + 1} is close: keep ${f(x, keep)} for ${UNLOCKS[next]}. ` : ''}Affordable: `, l.map((b) => `${BOOSTS[b.i]} LV ${b.lv} (${f(x, b.cost)})`)) };
      } },
      { id: 'place', when: 'once', minutes: 3, show(x) {
        const b = men(x, 3), free = [['Minehead doubler', 8, 51], ['Sushi doubler', 10, 52], ['Jelly doubler', 12, 53], ['Organic Label', 6, 50]].map(([name, i, row]) => [x.num(b[i]) - sp(x, row).length, name]).concat([[x.num(b[2]) - x.sum(sp(x, 49)), 'Black Star']]).filter((r) => r[0] > 0);
        if (!menRank(x) || !free.length) return null;
        return { do: 'Place the Menagerie extras you own but have not used', detail: fit('Unplaced: ', free.map((r) => plural(...r)), '. Doublers go on Minehead, Sushi or Jelly upgrades, Black Stars on the Gaming Palette.') };
      } },
      { id: 'liquid-shop', when: 'weekly', minutes: 2, show(x) {
        const n = x.num(x.s.CauldronInfo?.[10]?.[16]);
        if (!menRank(x)) return null;
        return { do: 'Check the Luminous Shell price in the Alchemy Liquid Shop', detail: `${n ? `${n} bought so far.` : 'None bought yet.'} It is paid with Trench Seawater and its cost never resets, so only the first ones are cheap.` };
      } },
    ],
  },
  {
    id: 'zenith', name: 'Zenith Market and clusters', kind: 'system', leverage: 3, effort: 4,
    why: 'Clusters buy permanent multipliers: Lamp, Zenith statues, Super Talents and Kruk bubbles.',
    leverageReason: 'First levels cost only a few clusters, but each conversion eats a full 1,000,000 statue stack.',
    mistakes: ['Leaving farming on while saving a stack for another Zenith statue: it gets consumed.', 'Going deep on Kruk Bubbles: its price grows 6x per level.'],
    sources: ['https://gameslikefinder.com/article/idleon-statues-guide/', 'ref/itb/parsers/world-1/statues.ts'],
    steps: [
      { id: 'zenith-first', when: 'once', minutes: 5, show(x) {
        const l = nearStack(x, 2, 5e5);
        if (x.num(x.o[69]) < 3 || !l.length) return null;
        return { do: l[0].own >= 1e6 ? `Drop exactly 1,000,000 ${l[0].name} statues at the Statue Man for Zenith` : `Finish the 1,000,000 stack of ${l[0].name} statues for Zenith before farming clusters`, detail: fit('Onyx statues near a full stack: ', l.map((r) => `${r.name} ${f(x, r.own)}`), '. A Zenith grade and cluster farming use the same stack.') };
      } },
      { id: 'toggle', when: 'once', minutes: 2, show(x) {
        const zen = x.list(x.s.StuG).slice(0, x.list(x.C.statues).length).filter((v) => x.num(v) >= 3).length, l = nearStack(x, 3, 1e5);
        if (zen < 1 || x.num(x.o[487]) >= 1 || (x.num(x.o[69]) >= 3 && nearStack(x, 2, 5e5).length)) return null;
        return { do: 'Talk to the Zenelith and turn cluster farming ON', detail: `The save reads the toggle as off. ${plural(zen, 'statue')} at Zenith.${l.length ? ` Biggest spare Zenith stack: ${l[0].name} ${f(x, l[0].own)} of 1,000,000.` : ''}` };
      } },
      { id: 'farm', when: 'active', minutes: 60, show: (x) => (!x.list(x.s.StuG).some((v) => x.num(v) >= 3) ? null : { do: 'Farm statues with a Divine Knight-line crystal setup and keep them in the inventory', detail: 'Outside town, 1,000,000 of one statue converts to clusters at your feet while farming is on. W3 Dedotated Ram is the usual spot; compare W1 Frogs if your respawn is under 4 seconds.' }) },
      { id: 'hand-in', when: 'weekly', minutes: 2, show(x) {
        const n = x.own('Quest110').total;
        if (n < 1) return null;
        return { do: 'Hand your collected Zenith Clusters to the Zenelith', detail: `${f(x, n)} in bags and storage. They do not count until handed in.${glimboOpen(x) && !x.num(res(x, 12)[14]) ? ' Keep one for the first Glimbo cluster trade.' : ''}` };
      } },
      { id: 'market', when: 'weekly', minutes: 3, show(x) {
        const have = x.num(x.o[486]), l = ZENITH_ORDER.map((i) => { const [name, x1, x2, max] = ZENITH[i], lv = x.num(sp(x, 45)[i]); return { name, lv, max, cost: Math.floor(lv + x1 * x2 ** lv) }; }).filter((r) => r.lv < r.max && r.cost <= have);
        if (!l.length) return null;
        return { do: `Buy ${l[0].name} in the Zenith Market`, detail: fit(`${f(x, have)} clusters handed in. Affordable: `, l.map((r) => `${r.name} LV ${r.lv} (${f(x, r.cost)})`)) };
      } },
    ],
  },
  {
    id: 'tome:97', name: 'Coral Reef', kind: 'tome', leverage: 2, effort: 2,
    why: 'Each Epilogue or Ninja Knowledge reef level opens a permanent bonus.',
    leverageReason: 'Coral arrives daily on its own, so the only work is spending it well.',
    mistakes: ['Assuming the Gallery and Shell reefs are buyable: they need their fish first.', 'Planning on the Coral Kid daily coral upgrade before 1,750 total Divinity LV.'],
    sources: ['ref/itb/parsers/world-7/coralReef.ts', 'ref/arb/mysite/models/w7/coral_reef.py'],
    steps: [
      { id: 'reef', when: 'daily', minutes: 1, show(x) {
        const have = x.num(sp(x, 4)[5]), l = REEF.map(([name, max, c, g], i) => ({ i, name, lv: x.num(sp(x, 13)[i]), max: i === 3 && x.num(men(x, 2)[9]) >= 1 ? 15 : max, cost: c * g ** x.num(sp(x, 13)[i]) })).filter((r) => x.num(sp(x, 12)[r.i]) >= 1 && r.lv < r.max).sort((a, b) => a.cost - b.cost);
        if (!tomeLeft(x, 97) || !l.length) return null;
        return { do: have >= l[0].cost ? `Level the ${l[0].name} at the Coral Reef` : `Save coral for the ${l[0].name}`, detail: fit(`${f(x, have)} coral held. Next: `, l.map((r) => `${r.name} ${r.lv}/${r.max} (${f(x, r.cost)})`)) };
      } },
      { id: 'fish', when: 'once', minutes: 10, show(x) {
        const l = REEF.filter((_, i) => !x.num(sp(x, 12)[i]));
        if (!sp(x, 12).some((v) => x.num(v) >= 1) || !tomeLeft(x, 97) || !l.length) return null;
        return { do: "Ask Humble Hugh about missing Lil' Fishies and bring any you can reach", detail: fit('Still closed in the save: ', l.map((r) => `${r[0]} (first level ${f(x, r[2])} coral)`)) };
      } },
      { id: 'dancing', when: 'weekly', minutes: 3, show(x) {
        const lv = x.num(x.list(x.s.Tower)[18]);
        if (x.num(sp(x, 4)[6]) < 1 || lv < 200 || !tomeLeft(x, 97)) return null;
        return { do: 'If a Construction slot is free and the first shrine is below its max, level it', detail: `${x.C.towers?.[18]?.name || 'First shrine'} is LV ${lv}. The first Dancing Coral pays +2% daily coral per level above 200.` };
      } },
      { id: 'legend', when: 'weekly', minutes: 1, show(x) {
        const lv = x.num(sp(x, 18)[0]), max = legendMax(x, 0);
        if (!spelunkOpen(x) || lv >= max || !tomeLeft(x, 97)) return null;
        return { do: 'Put a spare Legend Talent point into Coral Restoration', detail: `LV ${lv}/${max}. It raises the same daily coral total.` };
      } },
      { id: 'coral-kid', when: 'weekly', minutes: 1, show(x) {
        const div = x.chars.reduce((t, c) => t + Math.max(0, c.lv(14)), 0), lv = x.num(x.o[432]), cost = 1e7 * 6 ** 5 * 1.1 ** lv, pts = x.num(x.s.Divinity?.[24]);
        if (div < 1750 || pts < cost) return null;
        return { do: 'Level the daily coral upgrade at the Coral Kid', detail: `LV ${lv}, next costs ${f(x, cost)} Divinity PTS and you hold ${f(x, pts)}.` };
      } },
    ],
  },
  {
    id: 'tome:111', name: 'Rat King crowns (Gaming)', kind: 'tome', leverage: 2, effort: 3,
    why: 'Each crown multiplies Gaming bits.',
    leverageReason: 'Once the Rat King is unlocked, crown odds and daily boxes decide the pace.',
    mistakes: ['Buying Palettable Crowns to unlock the Rat King: it only adds Palette Luck per crown.'],
    sources: ['ref/itb/parsers/world-5/gaming.ts'],
    steps: [
      { id: 'unlock', when: 'once', minutes: 1, show: (x) => (grid(x, 108) || !tomeLeft(x, 111) || ![88, 107, 109, 128].some((i) => grid(x, i) > 0) ? null : { do: 'Buy Rat King of Olde on the Research grid', detail: 'It unlocks the Rat King and his crowns in Gaming, and it already touches a square you own.' }) },
      { id: 'tokens', when: 'daily', minutes: 2, show(x) {
        if (!grid(x, 108) || !tomeLeft(x, 111)) return null;
        const l = x.list(x.s.GamingSprout?.[33]), [t, p, c] = [l[1], l[2], l[3]].map((v) => x.num(v)), cost = (lv) => f(x, 2 * (1.15 ** lv + lv));
        return { do: 'Spend spare King Tokens at the Rat King in Gaming, keeping Extra Crowns level with Extra Tokens', detail: `Extra Crowns LV ${c} (${cost(c)} tokens, +2% crown chance), Extra Tokens LV ${t} (${cost(t)}), Palette LV ${p} (${cost(p)}). ${plural(res(x, 11).length, 'crown')} found.` };
      } },
      { id: 'boxes', when: 'daily', minutes: 3, show: (x) => (!grid(x, 108) || !tomeLeft(x, 111) ? null : { do: 'Let Rat King boxes grow before opening them', detail: 'The crown roll is raised by 1.5x per growth level of the box. Confirm on the in-game tooltip.' }) },
      { id: 'sushi', when: 'weekly', minutes: 10, show(x) {
        const n = sushiTypes(x);
        if (!grid(x, 108) || n < 26 || n >= 32 || !tomeLeft(x, 111)) return null;
        return { do: 'Create the 32nd sushi type (Seasoned Bass Nigiri) for 1.5x crown odds', detail: `You have ${n} types, so ${plural(32 - n, 'type')} to go.` };
      } },
    ],
  },
  {
    id: 'tome:112', name: 'Farming stickers', kind: 'tome', leverage: 2, effort: 3,
    why: 'Stickers add Class EXP, Research EXP and, with Sticker-it To Em!, a damage multiplier.',
    leverageReason: 'After Sticker Depot the rolls are free; planted plots that keep building OG are the whole engine.',
    mistakes: ['Harvesting sticker plots at low OG every login.', 'Chasing stickers of rarer seeds: base odds get 7x worse per seed type.'],
    sources: ['ref/itb/parsers/world-6/farming.ts'],
    steps: [
      { id: 'megacrop', when: 'daily', minutes: 1, show(x) {
        const n = res(x, 10).filter((v) => x.num(v) >= 1).length;
        if (!grid(x, 88) || !n) return null;
        return { do: `Claim ${plural(n, 'grown megacrop')} in Farming`, detail: 'An unclaimed megacrop stops that plot from finding stickers.' };
      } },
      { id: 'depot', when: 'weekly', minutes: 1, show(x) {
        const d = grid(x, 88), max = gridMax(x, 88);
        if (!d || d >= max) return null;
        return { do: 'On the Research grid, level Sticker Depot ahead of Stickery Crowns', detail: `Sticker Depot ${d}/${max}, Stickery Crowns ${grid(x, 67)}/${gridMax(x, 67)}. Stickery Crowns scales with Rat King crowns, and you have ${res(x, 11).length}.` };
      } },
    ],
  },
  {
    id: 'tome:118', name: 'Royal statues', kind: 'tome', leverage: 3, effort: 5,
    why: 'Royal statues multiply damage, drop rate, kills and Class EXP.',
    leverageReason: 'Levels are luck-based and the helper upgrades sit behind total armory levels, so this pays slowly.',
    mistakes: ['Expecting marble to level an unlocked Royal Statue: levels after the first cost Parchments.'],
    sources: ['ref/itb/parsers/class-specific/royalGuardian.ts'],
    steps: [
      { id: 'unlock', when: 'once', minutes: 5, show(x) {
        const l = ROYAL.map((name, i) => ({ i, name, own: x.own(`RGshard${i}`).total })).filter((r) => x.num(rg(x, 0)[r.i]) < 1 && r.own > 0);
        if (!armoryTotal(x) || !tomeLeft(x, 118) || !l.length) return null;
        return { do: `Try unlocking the ${l[0].name} Royal Statue with ${x.item(`RGshard${l[0].i}`)}`, detail: `You hold ${f(x, l[0].own)}. One try succeeds at about 1 in ${ROYAL_FIRST[l[0].i]}.` };
      } },
      { id: 'rats', when: 'active', minutes: 30, show(x) {
        if (!x.num(rg(x, 2)[37]) || !rg(x, 0).some((v) => x.num(v) >= 1) || !tomeLeft(x, 118)) return null;
        return { do: 'Farm Verminous Rats in the Royal Castle cellar with a Royal Guardian', detail: fit('They drop Parchments of Enchantment, which level Royal Statues. Now: ', ROYAL.map((n, i) => [n, x.num(rg(x, 0)[i])]).filter((r) => r[1] > 0).map((r) => `${r[0]} LV ${r[1]}`)) };
      } },
      { id: 'parchments', when: 'weekly', minutes: 2, show(x) {
        const n = x.own('RGenh').total, l = ROYAL.map((name, i) => ({ i, name, lv: x.num(rg(x, 0)[i]) })).filter((r) => r.lv >= 1).map((r) => ({ ...r, odds: 10 * Math.ceil(((25 + 15 * r.i ** 2) * (1 + (r.lv - 1) / 4)) / 10) })).sort((a, b) => a.odds - b.odds);
        if (n < 1 || !l.length) return null;
        return { do: `Use Parchments of Enchantment on the ${l[0].name} Royal Statue`, detail: fit(`You hold ${f(x, n)}. Odds per try: `, l.map((r) => `${r.name} 1 in ${r.odds}`)) };
      } },
      { id: 'shelves', when: 'daily', minutes: 5, show(x) {
        const l = nextShelves(x).filter((r) => [38, 33, 39, 40, 45].includes(r.id)).slice(0, 3);
        if (!armoryTotal(x) || !tomeLeft(x, 118) || !l.length) return null;
        return { do: `Raise total Royal Armory levels towards ${l[0].at} for ${l[0].name}`, detail: fit(`${f(x, armoryTotal(x))} levels now. Helpful shelves: `, l.map((r) => `${r.name} at ${r.at}`), '. Entries open by total levels bought.') };
      } },
    ],
  },
  {
    id: 'tome:119', name: 'Royal Guardian outposts', kind: 'tome', leverage: 3, effort: 4,
    why: 'Each outpost adds resource income and Tome points.',
    leverageReason: 'Growth is limited by clearing speed inside opened worlds and then by the next Kingdom Expansion.',
    mistakes: ['Leaving outpost PTS unspent.'],
    sources: ['ref/itb/parsers/class-specific/royalGuardian.ts'],
    steps: [
      { id: 'clear', when: 'active', minutes: 30, show(x) {
        const solo = x.num(rg(x, 2)[58]), open = openWorlds(x);
        if (!solo || !tomeLeft(x, 119) || !open.some((w) => w.have < w.max)) return null;
        return { do: 'Fight actively with a Royal Guardian on uncontrolled maps of your opened worlds', detail: fit(`Solo Militia Status LV ${solo}: active kills count towards clearing. Outposts now: `, open.map((w) => `W${w.w + 1} ${w.have}/${w.max}`)) };
      } },
      { id: 'militia', when: 'daily', minutes: 3, show(x) {
        const open = openWorlds(x).filter((w) => w.have < w.max), l = armoryBuyable(x, [23, 60, 61, 62, 63]).filter((id) => id === 23 || open.some((w) => w.w === id - 60));
        if (!open.length || !armoryTotal(x) || !tomeLeft(x, 119) || !l.length) return null;
        return { do: 'In the Royal Armory, put spare resources into Militia upgrades', detail: fit('', l.map((id) => armoryName(x, id)), '. They clear monsters passively, and each level counts towards armory unlocks.') };
      } },
      { id: 'expansion', when: 'daily', minutes: 3, show(x) {
        if (!armoryTotal(x) || !tomeLeft(x, 119)) return null;
        const ready = armoryBuyable(x, [2, 3, 4, 5, 6, 7])[0], l = nextShelves(x), exp = l.find((r) => r.id >= 2 && r.id <= 7);
        if (ready) return { do: `Save up for ${x.C.armory[ready].name} in the Royal Armory and buy it`, detail: 'Its shelf is open and it is not bought. It allows outposts in the next world.' };
        if (!l.length) return null;
        return { do: `Push total Royal Armory levels to ${l[0].at} for ${l[0].name}`, detail: `${f(x, armoryTotal(x))} levels now.${exp && exp.id !== l[0].id ? ` ${exp.name} opens at ${exp.at}.` : ''} Cheap levels of already open upgrades count fully.` };
      } },
      { id: 'points', when: 'daily', minutes: 5, show(x) {
        const l = x.num(rg(x, 2)[31]) ? outposts(x).filter((o) => o.free >= 2).sort((a, b) => b.free - a.free) : [];
        if (!l.length) return null;
        return { do: `Spend free PTS on ${plural(l.length, 'outpost')} with the Upgrade Outposts tool`, detail: fit('Free PTS: ', l.map((o) => `${map(x, o.map)} ${o.free}`), '. Expanded Barracks costs 12, Advanced Logistics 2.') };
      } },
    ],
  },
  {
    id: 'tome:120', name: 'Resource grade', kind: 'tome', leverage: 3, effort: 3,
    why: 'Each grade gives +50% max resources and a higher collection rate.',
    leverageReason: 'Grades rise only when an Empty resource gets refilled, so emptied nodes per day decide everything.',
    mistakes: ['Spreading collection over many nodes so that none empty in a day.'],
    sources: ['ref/itb/parsers/class-specific/royalGuardian.ts'],
    steps: [
      { id: 'idle', when: 'daily', minutes: 5, show(x) {
        const l = x.num(rg(x, 2)[30]) ? outposts(x).filter((o) => o.idle) : [];
        if (!l.length || !tomeLeft(x, 120)) return null;
        return { do: `Connect ${plural(l.length, 'outpost')} without any connection, using the Collect Resources tool`, detail: fit('Not connected in the save: ', l.map((o) => map(x, o.map))) };
      } },
      { id: 'empty', when: 'daily', minutes: 10, show(x) {
        if (![0, 30, 70].every((i) => x.num(rg(x, 2)[i])) || !tomeLeft(x, 120)) return null;
        return { do: 'With the Collect Resources tool, connect outposts to nodes that can empty before the daily refill', detail: `${f(x, x.sum(rg(x, 5)))} total grades now. Only Empty resources are refilled and graded up.` };
      } },
      { id: 'low-grade', when: 'daily', minutes: 3, show(x) {
        if (![0, 30, 70].every((i) => x.num(rg(x, 2)[i])) || !tomeLeft(x, 120)) return null;
        return { do: 'Point spare outposts at low-grade nodes of the same resource', detail: 'Each grade makes a node bigger, so within one resource the low grades empty faster.' };
      } },
      { id: 'workers', when: 'daily', minutes: 3, show(x) {
        const l = armoryBuyable(x, [19, 18, 70]), decree = nextShelves(x).find((r) => r.id === 18);
        if (!armoryTotal(x) || !tomeLeft(x, 120) || !l.length) return null;
        return { do: `In the Royal Armory, put spare resources into ${x.C.armory[l[0]].name}`, detail: fit('Open collection rate upgrades: ', l.map((id) => armoryName(x, id)), decree ? `. Global Decree - RG opens at ${decree.at} total levels (now ${f(x, armoryTotal(x))}).` : '.') };
      } },
    ],
  },
  {
    id: 'legend-talents', name: 'Legend Talents', kind: 'system', leverage: 3, effort: 3,
    why: 'Permanent account multipliers bought with points from Class LV and other sources.',
    leverageReason: 'Every character pays one point per 100 Class LV over 400, so a full team pays together.',
    mistakes: ['Planning around Minehead My Beloved or Two Time Jelly Operation: they need a late Menagerie unlock.'],
    sources: ['ref/itb/parsers/world-7/legendTalents.ts'],
    steps: [
      { id: 'next-hundred', when: 'weekly', minutes: 3, show(x) {
        const l = x.chars.map((c) => ({ c, lv: c.lv(0) })).filter((r) => r.lv >= 400).map((r) => ({ ...r, left: nextLv(r.lv, 100) - r.lv })).filter((r) => r.left <= 25).sort((a, b) => a.left - b.left);
        if (!spelunkOpen(x) || !l.length) return null;
        return { do: 'Level the characters closest to their next Legend Talent point', detail: fit('', l.map((r) => `${r.c.name} LV ${r.lv} (${r.left} to go)`), '. Each 100 Class LV over 400 is one point.') };
      } },
      { id: 'spend', when: 'weekly', minutes: 3, show(x) {
        const spent = Math.round(x.sum(sp(x, 18))), cls = x.num(x.o[464]);
        if (!spelunkOpen(x)) return null;
        const sure = x.chars.reduce((t, c) => t + Math.max(0, Math.floor((c.lv(0) - 400) / 100)), 0) + (cls > 1) + (cls > 4) + x.num(x.s.GemItemsPurchased?.[42]) + (sushiTypes(x) > 19);
        const pick = [30, 8, 15].filter((i) => x.num(sp(x, 18)[i]) < legendMax(x, i)).map((i) => `${x.C.legend?.[i]?.name} ${x.num(sp(x, 18)[i])}/${legendMax(x, i)}`);
        return { do: sure > spent ? `Spend at least ${plural(sure - spent, 'Legend Talent point')} at Whallamus` : 'Check Whallamus for unspent Legend Talent points', detail: fit(`${spent} spent. Class LV and other sources the save shows give ${sure}; artifacts and shops can add more. Candidates: `, pick.length ? pick : ['your current bottleneck']) };
      } },
      { id: 'fever', when: 'weekly', minutes: 2, show(x) {
        const l = FEVER.map(([g, colour, t]) => ({ colour, cur: grid(x, g), max: gridMax(x, g), capped: t.filter((i) => x.num(sp(x, 18)[i]) >= legendMax(x, i)).length })).filter((r) => r.cur > 0 && r.cur < r.max && r.capped >= 1).sort((a, b) => b.capped - a.capped);
        if (!spelunkOpen(x) || !l.length) return null;
        return { do: `To lift capped Legend Talents, level Legendary ${l[0].colour} Fever on the Research grid`, detail: fit('Capped talents: ', l.map((r) => `${r.colour} ${r.capped} (square ${r.cur}/${r.max})`), '. Each level is +1 max LV and more Class EXP.') };
      } },
      { id: 'clamworks', when: 'weekly', minutes: 10, show(x) {
        const cls = x.num(x.o[464]), pearls = x.num(x.o[454]), cost = 1e5 * 10 ** cls;
        if (!pearls && !cls) return null;
        return { do: pearls >= cost ? `Try promoting your Clamworks worker to class ${cls + 1}` : `Save Clamworks pearls for worker class ${cls + 1}`, detail: `${f(x, pearls)} of ${f(x, cost)} pearls; a promotion succeeds about ${f(x, 50 / (2 + cls))}% of the time.${cls < 5 ? ' Classes 2 and 5 each give a Legend Talent point.' : ''}` };
      } },
    ],
  },
  {
    id: 'gallery', name: 'Gallery', kind: 'system', leverage: 2, effort: 2,
    why: 'Displayed trophies and nametags apply their bonuses account-wide.',
    leverageReason: 'Growth comes from new pieces and more podiums, and placing them costs nothing.',
    mistakes: ['Leaving trophies in storage: they count only when placed.'],
    sources: ['ref/itb/parsers/world-7/gallery.ts'],
    steps: [
      { id: 'trophies', when: 'once', minutes: 5, show(x) {
        const shown = new Set(sp(x, 16).map((v) => x.num(v, -1)).filter((v) => v >= 1)), l = looseItems(x, /^Trophy\d+$/).filter((n) => !shown.has(+n.slice(6)));
        if (!shown.size || !l.length) return null;
        return { do: 'Bring unplaced trophies to Codfrey in W7', detail: fit('In bags or storage and not in the Gallery: ', l.map((n) => x.item(n))) };
      } },
      { id: 'podiums', when: 'weekly', minutes: 5, show(x) {
        const g = sp(x, 16), inv = g.slice(0, 48).filter((v) => x.num(v, -1) >= 1), pod = g.slice(48).filter((v) => x.num(v, -1) >= 1).length;
        if (!inv.length) return null;
        return { do: 'At Codfrey, check that your strongest trophies are on podiums', detail: fit(`${pod} on podiums. In the Gallery inventory, counting at 0.3x: `, inv.map((v) => x.item(`Trophy${v}`))) };
      } },
      { id: 'nametags', when: 'weekly', minutes: 5, show(x) {
        const l = looseItems(x, /^EquipmentNametag\d+b?$/).filter((n) => x.num(sp(x, 17)[parseInt(n.slice(16), 10)]) < 5);
        if (!sp(x, 17).some((v) => x.num(v) > 0) || !l.length) return null;
        return { do: 'Deposit loose nametags at Codfrey', detail: fit('In bags or storage: ', l.map((n) => x.item(n)), '. Duplicates raise the multiplier up to 5 of one nametag.') };
      } },
    ],
  },
  {
    id: 'tome:108', name: 'Bubba Megaflesh', kind: 'tome', leverage: 2, effort: 4,
    why: 'Megaflesh are permanent and each adds a strong Bubba bonus.',
    leverageReason: 'The price grows 125x per Megaflesh, so each one is a longer project than the last.',
    mistakes: ['Resetting with a cheap Bubba Boon level still unbought.'],
    sources: ['ref/itb/parsers/clickers/bubba.ts'],
    steps: [
      { id: 'megaflesh', when: 'weekly', minutes: 2, show(x) {
        const have = x.num(x.s.Bubba?.[0]?.[0]), n = x.num(x.s.Bubba?.[1]?.[8]), cost = bubbaPrice(x, 8), boon = bubbaPrice(x, 3);
        if (have <= 0 || n < 1 || !tomeLeft(x, 108)) return null;
        if (have >= cost) return { do: `Buy Megaflesh ${n + 1} from Bubba${have >= boon + cost ? ', after Bubba Boon' : ''}`, detail: `It costs at most about ${f(x, cost)} Meat Slices and you hold ${f(x, have)}. It resets the run, but Megaflesh and Bubba Boon stay.` };
        return { do: `Save Meat Slices for Megaflesh ${n + 1} at Bubba`, detail: `At most about ${f(x, cost)} needed, you hold ${f(x, have)} (${f(x, (100 * have) / cost)}%).${have >= boon ? ` Bubba Boon costs at most ${f(x, boon)} and never resets: buy it.` : ''}` };
      } },
      { id: 'costs', when: 'weekly', minutes: 10, show(x) {
        const have = x.num(x.s.Bubba?.[0]?.[0]);
        if (have <= 0 || x.num(x.s.Bubba?.[1]?.[8]) < 1 || have >= bubbaPrice(x, 8) || !tomeLeft(x, 108)) return null;
        const l = [4, 18, 26].filter((i) => bubbaOpen(x, i)).map((i) => ({ name: BUBBA[i][0], lv: x.num(x.s.Bubba[1][i]), cost: bubbaPrice(x, i) })).filter((r) => r.cost <= have / 10).sort((a, b) => a.cost - b.cost);
        if (!l.length) return null;
        return { do: 'Level the cheap Bubba cost upgrades before saving for the Megaflesh', detail: fit('They cut every price, the Megaflesh included. At most a tenth of your slices each: ', l.map((r) => `${r.name} LV ${r.lv} (${f(x, r.cost)})`)) };
      } },
      { id: 'smoker', when: 'daily', minutes: 3, show(x) {
        const b = x.s.Bubba?.[0], h = (x.num(b?.[14]) + x.num(b?.[7])) / 3600;
        if (!bubbaOpen(x, 15) || x.num(x.s.Bubba[1]?.[15]) + x.num(x.s.Bubba[2]?.[15]) < 1 || !tomeLeft(x, 108)) return null;
        return { do: h >= 16.2 ? 'At Bubba, use your pats and the full Smoker' : 'At Bubba, use your pats and let the Smoker build up to about 16 hours', detail: `${f(x, h)} hours of smoking built up. The quality roll stops improving after about 16 hours.` };
      } },
    ],
  },
  {
    id: 'tome:113', name: 'Tournament registrations and Meritocracy', kind: 'tome', leverage: 2, effort: 1,
    why: 'One registration per day feeds the Tome, and the weekly vote is a free multiplier.',
    leverageReason: 'A one-minute task that cannot be caught up later.',
    mistakes: ['Missing days: a skipped registration is lost.'],
    sources: ['ref/itb/parsers/world-7/tournament.ts'],
    steps: [
      { id: 'register', when: 'daily', minutes: 1, show(x) {
        if (!tomeLeft(x, 113) || x.num(x.o[496]) < 1) return null;
        return { do: 'If you have not today, register for the Pet Tournament, and for the Raid when it is open', detail: `${x.num(x.o[498])} registrations so far, one per tournament day.` };
      } },
      { id: 'gems', when: 'daily', minutes: 1, show: (x) => (x.num(x.o[496]) < 1 ? null : { do: 'Claim the free gems at the Pet Mart when they are offered', detail: 'Claimable once per shop day.' }) },
      { id: 'vote', when: 'weekly', minutes: 1, show: (x) => (spelunkOpen(x) ? { do: 'Vote in Multi Meritocracy for a multiplier your current push uses', detail: 'Only the winning bonus is active for the week.' } : null) },
    ],
  },
];
