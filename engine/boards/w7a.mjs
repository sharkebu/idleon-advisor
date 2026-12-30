// World 7 boards, part A: Research, Minehead, Sushi Station, Jelly Operator, The Button, Rat King, Glimbo.
// Constants and formulas follow the IdleOn Toolbox parsers (see THIRD-PARTY.md). Player numbers come only from the save.

// ---- game data
const SUSHI = [['Sushi Slot', 50, 3.5, 0], ['Fuel Capacity I', 9999, 1.08, 0], ['Fuel Capacity II', 9999, 1.1, 0], ['Fuel Capacity III', 9999, 1.12, 0], ['Fuel Capacity IV', 9999, 1.13, 0], ['Fuel Capacity V', 9999, 1.15, 0], ['Superior Sushi Skillz', 45, 3.8, 0.2], ['Quality Freshness', 25, 6.5, 0], ['Fastburn Fuel I', 9999, 1.1, 0], ['Fastburn Fuel II', 9999, 1.12, 0], ['Fastburn Fuel III', 9999, 1.14, 0], ['Fastburn Fuel IV', 9999, 1.16, 0], ['Fastburn Fuel V', 9999, 1.17, 0], ['Seared Knowledge', 1, 1.1, 1.5], ['Hot Slot', 20, 20, 0], ['Cold Slot', 8, 150, 0], ['Milktoast Slot', 12, 70, 0], ['Salt Shaker', 1, 1.1, 2], ['Pepper Shaker', 1, 1.1, 3], ['Saffron Shaker', 1, 1.1, 4], ["Shake N' Bake", 10, 100, 0], ['Bottomless Shakers', 20, 12, 0], ['Sasaphrax Saffron', 23, 11, 0], ['Charcoal Fireplace', 15, 40, 0], ['Copper Firelighter', 1, 1.1, 3], ['Potassium Firelighter', 1, 1.1, 5], ['Lithium Firelighter', 1, 1.1, 4], ['Barium Firelighter', 1, 1.1, 2], ['Overtuned Fuel', 1, 1.1, 0], ['Heat of the East Wind', 1, 1.1, 0], ['Customer Surcharge I', 9999, 1.14, 0], ['Customer Surcharge II', 9999, 1.16, 0], ['Customer Surcharge III', 9999, 1.17, 0], ['Customer Surcharge IV', 9999, 1.19, 0], ['Customer Surcharge V', 9999, 1.2, 0], ['Quickpay Fee', 120, 2, 0], ['Wholesale Pricing', 9999, 1.15, 0], ['2nd Degree Searing', 9999, 1.35, 0], ['3rd Degree Searing', 9999, 1.15, 0], ['Combo Meter', 1, 1.1, 0], ['No Tax on Tips', 9999, 1.2, 0], ['Hourly Wage Meter', 9999, 1.08, 0], ['Movement Mittens', 1, 1.1, 0.3], ['Sushi Tier Vision', 9999, 1.2, 0], ['Sushi Service Bonuses', 1, 1.1, 0]];
const SUSHI_ORDER = [41, 8, 44, 1, 30, 9, 0, 6, 2, 43, 17, 31, 39, 14, 42, 13, 23, 35, 10, 3, 20, 32, 7, 18, 16, 27, 29, 11, 36, 21, 4, 37, 24, 19, 15, 12, 22, 33, 28, 26, 5, 25, 40, 38, 34];
const JELLY = [['Amoeba Cell', 1, 1, 0], ['Plasmid Cell', 1, 1, 2], ['Ribosome Cell', 1, 1, 3], ['Organelle Cell', 1, 1, 1.3], ['Immunoid Cell', 1, 1, 5], ['Virus Cell', 1, 1, 20], ['Mitochondria Cell', 1, 1, 30], ['Gigacyst Cell', 1, 1, 50], ['Another Unlock', 25, 11.5, 7], ['Slot Unlocking', 1, 1, 0], ['Cell Biology', 9999, 1.21, 0], ['Cell Evolution', 9999, 1.65, 0], ['DPS Biometrics', 1, 1, 1.5], ['Proximity Stimulus', 5, 2000, 0], ['Cells of Three', 1, 1, 0], ['Viral Injection', 4, 10000, 0], ['Feverizer', 6, 250, 0.04], ['Cell Mutilation', 20, 40, 0.2], ['Cell Destruction I', 9999, 1.15, 0], ['Cell Destruction II', 9999, 1.22, 0], ['Cell Destruction III', 9999, 1.51, 0], ['Cell Desolation I', 9999, 1.35, 0], ['Cell Desolation II', 9999, 2.1, 0], ['Bloodcell Coagulation', 9999, 1.1, 0], ['Bloodletting I', 9999, 1.15, 0], ['Bloodletting II', 9999, 1.32, 0], ['Blood Tribunal I', 9999, 1.4, 0], ['Blood Tribunal II', 9999, 1.85, 0], ['Immuno Weakening', 1, 1, 0], ['Stronkroid', 150, 1.3, 0], ['Cell Adaptation I', 9999, 1.12, 0], ['Cell Adaptation II', 9999, 1.18, 0], ['Cell Metabolism', 10, 65, 0], ['Cell Dialysis', 25, 5.5, 0], ['Lower Cholesterol', 9999, 1.45, 0], ['Revival Shots', 5, 1500, 0], ['Critical Status', 1, 1, 0], null, ['Daily Transfusion', 20, 2.5, 0.15], ['Operational Bonuses', 1, 1.1, 0]];
const JELLY_ORDER = [0, 23, 39, 1, 18, 9, 8, 24, 2, 12, 19, 38, 10, 33, 3, 17, 28, 36, 16, 25, 4, 14, 20, 29, 31, 5, 15, 32, 21, 27, 6, 13, 30, 34, 7, 35, 22, 26, 11];
const JELLY_HP = [100, 200, 400, 1000, 2000, 4000, 6000, 10000, 15000, 30000, 50000, 100000];
const MINE = [['Base Damage I', 9999, 1.1], ['Numbahs', 17, 6], ['Grid Expansion', 16, 7.5], ['Bettah Numbahs', 9999, 1.15], ['Mega Damage I', 9999, 1.12], ['Miney Farmey I', 9999, 1.1], ['Extra Lives', 7, 250], ['Base Damage II', 9999, 1.1], ['Golden Tiles', 16, 8], ['Big Hit Combos', 9999, 1.3], ['Boom Blocker', 2, 1e9], ['Final Round Fury', 9999, 1.3], ['Multiplier Madness', 10, 35], ["Moar Moar Multi's", 9999, 1.15], ['Triple Crown Hunter', 250, 1.16], ['Crown Craze', 100, 1.4], ['Legal Cheating Button', 20, 6], ['Awesome Additives', 10, 35], ['Always Adding', 9999, 1.15], ['Clutch Overtime Block', 1, 1e5], ['Classic Flags', 8, 500], ['Mega Damage II', 9999, 1.1], ['Miney Farmey II', 9999, 1.15], ['Jackpot Time', 9999, 1.14], ['Record Breaking Jackpots', 6, 1000], ['Base Damage III', 9999, 1.1], ["El' Cheapo Upgrado", 9999, 1.15], ['Mega Damage III', 9999, 1.12], ['Miney Damagey Synergy', 9999, 1.25]];
const OPPONENTS = [20, 3, 19, 16, 21, 17, 1, 12, 14, 26, 8, 2, 13, 9, 28, 5, 15, 10, 7, 24, 0, 6, 18, 4, 22, 11, 23, 25, 27, 29, 30, 31];
const OPP_NAMES = 'Brainhead Basshead Goldhead Gemhead Baldhead Screamhead Raspberryhead Blindhead Clownhead Ironhead Grosshead Stouthead Kelphead Maizehead Snouthead Ballhead Sashimihead Saturnhead Leopahead Yarnhead Bronzehead Bleckhead Royalhead Chillhead Detahead Summerhead Threadhead Tentahead Purrhead Humungohead Mr_Minehead Boghead'.split(' ').map((n) => n.replace('_', ' '));
const GLIMBO = [[2, 'Coral3', 1.06, 1], [3, 'Pearl6', 1.005, 1], [13, 'Refinery3', 1.2, 0], [21, 'Refinery4', 1.1, 1], [32, 'w7B1b', 1.4, 0], [43, 'Critter7A', 1.06, 0], [45, 'Refinery5', 1.1, 1], [50, 'Coral4', 1.06, 1], [54, 'Refinery6', 1.1, 1], [56, 'Critter9A', 1.05, 1], [57, 'Timecandy5', 1.01, 0], [58, 'Refinery7', 1.1, 1], [61, 'Refinery8', 1.3, 0], [63, 'Soul8', 1.35, 1], [65, 'Quest110', 1.35, 1], [68, 'w7B11b', 1.25, 1], [71, 'Critter10A', 1.07, 1], [75, 'Ladle', 1.25, 1], [81, 'Critter11', 1.2, 1], [85, 'Spelunking4', 1.25, 1], [87, 'SilverPen', 1.5, 1], [89, 'Refinery9', 1.5, 0]];
const BUTTON_ORDER = [42, 89, 15, 63, 28, 91, 3, 76, 54, 11, 68, 24, 95, 37, 80, 1, 59, 22, 73, 14, 66, 9, 83, 31, 47, 70, 5, 98, 26, 61, 18, 85, 34, 72, 0, 56, 13, 92, 40, 77, 21, 64, 8, 99, 30, 52, 17, 69, 2, 88, 45, 12, 79, 33, 94, 6, 57, 25, 81, 39, 67, 4, 90, 53, 19, 74, 29, 87, 10, 62, 36, 96, 23, 58, 41, 78, 16, 65, 32, 84, 27, 7, 71, 44, 93, 20, 60, 35, 82, 48, 97, 38, 75, 50, 86, 43, 55, 49, 46, 51];
const L = 'linear', S = 'step', E = 'exponent';
const best = (k) => (x) => x.maxOf(x.chars.map((c) => c.lv(k)));
const opt = (i) => (x) => x.num(x.o[i]);
const statue = (i) => (x) => x.maxOf(x.chars.map((c) => x.s[`StatueLevels_${c.i}`]?.[i]?.[0]));
const bubble = (k) => (x) => x.num(x.s.CauldronInfo?.[k]?.[0]);
const BUTTON = [['{ STR', 1000, E, 1.045], ['{ AGI', 1000, E, 1.045], ['{ WIS', 1000, E, 1.045], ['{ LUK', 400, E, 1.04], ['{ first-type Bones (Grimoire)', 5000, E, 1.18, opt(330)], ['{ second-type Dust (Compass)', 3000, E, 1.16, opt(358)], ['{ third-type Tachyons (Tesseract)', 1500, E, 1.14, opt(390)], ['{ fourth-type Tachyons (Tesseract)', 1000, E, 1.12, opt(391)],
  ['Dragon Statue LV {', 100, L, 1.5, statue(29)], ['Mining Statue LV {', 100, L, 1.5, statue(2)], ['Lumberbob Statue LV {', 100, L, 1.5, statue(6)], ['Oceanman Statue LV {', 100, L, 1.5, statue(8)], ['Ol Reliable Statue LV {', 100, L, 1.5, statue(9)], ['Box Statue LV {', 100, L, 1.5, statue(15)], ['Twosoul Statue LV {', 100, L, 1.5, statue(16)],
  ['{x Class EXP', 100, E, 1.15], ['{x Drop Rate', 25, E, 1.031], ['Crystallin Stamp LV {', 25, L, 1.6, (x) => x.num(x.s.StampLv?.[2]?.[2])], ['Roid Ragin bubble LV {', 200, E, 1.035, bubble(0)], ['Swift Steppin bubble LV {', 200, E, 1.035, bubble(1)], ['Stable Jenius bubble LV {', 200, E, 1.035, bubble(2)], ['Construction Build Rate {/hr', 5e7, E, 1.13], ['Copper sample {/hr', 1e5, E, 1.15], ['{ Orion Feathers', 1e9, E, 1.5, opt(253)], ['{ total Worship waves', 500, L, 3.5, (x) => x.sum(x.s.TotemInfo?.[0])], ['a pet with { power in storage slot 1', 25000, E, 1.023], ['Desert Oasis foraging speed {', 1e5, E, 1.047], ['Tier { ribbon on Yumi Peachring', 5, S, 20], ['Sausy Sausage meal LV {', 25, S, 2.5, (x) => x.num(x.s.Meals?.[0]?.[56])], ['Tome score {', 5000, E, 1.011, tomeTotal],
  ['Laboratory LV {', 100, L, 3, best(12)], ['Sneaking LV {', 200, L, 4.3, best(17)], ['Spelunking LV {', 25, L, 1.3, best(19)], ['Mining LV {', 75, S, 2, best(1)], ['Choppin LV {', 75, S, 2, best(3)], ['Divinity LV {', 100, L, 2.5, best(14)], ['{ Divinity PTS', 1e6, E, 1.1, (x) => x.num(x.s.Divinity?.[24])], ['{ gold bars in Sailing', 1e6, E, 1.13], ['Artifact Find Chance {x', 1000, E, 1.037], ['{ Gaming Bits', 1e9, E, 3, (x) => x.num(x.s.Gaming?.[0])], ['{ plants evolved in Gaming', 1000, E, 1.042], ['Palette Multi {x', 10, E, 1.021], ['{ Slab items', 500, L, 6, (x) => x.list(x.s.Cards1).length], ['{ White Essence', 1e9, E, 1.3], ['{ Summoning career wins', 50, L, 2], ['a Crop Transfer worth { beans', 10000, E, 1.06], ['{ Jade', 1e6, E, 2.5], ['{% Golden Food Bonus', 500, L, 100], ['{ crops found', 70, L, 1, (x) => Object.keys(x.s.FarmCrop || {}).length], ['{ max crystal damage', 100, E, 1.09], ['{ Spelunking POW', 1e9, E, 1.22], ['Chucklemire depth {', 40, S, 2, (x) => x.num(sp(x, 1)[4])], ['{ Coins', 1e9, E, 1.55], ['Emperor Showdown {', 25, S, 2, (x) => x.num(x.o[369]) + 1], ['{ Sushi Bucks', 1e6, E, 1.34, (x) => x.num(su(x, 4)[3])], ['{ Poppy Fish', 1e9, E, 1.28, opt(267)], ['{ Bubba Meat Slices', 1e6, E, 1.15, (x) => x.num(x.s.Bubba?.[0]?.[0])]];
const OPP_REWARD = ["1.1x Total Damage and 1.1x Drop Rate","+2% AFK gains for Research! This affects offline Research","+1 new Research Magnifier to study your Observations","Increases the Max LV of 'Blooming Axe' upgrade in Breeding by +40 LVs","+1% Damage per Weapon POW","All of Bubba the Seal's upgrades are 2x cheaper than normal","Multiplies Minehead Currency gain by 1.5x","Unlock another Atom for your Atom Collider, which boosts minehead currency gain when upgraded","+2 more weekly Exotic Market purchases for Farming, and first few purchases cost no crops","+80 Max LVs for blessing upgrades, for all Divinities","+3% extra AFK gains for research","1.25x multiplier to Bucks gained in the Sushi Station","+1 new Magnifier, with which you can more carefully observe your Observations","+30 LVs for your Grind Time bubble every day","+2% grand discovery chance per Spelunking LV","+10 daily bubble LVs from Kattlekruk divinity","The trapping bonus from your Magnesium Atom keeps increasing for +20 extra days","1.05x higher chance to grow Chemical Plants in Gaming","+1 more Trimmed Construction Slot","1.25x extra Monument AFK Hours gained from all sources for all monuments","+1 new Magnifier, further expanding your capacity to scrutinize and systematically examine your Observations","+2% Hat Rack bonus multi","1.5x daily amber gains from your Biggest Hauls in Spelunking","","","","","","","","",""];
const SUSHI_NAMES = ["Fish Eggs","Eggroll","Egg Maki","Sashimi","Tuna Maki","Salmon Uramaki","Salmon Maki","Cucumber Uramaki","Cucumber Maki","Onigiri","Toro Slice","Toro Nigiri","Beef Nigiri","Beef Tobo Nigiri","Tobiko Maki","Tobiko Temaki","Tobiko Cluster","Tobo Sardine","Tobo Twins","Live Squid","Live Octopus","Calamari Ring","Bluefin Ring","Tobo Tamago","Tako Sashimi","Hamachi Sashimi","Fat Tuna Sashimi","King Beef Sashimi","Salmon Sashimi","Salmon Nigiri","Fried Bass Nigiri","Seasoned Bass Nigiri","Jumbo Shrimp","Aged Shrimp Nigiri","Tempura Shrimp","Ika Sashimi","Abalone Sashimi","Aji Sashimi","Aji Aji Sashimi","Bubba Grand Salmon","Tobiko Roll","Spicy Tuna Roll","Salmon Uramajor","Sesame Salmon Muramajor","Dragon Roll","Imaginei Dragonroll","Dragon Nigiri","Tamago Nigiri","Unagi Nigiri","Soylent Nigiri","Masago","Masago Temaki","Masagoroll","Caviar Supreme","Dulce Vitiri","Wasabaisamarama","Kraken Roll","Leviathan Roll","Golthulu Roll","Wasomber Nigiri","Leek Nigiri","Atomiroll","Octolingo","Chromatic Nigiri"];
const SUSHI_BONUS = ["2x multiplier to Research EXP gain","All Minehead upgrades are 30% cheaper","+2 daily rolls for getting new Observations in Research","+2 Research Points to buy upgrades with","+2% Research AFK gains","Every new event, you get +1 play at the event game, FOREVER","All Spelunk Shop upgrades are 30% cheaper","1.3x artifact find chance","+1 new magnifier to study your observations with","All Summoning upgrades are 30% cheaper","All your breeding Mobs deal 2x damage when fighting","1.25x Stamina Regen Multi so you can get back to delving asap","1.5x multiplier to Minehead currency gain","+1 Research Point to buy upgrades","Whenever you get a new ribbon, theres a 20% chance it's 1 tier higher","1.25x Class EXP gain","All Minehead upgrades are now 50% cheaper instead of just 25%","All your Exalted Stamps give a 0.01x higher bonus than before","1.2x extra coins dropped by monsters","+1 Legend Talent Point. Sponsored by Whallamus","3x Spelunking POW","+3% grand discovery chance per Spelunking LV","Unlocks a new Atom, which boosts Bucks gained","All your Prisma Bubbles give a 0.01x higher bonus than before","+2% Research AFK gains","1.3x Burger","All Sushi Station upgrades are 25% cheaper","All Spelunk Shop upgrades are now 50% cheaper instead of just 25%","2x more Amber gained from Spelunking, time for new Biggest Hauls","2x bits gained from Gaming","+1 maximum possible roll when rolling for new Observations","1.5x higher odds of getting new crowns for the Rat King in Gaming","2x more Stealth for all your Ninja Twins in Sneaking","Get +3 more Exotic Market purchases at the start of each week","All Summoning upgrades are now 50% cheaper instead of just 25%","2x higher farming Evo chance, to get new crop types with","+1% Hat Rack multi","1.4x extra coins dropped by monsters","All Upgrade Vault upgrades are 25% cheaper","Bubba now produces 2x more Meat Slices. Business is BOOMING","Get +1 more Tiny Cogs every day","2x multiplier to all Sigil EXP gains","1.2x higher Palette Luck in Gaming","1.5x Lab EXP gain","All Sushi Station upgrades are now 50% cheaper instead of just 25%","All your Sailing Captains earn 1.25x more personal EXP than before","Generate 1.3x more Divinity PTS for Divinity","All Upgrade Vault upgrades are now 50% cheaper instead of just 25%","1.1x Drop Rate","1.1x Total DMG","+10% Bonus Ballot Multiplier","+10% Meritocracy Bonus Multi","1.5x chance for 'Blue Chest' Monument Rewards","1.01x bonuses from ALL Research upgrades","+1% Gallery Bonus Multi","1.25x Megacrop Growth Chance for getting more Farming Stickers","+2 Opals for your Villagers","1.3x extra Treasure found from opening Sailing Chests","+10 Max Build LVs for all Shrines in Construction","+10% chance for an additional Orblet stack to drop on Royal Guardians","+30% Resource Collection Rate for all your Royal Guardian outposts","Regal Intervention spawns +2 more Regal Mobs than normal when triggered","+10% drop chance for Marble for your Royal Guardian","Organelle cell in Jelly Operator boosts adjacent cell SPD by +0.10x more than before"];
const KNOW_CAT = [0,1,2,0,2,3,1,0,2,4,3,0,1,5,2,4,3,0,6,3,2,5,1,4,0,6,2,7,3,5,1,6,0,4,8,2,7,5,6,3,1,8,4,9,2,7,5,8,3,10,6,9,8,10,3,5,8,7,5];
const KNOW_VAL = [20,2,0.1,10,3,0.05,1,2,0.2,0.2,100];
const OBSTR = ["Longbone","Jawbone","Spine","Antler","Vertebrae","Skull","Mawbone","Reintler","Fatbone","Invertedbrae","Spinine","Demonicle","Ruby Ring","Starry Bling","Gold Bangle","Emerald Broach","Gildrose","Opal Pendant","Crescent Bling","Sapphire Ring","Stud Pendant","Wiltrose","Morning Glory","Tiger Eye","Apol","Blubbury","Pair","Mongo","Strabbury","Cosmico","Surrage","Big Nut","Splega","Onyx Apple","Rassbury","Diamapair","Bowling Pin","Broken Ball","Sody Can","Balloon","Arcade Ticket","Proball","Empty Can","Ceramic Ball","Loveloon","Mangled Ball","Golden Ticket","Angelpin","Cool Gem","Pointed Prism","Fancy Facet","Smooth Stone","Funky Rock","Quirky Quartz","Janky Jewel","Jaguar Shard","Slick Sphere","Barbed Ball","Jagged Mineral","Conical Crystal","Soldier Shiv","Knightly Rapier","Tribunal Helmet","Sharpened Axe","Hotforge Mace","Lord Shield","Molten Shiv","Damascus Axe","Coldsteel Mace","Radiant Shield","Eloquent Rapier","Centurion Helmet"];
const OBSTR_BONUS = ["1.5x multiplier to Research EXP gain, and +2 Jelly slots","All Rank EXP gain is 1.35x higher for all of your Royal Guardian's Outposts, and +2 Jelly slots","All forms of Clearing Mobs in order to build Outposts on your Royal Guardian is 1.25x higher","All Royal Guardian Outposts in World 1 get +5 PTS","+1 Research Point","+1 Yellow PTS for Cooking Mastery","+15 Talent PTS specifically for the Royal Guardian Masterclass","All Optical Monocles generate 1.4x more Insight for your Research Observations","+25% Crystal Monster spawn chance, and 1.25x Minehead Currency gain","Boost your Damage dealt during Mr. Minehead's Depth Charge by 1.3x","+100% total Golden Food bonus","The first 5 upgrades in the Royal Armory are 50% cheaper","+1 maximum possible roll when rolling for new Observations","+1 Purple PTS for Cooking Mastery","1.05x Drop Rate","All Royal Guardian Outposts in World 2 get +4 PTS","3x more Stealth for all your Ninja Twins in Sneaking","Unlocks a new Atom, which boosts Bloodcell gain","All Sushi upgrades are 25% cheaper","1.2x artifact find chance","2.5x Bluefin Fish gains from Poppy","1.3x Spelunking POW","All Spelunk Shop upgrades are permanently 10% off","1.4x multiplier to Research EXP gain","Multiplies Bloodcell gain by 1.3x","All your Kaleidoscopes multiply surrounding Magnifiers and Monocles by +1% more than before","The first 10 upgrades in the Royal Armory are an extra 30% cheaper","All Summoning upgrades are 200% cheaper","All earned Emperor Bonuses are 1.02x bigger than before","When getting a new Tiny Cog, there's a 20% chance it'll be +1 Tier higher, up to T10","1.2x Class EXP gain","1.25x Grand Discovery Chance in Spelunking","All Royal Guardian Outposts in World 3 get +3 PTS","+1% higher Multi Meritocracy bonus","+1 more weekly Exotic Market purchases for Farming","+1 Regal Mob spawned from your Royal Guardian's 'Regal Intervention' effect","All your Prisma Bubbles give a 0.01x higher bonus than before","1.1x Total DMG","1.35x Spelunking POW","1.75x Tartar Fish gains from Poppy","Verminous rats in the Royal Castle have a +15% higher chance to drop Parchments of Enchantment","Your Royal Guardian's Support Camps provide +5% higher bonuses to connected Outposts","1.25x higher odds of getting new crowns for the Rat King in Gaming","All Royal Guardian Outposts in World 4 get +3 PTS","+1 slot unlock to use right here in Jelly Operator","+1 Golden Tile for Mr. Minehead's Depth Charge game","1.3x multiplier to Research EXP gain","+6% Multi Page Drop Chance while Spelunking for all characters","All Royal Guardian Outposts in World 5 get +3 PTS","+25 Max LV for all Divinity Blessings","All your Exalted Stamps give a 0.01x higher bonus than before","+200% total Golden Food bonus","All Royal Guardian Outposts in World 6 get +3 PTS","All Symbols in Sneaking have a 1.2x higher chance of being successful","1.6x multiplier to Research EXP gain","+5% Burger","+0.1% Chance for Royal Guardian 'Royal Intervention' effect to trigger","+1 Research Point","Bubba now produces 2.5x more Meat Slices","+20 Talent PTS specifically for the Royal Guardian Masterclass","Ribbons that are Tier 20 or above now give a +5% higher multiplier to meal bonus","All Royal Guardian Outposts in World 7 get +3 PTS","1.25x Class EXP gain","+25 Max LV for all Divinity Blessings","","","","","","","",""];
const SLOT_GROUPS = [[0,5,1],[5,4,1],[9,4,1],[13,3,1],[16,2,1],[18,5,1],[23,4,1],[27,4,1],[31,3,1],[34,2,1],[36,5,1],[41,4,1],[45,4,1],[49,3,1],[52,2,1],[54,7,1],[65,2,1],[67,1,4],[68,4,1],[72,3,2],[83,2,2],[86,2,2],[88,2,1],[106,2,1],[108,7,1],[119,2,1],[122,4,1],[126,5,1],[131,5,1],[136,4,1],[140,1,3],[141,1,3],[142,1,3],[143,1,3],[144,5,1],[149,5,1],[154,4,1],[162,5,1],[167,5,1],[172,4,1]];
const CELL_SHAPES = [[0],[0,1],[0,18,36],[0,1,-1,18,-18],[0,1,18,19],[0],[0,1,2,3,18,19,20,21,36,37,38,39,54,55,56,57],[-36,-19,-18,-17,-2,-1,0,1,2,17,18,19,36]];
const MINE_GRID = ["3,3","4,3","5,3","4,4","6,3","5,4","6,4","7,4","6,5","7,5","8,5","9,5","10,5","9,6","10,6","11,6","12,6"];
const SHAPES = [["Purple Diamond",25,0],["Blue Circle",15,0],["Green Microsquare",50,0],["Cyan Hexagon",20,1],["Golden Rectangle",20,0],["Orange Star",35,0],["Maroon Triangle",25,1],["White Moon",30,0],["Pink Heart",35,0],["Bat Symbol",60,0]];
const GRID_BASE = {"31":5,"47":1,"48":25,"49":5,"50":5,"51":5,"52":10,"67":25,"68":1,"69":50,"70":12,"71":1,"72":5,"86":20,"87":200,"88":50,"89":200,"90":1,"91":1,"92":25,"93":4,"94":1,"105":1,"106":25,"107":3,"108":25,"109":25,"110":50,"111":5,"112":5,"125":5,"126":3,"127":1,"128":10,"129":10,"130":5,"131":5,"132":5,"146":10,"147":25,"148":25,"149":15,"150":10,"151":25,"152":5,"164":8,"165":5,"166":15,"167":15,"168":1,"169":10,"170":50,"171":50,"172":25,"173":25,"185":5,"186":2,"187":10,"188":1,"189":25,"190":75,"191":10};
const MINE_QTY = [1,1,1,10,5,10,1,3,1,1,1,2,1,6,1,1,1,1,5,1,1,20,15,1,1,12,1,50,2];
const SUSHI_QTY = [1,50,200,1500,10000,50000,1,1,15,100,750,5000,25000,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,3,5,10,20,1,1,1,1,1,2,1,1,2,1];
const JELLY_QTY = [1,1,1,1,1,1,1,1,1,1,20,10,1,1,1,1,1,1,5,10,25,3,15,5,10,25,3,5,1,1,3,5,1,1,1,1,1,1,10,1];
// name, letter, base damage, base cooldown, passive
const CELLS = [['Amoeba', 'A', 1, 145, '+10% all cell damage'], ['Plasmid', 'P', 1.2, 60, '+15% all cell speed'], ['Ribosome', 'R', 12, 400, '+50% all cell damage'], ['Organelle', 'O', 6, 160, '+25% all cell speed, and 1.5x speed for cells it touches'], ['Immunoid', 'I', 20, 750, 'takes hits in Critical Condition and stuns'], ['Virus', 'V', 1, 200, 'each starred slot adds 0.1x damage'], ['Mitochondria', 'M', 2, 10, '1.5x all cell speed'], ['Gigacyst', 'G', 4, 20, '3x all cell damage']];
const CELL_ICON = ['Crystal1', 'Crystal2', 'Crystal3', 'Crystal4', 'Crystal5', 'Crystal6', 'ExpBalloon1', 'ExpBalloon3'];
const RING = [43, 44, 45, 46, 60, 65, 78, 83, 96, 101, 114, 119, 133, 134, 135, 136];
const BASE_SLOTS = [77, 95, 78, 96, 76, 94, 75, 93];
const KNOW_NAME = ['Bucks', 'Knowledge EXP', 'Chance of +1 tier when cooking', 'Fuel capacity', 'Fuel speed', 'Free shaker chance', 'Upgrade discount', 'Fuel multiplier', 'Plate effects', 'Fireplace effects', 'Perfecto odds'];
const POSTY = { 10: 'another Magnifier', 20: 'first grid shape', 30: 'another shape', 40: '2 lenses per observation', 50: 'another shape', 60: '+1 grid point every 10 levels', 70: '3 lenses per observation', 80: 'another shape', 90: 'shapes can be rotated', 100: 'another Magnifier', 110: 'another shape', 120: '4 lenses per observation', 130: 'another Magnifier', 140: 'another Magnifier' };
// [square, level to reach], in the order guides agree on: Research EXP first, then new systems, then lenses, then taste.
const GRID_ROUTE = [['Research EXP and rolls', [[110, 2], [129, 1], [90, 1], [70, 4], [89, 1], [50, 1], [51, 1], [31, 1], [52, 1], [72, 4], [52, 3], [112, 1], [111, 2], [71, 2]]], ['Open the trench systems', [[149, 1], [169, 1], [189, 1], [187, 1]]], ['Grow observation levels', [[91, 2], [92, 1], [93, 3], [94, 4], [90, 4], [91, 4], [92, 2]]], ['Boosts that grow every day', [[151, 2], [150, 2]]], ['New mechanics', [[106, 4], [87, 2], [86, 3], [88, 3], [108, 2], [109, 1], [49, 2], [105, 1]]], ['Trench income', [[129, 4], [148, 4], [147, 4], [167, 3], [146, 2], [189, 4], [188, 2], [186, 4], [185, 4], [187, 4]]], ['Legend Talents and Menagerie', [[130, 3], [131, 3], [132, 3], [152, 3], [164, 4], [165, 4]]], ['Side boosts', [[170, 3], [171, 4], [172, 2], [173, 1]]]];
const MINE_PRIO = [5, 22, 28, 10, 2, 8, 1, 3, 14, 16, 6, 0, 7, 25, 4, 21, 27, 15, 9, 11, 12, 13, 17, 18, 23, 24, 19, 20, 26];
const BUTTON_BONUS = [['Research EXP', 2], ['Minehead currency', 3], ['Sushi Bucks', 2], ['Artifact odds', 2], ['Masterclass drops', 4], ['Spelunking POW', 5], ['Cooking speed', 4], ['Crop evolution', 25], ['Class EXP', 5]];
// World 7 roads: map, destinations in portal order.
const ROADS = { 300: [-1, 301], 301: [302], 302: [303], 303: [307, 304], 304: [305], 305: [315, 306], 307: [310, 308], 308: [309], 310: [311], 311: [312], 315: [316], 316: [317], 317: [325, 318], 318: [319], 319: [320], 320: [321], 321: [322], 322: [323], 323: [324], 325: [326] };
const ROAD_MULTI = { 303: 5, 305: 2, 311: 6, 317: 6, 320: 5 };
const SPOT = { minehead: 316, glimbo: 317, sushi: 318, jelly: 319, button: 321 };

// ---- pictures: the system a bonus helps
const PICS = [[/depth charge|minehead|golden tile/i, 'CardsJ14'], [/research|observation|magnifier|monocle|kaleidoscope|insight/i, 'ClassIcons61'], [/sushi|bucks/i, 'CardsJ16'], [/jelly|bloodcell|organelle|operation/i, 'CardsJ17'], [/atom|collider/i, 'Refinery6'], [/summoning/i, 'ClassIcons59'], [/sneaking|ninja|stealth/i, 'ClassIcons58'], [/spelunk|amber|grand discovery|stamina|page/i, 'ClassIcons60'], [/royal|regal|outpost|marble|orblet|parchment/i, 'RGshard0'], [/crop|farming|megacrop|sticker|exotic|bean/i, 'ClassIcons57'], [/rat king|bits|palette|gaming|plant/i, 'ClassIcons56'], [/divinity|divinities|blessing|arctis/i, 'DivGod1'], [/sailing|artifact|captain|treasure|boat|maw/i, 'ClassIcons54'], [/breeding|pet|shiny/i, 'ClassIcons52'], [/lab exp/i, 'ClassIcons53'], [/cooking|meal|ribbon|burger|ladle|turkey/i, 'Ladle'], [/construction|shrine|cog|flaggy/i, 'ClassIcons49'], [/refinery|salt/i, 'Refinery1'], [/trapping|critter/i, 'ClassIcons48'], [/worship|soul|msa/i, 'ClassIcons50'], [/sigil|bubble|prisma|kruk/i, 'ClassIcons46'], [/stamp/i, 'StampA1'], [/poppy|fish/i, 'Fish1'], [/bubba|meat/i, 'Meatloaf'], [/golden food/i, 'FoodG1'], [/legend|talent/i, 'TalentPoint1'], [/vault/i, 'ResetFrag'], [/equinox|dream/i, 'StarfireBar'], [/hat rack|attire|clothing/i, 'EquipmentHats1'], [/drop rate/i, 'LootDice'], [/coin/i, 'Cash'], [/exp|lore/i, 'XP'], [/dmg|damage|pow/i, 'StampA2']];
const pic = (text, d = 'ClassIcons61') => PICS.find(([re]) => re.test(text || ''))?.[1] || d;
const MINE_ICON = ['StampA2', 'CardsJ14', 'ResetBox', 'CardsJ14', 'StampA2', 'Cash', 'FoodHealth1', 'StampA2', 'GoldBar', 'ExpBalloon1', 'Whetstone', 'ExpBalloon3', 'StarfireBar', 'StarfireBar', 'EquipmentHats5', 'EquipmentHats5', 'TestObj1', 'PlatBar', 'PlatBar', 'Whetstone', 'TixCol', 'StampA2', 'Cash', 'PremiumGem', 'PremiumGem', 'StampA2', 'ItemsCoupon1', 'StampA2', 'Cash'];

// ---- save lookups
function sp(x, i) { return x.list(x.s.Spelunk?.[i]); }
function res(x, i) { return x.list(x.s.Research?.[i]); }
function su(x, i) { return x.list(x.s.Sushi?.[i]); }
function clears(x) { return x.num(res(x, 7)[9]); }
function sushiTypes(x) { const l = su(x, 5); let n = 0; while (n < l.length && x.num(l[n], -1) >= 0) n++; return Math.min(n, SUSHI_NAMES.length); }
function tomeTotal(x) { let t = 0; for (let i = 0; x.tome(i); i++) t += x.num(x.tome(i).points); return t; }
const grid = (x, i) => x.num(res(x, 0)[i]);
const gridMax = (x, i) => x.num(x.C.grid?.[i]?.max, 1);
const gridReach = (x, i) => grid(x, i) > 0 || (i % 20 >= 9 && i % 20 <= 10 && i >= 100 && i <= 140) || grid(x, i - 20) > 0 || grid(x, i + 20) > 0 || (i % 20 > 0 && grid(x, i - 1) > 0) || (i % 20 < 19 && grid(x, i + 1) > 0);
const coord = (i) => `${String.fromCharCode(65 + (i % 20))}${12 - Math.floor(i / 20)}`;
const gname = (x, i) => x.C.grid?.[i]?.name || 'a square';
export const gpic = (x, i) => pic(gname(x, i) + ' ' + (x.C.grid?.[i]?.desc || ''));
const f = (x, v) => x.fmt(v);
const pl = (n, w, many = w + 's') => `${n} ${n === 1 ? w : many}`;
const cut = (t, n = 150) => (t.length <= n ? t : t.slice(0, Math.max(1, t.lastIndexOf(' ', n - 3))).replace(/[,.;:]$/, '') + '...');
const stop = (t) => (/[.!?]$/.test(t) ? t : t + '.');
const two = (v) => String(+(+v || 0).toFixed(2));
const pct = (v) => `${v >= 0.1 ? Math.round(v * 100) : +(v * 100).toFixed(1)}%`;
const resLv = (x) => x.maxOf(x.chars.map((c) => c.lv(20)));
const jellyHp = (n) => (n < JELLY_HP.length ? JELLY_HP[n] : 1e5 * 1.65 ** (n - 11) * (1 + 0.9 * Math.floor((n - 11) / 12)));
const jellyTime = (n) => 30 + 5 * Math.floor(n / 12);
const openObs = (lv) => (lv < 1 ? 0 : Math.min(43, 5 * Math.floor((lv + 10) / 10) - Math.floor(lv / 20) - Math.floor(lv / 30) - Math.floor(lv / 50)));
const OBS = (x) => x.list(x.w?.WORLD?.observations).slice(0, 43);
const mapName = (x, m) => x.w?.WORLD?.mapNames?.[m] || String(x.C.mapNames?.[m] || 'the map').replace(/_/g, ' ');
const mob = (x, m) => { const e = x.w?.outgoing?.('map:' + m, 'spawn')?.[0]; return e ? x.w.ref(e[2]) : null; };
// the lowest level that opens observation i (0-based)
const obsOpensAt = (i) => { for (let lv = 1; lv <= 140; lv++) if (openObs(lv) > i) return lv; return 140; };

// Where each character can walk in World 7, and the nearest one to a closed map.
function reach(x, c) {
  const open = new Set([300]), todo = [300];
  while (todo.length) {
    const m = todo.pop(), k = x.list(x.s[`KLA_${c.i}`]?.[m]);
    (ROADS[m] || []).forEach((to, p) => { if (to > 0 && !open.has(to) && k[p] != null && x.num(k[p], 1) <= 0) { open.add(to); todo.push(to); } });
  }
  return open;
}
function roadTo(target) {
  const path = []; let m = target;
  for (let g = 0; g < 15 && m !== 300; g++) { const from = Object.keys(ROADS).find((k) => ROADS[k].includes(m)); if (!from) return []; path.unshift([+from, ROADS[from].indexOf(m)]); m = +from; }
  return path;
}
function travel(x, target) {
  if (target < 300) return { all: true, who: x.chars, near: null, next: [] };
  const path = roadTo(target), rows = x.chars.filter((c) => x.s[`KLA_${c.i}`]).map((c) => {
    const open = reach(x, c), shut = path.filter(([from, p]) => !open.has(ROADS[from][p]));
    return { c, ok: !shut.length, at: shut[0]?.[0], left: shut[0] ? Math.max(0, x.num(x.list(x.s[`KLA_${c.i}`]?.[shut[0][0]])[shut[0][1]])) : 0, todo: shut.length };
  });
  const next = rows.filter((r) => !r.ok).sort((a, b) => a.todo - b.todo || a.left - b.left);
  return { all: rows.length > 0 && !next.length, who: rows.filter((r) => r.ok).map((r) => r.c), near: next[0] || null, next };
}
function goText(x, target) {
  if (target < 300) return 'Any character that has opened this map can go.';
  const t = travel(x, target);
  if (t.all) return 'All your characters can walk here.';
  if (t.who.length) return cut(`Can go: ${t.who.map((c) => c.name).join(', ')}`, 130);
  if (!t.near) return 'Open the portals from Shimmerfin Grove to get here.';
  return `Nobody yet. Nearest is ${t.near.c.name}: ${f(x, t.near.left)} kills left on ${mapName(x, t.near.at)}${t.near.todo > 1 ? `, then ${pl(t.near.todo - 1, 'more portal')}` : ''}.`;
}
// Steps that open one square of the grid when a system is still closed.
// Minehead, Sushi and Jelly open from the town once their square is bought; Glimbo must be visited.
const TOWN = { [SPOT.minehead]: 1, [SPOT.sushi]: 1, [SPOT.jelly]: 1 };
const townText = (x, map) => `Opens from Shimmerfin Grove once its square is bought, so nobody has to walk to ${mapName(x, map)}.`;
const where = (x, map, id, icon, name) => ({ type: 'places', title: 'Where', items: TOWN[map]
  ? [{ map: 300, icon, name: `${name}, from town`, state: 'ready', note: townText(x, map) }, { id, map, icon, name: `${name}, its own map`, state: 'open', note: `Its NPC stands here. ${goText(x, map)}` }]
  : [{ id, map, icon, name, state: 'open', note: goText(x, map) }] });
const closed = (x, sq, what, map) => ({ blocks: [{ type: 'steps', title: `How to open ${what}`, items: [
  { title: `Buy ${gname(x, sq)} on the Research grid (square ${coord(sq)})`, text: gridReach(x, sq) ? 'It touches a square you own, so any free grid point can buy it.' : 'Buy squares that touch it first. Open the desk in Shimmerfin Grove to see the grid.', state: grid(x, sq) ? 'done' : 'ready' },
  TOWN[map] ? { title: 'Open it from Shimmerfin Grove', text: townText(x, map), state: 'next' } : { title: `Go to ${mapName(x, map)}`, text: goText(x, map), state: 'next' }] }, where(x, map, undefined, mob(x, map)?.icon || 'ClassIcons61', what)] });

// ---- shop prices
const sushiReq = (t) => Math.floor(1 + Math.min(2, t) + Math.min(4, t) + 3 * t - Math.max(0, t - 4) - Math.max(0, t - 8) + Math.floor(t / 6) + Math.floor(t / 17));
const jellyReq = (p) => 15 + 2 * p + Math.floor(p / 15) - Math.floor(p / 11);
const mineReq = (i) => 1 + 3 * i + Math.floor(i / 3) + Math.floor(i / 11);
// a Menagerie doubler sits on this upgrade
const dbl = (x, row, i) => (sp(x, row).some((v) => x.num(v, -1) === i) ? 2 : 1);
const knowOne = (x, i, lv = su(x, 7), d = su(x, 5)) => Math.max(0, x.num(KNOW_VAL[KNOW_CAT[i] ?? 0]) * x.num(lv[i]) * Math.max(0, Math.min(2, 1 + x.num(d[i], -1))) * (1 + i / 30));
function know(x) {
  const t = Array(11).fill(0), lv = su(x, 7), d = su(x, 5);
  SUSHI_NAMES.forEach((_, i) => { t[KNOW_CAT[i] ?? 0] += knowOne(x, i, lv, d); });
  return t;
}
export function sushiShop(x) {
  const lv = su(x, 2), types = sushiTypes(x);
  const off = (types > 44 ? 0.5 : types > 26 ? 0.75 : 1) / (1 + (dbl(x, 52, 36) * x.num(lv[36])) / 100) / (clears(x) > 18 ? 1.25 : 1) / (1 + know(x)[6] / 100);
  return SUSHI_ORDER.map((id, p) => {
    const [name, max, exp, dn] = SUSHI[id], cur = x.num(lv[id]);
    const cost = (dn || 1) * (5 + p + Math.max(0, p - 1) ** 2) * (1.5 + Math.max(0, p - 3) / 16) ** Math.max(0, p - 4) * 1.3 ** Math.max(0, p - 20) * off * exp ** cur;
    return { id, name, max, cur, cost, req: sushiReq(p), open: true, qty: SUSHI_QTY[id] * cur * dbl(x, 52, id) };
  });
}
export function jellyShop(x) {
  const lv = res(x, 17), off = 1 / (1 + (dbl(x, 53, 34) * x.num(lv[34])) / 100);
  return JELLY_ORDER.map((id, p) => {
    const [name, max, exp, dn] = JELLY[id], cur = x.num(lv[id]);
    const cost = p === 0 ? 0 : Math.max(0.1, dn || 1) * (1 + p / 7) * (6 + 5 * p + p * p) * (1.4 + Math.max(0, p - 3) / 30) ** Math.max(0, p - 4) * 1.3 ** Math.max(0, p - 20) * off * exp ** cur;
    return { id, name, max, cur, cost, req: jellyReq(p), open: p === 0 || x.num(lv[JELLY_ORDER[p - 1]]) >= 1, qty: JELLY_QTY[id] * cur * dbl(x, 53, id) };
  });
}
// Later Minehead prices depend on a server value the save may lack: those have cost null.
export function mineShop(x) {
  const lv = res(x, 8), types = sushiTypes(x), server = x.num(x.s.servervars?.A_MineCost);
  const off = (types > 16 ? 0.5 : types > 1 ? 0.7 : 1) / (1 + (dbl(x, 51, 26) * x.num(lv[26])) / 100);
  return MINE.map(([name, max, exp], i) => {
    const cur = x.num(lv[i]);
    const cost = i <= 9 || server >= 1 ? (5 + i + Math.max(0, i - 2) ** 1.3) * 2 ** Math.max(0, i - 4) * (i <= 9 ? 1 : server ** (i - 9)) * off * exp ** cur : null;
    return { id: i, name, max, cur, cost, req: mineReq(i), open: true, qty: MINE_QTY[i] * cur * dbl(x, 51, i) };
  });
}
// Upgrades whose game text names a live number, in plain words.
const DESC_FIX = {
  mine: { 1: 'Raises the biggest Tile Number, a multiplier for your hit', 2: 'A bigger board, so more safe tiles per charge', 12: 'Multiplier Tiles: more damage this turn', 14: 'Reveal 3 Blue Crowns to multiply current damage', 16: 'Reveals a Depth Charge, with a 25% chance to break until your next turn', 17: 'Additive Tiles: more damage for the whole game', 20: 'Flags show how many charges surround a tile', 23: 'Better odds of Jackpot Tiles', 24: 'Jackpot Tiles reveal more tiles', 26: 'Every Minehead upgrade gets cheaper', 28: 'More currency per power of 10 of your best hit' },
  jelly: { 9: 'Lets you open more slots for cells', 10: 'Cells gain EXP when they attack, each LV is 1.01x damage', 12: 'Best DPS ever becomes a permanent Bloodcell multiplier', 15: 'Place more Virus Cells', 16: 'Fever tool: pick one effect for the whole operation', 17: 'More damage per cell LV', 23: 'Bloodcells for every damage dealt', 29: 'Steroid button: faster attacks for 5 seconds', 28: 'Each Amoeba hit makes all damage 1.01x for the rest of the run', 35: 'Click dead cells in Critical Condition to revive them', 36: 'Out of time, the fight goes on while your cells die one by one', 32: 'Damage for combined cell LVs', 33: 'Bloodcells for combined cell LVs', 34: 'Every Jelly upgrade gets cheaper', 38: 'Bloodcells every day, a share of your best operation' },
  sushi: { 6: 'Cook a higher tier directly, for more fuel', 8: 'Faster fuel', 14: 'Hot Plate: more Bucks for the sushi on it', 17: 'Once a day: every sushi may go up one tier', 18: 'Once a day: every sushi may become a Perfecto, which doubles its Knowledge bonus', 19: 'Once a day: one hour of Bucks from all sushi', 24: 'Blue fires: chance of +2 tiers on a merge', 30: 'All sushi generate more Bucks', 39: 'Merge chains build a combo, and your best one is a permanent Bucks multiplier', 41: 'Shows hourly Bucks, and raises all Bucks', 42: 'MOVE button: drag the plates themselves', 43: 'Shows tier numbers, and raises all Bucks', 15: 'Cold Plate: daily EXP for all lower tiers', 16: 'Milktoast Plate: daily EXP for the sushi on it', 22: 'Saffron Shaker pays more hours of Bucks', 25: 'Purple fires make Sparks, which boost every fire', 26: 'Pink fires: more Knowledge EXP', 27: 'Green fires: more Bucks', 28: 'Fuel above the cap turns into a Bucks bonus', 29: 'A merge also tiers up the lower sushi on its right', 36: 'Every Sushi upgrade gets cheaper', 37: 'New sushi give more EXP' },
};
const QTY = { mine: MINE_QTY, sushi: SUSHI_QTY, jelly: JELLY_QTY };
function effect(x, kind, r) {
  const fix = DESC_FIX[kind][r.id];
  if (fix) return fix;
  const raw = String(x.C[kind === 'mine' ? 'minehead' : kind]?.[r.id]?.desc || '').split(/(?<=[!.]) /)[0], q = r.qty || QTY[kind][r.id];
  const per = !r.qty && /[{}]/.test(raw) ? ' per LV' : '';
  return cut(raw.replace(/\{/g, f(x, q)).replace(/\}/g, two(1 + q / 100)).replace(/, and a unique.*/, '').replace(/\$\S*/g, 'more').replace(/[!.]$/, '') + per, 170);
}
const PREFIX = { mine: 'mineheadupgrade:MineheadUpg', sushi: 'sushiupgrade:SushiUpg', jelly: 'jellyupgrade:JellyUpg' };
function upTiles(x, kind, shop, have, lv, icon) {
  return shop.map((r) => {
    const maxed = r.cur >= r.max, early = r.req > lv, pay = r.cost != null && r.cost <= have;
    return { id: PREFIX[kind] + r.id, icon: icon(r), name: r.name, top: r.cur ? `LV ${r.cur}` : '', bottom: maxed ? 'Max' : early ? `Res ${r.req}` : r.cost == null ? '' : f(x, r.cost),
      state: maxed ? 'done' : early || !r.open ? 'locked' : pay ? 'ready' : 'open',
      note: `${stop(effect(x, kind, r))} LV ${r.cur}${r.max > 998 ? '' : ` of ${r.max}`}${maxed ? '' : early ? `. Opens at Research LV ${r.req}` : !r.open ? '. Buy the upgrade before it first' : r.cost == null ? '. Price shows in game' : `. Next costs about ${f(x, r.cost)}`}` };
  });
}
const buyable = (tiles) => tiles.filter((t) => t.state === 'ready');
const byTile = (shop, kind) => (t) => shop.find((r) => PREFIX[kind] + r.id === t.id);

// ---- Research: lenses
function lenses(x) {
  const raw = res(x, 5), out = [];
  for (let i = 0; i + 3 < raw.length; i += 4) if (x.num(raw[i + 2], -1) >= 0) out.push({ o: x.num(raw[i + 2]), t: x.num(raw[i + 3]) });
  return out;
}
const lensCap = (lv) => 1 + (lv >= 40) + (lv >= 70) + (lv >= 120);
const near8 = (a, b) => Math.abs(a - b) === 8 || (Math.abs(a - b) === 1 && Math.floor(a / 8) === Math.floor(b / 8));
const shapeOf = (x, i) => { const v = x.num(res(x, 1)[i], -1); return v >= 0 && SHAPES[v] ? v : -1; };
const shaped = (x, i) => (shapeOf(x, i) >= 0 ? 1 + SHAPES[shapeOf(x, i)][1] / 100 : 1);
const gridBonus = (x, i) => x.num(GRID_BASE[i]) * grid(x, i) * shaped(x, i);
function lensPlan(x) {
  const lv = resLv(x), l = lenses(x), ins = res(x, 4), found = res(x, 2), O = OBS(x), kal = (30 + gridBonus(x, 52) + gridBonus(x, 72) + (clears(x) > 25 ? 1 : 0)) / 100, g93 = gridBonus(x, 93);
  const base = (o) => ((4 + o / 2 + Math.floor(o / 4)) * (1 + o ** (1 + (o / 15) * 0.4) / 10) + o ** 1.5 + 1.5 * o) * (1 + (g93 * x.num(ins[o])) / 100);
  const multi = (o, ks) => 1 + kal * ks.filter((k) => near8(k, o)).length;
  const rate = (gl, ks) => gl.reduce((t, o) => t + base(o) * multi(o, ks), 0);
  const ok = O.map((_, i) => i).filter((i) => x.num(found[i]) >= 1 && x.num(O[i].lv) <= lv), cap = lensCap(lv);
  const G = l.filter((g) => g.t === 0).map((g) => g.o), M = l.filter((g) => g.t === 1).map((g) => g.o), K = l.filter((g) => g.t === 2).map((g) => g.o);
  const place = (ks) => {
    const gl = [];
    for (const o of ok.slice().sort((a, b) => base(b) * multi(b, ks) - base(a) * multi(a, ks))) for (let room = cap - ks.filter((k) => k === o).length; room > 0 && gl.length < G.length; room--) gl.push(o);
    return gl;
  };
  const value = (ks) => rate(place(ks), ks), fine = (ks) => ks.every((o) => ks.filter((k) => k === o).length <= cap);
  let ks = [];
  for (let n = 0; n < K.length; n++) { const opts = ok.map((o) => [...ks, o]).filter(fine).sort((a, b) => value(b) - value(a)); if (opts.length) ks = opts[0]; }
  for (let n = 0; n < ks.length; n++) for (const o of ok) { const t = ks.map((k, i) => (i === n ? o : k)); if (fine(t) && value(t) > value(ks)) ks = t; }
  const gl = place(ks), mk = new Map(ok.map((o) => [o, cap - ks.filter((k) => k === o).length - gl.filter((k) => k === o).length])), ms = [];
  for (const o of ok.slice().sort((a, b) => multi(b, ks) - multi(a, ks) || b - a)) while (ms.length < M.length && mk.get(o) > 0) { ms.push(o); mk.set(o, mk.get(o) - 1); }
  const now = rate(G.filter((o) => ok.includes(o)), K);
  return { n: l.length, G, K, M, cap, ok, gl, ks, ms, gain: now > 0 ? rate(gl, ks) / now - 1 : 0 };
}
const rolls = (x) => {
  const g31 = grid(x, 31), max = 100 + grid(x, 51) + (sushiTypes(x) > 30 ? 1 : 0) + (clears(x) > 12 ? 1 : 0), min = 1 + Math.min(x.num(x.o[514]) * g31, 25 * g31);
  return { max, min, odds: (t) => Math.max(0, Math.min(1, (max - Math.max(t, min) + 1) / Math.max(1, max - min + 1))) };
};
// The grid, its shapes and the lenses for the shape calculator. A square is worth covering when its text has a number that grows.
export function gridData(s, C) {
  const l = (v) => (Array.isArray(v) ? v : []), n = (v, d = 0) => (Number.isFinite(+v) ? +v : d), R = l(s.Research), lv = Math.max(0, ...Array.from({ length: s.charCount || 0 }, (_, c) => n(s[`Lv0_${c}`]?.[20])));
  if (lv < 1 || !l(R[0]).length) return null;
  const x = { C }, sq = {}, lens = l(R[5]), of = (t) => { const o = []; for (let i = 0; i + 3 < lens.length; i += 4) if (n(lens[i + 2], -1) >= 0 && n(lens[i + 3]) === t) o.push(n(lens[i + 2])); return o; };
  for (const i of Object.keys(GRID_BASE)) { const d = String(C.grid?.[i]?.desc || ''); sq[i] = { n: gname(x, i), at: coord(+i), base: n(GRID_BASE[i]), lv: n(R[0][i]), max: gridMax({ C, num: n }, i), boost: /[{}$^&]/.test(d), d, icon: gpic(x, i) }; }
  const owner = l(R[1]).map((v) => n(v, -1)), pos = l(R[6]).map((v) => n(v)), used = Math.max(-1, ...owner) + 1;
  const own = Math.min(10, Math.max(used, [20, 30, 50, 80, 110].filter((v) => lv >= v).length + (n(s.Spelunk?.[0]?.[7]) > 0 && lv >= 20 ? 1 : 0)));
  const found = l(R[2]).slice(0, openObs(lv)).filter((v) => n(v) >= 1).length, insight = l(R[4]).map((v) => n(v));
  return { lv, sq, owner, own, turn: lv >= 90, pos: Array.from({ length: 10 }, (_, k) => pos.slice(4 * k, 4 * k + 3)), glass: of(0), kal: of(2), insight, found, levels: insight.slice(0, openObs(lv)).filter((v) => v >= 1).reduce((a, b) => a + b, 0) };
}
const START = { type: 'steps', title: 'Start Research', items: [{ title: 'Talk to Toobus Goobus in Shimmerfin Grove', text: 'World 7 opens after the Emperor in World 6. The desk next to him is the Research screen.', state: 'ready' }] };

const researchBoard = {
  id: 'research', name: 'Research EXP and lenses', world: 7, icon: 'ClassIcons61', tagline: 'Every level opens upgrades in three systems', books: ['research'],
  how: [
    { title: 'Where', text: 'Click the desk in Shimmerfin Grove. Toobus Goobus there starts the skill when you reach World 7. EXP ticks by itself, at full rate only while the game is open.', icon: 'ClassIcons61' },
    { title: 'Magnifying Glass', text: 'Gives Research EXP. Drag it onto a found observation whose level you meet. Higher numbers pay far more, so stack glasses on your highest ones up to the limit per observation.', icon: 'ClassIcons61' },
    { title: 'Kaleidoscope', text: 'Gives nothing alone. It boosts every lens directly left, right, above and below it on the 8 wide board. Put it beside your best glasses, never alone in a corner.', icon: 'PremiumGem' },
    { title: 'Optical Monocle', text: 'Builds insight levels. Game Design 101 makes each level pay more EXP on that observation, Game Design 102 pays for the total, so cheap low ones count too.', icon: 'Crystal1' },
    { title: 'What multiplies it', text: "Takin' Notes on the grid, the first sushi (2x), Jelly clears 1, 24, 47 and 55, the Menagerie boost and the Button are separate multipliers. Shapes multiply the EXP squares they cover.", icon: 'XP' },
    { title: 'Offline', text: 'Offline pays only your AFK rate. Minehead opponents 2 and 11, sushi 5 and 25 and grid squares L7 and L9 raise it for Research, insight and Minehead currency together.', icon: 'Timecandy1' },
  ],
  sources: ['https://gameslikefinder.com/article/idleon-research-guide/', 'https://www.digitaltq.com/wiki/idleon/research-skill', 'https://idleontoolbox.com'],
  summary(x) {
    const lv = resLv(x);
    if (lv < 1) return { headline: 'Not started', sub: 'Talk to Toobus Goobus in Shimmerfin Grove', locked: true };
    const to = 10 * (Math.floor(lv / 10) + 1);
    return { headline: `Research LV ${lv}`, sub: POSTY[to] ? `LV ${to}: ${POSTY[to]}` : `Next bonus points at LV ${to}`, cur: lv % 10, goal: 10 };
  },
  build(x) {
    const lv = resLv(x);
    if (lv < 1) return { blocks: [START, { type: 'places', title: 'Where', items: [{ map: 300, icon: 'ClassIcons61', name: 'Research desk', state: 'ready' }] }] };
    const p = lensPlan(x), O = OBS(x), ins = res(x, 4);
    const lensBoard = (gl, ks, ms) => Array.from({ length: Math.ceil(Math.max(8, openObs(lv)) / 8) * 8 }, (_, i) => {
      if (!O[i]) return null;
      const n = (l) => l.filter((o) => o === i).length, t = [[n(gl), 'G'], [n(ks), 'K'], [n(ms), 'M']].filter((r) => r[0]).map(([k, c]) => `${k > 1 ? k : ''}${c}`).join(' ');
      return { id: 'observation:ResObs' + i, icon: mob(x, O[i].map)?.icon || 'ClassIcons61', name: `#${i + 1} ${O[i].name}`, text: t || `#${i + 1}`, state: t ? 'done' : p.ok.includes(i) ? 'open' : 'locked', note: `${p.ok.includes(i) ? `Insight LV ${x.num(ins[i])}` : x.num(res(x, 2)[i]) >= 1 ? `Found. Study at Research LV ${O[i].lv}` : `Not found yet, ${mapName(x, O[i].map)}`}${ks.some((q) => near8(q, i)) ? '. Boosted by a Kaleidoscope' : ''}` };
    });
    const opens = [['Minehead', mineShop(x), 'CardsJ14', 'mine'], ['Sushi', sushiShop(x), 'CardsJ16', 'sushi'], ['Jelly', jellyShop(x), 'CardsJ17', 'jelly']].flatMap(([sys, shop, icon, kind]) => shop.filter((r) => !r.cur && r.req > lv).map((r) => ({ at: r.req, id: PREFIX[kind] + r.id, icon, name: r.name, sys, note: effect(x, kind, r) })))
      .concat(Object.entries(POSTY).filter(([at]) => +at > lv).map(([at, t]) => ({ at: +at, icon: 'ClassIcons61', name: t[0].toUpperCase() + t.slice(1), sys: 'Research', note: 'Level reward' }))).sort((a, b) => a.at - b.at).slice(0, 24);
    const used = [...new Set(res(x, 1).map((v) => x.num(v, -1)))].filter((v) => v >= 0 && SHAPES[v]), own = Math.max([20, 30, 50, 80, 110].filter((v) => lv >= v).length + (x.num(sp(x, 0)[7]) > 0 && lv >= 20 ? 1 : 0), ...used.map((v) => v + 1), 0);
    const cover = (k) => res(x, 1).map((v, i) => (x.num(v, -1) === k && grid(x, i) > 0 ? i : -1)).filter((i) => i >= 0);
    return { blocks: [
      { type: 'stats', items: [{ label: 'Research LV', value: lv, icon: 'ClassIcons61' }, { label: 'Observations found', value: `${O.filter((_, i) => x.num(res(x, 2)[i]) >= 1).length} / 43`, sub: `${openObs(lv)} findable now` }, { label: 'Lenses placed', value: p.n, sub: `${p.G.length} glass, ${p.M.length} monocle, ${p.K.length} kaleidoscope` }, { label: 'Lenses per observation', value: p.cap, sub: lv < 40 ? 'Next at LV 40' : lv < 70 ? 'Next at LV 70' : lv < 120 ? 'Next at LV 120' : 'Max' }, { label: 'Total insight LV', value: x.sum(ins) }] },
      p.G.length && p.gain > 0.03 ? { type: 'grid', cols: 8, title: `Move your lenses like this: about +${Math.round(p.gain * 100)}% Research EXP`, note: 'G is a Magnifying Glass, K a Kaleidoscope, M a Monocle. Same lenses you own, estimate from the game formula.', cells: lensBoard(p.gl, p.ks, p.ms) } : { type: 'tips', items: [p.G.length ? { title: 'Your lenses are well placed', text: 'Moving the same Magnifying Glasses and Kaleidoscopes would gain less than 3% Research EXP.', tone: 'good' } : { title: 'No Magnifying Glass is placed', text: 'Drag your glasses onto your highest found observation.', tone: 'warn' }] },
      p.n ? { type: 'grid', cols: 8, title: 'Your lens board now', note: 'The board is 8 wide, as in game. Hover a spot for its insight level.', cells: lensBoard(p.G, p.K, p.M) } : null,
      { type: 'tiles', size: 'm', title: 'What your next Research levels open', note: 'The badge is the Research LV needed.', items: opens.map((o, i) => ({ id: o.id, icon: o.icon, name: o.name, top: `LV ${o.at}`, bottom: o.sys, state: i < 3 ? 'next' : 'open', note: `${o.sys}: ${o.note}` })) },
      { type: 'tiles', size: 'm', title: 'Grid shapes', note: 'A square is boosted by one shape only. Use Adjust Shapes, bottom left of the grid.', items: SHAPES.map(([name, b, per], i) => { const c = cover(i); return { icon: 'HoleGshape' + i, name, top: per ? `+${b}%` : `${two(1 + b / 100)}x`, bottom: i < own ? pl(c.length, 'square') : '', state: i < own ? (c.length ? 'done' : 'ready') : i === own ? 'next' : 'locked', note: i < own ? (c.length ? `Covers ${cut(c.map((q) => gname(x, q)).join(', '), 110)}` : 'You should own this shape, but it covers no leveled square') : `${per ? 'Also pays Research EXP per covered square. ' : ''}You get shapes in this order, one each at Research LV 20, 30, 50, 80 and 110, and from the Glitter End lore boss, the event shop, a Neonscale pet and a bundle` }; }) },
      { type: 'track', title: 'Level rewards', cur: lv, unit: 'Research LV', marks: Object.entries(POSTY).map(([at, label]) => ({ at: +at, label })) },
    ].filter(Boolean) };
  },
};

const observationsBoard = {
  id: 'observations', name: 'Observation locations', world: 7, icon: 'CardsJ1', tagline: 'All 43 spots, who can go and the roll you need', books: [],
  how: [
    { title: 'Find the shiny patch', text: 'Each observation is a shiny patch on one map. Walk any character to the map, click the patch and it rolls a number. Reach the number shown and it is found for the whole account.', icon: 'ClassIcons61' },
    { title: 'Which ones exist for you', text: 'Research LV decides how many can be found: more open at every tenth level. A patch above that limit cannot be found yet, so do not hunt it.', icon: 'XP' },
    { title: 'Rolls', text: 'You get a few rolls a day. Observationalistic (K8) adds one per level, sushi 3 adds 2 and an event shop item adds 3.', icon: 'LootDice' },
    { title: 'Better odds', text: 'Sharp Eye (L10) raises the highest roll, and so do sushi 31 and Jelly clear 13. Smart Eye (L11) raises your lowest roll after each fail until one succeeds.', icon: 'CardsJ16' },
    { title: 'Above 100', text: 'Later spots need 101 to 105. If your highest roll is lower, that spot is impossible: buy Sharp Eye before you spend rolls there.', icon: 'ItemsCoupon1' },
    { title: 'Found is not studied', text: 'Each spot also has a Research LV to study it. Until you have it, a lens there gives 0 EXP.', icon: 'ClassIcons61' },
  ],
  sources: ['https://www.digitaltq.com/wiki/idleon/research-skill', 'https://gameslikefinder.com/article/idleon-research-guide/'],
  summary(x) {
    const lv = resLv(x), got = (i) => x.num(res(x, 2)[i]) >= 1, n = OBS(x).filter((_, i) => got(i)).length, miss = OBS(x).slice(0, openObs(lv)).filter((_, i) => !got(i)).length;
    if (lv < 1) return { headline: 'Research not started', sub: 'Talk to Toobus Goobus in Shimmerfin Grove', locked: true };
    return { headline: `${n} / 43 found`, sub: miss ? `${miss} can be found right now` : openObs(lv) < 43 ? `Next ones open at Research LV ${obsOpensAt(openObs(lv))}` : 'All open', cur: n, goal: 43 };
  },
  build(x) {
    const lv = resLv(x), open = openObs(lv), R = rolls(x), found = res(x, 2), left = x.num(res(x, 7)[2]);
    const all = OBS(x).map((o, i) => {
      const got = x.num(found[i]) >= 1, ready = !got && i < open, can = R.max >= o.threshold;
      return { i, got, ready, map: o.map, id: 'observation:ResObs' + i, name: `#${i + 1} ${o.name}`, icon: mob(x, o.map)?.icon || 'ClassIcons61', x: o.x, y: o.y,
        state: got ? 'done' : ready ? (can && travel(x, o.map).who.length ? 'ready' : 'next') : 'locked',
        req: got ? (o.lv > lv ? `Found. Study at Research LV ${o.lv}` : '') : `Roll ${o.threshold}+${can ? `, about ${pct(R.odds(o.threshold))} per roll` : `, your highest roll is ${R.max}`}. ${ready ? '' : `Opens at LV ${obsOpensAt(i)}. `}Study at LV ${o.lv}`,
        note: got ? `${o.desc}.` : `${o.desc}. ${goText(x, o.map)}` };
    });
    const now = all.filter((p) => p.ready), soon = all.filter((p) => !p.got && !p.ready).slice(0, 5), top = new Set([...now, ...soon].map((p) => p.i));
    return { blocks: [
      { type: 'stats', items: [{ label: 'Found', value: `${all.filter((p) => p.got).length} / 43`, icon: 'ClassIcons61' }, { label: 'Findable at your level', value: open, sub: open < 43 ? `More at Research LV ${obsOpensAt(open)}` : 'All' }, { label: 'Your roll', value: `${R.min} to ${R.max}`, sub: 'Skill Mastery can add a little' }, { label: 'Rolls left in save', value: left, tone: now.length && left ? 'gold' : undefined }] },
      lv < 1 ? START : now.length ? { type: 'places', title: 'Go and roll these now', note: 'Rolls are shared by the account. The pin shows the spot on the map.', items: now } : { type: 'tips', items: [{ title: open >= 43 ? 'Every observation is found' : 'Nothing to hunt right now', text: open >= 43 ? 'Put lenses on the highest ones.' : `All ${open} spots your level allows are found. The next open at Research LV ${obsOpensAt(open)}.`, tone: 'good' }] },
      soon.length ? { type: 'places', title: 'Next to open', note: 'Get a character to these maps before the level arrives.', items: soon.map((p) => ({ ...p, state: obsOpensAt(p.i) === obsOpensAt(soon[0].i) ? 'next' : 'locked' })) } : null,
      { type: 'tiles', size: 's', title: 'All 43', note: 'Click one for its map.', items: all.map((p) => ({ id: 'map:' + p.map, icon: p.icon, name: p.name, top: p.i + 1, bottom: p.got ? 'Found' : `Roll ${OBS(x)[p.i].threshold}`, state: p.state, note: `${mapName(x, p.map)}. Study at Research LV ${OBS(x)[p.i].lv}` })) },
      { type: 'places', title: 'Every other location', items: all.filter((p) => !top.has(p.i)) },
    ].filter(Boolean) };
  },
};

function nextSquares(x) {
  const out = [], done = new Set();
  for (const [, l] of GRID_ROUTE) for (const [i, goal] of l) { const g = Math.min(goal, gridMax(x, i)); if (GRID_BASE[i] && !done.has(i) && grid(x, i) < g && gridReach(x, i)) { done.add(i); out.push({ i, goal: g }); } }
  return out;
}
const gridText = (x, i) => {
  const l = Math.max(1, grid(x, i)), v = x.num(GRID_BASE[i]) * l * shaped(x, i);
  return String(x.C.grid?.[i]?.desc || '').split(/ ?@ ?/).map((t) => t.split(/(?<=[.!]) /).filter((q) => q && !/[$^&<]/.test(q)).join(' ')).join(' ').replace(/\{/g, two(v)).replace(/\}/g, two(1 + v / 100)).replace(/\|/g, l).trim() || 'Effect shows in game';
};
// grid points that come from Research LV alone ("Grid_PTSearned")
const lvPts = (x, L) => L + Math.floor(L / 10) * (1 + (L >= 60 ? 1 : 0) + grid(x, 50));
const gridBoard = {
  id: 'research-grid', name: 'Research grid', world: 7, icon: 'ClassIcons61', tagline: 'The real grid, with the order to fill it', books: [],
  how: [
    { title: 'How points work', text: 'You get 1 grid point per Research LV plus extra every tenth level. A square can be bought when it touches one you own or sits in the free middle (J and K, rows 6 and 7).', icon: 'ClassIcons61' },
    { title: 'First: Research EXP', text: "All Night Studying, Takin' Notes, Pts Every Ten and Kaleidoscope come first, because every level pays you another point.", icon: 'XP' },
    { title: 'Then: open systems', text: 'One point each in J6 Minehead, J5 Glimbo, J3 Sushi and H3 Jelly opens a whole system. Their later levels can wait.', icon: 'CardsJ14' },
    { title: 'Then: observation levels', text: 'L8 Optical Monocle, M8, N8 and O8 turn insight levels into Research EXP.', icon: 'Crystal1' },
    { title: 'After that it is taste', text: 'Forever boosts (K5, L5) grow every day, so buy them early. Legend Fevers, Menagerie and trench income depend on what you push.', icon: 'TalentPoint1' },
    { title: 'Boosters, not unlocks', text: 'Palettable Crowns, Better Button and Stickery Crowns only multiply what you already have. Do not buy them expecting a new feature.', icon: 'ItemsCoupon1' },
  ],
  sources: ['https://gameslikefinder.com/article/idleon-research-guide/', 'https://www.digitaltq.com/wiki/idleon/research-skill'],
  summary(x) {
    if (resLv(x) < 1) return { headline: 'Research not started', sub: 'Talk to Toobus Goobus in Shimmerfin Grove', locked: true };
    const n = nextSquares(x)[0], spent = x.sum(res(x, 0));
    return { headline: `${spent} points spent`, sub: n ? `Next: ${gname(x, n.i)} ${grid(x, n.i)}/${n.goal}` : 'The route is finished', cur: spent, goal: Object.keys(GRID_BASE).reduce((t, i) => t + gridMax(x, +i), 0) };
  },
  build(x) {
    const lv = resLv(x), spent = x.sum(res(x, 0)), next = nextSquares(x), order = new Map(next.map((n, k) => [n.i, k]));
    if (lv < 1) return { blocks: [START] };
    const known = lv + Math.floor(lv / 10) * (1 + (lv >= 60 ? 1 : 0) + grid(x, 50)) + (sushiTypes(x) > 3 ? 2 : 0) + (sushiTypes(x) > 13 ? 1 : 0) + (clears(x) > 4 ? 1 : 0) + (clears(x) > 57 ? 1 : 0) + x.num(x.s.TaskZZ2?.[6]?.[3]), free = known - spent;
    const cells = [];
    for (let r = 1; r <= 9; r++) for (let c = 4; c <= 14; c++) {
      const i = r * 20 + c;
      if (!GRID_BASE[i]) { cells.push(null); continue; }
      const cur = grid(x, i), max = gridMax(x, i), k = order.get(i), sh = shapeOf(x, i);
      cells.push({ id: 'researchsquare:ResGrid' + i, icon: gpic(x, i), name: `${coord(i)} ${gname(x, i)}`, text: `${cur}/${max}`, cur, goal: max, state: cur >= max ? 'done' : k != null && k < 1 ? 'ready' : k != null && k < 6 ? 'next' : gridReach(x, i) ? 'open' : 'locked', note: cut(`${gridText(x, i)}${sh >= 0 ? ` Covered by ${SHAPES[sh][0]}.` : ''}`, 230) });
    }
    let first = true;
    const steps = GRID_ROUTE.map(([title, list]) => {
      const left = list.filter(([i, g], k) => GRID_BASE[i] && !list.slice(k + 1).some(([j]) => j === i) && grid(x, i) < Math.min(g, gridMax(x, i))), state = !left.length ? 'done' : first ? 'ready' : 'open';
      if (left.length) first = false;
      return { title: state === 'ready' ? `Spend grid points: ${title}` : title, state, text: left.length ? cut(left.map(([i, g]) => `${coord(i)} ${gname(x, i)} ${grid(x, i)}/${Math.min(g, gridMax(x, i))}`).join(', '), 250) : 'All at the recommended level.' };
    });
    return { blocks: [
      { type: 'stats', items: [{ label: 'Points spent', value: spent, icon: 'ClassIcons61' }, free > 0 ? { label: 'Unspent, at least', value: free, tone: 'gold', sub: 'From sources the save shows' } : { label: 'Unspent', value: 'See the desk', sub: 'Pets, events and artifacts add more' }, { label: 'Next level pays', value: pl(lvPts(x, lv + 1) - lvPts(x, lv), 'point'), sub: lv < 60 ? `LV 60 pays ${lvPts(x, 60) - lvPts(x, 59)}, it adds 1 for every past tenth` : `Tenth levels pay ${lvPts(x, 70) - lvPts(x, 69)}` }, { label: 'Squares opened', value: `${Object.keys(GRID_BASE).filter((i) => grid(x, +i) > 0).length} / ${Object.keys(GRID_BASE).length}` }] },
      next.length ? { type: 'tiles', size: 'm', title: 'Buy next, in this order', note: 'Only squares you can reach now.', items: next.slice(0, 8).map((n, k) => ({ id: 'researchsquare:ResGrid' + n.i, icon: gpic(x, n.i), name: gname(x, n.i), top: coord(n.i), cur: grid(x, n.i), goal: n.goal, state: k ? 'next' : 'ready', note: cut(gridText(x, n.i), 200) })) } : null,
      { type: 'grid', cols: 11, title: 'Your grid', note: 'Columns E to O, rows 11 down to 3, as in game. Hover a square for its effect.', cells },
      { type: 'steps', title: 'The whole route', items: steps },
    ].filter(Boolean) };
  },
};

// ---- Minehead
const mineHp = (x, t) => { const sv = x.num(x.s.servervars?.A_MineHP); return t > 9 && sv < 1 ? null : (5 + 2 * t + t * t) * 1.8 ** t * 1.85 ** Math.floor(Math.max(0, t - 4) / 3) * 4 ** Math.floor(Math.max(0, t - 5) / 7) * Math.max(1, sv) ** Math.max(0, t - 9); };
// Minehead My Beloved (legend talent 40) removes up to 3; superbit, jade and cloud are not in the save view
const mineCut = (x) => Math.min(3, Math.ceil(x.num(sp(x, 18)[40]) / 2));
const mineCharges = (t, cut = 0) => Math.min(40, Math.max(1, 1 - cut + Math.floor(t / 3) + Math.floor(t / 7) + Math.floor(t / 13) + Math.min(1, Math.floor(t / 15)) + Math.floor(t / 17)));
const oppName = (t) => OPP_NAMES[OPPONENTS[t]] || `Opponent ${t + 1}`;
const mineheadBoard = {
  id: 'minehead', name: 'Minehead (Depth Charge)', world: 7, icon: 'CardsJ14', tagline: 'Each opponent beaten is a permanent bonus', books: ['tome:110'],
  how: [
    { title: 'Open it', text: 'Buy Mr Minehead Linguistics (J6) on the Research grid. Minehead stands on Minefield, but once the square is bought you can open the game from Shimmerfin Grove.', icon: 'CardsJ14' },
    { title: 'A turn', text: 'Reveal tiles, then attack. Number tiles raise the hit, a depth charge costs a life. It is not Minesweeper: the numbers are damage, not hints.', icon: 'StampA2' },
    { title: 'Safe play', text: 'With nothing left to protect you, reveal one tile and attack. The risk grows with every blind click, because charges stay while safe tiles run out.', icon: 'FoodHealth1' },
    { title: 'Big hit play', text: 'With a Block: click blind until a charge eats the Block, then click every Golden Tile (always safe) and attack. That is how big opponents fall.', icon: 'GoldBar' },
    { title: 'Upgrades', text: 'Miney Farmey I first, always. Then Boom Blocker, Grid Expansion, Golden Tiles, Numbahs, Bettah Numbahs, Triple Crown Hunter, Legal Cheating Button, then lives and damage.', icon: 'Cash' },
    { title: 'Fewer charges', text: 'The Less Charge superbit, Depth Charge Disposal in the Jade Emporium and an Equinox cloud each remove one charge per board. Legend Talent Minehead My Beloved removes up to 3.', icon: 'ClassIcons56' },
    { title: 'Currency', text: 'Comes per hour, offline at your Research AFK rate. Sushi 13 (1.5x), opponent 7 (1.5x), the Silicon atom, grid I5 and H5 and W7 merits raise it. Sushi 2 and 17 make upgrades cheaper.', icon: 'Cash' },
  ],
  sources: ['https://gameslikefinder.com/article/idleon-minehead-guide/', 'https://idleontoolbox.com'],
  summary(x) {
    const t = x.num(res(x, 7)[4]);
    if (!grid(x, 129) && !t) return { headline: 'Locked', sub: 'Buy Mr Minehead Linguistics (J6) on the grid', locked: true };
    return { headline: `${t} of 32 beaten`, sub: t < 32 ? `Next ${oppName(t)}, ${pl(x.num(res(x, 7)[8]), 'try', 'tries')} left` : 'All beaten', cur: t, goal: 32 };
  },
  build(x) {
    if (!grid(x, 129) && !x.num(res(x, 7)[4])) return closed(x, 129, 'Minehead', SPOT.minehead);
    const t = x.num(res(x, 7)[4]), have = x.num(res(x, 7)[5]), hit = x.num(res(x, 7)[6]), tries = x.num(res(x, 7)[8]), lv = resLv(x), up = res(x, 8), hp = mineHp(x, t);
    const shop = mineShop(x), tiles = upTiles(x, 'mine', shop, have, lv, (r) => MINE_ICON[r.id]), row = byTile(shop, 'mine'), rank = (r) => MINE_PRIO.indexOf(r.id);
    const [cols, rows] = (MINE_GRID[Math.min(16, Math.max(0, Math.floor(x.num(up[2]))))]).split(',').map(Number), T = cols * rows, gold = shop[8].qty + (clears(x) > 45 ? 1 : 0), block = shop[10].qty, M = mineCharges(t, mineCut(x)), hits = hp && hit > 0 ? Math.max(1, Math.ceil(hp / hit)) : 0;
    const odds = []; let p = 1;
    for (let n = 1; n <= Math.min(8, T - M - 1); n++) { p *= (T - M - n + 1) / (T - n + 1); odds.push({ label: pl(n, 'blind click'), cur: Math.round(p * 100), goal: 100, icon: 'CardsJ14', note: p >= 0.7 ? 'Fine even without a Block' : p >= 0.4 ? 'Only with a Block or lives to spare' : 'Expect a charge', state: p >= 0.7 ? 'ready' : 'open' }); }
    const buy = buyable(tiles).sort((a, b) => rank(row(a)) - rank(row(b))), save = shop.filter((r) => r.cur < r.max && r.req <= lv && r.cost != null && r.cost > have && r.cost < 200 * Math.max(1, have)).sort((a, b) => rank(a) - rank(b))[0];
    return { blocks: [
      { type: 'stats', items: [{ label: 'Opponents beaten', value: `${t} / 32`, icon: 'CardsJ14' }, { label: 'Tries left in save', value: tries, sub: `${3 + grid(x, 147)} a day`, tone: tries ? 'gold' : undefined }, { label: 'Mine currency', value: have, icon: 'Cash' }, { label: 'Best hit ever', value: hit }, { label: 'Lives', value: 3 + shop[6].qty, sub: `${pl(block, 'Block')}, ${pl(gold, 'Golden Tile')}` }, { label: 'Board', value: `${cols} x ${rows}`, sub: `Biggest number ${Math.round(2 + shop[1].qty + Math.min(1, Math.floor((shop[1].qty + 1) / 9)))}` }] },
      t < 32 ? { type: 'steps', title: `Beat ${oppName(t)} next`, items: [
        { title: `${oppName(t)}${hp ? `: about ${f(x, hp)} HP` : ''}`, state: 'next', text: `${hits ? `Your best hit ever is ${f(x, hit)}, so about ${f(x, hits)} such ${hits === 1 ? 'hit' : 'hits'}. ` : ''}Up to ${M} depth charges in ${T} tiles. Reward: ${OPP_REWARD[t] || 'nothing yet'}.` },
        { title: tries ? 'Play your Depth Charge tries' : 'How to play a turn', state: tries ? 'ready' : 'open', text: `${block ? 'Reveal until a charge spends your Block, then Golden Tiles, then attack.' : gold ? 'Reveal a few tiles, then Golden Tiles, then attack.' : 'Reveal one tile, then attack.'}${gold || block ? ' Golden Tiles are per game, so use them in the turn where you already hold good numbers.' : ''}` },
        { title: 'Out of Blocks and Golden Tiles: one tile, attack, repeat', state: 'open', text: 'Use the odds below instead of guessing.' },
        save ? { title: `Save for ${save.name}`, state: 'open', text: `It costs about ${f(x, save.cost)} and you hold ${f(x, have)}.` } : null].filter(Boolean) } : { type: 'tips', items: [{ title: 'Every opponent is beaten', text: 'Extra hits only raise your record.', tone: 'good' }] },
      buy.length ? { type: 'tiles', size: 'm', title: 'Buy now, best first', note: `You hold ${f(x, have)}. Talk to Minehead and open upgrades.`, items: buy.slice(0, 8) } : null,
      odds.length ? { type: 'bars', title: 'How greedy can you be: chance that all clicks are safe', note: `At worst ${M} charges in ${T} tiles. ${mineCut(x) ? `Minehead My Beloved already removes ${mineCut(x)}. ` : ''}The Less Charge superbit, Depth Charge Disposal (jade) and an Equinox cloud each remove one more, so real odds can be better.`, items: odds } : null,
      { type: 'tiles', size: 'm', title: 'All opponents and what each one gives', items: OPPONENTS.map((_, k) => ({ id: 'mineheadopponent:MineheadOpp' + k, icon: pic(OPP_REWARD[k], 'CardsJ14'), name: oppName(k), top: `#${k + 1}`, bottom: k < t ? 'Beaten' : mineHp(x, k) ? f(x, mineHp(x, k)) : '', state: k < t ? 'done' : k === t ? 'next' : 'locked', note: OPP_REWARD[k] || 'No bonus in the game yet' })) },
      { type: 'tiles', size: 'm', title: 'All upgrades', note: 'The small text is the price, or the Research LV that opens it.', items: tiles },
      where(x, SPOT.minehead, 'npc:Minehead', 'CardsJ14', 'Minehead'),
    ].filter(Boolean) };
  },
};

// ---- Sushi Station
const fuelCost = (t) => (t === 5 ? 176 : 10 * 1.83 ** t - t * t);
const SLOT = ['Plate', 'Hot Plate', 'Cold Plate', 'Milktoast Plate'], SLOT_L = ['', 'H', 'C', 'M'], FIRE = { 0: 'Charcoal', 1: 'Barium', 4: 'Potassium' };
const SUSHI_ICON = { 0: 'ResetBox', 6: 'Ladle', 7: 'Ladle', 13: 'TalentBook1', 14: 'LavaA1', 15: 'SnowA1', 16: 'Ladle', 17: 'Refinery1', 18: 'Refinery2', 19: 'Refinery3', 39: 'ExpBalloon1', 42: 'TestObj1' };
const sushiIcon = (r) => SUSHI_ICON[r.id] || (/fuel/i.test(r.name) ? 'OilBarrel2' : /fire|lighter|heat/i.test(r.name) ? 'LavaA1' : /shak|saffron/i.test(r.name) ? 'Refinery1' : /sear/i.test(r.name) ? 'TalentBook1' : 'Cash');
const sushiBoard = {
  id: 'sushi', name: 'Sushi Station', world: 7, icon: 'CardsJ16', tagline: 'Every new sushi is a permanent bonus', books: ['tome:116'],
  how: [
    { title: 'Open it', text: 'Buy Sushi Station Linguistics (J3) on the Research grid. The knife stands on Sushi Perimeter, past Glimbo, but once the square is bought the station opens from Shimmerfin Grove.', icon: 'CardsJ16' },
    { title: 'Cook and merge', text: 'Click the fuel bar to cook. Two equal sushi merge into the next tier. One tier higher costs 1.83x fuel but replaces 2 cooks, so cook the highest tier your fuel bar can hold.', icon: 'Ladle' },
    { title: 'A new tier', text: 'The first time you make a tier you keep its bonus for good and get 1.10x Bucks. Leave your top sushi on the board: it is half of the next tier.', icon: 'CardsJ16' },
    { title: 'Plates', text: 'Hot Plates raise Bucks: best sushi go there. Cold Plates give daily EXP to all lower sushi, Milktoast to the one on it. Sushi Slots are simply more room to merge.', icon: 'ResetBox' },
    { title: 'Fireplaces', text: 'A fire works for the column above it. Charcoal: fuel, the AFK default. Barium: Bucks. Copper: chance of +2 tiers while merging. Lithium: Knowledge EXP. Potassium: Sparks that boost all fires.', icon: 'LavaA1' },
    { title: 'Shakers', text: 'Salt when fuel is empty and the board is full: each sushi may tier up. Pepper on a board full of sushi you want to Perfecto. Saffron pays an hour of Bucks. Unused uses are kept.', icon: 'Refinery1' },
    { title: 'Knowledge and Perfecto', text: 'Making a sushi gives its Knowledge EXP. It turns into levels only when you open the Knowledge tab. A Perfecto doubles that bonus, and low tiers Perfecto far more easily.', icon: 'TalentBook1' },
  ],
  sources: ['https://www.digitaltq.com/wiki/idleon/sushi-station', 'https://idleontoolbox.com'],
  summary(x) {
    const n = sushiTypes(x);
    if (!n && !grid(x, 189)) return { headline: 'Locked', sub: 'Buy Sushi Station Linguistics (J3) on the grid', locked: true };
    return { headline: `${n} / ${SUSHI_NAMES.length} sushi made`, sub: n < SUSHI_NAMES.length ? `Next: ${SUSHI_NAMES[n]}` : 'All made', cur: n, goal: SUSHI_NAMES.length };
  },
  build(x) {
    const n = sushiTypes(x), all = SUSHI_NAMES.length;
    if (!n && !grid(x, 189)) return closed(x, 189, 'Sushi Station', SPOT.sushi);
    const slots = su(x, 0), eff = su(x, 1), fire = su(x, 3), fuel = Math.max(0, x.num(su(x, 4)[0])), bucks = x.num(su(x, 4)[3]), combo = x.num(su(x, 4)[8]), lv = resLv(x), shop = sushiShop(x), ups = su(x, 2), K = know(x), klv = su(x, 7), perf = su(x, 5);
    const ids = Array.from({ length: 120 }, (_, i) => i), tier = (i) => x.num(slots[i], -1), kind = (i) => x.num(eff[i], -1), fireAt = (i) => x.num(fire[i % 15], -1), board = ids.filter((i) => tier(i) >= 0), owned = ids.filter((i) => kind(i) >= 0);
    const q6 = (l) => l.reduce((t, i) => t + shop.find((r) => r.id === i).qty, 0), steps = (l) => l.reduce((t, i) => t * (1 + x.num(ups[i]) / 100), 1), eff9 = 1 + K[9] / 100, heat = owned.filter((i) => fireAt(i) === 0 && tier(i) >= 0).reduce((t, i) => t + (tier(i) + 1) * eff9, 0);
    const cap = Math.max(fuel, (200 + K[3]) * (1 + q6([1, 2, 3, 4, 5]) / 100) * steps([2, 3, 4, 5])), perHr = 50 * (1 + q6([8, 9, 10, 11, 12]) / 100) * (1 + heat / 100) * (1 + K[4] / 100) * [27, 36, 45].reduce((t, i) => t * (1 + knowOne(x, i) / 100), 1) * steps([9, 10, 11, 12]);
    const goal = 2 ** n, worth = board.reduce((t, i) => t + 2 ** Math.min(tier(i), n), 0), missing = Math.max(0, goal - worth), cooks = (t) => Math.ceil(missing / 2 ** t);
    const cook = Math.max(0, Math.min(n - 1, Math.round(shop.find((r) => r.id === 6).qty))), most = (v) => Array.from({ length: cook + 1 }, (_, t) => t).filter((t) => fuelCost(t) <= v).pop() ?? 0, pay = most(fuel), full = most(cap);
    const order = board.slice().sort((a, b) => tier(b) - tier(a)), hot = owned.filter((i) => kind(i) === 1), top = order.slice(0, hot.length), bad = top.filter((i) => kind(i) !== 1 && kind(i) >= 0), label = (i) => `${SUSHI_NAMES[tier(i)] || 'Sushi'} (tier ${tier(i) + 1})`;
    const cells = ids.map((i) => { const e = kind(i), t = tier(i); if (e < 0 && t < 0) return null; return { icon: t >= 0 ? pic(SUSHI_BONUS[t], 'CardsJ16') : '', name: t >= 0 ? `${SUSHI_NAMES[t] || 'Sushi'}, tier ${t + 1}` : `Empty ${SLOT[e] || 'Plate'}`, id: t >= 0 ? 'sushi:Sushi' + t : undefined, text: `${SLOT_L[e] || ''}${t >= 0 ? t + 1 : ''}` || ' ', state: bad.includes(i) ? 'ready' : t >= 0 ? 'done' : e === 1 ? 'next' : 'open', note: `${SLOT[e] || 'Plate'}${fireAt(i) >= 0 ? `, above a ${FIRE[fireAt(i)] || 'Copper or Lithium'} fire` : ''}${bad.includes(i) ? '. One of your best, move it to a Hot Plate' : ''}` }; });
    const fires = ids.slice(0, 15).map((c) => { const t = fireAt(c); return t < 0 ? null : { name: `${FIRE[t] || 'Copper or Lithium'} fire`, icon: 'LavaA1', text: 'fire', state: 'next', note: `Works for this column${t === 0 ? `. +${board.filter((i) => i % 15 === c).reduce((q, i) => q + tier(i) + 1, 0)}% fuel now, before boosts` : ''}` }; });
    const tiles = upTiles(x, 'sushi', shop, bucks, lv, sushiIcon), row = byTile(shop, 'sushi'), ready = buyable(tiles).sort((a, b) => (row(b).max === 1) - (row(a).max === 1) || row(a).cost - row(b).cost);
    const cols = fire.slice(0, 15).filter((v) => x.num(v, -1) >= 0).length, coldHot = hot.filter((i) => fireAt(i) < 0).length, bare = owned.filter((i) => fireAt(i) === 0 && tier(i) < 0).length, mitt = x.num(ups[42]) > 0, fillT = Math.max(0, n - 10), boost = (1 + (heat + bare * (fillT + 1) * eff9) / 100) / (1 + heat / 100), price = (bare * 2 ** fillT) / goal;
    return { blocks: [
      { type: 'stats', items: [{ label: 'Sushi made', value: `${n} / ${all}`, icon: 'CardsJ16' }, { label: 'Bucks', value: bucks, icon: 'Cash' }, { label: 'Fuel stored', value: fuel, icon: 'OilBarrel2', sub: `Cap at least ${f(x, cap)}, ${f(x, perHr)} an hour` }, { label: 'Plates', value: owned.length, sub: `${hot.length} hot, ${pl(cols, 'fireplace')}` }, { label: 'Best combo', value: combo, sub: combo < 1500 ? 'Second bonus starts at 1,500' : 'Past 1,500, where it keeps paying' }, { label: 'Perfectos', value: perf.filter((v) => x.num(v, -1) >= 1).length }] },
      n < all ? { type: 'steps', title: `Make sushi ${n + 1}: ${SUSHI_NAMES[n]}`, items: [
        { title: `Reward: ${SUSHI_BONUS[n]}`, state: 'next', text: `Your board already holds ${Math.min(99, Math.floor((worth / goal) * 100))}% of it, counting each sushi as two of the tier below.` },
        missing > 0 ? { title: `Wait for a full fuel bar, then cook tier ${full + 1}, ${SUSHI_NAMES[full]}`, state: fuel >= cap * 0.95 ? 'ready' : 'next', text: `About ${f(x, cooks(full))} cooks and ${f(x, cooks(full) * fuelCost(full))} fuel are left${perHr > 0 ? `, at most ${f(x, Math.ceil((cooks(full) * fuelCost(full)) / perHr))} hours of fuel` : ''}. Salt, Quality Freshness and bundles make it less. Stored fuel pays tier ${pay + 1} right now.` } : { title: 'Merge what is on the board', state: 'ready', text: 'You have enough sushi to reach it now.' },
        { title: 'Merge lowest pairs first and keep a free plate', state: 'open', text: `${owned.length - board.length} of ${owned.length} plates are empty. Cooking ends a combo, so cook a full board first, then merge it all in one go.` },
        x.num(ups[17]) ? { title: 'Salt Shaker: fuel at 0 and the board full', state: 'open', text: 'Every sushi gets a chance to go up one tier.' } : null].filter(Boolean) } : null,
      n < all ? { type: 'bars', title: 'Progress to the next sushi', items: [{ icon: 'CardsJ16', label: SUSHI_NAMES[n], cur: Math.min(100, Math.floor((worth / goal) * 1000) / 10), goal: 100, note: 'Percent of the sushi needed, if everything on the board merged' }] } : null,
      owned.length ? { type: 'grid', cols: 15, title: 'Your board', note: 'Numbers are tiers. H is a Hot Plate, C Cold, M Milktoast. The last row is your fireplaces.', cells: [...cells, ...fires] } : null,
      bad.length || coldHot || bare ? { type: 'steps', title: 'Layout before you go AFK', items: [
        bad.length ? { title: `Put ${label(bad[0])} on a Hot Plate`, state: 'ready', text: cut(`Your best sushi that miss one: ${[...new Set(bad.map(label))].map((n) => { const k = bad.filter((b) => label(b) === n).length; return k > 1 ? `${k}x ${n}` : n; }).join(', ')}.`, 220) } : null,
        coldHot && cols && mitt ? { title: 'Drag Hot Plates into fireplace columns', state: 'next', text: `${coldHot} of your ${hot.length} Hot Plates stand over no fire. With Movement Mittens (the MOVE button) you can drag plates, so one sushi earns both bonuses.` } : null,
        bare && n ? { title: `Fill the ${pl(bare, 'empty plate')} above your Charcoal fires`, state: 'ready', text: `Charcoal pays fuel per tier of every sushi above it. Tier ${fillT + 1} sushi there would make fuel about ${two(boost)}x faster for ${Math.max(1, Math.round(price * 100))}% of the next sushi, and they merge back later.` } : null,
        x.num(ups[27]) ? { title: 'Swap fires for the job', state: 'open', text: 'Barium before you bank Bucks, Charcoal for fuel, Copper while merging.' } : null].filter(Boolean) } : null,
      ready.length ? { type: 'tiles', size: 'm', title: 'Buy now: one-time unlocks, then cheapest', note: `You hold ${f(x, bucks)} Bucks. Keep some for what your next Research level opens.`, items: ready.slice(0, 10) } : null,
      { type: 'tiles', size: 'm', title: 'All sushi', note: 'The picture shows the system the bonus helps. K is the Knowledge LV, P marks a Perfecto.', items: SUSHI_NAMES.map((name, i) => ({ id: 'sushi:Sushi' + i, icon: pic(SUSHI_BONUS[i], 'CardsJ16'), name, top: i + 1, bottom: i < n ? `K${x.num(klv[i])}${x.num(perf[i], -1) >= 1 ? ' P' : ''}` : '', state: i < n ? 'done' : i === n ? 'next' : 'locked', note: `${SUSHI_BONUS[i]}. Knowledge: ${KNOW_NAME[KNOW_CAT[i] ?? 0]}${knowOne(x, i) > 0 ? ` +${two(knowOne(x, i))}` : ''}` })) },
      { type: 'stats', title: 'Knowledge totals', note: 'Open the Knowledge tab to turn banked EXP into levels.', items: KNOW_NAME.map((name, k) => ({ label: name, value: `+${two(K[k])}${k === 3 ? '' : '%'}`, icon: pic(name, /fuel/i.test(name) ? 'OilBarrel2' : 'TalentBook1') })).filter((_, k) => K[k] > 0) },
      { type: 'tiles', size: 'm', title: 'All upgrades', note: 'The small text is the price, or the Research LV that opens it. Prices are upper estimates.', items: tiles },
      { type: 'table', title: 'Fuel to finish the next sushi, by the tier you cook', cols: ['Cook', { label: 'Fuel each', num: true }, { label: 'Cooks', num: true }, { label: 'Total fuel', num: true }], rows: missing > 0 && n < all ? Array.from({ length: 5 }, (_, k) => cook - 2 * k).filter((t) => t >= 0).map((t) => [`Tier ${t + 1}, ${SUSHI_NAMES[t]}`, Math.round(fuelCost(t)), cooks(t), Math.round(cooks(t) * fuelCost(t))]) : [] },
      where(x, SPOT.sushi, 'npc:Sushi_Station', 'CardsJ16', 'Sushi Station'),
    ].filter(Boolean) };
  },
};

// ---- Jelly Operator. The dish is 18 x 10 slots, numbered row by row.
const grp = (g) => { const [st, w, h] = SLOT_GROUPS[g]; return Array.from({ length: w * h }, (_, i) => st + (i % w) + 18 * Math.floor(i / w)); };
const REACHABLE = new Set([...BASE_SLOTS, ...SLOT_GROUPS.flatMap((_, g) => grp(g))]);
const FOOT = {};
// every slot a cell covers when dropped on slot s, or null when it would leave the dish
function foot(t, s) {
  const key = t * 1000 + s;
  if (key in FOOT) return FOOT[key];
  const col = s % 18, out = [];
  for (const o of CELL_SHAPES[t]) { const r = Math.round(o / 18), c = col + o - 18 * r, q = s + o; if (c < 0 || c > 17 || q < 0 || q > 179) return (FOOT[key] = null); out.push(q); }
  return (FOOT[key] = out);
}
function jellyState(x) {
  const n = clears(x), bought = res(x, 18).map((v) => x.num(v, -1)).filter((v) => SLOT_GROUPS[v]), open = new Set(BASE_SLOTS.filter((_, i) => i < 4 || n > (i < 6 ? 0 : 1)));
  bought.forEach((g) => grp(g).forEach((q) => open.add(q)));
  const units = res(x, 14).map((v, s) => ({ t: x.num(v, -1), s })).filter((u) => u.t >= 0 && u.t < 8 && foot(u.t, u.s));
  return { n, bought, open, units, up: res(x, 17), lv: res(x, 16) };
}
// Relative damage of a layout. Multipliers that do not depend on the layout are left out.
function jellyModel(x, st, extra = {}) {
  const q = (id) => x.num(st.up[id]) * JELLY_QTY[id] * dbl(x, 53, id) + x.num(extra[id]), org = 1.5 + (sushiTypes(x) > 63 ? 0.1 : 0);
  const base = CELLS.map(([, , dmg, cd], t) => (dmg * (1 + (x.num(st.lv[t]) * (1 + q(17))) / 100)) / cd), prox = q(13) >= 1 ? (1 + q(13) / 100) ** 2 : 1, three = q(14) >= 1;
  return (units) => {
    const cnt = Array(8).fill(0), per = Array(8).fill(0), trig = new Set(), vir = new Set();
    for (const { t, s } of units) {
      cnt[t]++;
      const col = s % 18;
      if (t === 3) { for (const d of [-36, -19, -17, 17, 19, 36]) trig.add(s + d); if (col > 1) trig.add(s - 2); if (col < 16) trig.add(s + 2); }
      if (t === 5) { vir.add(s - 18); vir.add(s + 18); if (col > 0) vir.add(s - 1); if (col < 17) vir.add(s + 1); }
    }
    const c = cnt.map((v, t) => (three && t !== 5 ? v + Math.floor(v / 3) : v)), total = (1 + 2 * c[7]) * (1 + 0.5 * c[2] + 0.1 * c[0]) * (1 + 0.5 * c[6]) * (1 + 0.25 * c[3] + 0.15 * c[1]);
    let dps = 0, stars = 0, touched = 0;
    for (const { t, s } of units) {
      const ft = foot(t, s) || [], hit = trig.size > 0 && ft.some((a) => trig.has(a));
      if (vir.size && ft.some((a) => vir.has(a))) stars += ft.length;
      if (hit) touched++;
      const d = base[t] * (hit ? org : 1) * (prox > 1 && RING.includes(s) ? prox : 1);
      per[t] += d; dps += d;
    }
    return { v: dps * total * (1 + stars / 10), per, dps, cnt, touched };
  };
}
// A fixed-seed search for a stronger layout on the slots the player owns.
function jellySearch(x, st, steps = 4000) {
  const score = jellyModel(x, st), types = CELLS.map((_, t) => t).filter((t) => x.num(st.up[t]) >= 1), slots = [...st.open], vmax = 1 + x.num(st.up[15]);
  let seed = 12345; const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
  const moves = []; types.forEach((t) => slots.forEach((s) => { const ft = foot(t, s); if (ft && ft.every((a) => st.open.has(a))) moves.push([t, s, ft]); }));
  if (!moves.length || slots.length < 4) return null;
  const small = moves.filter(([t]) => t < 3).sort((a, b) => b[2].length - a[2].length);
  let cur = st.units.filter((u) => types.includes(u.t) && foot(u.t, u.s).every((a) => st.open.has(a))), cv = score(cur).v, best = cur, bv = cv;
  for (let k = 0; k < steps; k++) {
    const [t, s, ft] = moves[Math.floor(rnd() * moves.length)], next = cur.filter((u) => !foot(u.t, u.s).some((a) => ft.includes(a)));
    if (t === 5 && next.filter((u) => u.t === 5).length >= vmax) continue;
    const freed = cur.filter((u) => !next.includes(u)).flatMap((u) => foot(u.t, u.s));
    next.push({ t, s });
    if (freed.length) { // fill what the swap left open
      const used = new Set(next.flatMap((u) => foot(u.t, u.s)));
      for (const [t2, s2, f2] of small) if (freed.includes(s2) && f2.every((a) => !used.has(a)) && (t2 !== 2 || rnd() < 0.5)) { next.push({ t: t2, s: s2 }); f2.forEach((a) => used.add(a)); }
    }
    const v = score(next).v;
    if (v >= cv || rnd() < Math.exp((v / Math.max(1e-9, cv) - 1) / Math.max(1e-4, 0.04 * (1 - k / steps)))) { cur = next; cv = v; if (v > bv) { bv = v; best = next; } }
  }
  return { units: best, v: bv };
}
// Same dish and levels give the same answer, so it is kept.
const PLANS = new Map();
function jellyPlan(x, st) {
  const key = JSON.stringify([st.units, [...st.open], st.up, st.lv, sp(x, 53), sushiTypes(x) > 63]);
  if (!PLANS.has(key)) { if (PLANS.size > 20) PLANS.clear(); PLANS.set(key, jellySearch(x, st)); }
  return PLANS.get(key);
}
function nextGroups(st) {
  const edge = (s) => [s - 18, s + 18, s % 18 ? s - 1 : -1, s % 18 < 17 ? s + 1 : -1].filter((a) => st.open.has(a)).length;
  return SLOT_GROUPS.map((_, g) => ({ g, size: grp(g).filter((a) => !st.open.has(a)).length, edge: grp(g).reduce((t, a) => t + edge(a), 0) })).filter((r) => !st.bought.includes(r.g) && r.edge > 0 && r.size > 0).sort((a, b) => b.size - a.size || b.edge - a.edge);
}
function dish(st, units, plus) {
  const at = new Map(); units.forEach((u) => (foot(u.t, u.s) || []).forEach((a) => at.set(a, u)));
  return Array.from({ length: 180 }, (_, s) => {
    const u = at.get(s);
    if (u) return { name: `${CELLS[u.t][0]} Cell`, text: u.s === s ? CELLS[u.t][1] : CELLS[u.t][1].toLowerCase(), state: 'done', note: u.s === s ? `Core slot. ${CELLS[u.t][4]}` : 'Part of the cell' };
    if (!REACHABLE.has(s)) return { name: 'The obstruction', text: '#', state: 'locked', note: OBSTR[st.n] || '' };
    if (st.open.has(s)) return { name: 'Empty slot', text: ' ', state: 'ready', note: 'Open and free' };
    return plus.has(s) ? { name: 'Closed slot', text: '+', state: 'next', note: 'A good next slot unlock' } : { name: 'Closed slot', text: ' ', state: 'locked', note: 'Needs a slot unlock' };
  });
}
const jellyIcon = (r) => (r.id < 8 ? CELL_ICON[r.id] : [8, 9].includes(r.id) ? 'ResetBox' : /blood|transfusion|dialysis/i.test(r.name) ? 'FoodPotRe1' : /biology|evolution|adaptation/i.test(r.name) ? 'XP' : /cholesterol/i.test(r.name) ? 'ItemsCoupon1' : r.id === 39 ? 'CardsJ17' : 'StampA2');
const jellyBoard = {
  id: 'jelly', name: 'Jelly Operator', world: 7, icon: 'CardsJ17', tagline: 'Each obstruction removed is a permanent bonus', books: ['tome:121'],
  how: [
    { title: 'Open it', text: 'Buy Jelly Operator Linguistics (H3) on the Research grid. The Jelly stands on Jellofish Fields, but once the square is bought it opens from Shimmerfin Grove.', icon: 'CardsJ17' },
    { title: 'An operation', text: 'Drag cells from the Petri Dish onto open slots and press Start. Cells attack alone. Win by removing all HP before the timer (30 seconds, +5 every 12 clears). A win gives the try back.', icon: 'Timecandy1' },
    { title: 'Damage is layout', text: 'Passives add up for every cell placed: Ribosome and Amoeba give damage, Plasmid and Organelle give speed. The two sides multiply each other, so mix them and leave no slot empty.', icon: 'StampA2' },
    { title: 'Organelles', text: 'Every cell an Organelle touches attacks 1.5x faster, other Organelles too. Keep the dish in one block and put Organelles where they touch the most cells.', icon: 'Crystal4' },
    { title: 'Bloodcells', text: 'Damage pays Bloodcells. Buy new cells and Slot Unlocking as Research LV allows, then Daily Transfusion (a share of your best run, every day), then damage and gain in step.', icon: 'FoodPotRe1' },
    { title: 'Stuck on an obstruction', text: 'Cells earn EXP for attacking, and each LV is more damage, so failed runs still build you. Critical Status adds time while cells die one by one. Press Stronkroid there.', icon: 'XP' },
    { title: 'Fevers', text: 'Feverizer adds one effect per run. RASH, 2x damage from the start, is the early pick. Cold gives 1.01x per second and only wins in runs of about 100 seconds or more.', icon: 'LavaA1' },
  ],
  sources: ['https://www.digitaltq.com/wiki/idleon/jelly-operator-guide', 'https://idleontoolbox.com'],
  summary(x) {
    const n = clears(x);
    if (!n && !grid(x, 187)) return { headline: 'Locked', sub: 'Buy Jelly Operator Linguistics (H3) on the grid', locked: true };
    return { headline: `${n} removed`, sub: n < OBSTR.length - 1 ? `Next ${OBSTR[n]}, ${pl(x.num(res(x, 7)[10]), 'try', 'tries')} left` : 'All removed', cur: n, goal: OBSTR.length - 1 };
  },
  // for the world map: the place without the search for a better dish
  spots: (x) => (!clears(x) && !grid(x, 187) ? closed(x, 187, 'the Jelly Operator', SPOT.jelly) : { blocks: [where(x, SPOT.jelly, 'npc:Jelly', 'CardsJ17', 'The Jelly')] }),
  build(x) {
    const n = clears(x);
    if (!n && !grid(x, 187)) return closed(x, 187, 'the Jelly Operator', SPOT.jelly);
    const st = jellyState(x), cells = x.num(res(x, 7)[11]), dps = x.num(res(x, 7)[12]), tries = x.num(res(x, 7)[10]), lv = resLv(x), shop = jellyShop(x), now = jellyModel(x, st)(st.units), hp = jellyHp(n), time = jellyTime(n), need = hp / time;
    const plan = jellyPlan(x, st), gain = plan && now.v > 0 ? plan.v / now.v - 1 : 0, better = gain > 0.04;
    const nx = nextGroups(st)[0], wide = nx && now.v > 0 ? jellyPlan(x, { ...st, open: new Set([...st.open, ...grp(nx.g)]) }) : null, grow = wide ? wide.v / Math.max(now.v, plan ? plan.v : 0) - 1 : 0;
    const used = new Set(st.units.flatMap((u) => foot(u.t, u.s) || [])), empty = [...st.open].filter((a) => !used.has(a)).length;
    const left = Math.max(0, x.num(st.up[9]) + x.num(st.up[8]) + (n > 44 ? 1 : 0) + Math.min(3, Math.ceil(x.num(sp(x, 18)[41]) / 2)) - st.bought.length), groups = nextGroups(st).slice(0, 2), plus = new Set(groups.flatMap((r) => grp(r.g)));
    const tiles = upTiles(x, 'jelly', shop, cells, lv, jellyIcon), row = byTile(shop, 'jelly'), ready = buyable(tiles), qty = (id) => shop.find((r) => r.id === id).qty, cellLv = x.sum(st.lv.slice(0, 9));
    // gain per price, for the upgrades whose effect the save can show
    const A = qty(18) + qty(19) + qty(20), B = 11 + qty(23) + qty(24) + qty(25) + qty(33) * cellLv;
    const value = shop.filter((r) => r.req <= lv && r.open && r.cur < r.max && r.cost > 0).map((r) => {
      const step = JELLY_QTY[r.id] * dbl(x, 53, r.id), blood = [23, 24, 25, 26, 27, 33].includes(r.id);
      const g = [18, 19, 20].includes(r.id) ? step / (100 + A) : [21, 22, 26, 27].includes(r.id) ? step / (100 + r.qty) : [13, 14, 17].includes(r.id) && now.v > 0 ? jellyModel(x, st, { [r.id]: step })(st.units).v / now.v - 1 : [23, 24, 25].includes(r.id) ? step / (100 + B) : r.id === 33 ? (step * cellLv) / (100 + B) : 0;
      return g > 0 ? { r, g, kind: blood ? 'Bloodcells' : 'Damage', per: g / r.cost } : null;
    }).filter(Boolean).sort((a, b) => b.per - a.per);
    const tileOf = (r) => ready.find((t) => row(t) === r), isNew = (t) => !row(t).cur && row(t).max <= 25, unlocks = ready.filter(isNew), daily = ready.filter((t) => !isNew(t) && [38, 8].includes(row(t).id)), buy = [...unlocks, ...daily, ...value.map((v) => tileOf(v.r)).filter(Boolean)].filter((t, i, l) => l.indexOf(t) === i);
    const soon = shop.filter((r) => !r.cur && r.req > lv).sort((a, b) => a.req - b.req)[0];
    return { blocks: [
      { type: 'stats', items: [{ label: 'Removed', value: `${n} / ${OBSTR.length - 1}`, icon: 'CardsJ17' }, { label: 'Tries left in save', value: tries, sub: `${2 + grid(x, 186)} a day, wins give one back`, tone: tries ? 'gold' : undefined }, { label: 'Bloodcells', value: cells, icon: 'FoodPotRe1' }, { label: 'DPS record', value: dps, sub: `Next one needs ${f(x, need)} on average`, tone: dps >= need ? 'good' : 'warn' }, { label: 'Open slots', value: st.open.size, sub: empty ? `${empty} empty` : 'All filled', tone: empty ? 'warn' : undefined }] },
      n < OBSTR.length - 1 ? { type: 'steps', title: `Win against ${OBSTR[n]}`, items: [
        { title: `${OBSTR[n]}: ${f(x, hp)} HP in ${time} seconds`, state: 'next', text: `Reward: ${OBSTR_BONUS[n] || 'nothing yet, but it counts'}.` },
        dps >= need ? { title: 'Run it', state: tries ? 'ready' : 'open', text: `${tries ? '' : 'No tries left in this save, they refill daily. '}Your record is ${f(x, dps)} DPS against ${f(x, need)} needed on average. The record is a peak, so a close run can still fail.` } : { title: `You need about ${two(need / Math.max(1, dps))}x your record damage`, state: 'open', text: 'Use your tries anyway: cells earn EXP and Bloodcells come from damage.' },
        better ? { title: `Rearrange the dish for about +${Math.round(gain * 100)}% damage`, state: 'ready', text: 'See the suggested dish. It costs nothing.' } : empty ? { title: `Fill the ${pl(empty, 'empty slot')}`, state: 'ready', text: 'Amoebas fit anywhere.' } : null,
        left ? { title: `Spend ${pl(left, 'slot unlock')}`, state: 'ready', text: groups[0] ? `Every unlock costs the same, so take big groups beside your dish. The best are marked +, up to ${groups[0].size} slots for one unlock.` : 'Open slots beside your dish.' } : null,
        !left && grow > 0.02 && shop.find((r) => r.id === 8).cur < 25 && shop.find((r) => r.id === 9).cur ? { title: `Save for Another Unlock: the next ${nx.size} slots are worth about +${Math.round(grow * 100)}% damage`, state: 'next', text: `It costs about ${f(x, shop.find((r) => r.id === 8).cost)} Bloodcells. The slots are marked + on your dish.` } : null,
        buy[0] ? { title: `Buy ${buy[0].name}`, state: 'ready', text: `${stop(effect(x, 'jelly', row(buy[0])))} About ${f(x, row(buy[0]).cost)} of your ${f(x, cells)} Bloodcells.` } : null,
        soon ? { title: `Research LV ${soon.req} opens ${soon.name}`, state: 'open', text: stop(effect(x, 'jelly', soon)) } : null].filter(Boolean) } : null,
      better ? { type: 'grid', cols: 18, title: `Suggested dish: about +${Math.round(gain * 100)}% damage`, note: 'From testing thousands of layouts of your own cells with the game formulas. It ignores hits from the obstruction, so compare one run with your old dish.', cells: dish(st, plan.units, plus) } : null,
      !better && now.v > 0 && !empty ? { type: 'tips', items: [{ title: 'Your dish is already arranged well', text: 'Testing thousands of layouts of your cells found nothing over 4% better. More damage now comes from slots, cell levels and upgrades.', tone: 'good' }] } : null,
      { type: 'grid', cols: 18, title: 'Your dish now', note: `A Amoeba, P Plasmid, R Ribosome, O Organelle, I Immunoid, V Virus. Capital letter is the core, # the obstruction, + a good next unlock. ${pl(st.units.length, 'cell')}, ${now.touched} touched by an Organelle.`, cells: dish(st, st.units, plus) },
      buy.length ? { type: 'tiles', size: 'm', title: 'Buy now: new unlocks, daily income, then best value', note: `You hold ${f(x, cells)} Bloodcells.`, items: buy.slice(0, 10) } : null,
      value.length ? { type: 'table', title: 'Best value upgrades', note: 'Gain from one more level. Damage also raises Bloodcells, because they come from damage.', cols: ['Upgrade', 'Helps', { label: 'Gain', num: true }, { label: 'Price', num: true }], rows: value.slice(0, 8).map((v) => [{ id: PREFIX.jelly + v.r.id, name: v.r.name, icon: jellyIcon(v.r) }, v.kind, `+${two(v.g * 100)}%`, Math.ceil(v.r.cost)]) } : null,
      { type: 'tiles', size: 'm', title: 'Your cells', items: CELLS.map(([name, letter, , , text], t) => ({ id: PREFIX.jelly + t, icon: CELL_ICON[t], name, top: x.num(st.up[t]) ? `LV ${x.num(st.lv[t])}` : '', bottom: x.num(st.up[t]) ? `${now.cnt[t]} placed` : `Res ${jellyReq(JELLY_ORDER.indexOf(t))}`, state: x.num(st.up[t]) ? 'done' : 'locked', note: `${letter}, ${pl(CELL_SHAPES[t].length, 'slot')}: ${text}${now.cnt[t] && now.dps > 0 ? `. ${Math.round((now.per[t] / now.dps) * 100)}% of your direct damage` : x.num(st.up[t]) ? '' : `. Opens at Research LV ${jellyReq(JELLY_ORDER.indexOf(t))}`}` })) },
      { type: 'tiles', size: 'm', title: 'All obstructions and what each one gives', items: OBSTR.slice(0, -1).map((name, k) => ({ icon: pic(OBSTR_BONUS[k], 'CardsJ17'), name, top: `#${k + 1}`, bottom: k < n ? 'Done' : f(x, jellyHp(k)), state: k < n ? 'done' : k === n ? 'next' : 'locked', note: `${OBSTR_BONUS[k] || 'No bonus in the game yet'}. ${f(x, jellyHp(k))} HP in ${jellyTime(k)} seconds` })) },
      { type: 'tiles', size: 'm', title: 'All upgrades', note: 'In shop order. Each needs one level in the one before it.', items: tiles },
      where(x, SPOT.jelly, 'npc:Jelly', 'CardsJ17', 'The Jelly'),
    ].filter(Boolean) };
  },
};

// ---- The Button
function demand(x, presses) {
  const [text, base, kind, g, prog] = BUTTON[BUTTON_ORDER[presses % 100] % BUTTON.length];
  const need = kind === L ? Math.ceil(base + presses * g) : kind === S ? Math.ceil(base + presses / g) : base * g ** presses;
  return { text: text.replace('{', f(x, need)), need, cur: prog ? x.num(prog(x)) : null };
}
const buttonBoard = {
  id: 'the-button', name: 'The Button', world: 7, icon: 'CardsJ19', tagline: 'Meet a demand, press, keep the bonus forever', books: ['tome:117'],
  how: [
    { title: 'Where', text: 'A giant green button on Trench Precipice, the Mantaray map. The road runs Balloon Bay, Koipond, Minefield, Pirate Upper Deck, Sushi Perimeter, Jellofish Fields, Kelp.', icon: 'CardsJ19' },
    { title: 'A press', text: 'The Button shows one demand. Meet it and press. Demands come in a fixed order and grow with your total presses, so you can prepare the next ones.', icon: 'ExpBalloon1' },
    { title: 'What you get', text: 'Five presses in a row feed one bonus, then the next: Research EXP, Minehead, Sushi, artifacts, masterclass drops, Spelunking, cooking, crop evolution, Class EXP, and around again.', icon: 'XP' },
    { title: 'Who presses', text: 'Skill, stat, damage, EXP and drop rate demands read the character you are logged in on. Use the one that is best at it.', icon: 'TalentPoint1' },
    { title: 'Stuck', text: 'Insta Skips (G6 on the Research grid) skip a demand, a few each week. Better Button (F6) makes all bonuses bigger. Buy both only once you can reach the Button.', icon: 'ItemsCoupon1' },
  ],
  sources: ['https://www.digitaltq.com/wiki/idleon/the-button', 'https://idleontoolbox.com'],
  summary(x) {
    const p = x.num(x.o[594]), t = travel(x, SPOT.button);
    if (!p && !t.who.length) return { headline: 'Not reached yet', sub: t.near ? cut(`${t.near.c.name} is closest, ${pl(t.near.todo, 'portal')} to go`, 58) : 'Open the trench portals', locked: true };
    return { headline: pl(p, 'press', 'presses'), sub: cut(`Next: ${demand(x, p).text}`, 58), cur: p % 5, goal: 5 };
  },
  build(x) {
    const p = Math.max(0, Math.floor(x.num(x.o[594]))), t = travel(x, SPOT.button), here = p > 0 || t.who.length > 0, lead = t.near, slot = (k) => Math.floor(k / 5) % 9, multi = 1 + gridBonus(x, 125) / 100;
    const given = BUTTON_BONUS.map(() => 0);
    for (let q = 0; q < Math.min(p, 5000); q++) given[slot(q)] += BUTTON_BONUS[slot(q)][1] * multi;
    const road = roadTo(SPOT.button).filter(([m]) => m >= 305).map(([m, po]) => {
      const l = x.chars.map((c) => ({ c, v: x.num(x.list(x.s[`KLA_${c.i}`]?.[m])[po], NaN) })).filter((r) => Number.isFinite(r.v)).sort((a, b) => a.v - b.v || (b.c.i === lead?.c.i) - (a.c.i === lead?.c.i))[0], done = l && l.v <= 0, req = x.num(x.list(x.C.mapPortals?.[m])[po]);
      return { map: m, icon: mob(x, m)?.icon || 'CardsJ19', name: `${mapName(x, m)} to ${mapName(x, ROADS[m][po])}`, state: done ? 'done' : lead && lead.at === m ? 'ready' : 'locked', req: done ? '' : `Portal: ${f(x, req)} kills${ROAD_MULTI[m] ? `. The game lists ${ROAD_MULTI[m]} characters here, check the portal text` : ''}`, note: done ? `Opened by ${l.c.name}.` : lead && lead.at === m ? `${f(x, lead.left)} kills left for ${lead.c.name}, who can walk there now.` : l && l.v < req ? `${f(x, l.v)} kills left for ${l.c.name}.` : 'Nobody has started it.' };
    });
    return { blocks: [
      { type: 'stats', items: [{ label: 'Presses', value: p, icon: 'CardsJ19' }, { label: 'Insta Skips left', value: x.num(x.o[595]), sub: grid(x, 126) ? `${grid(x, 126)} a week` : 'From grid square G6' }, { label: 'Now feeding', value: BUTTON_BONUS[slot(p)][0], sub: `${pl(5 - (p % 5), 'press', 'presses')} until ${BUTTON_BONUS[slot(p + 5)][0]}` }, { label: 'Can reach it', value: t.who.length || (p ? 'See map' : 'Nobody'), tone: t.who.length ? 'good' : 'warn' }] },
      !here ? { type: 'places', title: 'Open the road', note: lead ? `${lead.c.name} is closest. Put your strongest killers behind.` : '', items: road } : null,
      !here && t.next.length ? { type: 'chars', title: 'Who is where on the road', items: t.next.map((r) => ({ i: r.c.i, name: r.c.name, text: `${f(x, r.left)} kills left on ${mapName(x, r.at)}`, note: `${pl(r.todo, 'portal')} to the Button`, state: r === lead ? 'ready' : 'open' })) } : null,
      { type: 'table', title: here ? 'Next demands, in order' : 'Prepare: the first demands, in order', note: 'A dash means the save does not show that number. The Button shows it live.', cols: ['Press', 'Demand', { label: 'You have', num: true }, 'Feeds'], rows: Array.from({ length: 12 }, (_, k) => { const d = demand(x, p + k); return [`#${p + k + 1}`, d.text, d.cur === null ? '-' : { text: `${f(x, d.cur)}${d.cur >= d.need ? ', met' : ''}`, tone: d.cur >= d.need ? 'good' : 'warn' }, BUTTON_BONUS[slot(p + k)][0]]; }) },
      { type: 'tiles', size: 'm', title: 'The nine bonuses', items: BUTTON_BONUS.map(([name, v], i) => ({ icon: pic(name, 'GoldricP1'), name, top: i === slot(p) ? 'Now' : '', bottom: given[i] ? `+${two(given[i])}%` : `+${v}%`, state: i === slot(p) ? 'next' : given[i] ? 'done' : 'open', note: `+${v}% per press, five presses in a row` })) },
      { type: 'places', title: 'Where', items: [{ map: SPOT.button, id: 'npc:The_Button', icon: 'CardsJ19', name: 'The Button', state: here ? 'open' : 'next', note: goText(x, SPOT.button) }] },
    ].filter(Boolean) };
  },
};

// ---- Rat King
const ratBits = (k) => Math.max(1, 1.13 ** k + (100 * Math.min(10, k) + 50 * Math.max(0, k - 10)) / 100);
const ratKingBoard = {
  id: 'rat-king', name: 'Rat King crowns', world: 7, icon: 'EquipmentHats5', tagline: 'Crowns multiply Gaming bits', books: ['tome:111'],
  how: [
    { title: 'Open it', text: 'Buy Rat King of Olde (I7) on the Research grid, then buy the King Rat in the Import Shop of Gaming (World 5).', icon: 'ClassIcons56' },
    { title: 'Crowns', text: 'Opening a box rolls for a crown: 5% base chance, 1.5x for each growth level of the box. Let boxes grow first. A crown you already own does not count.', icon: 'EquipmentHats5' },
    { title: 'What a crown pays', text: 'Gaming bits: 1.13x stacked for every crown, plus a flat +100% for each of the first ten and +50% after. Each crown is also +1% King Tokens.', icon: 'GoldricP1' },
    { title: 'King Tokens', text: 'Extra Crowns is +2% crown chance a level, Extra Tokens +5% income, Palette Multi +3% Palette Luck. All three cost the same at the same level, so keep them close.', icon: 'PeanutG' },
    { title: 'Better odds', text: 'Each level of the King Rat import adds +1% crown chance. Sushi 32 is 1.5x, Jelly clear 43 is 1.25x, the Royal Flora superbit 1.5x, and an Arcade bonus adds more.', icon: 'LootDice' },
    { title: 'What uses crowns', text: 'Palettable Crowns (Palette Luck), Boony Crowns and Stickery Crowns (Farming stickers) on the Research grid scale with your crown count. Crowns first, squares after.', icon: 'ClassIcons61' },
  ],
  sources: ['https://www.digitaltq.com/wiki/idleon/patch-105-world-7-update-part-ii', 'https://idleontoolbox.com'],
  summary(x) {
    const n = res(x, 11).length;
    if (!grid(x, 108)) return { headline: 'Locked', sub: 'Buy Rat King of Olde (I7) on the Research grid', locked: true };
    return { headline: pl(n, 'crown'), sub: n < 10 ? `${10 - n} more pay the double bonus` : 'Keep opening grown boxes', cur: n, goal: n < 10 ? 10 : 60 };
  },
  build(x) {
    if (!grid(x, 108)) return { blocks: [{ type: 'steps', title: 'How to open it', items: [{ title: 'Buy Rat King of Olde on the Research grid (square I7)', text: gridReach(x, 108) ? 'It touches a square you own.' : 'Buy a square that touches it first: H7, J7, I8 or I6.', state: 'ready' }, { title: 'Buy the King Rat in the Import Shop of Gaming', text: 'World 5, Gaming screen, Imports.', state: 'next' }] }, { type: 'tiles', size: 'l', title: 'The square', items: [{ id: 'researchsquare:ResGrid108', icon: 'EquipmentHats5', name: gname(x, 108), top: 'I7', state: gridReach(x, 108) ? 'ready' : 'locked', cur: 0, goal: gridMax(x, 108), note: 'Opens the Rat King' }] }] };
    const c = res(x, 11).length, sh = x.list(x.s.GamingSprout?.[33]).map((v) => Math.max(0, x.num(v))), [base = 0, tok = 0, pal = 0, cr = 0] = sh, cost = (l) => 2 * (1.15 ** l + l), tokens = Math.max(0, x.num(x.s.Gaming?.[14])), n = sushiTypes(x), j = clears(x), low = Math.min(tok, pal, cr);
    const odds = Math.min(1, 0.05 * (1 + (2 * cr + base) / 100) * (n > 31 ? 1.5 : 1) * (j > 42 ? 1.25 : 1));
    const shop = [['Extra Crowns', cr, `+${2 * cr}% crown chance`, 'EquipmentHats5'], ['Extra Tokens', tok, `+${5 * tok}% King Tokens`, 'PeanutG'], ['Palette Multi', pal, `+${3 * pal}% Palette Luck`, 'ClassIcons56']];
    return { blocks: [
      { type: 'stats', items: [{ label: 'Crowns', value: c, icon: 'EquipmentHats5' }, { label: 'Bits from crowns', value: `${two(ratBits(c))}x`, sub: `${two(ratBits(c + 1))}x with one more`, icon: 'GoldricP1' }, { label: 'Chance per fresh box', value: pct(odds), sub: 'At least. Superbit and Arcade can add' }, { label: 'Boxes per new crown', value: Math.ceil((1 / odds) * 1.111 ** c), sub: 'Ungrown boxes, at most' }, { label: 'King Tokens', value: Math.floor(tokens), icon: 'PeanutG' }, { label: 'King Rat import', value: `LV ${base}` }] },
      { type: 'steps', title: 'Next', items: [
        tokens >= cost(low) ? { title: `Spend King Tokens on ${shop.filter((r) => r[1] === low).map((r) => r[0]).join(' and ')}`, state: 'ready', text: `Lowest of the three at LV ${low}, next costs ${f(x, cost(low))} tokens; you hold ${f(x, Math.floor(tokens))}.` }
          : { title: 'Let King Tokens build up', state: 'next', text: `${f(x, Math.floor(tokens))} of ${f(x, cost(low))} tokens for the next level of ${shop.filter((r) => r[1] === low).map((r) => r[0]).join(' and ')} (LV ${low}).` },
        { title: 'Open only boxes that have grown', state: 'ready', text: 'Every growth level is 1.5x odds.' },
        { title: 'Level the King Rat import with bits', state: 'open', text: `LV ${base} gives +${base}% crown chance.` },
        n <= 31 ? { title: `Make sushi 32, ${SUSHI_NAMES[31]}`, state: n >= 29 ? 'next' : 'open', text: `1.5x crown odds. You have made ${n}. The Sushi Station page shows how.` } : null,
        j <= 42 ? { title: 'Jelly obstruction 43, Empty Can', state: 'open', text: `1.25x crown odds. ${j} removed so far.` } : null].filter(Boolean) },
      { type: 'tiles', size: 'l', title: 'King Rat shop', items: shop.map(([name, l, t, icon]) => ({ icon, name, top: `LV ${l}`, bottom: f(x, cost(l)), state: tokens >= cost(l) ? 'ready' : l === low ? 'next' : 'open', note: `${t}. Next costs ${f(x, cost(l))} King Tokens, you hold ${f(x, Math.floor(tokens))}` })) },
      { type: 'track', title: 'Crown milestones', cur: c, unit: 'crowns', marks: [1, 5, 10, 15, 20, 30, 45, 60].map((at) => ({ at, label: `${f(x, +two(ratBits(at)))}x bits`, note: at === 10 ? 'Last crown worth +100%' : at === 60 ? 'First Menagerie crown mission' : '' })) },
      { type: 'tiles', size: 'm', title: 'Research squares that use crowns', items: [[108, 'The unlock, and more King Tokens per hour'], [107, 'Palette Luck per crown'], [68, 'Sticker bonuses per crown'], [67, 'Megacrop chance per crown']].map(([i, note]) => ({ id: 'researchsquare:ResGrid' + i, icon: gpic(x, i), name: gname(x, i), top: coord(i), cur: grid(x, i), goal: gridMax(x, i), state: grid(x, i) >= gridMax(x, i) ? 'done' : gridReach(x, i) ? 'open' : 'locked', note })) },
    ].filter(Boolean) };
  },
};

// ---- Glimbo
const glimboRows = (x) => {
  const done = res(x, 12);
  return GLIMBO.map(([vault, raw, g, flag], i) => {
    const t = x.num(done[i]), own = x.own(raw).total, cost = (k) => Math.floor(Math.max(1, (1 + 2.5 * k) * g ** k));
    let n = 0, spent = 0;
    while (n < 500 && own - spent >= cost(t + n)) { spent += cost(t + n); n++; }
    return { vault, raw, flag, t, own, n, spent, next: cost(t), salt: /^Refinery/.test(raw) };
  });
};
const SPECIAL = { Quest110: 'Made from 1,000,000 of one Zenith statue while cluster farming is on.', Pearl6: 'Reward for Alchemy level ups.', Ladle: 'From Cooking.', Spelunking4: 'AFK in a Spelunking tunnel, World 7.', Soul8: 'From Worship.' };
const glimboBoard = {
  id: 'glimbo', name: 'Glimbo trades', world: 7, icon: 'CardsJ15', tagline: 'Trade items for higher Vault max levels', books: ['tome:115'],
  how: [
    { title: 'Open it', text: 'Buy Glimbo Linguistics (J5) on the Research grid, then talk to Glimbo on Pirate Upper Deck, the third map of the trench.', icon: 'CardsJ15' },
    { title: 'A trade', text: 'Each of the 22 trades takes one item and raises the max LV of one Upgrade Vault upgrade. The price climbs with every trade of that item, so spread trades over many items.', icon: 'ResetFrag' },
    { title: 'Then buy the levels', text: 'A trade only raises the cap. Open the Upgrade Vault and buy the new levels, or the trade does nothing.', icon: 'Cash' },
    { title: 'Cheap first', text: 'The first trade of any item costs 1. Slow growers (Divinity Pearl, 24 HR Time Candy, corals, critters) stay cheap for dozens of trades. Silver Pen and Anionic salt climb fastest.', icon: 'SilverPen' },
    { title: 'Grid boosts', text: 'Glimbo BOGO Offer (J4) adds max levels to most trades, past ones too. Insider Trading Secrets (I4) gives drop rate per 100 trades in total.', icon: 'ClassIcons61' },
  ],
  sources: ['https://www.digitaltq.com/wiki/idleon/glimbos-swap-meet-trades', 'https://idleontoolbox.com'],
  summary(x) {
    if (!grid(x, 149)) return { headline: 'Locked', sub: 'Buy Glimbo Linguistics (J5) on the Research grid', locked: true };
    const d = x.sum(res(x, 12)), n = glimboRows(x).filter((r) => r.n > 0).length;
    return { headline: `${f(x, d)} trades`, sub: n ? `${pl(n, 'trade item')} payable now` : 'Nothing payable right now', cur: d % 100, goal: 100 };
  },
  build(x) {
    if (!grid(x, 149)) return closed(x, 149, 'Glimbo', SPOT.glimbo);
    const rows = glimboRows(x), done = x.sum(res(x, 12)), pay = rows.reduce((t, r) => t + r.n, 0), lv = x.list(x.s.UpgVault), vault = (r) => x.C.vault?.[r.vault];
    const item = (r) => ({ id: 'vault:VaultUpg' + r.vault, icon: pic(`${vault(r)?.name} ${vault(r)?.desc || ''}`, 'ResetFrag'), name: vault(r)?.name || 'Vault upgrade', state: r.n > 0 ? 'ready' : 'open', parts: [{ id: 'item:' + r.raw, qty: r.next, have: r.own }], note: `${pl(r.t, 'trade')} done, +${1 + (r.flag ? grid(x, 169) : 0)} max LV each, Vault LV ${x.num(lv[r.vault])}. ${r.n > 0 ? `You can pay ${r.n}${r.n >= 500 ? '+' : ''} for ${f(x, r.spent)}${r.salt ? ', but keep what your refinery needs' : ''}.` : `${f(x, Math.max(0, r.next - r.own))} more needed.`}` });
    const ready = rows.filter((r) => r.n > 0).sort((a, b) => a.salt - b.salt || b.n - a.n), rest = rows.filter((r) => !r.n).sort((a, b) => a.next - b.next);
    return { blocks: [
      { type: 'stats', items: [{ label: 'Trades done', value: done, icon: 'CardsJ15' }, { label: 'Payable now', value: pay, tone: pay ? 'gold' : undefined, sub: 'With everything you hold' }, { label: 'Next drop rate step', value: 100 * (Math.floor(done / 100) + 1), sub: grid(x, 168) ? `${100 - (done % 100)} trades away` : 'Needs grid square I4' }, { label: 'Max LV per trade', value: `+${1 + grid(x, 169)}`, sub: 'On most trades, BOGO included' }] },
      ready.length ? { type: 'recipes', title: 'Trade now', note: 'Most payable first, salts last. Event shop and pet discounts are not counted, so you may pay less. Click an item to see who holds it.', items: ready.map(item) } : { type: 'tips', items: [{ title: 'Nothing payable', text: 'Farm one of the items below.', tone: 'warn' }] },
      rest.length ? { type: 'farm', title: 'Farm these for the other trades', note: 'Cheapest next trade first.', items: rest.map((r) => ({ raw: r.raw, need: r.next, label: `Vault: ${vault(r)?.name || ''}`, note: r.salt ? 'Made in the Refinery.' : SPECIAL[r.raw] || '' })) } : null,
      rest.length ? { type: 'recipes', title: 'Not payable yet', items: rest.map(item) } : null,
      where(x, SPOT.glimbo, 'npc:Glimbo', 'CardsJ15', 'Glimbo'),
    ].filter(Boolean) };
  },
};

export default [researchBoard, observationsBoard, gridBoard, mineheadBoard, sushiBoard, jellyBoard, buttonBoard, ratKingBoard, glimboBoard];
