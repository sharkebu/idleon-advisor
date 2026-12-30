// World 4 boards: cooking, kitchens, spices, breeding, arena, lab, rift, tome. Tables come from the game data (ref/itb);
// everything about the player is read from the save.
// [raw, shiny value per level, gene] by world, in save order (passives come from the catalog)
const PET = [[["mushG",3,0],["Pet0",2,2],["frogG",1,7],["beanG",2,3],["mushR",1,0],["slimeG",1,12],["Pet1",2,9],["snakeG",1,20],["carrotO",20,6],["goblinG",2,22],["plank",3,26],["frogBIG",20,9],["Pet2",2,28],["branch",1,22],["acorn",1,33],["poopSmall",1,10],["ratB",1,16]],[["jarSand",1,21],["mimicA",2,1],["crabcake",2,3],["coconut",2,2],["Pet3",1,15],["sandcastle",2,19],["pincermin",1,0],["potato",20,9],["steak",2,13],["Pet4",2,18],["moonman",2,6],["sandgiant",20,11],["snailZ",2,16],["shovelR",1,24],["steakR",2,25],["potatoB",3,16],["Pet5",1,23]],[["sheep",1,8],["flake",2,30],["stache",2,23],["skele",1,15],["Pet6",2,14],["bloque",1,17],["mamoth",2,21],["snowball",1,19],["penguin",2,13],["thermostat",2,8],["glass",3,7],["snakeB",2,23],["Pet7",2,25],["speaker",2,27],["eye",1,24],["ram",1,9],["skele2",1,20],["Pet8",1,27]],[["mushP",1,10],["w4a2",3,11],["w4a3",1,14],["demonP",2,31],["w4b1",2,33],["Pet9",1,32],["w4b2",2,29],["w4b3",1,14],["w4b4",1,31],["w4b5",1,10],["Pet10",2,33],["w4c1",2,6],["w4c2",1,12],["w4c3",2,25],["w4c4",2,33],["Pet11",2,32]]];
const GENE = [["Fighter",0],["Defender",0],["Forager",1],["Fleeter",1],["Breeder",2],["Shiny",3],["Mercenary",0],["Boomer",0],["Sniper",0],["Amplifier",0],["Tsar",0],["Rattler",0],["Cursory",0],["Fastidious",1],["Flashy",1],["Opticular",1],["Monolithic",1],["Alchemic",1],["Badumdum",1],["Defstone",0],["Targeter",1],["Looter",1],["Refiller",1],["Eggshell",1],["Lazarus",0],["Trasher",1],["Miasma",1],["Converter",1],["Heavyweight",0],["Fastihoop",0],["Ninja",0],["Superboomer",0],["Peapeapod",0],["Borger",1]];
// [name, first forage requirement, battle name, toughest enemy raw, enemies, total enemy HP]
const TERR = [["Grasslands",5,"The Grass Gang","beanG",3,90],["Jungle",20,"The Carrot Crew","carrotO",4,290],["Encroaching Forest",100,"Big Boy Plank and the Gs","plank",3,900],["Tree Interior",250,"Branchial Heirarchy","branch",4,2200],["Stinky Sewers",1000,"Dr. Def, phD MD","poopBig",2,5010],["Desert Oasis",2000,"Confetti Cake Brigade","crabcake",5,12000],["Beach Docks",5000,"The Giant Grumblo","rocky",1,40000],["Coarse Mountains",10000,"The Beach Boys","coconut",4,120000],["Twilight Desert",20000,"The Sands of Time","babaHour",3,160000],["The Crypt",30000,"The Dungeoneering Duo","snakeZ",2,700000],["Frosty Peaks",50000,"The Stray Flock","sheep",5,1800000],["Tundra Outback",100000,"The Permafrost Brothers","bloque",2,2400000],["Crystal Caverns",250000,"The Coolest Beats","iceknight",3,8000000],["Pristalle Lake",500000,"The Cursed Shepherd Boy","skele2",5,27000000],["Nebulon Mantle",800000,"The Blue Jeans Group","demonP",4,50000000],["Starfield Skies",1250000,"The Big Fissure Wurm","w4b5",1,10000000],["Shores of Eternity",1500000,"Calamity Clammies","w4c1",2,50000000],["Molten Bay",3000000,"The Suggma Ballers","w5a1",4,160000000],["Smokey Lake",5000000,"The Juicer Gang","w5b3",4,240000000],["Wurm Catacombs",10000000,"The Ultrawurm et All","w5c2",5,450000000],["Spirit Fields",15000000,"The Dihydrogen Monoxiders","w6a1",3,600000000],["Bamboo Forest",50000000,"Mama Mia and the Babbies","w6b3",5,1700001000],["Lullaby Airways",100000000,"Mr Johnson's Pottery Class","w6c1",5,3200000000],["Dharma Mesa",300000000,"Green Eggs and BLAM","w6d1",2,5000000000],["Shallow Shoals",500000000,"The Doodling School","w7a2",5,125000000000],["Murky Trenches",1000000000,"The Koi Gee Biv Crew","w7b1",4,400000000000]];
const ARENA = [[2,"unlocks 3rd mob battle slot",0],[5,"+25% library vip membership",0],[8,"1.20x total damage",0],[12,"new post office upgrade crate",0],[15,"unlocks 4th mob battle slot",0],[20,"1.5x monster cash",0],[25,"new post office upgrade crate",0],[35,"-50% kitchen upgrade costs",0],[50,"unlocks 5th mob battle slot",0],[65,"new post office upgrade crate",0],[80,"+60% library vip membership",0],[100,"can equip 3rd large bubble",0],[125,"unlocks 6th mob battle slot",0],[150,"+20% line width for all players",0],[175,"2x monster cash",0],[200,"1.40x total damage",0],[5,"1.25x grey dna from trashing",1],[10,"5x orion feather gains",1],[15,"+25% research exp gains",1],[20,"1.30x total spelunking pow",1],[25,"+10% hourly lumi gains",1],[35,"10x cooking speed",1],[50,"1.25x grey dna from trashing",1],[60,"4x poppy fish gains",1],[70,"1.50x total spelunking pow",1],[85,"35% research exp gains",1],[100,"3x bubba meat gains",1],[125,"1.25x grey dna from trashing",1],[150,"20x cooking speed",1],[175,"1.25x grey dna from trashing",1],[200,"+25% hourly lumi gains",1],[250,"1.20x class exp",1]];
// [name, x, y, item, qty, meal, plates, spice, qty, short effect]
const JEWEL = [["Amethyst Rhinestone",76,134,"Quest66",5,1,2000,0,200,"Boosts Meal Cooking speed"],["Purple Navette",164,412,"Quest35",5,3,2000,1,200,"Bolsters 'Animal Farm'"],["Purple Rhombol",163,218,"Timecandy1",10,5,2000,2,200,"Boosts Lab EXP gain"],["Sapphire Rhinestone",246,110,"Quest15",10,7,5000,3,400,"Trims up a construction slot"],["Sapphire Navette",277,394,"TreeInterior1b",25,9,5000,4,400,"Boosts all stats"],["Sapphire Rhombol",470,294,"Sewers1b",30,11,5000,5,400,"Emits a 'Line Width' Aura"],["Sapphire Pyramite",490,112,"Quest38",2,13,5000,6,400,"Automatically levels up kitchens"],["Pyrite Rhinestone",552,163,"DesertA1b",50,15,10000,7,1500,"Bolsters 'No Bubble Left Behind'"],["Pyrite Navette",646,407,"EquipmentPants19",2,17,10000,8,1500,"Boosts 'non-consume' chance"],["Pyrite Rhombol",680,319,"DesertA3b",50,19,10000,9,1500,"Boosts mainframe connection range"],["Pyrite Pyramite",847,105,"DesertC2b",50,21,10000,10,1500,"Boosts player damage"],["Emerald Rhinestone",998,404,"BabaYagaETC",1,23,25000,11,5000,"Reduces egg incubation time"],["Emerald Navette",1079,233,"SnowA2a",80,25,25000,12,5000,"Boosts player efficiency"],["Emerald Rhombol",1085,121,"SnowB2a",120,27,25000,13,5000,"Bolsters 'Fungi Finger Pocketer'"],["Emerald Pyramite",1167,390,"SnowC4a",150,29,25000,14,5000,"Boosts Meal Cooking speed"],["Emerald Ulthurite",1300,208,"GalaxyA2b",200,31,25000,15,5000,"Boosts Shiny Mob level up rate"],["Black Diamond Rhinestone",1365,100,"GalaxyC1b",300,33,100000,15,10000,"Bolsters meals"],["Black Diamond Ulthurite",1389,408,"Critter10A",10000,35,100000,16,10000,"Bolsters 'Unadulterated Banking Fury'"],["Pure Opal Rhinestone",1619,203,"SpiA1",3000000,53,1000000,20,10000,"Bolsters 'Slab Sovereignty'"],["Pure Opal Navette",1846,410,"SpiB2b",1000,58,10000000,21,10000,"Boosts entire Lab"],["Pure Opal Rhombol",2040,96,"Critter11A",5000,62,100000000,22,10000,"Bolsters 'Depot Studies PhD'"],["Deadly Wrath Jewel",1815,96,"SpiB2b",1000,58,10000000,21,10000,"Boosts entire Lab"],["North Winds Jewel",1728,421,"SpiB2b",1000,58,10000000,21,10000,"Boosts entire Lab"],["Eternal Energy Jewel",2042,410,"SpiB2b",1000,58,10000000,21,10000,"Boosts entire Lab"]];
const CHIP = [["Grounded Nanochip","Copper",20000,0,100,0,100,"Boosts total defence"],["Grounded Motherboard","OakTree",30000,1,100,0,100,"Boosts total movement speed"],["Grounded Software","Fish1",20000,3,100,1,100,"Boosts total accuracy"],["Grounded Processor","DesertA1",10000,4,100,1,100,"Boosts total drop rate"],["Potato Chip","Bug1",20000,6,100,2,100,"Boosts attack speed"],["Conductive Nanochip","StumpTree",100000,9,100,3,100,"Boosts lab exp gain"],["Conductive Motherboard","Gold",100000,12,100,4,100,"Boosts mainframe line width"],["Conductive Software","Critter2",10000,15,100,4,100,"Boosts Fighting AFK gain rate"],["Conductive Processor","Bug5",100000,18,100,5,100,"Boosts Skilling AFK gain Rate"],["Chocolatey Chip","CraftMat8",200000,21,100,6,100,"Chance for Crystal Mob revival"],["Galvanic Nanochip","SnowC1",100000,24,100,7,100,"Boosts Mob respawn rate"],["Galvanic Motherboard","Fish5",250000,27,100,8,100,"Boosts skilling efficiency"],["Galvanic Software","Dementia",300000,29,100,9,100,"Boosts total damage"],["Galvanic Processor","GalaxyB2",100000,31,100,10,100,"Boosts base skilling efficiency"],["Wood Chip","Tree8",250000,33,100,11,100,"Boosts multikill"],["Silkrode Nanochip","CraftMat10",2000000,35,100,12,100,"Bolsters active star signs"],["Silkrode Motherboard","Soul5",2000000,37,100,13,100,"Bolsters equipped trophy"],["Silkrode Software","Bug8",2000000,39,100,13,100,"Bolsters equipped keychain"],["Silkrode Processor","Critter10",2000000,41,100,14,100,"Bolsters equipped pendant"],["Poker Chip","CraftMat14",2000000,43,100,14,100,"Bolsters equipped Weapon"],["Omega Nanochip","Bug8",10000000,45,100,15,100,"Bolsters an equipped card"],["Omega Motherboard","Fish8",10000000,47,100,16,100,"Bolsters an equipped card"]];
const LABB = [["Animal Farm",91,353],["Wired In",250,310],["Gilded Cyclical Tubing",356,147],["No Bubble Left Behind",450,220],["Killer's Brightside",538,362],["Shrine World Tour",651,200],["Viaduct of the Gods",753,113],["Certified Stamp Book",824,377],["Spelunker Obol",945,326],["Fungi Finger Pocketer",990,148],["My 1st Chemistry Set",1177,163],["Unadulterated Banking Fury",1300,380],["Sigils of Olden Alchemy",400,390],["Viral Connection",1430,265],["Artifact Attraction",1530,105],["Slab Sovereignty",1630,365],["Spiritual Growth",1790,250],["Depot Studies PhD",1950,195]];
const PUP = [["No Upgrade Selected",null,100],["Gene Splicing",0,20],["Egg Capacity",3,5],["Breedability Mobs",6,10],["Fence Extension",11,10],["Rarity of the Egg",14,10],["Blooming Axe",20,10],["Pastpresent Brood",25,5],["Paint Bucket",30,100],["Overwhelmed Golden Egg",35,20],["Failsafe Restitution Cloud",40,25],["Shattershell Iteration",45,10],["Grand Martial of Shinytown",62,300]];
const RIFTB = [[5,"Trap Box Vacuum"],[10,"Infinite Stars"],[15,"Skill Mastery"],[20,"Eclipse Skulls"],[25,"Stamp Mastery"],[30,"Eldritch Artifact"],[35,"Vial Mastery"],[40,"Construct Mastery"],[45,"Ruby Cards"],[50,"Killroy Prime"],[55,"Sneak Mastery"],[60,"Cooking Mastery"]];

const SPICE_MEALS = [0, 3, 5, 8, 10, 13, 15, 19, 20, 23, 27, 31, 33, 37, 41, 45, 48, 50, 53, 56, 58, 60, 63, 66, 70, 73];
const SLOT_ODDS = [1, 0.2, 0.1, 0.05, 0.02, 0.01, 0.004, 0.001, 0.0005, 0.0003];
const ARENA_WAVES = ARENA.filter((a) => !a[2]);
const CRUCIBLE = ARENA.filter((a) => a[2]);
const WIKI = 'https://idleon.wiki/wiki/', GLF = 'https://gameslikefinder.com/article/idleon-breeding-guide/';
const SKILL_NAMES = ['Mining', 'Smithing', 'Chopping', 'Fishing', 'Alchemy', 'Catching', 'Trapping', 'Construction', 'Worship', 'Cooking', 'Breeding', 'Laboratory', 'Sailing', 'Divinity', 'Gaming', 'Farming', 'Sneaking', 'Summoning', 'Spelunking', 'Research'];

// ---- small helpers
const spiceId = (k) => 'spice:CookingSpice' + k;
const terrName = (k) => TERR[k]?.[0] || 'Unknown territory';
const mob = (x, raw, name) => ({ id: 'monster:' + raw, name: x.w.ref('monster:' + raw)?.name || name || raw });
const spiceHave = (x, k) => Math.max(0, x.num(x.s.Meals?.[3]?.[k]));
export const mealLv = (x, i) => x.num(x.s.Meals?.[0]?.[i]);
const plates = (x, i) => Math.max(0, x.num(x.s.Meals?.[2]?.[i]));
const meals = (x) => x.w.WORLD.meals || [];
export const mealName = (x, i) => meals(x)[i]?.name || 'Unknown meal';
export const mealId = (i) => 'meal:CookingM' + i;
const lvls = (x, k) => x.sum(x.chars.map((c) => Math.max(0, c.lv(k))));
export const territories = (x) => Math.min(TERR.length, Math.max(0, x.num(x.o[85])));
const big = (x, v) => (v >= 1e15 ? v.toExponential(1).replace('e+', 'e') : x.fmt(v));
const dead = (title, text) => ({ blocks: [{ type: 'tips', title, items: [{ title: 'Not open in this save', text, tone: 'warn' }] }] });
const cookOpen = (x) => x.list(x.s.Meals?.[0]).some((v) => x.num(v) > 0);
const breedOpen = (x) => Array.isArray(x.s.Breeding) && x.chars.some((c) => c.lv(11) > 0);
const labOpen = (x) => Array.isArray(x.s.Lab?.[0]) && x.chars.some((c) => c.lv(12) > 0);
const day = (t) => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const pct = (v) => (v >= 0.995 ? '100%' : v >= 0.1 ? Math.round(v * 100) + '%' : (v * 100).toFixed(1) + '%');
const memo = new WeakMap();
const keep = (x, key, f) => {
  if (!x.s || typeof x.s !== 'object') return f();
  let m = memo.get(x.s);
  if (!m) memo.set(x.s, (m = {}));
  return (m[key] ??= f());
};

// ---- cooking
// The pool a spice mix can produce, lowest meal first (game: PossibleRecipes2).
const pool = (sp) => {
  const out = sp.map((k) => SPICE_MEALS[k]), t0 = sp.reduce((a, b) => a + b, 0);
  const t = t0 < 71 ? Math.min(55, t0) : t0 < 87 ? Math.min(65, t0 - 14) : t0 - 22;
  if (t > 0.5) {
    const band = Math.min(sp.length, 3);
    for (let i = 0; i < band; i++) {
      const m = Math.min(73, Math.max(0, t + i - Math.floor((band - 1) / 2)));
      if (!out.includes(m) && !SPICE_MEALS.includes(m)) out.push(m);
    }
  }
  return out.sort((a, b) => a - b);
};
// Chance to learn `target` from one finished cook at a fire level, rolled from the top meal down.
const chance = (p, target, known, luck, fire) => {
  let miss = 1;
  for (let i = p.length - 1; i >= 0; i--) {
    const o = Math.min(1, (SLOT_ODDS[i] || 0) * (known[p[i]] ? 1 : luck * Math.pow(1.5, fire)));
    if (p[i] === target) return miss * o;
    miss *= 1 - o;
  }
  return 0;
};
const fireReq = (x, p) => { const top = p[p.length - 1]; return 2 * x.num(meals(x)[Math.min(66, top)]?.req, 1) * Math.pow(25, Math.max(0, top - 66)); };
const luckOf = (lv) => 1 + Math.pow(5 * Math.max(0, lv), 0.85) / 100;
const kitchens = (x) => x.list(x.s.Cooking).map((k, i) => ({ i, st: x.num(k?.[0]), meal: x.num(k?.[1]), sp: [2, 3, 4, 5].map((j) => x.num(k?.[j], -1)).filter((v) => v >= 0), speed: x.num(k?.[6]), fire: x.num(k?.[7]), luck: x.num(k?.[8]) })).filter((k) => k.st > 0);
const bestLuck = (x) => kitchens(x).reduce((a, k) => (k.luck > a.luck ? k : a), { i: 0, luck: 0 });
const locked = (x) => meals(x).map((m, i) => i).filter((i) => !(mealLv(x, i) > 0));
// Cheapest mix for every unknown meal: fewest missing spices first, then the least fire to reach 90% (or the best chance by fire 25).
const recipeBook = (x) => keep(x, 'recipes', () => {
  const want = locked(x), out = {}, luck = luckOf(bestLuck(x).luck), known = meals(x).map((m, i) => mealLv(x, i) > 0), n = TERR.length;
  const set = new Set(want), have = TERR.map((_, k) => spiceHave(x, k) >= 1);
  const tryMix = (sp) => {
    let p = null, miss = -1;
    const t0 = sp.reduce((a, b) => a + b, 0), hit = sp.some((k) => set.has(SPICE_MEALS[k]));
    const t = t0 < 71 ? Math.min(55, t0) : t0 < 87 ? Math.min(65, t0 - 14) : t0 - 22;
    if (!hit && !set.has(t) && !set.has(t - 1) && !set.has(t + 1) && !set.has(73)) return;
    p = pool(sp);
    for (const m of p) {
      if (!set.has(m)) continue;
      if (miss < 0) miss = sp.filter((k) => !have[k]).length;
      const b = out[m];
      if (b && b.miss < miss) continue;
      const top = Math.max(...p), req = fireReq(x, p);
      if (b && b.miss === miss && b.top < top && b.fire <= 1) continue;
      let fire = 0, c = 0, bestC = -1, bestF = 1;
      for (let f = 1; f <= 25 && !fire; f++) { c = chance(p, m, known, luck, f); if (c >= 0.9) fire = f; if (c > bestC) { bestC = c; bestF = f; } }
      const sure = fire > 0, at = fire || bestF, work = req * Math.pow(3, at - 1) / Math.max(1e-9, sure ? 1 : bestC * bestC * bestC);
      if (!b || miss < b.miss || work < b.work || (work === b.work && sp.length < b.sp.length)) out[m] = { sp: [...sp], p, miss, work, top, fire: at, c1: chance(p, m, known, luck, 1), c: sure ? c : bestC };
    }
  };
  if (!want.length) return out;
  for (let a = 0; a < n; a++) {
    tryMix([a]);
    for (let b = a + 1; b < n; b++) {
      tryMix([a, b]);
      for (let c = b + 1; c < n; c++) { tryMix([a, b, c]); for (let d = c + 1; d < n; d++) tryMix([a, b, c, d]); }
    }
  }
  return out;
});
const spicePart = (x, k, qty = 1) => ({ id: x.w.node(spiceId(k)) ? spiceId(k) : undefined, name: terrName(k), icon: '', qty, have: Math.floor(spiceHave(x, k)) });
const effect = (x, i, lv) => { const v = x.num(meals(x)[i]?.base) * lv; return String(meals(x)[i]?.eff || '').replace('{', v >= 100 ? x.fmt(Math.round(v)) : String(+v.toFixed(2))); };
// Plates for the next level of a meal, with the save's own discounts.
export const mealDiscount = (x) => (x.num(x.s.AchieveReg?.[233]) === -1 ? 1 / 1.1 : 1)
  * Math.max(0.001, Math.pow(x.num(x.s.WeeklyBoss?.d_33) === -1 ? 0.58 : 0.8, Math.min(x.num(x.o[193]), x.num(x.s.Dream?.[11]))));
export const plateCost = (lv) => Math.pow(10, 22 * Math.floor((lv + 1000) / 1111)) * (10 + lv + lv * lv) * Math.pow(1.2 + 0.05 * lv, lv) * Math.pow(1 + 0.4 * Math.floor((lv + 1000) / 1111), lv);
const work = (x, i, lv, have) => Math.max(0, plateCost(lv) * mealDiscount(x) - have) * x.num(meals(x)[i]?.req, 1);
export const unlockedMeals = (x) => meals(x).map((m, i) => ({ i, lv: mealLv(x, i), have: plates(x, i) })).filter((m) => m.lv > 0);
const rankMeals = (x) => unlockedMeals(x).map((m) => ({ ...m, w: work(x, m.i, m.lv, m.have) })).sort((a, b) => a.w - b.w);
// How many levels the cooking spent on one level of meal `top` would buy on the other meals.
const swap = (x, top) => {
  let budget = work(x, top, mealLv(x, top), plates(x, top)), n = 0;
  const cap = mealLv(x, top), d = mealDiscount(x), l = unlockedMeals(x).filter((m) => m.i !== top && m.lv < cap).map((m) => ({ ...m, w: work(x, m.i, m.lv, m.have) }));
  while (n < 3000) {
    let b = null;
    for (const m of l) if (m.lv < cap && (!b || m.w < b.w)) b = m;
    if (!b || b.w > budget) break;
    budget -= b.w; b.have = Math.max(0, b.have - plateCost(b.lv) * d); b.lv++; b.w = work(x, b.i, b.lv, b.have); n++;
  }
  return n;
};
const cookingNow = (x) => { const c = {}; kitchens(x).filter((k) => k.st === 2).forEach((k) => (c[k.meal] = (c[k.meal] || 0) + 1)); return Object.entries(c).sort((a, b) => b[1] - a[1]).map(([i, n]) => ({ i: +i, n })); };
const nodeMulti = (n) => 1 + n / (n + 5);
// Equinox dream 18 (use 100,000 ladles in one go) is unfinished and among the open dreams: the first min(5, Dream[2]) unfinished ones
const ladleDream = (x) => {
  if (!x.s.WeeklyBoss || x.num(x.s.WeeklyBoss.d_18) === -1) return false;
  const deep = x.num(x.s.Research?.[0]?.[86]) >= 1, n = Math.max(0, Math.min(5, x.num(x.s.Dream?.[2])));
  return (x.C.clouds || []).map((c, i) => i).filter((i) => x.num(x.s.WeeklyBoss['d_' + i]) !== -1 && (i < 36 || deep)).slice(0, n).includes(18);
};

const cooking = {
  id: 'cooking', name: 'Cooking meals', world: 4, icon: 'ClassIcons51', tagline: 'Every plate is a permanent account bonus', ladder: 'cooking', books: ['cooking'],
  how: [
    { title: 'Learn a meal', text: 'Put spices in a kitchen, switch it to New Recipe and let the fire burn. Each mix has a fixed pool: one meal per spice, plus up to three meals set by the sum of the spice numbers.', icon: 'Spice0' },
    { title: 'Fire, then finish', text: 'A finished cook rolls the pool from the top meal down. Unknown meals get kitchen Luck and x1.5 per fire level, and each fire level takes 3x the last. Finish only after the kitchen shows fire LV 1.', icon: 'ClassIcons51' },
    { title: 'Use the lucky kitchen', text: 'Luck levels multiply the odds of unknown meals only. Cook recipes in the kitchen with the highest Luck. Known meals keep their base odds.', icon: 'ClassIcons51' },
    { title: 'New spices first', text: 'A spice cooked alone gives its own meal. Winning one more territory therefore opens one near-certain meal, plus the meals that need a higher spice sum.', icon: 'Genetic0' },
    { title: 'Level wide', text: 'Plates per level climb steeply, so the next level of a leading meal can cost more cooking than many levels elsewhere. Total levels feed the Tome and the Voidwalker talent Blood Marrow.', icon: 'ClassIcons51' },
    { title: 'Plate milestones', text: 'Level 11 counts for the Diamond Chef bubble and level 30 for the Fluoride atom. Both multiply cooking speed per meal, so take a fresh meal to 30 at once.' },
    { title: 'Ladles', text: 'Each Cooking Ladle pushes every kitchen 1 hour ahead. Set the kitchens first, then use the stack. Characters AFK in the kitchen earn ladles.', icon: 'Ladle' },
  ],
  summary(x) {
    if (!cookOpen(x)) return { headline: 'Locked', sub: 'Opens in the World 4 town', locked: true };
    const n = unlockedMeals(x).length, l = locked(x).length;
    return { headline: `${n} meals known`, sub: l ? `${l} left to unlock, ${x.fmt(x.sum(x.s.Meals[0]))} total levels` : `${x.fmt(x.sum(x.s.Meals[0]))} total levels`, cur: n, goal: meals(x).length };
  },
  build(x) {
    if (!cookOpen(x)) return dead('Cooking', 'Cooking opens in Outer World Town (World 4). Cook the first recipe with Grasslands spice.');
    const book = recipeBook(x), want = locked(x), now = want.filter((i) => book[i] && !book[i].miss).sort((a, b) => book[b].c - book[a].c), later = want.filter((i) => book[i] && book[i].miss), bl = bestLuck(x), ks = kitchens(x);
    const ranked = rankMeals(x), cur = cookingNow(x)[0], top = ranked[ranked.length - 1], cheap = ranked[0], tn = territories(x);
    const rec = (i) => {
      const r = book[i], need = r.sp.filter((k) => spiceHave(x, k) < 1), odds = r.fire > 1 ? `${pct(r.c1)} at fire LV 1, ${pct(r.c)} at fire LV ${r.fire}.` : `${pct(r.c)} at fire LV 1.`, rest = r.p.filter((m) => m !== i).map((m) => mealName(x, m));
      return { id: mealId(i), state: r.miss ? 'locked' : 'ready', parts: r.sp.map((k) => spicePart(x, k)),
        note: `${r.miss ? `Needs ${need.map(terrName).join(' and ')} spice. Then ` : ''}${odds} Gives ${effect(x, i, 1)} per level.${rest.length ? ` Same pool: ${rest.join(', ')}.` : ''}` };
    };
    const blocks = [], steps = [];
    if (now.length) steps.push({ title: `Set kitchen ${bl.i + 1} to New Recipe for ${mealName(x, now[0])}`, text: `Spices: ${book[now[0]].sp.map(terrName).join(' + ')}. Kitchen ${bl.i + 1} has the most Luck (LV ${bl.luck}, x${luckOf(bl.luck).toFixed(1)}). Finish at fire LV ${book[now[0]].fire}.${now.length > 1 && ks.length > 1 ? ` Run ${now.slice(1, 4).map((i) => mealName(x, i)).join(', ')} in the next kitchens.` : ''}`, state: 'ready', minutes: 5 });
    if (!now.length && later.length) steps.push({ title: `Win the ${terrName(tn)} territory for the next spice`, text: 'No recipe is left for the spices you own. The Spice territories board has the fight and the team.', state: 'next' });
    if (cur && cheap && cheap.i !== cur.i) {
      const n = swap(x, cur.i);
      if (n > 1) steps.push({ title: `Move kitchens off ${mealName(x, cur.i)} and start with ${mealName(x, cheap.i)}`, text: `${cur.n} of ${ks.length} kitchens cook ${mealName(x, cur.i)} (LV ${mealLv(x, cur.i)}). The cooking its next level needs would buy about ${n >= 3000 ? '3,000+' : x.fmt(n)} levels on your other meals.`, state: 'ready', minutes: 5 });
    }
    const under = unlockedMeals(x).filter((m) => m.lv < 30);
    if (under.length) steps.push({ title: `Take ${under.length} meal${under.length > 1 ? 's' : ''} to level 30`, text: under.slice(0, 6).map((m) => `${mealName(x, m.i)} ${m.lv}`).join(', ') + '.', state: 'next' });
    if (ladleDream(x)) { const lh = x.num(x.own('Ladle').total); steps.push({ title: 'Save ladles for the Equinox dream', text: `${x.fmt(lh)} of 100,000 ladles owned. The open dream wants 100,000 used in one go, so keep one stack whole${lh >= 1e5 ? ': set the kitchens, then hold the stack down' : ''}.`, state: lh >= 1e5 ? 'ready' : 'next', items: ['Ladle'] }); }
    else steps.push({ title: 'Use spare ladles after the kitchens are set', text: 'Each one is 1 hour for every kitchen.', state: 'open', items: ['Ladle'] });
    blocks.push({ type: 'steps', title: 'Do next', items: steps });
    blocks.push({ type: 'stats', items: [
      { label: 'Meals known', value: `${meals(x).length - want.length} / ${meals(x).length}`, icon: 'ClassIcons51', tone: want.length ? 'warn' : 'good' },
      { label: 'Total meal levels', value: x.fmt(x.sum(x.s.Meals[0])), sub: 'Tome row, Blood Marrow' },
      { label: 'Recipes ready now', value: now.length, tone: now.length ? 'gold' : '' },
      { label: 'Under level 30', value: under.length, sub: 'Fluoride counts 30+', tone: under.length ? 'warn' : 'good' },
      { label: 'Recipe kitchen', value: `Kitchen ${bl.i + 1}`, sub: `Luck LV ${bl.luck}, x${luckOf(bl.luck).toFixed(1)} odds` },
    ] });
    blocks.push({ type: 'recipes', title: 'Recipes you can cook now', note: 'Worked out from the game recipe rule, your spices and your best Luck kitchen. Counts are spices you hold.', items: now.map(rec) });
    blocks.push({ type: 'recipes', title: 'Recipes waiting for a spice', note: `A spice opens when you win its territory fight. You hold ${tn} of ${TERR.length} territories.`, items: later.slice(0, 20).map(rec) });
    const base = ranked.find((m) => m.w > 0)?.w;
    blocks.push({ type: 'table', title: 'Cheapest next levels', note: 'Least cooking first. Cooking is relative to the cheapest meal that still needs plates.', cols: ['Meal', { label: 'Level', num: true }, 'Next level gives', { label: 'Cooking', num: true }],
      rows: ranked.slice(0, 14).map((m) => [{ id: mealId(m.i), name: mealName(x, m.i) }, m.lv, effect(x, m.i, 1), m.w === 0 ? { text: 'Buy now', tone: 'good' } : `x${big(x, +(m.w / base).toFixed(1))}`]) });
    if (top && base && top.w > base * 10) blocks.push({ type: 'tips', items: [{ title: 'Most expensive right now', text: `${mealName(x, top.i)} from ${top.lv} to ${top.lv + 1} takes about ${big(x, top.w / base)} times the cooking of the cheapest level.`, tone: 'warn' }] });
    blocks.push({ type: 'tiles', title: 'All meals', size: 's', note: 'Top: level. Bottom: ribbon rank, or what the recipe needs. Hover for the effect.', items: meals(x).map((m, i) => {
      const lv = mealLv(x, i), r = x.num(x.s.Ribbon?.[28 + i]), b = book[i];
      return { id: mealId(i), name: m.name, top: lv || '', bottom: lv ? (r ? 'R' + r : 'no rib') : b && !b.miss ? 'cook' : 'spice', state: lv >= 30 ? 'done' : lv > 0 ? 'next' : b && !b.miss ? 'ready' : 'locked',
        note: lv ? `${effect(x, i, lv)} before ribbons and other meal bonuses` : b ? `${effect(x, i, 1)} per level. Mix: ${b.sp.map(terrName).join(' + ')}` : `${effect(x, i, 1)} per level` };
    }) });
    return { blocks };
  },
  sources: [WIKI + 'Cooking', 'ref/itb/parsers/world-4/cooking.ts', 'ref/arb/mysite/w4/cooking.py'],
};

// ---- kitchens, cooking mastery, ribbons
const CAT = [['Salty', 200, 0, 'EXP per power of 10 ladles used'], ['Spicy', 1, 1, 'EXP per account Cooking LV above 1000'], ['Sweet', 30, 5, 'EXP per Divorce Cake level above 75'], ['Smoky', 10, 10, 'Chance for higher daily ribbons'], ['Sour', 2, 25, 'EXP per total ribbon rank on meals'], ['Savory', 20, 100, 'EXP per mastery rank']];
const catBonus = (x, t, pts) => {
  const m = CAT[t][1] * pts, lv = x.num(x.s.CookMaster?.[1]?.[0]);
  if (t === 3) return m > 0 ? (m / (25 + m)) * 250 : 0;
  return [x.lavaLog(x.num(x.s.CookMaster?.[1]?.[3])), Math.max(0, lvls(x, 10) - 1000), Math.max(0, mealLv(x, 73) - 75), 0, x.sum(x.list(x.s.Ribbon).slice(28)), lv + 1][t] * m;
};
const kitchen = {
  id: 'kitchens', name: 'Kitchens & mastery', world: 4, icon: 'Ladle', tagline: 'Speed, fire, luck, ribbons and Cooking Mastery', books: [],
  how: [
    { title: 'Three upgrades', text: 'Speed cooks plates, Fire heats new recipes, Luck raises the odds of unknown meals. Each kitchen pays with its own three spices, and all ten kitchens cook at once.' },
    { title: 'Where spices run out', text: 'Kitchen 1 uses the first three territories and kitchen 10 uses Smokey Lake, Wurm Catacombs and Spirit Fields. Low spice there means that territory needs a better mob team.', icon: 'Spice0' },
    { title: 'Total levels matter', text: 'The Emerald Pyramite jewel speeds cooking per 25 kitchen levels, the Overwhelmed Golden Egg breeding upgrade uses every 100, and Cabbage pays per 10 levels in that kitchen.' },
    { title: 'Cooking Mastery', text: 'Opens at Rift 61. Purple points go into six flavours, yellow points into meals: 1 point makes a meal 1.17x, 5 points 1.5x, and it never passes 2x.', icon: 'ClassIcons51' },
    { title: 'Purple points', text: 'Salty pays from ladles you already used, so it is the early EXP flavour. Spicy pays nothing until all characters together pass Cooking LV 1000, Sweet nothing until Divorce Cake is above 75.' },
    { title: 'Ribbons', text: 'The shelf has 28 slots and fills daily. Drag a ribbon onto a meal to apply it for good, or onto one of the same rank to combine them. Highest rank is 25.' },
  ],
  summary(x) {
    const k = kitchens(x);
    if (!k.length) return { headline: 'Locked', sub: 'Opens with Cooking in World 4', locked: true };
    return { headline: `${k.length} of 10 kitchens`, sub: `${x.fmt(x.sum(k.map((v) => v.speed + v.fire + v.luck)))} kitchen levels${Array.isArray(x.s.CookMaster?.[1]) ? `, mastery rank ${x.num(x.s.CookMaster[1][0]) + 1}` : ''}`, cur: k.length, goal: 10 };
  },
  build(x) {
    const ks = kitchens(x), blocks = [], steps = [];
    if (!ks.length) return dead('Kitchens', 'Open Cooking in Outer World Town first. The first kitchen is free.');
    const cm = x.s.CookMaster, mOpen = Array.isArray(cm?.[1]) && x.num(x.s.Rift?.[0]) >= 60, shelf = x.list(x.s.Ribbon).slice(0, 28).map((v) => x.num(v)).filter((v) => v > 0);
    const ups = ks.flatMap((k) => [['Speed', k.speed, 2 * k.i], ['Fire', k.fire, 2 * k.i + 1], ['Luck', k.luck, 2 * k.i + 2]].map(([n, lv, sp]) => ({ k: k.i, n, lv, sp, have: spiceHave(x, sp) })));
    const low = [...ups].sort((a, b) => a.lv - b.lv)[0], rank = cm ? x.num(cm[1]?.[0]) : 0, pile = ups.filter((l) => l.n === 'Speed').sort((a, b) => b.have - a.have)[0];
    if (shelf.length) {
      const by = {}; shelf.forEach((r) => (by[r] = (by[r] || 0) + 1));
      const pair = Object.entries(by).find(([, n]) => n > 1), best = Math.max(...shelf);
      const poor = unlockedMeals(x).map((m) => ({ ...m, r: x.num(x.s.Ribbon?.[28 + m.i]) })).filter((m) => m.r < best).sort((a, b) => a.r - b.r);
      steps.push({ title: `Use the ${shelf.length} ribbon${shelf.length > 1 ? 's' : ''} on your shelf`, text: `${pair ? `${pair[1]} are rank ${pair[0]} and can combine. ` : ''}${poor.length ? `Meals below rank ${best}: ${poor.slice(0, 5).map((m) => `${mealName(x, m.i)} R${m.r}`).join(', ')}${poor.length > 5 ? ` and ${poor.length - 5} more` : ''}.` : 'Every meal is at or above these ranks, so combine them upward.'}`, state: 'ready', minutes: 4 });
    }
    if (mOpen) {
      const gain = [0, 1, 2, 4, 5].filter((t) => rank >= CAT[t][2]).map((t) => ({ t, g: (1 + catBonus(x, t, x.num(cm[2]?.[t]) + 1) / 100) / (1 + catBonus(x, t, x.num(cm[2]?.[t])) / 100) })).sort((a, b) => b.g - a.g), idle = gain.filter((v) => v.g <= 1.0001);
      if (gain[0]?.g > 1.0001) steps.push({ title: `Next purple point for EXP: ${CAT[gain[0].t][0]}`, text: `It multiplies Cooking Mastery EXP by ${gain[0].g.toFixed(2)}.${idle.length ? ` A point in ${idle.map((v) => CAT[v.t][0]).join(' or ')} gives nothing yet.` : ''}`, state: 'next', minutes: 1 });
    }
    if (pile) steps.push({ title: `Spend ${terrName(pile.sp)} spice on kitchen ${pile.k + 1} Speed`, text: `${x.fmt(Math.floor(pile.have))} held, your biggest pile that buys Speed. The table below shows the spice of every upgrade.`, state: 'open', minutes: 3 });
    blocks.push({ type: 'steps', title: 'Do next', items: steps });
    blocks.push({ type: 'stats', items: [
      { label: 'Kitchens', value: `${ks.length} / 10`, icon: 'ClassIcons51' }, { label: 'Kitchen levels', value: x.fmt(x.sum(ups.map((u) => u.lv))), sub: 'Speed + Fire + Luck' },
      low && { label: 'Lowest upgrade', value: `${low.n} ${low.lv}`, sub: `Kitchen ${low.k + 1}, pays ${terrName(low.sp)}` },
      mOpen && { label: 'Mastery rank', value: rank + 1, sub: `${x.fmt(x.num(cm[1]?.[1]))} of ${x.fmt(100 * Math.pow(2.5, rank) * Math.pow(5, Math.max(0, rank - 40)))} EXP` },
      { label: 'Ribbon ranks on meals', value: x.fmt(x.sum(x.list(x.s.Ribbon).slice(28))), tone: 'gold' },
      { label: 'Ribbons on the shelf', value: shelf.length, tone: shelf.length ? 'warn' : 'good' },
    ] });
    blocks.push({ type: 'table', title: 'Your kitchens', note: 'Each upgrade: level, the spice it uses, how many you hold. Orange means under 100 held.', cols: ['Kitchen', 'Cooking', 'Speed', 'Fire', 'Luck'],
      rows: ks.map((k) => [`Kitchen ${k.i + 1}`, k.st === 2 ? { id: mealId(k.meal), name: mealName(x, k.meal) } : { text: k.st === 3 ? `Recipe: ${k.sp.map(terrName).join(', ') || 'no spice'}` : 'Idle', tone: 'gold' },
        ...['speed', 'fire', 'luck'].map((f, d) => ({ text: `${k[f]}, ${terrName(2 * k.i + d)} ${x.fmt(Math.floor(spiceHave(x, 2 * k.i + d)))}`, tone: spiceHave(x, 2 * k.i + d) < 100 ? 'warn' : '' }))]) });
    if (mOpen) {
      blocks.push({ type: 'tiles', title: 'Purple points (flavours)', size: 'l', items: CAT.map(([n, , req, d], t) => {
        const p = x.num(cm[2]?.[t]), b = catBonus(x, t, p), unl = rank >= req;
        return { name: n, icon: 'ClassIcons51', top: p + ' pts', bottom: unl ? (b >= 1 ? `+${x.fmt(Math.round(b))}%` : '0%') : 'Lv ' + req, state: !unl ? 'locked' : b > 0 ? 'done' : p > 0 ? 'next' : 'open', note: `${d}.${!unl ? ` Unlocks at mastery level ${req}.` : p > 0 && !b ? ' Your points here do nothing yet.' : ''}` };
      }) });
      blocks.push({ type: 'tiles', title: 'Yellow points (meals)', size: 'm', note: 'The bonus of each meal is multiplied by the number shown.', items: x.list(cm[0]).map((v, i) => ({ i, n: x.num(v) })).filter((v) => v.n > 0 && meals(x)[v.i]).map((v) => ({ id: mealId(v.i), name: mealName(x, v.i), top: v.n, bottom: `x${nodeMulti(v.n).toFixed(2)}`, state: 'done', note: `Next point: x${nodeMulti(v.n + 1).toFixed(2)}` })) });
      blocks.push({ type: 'tips', items: [{ title: 'Unspent points', text: `Each rank adds a purple and a yellow point; events, the Rift Spooker companion, jelly and the research grid add more, which this page does not count. You have spent ${x.sum(x.list(cm[2]).map((v) => x.num(v)))} purple and ${x.sum(x.list(cm[0]).map((v) => x.num(v)))} yellow. Check both counters in Cooking Mastery in the World 4 kitchen.` }] });
    } else blocks.push({ type: 'tips', items: [{ title: 'Cooking Mastery', text: `Opens at Rift 61. You have cleared ${x.num(x.s.Rift?.[0])} rifts.` }] });
    blocks.push({ type: 'tiles', title: 'Ribbon shelf', size: 's', items: shelf.map((r) => ({ name: `Rank ${r} ribbon`, top: 'R' + r, state: 'ready', note: 'Drag it onto a meal, or onto a ribbon of the same rank' })) });
    return { blocks };
  },
  sources: [WIKI + 'Cooking', 'ref/itb/parsers/world-4/cooking.ts', 'ref/itb/components/account/Worlds/World4/Ribbons.jsx'],
};

// ---- mobs: who holds what
const allMobs = (x) => {
  const out = [], put = (r, where, kind) => { if (Array.isArray(r) && r[0] && r[0] !== 'none') out.push({ raw: String(r[0]), gene: x.num(r[1], -1), pow: x.num(r[2]), where, kind }); };
  const fence = Math.min(27, Math.round(5 + Math.max(0, x.num(x.s.Breeding?.[2]?.[4])) + 2 * Math.max(0, x.num(x.s.GemItemsPurchased?.[125]))));
  x.list(x.s.Pets).forEach((r, i) => put(r, i < 27 ? 'the Fenceyard' : i < 27 + 4 * TERR.length ? `${terrName(Math.floor((i - 27) / 4))} slot ${((i - 27) % 4) + 1}` : 'another team', i < fence ? 'fence' : i < 27 ? 'idle' : 'team'));
  x.list(x.s.PetsStored).forEach((r) => put(r, 'mob storage', 'stored'));
  return out;
};
const GI = Object.fromEntries(GENE.map((g, i) => [g[0], i]));
const carriers = (x, g) => PET.flatMap((w, wi) => w.map((p, pi) => ({ raw: p[0], gene: p[2], w: wi, name: x.C.pets?.[wi]?.[pi]?.name || p[0] }))).filter((p) => p.gene === GI[g]);
const bestOf = (x, g, n = 1) => allMobs(x).filter((m) => m.gene === GI[g]).sort((a, b) => b.pow - a.pow).slice(0, n);
// One recipe card per gene: the mobs that carry it, the best copy owned and where it sits.
const teamCards = (x, genes) => { const used = {}; return genes.map((g, i) => {
  const l = bestOf(x, g, 4), k = (used[g] = (used[g] ?? -1) + 1), b = l[k], c = carriers(x, g);
  return { id: 'monster:' + (b?.raw || c[0]?.raw || 'mushG'), name: `${i + 1}. ${g}`, state: b ? 'open' : 'locked', parts: c.slice(0, 4).map((p) => ({ ...mob(x, p.raw), name: p.name })),
    note: b ? `Your ${k ? 'next best' : 'best'}: ${x.fmt(b.pow)} power ${x.w.ref('monster:' + b.raw)?.name || b.raw}, in ${b.where}.` : `You own no ${k ? 'further ' : ''}copy. Breed one of these mobs.` };
}); };
const power = (x) => x.maxOf(allMobs(x).map((m) => m.pow));
const geneOf = (m) => GENE[m?.gene]?.[0] || '';
const teams = (x) => TERR.map((_, t) => [0, 1, 2, 3].map((j) => { const r = x.s.Pets?.[27 + 4 * t + j]; return Array.isArray(r) && r[0] && r[0] !== 'none' ? { raw: String(r[0]), gene: x.num(r[1], -1), pow: x.num(r[2]) } : null; }));
const forage = (x, all, t) => {
  const team = all[t].filter(Boolean), prev = all[t - 1] || [], next = all[t + 1] || [];
  let sp = 0;
  all[t].forEach((m, pos) => {
    if (!m || GENE[m.gene]?.[1] !== 1) return;
    const g = geneOf(m);
    sp += m.pow * (g === 'Forager' ? 2 : g === 'Targeter' && geneOf(prev[pos]) === 'Targeter' ? 5 : g === 'Opticular' && team.every((q) => q.pow <= m.pow) ? 3 : g === 'Borger' && prev.some((q) => geneOf(q) === 'Forager') ? 10 : 1);
  });
  const count = (g, l = team) => l.filter((m) => geneOf(m) === g).length;
  const fight = team.some((m) => GENE[m.gene]?.[1] === 0), uniq = new Set(team.map((m) => m.gene)).size === team.length;
  return sp * (1 + x.num(x.s.UpgVault?.[56]) / 100) * Math.pow(1.3, count('Fleeter')) * Math.pow(1.2, count('Badumdum', [...team, ...prev, ...next])) * Math.pow(1.5, fight ? count('Fastidious') : count('Flashy')) * (count('Miasma') && uniq && team.length === 4 ? 4 : 1);
};
const terrRows = (x) => { const all = teams(x), n = territories(x); return TERR.map(([name, req, battle, foe, cnt, hp], t) => {
  const r = x.list(x.s.Territory?.[t]), rounds = x.num(r[1]), mono = all[t].filter((m) => geneOf(m) === 'Monolithic').length;
  const goal = (req + rounds) * Math.pow(1 + 0.02 / (mono / 5 + 1), rounds), sp = t < n ? forage(x, all, t) : 0;
  return { t, name, battle, foe, cnt, hp, open: t < n, have: spiceHave(x, t), claim: x.num(r[4]) + x.num(r[6]) + x.num(r[8]), cur: x.num(r[0]), goal, rounds, sp, hours: sp > 0 ? Math.max(0, goal - x.num(r[0])) / sp : null, team: all[t].filter(Boolean) };
}); };
const hrs = (h) => (h < 1 ? 'under 1h' : h < 48 ? `${Math.round(h)}h` : h < 4000 ? `${Math.round(h / 24)}d` : 'months');
const inAbout = (h) => (h < 1 ? 'in under 1h' : h < 4000 ? `in about ${hrs(h)}` : 'is months away');
const guideTeam = (t, last) => (t <= 2 ? ['Alchemic', 'Alchemic', 'Alchemic', 'Converter'] : t === 3 ? ['Alchemic', 'Miasma', 'Forager', 'Converter'] : t === last ? ['Borger', 'Miasma', 'Flashy', 'Converter'] : ['Borger', 'Miasma', 'Forager', 'Converter']);

const spices = {
  id: 'spices', name: 'Spice territories', world: 4, icon: 'Spice0', tagline: 'Mob teams that gather cooking spices', books: [],
  how: [
    { title: 'Fight, then forage', text: 'Beat a territory once with your fighting mobs and it opens. Then place four mobs there: forager genes fill its bar and every fill gives one spice.', icon: 'Genetic0' },
    { title: 'Claim often', text: 'Each fill makes the next one about 2% dearer on top of the base, and claiming starts that over. Hundreds of unclaimed fills mean you collect far slower than you could.' },
    { title: 'Converter', text: 'One Converter gives a 50% chance to keep the progress when you claim. A second one in a team adds nothing, and placing it resets that territory, so claim first.' },
    { title: 'Miasma is x4', text: 'Miasma makes the whole team forage 4x, but only when no two mobs on the team have the same gene. A team with three equal genes loses it. The x4 is full even from a weak Miasma.' },
    { title: 'Borger chain', text: 'Borger forages 10x when the territory above has at least one Forager gene, however weak. Borger, Miasma, Forager, Converter in every row from Stinky Sewers down feeds the row below.' },
    { title: 'Low rows', text: 'Grasslands to Encroaching Forest fill fast, so three Alchemic (50% chance for 2 spices) and a Converter is the guide setup there.' },
    { title: 'Win the next fight', text: 'Two Peapeapod or Rattler, Looter, Defender and two Refillers. Looter fires a random ability, so the same team can fail and then win: retry, then raise power.' },
  ],
  summary(x) {
    if (!breedOpen(x)) return { headline: 'Locked', sub: 'Opens with Breeding in World 4', locked: true };
    const n = territories(x), c = terrRows(x).filter((r) => r.open && r.claim > 0).length;
    return { headline: `${n} of ${TERR.length} territories`, sub: n < TERR.length ? `Next fight: ${terrName(n)}` : `${c} with spices to claim`, cur: n, goal: TERR.length };
  },
  build(x) {
    if (!breedOpen(x)) return dead('Spice territories', 'Open Breeding in Outer World Town (World 4), then win the Grasslands fight from the Territory tab.');
    const rows = terrRows(x), n = territories(x), nx = rows[n], claim = rows.filter((r) => r.open && r.claim > 0), blocks = [], steps = [], last = n - 1;
    const plain = rows.filter((r) => r.open && r.t > 2 && r.team.length && !(r.team.some((m) => geneOf(m) === 'Miasma') && new Set(r.team.map((m) => m.gene)).size === r.team.length));
    const own = (g) => bestOf(x, g, 99).length, icon = (r) => x.w.ref('monster:' + r.foe)?.icon || '', tid = (r) => (x.w.node(spiceId(r.t)) ? spiceId(r.t) : 'monster:' + r.foe);
    if (claim.length) steps.push({ title: `Claim spices in ${claim.length} territories`, text: `Waiting: ${x.fmt(x.sum(claim.map((r) => r.claim)))}. Most fills: ${[...claim].sort((a, b) => b.rounds - a.rounds).slice(0, 3).map((r) => `${r.name} ${r.rounds}`).join(', ')}.`, state: 'ready', minutes: 4 });
    if (nx) steps.push({ title: `Win ${nx.name} (${nx.battle})`, text: `${nx.cnt} x ${x.w.ref('monster:' + nx.foe)?.name || 'enemies'}, ${x.fmt(nx.hp)} HP in total. Your strongest mob has ${x.fmt(power(x))} power. It opens ${mealName(x, SPICE_MEALS[n])} and recipes with a higher spice sum.`, state: 'next', minutes: 20 });
    if (plain.length) steps.push({ title: `Mix genes in ${plain.length} territories without the Miasma x4`, text: `${plain.slice(0, 5).map((r) => r.name).join(', ')}${plain.length > 5 ? ' and more' : ''}. You own ${own('Miasma')} Miasma, ${own('Borger')} Borger, ${own('Forager')} Forager, ${own('Converter')} Converter. Start with ${[...plain].sort((p, q) => p.have - q.have).slice(0, 3).map((r) => `${r.name} (${x.fmt(Math.floor(r.have))} in stock)`).join(', ')}.`, state: 'next', minutes: 30 });
    blocks.push({ type: 'steps', title: 'Do next', items: steps });
    blocks.push({ type: 'stats', items: [
      { label: 'Territories', value: `${n} / ${TERR.length}`, tone: n < TERR.length ? 'warn' : 'good' }, { label: 'Spices to claim', value: x.fmt(x.sum(claim.map((r) => r.claim))), tone: claim.length ? 'gold' : '' },
      { label: 'Daily claims used', value: x.resetPassed ? 'Reset' : x.num(x.o[100]), sub: 'Base limit 100' }, { label: 'Strongest mob', value: x.fmt(power(x)), sub: 'power' },
    ] });
    blocks.push({ type: 'tiles', title: 'Spice map', size: 'm', note: 'Picture: the mob you fight there. Top: spices waiting. Bottom: spices in stock.', items: rows.map((r) => ({
      id: tid(r), name: r.name, icon: icon(r), top: r.open && r.claim ? '+' + x.fmt(r.claim) : '', bottom: r.open ? x.fmt(Math.floor(r.have)) : 'locked', state: !r.open ? (r.t === n ? 'next' : 'locked') : r.claim ? 'ready' : r.have < 100 ? 'next' : 'done',
      note: r.open ? `${r.have < 100 ? 'Low stock. ' : ''}${r.hours != null ? `Next spice ${inAbout(r.hours)}. ` : 'No forager here. '}Alone it cooks ${mealName(x, SPICE_MEALS[r.t])}` : `Fight ${r.battle}, ${x.fmt(r.hp)} HP. Alone it cooks ${mealName(x, SPICE_MEALS[r.t])}` })) });
    if (nx) blocks.push({ type: 'recipes', title: `Team to win ${nx.name}`, note: 'Guide team of six, left to right. Each card shows the mobs that carry the gene and where your best copy sits now.', items: teamCards(x, ['Peapeapod', 'Peapeapod', 'Looter', 'Defender', 'Refiller', 'Refiller']) });
    blocks.push({ type: 'recipes', title: 'Forage genes to collect', items: teamCards(x, ['Borger', 'Miasma', 'Forager', 'Converter', 'Alchemic']).map((c) => ({ ...c, name: c.name.replace(/^\d+\. /, '') })) });
    blocks.push({ type: 'table', title: 'Teams now', note: 'Speed is worked out from genes and power and leaves out a few bonuses, so real times are a little better.', cols: ['Territory', 'Your team', { label: 'Speed / h', num: true }, { label: 'Next spice', num: true }, 'Guide team'],
      rows: rows.filter((r) => r.open).map((r) => [{ id: tid(r), name: r.name, icon: icon(r) }, r.team.map(geneOf).join(', ') || 'empty', x.fmt(Math.round(r.sp)), r.hours != null ? hrs(r.hours) : { text: 'never', tone: 'warn' }, guideTeam(r.t, last).join(', ')]) });
    return { blocks };
  },
  sources: [WIKI + 'Spices', GLF, 'ref/itb/parsers/world-4/breeding.ts', 'ref/arb/mysite/w4/breeding.py'],
};

// ---- breeding
const shinyCapOf = (x) => (x.num(x.s.Menagerie?.[2]?.[11]) >= 1 ? 30 : 20);
const shinyNeed = (lv) => Math.floor((1 + Math.pow(lv, 1.6)) * Math.pow(1.7, lv));
const shinyLv = (x, p) => { const v = x.num(p); if (!v) return 0; let lv = 1; for (let i = 1; i < shinyCapOf(x); i++) if (v > shinyNeed(i)) lv = i + 1; return lv; };
const breedLv = (v) => Math.min(9, Math.floor(Math.pow(Math.log(Math.max(1, Math.pow(Math.max(0, v) + 1, 0.725))), 0.8)) + 1);
const breedNeed = (lv) => Math.pow(Math.exp(Math.pow(lv, 1.25)), 1 / 0.725) - 1;
const passiveName = (p) => String(p || '').replace(/[+{%]/g, '').trim();
const petRows = (x) => PET.flatMap((w, wi) => w.map(([raw, base, gene], pi) => {
  const passive = x.C.pets?.[wi]?.[pi]?.passive || '', prog = x.num(x.s.Breeding?.[22 + wi]?.[pi]), lv = shinyLv(x, prog), b = x.num(x.s.Breeding?.[13 + wi]?.[pi]);
  return { raw, base, gene, wi, pi, name: x.C.pets?.[wi]?.[pi]?.name || raw, passive, pn: passiveName(passive), prog, lv, need: shinyNeed(Math.max(1, lv)), b, blv: breedLv(b), got: pi < x.num(x.s.Breeding?.[1]?.[wi]) };
}));
const TIER = [['Faster Shiny Mob Lv Up Rate', 'S'], ['Bonuses from All Meals', 'S'], ['Infinite Star Signs', 'S'], ['Base Efficiency for All Skills', 'A'], ['Faster Refinery Speed', 'A'], ['Drop Rate', 'A'], ['Multikill Per Tier', 'A'], ['Base Critters per Trap', 'B'], ['Higher Artifact Find Chance', 'B'], ['Lower Minimum Travel Time for Sailing', 'B'], ['Summoning EXP gain', 'B']];
const breeding = {
  id: 'breeding', name: 'Breeding & shinies', world: 4, icon: 'PetEgg', tagline: 'Shiny passives are permanent and account-wide', ladder: 'breeding', books: ['breeding'],
  how: [
    { title: 'Get a shiny', text: 'Breeding an egg for a mob can hatch a shiny copy of it. Breedability of that species raises the odds. Pick the mob whose passive you want and hatch until a shiny appears.', icon: 'PetEgg' },
    { title: 'Fenceyard', text: 'Only mobs in the Fenceyard grow. Shiny copies raise that species shiny level, pink copies its breedability. Several copies of one mob add up. The passive stays after you remove it.' },
    { title: 'Spread evenly', text: 'Each shiny level takes almost twice as long as the last. Two mobs with the same passive at 10 cost far less than one at 13, so always feed the lowest of the group.' },
    { title: 'Guide order', text: 'S passives (shiny rate, meal bonus, infinite stars) to 15, then A (base efficiency, refinery, drop rate, multikill) to 10, then B to 5, then S to 20 and the rest.' },
    { title: 'Faster', text: 'Breedabilli star sign, Emerald Ulthurite jewel, the Lamp wish World 4 Stuff, the farming crop depot and Grand Martial of Shinytown all raise shiny speed.' },
    { title: 'Active farming', text: 'With Enhancement Eclipse 150 on a Voidwalker and Whale Wallop learned, active Wind Walker kills have a 50% chance to advance the Fenceyard, spices and eggs.', icon: 'ClassIcons52' },
    { title: 'Past level 20', text: 'A Luminous Menagerie unlock lifts the shiny cap to 30. Each level past 20 is also +10% shiny speed and mob damage.' },
  ],
  summary(x) {
    if (!breedOpen(x)) return { headline: 'Locked', sub: 'Opens in the World 4 town', locked: true };
    const tot = x.sum(petRows(x).map((p) => Math.max(1, p.lv))), sh = allMobs(x).filter((m) => m.kind === 'fence' && m.gene === 5).length;
    return { headline: `${x.fmt(tot)} shiny levels`, sub: sh ? `${sh} shiny mobs growing in the Fenceyard` : 'No shiny mob in the Fenceyard' };
  },
  build(x) {
    if (!breedOpen(x)) return dead('Breeding', 'Open Breeding in Outer World Town (World 4). The first eggs arrive in the incubator.');
    const rows = petRows(x), mobs = allMobs(x), fy = mobs.filter((m) => m.kind === 'fence'), shiny = fy.filter((m) => m.gene === 5), pink = fy.filter((m) => m.gene === 4), blocks = [], steps = [], cap = shinyCapOf(x);
    const miss = (x.ladder('breeding')?.missing || []).filter((m) => m.label.startsWith('Shiny levels: ')).map((m) => { const pn = m.label.slice(14); return { ...m, pn, list: rows.filter((r) => r.pn === pn).sort((a, b) => a.prog - b.prog) }; }).filter((m) => m.list.length).sort((a, b) => a.list[0].lv - b.list[0].lv || a.goal - a.cur - (b.goal - b.cur));
    const eggs = x.list(x.s.Breeding[0]).map((v) => x.num(v)).filter((v) => v > 0), up = x.list(x.s.Breeding[2]).map((v) => x.num(v)), idle = fy.filter((m) => m.gene !== 5 && m.gene !== 4).length;
    if (fy.length && !shiny.length) steps.push({ title: 'Put shiny mobs into the Fenceyard', text: `${pink.length} of ${fy.length} slots hold pink mobs, which raise breedability only${idle ? `, and ${idle} hold mobs that do not grow` : ''}.${rows.every((r) => r.got) ? ' All species are bred, so breedability now only adds Tome points.' : ''} No shiny level grows until a shiny copy is in there.`, state: 'ready', minutes: 5 });
    miss.slice(0, 2).forEach((m) => {
      const own = mobs.filter((q) => q.gene === 5 && m.list.some((r) => r.raw === q.raw));
      steps.push({ title: `Grow ${m.pn}: ${m.cur} of ${m.goal} levels`, text: `Lowest first: ${m.list.slice(0, 4).map((r) => `${r.name} ${r.lv}`).join(', ')}. ${own.length ? `You own ${own.length} shiny ${own.length > 1 ? 'copies' : 'copy'}: ${own.slice(0, 3).map((q) => `${x.w.ref('monster:' + q.raw)?.name || q.raw} in ${q.where}`).join(', ')}.` : `You hold no shiny copy. Select ${m.list[0].name} in the World ${m.list[0].wi + 1} nest on the Breeding screen and hatch eggs until a shiny comes out.`}`, state: 'next', minutes: 20 });
    });
    const gm = PUP[12][1];
    if (!up[12]) steps.push(mealLv(x, gm) > 0 ? { title: 'Buy Grand Martial of Shinytown', text: `Breeding upgrades tab. Paid with Dead Cells and ${mealName(x, gm)} plates, +5% shiny speed per level for every Fenceyard shiny.`, state: 'ready' } : { title: `Learn ${mealName(x, gm)} to open Grand Martial of Shinytown`, text: `This upgrade gives +5% shiny speed per level and is paid with ${mealName(x, gm)} plates, which you cannot cook yet. ${recipeBook(x)[gm] && !recipeBook(x)[gm].miss ? `Its recipe is ready now: ${recipeBook(x)[gm].sp.map(terrName).join(' + ')} spices in your luckiest kitchen.` : 'The Cooking meals board has the recipe.'}`, state: 'next' });
    if (eggs.length) steps.push({ title: `Hatch the ${eggs.length} waiting eggs`, text: `Best rarity ${Math.max(...eggs)} of 11. Rarer eggs roll higher power. A full incubator raises the rarity of the eggs in it, so empty it only when you breed for something.`, state: 'open', minutes: 10 });
    blocks.push({ type: 'steps', title: 'Do next', items: steps });
    blocks.push({ type: 'stats', items: [
      { label: 'Total shiny level', value: x.fmt(x.sum(rows.map((r) => Math.max(1, r.lv)))), sub: 'Tome row', tone: 'gold' }, { label: 'Species bred', value: `${rows.filter((r) => r.got).length} / ${rows.length}`, tone: rows.every((r) => r.got) ? 'good' : 'warn' },
      { label: 'Fenceyard', value: `${shiny.length} shiny, ${pink.length} pink`, tone: shiny.length ? 'good' : 'warn' }, { label: 'Eggs waiting', value: eggs.length, sub: eggs.length ? `best rarity ${Math.max(...eggs)} of 11` : '', icon: 'PetEgg' },
      { label: 'Strongest mob', value: x.fmt(power(x)), sub: 'power' }, { label: 'Breedability levels', value: x.fmt(x.sum(rows.map((r) => r.blv))), sub: 'Tome row' },
    ] });
    miss.slice(0, 3).forEach((m) => blocks.push({ type: 'bars', title: `Target: ${m.pn}, ${m.cur} of ${m.goal} levels`, note: 'Fenceyard days for one shiny copy at 1x speed. Copies and shiny speed divide it; the game shows your real rate.', items: m.list.map((r, i) => ({ id: 'monster:' + r.raw, label: `${r.name}, shiny LV ${r.lv}`, cur: Math.round(r.prog), goal: r.need, state: i ? 'open' : 'next', note: `World ${r.wi + 1} nest, ${GENE[r.gene]?.[0] || 'unknown'} gene. Breedability heart ${r.blv} of 9.` })) }));
    const inYard = {}; fy.forEach((m) => { const k = m.raw + '|' + m.gene; (inYard[k] ||= { ...m, n: 0 }).n++; });
    blocks.push({ type: 'tiles', title: 'In the Fenceyard now', size: 'm', items: Object.values(inYard).map((m) => ({ ...mob(x, m.raw), top: 'x' + m.n, bottom: m.gene === 5 ? 'shiny' : m.gene === 4 ? 'pink' : geneOf(m).slice(0, 8), state: m.gene === 5 ? 'done' : 'open', note: m.gene === 4 ? 'Raises breedability only' : m.gene === 5 ? 'Raises the shiny passive' : 'Does not grow here' })) });
    const grp = {}; rows.forEach((r) => (grp[r.pn] ||= []).push(r));
    blocks.push({ type: 'table', title: 'Shiny passives by guide priority', cols: ['Passive', 'Tier', { label: 'Now', num: true }, 'Mobs (shiny level)', 'Feed next'],
      rows: TIER.filter(([n]) => grp[n]).map(([n, t]) => { const l = [...grp[n]].sort((a, b) => a.prog - b.prog); return [n, { text: t, tone: t === 'S' ? 'gold' : '' }, `+${x.fmt(x.sum(l.map((r) => Math.round(r.base * r.lv))))}${l[0].passive.includes('%') ? '%' : ''}`, l.map((r) => `${r.name} ${r.lv}`).join(', '), { id: 'monster:' + l[0].raw, name: l[0].name }]; }) });
    blocks.push({ type: 'tiles', title: 'All shiny mobs', size: 's', note: `Top: shiny level, cap ${cap}. Bottom: world nest.`, items: rows.map((r) => ({ id: 'monster:' + r.raw, name: r.name, top: r.lv, bottom: 'W' + (r.wi + 1), state: r.lv >= cap ? 'done' : miss.some((m) => m.pn === r.pn) ? 'next' : r.got ? 'open' : 'locked', note: `${r.passive.replace('{', Math.round(r.base * r.lv))}. ${r.lv ? `Next level at ${x.fmt(r.need)} days, now ${x.fmt(Math.round(r.prog))}` : 'No shiny progress yet'}` })) });
    blocks.push({ type: 'bars', title: 'Cheapest breedability levels', note: 'Put pink copies of these in the Fenceyard. Every level counts in the Tome row.', items: rows.filter((r) => r.blv < 9 && r.got).sort((a, b) => breedNeed(a.blv) - a.b - (breedNeed(b.blv) - b.b)).slice(0, 8).map((r) => ({ id: 'monster:' + r.raw, label: `${r.name}, heart ${r.blv}`, cur: +r.b.toFixed(1), goal: +breedNeed(r.blv).toFixed(1) })) });
    blocks.push({ type: 'table', title: 'Breeding upgrades', note: 'Each one is paid with Dead Cells and plates of one meal.', cols: ['Upgrade', { label: 'Level', num: true }, 'Meal', { label: 'Plates held', num: true }],
      rows: PUP.slice(1).map(([n, m, max], k) => [n, `${x.num(up[k + 1])} / ${max}`, { id: mealId(m), name: mealName(x, m) }, mealLv(x, m) > 0 ? big(x, Math.floor(plates(x, m))) : { text: 'not learned', tone: 'warn' }]) });
    blocks.push({ type: 'tiles', title: 'Incubator', size: 's', items: eggs.map((e, i) => ({ icon: 'PetEgg', name: `Egg ${i + 1}`, top: 'R' + e, state: 'open', note: `Rarity ${e} of 11` })) });
    return { blocks };
  },
  sources: [WIKI + 'Breeding', GLF, 'ref/itb/parsers/world-4/breeding.ts', 'ref/arb/mysite/w4/breeding.py'],
};

const arenaTeam = (w) => (w < 2 ? ['Mercenary', 'Fighter'] : w < 15 ? ['Mercenary', 'Cursory', 'Defender'] : w < 50 ? ['Rattler', 'Monolithic', 'Refiller', 'Borger'] : w < 125 ? ['Rattler', 'Looter', 'Badumdum', 'Refiller', 'Borger'] : ['Rattler', 'Defender', 'Looter', 'Refiller', 'Badumdum', 'Borger']);
const arena = {
  id: 'breeding-arena', name: 'Mob arena', world: 4, icon: 'Genetic2', tagline: 'Waves pay one-time account bonuses', books: ['breeding-arena'],
  how: [
    { title: 'What it is', text: 'Your mobs fight waves of enemies from the Breeding screen. The best wave ever reached counts, and every listed wave pays a permanent account bonus.' },
    { title: 'The six slots', text: 'Guide team for wave 200, left to right: Rattler, Defender, Looter, Refiller, Badumdum, Borger. Borger has +2000% HP and works as the tank.' },
    { title: 'Why it works', text: 'Rattler bones gain 1% damage for each bone ever thrown, so long fights favour it. Refiller recharges abilities, Badumdum speeds basic attacks, Defender blocks.' },
    { title: 'Power first', text: 'Power sets damage and HP. It comes from your Breeding level, egg rarity and the Curviture of the Paw talent. Hatch the six genes you need from your rarest eggs.', icon: 'PetEgg' },
    { title: 'Retry', text: 'Looter fires a random ability, so results swing a lot. The talent Arena Spirit gives unlimited entries for a few minutes: attempt again and again with the same team.' },
    { title: 'After 200', text: 'The Crucible is a harder arena opened by a Luminous Menagerie unlock. Its early waves pay research EXP, Spelunking POW and cooking speed.' },
  ],
  summary(x) {
    const w = x.num(x.o[89]), n = ARENA_WAVES.find((a) => a[0] > w);
    if (!breedOpen(x)) return { headline: 'Locked', sub: 'Opens at Breeding LV 8', locked: true };
    return { headline: `Wave ${w}`, sub: n ? `Wave ${n[0]}: ${n[1]}` : 'All arena bonuses earned', cur: w, goal: 200 };
  },
  build(x) {
    if (!breedOpen(x)) return dead('Mob arena', 'Raise Breeding to LV 8 in World 4.');
    const w = x.num(x.o[89]), n = ARENA_WAVES.find((a) => a[0] > w), blocks = [], steps = [], team = arenaTeam(w), bests = team.map((g) => ({ g, b: bestOf(x, g)[0] })), weak = [...bests].sort((a, b) => (a.b?.pow || 0) - (b.b?.pow || 0))[0];
    const spirit = x.chars.map((c) => ({ c, lv: x.num(x.s[`SL_${c.i}`]?.[370]) })).sort((a, b) => b.lv - a.lv)[0], busy = bests.map((q) => q.b).filter((b) => b?.kind === 'team'), cOpen = x.num(x.s.Menagerie?.[2]?.[8]) >= 1;
    if (n) {
      steps.push({ title: `Reach wave ${n[0]}: ${n[1]}`, text: `${n[0] - w} wave${n[0] - w > 1 ? 's' : ''} above your best of ${w}.`, state: n[0] - w <= 3 ? 'ready' : 'next', minutes: 20 });
      if (busy.length) steps.push({ title: 'Pull your best copies out of the territories', text: `${busy.map((b) => `${geneOf(b)} (${x.fmt(b.pow)}) in ${b.where}`).join(', ')}. Claim spices first and put them back after.`, state: 'ready', minutes: 5 });
      if (weak) steps.push({ title: `Breed a stronger ${weak.g}`, text: `${weak.b ? `Best copy has ${x.fmt(weak.b.pow)} power` : 'You own none'}. Carried by ${carriers(x, weak.g).map((c) => `${c.name} (W${c.w + 1})`).join(', ')}.`, state: 'next' });
      if (spirit?.lv) steps.push({ title: `Use Arena Spirit on ${spirit.c.name}`, text: `Talent LV ${spirit.lv}. Unlimited entries while it lasts.`, state: 'open' });
    } else steps.push({ title: cOpen ? 'Push the Crucible' : 'Unlock the Crucible in the Luminous Menagerie (World 7)', text: 'All normal arena bonuses are earned.', state: 'next' });
    blocks.push({ type: 'steps', title: 'Do next', items: steps });
    blocks.push({ type: 'recipes', title: 'Your team, left to right', note: 'Each card shows the mobs that carry the gene and where your best copy sits now.', items: teamCards(x, team) });
    blocks.push({ type: 'track', title: 'Arena bonuses', cur: w, unit: 'best wave', marks: ARENA_WAVES.map(([at, label]) => ({ at, label })) });
    blocks.push({ type: 'tiles', title: 'Crucible bonuses', size: 'm', note: cOpen ? `Best Crucible wave: ${x.num(x.o[628])}` : 'Locked: needs a Luminous Menagerie unlock (World 7).', items: CRUCIBLE.map(([at, label]) => ({ name: label, icon: 'Genetic2', top: at, state: cOpen && x.num(x.o[628]) >= at ? 'done' : cOpen ? 'open' : 'locked', note: `Crucible wave ${at}` })) });
    const t = x.tome(47);
    if (t && x.num(t.q) > 0 && w >= 100) blocks.push({ type: 'tips', items: [{ title: 'Tome: round 100 speed', text: `Your fastest round 100 is ${x.num(t.q)} seconds. The guide speed team is Tsar, Looter, two Peapeapod, Refiller and Fastihoop, and it depends on luck.` }] });
    return { blocks };
  },
  sources: [GLF, WIKI + 'Breeding', 'ref/arb/mysite/w4/breeding.py', 'ref/itb/data/website-data/shared-data.json'],
};

// ---- lab
// Weekly shop from the game's seeded random (it matches the wiki rotation): [chip, chip, jewel]
const rng = (seed) => {
  const m = Math.imul; let e = m(seed, -862048943), t = 5381;
  t ^= m((e << 15) | (e >>> 17), 461845907); t = (m((t << 13) | (t >>> 19), 5) + -430675100) | 0; t = m(t ^ (t >> 16), -2048144789); t = m(t ^ (t >> 13), -1028477387); t ^= t >> 16;
  let a = seed || 1, b = t || 1; a = 36969 * (65535 & a) + (a >> 16); b = 18000 * (65535 & b) + (b >> 16);
  return Math.floor((1000 * ((1073741823 & (((a << 16) + b) | 0)) % 10007)) / 10007);
};
const week = (seed) => [CHIP.length - 10, CHIP.length, JEWEL.length].map((n, b) => {
  const at = (sd) => { const v = rng(sd); return v - Math.floor(v / n) * n; }, t = [at(seed + 500 * b - 1), at(seed + 500 * b + 1)];
  let r = at(seed + 500 * b);
  if (t[0] === r) for (let e = 0; e < 100; e++) { const i = at(seed + 500 * b + 765 * (e + 1)); if (t[0] !== i && t[1] !== i) { r = i; break; } }
  return r;
});
// Laboratory Bling is Jade Emporium upgrade 37 (letter K in Ninja[102][9]). Without it, items 18-20 of each slot show as
// the item 10 lower; items 21-23 always do (Omega Motherboard and the three Tesseract jewels never reach the shop).
const bling = (x) => String(x.s.Ninja?.[102]?.[9] ?? '').includes('K');
const schedule = (x, n) => {
  const s0 = Math.floor(x.num(x.s.TimeAway?.GlobalTime) / 604800), b = bling(x), over = x.list(x.s.servervars?.ChipRepo).map((v) => x.num(v, -1));
  const fix = (r) => ((r >= 21 && r <= 23) || (r >= 18 && r <= 20 && !b) ? Math.max(1, r - 10) : r);
  return s0 > 0 ? Array.from({ length: n }, (_, i) => { const r = week(s0 + i).map((v, k) => fix(i === 0 && over[k] >= 0 ? over[k] : v)); return { t: (s0 + i) * 6048e5, now: i === 0, chips: [r[0], r[1]], jewels: [r[2]] }; }) : [];
};
// What the save marks as bought in this week's shop (Lab[13], one entry per slot).
const soldOut = (x, cal, slot) => !!cal[0] && x.num(x.s.Lab?.[13]?.[slot], -1) === (slot < 2 ? cal[0].chips[slot] : cal[0].jewels[0]);
const TESS = { 21: 'Deathbringer', 22: 'Wind Walker', 23: 'Arcane Cultist' };
const dist = (ax, ay, bx, by) => 0.9604339 * Math.max(Math.abs(ax - bx), Math.abs(ay - by)) + 0.397824735 * Math.min(Math.abs(ax - bx), Math.abs(ay - by));
// Which tubes connect. Uses only bonuses the save shows plainly, so it can miss range but not invent it.
export const mainframe = (x) => keep(x, 'lab', () => {
  const L = x.s.Lab, owned = JEWEL.map((_, i) => x.num(L[14]?.[i]) === 1), chipsOf = (i) => x.list(L[1 + i]).map((v) => x.num(v, -1));
  const everyone = x.num(x.s.Research?.[0]?.[173]) >= 1 || [29, 30].some((k) => x.num(x.s.Holes?.[11]?.[k], -1) === 1) || x.num(x.o[425]) === 2
    || (x.list(x.s.companions).some((c) => x.num(c?.id, -1) === 0) && x.chars.some((c) => c.lv(14) >= 2));
  const tubes = x.chars.filter((c) => everyone || x.s[`AFKtarget_${c.i}`] === 'Laboratory' || x.num(x.s.Divinity?.[12 + c.i], -1) === 1 || (c.cls === 'Elemental Sorcerer' && x.num(x.s[`SL_${c.i}`]?.[505]) % 10 === 1));
  const pos = (i) => [x.num(L[0][2 * i]), x.num(L[0][2 * i + 1])], bubo = [...x.chars].reverse().find((c) => x.num(x.s[`SL_${c.i}`]?.[535]) > 0), pl = bubo ? x.num(x.s[`SL_${bubo.i}`]?.[535]) : 0;
  const souped = 2 * x.num(x.s.GemItemsPurchased?.[123]), mallay = shinyLv(x, x.s.Breeding?.[23]?.[4]), arenaB = x.num(x.o[89]) >= 150 ? 20 : 0, labAfk = x.chars.filter((c) => x.s[`AFKtarget_${c.i}`] === 'Laboratory').map((c) => c.i);
  const P = tubes.map((c) => {
    const [px, py] = pos(c.i), rank = labAfk.indexOf(c.i), soup = rank >= 0 ? rank < souped : c.i < souped;
    const base = (50 + 2 * Math.max(0, c.lv(12))) * (owned[5] && dist(JEWEL[5][1], JEWEL[5][2], px, py) < 150 ? 1.25 : 1) + 2 * mealLv(x, 11) + 2 * mealLv(x, 25);
    const pc = (bubo && px >= pos(bubo.i)[0] ? (40 * pl) / (pl + 100) : 0) + mealLv(x, 40) + 12 * chipsOf(c.i).filter((v) => v === 6).length + arenaB + mallay + (soup ? 30 : 0);
    return { c, x: px, y: py, lw: Math.floor(base * (1 + pc / 100)), chips: chipsOf(c.i) };
  });
  const lit = LABB.map(() => false), jl = JEWEL.map(() => false), on = [], first = P.find((p) => dist(43, 229, p.x, p.y) < p.lw);
  if (first) on.push(first);
  for (let round = 0; first && round < 60; round++) {
    let changed = false;
    const r0 = Math.floor(80 * (1 + ((jl[9] ? 30 * (lit[8] ? 1.5 : 1) : 0) + (lit[13] ? 50 : 0)) / 100) + x.num(x.s.TaskZZ2?.[3]?.[4]) + x.num(x.s.Dream?.[8]));
    for (const p of [...on]) {
      const q = P.find((v) => !on.includes(v) && dist(p.x, p.y, v.x, v.y) < v.lw);
      if (q) { on.push(q); changed = true; }
      LABB.forEach((b, i) => { if (!lit[i] && dist(p.x, p.y, b[1], b[2]) < (i === 8 || i === 13 ? 80 : r0)) lit[i] = changed = true; });
      JEWEL.forEach((b, i) => { if (owned[i] && !jl[i] && dist(p.x, p.y, b[1], b[2]) < (i === 9 || i === 19 ? 80 : i > 20 ? 100 : r0)) jl[i] = changed = true; });
    }
    if (!changed) break;
  }
  return { owned, lit, jl, on, P, everyone };
});
const JSET = [['Purple', [0, 1, 2]], ['Blue', [3, 4, 5, 6]], ['Orange', [7, 8, 9, 10]], ['Green', [11, 12, 13, 14, 15]]];
const lab = {
  id: 'lab', name: 'Laboratory', world: 4, icon: 'ClassIcons53', tagline: 'Mainframe bonuses, jewels and chips', books: [],
  how: [
    { title: 'Connect from the prism', text: 'Characters in tubes link up from the light prism on the far left. Each must be within line width of a connected one, then lights every bonus and jewel inside connection range.', icon: 'ClassIcons53' },
    { title: 'Drag, do not stack', text: 'Two characters on one bonus add nothing. Spread them along the board. After a Lab level or range upgrade, drag the far right ones on until the next bonus lights.' },
    { title: 'More line width', text: 'Lab levels (+2 each), Pancakes, Wild Boar and Eel meals, the Mallay shiny, arena wave 150, Conductive Motherboard chips and souped up tubes. Purple Tube helps all to its right.' },
    { title: 'More range', text: 'Viral Connection (+50%) and Pyrite Rhombol (+30%) widen other bonuses and jewels. Laboratory Fuse in Equinox and a World 4 merit add pixels. Light these two first.' },
    { title: 'Jewels by week', text: 'The Jewel Spinner changes every Thursday 00:00 UTC. A jewel costs an item, plates and spice. When two share a week, one of them needs Laboratory Bling from the Jade Emporium.', icon: 'Quest66' },
    { title: 'Chips', text: 'Equip chips per character in the Console tab. They work even when not uploaded. Most strong chips allow one per player; respawn, line width and efficiency chips stack.', icon: 'Quest65' },
    { title: 'Complete colours', text: 'The full purple, orange or green set applies one of its jewels twice. The full blue set trims a second construction slot.' },
  ],
  summary(x) {
    if (!labOpen(x)) return { headline: 'Locked', sub: 'Opens in the World 4 town', locked: true };
    const own = JEWEL.filter((_, i) => x.num(x.s.Lab?.[14]?.[i]) === 1).length, tot = x.sum(x.list(x.s.Lab?.[15]).map((v) => Math.max(0, x.num(v))));
    return { headline: `${own} of ${JEWEL.length} jewels`, sub: `${tot} chips owned, total Lab LV ${x.fmt(lvls(x, 12))}`, cur: own, goal: JEWEL.length };
  },
  build(x) {
    if (!labOpen(x)) return dead('Laboratory', 'Open the Laboratory in Outer World Town (World 4) and upload a character.');
    const m = mainframe(x), cal = schedule(x, 45), blocks = [], steps = [], repo = CHIP.map((_, i) => Math.max(0, x.num(x.s.Lab[15]?.[i]))), used = {};
    x.chars.forEach((c) => x.list(x.s.Lab[1 + c.i]).forEach((v) => { if (x.num(v, -1) >= 0) used[x.num(v)] = (used[x.num(v)] || 0) + 1; }));
    const free = (i) => Math.max(0, repo[i] - (used[i] || 0)), nextWeek = (j) => cal.find((w) => w.jewels.includes(j)), missing = JEWEL.map((_, j) => j).filter((j) => !m.owned[j]);
    const plan = missing.map((j) => ({ j, w: nextWeek(j) })).filter((v) => v.w).sort((a, b) => a.w.t - b.w.t).slice(0, 8);
    const jd = (j) => JEWEL[j].slice(3, 9), jname = (j) => JEWEL[j][0], ok = (d) => x.own(d[0]).total >= d[1] && plates(x, d[2]) >= d[3] && spiceHave(x, d[4]) >= d[5];
    const part = (d) => [x.w.node('item:' + d[0]) ? { id: 'item:' + d[0], qty: d[1], have: x.own(d[0]).total } : { name: d[0], qty: d[1] }, { id: mealId(d[2]), name: mealName(x, d[2]), qty: d[3], have: Math.floor(plates(x, d[2])) }, spicePart(x, d[4], d[5])];
    const lack = (d) => [x.own(d[0]).total < d[1] && x.item(d[0]), plates(x, d[2]) < d[3] && `${mealName(x, d[2])} plates${mealLv(x, d[2]) > 0 ? '' : ' (meal not learned: see Cooking meals)'}`, spiceHave(x, d[4]) < d[5] && `${terrName(d[4])} spice`].filter(Boolean);
    const lv = lvls(x, 12), opal = (j) => j >= 18 && j <= 20, src = (j) => (j > 20 ? `Not sold in the spinner: buy the ${jname(j)} upgrade in the Arcane Cultist Tesseract. It boosts ${TESS[j]} gains` : opal(j) && !bling(x) ? `Needs Laboratory Bling (Jade Emporium, World 6) to reach the spinner, or comes free at 700, 1400 and 2100 total Lab LV (you have ${x.fmt(lv)})` : 'Not in the next 45 spinner weeks');
    if (plan[0]) { const p = plan[0], l = lack(jd(p.j)); steps.push({ title: p.w.now ? `Buy ${jname(p.j)} this week` : `Prepare ${jname(p.j)}, in the shop the week of ${day(p.w.t)}`, text: `${JEWEL[p.j][9]}. ${l.length ? `Short of: ${l.join(', ')}.` : 'You can pay for it already.'}`, state: p.w.now && !l.length ? 'ready' : 'next', items: x.own(jd(p.j)[0]).total >= jd(p.j)[1] ? [] : [jd(p.j)[0]] }); }
    const empty = x.chars.filter((c) => Array.isArray(x.s.Lab[1 + c.i])).map((c) => ({ c, n: x.s.Lab[1 + c.i].filter((v) => x.num(v, -1) < 0).length })).filter((e) => e.n > 0);
    const spare = CHIP.map((c, i) => ({ i, n: free(i) })).filter((c) => c.n > 0);
    // a character cannot wear the same chip twice: hand out spare chips per character, skipping chips that character already wears
    const pool = Object.fromEntries(spare.map((c) => [c.i, c.n])), fill = empty.map((e) => {
      const worn = new Set(x.list(x.s.Lab[1 + e.c.i]).map((v) => x.num(v, -1)).filter((v) => v >= 0)), got = [];
      for (const c of spare) { if (got.length >= e.n) break; if (!worn.has(c.i) && pool[c.i] > 0) { pool[c.i]--; got.push(c.i); } }
      return { c: e.c, n: e.n, got };
    }).filter((f) => f.got.length), fillN = x.sum(fill.map((f) => f.got.length));
    if (fillN > 0) steps.push({ title: `Fill ${fillN} empty chip slot${fillN > 1 ? 's' : ''}`, text: `${fill.map((f) => `${f.c.name}: ${f.got.map((i) => CHIP[i][0]).join(', ')}`).join('. ')}.${x.sum(empty.map((e) => e.n)) > fillN ? ` ${x.sum(empty.map((e) => e.n)) - fillN} more slots have no spare chip that character is not already wearing.` : ''}`, state: 'ready', minutes: 5 });
    const dark = LABB.map((b, i) => i).filter((i) => !m.lit[i]), jdark = JEWEL.map((b, i) => i).filter((i) => m.owned[i] && !m.jl[i]);
    if (dark.length + jdark.length) steps.push({ title: `Check ${dark.length + jdark.length} nodes that look unlit`, text: `${[...dark.map((i) => LABB[i][0]), ...jdark.map(jname)].slice(0, 5).join(', ')}. A few range bonuses are not in this estimate, so look at the Mainframe before moving anyone.`, state: 'next', minutes: 5 });
    const left = cal[0] ? [...new Set(cal[0].chips.filter((c, k) => !soldOut(x, cal, k)))] : [];
    if (left.length) steps.push({ title: `Buy this week's chip${left.length > 1 ? 's' : ''}: ${left.map((i) => CHIP[i][0]).join(' and ')}`, text: 'Jewel Spinner in World 4 town. Every chip owned counts in the Tome.', state: 'open', minutes: 2 });
    const tess = missing.filter((j) => j > 20);
    if (tess.length) steps.push({ title: `Get ${tess.map(jname).join(', ')} from the Tesseract`, text: 'These jewels never show in the spinner. They are upgrades in the Arcane Cultist Tesseract, each +50% to one master class currency.', state: 'open' });
    blocks.push({ type: 'steps', title: 'Do next', items: steps });
    blocks.push({ type: 'stats', items: [
      { label: 'Bonuses lit', value: `${m.lit.filter(Boolean).length} / ${LABB.length}`, tone: dark.length ? 'warn' : 'good', sub: 'estimate' }, { label: 'Jewels owned', value: `${m.owned.filter(Boolean).length} / ${JEWEL.length}`, tone: missing.length ? 'warn' : 'good' }, { label: 'Owned jewels lit', value: `${m.jl.filter(Boolean).length} / ${m.owned.filter(Boolean).length}`, sub: 'estimate' },
      { label: 'Connected', value: `${m.on.length} / ${x.chars.length}`, sub: m.everyone ? 'Arctis puts everyone in a tube' : 'characters in tubes' }, { label: 'Chips owned', value: x.sum(repo), sub: 'Tome row' }, { label: 'Total Lab LV', value: x.fmt(lvls(x, 12)) },
    ] });
    blocks.push({ type: 'recipes', title: 'Jewels you miss, next week first', note: 'Weeks come from the game rotation. Pay with an item, plates and spice.', items: plan.map((p) => ({ id: 'jewel:ConsoleJwl' + p.j, name: jname(p.j), icon: 'Quest66', state: p.w.now && ok(jd(p.j)) ? 'ready' : p === plan[0] ? 'next' : 'open', note: `${p.w.now ? 'In the shop now' : 'Week of ' + day(p.w.t)}. ${JEWEL[p.j][9]}. ${ok(jd(p.j)) ? 'Affordable.' : `Short of: ${lack(jd(p.j)).join(', ')}.`}`, parts: part(jd(p.j)) })) });
    blocks.push({ type: 'farm', title: 'Items short for those jewels', items: plan.filter((p) => x.own(jd(p.j)[0]).total < jd(p.j)[1]).map((p) => ({ raw: jd(p.j)[0], need: jd(p.j)[1], label: jname(p.j) })) });
    if (cal[0]) blocks.push({ type: 'recipes', title: 'Chips in the shop this week', note: 'Base price shown, the shop may ask more.', items: [...new Set(cal[0].chips)].map((i) => ({ id: 'chip:ConsoleChip' + i, name: CHIP[i][0], icon: 'Quest65', state: cal[0].chips.every((c, k) => c !== i || soldOut(x, cal, k)) ? 'done' : ok(CHIP[i].slice(1, 7)) ? 'ready' : 'next', note: `${cal[0].chips.every((c, k) => c !== i || soldOut(x, cal, k)) ? 'Bought this week. ' : ''}You own ${repo[i]}, ${free(i)} spare. ${x.w.node('chip:ConsoleChip' + i)?.d || CHIP[i][7]}`, parts: part(CHIP[i].slice(1, 7)) })) });
    blocks.push({ type: 'tiles', title: 'Mainframe bonuses', size: 'm', note: 'Left to right as on the board. Bottom: the nearest character.', items: LABB.map((b, i) => ({ b, i })).sort((a, b) => a.b[1] - b.b[1]).map(({ b, i }) => { const near = m.P.map((p) => ({ p, d: dist(p.x, p.y, b[1], b[2]) })).sort((a, c) => a.d - c.d)[0]; return { name: b[0], icon: 'ClassIcons53', bottom: near ? near.p.c.name.slice(0, 8).trim() : '', state: m.lit[i] ? 'done' : 'next', note: `${String(x.C.labBonuses?.[i]?.desc || '').split(/ - Total Bonus|\. /)[0].replace(/[.!]+$/, '')}${near ? `. Nearest: ${near.p.c.name}` : ''}` }; }) });
    blocks.push({ type: 'tiles', title: 'Jewels', size: 'm', items: JEWEL.map((j, i) => { const w = nextWeek(i); return { id: 'jewel:ConsoleJwl' + i, name: j[0], icon: 'Quest66', bottom: m.owned[i] ? (m.jl[i] ? 'lit' : 'unlit') : w ? (w.now ? 'now' : day(w.t)) : i > 20 ? 'Tesser.' : 'no week', state: m.owned[i] ? (m.jl[i] ? 'done' : 'next') : w?.now ? 'ready' : 'locked', note: `${j[9]}${m.owned[i] || w ? '' : '. ' + src(i)}` }; }) });
    blocks.push({ type: 'bars', title: 'Colour sets', items: JSET.map(([n, l]) => ({ icon: 'Quest66', label: n + ' set', cur: l.filter((j) => m.jl[j]).length, goal: l.length, note: l.every((j) => m.owned[j]) ? 'All owned' : `Missing: ${l.filter((j) => !m.owned[j]).map(jname).join(', ')}` })) });
    blocks.push({ type: 'chars', title: 'Who sits where', note: 'Left to right on the board, with equipped chips.', items: [...m.P].sort((a, b) => a.x - b.x).map((p) => { const near = LABB.map((b) => ({ n: b[0], d: dist(p.x, p.y, b[1], b[2]) })).sort((a, b) => a.d - b.d)[0], e = p.chips.filter((v) => v < 0).length; return { i: p.c.i, text: `Near ${near.n}. Line width about ${p.lw}, Lab LV ${p.c.lv(12)}.`, note: `${p.chips.filter((v) => v >= 0).map((v) => CHIP[v]?.[0]).filter(Boolean).join(', ') || 'No chips'}${e ? `. ${e} slot${e > 1 ? 's' : ''} empty` : ''}`, state: m.on.includes(p) ? 'done' : 'next' }; }) });
    blocks.push({ type: 'tiles', title: 'Chips', size: 's', note: 'Top: owned. Bottom: spare.', items: CHIP.map((c, i) => { const w = cal.find((v) => v.chips.includes(i)); return { id: 'chip:ConsoleChip' + i, name: c[0], icon: 'Quest65', top: repo[i], bottom: repo[i] ? `${free(i)} free` : w ? (w.now ? 'now' : day(w.t)) : 'not sold', state: w?.now ? 'ready' : repo[i] ? 'done' : 'locked', note: `${x.w.node('chip:ConsoleChip' + i)?.d || c[7]}${w ? (w.now ? '. In the shop now' : `. Next in shop: ${day(w.t)}`) : i === 21 ? '. Never sold in the spinner' : i >= 18 && !bling(x) ? '. Needs Laboratory Bling (Jade Emporium) to reach the spinner' : '. Not in the next 45 spinner weeks'}` }; }) });
    blocks.push({ type: 'table', title: 'Shop calendar', note: `Jewel Spinner, World 4 town. Weeks start Thursday 00:00 UTC.${bling(x) ? '' : ' Without Laboratory Bling the Pure Opal jewels never appear.'}`, cols: ['Week', 'Chip', 'Chip', 'Jewel', 'For you'], rows: cal.slice(0, 12).map((w) => { const l = w.jewels.filter((j) => !m.owned[j]).map(jname); return [w.now ? 'This week' : day(w.t), ...w.chips.map((i) => ({ id: 'chip:ConsoleChip' + i, name: CHIP[i][0], icon: 'Quest65' })), { id: 'jewel:ConsoleJwl' + w.jewels[0], name: jname(w.jewels[0]), icon: 'Quest66' }, l.length ? { text: 'Buy ' + l.join(', '), tone: 'gold' } : 'Jewel owned']; }) });
    return { blocks };
  },
  sources: [WIKI + 'Lab', WIKI + 'Template:Lab_Rotation', 'ref/itb/parsers/world-4/lab.ts', 'ref/itb/parsers/world-4/cooking.ts'],
};

// ---- rift
const RIFT_USE = { 'Trap Box Vacuum': 'The World 3 trapper drone collects traps once a day into storage', 'Infinite Stars': 'Star signs turn infinite: always on, no downsides. More come from shiny mobs', 'Skill Mastery': 'Each skill pays bonuses at total levels 150, 200, 300, 400, 500, 750 and 1000', 'Eclipse Skulls': 'Death Note skull at 1B kills on a map: 20 points and +5% damage each, multiplied', 'Stamp Mastery': '1% daily Gilded Stamp chance per 100 total stamp levels', 'Eldritch Artifact': 'Sailing can find Eldritch forms of artifacts you own as Ancient', 'Vial Mastery': 'Each maxed vial multiplies all vial bonuses by 1.02', 'Construct Mastery': 'Total building levels pay at 250, 500, 750, 1000, 1250, 1500 and 2500', 'Ruby Cards': 'Cards can reach 5 stars', 'Killroy Prime': 'Best kills per monster in Killroy add up to a damage multiplier', 'Sneak Mastery': 'Restart the Ninja Castle on a higher difficulty for more jade and EXP', 'Cooking Mastery': 'Cooking Mastery ranks, purple and yellow points' };
const MASTERY = [150, 200, 300, 400, 500, 750, 1000], MASTERY_TXT = ['+25% EXP in that skill', '+10% efficiency or a skill bonus', 'total damage or passive cards', '+10% all skill EXP', '+5% all skill efficiency', '+1% printer output', '+25% all skill EXP'];
const mobByName = (x, n) => keep(x, 'mobs', () => Object.fromEntries(Object.entries(x.w.WORLD.nodes).filter(([k]) => k.startsWith('monster:')).reverse().map(([k, v]) => [v.n, k])))[n];
const taskTip = (t) => (/WITHIN 5 MIN/.test(t) ? 'Use your fastest map clearer with multikill and respawn bonuses.' : /TEAR DROPS/.test(t) ? 'Kill actively here until the tear drops appear.' : /BEFORE THEY RESPAWN/.test(t) ? 'Clear the whole map in one burst, on three characters.' : /MEGA MONSTER/.test(t) ? 'Use your four highest damage characters.' : /SKULL POINTS/.test(t) ? 'Raise Death Note skulls: better skulls give more points.' : /ORB SCORE/.test(t) ? 'Use the Orb talent of your Divine Knight on this map.' : /WORMHOLE/.test(t) ? 'Use the Wormhole talent of your Elemental Sorcerer here.' : /PIRATE FLAG/.test(t) ? 'Use the Pirate Flag talent of your Siege Breaker here.' : /WHILE AFK/.test(t) ? 'Park characters AFK here.' : /ANY MONSTER HERE/.test(t) ? 'Kill one monster here with every character.' : 'Read the task at the Rift.');
const rift = {
  id: 'rift', name: 'The Rift', world: 4, icon: 'CardsG12', tagline: 'Tasks that open account-wide masteries', ladder: 'rift', books: ['rift'],
  how: [
    { title: 'Where', text: 'The Rift is a World 4 area after the normal maps, with the NPC Rift Ripper. Each rift level names one monster and one task, and clearing it opens the next level for the whole account.', icon: 'CardsG12' },
    { title: 'Task types', text: 'AFK kills, speed kills, skull points, mega monsters on four characters, and talent scores: Divine Knight orb, Elemental Sorcerer wormhole, Siege Breaker flag.' },
    { title: 'Every fifth level', text: 'A new mastery opens every five levels, up to Cooking Mastery at Rift 61. After task 65 the Rift is finished for now; its masteries keep growing.' },
    { title: 'What grows after', text: 'Skill Mastery follows total skill levels over all characters, Construct Mastery total buildings, Stamp Mastery total stamps, Vial Mastery maxed vials, Killroy Prime your Killroy bests.' },
  ],
  summary(x) {
    const r = x.num(x.s.Rift?.[0]);
    if (!r) return { headline: 'Locked', sub: 'Reach the Rift in World 4', locked: true };
    return { headline: r >= 65 ? 'All rifts cleared' : `Rift ${r + 1}`, sub: r >= 65 ? 'Only its masteries still grow' : `Next: ${RIFTB.find((b) => b[0] > r)?.[1] || 'more tasks'}`, cur: Math.min(65, r), goal: 65 };
  },
  build(x) {
    if (!Array.isArray(x.s.Rift) || !x.chars.length) return dead('The Rift', 'Clear the World 4 maps and find Rift Ripper.');
    const r = x.num(x.s.Rift[0]), blocks = [], next = r < 65 ? x.C.rift?.[r] : null, nice = (t) => { const s = String(t).split('.')[0].toLowerCase(); return s[0].toUpperCase() + s.slice(1); };
    const near = SKILL_NAMES.map((n, k) => { const tot = lvls(x, k + 1); return { n, k, tot, g: MASTERY.find((t) => t > tot) }; }).filter((s) => s.g && s.tot > 0).sort((a, b) => a.g - a.tot - (b.g - b.tot)), rew = (s) => MASTERY_TXT[MASTERY.indexOf(s.g)];
    if (next) {
      blocks.push({ type: 'steps', title: 'Current task', items: [{ title: `${next.mob}: ${nice(next.task)}`, text: taskTip(next.task), state: 'next' }] });
      blocks.push({ type: 'bars', items: [{ id: mobByName(x, next.mob), label: next.mob, cur: x.num(x.s.Rift[1]), goal: x.num(/\d+/.exec(next.task)?.[0], 1) }] });
    } else blocks.push({ type: 'steps', title: 'Do next', items: [near[0] && { title: `Skill Mastery: ${near[0].n} needs ${near[0].g - near[0].tot} more levels`, text: `All characters together: ${near[0].tot} of ${near[0].g}. Reward: ${rew(near[0])}.`, state: 'next' }, { title: 'Read the Rift menu for the other masteries', text: 'Rift Ripper shows the current bonus of every mastery.', state: 'open' }] });
    const mark = [{ label: 'Rifts cleared', value: `${Math.min(65, r)} / 65`, tone: r >= 65 ? 'good' : '' }], t = x.tome(42);
    if (r >= 25) mark.push({ label: 'Gilded Stamp chance', value: `${Math.floor(x.sum(x.list(x.s.StampLv).map((g) => x.sum(x.list(g)))) / 100)}%`, sub: 'per day, from stamp levels' });
    if (r >= 40 && Number.isFinite(t?.q)) { const g = [250, 500, 750, 1000, 1250, 1500, 2500].find((v) => v > t.q); mark.push({ label: 'Building levels', value: x.fmt(t.q), sub: g ? `next Construct Mastery at ${x.fmt(g)}` : 'all Construct Mastery tiers reached' }); }
    blocks.push({ type: 'stats', items: mark });
    blocks.push({ type: 'tiles', title: 'Rift bonuses', size: 'l', note: 'Number: rifts cleared to open it.', items: RIFTB.map(([at, n]) => ({ name: n, icon: 'CardsG12', top: at, state: r >= at ? 'done' : 'locked', note: RIFT_USE[n] || '' })) });
    if (r >= 15) blocks.push({ type: 'bars', title: 'Skill Mastery: next reward', note: 'Total levels of all characters, closest first.', items: near.map((s, i) => ({ icon: 'ClassIcons' + (42 + s.k), label: s.n, cur: s.tot, goal: s.g, state: i ? 'open' : 'next', note: rew(s) })) });
    if (r < 65) blocks.push({ type: 'table', title: 'Coming tasks', cols: [{ label: 'Rift', num: true }, 'Monster', 'Task'], rows: x.list(x.C.rift).slice(r, Math.min(65, r + 12)).map((q, i) => [r + i + 1, { id: mobByName(x, q.mob), name: q.mob, text: q.mob }, nice(q.task)]) });
    return { blocks };
  },
  sources: ['ref/itb/parsers/world-4/rift.ts', 'ref/itb/components/account/Worlds/World4/Rift', 'ref/itb/data/website-data/shared-data.json'],
};

// ---- tome rows fed by World 4
const TOME4 = [[50, 'ClassIcons51', 'Level the cheapest meals first (Cooking meals board).'], [49, 'PetEgg', 'Shiny mobs in the Fenceyard, lowest of a group first.'], [51, 'PetEgg', 'Pink mobs in the Fenceyard raise it, low hearts are quick.'], [46, 'Genetic2', 'Hatch your rarest eggs on the character with the highest Breeding level.'], [47, 'Genetic2', 'Reach arena round 100 faster. Lower is better.'], [52, 'ClassIcons53', 'Buy the two chips of each week.'], [45, 'CardsG12', 'Clear rift tasks.']];
const tome = {
  id: 'tome-w4', name: 'World 4 in the Tome', world: 4, icon: 'TalentBook1', tagline: 'Account score rows that World 4 feeds', books: [],
  how: [
    { title: 'What the Tome is', text: 'The Tome adds up account records from every system into one score, pays account bonuses by score and ranks you against other players.' },
    { title: 'Points flatten', text: 'Most rows give less per step near the top. A row at 40% is usually a better use of an hour than one at 80%.' },
    { title: 'Start here', text: 'Meal and shiny levels are the two large World 4 rows that grow every day. Arena time and mob power are single records you push in one session.' },
  ],
  summary(x) {
    const l = TOME4.map((r) => x.tome(r[0])).filter((r) => r && Number.isFinite(r.points));
    if (!l.length || !x.chars.length) return { headline: 'No Tome data', sub: 'Open the Tome in World 4', locked: true };
    const a = x.sum(l.map((r) => r.points)), b = x.sum(l.map((r) => r.max));
    return { headline: `${x.fmt(a)} of ${x.fmt(b)} points`, sub: `From ${l.length} World 4 rows`, cur: a, goal: b };
  },
  build(x) {
    const l = TOME4.map(([i, icon, how]) => ({ r: x.tome(i), icon, how })).filter((v) => v.r && Number.isFinite(v.r.q) && Number.isFinite(v.r.points)), o = [...l].sort((a, b) => b.r.left - a.r.left);
    if (!l.length || !x.chars.length) return dead('The Tome', 'This save has no Tome rows yet.');
    return { blocks: [
      { type: 'steps', title: 'Most points left in World 4', items: o.filter((v) => v.r.left > 0).slice(0, 3).map((v, i) => ({ title: `${v.r.name}: ${x.fmt(v.r.left)} points left`, text: v.how, state: i ? 'open' : 'next' })) },
      { type: 'bars', title: 'All World 4 rows', note: 'Points earned of the points possible.', items: o.map((v) => ({ icon: v.icon, label: v.r.name, cur: v.r.points, goal: v.r.max, note: `Your value: ${x.fmt(v.r.q)}. ${v.how}`, state: v.r.left > 0 ? 'open' : 'done' })) },
    ] };
  },
  sources: ['ref/itb/parsers/world-4/tome.ts'],
};

export default [cooking, kitchen, spices, breeding, arena, lab, rift, tome];
