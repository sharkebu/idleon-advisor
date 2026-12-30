// World 1 boards: stamps, statues, vault, smithing, star signs, owl, bribes, and the armor sets made at the anvil.
// Tables are game data from the reference parsers, never player data.
import { mainframe } from './w4.mjs';
import { node } from '../world.mjs';
import COST from '../stamps.json' with { type: 'json' };
const VAULT_COST = [[8, 1.025], [14, 1.15], [10, 1.05], [15, 1.2], [25, 1.15], [40, 1.3], [90, 1.18], [777, 1.1], [777, 1.1], [777, 1.1], [170, 7.5], [200, 1.35], [250, 1.08], [300, 1.3], [300, 4.5], [1000, 6], [500, 1.2], [650, 1.28], [700, 1.17], [800, 1.25], [900, 1.1], [400, 1.1], [1150, 1.12], [1200, 1.55], [1300, 1.15], [1500, 1.28], [1600, 1.15], [1800, 1.13], [2000, 1.06], [2100, 1.06], [2200, 1.06], [3000, 1.1], [10000, 1.65], [5000, 4], [8000, 1.35], [15000, 1.5], [3000000, 1.85], [36000, 1.7], [55000, 1.35], [85000, 1.1], [120000, 1.14], [170000, 1.5], [245000, 25], [400000, 1.35], [50000000, 1], [580000, 1.1], [700000, 1.15], [1100000, 2.5], [1500000, 1.65], [2200000, 1.08], [3500000, 1.06], [5500000, 2.1], [100000000, 1], [15000000, 1.08], [25000000, 1.2], [40000000, 1.1], [70000000, 1.15], [112000000, 1.25], [175000000, 1.13], [300000000, 1.1], [600000000, 1.14], [1500000000, 2], [10000000000, 1.33], [25000000000, 1.2], [45000000000, 1.33], [90000000000, 1.23], [150000000000, 1.33], [300000000000, 1.25], [550000000000, 1.22], [850000000000, 1.33], [1200000000000, 4], [4600000000000, 1.33], [7500000000000, 1.35], [9000000000000, 3.15], [15000000000000, 15], [25000000000000, 1.35], [45000000000000, 3.5], [100000000000000, 1.33], [220000000000000, 1.23], [450000000000000, 40], [2000000000000000, 1.5], [6500000000000000, 1.22], [15000000000000000, 1.3], [65000000000000000, 1.2], [300000000000000000, 1.3], [2500000000000000000, 2.5], [40000000000000000000, 4], [200000000000000000000, 1.2], [5e+21, 1.3], [1.5e+22, 3.25]];
const ZENITH_COST = [[1, 1.14, 250], [2, 6, 5], [5, 1.09, 200], [8, 1.17, 100], [15, 1.5, 25], [50, 1.7, 25], [250, 1.25, 50], [1000, 1.15, 100], [5000, 1.125, 30], [10000, 1.115, 100], [25000, 1.41, 100], [10000000, 1.25, 50]];
// Practical stamp ceilings from the reference tool.
const STAMP_MAX = {"Sword Stamp":205,"Target Stamp":175,"Fist Stamp":58,"Book Stamp":72,"Bullseye Stamp":110,"Buckler Stamp":182,"Avast Yar Stamp":120,"Gilded Axe Stamp":162,"Maxo Slappo Stamp":140,"Dementia Sword Stamp":200,"Void Axe Stamp":255,"Heart Stamp":170,"Shield Stamp":150,"Battleaxe Stamp":152,"Manamoar Stamp":99,"Feather Stamp":165,"Hermes Stamp":75,"Steve Sword":320,"Diamond Axe Stamp":230,"Sashe Sidestamp":133,"Golden Sixes Stamp":210,"Captalist Stats Stamp":160,"Mana Stamp":165,"Longsword Stamp":136,"Agile Stamp":36,"Clover Stamp":82,"Polearm Stamp":246,"Sukka Foo":220,"Blover Stamp":104,"Tripleshot Stamp":300,"Intellectostampo":168,"Stat Wallstreet Stamp":78,"Tomahawk Stamp":136,"Kapow Stamp":99,"Vitality Stamp":132,"Scimitar Stamp":108,"Violence Stamp":87,"Arcane Stamp":78,"Stat Graph Stamp":95,"Blackheart Stamp":450,"Conjocharmo Stamp":210,"Void Sword Stamp":180,"Pickaxe Stamp":455,"Twin Ores Stamp":120,"Smart Dirt Stamp":165,"Alch Go Brrr Stamp":124,"Fishing Rod Stamp":150,"Bag o Heads Stamp":224,"Hidey Box Stamp":300,"Cooked Meal Stamp":480,"Egg Stamp":480,"Divine Stamp":168,"Sneaky Peeky Stamp":144,"Triad Essence Stamp":136,"Hatchet Stamp":465,"Choppin' Bag Stamp":330,"Cool Diggy Tool Stamp":340,"Brainstew Stamps":155,"Fishhead Stamp":125,"Holy Mackerel Stamp":155,"Purp Froge Stamp":130,"Stample Stamp":124,"Flowin Stamp":82,"Spice Stamp":510,"Lab Tube Stamp":340,"Multitool Stamp":230,"Jade Mint Stamp":150,"Dark Triad Essence Stamp":128,"Anvil Zoomer Stamp":155,"Duplogs Stamp":120,"High IQ Lumber Stamp":165,"Drippy Drop Stamp":160,"Catch Net Stamp":150,"Bugsack Stamp":224,"Spikemouth Stamp":78,"Saw Stamp":90,"Ladle Stamp":320,"Sailboat Stamp":160,"Skelefish Stamp":42,"Summoner Stone Stamp":128,"Lil' Mining Baggy Stamp":310,"Matty Bag Stamp":410,"Swag Swingy Tool Stamp":410,"Droplots Stamp":84,"Fly Intel Stamp":120,"Buzz Buzz Stamp":155,"Amplestample Stamp":68,"Banked Pts Stamp":282,"Nest Eggs Stamp":320,"Gamejoy Stamp":115,"Crop Evo Stamp":85,"White Essence Stamp":136,"Questin Stamp":330,"Gold Ball Stamp":280,"Card Stamp":330,"DNA Stamp":48,"Mason Jar Stamp":160,"Potion Stamp":105,"Forge Stamp":240,"Talent II Stamp":50,"Talent S Stamp":72,"Refinery Stamp":90,"Crystallin":270,"Golden Apple Stamp":136,"Vendor Stamp":150,"Talent III Stamp":66,"Multikill Stamp":112,"Atomic Stamp":144,"Arcade Ball Stamp":310,"Ball Timer Stamp":90,"Sigil Stamp":324,"Talent IV Stamp":56,"Biblio Stamp":66,"Cavern Resource Stamp":240,"Study Hall Stamp":165};
// [id, save index, map, players needed, points, task, where the star is]
const CONSTELLATIONS = [
  ["A-1",0,0,4,3,"Reach Lv 30 on four players",""],
  ["A-2",1,31,1,3,"AFK here for 1+ hours",""],
  ["A-3",2,14,4,3,"Reach this star on 4 players",""],
  ["A-4",3,28,3,4,"Reach this star on 3 players",""],
  ["A-5",4,9,3,5,"Defeat Dr. Defecaus on 3 players",""],
  ["A-6",5,7,1,3,"Reach this star as any Archer Class",""],
  ["A-7",6,19,2,3,"AFK here for 2+ hours on 2 players",""],
  ["A-8",7,36,3,4,"Clear the colosseum on 3 players",""],
  ["A-9",8,29,3,5,"Defeat Amarok in under 20 seconds on 3 players",""],
  ["A-10",9,11,1,4,"Reach this star as any Mage Class",""],
  ["B-1",12,52,3,4,"Reach this star on 3 players",""],
  ["B-2",13,55,1,4,"Reach this star as any Mage Class",""],
  ["B-3",14,57,3,4,"AFK here for 4+ hours on 3 players",""],
  ["B-4",15,60,4,5,"Reach this star on 4 players",""],
  ["B-5",16,68,4,3,"Clear the colosseum on 4 players",""],
  ["B-6",17,66,1,5,"Defeat Efaunt as any Beginner Class",""],
  ["B-7",18,63,3,3,"AFK here for 8+ hours on 3 players",""],
  ["B-8",19,50,4,4,"Reach Lv 65 on four players",""],
  ["C-1",23,100,6,6,"Reach Lv 90 on 6 players",""],
  ["C-2",24,101,4,4,"Defeat a sheepie barehanded on four players",""],
  ["C-3",25,102,5,4,"Reach Lv 15 trapping on five players",""],
  ["C-4",26,105,3,4,"AFK for 16+ hrs on 3 players",""],
  ["C-5",27,107,4,5,"Reach wave 11 on 4 players",""],
  ["C-6",28,109,9,5,"AFK for 10+ hrs on 9 players",""],
  ["C-7",29,113,6,6,"Reach this star on 6 players",""],
  ["C-8",30,117,4,5,"Kill a bloodbone on 4 players",""],
  ["D-1",34,150,8,5,"Reach Lv 120 on 8 players",""],
  ["D-2",35,151,3,3,"Defeat all mushrooms before any respawn on 3 players",""],
  ["D-3",36,153,4,4,"Reach Lv 15 Cooking on 4 players",""],
  ["D-4",37,156,3,4,"Reach this star on 3 players",""],
  ["D-5",38,158,4,3,"Defeat all choccies before any respawn on 4 players",""],
  ["D-6",39,159,4,3,"Reach this star on 4 players",""],
  ["D-7",40,160,4,3,"Hit a megacrit on a Clammy on 4 players",""],
  ["E-1",44,200,10,5,"Reach Lv 200 on 10 players",""],
  ["E-2",45,202,6,4,"Defeat all maccies before any respawn on 6 players",""],
  ["E-3",46,204,10,3,"Reach this star on 10 players",""],
  ["E-4",47,206,3,4,"Successfully gather dandielogs on 3 players",""],
  ["E-5",48,208,7,5,"Defeat all citringes before any respawn on 7 players",""],
  ["E-6",49,211,10,5,"Reach this star on 10 players",""],
  ["E-7",50,213,5,8,"Defeat 100 Wurms in under 100 sec from entering the map, on 5 players",""],
  ["F-1",54,250,4,7,"Reach Lv 420 on 4 players","Top left of town"],
  ["F-2",55,251,3,6,"Take no damage on 3 players (about 28,521 DEF)","Right side of the middle platform"],
  ["F-3",56,253,10,6,"Reach this star on 10 players","Below the ladder"],
  ["F-4",57,255,3,6,"Defeat all Woodlins without a helmet or weapon equipped on 3 players. You must enter the map without helmet or weapon","Below the portal"],
  ["F-5",58,257,4,6,"Run from left portal to right portal without touching a lantern spirit, on 4 players. All mobs must be alive when you start","In the waterfall"],
  ["F-6",59,259,5,7,"Defeat a Giant Leek Spirit on 5 players","Bottom right of the portal"],
  ["F-7",60,261,5,7,"Successfully gather Effervescent Logs on 5 players","Middle of the middle platform"],
  ["F-8",61,262,7,8,"Defeat all Royal Eggs before any respawn on 7 players","Top left platform"],
  ["F-9",62,264,8,9,"Defeat 100 Samurai Guardians within 100 seconds of entering the map, on 8 players","Middle of the bottom left platform"],
];
// [save key, cost, page, bonus]
export const STAR_SIGNS = [
  ["The_Buff_Guy",0,"c","+1% Total Damage, +3 STR"],
  ["Flexo_Bendo",0,"c","+2% Movement Speed, +3 AGI"],
  ["The_Book_Worm",0,"c","+1% Class EXP Gain, +3 WIS"],
  ["The_Fuzzy_Dice",0,"c","+3 Talent Points, +3 LUK"],
  ["Dwarfo_Beardus",2,"c","+5% Mining Efficiency, +20% Multi-Ore Chance"],
  ["Hipster_Logger",2,"c","+5% Chop Efficiency, +20% Multi-Log Chance"],
  ["Pie_Seas",2,"c","+5% Fishin Efficiency, +20% Multi-Fish Odds"],
  ["Shoe_Fly",2,"c","+5% Catch Efficiency, +20% Multi-Bug Chance"],
  ["Blue_Hedgehog",3,"c","+4% Movement Speed"],
  ["Gum_Drop",2,"c","+20% to get a Time Candy when claiming 8+ Hour AFK gains"],
  ["Activelius",2,"c","+15% Class EXP when fighting actively"],
  ["Pack_Mule",2,"c","+10% Carry Cap"],
  ["Ned_Kelly",2,"c","+6% Defence, +2 Weapon Power"],
  ["Robinhood",2,"c","+4% Accuracy, +2% Movement Speed"],
  ["Pirate_Booty",2,"c","+5% Drop Rate"],
  ["Muscle_Man",1,"c","+8 STR"],
  ["Fast_Frog",1,"c","+8 AGI"],
  ["Smart_Stooge",1,"c","+8 WIS"],
  ["Lucky_Larry",1,"c","+8 LUK"],
  ["Silly_Snoozer",3,"c","+2% Fight AFK Gain"],
  ["The_Big_Comatose",3,"c","+2% Skill AFK Gain"],
  ["Miniature_Game",2,"c","+30% minigame reward"],
  ["Mount_Eaterest",2,"c","+10% chance to not consume food, +15% All Food Effect"],
  ["Bob_Build_Guy",3,"c","+10% Speed in Town Skills"],
  ["The_Big_Brain",3,"c","+3% Class EXP gain"],
  ["The_OG_Skiller",4,"c","+5% Carry Cap, +1% Skill AFK gain, +2% All Skill Prowess"],
  ["Grim_Reaper",4,"c","+2% Mob Respawn rate"],
  ["The_Fallen_Titan",2,"c","+3% Boss Damage, +4% Crit Chance"],
  ["The_Forsaken",4,"c","-80% Total HP, -50% Defence, +6% Fight AFK Gain"],
  ["Mr_No_Sleep",4,"c","-6% AFK Gain, +30% Carry Cap"],
  ["Sir_Savvy",3,"c","+3% Skill EXP gain"],
  ["All_Rounder",2,"c","+4 All Stats"],
  ["Fatty_Doodoo",2,"c","-3% Movement Speed, +5% Defence, +2% Total Damage"],
  ["Chronus_Cosmos",3,"c","All characters can now align with 2 Star Signs at once"],
  ["All_Rounderi",1,"h","+1% All Stat i.e. STR/AGI/WIS/LUK"],
  ["Centaurii",1,"h","+10% Accuracy"],
  ["Murmollio",2,"h","+10% Defence"],
  ["Strandissi",2,"h","+3% STR"],
  ["Agitagi",2,"h","+3% AGI"],
  ["Wispommo",2,"h","+3% WIS"],
  ["Lukiris",2,"h","+3% LUK"],
  ["Pokaminni",2,"h","+15% Card Drop (Outside of Dungeons)"],
  ["Gor_Bowzor",2,"h","+3% Boss Damage"],
  ["Hydron_Cosmos",2,"h","All characters can now align with 3 Star Signs at once"],
  ["Trapezoidburg",3,"h","+2% Critters/Trap, +10% Trap Efficiency"],
  ["Sawsaw_Salala",3,"h","+25% Construct Exp"],
  ["Preys_Bea",3,"h","+15% Worship Efficiency, +15% Worship EXP"],
  ["Cullingo",3,"h","+15% Total Multikill"],
  ["Gum_Drop_Major",3,"h","+40% to get a Time Candy when claiming 40+ Hour AFK gains"],
  ["Grim_Reaper_Major",3,"h","+4% Mob Respawn rate (if Lv 60+)"],
  ["Sir_Savvy_Major",4,"h","+6% Skill EXP gain (if Lv 70+)"],
  ["The_Bulwark",4,"h","+20% Total Damage, -12% Movement Speed"],
  ["Big_Brain_Major",4,"h","+6% Class EXP gain (if Lv 80+)"],
  ["The_Fiesty",5,"h","+6% Total Damage"],
  ["The_Overachiever",5,"h","+15% Total Damage, -7% Fight AFK Gain"],
  ["Comatose_Major",5,"h","+4% Skill AFK Gain (if Lv 90+)"],
  ["S._Snoozer_Major",5,"h","+4% Fight AFK Gain (if Lv 100+)"],
  ["Breedabilli",4,"h","+35% Breedable Spd, +15% Shiny Mob LV spd"],
  ["Gordonius_Major",4,"h","+15% Cooking SPD (Multiplicative!)"],
  ["Power_Bowower",4,"h","+30% Mob DMG for Breeding Skill"],
  ["Scienscion",4,"h","+20% Lab EXP Gain"],
  ["Artifosho",4,"h","+15% Artifact Find Chance (Multiplicative)"],
  ["Divividov",4,"h","+30% Divinity EXP"],
  ["C._Shanti_Minor",4,"h","+20% Sailing SPD"],
  ["Muscle_Magnus",1,"s","+50 STR"],
  ["Cropiovo_Minor",2,"s","+3% Crop Evo chance per Farming LV"],
  ["Fabarmi",2,"s","+20% Farming EXP"],
  ["O.G._Signalais",2,"s","+15% OG Chance"],
  ["Lightspeed_Frog",3,"s","+50 AGI"],
  ["Beanbie_Major",3,"s","+20% Golden Food bonuses"],
  ["Damarian_Major",4,"s","+25% Total Damage"],
  ["Lotto_Larrinald",5,"s","+50 LUK"],
  ["Intellostooge",4,"s","+50 WIS"],
  ["S._Tealio",3,"s","+12% Ninja Twin Stealth"],
  ["Sneekee_E._X.",3,"s","+15% Sneaking EXP"],
  ["Jadaciussi",3,"s","+10% Jade Gain (Multiplicative!)"],
  ["Druipi_Major",4,"s","+12% Drop Rate"],
  ["Sumo_Magno",4,"s","+20% Summoning EXP"],
  ["Killian_Maximus",5,"s","+3% Multikill Per Tier"],
  ["Seraph_Cosmos",11,"s","Sign bonuses x1.1 per 20 Summoning levels"],
];
// Smithy sets in list order: armor pieces come first, then tools, then weapons. [id, armor, tools worn, weapons worn]
const SETS = [
  ["COPPER_SET",3,6,1,0],
  ["IRON_SET",3,5,1,0],
  ["AMAROK_SET",4,0,0,0],
  ["GOLD_SET",4,5,1,1],
  ["PLATINUM_SET",4,6,1,1],
  ["EFAUNT_SET",4,0,0,0],
  ["DEMENTIA_SET",4,6,2,1],
  ["VOID_SET",4,6,2,1],
  ["CHIZOAR_SET",4,0,0,0],
  ["LUSTRE_SET",4,6,2,1],
  ["DIABOLICAL_SET",4,6,2,1],
  ["TROLL_SET",4,0,0,0],
  ["MAGMA_SET",4,6,3,1],
  ["KATTLEKRUK_SET",5,0,0,1],
  ["MARBIGLASS_SET",4,6,4,1],
  ["GODSHARD_SET",4,6,6,1],
  ["EMPEROR_SET",7,0,0,0],
  ["PREHISTORIC_SET",4,6,6,1],
  ["SECRET_SET",5,0,0,0],
];
const BRIBES = [
  ["Insider Trading",750,"All stamps cost 5% less coins to upgrade."],
  ["Tracking Chips",1800,"Stamps drop +15% more often from monsters and resources that drop stamps."],
  ["Mandatory Fire Sale",3200,"All shop items cost 7% less coins."],
  ["Sleeping on the Job",6000,"Boosts fighting AFK Gains Rate by +5%"],
  ["Artificial Demand",9000,"Items sell to shops for +10% more than their normal value."],
  ["The Art of the Deal",15000,"Unlocks the next set of 7 Bribes to be purchased."],
  ["Overstock Regulations",20000,"Item Quantity in all shops increased by +20%. Takes effect only after Shops restock."],
  ["Double Exp Scheme",222222,"Whenever you claim AFK rewards, there is a 2.2% chance to get x2 EXP."],
  ["Tagged Indicators",30000,"Stamps drop +20% more often. Stacks with previous bribe of this type."],
  ["Fossil Fuel Legislation",55000,"Oil Barrel consumption chance is reduced to 80% of the original chance."],
  ["Five Aces in the Deck",70000,"Card drop rate boosted by 1.20x for all areas of the game."],
  ["Fake Teleport Tickets",99000,"Get +2 Map Teleport every 24 hours. Caps at 6, so being gone for 4 days only gives 6 tele."],
  ["The Art of the Steal",200000,"Unlocks the next set of 7 Bribes to be purchased."],
  ["Counterfeit Telepassports",300000,"You now get +4 Map Teleports every 24 hours, and caps at 12 before you need to login."],
  ["Weighted Marbles",725000,"+10% arcade balls recharge rate. You'll be drowning in balls in no time!"],
  ["Changing the Code",1500000,"Unlock the 2nd Alchemy Bubble slot for ALL players. Don't go tellin' Lava 'bout this one..."],
  ["Taxidermied Cog Pouches",750000,"+4 Cog Inventory slots."],
  ["Guild VIP Fraud",400000,"Logging in each day now contributes 20 GP to your guild, instead of the normal 10."],
  ["Library Double Agent",9156348,"+4 minimum Lv for all Talent Books from the library, so you get more of the goood stuff."],
  ["The Art of the Fail",25000000,"Unlocks the next set of 7 Bribes to be purchased."],
  ["Photoshopped Dmg Range",100000000,"Boosts Total Damage by +2%."],
  ["Glitched Acc Formula",300000000,"Boosts Total Accuracy by +2%"],
  ["Firewalled Defence",700000000,"Boosts Total Defence by +2%"],
  ["Bottomless Bags",1200000000,"Boosts Carry Capacity by +5%"],
  ["AFKeylogging",20000000000,"Boosts Skill AFK Gains Rate by +2%."],
  ["Guild GP Hack",2500000000,"Logging in each day now contributes 30 GP to your guild, instead of 20."],
  ["The Art of the Bail",0,"Unlock the next Bribe Set from the Garbage Tuna on Trash Island in World 2 to buy."],
  ["Random Garbage",8000000000000,"All random event bosses now drop Garbage Piles to give to the Garbage Tuna."],
  ["Godlier Creation",12121212121212,"The Godly Creation talent now gives up to +12 Stat bonus, instead of up to +4"],
  ["Fishermaster",251500000000,"+25% Fishing EXP, and +15% Fishing Efficiency, now and forever."],
  ["Muscles on Muscles",20000000000000000,"Boosts Total Damage by +2%"],
  ["Bottle Service",40000000000000,"Bottles, used to buy maps to new islands, wash up at the docks +10% more often."],
  ["Star Scraper",3300000000000000,"Get +33 Star Talent points, right now, for all characters, no questions asked."],
  ["The Art of the Grail",0,"You must unlock the next Bribe set from the Jade Emporium in World 6 to buy this."],
  ["Artifact Pilfering",300000000000000000,"Boosts Artifact find chance by a pleasantly large +20%"],
  ["Forge Cap Smuggling",4400000000000000000,"Boosts Forge Capacity by a smoking hot 1.30x"],
  ["Gold from Lead",71000000000000000000,"Boosts all Golden Food bonuses by +10%"],
  ["Nugget Fabrication",350000000000000000000,"Boosts the rate at which the Shovel generates Nuggets in Gaming by +20%"],
  ["Divine PTS Miscounting",5e+21,"Boosts Divinity PTS gain rate by +30%"],
  ["Loot Table Tampering",1e+23,"All items from Random Event Bosses are 1.20x more likely to drop than before."],
  ["The Art of the Flail",0,"Look buddy, I ain't got no more bribes, maybe an associate of mine will sort it out later..."],
];
const OWL = [["Feather Generation",5,1.1,100],["Bonuses of Orion",350,25,1000],["Feather Multiplier",500,1.11,2500],["Feather Cheapener",3000,1.16,30000],["Feather Restart",1000000,14,750000],["Super Feather Production",2000000,1.12,10000000],["Shiny Feathers",5000000,1.4,250000000],["Super Feather Cheapener",50000000,1.27,5000000000],["The Great Mega Reset",250000000000,20,100000000000]];
// [raw item, points sold for it end here]
const ANVIL_MATS = [["Grasslands1",5],["Grasslands2",15],["Grasslands3",25],["Jungle1",40],["Jungle3",55],["Forest1",70],["Forest3",85],["DesertA1",100],["DesertA3",115],["DesertB1",130],["DesertB3",150],["DesertC1",175],["DesertC2",200],["DesertC4",225],["SnowA2",250],["SnowB1",280],["SnowB3",310],["SnowC1",350],["SnowA4",375],["GalaxyA1",410],["GalaxyA3",440],["GalaxyA4",470],["GalaxyB1",500],["GalaxyB3",540],["GalaxyC1",600],["GalaxyC4",601]];
const ANVIL_PRODUCTS = [["CraftMat1",1],["CraftMat5",5],["CraftMat6",12],["CraftMat7",17],["CraftMat9",25],["CraftMat8",30],["CraftMat10",35],["CraftMat11",43],["CraftMat12",50],["CraftMat13",60],["CraftMat14",70]];

// ---- helpers (pure)
const SMITHING = 'ClassIcons43';
const cap = (a, n) => a.slice(0, n);
const upTo = (arr, max, sep = ', ') => { let o = ''; for (const t of arr) { const n = o ? o + sep + t : t; if (n.length > max) break; o = n; } return o; };
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const missing = (x, id) => x.list(x.ladder(id)?.missing).filter((m) => m && m.label);
const total = (x, raw) => { const h = x.own(raw); return x.num(h.chest) + x.num(h.loose); };
const named = (x, i) => x.chars.find((c) => c.i === i)?.name || `Character ${i + 1}`;
const byClass = (x, re) => x.chars.filter((c) => re.test(c.cls));
const CARRIER = /^(Journeyman|Maestro|Voidwalker|Infinilyte)$/, KNIGHT = /^(Royal Guardian|Divine Knight)$/;
const quest = (x, k) => x.chars.map((c) => ({ i: c.i, v: x.num(x.s[`QuestComplete_${c.i}`]?.[k], -1) })); // 1 done, 0 accepted, -1 not accepted
const questDone = (x, k) => quest(x, k).some((q) => q.v === 1);
const bank = (x) => x.num(x.s.MoneyBANK) + x.chars.reduce((t, c) => t + x.num(x.s[`Money_${c.i}`]), 0);
const place = (x, m) => x.w.WORLD.mapNames[m] || 'the map';
const wornBy = (x, raw) => x.chars.filter((c) => [0, 1].some((k) => x.list(x.s[`EquipOrder_${c.i}`]?.[k]).includes(raw))).map((c) => c.name);
const isGear = (raw) => /^(Equipment(?!Statues)|FishingRod|CatchingNet|TrapBoxSet|WorshipSkull|TestObj|Trophy)/.test(raw);
const recipe = (x, raw) => x.w.outgoing('item:' + raw, 'craft').map((e) => [e[2].slice(5), x.num(e[3])]);
const clean = (t) => String(t).replace(/_/g, ' ');
// an effect line with its number slots taken out, for a tile note
const tidy = (t) => { const s = String(t).split(/ Total| Current/)[0].replace(/[{}$^~&@]/g, '').replace(/^\s*[+-]?%?x?\s+/, '').replace(/\+ /g, '').replace(/\s+/g, ' ').trim().replace(/[.!]+$/, ''); return s ? s[0].toUpperCase() + s.slice(1) : ''; };

// ---- stamps: rule, x1, x2, levels per raise, material, base, growth, coins, growth (tools/build-game.mjs reads them from the game)
const GROUPS = [['combat', 'A', 'Combat'], ['skills', 'B', 'Skill'], ['misc', 'C', 'Misc']];
const NOT_AVAILABLE = ['StampA43', 'StampB28', 'StampB29', 'StampB33', 'StampB35', 'StampC13', 'StampC17'];
const FIND = {
  StampC4: 'Very rare drop from golden ball plays in the W2 Arcade, about 1 in 719K per play',
  StampC5: 'Very rare drop from golden ball plays in the W2 Arcade',
  StampC8: 'Very rare drop from golden ball plays in the W2 Arcade',
  StampC24: 'Drops from the Ancient Golem in Cavern 15, The Temple',
  StampC25: 'Drops from the Ancient Golem in Cavern 15, The Temple. Rarer than the Cavern Resource Stamp',
  StampC26: 'Sold in the Shimmerfin Grove shop, the W7 town',
  StampA44: 'Quest Lost Doll from Snootie in W7', StampB55: 'Quest Lost Amber from Snootie in W7', StampB56: 'Quest Lost Possum from Snootie in W7',
  StampB57: 'Quest To Guide a Shypig from Bloo Radley in W7', StampC27: "Quest The Hero's Journey from Bloo Radley in W7",
};
const EXALT = ['Crystallin', 'Multitool Stamp', 'Mason Jar Stamp', 'Golden Apple Stamp', 'Matty Bag Stamp', 'Card Stamp', 'Vendor Stamp', 'Kruker Stamp', 'Summoner Stone Stamp', 'Drippy Drop Stamp', 'Refinery Stamp', 'Golden Sixes Stamp', 'Cool Diggy Tool Stamp', 'Swag Swingy Tool Stamp', 'Gold Ball Stamp', 'Maxo Slappo Stamp'];
const VIAL = [[18, (l) => (30 * l) / (l + 7)], [59, (l) => 2 * l]], SIGIL = [12, 25, 40, 65, 75];
// The parts of the price that a save shows: vials with the Chemistry Set and Vial Mastery, the sigil with Chilled Yarn. The weekly
// merit is not in the save, so a price can be a little lower in the game, never higher.
export const vialMulti = (x) => { let lit = false; try { lit = mainframe(x).lit[10]; } catch { /* no lab yet */ } const v = Object.values(x.s.CauldronInfo?.[4] || {}).filter((n) => x.num(n) >= 13).length; return (lit ? 2 : 1) * (1 + ((x.num(x.s.Rift?.[0]) > 34 ? 2 * v : 0) + 0.5 * x.num(x.s.UpgVault?.[42])) / 100); };
export const stampMath = (x) => {
  const hyd = Math.min(90, x.num(x.s.Atoms?.[0]) * x.num(x.o[134])), vials = vialMulti(x) * VIAL.reduce((t, [i, f]) => t + f(x.num(x.s.CauldronInfo?.[4]?.[i])), 0);
  const sig = (SIGIL[x.num(x.s.CauldronP2W?.[4]?.[13], -1)] || 0) * (1 + x.num(x.s.Sailing?.[3]?.[16])), base = (1 / (1 + sig / 100)) * Math.max(0.1, 1 - vials / 100);
  const gild = Math.max(0, Math.floor(x.num(x.o[154])));
  const coin = Math.max(0.1, 1 - vials / 100) * (x.num(x.s.BribeStatus?.[0]) === 1 ? 0.92 : 1);
  return { hyd, gild, g: gild > 0 ? 0.05 : 1, coins: (r, lv) => r.f[7] * coin * Math.max(1.05, r.f[8] - (lv / (lv + 5 * r.step)) * 0.25) ** (lv * (10 / r.step)), cost: (r, lv, h, k = 1) => Math.max(1, Math.floor(r.base * k * Math.max(0.1, 1 - h / 100) * base * Math.pow(r.grow, Math.pow(Math.max(0, Math.round(lv / r.step) - 1), 0.8)))) };
};
// what a stamp gives at a level, before the boosts that count for all stamps
const stampGives = ([k, a, b], lv) => (k === 'decay' ? (a * lv) / (lv + b) : k === 'add' ? (b ? (((a + b) / b + 0.5 * (lv - 1)) / (a / b)) * lv * a : a * lv) : a * lv);
const short2 = (v) => (v >= 100 ? Math.round(v) : +v.toFixed(v >= 10 ? 1 : 2));
const gives = (r) => { const at = Math.max(r.lv, r.max), a = stampGives(r.f, at), b = stampGives(r.f, at + r.step), n = (v) => (v >= 100 ? Math.round(v) : +v.toFixed(v >= 10 ? 1 : 2)); return r.f[0] === 'decay' && b / a < 1.01 ? `Almost maxed: ${n(a)} to ${n(b)} ${r.effect}.` : `${n(a)} to ${n(b)} ${r.effect}.`; };
// Every raise your stock pays for without touching more than a quarter of any material: name, from, to and levels gained.
export const cheapStamps = (x) => keep1(x, () => {
  const m = stampMath(x), left = {}, out = [], purse = bank(x) * 0.02;
  for (const r of stampRows(x)) {
    if (!r.known || !(r.lv > 0) || isGear(r.mat) || beanNeed(x, r.mat) > 0 || (r.top && r.max >= r.top)) continue;
    left[r.mat] ??= r.have * 0.25; let to = Math.max(r.lv, r.max), spent = 0;
    while (!(r.top && to >= r.top)) { const c = m.cost(r, to, 0); if (c > left[r.mat]) break; let gold = 0; for (let k = to; k < to + r.step; k++) gold += m.coins(r, k); if (gold > purse) break; left[r.mat] -= c; spent += c; to += r.step; }
    if (to > Math.max(r.lv, r.max)) out.push({ ...r, to, spent, gain: to - r.lv });
  }
  return out.sort((a, b) => (b.goal > b.lv) - (a.goal > a.lv) || EXALT.includes(b.name) - EXALT.includes(a.name) || b.gain - a.gain);
});
const RAISES = new WeakMap(), keep1 = (x, f) => { if (!RAISES.has(x.s)) RAISES.set(x.s, f()); return RAISES.get(x.s); };
export const stampRows = (x) => {
  const ex = x.list(x.s.Compass?.[4]).map(String), want = new Map(missing(x, 'stamps').map((m) => [m.label, m.goal])), m = stampMath(x);
  return GROUPS.flatMap(([k, L], g) => x.list(x.C.stamps?.[k]).map((st, i) => {
    const raw = `Stamp${L}${i + 1}`, d = COST[raw] || [], lv = x.num(x.s.StampLv?.[g]?.[i]), max = x.num(x.s.StampLvM?.[g]?.[i]);
    const r = { raw, g, i, name: st.name, lv, max, f: d, step: x.num(d[3], 1) || 1, mat: d[4] || '', base: x.num(d[5]), grow: x.num(d[6]), top: STAMP_MAX[st.name] || 0, effect: String(st.effect || '').replace('{', '').replace(/^\+?%? ?/, ''), off: NOT_AVAILABLE.includes(raw), exalted: ex.includes('_ab'[g] + i), goal: want.get(st.name) || 0 };
    const known = r.base > 0 && r.grow > 0 && !!node('item:' + r.mat), at = Math.max(lv, max);
    return { ...r, known, have: known ? total(x, r.mat) : 0, cost: known ? m.cost(r, at, m.hyd, m.g) : 0, plain: known ? m.cost(r, at, 0) : 0, matName: known ? node('item:' + r.mat).n : '' };
  }));
};
// golden food the Beanstalk still wants
const beanNeed = (x, raw) => {
  const i = x.list(x.C.goldFoods).indexOf(raw), shop = String(x.s.Ninja?.[102]?.[9] || '');
  if (i < 0 || i > 16 || !shop.includes('a')) return 0;
  const lv = x.num(x.s.Ninja?.[104]?.[i]);
  return lv === 0 ? 1e4 : lv === 1 && shop.includes('b') ? 1e5 : lv === 2 && shop.includes('b') && x.num(x.o[475]) >= 1 ? 1e6 : 0;
};
const stampTile = (x, r) => {
  const t = { id: 'item:' + r.raw, icon: r.raw, name: r.name };
  if (r.off && !r.lv) return { ...t, state: 'locked', bottom: 'no source', note: 'Reference lists say this stamp cannot be obtained now' };
  if (!r.lv) return { ...t, state: 'locked', bottom: r.max > 0 ? 'buy' : 'find', note: r.max > 0 ? 'Collected but level 0. Buy it on the Stamps screen' : FIND[r.raw] || 'Not found yet. Open it for drops and quests' };
  const ex = r.exalted ? 'Exalted. ' : '', top = (r.exalted ? '*' : '') + r.lv, bar = r.top ? { cur: r.lv, goal: r.top } : {};
  if (r.lv < r.max) return { ...t, ...bar, top, state: 'ready', bottom: `+${r.max - r.lv} lv`, note: `${ex}Max ${r.max} is already paid. Only coins are missing` };
  if (r.top && r.lv >= r.top) return { ...t, ...bar, top, state: 'done', bottom: 'maxed', note: `${ex}At the practical ceiling of ${r.top}` };
  if (!r.known) return { ...t, ...bar, top, state: 'open', bottom: `lv ${r.lv}`, note: `${ex}See the Stamps screen for the next cost` };
  if (isGear(r.mat)) return { ...t, ...bar, top, state: r.goal > r.lv ? 'next' : 'open', bottom: r.have >= r.cost ? 'stocked' : 'craft', note: `${ex}Next max ${r.max + r.step}: ${plural(r.cost, r.matName)}, crafted at the anvil. You hold ${x.fmt(r.have)}` };
  return { ...t, ...bar, top, state: r.goal > r.lv ? 'next' : 'open', bottom: r.have >= r.cost ? 'stocked' : 'short', note: `${ex}Next max ${r.max + r.step}: up to ${x.fmt(r.cost)} ${r.matName}, you own ${x.fmt(r.have)}${r.goal > r.lv ? `. Goal ${r.goal}` : ''}` };
};
const stampRecipe = (x, r, cost, note) => ({ id: 'item:' + r.raw, icon: r.raw, name: r.name, state: r.have >= cost ? 'ready' : 'next', note, parts: [{ id: 'item:' + r.mat, qty: cost, have: r.have }] });
const W7Q = [['Snootie1', 'Snootie', 'StampB56', 'Little Rock Stamp', 'find Pommsie in Pebble Cove, the 1st Spelunking cave'], ['Snootie2', 'Snootie', 'StampB55', 'Amber Stamp', 'find a blue amber'], ['Snootie3', 'Snootie', 'StampA44', 'Gud EXP Stamp', 'find Mister Jazzie in Bizarro, the 7th Spelunking cave'], ['Bloo_Radley1', 'Bloo Radley', 'StampB57', 'Hardhat Stamp', 'reach Pinpoint Summit, the map above him'], ['Bloo_Radley2', 'Bloo Radley', 'StampC27', 'Corale Stamp', 'kill every Demonblub on the map before one respawns']];
const W7MAP = { Snootie: 303, 'Bloo Radley': 308 };
const questSteps = (x) => W7Q.filter(([k]) => !questDone(x, k)).map(([k, npc, raw, stamp, task], n, all) => {
  const acc = quest(x, k).filter((q) => q.v === 0).map((q) => named(x, q.i)), lead = all.find((q) => q[1] === npc)[0] === k;
  return { title: `${stamp}: ${task}`, text: `${npc} stands in ${place(x, W7MAP[npc])}. ${acc.length ? `Accepted on ${upTo(acc, 70)}.` : lead ? 'Nobody has accepted it yet. Talk to the NPC first.' : 'Opens on the character that finishes the quest before it.'}`, state: acc.length ? 'ready' : lead ? 'next' : 'locked', items: [raw] };
});
const stampSum = (x) => { const r = stampRows(x); return { rows: r, lv: r.reduce((t, s) => t + s.lv, 0), own: r.filter((s) => s.lv > 0).length, all: r.filter((s) => !s.off || s.lv > 0).length, buy: r.reduce((t, s) => t + (s.lv > 0 ? Math.max(0, s.max - s.lv) : 0), 0) }; };

const stamps = {
  id: 'stamps', name: 'Stamps', world: 1, icon: 'StampA1', tagline: 'Permanent bonuses, gated by materials and bags', ladder: 'stamps', books: ['stamps'],
  how: [
    { title: 'Two costs', icon: 'Quest52', text: 'Coins raise a stamp inside its max level. Materials raise the max itself. Buy every paid level first, then spend materials on the max.' },
    { title: 'Why a raise is blocked', icon: 'InvBag1', text: 'The whole material cost must fit in one character\'s bags. Raise on a Beginner-line character with Extra Bags, the Ruck Sack prayer, carry star signs and full pouches.' },
    { title: 'Hydrogen discount', icon: 'ClassIcons49', text: 'The Hydrogen atom cuts the next max cost more every day, up to 90%. Any max raise resets it to 0, so spend it on one expensive stamp and do the cheap ones after.' },
    { title: 'Gilded Stamps', icon: 'StampC3', text: 'Each one cuts the material cost of the next max raise by 95% and is used up automatically. The daily chance is 1% per 100 total stamp levels, so 10,000 levels means one a day.' },
    { title: 'Exalted stamps', icon: 'StampB46', text: 'The Wind Walker Compass exalts a limited number of stamps for at least double the bonus. Public order: Crystallin, Multitool, Mason Jar, then Golden Apple, Matty Bag, Card, Vendor.' },
    { title: 'Which stamps matter', icon: 'StampC9', text: 'Raise the named stamps of the next rung first. Capacity stamps, Crystallin, Mason Jar, Card and Golden Apple recur on every rung. Then spread cheap levels for the total.' },
  ],
  summary(x) { const s = stampSum(x); if (!s.lv) return { headline: 'No stamps read', sub: 'Open the Stamps screen at Mr Pigibank', locked: true }; return { headline: `${x.fmt(s.lv)} total levels`, sub: x.num(x.o[154]) >= 1 ? `${plural(Math.floor(x.num(x.o[154])), "Gilded Stamp")} to use` : s.buy ? `${plural(s.buy, "paid level")} waiting for coins` : `${s.own} of ${s.all} stamps collected`, cur: s.own, goal: s.all }; },
  build(x) {
    const { rows, lv, own, all, buy } = stampSum(x);
    if (!lv) return { blocks: [{ type: 'tips', items: [{ title: 'No stamp data in this save', text: 'Talk to Mr Pigibank in Blunder Hills and open the Stamps screen once, then sync again.' }] }] };
    const m = stampMath(x), hold = (r) => { const n = beanNeed(x, r.mat); return n > 0 && x.own(r.mat).total >= n * 0.25; };
    const live = rows.filter((r) => r.lv > 0 && r.known && r.lv >= r.max && !(r.top && r.lv >= r.top)), wants = live.filter((r) => r.goal > r.lv);
    const rank = (r) => (r.goal > r.lv ? 0 : r.exalted ? 1 : EXALT.includes(r.name) ? 2 : 3);
    const big = live.filter((r) => !hold(r) && !isGear(r.mat) && r.have >= r.cost && r.plain > r.have).sort((a, b) => rank(a) - rank(b) || a.lv / (a.top || 999) - b.lv / (b.top || 999));
    const cheap = m.gild > 0 ? [] : live.filter((r) => !hold(r) && r.plain <= r.have * 0.25).sort((a, b) => rank(a) - rank(b) || a.plain / Math.max(1, a.have) - b.plain / Math.max(1, b.have));
    const short = live.filter((r) => r.have < r.cost && !isGear(r.mat)).sort((a, b) => rank(a) - rank(b) || b.have / b.cost - a.have / a.cost);
    const car = byClass(x, CARRIER)[0], lost = rows.filter((r) => !r.lv && !r.off), steps = [];
    const deal = m.gild > 0 ? "a Gilded Stamp" : `the ${Math.round(m.hyd)}% discount`, now = wants.filter((r) => !hold(r) && r.have >= r.cost), heldBack = wants.filter(hold);
    if (buy) steps.push({ title: `Buy ${plural(buy, 'paid level')}`, state: 'ready', text: upTo(rows.filter((r) => r.lv > 0 && r.max > r.lv).map((r) => `${r.name} ${r.lv}/${r.max}`), 150) + '. Only coins are needed.' });
    if (now.length) steps.push({ title: `Raise the max of ${upTo(now.map((r) => r.name), 60)}`, state: m.gild > 0 || m.hyd >= 80 ? 'ready' : 'next', text: `You own the material: ${upTo(now.map((r) => `${r.name} ${r.lv} to ${r.goal}`), 110)}.${m.gild > 0 ? ` Each raise uses one of your ${m.gild} Gilded Stamps (95% off).` : ' The first raise resets the Hydrogen discount.'}${car ? ` Do it on ${car.name} (${car.cls}).` : ''}`, items: now.map((r) => r.mat) });
    if (heldBack.length) steps.push({ title: `Hold ${heldBack[0].matName} for the Beanstalk`, state: 'locked', text: `${heldBack[0].name} uses the same food. Deposit ${x.fmt(beanNeed(x, heldBack[0].mat))} first (you own ${x.fmt(x.own(heldBack[0].mat).total)}), then raise the stamp.`, items: [heldBack[0].mat] });
    if (m.gild > 0 && big.length) steps.push({ title: `Use the other Gilded Stamps on costly raises`, state: 'open', text: `They apply by themselves, so skip cheap raises until they are gone. Good ones: ${upTo(big.map((r) => r.name), 130)}.` });
    const many = m.gild > 0 ? [] : cheapStamps(x), more = many.reduce((n, r) => n + r.gain, 0);
    if (more) steps.push({ title: `Raise ${plural(many.length, 'stamp')} for +${x.fmt(more)} levels`, state: 'ready', text: `Your stock pays for this with three quarters of every material left, no discount needed: ${upTo(many.map((r) => `${r.name} to ${r.to}`), 170)}. Total goes from ${x.fmt(lv)} to ${x.fmt(lv + more)}${lv < 1e4 && lv + more >= 1e4 ? ', which means a Gilded Stamp every day' : ''}. The full list is below.` });
    const byName = Object.fromEntries(rows.map((r) => [r.name, r]));
    return { blocks: [
      { type: 'stats', items: [
        { label: 'Total levels', value: lv, sub: lv < 1e4 ? `${x.fmt(1e4 - lv)} to a Gilded Stamp every day` : 'Gilded chance is at 100%', icon: 'StampA1' },
        { label: 'Collected', value: `${own} / ${all}`, sub: lost.length ? `${lost.length} left to find` : 'all of them' },
        { label: 'Paid levels to buy', value: buy, sub: 'coins only', tone: buy ? 'gold' : 'good' },
        { label: 'Hydrogen discount', value: `${Math.round(m.hyd)}%`, sub: 'resets on any max raise', tone: m.hyd >= 80 ? 'gold' : '' },
        { label: 'Gilded Stamps', value: m.gild, sub: 'next raise costs 95% less', tone: m.gild ? 'gold' : '' },
        { label: 'Exalted', value: rows.filter((r) => r.exalted).length, sub: 'chosen at the Compass' },
      ] },
      { type: 'steps', title: 'Do next here', items: steps },
      { type: 'recipes', title: 'Named stamps of the next rung', note: `Material for the next max level${m.gild > 0 ? ' with a Gilded Stamp' : ' with today\'s Hydrogen discount'}. The price in the game can be a little lower when the weekly merit helps.`, items: wants.map((r) => stampRecipe(x, r, r.cost, `${r.lv} now, goal ${r.goal}, ${plural(Math.max(1, Math.ceil((r.goal - r.max) / r.step)), 'raise')} of ${r.step}. Next raise: ${gives(r)}${hold(r) ? ` The Beanstalk wants ${x.fmt(beanNeed(x, r.mat))} of this food first.` : ''}`)) },
      { type: 'farm', title: 'Materials you are short of', note: `For the next max raise with ${deal}. Named stamps come first.`, items: cap(short, 12).map((r) => ({ raw: r.mat, need: r.cost, label: r.name, note: `for ${r.name} max ${r.max + r.step}` })) },
      { type: 'recipes', title: 'Stamps paid in crafted gear', note: `These take whole items, not materials. Craft them at the anvil, then raise the max${m.gild > 0 ? ' while Gilded Stamps last' : ''}. Parts are for the whole amount.`, items: cap(live.filter((r) => isGear(r.mat)).sort((a, b) => rank(a) - rank(b) || a.cost - b.cost), 10).map((r) => { const own = total(x, r.mat), n = Math.max(0, r.cost - own), parts = [{ id: 'item:' + r.mat, qty: r.cost, have: own }, ...recipe(x, r.mat).map(([q, k]) => ({ id: 'item:' + q, qty: k * n, have: total(x, q) }))].filter((q) => q.qty > 0); return { id: 'item:' + r.raw, icon: r.raw, name: `${r.name} to max ${r.max + r.step}`, state: parts.every((q) => q.have >= q.qty) ? 'ready' : 'next', note: `Level ${r.lv}. Needs ${x.fmt(r.cost)} ${x.item(r.mat)}${n ? `, ${x.fmt(n)} still to craft` : ', already in hand'}.`, parts }; }) },
      { type: 'recipes', title: m.gild > 0 ? 'Good uses of your Gilded Stamps' : 'Other good uses of the discount', note: m.gild > 0 ? 'Your stock covers these only with a Gilded Stamp. Bags can still block one.' : 'Your stock covers these only while the discount is up. Pick one. Bags can still block it.', items: cap(big.filter((r) => !(r.goal > r.lv)), 16).map((r) => stampRecipe(x, r, r.cost, `Level ${r.lv}, next max ${r.max + r.step}. ${gives(r)} ${x.fmt(r.plain)} without the discount.`)) },
{ type: 'table', title: 'Raises your stock already pays for', note: 'At most a quarter of each material is used. Bags can block a big one: the character must carry the whole amount.', cols: ['Stamp', { label: 'Level', num: true }, { label: 'To', num: true }, 'Costs', 'Gives'], rows: many.map((r) => [{ id: 'item:' + r.raw, name: r.name, icon: r.raw }, r.lv, r.to, { id: 'item:' + r.mat, icon: r.mat, name: `${x.fmt(r.spent)} ${r.matName}` }, `${short2(stampGives(r.f, r.lv))} to ${short2(stampGives(r.f, r.to))} ${r.effect}`]) },
      { type: 'steps', title: 'World 7 stamp quests', note: 'One stamp per account, so one character is enough.', items: questSteps(x) },
      { type: 'tiles', size: 'm', title: 'Stamps you have not found', note: 'Open one for its drops and quests.', items: lost.map((r) => { const hand = r.max > 0 || total(x, r.raw) > 0; return { id: 'item:' + r.raw, icon: r.raw, name: r.name, state: hand ? 'ready' : 'next', bottom: hand ? 'hand in' : 'find', note: FIND[r.raw] || 'See the drops and quests in the panel' }; }) },
      { type: 'tiles', size: 's', title: 'Exalt order', note: 'Public priority list, best first. Green is already exalted. The Compass shows how many exalts you have left.', items: EXALT.map((n) => byName[n]).filter((r) => r && r.lv > 0).map((r, n) => ({ id: 'item:' + r.raw, icon: r.raw, name: r.name, top: `#${n + 1}`, bottom: r.exalted ? 'exalted' : `lv ${r.lv}`, state: r.exalted ? 'done' : 'open', note: r.effect })) },
      ...GROUPS.map(([, , label], g) => ({ type: 'tiles', size: 's', title: `${label} stamps`, note: g === 0 ? 'The bar runs to the practical ceiling. A star marks exalted stamps. Stocked: material in hand, but bags may block it. Short: farm the material.' : '', items: rows.filter((r) => r.g === g).map((r) => stampTile(x, r)) })),
    ] };
  },
  sources: ['https://gameslikefinder.com/article/idleon-best-stamps/', 'https://idleon.wiki/wiki/Stamps', 'https://www.digitaltq.com/wiki/idleon/stamps'],
};

// ---- statues (opt 69 is the Statue Man tier: 2 allows onyx, 3 allows zenith)
const GRADE = ['Normal', 'Gold', 'Onyx', 'Zenith'];
const statueRows = (x) => x.list(x.C.statues).map((st, i) => {
  const g = Math.min(3, Math.max(0, x.num(x.s.StuG?.[i]))), raw = `EquipmentStatues${i + 1}`, tier = x.num(x.o[69]);
  const lv = x.maxOf(x.chars.map((c) => x.num(x.s[`StatueLevels_${c.i}`]?.[i]?.[0])));
  return { i, raw, name: st.name, effect: String(st.effect || '').replace('%', '').trim(), g, lv, n: total(x, raw), need: i > 0 && g === 1 && tier >= 2 ? 2e4 : i > 0 && g === 2 && tier >= 3 ? 1e6 : 0 };
});
const SPOTS = [
  { mob: 'ram', map: 116, st: [1, 2, 3, 6, 13, 14, 17], how: 'Crystal Cattle' }, { mob: 'beanG', map: 14, st: [0, 4], how: 'Crystal Carrot' }, { mob: 'steak', map: 62, st: [7, 8, 9, 10, 11, 12], how: 'Crystal Crabal' },
  { mob: 'penguin', map: 108, st: [15], how: 'Time Candy or active kills' }, { mob: 'glass', map: 110, st: [16], how: 'Time Candy or active kills' }, { mob: 'snakeB', map: 111, st: [18], how: 'Time Candy or active kills' },
  { mob: 'w4c1', map: 160, st: [19, 20, 21], how: 'Crystal Custard' }, { mob: 'w5c2', map: 213, st: [22, 23, 24], how: 'Crystal Capybara' }, { mob: 'w6d2', map: 263, st: [25, 26, 27], how: 'Crystal Candalight' },
  { mob: 'caveB', world: 5, name: 'Gloomie Mushroom, Cavern 9', st: [28], how: 'AFK in the Caverns' }, { mob: 'caveC', world: 5, name: 'Ancient Golem, Cavern 15', st: [29], how: 'AFK in the Caverns' },
  { mob: 'Crystal6', world: 7, name: 'Any World 7 fighting map', st: [30, 31], how: 'AFK, or Crystal Cuttlefish' },
];
const ZENITH = ['True Zen', 'Kruk Bubbles', 'Lamp Boost', 'Double Cluster', 'Bubble Boost', 'Super Dupers', 'Most Grandiose', 'Giga Symbols', 'Woozle Wuzzle', 'Classy Gogo', 'Kingdomercial', 'Lumilicious'];
const ZENITH_FIRST = [3, 0, 2, 5, 1];
const zenithCost = (i, lv) => { const [a, b] = ZENITH_COST[i]; return Math.floor(lv + a * Math.pow(b, lv)); };
const clusters = (x) => x.num(x.o[486]) + total(x, 'Quest110');
const statues = {
  id: 'statues', name: 'Statues', world: 1, icon: 'EquipmentStatues1', tagline: 'Levels from deposits, multipliers from grades', ladder: 'statues', books: ['statues'],
  how: [
    { title: 'Grades', icon: 'SmithingHammerChisel2', text: 'Normal counts for one character. Gold shares it with everyone. Onyx doubles the bonus. Zenith multiplies it by 1.5 again. All of it happens at the Town Marble in Blunder Hills.' },
    { title: 'Stacks needed', icon: 'SmithingHammerChisel3', text: 'Drop a stack of exactly 20,000 to make a Gold statue Onyx, and exactly 1,000,000 to make an Onyx one Zenith. Do not deposit a statue for levels while you save it for a grade.' },
    { title: 'Crystal farming', icon: 'CardsA0', text: 'Most statues come from crystal mobs. Use a Divine Knight line character: Orb of Remembrance adds drop rate per kill and Divine Intervention respawns a cleared map.' },
    { title: 'Double drops', icon: 'TalentBook1', text: 'Stack the 2x statue sources: Statue Metallurgy, Double Aint Enough (Legend), Parallel Statues (Arcane Cultist), Grey Hardhat (Spelunking), Kattlekruk minor link, a palette colour.' },
    { title: 'Zenith clusters', icon: 'Quest110', text: 'With cluster farming ON, 1,000,000 of a statue in one inventory, outside town, turns into a cluster. Keep the stacks you save for a grade off that character.' },
    { title: 'Spend clusters', icon: 'SmithingHammerChisel4', text: 'Hand them to the Zenelith in W7. Public advice: Double Cluster, then True Zen, Lamp Boost and Super Dupers. Cheap Kruk Bubbles levels add bubbles Kattlekruk can raise.' },
    { title: 'Deposits', icon: 'aUpgradesY2', text: 'Each Onyx statue adds 10% to deposit value and each Zenith one 25%. The Startue Exp bubble and the Skinny 0 Cal vial raise it too.' },
  ],
  summary(x) { const r = statueRows(x), z = r.filter((s) => s.g >= 3).length; if (!x.list(x.s.StuG).length) return { headline: 'No statues read', sub: 'Bring Sculpting Tools to the Town Marble', locked: true }; const n = r.filter((s) => s.need && s.n < s.need).sort((a, b) => b.n / b.need - a.n / a.need)[0], go = r.filter((s) => s.need && s.n >= s.need); return { headline: `${z} of ${r.length} Zenith`, sub: go.length ? `${go[0].name} stack is ready to hand in` : n ? `Next: ${n.name} ${x.fmt(n.n)} / ${x.fmt(n.need)}` : `${x.fmt(r.reduce((t, s) => t + s.lv, 0))} total levels`, cur: z, goal: r.length }; },
  build(x) {
    const r = statueRows(x);
    if (!x.list(x.s.StuG).length) return { blocks: [{ type: 'tips', items: [{ title: 'Statues are not unlocked in this save', text: 'Buy Sculpting Tools in the Blunder Hills shop and drop them at the Town Marble.' }] }, { type: 'places', items: [{ map: 0, id: 'npc:Town_Marble', name: 'Town Marble', state: 'next' }] }] };
    const up = r.filter((s) => s.need).sort((a, b) => b.n / b.need - a.n / a.need), kach = r.find((s) => s.i === 5), steps = [], dk = byClass(x, KNIGHT), on = x.num(x.o[487]) > 0;
    const lvMiss = missing(x, 'statues').filter((m) => / statue$/.test(m.label));
    const ready = up.filter((s) => s.n >= s.need), zen = r.filter((s) => s.g >= 3), piles = zen.filter((s) => s.n >= 1e5).sort((a, b) => b.n - a.n), onyx = up.filter((s) => s.need === 2e4 && s.n < s.need);
    for (const s of ready) { const h = x.w.holdersOf(x.s, s.raw)[0]; steps.push({ title: `Make ${s.name} ${GRADE[s.g + 1]}`, state: 'ready', text: `Drop exactly ${x.fmt(s.need)} at the Town Marble in Blunder Hills.${h ? ` ${h.who} holds ${x.fmt(h.qty)}.` : ''}`, items: [s.raw] }); }
    const mono = x.chars.map((c) => ({ c, q: ['Monolith1', 'Monolith2', 'Monolith3'].map((k) => x.num(x.s[`QuestComplete_${c.i}`]?.[k], -1)) }));
    const score = (m) => m.q.filter((v) => v === 1).length * 10 + m.q[0] + (KNIGHT.test(m.c.cls) ? 0.5 : 0), open3 = mono.filter((m) => m.q[2] !== 1).sort((a, b) => score(b) - score(a));
    const left = kach && kach.g === 1 && kach.need && kach.n < kach.need;
    if (left) { const h = x.w.holdersOf(x.s, kach.raw)[0]; steps.push({ title: `Kachow Onyx: ${x.fmt(kach.need - kach.n)} short`, state: 'next', text: `Mobs do not drop it.${h ? ` ${h.who} holds ${x.fmt(h.qty)}.` : ''} The third Monolith quest in ${place(x, 162)} pays 10,000 once per character.${open3[0] ? ` Furthest along: ${open3[0].c.name}.` : ' Every character has done it.'}`, items: [kach.raw] }); }
    const c = up.find((s) => s.need === 1e6 && s.n < s.need); if (c) { const sp = SPOTS.find((p) => p.st.includes(c.i)); steps.push({ title: `Closest Zenith: ${c.name} ${x.fmt(c.n)} of 1M`, state: 'next', text: `Farm it at ${sp?.name || place(x, sp?.map)} (${sp?.how || 'see drops'})${dk[0] ? ` with ${dk[0].name}` : ''}. Stop depositing this statue.`, items: [c.raw] }); }
    if (piles.length) { const h = x.w.holdersOf(x.s, piles[0].raw); steps.push({ title: `Cluster pile: ${piles[0].name} ${x.fmt(piles[0].n)} of 1M`, state: on ? 'next' : 'open', text: `Already Zenith, so this pile can become a Zenith Cluster. Bring it into one inventory and fill it to 1M outside town. Now in ${upTo(h.map((v) => `${v.who} ${x.fmt(v.qty)}`), 60)}. Cluster farming is ${on ? 'ON' : 'OFF, switch it at the Zenelith'}.`, items: [piles[0].raw] }); }
    const cl = clusters(x), buyI = ZENITH_FIRST.filter((i) => x.num(x.s.Spelunk?.[45]?.[i]) < ZENITH_COST[i][2]);
    return { blocks: [
      { type: 'stats', items: [
        { label: 'Zenith', value: `${zen.length} / ${r.length}`, sub: '1.5x on top of Onyx', icon: 'SmithingHammerChisel4', tone: 'gold' },
        { label: 'Onyx or better', value: `${r.filter((s) => s.g >= 2).length} / ${r.length}`, sub: 'doubles the bonus', icon: 'SmithingHammerChisel3' },
        { label: 'Total levels', value: r.reduce((t, s) => t + s.lv, 0), icon: 'EquipmentStatues1' },
        { label: 'Zenith clusters', value: cl, sub: on ? 'cluster farming is ON' : 'cluster farming is OFF', icon: 'Quest110', id: 'item:Quest110' },
      ] },
      { type: 'steps', title: 'Do next here', items: steps },
      { type: 'bars', title: 'Closest to the next grade', note: 'Owned against the stack you hand in at the Town Marble.', items: cap(up, 12).map((s) => ({ id: 'item:' + s.raw, icon: s.raw, label: `${s.name} to ${GRADE[s.g + 1]}`, cur: s.n, goal: s.need, state: s.n >= s.need ? 'ready' : 'next' })) },
      { type: 'farm', title: 'Statues to farm for a grade', note: 'Who holds them now and where they drop.', items: cap([...onyx, ...up.filter((s) => s.need === 1e6 && s.n < s.need)], 10).map((s) => ({ raw: s.raw, need: s.need, label: s.name, note: `to ${GRADE[s.g + 1]}${s.i === 5 ? ', quest rewards only' : ([28, 29, 30, 31].includes(s.i) ? `, ${SPOTS.find((p) => p.st.includes(s.i)).name}` : '')}` })) },
      { type: 'chars', title: 'Monolith quests: who can still earn 10,000 Kachow', note: `The Monolith stands in ${place(x, 162)}. Quest 2 consumes 20,000 Power Statues. Quest 3 counts 100,000 statues looted on that character.`, items: left ? mono.map(({ c: ch, q }) => ({ i: ch.i, state: q[2] === 1 ? 'done' : q[1] === 1 || q[0] === 1 ? 'ready' : q[0] >= 0 ? 'next' : 'open', text: q[2] === 1 ? 'All three done, reward taken' : q[1] === 1 ? 'Quest 3: loot 100,000 statues by hand' : q[0] === 1 ? 'Quest 2: hand in 20,000 Power Statues' : q[0] === 0 ? 'Quest 1 accepted: 250 statue levels and 17 different statues carried' : 'Not started: 250 statue levels and 17 different statues carried' })) : [] },
      { type: 'places', title: 'Where each statue drops', note: 'Community crystal maps. Crystal drops are the same on every map of that world, so a faster respawn wins.', items: SPOTS.map((p) => { const mine = p.st.map((i) => r[i]).filter(Boolean), need = mine.filter((s) => s.need); return { map: p.map, world: p.world, id: 'monster:' + p.mob, name: p.name, state: need.length ? (need.includes(up[0]) || need.includes(c) ? 'next' : 'open') : mine.length && mine.every((s) => s.g >= 3) ? 'done' : 'open', req: p.how, note: upTo(mine.map((s) => (s.need ? `${s.name} ${x.fmt(s.n)}/${x.fmt(s.need)}` : `${s.name} ${GRADE[s.g]}`)), 150) }; }) },
      { type: 'tiles', size: 'm', title: 'All statues', note: 'Corner letter is the grade: N, G, O, Z. The bar fills to the next stack, or to a cluster once Zenith.', items: r.map((s) => ({ id: 'item:' + s.raw, icon: s.raw, name: s.name, top: GRADE[s.g][0], bottom: `Lv ${s.lv}`, ...(s.need ? { cur: s.n, goal: s.need } : s.g >= 3 ? { cur: s.n, goal: 1e6 } : {}), state: s.need && s.n >= s.need ? 'ready' : s.g >= 3 ? 'done' : s === up[0] ? 'next' : 'open', note: `${GRADE[s.g]}, ${s.effect.toLowerCase()}. Owned ${x.fmt(s.n)}${s.need ? ` of ${x.fmt(s.need)} for ${GRADE[s.g + 1]}` : ''}` })) },
      { type: 'bars', title: 'Statue levels the ladder still asks for', note: 'Deposit at the Town Marble, only statues that are not saved for a grade.', items: cap(lvMiss, 10).filter((m) => !/ onyx$| zenith$/i.test(m.label)).map((m) => { const s = r.find((v) => v.name + ' statue' === m.label); return { id: s && 'item:' + s.raw, icon: s?.raw, label: m.label, cur: m.cur, goal: m.goal, state: 'next' }; }) },
      { type: 'tiles', size: 'm', title: 'Zenith Market', note: `You hold ${x.fmt(cl)} clusters. The Zenelith is in ${place(x, 302)}.`, items: x.num(x.o[69]) < 3 ? [] : ZENITH.map((name, i) => { const lv = x.num(x.s.Spelunk?.[45]?.[i]), max = ZENITH_COST[i][2], cost = zenithCost(i, lv), d = tidy(x.C.zenith?.[i]?.desc || ''); return { icon: 'Quest110', name, top: `${lv}/${max}`, bottom: lv >= max ? 'max' : x.fmt(cost), cur: lv, goal: max, state: lv >= max ? 'done' : cost <= cl ? 'ready' : i === buyI[0] ? 'next' : 'open', note: `${d}. ${lv >= max ? 'Maxed' : `Next level costs ${cost === 1 ? '1 cluster' : `${x.fmt(cost)} clusters`}`}${ZENITH_FIRST.includes(i) ? '. Priority buy' : ''}` }; }) },
    ] };
  },
  sources: ['https://gameslikefinder.com/article/idleon-statues-guide/', 'https://www.digitaltq.com/wiki/idleon/statue-farming-guide', 'https://www.digitaltq.com/wiki/idleon/quests/monolith-85'],
};

// ---- vault
const vaultLv = (x, i) => x.num(x.s.UpgVault?.[i]);
// Companion and Sushi discounts are left out, so this is an upper bound on the real price.
const vaultCost = (x, i, lv) => {
  const [a, b] = VAULT_COST[i] || [0, 0], base = lv + (a + lv) * Math.pow(b, lv), darts = 1 / (1 + x.num(x.o[437]) / 100);
  return i < 33 ? Math.max(0.001, darts / (1 + (vaultLv(x, 13) * 4) / 100)) * base : Math.max(0.01, darts) * Math.pow(1.1, Math.max(0, i - 61)) * base;
};
const VICON = [[/vault/i, 'EquipmentNametag12'], [/coin/i, 'Quest52'], [/card/i, 'CardsA0'], [/statue/i, 'EquipmentStatues1'], [/stamp/i, 'StampA1'], [/feather|Orion/i, 'GemP37'], [/talent/i, 'TalentBook1'], [/anvil|forge/i, 'ClassIcons43'], [/bluefish/i, 'FoodG10'], [/fish/i, 'ClassIcons45'], [/alchemy|vial|liquid|bubble/i, 'ClassIcons46'], [/catching|bug/i, 'ClassIcons47'], [/critter/i, 'ClassIcons48'], [/construction|build/i, 'ClassIcons49'], [/cooking|kitchen|spices/i, 'ClassIcons51'], [/breeding|mob battles/i, 'ClassIcons52'], [/lab /i, 'ClassIcons53'], [/sailing|artifact|captain|opening chests/i, 'ClassIcons54'], [/divin/i, 'ClassIcons55'], [/gaming|bits/i, 'ClassIcons56'], [/farming|crop|magic beans/i, 'ClassIcons57'], [/jade|sneaking|charm|seanking/i, 'ClassIcons58'], [/essence|summoning/i, 'ClassIcons59'], [/golden food/i, 'FoodG10'], [/damage/i, 'EquipmentSword1'], [/exp/i, 'ExpBalloon1']];
const vaultIcon = (v) => (VICON.find(([re]) => re.test(`${v.name} ${v.desc}`)) || [0, 'Quest52'])[1];
const vaultRows = (x) => { const t = x.sum(x.s.UpgVault); return x.list(x.C.vault).map((v, i) => ({ i, name: v.name, show: v.name.replace(/\$$/, ''), desc: String(v.desc || ''), lv: vaultLv(x, i), max: x.num(v.max), unlock: x.num(v.unlock), open: t >= x.num(v.unlock), cost: vaultCost(x, i, vaultLv(x, i)), icon: vaultIcon(v) })); };
const vault = {
  id: 'vault', name: 'Upgrade Vault', world: 1, icon: 'Quest52', tagline: 'Coins into permanent account bonuses', ladder: 'vault', books: ['vault'],
  how: [
    { title: 'Where', icon: 'Quest52', text: 'Open the Codex and pick The Upgrade Vault, bottom right. Levels cost coins and their bonuses never reset.' },
    { title: 'Unlocks', icon: 'TalentBook1', text: 'New upgrades open by the total number of vault levels you own. Cheap levels of anything count, so clear cheap ones whenever the bank grows.' },
    { title: 'Mastery first', icon: 'EquipmentNametag12', text: 'Vault Mastery I, II and III each multiply a block of upgrades. Vault Mastery III boosts most of the late block, so it goes before the upgrades it multiplies.' },
    { title: 'Spend steadily', icon: 'ClassIcons43', text: 'Costs are exponential. Several upgrades that each cost a small part of the bank beat saving for one steep level like Super Slab.' },
    { title: 'Make it cheaper', icon: 'Quest104', text: 'Darts in W1 has an upgrade that divides every vault cost, with no listed cap. Major Discount covers the first 33 upgrades. Two Sushi Station bonuses lower costs further.' },
    { title: 'Raise the caps', icon: 'Coral3', text: 'Glimbo trades at Minehead in W7 add max levels to some upgrades, and the event shop and one bundle add more. Caps drawn here are the base ones, so a full tile may have room in game.' },
  ],
  summary(x) { const r = vaultRows(x), t = x.sum(x.s.UpgVault), b = bank(x); if (!t) return { headline: 'No vault levels read', sub: 'Codex, The Upgrade Vault', locked: true }; const m = r.filter((v) => v.lv >= v.max).length, n = r.filter((v) => v.open && v.lv < v.max && v.cost <= b * 0.005).length; return { headline: `${m} of ${r.length} at max`, sub: n ? `${plural(n, 'upgrade')} cost under 0.5% of your coins` : `${x.fmt(t)} total levels, saving coins`, cur: m, goal: r.length }; },
  build(x) {
    const r = vaultRows(x), t = x.sum(x.s.UpgVault), b = bank(x), miss = new Map(missing(x, 'vault').map((m) => [m.label, m.goal]));
    if (!t) return { blocks: [{ type: 'tips', items: [{ title: 'No vault levels in this save', text: 'Open the Codex and pick The Upgrade Vault, bottom right. The first upgrade costs a few coins.' }] }] };
    const open = r.filter((v) => v.open && v.lv < v.max && v.cost > 0), due = open.filter((v) => b > 0 && v.cost <= b * 0.005).sort((a, c) => a.cost - c.cost);
    const levels = (v, share) => { let l = v.lv; while (l < v.max && vaultCost(x, v.i, l) <= b * share) l++; return l; };
    const goal = open.map((v) => ({ ...v, goal: miss.get(v.name) })).filter((v) => v.goal > v.lv).sort((a, c) => (c.name === 'Vault Mastery III') - (a.name === 'Vault Mastery III') || a.cost - c.cost);
    const lock = r.filter((v) => !v.open).sort((a, c) => a.unlock - c.unlock), steps = [], m3 = open.find((v) => v.name === 'Vault Mastery III'), d = x.num(x.o[437]);
    if (m3) steps.push({ title: m3.cost <= b * 0.1 ? `Raise Vault Mastery III to ${levels(m3, 0.1)}` : `Vault Mastery III ${m3.lv} of ${m3.max}`, state: m3.cost <= b * 0.1 ? 'ready' : 'next', text: m3.cost <= b ? `Next level is at most ${x.fmt(m3.cost)} coins. You hold ${x.fmt(b)}.${m3.cost <= b * 0.1 ? ` Every level up to ${levels(m3, 0.1)} costs under 10% of your coins.` : ''}` : `Next level is up to ${x.fmt(m3.cost)} coins. You hold ${x.fmt(b)}.` });
    if (due.length) steps.push({ title: 'Buy the cheap levels', state: 'ready', text: upTo(due.map((v) => `${v.show} ${v.lv} to ${levels(v, 0.005)}`), 170) + '.' });
    if (goal.some((v) => v !== m3 && v.name !== 'Vault Mastery III')) steps.push({ title: 'Then the next rung, cheapest first', state: 'next', text: upTo(goal.filter((v) => v.name !== 'Vault Mastery III').map((v) => `${v.show} ${v.lv}/${v.goal}`), 170) + '.' });
    steps.push({ title: 'Darts: vault discount', state: 'open', text: d > 0 ? `Level ${d}. Every vault cost is divided by ${(1 + d / 100).toFixed(2)}. Pick it again whenever Darts offers it.` : 'Not taken yet. It is one of the W1 Darts upgrades and makes every vault level cheaper.' });
    const tile = (v) => ({ id: 'vault:VaultUpg' + v.i, icon: v.icon, name: v.show, top: v.lv >= v.max ? String(v.lv) : `${v.lv}/${v.max}`, cur: v.lv, goal: Math.max(1, v.max), bottom: v.lv >= v.max ? 'max' : v.open ? x.fmt(v.cost) : `at ${x.fmt(v.unlock)}`, state: v.lv >= v.max ? 'done' : !v.open ? 'locked' : b > 0 && v.cost <= b * 0.005 ? 'ready' : miss.get(v.name) > v.lv ? 'next' : 'open', note: tidy(v.desc).slice(0, 110) });
    return { blocks: [
      { type: 'stats', items: [
        { label: 'Coins you hold', value: b, sub: 'bank and all characters', icon: 'Quest52' },
        { label: 'Vault levels', value: t, sub: lock[0] ? `next unlock at ${x.fmt(lock[0].unlock)}` : 'every upgrade is open' },
        { label: 'At max', value: `${r.filter((v) => v.lv >= v.max).length} / ${r.length}`, tone: 'good' },
        { label: 'Cheap right now', value: due.length, sub: 'next level under 0.5% of coins', tone: due.length ? 'gold' : '' },
      ] },
      { type: 'steps', title: 'Do next here', items: steps },
      { type: 'tiles', size: 'm', title: 'Buy now, cheapest first', note: 'The number under a tile is the coin cost of the next level. Upper bound: companion and Sushi discounts are not counted.', items: cap(due, 18).map(tile) },
      { type: 'bars', title: 'Next rung targets', items: cap(goal, 22).map((v) => ({ id: 'vault:VaultUpg' + v.i, icon: v.icon, label: v.show, cur: v.lv, goal: v.goal, note: `next level up to ${x.fmt(v.cost)} coins`, state: b > 0 && v.cost <= b * 0.1 ? 'ready' : 'next' })) },
      ...[[0, 33, 'First block (Vault Mastery)'], [33, 62, 'Second block (Vault Mastery II)'], [62, 999, 'Third block (Vault Mastery III)']].map(([a, z, title]) => ({ type: 'tiles', size: 's', title, items: r.filter((v) => v.i >= a && v.i < z).map(tile) })),
    ] };
  },
  sources: ['https://www.digitaltq.com/wiki/idleon/the-upgrade-vault'],
};

// ---- armor sets (opt 380 Smithy unlocked, opt 379 list of unlocked sets)
const setRows = (x) => { const got = String(x.o[379] ?? '').split(','); return SETS.map(([id, ar, to, rt, rw]) => {
  const raws = x.w.outgoing('armorset:' + id, 'set').map((e) => e[2].slice(5)), n = x.w.node('armorset:' + id);
  return { id, name: n?.n || clean(id), icon: n?.i || '', bonus: n?.d || '', armors: raws.slice(0, ar), tools: raws.slice(ar, ar + to), weapons: raws.slice(ar + to), rt, rw, need: ar + rt + rw, got: got.includes(id) };
}); };
const lockedSets = (x) => setRows(x).filter((s) => !s.got);
const gear = (x, raw) => x.w.holdersOf(x.s, raw).length > 0;
// what one piece still costs: bulk materials, the crafts in order, and parts that are not crafted
const bill = (x, raw, o = { mats: {}, crafts: [], parts: [] }, depth = 0) => {
  if (gear(x, raw) || o.crafts.includes(raw)) return o;
  const rec = recipe(x, raw);
  if (!rec.length || depth > 8) { o.parts.push(raw); return o; }
  for (const [m, q] of rec) if (isGear(m)) bill(x, m, o, depth + 1); else o.mats[m] = (o.mats[m] || 0) + q;
  o.crafts.push(raw);
  return o;
};
const shortBy = (x, raw) => { const b = bill(x, raw); return Object.entries(b.mats).reduce((t, [m, q]) => t + Math.max(0, 1 - total(x, m) / q), 0) + b.parts.length; };
const setPlan = (x, st) => {
  const cheap = (arr, n) => arr.map((r) => [r, shortBy(x, r), gear(x, r) ? 0 : 1]).sort((a, b) => a[1] - b[1] || a[2] - b[2]).slice(0, n).map((r) => r[0]);
  const pieces = [...st.armors, ...cheap(st.tools, st.rt), ...cheap(st.weapons, st.rw)], todo = pieces.filter((p) => !gear(x, p)), o = { mats: {}, crafts: [], parts: [] };
  todo.forEach((p) => bill(x, p, o));
  return { pieces, todo, ...o, lack: Object.entries(o.mats).map(([raw, need]) => ({ raw, need, n: total(x, raw) })).filter((m) => m.n < m.need).sort((a, b) => b.n / b.need - a.n / a.need) };
};
const pieceRecipe = (x, raw) => {
  const rec = recipe(x, raw), have = gear(x, raw), count = (m) => (isGear(m) ? x.w.holdersOf(x.s, m).reduce((t, h) => t + h.qty, 0) : total(x, m)), parts = rec.map(([m, q]) => ({ id: 'item:' + m, qty: q, have: count(m) })), ok = rec.length > 0 && parts.every((p) => p.have >= p.qty);
  const take = rec.map(([m]) => m).filter((m) => isGear(m) && total(x, m) < 1 && wornBy(x, m).length), w = wornBy(x, raw);
  return { id: 'item:' + raw, state: have ? 'done' : ok ? 'ready' : rec.length ? 'next' : 'locked', note: have ? (w.length ? `Worn by ${upTo(w, 60)}` : `Held by ${upTo(x.w.holdersOf(x.s, raw).map((h) => h.who), 60)}`) : take.length ? `Take off first: ${upTo(take.map((m) => `${x.item(m)} (${wornBy(x, m)[0]})`), 90)}` : rec.length ? '' : notCrafted(x, raw), parts: have ? [] : parts };
};
// where a piece that is not crafted comes from, in words
const notCrafted = (x, raw) => { const s = x.w.sources(raw)[0]; return s ? `Not crafted. From ${s.name}${s.place && s.place !== s.name ? ` (${s.place})` : ''}` : 'Not crafted. Open it for its source'; };
// a later set's craft that would eat a piece the current set still needs
const guard = (x, it, cur) => { const eat = (it.parts || []).map((q) => q.id.slice(5)).find((m) => cur.pieces.includes(m)); return eat && it.state !== 'done' ? { ...it, state: 'locked', note: `Wait: it consumes ${x.item(eat)}, which the ${cur.name} still needs. Register that set first` } : it; };
const ORE_MAP = { Copper: 6, Iron: 7, Gold: 7, Plat: 10, Dementia: 10, Void: 11, Lustre: 11, Starfire: 12, Dreadlo: 12, Marble: 120, Godshard: 32, Prehistrium: 305 };
const armor = {
  id: 'armorsets', name: 'Armor sets', world: 3, icon: 'EquipmentHats105', tagline: 'Wear a full set once, keep its bonus', ladder: 'armorsets', books: ['armorsets'],
  how: [
    { title: 'What counts', icon: 'EquipmentHats105', text: 'One character must wear every piece of the set at the same time: all armor, the listed number of tools and the weapon if it asks for one. Owning them apart does nothing.' },
    { title: 'Make it permanent', icon: 'EquipmentShirts37', text: 'The Armor-Set Smithy in Frostbite Towndra (W3 town) keeps a set bonus for the whole account. A set worn before the Smithy was unlocked must be put on again.' },
    { title: 'Unlock the Smithy', icon: 'GemP1', text: 'It opens after 30 days, or at once for accounts with 2,000 gems bought.' },
    { title: 'Chains', icon: 'EquipmentPants29', text: 'Each piece is crafted from the piece of the tier before and consumes it. Register a set before crafting its armor into the next one.' },
    { title: 'Marbiglass route', icon: 'MarbleBar', text: 'Marble ore is the wall. Mine it in Equinox Valley (W3) and smelt it at about 3,000 ore a bar. Park a miner there and give Marble the forge slots before the rest.' },
    { title: 'Godshard route', icon: 'GodshardBar', text: 'It needs all six tools and consumes the Marbiglass pieces. Godshard ore comes from the Motherlode Pit in W1. Stack its materials while Marbiglass is in progress.' },
  ],
  summary(x) { const r = setRows(x), n = r.filter((s) => s.got).length; if (!(x.num(x.o[380]) > 0) && !n) return { headline: 'Smithy locked', sub: 'Frostbite Towndra in W3, opens after 30 days', locked: true }; const l = lockedSets(x)[0]; if (!l) return { headline: 'All sets unlocked', sub: `${n} permanent bonuses`, cur: n, goal: r.length }; const p = setPlan(x, l); return { headline: `${n} of ${r.length} sets`, sub: `${l.name}: ${p.pieces.length - p.todo.length} of ${p.pieces.length} pieces owned`, cur: n, goal: r.length }; },
  build(x) {
    const r = setRows(x), lock = r.filter((s) => !s.got), st = lock[0], blocks = [{ type: 'stats', items: [{ label: 'Sets unlocked', value: `${r.length - lock.length} / ${r.length}`, icon: 'EquipmentHats105', tone: 'good' }, { label: 'Smithy', value: x.num(x.o[380]) > 0 ? 'Open' : 'Locked', sub: 'Frostbite Towndra, W3' }] }];
    if (!(x.num(x.o[380]) > 0) && !r.some((s) => s.got)) blocks.push({ type: 'places', title: 'Start here', items: [{ map: 100, name: 'Armor-Set Smithy', state: 'next', note: 'Opens after 30 days. See it in town' }] });
    if (blocks.length > 1) return { blocks: blocks.slice(1) };
    if (st) {
      const p = setPlan(x, st), wear = x.chars.map((c) => ({ c, n: p.pieces.filter((raw) => [0, 1].some((k) => x.list(x.s[`EquipOrder_${c.i}`]?.[k]).includes(raw))).length })).sort((a, b) => b.n - a.n);
      const miner = [...x.chars].sort((a1, b1) => b1.lv(1) - a1.lv(1))[0];
      const crafts = p.crafts.map((raw) => [raw, pieceRecipe(x, raw)]), readyN = crafts.filter((c) => c[1].state === 'ready'), steps = [];
      blocks[0].items.push({ label: st.name, value: `${p.pieces.length - p.todo.length} / ${p.pieces.length}`, sub: st.bonus, icon: st.icon, tone: 'gold' }, { label: 'Crafts ready now', value: readyN.length, sub: `${crafts.length} crafts left in the chain`, tone: readyN.length ? 'gold' : '' });
      const items = [`${plural(st.armors.length, 'armor piece')}`, st.rt && plural(st.rt, 'tool'), st.rw && 'the weapon'].filter(Boolean).join(', ');
      if (readyN.length) steps.push({ title: `Craft ${plural(readyN.length, 'piece')} at the anvil`, state: 'ready', text: upTo(readyN.map((c) => x.item(c[0])), 170) + '. Pieces that share a material may not all be affordable together.' });
      if (p.mats.MarbleBar && total(x, 'MarbleBar') < p.mats.MarbleBar) steps.push({ title: `Mine Marble Ore in ${place(x, 120)}`, state: 'next', text: `You own ${x.fmt(total(x, 'MarbleBar'))} of ${x.fmt(p.mats.MarbleBar)} Marble Bars and ${x.fmt(total(x, 'Marble'))} ore. The rest takes about ${x.fmt((p.mats.MarbleBar - total(x, 'MarbleBar')) * 3000)} ore before bonus bars.${miner ? ` Park ${miner.name} there (Mining ${miner.lv(1)}, your best miner).` : ''}`, items: ['Marble', 'MarbleBar'] });
      const lack = p.lack.filter((m) => m.raw !== 'MarbleBar');
      if (lack.length) steps.push({ title: `Gather ${plural(lack.length, 'other material')}`, state: 'next', text: upTo(lack.map((m) => `${x.item(m.raw)} ${x.fmt(m.n)}/${x.fmt(m.need)}`), 190) + '.', items: lack.slice(0, 4).map((m) => m.raw) });
      if (p.parts.length) steps.push({ title: 'Parts that are not crafted', state: 'next', text: `${upTo([...new Set(p.parts)].map((raw) => x.item(raw)), 150)}. Open the item for its source.`, items: [...new Set(p.parts)] });
      steps.push(p.todo.length ? { title: 'Then wear it all on one character', state: 'locked', text: `${items}.${wear[0]?.n ? ` ${wear[0].c.name} already wears ${wear[0].n}.` : ' Nobody wears a piece yet.'}` } : { title: `Put the whole ${st.name} on one character`, state: 'ready', text: `Every piece exists. Wear ${items} together, then check the Smithy in Frostbite Towndra.` });
      for (const s2 of lock.slice(1)) { const q = setPlan(x, s2); if (q.todo.length === 1) steps.push({ title: `${s2.name}: one piece left, ${x.item(q.todo[0])}`, state: q.lack.length || q.parts.length ? 'next' : 'ready', text: `${s2.bonus}. ${q.lack.length ? `Missing ${upTo(q.lack.map((m) => `${x.item(m.raw)} ${x.fmt(m.n)}/${x.fmt(m.need)}`), 130)}.` : q.parts.length ? 'Open the item for its source.' : 'The materials are in hand.'}`, items: q.lack.length ? q.lack.map((m) => m.raw) : [q.todo[0]] }); }
      blocks.push({ type: 'steps', title: 'Do next here', items: steps });
      blocks.push({ type: 'recipes', title: `${st.name}: crafts left, in order`, note: `${st.bonus}. Tools and the weapon are the ones closest to done from your stock.`, items: cap(crafts, 30).map((c) => c[1]) });
      blocks.push({ type: 'farm', title: `Materials missing for the ${st.name}`, items: cap(p.lack, 20).map((m) => ({ raw: m.raw, need: m.need, note: m.raw === 'MarbleBar' ? 'Smelt Marble Ore, mined in Equinox Valley' : '' })) });
      blocks.push({ type: 'places', title: 'Ore veins to mine', items: p.lack.filter((m) => /Bar$/.test(m.raw) && ORE_MAP[m.raw.slice(0, -3)] != null).map((m) => ({ map: ORE_MAP[m.raw.slice(0, -3)], id: 'item:' + m.raw.slice(0, -3), state: 'next', note: `${x.fmt(m.need - m.n)} bars short` })) });
      blocks.push({ type: 'tiles', size: 'm', title: `${st.name}: every piece`, note: `The set wants all armor${st.rt ? `, any ${st.rt} tools` : ''}${st.rw ? ' and one weapon' : ''}.`, items: [...st.armors, ...st.tools, ...st.weapons].map((raw, k) => { const own = gear(x, raw); return { id: 'item:' + raw, state: own ? 'done' : p.pieces.includes(raw) ? 'next' : 'open', bottom: k < st.armors.length ? 'armor' : k < st.armors.length + st.tools.length ? 'tool' : 'weapon', note: own ? `Held by ${upTo(x.w.holdersOf(x.s, raw).map((h) => h.who), 60)}` : p.pieces.includes(raw) ? 'Planned piece' : 'Alternative' }; }) });
      // pieces the current set cannot spare: all armor, and tools or weapons when no spare one is owned
      const spare = (arr, n) => { const own = arr.filter((r) => gear(x, r)); return own.length > n ? [] : own; };
      const keep = [...st.armors, ...spare(st.tools, st.rt), ...spare(st.weapons, st.rw)];
      for (const s2 of lock.slice(1)) { const q = setPlan(x, s2); blocks.push({ type: 'recipes', title: `Later: ${s2.name}`, note: `${s2.bonus}. ${q.pieces.length - q.todo.length} of ${q.pieces.length} pieces owned.`, items: cap(q.pieces, 14).map((raw) => guard(x, pieceRecipe(x, raw), { pieces: keep, name: st.name })) }); }
    }
    blocks.push({ type: 'tiles', size: 'l', title: 'All sets', items: r.map((s) => ({ id: 'armorset:' + s.id, icon: s.icon, name: s.name, state: s.got ? 'done' : s === st ? 'next' : 'open', bottom: s.got ? 'unlocked' : `${s.need} pcs`, note: s.bonus })) });
    return { blocks };
  },
  sources: ['https://www.digitaltq.com/wiki/idleon/equipment-sets', 'https://idleon.wiki/wiki/Ores'],
};

// ---- smithing
const PER_BAR = { Copper: 2, Iron: 4, Gold: 7, Plat: 16, Dementia: 40, Void: 100, Lustre: 250, Starfire: 500, Dreadlo: 1000, Marble: 3000, Godshard: 6000, Prehistrium: 20000 };
const FORGE_UP = [['New Forge Slot', 16], ['Ore Capacity Boost', 50], ['Forge Speed', 90], ['Forge EXP Gain', 85], ['Bar Bonanza', 75], ['Puff Puff Go', 60]];
const anvil = (x) => x.chars.map((c) => { const a = x.list(x.s[`AnvilPAstats_${c.i}`]), sel = [].concat(x.s[`AnvilPAselect_${c.i}`] ?? []).map((v) => x.num(v, -1)).filter((v) => v >= 0), prod = x.list(x.s[`AnvilPA_${c.i}`]); return { c, known: a.length > 0, free: Math.max(0, x.num(a[0])), coin: x.num(a[1]), mats: Math.max(0, x.num(a[2])), xp: x.num(a[3]), spd: x.num(a[4]), cap: x.num(a[5]), sel, wait: prod.map((p) => x.num(p?.[0])) }; });
const matFor = (n) => (ANVIL_MATS.find(([, t]) => n < t) || ANVIL_MATS[ANVIL_MATS.length - 1])[0];
const matCost = (n) => Math.round(Math.pow(n + 1, 1.5) + n);
const forgeSlots = (x) => { const o = x.list(x.s.ForgeItemOrder), q = x.list(x.s.ForgeItemQty), n = x.num(x.s.ForgeLV?.[0]); return Array.from({ length: Math.min(16, Math.floor(o.length / 3)) }, (_, i) => ({ i, ore: String(o[3 * i] || 'Blank'), barrel: String(o[3 * i + 1] || 'Blank'), bar: String(o[3 * i + 2] || 'Blank'), oreQ: x.num(q[3 * i]), barrelQ: x.num(q[3 * i + 1]), barQ: x.num(q[3 * i + 2]), open: i < n })); };
// bars that the sets the Smithy has not unlocked still ask for
const barStatus = (x) => {
  const need = {};
  lockedSets(x).filter((s) => ['MARBIGLASS_SET', 'GODSHARD_SET', 'PREHISTORIC_SET'].includes(s.id)).forEach((s) => Object.entries(setPlan(x, s).mats).forEach(([m, q]) => { if (/Bar$/.test(m)) (need[m] ||= []).push([s, q]); }));
  return Object.entries(need).map(([bar, l]) => { const n = l.reduce((t, v) => Math.max(t, v[1]), 0), have = total(x, bar), ore = bar.slice(0, -3); return { bar, ore, need: n, have, short: Math.max(0, n - have), set: l[0][0].name, per: PER_BAR[ore] || 0 }; }).filter((b) => b.per > 0 && x.w.node('item:' + b.bar)).sort((a, b) => a.per - b.per);
};
const smithing = {
  id: 'smithing', name: 'Anvil and forge', world: 1, icon: SMITHING, tagline: 'Parts, bars and anvil points', books: [],
  how: [
    { title: 'Anvil points', icon: SMITHING, text: 'Each character has its own points, from Smithing levels, coins (up to 600) and monster materials (up to 700). They go into EXP, production speed and capacity.' },
    { title: 'Monster points', icon: 'SmithingHammerChisel', text: 'Every point costs more of one material, and the material changes as you go up. From point 600 on it is Condensed Zap. The Anvilnomics bubble lowers the price.' },
    { title: 'Hammers', icon: 'CraftMat14', text: 'Characters produce while AFK until anvil capacity is full. Put hammers on the parts you need for stamps and crafts, and claim often on characters with few capacity points.' },
    { title: 'Forge slots', icon: 'GodshardBar', text: 'Slots are shared by the account and run AFK. Smelt what a craft asks for, not what fills fastest: 100 Void ore a bar, but 3,000 Marble and 6,000 Godshard.' },
    { title: 'Oil and Brimestone', icon: 'OilBarrel6', text: 'Oil barrels speed a slot up or add bars while they last, so put them on the bar you are short of. Brimestone slots run 1.5 times as fast and make 1.5 times the bars.' },
    { title: 'Ore capacity', icon: 'Godshard', text: 'Capacity decides how long a slot runs unattended. Sources: Ore Capacity Boost, Forge Stamp, Godshard card, Forge Cap Smuggling bribe, Beeg Forge in the vault, arcade.' },
    { title: 'Storage refill', icon: 'ClassIcons53', text: 'With the forge refill switch on, a dry slot reloads its own ore from storage. Then only the ore type in each slot matters, so check it when your target bar changes.' },
  ],
  summary(x) { const a = anvil(x).filter((v) => v.known), sh = barStatus(x).find((b) => b.short > 0); if (!a.length) return { headline: 'No anvil data', sub: 'Unlock the anvil in Blunder Hills', locked: true }; const pts = a.reduce((t, v) => t + Math.min(700, v.mats), 0), g = 700 * a.length; return { headline: sh ? `${x.item(sh.bar)}s missing` : `${x.fmt(pts)} monster points`, sub: sh ? `${x.fmt(sh.have)} of ${x.fmt(sh.need)} for the ${sh.set}` : `${x.fmt(g - pts)} points left to buy`, cur: pts, goal: g }; },
  build(x) {
    const a = anvil(x).filter((v) => v.known), f = forgeSlots(x), open = f.filter((v) => v.open), bars = barStatus(x), short = bars.filter((b) => b.short > 0), steps = [], refill = x.num(x.s.Lab?.[16]?.[0]) === 1;
    if (!a.length && !f.length) return { blocks: [{ type: 'places', title: 'Start here', items: [{ map: 0, name: 'Anvil and forge', state: 'next', note: 'Both stand in Blunder Hills' }] }] };
    const miner = [...x.chars].sort((p, q) => q.lv(1) - p.lv(1))[0];
    for (const b of short.slice(0, 3)) { const have = total(x, b.ore), need = b.short * b.per, sl = open.filter((v) => v.ore === b.ore).length; steps.push({ title: `${x.item(b.bar)}: ${x.fmt(b.short)} short for the ${b.set}`, state: b === short[0] ? 'next' : 'open', text: `About ${x.fmt(need)} ${x.item(b.ore)} before bonus bars, you own ${x.fmt(have)}. ${have >= need * 0.25 ? 'Load it in the forge.' : `Mine it at ${place(x, ORE_MAP[b.ore])}${miner ? ` with ${miner.name} (Mining ${miner.lv(1)}), your best miner` : ''}.`} ${sl ? `${plural(sl, 'slot')} on it now.` : 'No forge slot is on it.'}`, items: [b.ore, b.bar] }); }
    const wanted = new Set(short.map((b) => b.ore)), idle = open.filter((v) => v.ore !== 'Blank' && !wanted.has(v.ore) && total(x, v.bar) >= 1e7), count = {};
    idle.forEach((v) => { count[v.ore] = (count[v.ore] || 0) + 1; });
    const best = Object.entries(PER_BAR).map(([o, n]) => [o, total(x, o + 'Bar'), Math.floor(total(x, o) / n)]).filter((v) => v[1] < 1e7 && v[2] > 0).sort((p, q) => Math.min(1e7, q[1] + q[2]) - Math.min(1e7, p[1] + p[2]))[0];
    const worst = Object.entries(count).sort((p, q) => q[1] - p[1])[0];
    if (worst) steps.push({ title: `Change ${plural(worst[1], 'forge slot')} away from ${x.item(worst[0])}`, state: 'ready', text: `You own ${x.fmt(total(x, worst[0] + 'Bar'))} ${x.item(worst[0] + 'Bar')}s, past a green stack, and no locked set asks for more. ${short.some((b) => total(x, b.ore) >= b.per * 100) ? 'Swap in an ore from the bar list below.' : `The ore you need is not mined yet.${best ? ` Until then ${x.item(best[0])} is a better filler: you own ${x.fmt(best[1])} of its bars and the ore for ${x.fmt(best[2])} more.` : ''}`}` });
    const pts = a.filter((v) => v.free > 0); if (pts.length) steps.push({ title: `Spend ${plural(pts.reduce((t, v) => t + v.free, 0), 'anvil point')}`, state: 'ready', text: `Unspent on ${upTo(pts.map((v) => `${v.c.name} (${v.free})`), 140)}.` });
    const low = a.filter((v) => v.mats < 700).sort((p, q) => p.mats - q.mats), byMat = new Map();
    // every material the points still for sale cost, to 700, summed over the characters that need them
    low.forEach((v) => { for (let p = v.mats; p < 700; p++) { const raw = matFor(p), o = byMat.get(raw) || { raw, n: 0, who: [] }; o.n += matCost(p); if (!o.who.includes(v.c.name)) o.who.push(v.c.name); byMat.set(raw, o); } });
    const lack = [...byMat.values()].filter((m) => total(x, m.raw) < m.n), left = low.reduce((t, v) => t + 700 - v.mats, 0);
    if (low.length) steps.push({ title: lack.length ? `Monster points: ${plural(lack.length, 'material')} short` : `Buy ${x.fmt(left)} monster points now`, state: lack.length ? 'next' : 'ready', text: lack.length ? `Short of ${upTo(lack.map((m) => `${x.item(m.raw)} ${x.fmt(total(x, m.raw))}/${x.fmt(m.n)}`), 120)}. Buy up to there at the anvil first.` : `Storage already holds every material to take ${upTo(low.map((v) => `${v.c.name} ${v.mats}/700`), 110)} to 700. Each point goes into capacity, speed or EXP.`, items: (lack.length ? lack : low.map((v) => ({ raw: matFor(v.mats) }))).slice(0, 4).map((m) => m.raw) });
    return { blocks: [
      { type: 'stats', items: [
        { label: 'Monster points', value: `${x.fmt(a.reduce((t, v) => t + Math.min(700, v.mats), 0))} / ${x.fmt(700 * a.length)}`, sub: 'all characters', icon: SMITHING },
        { label: 'Coin points', value: `${x.fmt(a.reduce((t, v) => t + Math.min(600, v.coin), 0))} / ${x.fmt(600 * a.length)}`, icon: 'Quest52' },
        { label: 'Unspent points', value: a.reduce((t, v) => t + v.free, 0), tone: pts.length ? 'gold' : 'good' },
        { label: 'Forge slots', value: `${open.length} / 16`, sub: refill ? 'storage refill is on' : 'storage refill is off' },
        { label: 'Forge upgrades', value: `${x.sum(FORGE_UP.map((u, i) => Math.min(u[1], x.num(x.s.ForgeLV?.[i]))))} / ${x.sum(FORGE_UP.map((u) => u[1]))}` },
      ] },
      { type: 'steps', title: 'Do next here', items: steps },
      { type: 'recipes', title: 'Bars your next armor sets ask for', note: 'Ore for what is still missing, before Bar Bonanza and double bar oil. Godshard gear comes after Marbiglass.', items: bars.map((b) => ({ id: 'item:' + b.bar, name: `${x.item(b.bar)} ${x.fmt(b.have)} / ${x.fmt(b.need)}`, state: b.short ? 'next' : 'done', note: b.short ? `${x.fmt(b.short)} missing, first for the ${b.set}. Vein: ${place(x, ORE_MAP[b.ore])}.` : 'Enough in storage.', parts: b.short ? [{ id: 'item:' + b.ore, qty: b.short * b.per, have: total(x, b.ore) }] : [] })) },
      { type: 'places', title: 'Where to mine the missing ore', items: short.map((b) => ({ map: ORE_MAP[b.ore], id: 'item:' + b.ore, state: 'next', req: 'Check the efficiency on the AFK screen', note: `${x.fmt(total(x, b.ore))} owned, about ${x.fmt(b.short * b.per)} needed` })) },
      { type: 'tiles', size: 'm', title: 'Every bar', note: 'Bars owned. The bar fills to a 10M green stack. Open one to see who holds it.', items: Object.entries(PER_BAR).map(([o, n]) => { const h = total(x, o + 'Bar'), ore = total(x, o); return { id: 'item:' + o + 'Bar', icon: o + 'Bar', bottom: x.fmt(h), cur: Math.min(h, 1e7), goal: 1e7, state: h >= 1e7 ? 'done' : wanted.has(o) ? 'next' : 'open', note: `${x.fmt(ore)} ore owned, ${x.fmt(n)} ore a bar, enough for ${x.fmt(Math.floor(ore / n))}. Vein: ${place(x, ORE_MAP[o])}` }; }) },
      { type: 'tiles', size: 'm', title: 'Forge slots', note: 'The bar being made, with the ore left under it. Yellow slots make bars you already have plenty of.', items: f.map((v) => { const full = v.open && v.ore !== 'Blank'; return { id: full && v.bar !== 'Blank' ? 'item:' + v.bar : undefined, icon: full && v.bar !== 'Blank' ? v.bar : SMITHING, name: !v.open ? 'Locked slot' : full ? x.item(v.bar) : 'Empty slot', top: `#${v.i + 1}`, bottom: !v.open ? 'locked' : full ? x.fmt(v.oreQ) : 'empty', state: !v.open ? 'locked' : !full ? 'ready' : wanted.has(v.ore) ? 'done' : idle.includes(v) ? 'next' : 'open', note: full ? `${x.fmt(v.barQ)} bars waiting${v.barrel !== 'Blank' ? `, ${x.fmt(v.barrelQ)} ${x.item(v.barrel)}` : ', no oil'}` : '' }; }) },
      { type: 'chars', title: 'Anvil by character', items: a.map((v) => ({ i: v.c.i, state: v.free > 0 ? 'ready' : v.mats < 700 ? 'next' : 'done', text: `Making ${upTo([...new Set(v.sel)].filter((k) => ANVIL_PRODUCTS[k]).map((k) => x.item(ANVIL_PRODUCTS[k][0])), 80) || 'nothing'}`, note: `Monster points ${v.mats}/700, coins ${v.coin}/600. EXP ${v.xp}, speed ${v.spd}, capacity ${v.cap}`, id: v.mats < 700 ? 'item:' + matFor(v.mats) : undefined })) },
      { type: 'farm', title: 'Monster materials for anvil points', note: 'Everything to reach 700 on the characters named. Upper estimate: the Anvilnomics bubble lowers it.', items: cap([...byMat.values()].sort((p, q) => total(x, p.raw) / p.n - total(x, q.raw) / q.n), 16).map((m) => ({ raw: m.raw, need: m.n, label: upTo(m.who, 40), note: `for ${upTo(m.who, 60)}` })) },
      { type: 'tiles', size: 'm', title: 'Anvil products', note: 'Total owned, with the number of hammers on it now.', items: ANVIL_PRODUCTS.map(([raw, lv], k) => { const h = a.reduce((t, v) => t + v.sel.filter((s) => s === k).length, 0), w = a.reduce((t, v) => t + x.num(v.wait[k]), 0); return { id: 'item:' + raw, icon: raw, top: h ? `x${h}` : '', bottom: x.fmt(total(x, raw)), state: h ? 'done' : 'open', note: `Smithing ${lv}. ${w ? `${x.fmt(w)} waiting to be claimed` : 'Nothing waiting'}` }; }) },
      { type: 'bars', title: 'Forge upgrades', note: 'The reference tool says Forge EXP Gain does nothing now.', items: FORGE_UP.map(([label, g], i) => ({ icon: SMITHING, label, cur: x.num(x.s.ForgeLV?.[i]), goal: g, state: x.num(x.s.ForgeLV?.[i]) >= g ? 'done' : 'next' })) },
    ] };
  },
  sources: ['https://idleon.wiki/wiki/Ores', 'https://www.digitaltq.com/wiki/idleon/mining-guide'],
};

// ---- star signs
const STAR = 'EquipmentKeychain20';
const starRows = (x) => CONSTELLATIONS.map(([id, raw, map, need, points, goal, where]) => {
  const r = x.s.SSprog?.[raw], who = [...String(r?.[0] ?? '')].map((c) => '_abcdefghijklmnopqrstuvwxyz'.indexOf(c)).filter((c) => c >= 0);
  return { id, map, need, points, goal, where, who, n: Math.min(who.length, need), done: x.num(r?.[1]) === 1, known: Array.isArray(r) };
});
const signRows = (x) => STAR_SIGNS.map(([raw, cost, tree, text]) => ({ raw, name: clean(raw), cost, tree, text, on: x.num(x.s.StarSg?.[raw]) > 0 }));
const starPoints = (x) => Math.max(0, x.sum(starRows(x).filter((c) => c.done).map((c) => c.points)) - x.sum(signRows(x).filter((s) => s.on).map((s) => s.cost)));
const NOTABLE = ['Seraph_Cosmos', 'Killian_Maximus', 'Damarian_Major', 'The_Overachiever', 'Divividov', 'Gum_Drop_Major', 'Trapezoidburg', 'Preys_Bea', 'The_OG_Skiller', 'Mr_No_Sleep', 'Blue_Hedgehog', 'Gum_Drop'];
// who is able to do a constellation, from what its task names
const able = (c) => {
  const lv = /Reach Lv (\d+)( trapping| Cooking)? on/i.exec(c.goal);
  if (lv) return (h) => h.lv(/trapping/i.test(lv[2] || '') ? 7 : /cooking/i.test(lv[2] || '') ? 10 : 0) >= +lv[1];
  if (/Archer/.test(c.goal)) return (h) => /Archer|Bowman|Hunter|Siege|Beast|Wind/.test(h.cls);
  if (/Mage/.test(c.goal)) return (h) => /Mage|Wizard|Shaman|Sorcerer|Bubonic|Cultist/.test(h.cls);
  if (/Beginner/.test(c.goal)) return (h) => /Beginner|Journeyman|Maestro|Voidwalker|Infinilyte/.test(h.cls);
  return () => true;
};
const VISIT = /^Reach|AFK|gather/i;
const stars = {
  id: 'starsigns', name: 'Star signs', world: 1, icon: STAR, tagline: 'Constellations pay points, points buy signs', ladder: 'starsigns', books: ['starsigns'],
  how: [
    { title: 'Points', icon: STAR, text: 'Finish a constellation task on enough characters, then claim it at its star on that map. The points arrive only when it is claimed.' },
    { title: 'Where stars are', icon: 'CardsA1', text: 'Every star hangs at one fixed spot of one map. "Reach this star" means walking to the spot itself. Kill, gather and AFK tasks must be done on that map.' },
    { title: 'Signs', icon: 'TalentBook1', text: 'Spend points on the star chart. It has three pages: Chronus, Hydron and Seraph. The Cosmos signs matter most: more signs at once, and stronger signs.' },
    { title: 'Infinite Star Signs', icon: 'ClassIcons52', text: 'The Rift reward makes your first signs in the list count for everyone without equipping them. Squirrel shiny levels in Breeding add more.' },
    { title: 'Seraph Cosmos', icon: 'ClassIcons59', text: 'Multiplies positive sign bonuses by 1.1 for every 20 Summoning levels of the character, up to 5x. With Infinite Stars the Silkrode Nanochip doubles that.' },
    { title: 'Order', icon: 'ClassIcons48', text: 'Visits first, they only cost a walk. Then respawn and timer races with a fast, strong character. The no damage task last: it needs about 28,500 defence.' },
  ],
  summary(x) { const r = starRows(x), d = r.filter((c) => c.done).length, p = starPoints(x); if (!r.some((c) => c.known)) return { headline: 'No star chart read', sub: 'Do the Telescope quest in World 1', locked: true }; const l = r.filter((c) => !c.done); return { headline: `${d} of ${r.length} constellations`, sub: p > 0 ? `About ${plural(p, 'point')} to spend on signs` : l.length ? `${plural(x.sum(l.map((c) => c.points)), 'point')} left to earn` : 'Star chart finished', cur: d, goal: r.length }; },
  build(x) {
    const all = starRows(x), sg = signRows(x), pts = starPoints(x);
    if (!all.some((c) => c.known)) return { blocks: [{ type: 'tips', items: [{ title: 'Star chart not found in this save', text: 'Finish the Telescope quest in Where the Branches End (W1). Then you can use the stars on maps.' }] }, { type: 'places', items: [{ map: 31, id: 'npc:Telescope', name: 'Telescope', state: 'next' }] }] };
    const open = all.filter((c) => !c.done).map((c) => { const can = able(c), ok = x.chars.filter((h) => !c.who.includes(h.i) && can(h)); return { ...c, ok, left: Math.max(0, c.need - c.who.length) }; });
    const claim = open.filter((c) => c.left === 0), work = open.filter((c) => c.left > 0).sort((a, b) => VISIT.test(b.goal) - VISIT.test(a.goal) || a.left - b.left);
    const want = sg.filter((s) => !s.on).sort((a, b) => (NOTABLE.includes(b.raw) - NOTABLE.includes(a.raw)) || (NOTABLE.includes(a.raw) ? NOTABLE.indexOf(a.raw) - NOTABLE.indexOf(b.raw) : a.cost - b.cost)), buy = want.filter((s) => s.cost <= pts), steps = [];
    const at = (c) => (c.where ? ` Star: ${c.where.toLowerCase()}.` : '');
    claim.forEach((c) => steps.push({ title: `Claim ${c.id} in ${place(x, c.map)}`, state: 'ready', text: `${c.who.length} of ${c.need} characters are recorded but it is not marked complete. Go to the star there with one of them and press it to finish it and get ${c.points} points.${at(c)}` }));
    if (buy.length) steps.push({ title: `Spend about ${plural(pts, 'point')}`, state: 'ready', text: `On the star chart. Good picks: ${upTo(buy.slice(0, 4).map((s) => `${s.name} (${s.cost}, ${s.text})`), 150, '; ')}. The branch before it must be open.` });
    work.forEach((c) => steps.push({ title: `${c.id}: ${c.goal}`, state: c.ok.length >= c.left ? 'next' : 'locked', text: `${place(x, c.map)}, ${c.n} of ${c.need} done, worth ${c.points} points.${at(c)} ${c.ok.length ? `Can do it: ${upTo(c.ok.map((h) => h.name), 90)}.` : 'No character meets the task yet.'} ${c.left} more needed.` }));
    return { blocks: [
      { type: 'stats', items: [
        { label: 'Constellations', value: `${all.length - open.length} / ${all.length}`, icon: STAR },
        { label: 'Points to spend', value: pts, sub: 'earned minus signs owned', tone: pts > 0 ? 'gold' : '' },
        { label: 'Points left to earn', value: x.sum(open.map((c) => c.points)), sub: plural(open.length, 'constellation') },
        { label: 'Signs owned', value: `${sg.filter((s) => s.on).length} / ${sg.length}` },
      ] },
      { type: 'steps', title: 'Do next here', items: steps },
      { type: 'places', title: 'Constellations left, on the map', items: [...claim, ...work].map((c) => ({ map: c.map, name: `${c.id}, ${c.points} points`, state: c.left === 0 ? 'ready' : 'next', req: `${c.goal}. ${c.n}/${c.need}`, note: [c.where && `Star: ${c.where.toLowerCase()}`, c.who.length && `Done by ${upTo(c.who.map((i) => named(x, i)), 80)}`].filter(Boolean).join('. ') })) },
      { type: 'chars', title: 'Who still owes a star', note: 'You only need the missing number from the list above, not everyone.', items: x.chars.map((h) => ({ h, l: work.filter((c) => c.ok.includes(h)) })).filter((v) => v.l.length).map(({ h, l }) => ({ i: h.i, state: 'open', text: l.map((c) => c.id).join(', '), note: `${h.cls}, Lv ${h.lv(0)}` })) },
      { type: 'tiles', size: 'm', title: 'Signs you do not own', note: 'Notable signs of the reference tool first. Cost in the corner.', items: cap(want, 20).map((s) => ({ icon: STAR, name: s.name, top: `${s.cost}p`, bottom: s.cost <= pts ? 'can buy' : 'save', state: s.cost <= pts ? 'ready' : NOTABLE.includes(s.raw) ? 'next' : 'open', note: s.text })) },
      ...[['c', 'Chronus signs'], ['h', 'Hydron signs'], ['s', 'Seraph signs']].map(([t, title]) => ({ type: 'tiles', size: 's', title, items: sg.filter((s) => s.tree === t).map((s) => ({ icon: STAR, name: s.name, top: s.cost ? `${s.cost}p` : '', state: s.on ? 'done' : s.cost <= pts ? 'ready' : 'open', note: s.text })) })),
      { type: 'tiles', size: 's', title: 'Whole star chart', note: 'Open one for its map.', items: all.map((c) => ({ id: 'map:' + c.map, icon: STAR, name: c.id, top: `${c.points}p`, bottom: c.done ? 'done' : `${c.n}/${c.need}`, state: c.done ? 'done' : c.n >= c.need ? 'ready' : 'next', note: `${place(x, c.map)}. ${c.goal}` })) },
    ] };
  },
  sources: ['https://idleon.wiki/wiki/Star_Signs', 'https://www.digitaltq.com/wiki/idleon/star-signs-constellations'],
};

// ---- owl (opt 253 feathers, 254 to 262 upgrade levels, 263 feathers made ever, 264 shiny feathers)
const OWL_RESTARTS = [6, 6, 7, 8, 9, 11, 12, 11, 12, 14, 16, 17, 18, 19, 21, 22, 23, 24, 25, 27, 28, 29, 30, 31, 32]; // restarts before each megafeather
const OWL_ICON = 'EquipmentNametag12', FEATHER = 'GemP37';
const OWL_WHY = ['More feathers each second', 'Permanent account bonus. Never resets', 'Percent boost to feather generation', 'Makes every upgrade cheaper', 'Resets feathers and most upgrades, multiplies generation', 'Flat feathers each second', 'Chance for shiny feathers, each a percent of generation', 'Makes every upgrade much cheaper', 'Resets almost everything for a permanent Megafeather'];
const MEGA = [['Maple', '10x feather generation'], ['Amethyst', 'Orion bonuses doubled'], ['Frostraven', 'Costs fall 1% per Feather Generation level'], ['Phoenix', 'Orion bonuses tripled'], ['Obsidian', 'The cheapeners also make feathers'], ['Evergreen', 'Orion bonuses quadrupled'], ['Pristine', 'Feather Restart gives 5x instead of 3x'], ['Lavathian', 'Orion bonuses quintupled'], ['Midas', 'Feather Generation cost grows 25% slower'], ['Fractal', 'Orion bonuses 6x, then +0.5x for each one more']];
const owlLv = (x, i) => x.num(x.o[254 + i]), mega = (x) => x.num(x.o[262]), owlOn = (x) => mega(x) > 0 || x.num(x.o[254]) > 0;
const owlCost = (x, i) => { const m = mega(x), cf = (1 / (1 + (10 * owlLv(x, 3)) / 100)) * (1 / (1 + (20 * owlLv(x, 7)) / 100)) * (m > 2 ? 1 / (1 + owlLv(x, 0) / 100) : 1), l = owlLv(x, i), [, a, b] = OWL[i]; return i === 0 ? cf * a * l * Math.pow(Math.max(1.05, b - (m > 8 ? 0.025 : 0)), l) : cf * a * Math.pow(b, l); };
const owl = {
  id: 'owl', name: 'Orion the owl', world: 1, icon: OWL_ICON, tagline: 'Feather idle game, permanent Orion bonuses', ladder: 'owl', books: ['owl'],
  how: [
    { title: 'Where', icon: OWL_ICON, text: 'Orion sits in Grand Owl Perch, reached from Valley Of The Beans in W1. Feathers are made by themselves and pay for nine upgrades.' },
    { title: 'Loop', icon: FEATHER, text: 'Buy cheapeners and generation in bulk, then Feather Restart. Each restart multiplies generation by 3, or 5 with the Pristine Megafeather, and costs 14 times more than the last.' },
    { title: 'Bonuses of Orion', icon: 'ExpBalloon1', text: 'This upgrade never resets. Levels go round Class EXP, base damage, total damage, Skill EXP, drop rate and all stats. Buy it whenever it is affordable.' },
    { title: 'Great Mega Reset', icon: 'EquipmentNametagReplica12', text: 'Wipes nearly everything for one Megafeather. Build up the suggested number of restarts first. Past the tenth, each Fractal adds 0.5x to the Orion bonuses.' },
    { title: 'Shiny feathers', icon: FEATHER, text: 'Each one adds a percent of generation per level of the Shiny Feathers upgrade. Higher generation raises the chance of the next one.' },
    { title: 'Outside help', icon: 'Quest52', text: 'Go Go Secret Owl in the vault, a Menagerie boost in W7, the Fountain in the Caverns, Gambit and one Legend Talent raise feathers or Orion bonuses.' },
  ],
  summary(x) { if (!owlOn(x)) return { headline: 'Not started', sub: 'Grand Owl Perch, from Valley Of The Beans', locked: true }; const m = mega(x), g = OWL_RESTARTS[m]; return { headline: plural(m, 'Megafeather'), sub: g ? `${owlLv(x, 4)} of ${g} restarts before the next one` : `${owlLv(x, 4)} restarts this run`, cur: g ? Math.min(owlLv(x, 4), g) : null, goal: g || null }; },
  build(x) {
    if (!owlOn(x)) return { blocks: [{ type: 'places', title: 'Start here', items: [{ map: 42, name: 'Orion', state: 'next', note: 'Walk up from Valley Of The Beans and buy Feather Generation' }] }] };
    const m = mega(x), f = x.num(x.o[253]), g = OWL_RESTARTS[m], re = owlLv(x, 4), made = x.num(x.o[263]), steps = [];
    const up = OWL.map(([name, , , at], i) => ({ i, name, lv: owlLv(x, i), cost: owlCost(x, i), open: i === 0 || made >= at || owlLv(x, i) > 0, at })), rs = up[4], enough = g && re >= g;
    const multi = 1 + [1, 3, 5, 7].filter((k) => m > k).length + (m > 9 ? 1 + 0.5 * (m - 10) : 0);
    const bulk = up.filter((u) => u.open && [0, 2, 3, 5, 6, 7].includes(u.i) && u.cost <= f * 0.2);
    if (up[1].open && up[1].cost <= f) steps.push({ title: 'Buy Bonuses of Orion', state: 'ready', text: `Level ${up[1].lv} to ${up[1].lv + 1} costs ${x.fmt(up[1].cost)} of your ${x.fmt(f)} feathers. It never resets.` });
    if (enough && up[8].open) steps.push({ title: `Take Megafeather ${m + 1}`, state: up[8].cost <= f ? 'ready' : 'next', text: `You have the suggested ${g} restarts. The Great Mega Reset costs ${x.fmt(up[8].cost)}, you hold ${x.fmt(f)}.` });
    if (rs.open && !enough) steps.push({ title: rs.cost <= f ? `Take Feather Restart ${re + 1}` : `Feather Restart ${re + 1}`, state: rs.cost <= f ? 'ready' : 'next', text: rs.cost <= f ? `Affordable now: ${x.fmt(rs.cost)} of your ${x.fmt(f)} feathers. It multiplies generation by ${m > 6 ? 5 : 3} and resets feathers and most upgrades, so it comes before bulk buying.` : `Costs ${x.fmt(rs.cost)}, you hold ${x.fmt(f)}. Keep buying generation and cheapeners.` });
    if (bulk.length) steps.push({ title: rs.cost <= f ? 'After the restart, buy in bulk' : 'Buy the cheap upgrades in bulk', state: rs.cost <= f && !enough ? 'open' : 'ready', text: `Cheap against what you hold: ${upTo(bulk.map((u) => `${u.name} (${x.fmt(u.cost)})`), 130)}.` });
    if (!enough) steps.push({ title: g ? `Megafeather ${m + 1} after about ${g} restarts` : 'Past the reference list', state: 'locked', text: g ? `${re} done this run, ${g - re} to go. The Great Mega Reset costs ${x.fmt(up[8].cost)}.` : 'The reference tool has no restart target this far. Treat it as a weekly check-in.' });
    return { blocks: [
      { type: 'stats', items: [
        { label: 'Feathers', value: f, icon: FEATHER }, { label: 'Megafeathers', value: m, icon: OWL_ICON, tone: 'gold' },
        { label: 'Restarts this run', value: g ? `${re} / ${g}` : re }, { label: 'Bonuses of Orion', value: up[1].lv, sub: 'never resets' },
        { label: 'Orion multiplier', value: `${multi}x`, sub: 'from Megafeathers alone' }, { label: 'Shiny feathers', value: x.num(x.o[264]) },
      ] },
      { type: 'steps', title: 'Do next here', items: steps },
      g ? { type: 'track', title: `Restarts before Megafeather ${m + 1}`, cur: re, unit: 'restarts', marks: [{ at: Math.ceil(g / 2), label: 'Half way' }, { at: g, label: 'Mega Reset', note: 'suggested by the reference tool' }] } : null,
      { type: 'tiles', size: 'l', title: 'The nine upgrades', note: 'Feathers for the next level under each tile. Feather Generation is an upper bound if a Menagerie boost lowers it.', items: up.map((u) => ({ icon: u.i === 8 ? 'EquipmentNametagReplica12' : u.i === 1 ? 'ExpBalloon1' : FEATHER, name: u.name, top: `Lv ${u.lv}`, bottom: u.open ? x.fmt(u.cost) : 'locked', ...(u.open && u.cost > 0 ? { cur: Math.min(f, u.cost), goal: u.cost } : {}), state: !u.open ? 'locked' : u.i === 8 && !enough ? 'open' : u.cost <= f ? 'ready' : 'next', note: u.open ? OWL_WHY[u.i] : `Opens at ${x.fmt(u.at)} total feathers` })) },
      { type: 'tiles', size: 'm', title: 'Megafeathers', items: MEGA.map(([name, text], i) => ({ icon: OWL_ICON, name, top: `#${i + 1}`, bottom: i === 9 && m > 9 ? `x${m - 9}` : m > i ? 'owned' : '', state: m > i ? 'done' : m === i ? 'next' : 'locked', note: text })) },
      { type: 'tiles', size: 'm', title: 'What Bonuses of Orion pays', note: 'Levels in each bonus. They go round in this order.', items: [['Class EXP', 'ExpBalloon1'], ['Base damage', 'EquipmentSword1'], ['Total damage', 'EquipmentSword2'], ['Skill EXP', SMITHING], ['Drop rate', 'StarfireBar'], ['All stats', 'TalentBook1']].map(([name, icon], i) => ({ icon, name, bottom: `Lv ${Math.max(0, Math.ceil((up[1].lv - i) / 6))}`, state: up[1].lv % 6 === i ? 'next' : 'done', note: up[1].lv % 6 === i ? 'The next level goes here' : '' })) },
      { type: 'places', title: 'Where he is', items: [{ map: 42, name: 'Orion', state: 'open', note: 'From Valley Of The Beans in World 1' }] },
    ].filter(Boolean) };
  },
  sources: ['https://idleon.wiki/wiki/Orion', 'https://digitaltq.com/wiki/idleon/orion-owl-mini-game-guide'],
};

// ---- bribes (1 bought, 0 can be bought, -1 its page is closed)
const PIG = 'EquipmentKeychain5';
const BSETS = [[0, 6, 'World 1 bribes'], [6, 13, 'World 2 bribes'], [13, 20, 'World 3 bribes'], [20, 26, 'World 4 bribes'], [26, 33, 'Trash Island bribes'], [33, 41, 'World 6 bribes']];
const bribeRows = (x) => BRIBES.map(([name, price, text], i) => ({ i, name, price, text, v: x.num(x.s.BribeStatus?.[i], -1), off: i === 40, special: i === 26 ? 'a Garbage Tuna reward on Trash Island (W2)' : i === 33 ? 'New Bribes from the Jade Emporium (Sneaking, W6)' : '' }));
const bribes = {
  id: 'bribes', name: 'Bribes', world: 1, icon: PIG, tagline: 'One-time coin buys with permanent effects', books: [],
  how: [
    { title: 'Where', icon: PIG, text: 'Bribes are bought with coins from Mr Pigibank in Blunder Hills. Each one is bought once and lasts forever for the account.' },
    { title: 'Opening pages', icon: 'Quest52', text: 'The last bribe of a page opens the next one: The Art of the Deal, of the Steal, of the Fail.' },
    { title: 'Locked pages', icon: 'ClassIcons58', text: 'The Art of the Bail needs a Garbage Tuna reward on Trash Island in W2. The Art of the Grail needs New Bribes from the Jade Emporium in W6.' },
    { title: 'The end', icon: 'FoodG10', text: 'The Art of the Flail is not sold. When everything else is bought, this system is finished.' },
  ],
  summary(x) { const r = bribeRows(x).filter((b) => !b.off), d = r.filter((b) => b.v === 1).length, l = r.find((b) => b.v === 0); if (!x.list(x.s.BribeStatus).length) return { headline: 'No bribes read', sub: 'Mr Pigibank in Blunder Hills', locked: true }; return { headline: d === r.length ? 'All bought' : `${d} of ${r.length} bought`, sub: d === r.length ? 'Nothing left to buy here' : l ? `Next: ${l.name}` : 'Open the next page first', cur: d, goal: r.length }; },
  build(x) {
    const r = bribeRows(x), b = bank(x), left = r.filter((v) => !v.off && v.v !== 1), open = left.filter((v) => v.v === 0);
    if (!x.list(x.s.BribeStatus).length) return { blocks: [{ type: 'places', title: 'Start here', items: [{ map: 0, id: 'npc:Mr_Pigibank', name: 'Mr Pigibank', state: 'next', note: 'Open his bribes' }] }] };
    const tile = (v) => ({ icon: PIG, name: v.name, bottom: v.v === 1 ? 'bought' : v.off ? 'not sold' : v.price ? x.fmt(v.price) : 'unlock', state: v.v === 1 ? 'done' : v.off || v.v < 0 ? 'locked' : v.special || v.price <= b ? 'ready' : 'next', note: v.v !== 1 && v.special ? `Needs ${v.special}` : v.text.replace(/\.$/, '') });
    return { blocks: [
      { type: 'stats', items: [{ label: 'Bought', value: `${r.filter((v) => !v.off && v.v === 1).length} / ${r.filter((v) => !v.off).length}`, icon: PIG, tone: left.length ? 'gold' : 'good' }, { label: 'Coins needed', value: left.reduce((t, v) => t + v.price, 0), sub: left.length ? 'for what is left' : 'nothing left to buy' }, { label: 'Coins held', value: b, icon: 'Quest52' }] },
      { type: 'steps', title: 'Do next here', items: left.length ? cap(open.length ? open : left, 6).map((v) => ({ title: v.v === 0 && !v.special && v.price <= b ? `Buy ${v.name}` : v.name, state: v.v === 0 ? (!v.special && v.price <= b ? 'ready' : 'next') : 'locked', text: `${v.text.replace(/!\.$/, '!').replace(/([^.!?])$/, '$1.')} ${v.special ? `Needs ${v.special}.` : `Costs ${x.fmt(v.price)} coins.`}` })) : [{ title: 'Finished', state: 'done', text: 'Every bribe that can be bought is bought. The Art of the Flail is not sold.' }] },
      ...BSETS.map(([a, z, title]) => ({ type: 'tiles', size: 'm', title, items: r.slice(a, z).map(tile) })),
      { type: 'places', title: 'Where', items: left.length ? [{ map: 0, id: 'npc:Mr_Pigibank', name: 'Mr Pigibank', state: 'next', note: 'Bribes' }] : [] },
    ] };
  },
  sources: ['https://idleon.wiki/wiki/Bribes'],
};

export default [stamps, statues, vault, smithing, stars, owl, bribes, armor];
