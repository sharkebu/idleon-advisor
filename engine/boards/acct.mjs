// Account-wide boards: dungeons, achievements, gem shop, cards, slab, greenstacks, tasks, characters, companions, quests, guild.
// The tables below are game data, never player data.
import { farOf } from '../early.mjs';

// [name, what to do ({ = the number, } = the option for the rank), options, rank goals], eight per world
// the tournament screen exists in this save, so its shop does too
const mart = (x) => x.num(x.o[496]) >= 1 || x.num(x.o[498]) > 0;
const TASKS = [
  [["Faceless Deathmachine","Defeat a total of { monsters. Thats { }, all thanks to you!","broken homes|more widows|sad children|grieving families|life insurance claims|extra gravestones|bitter memories|steps to extinction|lives cut short|loot rolls",[2000,10000,20000,100000,500000,2000000,6000000,12000000,25000000,50000000]],
    ["Just One More Before Bed","Level up { times. This is shared between all characters, as is every other task!","",[30,70,150,300,600,1200,2500,8000,15000,25000]],
    ["Super Explosive Gameplay","Claim { hours of AFK gains.","",[10,70,300,1000,2500,8000,20000,60000,140000,250000]],
    ["Nakedknuckle Boxing","Defeat { }s with no weapon equipped. Must be done actively, ya knob!","Bored Bean|Slime|Carrotman|Gigafrog|Poop|Rat|Nutto|Amarok|Baba Yaga|Dr Defecaus",[50,50,100,150,200,250,300,5,5,5]],
    ["Pack Mule Crafter","Craft { different Items. No using Storage Chest, leaving town, or dropping items!","",[3,8,14,24,34,45,55,70,90,110]],
    ["Stamp Coolection","Upgrade your stamps a total of { times. Dont let them piggies steal 'em back!","",[15,40,150,300,500,800,1250,1800,3000,5000]],
    ["Such Rock Very Dog Wow","}","Defeat Amarock without pooping your pants IRL out of fear!|Defeat Amarock 5 times. That first one didn't count I wasn't looking!|Defeat Amarock with Boxing Gloves equipped from the start of the fight.|Defeat Amarok without taking ANY damage. Not a single hit, not even one!|Defeat Amarok on your 1st, 2nd, 3rd, and 4th player, in that order!|Defeat Amarok on Chaotic mode.|Defeat Amarok on Chaotic mode, without equipping a weapon or helmet!|Kill Amarok on Chaotic mode on 6 players. This must be done in order!|Defeat Amarok on Nightmare. Heh, imagine having a nightmare about pixel art|Defeat Amarok on Nightmare with no Talent Points Spent. Star Talents are fine.",[1,5,1,1,4,1,1,6,1,1]],
    ["Achievement Hunter","Complete { Blunder Hills achievements, accessed with that button in the top left!","5",[10,15,20,25,30,40,50,60,70]]],
  [["Road to Max Damage","Deal { damage in a single attack. Crit damage counts!","",[600,2000,6000,25000,50000,100000,200000,400000,750000,999999]],
    ["Investing in... bubbles?","Reach a total level of { across all your Alchemy Bubbles. No, vials don't count.","",[15,60,130,300,650,1200,2700,5000,10000,16000]],
    ["Avast, Bankruptcy Ho!","Buy a total of { Golden Dubloons. Ye can do this across multiple days, arrgh!","",[5,20,75,200,700,2200,6000,10000,25000,100000]],
    ["Maximum Efficiency","Have at least } Skill efficiency in { different skills across your account.","500|1500|3000|5000|10000|25000|50000|250000|1000000|5000000|10000000",[2,2,3,3,4,4,5,5,6,6]],
    ["No Time to Brews!","Have the speed of your 4 Bubble Cauldrons add up to at least {/hr.","",[30,100,225,400,800,1500,6000,12000,50000,150000]],
    ["The Unstoppable USPS","Complete a total of { Post Office Orders across all companies.","",[10,25,50,75,110,180,275,500,750,1111]],
    ["Twilight Tombstone","}","Defeat Efaunt without playing his ribs like a xylophone, tempting as it may be|Defeat Efaunt 5 times... no, 7 times.|Defeat Efaunt without a Helmet and Shirt.|Defeat Efaunt in under 2 minutes|Defeat Efaunt on 6 players, in order starting with the 1st.|Defeat all arms of Chaotic Efaunt|Defeat Chaotic Efaunt without taking any damage|Defeat Nightmare Efaunt|Defeat Nightmare Efaunt in less than 120 seconds|Defeat Nightmare Efaunt with no helmet or weapon.",[1,7,1,1,6,1,1,1,1,1]],
    ["Achievement Cowboy","Complete { Yum-Yum Desert achieves, accessed with that button in the top left!","",[5,10,15,20,25,30,40,50,60,70]]],
  [["Why so Salty?","Refine a total of { Salts of any type.","",[25,150,600,2500,7000,25000,100000,200000,750000,2000000]],
    ["Poof, Cogone!","Trash a total of { Cogs. Er, I mean crocs... no, I did mean cogs.","",[10,40,120,250,500,1000,1650,2500,4500,8000]],
    ["My Shrines, m'lord.","In a single map, have the total lv of all shrines be at least {","",[4,12,24,35,48,70,86,100,120,150]],
    ["Printer go Brrrr","Print a total of { resources. If only you could sample gems...","",[5000,25000,100000,300000,1000000,2000000,5000000,15000000,40000000,100000000]],
    ["The True TD Wizard","Have your 'Best Waves' in Worship add up to at least {","",[25,40,70,100,130,170,220,280,370,500]],
    ["Come 'ere Critters!","Collect a total of { Traps. +2% shiny chance each time you complete this!","",[10,50,200,500,1200,2000,4000,8000,15000,30000]],
    ["Chill Out Big Boy!","}","Defeat Chizoar without making a pun about how 'cool' they are.|Defeat Chizoar 5 times. Like, for real this time, just 5.|Defeat Chizoar without a helmet, shirt, or pants.|Defeat Chizoar before he spawns ice orbs a 2nd time.|Defeat Chizoar on 8 players, in order starting with the 1st.|Defeat Chaotic Chizoar|Defeat Chaotic Chizoar without taking any damage|Defeat Nightmare Chizoar|Defeat Nightmare Chizoar before he spawns ice orbs a 3rd time.|Defeat Nightmare Chizoar on 4 players, in order starting from the 1st.",[1,5,1,1,8,1,1,1,1,4]],
    ["Achievement Inuit","Complete { Frostbite Tundra achieves, accessed with that button in the top left!","",[5,10,15,20,25,30,40,50,60,70]]],
  [["Firing Up Le Grill","Have { Fire when finishing a recipe in a kitchen.","",[200,1000,6000,40000,200000,1000000,6000000,50000000,200000000,1750000000]],
    ["Dishin' Out Some Meals","Upgrade Meal } to Lv. { within the Dinner Menu!","Turkey a la Thank|Salad|Garlic Bread|Cabbage|Sawdust|Bunt Cake|Mutton|Massive Fig|Giant Tomato|BillJackPepper",[2,5,7,10,14,17,20,23,27,30]],
    ["Cracking Eggs","Breed a } Mob { times.","Squirrel|Piggo|Mallay|Wild Boar|Mecho Mouse|Choccie|Cool Bird|Chippy|Panda|Hedgehog",[5,10,30,50,100,150,200,400,600,1500]],
    ["Mob Bullet Bursting","Deal { dmg in a Mob Battle within a 5sec timeframe.","",[200,1250,4000,15000,80000,400000,2500000,10000000,75000000,300000000]],
    ["Light 'em Up Up Up","Light up { lab features at the same time. Bonuses and jewels both count!","",[4,8,12,16,21,26,32,35,37,42]],
    ["Consolidating Chips","Equip { chips across all players in the Lab. Gonna need some lab levels for this","",[4,9,15,20,26,32,40,50,60,70]],
    ["Begone Troll!","}","Defeat the Massive Troll. He's the one who trolled you a while back...|Succeed at 20 of the Troll's mindgames, aka when he lets you hit him|Defeat the Massive Troll without failing a single Mindgame. He heals when you fail one.|Defeat the Troll on 5 players, in order, starting with the 1st|Kill the Chaotic Massive Troll, or CMT for short, or Chaotical Massiveie Trolle for long|Kill Chaotic Massive Troll on 6 players, starting with the 1st.|Kill Chaotic Massive Troll within the first 10 mindgames|Defeat the Nightmare Massive Troll, or Nightmare Massive T for short|Defeat Nightmare Troll on 10 players, in order from the 1st|Defeat Nightmare Troll within 5 mindgames, equipping the red boxing gloves",[1,20,1,5,1,6,1,1,10,1]],
    ["Achievement Astronaut","Complete { Hyperion Nebula achieves, accessed with that button in the top left!","",[5,10,15,20,25,30,40,50,60,70]]],
  [["Sailin' Round Town","Travel a total of {m in sailing.","",[100,1000,5000,50000,500000,2500000,20000000,100000000,400000000,2000000000]],
    ["Decked out Decks","Upgrade your boats { times. In other words, the Lv of all your boats combined.","",[20,160,360,640,1000,1440,2000,2750,3600,5000]],
    ["Divinilicious Licks","Have the total Divinity LV of all your characters add up to {","",[25,60,100,150,225,300,450,600,750,900]],
    ["Truly Riveting Gaming","Pick a total of { plants in gaming.","",[25,100,200,500,2000,7500,15000,25000,75000,200000]],
    ["Now I Aint Sayin You A...","Get A Gold Nugget Multi of at least {x.","",[10,100,500,2500,10000,25000,50000,100000,200000,999999]],
    ["Slab of Legend","Find a total of { items in the Slab.","",[500,600,700,800,900,1000,1100,1200,1300,1405]],
    ["Cracking The Kruk!","}","Defeat the evil KattleKruk Divinity from within his Volcano|Defeat Kattlekruk without letting moles heal him more than 5 times|Defeat Kattlekruk on 6 players, in order, starting with the 1st|Kill Chaotic Kattlekruk.|Kill Chaotic Kattlekruk without letting moles heal more than 3 times.|Defeat Chaotic Kattlekruk within 30 seconds of entering.|Defeat Chaotic Kattlekruk on 7 players, in order from the 1st|Defeat Nightmare Kattlekruk, the scariest boss of all time.|Defeat Nightmare Kattlekruk before he heals even once from moles|Defeat Nightmare Kattlekruk on 10 players, in order from the 1st",[1,1,6,1,1,1,7,1,1,10]],
    ["Achievement Promethean","Complete { Smolderin Plateau achieves, accessed with that button in the top left!","",[5,10,15,20,25,30,40,50,60,70]]],
  [["Crop Numbah","Have a total of { digits across all crops owned, so 813 apples is +3 digits","",[30,60,120,180,250,350,500,750,1000,1400]],
    ["OG, Oh Geez","Overgrow your crops a total of { times.","",[100,300,1000,2500,5000,10000,25000,50000,100000,250000]],
    ["Peak Sneak","Have at least one Ninja Twin with a Sneaking LV of {","",[20,30,50,75,100,120,140,160,180,210]],
    ["Gold's Charm","Have the total +LV of all your best Gold Charms in Sneaking add up to {","",[20,50,100,150,200,250,300,350,400,500]],
    ["Essential Digits","Have a total of { digits across all essence owned within Summoning.","",[4,10,15,20,30,45,60,80,100,125]],
    ["I'll Take It","Find { items while sneaking around.","",[10,25,100,250,500,1000,2000,3500,7500,15000]],
    ["Pillaging The Emperor!","}","Defeat the Emperor on his own sacred Castle Grounds|Reach Showdown 3 by defeating the Emperor twice|Defeat the Emperor on 3 players, in order, starting with the 1st|Reach Showdown 5 by defeating the Emperor twice.|Reach Showdown 10 by defeating the Emperor nine times.|Reach Showdown 15 by defeating the Emperor fourteen times.|Reach Showdown 21 by defeating the Emperor twenty times|Reach Showdown 50 by defeating the Emperor fourty nine times|Reach Showdown 75 by defeating the Emperor seventy four times|Reach Showdown 100 by defeating the Emperor ninety nine times",[1,1,3,1,1,1,1,1,1,1]],
    ["Achievement Theist","Complete { Spirited Valley achieves, accessed with that button in the top left!","",[5,10,15,20,25,30,40,50,60,70]]],
  [["Marathon Delver","Use up { or more Stamina in a single Spelunking Delve","",[100,500,3100,8000,20000,40000,80000,150000,250000,500000]],
    ["Record Depths","Have a total Best Depth of { across all tunnels, including Manic Mode!","",[50,300,1000,2500,5000,10000,25000,50000,100000,10000]],
    ["Minehead 1HKO","Deal { Damage in a single round of Minehead's Depth Charge!","",[5000,20000,100000,500000,2500000,10000000,50000000,250000000,1000000000,2000000000]],
    ["Smarti Sushi","Reach a total Knowledge LV across all your Sushi of {","",[100,200,300,500,750,1000,1300,1600,2000,2500]],
    ["Undisclosed Task","To be revealed in World 7 Part 3!","",[4,10,15,20,30,45,60,80,100,125]],
    ["Undisclosed Task","To be revealed in World 7 Part 3!","",[10,25,100,250,500,1000,2000,3500,7500,15000]],
    ["Sinking the Nautilus!","}","Defeat the World 7 boss!|Reach Showdown 3 by defeating the Emperor twice|Defeat the Emperor on 3 players, in order, starting with the 1st|Reach Showdown 5 by defeating the Emperor twice.|Reach Showdown 10 by defeating the Emperor nine times.|Reach Showdown 15 by defeating the Emperor fourteen times.|Reach Showdown 21 by defeating the Emperor twenty times|Reach Showdown 50 by defeating the Emperor fourty nine times|Reach Showdown 75 by defeating the Emperor seventy four times|Reach Showdown 100 by defeating the Emperor ninety nine times",[1,1,3,1,1,1,1,1,1,1]],
    ["Achievement Diver","Complete { Shimmerfin Achievements, not that you can yet!","",[5,10,15,20,25,30,40,50,60,70]]],
];
// daily task of each town: TaskDescriptions[w][8 + TaskZZ5[w]], as "text~goal"
const DAILY = ["Defeat 69 Poops. Try to resist your urge to jump on them though...~69|Say hi to Funguy. Like... literally say hi.~1|Chop 250 oak logs. Minigames will probably make this easier!~250|Chop 200 bleach logs. Minigames will probably make this easier!~200|Chop 150 jungle logs. Minigames will probably make this easier!~150|Chop 100 forest fibre logs. Minigames will probably make this easier!~100|Chop 75 toilet logs. You can find this tree somewhere smelly!~75|Chop 50 veiny logs. You can find this tree somewhere tree-y!~50|Mine 200 copper ores.~200|Mine 125 iron ores.~125|Mine 80 gold ores.~80|Mine 50 platinum ores.~50|Save the Picnic Stowaway from having lunch with his Inlaws~1|Get a score of at least 3 in the Spiketrap Surprise minigame.~3|Say 'sit noob' over the destroyed rubble of a very big bad doggy~1|Sell one of your boss keys to the tiki vendor in the Forest Villa town.~1|Gaze upon Bolby Yoga... or is it Baba Yo Gabba Gabba? Just go see the House Boss~1|Drop a green leaf on Stiltzcho.~1|Wear a Gem Shop hat. Or say in chat 'Gimme a free pass Lava or Ill rate 1 star'.~1|Send a bonus to a friend! Easily done through the Friends Tab in the Codex!~1|Add someone to your friends list! Make sure to enable '2x tap' in the Options!~1|Double tap on a player who is over Lv. 50! Make sure to enable '2x tap' in the Options!~1|Deposit a statue because I told you to, you simp! lol... whats a simp btw?~1|Grill some raw iron into a sizzlin stack of 25 Iron Bars! Juicy!~1|Craft 5 Farmer Brims.~5|Craft 1 Flip Flops.~1|Craft 3 Torn Jeans. Hopefully it isnt their right ankle being scraped...~3|Craft 4 Orange Tee's, better make them Extra Large too.~4","Reel in 150 Goldfish. No, theyre not smiling back, why do u ask?~150|Reel in 80 Hermit Cans. Mhmmmm, oily!~80|Reel in 50 Jellyfish. Don't use their tentacles as shoelaces!~50|Reel in 20 Bloaches. Go on then, no use reading any longer!~20|Catch 200 bugs, specifically Flies.~200|Catch 150 bugs, specifically Butterflies.~150|Catch 100 bugs, specifically Cereal.~100|Catch 50 bugs, specifically Fruitflies.~50|Turn 2 Obols into fragments.~2|Say 'Those would be cool crusade bosses' at the Sands of Time~1|Get hit by the desert boss's most deadly attack~1|Drop Bobjoepickle into the Cauldron. Good luck!~1|Pick up 300 Items. Also, don't lift with your back IRL, only in game!~300|No Daily Task today, have a rest day!~1|Defeat 69 Crabcakes actively.~69|Defeat 69 Sandcastles actively.~69|Defeat 69 Mashed Potatos actively.~69","Collect 1 Froge from a trap. Just don't let it hop away!~1|Collect 1 scorpie trap. Just don't let it sting you in 'that' area!~1|Collect 1 Mousey from a trap. Just don't let it gross you out!~1|Collect 1 Pingy from a trap. Just don't let it ping you in discord!~1|Defeat 150 Glublins in Tower Defence. Good, they're ugly anyway!~150|Defeat 100 Moonmoons in Tower Defence.~100|Defeat 80 Nuttos in Tower Defence.~80|Defeat 60 Snowmen in Tower Defence.~60|Make 4 Cogs. You can make them in Quick-ref by the way!!~4|Checkout 'Star Player' Talent for any class, 1 times.~1|Defeat 10 Xylobones in the Colosseum, summoned from the Skull Rock.~10|Defeat 300 of any monster in Tower Defence.~300|Say 'LMNOP Gang' next to anyone whose name starts with L,M,N,O or P~1|Refine any salt. Yep, super painless, right?~1|Defeat 69 Sheepies actively~69|Melt 69 Bloques actively. You know, like defeat them.~69|Defeat 69 Quenchies actively.~69","Defeat 1 Crystal monster from any world.~1|Defeat 1 Miniboss from any world.~1"];
const goalTxt = (x, g) => (g < 1e6 ? Math.round(g).toLocaleString('en-US') : x.fmt(g));
// [per level, options] for each merit
const MERIT = [[[0,"B|C|E|F|H|BCEFH"],[2,""],[4,""],[5,""],[7,""],[0,"Shoes|Pants|Torso|Helmet|Pendant|SoldOut"],[30,""],[0,""]],[[5,""],[2,""],[1,""],[5,""],[7,""],[0,"Shoes|Pants|Torso|Helmet|Ring|SoldOut"],[30,""],[5,""]],[[5,""],[2,""],[2,""],[5,""],[0.5,""],[0,"Shoes|Pants|Torso|Helmet|Pendant|SoldOut"],[1,""],[0,""]],[[1,""],[2,""],[1,""],[20,""],[1,""],[0,"Shoes|Pants|Torso|Helmet|SoldOut"],[1,""],[0,""]],[[3,""],[2,""],[1,""],[30,""],[5,""],[0,"Shoes|Pants|Torso|Helmet|Spear|Bow|Wand|Gloves|Scarf|SoldOut"],[5,""],[0,""]],[[5,""],[1,""],[2,""],[3,""],[1,""],[0,"Shoes|Pants|Torso|Helmet|SoldOut"],[5,""],[0,""]],[[15,""],[1,""],[20,""],[1,""],[10,""],[0,"Shoes|Pants|Torso|Helmet|SoldOut"],[5,""],[0,""]]];
const TRAITS = [["Beginner",5,["+5 Max HP","+3 Base Damage","+5 Max MP"]],["Kinda Cool",10,["Start each dungeon run with 2 grey RNG items","Start each dungeon run with 1 green RNG item","50% to start each dungeon run with 1 blue RNG item"]],["Strategery",15,["Each grey RNG item also gives +1% drop chance","Each green RNG items also gives +1 base dmg","Each Blue RNG item also gives +3 base mana","Each purple RNG item also gives +5 base dmg"]],["Da Cred",20,["Dungeon Credits drop +30% more often from mobs and bosses","Dungeon Flurbos, the pink ones, drop +30% more often from mobs and bosses"]],["Drop Drip",25,["Enhancers drop from mobs instead of equipment 25% more often","Equipment drop from mobs instead of enhancers 25% more often","Weapons drop instead of armor ~ jewelry 25% more often","Armor ~ jewelry drop instead of weapons 25% more often"]],["Cash Money",30,["Shop prices of Equipment scales up 30% slower","Shop prices of enhancers scales up 40% slower","Shop prices of RNG items scale up 15% slower"]],["ChOiIiCe",35,["RNG items from shops sometimes have +1 choices","RNG items from anywhere but shops sometimes have +1 choices","Higher rarity RNG items, aka green or better, are 25% more likely"]],["Royale",40,["100% chance to start each dungeon with 1 purple RNG item of 4 choices.","Start each dungeon with 2 green, 2 grey, and 2 blue RNG item"]],["Endothelium",50,["Max HP is 2, mobs deal 1 dmg, but you start with 5 Blue RNG items.","Buying RNG items from shop gives 2 instead of 1, but only 40% of the time.","Max MP is 1. Also +150% basic attack spd and start with 1 purple RNG item of 4 choices","Each RNG item gives +1% Dungeon Credits (Other Endothelium Traits give this bonus too!)"]]];
const RNG = [["Helping Heart","Common",10,"Increases your max HP by +{"],["Rusty Blade","Common",10,"Increases your base damage by +{"],["Mana Crystal","Common",10,"Increases your max MP by +{"],["Sandulls","Common",10,"Increases your Move Speed by +{%"],["Pan Lid","Common",10,"Increases your Block Chance by +{%. I Guess pan lids are effective shields!"],["Rabbit Paw","Common",8,"Increases your Drop Rate by +{%"],["Tax Ledger","Common",8,"Monsters drop +{% more Cash to spend at NPC shop."],["Big Ol Belly","Common",10,"Food heals is +{% more effective, and immediately drops 2 food items!"],["Decaf Latte","Common",8,"Skilling speed is +{% faster. Things like mining, fishing, and other skill actions."],["Sharp Eye","Common",6,"Increases critical hit chance by +{%. Critical hits are epic!"],["Unbalanced Scale","Common",7,"All items you can sell are worth +{% more. Bruh, that's so money!"],["Sugar Rush","Common",7,"Increases regular attack speed by +{%. Pow pow pow!"],["Handy Icepick","Common",8,"Regular attacks have a +{% chance to hit an additional line of damage."],["Stardew Drop","Common",10,"Increase damage by +{% if MP is full. FULL, remember."],["Grey Grumblo","Common",10,"Increases damage by +{% if all RNG items you've selected are Grey Rarity"],["Muscle Memory","Common",10,"Each skilling action you perform increases damage by +{% up to +50%"],["Boss Skull","Common",8,"Increases boss damage by +{%"],["Golden Dice","Common",5,"Gives you a chance to get an additional Loot Dice based on how much Cash you have at the end."],["Plump Dice","Common",5,"Gives you a chance to get an additional Loot Dice based on how much HP you have at the end."],["Recycler","Common",30,"Drops a new RNG item to pick up. {% chance to drop an additional RNG item."],["Sucker Punch","Uncommon",5,"Increases Critical Damage by +{%"],["Thorny Rose","Uncommon",5,"+{ Max HP, but take 6 damage. This can be lethal, watch out!"],["Battery","Uncommon",5,"Attack abilities cooldown +{% faster."],["Liars Craps","Uncommon",5,"+{% drop rate, -{% Max HP."],["Blood Vial","Uncommon",5,"+2% Dmg every 1% HP missing, up to {%. Having more of this item only increases max cap."],["Fashion Sense","Uncommon",8,"Equipment drops being of a higher rarity will happen +{% more often."],["Can of Varnish","Uncommon",6,"Rusty Blades gives +{% more base DMG. Also comes with 1 Rusty Blade, what a deal!"],["Spare Change","Uncommon",6,"Every 30 seconds, if you're standing still, you'll notice some cash on the floor!"],["Sneaky Cap","Uncommon",5,"For every minute you go undamaged, +{% crit chance, up to +30%."],["Ninja Smoke","Uncommon",10,"+{ sec of invincibility time whenever you get hit."],["Tortoise Shell","Uncommon",5,"Each time you get hit, +0.3% block chance, up to a max of +{%"],["Vampire Fangs","Uncommon",8,"Whenever you kill a monster, {% chance to heal +1 HP."],["Dead Book","Rare",5,"+{% Dmg and Crit chance for each monster type you defeat, even before getting this."],["Armadillo","Rare",5,"+{ base damage for every 10 Max HP you have. Also gives 2 Helping Hearts, because he loves u!"],["Spiky Spine","Rare",6,"Whenever you get hit, deal {% damage to that monster. If you block, deal a critical hit."],["Single Cut","Rare",5,"Take 10 dmg, and gain +{% dmg. Also, 90% chance this item will drop on the floor again."],["RNG Voucher","Rare",5,"Selling any enhancer has a {% chance to drop an RNG item of 1 choice."],["Prepaid Debit Card","Rare",4,"Auto purchases 4 of each equipment, free of charge. Also multiplies current cash by {x"],["Super Soda","Rare",5,"Basic attack hits regen {% mana. Also comes with 1 sugar rush, so you can pop pop pop!"],["3 of a Kind","Rare",5,"For every RNG item you have 3 or more of, get +1 more of that item!"],["Angelite","Epic",5,"If you die, use up this item and revive instantly without losing 2 RNG items. Also +{% drop Rate."],["Genesis Sphere","Epic",5,"Choosing a Grey rarity RNG item has a {% chance to drop a new grey RNG item, up to 60%"],["Shattered Mirror","Epic",5,"Whenever you cast an attack ability, {% chance to cast it again shorty after for no mana cost."],["Transmogrifier Box","Epic",5,"Lose all Grey RNG items that you have just 1 of, and get a new one for each one you lost."],["Coin Flip","Epic",5,"Heads you get an Orange RNG item if you have none, tails you get 4 grey RNG items."],["Horn of the Foal","Legendary",10,"+15% Crit Chance, +{% Crit Dmg, and -60% max HP. Oh, and Non Crits deal no damage."],["Stone of the Bulwark","Legendary",10,"-85% attack speed and mana regen. +30% Block chance and +{% damage."],["Triad of Manafine","Legendary",10,"+100% Max Mana, +120% Atk cooldown spd. +{% Mana regen every hit, but no more passive regen."]];
// RNG item: the achievement that unlocks it (idleon.wiki Dungeons page). Items not listed are open from the start.
const RNGACH = { 'Unbalanced Scale': "5 'hunned Copper", 'Sugar Rush': "1.5 Ki'log'grams", 'Handy Icepick': 'Copper Quipment', 'Grey Grumblo': 'Naked and Unafraid', 'Muscle Memory': '20 Bundles of Jungle', 'Boss Skull': 'Shut it Poochy', 'Golden Dice': '2 Tons of Iron', 'Spare Change': 'Wode Together', 'Blood Vial': 'Colosseum Contender', 'Vampire Fangs': 'Right to Bear Iron', 'Horn of the Foal': 'House Flipper', 'Stardew Drop': 'Rat-a-tat-tat', Recycler: 'Specializational!', 'Fashion Sense': "Careful, it's Sharp!", 'Can of Varnish': 'Bigtime Bloacher', 'Sneaky Cap': 'Well Learned', 'Ninja Smoke': 'Hammer Bub', 'Tortoise Shell': 'Jellyfish Jelly', 'Single Cut': 'Vial Noob', 'Shattered Mirror': 'Efaunt Trumped', 'Transmogrifier Box': 'Vial Connoisseur', 'Plump Dice': "Croakin' Froge", 'Spiky Spine': 'Blunder Skull', 'RNG Voucher': 'Souped Up Salts', Angelite: 'Smirky Souls', 'Genesis Sphere': 'Good Times Roll', 'Stone of the Bulwark': 'I Sawed...', 'Prepaid Debit Card': 'Michelin Ranked', 'Super Soda': 'Milky Wayfarer', '3 of a Kind': 'Good Plate', 'Coin Flip': 'Mutant Massacrer', 'Triad of Manafine': 'Matrix Wickermen' };
const ACHRNG = Object.fromEntries(Object.entries(RNGACH).map(([k, v]) => [v, k]));
const GUILD = [["Guild Gifts","+{% chance for an extra Guild Gift to be added to your",700,100,100,10,40],["Stat Runes","+{ Total All Stats",40,50,50,20,60],["Rucksack","+{% Total Carry Cap",70,50,50,20,70],["Power of Pow","+{ Weapon Power",10,50,50,20,80],["REM Fighting","+{% Fight AFK gain rate",10,50,50,30,90],["Make or Break","+{% Production Rate in Town Skills",30,50,50,30,100],["Multi Tool","+{% Total Skill Efficiency",30,50,50,20,80],["Sleepy Skiller","+{% Skill AFK gain rate",10,50,50,30,90],["Coin Supercharger","+{% Cash for each world you've reached",20,20,100,30,120],["Bonus GP for small guilds","+}% GP earned if your guild has ] members or less",200,50,50,10,10],["Gold Charm","+{% Total Drop Rate",40,50,50,20,60],["Star Dazzle","+{ Star Talent Points",120,50,50,20,70],["C2 Card Spotter","+{% Card Drop Rate",60,50,50,20,80],["Bestone","+{% Stone Upgrade Success chance",16,50,50,30,90],["Skilley Skillet","+{% Skill EXP for all skills",30,120,200,40,150],["Craps","+{% chance to get an AFK Reroll",28,50,50,20,80],["Anotha One","+{% chance for 2x EXP when claiming AFK",26,50,50,30,90]];
const GTASK = [["Defeat Monsters",300,10],["W1 Daily Task",1,10],["W2 Daily Task",1,10],["Defeat any Boss",20,30],["Claim 5+ Hour AFK gain",35,30],["Claim Guild Points",250,30],["Choppin Minigame Score",20,10],["Pick up Item Drops",300,10],["Play W1 Colosseum",1,10],["Play W2 Colosseum",1,10],["Defeat a World Boss",1,10],["Fishing Minigame Score",4,10],["Sign Post Office Order",1,10],["Catching Minigame Score",11,10],["Mining Minigame Score",5,10],["Play Party Dungeon",1,10],["Filler",15,10],["Filler",15,10],["Filler",15,10],["Filler",15,10],["Filler",15,10],["Collect Cards",25,30],["Defeat Crystal Mobs",5,30],["Defeat a Chaotic Boss",1,30],["Play Party Dungeons",4,30],["Filler",17,30]];
export const SETS = {"Blunder Hills":["{% EXP if below Lv 50",8],"Yum Yum Desert":["{% All Food Effect",10],"Easy Resources":["{% Skill Efficiency",8],"Medium Resources":["{% Skill EXP Gain",5],"Frostbite Tundra":["{% DEF and ACC",5],"Hard Resources":["{% Skill AFK Gain Rate",2],"Hyperion Nebula":["{% Crit Chance",6],"Smolderin' Plateau":["{% Fight AFK Gain Rate",2],"Spirited Valley":["{% Multikill Per Tier",6],"Shimmerfin Deep":["{% Class Exp (Multi)",10],"Dungeons":["{% more Dungeon Credits",5],"Bosses":["{% Dmg, Drop, and EXP",6],"Events":["{% Drop Rate",7]};
const COMP = "babaMummy rift2 ram Crystal3 sheep w5b1 beanG slimeG jarSand bloque frogG slimeBz caveC w6d3 rift3 w6b4 Crystal4 w5b6 frogBIG potato w4b1 frogP glass mushG Pet10 Pet12 Pet3 reindeer w7d1 Pet0 Pet1 Pet2 Pet4 Pet5 Pet6 Pet8 Pet11 w7e1 w7a5 w7a8 w7a4 Crystal6 w7a3 w7a7 w7a10 w7a1 coconut snakeG mushP bubba snakeR w6c2b w7b5 w7b1b w7b6b w7b11 w7b10 w7b12 bubbab acorn babaHour babayaga branch carrotO caveA caveB crabcake crabcakeB Crystal0 Crystal1 Crystal2 Crystal5 demonP frogGG frogR frogY ghost goblinG mamoth mimicA moonman mushR mushW pincermin plank potatoB ratB rift1 rift4 sheepB sandcastle sandgiant shovelR shovel skele skele2 slimeB slimmer snailZ snakeB snakeY snowball speaker steak steakR cathie w4a2 w4a3 w4b2 w4b3 w4b4 w4c1 w4c2 w4c3 w4c4 w5a1 w5a2 w5a3 w5a4 w5a5 w5b3 w5b4 w5b5 w5c1 w5c2 w6a1 w6a2 w6a3 w6a4 w6a5 w6b1 w6b2 w6b3 w6c1 w6c2 w6d1 w6d2 w7a2 w7a6 w7a9 w7a11 w7a12 w7b1 w7b2 w7b3 w7b4 w7b6 w7b7 w7b8 w7b9 T1a T1b T1c rift5 w7b3b w4b4b slimeR Pet7 slugG PotG slimeB poppy w6b2b w5b5b T2a T2b T2c fm_frog caveD fm_goose r0a r0b r0c r0d fm_rat T3a T3b T3c w7c3".split(' ');
// slab entries the community marks as not obtainable
const GONE = new Set("Quest42 Quest49 Quest50 EquipmentShoes2 EquipmentPendant18 TestObj4 TestObj5 TestObj8 TestObj14 TestObj15 TestObj16 EquipmentPants11 EquipmentSmithingTabs7 EquipmentSmithingTabs8 Quest8 StampB28 StampB29 StampB33 StampB35 CardsC13 CardsC14 CardsC15 CardsD12 CardsD13 Trophy4 Trophy7 StampsA22 StampsA25 DoubleAFKtix ObolFrag DeliveryBox StampC17 FishingRod1 CatchingNet1 FoodHealth8 EquipmentCape1 EquipmentHats72 EquipmentHats55 MaxCapBagFi0 MaxCapBagB0 MaxCapBagTr0 MaxCapBagTr2 MaxCapBagS0 MaxCapBagS2 Spice0 Spice6 Spice9 StampC13 TalentPoint5 DungWeaponSwordE5 DungWeaponBowE5 DungWeaponWandE5 DungWeaponPunchE5 DungWeaponPunchF1 DungWeaponPunchF2 DungWeaponPunchF3 DungWeaponPunchF4 DungWeaponPunchF5 DungWeaponWandF1 DungWeaponWandF2 DungWeaponWandF3 DungWeaponWandF4 DungWeaponWandF5 DungWeaponBowF1 DungWeaponBowF2 DungWeaponBowF3 DungWeaponBowF4 DungWeaponBowF5 DungWeaponSwordF1 DungWeaponSwordF2 DungWeaponSwordF3 DungWeaponSwordF4 DungWeaponSwordF5".split(' '));

// ---- shared helpers
export const held = (x, raw) => x.sum(x.w.holdersOf(x.s, raw).map((h) => h.qty));
const pct = (a, b) => (b > 0 ? Math.max(0, Math.min(1, a / b)) : 0);
const cut = (t, n = 150) => { t = String(t || ''); return t.length <= n ? t : t.slice(0, n - 3).replace(/\s+\S*$/, '') + '...'; };
const name = (x, raw) => x.w.node('item:' + raw)?.n || x.item(raw);
const onMap = (x, m) => x.chars.filter((c) => x.num(x.s[`CurrentMap_${c.i}`], -1) === m).map((c) => c.name);
const none = (text) => ({ blocks: [{ type: 'tips', items: [{ text }] }] });
const locked = (why) => ({ headline: 'No data yet', sub: why, locked: true });
const GREEN = 1e7;
const dot = (t) => { t = String(t || '').trim(); return !t || /[.!?]$/.test(t) ? t : t + '.'; };
// slab entries whose art is missing from the icon set
const NOART = /^(Bone3|Dust3|Tach\d|EquipmentHats147|EquipmentCape23|EquipmentNametag44|EquipmentGown9)$/;

// ---- achievements: [how, icon, farm items]. Missing ones fall back to the game's own text.
const ACH = {
  'Minecart Maniac': ['Mining minigame: slam the cart on a yellow ore vein. It is worth 3 points instead of 1.', 'ClassIcons42'],
  'Two-Time Savior': ['Wear a Blunder Hero trophy while a second one sits in the same inventory. It is the reward of Champion of the Grasslands (Scripticus, Blunder Hills), so a second character must finish that quest.', 'Trophy6', ['Trophy6']],
  'Seriousleaf-ast!': ['Choppin minigame: let the leaf bounce for about 30 minutes until it reaches hyperspeed, scoring now and then so the speed shows, then score a point.', 'ClassIcons44'],
  'Heyo!': ["Type 'Hi' (case-sensitive) to 250 different players without closing the game. Changing server is allowed.", 'EquipmentRingsChat1'],
  "Threadin' the Needle": ['Catching minigame: fly through hoops without a miss. After 20 to 25 in a row (sources differ) a tiny lava hoop appears. Pass through it.', 'ClassIcons47'],
  'Two Desserts!': ['Wear a YumYum Sheriff trophy with a second one in the same inventory. It comes from The New Sheriff (Cowbo Jones, YumYum Grotto), so a second character must finish that chain.', 'Trophy11', ['Trophy11']],
  'Bigtime Bloacher': ['Make one storage stack of exactly 100,000 Bloaches. Drag a stack into the chest with split stack.', 'Fish4', ['Fish4']],
  'Fish Aint Biting': ['Fishing minigame: fail 100 times in a row, then catch a fish.', 'ClassIcons45'],
  'Tomb Completionist': ['Crypt of Snakenhotep (Heaty Hole, W2): beat the normal boss, then Enraged (break every skull statue), then Inevitable (break every tombstone in its five rooms).', 'CardsH1'],
  'Wazzzzam!': ['Crypt of Snakenhotep (Heaty Hole, W2): do far better than the pass mark in 125 rooms. Counts across runs.', 'DungeonA3'],
  'Just Passing By': ['Crypt of Snakenhotep (Heaty Hole, W2): pass 30 rooms by doing what the room line says. Counts across runs.', 'DungeonA3'],
  'Dungeon Wallop': ['Hit 25,000 in one blow in any dungeon. Stack crit with Sharp Eye, Sucker Punch and Horn of the Foal.', 'LootDice'],
  'Boss Defeated': ['Glacial Basement (Inside the Igloo, W3): do as many jobs as you can for RNG items, then the Ice Guards, then Glaciaxus.', 'LootDice'],
  'Manager Defeated': ['Glacial Basement, second Glaciaxus difficulty. Same plan: jobs first, then guards, then the boss.', 'LootDice'],
  'Kingpin Defeated': ['Glacial Basement, third Glaciaxus difficulty.', 'LootDice'],
  'Capitalist Win': ['Complete 1,000 jobs in the Glacial Basement (Inside the Igloo, W3). Counts across runs.', 'LootDice'],
  'Matrix Wickermen': ['Lab AFK hours of all characters add up. Leave more characters AFK in the World 4 Lab.', 'ClassIcons53'],
  'I LOVE These Mobs': ['Get a Breedability VII heart on 15 mobs in the nest. The wiki notes World 4 mobs do not count.', 'ClassIcons52'],
  'The True Pirate': ['Siege Breaker: keep Pirate Flag up so kills spawn Plunderous mobs, then kill those.', 'ClassIcons22'],
  'The True Emperor': ['Elemental Sorcerer: cast Dimensional Wormhole and kill the Wormhole mobs it spawns.', 'ClassIcons34'],
  'POiNG Champion': ['Gaming: score 25,000 in POiNG. One sitting.', 'ClassIcons56'],
  'Chemical Collector': ['Gaming: harvest 1,000 Chemical plants.', 'ClassIcons56'],
  'Hug from Timmy': ["Justice Monument (W5 Caverns): finish Little Timmy's four Ice Cream Justice cases.", 'Trophy17'],
  'Leet Lanterns': ['Hold exactly 1,337 Dark Lanterns in storage. Split the stack and move the rest to an inventory until the chest shows 1,337.', 'SpiB2b', ['SpiB2b']],
  'Major Overgrowth': ['Leave one plot unharvested until its overgrowth reads 1,024x. Overgrowth chance bonuses shorten the wait.', 'FarmCrop0'],
  'Unreal Overgrowth': ['Leave one plot unharvested until its overgrowth reads 8,192x.', 'FarmCrop0'],
  'Doctor Repellant': ['Plant the first seed and lock the plot while it is an apple. Keep harvesting until the Depot holds 10,000. Do not trade them away.', 'FarmCrop0'],
  'Cob Enjoyer': ['Grow the seed that makes corn and lock plots on corn until the Depot holds 1,000,000. Keep it out of trades.', 'FarmCrop44'],
  'Science Post Doc': ['Find 110 different crops. The Farming board lists the seeds that still hide new ones.', 'FarmCrop100'],
  'Crop Flooding': ['Use 106 Insta-Grows in one visit, without leaving the farm map. Save the daily ones first.', 'FarmCrop3'],
  'Legumulucky': ['Trade the Legumulyte (Troll Broodnest) crops worth exactly 777 magic beans. Change what the Depot holds until the offer reads 777.', 'FarmCrop6'],
  'Big Time Land Owner': ['Own 27 plots: Day Market Land Plots, the first three W6 farming merits and gem shop Plot Of Land all add.', 'FarmCrop9'],
  'Yellow Belt': ['Sneaking: find a Yellow Belt charm at exactly +50.', 'ClassIcons58'],
  'Straw Hat Stacking': ['Sneaking: put five Straw Hats in a row in the ninja inventory. They drop on floors 1 and 2.', 'ClassIcons58'],
  'Spectre Stars': ['Finish every World 6 constellation. The Telescope shows progress.', 'Trophy23'],
  'Big Big Hampter': ['Drop 100,000 Golden Hampter Gummy Candy on The Beanstalk (its second deposit).', 'FoodG10', ['FoodG10']],
  'Beanstacker Prodigy': ['Give 14 different golden foods to The Beanstalk (Spirit Village, W6), 10,000 of each. The items below are the ones not on it yet, most owned first.', 'FoodG1'],
};
const ACH_NOW = {
  'Two-Time Savior': (x) => [held(x, 'Trophy6'), 2], 'Two Desserts!': (x) => [held(x, 'Trophy11'), 2],
  'Doctor Repellant': (x) => [x.num(x.s.FarmCrop?.[0]), 1e4], 'Cob Enjoyer': (x) => [x.num(x.s.FarmCrop?.[44]), 1e6],
  'Science Post Doc': (x) => [Object.keys(x.s.FarmCrop || {}).length, 110], 'Big Big Hampter': (x) => [x.own('FoodG10').total, 1e5],
  'Beanstacker Prodigy': (x) => [x.list(x.s.Ninja?.[104]).slice(0, 17).filter((v) => x.num(v) > 0).length, 14],
};
// golden foods in Beanstalk order (Ninja[104])
const STALK = ['PeanutG', 'ButterBar', ...Array.from({ length: 15 }, (_, i) => 'FoodG' + (i + 1))];
const ACH_ITEMS = {
  'Beanstacker Prodigy': (x) => STALK.filter((r, i) => x.num(x.s.Ninja?.[104]?.[i]) <= 0 && r !== 'FoodG15').sort((a, b) => x.own(b).total - x.own(a).total).slice(0, 4),
};
// exact stacks: enough owned means it is only a matter of splitting
const ACH_OWN = { 'Bigtime Bloacher': ['Fish4', 1e5], 'Leet Lanterns': ['SpiB2b', 1337], 'Wurm Wumbo': ['LavaC2', 1e8] };
const WN = ['Blunder Hills', 'Yum-Yum Desert', 'Frostbite Tundra', 'Hyperion Nebula', 'Smolderin Plateau', 'Spirited Valley'];
const WT = ['Trophy6', 'Trophy11', 'Trophy13', 'Trophy15', 'Trophy17', 'Trophy23'];
const QUICK = /^(Two-Time|Two Desserts|Straw Hat|Crop Flooding|Minecart Maniac|Legumulucky|Doctor Repellant|Cob Enjoyer|Seriousleaf|Hug from|Heyo)/;
const achRows = (x) => (x.C.ach || []).map((a, i) => ({ i, w: Math.floor(i / 70) + 1, n: String(a[0]), q: x.num(a[1]), d: String(a[2]).replace(/SECRET ACHIEVEMENT -+ ?/, 'Secret. ').replace(/[^\x20-\x7e]/g, ''), r: String(a[3] || ''), cur: x.num(x.s.AchieveReg?.[i]) })).filter((a) => !/filler/i.test(a.n));
// gems, candy and title screens end there; everything else keeps paying
const lasting = (r) => /%|Talent|Access|RNG|1\.\d|recipe|unlock/i.test(r);
const short = (r, n) => (/RNG item unlock/i.test(r) && ACHRNG[n] ? r.replace(/RNG item unlock/i, `Unlocks ${ACHRNG[n]} in dungeons`) : r).replace(/ ?(bonus )?for all characters.*/i, '').replace(/ outside of dungeons?/i, '');

// ---- dungeons (costs from the game's own formulas)
const flurboCost = (lv) => Math.floor(1 + Math.pow(1.7 * lv, 1.05) * Math.pow(1.027 + ((lv - 30) / (lv + 30)) * 0.01 * Math.floor((lv + 970) / 1000), lv));
const creditCost = (lv) => Math.floor(2 + Math.pow(1.5 * lv, 1.04) * Math.pow(1.024 + ((lv - 60) / (lv + 60)) * 0.01 * Math.floor((lv + 940) / 1000), lv));
const costTo = (f, a, b) => { let t = 0; for (let i = a; i < b; i++) t += f(i); return t; };
const DSTAT = ['Max HP', 'Max MP', 'Base Damage', 'Total Dmg', 'Crit Chance', 'Move Speed', 'Block Chance', 'Drop Rarity'];
const dungOpen = (x) => x.num(x.o[71]) > 0 && Array.isArray(x.s.DungUpg?.[1]) && Array.isArray(x.s.DungUpg?.[5]);
const dungRank = (x) => { const k = x.C.dungeonRankReq.findIndex((r) => x.num(x.o[71]) < r); return k < 0 ? x.C.dungeonRankReq.length : k; };
const BOSS = [['frogGR', 'Gazebo, 700 HP'], ['frogGR2', 'Gazebo, 17.5K HP'], ['frogGR3', 'Gazebo, 350K HP. Opens the Eldritch Croaker huts'], ['frogGR4', 'Gazebo, 1.4M HP. Needs 30 of the Croaker drop'], ['snakeZ', 'Crypt, after five passed rooms'], ['snakeZ2', 'Crypt, break every skull statue first'], ['snakeZ3', 'Crypt, break every skull tombstone first'], ['iceBossZ', 'Glacial Basement, first difficulty'], ['iceBossZ2', 'Glacial Basement, second difficulty'], ['iceBossZ3', 'Glacial Basement, third difficulty']];
const PICK_TRAIT = [1, 0, 0, 0, 0, 2, 1, 0, 1]; // the guide's pick in each tier
const FLURBO_ICON = ['ClassIcons43', 'TalentPoint1', 'XP', 'XPskill', 'Cash', 'CardsA1', 'EquipmentShirts1', 'Timecandy1'];
const DSTAT_ICON = ['FoodHealth1', 'FoodPotMana1', 'EquipmentPunching1', 'EquipmentSword1', 'CardsA3', 'FoodPotGr1', 'EquipmentShirts1', 'LootDice'];
const RARITY = { Common: 'ObolBronze0', Uncommon: 'ObolSilver0', Rare: 'ObolGold0', Epic: 'ObolPlatinum0', Legendary: 'ObolPink0' };
// Happy Hours repeat every week, counted from Thursday 00:00 UTC. The list holds the second each one ends.
export const happyTimes = (x) => {
  const hh = x.list(x.s.servervars?.HappyHours).map((v) => x.num(v)).filter((v) => v > 0), t = Math.floor(x.s.time / 1000), wk = 604800, base = Math.floor(t / wk) * wk;
  return [0, 1].flatMap((k) => hh.map((h) => base + k * wk + h - 3600)).filter((v) => v > t).sort((a, b) => a - b).map((v) => v * 1000);
};
const happy = (x) => happyTimes(x).map((v) => new Date(v).toLocaleString('en-GB', { weekday: 'short', hour: '2-digit', minute: '2-digit' }));

// ---- gem shop: copies wanted by the end of each tier (IdleOn AutoReview tiers)
const GTIER = {
  S: 'Infinity Hammer:1|Bleach Liquid Cauldrons:1|Crystal 3d Printer:1|Richelin Kitchen:1|Divinity Sparkie:1|Instagrow Generator:1|Extra Card Slot:4|King Of All Winners:5|Legend Talent Pts:5',
  A: 'Item Backpack Space:1|Storage Chest Space:2|Carry Capacity:2|Weekly Dungeon Boosters:1|Bleach Liquid Cauldrons:2|Zen Cogs:2|Tower Building Slots:1|Royal Egg Cap:3|Souped Up Tube:1|Chest Sluggo:2|Divinity Sparkie:2|Lava Sprouts:1|Conjuror Pts:1|Instagrow Generator:3|Shroom Familiar:1|Plot Of Land:2|Gallery Showcases:6',
  B: 'Item Backpack Space:2|Storage Chest Space:4|Carry Capacity:4|Weekly Dungeon Boosters:2|Food Slot:1|Bleach Liquid Cauldrons:3|More Sample Spaces:2|Zen Cogs:4|Tower Building Slots:2|Royal Egg Cap:5|Fenceyard Space:2|Chest Sluggo:6|Parallel Villagers:2|Conjuror Pts:3|Plot Of Land:4|Instagrow Generator:5|Davey Jones Training:8|Bling Bags:8|More Coral:10|Super Auto Mode:2',
  C: 'Item Backpack Space:3|Storage Chest Space:8|Carry Capacity:6|Weekly Dungeon Boosters:3|Food Slot:2|Bleach Liquid Cauldrons:4|More Sample Spaces:4|Tower Building Slots:4|Fenceyard Space:4|Chest Sluggo:9|Parallel Villagers:5|Resource Boost:2|Conjuror Pts:6|Plot Of Land:6|Shroom Familiar:2|Instagrow Generator:7|Novelty Jade Coins:7|Super Auto Mode:4',
  D: 'Item Backpack Space:4|Carry Capacity:8|Ivory Bubble Cauldrons:4|More Sample Spaces:6|Zen Cogs:8|Souped Up Tube:3|Fenceyard Space:6|Chest Sluggo:12|Resource Boost:4|Conjuror Pts:12|Opal:8|Plot Of Land:8|Instagrow Generator:8',
};
// name: [icon, what one copy does, where in the shop]
const GINFO = {
  'Infinity Hammer': ['GemP1', 'Make two anvil items at once', 'World 1 & 2'], 'Bleach Liquid Cauldrons': ['ClassIcons46', '1.5x cap and 1.5x regeneration for one liquid', 'World 1 & 2'], 'Ivory Bubble Cauldrons': ['aUpgradesO0', '+2 players and 1.5x brewing on one cauldron', 'World 1 & 2'], 'Crystal 3d Printer': ['GemQ1', 'A second printer chamber for every character', 'World 3'],
  'Richelin Kitchen': ['ClassIcons51', 'One kitchen: 3x meal speed, 40% cheaper upgrades', 'World 4'], 'Divinity Sparkie': ['GemP22', '+25% Divinity points and EXP', 'World 5'], 'Instagrow Generator': ['FarmCrop0', '+2 crop instagrows every day', 'World 6'],
  'Extra Card Slot': ['CardPack1', 'One more card on every character', 'Cards'], 'King Of All Winners': ['ClassIcons59', '+10% Summoning winner bonuses', 'World 6'], 'Legend Talent Pts': ['TalentPoint6', '+1 Legend Talent point', 'World 7'],
  'Item Backpack Space': ['InvBag21', '+4 inventory slots for everyone', 'Inventory & Storage'], 'Storage Chest Space': ['InvStorage31', '+9 storage chest slots', 'Inventory & Storage'], 'Carry Capacity': ['MaxCapBag1', '+25% carry capacity for everyone', 'Inventory & Storage'], 'Food Slot': ['FoodHealth1', '+1 food slot for everyone', 'Inventory & Storage'],
  'Weekly Dungeon Boosters': ['LootDice', '+3 boosted dungeon runs every week', 'Goods & Services'], 'Zen Cogs': ['GemQ5', 'One Yin and one Yang cog', 'World 3'], 'Tower Building Slots': ['GemQ7', 'Build one more tower at full rate', 'World 3'], 'More Sample Spaces': ['GemQ2', '+1 printer sample space', 'World 3'],
  'Royal Egg Cap': ['GemQ10', '+1 nest egg and 1.10x new mob chance', 'World 4'], 'Souped Up Tube': ['GemQ14', 'Two lab tubes with 2x Lab EXP and +30% line width', 'World 4'], 'Fenceyard Space': ['ClassIcons52', '+2 fenceyard slots', 'World 4'], 'Chest Sluggo': ['GemP21', '+1 chest in the sailing loot pile', 'World 5'],
  'Lava Sprouts': ['GemP24', '+1 sprout in the Gaming garden', 'World 5'], 'Davey Jones Training': ['ClassIcons54', '1.5x boat speed, loot, artifact chance and captain EXP', 'World 5'], 'Conjuror Pts': ['HoleGshape0', '+1 Conjure point (needs Cosmo rescued)', 'Caverns'], 'Parallel Villagers': ['HoleGshape1', '2x EXP for one villager', 'Caverns'],
  'Resource Boost': ['HoleGshape2', '+50% Well and Harp resources', 'Caverns'], Opal: ['HoleGshape3', '+1 Opal for a villager', 'Caverns'], 'Shroom Familiar': ['ClassIcons59', '1.40x all Essence', 'World 6'], 'Plot Of Land': ['FarmCrop9', '+1 land plot', 'World 6'],
  'Novelty Jade Coins': ['ClassIcons58', '2x Jade, doubling each copy', 'World 6'], 'Gallery Showcases': ['Trophy11', '+1 gallery slot at full trophy bonus', 'World 7'], 'More Coral': ['Coral1', '+20% daily coral', 'World 7'], 'Bling Bags': ['ClassIcons60', '1.5x chance of bags that boost Amber in a delve', 'World 7'], 'Super Auto Mode': ['ClassIcons60', 'Faster Spelunking auto and 2x POW', 'World 7'],
};
const gemRows = (x) => {
  const all = Object.entries(x.C.gems || {}), out = [];
  for (const [t, txt] of Object.entries(GTIER)) for (const g of txt.split('|')) {
    const [n, w] = g.split(':'), e = all.find(([, v]) => v[0] === n);
    if (!e) continue;
    const have = x.num(x.s.GemItemsPurchased?.[e[0]]), want = Math.min(+w, x.num(e[1][1])), prev = out.filter((r) => r.n === n).at(-1);
    if (prev && prev.want >= want) continue;
    out.push({ t, n, label: n.replace('Infinity', 'Infinite'), have: Math.min(have, want), want, cost: x.num(e[1][2]) + have * x.num(e[1][3]), done: have >= want, later: !!prev && have < prev.want, info: GINFO[n] || ['', '', ''] });
  }
  return out;
};
// items the gem shop board holds back for this account, with the reason
const gemSkip = (x, r) => { const lab = x.sum(x.chars.map((c) => Math.max(0, c.lv(12)))); return r.n === 'Weekly Dungeon Boosters' && (x.num(x.o[76]) >= 100 || dungRank(x) >= 40) ? 'Not now: you have enough runs' : r.n === 'Souped Up Tube' && lab >= 180 ? 'Not now: your Lab levels are high enough' : ''; };
const gemTodo = (x, all = gemRows(x)) => all.filter((r) => !r.done && !r.later && !gemSkip(x, r));
// The one buying order for the gem shop (board and Today): [{ tier, name, have, want, cost }], next purchase first.
export const gemPlan = (x) => { try { return gemTodo(x).map((r) => ({ tier: r.t, name: r.label, have: r.have, want: r.want, cost: r.cost })); } catch { return []; } };

// ---- cards
const cardNeed = (per, i, raw) => (raw === 'Boss3B' ? 1.5 * Math.pow(i + 1 + Math.floor(i / 3), 2) : per * Math.pow(i + 1 + (Math.floor(i / 3) + 16 * Math.floor(i / 4) + 100 * Math.floor(i / 5)), 2));
const cardTiers = (x) => 4 + (x.num(x.s.Rift?.[0]) >= 45 ? 1 : 0) + (x.num(x.list(x.s.Spelunk?.[0])[2]) > 0 ? 1 : 0);
const byBonus = (rows) => { const g = {}; for (const c of rows) (g[c.eff.replace(/ *\(?Passive\)?/i, '').replace(/^%? */, '')] ||= []).push(c); const say = (c) => `${c.n}${c.passive ? ' (passive)' : ''}`; return Object.entries(g).filter(([k]) => k).sort((a, b) => a[0].localeCompare(b[0])).map(([k, l]) => { const own = l.filter((c) => c.st >= 0).sort((a, b) => b.st - a.st), no = l.filter((c) => c.st < 0); return [k, own.map((c) => `${say(c)} ${c.st + 1}`).join(', ') || 'none', no.map(say).join(', ') || 'none']; }); };
export const cardRows = (x) => {
  const t = cardTiers(x), five = String(x.o[155] || '').split(','), six = String(x.o[603] || '').split(',');
  return Object.entries(x.C.cards).map(([raw, [per, n, eff, set]]) => {
    const have = x.num(x.s.Cards0?.[raw]);
    let lv = 0; for (let i = 0; i < t; i++) if (have > cardNeed(per, i, raw)) lv = i + 2;
    let st = have <= 0 ? -1 : Math.max(0, lv - 1);
    if (have > 0 && six.includes(raw) && lv < 7) st = 6; else if (have > 0 && five.includes(raw) && lv < 6) st = 5;
    const max = st >= t, goal = max ? 0 : have <= 0 ? 1 : Math.floor(cardNeed(per, st, raw)) + 1;
    return { raw, n, eff: eff.replace('+{%', '%').replace('{%', '%').replace('+{', '').replace('{', '').trim(), set, have, st, goal, max, p: pct(have, goal), passive: /Passive/.test(eff) };
  });
};
const steady = (c) => c.set !== 'Dungeons' && c.set !== 'Events';
export const setRows = (x, rows) => Object.keys(SETS).map((n) => {
  const l = rows.filter((c) => c.set === n), tot = x.sum(l.map((c) => c.st + 1)), lv = l.length ? Math.floor(tot / l.length) : 0;
  return { n, tot, len: l.length, lv, next: (lv + 1) * l.length, max: lv >= cardTiers(x) + 1 };
}).filter((s) => s.len);
const star = (n) => (n < 0 ? 'none' : n === 0 ? 'base' : n + ' star');
const CAVE = { SpelunkingCard0: 0, SpelunkingCard1: 1, SpelunkingCard2: 2, SpelunkingCard3: 3, SpelunkingCard4: 4, SpelunkingCard5: 5, SpelunkingCard6: 6 };
// cards the map data cannot place: [map or null, where]. Boss rooms need that world's boss key (idleon.wiki Bosses page).
const BKEY = ['Forest Villa', "Efaunt's Tomb", "Chizoar's Cavern", "Troll's Enclave", "Kruk's Volcano"];
const CARDSPOT = { slimeB: [16, 'Jungle Perimeter (W1) mini boss'], babayaga: [17, 'Birch Enclave (W1), portal by the Birch Tree'], poopBig: [8, 'Third sewer map past Poopy Sewers (W1)'], Bandit_Bob: [67, "Bandit Bob's Hideout (W2)"], mini5a: [203, 'The Killer Roundabout (W5): run over the rock pile to summon it'],
  babaHour: [null, 'Secret W2 mini boss'], babaMummy: [null, 'Secret W2 mini boss'], mini3a: [null, 'Secret W3 mini boss'], mini4a: [null, 'Secret W4 mini boss'], mini6a: [null, 'Secret W6 mini boss'], ForgeA: [null, 'Drops while the forge smelts'], ForgeB: [null, 'Drops while the forge smelts'] };
const bossSpot = (raw) => { const m = /^(?:wolf([ABC])|Boss([1-6])([ABC]))$/.exec(raw); if (!m) return ''; const w = m[1] ? 1 : +m[2], t = m[1] || m[3]; const lv = t === 'A' ? 'normal' : t === 'B' ? 'Chaotic' : 'third difficulty'; return w === 6 ? `Emperor showdown in W6, ${lv}` : `W${w} boss, ${lv}. Enter with a ${BKEY[w - 1]} Key`; };
export const cardPlace = (x, c) => { if (c.raw in CAVE) return 'Spelunking AFK spot'; if (CARDSPOT[c.raw]) return CARDSPOT[c.raw][1]; if (bossSpot(c.raw)) return bossSpot(c.raw);
  const g = x.w.sources(c.raw).find((v) => v.how === 'gather'); if (g && !x.w.mobPlace(c.raw)?.map) return `${g.place} at ${g.name} (W${g.w})`; if (c.set === 'Dungeons') return 'Dungeon mob or boss'; if (c.set === 'Events') return 'Seasonal event'; return x.w.mobPlace(c.raw)?.place || 'Tap for details'; };

// ---- slab: where the things come from that the world data does not cover
const SLABNOTE = [
  [/^Trophy5$/, 'Equip the Roll Da Dice star talent and keep rolling until a 1'], [/^Trophy9$/, 'From weekly Guild Giftboxes'], [/^Trophy12$/, 'Catch the Megalodon in the Fishing minigame'], [/^Trophy16$/, 'Earned in Idle Skilling on Steam'], [/^Trophy18$/, 'Random while a character AFKs with no target'],
  [/^Trophy21$/, 'Basketball at Valley Of The Beans (W1), score 30'], [/^Trophy24$/, 'Darts at Winding Willows (W1), nine-dart finish'],
  [/^EquipmentKeychain/, 'Flurbo Shop keychains, random by tier: 50, 500 or 3,000 flurbos'], [/^(Quest52|PalmTreeD|Quest54|Quest55|Tree7D|PlatD|Fish\dD|Dung3Ice|Cash|Cashb)$/, 'Picked up inside a dungeon run'],
  [/^Dung(Weapon|Equipment)/, 'Dungeon gear: drops in runs, better tiers from Credit Shop upgrades'], [/^Bone3/, 'Death Bringer bone, dropped for that master class'], [/^Dust3/, 'Wind Walker dust, dropped for that master class'], [/^Tach/, 'Arcane Cultist tachyon, dropped for that master class'],
  [/^RG(shard|enh)/, 'Royal Guardian drop'], [/^EquipmentRingsTempest/, 'Wind Walker tempest gear'], [/^EquipmentRingsArc/, 'Arcane Cultist gear'], [/^Quest110$/, 'Forms when a full stack of a zenith statue merges. See Statues'], [/^Coral/, 'Coral from late W7'], [/^Fish14/, 'Late W7 fishing spot'],
  [/^EquipmentNametag2[3-7]$/, 'Tome nametag, for a high Tome score'], [/^StampC(4|5|8)$/, 'Arcade stamp: see the Stamps board and the W2 Arcade'],
];
const WAIT = /^(EquipmentHats|EquipmentNametag|EquipmentRingsChat|EquipmentCape|EquipmentGown|CardPack|ClassSwap|Timecandy|InvStorage[HLZ]|InvBag112|FoodG15|FoodEvent|StoneT1e|StoneHelm1b|StoneWe|StoneAe|StoneTe|Quest(30|39|42|43|64|75|88|89|91|92|102|105)$|GemP36|BallJoePickle)/;
const slabRows = (x) => {
  const have = new Set(x.list(x.s.Cards1).map(String));
  return { total: x.C.slab.length, have: have.size, miss: x.C.slab.filter((r) => !have.has(r) && !GONE.has(r)), gone: x.C.slab.filter((r) => !have.has(r) && GONE.has(r)).length };
};
// Armor set being built (copied from w1.mjs armorsets): opt 380 Smithy unlocked, opt 379 unlocked sets. [id, armor, tools listed, tools worn, weapons worn]
const ARMOR_SETS = [["COPPER_SET",3,6,1,0],["IRON_SET",3,5,1,0],["AMAROK_SET",4,0,0,0],["GOLD_SET",4,5,1,1],["PLATINUM_SET",4,6,1,1],["EFAUNT_SET",4,0,0,0],["DEMENTIA_SET",4,6,2,1],["VOID_SET",4,6,2,1],["CHIZOAR_SET",4,0,0,0],["LUSTRE_SET",4,6,2,1],["DIABOLICAL_SET",4,6,2,1],["TROLL_SET",4,0,0,0],["MAGMA_SET",4,6,3,1],["KATTLEKRUK_SET",5,0,0,1],["MARBIGLASS_SET",4,6,4,1],["GODSHARD_SET",4,6,6,1],["EMPEROR_SET",7,0,0,0],["PREHISTORIC_SET",4,6,6,1],["SECRET_SET",5,0,0,0]];
// pieces the set in progress cannot spare: all armor, and tools or weapons when no spare one is owned
const setKeep = (x) => {
  const got = String(x.o[379] ?? '').split(','), gear = (raw) => x.w.holdersOf(x.s, raw).length > 0;
  if (!(x.num(x.o[380]) > 0) && !ARMOR_SETS.some(([id]) => got.includes(id))) return null;
  const st = ARMOR_SETS.find(([id]) => !got.includes(id));
  if (!st) return null;
  const [id, ar, to, rt, rw] = st, raws = x.w.outgoing('armorset:' + id, 'set').map((e) => e[2].slice(5));
  const spare = (arr, n) => { const own = arr.filter(gear); return own.length > n ? [] : own; };
  return { name: x.w.node('armorset:' + id)?.n || id.replace(/_/g, ' '), pieces: [...raws.slice(0, ar), ...spare(raws.slice(ar, ar + to), rt), ...spare(raws.slice(ar + to), rw)] };
};
// Anvil crafts against one running stock: a recipe takes its parts only if they are still there after the ones before it
const allocCrafts = (x, rec) => {
  const keep = setKeep(x), stock = {}, takers = {};
  for (const c of rec) {
    const eat = keep && c.parts.map((p) => p.id.slice(5)).find((m) => keep.pieces.includes(m));
    if (eat) { c.flag = c.ok; c.state = 'locked'; c.ok = false; c.note = `Wait: it consumes ${name(x, eat)}, which the ${keep.name} still needs`; continue; }
    if (!c.ok) { c.state = c.f >= 0.75 ? 'next' : 'open'; c.note = `${Math.floor(c.f * 100)}% of the parts`; continue; }
    c.parts.forEach((p) => { if (!(p.id in stock)) stock[p.id] = p.have; });
    const short = c.parts.find((p) => stock[p.id] < p.qty);
    if (short) { const by = takers[short.id] || []; c.ok = false; c.flag = true; c.state = 'open'; c.note = `All parts owned, but shares ${name(x, short.id.slice(5))} with ${by.map((r) => name(x, r)).join(', ') || 'another craft'}`; continue; }
    c.parts.forEach((p) => { stock[p.id] -= p.qty; (takers[p.id] ||= []).push(c.raw); });
    c.state = 'ready'; c.note = 'All parts owned';
  }
  // ready first, then the ones that would be ready alone (shared or held back), then the fullest; held back by the set goes last
  const rank = (c) => (c.state === 'ready' ? 0 : c.flag ? 1 : c.state === 'locked' ? 3 : 2);
  return rec.sort((a, b) => rank(a) - rank(b) || (a.state === 'ready' ? 0 : b.f - a.f));
};

// ---- tasks and merits
const taskRows = (x, w) => (TASKS[w] || []).map(([n, d, op, br], k) => {
  const lv = x.num(x.s.TaskZZ1?.[w]?.[k]), cur = x.num(x.s.TaskZZ0?.[w]?.[k]), goal = lv < br.length ? x.num(br[lv]) : 0;
  return { w, k, n, lv, max: br.length, cur, goal, done: lv >= br.length, dead: /Undisclosed/.test(n) || (w === 6 && k === 7), d: (k === 6 && op ? op.split('|')[lv] || d : d.split('}').join(op ? op.split('|')[lv] || '' : '')).split('{').join(goal ? goalTxt(x, goal) : ''), merit: 1 + Math.floor(lv / 5), p: pct(cur, goal) };
});
const allTasks = (x) => [0, 1, 2, 3, 4, 5, 6].flatMap((w) => taskRows(x, w)).filter((t) => !t.dead);
const TICON = [['CardsA0', 'XP', 'Timecandy1', 'EquipmentPunching1', 'ClassIcons43', 'StampA1', 'Key1', 'Trophy6'], ['EquipmentPunching1', 'aUpgradesO0', 'PremiumGem', 'XPskill', 'ClassIcons46', 'DeliveryBox', 'Key2', 'Trophy11'], ['Refinery1', 'ClassIcons49', 'ClassIcons49', 'GemQ2', 'ClassIcons50', 'ClassIcons48', 'Key3', 'Trophy13'], ['ClassIcons51', 'ClassIcons51', 'PetEgg', 'ClassIcons52', 'ClassIcons53', 'ClassIcons53', 'Key4', 'Trophy15'], ['ClassIcons54', 'ClassIcons54', 'ClassIcons55', 'ClassIcons56', 'ClassIcons56', 'InvStorage1', 'Key5', 'Trophy17'], ['FarmCrop0', 'FarmCrop3', 'ClassIcons58', 'ClassIcons58', 'ClassIcons59', 'ClassIcons58', 'EmpPart', 'Trophy23'], ['ClassIcons60', 'ClassIcons60', 'ClassIcons61', 'ClassIcons61', '', '', 'CardsJ1', '']];
const MERITS = [
  [['Shared bags', 'InvBag21'], ['W1 respawn', 'CardsA0'], ['Low level EXP', 'XP'], ['Hemoglobin cap', 'TalentBook1'], ['Boss keys', 'Key1'], ['Amarok recipes', 'SmithingRecipes1'], ['W1 star talents', 'TalentBook1']],
  [['Obol drops', 'ObolBronze0'], ['W2 respawn', 'CardsB1'], ['AFK gains', 'Timecandy1'], ['Better Darnit cap', 'TalentBook1'], ['Boss gems', 'PremiumGem'], ['Efaunt recipes', 'SmithingRecipes2'], ['W2 star talents', 'TalentBook1'], ['Arcade balls', 'ClassIcons1']],
  [['Build and food slot', 'GemQ7'], ['W3 respawn', 'CardsC1'], ['Library max level', 'TalentBook2'], ['Telekinetic cap', 'TalentBook1'], ['Sample size', 'GemQ2'], ['Chizoar recipes', 'SmithingRecipes3'], ['Salt costs', 'Refinery1']],
  [['Daily crystals', 'Crystal4'], ['W4 respawn', 'CardsE0'], ['Egg capacity', 'PetEgg'], ['Spice Spillage cap', 'TalentBook1'], ['Lab range', 'ClassIcons53'], ['Troll recipes', 'SmithingRecipes4'], ['No Bubble Left', 'aUpgradesO0']],
  [['Tab 4 points', 'TalentPoint4'], ['W5 respawn', 'CardsH1'], ['Loot pile', 'GemP21'], ['Stat Overload cap', 'TalentBook3'], ['W5 skill EXP', 'XPskill'], ['Kattle recipes', 'SmithingRecipes5'], ['Atom costs', 'Refinery2']],
  [['Tab 5 points', 'TalentPoint5'], ['W6 respawn', 'CardsI1'], ['Farming and plots', 'FarmCrop0'], ['Jade gain', 'ClassIcons58'], ['Winner bonuses', 'ClassIcons59'], ['Emperor recipes', 'SmithingRecipes6']],
  [['Spelunk POW', 'ClassIcons60'], ['W7 respawn', 'CardsJ1'], ['Max stamina', 'ClassIcons60'], ['Research points', 'ClassIcons61'], ['Minehead currency', 'ClassIcons61'], ['Nautilus recipes', 'SmithingRecipes7']],
];
const meritRows = (x) => (x.C.merits || []).flatMap((l, w) => l.map((m, k) => {
  const lv = x.num(x.s.TaskZZ2?.[w]?.[k]), max = x.num(m.max), [per, op] = MERIT[w]?.[k] || [0, ''], at = Math.min(max, lv + 1);
  return { w, k, lv, max, cost: x.num(m.cost), pts: x.num(x.s.TaskZZ4?.[w + 1]), d: String(m.d).replace(/ ?Descline2/, '').split('}').join(op ? op.split('|')[Math.min(lv, max - 1)] || '' : '').split('{').join(String(+(per * at).toFixed(1))), real: !!m.cost && !/IDK/.test(m.d) };
}).filter((m) => m.real));

// ---- characters
const SK = ['Mining', 'Smithing', 'Chopping', 'Fishing', 'Alchemy', 'Catching', 'Trapping', 'Construction', 'Worship', 'Cooking', 'Breeding', 'Laboratory', 'Sailing', 'Divinity', 'Gaming', 'Farming', 'Sneaking', 'Summoning', 'Spelunking', 'Research'];
const OWN = { 1: 'AFK on an ore', 3: 'AFK on a tree', 4: 'AFK on a fishing spot', 6: 'AFK on a bug', 7: 'set traps', 9: 'AFK at a totem, then run it', 10: 'put it in the kitchens', 12: 'AFK in the Lab', 14: 'AFK in Divinity', 19: 'AFK in Spelunking' };
const TOOL = [['Pickaxe', /^EquipmentTools\d/], ['Hatchet', /^EquipmentToolsHatchet/], ['Rod', /^FishingRod/], ['Net', /^CatchingNet/], ['Traps', /^TrapBoxSet/], ['Skull', /^WorshipSkull/]];
const clsIcon = (x, c) => { const k = x.num(x.s[`CharacterClass_${c.i}`]); return k > 0 && k < 42 ? 'ClassIcons' + k : ''; };
const away = (x, i) => { const t = x.num(x.s[`PTimeAway_${i}`]); return t > 0 ? Math.max(0, (x.s.time / 1000 - t * 1000) / 3600) : 0; };
const worn = (x, i, row) => x.list(x.s[`EquipOrder_${i}`]?.[row]).map(String);
const midOf = (a) => [...a].sort((p, q) => p - q)[Math.floor(a.length / 2)] || 0;

// ---- quests
const EVENTNPC = /^npc:(Giftmas_Blobulyte|Loveulyte|Egggulyte|Coastiolyte|Falloween_Pumpkin|Bubbulyte|Secretkeeper)/;
let QUESTS = null;
export const questRows = (x) => {
  QUESTS ||= Object.keys(x.w.WORLD.nodes).filter((id) => id.startsWith('quest:')).map((id) => {
    const key = id.slice(6), npc = x.w.incoming(id, 'gives')[0]?.[1] || '', host = npc && x.w.incoming(npc, 'hosts')[0]?.[1], base = npc.slice(4);
    return { id, key, n: x.w.node(id).n, d: x.w.node(id).d || '', npc, npcName: x.w.node(npc)?.n || '', map: host ? +host.split(':')[1] : null, place: host ? x.w.node(host).n : '', w: host ? x.w.node(host).w || 0 : 0, no: parseInt(key.slice(base.length), 10) || 0,
      gives: x.w.outgoing(id, 'reward').map((e) => ({ id: e[2], qty: e[3] })).filter((g) => x.w.node(g.id)), needs: x.w.outgoing(id, 'need').map((e) => ({ id: e[2], qty: e[3] })).filter((g) => x.w.node(g.id)) };
  }).filter((q) => q.npc && q.map != null && !EVENTNPC.test(q.npc));
  const rows = QUESTS.map((q) => { const st = x.chars.map((c) => x.num(x.s[`QuestComplete_${c.i}`]?.[q.key], -2)); return { ...q, st, done: st.filter((v) => v === 1).length, going: st.flatMap((v, i) => (v === 0 ? [i] : [])) }; });
  // a story quest can lose its flag once the chain moved on: a later quest of the same person settles it
  const last = {}; // the highest finished quest of each person
  for (const r of rows) if (r.done > 0) last[r.npc] = Math.max(last[r.npc] ?? -Infinity, r.no);
  for (const q of rows) q.passed = !q.done && last[q.npc] > q.no;
  return rows;
};
const CHAIN = new WeakMap(); // quests by person, once per list of rows
export const ahead = (rows, q, i) => {
  if (!CHAIN.has(rows)) CHAIN.set(rows, Map.groupBy(rows, (r) => r.npc));
  return CHAIN.get(rows).get(q.npc).filter((r) => r.no < q.no && r.st[i] !== 1 && !r.passed).length;
};
const GOOD = (id) => (/^item:Stamp/.test(id) ? 9 : /^item:Trophy/.test(id) ? 8 : /^item:(InvStorage|Obol|CardPack|EquipmentStatues)/.test(id) ? 7 : /^item:TalentBook1/.test(id) ? 6 : /^item:(InvBag|Gfoodcoupon|PremiumGem|Pearl|Quest106)/.test(id) ? 5 : 2);
export const worth = (q) => Math.max(0, ...q.gives.map((g) => GOOD(g.id)));
const gets = (x, q) => q.gives.map((g) => `${x.w.node(g.id).n}${g.qty > 1 ? ' x' + x.fmt(g.qty) : ''}`).join(', ');
// drops that exist only while the quest is active (IdleOn AutoReview list)
const MISSABLE = [['Dog_Bone1', 'Quest12'], ['Picnic_Stowaway2', 'Quest3'], ['Picnic_Stowaway2', 'Quest4'], ['Stiltzcho2', 'Quest7'], ['Loominadi1', 'Quest18'], ['Funguy3', 'Quest21'], ['TP_Pete2', 'Quest14'], ['Mutton4', 'Quest22'], ['Mutton4', 'Quest23'], ['Mutton4', 'Quest24'], ['Goldric3', 'GoldricP1'], ['Goldric3', 'GoldricP2'], ['Goldric3', 'GoldricP3'], ['XxX_Cattleprod_XxX3', 'Quest32']];

// ---- greenstacks
// IdleOn AutoReview greenstack difficulty groups: 0 is time gated (shops, salts), 1 easiest, 16 barely realistic.
// Its "cheater" and "legacy" items are left out.
const GSTIER = {
  0: 'CraftMat3 FoodPotRe2 FoodHealth4 Quest19 FoodHealth9 FoodHealth11 FoodPotGr3 FoodHealth12 FoodHealth13 FoodPotOr4 FoodPotGr4 FoodPotRe4 FoodPotYe4 FoodHealth14 FoodHealth15 OilBarrel6 FoodHealth16 FoodHealth17 OilBarrel7 FoodHealth18 FoodHealth19 Refinery1 Refinery2 Refinery3 Refinery4 Refinery5 Refinery6',
  1: 'OakTree BirchTree JungleTree ForestTree ToiletTree PalmTree StumpTree SaharanFoal Copper Iron Gold Plat Dementia Void Lustre Fish1 Fish2 Fish3 Bug1 Bug2',
  2: 'Tree7 AlienTree Tree8 Tree9 Tree11 Starfire Marble Fish4 Fish5 Fish6 Fish7 Bug3 Bug4 Bug5 Bug6 Bug7 Bug8 CraftMat1 FoodHealth14 FoodHealth15',
  3: 'Grasslands1 Grasslands2 Grasslands4 Grasslands3 Jungle1 Jungle2 Jungle3 Forest1 Forest2 Forest3 Tree10 Dreadlo Fish8 Fish9 Fish10 Bug9 Bug11 CraftMat5 FoodHealth12 FoodHealth13',
  4: 'Sewers1 Sewers2 TreeInterior1 TreeInterior2 Tree12 Godshard Fish11 Fish12 Fish13 Bug10 Bug12 Bug13 CraftMat6 Soul1 FoodHealth16 FoodHealth17 FoodPotOr4 FoodPotGr4 FoodPotRe4 FoodPotYe4',
  5: 'DesertA1 DesertA2 DesertA3 DesertB1 DesertB2 DesertB3 DesertB4 DesertC1 DesertC2 DesertC3 DesertC4 SnowA1 SnowA2 SnowA3 Tree13 CraftMat7 CraftMat9 Critter1 Critter2 Soul2 StoneHelm1',
  6: 'SnowB1 SnowB2 SnowB5 SnowB3 SnowB4 SnowC1 SnowC2 SnowC3 SnowC4 GalaxyA1 GalaxyA2 GalaxyA3 GalaxyA4 GalaxyB1 GalaxyB2 CraftMat8 CraftMat10 Critter3 Critter4 Soul3 Quest17',
  7: 'SnowA4 SnowC5 GalaxyB3 GalaxyB4 GalaxyB5 GalaxyC1 GalaxyC2 GalaxyC3 GalaxyC4 FoodPotMana1 FoodPotGr1 FoodPotOr2 Leaf1 CraftMat11 Critter5 Soul4',
  8: 'LavaA1 LavaA2 LavaA3 LavaA4 LavaA5 LavaB1 LavaB2 LavaB3 LavaB4 LavaB5 SpiA1 SpiA2 FoodHealth6 FoodHealth7 FoodPotGr2 FoodPotRe3 CraftMat12 Critter6 Critter7 Soul5',
  9: 'LavaB6 LavaC1 LavaC2 SpiA3 SpiA4 SpiA5 SpiB1 SpiB2 SpiB3 SpiB4 SpiC1 SpiC2 FoodHealth10 FoodPotOr3 FoodPotYe2 CraftMat13 CraftMat14 Critter8 Critter9 Soul6 Cutter TreeInterior1b',
  10: 'SpiD1 SpiD2 SpiD3 Leaf2 Leaf3 FoodPotMana4 Leaf4 FoodPotYe5 Leaf5 Leaf6 Soul7 CopperBar IronBar GoldBar PlatBar DementiaBar VoidBar FoodMining1 FoodFish1 FoodCatch1 Bullet BulletB OilBarrel6 OilBarrel7',
  11: 'Quest3 Quest4 Quest7 Quest12 Quest14 Quest22 Quest23 Quest24 Quest32 FoodPotOr1 LustreBar StarfireBar DreadloBar MarbleBar GodshardBar Critter10 Critter11 Quest78 FoodHealth2 FoodHealth3',
  12: 'GoldricP1 GoldricP2 GoldricP3 Quest18 Quest21 w7A1 w7A2 w7A3 w7A4 w7A5 w7A7 w7A8 w7A9 w7A10 w7A11 w7A12 w7B1 w7B2 w7B3 w7B4 w7B5 w7B6 w7B7 w7B8 w7B9 w7B11 w7B12 Sewers3 EquipmentStatues7 EquipmentStatues3 EquipmentStatues2 EquipmentStatues4 EquipmentStatues14 Peanut Quest68 Bullet3 FoodChoppin1 Quest13 Spelunking0 Spelunking1 w7A6 FoodPotRe1 FoodG1 FoodG2 FoodG3 FoodG4 FoodG5 FoodG6 FoodG7 FoodG8 FoodG10 FoodG13 FoodG14 FoodG11 FoodG12 Meatloaf Quest29 JobApplication Quest41',
  13: 'Quest15 Hgg Line9 EquipmentStatues1 EquipmentStatues5 EquipmentStatues10 EquipmentStatues12 EquipmentStatues13 EquipmentStatues8 EquipmentStatues11 EquipmentStatues18 EquipmentStatues20 EquipmentStatues21 EquipmentStatues22 rtt0 StoneA1 StoneW1 StoneZ1 StoneT1 StoneZ2 StoneT2 PureWater FoodG9 EquipmentSmithingTabs2 EquipmentSmithingTabs3 PeanutG Spelunking2 Soul8 Tree14 Bug15 FoodPotMana3 ButterBar EquipmentStatues9 OilBarrel2 FoodPotRe2 FoodPotGr3 FoodHealth9 EquipmentStatues29 EquipmentStatues26 EquipmentStatues27 EquipmentStatues28 EquipmentStatues31 EquipmentStatues32 EfauntDrop2 Chiz0 Chiz1 TrollPart KrukPart2 MidnightCookie PetEgg SpiA2b SpiB2b Quest95',
  14: 'StoneW2 ResetFrag SilverPen EquipmentStatues23 EquipmentStatues24 EquipmentStatues25 StoneA2b StoneZ3 StoneZ4 FoodTrapping1 FoodWorship1 Ladle ResetCompletedS PrehistriumBar Prehistrium Sewers1b DesertC2b DesertA3b SnowC4a SnowB2a EfauntDrop1 EquipmentStatues15 EquipmentStatues16 EquipmentStatues17 EquipmentStatues19 EquipmentStatues30 BabaYagaETC Key1 Key2 Key3 Key4',
  15: 'Critter1A Critter2A Critter3A Critter4A Critter5A Critter6A Critter7A Critter8A Critter9A Critter10A Critter11A Spelunking3 Spelunking4 Spelunking5 Spelunking6 Line13 Gfoodcoupon StoneA2 DesertA1b SnowA2a GalaxyC1b GalaxyA2b Line3 Line8 Line12 Weight3 Weight4 Weight7 Weight13 LavaA1b LavaA5b LavaB3b Key5 Line4 Weight9 Line14 Coral1 Coral2 Coral3 Coral4 w7B1b Coral5 Coral6 w7B11b w7B12b Quest110 KrukPart StoneA6 StoneW7 StoneT6 StoneHelm7 ExpBalloon1 StoneA3b w7B10 StoneA3 StoneW3',
  16: 'StoneT1eb StoneAeB StoneWeb StoneTempestB0 StoneTempestB1 StoneTempestB2 StoneTempestR0 StoneTempestR1 StoneTempestR2 FoodEvent5 FoodEvent6 FoodEvent7 FoodEvent8 ResetCompleted EmpPart StoneA4 StoneW4',
};
const GTIER_OF = Object.fromEntries(Object.entries(GSTIER).flatMap(([t, l]) => l.split(' ').map((r) => [r, +t])));
// stack counts the community uses: Equinox dreams at 20, 75 and 200, AutoReview tiers after that
const GMARKS = [[20, 'Equinox dream'], [75, 'Equinox dream'], [200, 'Equinox dream'], [250, 'AutoReview tier'], [300, 'AutoReview tier'], [350, 'AutoReview tier'], [400, 'AutoReview tier']];
const greenRows = (x) => {
  const reg = new Set(x.list(x.s.GreenStacks).map(String));
  return Object.keys(GTIER_OF).filter((raw) => x.w.node('item:' + raw)).map((raw) => { const o = x.own(raw); return { raw, t: GTIER_OF[raw], n: name(x, raw), reg: reg.has(raw), q: o.chest, all: o.total }; });
};

export default [
  {
    id: 'dungeons', name: 'Dungeons', world: 9, also: [1, 2], icon: 'LootDice', tagline: 'Credits, flurbos and boss achievements', books: ['dungeons'],
    how: [
      { title: 'Three dungeons', text: "Grandfrog's Gazebo (W1) is a party race for drops, the Crypt of Snakenhotep (Heaty Hole, W2) is a string of task rooms, the Glacial Basement (Inside the Igloo, W3) runs on jobs. W2 and W3 are usually done solo.", icon: 'DungeonA1' },
      { title: 'Boosted runs', text: 'You get 12 boosted runs a week and they stack. In Happy Hour up to 20 go in at once. With Vacuous Tissue on, a guide reports you need 40 banked for the bonus to apply.', icon: 'LootDice' },
      { title: 'Credits', text: 'Bring all eight passives to 50 first. After that go damage and crit if bosses outlast you, HP and block if you die. Then RNG items: Sharp Eye, Sugar Rush, Handy Icepick, Grey Grumblo.', icon: 'DungCredits1' },
      { title: 'Flurbos', text: 'Flurbo stats work outside dungeons, on every character. Five of them at 50 finishes an Equinox dream. Pendants and rings open one after another; tier 3 keychains come last.', icon: 'DungCredits2' },
      { title: 'Two builds', text: 'Grey: start with two grey items, take only grey ones, let Grey Grumblo multiply damage. Crit: Sharp Eye, Sneaky Cap, Sucker Punch and Dead Book, then Horn of the Foal, which Coin Flip can find.', icon: 'DungEnhancer1' },
      { title: 'Gazebo', text: 'Break huts, kill what comes out, drop the loot on the cauldron and stronger mobs appear. Four bosses in order. Out of mobs? Chop the tree, it sometimes spawns one.', icon: 'DungeonA2' },
      { title: 'Crypt and Basement', text: 'Crypt: do exactly what the room line says, and break every skull before leaving on the harder routes. Basement: jobs pay the RNG items you need for the Ice Guards and Glaciaxus.', icon: 'DungeonA3' },
    ],
    summary(x) {
      if (!dungOpen(x)) return locked('Start from the Party menu in Items');
      return { headline: `Rank ${dungRank(x)}`, sub: `${x.fmt(x.o[76])} boosted runs, ${x.fmt(x.o[73])} flurbos banked`, cur: x.num(x.o[71]), goal: x.C.dungeonRankReq[dungRank(x)] };
    },
    build(x) {
      const entry = { type: 'places', title: 'Where to enter', items: [{ map: 40, id: 'map:40', note: 'Four frog bosses, best in a party', state: 'open' }, { map: 70, id: 'npc:Gangster_Gus', name: 'Crypt of Snakenhotep', note: 'Task rooms, then Snakenhotep', state: 'open' }, { map: 118, id: 'npc:Worldo', name: 'Glacial Basement', note: 'Jobs, Ice Guards, then Glaciaxus', state: 'open' }] };
      if (!dungOpen(x)) return { blocks: [{ type: 'tips', items: [{ title: 'Not started', text: "Make a party from the Items menu, then enter at Grandfrog's Gazebo in World 1." }] }, entry] };
      const up = x.s.DungUpg, rank = dungRank(x), req = x.C.dungeonRankReq[rank], prog = x.num(x.o[71]), cr = x.num(x.o[72]), fl = x.num(x.o[73]), runs = x.num(x.o[76]);
      const cs = DSTAT.map((n, i) => ({ n, i, lv: x.num(up[1][i]), c: creditCost(x.num(up[1][i])) }));
      const fs = x.C.flurbo.map((n, i) => { const lv = x.num(up[5][i]); return { n, lv, c: flurboCost(lv), to: costTo(flurboCost, lv, 50), i }; });
      const maxed = fs.filter((f) => f.lv >= 50).length, want = fs.filter((f) => f.lv < 50).sort((a, b) => a.to - b.to).slice(0, Math.max(1, 5 - maxed));
      const sel = x.list(up[2]).map((v) => x.num(v, -1)); let at = 0;
      const tr = TRAITS.map(([n, r, b], k) => { const from = at; at += b.length; return { n, r, b, k, mine: b.findIndex((_, j) => sel.includes(from + j)) }; });
      const low = cs.filter((c) => c.lv < 50), pool = low.length ? low : cs.filter((c) => c.lv < 100), capLv = low.length ? 50 : 100, plan = new Map(pool.map((c) => [c.n, c.lv]));
      let left = cr, bought = 0;
      for (let g = 0; g < 800; g++) { const b = pool.map((c) => ({ n: c.n, lv: plan.get(c.n) })).filter((c) => c.lv < capLv).map((c) => ({ ...c, c: creditCost(c.lv) })).sort((a, c) => a.c - c.c)[0]; if (!b || b.c > left) break; left -= b.c; plan.set(b.n, b.lv + 1); bought++; }
      const steps = [], hh = happy(x).slice(0, 3), t0 = tr.find((t) => rank >= t.r && t.mine < 0), tN = tr.find((t) => t.r > rank);
      if (bought) steps.push({ title: `Spend ${x.fmt(cr - left)} credits on ${bought} passive levels`, text: `Dungeon menu, Credit Shop. ${pool.filter((c) => plan.get(c.n) > c.lv).map((c) => `${c.n} ${c.lv} to ${plan.get(c.n)}`).join(', ')}.`, state: 'ready', minutes: 5 });
      if (t0) steps.push({ title: `Pick a ${t0.n} trait`, text: `Guide pick: ${dot(t0.b[PICK_TRAIT[t0.k]])}`, state: 'ready', minutes: 1 });
      if (want.length) steps.push({ title: maxed < 5 ? `Flurbos only into ${want.map((f) => f.n).join(', ')}` : `Next flurbo stat: ${want[0].n}`, text: `${maxed < 5 ? `${maxed} of 5 stats maxed for the Equinox dream. ` : ''}${want.map((f) => `${f.n} ${f.lv}/50, ${x.fmt(f.to)} to go`).join('. ')}. You hold ${x.fmt(fl)}.`, state: fl >= want[0].c ? 'ready' : 'next', minutes: 3 });
      if (runs >= 1) steps.push({ title: runs >= 20 ? 'Use 20 boosted runs in the next Happy Hour' : 'Save boosted runs until you have 20', text: `${x.fmt(runs)} banked.${hh.length ? ` Next Happy Hours after this save, in this PC's time: ${hh.join(', ')}.` : ' The dungeon menu shows the next Happy Hour.'}`, state: runs >= 20 ? 'ready' : 'open', minutes: 40 });
      const ach = achRows(x).filter((a) => /snakenhotep|glaciaxus|dungeon/i.test(a.d) && a.cur !== -1 && lasting(a.r));
      if (ach.length) steps.push({ title: `${ach.length} dungeon achievements with lasting rewards are open`, text: ach.map((a) => `${a.n}${a.q > 2.5 ? ` ${x.fmt(a.cur)}/${x.fmt(a.q)}` : ''} (${short(a.r, a.n)})`).join(', ') + '.', state: 'next' });
      const achBy = new Map(achRows(x).map((a) => [a.n, a]));
      const rng = RNG.map(([n, r, max, d], i) => ({ n, r, max, d, lv: x.num(up[0]?.[i], -1), a: achBy.get(RNGACH[n]) }));
      const shut = rng.filter((v) => v.lv < 0 && v.a && v.a.cur !== -1), GUIDE_RNG = ['Sharp Eye', 'Sugar Rush', 'Handy Icepick', 'Grey Grumblo'], lowG = rng.filter((v) => GUIDE_RNG.includes(v.n) && v.lv >= 0 && v.lv < v.max);
      if (lowG.length) steps.push({ title: `Level the guide's RNG items: ${lowG.map((v) => v.n).join(', ')}`, text: `Credit Shop, RNG items tab. ${lowG.map((v) => `${v.n} ${v.lv}/${v.max}`).join(', ')}.`, state: 'next', minutes: 3 });
      if (shut.length) steps.push({ title: `Unlock ${shut.length} RNG item${shut.length > 1 ? 's' : ''} with an achievement`, text: shut.slice(0, 6).map((v) => `${v.n}: ${v.a.n} (${cut(v.a.d, 90).replace(/.$/, '')})`).join('. ') + '.', state: 'open' });
      if (tN) steps.push({ title: `Reach rank ${tN.r} for the ${tN.n} trait`, text: `${tN.r - rank} rank${tN.r - rank > 1 ? 's' : ''} to go${req ? `, ${x.fmt(req - prog)} progress to rank ${rank + 1}` : ''}. Guide pick: ${dot(tN.b[PICK_TRAIT[tN.k]])}`, state: 'open' });
      const rooms = [['Mimic coins', 'Kill mimics for gold, leave the skull coins'], ['Sandy pots', 'Break every caged pot, watch Warden Biggie'], ['Hidden Grumblo', 'Find and kill it before time ends'], ['Fishing', 'Click the spot, stand under the fish, avoid mines'], ['Climb, Ding Ding, Zzzap', 'Do not get hit'], ['Targets', 'Hit the early spawns first'], ['Crabs, small cactopunks', 'Kill only the colour of the big one'], ['Mining Grumblos', 'Platinum Pickaxe, Void Pickaxe on Inevitable'], ['Switches', 'Walk over all of them'], ['Surrounded', 'Kill at least 10 mobs'], ['Sand spill, spuds', 'Kill so the drops cover the platforms'], ['Sand piles', 'Reach 25 piles on the ground, then the switch'], ['Cube count', 'Exactly 40 cubes, then the switch'], ['Line up', 'Solo: move right. Party: highest level on the right'], ['Hurt, do not kill', 'Damage everything, kill nothing'], ['Green switch', 'Cross only while it is green'], ['Giants', 'Kill before they reach the tree'], ['Sneak', 'Kill Sandcastles without being hit']];
      return { blocks: [
        { type: 'stats', items: [{ label: 'Dungeon rank', value: rank, sub: req ? `${x.fmt(prog)} of ${x.fmt(req)} to ${rank + 1}` : 'top rank', tone: 'gold', icon: 'LootDice' }, { label: 'Credits', value: x.fmt(cr), icon: 'DungCredits1', id: 'item:DungCredits1' }, { label: 'Flurbos', value: x.fmt(fl), icon: 'DungCredits2', id: 'item:DungCredits2', sub: `${maxed} of 8 stats maxed` }, { label: 'Boosted runs', value: x.fmt(runs), tone: runs >= 20 ? 'good' : '' }] },
        { type: 'steps', title: 'Do next', items: steps },
        { type: 'bars', title: 'Flurbo stats', note: 'Account bonuses outside dungeons.', items: fs.map((f) => ({ label: f.n, icon: FLURBO_ICON[f.i], cur: f.lv, goal: 50, state: f.lv >= 50 ? 'done' : want.includes(f) ? 'next' : 'open', note: f.lv >= 50 ? 'Maxed' : `Next level ${x.fmt(f.c)}, ${x.fmt(f.to)} to 50` })) },
        { type: 'bars', title: 'Credit passives', note: 'All to 50 first, cap 100.', items: cs.map((c) => ({ label: c.n, icon: DSTAT_ICON[c.i], cur: c.lv, goal: c.lv < 50 ? 50 : 100, state: c.lv >= 100 ? 'done' : cr >= c.c ? 'ready' : 'open', note: c.lv >= 100 ? 'Maxed' : `Next level ${x.fmt(c.c)} credits` })) },
        { type: 'tiles', title: 'Bosses', note: 'Cards owned hint at what you have beaten. Each card also boosts dungeon runs.', size: 'm', items: BOSS.map(([raw, n]) => { const h = x.num(x.s.Cards0?.[raw]); return { id: 'monster:' + raw, top: h ? `${x.fmt(h)}` : '', bottom: h ? 'cards' : 'no card', state: h ? 'done' : 'open', note: `${n}. ${x.C.cards[raw]?.[2].replace(/[+{]/g, '') || ''}` }; }) },
        entry,
        { type: 'table', title: 'Traits', cols: ['Rank', 'Trait', 'Yours', 'Guide pick'], rows: tr.map((t) => [{ text: String(t.r), tone: rank >= t.r ? 'good' : '' }, t.n, t.mine >= 0 ? t.b[t.mine] : rank >= t.r ? { text: 'not chosen', tone: 'warn' } : 'locked', t.b[PICK_TRAIT[t.k]]]) },
        { type: 'tiles', title: 'RNG items', note: 'Level in the Credit Shop. Frames by rarity: bronze common, silver uncommon, gold rare, platinum epic, pink legendary.', size: 's', items: rng.map(({ n, r, max, d, lv, a }) => ({ name: n, icon: RARITY[r], bottom: lv < 0 ? 'locked' : `${lv}/${max}`, state: lv < 0 ? 'locked' : lv >= max ? 'done' : 'open', note: dot(d.replace(/[{}]/g, 'X')) + (lv < 0 ? a ? ` Unlock: ${a.n} achievement, ${a.cur === -1 ? 'done, so open the Credit Shop to see it' : cut(a.d, 110)}` : ' Open the Credit Shop to see how to unlock it.' : '') })) },
        { type: 'table', title: 'Crypt rooms', note: 'What the room wants. Failing more than one of five rooms means no boss.', cols: ['Room', 'Do this'], rows: rooms },
      ] };
    },
    sources: ['https://gameslikefinder.com/article/idleon-party-dungeons-guide/', 'https://www.digitaltq.com/wiki/idleon/dungeons', 'https://www.digitaltq.com/wiki/idleon/crypt-of-snakenhotep-world2-dungeon', 'https://www.digitaltq.com/wiki/idleon/world-1-grandfrog-gazebo-dungeon'],
  },

  {
    id: 'achievements', name: 'Achievements', world: 9, icon: 'Trophy6', tagline: 'One-time goals, permanent rewards', books: [],
    how: [
      { title: 'Permanent first', text: 'Skip the ones that pay gems, candy or a title screen. Damage, drop rate, EXP, respawn and talent point rewards never go away.', icon: 'Trophy6' },
      { title: 'Exact stacks', text: 'For exactly 1,337 or 100,000 of an item, drag a stack into the chest, choose split stack and type the amount. Move the rest to another inventory.', icon: 'InvStorage1' },
      { title: 'Trophy pairs', text: 'Two-Time Savior and Two Desserts! need a second copy of a world trophy. Another character has to finish that world quest chain.', icon: 'Trophy11' },
      { title: 'World 6 holds most', text: 'Crop counts, plots, beans, sneaking and The Beanstalk cover most open rewards at mid W7 and move with normal play.', icon: 'FarmCrop0' },
      { title: 'Dungeon ones', text: 'The three Glaciaxus fights pay 10% total damage together, the last Snakenhotep 5% and 125 wazam rooms 6% multikill. All count outside dungeons.', icon: 'LootDice' },
    ],
    summary(x) {
      if (!x.list(x.s.AchieveReg).length) return locked('No achievement list in this save');
      const a = achRows(x), o = a.filter((r) => r.cur !== -1);
      return { headline: `${a.length - o.length} of ${a.length} done`, sub: `${o.filter((r) => lasting(r.r)).length} open ones pay a permanent bonus`, cur: a.length - o.length, goal: a.length };
    },
    build(x) {
      if (!x.list(x.s.AchieveReg).length) return none('This save has no achievement list. In game, open Achievements from the Codex.');
      const all = achRows(x), open = all.filter((a) => a.cur !== -1).map((a) => {
        const how = ACH[a.n], own = ACH_OWN[a.n], now = ACH_NOW[a.n]?.(x) || (!own && a.q > 2.5 ? [a.cur, a.q] : null), can = own ? x.own(own[0]).total >= own[1] : now ? now[0] >= now[1] : false;
        return { ...a, how, now, can };
      }), good = open.filter((a) => lasting(a.r)), score = (a) => (a.can ? 3 : 0) + (QUICK.test(a.n) ? 1.5 : 0) + (a.now ? pct(...a.now) : 0);
      const row = (a) => ({ title: a.can ? `Finish the achievement ${a.n}` : `${a.n}: ${short(a.r, a.n)}`, text: `${a.can ? `Reward: ${dot(short(a.r, a.n))} ` : ''}${a.how ? a.how[0] : a.d}${a.now ? ` Now ${x.fmt(a.now[0])} of ${x.fmt(a.now[1])}.` : ''}${a.can && ACH_OWN[a.n] ? ' You own enough.' : ''}`, state: a.can ? 'ready' : score(a) >= 0.8 ? 'next' : 'open', items: ACH_ITEMS[a.n]?.(x) || a.how?.[2] || [] });
      const first = [...good].sort((a, b) => score(b) - score(a)).slice(0, 9);
      return { blocks: [
        { type: 'steps', title: 'Start here', note: 'Ready, quick or close, with a permanent reward.', items: first.map((a) => ({ ...row(a), title: a.can ? `${row(a).title} (W${a.w})` : `W${a.w} ${row(a).title}` })) },
        { type: 'tiles', title: 'Counters in the save', size: 'm', items: open.filter((a) => a.now).sort((a, b) => pct(...b.now) - pct(...a.now)).map((a) => ({ icon: a.how?.[1] || WT[a.w - 1], name: a.n, top: 'W' + a.w, bottom: `${Math.floor(pct(...a.now) * 100)}%`, cur: Math.min(...a.now), goal: a.now[1], state: a.can ? 'ready' : lasting(a.r) ? 'next' : 'open', note: `${x.fmt(a.now[0])} of ${x.fmt(a.now[1])}. ${a.r}` })) },
        { type: 'bars', title: 'By world', items: WN.map((n, i) => { const l = all.filter((a) => a.w === i + 1), d = l.filter((a) => a.cur === -1).length; return { label: n, icon: WT[i], cur: d, goal: l.length, state: d === l.length ? 'done' : 'open', note: `${l.filter((a) => a.cur !== -1 && lasting(a.r)).length} open with a permanent reward` }; }) },
        ...[6, 5, 4, 3, 2, 1].map((w) => ({ type: 'steps', title: `World ${w}: ${WN[w - 1]}`, items: good.filter((a) => a.w === w && !first.includes(a)).map(row) })),
        { type: 'table', title: 'Gems, candy or backgrounds only', cols: ['World', 'Achievement', 'What to do', 'Reward'], rows: open.filter((a) => !lasting(a.r)).slice(0, 25).map((a) => ['W' + a.w, a.n, `${cut(ACH[a.n]?.[0] || a.d, 130)}${a.can ? ' You own enough.' : ''}`, a.r]) },
      ] };
    },
    sources: ['https://idleon.wiki/wiki/Blunder_Hills_Achievements', 'https://idleon.wiki/wiki/Yum_Yum_Desert_Achievements', 'https://idleon.wiki/wiki/Frostbite_Tundra_Achievements', 'https://idleon.wiki/wiki/Hyperion_Nebula_Achievements', "https://idleon.wiki/wiki/Smolderin'_Plateau_Achievements", 'https://idleon.wiki/wiki/Spirited_Valley_Achievements'],
  },

  {
    id: 'gem-shop', name: 'Gem shop', world: 9, icon: 'PremiumGem', tagline: 'Permanent upgrades, one at a time', books: ['gem-shop'],
    how: [
      { title: 'One target', text: 'Pick the next item in the order and save for it. S and A items change whole systems. Time skips, candy, stones and chat rings do not.', icon: 'PremiumGem' },
      { title: 'Prices climb', text: 'Most upgrades cost more for each copy. The price on a tile already counts the copies you own.', icon: 'GemP9' },
      { title: 'Free gems every day', text: 'World bosses drop gems once the W2 merit is bought. The Pet Mart in the Grand Tournament screen has a free button worth 1 to 150 gems.', icon: 'Key1' },
      { title: 'Not now', text: 'Skip Weekly Dungeon Boosters once you are past dungeon rank 40 or hold 100 runs, and Souped Up Tube once the family has 180 Lab levels.', icon: 'LootDice' },
    ],
    summary(x) {
      if (!x.list(x.s.GemItemsPurchased).length) return locked('No purchases in this save');
      const r = gemTodo(x), g = x.num(x.s.GemsOwned);
      return r.length ? { headline: cut(r[0].label, 28), sub: `${x.fmt(g)} gems of ${x.fmt(r[0].cost)} for the next buy`, cur: Math.min(g, r[0].cost), goal: r[0].cost } : { headline: 'List complete', sub: `${x.fmt(g)} gems` };
    },
    build(x) {
      if (!x.list(x.s.GemItemsPurchased).length) return none('This save has no gem shop record. In game, the Gem Shop shows copies bought on each item.');
      const all = gemRows(x), g = x.num(x.s.GemsOwned), keys = x.list(x.s.CYKeysAll).map((v) => x.num(v)), lab = x.sum(x.chars.map((c) => Math.max(0, c.lv(12))));
      const skip = (r) => gemSkip(x, r);
      const todo = gemTodo(x, all), bossGem = x.num(x.s.TaskZZ2?.[1]?.[4]) > 0;
      const tile = (r) => ({ icon: r.info[0] || 'PremiumGem', name: r.label, top: r.done ? '' : x.fmt(r.cost), bottom: `${r.have}/${r.want}`, state: r.done ? 'done' : skip(r) ? 'locked' : r === todo[0] && r.cost > g ? 'next' : r.cost <= g ? 'ready' : 'open', note: `${r.info[1]}. Shelf: ${r.info[2]}.${skip(r) ? ' ' + skip(r) : ''}` });
      return { blocks: [
        { type: 'stats', items: [{ label: 'Gems', value: x.fmt(g), icon: 'PremiumGem', id: 'item:PremiumGem', tone: 'gold' }, { label: 'Boss keys', value: x.fmt(x.sum(keys)), icon: 'Key1', id: 'item:Key1', sub: bossGem ? 'bosses drop gems' : 'buy the W2 boss gem merit' }, ...['S', 'A', 'B'].map((t) => { const l = all.filter((r) => r.t === t); return { label: `Tier ${t}`, value: `${l.filter((r) => r.done).length}/${l.length}` }; })] },
        { type: 'steps', title: 'Buy in this order', note: 'Community tiers, S then A then B.', items: todo.slice(0, 6).map((r, k) => ({ title: `${r.label}, ${x.fmt(r.cost)} gems`, text: `${r.info[1]}. Copy ${r.have + 1} of ${r.want} for tier ${r.t}. Gem Shop shelf: ${r.info[2]}.${r.cost > g ? ` ${x.fmt(r.cost - g)} gems short.` : ''}`, state: r.cost <= g ? 'ready' : k ? 'open' : 'next' })) },
        ...['S', 'A', 'B', 'C', 'D'].map((t) => ({ type: 'tiles', title: `Tier ${t}`, size: 'm', note: t === 'S' ? 'Top: price of your next copy. Bottom: copies you own of what the tier asks.' : '', items: all.filter((r) => r.t === t).map(tile) })),
        { type: 'steps', title: 'Earn gems', items: [{ title: 'Spend boss keys on world bosses', text: `${['Amarok', 'Efaunt', 'Chizoar', 'Troll', 'Kattlekruk'].map((n, i) => (keys[i] > 0 ? `${n} ${x.fmt(keys[i])}` : '')).filter(Boolean).join(', ') || 'No'} keys. ${bossGem ? 'Your W2 merit lets them drop gems.' : 'Buy the W2 merit "World bosses can now drop gems" first.'} Each key opens that world boss room.`, state: x.sum(keys) > 0 && bossGem ? 'ready' : 'open', minutes: 10, items: ['Key1', 'Key5'] }, { title: 'Claim the free gems at the Pet Mart', text: 'Grand Tournament screen, Pet Mart, Free Gems. Once a day, 1 to 150 gems.', state: mart(x) ? 'ready' : 'open', when: 'daily', minutes: 1 }, { title: 'Open achievements and quests', text: 'Both boards list the ones that still pay gems.', state: 'open' }] },
      ] };
    },
    sources: ['https://www.digitaltq.com/wiki/idleon/the-grand-tournament-pet-mart', 'https://github.com/TwoSpookyBoos/IdleOnAutoReviewBot'],
  },

  {
    id: 'cards', name: 'Cards', world: 9, icon: 'CardPack1', tagline: 'Every mob can drop a bonus', books: [],
    how: [
      { title: 'Stars', text: 'A card bonus is its base value times its level. Each star asks for far more cards. Ruby (5) opens at Rift 46, Majestic (6) with the Spelunking Rustbelt boss.', icon: 'CardsF1' },
      { title: 'Passive cards', text: 'Cards marked Passive work without a slot, on the whole account. Star those up first. The rest only count in the eight slots.', icon: 'CardPack5' },
      { title: 'Farm them AFK', text: 'Stay AFK on the mob with Drop Rate, card drop chance and multikill. The Elemental Sorcerer is the best active farmer, the Divine Knight suits minibosses with many orbs.', icon: 'ClassIcons34' },
      { title: 'Card sets', text: 'Bosses for drop rate and damage, Easy Resources for skilling, Smolderin Plateau for AFK fighting, Spirited Valley for multikill and Death Note, Shimmerfin Deep for class EXP.', icon: 'CardsetButton1' },
      { title: 'Doubled slots', text: 'Two lab chips double the first and last card slot. Put your two best cards there and save loadouts in presets.', icon: 'ClassIcons53' },
    ],
    summary(x) {
      if (!Object.keys(x.s.Cards0 || {}).length) return locked('No cards in this save');
      const r = cardRows(x);
      return { headline: `${r.filter((c) => c.st >= 0).length} of ${r.length} cards`, sub: `${r.filter((c) => c.max).length} at the top star you can reach`, cur: x.sum(r.map((c) => c.st + 1)), goal: r.length * (cardTiers(x) + 1) };
    },
    build(x) {
      if (!Object.keys(x.s.Cards0 || {}).length) return none('This save has no card list. In game, open Cards from the menu.');
      const rows = cardRows(x), t = cardTiers(x), miss = rows.filter((c) => c.st < 0), here = {};
      x.chars.forEach((c) => { (here[String(x.s[`AFKtarget_${c.i}`] || '')] ||= []).push(c.name); });
      const mapOf = (c) => (c.raw in CAVE || /^SoulCard/.test(c.raw) ? null : CARDSPOT[c.raw] ? CARDSPOT[c.raw][0] : x.w.mobPlace(c.raw)?.map ?? null), on = (c) => (here[c.raw] ? ` ${here[c.raw].join(', ')} farm${here[c.raw].length > 1 ? '' : 's'} it now.` : '');
      const near = rows.filter((c) => c.st >= 0 && !c.max && steady(c)).sort((a, b) => b.p - a.p);
      const tile = (c) => ({ id: 'monster:' + c.raw, name: c.n, top: star(c.st + 1), bottom: `${Math.floor(c.p * 100)}%`, cur: c.have, goal: c.goal, state: here[c.raw] ? 'ready' : c.p >= 0.8 ? 'next' : 'open', note: `${x.fmt(c.have)} of ${x.fmt(c.goal)}. ${c.eff}. ${cardPlace(x, c)}.${on(c)}` });
      const missW = miss.filter((c) => steady(c));
      const wt = (c) => x.w.mobPlace(c.raw)?.w || 9;
      return { blocks: [
        { type: 'stats', items: [{ label: 'Cards found', value: `${rows.length - miss.length}/${rows.length}`, tone: 'gold', icon: 'CardPack1' }, { label: 'Card levels', value: x.sum(rows.map((c) => c.st + 1)), sub: `${star(t)} is the cap now` }, { label: 'At the cap', value: rows.filter((c) => c.max).length }, { label: 'Over 80% to a star', value: near.filter((c) => c.p >= 0.8).length, tone: 'good' }] },
        { type: 'table', title: 'Find a card by its bonus', note: 'Your highest stars first. Passive cards work without a slot.', cols: ['Bonus', 'Cards you have', 'Still to find'], rows: byBonus(rows) },
        { type: 'tiles', title: 'Next stars, closest first', note: 'Tap a portrait for the map, drops and who is there.', size: 'm', items: near.slice(0, 24).map(tile) },
        { type: 'tiles', title: 'Passive cards, closest first', note: 'These work without a slot.', size: 'm', items: near.filter((c) => c.passive).slice(0, 24).map(tile) },
        { type: 'places', title: 'Missing monster cards: where', note: 'The next portals hold these.', items: missW.filter((c) => mapOf(c) != null).sort((a, b) => mapOf(a) - mapOf(b)).slice(0, 14).map((c) => ({ map: mapOf(c), id: 'monster:' + c.raw, state: here[c.raw] ? 'ready' : 'next', note: c.eff })) },
        { type: 'tiles', title: 'All missing cards', size: 'm', items: [...miss].sort((a, b) => steady(b) - steady(a) || wt(a) - wt(b)).map((c) => ({ id: 'monster:' + c.raw, name: c.n, top: c.set === 'Dungeons' ? 'dungeon' : c.set === 'Events' ? 'event' : wt(c) < 9 ? 'W' + wt(c) : '', state: c.set === 'Events' ? 'locked' : here[c.raw] ? 'ready' : 'open', note: `${cardPlace(x, c)}. ${c.eff}` })) },
        { type: 'bars', title: 'Card sets', note: 'The bonus follows the average level of the set. Wear one set per character.', items: setRows(x, rows).map((s) => ({ label: s.n, icon: 'CardsetButton1', cur: s.tot, goal: s.max ? s.len * (t + 1) : s.next, state: s.max ? 'done' : s.next - s.tot <= 5 ? 'next' : 'open', note: `${SETS[s.n][0].replace('{', String(SETS[s.n][1] * s.lv))} now. ${s.max ? 'At the cap' : `${s.next - s.tot} more card level${s.next - s.tot === 1 ? '' : 's'} for ${SETS[s.n][1] * (s.lv + 1)}`}` })) },
      ] };
    },
    sources: ['https://gameslikefinder.com/article/idleon-card-builds/', 'https://www.digitaltq.com/wiki/idleon/cards'],
  },

  {
    id: 'slab', name: 'The Slab', world: 9, icon: 'InvStorage1', tagline: 'Own one of everything, once', books: ['tome:10'],
    how: [
      { title: 'How it counts', text: 'An item registers once it has been in an inventory. After that you can sell, trash or use it.', icon: 'InvStorage1' },
      { title: 'What it pays', text: 'Slab size feeds Sailing artifacts, Jade, Essence, Spelunking POW and Research EXP. Slab Sovereignty in the W4 Lab multiplies those bonuses.', icon: 'ClassIcons54' },
      { title: 'Cheapest first', text: 'Crafts you can make today, then shops, then drops on maps where somebody already stands, then quests. Event and pack items can wait.', icon: 'ClassIcons43' },
      { title: 'Long odds', text: 'For drops at one in millions, park your best AFK killer with Drop Rate cards on that map and forget about it.', icon: 'Trophy25' },
      { title: 'Special shelves', text: 'Keychains come from the Flurbo Shop, obols from obol stacks and drops, dungeon gear inside runs.', icon: 'DungCredits2' },
    ],
    summary(x) {
      const r = slabRows(x);
      return r.have ? { headline: `${r.have} items found`, sub: `${r.miss.length} listed items still missing`, cur: r.have, goal: r.total } : locked('No slab list in this save');
    },
    build(x) {
      const r = slabRows(x);
      if (!r.have) return none('This save has no slab list. In game, open The Slab in World 5.');
      const NOARTx = (raw) => (NOART.test(raw) ? { icon: /^(Bone|Dust|Tach)/.test(raw) ? 'LootDice' : 'PremiumGem' } : {});
      const g = { craft: [], afk: [], rare: [], shop: [], quest: [], boss: [], obol: [], dungeon: [], chain: [], trophy: [], other: [], wait: [] };
      for (const raw of r.miss) {
        const s = x.w.sources(raw), top = s.find((v) => !['event', 'bundle'].includes(v.how) && !/Gem Shop/.test(v.place)), note = SLABNOTE.find(([re]) => re.test(raw))?.[1] || '', v = { raw, top, note };
        if (/^Spelunking\d+$/.test(raw) && top) { g.boss.push({ ...v, note: `Spelunking page: delve in the ${top.name} cave` }); continue; }
        if (/^(Bone3|Dust3|Tach\d)$/.test(raw)) { g.wait.push({ ...v, note: 'Dungeon-only copy with no source in the game data. Check the in-game Slab' }); continue; }
        if (/^Dung(Weapon|Equipment)|^(Quest52|PalmTreeD|Quest54|Quest55|Tree7D|PlatD|Fish\dD|Dung3Ice|Cash|Cashb)$/.test(raw)) g.dungeon.push({ ...v, note: note || 'Inside a dungeon run' });
        else if (s[0]?.how === 'event' && x.C.cards[s[0].id.split(':')[1]]?.[3] === 'Dungeons') g.dungeon.push({ ...v, note: `${s[0].name} drop inside a dungeon run` });
        else if (/^monster:cave[A-Z]$/.test(s[0]?.id)) g.boss.push({ ...v, note: `${s[0].name} in the W5 Caverns` });
        else if (/^Obol/.test(raw)) g.obol.push({ ...v, note: s[0] ? `From ${s[0].name}` : 'Obol drop: bosses, Colosseum chests and obol stacks' });
        else if (/^EquipmentKeychain\d/.test(raw) && !top) g.chain.push(v);
        else if (/^Trophy/.test(raw) && note) g.trophy.push(v);
        else if (top?.how === 'craft') g.craft.push(v);
        else if (top && ['afk', 'gather', 'trap'].includes(top.how)) (top.how === 'afk' && top.per > 0 && top.per < 1e-5 ? g.rare : g.afk).push(v);
        else if (top?.how === 'shop') g.shop.push(v);
        else if (top?.how === 'quest' && !/Egggulyte|Pumpkin|Blobulyte|Coastiolyte|Loveulyte/.test(top.place)) g.quest.push(v);
        else if (top && ['boss', 'miniboss', 'colosseum', 'crystal', 'refine', 'make'].includes(top.how)) g.boss.push(v);
        else if (WAIT.test(raw) || ['event', 'bundle', 'shop'].includes(s[0]?.how) && !note) g.wait.push({ ...v, note: !s[0] ? 'Event, pack or gem shop' : s[0].how === 'event' ? `${s[0].name}, during its event` : s[0].how === 'special' ? `${s[0].name}, special fight` : `${s[0].label}: ${s[0].place}` });
        else g.other.push({ ...v, note: note || (top ? `${top.name}, ${top.place}` : 'No source in the game data. Tap it on the in-game Slab') });
      }
      const rec = g.craft.map((c) => { const parts = x.w.outgoing('item:' + c.raw, 'craft').filter((e) => x.w.node(e[2])).map((e) => ({ id: e[2], qty: x.num(e[3], 1), have: held(x, e[2].slice(5)) })), f = parts.map((p) => pct(p.have, p.qty)); return { raw: c.raw, parts, ok: f.length > 0 && f.every((v) => v >= 1), f: f.length ? x.sum(f) / f.length : 0 }; }).sort((a, b) => b.ok - a.ok || b.f - a.f);
      allocCrafts(x, rec);
      const top = Math.max(18, Math.min(30, rec.filter((c) => c.ok || c.flag).length));
      const tile = (v, e = {}) => ({ id: 'item:' + v.raw, state: 'open', note: v.note, ...(NOARTx(v.raw)), ...e });
      const at = (v) => `${v.top.name}${v.top.place && v.top.place !== v.top.name ? ', ' + v.top.place : ''}`;
      const afk = [...g.afk].sort((a, b) => (onMap(x, b.top.map).length > 0) - (onMap(x, a.top.map).length > 0) || (b.top.per || 0) - (a.top.per || 0));
      return { blocks: [
        { type: 'stats', items: [{ label: 'Found', value: r.have, sub: `of ${r.total} listed`, tone: 'gold', icon: 'InvStorage1' }, { label: 'Craft now', value: rec.filter((c) => c.ok).length, tone: 'good', icon: 'ClassIcons43' }, { label: 'Drops, shops, quests', value: g.afk.length + g.shop.length + g.quest.length + g.boss.length }, { label: 'Dungeon gear', value: g.dungeon.length }, { label: 'Event or paid', value: g.wait.length }, { label: 'Never released', value: r.gone, sub: 'community list' }] },
        { type: 'recipes', title: 'Craft these', note: 'Anvil. Ready ones first, then the fullest recipes.', items: rec.slice(0, top).map((c) => ({ id: 'item:' + c.raw, state: c.state, note: c.note, parts: c.parts })) },
        { type: 'farm', title: 'Farm these', note: 'Maps where a character already stands come first.', items: afk.slice(0, 14).map((v) => ({ raw: v.raw, label: onMap(x, v.top.map).length ? `${onMap(x, v.top.map).slice(0, 2).join(', ')} on the map` : '', note: v.top.how === 'afk' && v.top.per > 0 && v.top.per < 0.5 ? `${at(v)}: 1 in ${x.fmt(Math.max(1, Math.round(1 / v.top.per)))} per kill before Drop Rate` : at(v) })) },
        { type: 'tiles', title: 'Buy in shops', size: 'm', items: g.shop.map((v) => tile(v, { top: 'shop', state: 'next', note: `${v.top.place}${v.top.note ? ', ' + v.top.note : ''}` })) },
        { type: 'tiles', title: 'Trophies and quest rewards', size: 'm', items: [...g.trophy.map((v) => tile(v, { top: 'trophy', state: 'next' })), ...g.quest.map((v) => tile(v, { top: 'quest', state: 'next', note: `Quest ${v.top.name} from ${v.top.place}` }))] },
        { type: 'tiles', title: 'Bosses, caves, refinery', size: 'm', items: g.boss.map((v) => tile(v, { top: v.top?.how === 'boss' ? 'boss' : /^Spelunking/.test(v.raw) ? 'cave' : /Caverns/.test(v.note) ? 'cavern' : '', note: v.note || at(v) })) },
        { type: 'tiles', title: 'Rest of the crafts', size: 's', items: rec.slice(top).map((c) => tile({ raw: c.raw, note: c.ok ? 'All parts owned. Anvil' : c.state === 'open' && c.f >= 1 || c.state === 'locked' ? c.note : `${Math.floor(c.f * 100)}% of the parts owned` }, { bottom: `${Math.floor(c.f * 100)}%`, state: c.ok ? 'ready' : c.state === 'locked' ? 'locked' : 'open' })) },
        { type: 'tiles', title: 'Rest of the drops, and the very rare ones', size: 's', items: [...afk.slice(14), ...g.rare.sort((a, b) => b.top.per - a.top.per)].map((v) => tile(v, { note: `${at(v)}${v.top.per > 0 && v.top.per < 1 ? `, 1 in ${x.fmt(Math.round(1 / v.top.per))} per kill before Drop Rate` : ''}` })) },
        { type: 'tiles', title: 'Obols and Flurbo keychains', size: 's', items: [...g.chain, ...g.obol].map((v) => tile(v)) },
        { type: 'tiles', title: 'Other', size: 's', items: g.other.map((v) => tile(v)) },
        { type: 'tiles', title: 'Dungeon gear', note: 'Found inside runs. Better starting gear comes from the Credit Shop.', size: 's', items: g.dungeon.slice(0, 130).map((v) => tile(v)) },
        { type: 'tiles', title: 'Event, pack and gem shop', note: 'Take the free ones while an event runs.', size: 's', items: g.wait.slice(0, 140).map((v) => tile(v, { state: 'locked' })) },
      ] };
    },
    sources: ['https://www.digitaltq.com/wiki/idleon/the-slab', 'https://www.digitaltq.com/wiki/idleon/trophies'],
  },

  {
    id: 'greenstacks', name: 'Greenstacks', world: 9, icon: 'Grasslands1', tagline: 'Ten million of one item in storage', books: ['tome:44'],
    how: [
      { title: 'The rule', text: 'One item at 10,000,000 in the storage chest. Inventories and food slots do not count, so deposit first.', icon: 'InvStorage1' },
      { title: 'Two counts', text: 'The save keeps a list of items you ever stacked, and the Tome keeps the most you held at one time. Spending one hurts only a new Tome record.', icon: 'Grasslands1' },
      { title: 'Easiest tier first', text: 'The community sorts stackable items into difficulty tiers, from printed ores and logs up to one in a million drops. Clear the lowest tier you have not finished before chasing rare ones.', icon: 'CardsA0' },
      { title: 'Let the printer work', text: 'Ores, logs, fish and bugs print while you sleep. Put a sample of the missing one in a free printer slot and it fills itself.', icon: 'GemQ2' },
      { title: 'Dreams and the Tome', text: 'Equinox dreams ask for 20, 75 and 200 greenstacks, and the Tome scores the most you hold at once. Pair a stack with Death Note kills or card stars so the hours count twice.', icon: 'Grasslands1' },
      { title: 'Quest-only drops', text: 'Some items drop only while a quest is open on that character. The Quests board lists them: stack before you hand in.', icon: 'Quest12' },
    ],
    summary(x) {
      const n = x.list(x.s.GreenStacks).length;
      if (!n) return locked('No stack registered yet');
      const goal = (GMARKS.find(([m]) => m > n) || [Math.max(n, Object.keys(GTIER_OF).length)])[0];
      return { headline: `${n} items stacked`, sub: `${greenRows(x).filter((g) => !g.reg && g.q >= 5e6).length} more are past 5M in storage`, cur: n, goal };
    },
    build(x) {
      const rows = greenRows(x), n = x.list(x.s.GreenStacks).length, full = [...new Set(x.list(x.s.ChestOrder).map(String))].filter((r) => x.own(r).chest >= GREEN).length;
      if (!n && !rows.some((g) => g.all > 0)) return none('No greenstack data in this save. A greenstack is 10 million of one item in the storage chest.');
      const near = rows.filter((g) => !g.reg && g.q > 0 && g.q < GREEN).sort((a, b) => b.q - a.q), dep = rows.filter((g) => !g.reg && g.all >= GREEN), fell = rows.filter((g) => g.reg && g.q < GREEN).sort((a, b) => b.q - a.q);
      const where = (raw) => x.w.sources(raw).find((v) => !['event', 'bundle'].includes(v.how));
      const tl = (g, state) => { const w = where(g.raw); return { id: 'item:' + g.raw, name: g.n, top: x.fmt(g.q), bottom: `T${g.t}`, cur: g.q, goal: GREEN, state, note: `${x.fmt(g.q)} in storage, ${x.fmt(Math.max(0, GREEN - g.q))} to go. Difficulty tier ${g.t}${w ? `. ${w.name}${w.place && w.place !== w.name ? ', ' + w.place : ''}` : ''}` }; };
      const inv = (g) => (g.all > g.q ? `. ${x.fmt(g.all - g.q)} more sits on characters: deposit it` : '');
      const tiers = Object.keys(GSTIER).map(Number).map((t) => { const l = rows.filter((g) => g.t === t); return { t, l, done: l.filter((g) => g.reg).length }; }).filter((v) => v.l.length);
      const cur = tiers.find((v) => v.t > 0 && v.done < v.l.length), todo = cur ? cur.l.filter((g) => !g.reg).sort((a, b) => b.q - a.q) : [];
      const rec = x.tome(44)?.q, next = GMARKS.find(([m]) => m > n);
      return { blocks: [
        { type: 'stats', items: [{ label: 'Ever stacked', value: n, tone: 'gold', icon: 'Grasslands1', sub: next ? `${next[0] - n} to the next ${next[1]}` : '' }, { label: 'In storage now', value: full, sub: Number.isFinite(rec) ? `Tome record ${rec}` : '' }, { label: 'Past 5M', value: near.filter((g) => g.q >= 5e6).length, tone: 'good' }, { label: 'Only need a deposit', value: dep.length, tone: dep.length ? 'good' : '' }, ...(cur ? [{ label: 'Easiest open tier', value: `T${cur.t}`, sub: `${cur.done} of ${cur.l.length} stacked` }] : [])] },
        { type: 'farm', title: 'Owned, not yet registered', note: 'Put it all in one storage chest, then open the Slab.', items: dep.slice(0, 8).map((g) => ({ raw: g.raw, need: GREEN, note: `${x.fmt(g.q)} in storage, ${x.fmt(g.all)} in total` })) },
        { type: 'farm', title: 'Closest: finish these', note: 'Most already in storage first.', items: near.slice(0, 12).map((g) => ({ raw: g.raw, need: GREEN, label: `Tier ${g.t}`, note: `${x.fmt(GREEN - g.q)} more in storage${inv(g)}` })) },
        ...(cur ? [{ type: 'farm', title: `Easiest unfinished tier: ${cur.t}`, note: `${cur.done} of ${cur.l.length} done. Tap one for maps, drop rates and who holds it.`, items: todo.slice(0, 12).map((g) => ({ raw: g.raw, need: GREEN, note: `${x.fmt(g.q)} in storage${inv(g)}` })) }] : []),
        { type: 'track', title: 'Greenstack count', cur: n, unit: 'stacks', marks: GMARKS.map(([at, label]) => ({ at, label, note: n >= at ? 'reached' : `${at - n} to go` })) },
        { type: 'bars', title: 'Difficulty tiers', note: 'IdleOn AutoReview grouping. Tier 0 is shop food and salts that only take time.', items: tiers.map((v) => ({ label: v.t === 0 ? 'Tier 0, time gated' : v.t === 16 ? 'Tier 16, barely realistic' : `Tier ${v.t}`, icon: v.l[0] ? v.l.find((g) => !g.reg)?.raw || v.l[0].raw : '', cur: v.done, goal: v.l.length, state: v.done >= v.l.length ? 'done' : v === cur ? 'next' : 'open', note: v.done >= v.l.length ? 'All stacked' : `Missing: ${v.l.filter((g) => !g.reg).slice(0, 4).map((g) => g.n).join(', ')}${v.l.length - v.done > 4 ? ' and more' : ''}` })) },
        { type: 'tiles', title: 'On the way', note: 'Bottom badge is the difficulty tier.', size: 's', items: near.filter((g) => g.q >= 2e5).slice(0, 90).map((g) => tl(g, g.q >= 5e6 ? 'next' : 'open')) },
        { type: 'tiles', title: 'Registered before, under 10M now', note: 'Refill only for a new Tome record.', size: 's', items: fell.slice(0, 80).map((g) => tl(g, 'done')) },
      ] };
    },
    sources: ['https://www.digitaltq.com/wiki/idleon/the-tome', 'https://github.com/TwoSpookyBoos/IdleOnAutoReviewBot'],
  },

  {
    id: 'tasks', name: 'Task board and merits', world: 9, icon: 'TalentBook1', tagline: 'Merit points buy account upgrades', books: [],
    how: [
      { title: 'Ranks pay merits', text: 'Each task rank pays merit points for that world: 1 at first, one more every five ranks. It also pays task points for the recipe unlocks.', icon: 'TalentBook1' },
      { title: 'Spend at once', text: 'Merits do nothing while banked. Each world has its own points and its own shop.', icon: 'SmithingRecipes1' },
      { title: 'Claim them', text: 'A full bar with no new rank means the rank waits in the Tasks window, on that world tab. New task sets open by talking to each world Taskmaster, Grasslands Gary in World 1.', icon: 'SilverPen' },
      { title: 'At mid W7', text: 'Put W7 merits in Spelunking POW and Minehead currency, W6 in tab 5 points, winner bonuses and Jade, W5 in tab 4 points. Respawn merits help AFK kills.', icon: 'TalentPoint5' },
      { title: 'Daily tasks', text: 'Worlds 1 to 4 have one small daily task, 5 and up have none. Guild goals also ask for the W1 and W2 daily.', icon: 'Timecandy1' },
    ],
    summary(x) {
      if (!x.list(x.s.TaskZZ1).length) return locked('No task data in this save');
      const t = allTasks(x), m = meritRows(x).filter((r) => r.lv < r.max && r.pts >= r.cost).length;
      return { headline: m ? `${m} merit buys open` : 'Merits spent', sub: `${x.sum(t.map((v) => v.lv))} of ${x.sum(t.map((v) => v.max))} task ranks`, cur: x.sum(t.map((v) => v.lv)), goal: x.sum(t.map((v) => v.max)) };
    },
    build(x) {
      if (!x.list(x.s.TaskZZ1).length) return none('This save has no task data. In game, open the Tasks window.');
      const mer = meritRows(x), buy = mer.filter((m) => m.lv < m.max && m.pts >= m.cost).sort((a, b) => b.w - a.w || a.cost - b.cost), open = allTasks(x).filter((t) => !t.done).sort((a, b) => b.p - a.p), pts = [1, 2, 3, 4, 5, 6, 7].map((w) => x.num(x.s.TaskZZ4?.[w]));
      const tl = (m) => ({ icon: MERITS[m.w]?.[m.k]?.[1] || '', name: MERITS[m.w]?.[m.k]?.[0] || 'Merit', top: m.lv >= m.max ? '' : `${m.cost} pt`, bottom: `${m.lv}/${m.max}`, state: m.lv >= m.max ? 'done' : m.pts >= m.cost ? 'ready' : 'open', note: `${m.lv >= m.max ? 'Maxed: ' : 'Next: '}${dot(m.d.trim())} World ${m.w + 1}, ${m.pts} points held.` });
      const bar = (t) => ({ label: `W${t.w + 1} ${t.n}`, icon: TICON[t.w]?.[t.k] || '', cur: Math.floor(t.cur), goal: t.goal, state: t.p >= 1 ? 'ready' : t.p >= 0.7 ? 'next' : 'open', note: `${dot(cut(t.d, 130))} Rank ${t.lv} of ${t.max}, pays ${t.merit} merit${t.merit > 1 ? 's' : ''}.${t.p >= 1 ? ' Claim it in the Tasks window.' : ''}` });
      const daily = [0, 1, 2, 3].map((w) => { const [d, g] = String(DAILY[w].split('|')[x.num(x.s.TaskZZ5?.[w])] || '').split('~'), cur = x.num(x.s.TaskZZ0?.[w]?.[8]), goal = x.num(g, 1), done = x.num(x.s.TaskZZ1?.[w]?.[8]) >= 1; return { w, d, cur, goal, done }; }).filter((v) => v.d);
      return { blocks: [
        { type: 'stats', items: [{ label: 'Merit buys open', value: buy.length, tone: buy.length ? 'good' : '', icon: 'TalentBook1' }, ...pts.map((p, i) => ({ label: `W${i + 1} points`, value: p, sub: mer.some((m) => m.w === i && m.lv < m.max) ? '' : 'shop maxed', tone: buy.some((m) => m.w === i) ? 'gold' : '' })).filter((s) => s.value > 0 && !s.sub), { label: 'Ranks to claim', value: open.filter((t) => t.p >= 1).length, tone: open.some((t) => t.p >= 1) ? 'good' : '' }, { label: 'Task ranks', value: `${x.sum(allTasks(x).map((t) => t.lv))}/${x.sum(allTasks(x).map((t) => t.max))}` }].slice(0, 6) },
        { type: 'steps', title: 'Next merit points', note: 'Only worlds whose merit shop still has something to buy.', items: open.filter((t) => t.w < farOf(x) && mer.some((m) => m.w === t.w && m.lv < m.max)).slice(0, 5).map((t) => ({ title: t.p >= 1 ? `Claim the W${t.w + 1} task ${t.n}` : `W${t.w + 1} ${t.n}: ${x.fmt(Math.floor(t.cur))} of ${goalTxt(x, t.goal)}`, text: `${t.p >= 1 ? `Done: ${x.fmt(Math.floor(t.cur))} of ${goalTxt(x, t.goal)}. ` : ''}${dot(cut(t.d, 150))} Pays ${t.merit} W${t.w + 1} merit${t.merit > 1 ? 's' : ''}, claimed on the World ${t.w + 1} tab of the Tasks window.`, state: t.p >= 1 ? 'ready' : t.p >= 0.7 ? 'next' : 'open' })) },
        { type: 'tiles', title: 'Buy now', note: 'Tasks window, Merit Shop of that world.', size: 'm', items: buy.map((m) => ({ ...tl(m), name: `W${m.w + 1} ${tl(m).name}` })) },
        { type: 'bars', title: 'Closest ranks', items: open.slice(0, 12).map(bar) },
        { type: 'bars', title: x.resetPassed ? 'Daily tasks: the day reset since this save, new ones wait' : 'Daily tasks', note: 'Worlds 1 to 4 have one each day. The W1 and W2 ones also fill guild goals.', items: x.resetPassed ? [] : daily.map((v) => ({ label: `W${v.w + 1} daily`, icon: TICON[v.w]?.[7] || '', cur: Math.min(v.cur, v.goal), goal: v.goal, state: v.done ? 'done' : v.cur >= v.goal ? 'ready' : 'next', note: `${v.done ? 'Claimed. ' : v.cur >= v.goal ? 'Done, claim it. ' : ''}${v.d}` })) },
        ...[6, 5, 4, 3, 2, 1, 0].map((w) => ({ type: 'tiles', title: `World ${w + 1} merits, ${pts[w]} points`, size: 's', items: mer.filter((m) => m.w === w).map(tl) })),
        { type: 'bars', title: 'Other open ranks', items: open.slice(12, 40).map(bar) },
      ] };
    },
    sources: ['https://www.digitaltq.com/wiki/idleon/world-6-achievements-tasks-merit-unlocks'],
  },

  {
    id: 'characters', name: 'Characters', world: 9, icon: 'ClassIcons1', tagline: 'Who is strong, idle or behind', books: [],
    how: [
      { title: 'What lags', text: 'Breeding, Sailing, Gaming, Farming, Summoning and Sneaking run close together for everyone. Mining, Chopping, Fishing, Catching, Trapping, Worship, Cooking and Lab grow only on the character doing them.', icon: 'ClassIcons42' },
      { title: 'Lift the floor', text: 'Low levels rise fastest. Put a weak skill on for a night with its tool, skill cards and golden foods, then move to the next.', icon: 'ClassIcons45' },
      { title: 'Keep a leader', text: 'Each skill needs one leader with the best tool for samples and high scores. Others only need enough for traits, talents and constellations.', icon: 'GemQ2' },
      { title: 'Empty slots', text: 'An empty tool, card or golden food slot is free power. Check storage for a spare before you craft.', icon: 'EquipmentTools9' },
      { title: 'Prayers', text: 'Every prayer has a curse. Some Gaming superbits pay out while no prayer is worn; if you own those, an empty bar is right.', icon: 'ClassIcons50' },
    ],
    summary(x) {
      if (!x.chars.length) return locked('No characters in this save');
      const idle = x.chars.filter((c) => away(x, c.i) >= 20).length;
      return { headline: `${x.chars.length} character${x.chars.length === 1 ? '' : 's'}`, sub: idle ? `${idle} with 20h or more unclaimed` : `Top level ${Math.max(...x.chars.map((c) => c.lv(0)))}, all claimed recently` };
    },
    build(x) {
      if (!x.chars.length) return none('No characters were found in this save.');
      const bare = /[iM]/.test(String(x.s.Gaming?.[12] || '')), chest = [...new Set(x.list(x.s.ChestOrder).map(String))], spare = TOOL.map(([, re]) => chest.filter((r) => re.test(r)));
      const mid = {}, best = {}; SK.forEach((_, k) => { const l = x.chars.map((c) => Math.max(0, c.lv(k + 1))); mid[k + 1] = midOf(l); best[k + 1] = Math.max(0, ...l); });
      const info = x.chars.map((c) => {
        const low = Object.keys(OWN).map(Number).map((k) => ({ k, lv: Math.max(0, c.lv(k)), r: pct(Math.max(0, c.lv(k)), mid[k]) })).filter((g) => mid[g.k] > 5 && g.r < 0.8).sort((a, b) => a.r - b.r).slice(0, 3);
        const tools = worn(x, c.i, 1), no = TOOL.map((t, k) => ({ n: t[0], k })).filter((t) => tools.length && (!tools[t.k] || tools[t.k] === 'Blank'));
        const eq = x.list(x.s[`CardEquip_${c.i}`]).slice(0, 8), cards = eq.filter((v) => v && v !== 'B').length, foods = worn(x, c.i, 2), gold = foods.filter((v) => x.C.goldFoods.includes(v)), pray = x.list(x.s[`Prayers_${c.i}`]).map((p) => x.num(p, -1)).filter((p) => p >= 0), h = away(x, c.i), map = x.num(x.s[`CurrentMap_${c.i}`], -1), tgt = String(x.s[`AFKtarget_${c.i}`] || ''), todo = [];
        if (h >= 20) todo.push(`Claim ${Math.round(h)}h of AFK`);
        if (no.length) todo.push(`Equip a ${no.map((t) => t.n.toLowerCase()).join(', ')}`);
        if (eq.length && cards < 8) todo.push(`Fill ${8 - cards} card slot${cards < 7 ? 's' : ''}`);
        if (foods.length && !gold.length) todo.push('Add a golden food');
        if (low.length) todo.push(`Train ${low.map((g) => `${SK[g.k - 1]} (${g.lv}, others ${mid[g.k]})`).join(', ')}`);
        if (!bare && !pray.length) todo.push('Wear a prayer');
        return { c, low, no, cards, gold, pray, h, map, tgt, tools, foods, todo };
      });
      const cells = [{ name: 'Skill', text: '' }, ...info.map((n) => ({ icon: clsIcon(x, n.c), name: `${n.c.name}, ${n.c.cls}`, text: String(n.c.lv(0)) })), ...SK.flatMap((s, k) => [{ icon: 'ClassIcons' + (42 + k), name: s, text: '', note: `Best ${best[k + 1]}, middle ${mid[k + 1]}` }, ...info.map((n) => { const v = Math.max(0, n.c.lv(k + 1)); return { name: `${n.c.name}: ${s} ${v}`, text: String(v), state: v > 0 && v === best[k + 1] ? 'done' : v < mid[k + 1] * 0.5 ? 'ready' : v < mid[k + 1] * 0.8 ? 'next' : 'open', note: `Best ${best[k + 1]}, middle ${mid[k + 1]}` }; })])];
      const spares = TOOL.flatMap(([n], k) => { const w = info.filter((i) => i.no.some((t) => t.k === k)).map((i) => i.c.name); return w.length ? spare[k].slice(0, 2).map((raw) => ({ raw, label: `for ${w.join(', ')}`, note: `${n} slot is empty` })) : []; });
      return { blocks: [
        { type: 'chars', title: 'What each one could do better', items: info.map((n) => ({ i: n.c.i, name: n.c.name, icon: clsIcon(x, n.c), text: `${n.c.cls} ${n.c.lv(0)}. ${n.todo.length ? n.todo.join('. ') : 'Nothing obvious'}.`, note: `${x.w.WORLD.mapNames[n.map] || 'Unknown map'}${x.w.node('monster:' + n.tgt) ? `, on ${x.w.node('monster:' + n.tgt).n}` : ''}. ${n.cards} cards, ${n.gold.length} golden food${n.gold.length === 1 ? '' : 's'}, ${n.pray.length} prayer${n.pray.length === 1 ? '' : 's'}${n.pray.length ? ` (${n.pray.map((p) => x.C.prayers[p]?.name || '?').join(', ')})` : ''}.`, state: n.h >= 20 || n.no.length ? 'ready' : n.todo.length ? 'next' : 'done', id: x.w.node('map:' + n.map) ? 'map:' + n.map : '' })) },
        { type: 'farm', title: 'Spare tools in storage', note: 'For the empty slots above. Check the skill level the tool asks for.', items: spares.slice(0, 8) },
        { type: 'grid', title: 'Skill grid', note: 'Columns are characters. Done is the best of the family, Next is under 80% of the middle, Do it now is under half.', cols: x.chars.length + 1, cells },
        { type: 'table', title: 'Tools', cols: ['Character', ...TOOL.map((t) => t[0])], rows: info.filter((n) => n.tools.length).map((n) => [n.c.name, ...TOOL.map((_, k) => (n.tools[k] && n.tools[k] !== 'Blank' && x.w.node('item:' + n.tools[k]) ? { id: 'item:' + n.tools[k] } : { text: 'empty', tone: 'warn' }))]) },
        { type: 'table', title: 'Golden foods and prayers', cols: ['Character', 'Map', 'Golden foods', 'Prayers'], rows: info.map((n) => [n.c.name, x.w.node('map:' + n.map) ? { id: 'map:' + n.map } : '', n.gold.length ? n.gold.map((r) => name(x, r)).join(', ') : { text: 'none', tone: 'warn' }, n.pray.length ? n.pray.map((p) => x.C.prayers[p]?.name || '?').join(', ') : bare ? 'none, superbit pays' : 'none']) },
        { type: 'steps', title: 'Weak skills and how to lift them', items: info.filter((n) => n.low.length).map((n) => ({ title: `${n.c.name}: ${n.low.map((g) => SK[g.k - 1]).join(', ')}`, text: n.low.map((g) => `${SK[g.k - 1]} ${g.lv} (best ${best[g.k]}): ${OWN[g.k]}`).join('. ') + '.', state: 'next' })) },
      ] };
    },
    sources: ['https://idleon.wiki/wiki/Tips_and_Tricks'],
  },

  {
    id: 'companions', name: 'Companions', world: 9, icon: 'PetEgg', tagline: 'Pets that boost the whole account', books: [],
    how: [
      { title: 'Companion Park', text: 'Click the Doggy in World 1. One pull a week is free. More pulls use Pet Crystals, which are paid or come in packs.', icon: 'PetEgg' },
      { title: 'Pet Mart', text: 'Inside the Grand Tournament screen. Stock changes every day and is paid in Pet Crystals. It also has the free daily gem button.', icon: 'PremiumGem' },
      { title: 'Bonuses are passive', text: 'Owning a pet is enough, it does not have to follow you. Free pulls cannot be traded or recycled.', icon: 'CardsA0' },
      { title: 'Pet Tokens', text: 'An event token claims the bonus of any pet you pick. Use it on a multiplier you use every day.', icon: 'Timecandy1' },
    ],
    summary(x) {
      const n = new Set(x.list(x.s.companions).map((v) => x.num(v?.id, -1))).size;
      return n ? { headline: `${n} companions`, sub: 'One free pull every week', cur: n, goal: x.C.companions.filter((c) => c?.name && !/filler/i.test(c.name)).length } : { headline: 'Not in this save', sub: 'See Companion Park in World 1', locked: true };
    },
    build(x) {
      const own = new Set(x.list(x.s.companions).map((v) => x.num(v?.id, -1))), all = x.C.companions.map((c, i) => ({ n: c.name, i, e: String(c.effect).replace(/^\{/, '+').replace(/[{}]/g, '') })).filter((c) => c.n && !/filler/i.test(c.n));
      const big = (c) => /\dx |x$|Multi|Drop Rate|Class EXP|Talent|Divinities|Spelunk|Research|Masterclass|Legend/i.test(c.e);
      const mob = (c) => x.C.companions[c.i]?.raw || COMP[c.i];
      const tile = (c, state) => ({ id: x.w.node('monster:' + mob(c)) ? 'monster:' + mob(c) : undefined, icon: x.w.node('monster:' + mob(c))?.i || 'PetEgg', name: c.n, state, note: c.e });
      const free = { type: 'steps', title: 'Free, every week and day', items: [{ title: 'Take the free companion pull', text: 'World 1, the Doggy, Companion Park.', state: 'ready', minutes: 1 }, { title: 'Claim the free gems at the Pet Mart', text: 'Grand Tournament screen, Pet Mart, Free Gems. Once a day.', state: mart(x) ? 'ready' : 'open', when: 'daily', minutes: 1 }] };
      const wish = { type: 'tiles', title: 'Multipliers you do not own', note: 'Hover for the bonus. Worth a Pet Token or watching the Pet Mart for.', size: 'm', items: all.filter((c) => !own.has(c.i) && big(c)).slice(0, 80).map((c) => tile(c, 'open')) };
      if (!own.size) return { blocks: [{ type: 'tips', items: [{ title: 'Companions are not in this save', text: 'Open Companion Park (World 1, the Doggy) to see what you own.' }] }, free, wish] };
      return { blocks: [
        free,
        { type: 'tiles', title: 'Yours', note: 'All active now, no need to equip.', size: 'm', items: all.filter((c) => own.has(c.i)).map((c) => tile(c, 'done')) },
        wish,
        { type: 'tiles', title: 'The rest', size: 's', items: all.filter((c) => !own.has(c.i) && !big(c)).slice(0, 110).map((c) => tile(c, 'open')) },
      ] };
    },
    sources: ['https://digitaltq.com/wiki/idleon/pet-companions', 'https://www.digitaltq.com/wiki/idleon/the-grand-tournament-pet-mart', 'https://gameslikefinder.com/article/idleon-pet-token-guide/'],
  },

  {
    id: 'quests', name: 'Quests', world: 9, icon: 'Quest1', tagline: 'Rewards waiting on NPCs', books: [],
    how: [
      { title: 'Firsts beat repeats', text: 'A quest nobody has done gives a stamp, trophy or statue stack you do not own. A repeat mostly helps the one character.', icon: 'StampA1' },
      { title: 'Chains run in order', text: 'Each NPC gives quests one after another. The route shows who stands closest and how many come before it.', icon: 'Quest1' },
      { title: 'Worth repeating', text: 'Special Talent Books, inventory bags and trophies for the achievement pairs are worth doing on more characters.', icon: 'TalentBook1' },
      { title: 'Bring items through storage', text: 'Collect the turn-in on whoever farms it best, put it in the chest, and hand it in with the character on the quest.', icon: 'InvStorage1' },
      { title: 'Do not waste quest drops', text: 'Some items drop only while a quest is open. Leave it open on an Elemental Sorcerer until you hold ten million for the greenstack.', icon: 'Quest12' },
    ],
    summary(x) {
      const r = questRows(x);
      if (!r.some((q) => q.done || q.going.length)) return locked('No quest record in this save');
      const f = r.filter((q) => !q.done && !q.passed).length;
      return { headline: `${f} never finished`, sub: `${r.filter((q) => q.going.length).length} quests are in progress`, cur: r.length - f, goal: r.length };
    },
    build(x) {
      const rows = questRows(x);
      if (!rows.some((q) => q.done || q.going.length)) return none('This save has no quest record. In game, open the quest log.');
      const who = (i) => x.chars[i]?.name || 'someone', best = (q) => x.chars.map((c) => ({ i: c.i, a: ahead(rows, q, c.i), on: q.st[c.i] === 0 })).sort((a, b) => b.on - a.on || a.a - b.a)[0];
      const firsts = rows.filter((q) => !q.done && !q.passed && q.gives.length).map((q) => ({ ...q, b: best(q) })).sort((a, b) => (b.going.length > 0) - (a.going.length > 0) || worth(b) - b.b.a - (worth(a) - a.b.a));
      const going = rows.filter((q) => q.going.length && q.done && q.gives.length).sort((a, b) => worth(b) - worth(a));
      const prog = (q, i) => { const v = x.list(x.s[`QuestStatus_${i}`]?.[q.key]).map((t) => x.num(t)).filter((t) => t > 0); return v.length ? ` Counter: ${v.map((t) => x.fmt(t)).join(', ')}.` : ''; };
      const step = (q) => { const i = q.going[0] ?? q.b?.i ?? 0, a = ahead(rows, q, i); const full = q.going.length > 0 && q.needs.length > 0 && q.needs.every((n) => held(x, n.id.slice(5)) >= n.qty); return { title: full ? `Hand in ${q.n} to ${q.npcName}` : `${q.n}: ${gets(x, q)}`, text: `${full ? `Pays ${gets(x, q)}. ` : ''}${q.npcName}, ${q.place} (W${q.w}).${q.d.trim() ? ' ' + dot(cut(q.d, 160)) : ''} ${q.going.length ? `On it: ${q.going.map(who).join(', ')}.${prog(q, i)}` : a ? `${who(i)} is closest, ${a} quest${a > 1 ? 's' : ''} first.` : `${who(i)} can take it next.`}`, state: q.going.length ? (full ? 'ready' : 'next') : a ? 'open' : 'next', items: [...q.needs, ...q.gives].map((n) => n.id.slice(5)).filter((r) => r !== 'COIN').slice(0, 4) }; };
      const turn = [...firsts.filter((q) => q.b.a <= 1), ...going].filter((q) => q.needs.length).slice(0, 12);
      const spots = [...firsts, ...going].filter((q, k, l) => l.findIndex((r) => r.npc === q.npc) === k).slice(0, 14);
      const rep = x.chars.map((c) => ({ c, l: rows.filter((q) => q.st[c.i] !== 1 && q.done > 0 && q.gives.some((g) => /^item:(TalentBook1|InvBag)/.test(g.id))).map((q) => ({ q, a: ahead(rows, q, c.i) })).sort((a, b) => a.a - b.a) })).filter((v) => v.l.length);
      const reg = new Set(x.list(x.s.GreenStacks).map(String));
      const miss = MISSABLE.map(([k, raw]) => { const q = rows.find((r) => r.key === k), done = q ? q.done : 0, on = q ? q.going : []; return { raw, q, left: x.chars.length - done, on, own: held(x, raw), reg: reg.has(raw) }; }).filter((m) => m.q);
      return { blocks: [
        { type: 'stats', items: [{ label: 'Nobody finished', value: firsts.length, tone: 'gold', icon: 'Quest1' }, { label: 'In progress', value: rows.filter((q) => q.going.length).length, tone: 'good' }, { label: 'Done by all', value: rows.filter((q) => q.done === x.chars.length).length }, { label: 'Quest drops to save', value: miss.filter((m) => !m.reg && m.left > 0).length }] },
        { type: 'steps', title: 'Account firsts', note: 'Nobody has this reward yet. In progress first, then the best reward with the shortest chain.', items: firsts.slice(0, 16).map(step) },
        { type: 'steps', title: 'Also in progress', items: going.slice(0, 8).map(step) },
        { type: 'recipes', title: 'What to bring', items: turn.map((q) => { const parts = q.needs.map((n) => ({ id: n.id, qty: n.qty, have: held(x, n.id.slice(5)) })); return { id: [...q.gives].sort((a, b) => GOOD(b.id) - GOOD(a.id))[0].id, state: parts.every((p) => p.have >= p.qty) ? 'ready' : 'open', note: `${q.n}, ${q.npcName} at ${q.place}`, parts }; }) },
        { type: 'places', title: 'Where the NPCs stand', items: spots.map((q) => ({ map: q.map, id: q.npc, state: q.going.length ? 'ready' : 'next', note: q.n })) },
        { type: 'chars', title: 'Worth repeating, per character', note: 'Special Talent Books and inventory bags this character has not taken.', items: rep.map(({ c, l }) => ({ i: c.i, name: c.name, text: `${l.length} left. Nearest: ${l.slice(0, 3).map(({ q, a }) => `${q.n} (${q.npcName}, ${q.place}${a ? `, ${a} first` : ''})`).join('; ')}.`, state: l[0].a === 0 ? 'next' : 'open' })) },
        { type: 'tiles', title: 'Quest-only drops', note: 'They drop only while the quest is open on that character. Stack 10M before the last character hands it in.', size: 'm', items: miss.map((m) => ({ id: 'item:' + m.raw, top: m.reg ? '' : `${m.left} left`, bottom: x.fmt(m.own), state: m.reg ? 'done' : m.on.length ? 'ready' : m.left > 0 ? 'next' : 'locked', note: m.reg ? 'Greenstacked' : m.left > 0 ? `${m.q.n}, ${m.q.npcName} at ${m.q.place}. ${m.left} characters can still farm it${m.on.length ? `, open on ${m.on.map(who).join(', ')}` : ''}` : 'Every character finished the quest' })) },
      ] };
    },
    sources: ['https://gameslikefinder.com/article/idleon-best-quests/'],
  },

  {
    id: 'guild', name: 'Guild goals', world: 9, icon: 'EquipmentNametag5', tagline: 'Daily and weekly guild points', books: ['weekly-battle'],
    how: [
      { title: 'Points', text: 'A daily goal gives 10 GP, a weekly one 30 GP. Your first login of the day adds 10, up to 30 with two bribes.', icon: 'Timecandy1' },
      { title: 'Weekly goals', text: 'Bosses (mini bosses count), AFK claims of 5 hours or more, crystal mobs, cards and party dungeons. The AFK goal adds up over all characters.', icon: 'Crystal1' },
      { title: 'Bonuses', text: 'The leader spends GP on the bonus tree. Set your Wanted bonus so they see what you need. Everyone gets every bonus.', icon: 'EquipmentNametag5' },
      { title: 'Giftboxes', text: 'At the weekly reset each member gets at least two Guild Giftboxes, more with the Guild Gifts bonus. The Ultra Unboxer trophy comes from them.', icon: 'Trophy9' },
    ],
    summary(x) {
      const t = x.list(x.s.Guild).slice(1).map((r) => [GTASK[x.num(r?.[0])], x.num(r?.[2])]).filter((r) => r[0] && !/Filler/.test(r[0][0]));
      return t.length ? { headline: `${t.filter(([d, p]) => p >= d[1]).length} of ${t.length} goals met`, sub: 'Daily and weekly goals in this save', cur: t.filter(([d, p]) => p >= d[1]).length, goal: t.length } : locked('No guild goals in this save');
    },
    build(x) {
      const g = x.list(x.s.Guild);
      if (g.length < 2) return none('No guild goals in this save. In game, open the guild page from the Codex.');
      const ICON = { 'Defeat Monsters': 'CardsA0', 'Defeat any Boss': 'Key1', 'Claim 5+ Hour AFK gain': 'Timecandy1', 'Claim Guild Points': 'EquipmentNametag5', 'Choppin Minigame Score': 'ClassIcons44', 'Fishing Minigame Score': 'ClassIcons45', 'Catching Minigame Score': 'ClassIcons47', 'Mining Minigame Score': 'ClassIcons42', 'Pick up Item Drops': 'InvBag21', 'Play W1 Colosseum': 'TixCol', 'Play W2 Colosseum': 'TixCol', 'Defeat a World Boss': 'Key2', 'Sign Post Office Order': 'DeliveryBox', 'Play Party Dungeon': 'LootDice', 'Play Party Dungeons': 'LootDice', 'Collect Cards': 'CardPack1', 'Defeat Crystal Mobs': 'Crystal1', 'Defeat a Chaotic Boss': 'Key3' };
      const dly = (w) => x.resetPassed ? 'a new daily task, open the Tasks window' : String(DAILY[w].split('|')[x.num(x.s.TaskZZ5?.[w])] || '').split('~')[0];
      const HOW = { 'W1 Daily Task': `Today: ${dly(0)}`, 'W2 Daily Task': `Today: ${dly(1)}`, 'Play W1 Colosseum': 'Dewdrop Colosseum, top right of Froggy Fields. Costs a ticket', 'Play W2 Colosseum': 'Sandstone Colosseum in World 2. Costs a ticket', 'Defeat a World Boss': 'Use a boss key on any world boss', 'Defeat any Boss': 'Mini bosses count too', 'Play Party Dungeon': 'Any dungeon run', 'Play Party Dungeons': 'Any dungeon runs', 'Sign Post Office Order': 'Post Office in World 2', 'Defeat Crystal Mobs': 'Crystal mobs spawn from kills on any map', 'Collect Cards': 'Any card drop counts', 'Claim 5+ Hour AFK gain': 'Every character that claims 5 hours or more adds one' };
      const task = (r) => { const d = GTASK[x.num(r?.[0], -1)]; if (!d || /Filler/.test(d[0])) return null; const cur = x.num(r?.[2]), ok = cur >= d[1], claimed = x.num(r?.[1]) > 0; return { label: d[0], icon: ICON[d[0]] || 'CardsA0', cur: Math.min(cur, d[1]), goal: d[1], state: ok ? claimed ? 'done' : 'ready' : 'next', note: `${d[2]} GP${ok && !claimed ? ', claim it on the guild page' : ''}.${!ok && HOW[d[0]] ? ' ' + dot(HOW[d[0]]) : ''}` }; };
      const daily = g.slice(1, 6).map(task).filter(Boolean), weekly = g.slice(6).map(task).filter(Boolean), lv = x.list(g[0]).map((v) => x.num(v));
      const gb = GUILD.map((b, i) => ({ n: b[0], lv: lv[i] || 0, max: b[4], d: b[1].replace('{', String(+((b[2] * (lv[i] || 0)) / ((lv[i] || 0) + b[3])).toFixed(1))).replace('}', 'X').replace(']', 'a set number of') }));
      return { blocks: [
        { type: 'stats', items: [{ label: 'Daily goals', value: `${daily.filter((t) => t.cur >= t.goal).length}/${daily.length}` }, { label: 'Weekly goals', value: `${weekly.filter((t) => t.cur >= t.goal).length}/${weekly.length}` }, { label: 'Bonuses at max', value: `${gb.filter((b) => b.lv >= b.max).length}/${gb.length}` }] },
        { type: 'bars', title: 'Weekly goals', note: 'As of this save.', items: weekly },
        { type: 'bars', title: 'Daily goals', note: x.resetPassed ? 'The day has reset since this save. The list in game is new.' : '', items: daily },
        { type: 'bars', title: 'Guild bonuses', note: 'Bought by the leader. Ask for the ones you use most.', items: [...gb].sort((a, b) => pct(a.lv, a.max) - pct(b.lv, b.max)).map((b) => ({ label: b.n, icon: 'EquipmentNametag5', cur: b.lv, goal: b.max, state: b.lv >= b.max ? 'done' : 'open', note: b.d })) },
      ] };
    },
    sources: ['https://idleon.wiki/wiki/Guild'],
  },
];
