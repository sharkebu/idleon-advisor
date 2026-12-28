// World 5 boards: sailing, divinity, gaming, palette and the caverns. Everything about the player is read from the save.

// ---- game tables
const ISL = [["Safari Island",25,10,0,4],["Beachy Coast",100,200,4,3],["Isolated Woods",250,800,7,2],["Rocky Peaks",1000,6000,9,3],["Stormy North",3000,30000,12,3],["Snowy South",10000,120000,15,2],["Toxic Bay Inc",25000,400000,17,2],["Candied Island",100000,2000000,19,2],["Fungi Meadows",300000,8000000,21,1],["Cloudy Quay",1000000,30000000,22,2],["Dungeon Cove",2000000,60000000,24,1],["Crystal Enclave",5000000,120000000,25,1],["Petulent Garage",15000000,400000000,26,1],["Isle of Note",40000000,1200000000,27,2],["The Edge",100000000,2000000000,29,4],["World's End",5000000000,2000000000,33,4],["The Maw",200000000000,2000000000,37,4]];
const ART_ODDS = [5,10,25,100,12,40,150,25,200,30,80,250,40,125,300,100,400,150,500,200,600,700,300,800,900,1000,1100,1200,1300,1400,4000,12000,50000,3000000,25000000,5000000,100000000,200000000,400000000,700000000,1500000000];
const BLESS = [[10,1.75],[10,1.15],[10000,2.25],[50000000,1.3],[1000000,2.6],[5,1.12],[1000000000,1.35],[10,1.15],[1000000000,3],[20,1.18]];
const BITS = [[1,9],[3,10],[2,12],[5,16],[1,22],[3,44],[2,11],[5,13],[5,14],[3,17],[2,23],[4,38],[4,19],[2,20],[4,25],[4,31],[4,41],[5,47],[2,27],[4,29],[5,33],[2,36],[4,45],[2,50],[5,51],[2,53],[6,55],[6,58],[6,65],[5,71],[3,52],[9,54],[8,57],[2,59],[3,67],[4,73],[6,58],[7,61],[6,64],[2,69],[5,70],[7,76],[3,60],[6,63],[1,68],[3,72],[6,74],[8,78],[1,70],[3,73],[5,76],[6,79],[8,83],[4,87],[2,72],[6,77],[1,84],[8,86],[5,90],[4,93],[9,75],[1,86],[1,92],[3,96],[7,98],[1,100],[1,80],[2,89],[4,100],[5,108],[2,150],[2,150]];
const PAL = [["Olive Green","Nothing yet...",5000,1.35,2100000],["Mossy Green","+N% all Cell DMG in Jelly Operator",2000,1.35,650000],["Lime Green","Nx New Collectible Chance from Jars in Cavern 11",700,1.25,110000],["Neon Tree","+N% Palette Luck",600,1.3,60000],["Bold Teal","+N% Extra Dust for Windwalkers",2000,1.35,600000],["Bright Cyan","Nx Artifact Find chance",5000,1.3,1000000],["Sky Blue","Nothing yet...",5000,1.35,2500000],["DJ Musto","Nx extra Bits gained from all Sprouts",5000,1.2,1100000],["Chartreuse","Nx Sprout Growth speed",700,1.18,100000],["Zesty Green","+N% higher chance for a Free Log Game",250,1.3,3500],["Pair Green","+N% All Skill Efficiency",50,1.25,200],["Minty Blue","Nx Sprout Growth speed",30,1.15,500],["Babby Blue","+N% Critters when collecting from Trapping Drone",120,1.35,6000],["Ocean Blue","Nx Total Spelunking POW",600,1.32,150000],["Bleu Royale","Nothing yet...",5000,1.35,800000],["Golden Yellow","+N% Gold Ball gain from Arcade",900,1.35,400000],["Lemon Yellow","Gold Sprinkler has +N% chance to not use up charge",500,1.3,35000],["Pastel Yellow","+N% chance for Double Snail Mail",40,1.23,1],["Offwhite","Nx extra Bits gained from all Sprouts",30,1.15,1],["Light Cyan","+N% chance for monsters to drop double Statues",40,1.25,1],["Periwinkle","Nx Sigil EXP gain",200,1.35,20000],["Lavendar","Nothing yet...",2000,1.35,500000],["Toasty Orange","+N% extra Bones for Deathbringers",900,1.35,300000],["Honey Yellow","+N% higher Exalted Stamp bonus",500,1.3,80000],["Creamy Orange","+N% chance for monsters to drop double Gold Food",175,1.3,15000],["Peachy Pink","Nx higher Construction Build Rate",80,1.35,850],["Lilac Purple","Nx Mob Damage in Breeding fights",100,1.35,1500],["Heather Purple","+N% Laboratory EXP gain",140,1.35,10000],["Violet","+N% higher Prisma Bubble bonus",2000,1.3,420069],["Fuchsia","+N% extra Tachyons for Arcane Cultists",5000,1.35,1000000],["Burnt Sienna","+N Max Charm LV in Sneaking",5000,1.35,1500000],["Red Orange","+N% chance for a Mega Nut from Squirrel worth 50x",2000,1.3,750000],["Orange Red","+N% Bonus Ballot multiplier",900,1.3,400000],["Balmy Red","+N% chance to get an extra Ribbon each day",5000,1.3,1200000],["Maroon Four","Nx total Damage for all players",900,1.3,300000],["Hot Pink","N% cheaper Atom costs at the Atom Collider",5000,1.3,900000],["Magenta","Nx extra King Tokens per hour",5000,1.35,3500000]];
const IMPORTS = [["Little Sprinkler","Instantly grows sprouts when activated. Recharges over time.",2,5],["Dirty Shovel","Digs up gold nuggets when activated. Only the biggest nugget found affects bits multi",3,6],["Autumn Squirrel","Gives all acorns it has found since your last visit. Acorns are spent in the Acorn Shop",5,8],["Elegant Seashell","Boosts bits from plants based on Shell Rank. Increase Shell Rank when enough plants evolve.",1,12],["Kitsune Roxie","Plants grow 4x faster but all give 3x less bits Tap rock to turn this effect ON or OFF",15,14],["Bog Log","Lets you play the Log Minigame, which awards Instant Progress if you find stars!",80,17],["POiNG Controller","Lets you play POiNG, and adds a new bits Multi based on your Highscore",375,21],["Immortal Snail","Every day, the snail will collect mail. Spend the mail to upgrade the snail.",611,27],["King Rat of Olde","Boosts bits for every Crown found, and generates King Tokens to spend on upgrades",1,50]];
const MUT = ["Gives 3x more bits when picked, but gives no gaming exp. Usually, gaming exp is based on bits gained","Gives 4x bits per evolution instead of the normal 3x bits per evolution that other plants get","Gives growth cycles to surrounding plants within 230 pixels. The more evolutions the cactus has, the more cycles it gives!","Gives 2x more bits when picked, and 5x more gaming exp too.","Instantly grows plants, the amount based on Voraci's Evolution. These plants can be Sprouts, Fungi, Bonsai, Cactus, or Blossoms.","Gives 7x more bits when picked, and 3x more gaming exp too.","Gives up to 100x more bits when picked, but the exact multiplier is random. It could be as low as just 1x bits.","Moves everything in garden ahead in time when picked. This includes import item cooldowns and growing all plants.","Has a chance of recovering one of King Rat's 100 missing crowns. You can't get duplicate crowns, just so you know..."];
const SCH = [[0,6,1],[0,8,1],[0,60,1],[0,130,1],[1,850,1],[2,3000,0],[2,12500,0],[3,75000,0],[4,1,0],[5,1,0],[6,1,0],[7,1,0],[0,100,1],[0,28000,1],[1,350,1],[0,180,1],[1,250,1],[2,3250,1],[0,10000,0],[3,10,0],[13,10,0],[6,10,0],[18,10,0],[2,10,0],[1,600,1],[0,10,0],[1,25,0],[10,10,0],[12,10,0],[14,10,0],[16,10,0],[18,10,0],[10,10,0],[11,10,0],[13,10,0],[15,10,0],[17,10,0],[4,10,0],[6,10,0],[3,10,0],[5,10,0],[13,10,0],[3,10,0],[4,10,0],[14,10,0],[12,10,0],[6,10,0],[15,10,0],[16,10,0],[3,10,0],[15,10,0],[0,10,0],[0,10,0],[13,10,0],[15,10,0],[11,10,0],[2,10,0],[1,10,0],[0,12,1],[0,30,1],[6,10,0],[12,600,0],[20,10,1],[21,10,0],[22,10,0],[24,10,0],[25,10,0],[27,10,0],[29,10,0],[21,200,1],[24,10,0],[20,25,1],[25,10,0],[27,10,0],[22,10,0],[28,10,0],[23,10,0],[26,10,0],[25,10,0],[20,400,1],[20,100,1],[23,10,0],[27,10,0],[28,10,0],[29,10,0],[21,10,0],[25,10,0],[24,10,0],[29,1000000000,1],[22,10,0],[24,10,0],[20,10,0],[21,10,0],[27,10,0],[31,500,1],[32,7500,1],[34,25000,1],[30,150,1],[31,2500,1],[33,1000000000,1],[34,10,0],[35,10,0],[36,10,0],[36,10,0],[37,10,0],[37,10,0]];
const SCH_ORDER = [0,1,58,59,2,12,3,52,15,16,14,26,24,4,57,42,17,56,49,32,27,13,5,18,55,45,43,39,33,37,41,6,28,19,60,25,23,29,53,50,34,40,7,20,46,38,47,48,54,44,61,35,8,21,30,9,62,71,80,69,79,63,85,74,81,36,89,64,90,76,70,87,91,65,78,72,86,66,92,22,73,82,67,10,75,77,83,93,11,68,88,84,97,94,98,95,96,99,100,101,102,103,104,105,51,31];
const HOUR_REWARD = ["Swords deal {~} damage","+2 additional Sword","You can Re-Throw 5 swords per story","+1 additional Sword","You get 1 Retelling per story","+1 additional Sword","+10 Re-Throws per story","+1 additional Sword","Start with $ coins","Start with 2 Mental Health","You can Dismiss 1 case per story","Start with 1.5x more coins","+1 Mental Health and Dismissal","Start with 10 popularity","Start with 3x more coins","+2 Mental Health and Dismissals","Start with # Attempts","Get +2 Attempts per Board Clear","1st attempt each Board reveals row","Start with 4 Insta Matches per story","+4 additional Starting Attempts","4th attempt each Board reveals square","Get +1 Attempts per Board Clear","+5 additional Insta Matches"];
const MON = [["Mining Efficiency",2],["Bucket Fill Rate",4],["Cooking Speed",10],["EXP Gain for Villagers",1],["Gaming Bits Gain",8],["Chance for Bravery Opals",2],["DMG for all Characters",1],["Bell Ring & Ping Rate",1],["All Monument AFK Gain",50],["Bravery Bonuses Multi",250],["Catching Efficiency",2],["Harp Note Gain",4],["Artifact Find Chance",500],["EXP Gain for Villagers",1],["All Summoning Essence Gain",5],["Chance for Justice Opals",2],["Class EXP Gain",1],["more daily Lamp Wishes",300],["All Monument AFK Gain",50],["Justice Bonuses Multi",250],["Choppin Efficiency",2],["Jar Rupie Value",3],["Jade Coin Gain",2],["EXP Gain for Villagers",1],["Farming Crop Evo Chance",4],["Chance for Wisdom Opals",2],["Player Drop Rate",100],["Gambit Points",35],["All Monument AFK Gain",50],["Wisdom Bonuses Multi",250]];
const AMPS = [["Bigger Bite","Hounds now have a base attack value of {"],["Elusive Instinct","Hounds now require { Accuracy for 100% hit chance"],["Canine Recovery","All hounds now heal {% HP every 3s"],["Bigger Bow Wow","Hounds have a 10% chance to spawn BIG with {x HP and DMG"],["Doggo Emp Effect","Somehow the hounds now make your attacks cost {x more MP"],["Cursed Howl","Hounds have a 5% chance to be cursed, causing {x more Fear"],["Den Despair","Start with your fear meter filled to {%"],["Fast And Deadly","Hounds cause fear { seconds faster than normal"]];
const MEAS = [["Villager Exp Gain",3,"Tome Score"],["Bravery Sword Max Dmg",10,"All Skill Lv"],["Bell Ring and Ping Rate",4,"Deathnote Pts"],["Harp Note Gain",12,"Slab Items"],["Daily Lamp Wishes",14,"Crops Found"],["Bucket Fill Rate",5,"Highest Dmg"],["Harp String Exp",16,"Account Lv"],["Villager Exp Gain",6,"Slab Items"],["Harp Note Gain",17,"Tome Score"],["Multikill Per Tier",7,"Gloomie Kills"],["Rupie Value",20,"Studies Done"],["Monument Afk Rate",21,"All Skill Lv"],["Jar Produce Spd",23,"Account Lv"],["Gambit Points",24,"Deathnote Pts"],["Rupie Value",26,"Highest Dmg"],["Drop Rate",29,"Golem Kills"],["Fountain Coins Value",30,"Slab Items"]];
const STUDY = [["The Well","You only lose 25% sediment when bar expanding instead of 50% Also, +{% Bucket Fill Rate per Bar Expansion",10],["Motherlode","Every layer destroyed lowers the resources needed to destroy other skilling caverns by {%",2],["The Den","Defeating the Golden Hound gives a }x score multi and spawns another Golden Hound!",5],["Bravery","Minimum DMG is at least {% of Max, and you now skip trivial fights!",3],["The Bell","Every 20th Bell Ring gives a random bonus +{ LVs. Biiig Ring baby!",20],["The Harp","All strings give 2x EXP, and have a 1% chance of getting a massive {x EXP multi",100],["The Lamp","Get { more lamp wishes every day. No, you can't wish to change this!",1],["The Hive","Every hive harvested lowers the resources needed to destroy other skilling caverns by {%",5],["Grotto","Each Gloomie kill counts for }x more toward challenging the Monarch",1],["Justice","Justice Reward Multi goes up 100% every day for +14 more days! Also, }x chance for opal reward!",50],["The Jars","Double click to choose a collectible to be most likely enchanted! Also, }x Enchantment Chance!",25],["Evertree","Every trunk whittled lowers the resources needed to destroy other skilling caverns by {%",5],["Wisdom","If you end a round with no instamatches, you get one! Also, start with { more attempts!",1],["Gambit","+{% Total Gambit Points. Also, 50% chance to not use up your daily Gambit attempt when starting a Gambit!",5],["Temple","There is an extra +{% chance to get double torches when picking them up!",30],["Fountain","You can Marbleize upgrades more than once! Also, }x higher Marble production!",5],["Trench","Every depth cast lowers the resources needed to destroy other skilling caverns by {%",3],["The Cove","The first { upgrades each day in The Cove are 15% cheaper",1]];
const JAR_FX = ["Contains a random basic rupie","Has a {% chance to contain an Opal","Has a {% chance to contain a new collectible","Contains a random decent rupie","Has a {% chance to enchant a collectible doubling its bonus","Contains a white rupee","Contains a random elegant rupie","Doubles the amount of rupies from the next jar opened","Contains a dark rupie","Contains the one and only master rupie"];
const COLL = [["Abnormal Rupie",20,"Rupies found are worth +{% more.. Current Rupie Value:$"],["Sapphire Droplet",10,"Jar production rate is +{% faster."],["Effervescent Diamond",20,"}x higher chance to find Opals in Tall Jars."],["Tortole Rock",25,"All rupies found are worth a whopping }x more!"],["Natural Pearl",15,"All villagers gain +{% more EXP."],["Amethyst Heartstone",10,"All skilling caverns require {% less Resources to get opals!"],["Amber Square",25,"Rupies found are worth +{% more."],["Verdant Thorns",25,"}x higher chance to find new Collectibles."],["Violent Violets",20,"All buckets get }x Bucket Fill Rate!"],["Blue Faberge Egg",15,"}x higher chance to enchant a Collectible"],["Shadow Prism",20,"All villagers gain +{% more EXP."],["Big Beef Rock",25,"}x faster Bell Ring Rate!"],["Emerald Ore",30,"All villagers gain +{% more EXP."],["Dawn Prism",30,"Rupies found are worth +{% more."],["Swampstone",25,"}x higher chance to find Opals in Tall Jars."],["Frost Spirestone",12,"Jar production rate is +{% faster."],["Rosemerald",10,"}x Faster study rate for villager Bolaia"],["Blood Glass",40,"All rupies found are worth a whopping }x more!"],["Sunrise Diamond",25,"}x higher chance to enchant a Collectible"],["Minceraft Gem",20,"+{% Monument AFK Gain rate."],["Crimson Spade",20,"The harp produces }x more Notes!"],["Stained Glassdrop",35,"Rupies found are worth +{% more."],["Tabula Rasastone",32,"All villagers gain +{% more EXP."],["Deep Blue Square",1,"+{% Gambit PTS"],["Earthbound Geode",15,"Jar production rate is +{% faster."],["Inferno Droplet",40,"}x higher chance to find new Collectibles."],["Octogonal Gem",30,"}x higher chance to enchant a Collectible"],["Solarfang",32,"}x higher chance to find Opals in Tall Jars."],["Mystic Ore",50,"All rupies found are worth a whopping }x more!"],["Arcane Prism",38,"All villagers gain +{% more EXP."],["Murky Fabrege Egg",1,"+{% Gambit PTS"],["Corpore Rock",1,"Boosts a future cavern... futuuure..!"],["Twilight Prism",1,"Boosts a future cavern... futuuure..!"],["Tewball Orbstone",40,"Rupies found are worth +{% more."],["Mad Muscle Rock",40,"}x higher chance to enchant a Collectible"],["Sunroot Splinters",40,"All villagers gain +{% more EXP."],["Twisted Rupie",75,"}x faster Bell Ring Rate!"],["Overloaded Relic",1,"Boosts a future cavern... futuuure..!"],["Sunburst Pearl",1,"Boosts a future cavern... futuuure..!"],["Bloodfang Spires",1,"Boosts a future cavern... futuuure..!"]];
const SED_MULT = [0,50,500,9000,125000,1500000,20000000,100000000,500000000,2000000000];
const MAJIK = [[["Monumental Vibes","All of your Monument Bonuses are }x higher! 9 out of 10 monument enjoyers recommend this bonus!",3],["String is Strung","Adds { more string to your harp, cluck it with pride! Err, pluck it. I'm not a chicken that was just a typo!!",4],["Wishy Washy","+{% chance to get an additional Wish every day at the Lamp!",2],["Rupies Everywhere","Increases the chance for jars to have multiple rupies by +{%",4],["Profoun-tain","Each level gives +1 Max Coin Stack size, 1.25x all coins value, and 1.10x Marble rate for The Fountain cave!",4]],[["Opal Enthusiasm","Every 10th opal invested in a villager boosts their own exp gain by +{%",4],["Contented Creator","+{% villager exp gain per schematic created.. Total Bonus: + %",3],["Cosmo, Enhance!","You can now enhance conjuror bonuses! Also, uh, +{% villager exp gain, why not?",2],["Lengthmeister","All measurement bonuses are }x higher! Inchredible! Meterrific! Footastic! Yards!!!!",3],["Study All Nighter","+{% Study Rate for Bolaia!",4],["Equal Spread","+{% villager exp per 5 opals invested in the villager with the LEAST opals!. Total Bonus: +$%",3]],[["Pocket Divinity","Get the link bonuses from this god:. Y. Z",1],["Beeg Beeg Forge","Increase the forge capacity by {x",4],["Resource Bursting","Increase the max Multi-Ore by {% but not just for ore... for ALL resources! Multi-fish, Multi-everything!",2],["Voter Integrity","Get +{% Ballot Box bonus multiplier! This way you can be even MORE emotionally invested in the vote outcome!",4],["Weapon Relevancy","The effect Weapon Power has on DMG is {% higher.",3],["Equinox Maxim","Increases the Equinox Bar Fill Rate by a multiplicative +{%",4]]];
const BELL_BON = [["Bucket Fill Rate",10],["All Villager Exp",0.5],["Harp Note Gains",10],["Daily Lamp Wishes",0.3],["Extra Rupie Chance",0.5],["Double Torch Chance",2],["Coins From Fountain",0.2]];
const BELL_COST = [15000000000,100,1000000,300,150,1500];
const WISH = [["More Wishes","Your wish is my command... wait stop no you can't just wish for more wishes!!",1,3],["Another Try","That sounds like a fair request, what exactly would you like another try at?.",6,0],["1000000 Opals","A million opals??!? M'lord please, lets be reasonable here! I can give to you but one opal...",2,2],["Bring Them Back","I'm sorry, I can't do this... it wouldn't be right.. But I can grant 12 hours of respect, to whom should it go?.",2,0],["World 4 Stuff","Uhh, sure, how about these bonuses:. +{% Cooking Speed. +}% Shiny Mob LV Up & Breedability Rate. +~% Lab EXP gain",1,0.2],["A Moderate Discount","A... discount? Just a discount? Thats uh, yea, that is certainly doable m'lord.. I can grant an additional 15% discount on the next Engineer Schematic creation!",2,0.5],["World 5 Things","Wow very specific! How about:. +{% Sailing Loot Value. +}% Bits gain. +~% Divinity Pts gain",1,0.2],["Infinite Resources","Infinite is more of a concept... instead, I'll grant a #x bonus to Well and Harp resource gain! Oh, and $x for Jar Rupie gain and Fountain Currency value!",1,0.05],["World 6 Majigers","Yes yes majigers, how about things like:. +{% Next Crop chance. +}% Stealth for Ninja twins. +~% All Essence gain",1,0.2],["Knowledge of Future","If I told you what the future was, it wouldn't really be the future anymore would it m'lord? No, you'll have to wait for the future to be the now.",999,999],["World 7 Watsinames","Hmm... I suspect you're wanting things like +{% total Spelunking Amber, and maybe a little bit for the future skills...? Granted!",3,0.5],["World 8 Stuff","Oh please, World 8? Is this 'World 8' in the room with us right now? M'lord, you waste both our time!",999,999]];
const FOUNT = [[["Yellow Water",100000,1.1,2,6],["Currency Booster I",1500,1.2,2,4],["Penny Lane",1,1.06,0,9],["Nickel and Diming",1,1.12,1,12],["Dubloon Desires",1,1.13,2,8],["Stackin' Silver",10,1.1,0,3],["Stackin' Gold",15,1.1,1,19],["Stackin' Dollars",25,1.1,2,6],["Money Back Guarantee",25,1.15,1,5],["Fountain Filling",1,1.1,0,-1],["Extra Space",5,20,0,2],["Taller Stacks",25,4,1,3],["Water Bender",10,1.3,0,2],["Monumental Boost",250,2.5,2,18],["Cosmological Boost",5,1.15,0,9],["Golden Bucket Boost",25,1.1,1,16],["Class EXP Boost",50,1.12,0,14],["Treasure Boost",100,1.2,1,15],["Orion Boost",150,1.12,2,17],["Mythril Transience",800,1.2,2,4]],[["Green Water",1000000,1.1,5,1],["Currency Booster II",10000,1.2,5,4],["Dolla Dolla Bills",1,1.13,3,10],["Credit Swisse",1,1.14,4,12],["In Gov We Trust",1,1.15,5,9],["Stackin' Creds",50,1.1,3,3],["Stackin' T-Bills",100,1.1,4,4],["Stackin' Monayy",250,1.1,5,0],["Royal Stacks",100,1.15,3,5],["Regal Riches",250,1.25,4,8],["Marble Filling",50000,1.1,2,-1],["Greatest Desire",500,1.15,4,9],["Turn and Push",250,1.15,3,2],["Judicial Boost",5000,2.5,5,18],["Skim Reading",25,1.2,3,10],["Fine Tuning",250,1.15,4,16],["Swingy O' Sword",100,1.13,3,14],["Summoneer",500,1.15,4,15],["Better Poppy",1500,1.1,5,17],["Sharp Surrogate",10000,1.2,5,6]],[["Red Water",1000000000,1.5,8,6],["Currency Booster III",10000000,1.7,6,5],["Moolahleluja",5000,1.4,6,12],["Shillin Grillin",20000,1.6,7,8],["Rob Greane",100000,1.8,8,1],["Stackin' Shillin",50000,1.3,6,3],["Stackin' Gbacks",200000,1.5,7,4],["Stackin' Funds",1000000,1.7,8,19],["Luck fo' REAL",10000,1.5,6,2],["Skilluck",350000,1.9,8,11],["Lucky Ducky",100000,1.7,8,11],["Ducktactular",10000,1.5,7,8],["Rubber Ducky",10000000,10,5,-1],["Wisdom Boost",10000,50,7,18],["Minaus Costs",15000,8.5,6,12],["Enchanterest",25000,4,7,17],["Pen N Paper",50000,20,6,14],["Cook Maxxing",100000,6.2,8,16],["Bubba Forever",250000,5.4,7,15],["Rupie Monie",1000000,2.5,7,1]]];
const COVE_COST = [7.5,1.35,2.5,1.55,1.6,5,2,1.5,1.75,1.45,1.85,1.25,1.7,2,3,1.75,1.45,1.35,3,1.5,1.12,1.4,1.95,5];
const MEDALS = ["mushG","frogG","beanG","slimeG","snakeG","carrotO","goblinG","plank","frogBIG","branch","acorn","mushW","poopSmall","ratB","poopD","Crystal0","jarSand","mimicA","crabcake","coconut","sandcastle","pincermin","potato","steak","moonman","sandgiant","snailZ","Crystal1","sheep","flake","stache","bloque","mamoth","snowball","penguin","thermostat","glass","snakeB","speaker","eye","ram","skele2","skele","rockS","Crystal2","mushP","w4a2","w4a3","demonP","w4b2","w4b1","w4b3","w4b4","w4b5","w4c1","w4c2","w4c3","w4c4","Crystal3","w5a1","w5a2","w5a3","w5a4","w5a5","w5b1","w5b2","w5b3","w5b4","w5b5","w5b6","w5c1","w5c2","caveA","caveB","caveC","Crystal4","w6a1","w6a2","w6a3","w6a4","w6a5","w6b1","w6b2","w6b3","w6b4","w6c1","w6c2","w6d1","w6d2","w6d3","Crystal5","reindeer","mushR","shovelR","slimeB","babayaga","poopBig","babaHour","babaMummy","mini3a","mini4a","mini5a","mini6a","ghost","slimeR","sheepB","snakeY","crabcakeB","shovelY","Meteor","frogGR","rocky","snakeZ","iceknight","ChestA1","ChestB1","ChestC1","ChestA2","ChestB2","ChestC2","ChestA3","ChestB3","ChestC3","ChestA4","ChestB4","ChestC4","ChestA5","ChestB5","ChestC5","ChestA6","ChestB6","ChestC6"];
const HOUR_AT = [1, 80, 300, 750, 2e3, 5e3, 1e4, 24e3];
const GAMBIT = ['Summoning doublers', 'An opal per tenfold points', 'Flurbos per party member', 'Cavern resources', 'Upgrade stone success', 'Essence gain', '2x ribbon combine chance', 'Monster coins', 'Clicker gains', '+1 trim slot, +100 wizard tower LV', '2x extra snail mail', 'Ninja stealth', '2x extra bones', '2x daily particle bubbles', 'Spelunking EXP', 'Research AFK gains'];

// ---- shared
const LET = [...'_abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ肥肢肖肋肉職耐者箱管算箔策答筒筍白発癒痛']; // the game's index alphabet
const hole = (x, a, b) => x.num(x.s.Holes?.[a]?.[b]);
const cave = (x, i) => hole(x, 1, 0) > i; // cavern i opens at explorer level i + 1
const jade = (x, i) => String(x.s.Ninja?.[102]?.[9] ?? '').includes(LET[i]);
export const bit = (x, i) => String(x.s.Gaming?.[12] ?? '').includes(LET[i]);
const grid = (x, i) => x.num(x.s.Research?.[0]?.[i]);
const many = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const ratio = (v) => (v >= 10 ? Math.round(v) : v.toFixed(1)) + 'x';
const hrs = (sec) => (sec < 3600 ? `${Math.max(0, Math.round(sec / 60))} min` : sec < 172800 ? `${(sec / 3600).toFixed(1)} h` : `${(sec / 86400).toFixed(1)} days`);
const big = (n) => (n >= 1e9 ? `${(n / 1e9).toFixed(1)}B` : n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `${(n / 1e3).toFixed(1)}K` : `${Math.round(n)}`);
const pc = (v) => (v > 0 && v < 0.01 ? `1 in ${big(100 / v)}` : `${v >= 10 ? Math.round(v) : v >= 1 ? v.toFixed(1) : Math.max(0, v).toFixed(2)}%`);
const best = (x, k, not) => x.chars.filter((c) => !not?.has(c.i)).reduce((a, c) => (!a || c.lv(k) > a.lv(k) ? c : a), null);
const held = (x, i) => Math.max(0, hole(x, 9, i));
const coins = (x) => x.num(x.s.MoneyBANK) + x.chars.reduce((t, c) => t + x.num(x.s[`Money_${c.i}`]), 0);
const locked = (title, text) => ({ blocks: [{ type: 'steps', title: 'How to open it', items: [{ title, text, state: 'locked' }] }] });

// ---- sailing
const TIER = ['None', 'Base', 'Ancient', 'Eldritch', 'Sovereign', 'Omnipotent', 'Transcendent', 'Verisimilitude'];
const TIER_HOW = ['', 'Find it on its island', 'Open from the start', 'Reach Rift level 30 (World 4)', 'Buy Sovereign Artifacts in the Jade Emporium (W6 Sneaking)', 'Beat Scoundrel Pommsie in Spelunking (W7)', 'Buy Transcendent Artifacts on the Research grid (W7)', 'Unlock Verisimilitude artifacts in the Menagerie (W7)'];
const tierOpen = (x, g) => (g <= 2 ? true : g === 3 ? x.num(x.s.Rift?.[0]) > 29 : g === 4 ? jade(x, 35) : g === 5 ? x.list(x.s.Spelunk?.[0]).some((v) => x.num(v) > 0) : g === 6 ? grid(x, 109) > 0 : g === 7 ? x.num(x.s.Menagerie?.[2]?.[0]) > 0 : false);
// "1 in this many" before your find multiplier, from the island and the grade being searched
const artOdds = (x, i, g, a) => {
  const per = x.num(x.s.servervars?.AncientOddPerIsland, 960), div = 1 + x.num(x.s.servervars?.AncientArtiPCT) / 100;
  if (g === 1) return ART_ODDS[a];
  if (g === 2) return i < 3 ? 850 : (1e3 + (i - 3) * per) / div;
  if (g === 3) return i < 3 ? 900 + 250 * i : ((1e3 + (i - 3) * per) / div) * 4;
  if (g === 4) return i < 5 ? 9e3 + 2e3 * i : ((1e3 + 1.25 * (i - 3) * per) / div) * 180;
  if (g === 5) return i < 6 ? 12e4 + 4e4 * i : 1e4 * (1 + 0.5 * (i - 5)) * ((3e3 + 3 * (i - 5) * per) / div);
  if (g === 6) return i < 6 ? 4e7 + 6e7 * i : 1e6 * (1 + (i - 5)) * Math.max(1, 1.7 ** Math.max(0, i - 7)) * (1 + 0.5 * Math.max(0, i - 9)) * ((1e4 + 5e3 * (i - 5) * (per / 960)) / div);
  return i < 6 ? 5e14 * 3 ** i : 1e16 * (1 + 0.1 * (i - 5)) * Math.max(1, 1.4 ** Math.max(0, i - 7)) * (1 + 0.1 * Math.max(0, i - 9)) * ((1e4 + 1e3 * (i - 5) * (per / 960)) / div);
};
const isleOpen = (x, i) => x.num(x.s.Sailing?.[0]?.[i]) === -1;
const grade = (x, a) => x.num(x.s.Sailing?.[3]?.[a]);
const isleName = (i) => ISL[i]?.[0] || '';
const boats = (x) => (Array.isArray(x.s.Boats) && Array.isArray(x.s.Sailing) ? x.list(x.s.Boats).slice(0, x.num(x.s.Sailing?.[2]?.[1]) + 1).filter(Array.isArray) : []);
const caps = (x) => (Array.isArray(x.s.Captains) && Array.isArray(x.s.Sailing) ? x.list(x.s.Captains).slice(0, x.num(x.s.Sailing?.[2]?.[0]) + 1).map((c, i) => ({ c, i })).filter((q) => x.num(q.c?.[0], -1) >= 0) : []);
const CAPB = ['Boat Speed', 'Loot', 'Cloud Discovery', 'Artifact Find', 'Rare Chest'];
const capBonus = (x, c, k) => (x.num(c?.[1], -1) === k ? x.num(c[3]) * x.num(c[5]) : 0) + (x.num(c?.[2], -1) === k ? x.num(c[3]) * x.num(c[6]) : 0);
const hunts = (x) => ISL.map(([n, , , a0, cnt], i) => {
  const arts = Array.from({ length: i === 14 && !jade(x, 34) ? 1 : cnt }, (_, k) => a0 + k), t = isleOpen(x, i) ? arts.filter((a) => grade(x, a) < 7 && tierOpen(x, grade(x, a) + 1)) : [];
  return { i, n, arts, t, score: t.reduce((s, a) => s + 1 / artOdds(x, i, grade(x, a) + 1, a), 0), at: boats(x).filter((b) => x.num(b[1], -1) === i && x.num(b[2]) !== 1).length };
});
// the island where one more chest is most likely to lift an artifact, and the one most boats sail now
export const bestIsle = (x) => { const hs = hunts(x), top = hs.filter((h) => h.score > 0).sort((a, b) => b.score - a.score)[0], cur = hs.filter((h) => h.at).sort((a, b) => b.at - a.at)[0]; return top ? { name: top.n, i: top.i, targets: top.t.length, here: cur?.i === top.i, from: cur?.n || '', times: cur?.score > 0 ? top.score / cur.score : 0 } : null; };
const boatCost = (b, k, lv) => {
  const t = k === 0 ? (b < 4 ? 0 : Math.min(30, 1 + 2 * (b - 4))) : b < 2 ? b : b < 5 ? 1 + 2 * (b - 2) : Math.min(30, 2 * (b - 4));
  const c = t === 0 ? (5 + 4 * lv) * Math.pow(1.17 - (0.12 * lv) / (lv + 200), lv) : t % 2 ? (5 + 2 * lv) * Math.pow(1.15 - (0.1 * lv) / (lv + 200), lv) : (2 + lv) * Math.pow(1.12 - (0.07 * lv) / (lv + 200), lv);
  return { t, c };
};
const treasure = (t) => (t === 0 ? 'Gold bars' : `${isleName(Math.floor((t - 1) / 2))} ${t % 2 ? 'common' : 'rare'}`);

const sailing = {
  id: 'sailing', name: 'Sailing', world: 5, icon: 'ClassIcons54', tagline: 'Artifacts are permanent account bonuses', ladder: 'sailing', books: ['sailing'],
  how: [
    { title: 'Boats move in the menu', icon: 'ClassIcons54', text: 'Away time is stored. It is spent only while the Sailing menu is open, and boats park when the chest shelf is full. Empty the shelf, leave the menu open until the stored time is gone, then empty it again.' },
    { title: 'Odds depend on island and grade', icon: 'ClassIcons54', text: 'Each chest rolls every artifact on its island. Later islands and higher grades have far longer odds, and a boat\'s find chance is the same on every island. So sail the island with the best total odds.' },
    { title: 'Grades come in order', icon: 'ClassIcons54', text: 'Base, Ancient, Eldritch (Rift 30), Sovereign (Jade Emporium), Omnipotent (first Spelunking boss), Transcendent (Research grid), Verisimilitude (Menagerie). One find lifts an artifact one grade.' },
    { title: 'Captains', icon: 'ClassIcons54', text: 'Two bonuses times captain level; for artifacts take Artifact Find. Each Endercaptain (Jade Emporium unlock, then the recruit list) gives +25% loot and +25% artifact find to all boats, on top of his own bonuses.' },
    { title: 'Boats', icon: 'ClassIcons54', text: 'Speed jumps every 7 speed levels, loot every 8 loot levels. At 400 total levels, with Revival of the Undead Battalion on the Research grid, a boat gets 3x treasure, speed and artifact find.' },
    { title: 'New islands', icon: 'ClassIcons54', text: 'Send Cloud Discovery captains on a cloud trip. Each arrival adds the island distance times their bonus until the cloud clears. The Maw needs its square on the Research grid.' },
    { title: 'Raise find chance', icon: 'ClassIcons54', text: 'Justice Monument artifact bonus, Spelunk discoveries (Artifacto Discoveries superbit), the Bright Cyan palette colour, Artifact Find shinies, the arcade bonus and The Maw square on the Research grid.' },
  ],
  summary(x) {
    if (!boats(x).length) return { headline: 'Locked', sub: 'Unlocks in World 5 at Magma Rivertown', locked: true };
    const t = x.sum(ART_ODDS.map((_, i) => grade(x, i))), top = hunts(x).filter((h) => h.score > 0).sort((p, q) => q.score - p.score)[0];
    return { headline: `${t} artifact grades`, sub: top ? `Best hunt now: ${top.n}` : 'Every open grade is found', cur: t, goal: 41 * 7 };
  },
  build(x) {
    const bs = boats(x), cs = caps(x), hs = hunts(x), live = hs.filter((h) => h.score > 0).sort((a, b) => b.score - a.score), top = live[0], blocks = [], A = (a) => x.C.artifacts?.[a]?.name || 'Artifact';
    if (!bs.length) return locked('Play the World 5 town, Magma Rivertown, until Sailing opens', 'Boats, captains and islands appear here once the save has them.');
    const g = ART_ODDS.map((_, i) => grade(x, i)), chests = x.list(x.s.SailChests).length, stored = x.num(x.o[124]), lv = bs.map((b) => x.num(b[3]) + x.num(b[5])), undead = grid(x, 105) > 0;
    const cur = hs.filter((h) => h.at).sort((a, b) => b.at - a.at)[0], easiest = (h) => Math.min(...h.t.map((a) => artOdds(x, h.i, grade(x, a) + 1, a)));
    const af = cs.map((q) => ({ ...q, v: capBonus(x, q.c, 3) })).sort((a, b) => b.v - a.v), ender = cs.filter((q) => x.num(q.c[0]) === 6).length, weak = cs.filter((q) => x.num(q.c[0]) < 6).sort((a, b) => x.num(a.c[0]) - x.num(b.c[0]))[0];
    blocks.push({ type: 'stats', items: [
      { label: 'Artifact grades', value: x.sum(g), sub: `${g.filter((v) => v > 0).length} of 41 artifacts owned`, tone: 'gold' },
      { label: 'Stored sailing time', value: hrs(stored), sub: 'spent while the menu is open', tone: stored > 7200 ? 'warn' : 'good' },
      { label: 'Chests on the shelf', value: chests, sub: chests ? 'open them first' : 'shelf is empty', tone: chests ? 'warn' : 'good' },
      { label: 'Endercaptains', value: `${ender} / ${cs.length}`, sub: `+${25 * ender}% loot and find, all boats` },
      { label: 'Boat levels', value: `${Math.min(...lv)} to ${Math.max(...lv)}`, sub: undead ? 'Undead at 400' : 'Undead needs the Research grid' },
      { label: 'Gold bars', value: x.num(x.s.Sailing?.[1]?.[0]) },
    ] });
    const steps = [];
    if (top && cur && cur.i !== top.i) steps.push({ title: `Move most boats from ${cur.n} to ${top.n}`, state: 'ready', minutes: 5, text: `${cur.score > 0 ? `A chest there is about ${ratio(top.score / cur.score)} as likely to hold an artifact upgrade (${many(top.t.length, 'target')}, easiest 1 in ${x.fmt(easiest(top))} before your find bonus).` : `${cur.n} has nothing left in the grades you have open.`}${ISL[top.i][1] < ISL[cur.i][1] ? ` It is also closer, so trips there are never longer.` : ''} Leave a boat elsewhere only for treasure you need.` });
    else if (top) steps.push({ title: `${cur ? 'Stay on' : 'Send boats to'} ${top.n}`, state: 'next', text: `Best odds of everything open: ${many(top.t.length, 'artifact')} can still go up.` });
    if (chests || stored > 3600) steps.push({ title: chests ? 'Open the chests, then spend the stored time' : 'Open the Sailing menu and leave it open', state: 'ready', minutes: 4, text: `${hrs(stored)} of sailing time is stored. Put your find bonuses on first, and empty the shelf each time it fills.` });
    const nextG = [3, 4, 5, 6, 7].find((k) => !tierOpen(x, k));
    if (nextG) steps.push({ title: `Open the next artifact grade: ${TIER[nextG]}`, state: 'next', text: `${TIER_HOW[nextG]}. Artifacts already waiting for it: ${g.filter((v) => v === nextG - 1).length}.` });
    if (weak) steps.push(jade(x, 32) ? { title: `Replace captain ${String.fromCharCode(65 + weak.i)} (tier ${x.num(weak.c[0])}) with an Endercaptain`, state: 'open', text: `Check the daily recruits on the docks of Magma Rivertown. Captains below tier 6: ${cs.length - ender} of ${cs.length}.` } : { title: 'Buy The Endercaptain in the Jade Emporium', state: 'next', text: 'It adds tier 6 captains to the daily recruits (W6 Sneaking).' });
    if (!undead) steps.push({ title: 'Plan Revival of the Undead Battalion on the Research grid', state: 'open', text: `Boats with 400 levels become 3x in treasure, speed and find. Boats at 400 now: ${lv.filter((v) => v >= 400).length} of ${lv.length}.` });
    else if (lv.some((v) => v < 400)) steps.push({ title: 'Push boats to 400 levels', state: 'next', text: `${lv.filter((v) => v >= 400).length} of ${lv.length} boats are there. Start with the closest ones below.` });
    blocks.push({ type: 'steps', title: 'What to do here now', items: steps });
    if (live.length) blocks.push({ type: 'table', title: 'Where the next artifact upgrades are easiest', note: 'Odds are before your find chance, which is the same on every island. 1.00x is the best island.', cols: ['Island', 'Can still go up', { label: 'Easiest 1 in', num: true }, { label: 'Against best', num: true }, { label: 'Boats', num: true }],
      rows: live.map((h) => [{ id: 'sailingisland:SailIsland' + h.i, name: h.n }, h.t.map((a) => `${A(a)} (${TIER[grade(x, a) + 1]})`).join(', '), x.fmt(easiest(h)), `${(h.score / top.score).toFixed(h.score / top.score < 0.1 ? 3 : 2)}x`, h.at]) });
    blocks.push({ type: 'tiles', title: 'Artifacts', note: 'Badge is the grade owned out of 7. Below it is the island number.', size: 'm', items: g.map((v, a) => {
      const h = hs.find((q) => a >= ISL[q.i][3] && a < ISL[q.i][3] + ISL[q.i][4]), can = !!h && h.t.includes(a);
      const why = v >= 7 || !h ? 'Finished.' : !isleOpen(x, h.i) ? 'Its island is closed.' : can ? `Next ${TIER[v + 1]}, 1 in ${x.fmt(artOdds(x, h.i, v + 1, a))} before find chance.` : h.i === 14 && !jade(x, 34) && a > ISL[14][3] ? 'Needs Brighter Lighthouse Bulb (Jade Emporium).' : `Next ${TIER[v + 1]}: ${TIER_HOW[v + 1]}.`;
      return { id: 'artifact:Arti' + a, name: A(a), top: v ? `${v}/7` : 'none', bottom: h ? `Isle ${h.i + 1}` : '', state: v >= 7 ? 'done' : can ? (top && h.i === top.i ? 'ready' : 'next') : v ? 'open' : 'locked', note: `${TIER[v] || ''}. Island: ${h?.n || 'unknown'}. ${why}` };
    }) });
    blocks.push({ type: 'tiles', title: 'Islands and their treasure', note: 'Badge is boats there. Each island gives a common and a rare treasure that boat levels cost.', size: 'm', items: ISL.map(([n, dist, req], i) => {
      const op = isleOpen(x, i), p = Math.max(0, x.num(x.s.Sailing?.[0]?.[i])), h = hs[i], loot = (k) => x.fmt(x.num(x.s.Sailing?.[1]?.[k]));
      return { id: 'sailingisland:SailIsland' + i, name: `${i + 1}. ${n}`, top: h.at || '', ...(op ? { bottom: h.t.length ? `${h.t.length} left` : 'clear' } : { cur: p, goal: req }), state: op ? (top && i === top.i ? 'ready' : h.t.length ? 'next' : 'done') : 'locked', note: op ? `Distance ${x.fmt(dist)}. Loot pile: common ${loot(1 + 2 * i)}, rare ${loot(2 + 2 * i)}. Artifacts: ${h.arts.map(A).join(', ')}` : i === 16 ? 'Opens with The Maw square on the Research grid (W7).' : `Send Cloud Discovery captains on a cloud trip: ${x.fmt(p)} of ${x.fmt(req)}.` };
    }) });
    const onBoat = (ci) => bs.findIndex((b) => x.num(b[0], -1) === ci);
    if (cs.length) blocks.push({ type: 'table', title: 'Captains, best Artifact Find first', note: 'Put the top ones on the best island. Low tiers are the ones to replace.', cols: ['Captain', 'Tier', { label: 'LV', num: true }, 'Bonuses', 'Sails to'], rows: af.slice(0, 20).map(({ c, i }) => {
      const b = onBoat(i), t = x.num(c[0]), bon = CAPB.map((n, k) => [n, capBonus(x, c, k)]).filter((q) => q[1] > 0).map(([n, v]) => `${n} +${x.fmt(v)}%`).join(', ');
      return [`Captain ${String.fromCharCode(65 + i)}`, { text: t === 6 ? 'Ender' : `T${t}`, tone: t === 6 ? 'good' : t < 4 ? 'warn' : '' }, x.num(c[3]), bon || 'none', b < 0 ? { text: 'no boat', tone: 'warn' } : isleName(x.num(bs[b][1], -1)) || 'docked'];
    }) });
    const rec = x.list(x.s.Captains).slice(30, 34).filter((c) => x.num(c?.[0], -1) >= 0);
    if (rec.length) blocks.push({ type: 'tips', title: 'Recruits in this save', items: [{ title: rec.some((c) => x.num(c[0]) === 6) ? 'An Endercaptain is for sale' : 'No Endercaptain in this list', text: rec.map((c) => `Tier ${x.num(c[0])}: ${[[1, 5], [2, 6]].filter(([k]) => CAPB[x.num(c[k], -1)]).map(([k, v]) => `${CAPB[x.num(c[k])]} +${x.num(c[v])}% per LV`).join(' and ')}`).join('. ') + '. The list changes every day.' }] });
    const up = bs.map((b, i) => { const l = x.num(b[3]), sp = x.num(b[5]), a = boatCost(i, 0, l), c = boatCost(i, 1, sp), hv = (t) => x.num(x.s.Sailing?.[1]?.[t]); return { i, a, c, okA: hv(a.t) >= a.c, okC: hv(c.t) >= c.c, tot: l + sp }; }).sort((p, q) => q.tot - p.tot);
    blocks.push({ type: 'table', title: 'Boats and what their next level costs', note: 'Costs are before the event shop discount. Green means you can pay now; the island name is where that treasure comes from.', cols: ['Boat', { label: 'Levels', num: true }, 'Next loot level', 'Next speed level'], rows: up.slice(0, 20).map((b) => [`Boat ${b.i + 1}`, `${b.tot} / 400`, { text: `${x.fmt(b.a.c)} ${treasure(b.a.t)}`, tone: b.okA ? 'good' : '' }, { text: `${x.fmt(b.c.c)} ${treasure(b.c.t)}`, tone: b.okC ? 'good' : '' }]) });
    return { blocks };
  },
  sources: ['https://www.digitaltq.com/wiki/idleon/sailing'],
};

// ---- divinity
const GOD = ['Snehebatu', 'Arctis', 'Nobisect', 'Harriep', 'Goharut', 'Omniphau', 'Purrmep', 'Flutterbis', 'Kattlekruk', 'Bagur'];
const GOD_USE = ['AFK gains everywhere', 'Always in the Lab mainframe', '2x kills for portals and Death Note', '3x printer output', 'Lab counts as the altar', 'AFK claims also run printer, refinery, cooking, breeding, sailing or gaming', '2x Divinity for all; one link is enough', 'Pearls that level skills under 50', 'Daily alchemy bubble levels; one link is enough', 'Nothing yet, only the blessing'];
const STYLE = [['Kinesis', 1, 1, 1], ['Chakra', 5, 2, 2], ['Focus', 10, 4, 1], ['Mantra', 15, 0, 1], ['Vitalic', 25, 2, 7], ['TranQi', 40, 0, 3], ['Zen', 60, 8, 8], ['Mindful', 80, 15, 10]];
const PAY = ['bits', 'gold bars', 'bits', 'coins', 'bits', 'particles', 'coins', 'particles', 'bits', 'particles'];
const divHeld = (x) => ({ bits: x.num(x.s.Gaming?.[0]), 'gold bars': x.num(x.s.Sailing?.[1]?.[0]), coins: coins(x), particles: x.num(x.s.Divinity?.[39]) });
const SOLO = [6, 8];
// gods every character has without a direct link: [god, where it comes from]
const granted = (x) => {
  const r = [];
  if (x.list(x.s.companions).some((c) => x.num(c?.id, -1) === 0)) r.push([-1, 'King Doot']);
  for (let k = 0; k < Math.min(2, Math.floor(hole(x, 6, 0))); k++) if (x.s.Holes?.[11] && x.num(x.s.Holes[11][29 + k], -1) >= 0) r.push([hole(x, 11, 29 + k), `Pocket Divinity ${k + 1}`]);
  if (x.num(x.o[425]) > 0) r.push([x.num(x.o[425]) - 1, 'Coral Kid']);
  if (grid(x, 173) > 0) r.push([1, 'Research grid']);
  if (x.num(x.s.GemItemsPurchased?.[9]) > 0) r.push([0, 'Gem Shop']);
  return r.filter(([g]) => g < 10);
};
const links = (x) => x.chars.map((c) => { const p = x.num(x.s[`SL_${c.i}`]?.[505]); return { c, g: x.num(x.s.Divinity?.[12 + c.i], -1), g2: p > 0 ? p % 10 : -1, st: x.num(x.s.Divinity?.[c.i], -1), at: x.s[`AFKtarget_${c.i}`] }; });
const offers = (x) => [0, 1].map((k) => {
  const u = x.num(x.s.Divinity?.[25]), ch = [0.01, 0.05, 0.1, 0.25, 0.5][x.num(x.s.Divinity?.[26 + k])] ?? 1, d = Math.min(1.8, Math.max(1, 1 + x.num(x.s.servervars?.DivCostAfter3) / 100));
  return { ch, cost: Math.max(1, (20 * Math.pow(u + 1.3, 2.3) * Math.pow(2.2, u) + 60) * ch * (u > 2 ? d ** (u - 2) : 1)) };
});
const divinity = {
  id: 'divinity', name: 'Divinity', world: 5, icon: 'DivGod6', tagline: 'Gods, links and blessings', ladder: 'divinity', books: ['divinity'],
  how: [
    { title: 'Who gets which god', icon: 'DivGod5', text: 'A character has one direct link. Pocket Divinity (Cosmo in The Hole), the Coral Kid (Balloon Bay, W7), the Research grid and the Gem Shop give a god to everyone, so never spend a direct link on a god already given that way.' },
    { title: 'Account-wide picks', icon: 'DivGod3', text: 'Late game guides put Harriep and Nobisect in Pocket Divinity, Omniphau on the Coral Kid and take Arctis from Divine Design on the Research grid: printing, portals, AFK extras and the Lab for everyone.' },
    { title: 'Direct links', icon: 'DivGod8', text: 'Purrmep and Kattlekruk must sit on one character each. An Elemental Sorcerer suits them, since Polytheism gives that class a second god. Use the rest on what the account sources do not cover.' },
    { title: 'Styles', icon: 'DivGod4', text: 'TranQi earns EXP anywhere, so everyone away from the altar should use it. At the altar, or in the Lab with Goharut, use Mindful (15 points and 10 EXP per hour, Divinity LV 80).' },
    { title: 'Offerings', icon: 'DivGod9', text: 'Points buy a chance. The price is that chance times a price that grows with every god, so a 1% offer is as fair as a 50% one. Past ten gods each success is a God Rank.' },
    { title: 'Relinks are limited', icon: 'DivGod7', text: 'You get two relinks a week. Change every link you want in one visit to the altar menu, since each visit uses one.' },
    { title: 'Blessings', icon: 'DivGod0', text: 'Blessings are permanent and cost bits, gold bars, coins or particles. Four raise Divinity points. True Godly Blessings (Jade Emporium) adds 5% per God Rank to all but Nobisect.' },
  ],
  summary(x) {
    const u = x.num(x.s.Divinity?.[25]);
    if (!Array.isArray(x.s.Divinity) || !u) return { headline: 'Locked', sub: 'Opens at the altar in World 5', locked: true };
    const d = granted(x).map((q) => q[0]), waste = links(x).filter((l) => l.g >= 0 && d.includes(l.g) && !SOLO.includes(l.g)).length + (d.length - new Set(d).size);
    return { headline: u > 10 ? `God Rank ${u - 10}` : `${u} of 10 gods`, sub: waste ? `${many(waste, 'duplicate god source')} to fix` : 'No duplicate god sources', cur: Math.min(10, u), goal: 10 };
  },
  build(x) {
    const u = x.num(x.s.Divinity?.[25]), D = x.s.Divinity;
    if (!Array.isArray(D) || !u) return locked('Progress through World 5 to the Divinity altar', 'Then AFK at the altar for points and buy your first offering.');
    const gs = granted(x), ls = links(x), pts = x.num(D[24]), of = offers(x), purse = divHeld(x), lv = GOD.map((_, i) => x.num(D[28 + i])), mx = Math.max(100 + 2 * x.num(x.o[428]), ...lv), blocks = [], steps = [];
    const all = new Set(gs.map((q) => q[0])), doot = all.has(-1), isDup = ([g], k) => gs.some((q, j) => j !== k && q[0] === g && (/Gem|Research/.test(q[1]) ? !/Gem|Research/.test(gs[k][1]) : j < k && !/Gem|Research/.test(gs[k][1])));
    const want = [3, 2, 5].filter((g) => !all.has(g) && u > g), wasteLink = (g) => !doot && all.has(g) && !SOLO.includes(g);
    gs.filter(isDup).forEach(([g, w]) => { const pick = (/Coral/.test(w) ? [5, 3, 2] : [3, 2, 5]).find((q) => want.includes(q)), src = (gs.find((q) => q[0] === g && /Gem|Research/.test(q[1])) || gs.find((q) => q[0] === g && q[1] !== w))[1]; if (pick != null) want.splice(want.indexOf(pick), 1); steps.push({ title: `Change ${w}: it repeats ${GOD[g]}`, state: 'ready', minutes: 2, text: `${GOD[g]} already comes from the ${src}. ${pick != null ? `Give this slot ${GOD[pick]} (${GOD_USE[pick]}).` : 'Pick a god nobody has.'}${pick != null && ls.filter((l) => l.g === pick).length ? ` Then ${many(ls.filter((l) => l.g === pick).length, 'character')} linked to ${GOD[pick]} can take another god.` : ''} ${/Pocket/.test(w) ? 'Set it at Cosmo in The Hole; a pocket that was never set also reads as Snehebatu.' : 'Set it at the Coral Kid in Balloon Bay (W7).'}` }); });
    for (const [g, why] of [[6, '2x Divinity points and EXP for all'], [8, 'the daily bubble levels']]) {
      const on = ls.filter((l) => l.g === g);
      if (u > g && !on.length) steps.push({ title: `Link one character to ${GOD[g]}`, state: 'ready', minutes: 2, text: `Nobody holds it directly, so you miss ${why}. An Elemental Sorcerer is the usual holder.` });
      else if (on.length > 1) steps.push({ title: `Only one character needs ${GOD[g]}`, state: 'open', text: `Linked now: ${on.map((l) => l.c.name).join(', ')}.` });
    }
    const wl = ls.filter((l) => wasteLink(l.g)), free = [3, 2, 5, 0, 1].filter((g) => u > g && !all.has(g)).slice(0, 2);
    if (wl.length) steps.push({ title: 'Relink characters whose god is already account-wide', state: 'ready', minutes: 3, text: wl.map((l) => `${l.c.name} (${GOD[l.g]})`).join(', ') + `. ${free.length ? `Give them ${free.map((g) => `${GOD[g]} (${GOD_USE[g]})`).join(' or ')}: nothing else gives you ${free.length > 1 ? 'those' : 'that'}. ` : ''}You get two relinks a week, so change them all in one visit.` });
    const wrong = ls.filter((l) => l.st !== 5 && l.st >= 0 && l.c.lv(14) >= 40 && !['Divinity', 'Laboratory'].includes(l.at));
    if (wrong.length) steps.push({ title: 'Switch to TranQi away from the altar', state: 'ready', minutes: 1, text: `${wrong.map((l) => `${l.c.name} (${STYLE[l.st]?.[0] || 'other'})`).join(', ')}: only TranQi pays while fighting or skilling.` });
    const pay = of.filter((o) => pts >= o.cost), cheapO = Math.min(...of.map((o) => o.cost));
    steps.push(pay.length ? { title: `Make the ${pc(100 * pay[0].ch)} offering`, state: 'ready', minutes: 1, text: `${x.fmt(pts)} points held, it costs ${x.fmt(pay[0].cost)}. A success is ${u >= 10 ? 'one God Rank' : `the next god, ${GOD[u]}`}.` } : { title: 'Earn points for the next offering', state: 'next', text: `${x.fmt(pts)} points in the save, the cheaper offer costs ${x.fmt(cheapO)}. AFK at the altar on Mindful, or in the Lab with Goharut.` });
    const bl = GOD.map((n, i) => ({ n, i, cost: BLESS[i][0] * Math.pow(BLESS[i][1], lv[i]), cur: purse[PAY[i]] })).filter((b) => lv[b.i] < mx && u > b.i), ready = bl.filter((b) => b.cur >= b.cost);
    if (ready.length) steps.push({ title: `Level ${many(ready.length, 'blessing')} at the altar`, state: 'ready', minutes: 3, text: ready.map((b) => `${b.n} (${x.fmt(b.cost)} ${PAY[b.i]})`).join(', ') + '. Click the god at the altar.' });
    blocks.push({ type: 'stats', items: [
      { label: u >= 10 ? 'God Rank' : 'Gods', value: u >= 10 ? u - 10 : `${u} / 10`, tone: 'gold' }, { label: 'Divinity points', value: pts }, { label: 'Offer 1', value: pc(100 * of[0].ch), sub: `${x.fmt(of[0].cost)} points`, tone: pts >= of[0].cost ? 'good' : '' }, { label: 'Offer 2', value: pc(100 * of[1].ch), sub: `${x.fmt(of[1].cost)} points`, tone: pts >= of[1].cost ? 'good' : '' },
      { label: 'Blessing levels', value: x.sum(lv), sub: `highest ${Math.max(...lv)}` },
    ] });
    blocks.push({ type: 'steps', title: 'What to do here now', items: steps });
    if (gs.length) blocks.push({ type: 'tiles', title: 'Gods every character already has', note: 'From account sources, no direct link needed. Highlighted ones repeat another source.', size: 'l', items: gs.map(([g, w], k) => (g < 0 ? { name: 'All gods', icon: 'DivGod10', bottom: 'Doot', state: 'done', note: 'King Doot makes every god active at Divinity LV 2. Purrmep and Kattlekruk still need a direct link.' } : { id: 'god:DivGod' + g, name: `${GOD[g]}, ${w}`, icon: 'DivGod' + g, state: isDup([g], k) ? 'ready' : 'done', note: GOD_USE[g] })) });
    blocks.push({ type: 'chars', title: 'Who is linked to what', items: ls.map((l) => ({ i: l.c.i, who: l.c.name, id: l.g >= 0 && l.g < 10 ? 'god:DivGod' + l.g : undefined, text: `${GOD[l.g] || 'No link'}${l.g2 >= 0 && l.g2 < 10 && u > l.g2 ? ` and ${GOD[l.g2]} (Polytheism)` : ''}`, note: `${STYLE[l.st]?.[0] || 'No'} style, Divinity LV ${l.c.lv(14)}${wasteLink(l.g) ? '. Wasted: everyone has this god' : ''}`, state: l.g < 0 || wasteLink(l.g) ? 'ready' : 'done' })) });
    blocks.push({ type: 'tiles', title: 'Gods and blessings', note: 'Badge is direct links. The bar is the blessing level.', size: 'l', items: GOD.map((n, i) => { const b = bl.find((q) => q.i === i), k = ls.filter((l) => l.g === i).length; return { id: 'god:DivGod' + i, name: n, icon: 'DivGod' + i, top: k ? `x${k}` : '', cur: lv[i], goal: mx, state: u <= i ? 'locked' : !b ? 'done' : b.cur >= b.cost ? 'ready' : 'open', note: u <= i ? 'Unlock it with an offering.' : `${GOD_USE[i]}. Blessing: ${(x.C.gods?.[i]?.blessing || '').replace(/[{%+]/g, '').trim()}. ${b ? `Next level ${x.fmt(b.cost)} ${PAY[i]}, you have ${x.fmt(b.cur)}.` : `LV ${lv[i]} is the highest cap this page can read; the altar shows the real one.`}` }; }) });
    blocks.push({ type: 'tiles', title: 'Styles', note: 'Badge is how many characters use it.', size: 'm', items: STYLE.map(([n, l, p, e], i) => { const k = ls.filter((q) => q.st === i).length; return { name: n, icon: 'ClassIcons55', top: k ? `x${k}` : '', bottom: `LV ${l}`, state: k ? 'done' : 'open', note: `${p} points and ${e} EXP per hour${i === 5 ? ', even when not meditating' : i === 3 ? ', the EXP goes to all characters' : ''}` }; }) });
    return { blocks };
  },
  sources: ['https://gameslikefinder.com/article/idleon-divinity-guide/', 'https://www.digitaltq.com/wiki/idleon/divinity'],
};

// ---- gaming
const PLANT = ['Sprout', 'FunGi', 'Bonsai', 'Cactus', 'Blossom', 'Voraci', 'Berri Bush', 'EverGreen', 'Chemical', 'Royale Sprout'];
const logHas = (x, r) => Math.max(0, LET.indexOf(String(x.s.Gaming?.[11] ?? '').charAt(r)));
const crowns = (x) => (Array.isArray(x.s.Research?.[11]) ? x.s.Research[11].map(String) : []);
export const bitsOpen = (x, i) => (i < 24 ? true : i < 48 ? x.list(x.s.Spelunk?.[0]).filter((v) => x.num(v) > 0).length >= 2 : grid(x, 87) > 0);
const bitCost = (i) => BITS[i][0] * 10 ** BITS[i][1];
const snail = (x) => {
  const r = x.list(x.s.GamingSprout?.[32]), lv = x.num(r[1]), en = x.num(r[2]), hb = hole(x, 13, 53) ? 4 * Math.floor(x.lavaLog(held(x, 13))) : 0;
  const up = lv > 24 ? (1 - 0.6 * (lv - 24) ** 0.16) * (1 + hb / 100) * (1 + (50 * en) / (3 + en) / 100) : (1 - 0.1 * lv ** 0.71) * (1 + hb / 100) * (1 + (110 * en) / (25 + en) / 100);
  const rs = lv > 24 ? ((lv - 24) ** 0.19 - 0.9) / (1 + (60 * en) / (3 + en) / 100) : ((lv + 1) ** 0.07 - 1) / (1 + (300 * en) / (100 + en) / 100);
  return { lv, en, up: Math.min(1, Math.max(0, up)), rs: Math.max(0, rs), max: 25 + 10 * bit(x, 29) + 5 * bit(x, 30) + 10 * bit(x, 40) };
};
const gaming = {
  id: 'gaming', name: 'Gaming', world: 5, icon: 'ClassIcons56', tagline: 'Garden, imports, log book and superbits', books: ['tome:111'],
  how: [
    { title: 'Bits are the goal', icon: 'ClassIcons56', text: 'Pick plants for bits, then buy Sprout Value, Evolution Chance, imports and superbits. Every plant and evolution you pick once enters the log book, and each entry multiplies bits by 1.08.' },
    { title: 'Evolve before picking', icon: 'ClassIcons56', text: 'Each evolution is worth 3x bits (Bonsai 4x). The Plant Evo superbits raise the maximum, but each of those steps is far rarer, so raise Evolution Chance with bits first.' },
    { title: 'Growth helpers', icon: 'ClassIcons56', text: 'Sprinkler, Cactus, Voraci, Chemical and the Bog Log all push growth. Cactus and Voraci get stronger with their own evolutions. The Log Minigame is ready about every 22 hours.' },
    { title: 'Imports by the clock', icon: 'ClassIcons56', text: 'Shovel and Squirrel pay for time since the last click, with falling returns, so click them daily. Only the best nugget counts. Acorns go to the Acorn Shop.' },
    { title: 'Palette mode', icon: 'ClassIcons56', text: 'Enable Palette makes plants grow 100x slower for 100x bits, and picks can then level the equipped colours. The Palette page shows which colours to equip.' },
    { title: 'Snail', icon: 'ClassIcons56', text: 'Mail either levels the snail or encourages it. Encouragement raises the success chance and lowers the reset chance. Bits double per level up to 25, then 1.5x per level, and the cap needs Snail superbits.' },
    { title: 'King Rat', icon: 'ClassIcons56', text: 'Buy Rat King of Olde on the Research grid, then his import. Royale Sprouts can recover one of 100 crowns, one per log book slot. Higher evolved ones have better odds.' },
  ],
  summary(x) {
    if (!Array.isArray(x.s.Gaming)) return { headline: 'Locked', sub: 'Opens in World 5', locked: true };
    const n = PLANT.reduce((t, _, r) => t + logHas(x, r), 0), bits = x.num(x.s.Gaming[0]), buy = BITS.filter((_, i) => i < 70 && i !== 41 && i !== 46 && !bit(x, i) && bitsOpen(x, i) && bits >= bitCost(i)).length;
    return { headline: `${x.fmt(bits)} bits`, sub: buy ? `${many(buy, 'superbit')} you can buy now` : `Log book ${n} of 100`, cur: n, goal: 100 };
  },
  build(x) {
    const G = x.s.Gaming, P = x.s.GamingSprout;
    if (!Array.isArray(G) || !Array.isArray(P)) return locked('Progress World 5 until Gaming opens', 'The garden, imports and log book appear here once the save has them.');
    const bits = x.num(G[0]), imp = IMPORTS.map(([n, d, a, b], i) => { const lv = x.num(P[25 + i]?.[0]); return { n, d, i, lv, cost: ((a * 10 ** b) / 4) * 1.4 ** lv }; }), s = snail(x), steps = [], blocks = [], cr = crowns(x);
    const logN = PLANT.reduce((t, _, r) => t + logHas(x, r), 0), rat = grid(x, 108) > 0, evo = x.num(G[7]), evoCost = (25 + 10 * (evo + 1) + (evo + 1) ** 2) * 1.3 ** evo;
    const sb = BITS.map((_, i) => ({ i, on: bit(x, i), op: bitsOpen(x, i), cost: bitCost(i), n: x.C.superbits?.[i]?.name || '', d: (x.C.superbits?.[i]?.desc || '').replace(/Total [Bb]onus.*$/, '').replace(/ ?\(\}\)\.?/, '').trim().replace(/[.!]+$/, '') })).filter((b) => b.i < 70 && b.n && !/Something/.test(b.n)), buy = sb.filter((b) => !b.on && b.op && bits >= b.cost), nextB = sb.filter((b) => !b.on && b.op && bits < b.cost).sort((a, b) => a.cost - b.cost)[0];
    if (buy.length) steps.push({ title: `Buy ${many(buy.length, 'superbit')}`, state: 'ready', minutes: 2, text: buy.slice(0, 6).map((b) => `${b.n} (${x.fmt(b.cost)})`).join(', ') + `. You have ${x.fmt(bits)} bits.` });
    else if (nextB) steps.push({ title: `Save for ${nextB.n}`, state: 'next', text: `${x.fmt(nextB.cost)} bits, ${ratio(nextB.cost / Math.max(1, bits))} what you hold. ${nextB.d}.` });
    if (bits >= evoCost) steps.push({ title: 'Raise Evolution Chance on the Mutation tab', state: 'ready', minutes: 1, text: `LV ${evo}, the next level costs ${x.fmt(evoCost)} bits.` });
    const cheap = imp.filter((q) => q.lv > 0 && q.i !== 6 && bits >= q.cost);
    if (cheap.length) steps.push({ title: 'Level the imports you can pay for', state: 'ready', minutes: 2, text: cheap.map((q) => `${q.n} LV ${q.lv} (${x.fmt(q.cost)})`).join(', ') + '.' });
    const log = x.num(P[30]?.[1]);
    if (imp[5].lv > 0) steps.push(log >= 8e4 ? { title: 'Play the Log Minigame', state: 'ready', minutes: 5, text: 'The Bog Log was ready in this save.' } : { title: 'Log Minigame', state: 'open', text: `Ready about ${hrs(8e4 - log)} after this save.` });
    const dig = x.num(P[26]?.[1]), sq = x.num(P[27]?.[1]);
    if (imp[1].lv > 0 && dig > 3600) steps.push({ title: 'Click the Shovel and the Squirrel', state: 'ready', minutes: 1, text: `${many(Math.floor((dig / 3600) ** 0.44), 'nugget')} and ${many(Math.floor(((sq * (1 + imp[2].lv / 100)) / 3600) ** 0.85), 'acorn')} waited in this save. Best nugget ${x.fmt(G[8])}: that number multiplies bits.` });
    if (imp[7].lv > 0) steps.push(s.lv >= s.max ? { title: s.max < 50 ? 'Snail is at its cap' : 'Snail is finished', state: s.max < 50 ? 'next' : 'done', text: s.max < 50 ? 'Buy Snail Genesis, Snail Omega and Snail Zenith to raise it.' : 'Nothing left.' } : { title: x.num(G[13]) < 1 ? `Snail LV ${s.lv} of ${s.max}` : s.up < 0.8 ? 'Send the Snail encouragement mail' : 'Level the Snail', state: x.num(G[13]) >= 1 ? 'ready' : 'open', text: `LV ${s.lv} of ${s.max}. Success ${pc(100 * s.up)}, reset ${pc(100 * s.rs)} with ${s.en} encouragement. ${s.up < 0.8 ? 'Put mail in encouragement first.' : 'Good odds, level it.'} Mail held: ${Math.floor(x.num(G[13]))}.` });
    if (!rat) steps.push({ title: 'Buy Rat King of Olde on the Research grid', state: 'next', text: `It opens the King Rat import and his 100 crowns. Crowns found so far: ${cr.length}.` });
    else if (imp[8].lv <= 0) steps.push({ title: 'Buy the King Rat import', state: bits >= imp[8].cost ? 'ready' : 'next', text: `It costs ${x.fmt(imp[8].cost)} bits in the Import Shop.` });
    else {
      const sh = [['Extra Tokens', 1], ['Palette Luck', 2], ['Extra Crowns', 3]].map(([n, k]) => { const l = x.num(P[33]?.[k]); return { n, l, c: 2 * (1.15 ** l + l) }; }), tk = x.num(G[14]), can = sh.filter((q) => tk >= q.c);
      steps.push({ title: can.length ? 'Spend King Tokens' : 'Let King Tokens build up', state: can.length ? 'ready' : 'open', minutes: 1, text: `${x.fmt(tk)} tokens. ${sh.map((q) => `${q.n} LV ${q.l} (${x.fmt(q.c)})`).join(', ')}.` });
      steps.push({ title: `Hunt crowns: ${cr.length} of 100`, state: 'open', text: 'Let Royale Sprouts evolve before picking. Extra Crowns, the Royal Flora superbit, the arcade crown bonus and the sushi crown bonus raise the odds.' });
    }
    if (x.num(x.o[411]) <= 0 && x.list(x.s.Spelunk?.[9]).some((v) => x.num(v) > 0)) steps.push({ title: 'Palette mode is off', state: 'open', text: 'Turn on Enable Palette when you want colour levels; plants then grow 100x slower for 100x bits.' });
    const po = x.num(G[10]);
    blocks.push({ type: 'stats', items: [{ label: 'Bits', value: bits, tone: 'gold' }, { label: 'Log book', value: `${logN} / 100`, sub: many(cr.length, 'crown') }, { label: 'Superbits', value: `${sb.filter((b) => b.on).length} / ${sb.length}` }, { label: 'DNA', value: x.num(G[5]), sub: `${x.num(G[4])} of 8 mutations` }, { label: 'Best nugget', value: x.num(G[8]) }, { label: 'POiNG best', value: po, sub: `${Math.min(25, 1 + po ** 0.5 / 100).toFixed(2)}x bits` }] });
    blocks.push({ type: 'steps', title: 'What to do here now', items: steps });
    blocks.push({ type: 'grid', title: 'Log book', note: 'One row per plant: Sprout, FunGi, Bonsai, Cactus, Blossom, Voraci, Berri Bush, EverGreen, Chemical, Royale. Left to right is evolution. A crown means that crown is found.', cols: 10, cells: PLANT.flatMap((p, r) => Array.from({ length: 10 }, (_, e) => { const n = logHas(x, r), has = e < n, c = cr.includes(`${r}${LET[e]}`); return { name: `${p}, evolution ${e}`, icon: c ? 'EquipmentHats106' : '', text: has && !c ? `${e}` : '', state: c ? 'done' : has ? 'open' : e === n ? 'next' : 'locked', note: c ? 'Crown found' : has ? `Picked${rat ? ', its crown is still missing' : ''}` : e === n ? 'Next entry: let one evolve this far, then pick it' : 'Not picked yet' }; })) });
    blocks.push({ type: 'tiles', title: 'Superbits', note: 'Badge: S super, D duper (opens through W7 Spelunking), Z zuper (Gaming Zuperbits on the Research grid).', size: 's', items: sb.map((b) => ({ name: b.n, icon: 'ClassIcons56', top: b.i < 24 ? 'S' : b.i < 48 ? 'D' : 'Z', bottom: x.fmt(b.cost), state: b.on ? 'done' : !b.op ? 'locked' : bits >= b.cost ? 'ready' : b === nextB ? 'next' : 'open', note: `${b.d}. Costs ${x.fmt(b.cost)} bits${b.op ? '' : b.i < 48 ? '. Page locked: it opens through W7 Spelunking, and the Superbits menu shows the exact need' : '. Page locked: Research grid'}` })) });
    blocks.push({ type: 'tiles', title: 'Imports', note: 'Badge is the level, below it the price of the next one.', size: 'm', items: imp.map((q) => ({ name: q.n, icon: 'ClassIcons56', top: q.lv ? `LV ${q.lv}` : '', bottom: x.fmt(q.cost), state: q.i === 8 && !rat ? 'locked' : q.i === 6 && q.lv ? 'done' : bits >= q.cost ? 'ready' : q.lv ? 'open' : 'next', note: `${q.d.replace(/[.!]+$/, '')}. Next level ${x.fmt(q.cost)} bits` })) });
    blocks.push({ type: 'tiles', title: 'Plant types', note: 'Below each is how many of its ten evolutions are in the log book.', size: 'm', items: PLANT.slice(1).map((n, i) => { const mu = x.num(G[4]), on = i < 8 ? i < mu : rat && imp[8].lv > 0; return { name: n, icon: 'ClassIcons56', bottom: `${logHas(x, i + 1)}/10`, state: on ? 'done' : i === mu && i < 8 ? 'next' : 'locked', note: `${MUT[i] || ''} ${on ? '' : i < 8 ? 'Unlock with DNA on the Mutation tab: more DNA held means better odds.' : 'Comes with the King Rat import.'}` }; }) });
    const sp = x.num(G[2]), sc = x.num(G[3]), f = [['Sprout Value', x.num(G[1]), 0], ['Sprout Speed', sp, (2 + 5 * sp + sp ** 2) * 1.22 ** sp], ['Sprout Capacity', sc, sc < 11 ? (25 * (sc + 1) + (sc + 1) ** 3) * (5 + 3.7 * sc) ** sc : 9999 * 10 ** (39 + 2 * sc)]];
    blocks.push({ type: 'tiles', title: 'Fertilizer', size: 'm', items: f.map(([n, l, c]) => ({ name: n, icon: 'ClassIcons56', top: `LV ${l}`, bottom: c && Number.isFinite(c) ? x.fmt(c) : 'in shop', state: c && bits >= c ? 'ready' : 'open', note: n === 'Sprout Capacity' ? 'The garden tops out at 24 sprouts' : n === 'Sprout Value' ? 'The price depends on a server value, so read it in the shop' : 'Faster growth cycles' })) });
    return { blocks };
  },
  sources: ['https://www.digitaltq.com/wiki/idleon/gaming'],
};

// ---- palette
const ADJ = [[1, 7, 8], [0, 2, 8, 9], [1, 3, 9, 10], [2, 4, 10, 11], [3, 5, 11, 12], [4, 6, 12, 13], [5, 13, 14], [0, 8, 15], [0, 1, 7, 9, 15, 16], [1, 2, 8, 10, 16, 17], [2, 3, 9, 11, 17, 18], [3, 4, 10, 12, 18, 19], [4, 5, 11, 13, 19, 20], [5, 6, 12, 14, 20, 21], [6, 13, 21], [7, 8, 16, 22, 23], [8, 9, 15, 17, 23, 24], [9, 10, 16, 18, 24, 25], [10, 11, 17, 19, 25, 26], [11, 12, 18, 20, 26, 27], [12, 13, 19, 21, 27, 28], [13, 14, 20, 28, 29], [15, 23, 30], [15, 16, 22, 24, 30, 31], [16, 17, 23, 25, 31, 32], [17, 18, 24, 26, 32, 33], [18, 19, 25, 27, 33, 34], [19, 20, 26, 28, 34, 35], [20, 21, 27, 29, 35, 36], [21, 28, 36], [22, 23, 31], [23, 24, 30, 32], [24, 25, 31, 33], [25, 26, 32, 34], [26, 27, 33, 35], [27, 28, 34, 36], [28, 29, 35]];
const PROWS = [[0, 7], [7, 8], [15, 7], [22, 8], [30, 7]];
const DOUBLE = { 25: 49, 13: 51, 31: 52, 18: 54, 3: 58, 12: 61 };
const pal = (x) => {
  const L = PAL.map((_, i) => x.num(x.s.Spelunk?.[9]?.[i])), on = new Set(x.list(x.s.Spelunk?.[10]).map((v) => x.num(v, -1)).filter((v) => v >= 0));
  return PAL.map(([n, d, a, g, u], i) => { const lv = L[i], near = ADJ[i].some((k) => L[k] > 0); return { i, n, d: d.replace(/[.!]+$/, ''), lv, on: on.has(i), star: x.num(x.s.Spelunk?.[49]?.[i]), odds: lv > 0 ? a * Math.max(1.2, g - 0.05) ** lv : u, can: lv > 0 || near || u === 1, dead: /Nothing yet/.test(d) }; });
};
const palette = {
  id: 'palette', name: 'Gaming Palette', world: 5, icon: 'ClassIcons56', tagline: '37 colours, each an account bonus', books: [],
  how: [
    { title: 'Turn it on', icon: 'ClassIcons56', text: 'Enable Palette in the garden. Plants then grow 100x slower and give 100x bits, and picks roll the colours in your slots. Bonuses stay active after you swap a colour out.' },
    { title: 'Spread outwards', icon: 'ClassIcons56', text: 'A locked colour can only be rolled when it touches a colour you own. Start from the 1 in 1 colours in the middle and walk to the useful ones at the edge.' },
    { title: 'Luck first', icon: 'ClassIcons56', text: 'Palette Luck divides every chance below. Neon Tree is a luck colour. More: Colourful Luck, Gamer Luck and Bigger Palette superbits, the arcade, the third Acorn Shop upgrade, Palettable Crowns.' },
    { title: 'Odds climb per level', icon: 'ClassIcons56', text: 'Each level makes the next one 1.2x to 1.3x rarer. So level several cheap colours instead of one, and swap when another is clearly easier.' },
    { title: 'Doublers', icon: 'ClassIcons56', text: 'Zuperbits double Peachy Pink, Ocean Blue, Red Orange, Offwhite, Neon Tree and Babby Blue. Menagerie Black Stars multiply any colour, up to two stars (x2, then x4).' },
  ],
  summary(x) {
    const p = pal(x), n = p.filter((q) => q.lv > 0).length;
    if (!n) return { headline: 'Not started', sub: 'Enable Palette in the Gaming garden', locked: !Array.isArray(x.s.Spelunk?.[9]) };
    return { headline: `${n} of 37 colours`, sub: `${x.sum(p.map((q) => q.lv))} total levels`, cur: n, goal: 37 };
  },
  build(x) {
    if (!Array.isArray(x.s.Spelunk?.[9])) return locked('Enable Palette in the Gaming garden', 'It sits in the Gaming menu. Colours appear here once the save has them.');
    const p = pal(x), blocks = [], eq = p.filter((q) => q.on), easy = p.filter((q) => q.can && !q.dead).sort((a, b) => a.odds - b.odds), steps = [], tree = p[3];
    const bar = easy[Math.max(1, eq.length - 1)]?.odds || 1, slow = eq.filter((q) => q.dead || (q.odds > 4 * bar && q.i !== 3));
    if (x.num(x.o[411]) <= 0) steps.push({ title: 'Turn on palette mode', state: 'ready', text: 'It is off. Press Enable Palette, or no colour can level.' });
    if (slow.length) steps.push({ title: `Swap out ${slow.map((q) => q.n).join(', ')}`, state: 'ready', minutes: 1, text: `Base odds there: ${slow.map((q) => `1 in ${x.fmt(q.odds)}`).join(', ')}. Easier right now: ${easy.filter((q) => !q.on).slice(0, 4).map((q) => `${q.n} (1 in ${x.fmt(q.odds)})`).join(', ')}.` });
    else if (eq.length) steps.push({ title: 'Equipped colours are a fair pick', state: 'done', text: eq.map((q) => `${q.n} LV ${q.lv}, 1 in ${x.fmt(q.odds)}`).join('. ') + '.' });
    else steps.push({ title: 'Put colours in your palette slots', state: 'ready', text: `Easiest: ${easy.slice(0, 3).map((q) => q.n).join(', ')}.` });
    if (!tree.lv) steps.push({ title: 'Reach Neon Tree for Palette Luck', state: 'next', text: `${tree.can ? 'It is next to a colour you own, so equip it.' : `Own one of its neighbours first: ${ADJ[3].map((k) => PAL[k][0]).join(', ')}.`}` });
    for (const [i, t] of [[42, 'Doubles Palette Luck and adds a slot'], [38, '1% luck per colour level'], [45, '3% luck per Gaming LV over 200']]) if (!bit(x, i)) steps.push({ title: `Superbit: ${x.C.superbits?.[i]?.name || 'luck'}`, state: x.num(x.s.Gaming?.[0]) >= bitCost(i) && bitsOpen(x, i) ? 'ready' : 'open', text: `${t}. ${x.fmt(bitCost(i))} bits.` });
    if (!jade(x, 41)) steps.push({ title: 'Buy Palette Slot in the Jade Emporium', state: 'open', text: 'It also gives 100% Palette Luck.' });
    blocks.push({ type: 'stats', items: [{ label: 'Colours', value: `${p.filter((q) => q.lv > 0).length} / 37`, tone: 'gold' }, { label: 'Total levels', value: x.sum(p.map((q) => q.lv)) }, { label: 'Equipped', value: eq.length, sub: eq.map((q) => q.n).join(', ') || 'none' }, { label: 'Black Stars placed', value: x.sum(p.map((q) => q.star)) }] });
    blocks.push({ type: 'steps', title: 'What to do here now', items: steps });
    const cells = [];
    PROWS.forEach(([a, n]) => { for (let k = 0; k < 8; k++) cells.push(k < n ? a + k : null); });
    blocks.push({ type: 'grid', title: 'The palette', note: 'Rows of 7 and 8 hexes, as in the game. The number is the level, "new" can be unlocked now. Odds are 1 in N before Palette Luck.', cols: 8, cells: cells.map((i) => { if (i == null) return null; const q = p[i]; return { name: q.n, text: q.lv ? `${q.lv}` : q.can ? 'new' : '', state: q.on ? 'ready' : q.lv ? 'done' : q.can ? 'next' : 'locked', note: `${q.d}. ${q.lv ? `LV ${q.lv}, next 1 in ${x.fmt(q.odds)}` : q.can ? `Can be unlocked, 1 in ${x.fmt(q.odds)}` : 'Own a neighbour first: ' + ADJ[i].map((k) => PAL[k][0]).join(', ')}${q.star ? `. Black Stars: ${q.star}` : ''}${q.on ? '. Equipped' : ''}` }; }) });
    blocks.push({ type: 'table', title: 'Easiest colours right now', cols: ['Colour', { label: 'LV', num: true }, 'Bonus (N grows with level)', { label: 'Base odds, 1 in', num: true }, 'State'], rows: easy.slice(0, 16).map((q) => [q.n, q.lv, q.d + (DOUBLE[q.i] && bit(x, DOUBLE[q.i]) ? ' (doubled)' : ''), x.fmt(q.odds), { text: q.on ? 'Equipped' : q.lv ? 'Owned' : 'Not owned', tone: q.on ? 'good' : q.lv ? '' : 'gold' }]) });
    const goals = [5, 13, 2, 34, 35, 23, 31, 36].map((i) => p[i]).filter((q) => !q.lv);
    blocks.push({ type: 'tiles', title: 'Useful colours still to unlock', size: 'm', items: goals.map((q) => ({ name: q.n, icon: 'ClassIcons56', bottom: `1:${x.fmt(q.odds)}`, state: q.can ? 'next' : 'locked', note: `${q.d}. Base 1 in ${x.fmt(q.odds)}. Neighbours: ${ADJ[q.i].map((k) => PAL[k][0]).join(', ')}` })) });
    return { blocks };
  },
  sources: ['https://www.digitaltq.com/wiki/idleon/gaming'],
};

// ---- caverns, shared
const CAV = ['The Well', 'The Motherlode', 'The Dawg Den', 'Monument of Bravery', 'The Bell', 'The Harp', 'The Lamp', 'The Undying Hive', 'Gloomie Grotto', 'Monument of Justice', 'The Jar', 'The Evertree', 'Monument of Wisdom', 'The Gambit', 'The Temple', 'The Fountain', 'The Bottomless Trench', 'Crystal Glunko Cove'];
const CAV_ICON = ['Quest68', 'EquipmentStatues3', 'NPCtoken13', 'StampA1', 'NPCtoken33', 'Quest31', 'GalaxyA4', 'Bug14', 'CardsH15', 'w7B9', 'EquipmentHats44', 'ClassIcons44', 'StampB14', 'ClassIcons59', 'Quest94', 'PureWater', 'ClassIcons45', 'CardsH17'];
const CAV_HOW = ['Buckets fill sediment. Trade Gravel for opals.', 'Send miners, break the bar for an opal.', 'Survive hounds; score pays opals.', 'Throw swords; run away to keep bonuses.', 'Charge Ring, Ping, Clean or Renew.', 'Spend harp power on notes.', 'Spend daily wishes.', 'Send catchers, break the bar for an opal.', 'Kill Gloomies, then the Monarch, for an opal.', 'Judge cases without losing your mental health.', 'Break jars for rupies, collectibles and opals.', 'Send choppers, break the bar for an opal.', 'Memory game; match pairs before attempts run out.', 'One summoning challenge a day.', 'Golems drop torches. Search for the Centurion.', 'Coins fill by themselves; buy upgrades.', 'Send fishers, break the bar for an opal.', 'Kill Crystal Glunkos for shapes.'];
const RES = ['Gravel', 'Goldust', 'Redstone', 'Mythril', 'Cobaltine', 'Brunite', 'Freezium', 'Sweetium', 'Rad Coral', 'Hyper Coral', 'Crotchet Note', 'Natural Note', 'Bass Note', 'Treble Note', 'Eighth Note', 'Quaver Note', 'Sharp Note', 'F Clef Note', 'G Clef Note', 'Sixteenth Note', 'Red Rupie', 'Green Rupie', 'Blue Rupie', 'Yellow Rupie', 'Magenta Rupie', 'Turquoise Rupie', 'Orange Rupie', 'Ultramarine Rupie', 'Purple Rupie', 'Master Rupie', 'Bronze', 'Silver', 'Gold', 'Dollar', 'Credit', 'Treasury', 'Moolah', 'Shilling', 'Greane'];
const resFrom = (i) => (i < 10 ? 'The Well' : i < 20 ? 'The Harp' : i < 30 ? 'The Jar' : 'The Fountain');
export const VILL = [['Polonai', 'Explorer', 'waits at the camp', 'one new cavern per level'], ['Kaipu', 'Engineer', 'is in The Motherlode', '3 schematics per level, 4 every fifth'], ['Cosmo', 'Conjuror', 'is in The Bell', 'one Majik point per level'], ['Minau', 'Measurer', 'is in The Lamp', 'one measurement per level'], ['Bolaia', 'Librarian', 'is in The Evertree', 'faster cavern studies']];
const inHole = (x) => Array.isArray(x.s.Holes) && hole(x, 1, 0) > 0;
export const villReq = (lv, i) => (i === 0 ? (lv === 1 ? 5 : 10 * (-1.5 + (10 + 7 * lv ** 2.1) * 2.1 ** lv * (1 + 0.75 * Math.max(0, lv - 4)) * 3.4 ** Math.max(0, lv - 12))) : i === 1 ? 30 * (10 + 6 * lv ** 1.8) * 1.57 ** lv : i === 2 ? 50 * (10 + 5 * lv ** 1.7) * 1.4 ** lv : i === 3 ? 120 * (30 + 10 * lv ** 2) * 2 ** lv : 500 * (10 + 5 * lv ** 1.3) * 1.13 ** lv);
const study = (x, i) => hole(x, 26, i) * STUDY[i][2];
const jarB = (x, i) => hole(x, 24, i) * COLL[i][1];
const LAYER = [[0, 1, 1, 'Mining'], [1, 7, 6, 'Catching'], [2, 11, 3, 'Choppin'], [3, 16, 4, 'Fishing']];
export const layers = (x) => LAYER.map(([t, cv, skill, act]) => {
  const lv = Math.max(0, hole(x, 11, 2 * t + 1)), sc = t === 3 ? 100 : 1, cutp = jarB(x, 5) + study(x, 1) * hole(x, 11, 1) + study(x, 7) * hole(x, 11, 3) + study(x, 11) * hole(x, 11, 5) + study(x, 16) * hole(x, 11, 7);
  return { t, cv, skill, act, name: CAV[cv], lv, have: hole(x, 11, 2 * t), req: (sc * 200 * 2.2 ** (1 + lv)) / (1 + cutp / 100), eff: 5000 * sc * 1.8 ** (1 + lv), open: cave(x, cv) };
});
const bellReq = (t, n) => (t === 0 ? (5 + 3 * n) * 1.05 ** n : t === 1 ? (10 + 10 * n + n ** 2.5) * 1.75 ** n : t === 2 ? 100 * 3 ** n : 25);
const wishCost = (x, i) => { const l = hole(x, 21, i); return i === 0 ? (l < 11 ? 1 + 2 * l + l * l : 999999) : i === 2 ? Math.floor(1 + 2 * l + l ** 1.7) : Math.floor(l * WISH[i][3] + WISH[i][2]); };
const monB = (x, t, i) => { const fm = 1 + x.num(x.s.Holes?.[31]?.[t]?.[13]) / 100, [, sc] = MON[10 * t + i], l = hole(x, 15, 10 * t + i), m = i === 9 ? fm : monMulti(x, t); return sc < 30 ? l * sc * m : 0.1 * Math.ceil((l / (250 + l)) * 10 * sc * m); };
const monMulti = (x, t) => Math.max(1, (1 + monB(x, t, 9) / 100 + (25 * hole(x, 4, 0)) / 100) * (1 + x.num(x.s.Holes?.[31]?.[t]?.[13]) / 100));
// Legend Talent "Best Story Ever Told" (Spelunk[18][27], 50 per level): x reward multi and that many extra linear hours
const story = (x) => Math.round(50 * Math.max(0, x.num(x.s.Spelunk?.[18]?.[27])));
export const mons = (x) => [['Bravery', 3], ['Justice', 9], ['Wisdom', 12]].map(([n, cv], t) => {
  const lt = story(x), sec = hole(x, 11, 11 + t), lin = 86400 * (2 + 2 * (hole(x, 13, 70) ? 1 : 0) + 2 * (hole(x, 13, 96) ? 1 : 0) + 10 * bit(x, 31) + (t === 1 && hole(x, 26, 9) >= 1 ? 14 : 0)) + 3600 * lt;
  const op = hole(x, 7, cv), oc = Math.min(0.5, 0.5 ** op * (1 + monB(x, t, 5) / 100) * (t === 1 ? 1 + (hole(x, 26, 9) >= 1 ? 50 + hole(x, 26, 9) * STUDY[9][2] : 0) / 100 : 1));
  return { t, n, cv, sec, lin, lt, full: sec >= lin, multi: (Math.min(sec, lin) / 72e3 + ((1 + Math.max(0, sec - lin) / 72e3) ** 0.3 - 1)) * (1 + lt / 100), hours: hole(x, 14, 2 * t), op, oc, open: cave(x, cv) };
});
const wellOpal = (n) => (n === 1 ? 6 : n === 2 ? 60 : (1 + 3 * n + n * n) * Math.pow(3.5 + n / 10, n));
const denNeed = (x) => { const n = hole(x, 7, 2); return 12 * (150 + (30 + n) * n) * 1.5 ** n; };
export const grotto = (x) => { const n = hole(x, 11, 26); return { n, k: hole(x, 11, 27), need: 5e3 * 3.4 ** n, hp: 1e11 * 7.5 ** n }; };
const temple = (x) => { const il = hole(x, 11, 57), am = hole(x, 11, 59), t = hole(x, 11, 56), layer = hole(x, 11, 55), sp = Math.max(5, t / 4); return { il, am, t, layer, sp, ci: 3 * 1.075 ** il + il, ca: 10 * 1.1 ** am + 2 * am, ch: Math.min(1, 0.05 * (1 + il / 10) * 0.7 ** layer * Math.log2(sp)) }; };
const fountOpal = (x) => { const n = hole(x, 7, 15), type = Math.min(8, Math.floor(n / 5)); return { cost: 100 * (1 + n) ** 1.5 * 4.8 ** n, type, have: held(x, 30 + type) }; };
const GRUN = ['King', 'Horsey', 'Bishop', 'Queen', 'Castle', 'Noob'];
const gambit = (x) => {
  const runs = GRUN.map((n, k) => { const s = hole(x, 11, 65 + k); return { n, k, s, open: k === 0 || !!hole(x, 13, 88 + k), pts: (k ? 200 : 100) * (s + 3 * Math.floor(s / 10) + 10 * Math.floor(s / 60)) }; });
  const multi = 1 + (study(x, 13) + (hole(x, 13, 78) ? 10 : 0) + monB(x, 2, 7) + jarB(x, 23) + jarB(x, 30)) / 100;
  return { runs, pts: x.sum(runs.map((r) => r.pts)) * multi, ready: cave(x, 13) && hole(x, 11, 64) === 0 };
};
const jarList = (x) => x.list(x.s.Jars);
const left = (x) => Math.max(0, 6 - x.num(x.o[318]));
const grownVill = (x) => VILL.map((v, i) => i).filter((i) => hole(x, 1, i) > 0 && hole(x, 2, i) >= villReq(hole(x, 1, i), i));
// things to do in the caverns today, most valuable first: [cavern, title, text]
const todo = (x) => {
  const r = [], add = (c, t, d) => cave(x, c) && r.push([c, t, d]);
  const grown = grownVill(x).map((i) => VILL[i][0]);
  if (grown.length) r.push([-1, grown.length === 1 ? `Level up ${grown[0]}` : `Level up ${grown.length} villagers`, `${grown.join(', ')}: enough EXP at the camp. Click them in the village.`]);
  const full = layers(x).filter((l) => l.open && l.have >= l.req);
  if (full.length && left(x)) add(full[0].cv, `Break ${full.map((l) => l.name).join(', ')}`, `The bar is full. ${left(x)} of 6 shared breaks left in this save.`);
  if (gambit(x).ready) add(13, 'Use the daily Gambit attempt', 'It was unused in this save. Replay your shortest run.');
  const w = hole(x, 11, 25), can = WISH.map((q, i) => [q[0], wishCost(x, i), i]).filter(([, c, i]) => ![1, 3, 9, 11].includes(i) && c <= w);
  if (w > 0 && can.length) add(6, `Spend ${many(Math.floor(w), 'Lamp wish').replace('wishs', 'wishes')}`, `You can pay for ${can.map(([n, c]) => `${n} (${c})`).join(', ')}.`);
  if (jarList(x).length >= 120) add(10, 'Break the jars: the shelf is full', 'All 120 places are used, so nothing new is made.');
  const sel = hole(x, 11, 19), b = ['Ring', 'Ping', 'Clean', 'Renew'];
  [0, 1].forEach((k) => hole(x, 18, 2 * k) >= bellReq(k, hole(x, 18, 2 * k + 1)) && add(4, `${b[k]} The Bell`, k ? 'An instant opal.' : 'Random bonus levels.'));
  if (hole(x, 11, 8) >= denNeed(x)) add(2, 'Enter the Dawg Den for an opal', 'Your best score already passes the next opal.');
  const wo = wellOpal(hole(x, 11, 9)); if (held(x, 0) >= wo) add(0, 'Trade Gravel for an opal', `It costs ${x.fmt(wo)}.`);
  const g = grotto(x); if (g.k >= g.need) add(8, 'Fight the Monarch', `The kill count is met. HP about ${x.fmt(g.hp)}.`);
  const t = temple(x); if (t.t >= t.ci) add(14, 'Buy Illuminate in The Temple', `${x.fmt(t.t)} torches, it costs ${x.fmt(t.ci)}.`); else if (t.t >= 20) add(14, 'Search for the Centurion', `${pc(100 * t.ch)} chance, costs ${x.fmt(t.sp)} of ${x.fmt(t.t)} torches.`);
  const fo = fountOpal(x); if (fo.have >= fo.cost) add(15, 'Buy the Fountain opal', `It costs ${x.fmt(fo.cost)} ${RES[30 + fo.type]}.`);
  mons(x).filter((m) => m.open && m.full).forEach((m) => add(m.cv, `Play the Monument of ${m.n}`, `Its reward multiplier is ${m.multi.toFixed(1)}x or more and has left its fast phase (${hrs(m.lin)}).`));
  const sl = hole(x, 11, 22); if (sl >= 1000) add(5, 'Strum The Harp', `${Math.round(sl)}% power stored.`);
  const req = schems(x).filter((q) => q.state === 'ready');
  if (req.length) r.push([1, `Build ${many(req.length, 'schematic')} at Kaipu`, req.slice(0, 5).map((q) => q.n).join(', ') + '.']);
  if (sel === 3) add(4, 'The Bell is charging Renew', 'Switch it to Ring or Ping unless you want a reset.');
  return r;
};
const schemCount = (lv) => Math.min(105, Math.round(1 + 3 * lv + Math.floor(lv / 5)));
const schems = (x) => {
  const n = schemCount(hole(x, 1, 1)), disc = Math.max(0.01, 0.85 ** hole(x, 21, 5));
  return SCH_ORDER.map((i, o) => {
    const [res, base, flat] = SCH[i] || [0, 0, 1], on = hole(x, 13, i) > 0, cost = disc * (flat ? base : res < 10 ? 50 * 1.28 ** (o + Math.floor(o / 2.7)) : res < 20 ? 50 * 1.28 ** (o - 16 + Math.floor((o - 16) / 2.7)) * 1.23 ** Math.min(Math.max(0, (o - 16) / 2), 14) : 40 * 1.34 ** (o - 54 + Math.floor((o - 54) / 2.7)) * 1.26 ** Math.min(Math.max(0, (o - 54) / 2), 14));
    const c = x.C.schematics?.[i] || {}, seen = o < n && hole(x, 1, 1) > 0;
    return { i, o, res, cost, on, seen, n: c.name || `Schematic ${i}`, d: (c.desc || '').replace(/Total [Bb]onus.*$/i, '').replace(/[{}$#]/g, 'N').replace(/\s+/g, ' ').trim().replace(/[.!]+$/, ''), have: held(x, res), state: on ? 'done' : !seen || !cave(x, [0, 5, 10, 15][Math.min(3, Math.floor(res / 10))]) ? 'locked' : held(x, res) >= cost ? 'ready' : 'next' };
  });
};
const inst = (x, i) => {
  // status of cavern i on its tile
  const L = layers(x).find((l) => l.cv === i), M = mons(x).find((m) => m.cv === i);
  if (L) return { cur: Math.min(L.have, L.req), goal: L.req, ready: L.have >= L.req && left(x) > 0, note: `Layer ${L.lv + 1}. Aim for ${x.fmt(L.eff)} ${L.act} efficiency.` };
  if (M) return { bottom: `${M.multi.toFixed(1)}x`, ready: M.full, note: `Reward multiplier now. ${x.fmt(M.hours)} AFK hours. Opal chance ${pc(100 * M.oc)}.` };
  if (i === 0) { const c = wellOpal(hole(x, 11, 9)); return { cur: Math.min(held(x, 0), c), goal: c, ready: held(x, 0) >= c, note: 'Gravel toward the next opal.' }; }
  if (i === 2) return { cur: hole(x, 11, 8), goal: denNeed(x), ready: hole(x, 11, 8) >= denNeed(x), note: 'Best score toward the next opal.' };
  if (i === 4) { const s = Math.max(0, Math.min(3, hole(x, 11, 19))), q = bellReq(s, hole(x, 18, 2 * s + 1)); return { cur: Math.min(hole(x, 18, 2 * s), q), goal: q, ready: hole(x, 18, 2 * s) >= q, note: `Charging ${['Ring', 'Ping', 'Clean', 'Renew'][s]}.` }; }
  if (i === 5) return { bottom: `${x.fmt(hole(x, 11, 22))}%`, ready: hole(x, 11, 22) >= 1000, note: `Harp power. Tuned to ${RES[10 + Math.max(0, Math.min(9, hole(x, 11, 21)))]}.` };
  if (i === 6) return { bottom: many(Math.floor(hole(x, 11, 25)), 'wish').replace('wishs', 'wishes').slice(0, 8), ready: hole(x, 11, 25) >= Math.min(...WISH.map((_, k) => (k === 9 || k === 11 ? 1e9 : wishCost(x, k)))), note: 'Wishes held.' };
  if (i === 8) { const g = grotto(x); return { cur: Math.min(g.k, g.need), goal: g.need, ready: g.k >= g.need, note: `Kills to challenge the Monarch. Colonies cleared: ${g.n}.` }; }
  if (i === 10) return { cur: jarList(x).length, goal: 120, ready: jarList(x).length >= 120, note: 'Jars on the shelf.' };
  if (i === 13) { const g = gambit(x); return { bottom: g.ready ? 'attempt' : 'used', ready: g.ready, note: `At least ${x.fmt(g.pts)} points.` }; }
  if (i === 14) { const t = temple(x); return { bottom: `${x.fmt(t.t)} lit`, ready: t.t >= t.ci || t.t >= 20, note: `Torches held. Sanctums cleared: ${t.layer}.` }; }
  if (i === 15) { const f = fountOpal(x); return { cur: Math.min(f.have, f.cost), goal: f.cost, ready: f.have >= f.cost, note: 'Coins toward the next opal.' }; }
  return { bottom: many(x.sum(Array.from({ length: 23 }, (_, k) => x.num(x.o[630 + k]))), 'LV').replace('LVs', 'LVs'), note: 'Cove upgrade levels.' };
};
const holeLocked = () => locked('Reach The Hole in World 5', 'It is a map past The Killer Roundabout. Talk to Polonai there and put your first opals into him.');
const HOLE_PLACE = (x) => ({ type: 'places', title: 'Where it is', items: [{ map: 216, name: 'The Hole', state: inHole(x) ? 'open' : 'locked', note: 'Door from The Killer Roundabout. The teleport is free with the Cavern Porting schematic.' }] });

const caverns = {
  id: 'caverns', name: 'The Caverns', world: 5, icon: 'HoleGshape0', tagline: '18 caverns, five villagers, one opal economy', books: ['tome:93', 'tome:92'],
  how: [
    { title: 'Opals drive it all', icon: 'EquipmentRings18', text: 'Opals invested in a villager are his EXP per hour. Explorer levels open caverns, the other four open upgrades. The Lamp wish Another Try lets you take all opals back.' },
    { title: 'Where opals come from', icon: 'EquipmentStatues3', text: 'Well trades, broken layers, Den score, Bell pings, Harp strings, Lamp wishes, Monarch kills, monuments, Tall Jars, Gambit points, the Centurion, the Fountain and the Cove. Each one gets dearer, so rotate.' },
    { title: 'Daily round', icon: 'GalaxyA4', text: 'Gambit attempt, Lamp wishes, up to 6 shared layer breaks, ring or ping the Bell, break jars, strum the Harp, spend torches. Then leave skillers and monument sitters AFK.' },
    { title: 'Monuments wait', icon: 'StampA1', text: 'A monument\'s reward multiplier grows about 1x per 20 hours for days, then slows. Play each one when its fast phase ends for bonuses. Each story also rolls an opal, so playing more often trades bonus size for opals.' },
    { title: 'Split of opals', icon: 'EquipmentStatues29', text: 'Opal Enthusiasm pays for every 10th opal in one villager, Equal Spread for every 5 in your lowest one. So move opals in steps of 10 and keep the lowest villager on a multiple of 5.' },
    { title: 'Blinding Lantern', icon: 'Quest90', text: 'Each one gives 2 hours of all cavern progress and villager EXP, 12 a day at most. They cost gems, so use the ones you are given.' },
    { title: 'Caverns 16 to 18', icon: 'CardsH17', text: 'Explorer 16 opens the Fountain, 17 the Bottomless Trench, 18 Crystal Glunko Cove. The price in EXP jumps 3.4x per level after 12, so this is a long opal goal.' },
  ],
  summary(x) {
    if (!inHole(x)) return { headline: 'Locked', sub: 'The Hole, past The Killer Roundabout in W5', locked: true };
    const n = Math.min(18, hole(x, 1, 0)), t = todo(x).length;
    return { headline: `${n} of 18 caverns`, sub: t ? `${many(t, 'thing')} to do right now` : `${x.sum(x.s.Holes?.[7])} opals found`, cur: n, goal: 18 };
  },
  build(x) {
    if (!inHole(x)) return holeLocked();
    const blocks = [], t = todo(x), n = Math.min(18, hole(x, 1, 0)), low = VILL.map((_, i) => hole(x, 3, i)).filter((_, i) => hole(x, 1, i) > 0);
    blocks.push({ type: 'stats', items: [{ label: 'Caverns open', value: `${n} / 18`, tone: 'gold' }, { label: 'Opals found in caverns', value: x.sum(x.s.Holes?.[7]) }, { label: 'Opals invested', value: x.sum(x.s.Holes?.[3]) }, { label: 'Villager levels', value: x.sum(x.list(x.s.Holes?.[1]).slice(0, 5)) }, { label: 'Layers broken', value: x.sum(layers(x).map((l) => l.lv)), sub: `${left(x)} of 6 breaks left` }, { label: 'Lowest villager opals', value: low.length ? Math.min(...low) : 0, sub: low.length && Math.min(...low) % 5 ? `${5 - (Math.min(...low) % 5)} more for Equal Spread` : 'on a step of 5' }] });
    blocks.push(t.length ? { type: 'tiles', title: 'Ready now', size: 'l', items: t.slice(0, 12).map(([c, name, note]) => ({ name, icon: CAV_ICON[c] || 'EquipmentStatues29', state: 'ready', note: `${CAV[c] || 'Village'}: ${note}` })) } : { type: 'tips', items: [{ title: 'Nothing is waiting', text: 'Park skillers in the layer caverns and others at a monument.' }] });
    if (t.length) blocks.push({ type: 'steps', title: 'The round, in order', items: t.slice(0, 12).map(([c, title, text]) => ({ title, text: `${CAV[c] || 'Village'}. ${text}`, state: 'ready' })) });
    blocks.push({ type: 'tiles', title: 'All caverns', note: 'Badge is opals found there. The bar is the way to the next opal or action.', size: 'l', items: CAV.map((name, i) => {
      if (i >= n) return { name: `${i + 1}. ${name}`, icon: CAV_ICON[i], state: i === n ? 'next' : 'locked', ...(i === n ? { cur: Math.min(hole(x, 2, 0), villReq(n, 0)), goal: villReq(n, 0) } : { bottom: `EXP ${i + 1}`.replace('EXP', 'LV') }), note: `${CAV_HOW[i]} Opens at Explorer LV ${i + 1}.` };
      const s = inst(x, i);
      return { name: `${i + 1}. ${name}`, icon: CAV_ICON[i], top: hole(x, 7, i) || '', bottom: s.bottom, cur: s.cur, goal: s.goal, state: s.ready ? 'ready' : 'open', note: `${CAV_HOW[i]} ${s.note}` };
    }) });
    const opal = [0, 1, 7, 11, 16, 2, 8, 15].filter((i) => cave(x, i)).map((i) => ({ i, ...inst(x, i) })).filter((s) => s.goal);
    if (cave(x, 4)) opal.push({ i: 4, cur: hole(x, 18, 2), goal: bellReq(1, hole(x, 18, 3)), note: `Ping bar.${hole(x, 11, 19) === 1 ? ' Charging now.' : ' Only charges while Ping is selected.'}` });
    blocks.push({ type: 'bars', title: 'Next opal in each cavern, closest first', items: opal.map((s) => ({ label: CAV[s.i], icon: CAV_ICON[s.i], cur: Math.min(s.cur, s.goal), goal: s.goal, note: s.note, state: s.cur >= s.goal ? 'ready' : 'open' })).sort((a, b) => b.cur / b.goal - a.cur / a.goal) });
    const chance = mons(x).filter((m) => m.open).map((m) => [CAV[m.cv], pc(100 * m.oc), 'Per story, shown before luck from elsewhere']);
    if (cave(x, 10)) chance.push([CAV[10], pc(100 * Math.min(1, 0.25 * 0.43 ** hole(x, 7, 10) * (1 + jarB(x, 2) / 100) * (1 + jarB(x, 14) / 100) * (1 + jarB(x, 27) / 100))), 'Per single Tall Jar, at least']);
    if (cave(x, 14)) chance.push([CAV[14], pc(100 * temple(x).ch), `Per search now, costs ${x.fmt(temple(x).sp)} torches`]);
    if (chance.length) blocks.push({ type: 'table', title: 'Opals by chance', cols: ['Cavern', { label: 'Chance', num: true }, 'For'], rows: chance });
    const used = new Set(), ls = layers(x).filter((l) => l.open).sort((a, b) => (b.t === 3 ? -1 : 0) - (a.t === 3 ? -1 : 0) || a.lv - b.lv);
    blocks.push({ type: 'chars', title: 'Who to send to the layer caverns', note: 'Best skill level first, one cavern each. Check the efficiency the cavern shows in your skilling preset.', items: ls.map((l) => { const c = best(x, l.skill, used); if (c) used.add(c.i); return c && { i: c.i, who: c.name, text: `${l.name}: ${l.act} LV ${c.lv(l.skill)}`, note: `Layer ${l.lv + 1}, ${x.fmt(l.have)} of ${x.fmt(l.req)}. Needs ${x.fmt(l.eff)} efficiency to be at full speed.`, state: l.have >= l.req ? 'ready' : 'next' }; }) });
    const where = x.chars.map((c) => ({ c, cv: x.num(x.s.Holes?.[0]?.[c.i], -1), now: x.num(x.s[`CurrentMap_${c.i}`], -1) === 216 })), inside = where.filter((q) => q.now);
    if (inside.length) blocks.push({ type: 'chars', title: 'Who is in The Hole now', note: 'Monument hours and layer bars only grow for the caverns these characters stand in.', items: inside.map((q) => ({ i: q.c.i, who: q.c.name, text: CAV[q.cv] || 'Camp', state: 'done' })) });
    else blocks.push({ type: 'tips', items: [{ title: 'Nobody is in The Hole right now', tone: 'warn', text: `Layer bars and monument AFK hours stand still. When a character is free, park the skillers above in their layer cavern and spares at a monument. Last caverns visited: ${where.filter((q) => q.cv >= 0).map((q) => `${q.c.name} ${CAV[q.cv] || 'camp'}`).slice(0, 6).join(', ') || 'none'}.` }] });
    blocks.push(HOLE_PLACE(x));
    return { blocks };
  },
  sources: ['https://idleon.wiki/wiki/Hole', 'https://www.digitaltq.com/wiki/idleon/the-caverns'],
};

const village = {
  id: 'cavern-village', name: 'Cavern Villagers', world: 5, icon: 'EquipmentStatues29', tagline: 'Schematics, majiks, measurements, studies', books: [],
  how: [
    { title: 'Find them first', icon: 'EquipmentStatues29', text: 'Kaipu is hidden in The Motherlode, Cosmo in The Bell, Minau in The Lamp, Bolaia in The Evertree. Click them there to rescue them, then give them opals at the camp.' },
    { title: 'Schematics', icon: 'Quest68', text: 'Kaipu shows 3 new ones per level. Each is paid once in one resource: sediment from The Well, notes from The Harp, rupies from The Jar, coins from The Fountain. The Lamp wish A Moderate Discount cuts 15% each time.' },
    { title: 'Majik', icon: 'GalaxyA4', text: 'One point per Cosmo level, three pages: caverns, villagers, the rest of the game. Cosmo, Enhance! raises the caps. Reset them with the Lamp wish Another Try.' },
    { title: 'Measurements', icon: 'StampA13', text: 'Levels cost a cavern resource and have a multiplier from an account stat. So you can raise a measurement by levels or by the stat named next to it.' },
    { title: 'Studies', icon: 'StampA13', text: 'Bolaia studies one cavern at a time, and its neighbours too with the Peripheral Vision superbit. Each level has a rising requirement, so switch when one gets slow.' },
  ],
  summary(x) {
    if (!inHole(x)) return { headline: 'Locked', sub: 'Open The Hole in World 5', locked: true };
    const s = schems(x), on = s.filter((q) => q.on).length, rd = s.filter((q) => q.state === 'ready').length;
    return { headline: `${on} schematics built`, sub: rd ? `${many(rd, 'schematic')} you can build now` : `Villager levels ${x.sum(x.list(x.s.Holes?.[1]).slice(0, 5))}`, cur: on, goal: 105 };
  },
  build(x) {
    if (!inHole(x)) return holeLocked();
    const blocks = [], s = schems(x), ready = s.filter((q) => q.state === 'ready'), near = s.filter((q) => q.state === 'next').sort((a, b) => b.have / b.cost - a.have / a.cost), steps = [];
    const miss = VILL.findIndex((_, i) => hole(x, 1, i) < 1);
    if (miss > 0) steps.push({ title: `Rescue ${VILL[miss][0]}, the ${VILL[miss][1]}`, state: 'ready', text: `${VILL[miss][0]} ${VILL[miss][2]}. Click the villager there.` });
    const up = grownVill(x); if (up.length) steps.push({ title: up.length === 1 ? `Level up ${VILL[up[0]][0]}` : `Level up ${up.length} villagers`, state: 'ready', text: `${up.map((i) => `${VILL[i][0]}: ${x.fmt(hole(x, 2, i))} of ${x.fmt(villReq(hole(x, 1, i), i))} EXP`).join(', ')}.` });
    if (ready.length) steps.push({ title: `Build ${ready.slice(0, 4).map((q) => q.n).join(', ')}`, state: 'ready', text: 'You hold enough of the resource.' });
    else if (near.length) steps.push({ title: `Save for ${near[0].n}`, state: 'next', text: `${x.fmt(near[0].have)} of ${x.fmt(near[0].cost)} ${RES[near[0].res]}, from ${resFrom(near[0].res)}. ${near[0].d}.` });
    const hidden = s.find((q) => !q.seen);
    if (hidden) steps.push({ title: 'More schematics need Kaipu levels', state: 'open', text: `Next one after LV ${hole(x, 1, 1)}: ${hidden.n}.` });
    const spent = [4, 5, 6].reduce((t, k) => t + x.sum(x.s.Holes?.[k]), 0), free = hole(x, 1, 2) - spent;
    if (free > 0) steps.push({ title: `Spend ${many(free, 'Majik point')} at Cosmo`, state: 'ready', text: 'Pick from the tiles below.' });
    const mm = MEAS.map(([n, res, stat], i) => { const lv = hole(x, 22, i), cost = (250 + 50 * lv) * 1.6 ** (i - 6 * Math.floor(i / 10)) * 1.1 ** lv; return { n, res, stat, i, lv, cost, open: hole(x, 1, 3) > i, have: held(x, res) }; }), mr = mm.filter((m) => m.open && m.have >= m.cost);
    if (mr.length) steps.push({ title: `Buy ${many(mr.length, 'measurement')} at Minau`, state: 'ready', text: mr.slice(0, 5).map((m) => `${m.n} (${x.fmt(m.cost)} ${RES[m.res]})`).join(', ') + '.' });
    const act = hole(x, 1, 4) >= 1 ? hole(x, 11, 61) : -1, stu = STUDY.map(([n, d, per], i) => ({ n, d, per, i, lv: hole(x, 26, i), cur: hole(x, 27, i), req: 4e3 * 1.25 ** hole(x, 26, i) * 1.5 ** Math.floor(i / 5), open: cave(x, i) && hole(x, 1, 4) >= 1 }));
    if (act >= 0) steps.push({ title: `Bolaia is studying ${CAV[act] || 'nothing'}`, state: 'open', text: `${bit(x, 43) ? 'Peripheral Vision also studies the caverns next to it. ' : 'The Peripheral Vision superbit would study its neighbours too. '}Cheapest next levels: ${stu.filter((q) => q.open).sort((a, b) => a.req - a.cur - (b.req - b.cur)).slice(0, 3).map((q) => `${CAV[q.i]} (${x.fmt(Math.max(0, q.req - q.cur))} left)`).join(', ')}.` });
    blocks.push({ type: 'steps', title: 'What to do here now', items: steps });
    blocks.push({ type: 'bars', title: 'Villagers', items: VILL.map(([n, role, at, gives], i) => { const lv = hole(x, 1, i), q = villReq(Math.max(1, lv), i); return { label: `${n} LV ${lv}`, icon: 'EquipmentStatues29', cur: Math.min(hole(x, 2, i), q), goal: q, note: lv ? `${role}: ${gives}. ${many(hole(x, 3, i), 'opal')} invested, ${hole(x, 3, i) % 10 ? `${10 - (hole(x, 3, i) % 10)} more for Opal Enthusiasm` : 'on a step of 10'}.` : `Not rescued: ${n} ${at}.`, state: lv && hole(x, 2, i) >= q ? 'ready' : lv ? 'open' : 'locked' }; }) });
    if (near.length || ready.length) blocks.push({ type: 'recipes', title: 'Schematics you can see but have not built', items: [...ready, ...near].slice(0, 12).map((q) => ({ name: q.n, icon: CAV_ICON[[0, 5, 10, 15][Math.min(3, Math.floor(q.res / 10))]], state: q.state, note: `${q.d.slice(0, 150)}${q.d.length > 150 ? '...' : ''}`, parts: [{ name: `${RES[q.res]}, ${resFrom(q.res)}`, icon: CAV_ICON[[0, 5, 10, 15][Math.min(3, Math.floor(q.res / 10))]], qty: q.cost, have: q.have }] })) });
    blocks.push({ type: 'tiles', title: 'All schematics, in unlock order', size: 's', items: s.map((q) => ({ name: q.n, icon: CAV_ICON[[0, 5, 10, 15][Math.min(3, Math.floor(q.res / 10))]], state: q.state, bottom: q.on ? '' : x.fmt(q.cost), note: `${q.d.slice(0, 160)}. Cost ${x.fmt(q.cost)} ${RES[q.res]}${q.seen ? '' : '. Needs more Kaipu levels'}` })) });
    blocks.push({ type: 'tiles', title: 'Majik', note: `${spent} of ${hole(x, 1, 2)} points placed.`, size: 'm', items: MAJIK.flatMap((g, k) => g.map(([n, d, m], i) => { const lv = hole(x, 4 + k, i); return { name: n, icon: ['EquipmentStatues3', 'EquipmentStatues29', 'GalaxyA4'][k], cur: lv, goal: m + 1, state: lv > m ? 'done' : free > 0 ? 'ready' : 'open', note: `${['Caverns', 'Villagers', 'Rest of the game'][k]}. ${d.replace(/Total Bonus.*$/, '').replace(/:\.\s*Y\.\s*Z/, '').replace(/[{}|$]/g, 'N').replace(/[.!\s]+$/, '').slice(0, 130)}${k === 2 && i === 0 ? '. Choose the gods with the Divinity page' : ''}` }; })) });
    blocks.push({ type: 'table', title: 'Measurements', note: 'Raise the stat on the right to multiply the bonus for free.', cols: ['Bonus', { label: 'LV', num: true }, 'Next level', 'Grows with'], rows: mm.map((m) => [m.open ? m.n : { text: `${m.n} (Minau LV ${m.i + 1})`, tone: 'warn' }, m.lv, { text: `${x.fmt(m.cost)} ${RES[m.res]} (${x.fmt(m.have)})`, tone: m.open && m.have >= m.cost ? 'good' : '' }, m.stat]) });
    blocks.push({ type: 'tiles', title: 'Studies', note: 'Badge is the level. The bar is the way to the next one.', size: 'l', items: stu.slice(0, 18).map((q) => ({ name: CAV[q.i], icon: CAV_ICON[q.i], top: q.lv ? `LV ${q.lv}` : '', cur: Math.min(q.cur, q.req), goal: q.req, state: !q.open ? 'locked' : q.i === act ? 'next' : 'open', note: `${q.d.replace(/[{}]/g, 'N').replace(/[.!]+$/, '')}. ${q.per} per level${q.i === act ? '. Being studied now' : ''}` })) });
    return { blocks };
  },
  sources: ['https://idleon.wiki/wiki/Hole', 'https://www.digitaltq.com/wiki/idleon/the-hole'],
};

const resources = {
  id: 'cavern-resources', name: 'Well, Harp, Bell and Lamp', world: 5, icon: 'Quest68', tagline: 'Also Den, Grotto, Gambit and Temple', books: ['tome:83'],
  how: [
    { title: 'The Well', icon: 'Quest68', text: 'Click a bucket to choose its sediment. Clear the rock layer to find the next one. Turn on bar expansion: a full bar loses sediment but holds 1.5x more for good, and Expander Extravaganza adds bucket speed per expansion.' },
    { title: 'The Harp', icon: 'Quest31', text: 'Strum with a lot of power stored. A strings make every note, F strings the tuned note and its neighbours, G strings give EXP, D strings can find an opal. Variety Effect adds 30% per different string.' },
    { title: 'The Bell', icon: 'NPCtoken33', text: 'Only the selected action charges. Ring for bonus levels most of the time, switch to Ping when its bar is close. Improvement methods are paid in coins, Mythril, bits, Eighth Notes, particles and Turquoise Rupies.' },
    { title: 'The Lamp', icon: 'GalaxyA4', text: 'More Wishes opens new kinds. Then the opal wish, Infinite Resources and the World wishes, all permanent. Raise daily wishes with the Lamp study, Bell ring bonus, Wishy Washy and its measurement.' },
    { title: 'Den and Grotto', icon: 'NPCtoken13', text: 'The Den is an active run: charge amplifiers for a score multiplier, as high as your character survives. Grotto kills are AFK: one killer on Gloomies, then one fight with the Monarch per opal.' },
    { title: 'The Gambit', icon: 'ClassIcons59', text: 'Six Summoning challenges, one attempt a day. Points come from survival time, 200 per second (King 100), plus extra every 10 and 60 seconds. Best time counts, so replay the shortest run.' },
    { title: 'The Temple', icon: 'Quest94', text: 'Ancient Golems drop torches. Illuminate first when you can pay: it raises every later search. A search spends a quarter of your torches and only their logarithm counts, so do not hoard.' },
  ],
  summary(x) {
    if (!inHole(x)) return { headline: 'Locked', sub: 'Open The Hole in World 5', locked: true };
    const d = x.list(x.s.Holes?.[9]).reduce((t, v) => t + Math.max(0, Math.ceil(x.lavaLog(v))), 0), t = todo(x).filter((q) => [0, 2, 4, 5, 6, 8, 13, 14].includes(q[0])).length;
    return { headline: `${d} resource digits`, sub: t ? `${many(t, 'thing')} ready here` : 'Nothing waiting here' };
  },
  build(x) {
    if (!inHole(x)) return holeLocked();
    const blocks = [], t = todo(x).filter((q) => [0, 2, 4, 5, 6, 8, 13, 14].includes(q[0]));
    blocks.push(t.length ? { type: 'steps', title: 'What to do here now', items: t.map(([c, title, text]) => ({ title, text: `${CAV[c]}. ${text}`, state: 'ready' })) } : { type: 'tips', items: [{ title: 'Nothing waiting here', text: 'Check the Bell charge and the Grotto kills tomorrow.' }] });
    const bk = x.list(x.s.Holes?.[10]).slice(0, 1 + [3, 4, 5, 6, 7, 8, 9, 10, 11].filter((k) => hole(x, 13, k)).length).map((v) => x.num(v));
    const rock = Array.from({ length: 10 }, (_, i) => i).find((i) => hole(x, 9, i) < 0);
    blocks.push({ type: 'tiles', title: 'The Well', note: `${many(bk.length, 'bucket')}, bar expansion ${hole(x, 11, 10) ? 'on' : 'off'}.${rock != null ? ` Rock still covers ${RES[rock]}.` : ''} Badge is buckets on it, bar is how full it is.`, size: 'm', items: RES.slice(0, 10).map((n, i) => { const v = hole(x, 9, i), mx = 100 * 1.5 ** hole(x, 8, i) * (1 + SED_MULT[i] / 100), k = bk.filter((b) => b === i).length; return { name: n, icon: 'Quest68', top: k ? `x${k}` : '', cur: Math.max(0, v), goal: mx, state: v < 0 ? 'locked' : k ? 'next' : v >= mx ? 'ready' : 'open', note: v < 0 ? `Rock layer, ${x.fmt(-v)} to clear. Put buckets on it` : `${x.fmt(v)} held, ${many(hole(x, 8, i), 'expansion')}` }; }) });
    if (cave(x, 5)) {
      const known = Math.min(10, hole(x, 11, 20) + 1), tune = hole(x, 11, 21), cost = 150 * (1 + hole(x, 11, 20)) ** 1.5 * 4.5 ** hole(x, 11, 20), slots = Math.min(15, 1 + hole(x, 4, 1) + [32, 33, 34, 35, 36].filter((k) => hole(x, 13, k)).length), str = x.list(x.s.Holes?.[20]).slice(0, slots).map((v) => x.num(v)), S = ['C', 'D', 'E', 'F', 'G', 'A', 'B'], uniq = new Set(str).size;
      const low = Array.from({ length: known }, (_, i) => i).sort((a, b) => held(x, 10 + a) - held(x, 10 + b))[0];
      blocks.push({ type: 'tiles', title: 'The Harp', note: `Power ${x.fmt(hole(x, 11, 22))}%. ${many(slots, 'string')}: ${str.map((v) => S[v] || '?').join(' ')}. Smallest pile: ${RES[10 + low]}.${hole(x, 13, 38) ? ` Variety Effect now +${30 * uniq}%, each other string kind adds 30%.` : ''}`, size: 'm', items: RES.slice(10, 20).map((n, i) => ({ name: n, icon: 'Quest31', top: i === tune ? 'tuned' : '', bottom: x.fmt(held(x, 10 + i)), state: i >= known ? (i === known ? 'next' : 'locked') : i === low ? 'next' : i === tune ? 'ready' : 'done', note: i < known ? `${x.fmt(held(x, 10 + i))} held` : i === known ? `Buy it at the Harp for ${x.fmt(cost)} ${RES[9 + i]}` : 'Buy the notes before it first' })) });
      blocks.push({ type: 'tiles', title: 'Harp strings', note: 'They level by being plucked.', size: 's', items: ['Tuned note', 'Opal chance', 'Harp power per hour', 'Tuned note and neighbours', 'String EXP', 'Every note you know'].map((d, i) => ({ name: `${S[i]} string`, icon: 'Quest31', bottom: hole(x, 19, 2 * i) ? `LV ${hole(x, 19, 2 * i)}` : '', state: hole(x, 19, 2 * i) > 0 || i < 2 ? 'done' : 'locked', note: `${d}. On the harp now: ${str.filter((v) => v === i).length}` })) });
    }
    if (cave(x, 4)) {
      blocks.push({ type: 'bars', title: 'The Bell', note: `Charging: ${['Ring', 'Ping', 'Clean', 'Renew'][hole(x, 11, 19)] || 'Ring'}.`, items: ['Ring, random bonus levels', 'Ping, an opal', 'Clean, new improvement method', 'Renew, resets ring bonuses'].map((n, k) => { const q = bellReq(k, hole(x, 18, 2 * k + 1)); return { label: n, cur: Math.min(hole(x, 18, 2 * k), q), goal: q, icon: k === 1 ? 'EquipmentRings18' : 'NPCtoken33', note: k < 2 ? `Used ${hole(x, 18, 2 * k + 1)} times` : k === 2 ? `${Math.min(6, hole(x, 18, 5) + 1)} of 6 methods known` : 'Leave this alone unless you want to start over', state: k < 2 && hole(x, 18, 2 * k) >= q ? 'ready' : 'open' }; }) });
      const pay = [['coins', coins(x)], ['Mythril', held(x, 3)], ['bits', x.num(x.s.Gaming?.[0])], ['Eighth Notes', held(x, 14)], ['particles', x.num(x.s.Divinity?.[39])], ['Turquoise Rupies', held(x, 25)]], to = ['Ring', 'Clean', 'Ring', 'Ping', 'Ring', 'Ring'];
      blocks.push({ type: 'tiles', title: 'Bell improvement methods', size: 'm', items: pay.map(([n, v], k) => { const l = hole(x, 16, k), c = BELL_COST[k] * (k === 0 ? 1.25 : k === 2 ? 1.5 : 1.1) ** l, kn = k <= hole(x, 18, 5); return { name: `${to[k]}, paid in ${n}`, icon: 'NPCtoken33', top: `LV ${l}`, bottom: x.fmt(c), state: !kn ? 'locked' : v >= c ? 'ready' : 'open', note: kn ? `Next level ${x.fmt(c)} ${n}, you have ${x.fmt(v)}` : 'Clean the bell to unlock it' }; }) });
      blocks.push({ type: 'tiles', title: 'Bell ring bonuses', size: 's', items: BELL_BON.map(([n, per], k) => ({ name: n, icon: 'NPCtoken33', top: hole(x, 17, k) ? `LV ${hole(x, 17, k)}` : '', bottom: `+${x.fmt(per * hole(x, 17, k))}%`, state: k === 6 && !cave(x, 15) ? 'locked' : 'done', note: `${per}% per level` })) });
    }
    if (cave(x, 6)) blocks.push({ type: 'tiles', title: 'Lamp wishes', note: `Wishes held: ${x.fmt(hole(x, 11, 25))}. Below each is the price.`, size: 'm', items: WISH.map(([n, d], i) => { const c = wishCost(x, i), off = i === 9 || i === 11; return { name: n, icon: 'GalaxyA4', top: hole(x, 21, i) ? `x${hole(x, 21, i)}` : '', bottom: off || c > 9999 ? 'none' : c, state: off ? 'locked' : c > 9999 ? 'done' : hole(x, 11, 25) >= c && ![1, 3].includes(i) ? 'ready' : 'open', note: `${['Opens new kinds of wish', 'Reset Majik, opals, collectible enchants or Summoning doublers', 'One opal per wish, dearer each time', '12 hours for one monument', 'Cooking speed, shiny and breeding rate, lab EXP', '15% off the next schematics', 'Sailing loot, bits, divinity points', 'Well, harp, jar and fountain gains', 'Crop evolution, stealth, essence', 'Not in the game yet', 'World 7 bonus', 'Not in the game yet'][i]}.` }; }) });
    const bars = [], g = grotto(x), tm = temple(x);
    if (cave(x, 2)) bars.push({ label: 'Dawg Den best score', icon: 'NPCtoken13', cur: hole(x, 11, 8), goal: denNeed(x), note: `Score for the next opal. Amplifier charges: ${x.sum(x.list(x.s.Holes?.[12]).slice(0, 8))}.` });
    if (cave(x, 8)) bars.push({ label: 'Gloomie kills', icon: 'CardsH15', id: 'monster:caveB', cur: Math.min(g.k, g.need), goal: g.need, note: `Then the Monarch, about ${x.fmt(g.hp)} HP. ${study(x, 8) ? `Each kill counts ${(1 + study(x, 8) / 100).toFixed(2)}x.` : ''}` });
    if (cave(x, 14)) bars.push({ label: 'Torches for Illuminate', icon: 'Quest94', id: 'monster:caveC', cur: Math.min(tm.t, tm.ci), goal: tm.ci, note: `Search now: ${pc(100 * tm.ch)} for ${x.fmt(tm.sp)} torches. Amplify costs ${x.fmt(tm.ca)}.` });
    blocks.push({ type: 'bars', title: 'Den, Grotto and Temple', items: bars });
    if (cave(x, 2)) blocks.push({ type: 'tiles', title: 'Den amplifiers', note: 'Charges set for your last run. More charge means more score and nastier hounds.', size: 's', items: AMPS.map(([n, d], k) => ({ name: n, icon: 'NPCtoken13', cur: hole(x, 12, k), goal: [100, 100, 20, 100, 30, 20, 24, 40][k], state: k === 0 || hole(x, 13, 15 + k) ? 'open' : 'locked', note: k === 0 || hole(x, 13, 15 + k) ? d.replace('{', 'N') : `Build ${x.C.schematics?.[15 + k]?.name || 'its schematic'} at Kaipu` })) });
    if (cave(x, 13)) {
      const gm = gambit(x), runs = gm.runs.filter((r) => r.open).sort((a, b) => a.s - b.s);
      blocks.push({ type: 'bars', title: 'Gambit runs', note: `Daily attempt ${gm.ready ? 'unused' : 'used'} in this save. Doublers placed: ${x.list(x.s.Holes?.[28]).filter((v) => x.num(v, -1) >= 0).length}.`, items: gm.runs.map((r) => ({ label: `${r.n}'s Gambit`, icon: 'ClassIcons59', cur: Math.round(r.s), goal: Math.round(Math.max(60, ...gm.runs.map((q) => q.s))), note: r.open ? `${x.fmt(r.pts)} base points, seconds survived${r === runs[0] ? '. Shortest, replay this one' : ''}` : `Build ${x.C.schematics?.[88 + r.k]?.name || 'its schematic'} at Kaipu`, state: !r.open ? 'locked' : r === runs[0] ? 'next' : 'open' })) });
      blocks.push({ type: 'track', title: 'Gambit bonuses', note: 'Points here are a lower bound; the game adds multipliers this page cannot read.', cur: Math.floor(gm.pts), unit: 'points at least', marks: GAMBIT.map((label, i) => ({ at: Math.round(2e3 + 1e3 * (i + 1) * (1 + i / 5) * 1.26 ** i), label })) });
    }
    return { blocks };
  },
  sources: ['https://www.digitaltq.com/wiki/idleon/the-caverns', 'https://idleon.wiki/wiki/Hole'],
};

const monuments = {
  id: 'cavern-monuments', name: 'Cavern Monuments', world: 5, icon: 'StampA1', tagline: 'Bravery, Justice and Wisdom', books: [],
  how: [
    { title: 'When to play', icon: 'StampA1', text: 'Rewards are multiplied by the time since your last story: 1x per 20 hours for the fast phase, then much slower. Max Monument Rewards, Monument Mogmaxing, the Monument Infimulti superbit and the Best Story Ever Told legend talent make it longer.' },
    { title: 'Bravery', icon: 'StampA1', text: 'Throw swords; their total must beat the enemy. After a win pick one of three bonuses. Losing drops what that story earned, so choose Run Away to bank it. AFK hours raise sword damage.' },
    { title: 'Justice', icon: 'w7B9', text: 'Accept, reject or dismiss cases. Zero mental health ends it, so guard that first, then coins. Chests open at the end. AFK hours give starting coins, health and dismissals.' },
    { title: 'Wisdom', icon: 'StampB14', text: 'Flip tiles to find pairs. Attempts run out, so use Insta Matches late when the board is large. With the Wisdom study, finishing a board with none left gives you one.' },
    { title: 'AFK hours', icon: 'EquipmentStatues29', text: 'Anyone AFK at a monument adds hours, and several characters add up. Passing 1, 80, 300, 750, 2K, 5K, 10K and 24K hours gives a permanent rule bonus.' },
    { title: 'Opals', icon: 'EquipmentRings18', text: 'Each opal a monument has given halves its chance, so play the one with the fewest opals for opals, and the one with the best bonus for levels.' },
  ],
  summary(x) {
    if (!inHole(x) || !cave(x, 3)) return { headline: 'Locked', sub: 'Bravery opens at Explorer LV 4', locked: true };
    const m = mons(x).filter((q) => q.open), f = m.filter((q) => q.full);
    return { headline: f.length ? `Play ${f.map((q) => q.n).join(', ')}` : 'All still growing', sub: m.map((q) => `${q.n} ${q.multi.toFixed(1)}x`).join(', '), cur: x.sum(m.map((q) => q.hours)), goal: 72000 };
  },
  build(x) {
    if (!inHole(x)) return holeLocked();
    const ms = mons(x), op = ms.filter((m) => m.open), blocks = [];
    if (!op.length) return locked('Raise the Explorer to LV 4', 'The Monument of Bravery is cavern 4, Justice 10 and Wisdom 13.');
    blocks.push({ type: 'steps', title: 'What to do here now', items: [...op].sort((a, b) => (b.full ? 1 : 0) - (a.full ? 1 : 0) || b.multi - a.multi).map((m) => ({ title: m.full ? `Play the Monument of ${m.n}` : `Leave ${m.n} for now`, state: m.full ? 'ready' : 'open', minutes: m.full ? 15 : undefined, text: `${m.multi.toFixed(1)}x or more after ${hrs(m.sec)}. ${m.full ? 'The fast phase is over.' : `It grows fast for another ${hrs(m.lin - m.sec)}.`} Opal chance ${pc(100 * m.oc)}, ${many(m.op, 'opal')} so far.` })) });
    const tgt = op.map((m) => ({ m, nx: HOUR_AT.find((h) => h > m.hours) })).filter((q) => q.nx).sort((a, b) => a.nx - a.m.hours - (b.nx - b.m.hours))[0];
    if (tgt) blocks.push({ type: 'tips', items: [{ title: `Park spare characters at ${tgt.m.n}`, text: `${x.fmt(tgt.nx - tgt.m.hours)} hours to its next rule bonus, before Monument AFK bonuses, split over everyone there.` }] });
    op.forEach((m) => blocks.push({ type: 'track', title: `${m.n}: AFK hours`, cur: Math.floor(m.hours), unit: 'hours', marks: HOUR_AT.map((at, i) => ({ at, label: HOUR_REWARD[8 * m.t + i].replace('{~}', 'more').replace(/[$#]/, 'extra') })) }));
    op.forEach((m) => blocks.push({ type: 'tiles', title: `Monument of ${m.n} bonuses`, note: 'Bonuses with a bar have a cap and slow down as it fills. The bar shows how far.', size: 'm', items: MON.slice(10 * m.t, 10 * m.t + 10).map(([n, sc], i) => { const l = hole(x, 15, 10 * m.t + i), b = monB(x, m.t, i); return { name: n, icon: CAV_ICON[m.cv] || 'StampA13', top: `LV ${l}`.length > 8 ? `${l}` : `LV ${l}`, ...(sc >= 30 ? { cur: Math.round(1000 * (l / (250 + l))) / 10, goal: 100 } : { bottom: `+${x.fmt(b)}%` }), state: l ? (sc >= 30 && l > 2250 ? 'done' : 'open') : 'locked', note: l ? `About +${x.fmt(b)}%${sc >= 30 ? `, ${Math.round((100 * l) / (250 + l))}% of its cap` : ', no cap'}` : 'Not picked yet. Later bonuses start to appear further into a story' }; }) }));
    blocks.push(HOLE_PLACE(x));
    return { blocks };
  },
  sources: ['https://www.digitaltq.com/wiki/idleon/the-caverns', 'https://idleon.wiki/wiki/Hole'],
};

const JAR = ['Simple', 'Tall', 'Ornate', 'Great', 'Enchanted', 'Artisan', 'Epic', 'Gilded', 'Ceremony', 'Heirloom'];
const RUPIE_FROM = [[0], [0, 100], [0, 1e3], [3], [3, 1e4], [3, 5e5], [6], [6, 6e6], [6, 5e7], [9]];
const jars = {
  id: 'cavern-jars', name: 'Jars and Collectibles', world: 5, icon: 'EquipmentHats44', tagline: 'Rupies, opals and 40 collectibles', books: [],
  how: [
    { title: 'Pick what to make', icon: 'EquipmentHats44', text: 'Each slot makes one jar type over time. Big Jar Mach III and VI add slots. The shelf holds 120, so break them before it fills; with Supergiant Jars ten of a kind merge into one that pays 10x.' },
    { title: 'Jar types', icon: 'EquipmentHats44', text: 'Simple, Great and Epic give rupies. Tall can hold opals, Ornate new collectibles, Enchanted raises one you own. Artisan and Ceremony give white and dark rupies. Gilded doubles rupies of the next jar.' },
    { title: 'New rupies', icon: 'EquipmentHats44', text: 'Higher colours start dropping from the same jar once you own enough of the one before. A new jar type is paid in the rupie of your newest one.' },
    { title: 'Collectibles', icon: 'EquipmentRings18', text: 'Break Ornate Jars. Each one found makes the next rarer, and sharply so after 16. Verdant Thorns, Inferno Droplet, Collect Em All, the Lime Green colour and the Jar Jar Collectible superbit raise the odds.' },
    { title: 'Enchanting', icon: 'EquipmentRings18', text: 'Enchanted Jars add a level to a random owned collectible. Total enchant levels lower the odds, so each one matters. With the Jar study, double click a collectible to favour it.' },
    { title: 'Merge for luck', icon: 'EquipmentHats44', text: 'A merged jar also rolls its opal and enchant chance 10x harder per size, so let Tall, Ornate and Enchanted Jars merge while there is shelf space.' },
  ],
  summary(x) {
    if (!inHole(x) || !cave(x, 10)) return { headline: 'Locked', sub: 'The Jar opens at Explorer LV 11', locked: true };
    const n = COLL.filter((_, i) => hole(x, 24, i) >= 1).length, j = jarList(x).length;
    return { headline: `${n} of 40 collectibles`, sub: j >= 120 ? 'Shelf full: break jars' : `${j} of 120 jars on the shelf`, cur: n, goal: 40 };
  },
  build(x) {
    if (!inHole(x)) return holeLocked();
    if (!cave(x, 10)) return locked('Raise the Explorer to LV 11', `The Jar is cavern 11. Explorer is LV ${hole(x, 1, 0)}.`);
    const blocks = [], js = jarList(x), types = hole(x, 11, 37), inv = JAR.map((_, t) => js.filter((j) => Math.round(x.num(j?.[0], -1)) === t)), n = COLL.filter((_, i) => hole(x, 24, i) >= 1).length, ench = COLL.reduce((t, _, i) => t + Math.max(0, hole(x, 24, i) - 1), 0);
    const digits = Array.from({ length: 10 }, (_, i) => Math.ceil(x.lavaLog(held(x, 20 + i)))).reduce((a, b) => a + b, 0);
    const pNew = n ? (0.2 * (1 + jarB(x, 7) / 100) * (1 + jarB(x, 25) / 100) * (hole(x, 13, 76) ? 1.02 ** digits : 1)) / ((1 + n ** 1.9) * 1.5 ** Math.max(0, n - 16)) : 0.25;
    const pEn = (0.35 / (1 + ench ** 1.23 + 1.1 ** ench)) * [9, 18, 26, 34].reduce((m, i) => m * (1 + jarB(x, i) / 100), 1) * (hole(x, 13, 73) ? Math.max(1, 1.1 ** x.lavaLog(hole(x, 11, 39))) : 1) * (1 + study(x, 10) / 100);
    const pOp = 0.25 * 0.43 ** hole(x, 7, 10) * (1 + jarB(x, 2) / 100) * (1 + jarB(x, 14) / 100) * (1 + jarB(x, 27) / 100);
    const slots = hole(x, 13, 66) ? 3 : hole(x, 13, 63) ? 2 : 1, made = Array.from({ length: slots }, (_, k) => Math.max(0, Math.min(9, hole(x, 25, k)))), lo = Array.from({ length: types >= 9 ? 10 : RUPIE_FROM.filter((r) => r[0] <= types).length }, (_, i) => i).sort((a, b) => held(x, 20 + a) - held(x, 20 + b))[0] ?? 0, steps = [];
    if (js.length >= 120) steps.push({ title: 'Break the jars, the shelf is full', state: 'ready', minutes: 2, text: 'All 120 places are used. Break the types you are not merging.' });
    const cost = 50 * (1 + types) ** 1.5 * 4.8 ** types;
    if (types < 9) steps.push({ title: `Unlock the ${JAR[types + 1]} Jar`, state: held(x, 20 + types) >= cost ? 'ready' : 'next', text: `${x.fmt(held(x, 20 + types))} of ${x.fmt(cost)} ${RES[20 + types]}s.` });
    steps.push({ title: `Make ${JAR[RUPIE_FROM[lo][0]]} Jars for ${RES[20 + lo]}s`, state: 'next', text: `It is your smallest rupie pile (${x.fmt(held(x, 20 + lo))}). Producing now: ${made.map((m) => JAR[m]).join(', ')}.` });
    if (n < 40) steps.push({ title: 'Keep one slot on Ornate Jars', state: made.includes(2) ? 'done' : 'ready', text: `${n} of 40 collectibles found. ${hole(x, 13, 75) ? 'Both pages are open.' : 'Build Advanced Collection at Kaipu for the second page.'} Chance per single jar is at least ${pc(100 * pNew)}.` });
    if (hole(x, 26, 10) >= 1 || hole(x, 11, 62) > 0) { const k = hole(x, 11, 62); if (k >= 0 && COLL[k]) steps.push({ title: `Picked collectible: ${COLL[k][0]}`, state: 'open', text: `LV ${hole(x, 24, k)}. Change it in the collection with a double click.` }); }
    blocks.push({ type: 'stats', items: [{ label: 'Collectibles', value: `${n} / 40`, tone: 'gold' }, { label: 'Enchant levels', value: ench }, { label: 'Jars on the shelf', value: `${js.length} / 120`, tone: js.length >= 120 ? 'warn' : '' }, { label: 'New collectible', value: pc(100 * pNew), sub: 'per single Ornate Jar, at least' }, { label: 'Enchant', value: pc(100 * pEn), sub: 'per single Enchanted Jar, at least' }, { label: 'Opal', value: pc(100 * Math.min(1, pOp)), sub: 'per single Tall Jar, at least' }] });
    blocks.push({ type: 'steps', title: 'What to do here now', items: steps });
    blocks.push({ type: 'tiles', title: 'Jar types', note: 'Badge is jars on the shelf.', size: 'm', items: JAR.map((nm, t) => ({ name: `${nm} Jar`, icon: 'EquipmentHats44', top: inv[t].length || '', bottom: x.fmt(hole(x, 11, 40 + t)), state: t > types ? (t === types + 1 ? 'next' : 'locked') : made.includes(t) ? 'ready' : 'open', note: `${JAR_FX[t].replace(' {%', '')}. Broken so far ${x.fmt(hole(x, 11, 40 + t))}${inv[t].length ? `. Largest on the shelf: size ${Math.max(...inv[t].map((j) => Math.round(x.num(j?.[1])) + 1))}` : ''}${made.includes(t) ? '. Being made now' : ''}` })) });
    blocks.push({ type: 'tiles', title: 'Rupies', size: 'm', items: [...RES.slice(20, 30).map((nm, i) => { const [j, need] = RUPIE_FROM[i]; return { name: nm, icon: 'EquipmentHats44', bottom: x.fmt(held(x, 20 + i)), state: held(x, 20 + i) > 0 ? (i === lo ? 'next' : 'done') : j <= types ? 'next' : 'locked', note: `From ${JAR[j]} Jars${need ? `, once you own ${x.fmt(need)} ${RES[19 + i]}s` : ''}` }; }), { name: 'White Rupie', icon: 'EquipmentHats44', bottom: x.fmt(hole(x, 11, 38)), state: hole(x, 11, 38) > 0 ? 'done' : 'locked', note: 'From Artisan Jars. Speeds up jar making with Light Speed' }, { name: 'Dark Rupie', icon: 'EquipmentHats44', bottom: x.fmt(hole(x, 11, 39)), state: hole(x, 11, 39) > 0 ? 'done' : 'locked', note: 'From Ceremony Jars. Raises enchant odds with Dark Luck' }] });
    blocks.push({ type: 'tiles', title: 'Collectibles', note: 'Badge is the level. The last 20 need Advanced Collection at Kaipu.', size: 'm', items: COLL.map(([nm, per, d], i) => { const l = hole(x, 24, i); return { name: nm, icon: 'EquipmentRings18', top: l ? `LV ${l}` : '', bottom: l ? `+${x.fmt(l * per)}%` : '', state: l ? 'done' : i >= 20 && !hole(x, 13, 75) ? 'locked' : 'next', note: `${d.replace(/Current Rupie.*$/, '').replace(/\}x/g, 'Nx').replace(/[{}]/g, 'N').replace(/[.!\s]+$/, '')}.${l ? '' : ' Find it in Ornate Jars.'}` }; }) });
    return { blocks };
  },
  sources: ['https://www.digitaltq.com/wiki/idleon/the-caverns', 'https://idleon.wiki/wiki/Hole'],
};

const WATER = ['Blue Water', 'Yellow Water', 'Green Water'];
const COVE_NAME = ['Opal Find', 'Slop Drop', 'Reslime', 'Droplier', 'Killionaire', 'Insta-Ribbon', 'Big Hit Multkill', 'Active Drops', 'Sleepy Drops', 'One Big Blue', 'Blue Collector', 'Researchy', 'Droplier+', 'Sleepy Drops+', 'Cavernicus', 'Multikill', 'One Big Purp', 'Slop Drop+', 'Rich Get Rich', 'DeEmGe', 'Grandioso', 'Slop Drop++', 'Purp Collector', 'IDK Broh'];
const COVE_RES = (t) => Math.floor((t % 12) / 2) + 6 * Math.floor(t / 12);
const sentinel = {
  id: 'cavern-sentinel', name: 'Fountain, Trench and Cove', world: 5, icon: 'CardsH17', tagline: 'Sentinel Passages, caverns 16 to 18', books: [],
  how: [
    { title: 'Open them', icon: 'EquipmentStatues29', text: 'Explorer LV 16, 17 and 18. Put opals into Polonai in steps of 10, raise Villager EXP from monuments, Majik, measurements and the Villager Statue, and use Blinding Lanterns you are given.' },
    { title: 'Fountain coins', icon: 'PureWater', text: 'Stay AFK there. Each fill makes one random coin you own. Turn and Push ignores a coin, Greatest Desire raises one, so make and desire one coin at a time.' },
    { title: 'Fountain stacks', icon: 'PureWater', text: 'Coins stack in spaces. Collect tall stacks (Size DOES Matter pays per height) and Royal Stacks with a crown. An upgrade reaching LV 10 opens the ones behind it; the first in each water opens the next water.' },
    { title: 'Trench', icon: 'ClassIcons45', text: 'Same as the other layer caverns, with fishing and 100x the numbers. Every depth is an opal and, with Trench Coin Synergy, 1.10x all coins.' },
    { title: 'Cove basics', icon: 'CardsH17', text: 'Your own drop rate, multikill, respawn and AFK gains do not count here; the Cove upgrades rebuild them. Siege Breaker is the usual pick because of Plunderous Mobs. Active play beats AFK.' },
    { title: 'Cove order', icon: 'HoleGshape0', text: 'Opal Find for opals, Slop Drop and Droplier for drops, Reslime for respawn, Active Drops for prices. Each rarer shape opens two more upgrades. Choose one blue and one purple shape to favour.' },
  ],
  summary(x) {
    if (!inHole(x)) return { headline: 'Locked', sub: 'Open The Hole in World 5', locked: true };
    const n = hole(x, 1, 0);
    if (n < 16) return { headline: `Explorer ${n} of 16`, sub: `${x.fmt(hole(x, 2, 0))} of ${x.fmt(villReq(Math.max(1, n), 0))} EXP to the next cavern`, cur: n, goal: 16, locked: true };
    return { headline: `${Math.min(3, n - 15)} of 3 open`, sub: `${x.sum(FOUNT.flatMap((w, t) => w.map((_, i) => x.num(x.s.Holes?.[31]?.[t]?.[i]))))} fountain levels`, cur: Math.min(3, n - 15), goal: 3 };
  },
  build(x) {
    if (!inHole(x)) return holeLocked();
    const n = hole(x, 1, 0), blocks = [], steps = [], flv = (t, i) => x.num(x.s.Holes?.[31]?.[t]?.[i]);
    const fu = FOUNT.map((w, t) => w.map(([nm, b, m, cur, pre], i) => { const lv = flv(t, i), open = cave(x, 15) && (t === 0 || flv(t - 1, 0) >= 1) && (pre === -1 || flv(t, pre) >= 10 || (t === 0 && (i === 14 || i === 2) && flv(t, pre) >= 1)), cost = b === 1 ? (lv + 1) * m ** lv : b * m ** lv; return { nm, t, i, lv, cur, pre, open, cost, have: held(x, 30 + cur) }; }));
    if (n < 18) {
      const op = hole(x, 3, 0), q = villReq(Math.max(1, n), 0);
      steps.push({ title: `Raise Polonai from LV ${n} to LV ${n + 1} for ${CAV[n] || 'the next cavern'}`, state: 'next', text: `${x.fmt(hole(x, 2, 0))} of ${x.fmt(q)} EXP, ${many(op, 'opal')} invested. ${op % 10 ? `${10 - (op % 10)} more opals reach the next Opal Enthusiasm step.` : 'He is on an Opal Enthusiasm step.'} The time left is on his card in the game.` });
      if (n < 17) steps.push({ title: `Then LV ${n + 2} for ${CAV[n + 1]}`, state: 'locked', text: `It needs ${x.fmt(villReq(n + 1, 0))} EXP.` });
    }
    if (cave(x, 15)) { const can = fu.flat().filter((u) => u.open && u.have >= u.cost); steps.push(can.length ? { title: `Buy ${many(can.length, 'fountain upgrade')}`, state: 'ready', text: can.slice(0, 6).map((u) => u.nm).join(', ') + '.' } : { title: 'Let the Fountain fill', state: 'open', text: 'Nothing is affordable in this save.' }); }
    blocks.push({ type: 'steps', title: 'What to do here now', items: steps });
    const L = layers(x)[3];
    if (L.open) { const c = best(x, 4); blocks.push({ type: 'bars', title: 'Bottomless Trench', items: [{ label: `Depth ${L.lv + 1}`, icon: 'ClassIcons45', cur: Math.min(L.have, L.req), goal: L.req, state: L.have >= L.req ? 'ready' : 'open', note: `Aim for ${x.fmt(L.eff)} fishing efficiency. Best fisher: ${c ? `${c.name} LV ${c.lv(4)}` : 'nobody yet'}.` }] }); }
    if (cave(x, 15)) blocks.push({ type: 'tiles', title: 'Coins', size: 'm', items: RES.slice(30, 39).map((nm, i) => ({ name: nm, icon: 'PureWater', bottom: x.fmt(held(x, 30 + i)), state: held(x, 30 + i) > 0 ? 'done' : 'locked', note: `${WATER[Math.floor(i / 3)]}` })) });
    fu.filter((_, t) => cave(x, 15) || t === 0).forEach((w, t) => blocks.push({ type: 'tiles', title: `Fountain, ${WATER[t]}${cave(x, 15) ? '' : ' (preview)'}`, note: t ? `Opens with ${FOUNT[t - 1][0][0]} LV 1.` : 'Start here.', size: 's', items: w.map((u) => ({ name: u.nm, icon: 'PureWater', top: u.lv ? `LV ${u.lv}` : '', bottom: x.fmt(u.cost), state: !u.open ? 'locked' : u.have >= u.cost ? 'ready' : 'open', note: `${x.fmt(u.cost)} ${RES[30 + u.cur]}${u.pre >= 0 ? `. Needs ${FOUNT[t][u.pre][0]} LV ${t === 0 && (u.i === 14 || u.i === 2) ? 1 : 10}` : ''}` })) }));
    // Active Drops (upgrade 7, 3% per level) cuts every price; odd upgrades cost 5x (ITB crystal-glunko-cove.ts)
    const cdisc = 1 / (1 + (3 * Math.max(0, x.num(x.o[637]))) / 100), shapeName = (sh) => (x.w?.ref?.('item:HoleGshape' + sh)?.name || `Shape ${sh + 1}`).replace(/\s*\(Dungeon\)/, '');
    blocks.push({ type: 'recipes', title: `Crystal Glunko Cove upgrades${cave(x, 17) ? '' : ' (preview)'}`, note: 'First 12 are paid in blue Gooey shapes, the last 12 in purple Quartz shapes. Each shape you find opens two upgrades.', items: Array.from({ length: 24 }, (_, t) => { const lv = Math.max(0, x.num(x.o[630 + t])), sh = COVE_RES(t), have = Math.max(0, x.num(x.o[654 + sh])), c = (COVE_COST[t] ** lv + lv) * cdisc * (t % 2 ? 5 : 1), cost = c < 1e6 ? Math.floor(Math.max(1, c)) : c; return { id: 'coveupgrade:CoveUpgrade' + t, name: COVE_NAME[t], icon: 'HoleGshape' + sh, state: t === 23 || !cave(x, 17) || have <= 0 ? 'locked' : have >= cost ? 'ready' : 'open', note: t === 23 ? 'Not in the game yet.' : `LV ${lv}.${have <= 0 ? ` Opens when you find a ${shapeName(sh)}.` : ''}`, parts: [{ id: 'item:HoleGshape' + sh, name: shapeName(sh), qty: cost, have }] }; }) });
    blocks.push({ type: 'farm', title: 'Shapes: all from Crystal Glunkos in the Cove', note: 'Counted in the Cove menu, not in bags. Only the Cove upgrades raise drops there.', items: Array.from({ length: 12 }, (_, k) => ({ raw: 'HoleGshape' + k, label: `${x.fmt(Math.max(0, x.num(x.o[654 + k])))} owned`, note: `${k < 6 ? 'Blue' : 'Purple'} shape, pays Cove upgrades ${2 * (k % 6) + 12 * Math.floor(k / 6) + 1} and ${2 * (k % 6) + 12 * Math.floor(k / 6) + 2}.` })) });
    return { blocks };
  },
  sources: ['https://www.digitaltq.com/wiki/idleon/the-caverns-sentinel-passages'],
};

// ---- compass medallions
const medallions = {
  id: 'medallions', name: 'Compass Medallions', world: 8, icon: 'ClassIcons29', tagline: 'One medallion per mob, for Windwalkers', books: [],
  how: [
    { title: 'Switch it on', icon: 'ClassIcons29', text: 'Buy Medallion Collection in the Compass. From then on every mob can drop its own medallion, but only while the killer is in Tempest Form.' },
    { title: 'What they give', icon: 'ClassIcons29', text: 'Medallion Magnate gives Tempest damage and accuracy for each medallion collected, and shows owned ones next to the mob name in Card Info.' },
    { title: 'Farm order', icon: 'ClassIcons29', text: 'Take the mobs you can one shot in Tempest Form and that respawn fast. Crystals, chests, mini bosses and event mobs also count, so stay in Tempest Form when you meet them.' },
  ],
  summary(x) {
    const l = x.list(x.s.Compass?.[3]).length;
    if (!x.num(x.s.Compass?.[0]?.[5])) return { headline: 'Locked', sub: 'Buy Medallion Collection in the Compass', locked: true };
    return { headline: `${l} of ${MEDALS.length} medallions`, sub: 'Tempest Form kills only', cur: l, goal: MEDALS.length };
  },
  build(x) {
    const own = new Set(x.list(x.s.Compass?.[3]).map(String)), on = x.num(x.s.Compass?.[0]?.[5]) > 0, ww = x.chars.filter((c) => /Wind ?Walker/.test(c.cls)), place = (r) => { try { return x.w?.mobPlace?.(r); } catch { return null; } };
    const miss = MEDALS.filter((r) => !own.has(r)).map((r) => ({ r, p: place(r), nm: x.C.mobNames?.[r] || r })), afk = miss.filter((m) => m.p?.how === 'afk' && m.p.map != null);
    const blocks = [{ type: 'steps', title: 'What to do here now', items: [on ? { title: afk.length ? `Farm ${afk.slice(0, 3).map((m) => m.nm).join(', ')}` : 'All normal mobs are done', state: afk.length ? 'ready' : 'done', text: `${afk.length} missing from normal maps, ${miss.length - afk.length} from crystals, chests, bosses, caverns or events. ${ww.length ? `Windwalker: ${ww.map((c) => c.name).join(', ')}.` : 'You need a Windwalker.'}` } : { title: 'Buy Medallion Collection in the Compass', state: 'locked', text: 'A Windwalker upgrade.' }] }];
    blocks.push({ type: 'places', title: 'Missing medallions on normal maps', note: 'In world order. Click a mob to see the map.', items: afk.slice(0, 9).map((m) => ({ map: m.p.map, id: 'monster:' + m.r, name: m.nm, state: 'next' })) });
    blocks.push({ type: 'tiles', title: 'Medallions', size: 's', items: MEDALS.map((r) => { const p = place(r); return { id: 'monster:' + r, name: x.C.mobNames?.[r] || r, state: own.has(r) ? 'done' : !on ? 'locked' : p?.how === 'afk' ? 'next' : 'open', note: own.has(r) ? 'Collected' : p?.place || 'See Card Info' }; }) });
    return { blocks };
  },
  sources: [],
};

export default [sailing, divinity, gaming, palette, caverns, village, resources, monuments, jars, sentinel, medallions];
