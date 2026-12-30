// World 2 boards: alchemy, sigils, arcade, post office, weekly battle, killroy, obols, islands and fishing, colosseum, Poppy.
// The tables below are game data (recipes, curves, schedules), never player data.
// [material, liquid] per bubble: orange, green, purple, yellow
const BUB = [["Copper 1","Grasslands1 1","JungleTree 1","Bug1 1","CraftMat6 1","DesertB2 1","Fish2 1","Plat 1","Bug4 1","CraftMat8 1","Critter1 2","SnowA3 2","Refinery2 2","Critter4 2","Soul4 2","Fish5 3","GalaxyA3 3","CraftMat13 3","CraftMat14 3","GalaxyC4 3","Bits 3","Soul6 3","SailTr9 3","LavaB3b 3","SailTr20 3","W6item1 3","SpiA2b 3","W6item8 4","Tree13 4","W6item10 4","w7A1 4","W7item0 4","Bug15 4","w7B2 4",0],
  ["DesertA1 1","Grasslands1 1","Iron 1","Fish1 1","ForestTree 1","DesertB1 1","Jungle1 1","Bug3 1","Fish4 1","Bug5 1","Soul1 2","SaharanFoal 2","Soul3 2","Bug6 2","Critter5 2","CraftMat11 3","Critter8 3","Bug7 3","Refinery4 3","Bug8 3","Bits 3","Tree9 3","SailTr11 3","LavaB6 3","SailTr24 3","W6item0 3","Tree12 3","W6item3 4","Bug13 4","W6item5 4","w7A2 4","Spelunking1 4","Soul8 4",0,0],
  ["OakTree 1","Grasslands1 1","CraftMat5 1","IronBar 1","CraftMat7 1","Gold 1","Bug3 1","ToiletTree 1","DesertC1 1","StumpTree 1","Refinery1 2","Critter2 2","Bug5 2","SnowC1 2","Soul1 2","AlienTree 3","Void 3","Soul5 3","Fish7 3","Tree8 3","Bits 3","Bug9 3","SailTr13 3","LavaC1 3","SailTr28 3","W6item6 3","W6item7 3","Soul7 4","W6item4 4","W6item0 4","Prehistrium 4","w7A4 4","w7A8 4",0,0],
  ["CraftMat1 1","Fish1 1","BirchTree 1","DesertA3 1","ToiletTree 1","Bug2 1","Fish3 1","CraftMat9 1","Liquid1 2","Dementia 2","SnowA2 2","Soul2 2","Critter3 2","Tree7 2","Critter6 2","Refinery3 3","Spice0 3","Spice6 3","Spice9 3","Critter10 3","Bits 3","SailTr1 3","Tree10 3","Bug10 3","LavaC2 3","SpiA5 3","Bug12 3","W6item2 4","W6item9 4","SpiD1 4","Tree14 4","W7item1 4","W7item2 4",0,0]];
// base cost of the first material per bubble (cauldrons data, itemReq[0].baseCost)
const BC = [[1,3,5,10,20,200,100,60,50,100,10,120,3,50,30,200,250,200,300,200,10000,150,100,2,150,100,150,500,200,1500,4000,10,1000,10000],[1,3,5,10,20,90,130,70,65,35,5,100,25,120,200,250,150,350,6,300,10000,500,100,250,150,25000,500,150,750,250,4000,100,300],[1,3,5,10,20,40,55,75,150,100,3,25,150,150,500,150,175,60,250,250,10000,250,15,200,200,500,950,250,150,250000,1000,4000,4000],[1,3,5,10,20,45,65,125,50,50,50,15,40,120,250,8,100,100,100,100,5000,50,200,200,250,1000,1500,120,1200,2500,1000,10,20]];
// [x1, curve half point or 0] per vial
const VIAL = [["Copper",3,0],["OakTree",3,0],["Grasslands1",3,0],["CraftMat1",3,0],["CopperBar",3,0],["Grasslands3",1,0],["Jungle2",2.5,0],["CraftMat5",1,0],["JungleTree",1,0],["IronBar",1,0],["Forest1",2,0],["ToiletTree",3,0],["Gold",1,0],["Forest3",1,0],["Fish1",1,0],["Sewers2",0.5,0],["Bug1",3,0],["DesertA2",1,0],["Plat",30,7],["Fish2",2,0],["BobJoePickle",50,0],["SnowA1",2,0],["Soul1",1,0],["Critter2",4,0],["Void",1,0],["Refinery1",1,0],["Bug5",1,0],["SaharanFoal",1,0],["Critter1A",3,0],["SnowB2",1,0],["Soul2",1,0],["Critter4",1,0],["SnowB3",1,0],["Refinery2",5,0],["SnowB5",0.5,0],["Soul4",1,0],["SnowC1",1,0],["Critter7",1,0],["SnowC4",1,0],["Refinery5",1,0],["Critter9",1,0],["BallJoePickle",25,0],["GalaxyA1",4,0],["GalaxyA3",5,0],["Fish6",6,0],["Soul5",5,0],["GalaxyB3",11,0],["Critter10",3,0],["GalaxyB4",50,7],["GalaxyC1b",0.5,0],["Fish8",1,0],["GalaxyC4",2,0],["LavaA1",2,0],["Tree9",2,0],["LavaA5b",2,0],["DreadloBar",2,0],["Bug10",2,0],["LavaB3",2,0],["Soul6",2,0],["LavaC2",2,0],["Marble",5,0],["Tree11",4,0],["Fish13",7,0],["Bug11",3.5,0],["SpiA2",2,0],["Bug12",4,0],["Fish12",7,0],["SpiB1",1.5,0],["Bug13",5,0],["GodshardBar",4,0],["Soul7",2,0],["SpiC2",3.5,0],["Tree13",3.5,0],["SpiD3",3.5,0],["Critter11",4,0],["Spelunking0",1,0],["Tree14",0.5,0],["w7A3",1,0],["Prehistrium",10,0],["Soul8",0.2,0],["Spelunking2",1,0],["w7A5",0.1,0],["Bug15",2,0],["w7A12",0.5,0],["w7B12b",0.1,0],["Spelunking5",0.2,0],["w7B10",0.2,0]];
const SIGIL = [[2,100,50000,250000,10000000,10,20,40,100,200],[3,150,60000,300000,20000000,10,20,40,100,200],[5,200,70000,400000,30000000,10,20,40,100,200],[8,300,90000,500000,50000000,10,20,40,100,200],[15,700,100000,600000,60000000,75,225,1000,5000,10000],[24,1250,130000,700000,100000000,10,20,30,50,60],[60,2500,160000,1000000,250000000,12,25,40,65,75],[120,4000,200000,1400000,70000000,1,2,5,10,12],[250,7000,240000,1700000,200000000,6,12,20,50,70],[500,10000,280000,2200000,300000000,10,25,45,100,125],[700,12000,320000,2600000,600000000,10,20,30,60,75],[1300,14000,400000,3000000,1250000000,10,20,30,100,150],[2100,15000,420000,3500000,2500000000,25,50,100,450,600],[3000,25000,450000,4300000,6000000000,3,6,10,15,20],[4500,33000,480000,5500000,12000000000,10,25,40,60,80],[6300,42000,520000,6700000,25000000000,10,25,50,100,150],[7000,50000,560000,8200000,40000000000,1,2,4,10,15],[8000,60000,600000,10000000,60000000000,3,7,15,25,40],[9000,70000,650000,12000000,100000000000,15,35,60,90,95],[12000,80000,700000,14000000,200000000000,8,20,35,70,100],[17000,120000,750000,15000000,350000000000,15,25,35,50,65],[23000,160000,900000,16000000,500000000000,10,20,30,60,100],[26000,200000,1200000,17000000,700000000000,10,30,50,100,150],[30000,250000,2000000,20000000,1000000000000,20,50,100,250,400]];
const ARC = [[1,0,0],[0.2,0,0],[60,100,1],[60,100,1],[60,100,1],[4,100,1],[4,100,1],[25,100,1],[10,100,1],[50,100,1],[20,100,1],[30,100,1],[20,100,1],[100,100,1],[50,100,1],[1,0,0],[1,10,2],[0.07,0,0],[20,100,1],[1,0,0],[1,0,0],[1,0,0],[1,0,0],[30,100,1],[30,100,1],[30,100,1],[100,100,1],[30,100,1],[40,100,1],[30,100,1],[40,100,1],[30,100,1],[50,100,1],[30,100,1],[40,100,1],[50,100,1],[30,100,1],[40,100,1],[40,100,1],[1,0,0],[1,0,0],[0.75,0,0],[0.5,0,0],[1,0,0],[2,0,0],[1,0,0],[2,0,0],[1,0,0],[0.5,0,0],[100,100,1],[1,0,0],[0.2,0,0],[100,100,1],[100,100,1],[10,100,1],[50,100,1],[30,100,1],[10,100,1],[50,100,1],[10,100,1],[50,100,1],[40,100,1],[25,100,1],[20,100,1],[50,100,1],[15,100,1],[60,100,1],[25,100,1],[30,100,1],[100,100,1],[6,100,1],[3,100,1],[25,100,1],[40,100,1],[50,100,1],[100,100,1],[25,100,1],[5,100,1],[5,100,1],[5,100,1]];
const PO = [[400,[25,100],"Base Damage, % Fight AFK Gains, % Critical Chance"],[400,[25,100],"Base Max HP, % Max HP, % Faster Respawns"],[400,[25,100],"Base Max MP, % Max MP, % Faster Cooldowns"],[400,[25,100],"Base Accuracy, Base Defence, % Monster EXP"],[400,[25,100],"% Mining Efficiency, % Prowess Effect, % Mining AFK Gain"],[400,[25,100],"% Smithing EXP, % Production Speed, % to Craft +1 Slot"],[400,[25,100],"% Choppin Efficiency, % Prowess Effect, % Choppin AFK Gain"],[400,[25,100],"% Not Consume Food, % Health Food Effect, % Boost Food Effect"],[400,[25,100],"% Fishin Efficiency, % Prowess Effect, % Fishin AFK Gain"],[400,[25,100],"% Brewing Speed, % Alchemy EXP, Cranium Cook Time"],[400,[25,100],"% Catchin Efficiency, % Prowess Effect, % Catchin AFK Gain"],[400,[25,100],"% Drop Rate, LUK, % Crystal Mob Spawn"],[400,[25,100],"Weapon Power, % Basic Atk Speed, % Total Damage"],[400,[25,100],"% Printer Sample Size, % Multikill per Tier, % Cash from Mobs"],[400,[25,100],"% 2X AFK XP chance, % AFK exp if 36hr+, % AFK Cash if 36hr+"],[400,[25,100],"Lab Efficiency, % Lab EXP gain, Base LUK"],[400,[25,100],"% Trapping Efficiency, % Trapping EXP, % Critters Trapped"],[400,[25,100],"% Base Build Rate, % Shrine Charge Rate, % Construction EXP"],[400,[25,100],"% Worship Efficiency, % Max Charge, Starting Worship Pts"],[400,[25,100],"Cooking Efficiency, % Cooking EXP gain, % for 2x Ladle Drop"],[100000,[100,300],"Base All Stat, Base All Efficiency, % All Skills exp"],[800,[50,200],"% afk counts for sailing, AGI, % Total Damage"],[800,[50,200],"% Divinity EXP, WIS, % Divinity Gain"],[800,[50,200],"% afk counts for gaming, STR, % Total Damage"]];
const OBC = [["S",32],["C",0],["H",105],["C",40],["S",60],["C",25],["C",130],["C",152],["C",48],["S",190],["P",250],["S",140],["C",210],["C",170],["C",112],["C",98],["C",70],["C",80],["S",120],["H",180],["S",90]], OBF = [["C",60],["C",250],["S",200],["C",350],["C",100],["C",1250],["H",400],["P",650],["H",900],["C",1500],["S",1150],["P",1200],["P",2500],["S",2000],["C",2100],["H",3000],["P",5000],["H",1750],["C",400],["C",160],["C",875],["S",700],["C",470],["C",80]];
const OBOL = {"ObolHyper0":["C","+1 Power, +4% drop rate"],"ObolHyper1":["C","+1 Power, +2% all stats"],"ObolHyper2":["C","+1 Power, +3% total damage"],"ObolHyper3":["C","+2 Power, +2% multikill per tier"],"ObolHyperB0":["S","+5 Power, +10% drop rate"],"ObolHyperB1":["S","+5 Power, +5% all stats"],"ObolHyperB2":["S","+5 Power, +12% total damage"],"ObolHyperB3":["S","+8 Power, +6% multikill per tier"],"ObolBronze0":["C","+1 STR"],"ObolSilver0":["C","+2 STR"],"ObolGold0":["C","+4 STR"],"ObolPlatinum0":["C","+7 STR"],"ObolPink0":["S","+12 STR, +1 Power"],"ObolBronze1":["C","+1 AGI"],"ObolSilver1":["C","+2 AGI"],"ObolGold1":["C","+4 AGI"],"ObolPlatinum1":["C","+7 AGI"],"ObolPink1":["S","+12 AGI, +1 Power"],"ObolBronze2":["C","+1 WIS"],"ObolSilver2":["C","+2 WIS"],"ObolGold2":["C","+4 WIS"],"ObolPlatinum2":["C","+7 WIS"],"ObolPink2":["S","+12 WIS, +1 Power"],"ObolBronze3":["C","+1 LUK"],"ObolSilver3":["C","+2 LUK"],"ObolGold3":["C","+4 LUK"],"ObolPlatinum3":["C","+7 LUK"],"ObolPink3":["S","+12 LUK, +1 Power"],"ObolBronzeDamage":["C","+5 base damage"],"ObolSilverDamage":["C","+1 STR, +1 AGI, +1 WIS, +10 base damage"],"ObolGoldDamage":["C","+1 STR, +1 AGI, +1 WIS, +1 Power, +20 base damage"],"ObolPlatinumDamage":["S","+2 STR, +3 AGI, +3 WIS, +3 LUK, +2 Power, +50 base damage"],"ObolPinkDamage":["H","+5 STR, +5 AGI, +5 WIS, +5 LUK, +3 Power, +100 base damage"],"ObolPlatinumSpeed":["H","+4 AGI, +2% movement speed"],"ObolSilverMoney":["S","+6% money"],"ObolGoldMoney":["S","+10% money"],"ObolBronzeMining":["C",""],"ObolSilverMining":["C","+1 STR"],"ObolGoldMining":["S","+2 STR"],"ObolPlatinumMining":["H","+3 STR, +2% mining efficiency"],"ObolPinkMining":["P","+5 STR, +8% mining efficiency"],"ObolBronzeChoppin":["C",""],"ObolSilverChoppin":["C","+1 WIS"],"ObolGoldChoppin":["S","+2 WIS"],"ObolPlatinumChoppin":["H","+3 WIS, +4 Power, +2% chop efficiency"],"ObolPinkChoppin":["P","+5 WIS, +5 Power, +8% chop efficiency"],"ObolBronzeFishing":["C",""],"ObolSilverFishing":["C","+1 STR"],"ObolGoldFishing":["S","+2 STR"],"ObolPlatinumFishing":["H","+3 STR, +2% fishing efficiency"],"ObolPinkFishing":["P","+5 STR, +8% fishing efficiency"],"ObolBronzeCatching":["C",""],"ObolSilverCatching":["C","+1 AGI"],"ObolGoldCatching":["S","+2 AGI"],"ObolPlatinumCatching":["H","+3 AGI, +2% catch efficiency"],"ObolPinkCatching":["P","+5 AGI, +8% catch efficiency"],"ObolSilverLuck":["S","+2 LUK, +5% drop rate"],"ObolGoldLuck":["S","+3 LUK, +7% drop rate"],"ObolPlatinumLuck":["H","+5 LUK, +10% drop rate"],"ObolPinkLuck":["P","+7 LUK, +15% drop rate"],"ObolBronzePop":["C","+1 LUK, +1 Def, +2% drop rate"],"ObolSilverPop":["C","+3 LUK, +2 Def, +3% drop rate"],"ObolGoldPop":["S","+6 LUK, +3 Def, +4% drop rate"],"ObolPlatinumPop":["H","+9 LUK, +4 Def, +6% drop rate"],"ObolPinkPop":["P","+12 LUK, +5 Def, +9% drop rate"],"ObolBronzeKill":["C","+1% multikill"],"ObolSilverKill":["C","+2% multikill"],"ObolGoldKill":["S","+1 Power, +3% multikill"],"ObolPlatinumKill":["H","+1 Power, +5% multikill"],"ObolPinkKill":["P","+2 Power, +10% multikill"],"ObolBronzeEXP":["C","+1% EXP from monsters"],"ObolSilverEXP":["C","+1 STR, +1 AGI, +1 WIS, +1% EXP from monsters"],"ObolGoldEXP":["S","+2 STR, +2 AGI, +2 WIS, +2% EXP from monsters"],"ObolPlatinumEXP":["H","+3 STR, +3 AGI, +3 WIS, +3% EXP from monsters"],"ObolPinkEXP":["P","+5 STR, +5 AGI, +5 WIS, +1 Power, +4% EXP from monsters"],"ObolBronzeCard":["C","+1% card drop chance"],"ObolSilverCard":["S","+1 STR, +1 AGI, +1 WIS, +3% card drop chance"],"ObolGoldCard":["H","+2 STR, +2 AGI, +2 WIS, +5% card drop chance"],"ObolPlatinumCard":["H","+3 STR, +3 AGI, +3 WIS, +7% card drop chance"],"ObolPinkCard":["P","+5 STR, +5 AGI, +5 WIS, +1 Power, +10% card drop chance"],"ObolBronzeDef":["C","+1 Def"],"ObolSilverDef":["C","+3 Def"],"ObolGoldDef":["S","+6 Def"],"ObolPlatinumDef":["H","+15 Def"],"ObolPinkDef":["P","+25 Def"],"ObolBronzeTrapping":["C","+1 Power"],"ObolSilverTrapping":["C","+1 AGI, +2 Power"],"ObolGoldTrapping":["S","+2 AGI, +3 Power"],"ObolPlatinumTrapping":["H","+3 AGI, +5 Power"],"ObolPinkTrapping":["P","+5 AGI, +7 Power"],"ObolBronzeCons":["C","+1% build speed"],"ObolSilverCons":["C","+1 STR, +2% build speed"],"ObolGoldCons":["S","+2 STR, +5% build speed"],"ObolPlatinumCons":["H","+3 STR, +12% build speed"],"ObolPinkCons":["P","+5 STR, +20% build speed"],"ObolBronzeWorship":["C","+1 Power"],"ObolSilverWorship":["C","+1 WIS, +2 Power"],"ObolGoldWorship":["S","+2 WIS, +3 Power"],"ObolPlatinumWorship":["H","+3 WIS, +5 Power"],"ObolPinkWorship":["P","+5 WIS, +7 Power"],"ObolAmarokA":["H","+2 STR, +2 AGI, +2 WIS, +2 LUK, +5 Def, +4% defence"],"ObolEfauntA":["H","+5 STR, +5 AGI, +5 WIS, +5 LUK, +2 Power, +5% boss damage"],"ObolChizoarA":["H","+2 Def, +4 Power, +4% total damage"],"ObolSlush":["H","+4 STR, +4 AGI, +4 WIS, +4 LUK, +3% skill efficiency"],"ObolLava":["H","+10 LUK, +14% drop rate"],"ObolTroll":["P","+9 STR, +9 AGI, +9 WIS, +9 LUK, +10 Def, +4 Power, +3% all stats"],"ObolFrog":["S","+2 Def, +12% money, +1% drop rate"],"ObolKnight":["S","+3 STR, +3 AGI, +3 WIS, +3 LUK, +5 Def, +2 Power, +8% drop rate"],"ObolKruk":["P","+15 STR, +15 AGI, +15 WIS, +15 LUK, +7 Power, +5% all AFK gain, +2% total damage"],"ObolEmp":["P","+100 STR, +100 AGI, +100 WIS, +100 LUK, +50 Def, +30 Power, +10% all stats, +10% skill efficiency"]};
const WB = [["Eclectic Lazlo",[2,3,18],200,2.6],["Decibop Box",[1,21,2],250,2.8],["Mutalius Cuboid",[5,19,4],300,2.7],["Jupiteye Major",[6,24,18],400,2.5],["The Nugenator",[17,7,0],100,3.7],["Fat Eggplonk",[4,18,19],600,2.3],["Mollo Gomm",[0,15,18],1000,1.9],["Unit T-31",[8,9,20],200,3],["SWR Containment",[7,23,24],350,2.6]];
const WA = [[1,1000,"none",0],[1,150,"a",1],[0.5,60,"b",1],[1,30,"c",2],[1,400,"d",0],[1,40,"e",1],[1,250,"k",0],[1.5,1500,"f",0],[1,10,"g",2],[1.5,2500,"f",0],[1.5,120,"h",1],[1,0,"none",0],[0,1,"i",1],[0,1,"j",1],[0,1,"none",2],[1,650,"none",0],[1,25,"e",1],[0,1,"none",2],[0,1,"o",2],[1,700,"none",0],[1,500,"none",0],[1,30,"e",1]];
const WT = [["Mining LV",60],["Fishing LV",50],["Choppin LV",60],["Worship LV",50],["Alchemy LV",50],["Catching LV",50],["Trapping LV",40],["Cooking LV",35],["Laboratory LV",60],["Divinity LV",50],["Max HP",50000],["Max MP",50000],["Accuracy",200000],["Defence",100000],["Movement Speed",220],["Material Carry Cap",10000],["Completed Quests",100],["Digits of Crabcake Kills",5],["Class LV",175],["Digits of Green Mushroom Kills",5],["Digits of Ram Kills",5],["Digits of Stiltmole Kills",5],["Digits of Max Damage",7],["Digits of Choccie Kills",5],["Construction LV",50]];
const WS = [[["Galaxy UI","UImain_a",50,"Cosmetic interface skin"],["Hardwood UI","UImain_b",15,"Cosmetic interface skin"],["Deadwood UI","UImain_c",15,"Cosmetic interface skin"],["Corkboard UI","UImain_d",25,"Cosmetic interface skin"],["Catacomb UI","UImain_e",40,"Cosmetic interface skin"],["Rift UI","UImain_f",35,"Cosmetic interface skin"],["Magma UI","UImain_g",40,"Cosmetic interface skin"],["Grassy UI","UImain_h",30,"Cosmetic interface skin"],["Sandburn UI","UImain_i",25,"Cosmetic interface skin"],["Graveyard UI","UImain_j",20,"Cosmetic interface skin"],["Goldwood UI","UImain_k",60,"Cosmetic interface skin"],["Peachwood UI","UImain_l",20,"Cosmetic interface skin"]],[["Pink Headband","EquipmentHats10",999,"The legendary Pink Headband"],["Killroy Skulls","Quest69",14,"25 Skulls for Killroy's Shop, deposited instantly for use"],["Trophy Starbook","TalentBook1",25,"Trophy Star Talent book with random Max LV up to Lv 100"],["Death Starbook","TalentBook1",25,"Death Star Talent book with random Max LV up to Lv 100"],["The Crow Perch","EquipmentHats84",125,"A little crow on a hat, perfect for premiumify-ing"],["Gold Food","FoodG",12,"100 Gold Food of the type shown to the left"],["Statues","EquipmentStatues",12,"1000 Statues of the type shown to the left"],["Silver Pocketwatch","Quest76",2,"Alter your daily reset time forward or backward by 15 mins"],["Gold Pocketwatch","Quest77",60,"Shift time forward by 24 hours, triggering daily bonuses and resets"]]];
const KR = {"68":[1,2,8,13,14,15,16,17,18,19,24,26,27,28,31],"69":[51,52,53,57,58,59,60,62,63,64,65],"70":[101,103,104,105,106,107,108,109,110,111,112,113,116],"71":[151,152,153,154,155,156,157,158,159,160,161,162,163],"72":[201,202,203,204,205,206,207,208,209,210,211,212,213],"99":[251,252,253,254,255,256,257,258,259,260,261,262,263,264]};
const KS = [["Get a random time candy! Pick it up off the floor.",5],["Get a black pearl, gives Skill EXP! Pick it up off the floor.",9],["Get a white pearl, gives Class EXP! Pick it up off the floor.",10],["Your next kill spawns 1 Crystal Mob! Expires at end of day!",3],["Get a Dungeon Loot Dice! Pick it up off the floor.",6],["Get 10 Balls! They're put right into the arcade!",4],["Get 2 Library Checkouts! It's put right into the library!",8],["Complete 1 Refinery Cycle auto- matically, right here right now!",1],["Get 2 Mob Eggs! Pick them up off the floor.",8],["Get 3 Kitchen Ladles! Pick them up off the floor.",5],["1% Chance to permanently unlock the 3rd Killroy Weekly Fight!",4],["Permanently boosts Artifact Find Chance! Current bonus is {x",9],["Adds 1 nugget to your Shovel in Gaming, go dig it up!",5],["Permanently boosts Crop Evolution Chance! Current bonus is {x",6],["Permanently boosts Jade Gain! Current bonus is {x",7],["5% Chance for +1 Grade for your Gallery in World 7!",15],["Permanently boosts the drops of Masterclasses by {x",7],["Permanently boosts EXP gain for all World 7 skills by {x",6],["Permanently boosts daily coral gain by +{%",10],["Permanently boosts something... Current bonus is {x",12]];
const FISH = [[["Fly",2,1,0,0,0,0,0],["Wormie",0,15,0,0,5,0,0],["Iron Hook",3,2,0,0,0,3,1],["Basic Bobber",0,3,3,0,4,4,1],["Dualhook Prongs",0,0,4,4,0,8,3],["Pound of Steel",0,0,0,30,2,2,0],["Pound of Feathers",0,0,35,10,0,5,0],["Massless Unit",20,0,0,0,10,0,0],["Literal Elephant",0,0,20,60,0,0,6],["Valve Circles",0,0,0,40,5,10,5],["Dynamite",0,0,10,20,0,0,2],["Not Dynamite",12,12,0,0,0,0,4],["Triple Threat",0,0,0,0,6,6,6],["Crash Box",0,0,0,11,0,12,5],["Fat Albert",0,0,0,0,10,0,19]],[["Fishing Twine",0,3,0,0,0,0,0],["Copper Twine",0,3,5,0,0,3,0],["Silver Twine",0,0,20,0,15,0,0],["Gold Twine",0,0,8,20,22,6,2],["Platinum Twine",0,0,30,30,35,12,5],["Leafy Vines",0,0,10,0,0,0,2],["Fun Flags",0,0,8,8,0,1,3],["Electrical Wire",0,0,5,20,0,2,5],["Wiener Links",0,0,17,5,0,3,10],["Zeus Gon Fishin",0,0,0,30,0,5,20],["Needledrop",0,0,5,10,5,0,0],["Spoons Lol",0,0,0,15,9,2,1],["Its a Boy",0,0,0,0,0,15,5],["Its a Girl",0,0,0,0,15,5,0],["Its Alright",0,0,0,0,8,8,8]]];
const POPPY = [["tasty Fishbait","Catch { Fish every 30 seconds",100,10],["Quick Reeling","Bluefin fishing speed is ]x Faster",500,5],["Shiny Lure","Catch Shiny Fish at a rate of {%/hr",2500,50],["Bonuses from Poppy","Gain a permanent bonus in the real game!",30000,10],["fishy discount","All fish upgrades are ~% cheaper",250000,10],["Juicy Worm","Catch +{ more Bluefin Fish each time",3000000,50],["Fisheroo Reset","Reset all upgrades and fish for bonuses!",25000000,1],["Fishing Buddy","Recruit a new Bluefin fisherman!",600000000,1],["Lightning Quickness","Shiny fishing speed is ]x faster",4000000000,5],["Fisheroo Investing","Next Fisheroo Reset gives +{ more pts!",14000000000,1],["Multihook Fishing","Catch +{ more Bluefin Fish each time",80000000000,200],["Greatest Catch","Reset it all. Gain a permanent Megafish",400000000000,5]], TAR = [["Super Yummy bait","Catch +{ more Bluefin Fish each time",100],["Bonus Catching","+?% chance for extra shiny catches",700],["Bluefin Frenzy","Boosts the amount of Bluefin Fish caught by +{%",8],["Fishy Reductions","All bluefin fish upgrades are ~% cheaper",15],["Super Tarbait","Catch Tartar Fish ]x faster",5],["Tarrific Resets","Next Fisheroo Reset gives +{ more pts to spend!",1],["Mongo Multipliers","Multipliers in Shiny Fishing show up ?% more often!",30],["King Worm","Catch +{ more Bluefin Fish every 100 seconds",1000]];

// ---- helpers (pure)
const HUES = ['Orange', 'Green', 'Purple', 'Yellow'], L4 = ['O', 'G', 'P', 'Y'], LIQ = ['Water Drops', 'Liquid N2', 'Trench H2O', 'Toxic Mercury'];
const SK = (k) => 'ClassIcons' + (41 + k); // skill icon of Lv0 index k
const VIAL_COST = [0, 100, 1e3, 2500, 1e4, 5e4, 1e5, 5e5, 1000001, 5e6, 25e6, 1e8, 1e9];
const GREEN = 1e7, NO_MAX = ['BobJoePickle', 'BallJoePickle', 'Critter1A'];
const have = (x, raw) => { const h = x.own(raw); return h.chest + h.loose; };
const r2 = (n) => Math.round(n * 100) / 100;
// game text with the first number filled in, leftover placeholders dropped, no trailing dot
const say = (t, v) => String(t ?? '').replace('{', v).replace(/[{}$]/g, '...').replace(/\.{4,}/g, '...').replace(/[.!\s]+$/, '');
const pl = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const upTo = (arr, max, sep = ', ') => { let o = ''; for (const t of arr) { const n = o ? o + sep + t : t; if (n.length > max) break; o = n; } return o; };
export const growth = (f, lv, a, b) => (lv <= 0 ? 0 : f === 'decay' ? (a * lv) / (lv + b) : f === 'decayMulti' ? 1 + (a * lv) / (lv + b) : f === 'bigBase' ? a + b * lv : f === 'intervalAdd' ? a + Math.floor(lv / b) : f === 'addDECAY' ? (lv < 50001 ? a * lv : a * 5e4 + ((lv - 5e4) / (lv + 1e5)) * a * 5e4) : a * lv);
const missing = (x, id) => x.list(x.ladder(id)?.missing).filter((m) => m && m.label);
const nextUp = (x, id) => x.list(x.ladder(id)?.toNextStage).filter((m) => m && m.label);
const uniq = (arr) => { const m = new Map(); for (const r of arr) { const o = m.get(r.label); if (!o || r.goal < o.goal) m.set(r.label, r); } return [...m.values()]; };
const slabHas = (x, raw) => x.list(x.s.Cards1).map(String).includes(raw);
const jobs = (x) => x.list(x.s.CauldronJobs1).slice(0, x.chars.length).map((v) => x.num(v, -1));
const starts = (ms) => { const d = new Date(ms); return Number.isFinite(d.getTime()) ? d.toISOString().slice(0, 10) : ''; };
const family = (x, c) => { const k = x.num(x.s[`CharacterClass_${c.i}`]); return k < 6 ? 0 : k < 18 ? 1 : k < 30 ? 2 : k < 42 ? 3 : -1; };
const cleared = (x, m) => x.chars.some((c) => { const r = x.s[`KLA_${c.i}`]?.[m]; return r != null && x.num(r?.[0] ?? r, 1) <= 0; });
const kills = (x, i, m) => Math.max(0, x.num(x.list(x.C.mapPortals?.[m])[0]) - x.num(x.s[`KLA_${i}`]?.[m]?.[0] ?? x.s[`KLA_${i}`]?.[m]));
const open2 = (x) => x.list(x.s.CauldronInfo).length > 0;

// the game's seeded random number generator (first draw of a seed)
const rand = (seed) => {
  const mul = Math.imul, hash = (e) => {
    let t = 5381; e = mul(e, -862048943); t ^= mul((e << 15) | (e >>> 17), 461845907);
    t = (mul((t << 13) | (t >>> 19), 5) - 430675100) | 0; t = mul(t ^ (t >> 16), -2048144789); t = mul(t ^ (t >> 13), -1028477387); return t ^ (t >> 16);
  };
  let a = seed || 1, b = hash(seed) || 1;
  a = 36969 * (65535 & a) + (a >> 16); b = 18000 * (65535 & b) + (b >> 16);
  return ((1073741823 & (((a << 16) + b) | 0)) % 10007) / 10007;
};

// Bubble materials that are not items. [name, icon, where, amount]
const special = (x, raw) => {
  const t = /^SailTr(\d+)$/.exec(raw);
  if (t) return [`Sailing treasure ${t[1]}`, SK(13), 'Sailing loot pile, send boats to the island that gives it', x.num(x.s.Sailing?.[1]?.[+t[1]])];
  const crop = { W6item1: 4, W6item2: 30, W6item3: 46, W6item4: 72, W6item5: 99 }[raw];
  if (crop) return [`Farming crop ${crop}`, 'FarmCrop' + crop, 'World 6 Farming, evolve crops to it and collect', x.num(x.s.FarmCrop?.[crop])];
  const es = { W6item6: 0, W6item7: 1, W6item8: 2, W6item9: 3, W6item10: 4 }[raw];
  if (es != null) return [['White', 'Green', 'Yellow', 'Blue', 'Purple'][es] + ' Essence', SK(18), 'World 6 Summoning', x.num(x.s.Summon?.[2]?.[es])];
  if (raw === 'W6item0_x1') return ['Jade Coins', 'W6item0_x1', 'World 6 Sneaking', x.num(x.s.Ninja?.[102]?.[1])];
  if (raw === 'Bits') return ['Bits', SK(15), 'World 5 Gaming', x.num(x.s.Gaming?.[0])];
  const sp = { W7item0: 'Smol Pebbles', W7item1: 'Smooth Rocks', W7item2: 'Big Stone' }[raw];
  if (sp) return [sp, SK(19), 'World 7 Spelunking, break it in Pebble Cove', x.num(x.s.Spelunk?.[19]?.[+raw.slice(-1)])];
  const l = /^Liquid(\d)$/.exec(raw);
  if (l) return [LIQ[l[1] - 1], SK(5), 'Alchemy liquid cauldron', x.num(x.s.CauldronInfo?.[6]?.[l[1] - 1])];
  return null;
};
const mat = (x, raw) => { const sp = special(x, raw); return sp ? { raw, name: sp[0], icon: sp[1], where: sp[2], n: sp[3] } : { raw, id: 'item:' + raw, name: x.item(raw), n: have(x, raw) }; };

// ---- bubbles
const bubbleRows = (x) => x.list(x.C.bubbles).slice(0, 4).flatMap((b, c) => x.list(b).map((z, i) => {
  const [raw, liq] = String(BUB[c]?.[i] || '').split(' ');
  return { ...z, c, i, raw: raw === '0' ? '' : raw, liq: +liq, lv: x.num(x.s.CauldronInfo?.[c]?.[i]), id: `bubble:aUpgrades${L4[c]}${i}`, icon: `aUpgrades${L4[c]}${i}` };
}).filter((z) => z.raw));
const bubblesOpen = (x, c) => { const a = x.list(x.s.CauldronInfo?.[c]), k = a.findIndex((v) => x.num(v) <= 0); return k < 0 ? a.length : k; };
const brewPerTry = (n) => (n < 5 ? [0.01, 0.15, 0.75, 5, 20][n] : 1 + Math.pow(3 * (n - 3), 2.2) * Math.pow(1.3, n - 3));
const newMulti = (x, c) => {
  const luck = Math.round(10 * (1 + 0.05 * x.num(x.s.CauldUpgLVs?.[4 * c + 1]))) / 10, p = x.num(x.s.CauldronP2W?.[0]?.[3 * c + 1]), ivory = String(x.o[32] ?? '')[c] === '1' ? 1.5 : 1;
  return luck * Math.max(1, 1 + (2.5 * p) / (100 + p)) * ivory;
};
const newChance = (x, c, n, t = 1) => Math.min(1, ((139 * Math.pow(0.73, n + 1)) / Math.max(0.1 * n + 1, 1) / 100) * newMulti(x, c) * t);
// average new bubbles the stored brew pays for: each unlock raises the brew per try and lowers the odds (IdleonToolbox getExpectedNewBubbles)
const expNew = (x, c, brew, k, t = 1) => { let e = 0, n = k, left = brew; while (e < 50) { const req = brewPerTry(n), ch = newChance(x, c, n, t), a = Math.floor(left / req); if (a <= 0 || ch <= 0) break; if (a < 1 / ch) { e += a * ch; break; } e++; left -= req / ch; n++; } return e; };
// bubbles the game has given a bonus so far; the last slots of a cauldron are placeholders, drawn as "?" in the game
const realBubbles = (x, c) => x.list(x.C.bubbles?.[c]).filter((b) => b.item !== 'Not Yet').length;
// what rolling now is worth in each cauldron, with the best Bubble Breakthrough on the account brewing there
export const bubbleRolls = (x) => {
  const bb = Math.max(0, ...x.chars.map((c) => x.num(x.s[`SL_${c.i}`]?.[492])));
  return [0, 1, 2, 3].map((c) => { const k = bubblesOpen(x, c), left = realBubbles(x, c) - k, st = x.num(x.s.CauldronInfo?.[5]?.[c]); return { c, k, left, tries: Math.floor(st / brewPerTry(k)), e: left > 0 ? Math.min(left, expNew(x, c, st, k, 1 + bb / 100)) : 0 }; });
};
// Material cost of one level (game CauldronCosts). Discounts read from the save: the cauldron Cost boost, Undeveloped Costs,
// the Barley Brew vial (vial multipliers left out), the cauldron Bargain and colour multi bubbles, and the Smart Boi achievement.
// Class multi bubbles only apply to some characters, so they are left out too: the result is an upper estimate.
const dec = (lv, a, b) => (lv > 0 ? (a * lv) / (lv + b) : 0);
const bubDisc = (x, c) => {
  const lvB = (cc, i) => x.num(x.s.CauldronInfo?.[cc]?.[i]);
  const red = Math.max(0.1, 1 - Math.round(10 * dec(x.num(x.s.CauldUpgLVs?.[4 * c + 2]), 90, 100)) / 10 / 100);
  const bub = Math.max(0.05, 1 - (dec(lvB(3, 6), 40, 70) + x.num(x.s.CauldronInfo?.[4]?.[9])) / 100);
  const barg = Math.max(0.05, 1 - (dec(lvB(c, 14), 40, 12) / 100) * (1 + dec(c < 3 ? lvB(c, 16) : 0, 1.4, 30)));
  return red * bub * barg * (x.num(x.s.AchieveReg?.[108]) === -1 ? 0.9 : 1);
};
const bubCost = (b, lv, disc) => {
  const base = BC[b.c]?.[b.i] || 0; if (!base || b.raw === 'Bits') return 0;
  const [r, d, o] = b.i > 14 ? [1.37, 0.28, 60] : [1.35, 0.3, 50];
  return Math.round(Math.min(1e9, Math.max(1, base * Math.pow(r - (d * lv) / (o + lv), lv) * disc)));
};
const bubCostTo = (b, goal, disc) => { let t = 0; for (let l = b.lv; l < Math.min(goal, b.lv + 600); l++) t += bubCost(b, l, disc); return t; };
const TOOLS = { 'Stronk Tools': 'Pickaxes and Fishing Rods', 'Sanic Tools': 'Catching Nets and Traps', 'Le Brain Tools': 'Hatchets and Worship Skulls' };
const isPrisma = (x, b) => new RegExp(`(^0?|,)${['_', 'a', 'b', 'c'][b.c]}${b.i},`).test(String(x.o[384] ?? ''));
const share = (b) => (b.lv > 0 && /^decay/.test(b.func) ? `${Math.floor((100 * b.lv) / (b.lv + b.x2))}%` : '');
const goals = (x) => { const m = new Map(); for (const r of uniq([...missing(x, 'bubbles'), ...nextUp(x, 'bubbles')])) if (r.cur < r.goal) m.set(r.label, r.goal); return m; };
const nowGoals = (x) => new Set(missing(x, 'bubbles').filter((r) => r.cur < r.goal).map((r) => r.label));
const bubText = (x, b, v) => say(String(b.desc ?? '').replace('$', TOOLS[b.name] || '$'), v);
const bubbleTile = (x, b, g, now, disc) => {
  const m = mat(x, b.raw), val = growth(b.func, b.lv, b.x1, b.x2), sh = share(b), c1 = b.lv ? bubCost(b, b.lv, disc) : 0;
  return {
    id: b.id, icon: b.icon, name: b.name, top: b.lv ? x.fmt(b.lv) : '', bottom: isPrisma(x, b) ? 'Prisma' : sh, cur: g.has(b.name) ? b.lv : undefined, goal: g.get(b.name),
    state: !b.lv ? 'locked' : now.has(b.name) ? 'next' : 'open',
    note: `${b.lv ? `${bubText(x, b, x.fmt(r2(val)))}${sh ? ` (${sh} of its limit)` : ''}. ` : 'Not found yet, unlock it with New Bubble tries. '}${m.name}: ${x.fmt(m.n)} held${c1 ? `, next level about ${x.fmt(c1)}` : ''}${m.where ? `, from ${m.where}` : ''}. Also ${LIQ[b.liq - 1] || 'liquid'}.`,
  };
};

// ---- vials
const vialRows = (x) => x.list(x.C.vials).map((v, i) => { const raw = VIAL[i]?.[0]; return { ...v, i, raw, lv: x.num(x.s.CauldronInfo?.[4]?.[i]), n: raw ? have(x, raw) : 0, id: 'item:' + raw }; }).filter((v) => v.raw);
const vialVal = (v) => { const [, a, b] = VIAL[v.i]; return b ? (a * v.lv) / (v.lv + b) : a * v.lv; };
const triesMax = (x) => 3 + x.num(x.s.CauldronP2W?.[2]?.[0]);
const tries = (x) => (x.resetPassed ? triesMax(x) : Math.max(0, x.num(x.s.CauldronP2W?.[5]?.[0])));
const VWHERE = { BallJoePickle: 'Rare Arcade prize in YumYum Grotto, about 1 in 28,000 per the wiki. Play your balls there daily', Spelunking0: 'Spelunking page, drops in the Fearful Tunnel cave', Spelunking1: 'Spelunking page, drops in the Decaying Crevasse cave', Spelunking2: 'Spelunking page, drops in the Buried Church cave', Spelunking3: 'Spelunking page, drops in the One Way Opening cave', Spelunking4: 'Spelunking page, drops in the Plunder Cranny cave', Spelunking5: 'Spelunking page, drops in the Kelp Forest cave' };
// discovery score per vial (vials data): a try unlocks it about (100 - score)% of the time before Pay 2 Win reroll luck
const VDS = '1 10 20 30 40 40 60 50 60 65 70 75 83 84 87 91 87 90 93 89 99 75 75 80 80 85 86 87 95 88 90 91 93 95 96 97 97 98 98'.split(' ').map(Number);
const vOdds = (i) => 100 - (VDS[i] ?? 99);
const VFIRST = ['Venison Malt', 'Turtle Tisane', 'Willow Sippy'];

// ---- sigils
const TIER = ['Locked', 'Unlocked', 'Boosted', 'Ionized', 'Ethereal', 'Eclectic'];
const SIG_ICON = ['ClassIcons6', 'ClassIcons18', 'ClassIcons30', 'ClassIcons1', 'EquipmentSword1', 'FoodPotMana1', 'DeliveryBox', 'CardsA14', 'XP', 'TalentPoint6', 'Refinery1', 'aUpgradesY1', 'ClassIcons46', 'EquipmentShoes1', 'FoodG1', 'TalentBook1', 'Timecandy1', 'EquipmentSword2', 'ClassIcons51', 'ClassIcons53', 'PureWater', 'ClassIcons54', 'ClassIcons55', 'ClassIcons58'];
const sigilRows = (x) => {
  const raw = x.list(x.s.CauldronP2W?.[4]), lore = x.num(x.s.Spelunk?.[0]?.[6]) > 0, j = jobs(x);
  return (raw.length ? x.list(x.C.sigils).slice(0, SIGIL.length) : []).map((g, i) => {
    const st = x.num(raw[2 * i + 1], -1), cur = x.num(raw[2 * i]);
    const gate = [st < 1, String(x.s.Ninja?.[102]?.[9] || '').includes('E'), lore, lore && x.num(x.s.Research?.[0]?.[128]) >= 1][Math.max(0, st)] || st < 1;
    const cost = st < 4 ? SIGIL[i][st + 1] : 0;
    return { i, name: g.name, eff: g.eff, st, cur, cost: gate ? cost : 0, gate, val: st >= 0 ? SIGIL[i][5 + Math.min(4, st)] : 0, nextVal: st < 4 ? SIGIL[i][6 + st] : null, on: j.map((v, c) => (v >= 100 && Math.floor(v - 100) === i ? c : -1)).filter((c) => c >= 0) };
  });
};
const SIG_GATE = ['', 'Ionized Sigils in the Jade Emporium (World 6 Sneaking)', 'the 7th Spelunking lore boss', 'a Research grid bonus and the 7th Spelunking lore boss'];
const sigWant = (x) => {
  const lab = (m) => m.label.replace(/ \(.*$/, ''), a = new Set(missing(x, 'sigils').map(lab)), b = new Set(nextUp(x, 'sigils').map(lab));
  const rk = (r) => (a.has(r.name) ? 0 : r.name === 'Pea Pod' ? 1 : b.has(r.name) ? 2 : 3);
  return sigilRows(x).filter((r) => r.cost > 0 && rk(r) < 3).sort((p, q) => rk(p) - rk(q) || (p.cost - p.cur) - (q.cost - q.cur));
};

// ---- arcade
const ARC_ICON = 'EquipmentSword1 EquipmentShirts1 EquipmentBows1 ClassIcons42 ClassIcons45 aUpgradesY11 Timecandy1 aUpgradesY7 aUpgradesP9 ClassIcons47 Cash Cash XP PetEgg ClassIcons48 ClassIcons50 TalentPoint1 EquipmentSword1 XPskill ClassIcons6 ClassIcons18 ClassIcons30 ClassIcons1 Critter1 Soul1 Refinery1 CopperBar aUpgradesY1 ClassIcons51 ClassIcons53 ClassIcons52 ClassIcons56 ClassIcons54 ClassIcons54 ClassIcons59 ClassIcons58 ClassIcons57 ClassIcons55 CaveGoldPiece Gold ClassIcons14 Fish13 CaveGoldPiece ClassIcons46 ClassIcons49 FoodHealth1 aUpgradesO31 ClassIcons29 ClassIcons29 ClassIcons52 ClassIcons40 ObolEmp ClassIcons58 ClassIcons59 aUpgradesP16 ClassIcons60 ClassIcons60 Coral1 ClassIcons56 Trophy1 XP ObolKruk ClassIcons61 ClassIcons61 ClassIcons57 ClassIcons57 ClassIcons54 Fish9 PureWater ClassIcons51 ClassIcons16 Marble Fish3 Coral5'.split(' ');
const ARC_FIRST = [39, 54, 51, 73, 59, 55, 56, 61];
const arcCost = (i, lv) => { const st = (p) => 20 + 10 * lv + Math.pow(lv, p); return Math.round(i === 39 ? 5 + 3 * lv : i === 51 || i === 54 ? 10 + 5 * lv + Math.pow(lv, 1.43) : i >= 70 ? st(1.92) : i >= 62 ? st(1.69) : i >= 55 && i !== 60 && i !== 61 ? st(1.83) : 5 + 3 * lv + Math.pow(lv, 1.3)); };
const arcRows = (x) => {
  const sale = x.list(x.s.servervars?.ArcadeBonuses).map((v) => x.num(v, -1));
  return (x.list(x.s.ArcadeUpg).length ? x.list(x.C.arcade) : []).map((n, i) => {
    const lv = x.num(x.s.ArcadeUpg?.[i]), [a, b, f] = ARC[i] || [0, 0, 0], v = (f === 1 ? (a * lv) / (lv + b) : f === 2 ? a + Math.floor(lv / b) : a * lv) * (lv >= 102 ? 6 : lv === 101 ? 2 : 1);
    const t = String(n);
    return { i, lv, real: !/who.knows/i.test(t), text: t.replace('{', x.fmt(r2(v))).replace('}', String(r2(1 + v / 100))), name: t.replace(/^(\+?\{%?|\}x)\s*/, ''), cost: lv < 100 ? arcCost(i, lv) : 0, sale: sale.length ? sale.includes(i) : null };
  });
};

// ---- post office
const PO_ICON = [...'EquipmentSword1 FoodHealth1 FoodPotMana1 XP ClassIcons42 ClassIcons43 ClassIcons44 FoodG1 ClassIcons45 ClassIcons46 ClassIcons47 aUpgradesY1 EquipmentBows1 aUpgradesY11 Timecandy1 ClassIcons53 ClassIcons48 ClassIcons49 ClassIcons50 ClassIcons51 DeliveryBox ClassIcons54 ClassIcons55 ClassIcons56'.split(' ')];
const PO_FIRST = [11, 2, 13, 7, 12, 23, 21, 22, 17, 14];
const poTotal = (x) => x.num(x.s.CYDeliveryBoxComplete) + x.num(x.s.CYDeliveryBoxStreak) + x.num(x.s.CYDeliveryBoxMisc) + x.num(x.o[347]);
const poChar = (x, c) => {
  const b = x.list(x.s[`POu_${c.i}`]).slice(0, PO.length).map((v) => x.num(v));
  const todo = PO.map((p, i) => ({ i, name: x.C.postOffice?.[i] || `Box ${i + 1}`, lv: x.num(b[i]), max: p[0] })).filter((p) => p.lv < p.max);
  const rank = (p) => (p.i === 20 ? 99 : (PO_FIRST.indexOf(p.i) + 1) || 50);
  return { c, b, free: b.length ? Math.max(0, Math.round(poTotal(x) - x.sum(b))) : 0, todo: todo.sort((p, q) => rank(p) - rank(q)), read: b.length > 0 };
};
// box points a character could still use
export const poFree = (x, c) => { const p = poChar(x, c); return p.todo.length ? p.free : 0; };

// orders as saved; fresh = every saved order was filled and the daily refresh has passed since, so new orders wait
const poOrders = (x) => {
  const ord = x.list(x.s.PostOfficeInfo0).map((o, i) => ({ raw: String(Array.isArray(o) ? o[0] ?? '' : ''), need: Array.isArray(o) ? x.num(o[1]) : 0, done: Array.isArray(o) && x.num(o[2]) === 1, streak: x.num(x.s.PostOfficeInfo1?.[i]?.[1]), sh: x.num(x.s.PostOfficeInfo1?.[i]?.[2]), n: `Order ${i + 1}` })).filter((o) => o.raw && o.need > 0);
  const todo = ord.filter((o) => !o.done);
  return { ord, todo, fresh: !!x.resetPassed && ord.length > 0 && !todo.length };
};

// ---- weekly battle
const WEEK = 604800;
export const weekOf = (x, add = 0) => {
  const gt = x.num(x.s.TimeAway?.GlobalTime);
  if (!gt) return null;
  const seed = Math.round(Math.floor(gt / WEEK)) + add, R = Math.floor(rand(seed) * 1e3), at = (k, n) => Math.max(0, Math.min(n - 1, Math.floor(rand(Math.round(R + k)) * n)));
  const boss = Math.max(0, Math.min(WB.length - 1, Math.floor((R / 1e3) * WB.length)));
  const tasks = Array.from({ length: 15 }, (_, i) => WB[boss][1][Math.max(0, Math.min(2, Math.floor(3 * rand(Math.round(R + 3 * i)))))]);
  const [n0, n1] = [WS[0].length, WS[1].length];
  const a = at(36, n0); let b = at(72, n0), l = 0;
  while (a === b && l < 100) { l++; b = Math.max(0, Math.min(n0 - 1, Math.floor(rand(R + l) * n0))); }
  const c = at(10, n1); let d = at(20, n1), k = 0;
  while (c === d && k < 710) { k += 71; d = Math.max(0, Math.min(n1 - 1, Math.floor(rand(R + k) * n1))); }
  let cs = k; const acc = [], turns = [];
  for (let t = 0; t < 15; t++) {
    const tri = [];
    for (let z = 0; z < 3; z++) {
      const draw = () => { cs += 1e3; return Math.max(0, Math.min(WA.length - 1, Math.floor(rand(R + cs) * WA.length))); };
      let v = draw(), q = 0; while (acc.includes(v) && q < 100) { v = draw(); q++; }
      tri.push(v); acc.unshift(v); if (acc.length > 9) acc.pop();
    }
    turns.push(tri);
  }
  return { boss, name: WB[boss][0], hp: WB[boss][2], mul: WB[boss][3], tasks, turns, shop: [WS[0][a], WS[0][b], WS[1][c], WS[1][d]], at: starts(seed * WEEK * 1000) };
};
const ACT = ['Strike', 'Next attack hits harder', 'All later attacks hit harder', 'Tea break, account class EXP', 'Burn, repeats on every attack', 'All damage up', 'Cursed ring, hits on every buff', 'Dual wield, next cannot attack', 'Hotdogs, account damage', 'Wild swing, next two cannot attack', 'Fog, next cannot buff', 'Trip, boss drops to 30% HP', 'Next buff counts double', 'Portal, next damage doubled', 'Pick up a trophy', 'Hit per attack cast, rewinds at 3', 'Boost per buff cast, rewinds at 3', 'Rewind to the first after 2 misc', 'Joke, last character acts again', 'Strike, twice under half HP', 'Punch, full rewind after 9 attacks', 'Black hole, full rewind after 9 buffs'];
const KIND = ['Attack', 'Buff', 'Misc'];
const TASK_LV = { 0: 1, 1: 4, 2: 3, 3: 9, 4: 5, 5: 6, 6: 7, 7: 10, 8: 12, 9: 14, 24: 8, 18: 0 }, TASK_MAP = { 17: 53, 19: 1, 20: 116, 21: 205, 23: 158 };
const taskQty = (x, i, t) => (t in TASK_LV ? x.num(x.s[`Lv0_${i}`]?.[TASK_LV[t]]) : t in TASK_MAP ? Math.ceil(x.lavaLog(kills(x, i, TASK_MAP[t]))) : null);
const weekPows = (x, w) => { const p = x.chars.slice(0, 15).map((c, t) => { const q = taskQty(x, c.i, w.tasks[t]); return q == null ? null : Math.max(0, q / Math.max(1, q + WT[w.tasks[t]][1])); }); return p.length && p.every((v) => v != null) ? p : null; };
const cloud = (x) => (x.num(x.s.WeeklyBoss?.d_1) === -1 ? 1 : 0) + (x.num(x.s.WeeklyBoss?.d_11) === -1 ? 1 : 0);
// Plays the fight click by click like the game. After each click it keeps the states that are ahead and also those that
// are set up for one huge hit, because the best routes often do nothing but prepare until the last character.
// a set of fingerprints in one flat array; a Map of such large numbers hashes them badly
const bag = (size) => {
  const t = new Float64Array(size), at = (v) => { let i = (v ^ (v / 4194304)) & (size - 1); while (t[i] !== 0 && t[i] !== v) i = (i + 1) & (size - 1); return i; };
  return { has: (v) => t[at(v)] === v, add: (v) => { const i = at(v); if (t[i] === v) return false; t[i] = v; return true; }, clear: () => t.fill(0) };
};
// the running effects of a fight, one slot per letter of the game's own table
const SLOT = 'abcdefghijklmnopq';
export const solve = (x, w, pows, goal, { keep = 2400, route = null } = {}) => {
  const n = (v) => Number(v) || 0, N = pows.length, hp = (s) => w.hp * Math.pow(w.mul, s.skull), cb = cloud(x);
  const locked = (k, a) => (WA[a][3] === 0 && k[5] >= 1) || (WA[a][3] === 1 && k[7] >= 1);
  const qty = (k, a, p) => { const b = Math.pow(p, WA[a][0]) * WA[a][1], t = WA[a][3]; return Math.floor(t === 0 ? (1 + (k[0] + k[1]) / 100) * (1 + k[4] / 100) * Math.pow(2, k[9]) * b : t === 1 ? Math.pow(2, Math.min(1, k[8])) * b : b); };
  const click = (s, op) => {
    const k = s.w, a = w.turns[s.turn][op], t = WA[a][3], p = pows[s.turn] ?? 0, deal = (d) => { s.dealt += d; k[9] = 0; };
    k[5] = Math.max(0, k[5] - 1); k[7] = Math.max(0, k[7] - 1);
    if (t === 0) {
      if (a === 11 && s.skull < 5) s.dealt = 0.7 * hp(s);
      let d = qty(k, a, p); if (a === 15) d *= k[11]; if (a === 19 && s.dealt >= 0.5 * hp(s)) d *= 2;
      deal(d); if (k[3] >= 1) deal(k[3]);
      if (a === 4) k[3] = k[3] + d; if (a === 6) k[10] = k[10] + d; k[0] = 0;
    } else if (t === 1 && k[10] >= 1) deal(k[10]);
    const key = WA[a][2];
    if (a !== 4 && a !== 6) {
      if (a === 7) k[5] = k[5] + 1; else if (a === 9) k[5] = k[5] + 2; else if (a === 10) k[7] = k[7] + 1; else if (a === 12) k[8] = 1;
      else if (a === 16) k[4] = k[4] + qty(k, a, p) * k[12]; else if (key && key !== 'none') k[SLOT.indexOf(key)] += qty(k, a, p);
    }
    if (a === 14) s.trophies++;
    let rw = '';
    if (a === 15 && k[11] >= 3) { s.turn -= 2; k[11] = 0; rw = 'back one'; } else if (a === 16 && k[12] >= 3) { s.turn -= 2; k[12] = 0; rw = 'back one'; }
    else if (a === 17 && k[13] >= 2) { s.turn = -1; k[13] = -100; rw = 'to the first'; } else if (a === 20 && k[15] >= 9) { s.turn = -1; k[15] = -100; rw = 'to the first'; } else if (a === 21 && k[16] >= 9) { s.turn = -1; k[16] = -100; rw = 'to the first'; }
    else if (s.turn === N - 1 && k[14] > 0.5) { s.turn -= 1; k[14] = k[14] - 1; rw = 'acts again'; }
    if (s.turn >= 0 && !rw) { if (t === 0) { k[11] = k[11] + 1; k[15] = k[15] + 1; } else if (t === 1) { k[12] = k[12] + 1; k[16] = k[16] + 1; if (a !== 12) k[8] = 0; } else k[13] = k[13] + 1; }
    s.turn = Math.max(0, s.turn + 1);
    for (let z = 0; z < 5; z++) { if (s.dealt < hp(s) || s.skull >= 5) break; s.dealt -= hp(s); s.skull++; s.trophies += Math.floor(6 + (s.skull + 1) / 3 + cb); if (s.skull === 5) s.dealt = hp(s); }
    return { a, op, rw, skull: s.skull };
  };
  const prog = (s) => s.skull + (s.skull < 5 ? s.dealt / hp(s) : 1), buff = (s) => Math.min(150, s.w[2]) + 2 * Math.min(150, s.w[6]);
  const score = goal === 'trophies' ? (s) => s.trophies * 1e4 + prog(s) * 100 + buff(s) / 100 : (s) => prog(s) * 1e6 + buff(s) + 5 * s.trophies;
  // a state's fingerprint: 53 bits over its exact numbers, much cheaper than writing them out as text
  const nums = new Float64Array(21), bits = new Uint32Array(nums.buffer);
  const key = (s) => {
    nums[0] = s.turn; nums[1] = s.dealt; nums[2] = s.skull; nums[3] = s.trophies; for (let i = 0; i < 17; i++) nums[i + 4] = s.w[i];
    let a = 0x811c9dc5, b = 0x9e3779b9;
    for (let i = 0; i < 42; i++) { a = Math.imul(a ^ bits[i], 0x01000193); a ^= a >>> 15; b = Math.imul(b ^ bits[i], 0x85ebca6b); b ^= b >>> 13; }
    return (a >>> 0) * 2097152 + (b >>> 11);
  };
  const ready = (s) => { const k = s.w, m = (1 + (k[0] + k[1]) / 100) * (1 + k[4] / 100) * Math.pow(2, k[9] + 0.6 * Math.min(1, k[8]) - k[5]); return s.skull * 4 + Math.log(1 + s.dealt / w.hp) + 3 * Math.log(m) + Math.log(1 + (k[3] + k[10]) / w.hp) + 0.4 * k[14] + (goal === 'trophies' ? 0.25 * s.trophies : 0); };
  if (route) { const s = { turn: 0, dealt: 0, skull: 0, trophies: 0, w: Array(17).fill(0) }; for (const op of route) { while (s.turn < N && w.turns[s.turn].every((q) => locked(s.w, q))) s.turn++; if (s.turn >= N) break; const a = w.turns[s.turn][op]; if (locked(s.w, a)) return null; click(s, op); } return { skull: s.skull, trophies: s.trophies, dealt: s.dealt }; }
  let front = [{ turn: 0, dealt: 0, skull: 0, trophies: 0, w: Array(17).fill(0), trail: null }], best = null; const seen = bag(1 << 19), fresh = bag(1 << 15);
  for (let lvl = 0; front.length && lvl < 60; lvl++) {
    let l = []; fresh.clear();
    for (const st of front) for (let op = 0; op < 3; op++) {
      const a = w.turns[st.turn][op]; if (a === undefined || locked(st.w, a)) continue;
      const s = { turn: st.turn, dealt: st.dealt, skull: st.skull, trophies: st.trophies, w: st.w.slice(), trail: null, id: 0 }, r = click(s, op); s.trail = { r: { ...r, turn: st.turn }, prev: st.trail };
      while (s.turn < N && w.turns[s.turn].every((q) => locked(s.w, q))) s.turn++;
      if (s.turn >= N) { if (!best || score(s) > score(best)) best = s; } else { const id = s.id = key(s); if (!seen.has(id) && fresh.add(id)) l.push(s); }
    }
    if (l.length > keep) { const top = (f, m) => l.map((s) => [f(s), s]).sort((p, q) => q[0] - p[0]).slice(0, m).map((v) => v[1]); l = [...new Set([...top(score, keep >> 2), ...top(ready, keep - (keep >> 2))])]; }
    front = l;
    for (const s of front) seen.add(s.id);
  }
  if (!best) return null;
  const steps = []; for (let l = best.trail; l; l = l.prev) steps.unshift(l.r);
  return { skull: best.skull, trophies: best.trophies, exp: Math.min(150, best.w[2]), steps };
};

// the same week, levels and buffs always give the same route
const PLANS = new Map();
const planned = (x, w, p, goal) => { const k = [w.at, goal, cloud(x), ...p].join('|'); if (!PLANS.has(k)) { if (PLANS.size > 12) PLANS.clear(); PLANS.set(k, solve(x, w, p, goal)); } return PLANS.get(k); };

// ---- killroy
const KCLASS = ['Beginner', 'Warrior', 'Archer', 'Mage'], KICON = ['ClassIcons1', 'ClassIcons6', 'ClassIcons18', 'ClassIcons30'];
const krWeek = (x, add = 0) => {
  const T = x.s.TimeAway, sw = x.s.servervars?.KillroySwap, gt = x.num(T?.GlobalTime);
  if (!gt || sw == null || T?.ShopRestock == null) return null;
  const base = Math.floor((gt + Math.round(x.num(T.ShopRestock) + 86400 * x.num(x.o[39]))) / WEEK), n = x.num(x.o[227]) === 1 ? 3 : 2, w5 = cleared(x, 200);
  return Array.from({ length: n }, (_, i) => {
    const r = rand(Math.round(base + add + 50 * i + x.num(sw))), q = Math.floor(1e3 * r), cls = Math.max(0, Math.min(3, Math.ceil(3 * r - Math.floor(i / 2))));
    const l = q < 300 || i === 0 ? KR[68 + i] : q < 400 && w5 ? KR[72] : q < 500 && x.num(x.s.Summon?.[3]?.[2]) >= 4 ? KR[99] : KR[69 + i];
    const map = l[q % l.length], mob = x.w.outgoing('map:' + map, 'spawn')[0]?.[2] || null;
    return { i, cls, map, mob, kills: mob ? x.num(x.s.KRbest?.[mob.split(':')[1]]) : 0 };
  });
};
const krDone = (x) => { const v = x.num(x.o[113]); return v > 0 ? String(v).length : 0; };
const KSHOP = { 10: 227, 11: 228, 13: 229, 14: 230, 15: 467, 16: 468, 17: 469, 18: 470 };
const KSI = ['Timecandy1', 'Pearl4', 'Pearl5', 'CardsA14', 'LootDice', 'Gold', 'TalentBook1', 'Refinery1', 'PetEgg', 'Ladle', 'Quest69', 'ClassIcons54', 'ClassIcons56', 'ClassIcons57', 'ClassIcons58', 'Trophy1', 'ClassIcons40', 'ClassIcons61', 'Coral1', 'Quest69'];
const KSN = ['Time candy', 'Black pearl', 'White pearl', 'Crystal mob', 'Loot dice', 'Arcade balls', '2 checkouts', 'Refinery cycle', '2 mob eggs', '3 ladles', '3rd fight (1%)', 'Artifact find', 'Gold nugget', 'Crop evolution', 'Jade gain', 'Gallery grade', 'Masterclass drops', 'W7 skill EXP', 'Daily coral', 'Mystery bonus'];
const KUP = [['Timer', 106, 0, 'Timecandy1'], ['Talent drops', 107, 2, 'TalentPoint1'], ['Bonus skulls', 108, 16, 'Quest69'], ['Respawn', 109, 36, 'XP'], ['Dungeon credits', 110, 64, 'DungCredits1'], ['Pearls', 111, 100, 'Pearl4']];

// ---- obols
const SHAPE = { C: 'Circle', S: 'Square', H: 'Hexagon', P: 'Sparkle' };
const oTier = (r) => (/Bronze/.test(r) ? 0 : /Silver/.test(r) ? 1 : /Gold/.test(r) ? 2 : /Platinum/.test(r) ? 3 : /Pink/.test(r) ? 4 : 5);
const TN = ['Bronze', 'Silver', 'Gold', 'Platinum', 'Dementia', 'Special'];
const filled = (r) => typeof r === 'string' && /^Obol/.test(r);
const obChar = (x, i) => { const l = x.list(x.s[`ObolEqO0_${i}`]); return l.length ? l.slice(0, 21).map((r, k) => ({ r, k, shape: OBC[k][0], open: x.num(x.s[`Lv0_${i}`]?.[0]) >= OBC[k][1] })) : []; };
const obFam = (x) => { const tot = x.sum(x.chars.map((c) => c.lv(0))), l = x.list(x.s.ObolEqO1); return l.length ? l.slice(0, 24).map((r, k) => ({ r, k, shape: OBF[k][0], open: tot >= OBF[k][1], req: OBF[k][1] })) : []; };
const obBag = (x) => x.list(x.s.ObolInvOr).flatMap((p) => x.list(p)).filter(filled);
const CHASE = [['ObolEmp', 'Emperor boss, World 6'], ['ObolKruk', 'Kattlekruk boss, World 5'], ['ObolTroll', 'Massive Troll boss, World 4'], ['ObolPinkLuck', 'Merge Platinum Yahtzee Sixes'], ['ObolLava', 'Domeo Magmus mini boss'], ['ObolPlatinumLuck', 'Merge Golden Triple Sixes'], ['ObolKnight', 'Glacial Guild random event'], ['ObolGoldLuck', 'Merge Silver Double Sixes'], ['ObolSilverPop', 'Merge Bronze Pop']];

// ---- islands
const ISL = [['Trash', '_', 'Trash2', 'Daily garbage to trade for stamps, bribes and bottles'], ['Rando', 'a', 'BabaYagaETC', 'One guaranteed random event every week'], ['Crystal', 'b', 'CardsA14', 'Giant crystal mobs that drop time candy'], ['Seasalt', 'c', 'Fish9', 'Large fish for World 6 gear'], ['Shimmer', 'd', 'TalentPoint6', 'Weekly trial that pays shimmer upgrades'], ['Fractal', 'e', 'Timecandy1', 'Nothing hours unlock account bonuses']];
const TRIALS = ['Total stats', 'STR', 'AGI', 'WIS', 'LUK', 'DPS digits on a beginner', 'DPS digits on a warrior', 'DPS digits on an archer', 'DPS digits on a mage', 'Accuracy', 'Defence', 'Movement speed', 'Critical chance', 'Giant mobs spawned this week', 'Max HP', 'Max MP', 'Hits on the DPS dummy', 'Mining efficiency digits', 'Choppin efficiency digits', 'Fishing efficiency digits', 'Catching efficiency digits', 'Guild GP claimed this week'];
const SHIM = [['Base STR', 12, 'ClassIcons6'], ['Base AGI', 12, 'ClassIcons18'], ['Base WIS', 12, 'ClassIcons30'], ['Base LUK', 10, 'ClassIcons1'], ['Total damage %', 3, 'EquipmentSword1'], ['Class EXP %', 4, 'XP'], ['Skill efficiency %', 5, 'XPskill']];
const FRAC = [[24, 'Trophy chance', 'per hour of Nothing'], [200, 'Dungeon credits', '1.25x credits and flurbos'], [750, 'Kitchen costs', '-30%'], [2500, 'Artifact find', '1.20x'], [1e4, 'Gold nuggets', '+25%'], [2e4, 'Star talents', '+100 points'], [4e4, 'Ninja stealth', '+2% per level'], [6e4, 'World 7 bonus', 'unknown']];
// fishing spots from the gather data: map id -> fish, depth and minimum efficiency notes come from engine/gather.json via x.w.sources
const FISHMAPS = [54, 55, 119, 61, 72, 120, 315];
const fishRows = (x) => Array.from({ length: 14 }, (_, k) => {
  const raw = 'Fish' + (k + 1), src = x.w.sources(raw).filter((q) => q.how === 'gather' && /^map:/.test(q.id || ''));
  const sea = src.some((q) => /Seasalt/.test(q.note || '')), maps = sea ? [72] : [...new Set(src.map((q) => +q.id.slice(4)))];
  return { raw, k, maps, note: String(src[0]?.note || '').replace(/^Seasalt Island \(Expedition at Docks\), /, ''), n: have(x, raw) };
}).filter((f) => f.maps.length);

// ---- colosseum
const COLO = [[36, 'Dewdrop', 1, 'Froggy Fields, top right'], [68, 'Sandstone', 2, 'The Mimic Hole, top right'], [115, 'Coldsnap', 3, 'Snowfield Outskirts, bottom right'], [164, 'Astro', 6, 'TV Outpost, bottom right'], [215, 'Molten', 10, 'Niagrilled Falls, top'], [265, 'Whimsical', 30, 'Picnic Bridgeways, bottom']];
const WHIM = [[5e6, 'Bronze'], [2e7, 'Silver'], [4e7, 'Gold'], [1.6e8, 'Bronze + Gold'], [3.2e8, 'Silver'], [3.6e8, 'Gold']];

// ---- poppy
const MEGA = ['Tar Pit opens, first 3 upgrades', 'All Poppy bonuses 1.5x', '2 more reset spirals, +5 reset points', 'Poppy bonuses up again', '3 more Tar Pit upgrades, 3x tartar', 'Fishing Buddy past 5 gives fish and shiny', 'Poppy bonuses up again', 'Last 2 Tar Pit upgrades, 3x tartar', 'Poppy bonuses up again', 'Tasty Fishbait speeds shiny fishing', 'King Worm makes upgrades cheaper', 'Poppy bonuses up, repeats'];
const POPI = ['Fish1', 'FishingRod5', 'Fish9', 'Trophy1', 'Cash', 'Bug1', 'Timecandy1', 'ClassIcons45', 'XP', 'ClassIcons61', 'Fish8', 'Trophy2'], SPIRAL = ['Bluefin (blue)', 'Shiny speed (yellow)', 'Cheaper upgrades (green)', 'Other spirals (red)', 'Tartar (black)'];
const POPN = ['More bluefin per catch', 'Bluefin caught faster', 'Faster shiny fish', 'Raises an account bonus', 'Cheaper upgrades', 'More bluefin per catch', 'Resets all for spiral points', 'One more fisher in the pond', 'Faster shiny fish', 'More points on the next reset', 'More bluefin per catch', 'Resets all for a Megafish'];
const TARI = ['Fish2', 'Fish4', 'Fish9', 'Cash', 'Fish8', 'XP', 'PremiumGem', 'Fish10'], TARN = ['More bluefin per catch', 'Chance for extra shiny fish', 'More bluefin caught', 'Cheaper bluefin upgrades', 'Tartar fish caught faster', 'More points on the next reset', 'Shiny multipliers show up more', 'More bluefin per catch'];

const LOCK = (t) => ({ headline: 'Locked', sub: t, locked: true });
const OFF = (title, text) => ({ blocks: [{ type: 'tips', items: [{ title, text }] }] });

export default [
  {
    id: 'bubbles', name: 'Bubbles', world: 2, icon: 'aUpgradesP16', tagline: 'Permanent bonuses fed with materials', ladder: 'bubbles', books: ['bubbles'],
    how: [
      { title: 'Level the named targets first', icon: 'aUpgradesO16', text: 'Most bubbles have a limit and slow down. Level the class bubbles (Warriors Rule, Archer or Bust, Mage is Best) and Multorange, Premigreen and Severapurple: they multiply other bubbles of their cauldron.' },
      { title: 'Laaarrrryyyy pays twice', icon: 'aUpgradesY9', text: 'Laaarrrryyyy gives each upgrade a chance to count as two levels. Raise it before any long push in the other cauldrons.' },
      { title: 'New bubbles', icon: 'ClassIcons46', text: 'Characters brewing in a cauldron store brew. Spend it on New Bubble tries. Luck brew, the Pay 2 Win boost and the Bubble Breakthrough talent raise the odds. Odds fall with each unlock.' },
      { title: 'Free levels every day', icon: 'ClassIcons53', text: 'No Bubble Left Behind (Lab) lifts your lowest bubbles above level 1 each day. Kattlekruk in Divinity adds daily levels too. Do not pay for the lowest early bubbles by hand.' },
      { title: 'Particles for expensive levels', icon: 'ClassIcons49', text: 'With Boron in the Atom Collider, a level that costs 100M or more of the first ingredient can be bought with particles instead. Not for Bits, crops or essences.' },
      { title: 'Prisma', icon: 'aUpgradesP16', text: 'A prisma bubble gives a multiplied bonus. Fragments drop for the Arcane Cultist. Good picks: Laaarrrryyyy, Codfrey Rulz Ok, Multorange, Severapurple, Diamond Chef.' },
      { title: 'Big bubbles', icon: 'aUpgradesG22', text: 'Bubbles that must be equipped only work for the character that wears them. Check each character below and swap by job: damage, skilling or AFK.' },
    ],
    summary(x) {
      if (!open2(x)) return LOCK('Reach YumYum Grotto and start Alchemy');
      const r = bubbleRows(x), n = r.filter((b) => b.lv > 0).length, t = nowGoals(x).size;
      return { headline: `${n} of ${r.length} found`, sub: t ? `${pl(t, 'target')} left on this rung` : 'Rung complete, push the next one', cur: n, goal: r.length };
    },
    build(x) {
      if (!open2(x)) return OFF('Not started', 'Finish the Alchemy quest in YumYum Grotto, then put characters in a brewing cauldron.');
      const rows = bubbleRows(x), g = goals(x), now = nowGoals(x), tg = rows.filter((b) => b.lv > 0 && g.has(b.name) && b.name !== 'Essence Boost').sort((a, b) => now.has(b.name) - now.has(a.name) || g.get(a.name) / a.lv - g.get(b.name) / b.lv);
      const D = HUES.map((h, c) => bubDisc(x, c)), farm = [], seen = new Map(), vr = vialRows(x);
      for (const b of tg) {
        if (special(x, b.raw)) continue;
        const need = bubCostTo(b, g.get(b.name), D[b.c]), o = seen.get(b.raw);
        if (o) { o.need += need; o.label += `, ${b.name} to ${g.get(b.name)}`; continue; }
        const v = vr.find((q) => q.raw === b.raw && q.lv > 0 && q.lv < 13 && !NO_MAX.includes(q.raw));
        const c1 = bubCost(b, b.lv, D[b.c]), it = { raw: b.raw, need, label: `${b.name} ${b.lv} to ${g.get(b.name)}`, note: `About ${x.fmt(need)} in total, next level about ${x.fmt(c1)}.${c1 >= 1e8 ? ' Levels over 100M can be paid with Atom Collider particles.' : ''}${v ? ` Also feeds the ${v.name} vial (level ${v.lv}), which needs 1B to max.` : ''}`, n: have(x, b.raw) };
        seen.set(b.raw, it); farm.push(it);
      }
      const bb = x.chars.map((c) => ({ c, lv: x.num(x.s[`SL_${c.i}`]?.[492]) })).sort((a, b) => b.lv - a.lv)[0], bbLv = bb?.lv || 0;
      const newB = HUES.map((h, c) => { const k = bubblesOpen(x, c), total = rows.filter((b) => b.c === c).length, st = x.num(x.s.CauldronInfo?.[5]?.[c]), ch = newChance(x, c, k), m = rows.find((b) => b.c === c && b.i === k); return { h, c, k, m, total, tries: Math.floor(st / brewPerTry(k)), need: ch > 0 ? Math.ceil(1 / ch) : 0, e: expNew(x, c, st, k), eb: expNew(x, c, st, k, 1 + Math.max(0, bbLv) / 100) }; }).filter((c) => c.k < c.total && c.need > 0);
      const prisma = rows.filter((b) => isPrisma(x, b)), spec = tg.filter((b) => special(x, b.raw)), picks = ['Laaarrrryyyy', 'Codfrey Rulz Ok', 'Multorange', 'Severapurple', 'Diamond Chef'].map((n) => rows.find((b) => b.name === n)).filter(Boolean);
      const big = x.chars.map((c) => {
        const l = x.list(x.s.CauldronBubbles?.[c.i]).filter((v) => typeof v === 'string').map((v) => rows.find((b) => b.c === ['_', 'a', 'b', 'c'].indexOf(v[0]) && b.i === +v.slice(1))).filter(Boolean);
        return l.length ? { i: c.i, id: l[0].id, text: l.map((b) => b.name).join(', '), note: `Levels ${l.map((b) => x.fmt(b.lv)).join(', ')}` } : null;
      });
      return { blocks: [
        { type: 'stats', items: [
          { label: 'Total bubble levels', value: x.sum(rows.map((b) => b.lv)), icon: 'ClassIcons46' },
          { label: 'Bubbles found', value: `${rows.filter((b) => b.lv > 0).length} / ${rows.length}`, icon: 'aUpgradesO0' },
          { label: 'Prisma Fragments', value: x.num(x.o[383]), sub: `${pl(prisma.length, 'prisma bubble')} so far`, tone: x.num(x.o[383]) > 0 ? 'gold' : undefined, icon: 'aUpgradesP16' },
          { label: 'Particle upgrades left', value: x.num(x.o[135]), sub: 'today, Atom Collider', icon: 'ClassIcons49' },
        ] },
        { type: 'bars', title: 'Level these next', note: now.size ? 'Targets of your current rung first, then the next one.' : 'Current rung done. These belong to the next one.', items: tg.slice(0, 14).map((b) => ({ id: b.id, icon: b.icon, label: b.name, cur: b.lv, goal: g.get(b.name), state: now.has(b.name) ? 'next' : 'open', note: (() => { const m = mat(x, b.raw), nd = special(x, b.raw) ? 0 : bubCostTo(b, g.get(b.name), D[b.c]); return `${HUES[b.c]} cauldron. ${m.name}: ${x.fmt(m.n)} held${nd ? `, about ${x.fmt(nd)} to reach ${g.get(b.name)}${m.n >= nd ? ', enough now' : ''}` : ''}`; })() })) },
        { type: 'farm', title: 'Materials those bubbles eat', note: 'Need is the material to reach the target, an upper estimate from your discounts. Short ones first.', items: farm.sort((a, b) => a.n / Math.max(1, a.need) - b.n / Math.max(1, b.need)).slice(0, 8).map(({ n, ...it }) => it) },
        { type: 'tiles', title: 'Targets fed by other systems', note: 'Top: bubble level. Bottom: material held.', size: 'l', items: spec.slice(0, 10).map((b) => { const m = mat(x, b.raw); return { id: b.id, icon: m.icon, name: `${b.name}: ${m.name}`, top: x.fmt(b.lv), bottom: x.fmt(m.n), cur: b.lv, goal: g.get(b.name), state: now.has(b.name) ? 'next' : 'open', note: m.where }; }) },
        { type: 'bars', title: 'New bubble tries', note: `Tries you can pay now against the average tries per unlock. Spend brew in the cauldron's New Bubble button.${bb?.lv > 0 ? ` With ${bb.c.name} brewing there (Bubble Breakthrough ${bb.lv}) the odds are ${r2(1 + bb.lv / 100)}x.` : ''}`, items: newB.map((c) => ({ id: c.m?.id, icon: `aUpgrades${L4[c.c]}${c.k}`, label: `${c.h}: ${c.k} of ${c.total}`, cur: c.tries, goal: c.need, state: c.e >= 1 ? 'ready' : 'open', note: `Next is ${c.m?.name || 'unknown'}. Stored brew pays for about ${r2(c.e)} new bubbles${bb?.lv > 0 ? `, ${r2(c.eb)} with ${bb.c.name} brewing here` : ''}.${c.e < 1 ? ' Keep a brewer here and raise Luck' : ''}` })) },
        { type: 'tiles', title: 'Prisma picks', note: x.num(x.o[383]) > 0 ? 'You hold fragments. The bubble panel shows the price.' : 'Where the next fragments should go.', size: 'l', items: picks.map((b) => ({ id: b.id, icon: b.icon, name: b.name, top: x.fmt(b.lv), bottom: isPrisma(x, b) ? 'Prisma' : '', state: isPrisma(x, b) ? 'done' : !b.lv ? 'locked' : x.num(x.o[383]) > 0 ? 'ready' : 'next', note: isPrisma(x, b) ? 'Already prisma' : b.lv ? 'Not prisma yet' : 'Find this bubble first' })) },
        { type: 'chars', title: 'Big bubbles worn', items: big },
        ...HUES.map((h, c) => ({ type: 'tiles', title: `${h} cauldron`, note: c ? '' : 'Top: level. Bottom: share of the bonus limit. Click for the recipe.', size: 'm', items: rows.filter((b) => b.c === c).map((b) => bubbleTile(x, b, g, now, D[c])) })),
      ] };
    },
    sources: ['https://gameslikefinder.com/article/idleon-alchemy-guide/', 'https://www.digitaltq.com/wiki/idleon/kattlekruk-bubbles', 'https://github.com/Morta1/IdleonToolbox'],
  },
  {
    id: 'vials', name: 'Vials', world: 2, icon: 'Critter11', tagline: 'One item unlocks it, a billion maxes it', ladder: 'vials', books: ['vials'],
    how: [
      { title: 'Own one, roll it', icon: 'TalentBook1', text: 'A locked vial needs its item: drop the stack on the cauldron in YumYum Grotto. Late vials have about a 1% chance per try, so use every daily try.' },
      { title: 'Use all tries fast', icon: 'Timecandy1', text: 'Drop several different locked items one right after another. Each roll waits for its animation, so quick drops can go past the daily count.' },
      { title: 'Level costs', icon: 'CopperBar', text: 'Levels 8 to 13 cost 500K, 1M, 5M, 25M, 100M and 1B of the item, plus some liquid. Print the item, then deposit.' },
      { title: 'Max in order', icon: 'ClassIcons61', text: 'With Vial Mastery from the Rift each maxed vial adds 2% to every vial. Finish the ones closest to 1B first, and keep 10M so the greenstack stays.' },
      { title: 'Useful unlocks', icon: 'LavaC2', text: 'Venison Malt lowers stamp material cost. Turtle Tisane and Willow Sippy speed up sigils. Roll these before small stat vials.' },
    ],
    summary(x) {
      if (!open2(x)) return LOCK('Reach YumYum Grotto and start Alchemy');
      const r = vialRows(x), n = r.filter((v) => v.lv > 0).length, rd = r.filter((v) => !v.lv && v.n > 0).length;
      return { headline: `${n} of ${r.length} unlocked`, sub: `${r.filter((v) => v.lv >= 13).length} maxed, ${rd} can be rolled`, cur: n, goal: r.length };
    },
    build(x) {
      if (!open2(x)) return OFF('Not started', 'Alchemy starts in YumYum Grotto. The vial tab opens with the first cauldron.');
      const r = vialRows(x), locked = r.filter((v) => !v.lv), roll = locked.filter((v) => v.n > 0), none = locked.filter((v) => !v.n), left = tries(x);
      const rank = (v) => { const k = VFIRST.indexOf(v.name); return k >= 0 ? k : v.n >= GREEN ? 10 : 20; };
      const up = r.filter((v) => v.lv > 0 && v.lv < 13).map((v) => ({ ...v, need: VIAL_COST[v.lv], keep: NO_MAX.includes(v.raw) ? 0 : GREEN })), can = up.filter((v) => v.n >= v.need + v.keep);
      const push = up.filter((v) => v.n < v.need + v.keep && !NO_MAX.includes(v.raw)).sort((a, b) => b.n / (b.need + b.keep) - a.n / (a.need + a.keep));
      const tile = (v) => ({ id: v.id, name: `${v.name} (${v.item})`, top: v.lv >= 13 ? 'MAX' : v.lv || '', bottom: v.lv >= 13 ? '' : x.fmt(v.n), cur: v.lv && v.lv < 13 ? v.lv : undefined, goal: v.lv && v.lv < 13 ? 13 : undefined, state: v.lv >= 13 ? 'done' : !v.lv ? (v.n > 0 ? 'ready' : 'locked') : can.some((c) => c.i === v.i) ? 'ready' : 'open', note: `${v.lv ? `${say(v.desc, String(r2(vialVal(v))))}, before vial multipliers` : `Locked, base odds ${vOdds(v.i)}% a try. ${say(v.desc, '?')}`}.${v.lv > 0 && v.lv < 13 ? ` Next level costs ${x.fmt(VIAL_COST[v.lv])}.` : ''}` });
      return { blocks: [
        { type: 'stats', items: [
          { label: 'Tries left today', value: `${left} / ${triesMax(x)}`, tone: left > 0 && roll.length ? 'gold' : undefined, sub: left ? 'use them now' : 'back after the daily reset', icon: 'Timecandy1' },
          { label: 'Unlocked', value: `${r.length - locked.length} / ${r.length}`, icon: 'aUpgradesO0' },
          { label: 'Maxed', value: r.filter((v) => v.lv >= 13).length, sub: 'each adds 2% with Vial Mastery', icon: 'PremiumGem' },
          { label: 'Item held, still locked', value: roll.length, tone: roll.length ? 'warn' : 'good', sub: roll.length ? `about ${r2(triesMax(x) * x.sum(roll.map((v) => vOdds(v.i))) / roll.length / 100)} unlocks a day at base odds` : '', icon: 'Critter11' },
        ] },
        { type: 'tiles', title: 'Roll these, in this order', note: left > 0 ? 'Item in stock, vial locked. Drop them in the YumYum Grotto cauldron now.' : 'No tries left in this save. Use this order after the daily reset.', size: 'l', items: [...roll].sort((a, b) => rank(a) - rank(b) || b.n - a.n).map((v, i) => ({ ...tile(v), top: '#' + (i + 1), state: left > 0 ? 'ready' : 'next' })) },
        { type: 'tiles', title: 'Deposit now', note: 'You hold the next level and still keep a 10M greenstack.', size: 'l', items: can.map((v) => ({ ...tile(v), top: `${v.lv}>${v.lv + 1}`, state: 'ready' })) },
        { type: 'farm', title: 'Closest to the next level', note: 'Need includes 10M kept for the greenstack.', items: push.slice(0, 8).map((v) => ({ raw: v.raw, need: v.need + v.keep, label: `${v.name} ${v.lv} to ${v.lv + 1}` })) },
        { type: 'farm', title: 'Missing items: get one to start rolling', note: 'Locked vials whose item nobody holds.', items: none.map((v) => ({ raw: v.raw, need: 1, label: v.name, note: VWHERE[v.raw] || '' })).slice(0, 24) },
        { type: 'tiles', title: 'Shelf: unlocked', size: 'm', items: r.filter((v) => v.lv > 0).map(tile) },
        { type: 'tiles', title: 'Shelf: locked', note: 'Do it now means you hold the item.', size: 'm', items: locked.map(tile) },
      ] };
    },
    sources: ['https://gameslikefinder.com/article/idleon-alchemy-guide/', 'https://github.com/Morta1/IdleonToolbox'],
  },
  {
    id: 'cauldrons', name: 'Cauldrons and liquids', world: 2, icon: 'ClassIcons46', tagline: 'Brew boosts, Pay 2 Win, liquids', books: [],
    how: [
      { title: 'Four boosts each', icon: 'ClassIcons46', text: 'Each coloured cauldron trades stored brew for Speed, Luck, Cost and Extra, up to 170. Speed and Extra first, then Luck if you still miss bubbles, then Cost.' },
      { title: 'What they do', icon: 'aUpgradesG6', text: 'Speed adds 5% brew rate a level. Luck adds 5% of the base new bubble chance. Cost cuts bubble cost toward 90%. Extra gives 2% a level for a double level.' },
      { title: 'Pay 2 Win', icon: 'Cash', text: 'Coins buy brew speed, new bubble chance, boost cost, liquid regen and capacity, vial tries and rerolls. All of these have a limit, so finish them once and forget them.' },
      { title: 'Liquids', icon: 'PureWater', text: 'Water Drops, Liquid N2, Trench H2O and Toxic Hg open at Alchemy 1, 20, 35 and 80. A character placed in a liquid cauldron speeds it up.' },
      { title: 'Where brewers go', icon: 'ClassIcons53', text: 'Sigils, bubble cauldrons and liquids share one job per character. Only the first 10 characters charge sigils, so later ones should always brew.' },
    ],
    summary(x) {
      if (!open2(x)) return LOCK('Reach YumYum Grotto and start Alchemy');
      const l = x.list(x.s.CauldUpgLVs).slice(0, 16).map((v) => x.num(v)), n = l.filter((v) => v >= 170).length, b = jobs(x).filter((v) => v >= 0 && v < 4).length;
      return { headline: `${n} of 16 boosts at 170`, sub: b ? `${pl(b, 'character')} brewing` : 'Nobody is brewing', cur: x.sum(l), goal: 2720 };
    },
    build(x) {
      if (!open2(x)) return OFF('Not started', 'Alchemy starts in YumYum Grotto.');
      const lv = (k) => x.num(x.s.CauldUpgLVs?.[k]), B = ['Speed', 'Luck', 'Cost', 'Extra'], j = jobs(x), p = x.s.CauldronP2W;
      const eff = (b, v) => (b === 0 ? `+${5 * v}% brew speed` : b === 1 ? `${r2(1 + 0.05 * v)}x new bubble chance` : b === 2 ? `-${r2((90 * v) / (100 + v))}% bubble cost` : `${2 * v}% for a double level`);
      const where = (v) => (v < 0 ? ['Idle', 'Put on a sigil, a cauldron or a liquid'] : v >= 100 ? [`Sigil: ${x.C.sigils?.[Math.floor(v - 100)]?.name || 'unknown'}`, ''] : v >= 4 ? [`Liquid: ${LIQ[Math.floor(v) - 4] || 'unknown'}`, ''] : [`Brewing: ${HUES[Math.floor(v)]}`, '']);
      const p2w = [
        ...HUES.flatMap((h, c) => [['speed', 150], ['new bubble', 125], ['boost cost', 100]].map(([n, m], k) => ({ icon: `aUpgrades${L4[c]}0`, label: `${h} ${n}`, cur: x.num(p?.[0]?.[3 * c + k]), goal: m }))),
        ...LIQ.flatMap((n, i) => [['regen', 100], ['capacity', 80]].map(([t, m], k) => ({ icon: 'PureWater', label: `${n} ${t}`, cur: Math.max(0, x.num(p?.[1]?.[2 * i + k])), goal: m }))),
        { icon: 'Critter11', label: 'Vial tries', cur: x.num(p?.[2]?.[0]), goal: 15 }, { icon: 'Critter11', label: 'Vial rerolls', cur: x.num(p?.[2]?.[1]), goal: 45 },
      ], p2open = p2w.filter((b) => b.cur < b.goal);
      const decant = LIQ.map((n, i) => ({ n, cap: lv(18 + 4 * i), rate: lv(19 + 4 * i), w: x.num(x.s.CauldUpgXPs?.[18 + 4 * i]) }));
      const low = HUES.flatMap((h, c) => B.map((b, k) => ({ h, b, c, k, v: lv(4 * c + k) }))).filter((q) => q.v < 170).sort((a, b) => a.v - b.v);
      return { blocks: [
        { type: 'chars', title: 'Who does what in Alchemy', note: j.length && j.every((v) => v < 0 || v >= 100) ? 'Nobody brews right now, so no new brew is stored.' : '', items: x.chars.map((c, k) => { const [t, n] = where(j[k] ?? -1), idle = (j[k] ?? -1) < 0, waste = k >= 10 && (j[k] ?? -1) >= 100, put = low[0] ? `the ${low[0].h} cauldron (${low[0].b} boost ${low[0].v})` : 'a brewing cauldron'; return { i: c.i, text: t, note: idle ? `Put in ${put}${k < 10 ? ', or on a sigil' : ''}` : waste ? `Sigils only charge from the first 10 characters. Brew in ${put}` : n, state: idle || waste ? 'ready' : 'open' }; }) },
        { type: 'stats', title: 'Brew in stock', items: HUES.map((h, c) => ({ label: `${h} brew`, value: Math.floor(x.num(x.s.CauldronInfo?.[5]?.[c])), icon: `aUpgrades${L4[c]}0` })) },
        { type: 'grid', title: 'Brew boosts', note: 'One row per cauldron: Speed, Luck, Cost, Extra. Goal 170.', cols: 4, cells: HUES.flatMap((h, c) => B.map((b, k) => { const v = lv(4 * c + k); return { name: `${h} ${b}`, icon: `aUpgrades${L4[c]}${[6, 16, 14, 4][k]}`, text: `${b} ${v}`, cur: v, goal: 170, state: v >= 170 ? 'done' : v < 150 ? 'next' : 'open', note: eff(k, v) }; })) },
        p2open.length ? { type: 'bars', title: 'Pay 2 Win left to buy', note: 'Coins, in the Alchemy Pay 2 Win tab.', items: p2open.slice(0, 22) } : { type: 'tips', items: [{ title: 'Pay 2 Win is finished', text: `All ${p2w.length} coin upgrades are at their limit.`, tone: 'good' }] },
        { type: 'stats', title: 'Liquids in stock', items: LIQ.map((n, i) => ({ label: n, value: Math.floor(x.num(x.s.CauldronInfo?.[6]?.[i])), icon: 'PureWater' })) },
        { type: 'tiles', title: 'Decant boosts', note: 'Top: Cap level (+1 capacity each). Bottom: Rate level (+2% regen each). Shown in each liquid cauldron.', size: 'm', items: decant.map((d) => ({ icon: 'PureWater', name: d.n, top: d.cap, bottom: String(d.rate), state: d.cap + d.rate > 0 ? 'open' : 'next', note: d.cap + d.rate > 0 ? `Cap ${d.cap}, Rate ${d.rate}` : `Both read 0 in this save${d.w > 0 ? ' with progress stored' : ''}. Open this liquid cauldron in Alchemy and check its Cap and Rate upgrades` })) },
      ] };
    },
    sources: ['https://gameslikefinder.com/article/idleon-alchemy-guide/', 'https://github.com/Morta1/IdleonToolbox'],
  },
  {
    id: 'sigils', name: 'Sigils', world: 2, icon: 'ClassIcons53', tagline: 'Account bonuses charged by characters', ladder: 'sigils', books: ['sigils'],
    how: [
      { title: 'How it charges', icon: 'ClassIcons53', text: 'Each character placed on a sigil adds progress every hour, even away. Only the first 10 characters charge. Sigils of Olden Alchemy must be lit in the Lab mainframe.' },
      { title: 'Pea Pod early', icon: 'ClassIcons46', text: 'Pea Pod makes every sigil charge faster, so its next tier pays back on all later ones.' },
      { title: 'Finish, do not spread', icon: 'DeliveryBox', text: 'A tier only helps when complete. Stack characters on one or two targets and leave a sigil only when it is done.' },
      { title: 'Tiers', icon: 'PremiumGem', text: 'Unlocked, Boosted, Ionized (Jade Emporium), Ethereal (7th Spelunking lore boss), Eclectic (Research grid too). A locked tier cannot be levelled.' },
      { title: 'Speed sources', icon: 'StampC11', text: 'Pea Pod, Sigil Stamp, Willow Sippy and Turtle Tisane vials, Arcade Sigil EXP, Gem Shop Sigil Supercharge, Summoning wins, Sushi and a legend talent.' },
    ],
    summary(x) {
      const r = sigilRows(x); if (!r.length) return LOCK('Opens through the World 4 Lab');
      const w = sigWant(x)[0], t = x.sum(r.map((q) => q.st + 1));
      return { headline: w ? `Next: ${w.name}`.slice(0, 28) : `${t} tiers owned`, sub: w ? `${x.fmt(w.cur)} of ${x.fmt(w.cost)} to ${TIER[w.st + 2]}` : 'No ladder target open', cur: t, goal: r.length * 5 };
    },
    build(x) {
      const r = sigilRows(x); if (!r.length) return OFF('Locked', 'Light Sigils of Olden Alchemy in the World 4 Lab mainframe, then open the Sigils tab in Alchemy.');
      const want = sigWant(x), set = new Set(want.map((q) => q.name)), j = jobs(x), free = want.filter((q) => !q.on.length), tg = (free.length ? free : want).slice(0, 2), todo = tg[0];
      let mv = 0; const pick = () => tg[mv++ % Math.max(1, tg.length)];
      const chars = x.chars.map((c, k) => {
        const v = j[k] ?? -1, s = v >= 100 ? r[Math.floor(v - 100)] : null;
        if (c.i >= 10) return s ? { i: c.i, text: `${s.name}, adds nothing`, note: 'Only the first 10 characters charge. Move to brewing', state: 'ready' } : null;
        if (v >= 0 && !s) return { i: c.i, text: 'Brewing', note: todo ? `Could charge ${todo.name}` : '', state: 'open' };
        const near = s && s.cost && s.cur / s.cost >= 0.5, move = todo && (!s || (!near && !set.has(s.name))), to = move ? pick() : null;
        return { i: c.i, text: s ? `${s.name}, ${x.fmt(s.cur)}${s.cost ? ` of ${x.fmt(s.cost)}` : ''}` : 'Idle', state: move ? 'ready' : 'open', note: move ? `Move to ${to.name} (${x.fmt(to.cur)} of ${x.fmt(to.cost)})` : near ? 'Leave until done' : s && !s.gate ? `Next tier needs ${SIG_GATE[s.st]}` : 'On a target' };
      });
      return { blocks: [
        { type: 'bars', title: 'Charge these, in order', items: want.slice(0, 8).map((q, i) => ({ icon: SIG_ICON[q.i], label: `${q.name} to ${TIER[q.st + 2]}`, cur: q.cur, goal: q.cost, state: i < 2 ? 'next' : 'open', note: `${q.on.length ? `${q.on.length} on it` : 'Nobody on it'}. ${String(q.eff).replace('{', `${q.val} to ${q.nextVal}`)}` })) },
        { type: 'chars', title: 'Who charges what', note: 'Change it in the Alchemy Sigils tab.', items: chars },
        { type: 'tiles', title: 'All sigils', note: 'Top: tier of 5. Bottom: progress to the next tier.', size: 'l', items: r.map((q) => ({ icon: SIG_ICON[q.i], name: q.name, top: `${q.st + 1}/5`, bottom: q.cost ? `${Math.floor(Math.min(100, (100 * q.cur) / q.cost))}%` : '', cur: q.cost ? q.cur : undefined, goal: q.cost || undefined, state: q.st >= 4 ? 'done' : !q.gate ? 'locked' : set.has(q.name) ? 'next' : 'open', note: `${TIER[q.st + 1]}. ${String(q.eff).replace('{', String(q.val))}.${q.nextVal != null ? ` Next tier ${q.nextVal}${q.gate ? ` at ${x.fmt(q.cost)}` : `, needs ${SIG_GATE[q.st]}`}.` : ''}${q.on.length ? ` Charged by ${q.on.map((c) => x.chars[c]?.name || `character ${c + 1}`).join(', ')}.` : ''}` })) },
        { type: 'bars', title: 'Speed sources you can still raise', items: [
          { icon: 'Gold', label: 'Arcade Sigil EXP', cur: x.num(x.s.ArcadeUpg?.[43]), goal: 100, note: 'Gold ball shop, when on sale' },
          ...vialRows(x).filter((v) => ['Willow Sippy', 'Turtle Tisane'].includes(v.name)).map((v) => ({ id: v.id, label: `${v.name} vial`, cur: v.lv, goal: 13, note: v.lv ? 'Deposit more' : `Locked, ${x.fmt(v.n)} ${v.item} held` })),
          { icon: 'PremiumGem', label: 'Sigil Supercharge', cur: x.num(x.s.GemItemsPurchased?.[110]), goal: 10, note: 'Gem Shop' },
          { icon: SIG_ICON[12], label: 'Pea Pod tier', cur: x.num(r[12]?.st) + 1, goal: 5, note: 'Charge it' },
        ].filter((b) => b.cur < b.goal) },
      ] };
    },
    sources: ['https://github.com/Morta1/IdleonToolbox', 'https://gameslikefinder.com/article/idleon-alchemy-guide/'],
  },
  {
    id: 'arcade', name: 'Arcade', world: 2, icon: 'Gold', tagline: 'Gold balls buy permanent bonuses', books: ['tome:80', 'tome:25'],
    how: [
      { title: 'Claim before the limit', icon: 'Timecandy1', text: 'Balls build up while you are away and stop after about two days. Claim and play at the Arcade in YumYum Grotto. Ball Timer Stamp extends the claim time.' },
      { title: 'Where gold balls come from', icon: 'Gold', text: 'Balls that land in shop slots pay gold balls: more for bronze, silver, gold, purple and red. A jackpot pays about 2,000 gems and 3,000 gold balls.' },
      { title: 'The shop rotates', icon: 'Cash', text: 'Nine bonuses are on sale at a time and the list changes with game updates. Bought levels always stay active. Save when nothing good is on sale.' },
      { title: 'Buy order', icon: 'aUpgradesP16', text: 'Gold Ball Gain, Prisma, Emperor, Lumi, Meritocracy, then Spelunking Amber and EXP and Kruk Bubbles. After that the cheapest real bonuses for the Tome.' },
      { title: 'Cosmic and Omega balls', icon: 'PremiumGem', text: 'At level 100 a bonus can go to 101 for 5 Cosmic Balls, doubling it. Level 102 costs 2 Omega Balls and makes it 6x. Cosmic Balls come from events.' },
      { title: 'More balls', icon: 'StampC4', text: 'Arcade Ball Stamp, the World 2 merit, the Ball Pickle Jar vial, achievements, the Killroy skull shop and a bribe all add balls.' },
    ],
    summary(x) {
      const r = arcRows(x).filter((a) => a.real); if (!r.length) return LOCK('Opens in YumYum Grotto');
      const s = x.sum(r.map((a) => a.lv)), t = r.filter((a) => a.sale && a.lv < 100 && a.cost <= x.num(x.o[75])).length;
      return { headline: `${x.fmt(x.num(x.o[75]))} gold balls`, sub: t ? `${t} on sale that you can pay` : `${x.fmt(s)} shop levels`, cur: s, goal: r.length * 100 };
    },
    build(x) {
      const all = arcRows(x).filter((a) => a.real); if (!all.length) return OFF('Locked', 'The Arcade stands in YumYum Grotto, the World 2 town.');
      const gold = x.num(x.o[75]), last = x.num(x.s.TimeAway?.Arcade), h = last ? Math.max(0, (x.num(x.s.TimeAway?.GlobalTime) - last) / 3600) : 0, known = all.some((a) => a.sale != null), pr = (a) => { const k = ARC_FIRST.indexOf(a.i); return k < 0 ? 99 : k; };
      const tile = (a) => ({ icon: ARC_ICON[a.i], name: a.text, top: a.lv, bottom: a.lv >= 100 ? (a.lv >= 102 ? 'Omega' : a.lv === 101 ? 'Super' : 'Max') : x.fmt(a.cost), cur: Math.min(100, a.lv), goal: 100, state: a.lv >= 100 ? 'done' : a.sale && a.cost <= gold ? (pr(a) < 99 ? 'ready' : 'open') : a.sale === false ? 'locked' : pr(a) < 99 ? 'next' : 'open', note: a.lv >= 100 ? 'Level 100 reached' : `${x.fmt(a.cost)} gold balls before the Gold Ball Stamp.${a.sale === false ? ' Not on sale now.' : ''}` });
      const sale = all.filter((a) => a.sale && a.lv < 102).sort((a, b) => (a.lv >= 100) - (b.lv >= 100) || pr(a) - pr(b) || a.cost - b.cost);
      const cos = x.num(x.o[324]), om = x.num(x.o[625]), at100 = all.filter((a) => a.lv === 100).sort((a, b) => pr(a) - pr(b));
      return { blocks: [
        { type: 'stats', items: [
          { label: 'Gold balls', value: gold, icon: 'Gold', tone: 'gold' }, { label: 'Balls in hand', value: x.num(x.o[74]), sub: h >= 1 ? `claimed ${Math.floor(h)}h before the save` : 'claimed recently', tone: h >= 30 ? 'warn' : undefined, icon: 'StampC4' },
          { label: 'Cosmic Balls', value: `${cos} / 5`, sub: at100.length ? `next: ${at100[0].name}` : 'need a level 100 bonus', icon: 'PremiumGem' }, { label: 'Omega Balls', value: `${om} / 2`, sub: 'mob drop, Menagerie unlock', icon: 'PremiumGem' },
          { label: 'Jackpots', value: x.num(x.o[199]), sub: 'Tome counts 4', icon: 'Trophy1' },
        ] },
        { type: 'tiles', title: known ? 'On sale now, best first' : 'Priority bonuses', note: known ? 'Price in gold balls below the icon.' : 'This save has no server data, so the shop list is unknown. Check in the Arcade which of these are on sale.', size: 'l', items: (known ? sale : all.filter((a) => pr(a) < 99 && a.lv < 100).sort((a, b) => pr(a) - pr(b))).map(tile) },
        { type: 'bars', title: 'Priority bonuses', items: ARC_FIRST.map((i) => all.find((a) => a.i === i)).filter((a) => a && a.lv < 100).map((a) => ({ icon: ARC_ICON[a.i], label: a.name, cur: a.lv, goal: 100, state: a.sale ? 'ready' : a.sale === false ? 'locked' : 'next', note: `${a.text}, next ${x.fmt(a.cost)}${a.sale === false ? ', not on sale' : ''}` })) },
        { type: 'tiles', title: 'Whole shop', note: known ? 'Locked means not on sale right now. The bonus still works.' : '', size: 'm', items: all.map(tile) },
      ] };
    },
    sources: ['https://gameslikefinder.com/article/idleon-arcade-shop-priority/', 'https://www.digitaltq.com/wiki/idleon/arcade', 'https://github.com/Morta1/IdleonToolbox'],
  },
  {
    id: 'post-office', name: 'Post office', world: 2, icon: 'DeliveryBox', tagline: 'Orders earn boxes for every character', books: [],
    how: [
      { title: 'Finish orders daily', icon: 'DeliveryBox', text: 'Talk to Postboy Pablob in YumYum Grotto. Items in the storage chest count. Each order gives 1 box, and every 5th in a streak gives extra.' },
      { title: 'Streak bonuses', icon: 'Trophy1', text: 'Multiples of 5 give +1 box, of 20 give +3, of 50 give +5, and 100 and 200 give +9. The amount asked stops growing after a 100 streak.' },
      { title: 'Silver Pens and shields', icon: 'SilverPen', text: 'A Silver Pen skips an order and adds one day of shield to that company. Waiting past 3 days uses shields, then resets the streak. At 5 shields a pen can reset the streak on purpose.' },
      { title: 'Free boxes', icon: 'ClassIcons49', text: 'The vault, the event shop, the box vial and Beryllium in the Atom Collider add boxes. Beryllium turns one Silver Pen a day into boxes for everyone.' },
      { title: 'Spending', icon: 'aUpgradesY1', text: 'Every character has its own points. Take each useful box to 200 first, then 400. Non Predatory (drop rate), Magician, Utilitarian and Carepack help almost everyone.' },
      { title: 'Myriad Crate last', icon: 'XP', text: 'When the other boxes are full, pour the rest into the Myriad Crate: base stats, efficiency and skill EXP, with a limit of 100,000.' },
    ],
    summary(x) {
      const l = x.chars.map((c) => poChar(x, c)).filter((p) => p.read); if (!l.length) return LOCK('Do Postboy Pablob in YumYum Grotto');
      const f = x.sum(l.map((p) => p.free)), { ord, todo, fresh } = poOrders(x), o = todo.length;
      return { headline: f > 0 ? `${x.fmt(f)} points unspent` : 'All points spent', sub: o ? `${pl(o, 'order')} open` : fresh ? 'New orders since the save' : ord.length ? 'All orders done in this save' : 'No orders in this save' };
    },
    build(x) {
      const l = x.chars.map((c) => poChar(x, c)).filter((p) => p.read); if (!l.length) return OFF('Locked', 'Postboy Pablob in YumYum Grotto opens the Post Office after his quest.');
      const { ord, todo, fresh } = poOrders(x);
      return { blocks: [
        ...(fresh ? [{ type: 'steps', title: 'Do now', items: [{ title: 'Open the post office', text: 'Every order in this save was filled and the daily refresh has passed since, so new orders wait. Talk to Postboy Pablob in YumYum Grotto and fill them from storage.', state: 'ready', minutes: 3 }] }] : []),
        { type: 'stats', items: [
          { label: 'Boxes earned', value: Math.floor(poTotal(x)), sub: 'points per character', icon: 'DeliveryBox' }, { label: 'Unspent, all characters', value: x.sum(l.map((p) => p.free)), tone: l.some((p) => p.free > 50) ? 'gold' : 'good', icon: 'DeliveryBox' },
          { label: 'Silver Pens', value: x.num(x.s.CYSilverPens), sub: 'one a day for Beryllium', icon: 'SilverPen' }, { label: 'Open orders', value: fresh ? 'New' : todo.length, sub: fresh ? 'since the save' : ord.length ? `of ${ord.length}` : '', icon: 'CopperBar' },
        ] },
        { type: 'chars', title: 'Spend these', note: 'Post Office upgrade screen, per character.', items: l.filter((p) => p.free > 0).sort((a, b) => b.free - a.free).map((p) => { const t = p.todo.filter((q) => q.i !== 20).slice(0, 3); return { i: p.c.i, text: `${x.fmt(p.free)} free: ${t.length ? t.map((q) => `${q.name} ${q.lv} to ${q.max}`).join(', ') : 'Myriad Crate'}`, note: `Myriad Crate is ${x.fmt(p.b[20] || 0)}${t.length ? ', the rest goes there' : ''}`, state: p.free >= 100 ? 'ready' : 'open' }; }) },
        { type: 'farm', title: todo.length ? 'Orders to fill' : fresh ? 'Last orders (filled)' : 'Orders, all filled in this save', note: todo.length ? `Storage counts. Keep the items in the chest and press the order.${x.resetPassed ? ' The daily refresh has passed since the save: check the post office.' : ''}` : fresh ? 'These were done before the refresh. Items usually repeat, so keep stock.' : 'New orders come with the daily refresh. Items usually repeat, so keep stock.', items: (todo.length ? todo : ord).map((o) => ({ raw: o.raw, need: o.need, label: o.n, note: `Streak ${o.streak}, ${pl(o.sh, 'shield')}${o.done ? ', done' : ''}` })) },
        { type: 'tiles', title: 'All boxes', note: 'Top: characters at the limit. Bottom: lowest character.', size: 'l', items: PO.map((p, i) => { const full = l.filter((q) => x.num(q.b[i]) >= p[0]).length, low = Math.min(...l.map((q) => x.num(q.b[i]))); return { icon: PO_ICON[i], name: x.C.postOffice?.[i] || `Box ${i + 1}`, top: i === 20 ? '' : `${full}/${l.length}`, bottom: x.fmt(low), state: full === l.length ? 'done' : i === 20 ? 'open' : 'next', note: `${p[2]}. Bonuses open at 1, ${p[1][0]} and ${p[1][1]}, limit ${x.fmt(p[0])}.${full < l.length && i !== 20 ? ` Not full: ${l.filter((q) => x.num(q.b[i]) < p[0]).map((q) => q.c.name).join(', ')}.` : ''}` }; }) },
        { type: 'bars', title: 'Myriad Crate per character', note: 'Goal is what all free points would give.', items: [...l].sort((a, b) => x.num(a.b[20]) - x.num(b.b[20])).map((p) => ({ icon: 'DeliveryBox', label: p.c.name, cur: x.num(p.b[20]), goal: Math.max(1, x.num(p.b[20]) + Math.max(0, p.free - x.sum(p.todo.filter((q) => q.i !== 20).map((q) => q.max - q.lv)))), state: p.free >= 100 ? 'ready' : 'open' })) },
      ] };
    },
    sources: ['https://idleon.wiki/wiki/Post_Office', 'https://gameslikefinder.com/article/idleon-post-office-guide/'],
  },
  {
    id: 'weekly-battle', name: 'Weekly battle', world: 2, icon: 'Trophy2', tagline: 'A new boss every week, one action each', books: ['weekly-battle'],
    how: [
      { title: 'The fight', icon: 'Trophy2', text: 'Open the weekly battle in YumYum Grotto. Your characters act in order, each picking one of three actions. Its strength depends on the skill or stat shown for that turn.' },
      { title: 'Five skulls', icon: 'Quest69', text: 'The boss has five health tiers. The first time you beat a tier each week pays trophies. Damage past a tier carries over.' },
      { title: 'Daily attempt', icon: 'Timecandy1', text: 'You can fight again every day. Repeats are for trophy pickups and the two buffs, class EXP and damage, that last the week.' },
      { title: 'Order matters', icon: 'ClassIcons30', text: 'Play buffs early, big attacks late, and look for rewinds: they give characters a second turn. The route on this page is worked out from your levels.' },
      { title: 'What to buy', icon: 'TalentBook1', text: 'Trophy Starbook until Boss Battle Spillover is high, then pocketwatches. Gold Pocketwatch skips a whole day but is blocked during events. Skins are cosmetic.' },
    ],
    summary(x) {
      if (x.o[189] == null || !x.chars.length) return LOCK('Opens in YumYum Grotto');
      const k = x.num(x.o[189]), w = weekOf(x);
      return { headline: w ? w.name : 'Weekly boss', sub: `${k} of 5 skulls, ${x.fmt(x.num(x.o[188]))} trophies`, cur: k, goal: 5 };
    },
    build(x) {
      const w = weekOf(x);
      if (!w || !x.chars.length) return OFF('No fight data', 'Open the weekly battle in YumYum Grotto. The schedule needs the game clock from a save.');
      const p = weekPows(x, w), best = p && planned(x, w, p, 'skulls'), daily = p && planned(x, w, p, 'trophies'), k = x.num(x.o[189]), tr = x.num(x.o[188]);
      const route = (r) => r.steps.map((s, i) => ({ title: `${x.chars[s.turn]?.name || `Character ${s.turn + 1}`}: ${['top', 'middle', 'bottom'][s.op]}`, text: `${KIND[WA[s.a][3]]}: ${ACT[s.a]}${s.rw === 'acts again' ? '. Last character acts again' : s.rw ? `. Rewinds ${s.rw}` : ''}${s.skull > (i ? r.steps[i - 1].skull : 0) ? `. Skull ${s.skull}` : ''}`, state: s.rw ? 'next' : 'open' }));
      const same = daily && best && JSON.stringify(daily.steps) === JSON.stringify(best.steps);
      const SI = { Quest69: 'Quest69', TalentBook1: 'TalentBook1', FoodG: 'FoodG1', EquipmentStatues: 'EquipmentStatues1' }, skin = (z) => /^UI/.test(z[1]);
      const shop = (z, top, now) => ({ icon: SI[z[1]] || (skin(z) ? 'EquipmentNametag1' : z[1]), id: /^(Quest7|EquipmentHats)/.test(z[1]) ? 'item:' + z[1] : undefined, name: z[0], top, bottom: String(z[2]), state: skin(z) && x.num(x.s.WeeklyBoss?.['UI_' + z[1].slice(-1)]) === 1 ? 'done' : skin(z) || /Hats/.test(z[1]) ? 'open' : now && z[2] <= tr ? 'ready' : now ? 'next' : 'open', note: `${z[3]}. ${z[2]} trophies${now && z[2] <= tr ? ', you can pay' : ''}` });
      const up = [1, 2, 3, 4, 5].map((n) => weekOf(x, n)).filter(Boolean);
      const ahead = up[0], ap = ahead && weekPows(x, ahead), soon = ap && planned(x, ahead, ap, 'skulls');
      return { blocks: [
        { type: 'stats', items: [
          { label: 'This week', value: w.name, sub: `week of ${w.at}`, icon: 'Trophy2' }, { label: 'Best skulls this week', value: `${k} / 5`, tone: k >= 5 ? 'good' : 'warn', icon: 'Quest69' },
          { label: 'Trophies', value: tr, tone: 'gold', icon: 'Trophy1' }, { label: 'Daily attempt', value: x.num(x.o[190]) === 0 || x.resetPassed ? 'Open' : 'Used', sub: `${6 + cloud(x)} to ${8 + cloud(x)} trophies per new skull`, icon: 'Timecandy1' },
        ] },
        ...(best ? [{ type: 'steps', title: k >= best.skull ? `Best route, ${best.skull} skulls, already reached this week` : `Do this for ${best.skull} skulls`, note: `Worked out from your levels: ${best.skull} skulls and ${pl(best.trophies, 'trophy').replace('trophys', 'trophies')} on a first clear. Press the top, middle or bottom action.`, items: route(best) }] : [{ type: 'tips', items: [{ title: 'Route not computed', text: `${w.name} uses a stat the save does not hold for some turns. Use the option table below, buffs before big attacks.`, tone: 'warn' }] }]),
        ...(daily && best && !same && daily.trophies > best.trophies ? [{ type: 'steps', title: 'Daily repeat for trophies', note: `${daily.skull} skulls and ${daily.trophies} trophies on a first clear.`, items: route(daily) }] : []),
        ...(soon ? [{ type: 'steps', title: `Next week: ${ahead.name}, ${soon.skull} skulls`, note: `From ${ahead.at}, with the levels you have now. It may get better if you level the skills it uses: ${WB[ahead.boss][1].map((t) => WT[t][0]).join(', ')}.`, items: route(soon) }] : []),
        { type: 'tiles', title: 'Shop this week', note: 'Price in trophies under each item.', size: 'l', items: w.shop.map((z) => shop(z, 'now', true)) },
        { type: 'tiles', title: 'Useful stock in coming weeks', size: 'l', items: up.flatMap((q, n) => q.shop.filter((z) => !skin(z) && !/Hats/.test(z[1])).map((z) => shop(z, `+${n + 1}wk`, false))) },
        { type: 'table', title: 'Every option this week', cols: ['Turn', 'Strength from', { label: 'Power', num: true }, 'Top', 'Middle', 'Bottom'], rows: x.chars.slice(0, 15).map((c, t) => { const q = taskQty(x, c.i, w.tasks[t]); return [c.name, `${WT[w.tasks[t]][0]}${q != null ? ` ${x.fmt(q)}` : ''}`, p ? `${Math.round(100 * p[t])}%` : '?', ...w.turns[t].map((a) => `${KIND[WA[a][3]]}: ${ACT[a]}`)]; }) },
        { type: 'table', title: 'Next bosses', cols: ['Week of', 'Boss', 'Uses'], rows: up.map((q) => [q.at, q.name, WB[q.boss][1].map((t) => WT[t][0]).join(', ')]) },
      ] };
    },
    sources: ['https://gameslikefinder.com/article/idleon-weekly-battle-guide/', 'https://github.com/Morta1/IdleonToolbox'],
  },
  {
    id: 'killroy', name: 'Killroy', world: 2, icon: 'Quest69', tagline: 'Weekly timed kills for skulls', books: ['killroy'],
    how: [
      { title: 'Weekly rooms', icon: 'Timecandy1', text: 'Talk to Killroy in YumYum Grotto. Each week names a class and a monster per room. Two rooms by default, a third can be rolled in the skull shop.' },
      { title: 'Skulls expire', icon: 'Quest69', text: 'Skulls are lost at the weekly reset. Spend all of them: arcade balls first each week, then the 3rd fight roll until you own it.' },
      { title: 'Upgrade points', icon: 'XP', text: 'Keep one point in Talent, Dungeon and Pearl drops. Put the rest in Bonus Skulls and Timer, about 2 Skulls for every 3 Timer. Respawn helps scores. Points cannot be reset.' },
      { title: 'Who to bring', icon: 'ClassIcons6', text: 'Bring the character of the named class that clears a whole screen fastest, with attack skills off cooldown. Squire, Bowman or Beast Master, Shaman and any Beginner are common picks.' },
      { title: 'Killroy Prime', icon: 'ClassIcons61', text: 'Best kills per monster add up to a damage bonus through Killroy Prime in the Rift. Monsters with a low best score are worth a try when they come up.' },
    ],
    summary(x) {
      if (!(x.num(x.o[112]) > 0)) return LOCK('Opens in YumYum Grotto');
      const n = x.num(x.o[227]) === 1 ? 3 : 2, d = Math.min(n, krDone(x));
      return { headline: d >= n ? 'Fights done this week' : `${pl(n - d, 'fight')} left`, sub: `${x.fmt(x.num(x.o[105]))} skulls to spend`, cur: d, goal: n };
    },
    build(x) {
      if (!(x.num(x.o[112]) > 0)) return OFF('Not started', 'Killroy stands in YumYum Grotto, the World 2 town. The first fight opens this board.');
      const n = x.num(x.o[227]) === 1 ? 3 : 2, d = krDone(x), sk = x.num(x.o[105]), rooms = krWeek(x), up = [1, 2, 3, 4].map((k) => krWeek(x, k)), T = x.num(x.o[106]), B = x.num(x.o[108]), fights = x.num(x.o[112]);
      const dn = x.list(x.C.deathNote).map((m) => ({ raw: m.raw, name: m.name, k: x.num(x.s.KRbest?.[m.raw]) })), tot = x.sum(dn.map((m) => m.k)), who = (c) => x.chars.filter((q) => family(x, q) === c).sort((a, b) => b.lv(0) - a.lv(0));
      const isDone = (i) => x.num(x.o[113]) > 0 && String(x.o[113]).includes(String(i + 1));
      const p15 = x.num(x.o[466]) >= 3, prime = x.num(x.s.Rift?.[0]) >= 50, third = x.num(x.o[227]) === 1;
      const order = [5, ...(third ? [] : [10]), 15, 17, 18, 16, 0, 7, 6], rank = (i) => (order.indexOf(i) + 1) || 50;
      const shop = KS.map((q, i) => ({ i, q })).filter(({ i }) => i !== 19 && !(i === 10 && third)).sort((a, b) => rank(a.i) - rank(b.i));
      const bn = (i, v) => ({ 11: `${r2(1 + v / (300 + v))}x now, 2x at most`, 13: `${r2(1 + (9 * v) / (300 + v))}x now, 10x at most`, 14: `${r2(1 + (2 * v) / (300 + v))}x now, 3x at most`, 16: `${r2(1 + (1.3 * v) / (200 + v))}x now, 2.3x at most`, 17: `${r2(1 + (0.8 * v) / (150 + v))}x now, 1.8x at most`, 18: `+${r2((25 * v) / (250 + v))}% now, 25% at most`, 15: v >= 2 ? `+${Math.floor((1000 * v) / (200 + v)) / 100}x Gallery` : '5% chance for a Gallery grade', 10: '1% chance per roll to unlock the 3rd fight' }[i] || '');
      const low = T > 0 && B / T < 2 / 3 && B < 900, tip = low ? `Next points: Bonus Skulls to ${Math.ceil((T * 2) / 3)}.` : T < 180 ? `Next points: Timer toward ${Math.min(180, Math.max(T + 3, Math.ceil(B * 1.5)))}.` : 'Timer is long enough. Put points in Respawn and Skulls.';
      return { blocks: [
        { type: 'stats', items: [
          { label: 'Skulls', value: sk, tone: sk > 0 ? 'gold' : undefined, sub: 'lost at the weekly reset', icon: 'Quest69' }, { label: 'Fights this week', value: `${Math.min(n, d)} / ${n}`, tone: d >= n ? 'good' : 'warn', icon: 'EquipmentSword1' },
          { label: 'Days to reset', value: x.num(x.o[39]), icon: 'Timecandy1' }, { label: 'Best kills in total', value: tot, sub: `Killroy Prime ${r2(1 + Math.floor(Math.pow(tot, 0.4)) / 100)}x damage`, icon: 'ClassIcons61' },
          ...[['Warrior', 204], ['Archer', 205], ['Mage', 206]].map(([c, o], i) => ({ label: `Best ${c} score`, value: x.num(x.o[o]), icon: KICON[i + 1] })),
        ] },
        rooms ? { type: 'places', title: 'Rooms this week', note: 'The room copies this map. Start it from Killroy in YumYum Grotto.', items: rooms.map((r) => ({ map: r.map, id: r.mob || undefined, state: isDone(r.i) ? 'done' : 'ready', req: `Room ${r.i + 1}: ${KCLASS[r.cls]}`, note: `Best ${r.kills} kills. ${who(r.cls).length ? `Bring ${who(r.cls)[0].name} (class level ${who(r.cls)[0].lv(0)})${who(r.cls).length > 1 ? `, or ${upTo(who(r.cls).slice(1, 3).map((c) => c.name), 40)}` : ''}` : 'Nobody of this class yet'}` })) } : { type: 'tips', items: [{ title: 'Rooms unknown', text: 'This save has no server data. Talk to Killroy in YumYum Grotto to see the class and monster of each room.' }] },
        { type: 'tiles', title: 'Skull shop, best first', note: `${x.fmt(sk)} skulls. Price below each item, times bought on top.`, size: 'l', items: shop.map(({ i, q }) => { const opt = KSHOP[i], v = opt ? x.num(x.o[opt]) : null, lock = i >= 15 ? !p15 : i >= 10 && !prime && x.num(x.o[228]) + x.num(x.o[229]) + x.num(x.o[230]) === 0; return { icon: KSI[i], name: KSN[i], top: v != null && i !== 10 ? v : '', bottom: String(q[1]), state: lock ? 'locked' : rank(i) < 50 && sk >= q[1] ? 'ready' : rank(i) < 5 ? 'next' : 'open', note: lock ? (i >= 15 ? 'Ask Billroy in World 7 for his autograph' : 'Opens with Killroy Prime in the Rift') : bn(i, v || 0) || `${q[1]} skulls each` }; }) },
        { type: 'tiles', title: 'Upgrades', note: tip, size: 'l', items: KUP.map(([nm, o, req, ic], i) => { const v = x.num(x.o[o]), one = [1, 4, 5].includes(i); return { icon: ic, name: nm, top: v, state: fights < req && !v ? 'locked' : one ? (v >= 1 ? 'done' : 'ready') : (i === 2 && low) || (i === 0 && !low && T < 180) ? 'next' : 'open', note: fights < req && !v ? `Opens after ${req} fights, ${fights} done` : one ? 'One point is enough' : i === 0 ? `${100 + v} seconds per room` : 'Keep raising' }; }) },
        { type: 'tiles', title: 'Coming weeks', note: 'Class and monster per room.', size: 'l', items: up.flatMap((wk, k) => (wk || []).filter((r) => r.mob).map((r) => ({ id: r.mob, top: `+${k + 1}wk`, bottom: KCLASS[r.cls].slice(0, 8), state: r.kills < 400 ? 'next' : 'open', note: `Room ${r.i + 1}, ${KCLASS[r.cls]}, best ${r.kills}` }))) },
        { type: 'tiles', title: 'Best kills per monster', note: 'Never fought or lowest first. Each one adds to Killroy Prime.', size: 's', items: [...dn].sort((a, b) => a.k - b.k).map((m) => ({ id: 'monster:' + m.raw, name: m.name, bottom: x.fmt(m.k), state: !m.k ? 'next' : m.k < 400 ? 'next' : 'open', note: m.k ? `${m.k} kills best` : 'Never fought in Killroy. Killroy picks the rooms, so wait for its week' })) },
      ] };
    },
    sources: ['https://gameslikefinder.com/article/idleon-killroy-guide/', 'https://github.com/Morta1/IdleonToolbox'],
  },
  {
    id: 'obols', name: 'Obols', world: 2, icon: 'ObolPlatinumLuck', tagline: 'Slots on every character and the family', books: [],
    how: [
      { title: 'Fill the slots', icon: 'ObolSilver0', text: 'Each character has 21 slots that open with class level up to 250. The family page has 24 that open with the total class level of all characters, up to 5,000. Family obols help everyone.' },
      { title: 'Farm', icon: 'ObolSilverLuck', text: 'World 2 mobs drop obols with the World 2 merit. Active crystal farming is the fastest way. An AFK claim gives at most one obol, so claim often.' },
      { title: 'Merge', icon: 'ObolGoldLuck', text: 'Two identical obols merge into the next rarity at the Obol Altar in YumYum Grotto, for fragments. Most Platinum and Dementia obols are made this way.' },
      { title: 'Reroll before merging', icon: 'ObolFrag', text: 'Rerolling can add 1 to a special stat such as drop rate. Reroll low rarities, they cost less, then merge with the good one on the left.' },
      { title: 'What to wear', icon: 'ObolLava', text: 'Drop rate: Pop circles, Triple Sixes or Ice Guard squares, Domeo hexagons. Damage: Chizoar hexagon. Sparkle: Emperor, then Kattlekruk. Skilling obols matter little.' },
      { title: 'Fragments', icon: 'ObolFrag', text: 'Trash obols you do not need in the upgrade screen, or take fragments from Arcade prizes. Keep doubles that can still merge up.' },
    ],
    summary(x) {
      const l = x.chars.flatMap((c) => obChar(x, c.i)); if (!l.length) return LOCK('Obol Altar in YumYum Grotto');
      const e = l.concat(obFam(x)).filter((s) => s.open && !filled(s.r)).length, weak = l.filter((s) => filled(s.r) && oTier(s.r) <= 1).length;
      return { headline: e ? pl(e, 'empty slot') : 'All open slots filled', sub: `${weak} bronze or silver still worn`, cur: l.filter((s) => filled(s.r)).length, goal: l.length };
    },
    build(x) {
      const chars = x.chars.map((c) => ({ c, l: obChar(x, c.i) })).filter((p) => p.l.length), fam = obFam(x); if (!chars.length) return OFF('Not started', 'The Obol Altar stands in YumYum Grotto. Obols drop from World 2 monsters once the merit is bought.');
      const bag = obBag(x), worn = chars.flatMap((p) => p.l.map((s) => s.r)).concat(fam.map((s) => s.r)).filter(filled), pairs = {}; for (const r of bag) if (oTier(r) < 4) pairs[r] = (pairs[r] || 0) + 1;
      const bestIn = (sh) => bag.filter((r) => OBOL[r]?.[0] === sh).sort((a, b) => oTier(b) - oTier(a))[0];
      const cr = chars.map((p) => {
        const e = p.l.filter((s) => s.open && !filled(s.r)), f = p.l.filter((s) => filled(s.r)), w = f.filter((s) => oTier(s.r) <= 1), g = [5, 4, 3, 2, 1, 0].map((t) => [t, f.filter((s) => oTier(s.r) === t).length]).filter((q) => q[1]), fill = e.map((s) => bestIn(s.shape)).filter(Boolean);
        return { i: p.c.i, text: g.map(([t, n]) => `${n} ${TN[t]}`).join(', ') || 'Nothing worn', note: e.length ? `Empty: ${e.map((s) => SHAPE[s.shape]).join(', ')}. ${fill.length ? `Put in ${x.item(fill[0])} from obol storage` : 'No spare of that shape in storage'}` : w.length ? `Replace first: ${upTo([...new Set(w.map((s) => x.item(s.r)))], 70)}` : 'No weak obol', state: e.length ? 'ready' : w.length ? 'next' : 'open' };
      }), ord = { ready: 0, next: 1, open: 2 };
      const weak = {}; for (const p of chars) for (const s of p.l) if (filled(s.r) && oTier(s.r) <= 1) (weak[s.r] ||= []).push(p.c.name);
      const all = Object.keys(OBOL), known = x.list(x.s.Cards1).length > 0, t = x.tome(21);
      return { blocks: [
        { type: 'stats', items: [
          { label: 'Fragments', value: x.num(x.s.CYObolFragments), icon: 'ObolFrag' }, { label: 'Empty open slots', value: chars.flatMap((p) => p.l).concat(fam).filter((s) => s.open && !filled(s.r)).length, icon: 'ObolBronze0' },
          { label: 'Bronze or silver worn', value: worn.filter((r) => oTier(r) <= 1).length, icon: 'ObolSilver0' }, { label: 'In obol storage', value: bag.length, icon: 'ObolPlatinum0' },
          { label: 'Unique found', value: known ? `${all.filter((r) => slabHas(x, r)).length} / ${all.length}` : '?', sub: t && !t.locked ? `Tome: ${x.num(t.left)} points left` : '', icon: 'ObolPinkLuck' },
        ] },
        { type: 'chars', title: 'Each character', note: 'Change obols in the Obol tab of the inventory.', items: cr.sort((a, b) => ord[a.state] - ord[b.state]) },
        { type: 'tiles', title: 'Merge now', note: 'Two or more of the same obol in storage. Merge at the Obol Altar in YumYum Grotto.', size: 'l', items: Object.entries(pairs).filter((p) => p[1] > 1).map(([r, n]) => ({ id: 'item:' + r, name: x.item(r), top: 'x' + n, state: 'ready', note: OBOL[r]?.[1] })) },
        { type: 'tiles', title: 'Weak obols still worn', note: 'Bronze and silver. Hover for who wears them.', size: 'm', items: Object.entries(weak).map(([r, l]) => ({ id: 'item:' + r, name: x.item(r), top: 'x' + l.length, state: 'next', note: `${SHAPE[OBOL[r]?.[0]] || 'Obol'}, worn by ${[...new Set(l)].join(', ')}` })) },
        { type: 'farm', title: 'Obols worth chasing', note: 'Holders below only count bags. The label counts worn and obol storage.', items: CHASE.map(([r, w]) => ({ raw: r, label: `${SHAPE[OBOL[r][0]]}, ${worn.filter((q) => q === r).length} worn, ${bag.filter((q) => q === r).length} stored`, note: `${w}. ${OBOL[r][1]}` })) },
        { type: 'grid', title: 'Family page', note: 'Shared by everyone. Slots open with total class level.', cols: 8, cells: fam.map((s) => (filled(s.r) ? { id: 'item:' + s.r, name: x.item(s.r), state: oTier(s.r) >= 4 ? 'done' : oTier(s.r) <= 2 ? 'next' : 'open', note: `${SHAPE[s.shape]}. ${OBOL[s.r]?.[1] || ''}` } : { name: `${SHAPE[s.shape]} slot`, text: s.open ? 'Empty' : String(s.req), state: s.open ? 'ready' : 'locked', note: s.open ? 'Empty, fill it' : `Opens at ${x.fmt(s.req)} total class level` })) },
        { type: 'tiles', title: 'Never found', note: 'For the Tome row. Platinum and Dementia mostly come from merging.', size: 's', items: known ? all.filter((r) => !slabHas(x, r)).map((r) => ({ id: 'item:' + r, name: x.item(r), state: 'locked', note: `${SHAPE[OBOL[r][0]]}. ${OBOL[r][1]}` })) : [] },
      ] };
    },
    sources: ['https://gameslikefinder.com/article/idleon-obol-guide/', 'https://idleon.wiki/wiki/Obols'],
  },
  {
    id: 'islands', name: 'Islands and fishing', world: 2, icon: 'Island1', tagline: 'Message bottles open six islands', books: [],
    how: [
      { title: 'Open islands with bottles', icon: 'Island1', text: 'Message bottles wash up at Deepwater Docks every day. Use the notice board beside Omar Da Ogar. Good order: Trash, Crystal, Shimmer, Seasalt, Rando, Fractal.' },
      { title: 'Trash first', icon: 'Trash2', text: 'Garbage piles up daily. Buy Garbage Gain and Bottle Gain while cheap, then the bribe set, then the stamps, the talent book and the nametag.' },
      { title: 'Crystal and Rando', icon: 'CardsA14', text: 'Crystal Island mobs stack up to 13 days. On day 14 the count drops, so visit before that. Rando gives one event boss a week and takes spare bottles.' },
      { title: 'Shimmer', icon: 'TalentPoint6', text: 'One trial a week. Equip for that stat only, claim, and buy Skill Efficiency first. Later levels cost more per point.' },
      { title: 'Seasalt and toolkit', icon: 'Fish9', text: 'Large fish only come from Seasalt Island. Lines and weights are shared by all characters and change which fish depth you hit, plus EXP, speed and power.' },
      { title: 'Fractal', icon: 'Timecandy1', text: 'Every hour of Nothing AFK here counts forever. Dump unused time candy, or park an unused character. Kitchen costs at 750 hours, artifact find at 2,500.' },
    ],
    summary(x) {
      if (!x.chars.length) return LOCK('Deepwater Docks in World 2');
      const u = typeof x.o[169] === 'string' ? x.o[169] : '', n = ISL.filter((i) => u.includes(i[1])).length;
      return { headline: `${n} of 6 islands open`, sub: `${x.fmt(Math.floor(x.num(x.o[162])))} bottles, ${x.fmt(Math.floor(x.num(x.o[161])))} garbage`, cur: n, goal: 6 };
    },
    build(x) {
      if (!x.chars.length) return OFF('No data', 'Islands open from the notice board at Deepwater Docks in World 2.');
      const u = typeof x.o[169] === 'string' ? x.o[169] : '', has = (l) => u.includes(l), n = ISL.filter((i) => has(i[1])).length, bot = Math.floor(x.num(x.o[162])), tr = Math.floor(x.num(x.o[161])), td = x.num(x.o[160]), days = x.num(x.o[171]), hrs = x.num(x.o[184]);
      const pre = [4, 12, 20, 28, 40, 52], base = [10, 12, 15, 50, 25, 70], mul = [0, 15, 45, 100, 200, 500, 500], cost = (i) => (n === 0 ? pre[i] : base[i] + mul[n]);
      const stamp = (g, k, nm) => { const i = x.list(x.C.stamps?.[g]).findIndex((s) => s.name === nm); return i >= 0 ? x.num(x.s.StampLv?.[k]?.[i]) > 0 : null; };
      const gg = x.num(x.o[163]), bg = x.num(x.o[164]);
      const trash = [['Garbage gain +20%', Math.round(7 * Math.pow(1.4, gg)), 'Trash2', gg, null], ['Bottle gain +10%', Math.round(25 * Math.pow(1.5, bg)), 'Island1', bg, null], ['New bribe set', 135, 'Cash', '', x.num(x.o[165]) >= 1], ['Skelefish Stamp', 20, 'StampB47', '', stamp('skills', 1, 'Skelefish Stamp')], ['Amplestample Stamp', 40, 'StampB32', '', stamp('skills', 1, 'Amplestample Stamp')], ['Golden Sixes Stamp', 80, 'StampA38', '', stamp('combat', 0, 'Golden Sixes Stamp')], ['Stat Wallstreet Stamp', 300, 'StampA39', '', stamp('combat', 0, 'Stat Wallstreet Stamp')], ['Filthy Damage book', 450, 'TalentBook1', '', null], ['Trash Tuna nametag', 1500, 'EquipmentNametag6b', '', x.list(x.s.Cards1).length ? slabHas(x, 'EquipmentNametag6b') : null]];
      const mobs = days <= 0 ? 0 : Math.ceil(days < 14 ? 1 + 2 * days : Math.sqrt(16 * days)), tri = TRIALS[x.num(x.o[183], -1)], claimed = x.num(x.o[182]) >= 1, sc = x.num(x.o[173]), fr = FRAC.find((f) => f[0] > hrs);
      const fsh = fishRows(x), onFish = (c) => FISHMAPS.includes(x.num(x.s[`CurrentMap_${c.i}`], -1)), own = x.list(x.s.FamValFishingToolkitOwned), kit = (k) => x.list(own[k]).map((v) => x.num(v, -1)), fish = [...x.chars].sort((a, b) => b.lv(4) - a.lv(4))[0], fstat = (f) => [['Green', 1], ['Yellow', 2], ['Red', 3], ['Purple', 4]].filter(([, i]) => f[i]).map(([a, i]) => `${a} +${f[i]}`).concat(f[5] ? [`EXP +${f[5]}%`] : [], f[6] ? [`Speed +${f[6]}%`] : [], f[7] ? [`Power +${f[7]}`] : []).join(', ');
      const gear = (k, p) => FISH[k].map((f, i) => ({ id: i ? `item:${p}${i}` : undefined, icon: i ? undefined : 'FishingRod1', name: i ? undefined : f[0], state: !i || kit(k).includes(i) ? 'done' : 'locked', note: `${fstat(f) || 'No bonus'}${!i || kit(k).includes(i) ? '' : '. Not owned'}` }));
      const lack = [[0, 'Weight'], [1, 'Line']].flatMap(([k, p]) => (own.length ? FISH[k].map((f, i) => (i && !kit(k).includes(i) ? { raw: p + i, need: 1, label: p, note: `${fstat(f)}${p + i === 'Line6' ? '. Random Level Up Gift: wear the Level Up Gift bubble while characters level up' : ''}` } : null)) : [])).filter(Boolean);
      return { blocks: [
        { type: 'stats', items: [
          { label: 'Message bottles', value: bot, icon: 'Island1', tone: 'gold' }, { label: 'Garbage', value: tr, sub: `${pl(td, 'day')} waiting on the beach`, icon: 'Trash2' }, { label: 'Crystal mobs waiting', value: mobs, sub: days >= 13 ? 'go now, day 14 gives fewer' : `${pl(days, 'day')} stored`, tone: days >= 10 ? 'warn' : undefined, icon: 'CardsA14' },
          { label: 'Shimmer points', value: sc, icon: 'TalentPoint6' }, { label: 'Nothing hours', value: hrs, icon: 'Timecandy1' },
        ] },
        { type: 'steps', title: 'Do now on the islands', note: 'Raft at Deepwater Docks.', items: [
          has('_') && td > 0 ? { title: 'Collect garbage on Trash Island', text: `${pl(td, 'day')} stored. Then spend it in the shop below.`, state: 'ready', when: 'weekly' } : null,
          has('b') && mobs > 0 ? { title: `Clear ${mobs} crystal mobs on Crystal Island`, text: 'They drop time candy. Bring a strong active character.', state: days >= 10 ? 'ready' : 'open', when: 'weekly' } : null,
          has('d') && tri ? { title: claimed ? `Shimmer trial: ${tri}` : `Enter the Shimmer trial: ${tri}`, text: claimed ? 'Already claimed.' : 'Equip one character for this stat only and enter the trial.', state: claimed ? 'done' : 'ready', when: 'weekly' } : null,
          has('a') ? { title: 'Rando Island: weekly event and bottles', text: `Loot level ${x.num(x.o[166])} next ${Math.round(10 * Math.pow(1.5, x.num(x.o[166])))} bottles, double boss level ${x.num(x.o[167])} next ${Math.round(6 * Math.pow(1.4, x.num(x.o[167])))}. Looty talent book 200 if you lack it.`, state: bot >= Math.round(6 * Math.pow(1.4, x.num(x.o[167]))) ? 'ready' : 'open', when: 'weekly' } : null,
          has('e') && fr ? { title: 'Bank Nothing hours on Fractal Island', text: `${x.fmt(hrs)} hours. Next reward at ${x.fmt(fr[0])}: ${fr[1]}.`, state: 'open', when: 'overnight' } : null,
        ].filter(Boolean) },
        { type: 'tiles', title: 'Islands', size: 'l', items: ISL.map((s, i) => ({ icon: s[2], name: `${s[0]} Island`, top: has(s[1]) ? 'Open' : '', bottom: has(s[1]) ? '' : String(cost(i)), state: has(s[1]) ? 'done' : bot >= cost(i) ? 'ready' : 'locked', note: `${s[3]}${has(s[1]) ? '' : `. ${cost(i)} bottles at the Deepwater Docks notice board`}` })) },
        { type: 'tiles', title: 'Trash shop', note: 'Price in garbage.', size: 'l', items: has('_') ? trash.map(([nm, c, ic, lv, ow]) => ({ icon: ic, name: nm, top: lv === '' ? '' : lv, bottom: ow ? '' : x.fmt(c), state: ow ? 'done' : tr >= c ? (lv === '' && ow === false ? 'ready' : 'open') : 'locked', note: ow ? 'Owned' : `${x.fmt(c)} garbage${ow == null && lv === '' ? '. The save does not show if you own it, check the shop' : ''}` })) : [] },
        { type: 'tiles', title: 'Shimmer shop', note: 'Skill efficiency first. Price in shimmer points.', size: 'l', items: has('d') ? SHIM.map(([nm, dv, ic], i) => { const b = x.num(x.o[174 + i]), c = 1 + Math.floor(b / dv); return { icon: ic, name: nm, top: b, bottom: String(c), state: sc >= c ? (i === 6 ? 'ready' : 'open') : 'locked', note: `+${b} before multipliers, next costs ${c}` }; }).reverse() : [] },
        { type: 'track', title: 'Fractal Island rewards', cur: hrs, unit: 'hours of Nothing', marks: FRAC.map(([at, label, note]) => ({ at, label, note })) },
        { type: 'places', title: 'Fishing spots', note: `Each spot has four depths. Efficiency decides how deep you reach.${fish ? ` Best fisher: ${fish.name}, Fishing ${fish.lv(4)}.` : ''}`, items: FISHMAPS.map((m) => { const f = fsh.filter((q) => q.maps.includes(m)); return f.length ? { map: m, icon: f[f.length - 1].raw, name: m === 72 ? 'Seasalt Island' : undefined, state: m === 72 && !has('c') ? 'locked' : 'open', req: m === 72 ? (has('c') ? 'Raft from Deepwater Docks' : 'Open Seasalt Island with bottles first') : m === 120 ? 'Equinox Resources upgrade' : '', note: upTo(f.map((q) => x.item(q.raw)), 120) } : null; }) },
        { type: 'tiles', title: 'Fish', note: 'Top: held. Click a fish for who holds it and where it is caught.', size: 's', items: fsh.map((f) => ({ id: 'item:' + f.raw, top: x.fmt(f.n), state: f.n > 0 ? 'open' : 'next', note: `${f.note || 'Fishing'}. Caught at ${f.maps.map((m) => (m === 72 ? 'Seasalt Island' : x.w.WORLD.mapNames?.[m] || `map ${m}`)).join(', ')}` })) },
        { type: 'farm', title: 'Missing toolkit parts', items: lack.slice(0, 12) },
        { type: 'tiles', title: 'Weights', note: 'Shared by all characters.', size: 'm', items: own.length ? gear(0, 'Weight') : [] },
        { type: 'tiles', title: 'Lines', size: 'm', items: own.length ? gear(1, 'Line') : [] },
        { type: 'chars', title: 'Toolkit equipped', note: 'Only matters for characters that fish. Change it in the fishing toolkit of that character.', items: x.chars.map((c) => { const k = x.s[`PVFishingToolkit_${c.i}`], fishes = onFish(c) || c === fish, base = Array.isArray(k) && x.num(k[0]) + x.num(k[1]) === 0 && kit(0).length > 1; return Array.isArray(k) ? { i: c.i, text: `${FISH[0][x.num(k[0])]?.[0] || 'Unknown'} + ${FISH[1][x.num(k[1])]?.[0] || 'Unknown'}`, note: `Fishing ${c.lv(4)}${onFish(c) ? ', fishing now' : c === fish ? ', best fisher' : ''}${base && fishes ? '. Starter kit: pick a better weight and line' : ''}`, state: base && fishes ? 'ready' : 'open' } : null; }) },
      ] };
    },
    sources: ['https://gameslikefinder.com/article/idleon-island-expeditions-guide/', 'https://www.digitaltq.com/wiki/idleon/fishing-guide', 'https://idleon.wiki/wiki/Fun_Flags', 'https://github.com/Morta1/IdleonToolbox'],
  },
  {
    id: 'colosseum', name: 'Colosseum', world: 2, icon: 'TixCol', tagline: 'Tickets buy wave runs for chests', books: ['colosseum'],
    how: [
      { title: 'Tickets', icon: 'TixCol', text: 'All colosseums share one ticket pool. Typhoon in Froggy Fields, Centurion in The Mimic Hole and the Lonely Hunter in Snowfield Outskirts hand out a daily ticket.' },
      { title: 'Run', icon: 'Timecandy1', text: 'Five minutes per run. Multikills raise the score multiplier. Next Round also raises it, but a crowded screen drains it, so press it when the screen is nearly empty.' },
      { title: 'Gold chests', icon: 'Gold', text: 'Gold chests need every wave and the boss cleared as well as the score. Time left at the end adds score.' },
      { title: 'Which one', icon: 'Trophy1', text: 'Whimsical gives gold food coupons, godshard and World 6 stamps, 30 tickets a run. Older ones are for missing stamps, statues and slab items.' },
      { title: 'Score', icon: 'XP', text: 'The Tome counts total best score on a very flat curve, so a higher score hardly matters. Play for chests.' },
    ],
    summary(x) {
      const n = x.num(x.s.CYColosseumTickets), b = x.list(x.s.FamValColosseumHighscores); if (!b.length && !n) return LOCK('First one is in Froggy Fields, World 1');
      return { headline: `${x.fmt(n)} tickets`, sub: n >= 30 ? `${pl(Math.floor(n / 30), 'Whimsical run')} banked` : 'Collect daily tickets', cur: Math.floor(Math.min(3.6e8, x.num(b[6]))), goal: 3.6e8 };
    },
    build(x) {
      const n = x.num(x.s.CYColosseumTickets), hs = x.list(x.s.FamValColosseumHighscores); if (!hs.length && !n) return OFF('Not started', 'Dewdrop Colosseum is at the top right of Froggy Fields in World 1 and costs one ticket.');
      const loot = new Map(), slab = x.list(x.s.Cards1).length > 0;
      if (slab) for (let w = 1; w <= 6; w++) for (const k of ['A', 'B', 'C']) for (const e of x.w.outgoing(`monster:Chest${k}${w}`, 'drop')) { const raw = e[2].slice(5); if (!/^(COIN|PremiumGem|Trophy2|SilverPen|ResetFrag|TalentBook|StoneZ|Key)/.test(raw) && !slabHas(x, raw) && x.w.node(e[2])) loot.set(raw, Math.max(w, loot.get(raw) || 0)); }
      return { blocks: [
        { type: 'stats', items: [{ label: 'Tickets', value: n, icon: 'TixCol', tone: 'gold' }, { label: 'Whimsical runs', value: Math.floor(n / 30), sub: '30 tickets each', icon: 'Trophy1' }, { label: 'Best Whimsical score', value: Math.floor(x.num(hs[6])), icon: 'XP' }] },
        { type: 'places', title: 'Where they are', items: COLO.map(([m, nm, c, t], i) => ({ map: m, name: `${nm} Colosseum`, icon: 'TixCol', state: i === 5 && n >= 30 ? 'ready' : n >= c ? 'open' : 'locked', req: pl(c, 'ticket'), note: `${t}. Best ${x.fmt(x.num(hs[i + 1]))}` })) },
        { type: 'track', title: 'Whimsical chests by score', note: 'From a public guide. Gold chests also need a full clear.', cur: Math.floor(x.num(hs[6])), unit: 'best score', marks: WHIM.map(([at, label]) => ({ at, label })) },
        loot.size ? { type: 'farm', title: 'Chest loot missing from your slab', note: 'Newest colosseum first.', items: [...loot].sort((a, b) => b[1] - a[1]).slice(0, 12).map(([raw, w]) => ({ raw, need: 1, label: `${COLO[w - 1][1]} chests` })) } : { type: 'tips', items: [{ title: slab ? 'Chest loot all found' : 'Slab not in this save', text: slab ? 'Every colosseum chest item is already on your slab. Run Whimsical for gold food coupons and godshard.' : 'Open the slab in game to see which chest items you still miss.', tone: slab ? 'good' : undefined }] },
        { type: 'places', title: 'Daily ticket givers', items: [[2, 'Typhoon'], [52, 'Centurion'], [103, 'Lonely_Hunter']].map(([m, id]) => ({ map: m, id: 'npc:' + id, icon: 'TixCol', state: 'open', note: id === 'Typhoon' ? 'Stores up to 3 tickets' : 'After finishing the NPC quests' })) },
      ] };
    },
    sources: ['https://idleon.wiki/wiki/Colosseum', 'https://www.digitaltq.com/wiki/idleon/world-6-whimsical-colosseum'],
  },
  {
    id: 'poppy', name: 'Poppy the Kangaroo', world: 2, icon: 'Fish1', tagline: 'A fishing idle game in The Oasis', books: [],
    how: [
      { title: 'Get there', icon: 'Quest87', text: 'Buy the Secret Map from the YumYum Grotto shop, climb to the top of Dessert Dunes and hold the map on the palm tree. After one visit you can teleport to The Oasis.' },
      { title: 'Bluefin', icon: 'Fish9', text: 'Fish only turn into currency while her menu is open. Unlock all bluefin upgrades. Fishy Discount and Fisheroo Investing first.' },
      { title: 'Shiny fish', icon: 'XP', text: 'Claim shiny fish until you own all six colours. Each multiplies bluefin caught, and more of one colour keeps adding slowly.' },
      { title: 'Tar Pit', icon: 'Fish8', text: 'Opens with the first Megafish, through the top left corner. Bonus Catching to 72 and Mongo Multipliers to 80, then Super Tarbait and Tarrific Resets.' },
      { title: 'When to reset', icon: 'ClassIcons45', text: 'Keep buying Fisheroo Investing and Tarrific Resets until the next level takes over a day, then take Greatest Catch for a Megafish. If it stays out of reach for a week, use Fisheroo Reset.' },
      { title: 'Spend spirals', icon: 'Trophy1', text: 'Early: blue 1, yellow 5, green 1, red 1, black 5. Once yellow is 100 and black 250, put new points in blue, green and red at 1, 1 and 4.' },
    ],
    summary(x) {
      if (!(x.num(x.o[280]) > 0)) return LOCK('Secret Map, then The Oasis in World 2');
      const p = x.num(x.o[290]), m = x.num(x.o[279]);
      return { headline: p ? `${x.fmt(p)} points unspent` : `${m} Megafish`, sub: p ? `${m} Megafish, spend on the spirals` : 'Catch another with Greatest Catch', cur: Math.min(12, m), goal: 12 };
    },
    build(x) {
      if (!(x.num(x.o[280]) > 0)) return { blocks: [{ type: 'places', title: 'How to reach her', items: [{ map: 53, name: 'Dessert Dunes', icon: 'Quest87', note: 'Hold the Secret Map on the palm tree at the top' }, { map: 73, name: 'The Oasis', icon: 'Fish1', note: 'Poppy is here' }] }, { type: 'farm', title: 'Bring this', items: [{ raw: 'Quest87', need: 1, label: 'Secret Map', note: 'YumYum Grotto shop' }] }] };
      const p = x.num(x.o[290]), m = x.num(x.o[279]), caught = x.num(x.o[280]), sp = [0, 1, 2, 3, 4].map((i) => x.num(x.o[291 + i])), late = sp[1] >= 100 && sp[4] >= 250, ratio = late ? [1, 0, 1, 4, 0] : [1, 5, 1, 1, 5], rs = x.sum(ratio);
      const tar = Math.min(8, (m > 0 ? 3 : 0) + (m > 4 ? 3 : 0) + (m > 7 ? 2 : 0)), gain = 10 + (m > 2 ? 5 : 0) + x.num(x.o[302]) + x.num(x.o[277]), bl = x.num(x.o[271]);
      const BN = ['Fishing efficiency', 'Defence', 'Fishing EXP', 'Accuracy', 'Total damage', 'AFK gains', 'Cash'], SH = ['Bluefin 30', 'Bluefin 50', 'Bluefin 100', 'Bluefin 150', 'Bluefin 250', 'Bluefin 500'], cap = (t) => t.replace(/(^| )[a-z]/g, (c) => c.toUpperCase());
      return { blocks: [
        { type: 'stats', items: [
          { label: 'Reset points unspent', value: p, tone: p ? 'gold' : undefined, icon: 'XP' }, { label: 'Points on next reset', value: gain, icon: 'ClassIcons45' }, { label: 'Megafish', value: m, icon: 'Trophy2' },
          { label: 'Bluefin', value: x.fmt(x.num(x.o[267])), sub: 'visit to collect more', icon: 'Fish9' }, { label: 'Tartar fish', value: x.fmt(x.num(x.o[296])), icon: 'Fish8' },
        ] },
        { type: 'tiles', title: p ? `Spend ${x.fmt(p)} points on the spirals` : 'Reset spirals', note: late ? 'Guide split at your stage: blue 1, green 1, red 4.' : 'Guide split: blue 1, yellow 5, green 1, red 1, black 5.', size: 'l', items: SPIRAL.map((n, i) => ({ icon: ['Fish9', 'XP', 'Cash', 'Trophy1', 'Fish8'][i], name: n, top: x.fmt(sp[i]), bottom: p && ratio[i] ? `+${Math.floor((p * ratio[i]) / rs)}` : '', state: i > 2 && m < 3 ? 'locked' : p && ratio[i] ? 'ready' : 'open', note: i > 2 && m < 3 ? 'Opens with the 3rd Megafish' : `Level ${sp[i]}` })) },
        { type: 'places', title: 'Where', items: [{ map: 73, name: 'The Oasis', icon: 'Quest87', note: 'Teleport from the world map after the first visit' }] },
        { type: 'tiles', title: 'Bluefin upgrades', note: 'Opened by total fish caught.', size: 'l', items: POPPY.map((u, i) => ({ icon: POPI[i], name: cap(u[0]), top: x.num(x.o[268 + i]), state: i && caught < u[2] ? 'locked' : [4, 9].includes(i) ? 'next' : 'open', note: i && caught < u[2] ? `Opens at ${x.fmt(u[2])} fish caught` : POPN[i] })) },
        { type: 'tiles', title: 'Tar Pit', size: 'l', items: TAR.map((u, i) => { const v = x.num(x.o[297 + i]), lim = { 1: 72, 6: 80 }[i]; return { icon: TARI[i], name: cap(u[0]), top: v, cur: lim ? Math.min(v, lim) : undefined, goal: lim, state: i >= tar ? 'locked' : lim ? (v >= lim ? 'done' : 'next') : [4, 5].includes(i) ? 'next' : 'open', note: i >= tar ? `Opens with Megafish ${i < 3 ? 1 : i < 6 ? 5 : 8}` : `${TARN[i]}${lim ? `. Guide goal ${lim}` : ''}` }; }) },
        { type: 'tiles', title: 'Shiny fish', note: 'Owned of each colour, weakest multiplier first. All six should be above zero.', size: 'm', items: SH.map((n, i) => { const v = x.num(x.o[281 + i]), b = [30, 50, 100, 150, 250, 500][i]; return { icon: 'Fish' + (i + 1), name: `Shiny ${i + 1}`, top: x.fmt(v), bottom: `${r2(1 + (b * Math.log(Math.max(1, v))) / 100)}x`.slice(0, 8), state: v > 0 ? 'open' : 'next', note: v > 0 ? 'Multiplies bluefin caught' : 'None yet' }; }) },
        { type: 'tiles', title: 'Megafish', size: 'm', items: MEGA.map((t, i) => ({ icon: 'Trophy2', name: t, top: i + 1, state: m > i ? 'done' : m === i ? 'next' : 'locked', note: m > i ? 'Owned' : 'Earn with Greatest Catch' })) },
        { type: 'tiles', title: 'Account bonuses', note: `Bonuses from Poppy level ${bl}. Each level raises the next one in line.`, size: 'm', items: BN.map((n, i) => ({ icon: ['ClassIcons45', 'EquipmentShirts1', 'XPskill', 'EquipmentBows1', 'EquipmentSword1', 'Timecandy1', 'Cash'][i], name: n, top: Math.max(0, Math.ceil((bl - i) / 7)), state: bl > i ? 'open' : 'locked', note: bl > i ? 'Active' : `Opens at Bonuses from Poppy ${i + 1}` })) },
      ] };
    },
    sources: ['https://gameslikefinder.com/article/idleon-poppy-guide/', 'https://idleon.wiki/wiki/Roo'],
  },
];
