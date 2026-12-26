// World 7 part B and the master classes: where, who and how. Pure functions of the save.
import { treeCut, armoryCut, compassPrice, spelunkCut, spree, madeSushi } from '../cuts.mjs';
// Constants and formulas follow the IdleOn Toolbox data and parsers (see THIRD-PARTY.md).

// ---- game constants
// Spelunking objects per tunnel: base power, then [name, power factor, hits, first depth]
const ROCKS = [[1,["Smol_Pebbles",0.01,1,0],["Smooth_Rocks",0.1,1,2],["Big_Stone",10,2,6],["Gravel_Pile",300,2,11],["Granite_Stack",5000,3,16],["Stonespire",30000,4,20]],[50,["Stubby_Coral",0.2,1,0],["Fuzzy_Fungi",0.8,1,2],["Vibrant_Coral",4,2,7],["Spikey_Shell",20,3,14],["Seaweed_Tuft",100,4,20],["Giant_Conch",300,5,26],["Coralissimus",1000,6,31]],[1500,["Sheet_Metal",1,1,0],["CTR_Television",4,2,3],["Rusted_Girders",15,3,7],["Corroded_Pipe",30,3,12],["Sign_of_Haltage",75,4,17],["E-Waste_Pile",250,5,24],["Scrap_Heap",500,6,30],["No_Man's_Crossroad",1000,7,35]],[80000,["Lil_Shroomie",1,2,0],["Fly_Amanita",3,3,4],["Toadstool_Sprouts",5,4,8],["Fungi_Trunk",12,4,11],["Tabletop_Shroomie",30,5,15],["Speckled_Amanita",70,6,19],["Toadshool_Thicket",200,7,25],["Rotwood_Colony",2000,8,32],["Plurabella",10000,9,40]],[50000000,["Cotton_Candy",1,2,0],["Tiny_Teddy",3,3,3],["Nacho_Box",5,4,7],["Milk_Stack",20,5,10],["Stuffed_Grizzly",35,5,15],["Discarded_Popcorn",100,6,21],["Broken_Horsey",700,7,28],["Broken_Dispenser",1000,8,34],["Knockdown_Tower",2500,9,39],["Forgotten_Funhouse",20000,10,45]],[600000000000,["Skull_Pile",1,2,0],["Stuck_Sword",2,2,4],["Proud_Flag",15,3,7],["Old_Bones",20,4,13],["Wall_Remnants",200,5,19],["Heroic_Remains",300,6,25],["Knightly_Twohander",600,7,30],["Vacant_Throne",1500,8,36],["Kingdom_Flags ",5000,9,39],["Fallen_Castle",20000,10,44],["Monolith",110000,11,51]],[200000000000000,["Lil_Peeper",1,2,0],["Snoozebox",3,2,4],["Stuckstream",9,3,8],["Stacked_Gaze",25,4,12],["Upstairs",80,5,16],["Oz_Mirror",300,6,21],["Flowffee",1000,7,27],["Ordinary_Door",5000,8,31],["Grandmother_Clock",20000,9,35],["Implausible_Statue",100000,10,40],["Robust_Mirror",300000,11,49],["Persisting_Time",1000000,15,56]],[5000000000000000000,["Opie",1,2,0],["Bloo",2,2,5],["Onyx",10,3,12],["Merald",20,4,24],["Gumborox",100,5,33],["Beeg_Rubee",200,6,42],["Chaomeraldi",500,7,54],["Ammatheist",1000,8,68],["Solidary_Pilar",5000,9,80],["Supreme_Onyx",25000,10,91],["Spagettical",150000,11,105],["Flaming_Lavarock",2000000,12,120],["Magnum_Opus",10000000,25,130]],[8e+21,["Snow",1,2,0],["Keep_Out",2,3,5],["Radi_Ooze",10,5,12],["Smolman",20,8,24],["Dead_Tree",100,10,33],["Barbed_Wire",200,15,42],["Small_Sonar",500,25,54],["Cherno_Bile",1000,35,68],["Incognisnow",5000,40,80],["Labeled_Waste",25000,50,91],["Artificial_Tree",150000,60,105],["Contained_Impurity",2000000,80,120],["Legrange_Sonar",10000000,100,130],["DMK_Snowgoon",30000000,120,140]],[1.75e+28,["Candles",1,2,0],["Lil_Jar",2,3,5],["Wreath",5,5,12],["Stool",10,8,24],["Candlssimo",50,10,33],["Vase_of_Air",125,15,42],["Barrier_Rope",300,25,54],["Vase_of_Thistle",750,35,68],["Chair",3000,40,80],["Marble_Urn",15000,50,91],["Holy_Visage",60000,60,105],["Candelabra",200000,80,120],["Squarelumn",5000000,100,140],["Crown_Jewel",20000000,120,160],["Vase_of_Sanctimony",60000000,150,180]]];
// Lore boss per tunnel: POW requirement
const BOSS_POW = [100,250000,4500000,8000000000,6250000000000,900000000000000000,4e+21,1.25e+27,2.4e+30,1.75e+37];
// Spelunk Shop: price, growth, max (0 = none), needs, column, row
const SHOP = [[0.07,1.5,0,0,0,0],[10,1.11,0,0,0,1],[600,1.13,0,1,0,2],[15000,1.12,0,2,0,3],[0.3,2.8,50,0,1,0],[0.4,1.9,150,4,1,1],[5,1.4,0,5,1,2],[0.034,1.08,0,4,2,0],[1,1.11,0,7,2,1],[1000,1.15,0,8,2,2],[150000,1.14,0,9,2,3],[0.5,1.999,1,7,3,0],[0.08,1.999,1,13,3,2],[0.05,2.4,50,11,3,1],[0.14,1.15,0,11,4,0],[50,1.25,0,14,4,1],[5000,1.33,0,15,4,2],[1000000,1.45,0,16,4,3],[0.3,7500,10,14,5,0],[0.4,7.2,20,18,5,1],[0.2,1.22,0,18,6,0],[2,6,40,20,6,1],[1,1.85,0,21,6,2],[0.2,12,12,20,7,0],[1,400000,4,23,7,1],[1,25000,4,24,7,2],[1,7,50,25,7,3],[0.8,1.25,0,23,8,0],[1,1.25,0,27,8,1],[1,1.25,0,28,8,2],[1,1.4,0,29,8,3],[1,5,60,27,9,0],[1,2.5,100,31,9,1],[1,1.2,0,31,10,0],[1,1.999,1,33,10,1],[1,1.35,0,34,10,2],[1,1.999,1,41,12,0],[1,25000,3,36,12,1],[1,1.75,30,36,13,0],[1,1.5,30,38,13,1],[1,1.999,1,39,13,2],[1,1.13,0,33,11,0],[1,1.8,40,41,11,1],[50,1.15,800,41,14,0],[200,1.8,100,43,14,1],[4000,1.5,100,44,14,2],[80000,2.5,100,45,14,3],[1000,1.6,100,43,15,0],[6000,1.32,200,47,15,1],[30000,1.4,250,48,15,2],[400000,1.25,500,49,15,3],[3000000,1.15,0,47,16,0],[1,29.5,10,51,16,1],[1,29.5,1,51,17,0],[10,2.15,100,53,17,1],[25,2.2,100,54,17,2],[200,2.3,100,55,17,3],[1200,300000000,5,53,18,0],[4000,2.4,100,57,18,1],[20000,3.5,50,57,19,0],[75000,3.6,50,59,19,1],[200000,100,25,60,19,2],[1000000,5.5,50,59,20,0],[5000000,2.2,200,62,20,1],[60000000,1.85,250,63,20,2],[125000000,1.7,300,64,20,3],[1,1.25,0,62,21,0],[2,29.5,1,66,21,1]];
// Royal Armory: base price, growth, resource
const ARM = [[1,1,0],[1,1.3,0],[1,1,0],[1,1,0],[1,1,0],[1,1,0],[1,1,1],[1,1,2],[1,1,1],[1,1.5,2],[1,1.55,1],[1,1.6,2],[1,1.65,4],[1,1.7,2],[1,1.8,2],[1,1.9,3],[1,2,4],[1,1,5],[1,3.5,10],[1,2.1,10],[1,2.1,5],[1,15,10],[1,1.9,11],[1,1.2,11],[1,3.5,11],[1,5,12],[1,2.1,12],[1,1,10],[1,1,13],[1,1,13],[0,1,14],[0,1,13],[0.1,1,14],[1,100,15],[1,1.95,14],[1,1.2,15],[1,1.25,15],[1,1,20],[1,1.1,20],[1,1.85,20],[1,3.2,21],[1,6,22],[1,1000000000,21],[1,2.1,21],[1,1000000000,22],[0.1,100,22],[0.2,1.13,22],[1,1.22,23],[1,1.7,23],[1,2,24],[1,1.95,24],[1,4.25,24],[1,1.9,25],[1,750,26],[1,1,26],[1,1.75,30],[1,1,30],[1,1,31],[0.1,1.16,31],[1,3.5,32],[0.25,10,33],[1,20,32],[1,30,33],[1,60,34],[1,80,35],[1,100,35],[1,150,36],[1,4000,36],[0.25,4,37],[1,2.3,9],[1,1.05,9],[1,10000000,9],[1,1000000,9],[1,1000000,9],[1,1000000,9],[1,1,9],[1,1.8,9],[1,2.2,9],[1,1,9],[1,17,9],[1,2.5,9],[1,2.1,9],[1,20,9]];
// Outpost slots: map, kingdom x, y
const POSTS = [[1,603,190],[2,519,211],[6,393,154],[7,293,165],[10,345,180],[11,356,208],[12,254,223],[13,754,204],[14,637,220],[15,501,136],[16,707,236],[17,672,170],[18,765,169],[19,755,256],[24,670,269],[26,627,299],[27,545,333],[28,530,379],[30,793,227],[31,793,130],[32,318,231],[42,662,135],[51,388,188],[52,429,263],[53,505,277],[54,230,157],[55,197,185],[57,608,273],[58,552,233],[59,510,192],[60,490,125],[61,227,215],[62,566,130],[63,661,129],[64,740,181],[65,732,259],[67,479,327],[73,442,208],[101,283,275],[102,199,265],[103,294,227],[104,363,191],[105,426,224],[106,484,239],[107,567,259],[108,683,285],[109,684,245],[110,698,208],[111,661,167],[112,611,136],[113,670,121],[116,353,135],[117,287,114],[151,717,243],[152,651,292],[153,587,344],[154,514,272],[155,394,298],[156,287,321],[157,281,234],[158,216,158],[159,314,151],[160,446,149],[161,545,142],[162,582,70],[163,686,107],[166,818,50],[201,691,177],[202,631,210],[203,647,263],[204,610,297],[205,541,292],[206,473,268],[207,418,280],[208,400,243],[209,341,264],[210,290,249],[211,221,265],[212,321,357],[213,429,377],[251,634,354],[252,571,357],[253,540,382],[254,476,385],[255,401,383],[256,245,360],[257,329,293],[258,549,217],[259,656,130],[260,457,153],[261,323,179],[262,218,189],[263,165,124],[264,200,103],[301,293,86],[302,215,96],[303,270,142],[304,202,141],[305,226,203],[307,397,148],[308,364,118],[309,357,77],[310,470,105],[311,435,75],[312,401,51],[315,352,261],[316,456,241],[317,560,214],[318,619,179],[319,677,156],[320,720,128],[321,792,132],[322,776,166],[323,744,192],[324,729,213],[325,523,201],[326,591,238]];
const POST_KILLS = {"6":8000,"7":15000,"10":25000,"11":60000,"12":250000,"13":75000,"14":500,"16":1000,"17":5000,"18":200000,"19":2000,"24":7500,"26":20000,"27":60000,"28":100000,"29":27,"30":125000,"31":500000,"32":750000,"42":60000,"54":250000,"55":800000,"61":1500000,"65":3000000,"67":125000,"73":250000,"112":80000000,"113":120000000,"116":40000000,"117":75000000,"120":100000000,"166":4000000000};
// Resource nodes: kind, base amount, kingdom x, y (kind -1 = empty slot)
const NODES = [[5,1000000,93,361],[3,15000,197,151],[3,1500,327,115],[3,50000,352,301],[5,50000,467,403],[0,30000,415,193],[4,70000,466,333],[0,2000,563,226],[0,10000,478,247],[4,20000,603,346],[4,5000,705,305],[2,4000,812,266],[2,40000,816,173],[2,12000,714,118],[5,200000,811,43],[1,5000,606,106],[-1,0,0,0],[-1,0,0,0],[-1,0,0,0],[-1,0,0,0],[13,3000,123,126],[15,3000000,93,362],[13,50000,173,255],[10,6000,271,185],[13,750000,254,314],[10,250,365,132],[10,1000,353,228],[11,2000,396,322],[12,80000,450,72],[11,5000,565,323],[12,25000,567,169],[12,10000,637,226],[14,150000,598,54],[15,1500000,793,41],[14,300000,765,132],[14,500000,804,251],[11,1000000,810,336],[-1,0,0,0],[-1,0,0,0],[-1,0,0,0],[25,1000000,87,137],[24,500000,158,44],[20,750,199,197],[20,1250,179,314],[20,2000,365,347],[20,300,357,265],[24,200000,382,55],[21,5000,436,148],[21,10000,493,286],[21,800000,476,394],[25,3000000,509,44],[21,30000,560,186],[23,320000,632,55],[26,5000000,811,47],[23,100000,736,151],[22,75000,741,249],[22,50000,698,334],[22,500000,807,333],[-1,0,0,0],[-1,0,0,0],[35,4000000,98,49],[34,2500000,91,358],[31,150000,141,195],[31,300000,237,95],[31,50000,202,264],[36,6000000,371,40],[32,10000,395,212],[34,1000000,369,398],[30,100000,460,321],[30,25000,511,398],[30,5000,573,256],[30,1000,704,179],[30,3000,682,343],[33,500000,476,81],[33,1000000,644,52],[33,1500000,588,176],[37,10000000,813,99],[-1,0,0,0],[-1,0,0,0],[-1,0,0,0]];
const MAP_MOB = {"1":"mushG","2":"frogG","6":"Copper","7":"Iron","10":"Plat","11":"Void","12":"Starfire","13":"branch","14":"beanG","15":"ratB","16":"slimeG","17":"mushR","18":"acorn","19":"snakeG","24":"carrotO","26":"goblinG","27":"plank","28":"frogBIG","30":"acorn","31":"mushW","32":"Godshard","42":"Nothing","51":"jarSand","52":"mimicA","53":"crabcake","54":"FishSmall","55":"FishSmall","57":"coconut","58":"sandcastle","59":"pincermin","60":"potato","61":"FishMed","62":"steak","63":"moonman","64":"sandgiant","65":"snailZ","67":"Bug2","73":"Nothing","101":"sheep","102":"Nothing","103":"flake","104":"stache","105":"bloque","106":"mamoth","107":"snowball","108":"penguin","109":"thermostat","110":"glass","111":"snakeB","112":"speaker","113":"eye","116":"ram","117":"skele2","151":"mushP","152":"w4a2","153":"w4a3","154":"demonP","155":"w4b2","156":"w4b1","157":"w4b3","158":"w4b4","159":"w4b5","160":"w4c1","161":"w4c2","162":"w4c3","163":"w4c4","166":"riftAll","201":"w5a1","202":"w5a2","203":"w5a3","204":"w5a4","205":"w5a5","206":"w5b1","207":"w5b2","208":"w5b3","209":"w5b4","210":"w5b5","211":"w5b6","212":"w5c1","213":"w5c2","251":"w6a1","252":"w6a2","253":"w6a3","254":"w6a4","255":"w6a5","256":"w6b1","257":"w6b2","258":"w6b3","259":"w6b4","260":"w6c1","261":"w6c2","262":"w6d1","263":"w6d2","264":"w6d3","301":"w7a1","302":"w7a2","303":"w7a3","304":"w7a4","305":"w7a5","307":"w7a7","308":"w7a8","309":"w7a9","310":"w7a10","311":"w7a11","312":"w7a12","315":"w7b1","316":"w7b2","317":"w7b3","318":"w7b4","319":"w7b5","320":"w7b6","321":"w7b7","322":"w7b8","323":"w7b9","324":"w7b10","325":"w7b11","326":"w7b12"};
// Compass: price, growth, dust, max
const COMP = [[2,1.1,0,1],[30,3.1,0,24],[8,1.1,0,1],[14,1.1,0,1],[20,1.1,0,1],[50,1.1,0,1],[8,28,1,0],[8,9.6,1,25],[8,1.6,0,50],[8,1.1,2,0],[8,1.08,1,0],[8,1.9,2,25],[40,1.1,1,1],[2,2.9,0,31],[4,1.12,0,0],[8,1.15,1,0],[8,1.7,0,25],[5,1.07,0,0],[8,1.25,0,0],[8,1.085,1,0],[8,1.35,1,0],[8,1.75,1,0],[8,1.1,2,0],[8,1.1,3,0],[8,1.15,3,0],[8,1.13,3,0],[8,1.35,4,0],[4,3,0,26],[8,1.08,0,0],[8,1.1,0,0],[8,1.1,0,0],[8,1.25,0,0],[8,1.3,1,100],[8,1.2,2,0],[8,1.42,1,0],[8,1.15,0,0],[8,1.75,3,0],[8,1.6,2,30],[8,1.4,1,0],[8,1.9,4,0],[8,2.8,0,38],[8,1.07,0,0],[8,1.4,0,0],[8,1.1,0,200],[95,20,0,0],[8,1.1,1,0],[8,1.22,1,0],[80,1.1,1,1],[8,1.06,2,0],[8,1.05,1,0],[8,1.18,1,0],[8,1.04,3,0],[8,2.1,2,25],[8,1.95,2,20],[8,1.65,3,0],[8,1.3,2,0],[8,1.16,2,200],[8,1.4,4,0],[2800,1.1,3,1],[8,1.32,4,0],[8,1.1,0,0],[8,1.1,0,0],[8,1.21,0,0],[8,1.1,0,0],[8,1.1,0,0],[8,1.1,0,0],[8,3.5,1,0],[8,2.1,1,0],[8,1.1,1,0],[8,1.5,0,0],[8,5.1,1,0],[8,1.1,0,0],[8,1.1,1,0],[8,1.3,1,0],[8,1.2,0,0],[8,1.25,1,0],[8,37,1,0],[8,1.45,0,0],[8,1.25,0,0],[8,1.1,2,0],[8,4.65,1,0],[8,1.1,2,0],[8,1.12,2,0],[8,1.1,1,0],[8,1.25,2,0],[8,1.1,2,0],[8,1.1,2,0],[8,1.1,0,0],[8,1.5,1,0],[8,1.1,3,0],[8,1.1,1,0],[8,1.1,3,0],[8,1.1,0,0],[8,1.1,2,0],[8,1.1,3,0],[8,1.1,3,0],[8,1.1,1,0],[8,1.1,0,0],[8,1.1,2,0],[8,1.1,3,0],[8,1.1,4,0],[8,1.1,4,0],[8,1.1,4,0],[8,1.1,4,0],[8,1.1,4,0],[8,1.1,4,0],[8,1.1,0,0],[8,1.1,1,0],[8,1.1,3,0],[8,1.1,3,0],[8,1.1,2,0],[8,1.1,4,0],[8,1.1,4,0],[8,1.1,2,0],[8,1.1,2,0],[8,1.1,3,0],[8,1.1,2,0],[8,1.1,3,0],[8,1.1,1,0],[8,1.04,0,0],[8,1.03,0,0],[8,1.06,1,0],[8,1.04,0,0],[8,1.05,0,0],[8,1.04,0,0],[8,1.05,1,0],[1,1.04,4,0],[8,1.09,2,0],[8,1.07,2,0],[8,1.07,1,0],[8,1.08,2,0],[8,1.09,3,0],[8,1.1,3,0],[8,1.08,2,0],[8,1.06,1,0],[8,1.1,3,0],[8,1.1,4,0],[8,1.05,0,0],[8,1.08,1,0],[8,1.1,0,0],[8,1.1,1,0],[8,1.06,0,0],[8,1.1,1,0],[8,1.1,4,0],[8,1.09,2,0],[8,1.1,1,0],[8,1.1,2,0],[8,1.1,3,0],[8,1.1,3,0],[8,1.1,3,0],[8,1.1,3,0],[8,1.1,1,0],[8,1.1,1,0],[8,1.1,2,0],[8,1.1,1,0],[8,1.1,1,0],[8,1.1,2,0],[8,1.1,2,0],[8,1.1,2,0],[8,1.1,3,0],[8,1.1,3,0],[8,1.1,3,0],[8,1.1,3,0],[8,1.1,2,0],[8,1.1,2,0],[8,1.1,3,0],[8,1.1,3,0],[8,1.1,3,0],[8,1.1,4,0],[8,1.1,4,0],[2,1.1,0,1],[5000,1.1,0,1],[20000,1.1,0,1]];
const MEDAL = ["mushG","frogG","beanG","slimeG","snakeG","carrotO","goblinG","plank","frogBIG","branch","acorn","mushW","poopSmall","ratB","poopD","Crystal0","jarSand","mimicA","crabcake","coconut","sandcastle","pincermin","potato","steak","moonman","sandgiant","snailZ","Crystal1","sheep","flake","stache","bloque","mamoth","snowball","penguin","thermostat","glass","snakeB","speaker","eye","ram","skele2","skele","rockS","Crystal2","mushP","w4a2","w4a3","demonP","w4b2","w4b1","w4b3","w4b4","w4b5","w4c1","w4c2","w4c3","w4c4","Crystal3","w5a1","w5a2","w5a3","w5a4","w5a5","w5b1","w5b2","w5b3","w5b4","w5b5","w5b6","w5c1","w5c2","caveA","caveB","caveC","Crystal4","w6a1","w6a2","w6a3","w6a4","w6a5","w6b1","w6b2","w6b3","w6b4","w6c1","w6c2","w6d1","w6d2","w6d3","Crystal5","reindeer","mushR","shovelR","slimeB","babayaga","poopBig","babaHour","babaMummy","mini3a","mini4a","mini5a","mini6a","ghost","slimeR","sheepB","snakeY","crabcakeB","shovelY","Meteor","frogGR","rocky","snakeZ","iceknight","ChestA1","ChestB1","ChestC1","ChestA2","ChestB2","ChestC2","ChestA3","ChestB3","ChestC3","ChestA4","ChestB4","ChestC4","ChestA5","ChestB5","ChestC5","ChestA6","ChestB6","ChestC6"];
const BUB = [["1st Slice",1,1.07,0,"Produce +{ Meat Slices per second.  Click the upgrade again to upgrade it!  Or, Hold Down on an upgrade to upgrade fast!"],["Happi Boi",1,1.3,0,"Unlocks the Happiness Meter, multiplying Meat Slice production!  You can pat Bubba $ times per hour, giving +{ Happiness each time.  Your next pats co"],["Good Meat",0.6,1.07,0,"Boosts Meat Slice production by +{%"],["Bubba Boon",1,10,0,"Gain a permanent bonus for the rest of IdleOn!  This upgrade never resets, so those bonuses at the bottom are permanent!"],["Bargain",1,1.12,0,"All upgrades are $% cheaper"],["Buyer Grin",1.3,1.5,0,"Bubba gains +$ Happiness for every upgrade you purchase!"],["Charisma",1,1.1,0,"Unlocks the Charisma Chart, boosting stats as you level up attributes!  Click the (?) Icon to get started!  This upgrade boosts attribute Lv Up speed "],["2nd Slice",1,1.1,0,"Produce an extra +{ Meat Slices per second"],["Megaflesh",1.6,125,0,"Reset it all. Get a permanent Megaflesh."],["Fun Gifts",0.4,3000,6,"Start each run with a new gift. You can choose from { different options!"],["Open Gift",1,3,0,"Trigger the effect of your gifts! Remember, each one has a unique effect!"],["Great Meat",1,1.1,0,"Boosts Meat Slice production by +{%"],["Dice Roll",1,25,0,"Unlocks the Frozen Dice, which boost Meat Slice production by the sum of their rolls. Each upgrade here rerolls dice.  Price resets in ~"],["Super Chart",1,1.8,0,"All Attributes from Bubba's Charisma Chart give a }x higher bonus!"],["More Dice",1,75000,6,"Increase the number of Dice you roll by +{"],["Smoker",1,1.2,0,"Unlock the Smoker, making Smoked Meats that multiply Meat Slice production!  Each upgrade makes a Smoked Meat based on how long you wait!  Your smoker"],["More Sides",1,1000,9,"Increase the number of sides of each Dice by +{, so your highest possible dice roll is now $!"],["Uber Gifts",1,1.6,0,"The passive bonus of your gifts is }x higher!"],["Cost Saver",1,1.23,0,"All upgrades are $% cheaper"],["Best Meat",1,1.12,0,"Boosts Meat Slice production by +{%"],["Real Love",1,1.5,0,"All happiness gained for Bubba from all sources is now }x higher!"],["Spare Coins",1,1.8,0,"{% chance to find a random coin when upgrading, each one multiplying Meat Slice production. Better coins are rarer..."],["Loaded Dice",1,1.3,0,"Your dice are all {% luckier. This will make low rolls rarer, and big rolls more common!"],["3rd Slice",1,1.22,0,"Produce and extra +{ Meat Slices per second"],["Crossover",1,1.75,0,"+{% Meat Slice production per POW 10 fish you own over at Poppy's Fish Pond!"],["2X Smoke",1,1.12,0,"You now get double Smoked Meat when curing! Not every time, but {% of the time!"],["Perma Sale",1,1.3,0,"All upgrades are $% cheaper"],["Big Ol Coin",1,1.5,0,"{% chance to find two coins instead of one when finding Spare Coins!"]];
const FLAIR = [0,0,0,0,0,1,0,0,1,1,1,0,1,1,1,2,2,2,2,1,3,3,0,4,4,5,5,5,4,3,6,6];
// Fighting maps: [map, mob, coin value, portal destinations]
const MAPS = [
  [1,'mushG',5,[2]], [2,'frogG',35,[14,39]], [8,'poopSmall',480,[15]], [9,'poopSmall',480,[38]], [13,'branch',270,[18,30]], [14,'beanG',70,[16,17]], [15,'ratB',550,[9]], [16,'slimeG',110,[19,13]], [17,'mushR',15], [18,'acorn',300,[31]], [19,'snakeG',150,[24]], [24,'carrotO',200,[26,37]], [26,'goblinG',250,[27]], [27,'plank',290,[37,28]], [28,'frogBIG',350], [30,'acorn',300], [31,'mushW',440], [51,'jarSand',310,[52]], [52,'mimicA',350,[53,67]], [53,'crabcake',380,[57]], [57,'coconut',400,[58]], [58,'sandcastle',430,[59]], [59,'pincermin',460,[60]], [60,'potato',490,[62]], [62,'steak',520,[63]], [63,'moonman',555,[64]], [64,'sandgiant',610,[65,69]], [65,'snailZ',670], [101,'sheep',730,[103]], [103,'flake',770,[104]], [104,'stache',800,[105,116]], [105,'bloque',830,[106]], [106,'mamoth',865,[107]], [107,'snowball',870,[108]], [108,'penguin',880,[109]], [109,'thermostat',920,[110]], [110,'glass',955,[111]], [111,'snakeB',985,[112]], [112,'speaker',1020,[113]], [113,'eye',1075], [116,'ram',1500,[117]], [117,'skele2',2500], [151,'mushP',1100,[152]], [152,'w4a2',1260,[153]], [153,'w4a3',1430,[154]], [154,'demonP',1660,[155]], [155,'w4b2',1850,[156]], [156,'w4b1',2100,[157]], [157,'w4b3',2300,[158]], [158,'w4b4',2500,[159]], [159,'w4b5',2700,[160]], [160,'w4c1',3100,[161]], [161,'w4c2',3500,[162]], [162,'w4c3',4500,[163]], [163,'w4c4',5000], [201,'w5a1',6000,[202]], [202,'w5a2',7000,[203]], [203,'w5a3',8500,[204,216]], [204,'w5a4',10000,[205]], [205,'w5a5',12500,[206]], [206,'w5b1',15000,[207]], [207,'w5b2',17000,[208]], [208,'w5b3',19000,[209]], [209,'w5b4',22000,[210]], [210,'w5b5',25000,[211]], [211,'w5b6',29000,[212]], [212,'w5c1',36000,[213]], [213,'w5c2',50000], [251,'w6a1',65000,[252]], [252,'w6a2',72000,[253]], [253,'w6a3',80000,[254]], [254,'w6a4',89000,[255]], [255,'w6a5',98500,[256]], [256,'w6b1',130000,[257]], [257,'w6b2',145000,[258]], [258,'w6b3',160000,[259]], [259,'w6b4',175000,[260]], [260,'w6c1',200000,[261]], [261,'w6c2',230000,[262]], [262,'w6d1',350000,[263]], [263,'w6d2',400000,[264]], [264,'w6d3',500000], [301,'w7a1',1100000,[302]], [302,'w7a2',1600000,[303]], [303,'w7a3',2500000,[307,304]], [304,'w7a4',3500000,[305]], [305,'w7a5',4700000,[315,306]], [306,'w7a6',7000000], [307,'w7a7',10000000,[310,308]], [308,'w7a8',13000000,[309]], [309,'w7a9',17000000], [310,'w7a10',25300000,[311,310]], [311,'w7a11',35000000,[312]], [312,'w7a12',50000000], [315,'w7b1',12500000,[316]], [316,'w7b2',35000000,[317]], [317,'w7b3',50000000,[325,318]], [318,'w7b4',70000000,[319]], [319,'w7b5',150000000,[320]], [320,'w7b6',250000000,[321]], [321,'w7b7',600000000,[322]], [322,'w7b8',2500000000,[323]], [323,'w7b9',3500000000,[324]], [324,'w7b10',5000000000,[324]], [325,'w7b11',500000000,[326]], [326,'w7b12',2000000000],
];
const GRIM = [[8,1.1,0],[8,1.04,0],[9,1.1,0],[10,1.07,0],[1000,1.3,0],[50,1.6,0],[25,1.11,0],[50,1.18,0],[70,1.15,0],[100,10,0],[150,1.25,0],[1500,1.8,1],[200,1.06,0],[450,1.45,1],[300,1.04,0],[500,1.12,1],[750,1.12,1],[2000,1.25,1],[3500,1.15,1],[4000,1.07,1],[5800,1.15,1],[6250,1.45,1],[7500,1.25,0],[8000,1.2,1],[8500,1.03,1],[10500,1.07,2],[11000,1.4,1],[12000,1.2,0],[13900,1.17,1],[15000,1.15,2],[14500,1.11,2],[16500,1.55,2],[18000,1.1,2],[19750,1.13,2],[21500,1.07,2],[23000,1.04,2],[27000,1.2,1],[34000,1.08,2],[42000,1.06,3],[50000,1.65,3],[57000,1.13,3],[63000,1.07,3],[75000,1.09,3],[85000,1.17,3],[100000,1.08,3],[120000,1.15,3],[150000,1.15,2],[200000,1.1,2],[300000,1.35,2],[500000,1.15,3],[600000,1.18,3],[750000,1.15,3],[1999999999,99999,1],[1999999999,99999,1],[1999999999,99999,1]];
const TESS = [[8,1.08,0],[8,1.1,0],[9,1.12,0],[10,1.07,0],[1000,1.15,0],[50,1.2,0],[25,1.11,0],[50,1.27,0],[70,1.4,0],[100,1.12,0],[1000,1.25,0],[150,1.15,1],[200,1.16,1],[350,1.35,1],[500,1.25,1],[800,1.11,2],[1200,5,1],[1550,1.23,1],[2000,1.55,2],[3500,1.13,2],[10000,1.07,2],[5800,1.15,2],[6250,1.18,1],[7500,1.2,3],[8000,1.21,1],[8500,1.8,2],[5000,1.15,3],[11000,1.28,0],[50000,1.2,3],[13900,1.16,2],[7000,1.55,3],[14500,1.15,2],[16500,1.16,3],[9000,1.11,3],[19750,1.26,1],[200000,1.07,3],[14000,1.04,3],[20000,1.35,4],[30000,1.08,3],[40000,2.35,4],[50000,150,4],[57000,1.25,2],[63000,1.17,3],[1500000,1.09,4],[85000,1.22,3],[10000,40,5],[120000,1.15,4],[150000,1.25,4],[50000,4.5,5],[300000,1.35,3],[500000,1.14,4],[600000,1.5,4],[750000,1.15,4],[950000,1.17,5],[1200000,1.8,5],[1500000,1.35,5],[2000000,1.8,4],[3000000,500,5],[5000000,200,5],[1999999999,99999,1],[1999999999,99999,1],[1999999999,99999,1],[1999999999,99999,1]];
const ABOM = [['Mushgloom', 1, 1], ['Bean of Eternal Boredom', 14, 1], ['Caroot the Sorrowful', 24, 1], ['Croakmaw', 28, 3], ['Oakguard the Large', 30, 2], ['Coilfur the Malformed', 15, 2], ['Puttputt the Ashen', 51, 2], ['The Baker', 53, 3], ['Dunecastle Duo', 58, 1], ['Dreadlord Pringle', 60, 1], ['Astralis the Forsaken', 63, 3], ['The Trapped Dozen', 61, 2], ['Grand Old Snelbie', 65, 0], ['Frostmire the Jagged', 103, 3], ['Baloqui the Melted', 105, 0], ['The Snowmatron', 107, 0], ['Bobo the Fractured', 110, 2], ['Overlord Oculon', 113, 3], ['Bloodbane the Conglomerate', 117, 0], ['Blightcap', 151, 2], ['Doughdough the Tired', 153, 3], ['Purple Flurp', 155, 2], ['Goregloop', 157, 1], ['The Watchful Spire', 159, 0], ['The Unblinking Eye', 163, 1], ['Cheezer Deluxe', 202, 2], ['Bignose the Fallen', 205, 0], ['Moltix and Cragg', 207, 3], ['Lyvii the Broken', 209, 3], ['Ouroboros the Consumer', 213, 0], ['Gigadew of the Valley', 251, 1], ['Splinteroot', 255, 0], ['Glanceron the Illuminator', 257, 1], ['Wisperius the Forgotten', 260, 2], ['Pyol the Estranged', 262, 1]];
const CDUST = '00000011021210010001112333400000121032140000011121132232243400000011101011011002122122201313023310234444440133244223231001000142212332134010101421233331121122233332233344000';
const tachType = (i) => {
  if (i === 5e5) return 5;
  if (i === 12500 || i === 4e5) return 4;
  if (i === 2500 || i === 1850) return 3;
  if ([770, 870, 1500, 22e3, 23e4].includes(i)) return 2;
  if (i === 6e3 || i === 2e5) return 1;
  if ([8500, 17e3, 175e3].includes(i)) return 0;
  if (i >= 1e4) return Math.min(Math.floor(i / 71) % 6, 5);
  if (i >= 4e3) return Math.min(Math.floor(i / 71) % 5, 4);
  if (i >= 2750) return Math.min(Math.floor(i / 35) % 4, 3);
  if (i >= 800) return Math.min(Math.floor(i / 35) % 3, 2);
  return i >= 250 ? Math.min(Math.floor(i / 35) % 2, 1) : 0;
};
const tachQty = (i) => {
  const t = tachType(i), p = (a, d, e) => Math.pow(Math.max(1, i - a) / d, e);
  return t >= 5 ? p(9999, 8, 0.83) : t === 4 ? p(3999, 6, 0.87) : t === 3 ? (i === 1850 ? 40 : i === 2500 ? 80 : Math.max(5, p(2749, 5, 0.9))) : t === 2 ? Math.max(3, p(799, 3, 0.9)) : t === 1 ? p(249, 2, 0.9) : p(0, 2, 0.9);
};
const boneType = (c) => ([6e3, 12500, 22e3, 35e4].includes(c) ? 0 : c === 4e5 ? 1 : c >= 3700 ? Math.floor(c / 27) % 4 : c >= 740 ? Math.floor(c / 27) % 3 : c >= 190 ? Math.floor(c / 27) % 2 : 0);
const boneQty = (c) => Math.pow(Math.max(1, c - [0, 189, 739, 3699][boneType(c)]), 0.9);
const dustType = (c) => ([145e3, 72e3, 2700].includes(c) ? 0 : [310, 770, 1500, 29e3].includes(c) ? 1 : [4e5, 98500, 865].includes(c) ? 2 : [89e3, 12500, 5e4].includes(c) ? 3 : c >= 5e3 ? Math.floor(c / 35) % 4 : c >= 1e3 ? Math.floor(c / 35) % 3 : c >= 350 ? Math.floor(c / 35) % 2 : 0);
const dustQty = (c) => { const t = dustType(c); return Math.pow(Math.max(1, c - [0, 349, 999, 4999][t]) / [2, 2, 3, 3][t], 0.9); };
const MAP = new Map(MAPS.map((m) => [m[0], m]));
// Towns: [next town, first fighting map]. The way to the first map is always open.
const TOWN = { 0: [50, 1], 50: [100, 51], 100: [150, 101], 150: [200, 151], 200: [250, 201], 250: [300, 251], 300: [null, 301] };
const dests = (m) => (TOWN[m] ? TOWN[m].slice(0, 1).filter(Boolean) : m === 60 ? [62, 61] : MAP.get(m)?.[3] || []);
// Maps an opened masterclass portal starts from or leads to.
const reach = (x, portals) => {
  const on = new Set([0]); // the first town and its first map are always open
  x.list(portals).forEach((p) => { const [m, d] = String(p).split('_').map(Number); if (!Number.isFinite(m)) return; on.add(m); const t = dests(m)[d]; if (t !== undefined) on.add(t); });
  Object.keys(TOWN).forEach((k) => { if (on.has(+k)) on.add(TOWN[k][1]); });
  if (on.has(60)) on.add(61); // that portal is always open
  return on;
};
// Doors (portal 0 of the map) that stay shut until this many characters cleared the map.
const CREW = { 255: 2, 259: 3, 261: 3, 303: 5, 305: 2, 311: 6, 317: 6, 320: 5, 324: 7, 325: 11 };
const shut = (x, m, d) => d === 0 && CREW[m] > x.chars.filter((c) => { const v = x.s[`KLA_${c.i}`]?.[m]; return Array.isArray(v) && x.num(v[0], 1) <= 0; }).length;
// Compass portal price and the dust type it takes.
const doorCost = (x, m, d) => { const w = Math.floor(m / 50), q = x.num(x.list(x.C.mapPortals?.[m])[d]); return m === 1 ? 50 : Math.min(2e9, Math.ceil(3 * (25 + 5 * m + q * Math.pow(1.3, (m - 50 * w) * Math.min(1, w + 0.2)) * Math.pow(4, w)))); };
const doorDust = (m) => Math.min(Math.floor(m / 100) + Math.floor(m / 249), 3);
const wayTo = (x, on, ok) => {
  const seen = new Set(on), q = [...on].sort((a, b) => b - a).map((m) => ({ m, first: null, hops: 0 }));
  while (q.length) {
    const { m, first, hops } = q.shift(), ds = dests(m);
    for (let i = 0; i < ds.length; i++) {
      if (seen.has(ds[i]) || shut(x, m, i)) continue;
      const f = first ?? { m, i };
      for (const d of TOWN[ds[i]] ? [ds[i], TOWN[ds[i]][1]] : [ds[i]]) { seen.add(d); if (ok(d)) return { from: f.m, door: f.i, to: d, hops: hops + 1 }; q.push({ m: d, first: f, hops: hops + 1 }); }
    }
  }
  return null;
};
const bestMap = (on, type, t, q) => MAPS.filter((m) => on.has(m[0]) && t(m[2]) === type).sort((a, b) => q(b[2]) - q(a[2]))[0] || null;
// List prices: treeCut() turns them into the price of the game.
const gPrice = (i, lv) => 3 * Math.pow(1.05, i) * (lv + (GRIM[i][0] + lv) * Math.pow(GRIM[i][1] + 0.01, lv));
const tPrice = (i, lv) => 3 * Math.pow(1.04, i) * (lv + (TESS[i][0] + lv) * Math.pow(TESS[i][1] + 0.01, lv));
const sumCost = (f, i, a, b) => { let t = 0; for (let l = a; l < b && l < a + 500; l++) t += f(i, l); return t; };
const BONE = ['Femur', 'Ribcage', 'Cranium', 'Bovinae'], TACH = ['Purple', 'Brown', 'Green', 'Red', 'Silver', 'Gold'], DUST = ['Stardust', 'Moondust', 'Solardust', 'Cooldust', 'Novadust'], WEAK = ['Fire', 'Wind', 'Grass', 'Ice'];
// Tunnels: name, boss, POW the guides try it at, stamina, boss depth, reward, icon
const CAVE = [['Pebble Cove', 'Scoundrel Pommsie', 50, 15, 7, 'Omnipotent artifacts and World\'s End island in Sailing', 'ClassIcons54'], ['Sedimeadow', 'Esquire Numbo', 15e3, 50, 11, 'the second Superbit page in Gaming', 'ClassIcons56'], ['Rustbelt 03', 'Sentinelbot 447', 2e5, 250, 20, '6-star cards', 'CardPack1'], ['Blushpit', 'Greg', 2e8, 500, 30, 'Exotic Market and Medal seeds in Farming', 'ClassIcons57'], ['Chucklemire', 'Blind Gallopera', 2e11, 800, 40, 'Teal Summoning', 'ClassIcons59'], ['Lunarheim', 'Esquire Skuumbus', 8e16, 1000, 50, '+30 max meal LV, 1 Super Talent point, 2 Gallery slots', 'ClassIcons51'], ['Bizarrio', 'Mister Jazzie', 2e19, 1100, 70, 'Ethereal sigils and +0.2% Prisma Bubble multi each', 'ClassIcons46'], ['Glitter End', 'Bah Dazzul', 1.3e22, 1800, 100, 'a new Research shape', 'ClassIcons61'], ['Scoutpost', 'SCP 4745', 1e25, 2000, 115, '1.5x Gaming palette bonuses', 'ClassIcons56'], ['Exiled Throne', 'Esquire Morose', 3e32, 3000, 130, '1.5x marble chance, +50 Royal Guardian talent points', 'RGshard0']];
// Chapters: tunnel name, map, bonuses [text, cap, half level, pages needed, kind] (m = 1 + part, f = multiplier with floor 1)
const CH = [['Fearful Tunnel', 301, [['Base efficiency', 5, 0, 100, 'a'], ['Total efficiency %', 1000, 1000, 2000, 'd'], ['Spelunking speed %', 30, 2000, 25000, 'd']]], ['Decaying Crevasse', 304, [['Base efficiency', 10, 0, 100, 'a'], ['Spelunking EXP %', 30, 500, 2500, 'd'], ['POW multiplier', 4, 1000, 1e4, 'm'], ['Amber multiplier', 4, 1000, 2e5, 'm']]], ['Buried Church', 310, [['Max stamina', 25, 500, 100, 'd'], ['Stamina regeneration %', 50, 600, 1e4, 'd'], ['Overstim fill %', 250, 1000, 2e5, 'd']]], ['One Way Opening', 312, [['Max stamina %', 10, 400, 100, 'd'], ['Spelunking EXP %', 50, 600, 4000, 'd'], ['Elixir not used up %', 3, 1000, 1e5, 'd'], ['Chapter LVs from pages %', 50, 2000, 5e5, 'd']]], ['Plunder Cranny', 317, [['Grand Discovery chance %', 25, 1000, 100, 'd'], ['Amber multiplier', 3, 3500, 8e4, 'f'], ['POW multiplier', 3, 3500, 1e6, 'f']]], ['Kelp Forest', 320, [['POW multiplier', 10, 3500, 5000, 'f'], ['Amber multiplier', 10, 3500, 8e4, 'f'], ['Stamina regeneration %', 60, 6000, 1.5e6, 'd']]], ['Burned Tunnel', null, [['Spelunking EXP %', 80, 1000, 100, 'd'], ['Grand Discovery multiplier', 2, 3000, 5e4, 'f'], ['POW multiplier', 12, 3500, 2e6, 'f']]]];
const ELIXIR = [['Stamina return', '25% of the stamina used comes back until that player runs out'], ['Hole finder', 'highlights the area that holds the way down'], ['Second wind', '50% chance to regain 30% stamina when a player runs out'], ['Amber boost', '+1% amber per 10 stamina already used in the delve'], ['Green POW', '5x POW, but 20% of it is lost each depth'], ['Hammer spread', 'for 2 depths, 60% chance that a destroyed object hits a neighbour'], ['Double amber', '+25% chance for double amber'], ['Purple shadow', 'Shadow Strikes 1.5x more common, 30% more multi strikes'], ['Nova', 'triggers a Nova Blast'], ['Grand Discovery', '5x Grand Discovery chance, 2x stamina cost, POW divided by 100'], ['Red heart POW', '100x POW for 4x stamina cost, and it stacks'], ['No label', 'the game does not say']];
// Menagerie missions: name, step, first target, progress (null = only the game shows it), icon, where
const MISSIONS = [
  ['Account LV', 2000, 4000, (x) => x.tome(5)?.q ?? x.sum(x.chars.map((c) => c.lv(0))), 'ClassIcons0', 'level every character'], ['Sneaking Mastery', 1, 1, (x) => x.num(x.o[232]), 'ClassIcons58', 'Sneaking in World 6'], ['Total depths', 500, 500, (x) => x.sum(sp(x, 1)) + x.sum(sp(x, 47)), 'ClassIcons60', 'any Spelunking tunnel, Manic depths included'],
  ['Crops found', 25, 200, (x) => Object.keys(x.s.FarmCrop || {}).length, 'ClassIcons57', 'evolve new crops in Farming'], ['Endless wins', 50, 50, (x) => x.num(x.o[319]), 'ClassIcons59', 'Endless Summoning in World 6'], ['Worship waves', 200, 500, (x) => x.sum(x.s.TotemInfo?.[0]), 'ClassIcons50', 'best wave of every Worship totem'],
  ['God Rank', 5, 5, (x) => Math.round(x.num(x.s.Divinity?.[25]) - 10), 'ClassIcons55', 'Divinity in World 5'], ['Turkey meal LV', 10, 100, (x) => x.num(x.s.Meals?.[0]?.[0]), 'ClassIcons51', 'the first meal in Cooking, World 4'], ['Clamworks class', 1, 3, (x) => x.num(x.o[464]), 'ClamPearl0', 'promotions at Musselini in The Clamworks'],
  ['Minehead wins', 3, 9, (x) => x.num(res(x, 7)[4]), 'w7B2', 'Depth Charge at Minefield'], ['Sushi types', 5, 40, sushiTypes, 'w7B4', 'Sushi Station at Sushi Perimeter'], ['Jelly operations', 4, 14, (x) => x.num(res(x, 7)[9]), 'w7B5', 'obstructions cleared at the Jelly Operator'], ['Opals earned', 50, 400, (x) => x.sum(x.s.Holes?.[7]) + x.num(x.s.GemItemsPurchased?.[5]), 'HoleGshape0', 'opals for Villagers in The Hole, World 5. Counted without bonus sources, so the game may show more'],
  ['Glimbo trades', 200, 1000, (x) => x.sum(res(x, 12)), 'w7B3', 'Glimbo at Pirate Upper Deck'], ['Button presses', 25, 150, (x) => x.num(x.o[594]), 'w7B7', 'the Button at Trench Precipice'], ['Farming stickers', 10, 80, (x) => x.sum(res(x, 9)), 'FarmCrop1', 'stickers found while farming'], ['Tome score', 5000, 35000, tomeTotal, 'TalentBook1', 'any Tome row'],
  ['Rat King crowns', 5, 60, (x) => res(x, 11).length, 'ClassIcons56', 'Rat King boxes in Gaming'], ['Artifact findings', 15, 210, (x) => x.list(x.s.Sailing?.[3]).reduce((t, v) => t + Math.max(0, x.num(v)), 0), 'ClassIcons54', 'Sailing artifacts, every tier counts'], ['Slab items', 50, 1700, (x) => x.list(x.s.Cards1).length, 'CardPack2', 'pick up items that are new to the Slab'],
  ['Copper sample digits', 2, 10, copperDigits, 'Copper', 'a bigger Copper sample in the 3D Printer'], ['Greenstacks', 30, 250, (x) => x.list(x.s.GreenStacks).length, 'GoldBar', '10M of one item in storage'], ['Emperor Showdown', 25, 100, (x) => x.num(x.o[369]), 'ClassIcons59', "Emperor's Castle in World 6"], ['Cavern layers', 20, 60, (x) => [1, 3, 5, 7].reduce((t, i) => t + x.num(x.s.Holes?.[11]?.[i]), 0), 'HoleGshape1', 'resource caverns in The Hole'],
  ['Bits digits', 10, 80, (x) => Math.floor(Math.log10(Math.max(1, x.num(x.s.Gaming?.[0])))), 'ClassIcons56', 'hold more Gaming bits'], ['Fractal Megafeathers', 5, 20, (x) => Math.max(0, x.num(x.o[262]) - 9), 'ClassIcons1', 'Orion'], ['Eclectic Megafish', 3, 6, (x) => Math.max(0, x.num(x.o[279]) - 11), 'Fish1', 'Poppy'], ['Chromatic Megaflesh', 2, 1, (x) => Math.max(0, x.num(x.s.Bubba?.[1]?.[8]) - 11), 'Quest112', 'Bubba'],
  ['Palette LVs', 150, 1500, (x) => x.sum(sp(x, 9)), 'ClassIcons56', 'harvest coloured plants in Gaming'], ['Summoning boss kills', 5, 25, (x) => [0, 1, 2, 3, 4, 5, 6].reduce((t, k) => t + x.num(x.s.KRbest?.[`SummzTrz${k}`]), 0), 'ClassIcons59', 'Summoning boss stones in World 6'], ['Deathnote boss points', 15, 25, null, 'ClassIcons49', 'boss page of the Death Note, shown in game'], ['Sigil LVs', 10, 80, (x) => { const l = x.list(x.s.CauldronP2W?.[4]); let t = 0; for (let i = 0; i < l.length / 2; i++) t += x.num(l[1 + 2 * i], -1) + 1; return t; }, 'ClassIcons46', 'sigils in Alchemy'], ['Killroy Prime kills', 50000, 150000, (x) => Object.entries(x.s.KRbest && typeof x.s.KRbest === 'object' ? x.s.KRbest : {}).reduce((t, [k, v]) => (k.includes('SummzTrz') ? t : t + x.num(v)), 0), 'ClassIcons6', 'best Killroy Prime runs, summed over every mob'],
];
export const BOOST = [['+1 mission', 'ClassIcons61'], ['Lumi per rank', 'w7B8'], ['Black Star', 'ClassIcons56'], ['Research EXP', 'ClassIcons61'], ['Cooking speed', 'ClassIcons51'], ['Shrine max LV', 'ClassIcons49'], ['Organic Label', 'ClassIcons57'], ['Summoning cost', 'ClassIcons59'], ['Minehead doubler', 'w7B2'], ['Sailing treasure', 'ClassIcons54'], ['Sushi doubler', 'w7B4'], ['Forge speed', 'ClassIcons43'], ['Jelly doubler', 'w7B5'], ['Shiny Critters', 'ClassIcons48'], ['Essence', 'ClassIcons59'], ['Slow Roast Wiz', 'ClassIcons50'], ['Orion', 'ClassIcons1'], ['Atom max LV', 'ClassIcons49'], ['Poppy', 'Fish1'], ['Land Rank EXP', 'ClassIcons57'], ['Bubba', 'Quest112'], ['Cooking Mastery', 'ClassIcons51'], ['Spelunking POW', 'ClassIcons60'], ['Class EXP', 'ClassIcons0'], ['Drop Rate', 'ClassIcons21']];
export const UNLOCK = [['Verisimilitude Artifacts', 'ClassIcons54'], ['Spelunking shortcuts', 'ClassIcons60'], ['Singularity Mode', 'DivGod10'], ['Pink Jellyfish', 'w7B5'], ['Musselini page 2', 'ClamPearl1'], ['Blue Jellyfish', 'Ladle'], ['Omega Arcade Balls', 'PremiumGem'], ['Red Jellyfish', 'Spelunking1'], ['Crucible Mode', 'ClassIcons52'], ['Pillar Coral +3 LV', 'Coral1'], ['Silver Jellyfish', 'ObolFrag'], ['+10 Shiny LV', 'ClassIcons52'], ['Yellow Jellyfish', 'ClassIcons49'], ['Nightmariners', 'ClassIcons54'], ['2 Legend Talents', 'TalentBook1'], ['Keep Stim', 'ClassIcons60'], ['New Atom', 'ClassIcons49'], ['Elegant Flair', 'EquipmentStatues30'], ['Wizard trait doubler', 'ClassIcons50'], ['Legend Talent max LV', 'TalentBook2'], ['+10 Cooking LV', 'ClassIcons51'], ['T11 Tiny Cogs', 'ClassIcons49'], ['Multi stickers', 'FarmCrop2'], ['Green Jellyfish', 'EquipmentNametag28'], ['New Magnifier', 'ClassIcons61']];
const JELLIES = [['Pink Jellyfish', 3, 'w7B5', 'coins buy shells and Lumi per hour'], ['Blue Jellyfish', 5, 'Ladle', 'deposited Ladles cook for you every day and are not used up'], ['Red Jellyfish', 7, 'Spelunking1', 're-reads every Spelunking page you have read; the multi grows with days waited'], ['Silver Jellyfish', 10, 'ObolFrag', 'obol fragments raise obol MISC bonuses'], ['Yellow Jellyfish', 12, 'ClassIcons49', 'builds from your 8th Construction slot'], ['Green Jellyfish', 23, 'EquipmentNametag28', '12 Top 0.1% nametags become the Top 0.01% one']];
const SHELVES = [30, 46, 58, 31, 9, 41, 70, 37, 78, 35, 27, 71, 20, 60, 32, 19, 79, 2, 61, 57, 23, 0, 47, 10, 80, 28, 21, 68, 73, 24, 50, 56, 38, 81, 42, 43, 3, 62, 18, 11, 52, 36, 29, 72, 22, 76, 44, 69, 48, 74, 25, 17, 33, 39, 4, 63, 12, 75, 26, 77, 53, 49, 40, 1, 51, 82, 59, 45, 55];
const JELLY_PTS = [[3, 5], [15, 4], [32, 3], [43, 3], [48, 3], [52, 3]]; // per world: obstruction, outpost PTS
const ROYAL = [['Heracles', 'total damage', 25], ['Plutus', 'drop rate', 50], ['Ymir', 'extra kills', 100], ['Minerva', 'Class EXP', 250]];
const ORBLET = [['Emulsion', 2, 50, 5, 'chance to get 1M statues of EXP when a cluster forms'], ['Hydration', 3, 1.08, 200, '+5% collection for all outposts per level'], ['Talented', 5, 1.12, 100, '+1 Royal Guardian talent point per level'], ['Full Clear', 10, 1.25, 50, 'extra kills for clearing maps'], ['Glorification', 25, 1.25, 50, '10% chance to glorify an outpost: +10 PTS, 2x EXP, one more unit'], ['Intervene', 20, 1.125, 100, 'Regal Intervention triggers more'], ['Stronk Rank', 50, 1.2, 50, '+5% rank EXP per level'], ['Bargain', 100, 1.5, 25, 'all Masterclass upgrades cost less'], ['Long Range', 200, 1.105, 20, '+1px connection range per level'], ['Parchmore', 500, 1.15, 100, '+1% Parchment drops per level']];
const LEGEND_ICON = 'Coral1 ClassIcons21 FoodG1 ClassIcons57 ClassIcons59 aUpgradesY10 ClassIcons58 TalentBook1 ClassIcons57 Trophy17 ClassIcons56 ClassIcons54 HoleGshape0 ClassIcons51 aUpgradesO1 ClassIcons53 ClassIcons6 ClassIcons49 ClassIcons49 Refinery1 ClassIcons42 CardPack1 TalentBook3 ClassIcons14 TalentBook4 FoodG2 ClassIcons1 HoleGshape2 CardPack2 HoleGshape3 ClassIcons60 ClassIcons46 PetEgg ClassIcons49 ClassIcons58 ClassIcons49 Quest107 Crystal1 ClassIcons50 TalentBook2 w7B2 w7B5'.split(' ');
const LEGEND_TOP = [39, 7, 38, 2, 37, 1, 16, 21, 10];
const FEVER = [[130, 'Yellow', [2, 13, 3, 18, 5]], [131, 'Red', [9, 23, 33, 1, 16]], [132, 'Brown', [20, 31, 19, 27, 8]], [152, 'Green', [34, 30, 29, 6, 26]]], FEVER_MEN = [35, 33, 36, 0, 20, 31, 15, 32, 6];
const ZENITH = [['True Zen', 1, 1.14, 250, 'EquipmentStatues1'], ['Kruk Bubbles', 2, 6, 5, 'aUpgradesO1'], ['Lamp Boost', 5, 1.09, 200, 'HoleGshape4'], ['Double Cluster', 8, 1.17, 100, 'Quest110'], ['Bubble Boost', 15, 1.5, 25, 'aUpgradesG1'], ['Super Dupers', 50, 1.7, 25, 'TalentBook1'], ['Most Grandiose', 250, 1.25, 50, 'ClassIcons60'], ['Giga Symbols', 1000, 1.15, 100, 'ClassIcons58'], ['Woozle Wuzzle', 5000, 1.125, 30, 'ClassIcons61'], ['Classy Gogo', 1e4, 1.115, 100, 'ClassIcons0'], ['Kingdomercial', 25000, 1.41, 100, 'ClassIcons16'], ['Lumilicious', 1e7, 1.25, 50, 'w7B8']];
const ZEN_ORDER = [3, 0, 2, 5, 4, 6, 1, 7, 8, 9, 10, 11];
// Reefs: name, max, price, growth, bonus, Lil' Fishie map, x, y
const REEF = [['Brain Coral', 15, 10, 1.25, 'Grind Time bubble gains LVs every day', 301, 241, 614], ['Carnation Coral', 13, 5000, 2.7, 'Luminous Shells for the Menagerie', 324, 139, 752], ['Anemone Coral', 10, 15, 1.75, 'a new Tome Epilogue bonus per level', 305, 826, 732], ['Pillar Coral', 12, 10, 1.65, 'a new Ninja Knowledge upgrade per level', 303, 1147, 454], ['Paragorgia Coral', 10, 40, 1.6, 'higher Gallery bonuses and trophy slots', 311, 450, 318]];
const DANCE = [['', 20, '+2% daily reef coral'], ['Coral1', 100, '+5% Spelunking POW'], ['Coral2', 250, '+3% Spelunking amber'], ['Coral3', 1000, '+4% to a Class EXP multiplier'], ['Coral4', 3000, '+3% Research EXP'], ['Coral5', 25000, '+5% Minehead damage and money'], ['Coral6', 5e5, '+1% Lumi gains'], ['Coral7', 1e7, 'a bonus the game does not name yet'], ['Coral8', 2.5e8, 'a bonus the game does not name yet']];
const KID = [['Link a god to all', 0], ['Blessing max LV', 600], ['God Rank Class EXP', 900], ['Minor Link boost', 1200], ['PTS per reef level', 1500], ['Daily coral', 1750], ['Transmuter, Div PTS multi', 500], ['Transmute value', 3000], ['Divinity EXP', 5000], ['AFK time elapse', 8000], ['Lumi per hour', 10000], ['God Rank damage', 12000]];
const kidPrice = (i, lv) => (i === 1 ? 6e7 * 1.25 ** lv : i < 6 ? 1e7 * 6 ** i * 1.1 ** lv : i > 9 ? (5 + 2 * (i - 6)) ** (i - 6) * 1.85 ** lv : (7 + 2 * (i - 6)) ** (i - 6) * 1.13 ** lv);
const ADVICE = [['Life and Death', 'faster W7 mob respawn', 26, 4000, 10, 'w7A1'], ['Being Tired', 'max stamina in Spelunking', 29, 4300, 8, 'ClassIcons60'], ['Sleeping', 'Spelunking AFK gains', 31, 4600, 20, 'Spelunking0'], ['Murder One', 'kill per kill in W7', 33, 5050, 10, 'ClassIcons6'], ['Being Smart', 'Class EXP', 35, 5600, 25, 'ClassIcons0'], ['Materialism', 'double Golden Food drops', 38, 6250, 10, 'FoodG1'], ['Settlement', 'extra clear for Royal Guardian', 41, 7000, 15, 'ClassIcons16']];
const CLAM = [['Pearl Value', 'ClamPearl0', 'pearls worth more', 1.2], ['Clam Comrades', 'w7A6', 'more clams on the map, 25 at most', 5], ['Lucky Day', 'ClamPearl0', 'chance for 10x pearls', 1.5], ['Multi-Scalping', 'ClassIcons6', 'pearl value from Multikill', 1.4], ['Frugality', 'Cash', 'cheaper upgrades', 1.15], ['Pure Pearls', 'ClamPearl1', 'adds Pure Pearls to the drops', 1.5], ['Encystation Up', 'ClassIcons21', 'more pearl drops', 1.35], ['Shinier Pearls', 'ClamPearl1', 'all pearls worth more', 1.25], ['Anti Inflation', 'Cash', 'cheaper upgrades', 1.22]];
const CLAM_BON = [1, 1, 3, 1, 12, 50, 10, 10, 16];
const CLAM_PAY = [['+1 Grade for 2 Gallery slots', 'Trophy17'], ['+1 Legend Talent point', 'TalentBook1'], ['+10 LV a day, Kattlekruk bubbles', 'aUpgradesO1'], ['+5% Meritocracy multi', 'TalentBook4'], ['+1 Legend Talent point', 'TalentBook1'], ['+20% daily coral', 'Coral1'], ['+15 LV a day from Brain Coral', 'Coral2'], ['+3% Gallery bonuses', 'Trophy18'], ['+25% Lumi rate', 'w7B8'], ['1.25x Research EXP', 'ClassIcons61'], ['10x cooking speed', 'ClassIcons51'], ['2x Spelunking POW', 'ClassIcons60']];
const FLESH = ['+1% meat per upgrade level', 'IdleOn bonuses 1.2x', 'two gifts per run', 'IdleOn bonuses 1.4x', 'one more die, bad rolls ignored', 'emulsify a Charisma attribute for 3x', 'IdleOn bonuses 1.6x', 'start each run with 50 pats', '75% chance for free smoked meat', 'IdleOn bonuses 1.8x', 'double chance for Dollars, Quarters and Nickels', 'IdleOn bonuses 2x, +0.2x per extra one'];
const COMP_PATH = [['Elemental', 1, [3, 2, 4, 5, 106, 8, 12, 6, 7, 107, 118, 10, 110, 116, 9, 113, 11, 114, 109, 108, 117, 115, 112, 111]], ['Fighter', 13, [14, 17, 119, 18, 120, 16, 15, 21, 122, 124, 19, 123, 20, 121, 22, 129, 125, 130, 134, 128, 127, 133, 24, 25, 132, 131, 23, 135, 26, 136, 126]], ['Survival', 27, [28, 29, 139, 35, 137, 30, 142, 34, 140, 141, 32, 145, 31, 37, 138, 38, 146, 33, 144, 36, 148, 147, 150, 149, 39, 143]], ['Nomadic', 40, [42, 41, 43, 44, 45, 154, 151, 47, 152, 49, 48, 155, 46, 52, 50, 157, 53, 158, 153, 56, 51, 156, 164, 55, 163, 57, 162, 159, 167, 54, 161, 58, 166, 160, 165, 168, 169, 59]]];
const GRIM_ACC = [4, 5, 9, 11, 14, 17, 22, 24, 26, 29, 35, 36, 39, 44, 45, 51], GRIM_ICON = { 4: 'ClassIcons51', 5: 'ClassIcons51', 9: 'ClassIcons57', 11: 'HoleGshape0', 14: 'FarmCrop1', 17: 'TalentBook1', 22: 'FarmCrop2', 24: 'ClassIcons0', 26: 'ClassIcons51', 29: 'HoleGshape1', 32: 'TalentBook2', 35: 'ClassIcons6', 39: 'TalentBook1', 44: 'ClassIcons21', 45: 'TalentBook3', 51: 'ClassIcons49' };
const CLASS_ICON = { 'Death Bringer': 'ClassIcons14', 'Royal Guardian': 'ClassIcons16', 'Wind Walker': 'ClassIcons29', 'Arcane Cultist': 'ClassIcons40' };

// ---- save lookups
const f = (x, v) => x.fmt(v);
function sp(x, i) { return x.list(x.s.Spelunk?.[i]); }
function res(x, i) { return x.list(x.s.Research?.[i]); }
export function men(x, i) { return x.list(x.s.Menagerie?.[i]); }
function rg(x, i) { return x.list(x.s.RoyalG?.[i]); }
function sushiTypes(x) { const l = x.list(x.s.Sushi?.[5]); let n = 0; while (n < l.length && x.num(l[n], -1) >= 0) n++; return n; }
function tomeTotal(x) { let t = 0; for (let i = 0; i < 200 && x.tome(i); i++) t += x.num(x.tome(i).points); return t; }
function copperDigits(x) { const p = x.list(x.s.Print), i = p.indexOf('Copper'); return i < 0 ? 0 : Math.ceil(Math.log10(Math.max(1, x.num(p[i + 1])))); }
const grid = (x, i) => x.num(res(x, 0)[i]);
const mapNm = (x, m) => x.w.WORLD.mapNames[m] || 'the next map';
const mobId = (raw) => (raw ? 'monster:' + raw : undefined);
const mobNm = (x, raw) => x.w.node('monster:' + raw)?.n || x.C.mobNames?.[raw] || raw;
const jade = (x, i) => { const c = '_abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'[i]; return !!c && String(x.s.Ninja?.[102]?.[9] ?? '').includes(c); };
const plural = (n, w, m = w + 's') => `${n} ${n === 1 ? w : m}`;
const join = (l, n = 3) => (l.length <= n ? l.join(', ') : `${l.slice(0, n).join(', ')} and ${l.length - n} more`);
const cls = (x, name) => x.chars.filter((c) => c.cls === name);
const spOpen = (x) => sp(x, 0).some((v) => x.num(v) > 0);
const left = (x, i, m, d = 0) => x.num(x.list(x.s[`KLA_${i}`]?.[m])[d], NaN);
// How each W7 map is reached: from map, portal.
const ROAD = { 302: [301, 0], 303: [302, 0], 304: [303, 1], 305: [304, 0], 306: [305, 1], 307: [303, 0], 308: [307, 1], 309: [308, 0], 310: [307, 0], 311: [310, 0], 312: [311, 0], 315: [305, 0], 316: [315, 0], 317: [316, 0], 318: [317, 1], 319: [318, 0], 320: [319, 0], 321: [320, 0], 322: [321, 0], 323: [322, 0], 324: [323, 0], 325: [317, 0], 326: [325, 0] };
function pathTo(m) { const l = []; for (let k = m, n = 0; ROAD[k] && n < 30; n++) { l.unshift([...ROAD[k], k]); k = ROAD[k][0]; } return l; }
// First closed portal for one character on the way to a W7 map, null when the way is open.
function closed(x, i, m) {
  if (!x.s[`KLA_${i}`]) return { i, from: 301, to: 302, kills: x.num(x.list(x.C.mapPortals?.[301])[0]), doors: pathTo(m).length || 1 };
  const road = pathTo(m), at = road.findIndex(([from, d]) => !(left(x, i, from, d) <= 0));
  if (at < 0) return null;
  const [from, d, to] = road[at], k = left(x, i, from, d);
  return { i, from, to, kills: Number.isFinite(k) ? Math.max(0, k) : x.num(x.list(x.C.mapPortals?.[from])[d]), doors: road.length - at };
}
const can = (x, m) => x.chars.filter((c) => !closed(x, c.i, m));
const nearest = (x, m) => x.chars.map((c) => closed(x, c.i, m)).filter(Boolean).sort((a, b) => a.doors - b.doors || a.kills - b.kills)[0] || null;
// One line on how to get a character to a W7 map.
function wayText(x, m) {
  const ok = can(x, m);
  if (ok.length) return `${ok.length === x.chars.length ? 'Every character' : join(ok.map((c) => c.name))} can walk there now.`;
  const b = nearest(x, m);
  if (!b) return 'Open the portals from the W7 town in order.';
  const crew = CREW[b.from] && ROAD[b.to]?.[1] === 0 ? ` That portal needs ${CREW[b.from]} characters to clear the map.` : '';
  return `${x.chars[b.i].name} is closest: ${f(x, b.kills)} kills left on ${mapNm(x, b.from)}${b.doors > 1 ? `, then ${plural(b.doors - 1, 'more portal')}` : ''}.${crew}`;
}
const lockOr = (open, build, text = 'This system has no progress in the save yet. Its NPC is in or near Shimmerfin Grove in World 7.') => (open ? build() : [{ type: 'tips', items: [{ title: 'Not open yet', text, tone: 'warn' }] }]);

// ---- spelunking
const spLv = (x, i) => x.num(sp(x, 5)[i], -1);
const shopCost = (x, i) => { const [x1, x2, , , c, r] = SHOP[i], lv = spLv(x, i), l = Math.max(0, lv), base = spelunkCut(x, madeSushi(x)) * (10 + l) * x1 * 9.5 ** c * 6.3 ** r * (i >= 52 ? 1e7 : 1) * (i >= 66 ? 1e9 : 1); return lv < 0 ? base : 0.25 * base * x2 ** l + l * l + 5 * l; };
const shopName = (x, i) => x.w.node('spelunkupgrade:SpelunkUpg' + i)?.n || x.C.spelunkShop?.[i]?.name || `Upgrade ${i + 1}`;
const bossNext = (x) => CAVE.findIndex((_, i) => !(x.num(sp(x, 0)[i]) > 0));
const found = (x) => new Set(sp(x, 6).map(String));
const chVal = (b, lv) => { const d = b[2] ? (b[1] * lv) / (lv + b[2]) : b[1] * lv; return b[4] === 'm' ? 1 + d : b[4] === 'f' ? Math.max(1, d) : d; };
const chText = (b, lv) => (['m', 'f'].includes(b[4]) ? `${chVal(b, lv).toFixed(2)}x` : `+${Math.round(10 * chVal(b, lv)) / 10}`);
const chCap = (b) => (b[4] === 'm' ? `${1 + b[1]}x` : b[4] === 'f' ? `${b[1]}x` : b[2] ? `+${b[1]}` : 'none');
// Daily page reads: 5, or 8 once the Spelunking rift mastery bonus is on (Rift 15+, account Spelunking rank 5, 500+ total LV).
const readCap = (x) => 5 + (x.num(x.s.Rift?.[0]) >= 15 && x.sum(x.chars.map((c) => Math.max(0, c.lv(19)))) >= 500 ? 3 : 0);
const reads = (x) => (x.resetPassed ? readCap(x) : Math.max(0, readCap(x) - x.num(x.o[410])));
const stamina = (x) => x.chars.map((c) => ({ ...c, st: x.num(sp(x, 3)[c.i]), sl: Math.max(0, c.lv(19)) }));

const spelunk = {
  id: 'spelunking', name: 'Spelunking', world: 7, icon: 'ClassIcons60', tagline: 'Tunnels, lore bosses and who should delve', books: ['spelunking'],
  how: [
    { title: 'Each boss opens a system', text: 'A lore boss waits at a fixed depth in each tunnel. Killing it opens the next tunnel and one feature elsewhere in the game, so the next boss is always the goal.', icon: 'ClassIcons60' },
    { title: 'POW first, then depth', text: 'Objects you cannot break stop you. POW comes from the first shop column, Chapter Two, Five, Six and Seven pages, W7 merits and total Spelunking LV.', icon: 'Spelunking1' },
    { title: 'Amber runs', text: 'Amber pays for POW. Guides rotate Rustbelt, Blushpit and Chucklemire, start with a full Overstim meter, clear with Shadow Strikes and leave by the Escape Rope.', icon: 'ClassIcons60' },
    { title: 'Depth runs', text: 'For a boss or a record, break as few objects as you can and save stamina for the way down. Best depths also feed Depthing the POW and Amber from the Depths.', icon: 'ClassIcons60' },
    { title: 'Boss runs', text: 'Go with a full crew. Guides use the Red heart and Green POW elixirs; Red heart is 100x POW but costs 4x stamina and stacks.', icon: 'PureWater' },
    { title: 'Stamina grows with level', text: 'Each Spelunking LV is +1 max stamina for that character and feeds Learning the POW for everyone. Rotate low characters through an AFK tunnel.', icon: 'Quest108' },
  ],
  summary(x) {
    if (!spOpen(x)) return { headline: 'Not open yet', sub: 'Talk to Toobus Goobus in Shimmerfin Grove', locked: true };
    const k = bossNext(x);
    return k < 0 ? { headline: 'All lore bosses beaten', sub: 'Push depth records and discoveries', cur: CAVE.length, goal: CAVE.length } : { headline: `Next: ${CAVE[k][1]}`, sub: `${CAVE[k][0]}, best depth ${x.num(sp(x, 1)[k])} of ${CAVE[k][4]}`, cur: k, goal: CAVE.length };
  },
  build(x) {
    return { blocks: lockOr(spOpen(x), () => {
      const k = bossNext(x), st = stamina(x), crew = [...st].sort((a, b) => b.st - a.st), pow = x.num(sp(x, 8)[6]), depths = sp(x, 1), c = CAVE[k];
      const merit = x.num(x.s.TaskZZ2?.[6]?.[0]), low = [...st].sort((a, b) => a.sl - b.sl).slice(0, 3);
      const cheap = [0, 1, 2, 3].filter((i) => spLv(x, i) >= 0).map((i) => [shopName(x, i), shopCost(x, i)]).sort((a, b) => a[1] - b[1])[0];
      const out = [{ type: 'stats', items: [
        { label: 'Amber held', value: x.num(sp(x, 4)[0]), icon: 'ClassIcons60' }, { label: 'Lore bosses', value: `${k < 0 ? CAVE.length : k} / ${CAVE.length}`, tone: 'gold' }, { label: 'Total depths', value: x.sum(depths) },
        { label: 'Total Spelunking LV', value: x.sum(st.map((q) => q.sl)) }, { label: 'Page reads left today', value: reads(x), sub: `of ${readCap(x)} a day`, tone: reads(x) ? 'good' : '' }, { label: 'Stamina Batteries', value: x.own('Quest108').total, id: 'item:Quest108', icon: 'Quest108' }] }];
      if (k >= 0) out.push({ type: 'steps', title: `Route to ${c[1]}`, note: `Reward: ${c[5]}.`, items: [
        { title: 'Read Chapter Two pages for POW', state: pow >= 1000 ? 'done' : x.own('Spelunking1').total >= 1e4 ? 'ready' : 'next', text: `POW bonus LV ${pow}, now ${chText(CH[1][2][2], pow)}, cap 5x. It needs 10,000 pages in one stack; you hold ${f(x, x.own('Spelunking1').total)}. Park characters in Decaying Crevasse at Barnacle Curb to farm them.`, items: ['Spelunking1'] },
        { title: 'Level the first shop column', state: 'next', text: cheap ? `Cheapest now: ${cheap[0]}, ${f(x, cheap[1])} amber. Keep the four prices level.` : 'Unlock it in the Spelunk Shop.' },
        { title: 'Put W7 merits into Spelunking POW', state: merit >= 15 ? 'done' : 'open', text: `${merit} of 15 bought at the Task Board, +15% each in its own multiplier. Max stamina merit: ${x.num(x.s.TaskZZ2?.[6]?.[2])} of 5.` },
        { title: 'Fill the crew', state: 'open', text: `Most stamina at save time: ${crew.slice(0, 3).map((q) => `${q.name} ${Math.floor(q.st)}`).join(', ')}. Guides list about ${f(x, c[3])} stamina for this boss.`, items: ['Quest108'] },
        { title: `Fight ${c[1]} in ${c[0]}`, state: 'open', text: `It waits at depth ${c[4]}; your best there is ${x.num(depths[k])}. Guides try it from about ${f(x, c[2])} POW; its own requirement is ${f(x, BOSS_POW[k])}.` },
      ] });
      out.push({ type: 'tiles', title: 'Tunnels', size: 'l', note: 'All tunnels are entered from the hole in Shimmerfin Grove. The picture is the system the boss unlocks.', items: CAVE.map((q, i) => ({ icon: q[6], name: q[0], top: i < k || k < 0 ? 'beaten' : `d${q[4]}`, cur: x.num(depths[i]), goal: Math.max(q[4], x.num(depths[i])), state: k < 0 || i < k ? 'done' : i === k ? 'next' : 'locked', note: `${q[1]} at depth ${q[4]}. Unlocks ${q[5]}` })) });
      out.push({ type: 'chars', title: 'Crew: who to send, who to train', items: crew.map((q, n) => ({ i: q.i, text: `Spelunking LV ${q.sl}, ${Math.floor(q.st)} stamina at save time`, note: low.some((r) => r.i === q.i) ? 'One of your lowest: park in Decaying Crevasse at Barnacle Curb for EXP and Chapter Two pages' : n < 3 ? 'Most stamina: send first' : '', state: low.some((r) => r.i === q.i) ? 'next' : n < 3 ? 'ready' : 'open' })) });
      out.push({ type: 'places', title: 'Where', items: [{ map: 300, id: 'npc:Toobus_Goobus', state: 'open', note: 'Start delves and open the Spelunk Shop here.' }] });
      out.push({ type: 'bars', title: 'Biggest Haul digits', note: 'Every digit feeds Hauling the POW. The shortest bars are the cheapest to raise.', items: CAVE.map((q, i) => ({ icon: q[6], label: q[0], cur: Math.ceil(Math.log10(Math.max(1, x.num(sp(x, 2)[i])))), goal: 25, note: `Best haul ${f(x, x.num(sp(x, 2)[i]))} amber`, n: x.num(sp(x, 2)[i]) })).filter((r) => r.n > 0) });
      return out;
    }) };
  },
  sources: ['https://gameslikefinder.com/article/idleon-spelunking-guide/', 'https://www.digitaltq.com/wiki/idleon/spelunking'],
};

const chapters = {
  id: 'spelunk-chapters', name: 'Spelunking chapters', world: 7, icon: 'Spelunking1', tagline: 'Where each page drops and what it levels', books: [],
  how: [
    { title: 'Pages come from AFK tunnels', text: 'Park a character in the spelunking tunnel of a map. It earns Spelunking EXP and pages of that chapter, which stack in the inventory.', icon: 'Spelunking0' },
    { title: 'Hold down to read', text: 'Holding down on a stack uses it up and levels a random bonus of that chapter. A bonus can only roll when the stack is at least as big as its page count.', icon: 'Spelunking1' },
    { title: 'Five reads a day', text: 'You get 5 reads a day, or 8 once the Spelunking mastery in the Rift is high enough. Do not spend one on a stack below the bonus you want.', icon: 'Spelunking2' },
    { title: 'Big stacks open the good ones', text: 'Let Chapter Two grow past 10,000 pages for POW and 200,000 for amber. More pages also level the bonus more.', icon: 'Spelunking1' },
    { title: 'Efficiency first', text: 'Chapter One gives total efficiency from 2,000 page stacks, up to +1000%. It speeds up every later page farm, so fix it when it is still LV 0.', icon: 'Spelunking0' },
    { title: 'Re-reading later', text: 'The Red Jellyfish in the Menagerie remembers the pages you read and re-reads them all.', icon: 'w7B5' },
  ],
  summary(x) {
    if (!spOpen(x)) return { headline: 'Not open yet', sub: 'Start Spelunking in Shimmerfin Grove', locked: true };
    const open = CH.map((c) => !!c[1] && can(x, c[1]).length > 0), zero = CH.reduce((t, c, i) => t + (open[i] ? c[2].filter((_, j) => !x.num(sp(x, 8)[4 * i + j])).length : 0), 0);
    return { headline: zero ? `${plural(zero, 'bonus', 'bonuses')} still LV 0` : 'Open chapters all started', sub: `At least ${plural(reads(x), 'page read')} left today`, cur: open.filter(Boolean).length, goal: CH.length };
  },
  build(x) {
    return { blocks: lockOr(spOpen(x), () => {
      const lv = (i, j) => x.num(sp(x, 8)[4 * i + j]), open = CH.map((c) => !!c[1] && can(x, c[1]).length > 0);
      const goals = CH.flatMap((c, i) => c[2].map((b, j) => ({ c, i, b, lv: lv(i, j) })));
      const key = (g) => (/POW/.test(g.b[0]) ? 0 : /Total eff/.test(g.b[0]) ? 1 : /Amber/.test(g.b[0]) ? 2 : 3) * 1e9 + g.b[3];
      const first = goals.filter((g) => open[g.i] && !g.lv && g.b[4] !== 'f').concat(goals.filter((g) => open[g.i] && !g.lv && g.b[4] === 'f')).sort((a, b) => (a.b[4] === 'f') - (b.b[4] === 'f') || key(a) - key(b));
      const lowest = [...stamina(x)].sort((a, b) => a.sl - b.sl).map((c) => c.name);
      const out = [{ type: 'steps', title: 'Read next', note: `Open bonuses still at LV 0, strongest first. Reads left today: ${reads(x)} at least.`, items: first.slice(0, 6).map((g, k) => ({ title: x.own('Spelunking' + g.i).total >= g.b[3] ? `Read Chapter ${g.i + 1} for ${g.b[0].replace(/ %$/, '')}` : `${g.b[0].replace(/ %$/, '')}, Chapter ${g.i + 1}`, state: x.own('Spelunking' + g.i).total >= g.b[3] ? 'ready' : k ? 'open' : 'next', text: `${x.own('Spelunking' + g.i).total >= g.b[3] ? `You own ${f(x, x.own('Spelunking' + g.i).total)} pages. If no single stack is big enough: ` : ''}Park someone in ${g.c[0]} at ${mapNm(x, g.c[1])} until one stack holds ${f(x, g.b[3])} pages, then hold down on it. Cap ${chCap(g.b)}${g.b[2] ? `, half of the way at LV ${g.b[2]}` : ''}.${g.b[4] === 'f' ? ` Below LV ${Math.ceil(g.b[2] / (g.b[1] - 1))} it gives nothing.` : ''}`, items: ['Spelunking' + g.i] })) }];
      out.push({ type: 'places', title: 'Tunnels: where the pages drop', note: `Lowest Spelunkers, good to park: ${lowest.slice(0, 3).join(', ') || 'none'}.`, items: CH.map((c, i) => (c[1] ? { map: c[1], id: `monster:SpelunkingCard${i}`, name: `${c[0]}, Chapter ${i + 1}`, state: open[i] ? (c[2].some((_, j) => !lv(i, j)) ? 'ready' : 'open') : 'locked', req: c[2].map((b) => b[0].replace(' %', '')).join(', '), note: wayText(x, c[1]) } : null)) });
      out.push({ type: 'farm', title: 'Pages you hold', note: 'The need is the stack for the next bonus above.', items: CH.map((c, i) => ({ raw: 'Spelunking' + i, need: first.find((g) => g.i === i)?.b[3] ?? null, label: `Chapter ${i + 1}`, note: c[1] ? `Drops only in ${c[0]} at ${mapNm(x, c[1])}.` : 'Its tunnel is not on the guides checked. Look for a tunnel on the last W7 maps.', ok: open[i] })).filter((r) => r.ok || x.own(r.raw).total > 0) });
      out.push({ type: 'tiles', title: 'All chapter bonuses', size: 'm', items: goals.map((g) => ({ id: 'item:Spelunking' + g.i, icon: 'Spelunking' + g.i, name: g.b[0], top: `Ch ${g.i + 1}`, bottom: g.lv ? `LV ${g.lv}, ${chText(g.b, g.lv)}` : 'LV 0', cur: g.b[2] ? Math.round((100 * g.lv) / (g.lv + g.b[2])) : undefined, goal: g.b[2] ? 100 : undefined, state: !open[g.i] ? 'locked' : !g.lv ? 'ready' : g.b[2] && g.lv >= 9 * g.b[2] ? 'done' : 'open', note: `Needs ${f(x, g.b[3])} pages in one stack. Cap ${chCap(g.b)}${g.b[2] ? `, half at LV ${g.b[2]}` : ''}` })) });
      return out;
    }) };
  },
  sources: ['https://www.digitaltq.com/wiki/idleon/spelunking', 'https://gameslikefinder.com/article/idleon-spelunking-guide/'],
};

const SHOP_GROUP = ['POW', 'Stamina', 'Amber', 'Hauls', 'Tools', 'Exits', 'Blue amber', 'Elixirs', 'Rare finds', 'Shadow Strike', 'Impact', 'Green amber', 'Hidden', 'Nova', 'Grand', 'Hardhats', 'Red amber', 'Manic', 'Memory', 'Trackometer', 'Hardhats II', 'Pink amber'];
const SHOP_ICON = ['ClassIcons6', 'Quest108', 'ClassIcons60', 'ClassIcons60', 'SmithingHammerChisel', 'TalentBook1', 'ClassIcons60', 'PureWater', 'aUpgradesP1', 'ClassIcons14', 'ClassIcons6', 'ClassIcons60', 'PureWater', 'PureWater', 'Trophy17', 'EquipmentHats21', 'ClassIcons60', 'ClassIcons6', 'PureWater', 'Quest108', 'EquipmentHats30', 'ClassIcons60'];
const shop = {
  id: 'spelunk-shop', name: 'Spelunk Shop', world: 7, icon: 'SmithingHammerChisel', tagline: 'What to buy with amber, and the elixirs', books: [],
  how: [
    { title: 'Columns have one job each', text: 'Column 1 is POW and column 3 is amber; those two decide your progress. The rest are tools, exits, elixirs and rare finds you max as they get cheap.', icon: 'ClassIcons60' },
    { title: 'Keep prices level', text: 'Guides level upgrades of a column to about the same cost, and compare the POW or amber change the shop shows before buying.', icon: 'ClassIcons60' },
    { title: 'Upgrades open in a chain', text: 'Each locked upgrade needs a level in one earlier upgrade of the shop. Buy one level of that one first, then the new upgrade shows up.', icon: 'ClassIcons60' },
    { title: 'Elixir belts', text: 'Amber: Stamina return, Second wind, Amber boost, two Purple shadow. Grand Discovery: swap Amber boost for Grand Discovery. Boss: swap a purple for Red heart POW.', icon: 'PureWater' },
    { title: 'Rare finds', text: 'Column 9 makes objects drop Exalted Stamp Fragments, Prisma Bubbles and junk. Each Prisma Bubble makes the next 1.5x rarer, each Exalted fragment 8x.', icon: 'aUpgradesP1' },
  ],
  summary(x) {
    if (!spOpen(x)) return { headline: 'Not open yet', sub: 'Start Spelunking first', locked: true };
    const amber = x.num(sp(x, 4)[0]), l = SHOP.map((_, i) => i).filter((i) => i !== 30 && spLv(x, i) >= 0 && !(SHOP[i][2] && spLv(x, i) >= SHOP[i][2]) && shopCost(x, i) <= amber);
    return { headline: `${f(x, amber)} amber`, sub: l.length ? `${plural(l.length, 'upgrade')} affordable now` : 'Save for the next level', cur: SHOP.filter((_, i) => spLv(x, i) >= 0).length, goal: SHOP.length };
  },
  build(x) {
    return { blocks: lockOr(spOpen(x), () => {
      const amber = x.num(sp(x, 4)[0]);
      const all = SHOP.map((q, i) => { const lv = spLv(x, i), max = q[2]; return { i, q, lv, max, name: shopName(x, i), cost: shopCost(x, i), done: max > 0 && lv >= max }; }).filter((u) => u.i !== 30);
      const state = (u) => (u.lv < 0 ? (spLv(x, u.q[3]) >= 1 ? 'next' : 'locked') : u.done ? 'done' : u.cost <= amber ? 'ready' : 'open');
      const tile = (u) => ({ id: 'spelunkupgrade:SpelunkUpg' + u.i, icon: SHOP_ICON[u.q[4]], name: u.name, top: u.lv < 0 ? 'locked' : u.max ? `${u.lv}/${u.max}` : `LV ${u.lv}`, bottom: u.done ? 'max' : f(x, u.cost), state: state(u), note: `${SHOP_GROUP[u.q[4]]} column. ${u.lv < 0 ? 'Opens for' : 'Next level costs'} ${f(x, u.cost)}` });
      const best = all.filter((u) => u.lv >= 0 && !u.done).sort((a, b) => a.cost - b.cost), wait = all.filter((u) => u.lv < 0 && spLv(x, u.q[3]) >= 1);
      const cells = Array(88).fill(null);
      all.forEach((u) => { const [, , , , c, r] = u.q; cells[r * 22 + c] = { id: 'spelunkupgrade:SpelunkUpg' + u.i, name: u.name, icon: SHOP_ICON[c], text: u.lv < 0 ? '-' : u.done ? 'max' : String(u.lv), state: state(u), note: `${SHOP_GROUP[c]}. ${u.lv < 0 ? `Needs ${shopName(x, u.q[3])}` : `Next ${f(x, u.cost)} `}` }; });
      return [
        { type: 'stats', items: [{ label: 'Amber held', value: amber, icon: 'ClassIcons60' }, { label: 'Shop levels', value: x.sum(sp(x, 5).map((v) => Math.max(0, x.num(v)))) }, { label: 'Elixir types', value: `${Math.min(12, 1 + Math.max(0, spLv(x, 23)))} / 12` }, { label: 'Prisma Bubbles found', value: x.num(sp(x, 4)[4]), icon: 'aUpgradesP1' }, { label: 'Exalted fragments', value: x.num(sp(x, 4)[3]) }] },
        { type: 'tiles', title: 'POW, cheapest first', size: 'm', items: best.filter((u) => [0, 4, 10].includes(u.q[4]) || [46, 54].includes(u.i)).map(tile) },
        { type: 'tiles', title: 'Amber, cheapest first', size: 'm', items: best.filter((u) => [2, 6, 11].includes(u.q[4]) || [13, 35, 42, 44, 51, 60, 66].includes(u.i)).map(tile) },
        { type: 'tiles', title: 'Next to open', size: 'm', note: 'The upgrade each one needs already has a level, so look for it in the shop now. Bottom: the price of its first level.', items: wait.map(tile) },
        { type: 'tiles', title: 'Everything else you can pay for', size: 'm', note: 'Cheapest first.', items: best.filter((u) => u.cost <= amber && ![0, 2, 4, 6, 10, 11].includes(u.q[4]) && ![13, 35, 42, 44, 51, 60, 66, 46, 54].includes(u.i)).slice(0, 20).map(tile) },
        { type: 'grid', title: 'Whole shop', note: 'Columns run left to right as in the game. A dash is still locked.', cols: 22, cells },
        { type: 'tiles', title: 'Elixirs', size: 'm', note: `Belt now: ${sp(x, 7).map((v) => x.num(v, -1)).filter((v) => v >= 0).map((v) => ELIXIR[v]?.[0]).filter(Boolean).join(', ') || 'empty'}.`, items: ELIXIR.map((e, i) => { const n = sp(x, 7).filter((v) => x.num(v, -1) === i).length; return { icon: 'PureWater', name: e[0], top: n ? `x${n}` : '', state: n ? 'done' : i <= spLv(x, 23) ? 'open' : 'locked', note: e[1] }; }) },
      ];
    }) };
  },
  sources: ['https://gameslikefinder.com/article/idleon-spelunking-guide/', 'https://www.digitaltq.com/wiki/idleon/spelunking'],
};

const disc = {
  id: 'spelunk-discoveries', name: 'Spelunk discoveries', world: 7, icon: 'Trophy17', tagline: 'Which object to break in which tunnel', books: [],
  how: [
    { title: 'Break it once', text: 'Each kind of object counts as a discovery the first time you destroy it. Discoveries multiply Discovering the POW and Amber from \'Em All.', icon: 'ClassIcons60' },
    { title: 'Objects start at a depth', text: 'An object appears from a set depth of its tunnel and needs a set POW. Go back to old tunnels as your POW grows; that raises total depths too.', icon: 'ClassIcons60' },
    { title: 'Grand Discoveries', text: 'After buying Grand Discoveries in the shop, the last object of a tunnel can give one. Each one found in a tunnel halves its chance, and a tunnel stops at 10.', icon: 'Trophy17' },
    { title: 'Grand runs', text: 'Save stamina until a depth is mostly the last object, then use the Grand Discovery elixir. Early tunnels are the easy place to do it.', icon: 'PureWater' },
  ],
  summary(x) {
    const all = ROCKS.reduce((t, l) => t + l.length - 1, 0), have = found(x).size;
    return spOpen(x) ? { headline: `${have} of ${all} found`, sub: plural(x.sum(sp(x, 44)), 'Grand Discovery', 'Grand Discoveries'), cur: have, goal: all } : { headline: 'Not open yet', sub: 'Start Spelunking first', locked: true };
  },
  build(x) {
    return { blocks: lockOr(spOpen(x), () => {
      const have = found(x), k = bossNext(x), last = k < 0 ? CAVE.length - 1 : k, nice = (t) => t.replace(/_/g, ' ').trim();
      const all = ROCKS.flatMap((l, c) => l.slice(1).map((q) => ({ c, n: nice(q[0]), got: have.has(q[0]), pow: 100 * l[0] * q[1], depth: q[3], best: x.num(sp(x, 1)[c]), open: c <= last })));
      const miss = all.filter((q) => !q.got && q.open).sort((a, b) => (a.best < a.depth) - (b.best < b.depth) || a.pow - b.pow);
      return [
        { type: 'tiles', title: 'Missing in tunnels you can enter', size: 'l', note: 'Green ones lie at depths you have already reached, so only POW is missing. Top: first depth. Bottom: POW needed.', items: miss.slice(0, 24).map((q) => ({ icon: CAVE[q.c][6], name: q.n, top: `d${q.depth}`, bottom: `${f(x, q.pow)} POW`, state: q.best >= q.depth ? 'ready' : 'next', note: `${CAVE[q.c][0]}, your best depth there is ${q.best}` })) },
        { type: 'table', title: 'Same list with tunnels', cols: ['Object', 'Tunnel', { label: 'From depth', num: true }, { label: 'Your best', num: true }, { label: 'POW', num: true }], rows: miss.slice(0, 20).map((q) => [q.n, CAVE[q.c][0], q.depth, { text: String(q.best), tone: q.best >= q.depth ? 'good' : '' }, q.pow]) },
        { type: 'tiles', title: 'Grand Discoveries per tunnel', size: 'm', note: spLv(x, 43) >= 1 ? `Shop level ${spLv(x, 43)}. Only the last object of a tunnel gives them.` : 'Buy Grand Discoveries in the Spelunk Shop first.', items: CAVE.map((c, i) => ({ icon: c[6], name: nice(ROCKS[i].at(-1)[0]), top: `d${ROCKS[i].at(-1)[3]}`, cur: x.num(sp(x, 44)[i]), goal: 10, state: i > last ? 'locked' : x.num(sp(x, 44)[i]) >= 10 ? 'done' : x.num(sp(x, 1)[i]) >= ROCKS[i].at(-1)[3] ? 'ready' : 'open', note: `${c[0]}. Your best depth ${x.num(sp(x, 1)[i])}` })) },
        { type: 'tiles', title: 'All discoveries', size: 's', items: all.map((q) => ({ icon: CAVE[q.c][6], name: q.n, top: `d${q.depth}`, state: q.got ? 'done' : !q.open ? 'locked' : q.best >= q.depth ? 'ready' : 'next', note: `${CAVE[q.c][0]}, from depth ${q.depth}, needs about ${f(x, q.pow)} POW` })) },
      ];
    }) };
  },
  sources: ['https://gameslikefinder.com/article/idleon-spelunking-guide/'],
};

// ---- menagerie
export const menRank = (x) => x.num(men(x, 0)[2]);
export const unlockCost = (i) => (10 + i * i) * Math.max(1.6, 2.5 + (i / 4) * -0.15) ** i;
export const boostCost = (i, lv) => { const e = [8, 10, 12].includes(i) ? 35 : [17, 5, 2].includes(i) ? 22.8 : i === 6 ? 3.5 : [0, 1, 7].includes(i) ? 2.1 : 1.3; return 3 * lv + lv ** 1.5 + (5 + i ** 1.5) * Math.max(1.45, 2.25 + (i / 4) * -0.15) ** i * e ** lv; };
export const rankFor = (type, i) => { const q = type === 1 ? 6 : 5; return Math.round(Math.min(q, i) + Math.max(0, 2 * (i - q)) + 1); };
const shellReq = (r) => Math.min(15, 1 + Math.min(1, Math.floor(r / 3)) + Math.min(1, r) + Math.min(8, Math.floor(Math.max(0, r - 5) / 5)) + Math.min(1, Math.floor(r / 8)) + Math.min(2, Math.floor(r / 22)));
export const missions = (x) => {
  const shown = Math.min(MISSIONS.length, 1 + x.num(men(x, 3)[0]) + grid(x, 164) + (jade(x, 47) ? 1 : 0) + (x.num(x.s.BundlesReceived?.ban_k) > 0 ? 3 : 0));
  return MISSIONS.map(([name, inc, base, get, icon, where], i) => {
    const cur = get ? x.num(get(x), NaN) : NaN, claims = x.num(men(x, 1)[i]), goal = base + inc * claims, known = Number.isFinite(cur);
    return { i, name, icon, where, known, cur: known ? cur : null, goal, claims, claim: known && cur >= goal ? Math.floor((cur - base) / inc) + 1 - claims : 0, shown: i < shown };
  });
};
const menagerie = {
  id: 'menagerie', name: 'Luminous Menagerie', world: 7, icon: 'w7B8', tagline: 'Missions pay shells, shells raise your rank', books: ['menagerie'],
  how: [
    { title: 'Missions give shells', text: 'Each mission claim is +1 Luminous Shell and raises that mission\'s next target. Progress is not used up, so old progress can pay several claims.', icon: 'w7B8' },
    { title: 'Shells give ranks', text: 'Spend shells to rank up. Early ranks each show one more unlock and boost; later ones come every two ranks.', icon: 'w7B8' },
    { title: 'Lumi buys the rest', text: 'Lumi ticks up every hour. Unlocks open features for good. Boosts repeat: Research EXP, Lumi per rank and extra missions pay back soonest.', icon: 'ClassIcons61' },
    { title: 'More shell sources', text: 'Carnation Coral at the reef, the Liquid Shop in Alchemy (its price never resets), the event shop, and the Pink Jellyfish.', icon: 'Coral1' },
    { title: 'Side jellyfish', text: 'Pink, Blue, Red, Silver, Yellow and Green stand in Molten Edge, the last trench map, 15 maps from town. An unlock pays only after a character gets there.', icon: 'w7B10' },
    { title: 'Doublers and stars', text: 'Boosts also give doublers for Minehead, Sushi and Jelly upgrades, Black Stars for the Gaming palette and Organic Labels. They do nothing until placed.', icon: 'ClassIcons56' },
  ],
  summary(x) {
    const r = menRank(x), n = x.sum(missions(x).filter((m) => m.shown).map((m) => m.claim));
    return r ? { headline: n ? `${plural(n, 'claim')} ready` : `Rank ${r}`, sub: `Rank ${r}, ${x.num(men(x, 0)[1])} of ${shellReq(r)} shells, ${f(x, x.num(men(x, 0)[0]))} Lumi`, cur: x.num(men(x, 0)[1]), goal: shellReq(r) } : { headline: 'Not open yet', sub: 'Reach the Menagerie in World 7', locked: true };
  },
  build(x) {
    const r = menRank(x);
    return { blocks: lockOr(r > 0, () => {
      const lumi = x.num(men(x, 0)[0]), ms = missions(x), near = ms.filter((m) => m.shown && m.known && !m.claim).sort((a, b) => b.cur / b.goal - a.cur / a.goal), top = new Set(near.slice(0, 4).map((m) => m.i)), edge = can(x, 324).length > 0;
      const own = (i) => x.num(men(x, 2)[i]) >= 1, b = men(x, 3);
      const free = [['Minehead doubler', 8, 51], ['Sushi doubler', 10, 52], ['Jelly doubler', 12, 53], ['Organic Label', 6, 50]].map(([n, i, row]) => ({ n, left: x.num(b[i]) - sp(x, row).length })).concat([{ n: 'Black Star', left: x.num(b[2]) - x.sum(sp(x, 49)) }]).filter((q) => q.left > 0);
      const bo = BOOST.map(([n, ic], i) => { const lv = x.num(b[i]), cost = boostCost(i, lv), need = rankFor(2, i); return { icon: ic, name: n, top: `LV ${lv}`, bottom: r >= need ? f(x, cost) : `rank ${need}`, state: r < need ? 'locked' : cost <= lumi ? 'ready' : 'open', note: `${(x.w.node('menagerieboost:MenaBoost' + i)?.n || n)} per level. Next ${f(x, cost)} Lumi` }; });
      const un = UNLOCK.map(([n, ic], i) => { const need = rankFor(1, i), cost = unlockCost(i); return { id: 'menagerieunlock:MenaUnlock' + i, icon: ic, name: n, top: `rank ${need}`, bottom: own(i) ? 'owned' : f(x, cost), state: own(i) ? 'done' : r < need ? 'locked' : cost <= lumi ? 'ready' : 'next', note: `${f(x, cost)} Lumi` }; });
      const nextU = un.find((u) => u.state !== 'done'), liq = x.num(x.s.CauldronInfo?.[10]?.[16]);
      return [
        { type: 'stats', items: [{ label: 'Rank', value: r, tone: 'gold', icon: 'w7B8' }, { label: 'Shells', value: `${x.num(men(x, 0)[1])} / ${shellReq(r)}` }, { label: 'Lumi held', value: lumi }, { label: 'Claims made', value: x.sum(men(x, 1)) }, { label: 'Unlocks owned', value: `${un.filter((q) => q.state === 'done').length} / ${UNLOCK.length}`, sub: nextU ? `next: ${nextU.name}` : '' }] },
        { type: 'steps', title: `To rank ${r + 1}`, note: `${plural(Math.max(0, shellReq(r) - x.num(men(x, 0)[1])), 'more shell')} needed.`, items: [
          ...ms.filter((m) => m.claim && m.shown).slice(0, 4).map((m) => ({ title: `Claim ${m.name}`, state: 'ready', text: `${f(x, m.cur)} of ${f(x, m.goal)}: ${plural(m.claim, 'claim')} waiting.` })),
          ...(free.length ? [{ title: 'Place what you already own', state: 'ready', text: `Unplaced: ${free.map((q) => plural(q.left, q.n)).join(', ')}. Black Stars go on the Gaming palette, doublers on that system's upgrades.` }] : []),
          ...near.slice(0, 4).map((m, k) => ({ title: m.name, state: k ? 'open' : 'next', text: `${f(x, m.cur)} of ${f(x, m.goal)}. Where: ${m.where}.` })),
          { title: 'Buy a shell in the Alchemy Liquid Shop', state: 'open', text: `${liq ? `${liq} bought so far` : 'None bought yet'}. Paid with Trench Seawater, and the price never resets.` }] },
        { type: 'tiles', title: 'Missions', size: 'm', note: 'Locked ones need more mission slots: the +1 mission boost, Menagerie Missionary on the Research grid, or the Jade Emporium.', items: ms.map((m) => ({ icon: m.icon, name: m.name, top: m.claims ? `x${m.claims}` : '', bottom: m.known ? undefined : `to ${f(x, m.goal)}`, cur: m.known ? Math.min(m.cur, m.goal) : undefined, goal: m.known ? m.goal : undefined, state: !m.shown ? 'locked' : m.claim ? 'ready' : top.has(m.i) ? 'next' : 'open', note: `Where: ${m.where}` })) },
        { type: 'tiles', title: 'Boosts', size: 'm', note: 'Research EXP, Lumi per rank and +1 mission first.', items: [3, 1, 0, ...BOOST.map((_, i) => i)].filter((v, i, a) => a.indexOf(v) === i).map((i) => bo[i]) },
        { type: 'tiles', title: 'Unlocks', size: 'm', items: un },
        { type: 'places', title: 'Where the side jellyfish are', items: [{ map: 324, id: mobId('w7b10'), name: 'Magni Pufferfin', state: edge ? 'ready' : 'locked', req: `Unlocked: ${JELLIES.filter((j) => own(j[1])).map((j) => j[0]).join(', ') || 'none yet'}`, note: wayText(x, 324) }] },
        { type: 'tiles', title: 'What each jellyfish does', size: 'm', items: JELLIES.map((j) => ({ icon: j[2], name: j[0], bottom: own(j[1]) ? 'unlocked' : `rank ${rankFor(1, j[1])}`, state: own(j[1]) ? (edge ? 'ready' : 'next') : 'locked', note: j[3] })) },
      ];
    }) };
  },
  sources: ['IdleOn Toolbox menagerie data', 'IdleOn AutoReview menagerie data'],
};

// ---- royal guardian
const armTotal = (x) => x.sum(rg(x, 2));
const armName = (x, i) => x.C.armory?.[i]?.name || `Upgrade ${i}`;
const armLv = (x, i) => x.num(rg(x, 2)[i]);
// Shelves open by count: the n-th smallest threshold opens the n-th shelf.
const shelfNeeds = (x) => x.list(x.C.armory).map((a) => x.num(a.unlock)).sort((a, b) => a - b);
const armCost = (x, slot) => { const id = SHELVES[slot], lv = armLv(x, id), [b, g] = ARM[id]; return id === 46 && lv < 3 ? 2 : id === 58 && lv < 1 ? 3 : armoryCut(x, SHELVES.indexOf(slot)) * 25 * 1.24 ** slot * (3 + 5 * slot) * b * g ** lv; };
const resName = (k) => `W${Math.floor(k / 10) + 1} resource ${(k % 10) + 1}`;
const rankOf = (e) => { let r = 0; while (r < 500 && e >= (10 + 5 * r) * 1.3 ** r) r++; return r; };
const postKills = (x, m) => { const w = Math.floor(m / 50); return POST_KILLS[m] ?? 3 * (25 + 5 * m + x.num(x.list(x.C.mapPortals?.[m])[0]) * (1.3 - 0.01 * w) ** (0.2 * (m - 50 * w)) * 4 ** w * (1 + 29 * Math.min(1, w))); };
const posts = (x) => {
  const clears = x.num(res(x, 7)[9]), trade = armLv(x, 71);
  return POSTS.filter(([m]) => x.list(x.s.RoyalMaps?.[m]).length >= 3).map(([m, px, py]) => {
    const r = x.list(x.s.RoyalMaps[m]), w = Math.floor(m / 50), rank = rankOf(x.num(r[3])), jelly = JELLY_PTS[w], units = String(r[11] ?? '').split('').map((c) => x.num(c) - 2);
    const pts = 2 + armLv(x, 9 + w) + rank + (x.num(r[12]) >= 1 ? 10 : 0) + (jelly && clears > jelly[0] ? jelly[1] : 0) + (trade >= 1 ? Math.floor(rank / (11 - trade)) : 0);
    const al = x.num(r[1]), range = Math.floor(80 + x.num(rg(x, 23)[8]) + (250 * al) / (al + 100) + 25 * units.filter((u) => u === 2).length);
    return { m, w, rank, free: Math.round(pts - 12 * x.num(r[0]) - 2 * al - x.num(r[2])), links: [x.num(r[8], -1), x.num(r[9], -1)].filter((v) => v >= 0), range, x: px + 15, y: py + 13, units, barracks: x.num(r[0]), glory: x.num(r[12]) >= 1 };
  });
};
const nodeList = (x) => NODES.map(([kind, base, px, py], i) => { const got = x.num(rg(x, 4)[i]), grade = x.num(rg(x, 5)[i]), w = Math.floor(i / 20), max = 5 * base * 1.5 ** grade * 5 ** w; return { i, kind, w, grade, got, empty: got < 0, max, x: px + 28, y: py + 26 }; }).filter((n) => n.kind >= 0);
const worldsOpen = (x) => 1 + [2, 3, 4, 5, 6, 7].filter((i) => armLv(x, i) >= 1).length;
const postOpen = (x) => armTotal(x) > 0;
const RG_LOCK = 'Change a Divine Knight into a Royal Guardian first: Masterius at Troll Playground in World 6, class level 600 and an Orb of Remembrance score.';
const kingdom = {
  id: 'royal-outposts', name: 'Royal Guardian outposts', world: 7, icon: 'ClassIcons16', tagline: 'Outposts, resource nodes and militia on the map', books: ['tome:119', 'tome:120'],
  how: [
    { title: 'Claim maps', text: 'Open worlds show a skull on unclaimed maps of the world map. Clear the kills with a Royal Guardian (Solo Militia Status makes active kills count) or send Militia, then build the outpost.', icon: 'ClassIcons16' },
    { title: 'Connect to nodes', text: 'With the Collect Resources tool, drag an outpost to a resource node in range. An outpost without a link earns nothing.', icon: 'Marble' },
    { title: 'Empty nodes on purpose', text: 'An emptied node refills at the daily reset and gains a Grade: +50% size and +25% collection. Point several outposts at one node so it empties today.', icon: 'Marble' },
    { title: 'Traders make rank', text: 'Traders feed the outpost rank, and each rank is 1 PTS. Guides run Traders on every outpost, then swap to Workers or Guards where needed.', icon: 'ClassIcons16' },
    { title: 'Spend PTS', text: 'Expanded Barracks (12 PTS) adds a unit slot, Advanced Logistics (2 PTS) adds range and rate, Greater Education (1 PTS) adds EXP. Guides take Barracks to 3 first.', icon: 'TalentBook1' },
    { title: 'Militia need a target', text: 'Militia only clear maps without an outpost. On a claimed map they do nothing until Peacetime Militia is bought.', icon: 'ClassIcons6' },
  ],
  summary(x) {
    if (!postOpen(x)) return { headline: 'Not open yet', sub: 'Needs a Royal Guardian', locked: true };
    const p = posts(x), idle = p.filter((o) => !o.links.length || o.links.every((n) => n < 999 && x.num(rg(x, 4)[n]) < 0)).length, w = worldsOpen(x), max = POSTS.filter(([m]) => m < 50 * w).length;
    return { headline: `${p.length} of ${max} outposts`, sub: idle ? `${plural(idle, 'outpost')} linked to nothing or an empty node` : 'Every outpost is collecting', cur: p.length, goal: max };
  },
  build(x) {
    return { blocks: lockOr(postOpen(x), () => {
      const p = posts(x), w = worldsOpen(x), nodes = nodeList(x).filter((n) => n.w < w), by = {};
      p.forEach((o) => o.links.forEach((n) => { if (n < 999) (by[n] ||= []).push(o); }));
      const wasted = p.filter((o) => !o.links.length || o.links.every((n) => n < 999 && x.num(rg(x, 4)[n]) < 0));
      const dist = (o, n) => Math.hypot(o.x - n.x, o.y - n.y), reachN = (o) => nodes.filter((n) => n.w === o.w && !n.empty && dist(o, n) <= o.range + 15).sort((a, b) => (a.max - a.got) - (b.max - b.got));
      const open = POSTS.filter(([m]) => m < 50 * w && !p.some((o) => o.m === m)).map(([m]) => ({ m, cur: x.num(x.s.RoyalMaps?.[m]?.[0]), need: postKills(x, m) }));
      const mil = [0, 1, 2, 3, 4, 5, 6].flatMap((k) => rg(x, 6 + 2 * k).map((job, i) => ({ job: x.num(job), m: x.num(rg(x, 7 + 2 * k)[i]) }))).filter((u) => u.job === 4), idleMil = mil.filter((u) => p.some((o) => o.m === u.m));
      const total = armTotal(x), needs = shelfNeeds(x), slot = SHELVES.indexOf(w + 1), at = needs[slot], free = p.filter((o) => o.free >= 1);
      const guards = cls(x, 'Royal Guardian');
      return [
        { type: 'stats', items: [{ label: 'Outposts', value: p.length, tone: 'gold', icon: 'ClassIcons16' }, { label: 'Worlds open', value: `${w} / 7` }, { label: 'Total grade', value: x.sum(rg(x, 5)), icon: 'Marble' }, { label: 'Free PTS', value: x.sum(free.map((o) => o.free)), tone: free.length ? 'good' : '' }, { label: 'Wasted links', value: wasted.length, tone: wasted.length ? 'warn' : 'good' }] },
        { type: 'steps', title: 'Do next', items: [
          wasted.length ? { title: `Relink ${plural(wasted.length, 'outpost')}`, state: 'ready', text: `They point at nothing or at an emptied node: ${join(wasted.map((o) => mapNm(x, o.m)), 4)}. Use Collect Resources on the world map.` } : null,
          free.length ? { title: `Spend ${x.sum(free.map((o) => o.free))} free PTS`, state: 'ready', text: `Most: ${[...free].sort((a, b) => b.free - a.free).slice(0, 4).map((o) => `${mapNm(x, o.m)} ${o.free}`).join(', ')}.` } : null,
          idleMil.length && !armLv(x, 17) ? { title: `Move ${plural(idleMil.length, 'militia unit')}`, state: open.length ? 'ready' : 'open', text: open.length ? `They stand on claimed maps and do nothing. Send them to ${mapNm(x, open[0].m)}.` : 'They stand on claimed maps and do nothing until the next world opens or Peacetime Militia is bought.' } : null,
          open.length ? { title: 'Clear the next map', state: 'next', text: `${open.sort((a, b) => (a.need - a.cur) - (b.need - b.cur)).slice(0, 3).map((o) => `${mapNm(x, o.m)} ${f(x, o.cur)} of ${f(x, o.need)}`).join(', ')}.${guards.length ? ` Royal Guardians: ${guards.map((g) => g.name).join(', ')}.` : ''}` } : null,
          slot > 0 && at > total ? { title: `Reach ${at} armory levels for ${armName(x, w + 1)}`, state: open.length ? 'open' : 'next', text: `${total} now. Every cheap level of any open upgrade counts. It opens the maps of World ${w + 1}.` } : slot > 0 && !armLv(x, w + 1) ? { title: `Buy ${armName(x, w + 1)}`, state: 'ready', text: `Its shelf is open. It costs about ${f(x, armCost(x, slot))} ${resName(ARM[w + 1][2])} at list price.` } : null] },
        { type: 'places', title: 'Maps still to claim', note: 'Kills needed for an outpost.', items: open.slice(0, 12).map((o) => ({ map: o.m, id: mobId(MAP_MOB[o.m]), state: 'next', req: `${f(x, o.cur)} of ${f(x, o.need)} kills` })) },
        { type: 'table', title: 'Better links for wasted outposts', note: 'Live nodes inside each outpost range, smallest remainder first. Range is a lower bound.', cols: ['Outpost', 'Link it to', { label: 'Grade', num: true }, { label: 'Left', num: true }], rows: wasted.flatMap((o) => { const n = reachN(o)[0]; return n ? [[{ id: 'map:' + o.m, name: mapNm(x, o.m) }, resName(n.kind), n.grade, Math.round(n.max - n.got)]] : []; }).slice(0, 20) },
        { type: 'bars', title: 'Resource nodes: emptied so far', note: 'A full bar is empty and will gain a Grade at the reset. The closest to full are worth finishing today.', items: nodes.map((n) => ({ n, k: n.empty ? 1 : n.got / n.max, l: (by[n.i] || []).length })).sort((a, b) => b.k - a.k).map(({ n, l }) => ({ icon: 'Marble', label: `${resName(n.kind)}, node ${(n.i % 20) + 1}, grade ${n.grade}`, cur: Math.round(n.empty ? n.max : n.got), goal: Math.round(n.max), state: n.empty ? 'done' : l ? 'next' : 'open', note: n.empty ? `Empty${l ? `, ${plural(l, 'outpost')} still linked` : ''}` : l ? `${plural(l, 'outpost')} collecting` : 'Nobody collects here' })) },
        { type: 'tiles', title: 'Outposts', size: 's', note: 'Top: rank. Bottom: free PTS.', items: [...p].sort((a, b) => b.free - a.free).map((o) => ({ id: 'map:' + o.m, icon: x.w.node('monster:' + MAP_MOB[o.m])?.i || 'ClassIcons16', name: mapNm(x, o.m), top: `R${o.rank}`, bottom: `${o.free} PTS`, state: wasted.includes(o) ? 'next' : o.free >= 2 ? 'ready' : 'open', note: `${plural(o.units.filter((u) => u >= 0).length, 'unit')}: ${['Worker', 'Trader', 'Guard', 'Surveyor'].map((t, k) => [t, o.units.filter((u) => u === k).length]).filter((q) => q[1]).map((q) => plural(q[1], q[0])).join(', ') || 'none'}${o.glory ? ', glorified' : ''}` })) },
      ];
    }, RG_LOCK) };
  },
  sources: ['https://www.digitaltq.com/wiki/idleon/royal-guardian-guide', 'https://gameslikefinder.com/article/idleon-royal-guardian-build-guide/'],
};

const armory = {
  id: 'royal-armory', name: 'Royal Armory', world: 7, icon: 'TalentBook2', tagline: 'What outpost resources buy', books: [],
  how: [
    { title: 'Total levels open shelves', text: 'The armory opens one shelf at a time when your total levels pass the next threshold, whatever you bought. Cheap levels are progress.', icon: 'TalentBook2' },
    { title: 'Buy cheapest first', text: 'Guides buy the cheapest available level, and use the daily Masterclass discount of the Legend Talent Daily Shopping Spree on the dear ones.', icon: 'TalentBook1' },
    { title: 'Resources come from outposts', text: 'Every upgrade costs one resource. When a cheap one is blocked, point outposts at nodes of that resource.', icon: 'Marble' },
    { title: 'Key shelves', text: 'Resource Replenish (daily refill), Traders, Kingdom Expansion, Guards, Global Decree, Statue Flair and Royal Reverence are the steps that change how you play.', icon: 'ClassIcons16' },
  ],
  summary(x) {
    if (!postOpen(x)) return { headline: 'Not open yet', sub: 'Needs a Royal Guardian', locked: true };
    const t = armTotal(x), n = shelfNeeds(x), k = n.filter((v) => v <= t).length;
    return { headline: `${t} total levels`, sub: SHELVES[k] !== undefined && n[k] ? `${armName(x, SHELVES[k])} opens at ${n[k]}` : 'Every shelf is open', cur: t, goal: n[k] || t };
  },
  build(x) {
    return { blocks: lockOr(postOpen(x), () => {
      const t = armTotal(x), n = shelfNeeds(x), open = n.filter((v) => v <= t).length;
      const all = SHELVES.map((id, slot) => { const a = x.C.armory?.[id] || {}, lv = armLv(x, id), max = x.num(a.max), kind = ARM[id][2], cost = armCost(x, slot), held = x.num(rg(x, 1)[kind]); return { id, slot, name: armName(x, id), lv, max, cost, held, kind, ok: slot < open, done: lv >= max, desc: clean(String(a.desc || '').replace(/@/g, ' ')).slice(0, 130) }; });
      const tile = (u) => ({ id: 'armoryupgrade:ArmoryUpg' + u.id, icon: 'TalentBook' + (1 + (Math.floor(u.kind / 10) % 5)), name: u.name, top: u.max < 999 ? `${u.lv}/${u.max}` : `LV ${u.lv}`, bottom: !u.ok ? `at ${n[u.slot]}` : u.done ? 'max' : f(x, u.cost), state: !u.ok ? 'locked' : u.done ? 'done' : u.cost <= u.held ? 'ready' : 'open', note: u.ok && !u.done ? `${resName(u.kind)}: ${f(x, u.held)} held. Next level costs ${f(x, u.cost)}` : u.desc });
      const buy = all.filter((u) => u.ok && !u.done).sort((a, b) => a.cost / Math.max(1, a.held) - b.cost / Math.max(1, b.held));
      const short = buy.filter((u) => u.cost > u.held).slice(0, 6);
      return [
        { type: 'stats', items: [{ label: 'Total levels', value: t, tone: 'gold' }, { label: 'Shelves open', value: `${open} / ${SHELVES.length}` }, { label: 'Affordable now', value: buy.filter((u) => u.cost <= u.held).length, tone: 'good', sub: 'at your price' }] },
        { type: 'steps', title: 'Do next', items: [spreeStep(x, 'royal-armory')].filter(Boolean) },
        { type: 'track', title: 'Next shelves', cur: t, unit: 'total levels', marks: SHELVES.slice(open, open + 6).map((id, k) => ({ at: n[open + k], label: armName(x, id) })) },
        { type: 'tiles', title: 'Buy now', size: 'm', note: 'Cheapest against what you hold. Discounts make them cheaper still.', items: buy.filter((u) => u.cost <= u.held).slice(0, 18).map(tile) },
        { type: 'bars', title: 'Blocked by a resource', note: 'Point outposts at nodes of these resources.', items: short.map((u) => ({ icon: 'Marble', label: `${u.name}: ${resName(u.kind)}`, cur: Math.floor(u.held), goal: Math.ceil(u.cost) })) },
        { type: 'stats', title: 'Resources held', items: [...new Set(all.filter((u) => u.ok).map((u) => u.kind))].sort((a, b) => a - b).map((k) => ({ label: resName(k), value: x.num(rg(x, 1)[k]), icon: 'Marble' })) },
        { type: 'tiles', title: 'Whole armory, in shelf order', size: 'm', items: all.map(tile) },
      ];
    }, RG_LOCK) };
  },
  sources: ['https://gameslikefinder.com/article/idleon-royal-guardian-build-guide/', 'IdleOn Toolbox armory data'],
};

const statOdds = (i, lv) => (lv < 1 ? ROYAL[i][2] : 10 * Math.ceil(((25 + 15 * i ** 2) * (1 + (lv - 1) / 4)) / 10));
const royalStatues = {
  id: 'royal-statues', name: 'Royal statues and orblets', world: 7, icon: 'RGshard0', tagline: 'Marble, parchments, flair and the orblet shop', books: ['tome:118'],
  how: [
    { title: 'Marble opens a statue', text: 'Each try at a new Royal Statue uses one marble of that world. Tries are luck: about 1 in 25, 50, 100 and 250 for the first four.', icon: 'RGshard0' },
    { title: 'Where marble drops', text: 'Mobs on maps that hold one of your outposts, after the Royal Marble shelf is bought. The marble follows the world you stand in, and later worlds are rarer.', icon: 'RGshard1' },
    { title: 'Parchments level a statue', text: 'After LV 1 a statue only takes Parchments of Enchantment. Verminous Rats in the cellar of the Royal Castle drop them, and only to a Royal Guardian playing actively.', icon: 'RGenh' },
    { title: 'Getting to the castle', text: 'Use the Castle Convene talent on a Royal Guardian. Rat damage comes from the Anti-Rodent shelves of the armory.', icon: 'ClassIcons16' },
    { title: 'Spare marble is flair', text: 'Once Statue Flair is open, spare marble raises statue EXP at the W1 statue man. Guides pick Mining, Feasty, Lumberbob, Oceanman and Ol Reliable.', icon: 'EquipmentStatues3' },
    { title: 'Orblets', text: 'With Lil\' Orblets learned, Orb of Verisimilitude drops an orblet every 1,000 kills. Guides farm W1 Beans, then buy Glorification once, Hydration, and later Bargain.', icon: 'Orblet' },
  ],
  summary(x) {
    if (!postOpen(x)) return { headline: 'Not open yet', sub: 'Needs a Royal Guardian', locked: true };
    const n = rg(x, 0).filter((v) => x.num(v) > 0).length, p = x.own('RGenh').total;
    return { headline: `${n} of ${ROYAL.length} statues open`, sub: `${plural(p, 'Parchment')}, ${plural(x.own('Orblet').total, 'Orblet')} held`, cur: n, goal: ROYAL.length };
  },
  build(x) {
    return { blocks: lockOr(postOpen(x), () => {
      const lv = ROYAL.map((_, i) => x.num(rg(x, 0)[i])), lk = lv.findIndex((v) => v < 1), p = x.own('RGenh').total, g = cls(x, 'Royal Guardian'), w = worldsOpen(x), ps = posts(x);
      const best = (wd) => ps.filter((o) => o.w === wd && MAP.has(o.m)).sort((a, b) => b.m - a.m)[0];
      const flair = x.list(x.C.statues).map((s, i) => ({ i, n: s.name, lv: x.num(rg(x, 22)[i]), k: FLAIR[i] })), orb = x.own('Orblet').total;
      const oc = (i) => { const c = x.num(rg(x, 23)[i]) + ORBLET[i][1] * ORBLET[i][2] ** x.num(rg(x, 23)[i]); return c < 1e6 ? Math.floor(c) : c; };
      const beans = x.w.mobPlace('beanG');
      return [
        { type: 'tiles', title: 'Royal Statues', size: 'l', items: ROYAL.map((r, i) => ({ icon: 'RGshard' + i, id: 'item:RGshard' + i, name: r[0], top: lv[i] ? `LV ${lv[i]}` : 'closed', bottom: `1 in ${statOdds(i, lv[i])}`, state: lv[i] ? (p ? 'ready' : 'open') : x.own('RGshard' + i).total ? 'ready' : i === lk ? 'next' : 'locked', note: `World ${i + 1}, boosts ${r[1]}. ${lv[i] ? 'Next level takes Parchments' : `Opens with ${x.item('RGshard' + i)}`}` })) },
        { type: 'steps', title: 'Do next', items: [
          ...ROYAL.map((r, i) => (lv[i] < 1 && x.own('RGshard' + i).total ? { title: `Try to open ${r[0]}`, state: 'ready', text: `You hold ${x.own('RGshard' + i).total} ${x.item('RGshard' + i)}, about 1 in ${r[2]} each, at the Royal Castle.`, items: ['RGshard' + i] } : null)),
          lv.some((v) => v > 0) && armLv(x, 37) ? { title: p ? 'Use your Parchments' : 'Farm Verminous Rats for Parchments', state: p ? 'ready' : 'next', text: `Castle Convene on ${g.map((c) => c.name).join(' or ') || 'a Royal Guardian'}, go down to the cellar and kill rats actively. Best odds now: ${ROYAL.map((r, i) => [r[0], lv[i], statOdds(i, lv[i])]).filter((q) => q[1]).sort((a, b) => a[2] - b[2]).map((q) => `${q[0]} 1 in ${q[2]}`)[0]}.`, items: ['RGenh'] } : null,
          lk >= w ? { title: `Open World ${lk + 1} for ${ROYAL[lk][0]}`, state: 'open', text: `Its marble drops only on World ${lk + 1} outposts. Kingdom Expansion ${lk + 1} in the armory opens that world.` } : null,
          orb >= Math.min(...ORBLET.map((_, i) => oc(i))) ? { title: 'Spend Orblets', state: 'ready', text: `${orb} held. ${ORBLET.map((o, i) => [o[0], oc(i)]).filter((q) => q[1] <= orb).map((q) => `${q[0]} ${q[1]}`).join(', ')}.`, items: ['Orblet'] } : null] },
        { type: 'places', title: 'Where to farm', items: [
          ...[0, 1, 2, 3, 4, 5, 6].filter((k) => k < w).map((k) => { const o = best(k); return o ? { map: o.m, id: mobId(MAP_MOB[o.m]), state: 'open', req: x.item('RGshard' + k), note: `Deepest outpost map in World ${k + 1}. Any outpost map of this world drops it: pick the one you clear fastest.` } : null; }),
          beans ? { map: beans.map, id: 'monster:beanG', state: 'open', req: 'Orblets', note: 'Guides name W1 Beans as the best orblet map.' } : null,
          { map: 43, id: 'monster:fm_rat', name: 'Verminous Rats, castle cellar', state: !armLv(x, 37) ? 'locked' : lv.some((v) => v > 0) ? 'ready' : 'open', req: 'Parchments of Enchantment', note: armLv(x, 37) ? `Castle Convene takes ${g.length ? g.map((c) => c.name).join(' or ') : 'a Royal Guardian'} here. Kill the rats actively, in the cellar.` : 'Buy Parchment of Enchantment in the armory first.' }] },
        { type: 'farm', title: 'Marble, Parchments and Orblets', items: [0, 1, 2, 3].map((k) => ({ raw: 'RGshard' + k, label: `World ${k + 1} marble`, note: `${k < w ? 'Drops on your outpost maps of that world' : 'Needs outposts in that world'}.` })).concat([{ raw: 'RGenh', label: 'Statue levels', note: 'Verminous Rats in the Royal Castle cellar, active Royal Guardian only.' }, { raw: 'Orblet', label: 'Orblet shop', note: 'One per 1,000 kills with Orb of Verisimilitude active.' }]) },
        { type: 'tiles', title: 'Orblet shop', size: 'm', items: ORBLET.map((o, i) => { const l = x.num(rg(x, 23)[i]), c = oc(i); return { icon: 'Orblet', name: o[0], top: `${l}/${o[3]}`, bottom: l >= o[3] ? 'max' : f(x, c), state: l >= o[3] ? 'done' : c <= orb ? 'ready' : [4, 1, 7].includes(i) ? 'next' : 'open', note: o[4] }; }) },
        { type: 'tiles', title: 'Statue Flair', size: 's', note: armLv(x, 78) ? 'Paid with marble of the world shown. LV 3 is the cap, LV 4 with the Menagerie unlock.' : 'Opens with Statue Flair in the armory.', items: flair.map((s) => ({ icon: 'EquipmentStatues' + (s.i + 1), id: 'item:EquipmentStatues' + (s.i + 1), name: s.n, top: `LV ${s.lv}`, bottom: `W${s.k + 1}`, state: !armLv(x, 78) || s.k >= w ? 'locked' : s.lv >= 3 ? 'done' : [2, 3, 6, 8, 9].includes(s.i) ? 'next' : 'open', note: `${x.item('RGshard' + s.k)}, you hold ${x.own('RGshard' + s.k).total}` })) },
      ];
    }, RG_LOCK) };
  },
  sources: ['https://www.digitaltq.com/wiki/idleon/royal-guardian-guide', 'https://gameslikefinder.com/article/idleon-royal-guardian-build-guide/'],
};

// ---- legend talents
const legMax = (x, i) => x.num(x.C.legend?.[i]?.max) + Math.floor(grid(x, FEVER.find((q) => q[2].includes(i))?.[0] ?? -1)) + (x.num(men(x, 2)[19]) >= 1 && FEVER_MEN.includes(i) ? 3 : 0);
const legSure = (x) => x.sum(x.chars.map((c) => Math.max(0, Math.floor((c.lv(0) - 400) / 100)))) + (x.num(x.o[464]) > 1 ? 1 : 0) + (x.num(x.o[464]) > 4 ? 1 : 0) + x.num(x.s.GemItemsPurchased?.[42]) + (sushiTypes(x) > 19 ? 1 : 0);
const legend = {
  id: 'legend-talents', name: 'Legend Talents', world: 7, icon: 'TalentBook1', tagline: 'Account multipliers from Whallamus', books: ['legend-talents'],
  how: [
    { title: 'Where', text: 'Whallamus, the whale in Shimmerfin Grove.', icon: 'TalentBook1' },
    { title: 'Points from Class LV', text: 'Every character gives one point per 100 Class LV over 400, so a full team crossing 800 pays one point each.', icon: 'ClassIcons0' },
    { title: 'Other points', text: 'Clamworks classes 2 and 5, the Obsidian artifact, the gem shop, a sushi type bonus, the event shop and the Whallamus pet.', icon: 'ClamPearl0' },
    { title: 'What guides take first', text: 'Super Talent Points, Super Duper Talents, Shrine World Order Bill, Double Aint Enough, 6 O\'Clock Crystals, then drop rate, Thanatos\'s Teachings, cards and the palette.', icon: 'TalentBook2' },
    { title: 'Raising caps', text: 'The four Legendary Fever squares on the Research grid each add +1 max level to five talents. A late Menagerie unlock adds +3 to nine more.', icon: 'ClassIcons61' },
  ],
  summary(x) {
    const spent = Math.round(x.sum(sp(x, 18))), sure = legSure(x);
    return spOpen(x) || spent ? { headline: sure > spent ? `${sure - spent} points to spend` : `${spent} points spent`, sub: 'Whallamus in Shimmerfin Grove', cur: spent, goal: x.sum(x.list(x.C.legend).slice(0, 42).map((_, i) => legMax(x, i))) } : { headline: 'Not open yet', sub: 'Reach Shimmerfin Grove in World 7', locked: true };
  },
  build(x) {
    return { blocks: lockOr(spOpen(x) || x.sum(sp(x, 18)) > 0, () => {
      const all = x.list(x.C.legend).slice(0, 42).map((t, i) => ({ i, n: t.name, d: String(t.desc || ''), lv: x.num(sp(x, 18)[i]), max: legMax(x, i), late: i > 39 && !x.num(men(x, 2)[14]) })), spent = Math.round(x.sum(sp(x, 18)));
      const tile = (t) => ({ id: 'legendtalent:LegendTalent' + t.i, icon: LEGEND_ICON[t.i], name: t.n, top: LEGEND_TOP.includes(t.i) ? 'top' : '', bottom: `${t.lv}/${t.max}`, cur: t.lv, goal: t.max, state: t.late ? 'locked' : t.lv >= t.max ? 'done' : LEGEND_TOP.includes(t.i) ? 'next' : 'open', note: t.late ? 'Needs the Menagerie unlock 2 Legend Talents' : clean(t.d) });
      const open = all.filter((t) => !t.late && t.lv < t.max);
      const near = x.chars.map((c) => ({ c, lv: c.lv(0) })).filter((q) => q.lv > 0).map((q) => ({ ...q, goal: Math.max(500, 100 * (Math.floor(q.lv / 100) + 1)) })).sort((a, b) => a.goal - a.lv - (b.goal - b.lv));
      return [
        { type: 'stats', items: [{ label: 'Points spent', value: spent, tone: 'gold' }, { label: 'Points the save can see', value: legSure(x), sub: 'artifacts and shops add more' }, { label: 'Maxed', value: all.filter((t) => t.lv >= t.max).length }, { label: 'Still open', value: open.length }] },
        { type: 'tiles', title: 'Spend the next point here', size: 'l', note: 'Guide priorities that still have levels, then the rest of their top half.', items: [...LEGEND_TOP, 14, 9, 23, 25, 36, 0, 20, 31, 15, 32].map((i) => all[i]).filter((t) => t && t.lv < t.max && !t.late).slice(0, 9).map(tile) },
        { type: 'bars', title: 'Next point from each character', items: near.map((q) => ({ icon: CLASS_ICON[q.c.cls] || 'ClassIcons0', label: `${q.c.name}, ${q.goal - q.lv} levels to go`, cur: q.lv, goal: q.goal })) },
        { type: 'bars', title: 'Squares that raise caps', note: 'Legendary Fever squares on the Research grid.', items: FEVER.map(([g, n, t]) => ({ icon: 'ClassIcons61', label: `Legendary ${n} Fever`, cur: grid(x, g), goal: x.num(x.C.grid?.[g]?.max) || 3, note: `${t.filter((i) => all[i] && all[i].lv >= all[i].max).length} of its 5 talents are capped: ${t.map((i) => all[i]?.n).filter(Boolean).join(', ')}` })) },
        { type: 'places', title: 'Where', items: [{ map: 300, id: 'monster:w7e1', name: 'Whallamus', state: 'open', note: 'Spend Legend Talent points here.' }] },
        { type: 'tiles', title: 'All Legend Talents', size: 'm', items: all.map(tile) },
      ];
    }) };
  },
  sources: ['https://www.digitaltq.com/wiki/idleon/legend-talents', 'https://gameslikefinder.com/article/idleon-legend-talents-guide/'],
};

// ---- zenith
const zenCost = (x, i) => { const [, a, b] = ZENITH[i], lv = x.num(sp(x, 45)[i]); return Math.floor(lv + a * b ** lv); };
const zenith = {
  id: 'zenith', name: 'Zenith Market', world: 7, icon: 'Quest110', tagline: 'A million statues become a cluster', books: ['zenith'],
  how: [
    { title: 'Zenith Tools', text: 'Bring 1,000,000 Power Statues to the Zenelith at Doodle Reef. Drop the tools at the W1 statue man and exact stacks of 1,000,000 can lift an Onyx statue to Zenith.', icon: 'SmithingHammerChisel4' },
    { title: 'Zenith grade first', text: 'A stack can make one statue Zenith or become a cluster, not both. Finish the statues you want at Zenith before farming clusters with them.', icon: 'EquipmentStatues1' },
    { title: 'Cluster farming', text: 'Turn it on at the Zenelith. Outside town, 1,000,000 of one statue in a single inventory turns into a Zenith Cluster at your feet.', icon: 'Quest110' },
    { title: 'Best farm', text: 'Guides use a Divine Knight line character in a crystal setup on Dedotated Ram (W3), or W1 Frogs if your respawn is under about 4 seconds.', icon: 'ClassIcons16' },
    { title: 'Hand in, then spend', text: 'Clusters count only after you give them to the Zenelith. Guides start with Double Cluster, then True Zen, Lamp Boost and Super Dupers.', icon: 'Quest110' },
  ],
  summary(x) {
    const lv = x.sum(sp(x, 45)), have = x.num(x.o[486]), own = x.own('Quest110').total;
    return spOpen(x) ? { headline: lv ? `${lv} market levels` : 'Market is empty', sub: `${f(x, have)} clusters handed in${own ? `, ${f(x, own)} to hand in` : ''}`, cur: x.list(x.s.StuG).filter((v) => x.num(v) >= 3).length, goal: x.list(x.C.statues).length } : { headline: 'Not open yet', sub: 'Reach Doodle Reef in World 7', locked: true };
  },
  build(x) {
    return { blocks: lockOr(spOpen(x), () => {
      const st = x.list(x.C.statues).map((s, i) => ({ i, n: s.name, raw: 'EquipmentStatues' + (i + 1), g: x.num(x.s.StuG?.[i]) })).map((s) => ({ ...s, own: x.own(s.raw).total })), have = x.num(x.o[486]), on = x.num(x.o[487]) >= 1;
      const grade = st.filter((s) => s.g === 2 && s.i > 0).sort((a, b) => b.own - a.own), clus = st.filter((s) => s.g >= 3).sort((a, b) => b.own - a.own), who = cls(x, 'Royal Guardian').concat(cls(x, 'Divine Knight'));
      const ram = x.w.mobPlace('ram'), frog = { map: 2 };
      return [
        { type: 'stats', items: [{ label: 'Clusters handed in', value: have, icon: 'Quest110' }, { label: 'Clusters you carry', value: x.own('Quest110').total, id: 'item:Quest110', icon: 'Quest110' }, { label: 'Cluster farming', value: on ? 'ON' : 'OFF', tone: on ? 'good' : 'warn', sub: 'as saved' }, { label: 'Zenith statues', value: st.filter((s) => s.g >= 3).length }] },
        { type: 'farm', title: 'Closest stacks to a Zenith grade', note: 'Drop exactly 1,000,000 at the W1 statue man. Gather it on one character first.', items: grade.slice(0, 5).map((s) => ({ raw: s.raw, need: 1e6, label: 'Onyx to Zenith' })) },
        { type: 'farm', title: 'Closest stacks to a cluster', note: 'These are already Zenith. The stack must sit in one inventory, outside town, with farming on.', items: clus.slice(0, 5).map((s) => ({ raw: s.raw, need: 1e6, label: 'Cluster' })) },
        { type: 'places', title: 'Where to farm statues', items: [ram ? { map: ram.map, id: 'monster:ram', state: 'ready', req: who.length ? `Best on ${who.map((c) => c.name).join(' or ')}` : 'Divine Knight line', note: 'Crystal setup. The usual statue spot in guides.' } : null, frog ? { map: frog.map, id: 'monster:frogG', state: 'open', note: 'Only when your respawn is under about 4 seconds.' } : null, { map: 302, id: 'npc:Zenelith', state: 'open', note: 'Toggle farming, hand in clusters and buy here.' }] },
        { type: 'tiles', title: 'Market', size: 'm', note: 'In the order guides buy.', items: ZEN_ORDER.map((i) => { const [n, , , max, ic] = ZENITH[i], lv = x.num(sp(x, 45)[i]), c = zenCost(x, i); return { id: 'zenithupgrade:ZenithMarket' + i, icon: ic, name: n, top: `${lv}/${max}`, bottom: lv >= max ? 'max' : `${f(x, c)}`, state: lv >= max ? 'done' : c <= have ? 'ready' : i === 3 ? 'next' : 'open', note: `${f(x, c)} clusters for the next level` }; }) },
        { type: 'tiles', title: 'All statues', size: 's', note: 'Top: grade. Bottom: how many you own.', items: st.map((s) => ({ id: 'item:' + s.raw, icon: s.raw, name: s.n, top: ['Stone', 'Gold', 'Onyx', 'Zenith'][Math.max(0, Math.min(3, s.g))], bottom: f(x, s.own), state: s.g >= 3 ? 'done' : s.own >= 1e6 && s.g === 2 ? 'ready' : 'open' })) },
      ];
    }) };
  },
  sources: ['https://gameslikefinder.com/article/idleon-statues-guide/', 'https://www.digitaltq.com/wiki/idleon/zenith-market'],
};

// ---- gallery
const gallery = {
  id: 'gallery', name: 'Gallery', world: 7, icon: 'Trophy17', tagline: 'Trophies and nametags for every character', books: ['gallery'],
  how: [
    { title: 'Where', text: 'Codfrey, the butler fish in Shimmerfin Grove. Trophies and nametags placed there give their bonuses to all characters that have cleared the way to World 7.', icon: 'Trophy17' },
    { title: 'Podiums beat storage', text: 'A trophy in the Gallery inventory counts 0.3x. On a podium it counts 1x, 1.5x, 2x or 2.5x by podium level, so your strongest go first in line.', icon: 'Trophy18' },
    { title: 'Nametag duplicates', text: 'Deposit copies: 1, 2, 3, 4 and 5 of the same nametag give 1x, 1.6x, 2x, 2.3x and 2.5x.', icon: 'EquipmentNametag10' },
    { title: 'More podiums', text: 'Paragorgia Coral (one per 4 levels), the Jade Emporium, the gem shop, the Lunarheim lore boss (2) and the Deathskull artifact.', icon: 'Coral1' },
    { title: 'Stronger bonuses', text: '+3% per Paragorgia Coral level, a Clamworks class, the Killroy shop, the Codfrey bubble and the Coralcave Crab card.', icon: 'w7A11' },
  ],
  summary(x) {
    const g = sp(x, 16), l = g.filter((v) => x.num(v, -1) >= 1).length, t = sp(x, 17).filter((v) => x.num(v) >= 1).length;
    return l || t ? { headline: `${l} of 25 trophies placed`, sub: `${t} nametags, ${g.slice(48).filter((v) => x.num(v, -1) >= 1).length} on podiums`, cur: l, goal: 25 } : { headline: 'Nothing placed yet', sub: 'Codfrey in Shimmerfin Grove', locked: !spOpen(x) };
  },
  build(x) {
    const g = sp(x, 16).map((v) => x.num(v, -1)), inv = new Set(g.slice(0, 48).filter((v) => v >= 1)), pod = g.slice(48).filter((v) => v >= 1), tags = sp(x, 17);
    return { blocks: lockOr(spOpen(x) || inv.size > 0 || pod.length > 0, () => {
      const tr = Array.from({ length: 25 }, (_, k) => k + 1).map((i) => { const raw = 'Trophy' + i, src = x.w.bestSources(raw)[0], on = pod.indexOf(i), own = x.own(raw).total; return { i, raw, src, on, own, placed: on >= 0 || inv.has(i) }; });
      const loose = tr.filter((t) => !t.placed && t.own), miss = tr.filter((t) => !t.placed && !t.own);
      const nt = Array.from({ length: 45 }, (_, i) => ({ i, raw: i === 6 ? 'EquipmentNametag6b' : 'EquipmentNametag' + i })).filter((t) => x.w.node('item:' + t.raw)).map((t) => ({ ...t, lv: x.num(tags[t.i]), own: x.own(t.raw).total }));
      const place = (t) => (t.src ? `${t.src.label}: ${t.src.name}${t.src.place && t.src.place !== t.src.name ? `, ${t.src.place}` : ''}` : 'No drop or quest known: events, shops or special rewards');
      return [
        { type: 'stats', items: [{ label: 'On podiums', value: pod.length, icon: 'Trophy17' }, { label: 'In Gallery inventory', value: inv.size, sub: 'only 0.3x' }, { label: 'Nametags', value: nt.filter((t) => t.lv).length, icon: 'EquipmentNametag10' }, { label: 'Not deposited', value: loose.length + nt.filter((t) => t.own && t.lv < 5).length, tone: loose.length ? 'warn' : '' }] },
        { type: 'farm', title: 'Bring these to Codfrey', note: 'You own them but they are not in the Gallery. Holders are shown.', items: loose.map((t) => ({ raw: t.raw, label: 'Trophy' })).concat(nt.filter((t) => t.own && t.lv < 5).map((t) => ({ raw: t.raw, label: `Nametag, ${t.lv} of 5 deposited` }))) },
        { type: 'tiles', title: 'Podiums now, first to last', size: 'm', note: 'The first podiums have the highest level.', items: pod.map((i, k) => ({ id: 'item:Trophy' + i, icon: 'Trophy' + i, top: `#${k + 1}`, name: x.item('Trophy' + i), state: 'done' })) },
        { type: 'tiles', title: 'Counting at 0.3x', size: 'm', note: 'Swap one of these in if it beats a podium trophy.', items: [...inv].map((i) => ({ id: 'item:Trophy' + i, icon: 'Trophy' + i, name: x.item('Trophy' + i), state: 'next' })) },
        { type: 'tiles', title: 'Trophies you do not have', size: 'm', note: 'Click one for every source.', items: miss.map((t) => ({ id: 'item:' + t.raw, icon: t.raw, name: x.item(t.raw), bottom: t.src ? t.src.label : 'special', state: t.src ? 'next' : 'locked', note: place(t) })) },
        { type: 'tiles', title: 'Nametags', size: 's', items: nt.map((t) => ({ id: 'item:' + t.raw, icon: t.raw, name: x.item(t.raw), cur: t.lv, goal: 5, state: t.lv >= 5 ? 'done' : t.own ? 'ready' : t.lv ? 'open' : 'locked' })) },
      ];
    }) };
  },
  sources: ['IdleOn Toolbox gallery data', 'https://www.treyexgaming.com/idleon-world-7-guide/'],
};

// ---- clamworks
const clamLv = (x, i) => x.num(x.o[455 + i]);
const clamCost = (x, i) => { const k = x.num(x.o[464]), lv = clamLv(x, i), d = (1 + (CLAM_BON[4] * clamLv(x, 4)) / 100) * (1 + (CLAM_BON[8] * clamLv(x, 8)) / 100), g = CLAM[i][3]; return (i ? (4 * (10 + 3 * k) ** (i - 1)) * g ** lv + 2 * lv + lv ** 1.5 : g ** lv + 3 * lv + lv ** 2.5) / d; };
const clam = {
  id: 'clamworks', name: 'The Clamworks', world: 7, icon: 'ClamPearl0', tagline: 'Pearls, promotions and permanent pay', books: [],
  how: [
    { title: 'Where', text: 'The Clamworks, a side map of Balloon Bay. Kill Noble Clams for pearls and spend them at Musselini.', icon: 'w7A6' },
    { title: 'Park several characters', text: 'AFK gains here are a fifth of normal, but any number of characters can stand here. The clams gain 30x HP with each class.', icon: 'ClamPearl0' },
    { title: 'Promotion', text: 'A promotion costs 100,000 pearls, then 10x more each class, and works with a chance of 1 in 4, then falling. Success resets the pearl upgrades.', icon: 'ClamPearl1' },
    { title: 'What it pays', text: 'Each class is one permanent account bonus: Gallery grades, Legend Talent points, bubble levels, daily coral and more.', icon: 'TalentBook1' },
    { title: 'Upgrade order', text: 'An upgrade appears after you have collected enough pearls. Pearl Value, Clam Comrades and Lucky Day come first; the two discounts pay back over the whole class.', icon: 'ClamPearl0' },
    { title: 'Scurge page', text: 'The Menagerie unlock for Musselini adds page two: active clam kills give Scurge EXP, and its levels buy more pearl value and cost cuts.', icon: 'ClamPearl1' },
  ],
  summary(x) {
    const k = x.num(x.o[464]), p = x.num(x.o[454]), c = 1e5 * 10 ** k;
    return p || k ? { headline: p >= c ? 'Promotion affordable' : `Worker class ${k}`, sub: `${f(x, p)} of ${f(x, c)} pearls for class ${k + 1}`, cur: p, goal: c } : { headline: 'Not started', sub: wayText(x, 306).slice(0, 60), locked: !can(x, 306).length };
  },
  build(x) {
    const k = x.num(x.o[464]), p = x.num(x.o[454]), c = 1e5 * 10 ** k, shown = x.num(x.o[465]), here = x.chars.filter((q) => x.num(x.s[`CurrentMap_${q.i}`], -1) === 306);
    const ups = CLAM.map((u, i) => ({ i, u, lv: clamLv(x, i), cost: clamCost(x, i), open: i <= shown }));
    const scLv = x.num(men(x, 0)[8]), sc = men(x, 5), page2 = x.num(men(x, 2)[4]) >= 1;
    return { blocks: lockOr(can(x, 306).length > 0 || p > 0 || k > 0, () => [
      { type: 'bars', title: 'Promotion', items: [{ icon: 'ClamPearl0', label: `Class ${k + 1}: ${CLAM_PAY[k]?.[0] || 'next bonus'}`, cur: p, goal: c, state: p >= c ? 'ready' : 'next', note: `Each try succeeds about ${Math.round(500 / (2 + k)) / 10}% of the time.` }] },
      { type: 'places', title: 'Where, and who is there', items: [{ map: 306, id: 'monster:w7a6', state: here.length ? 'done' : 'ready', req: `Clam HP ${f(x, 1e16 * 30 ** k)}`, note: here.length ? `${here.map((q) => q.name).join(', ')} working here.` : `Nobody is parked here. ${wayText(x, 306)}` }] },
      { type: 'tiles', title: 'Pearl upgrades, cheapest first', size: 'm', note: `${f(x, p)} pearls held. Buying delays the promotion, so compare with the ${f(x, c)} it costs.`, items: [...ups].sort((a, b) => (b.open - a.open) || a.cost - b.cost).map((q) => ({ icon: q.u[1], name: q.u[0], top: `LV ${q.lv}`, bottom: q.open ? f(x, q.cost) : 'hidden', state: !q.open ? 'locked' : q.cost <= p ? 'ready' : 'open', note: `${q.u[2]}${q.open ? '' : '. Appears after collecting more pearls'}` })) },
      { type: 'tiles', title: 'Pay per class', size: 'm', items: CLAM_PAY.map((q, i) => ({ icon: q[1], name: q[0], top: `class ${i + 1}`, state: i < k ? 'done' : i === k ? 'next' : 'locked' })) },
      { type: 'stats', title: 'Scurge page', note: page2 ? 'Unlocked. Kill clams actively to earn Scurge EXP, then spend one point per level at Musselini.' : 'Locked: Menagerie unlock Musselini page 2.', items: [{ label: 'Scurge LV', value: scLv }, { label: 'Points to spend', value: Math.max(0, scLv - x.sum(sc)), tone: scLv > x.sum(sc) ? 'good' : '' }] },
    ], `${wayText(x, 306)} The Clamworks is the side map of Balloon Bay.`) };
  },
  sources: ['https://www.digitaltq.com/wiki/idleon/the-clamworks', 'IdleOn Toolbox clam work data'],
};

// ---- coral reef
const coral = {
  id: 'coral-reef', name: 'Coral Reef', world: 7, icon: 'Coral1', tagline: 'Reefs, Lil\' Fishies and the Dancing Coral', books: ['tome:97'],
  how: [
    { title: 'Daily coral', text: 'Humble Hugh in Shimmerfin Grove gives reef coral every day you play. The base is 10 a day times every daily coral bonus.', icon: 'Coral1' },
    { title: 'Fishies open reefs', text: 'Each reef needs its Lil\' Fishie. Find it on its W7 map and click it, then the reef can be levelled in town.', icon: 'Fish1' },
    { title: 'Which reef first', text: 'Anemone and Pillar open a new Epilogue bonus or Ninja Knowledge upgrade per level. Brain Coral feeds Grind Time. Compare by price.', icon: 'Coral2' },
    { title: 'Dancing Coral', text: 'Feed each Dancing Coral its own material once. It then pays a bonus for every level its W3 shrine has above 200.', icon: 'Coral3' },
    { title: 'More daily coral', text: 'Woodular Shrine levels above 200, Clamworks class 6, Coral Kid, the Coral Restoration Legend Talent, the Coral statue, the Demonblub card and the Jade Emporium.', icon: 'EquipmentStatues32' },
  ],
  summary(x) {
    if (!sp(x, 12).some((v) => x.num(v) >= 1)) return { headline: 'Not open yet', sub: 'Humble Hugh in Shimmerfin Grove', locked: true };
    const r = reefs(x).filter((q) => q.open && q.lv < q.max).sort((a, b) => a.cost - b.cost)[0];
    return r ? { headline: r.cost <= r.have ? `${r.name} ready` : `Saving for ${r.name}`.slice(0, 28), sub: `${f(x, r.have)} of ${f(x, r.cost)} coral`, cur: r.have, goal: Math.ceil(r.cost) } : reefs(x).some((q) => !q.open) ? { headline: 'Open reefs are maxed', sub: 'Find the missing Lil\' Fishies' } : { headline: 'Every reef is maxed', sub: 'Nothing left to level here', cur: 1, goal: 1 };
  },
  build(x) {
    return { blocks: lockOr(sp(x, 12).some((v) => x.num(v) >= 1), () => {
      const rs = reefs(x), dn = x.num(sp(x, 4)[6]), tw = x.list(x.s.Tower), shut = rs.filter((r) => !r.open);
      const sh = (i) => x.num(tw[18 + i]);
      const nd = DANCE[dn], disc = 1 + (10 * x.num(sp(x, 4)[7]) + 1.05 ** x.num(sp(x, 4)[7])) / 100;
      const next = rs.filter((r) => r.open && r.lv < r.max).sort((a, b) => a.cost - b.cost);
      return [
        { type: 'bars', title: 'Next reef levels, cheapest first', note: `${f(x, next[0]?.have ?? x.num(sp(x, 4)[5]))} coral held.`, items: next.map((r, k) => ({ icon: 'Coral' + Math.max(1, r.i), label: `${r.name} ${r.lv} of ${r.max}`, cur: Math.floor(r.have), goal: Math.ceil(r.cost), state: r.cost <= r.have ? 'ready' : k ? 'open' : 'next', note: r.d })) },
        { type: 'tiles', title: 'Reefs', size: 'l', items: rs.map((r) => ({ icon: 'Coral' + Math.max(1, r.i), name: r.name, top: r.open ? '' : 'closed', cur: r.lv, goal: r.max, state: !r.open ? 'locked' : r.lv >= r.max ? 'done' : r.cost <= r.have ? 'ready' : 'next', note: `${r.d}. ${!r.open ? `Find its Lil' Fishie at ${mapNm(x, r.map)}` : r.lv >= r.max ? 'Maxed.' : `Next ${f(x, r.cost)} coral`}` })) },
        { type: 'places', title: 'Daily coral', items: [{ map: 300, id: 'npc:Humble_Hugh', state: 'ready', note: 'Collect the daily reef coral and level the reefs here.' }] },
        { type: 'places', title: 'Lil\' Fishies', note: 'Spots from the game data, matched to the reefs already open on this account. The fish is on the map itself: walk to the pin and click it.', items: rs.map((r) => ({ map: r.map, name: `${r.name} fish`, x: r.x, y: r.y, state: r.open ? 'done' : can(x, r.map).length ? 'ready' : 'locked', note: r.open ? 'Found.' : wayText(x, r.map) })) },
        ...(shut.length ? [] : [{ type: 'tips', items: [{ title: 'All reefs are open', text: next.length ? 'Only coral is left to collect here.' : 'Every reef is maxed too.', tone: 'good' }] }]),
        nd && !nd[0] ? { type: 'tips', items: [{ title: 'First Dancing Coral', text: `It takes ${f(x, Math.ceil(nd[1] / disc))} reef coral, the daily coral from Humble Hugh in Shimmerfin Grove.`, tone: 'good' }] } : null,
        { type: 'farm', title: 'Dancing Coral: next material', note: nd ? `${dn} dancing so far. The next one wants this and pays ${nd[2]} per shrine level above 200.${dn >= 7 ? ' No mob is known to drop it yet.' : ''}` : 'Every Dancing Coral is fed.', items: nd && nd[0] ? [{ raw: nd[0], need: Math.ceil(nd[1] / disc), label: 'Next Dancing Coral' }] : [] },
        { type: 'tiles', title: 'Dancing Coral', size: 'm', note: 'Top: level of its shrine. Bonus counts levels above 200.', items: DANCE.map((d, i) => ({ id: d[0] ? 'item:' + d[0] : undefined, icon: d[0] || 'ClassIcons49', name: x.C.towers?.[18 + i]?.name || `Shrine ${i + 1}`, top: `LV ${sh(i)}`, bottom: i < dn ? `+${Math.max(0, sh(i) - 200)} levels` : f(x, d[1]), state: i < dn ? (sh(i) > 200 ? 'done' : 'next') : i === dn ? 'next' : 'locked', note: `${d[2]} per shrine level above 200${i < dn && sh(i) <= 200 ? '. Level the shrine past 200' : ''}` })) },
      ];
    }) };
  },
  sources: ['IdleOn Toolbox coral reef data', 'https://www.digitaltq.com/wiki/idleon/world-7-patch-notes'],
};
function reefs(x) { const have = x.num(sp(x, 4)[5]); return REEF.map(([name, max, c, g, d, map, px, py], i) => { const lv = x.num(sp(x, 13)[i]); return { i, name, d, map, x: px, y: py, lv, have, max: i === 3 && x.num(men(x, 2)[9]) >= 1 ? 15 : max, cost: c * g ** lv, open: x.num(sp(x, 12)[i]) >= 1 }; }); }

// ---- coral kid
const GODS = ['Snehebatu', 'Arctis', 'Nobisect', 'Harriep', 'Goharut', 'Omniphau', 'Purrmep', 'Flutterbis', 'Kattlekruk', 'Bagur'];
const DIV_STYLE = ['Kinesis', 'Chakra', 'Focus', 'Mantra', 'Vitalic', 'TranQi', 'Zen', 'Mindful'];
// What each character needs to gain Divinity EXP, read from the links (Divinity[12 + i] god, Divinity[i] style).
// Only TranQi (Divinity LV 40) earns away from the altar; the Lab counts as the altar with Goharut linked.
function divFix(x) {
  const D = x.s.Divinity, rows = x.chars.map((c) => {
    const g = Array.isArray(D) ? x.num(D[12 + c.i], -1) : -1, st = Array.isArray(D) ? x.num(D[c.i], -1) : -1, at = x.s[`AFKtarget_${c.i}`], lv = Math.max(0, c.lv(14));
    const altar = at === 'Divinity' || (at === 'Laboratory' && g === 4);
    return { c, g, st, lv, need: g < 0 ? 'link' : st === 5 || altar ? '' : lv >= 40 ? 'style' : 'altar' };
  });
  const names = (k) => rows.filter((r) => r.need === k).map((r) => r.c.name), sty = rows.filter((r) => r.need === 'style'), out = [];
  if (names('link').length) out.push(`Not linked, so no Divinity EXP: ${names('link').join(', ')}. Link them to a god at the altar.`);
  if (sty.length) out.push(`Away from the altar and not on TranQi: ${sty.map((r) => `${r.c.name} (${GODS[r.g] || 'linked'}, ${DIV_STYLE[r.st] || 'no'} style)`).join(', ')}. Switch them to TranQi or AFK them at the altar.`);
  if (names('altar').length) out.push(`Below Divinity LV 40, so TranQi is not open yet: ${names('altar').join(', ')}. AFK them at the altar.`);
  if (!out.length) return { title: 'Claim Divinity AFK', state: 'open', text: 'Every character is linked to a god and earning Divinity EXP, on TranQi or at the altar. Claim the AFK gains to bank it.' };
  const n = names('link').length;
  return { title: n ? `Link ${n === 1 ? 'a character' : `${n} characters`} to a god` : 'Switch style or AFK at the altar', state: 'ready', text: out.join(' ') };
}
const kid = {
  id: 'coral-kid', name: 'Coral Kid', world: 7, icon: 'DivGod10', tagline: 'Divinity upgrades at Balloon Bay', books: [],
  how: [
    { title: 'Where', text: 'The Coral Kid stands at Balloon Bay. Drop the Fishbowl from the Shimmerfin Grove shop on him to open his upgrades.', icon: 'Quest103' },
    { title: 'Paid with Divinity PTS', text: 'Page one costs the same Divinity PTS as your god blessings, so compare prices before buying.', icon: 'ClassIcons55' },
    { title: 'Gates', text: 'Each slot shows once the total Divinity LV of all characters passes its gate: 600, 900, 1,200, 1,500 and 1,750.', icon: 'ClassIcons55' },
    { title: 'Singularity page', text: 'The Menagerie unlock Singularity Mode adds page two. Transmute Divinity PTS into Singularity Spirals; kills and AFK hours multiply the amount.', icon: 'DivGod10' },
  ],
  summary(x) {
    const lv = [0, 1, 2, 3, 4, 5].reduce((t, i) => t + x.num(x.o[427 + i]), 0), div = x.sum(x.chars.map((c) => Math.max(0, c.lv(14))));
    return lv || can(x, 305).length ? { headline: lv ? `${lv} levels bought` : 'Not started', sub: `Total Divinity LV ${div}`, cur: Math.min(div, 1750), goal: 1750 } : { headline: 'Not open yet', sub: 'Balloon Bay in World 7', locked: true };
  },
  build(x) {
    const div = x.sum(x.chars.map((c) => Math.max(0, c.lv(14)))), pts = x.num(x.s.Divinity?.[24]), single = x.num(men(x, 2)[2]) >= 1;
    const ups = KID.map(([n, gate], i) => { const lv = x.num(x.o[i < 6 ? 427 + i : 610 + i]); return { i, n, gate, lv, cost: kidPrice(i, lv), open: div >= gate && (i < 6 || single) }; }), any = ups.some((u) => u.lv > 0);
    const spir = x.own('CKsing').total, gate = KID.slice(0, 6).map((k) => k[1]).find((v) => v > div), low = x.chars.map((c) => ({ c, lv: Math.max(0, c.lv(14)) })).sort((a, b) => a.lv - b.lv);
    const p1 = ups.slice(0, 6).filter((u) => u.open).sort((a, b) => a.cost - b.cost)[0], p2 = ups.slice(6).filter((u) => u.open).sort((a, b) => a.cost - b.cost)[0];
    return { blocks: lockOr(any || can(x, 305).length > 0, () => [
      { type: 'steps', title: 'Do next', items: [
        !any ? { title: 'Give the Coral Kid a Fishbowl', state: 'ready', text: 'Buy it in the Shimmerfin Grove shop and drop it on him at Balloon Bay.', items: ['Quest103'] } : null,
        p1 ? { title: `${p1.cost <= pts ? 'Buy' : 'Save Divinity PTS for'} ${p1.n}`, state: p1.cost <= pts ? 'ready' : 'next', text: `LV ${p1.lv} to ${p1.lv + 1} costs ${f(x, p1.cost)}; you hold ${f(x, pts)}. Blessings use the same points, so compare first.` } : null,
        gate ? { title: `Reach total Divinity LV ${f(x, gate)}`, state: 'open', text: `${f(x, div)} now, ${f(x, gate - div)} to go. Lowest: ${low.slice(0, 3).map((q) => `${q.c.name} ${q.lv}`).join(', ')}.` } : null,
        gate ? divFix(x) : null,
        single && p2 ? { title: `${p2.cost <= spir ? 'Buy' : 'Transmute for'} ${p2.n}`, state: p2.cost <= spir ? 'ready' : 'open', text: `${f(x, spir)} Singularity Spirals held, ${f(x, p2.cost)} needed. Kills and claimed Divinity AFK hours raise what one transmute gives.` } : null] },
      { type: 'stats', items: [{ label: 'Divinity PTS', value: pts, icon: 'ClassIcons55' }, { label: 'Total Divinity LV', value: div }, { label: 'Next gate', value: gate ?? 'all open' }, ...(single ? [{ label: 'Singularity Spirals', value: spir, icon: 'DivGod10', id: 'item:CKsing' }] : [])] },
      { type: 'tiles', title: 'Page one, paid with Divinity PTS', size: 'l', items: ups.slice(0, 6).map((u) => ({ icon: 'DivGod' + u.i, name: u.n, top: `LV ${u.lv}`, bottom: u.open ? f(x, u.cost) : `LV ${u.gate}`, state: !u.open ? 'locked' : u.cost <= pts ? 'ready' : 'next', note: u.open ? `Next level ${f(x, u.cost)} Divinity PTS` : `Needs total Divinity LV ${u.gate}` })) },
      { type: 'tiles', title: 'Page two, paid with Singularity Spirals', size: 'm', note: single ? `Unlocked. ${f(x, spir)} spirals held.` : 'Locked: Menagerie unlock Singularity Mode.', items: ups.slice(6).map((u) => ({ icon: 'DivGod10', name: u.n, top: `LV ${u.lv}`, bottom: u.open ? f(x, u.cost) : `LV ${u.gate}`, state: !u.open ? 'locked' : u.cost <= spir ? 'ready' : 'open', note: u.open ? `Next level ${f(x, u.cost)} spirals` : `Needs total Divinity LV ${u.gate}` })) },
      { type: 'places', title: 'Where', items: [{ map: 305, id: 'npc:Coral_Kid', state: can(x, 305).length ? 'ready' : 'locked', note: wayText(x, 305) }] },
      { type: 'chars', title: 'Divinity levels', note: 'Lowest first: raising them moves the gates.', items: low.map((q, k) => ({ i: q.c.i, text: `Divinity LV ${q.lv}`, state: gate && k < 3 ? 'next' : 'open' })) },
    ], wayText(x, 305)) };
  },
  sources: ['IdleOn Toolbox coral reef data'],
};

// ---- advice fish
const advice = {
  id: 'advice-fish', name: 'Advice Doodlefish', world: 7, icon: 'w7A2', tagline: 'Hidden fish that sells bonuses for coins', books: [],
  how: [
    { title: 'Where', text: 'Doodle Reef. Jump down the coral steps on the left side of the map; the fish appears when you touch the last platform.', icon: 'w7A2' },
    { title: 'Coins for account bonuses', text: 'Seven bonuses, each with falling returns: half of the cap is reached at LV 100. Prices grow 1.15x per level.', icon: 'Cash' },
    { title: 'Gates', text: 'Each advice needs a total of all character levels: 4,000, 4,300, 4,600, 5,050, 5,600, 6,250 and 7,000.', icon: 'ClassIcons0' },
  ],
  summary(x) {
    const lv = x.sum(sp(x, 11).slice(0, 7)), z = ADVICE.filter((_, i) => !x.num(sp(x, 11)[i])).length;
    return can(x, 302).length || lv ? { headline: z ? `${z} advices untouched` : `${lv} levels bought`, sub: 'Doodle Reef, left side coral steps', cur: lv, goal: 700 } : { headline: 'Not open yet', sub: 'Doodle Reef in World 7', locked: true };
  },
  build(x) {
    const tot = x.sum(x.chars.map((c) => c.lv(0)));
    return { blocks: lockOr(can(x, 302).length > 0, () => [
      { type: 'tiles', title: 'Advice', size: 'l', note: 'Bottom: coins for the next level. Your coins show in game.', items: ADVICE.map((a, i) => { const lv = x.num(sp(x, 11)[i]), open = tot >= a[3]; return { icon: a[5], name: a[0], top: `LV ${lv}`, bottom: open ? f(x, 1.15 ** lv * 10.01 ** a[2]) : `LV ${a[3]}`, cur: lv, goal: 100, state: !open ? 'locked' : lv ? 'open' : 'next', note: `${a[1]}, now +${((a[4] * lv) / (100 + lv)).toFixed(1)}%, cap ${a[4]}%` }; }) },
      { type: 'places', title: 'Where', items: [{ map: 302, id: 'monster:w7a2', name: 'Advice Doodlefish', state: 'ready', note: `Left side, bottom of the coral steps. ${wayText(x, 302)}` }] },
      ADVICE.some((a) => a[3] > tot) ? { type: 'bars', title: 'Total character level', note: 'The next advice opens at this total of all character levels.', items: [{ icon: 'ClassIcons0', label: 'All characters', cur: tot, goal: ADVICE.map((a) => a[3]).find((v) => v > tot) }] } : null,
    ], wayText(x, 302)) };
  },
  sources: ['https://www.digitaltq.com/wiki/idleon/advice-doodlefish-guide'],
};

// ---- tournament
const tourny = {
  id: 'tournament', name: 'Pet Tournament', world: 7, icon: 'PetEgg', tagline: 'Daily registration, raid, free gems and the vote', books: ['tome:113'],
  how: [
    { title: 'Register every day', text: 'Each day you must register again. A skipped day is lost, and registrations are a Tome row.', icon: 'PetEgg' },
    { title: 'How fights work', text: 'Only different pets count, not copies. In each pairing your chance is your Pet Power divided by the two powers added together.', icon: 'PetEgg' },
    { title: 'Divisions', text: 'Points from wins move you up from Bronze to Silver to Gold. Daily winners get a cosmetic Champion Pet, and seasons pay cosmetics.', icon: 'Trophy22' },
    { title: 'The Grand Raid', text: 'A separate daily fight with Beginner, Veteran and Nightmare levels. Its Raid Pets give real bonuses.', icon: 'ClassIcons6' },
    { title: 'Pet Mart', text: 'Same screen. Free gems once a day, and rotating pets for Pet Crystals. Owning every Mart pet opens upgrades.', icon: 'PremiumGem' },
  ],
  summary(x) {
    const n = x.num(x.o[498]);
    return x.num(x.o[496]) >= 1 || n ? { headline: plural(n, 'registration'), sub: 'Register again today', cur: n, goal: x.tome(113)?.left > 0 ? Math.max(n + 1, 25 * Math.ceil((n + 1) / 25)) : n } : { headline: 'Not used yet', sub: 'Open the Tournament screen in game', locked: true };
  },
  build(x) {
    const n = x.num(x.o[498]), day = x.num(x.o[496]), reg = x.num(x.o[511]) > day && !x.resetPassed, pets = new Set(x.list(x.s.companions).map((c) => x.num(c?.id, -1)).filter((v) => v >= 0));
    return { blocks: lockOr(day >= 1 || n > 0, () => [
      { type: 'steps', title: 'Today', items: [
        { title: 'Register for the Pet Tournament', state: reg ? 'done' : 'ready', text: `${n} registrations so far. ${reg ? 'The save says you are registered for the day it last saw.' : 'The save shows no registration for the current day.'}` },
        { title: 'Register for the Grand Raid', state: 'ready', text: 'Same screen. The save does not show whether it is open today.' },
        { title: 'Claim the free gems at the Pet Mart', state: 'ready', text: 'Once per shop day.' },
        { title: 'Vote in Multi Meritocracy', state: 'open', text: 'Weekly. Vote for the multiplier your current push uses; only the winner is active.' }] },
      { type: 'stats', items: [{ label: 'Registrations', value: n, icon: 'PetEgg' }, { label: 'Pets owned', value: pets.size, sub: pets.size ? '' : 'not in this save' }, { label: 'Tome points left here', value: x.num(x.tome(113)?.left) }] },
    ], 'Open the Tournament screen in game once. It registers you and starts the count.') };
  },
  sources: ['https://www.digitaltq.com/wiki/idleon/the-grand-tournament-pet-mart'],
};

// ---- bubba
const bub = (x) => x.s.Bubba;
const bubPrice = (x, i) => { const b = bub(x), lv = (k) => x.num(b?.[1]?.[k]) + x.num(b?.[2]?.[k]), n = x.num(b?.[1]?.[i]), [, x1, x2] = BUB[i], rizz = (x.num(b?.[0]?.[15]) === 2 ? 3 : 1) * x.num(b?.[3]?.[1]) * 2 * (1 + lv(13) / 100); return (((i + 1) ** 2 * n + (2.4 + i / 3.65) ** i * x2 ** n) * x1) / (x.num(res(x, 7)[4]) > 5 ? 2 : 1) / (1 + lv(4) / 100) / (1 + (2 * lv(18)) / 100) / (1 + (4 * lv(26)) / 100) / (1 + rizz / 100); };
const bubReq = (i) => (i ? 50 * (2.8 + i / 3.55) ** (i - Math.min(1, Math.floor(i / 4))) : 0);
const BUB_ICON = (i) => ([0, 2, 7, 11, 19, 23, 24].includes(i) ? 'Meatloaf' : [4, 18, 26].includes(i) ? 'Cash' : [9, 10, 17].includes(i) ? 'Quest92' : [15, 25].includes(i) ? 'FoodHealth1' : [12, 14, 16, 22].includes(i) ? 'LootDice' : [21, 27].includes(i) ? 'Cashb' : i === 8 ? 'Quest112' : 'PetEgg');
const bubba = {
  id: 'bubba', name: 'Bubba', world: 3, icon: 'Quest112', tagline: 'Meat slices, Megaflesh and Bubba Boon', books: ['tome:108'],
  how: [
    { title: 'Where', text: "Bubba's Arctic Market in World 3, also opened from the Orion and Poppy screen.", icon: 'Quest112' },
    { title: 'Megaflesh is the goal', text: 'It resets the run and gives a permanent bonus. The price grows 125x each time. Bubba Boon never resets, so buy it whenever you can before a reset.', icon: 'Quest112' },
    { title: 'Double pat', text: 'Pat a few seconds before the hourly happiness reset, then again right after it, and open gifts while happiness is high. Guides do the final purchase in that window.', icon: 'PetEgg' },
    { title: 'Charisma', text: 'Guides at this stage max Mindful first and emulsify it while buying, then Hustle, some Joy, and the rest in Rizz. Swap to Rizz just before buying the Megaflesh.', icon: 'TalentBook1' },
    { title: 'Smoker', text: 'Its meat quality stops improving after about 16 hours. Claim at about 13 to 16 hours, or at 0, 7, 10, 13 and 16 to balance the five meats.', icon: 'FoodHealth1' },
    { title: 'Gifts and dice', text: 'From the third Megaflesh, guides pick gifts 1 and 3, and 1 and 5 once gift 5 is bought. From the fifth, bad dice rolls are ignored, so reroll each hour.', icon: 'LootDice' },
  ],
  summary(x) {
    const b = bub(x)?.[0], n = x.num(bub(x)?.[1]?.[8]), have = x.num(b?.[0]);
    return x.num(b?.[4]) > 0 ? { headline: `${n} Megaflesh`, sub: `${f(x, have)} of ${f(x, bubPrice(x, 8))} slices for the next`, cur: have, goal: Math.ceil(bubPrice(x, 8)) } : { headline: 'Not open yet', sub: 'Arctic Market in World 3', locked: true };
  },
  build(x) {
    const b = bub(x) || [], have = x.num(b[0]?.[0]), n = x.num(b[1]?.[8]), made = x.num(b[0]?.[4]), smoke = (x.num(b[0]?.[14]) + x.num(b[0]?.[7])) / 3600;
    return { blocks: lockOr(made > 0, () => {
      const ups = BUB.map((u, i) => ({ i, u, lv: x.num(b[1]?.[i]), cost: bubPrice(x, i), open: made >= bubReq(i), max: u[3] })), next = ups.find((u) => !u.open);
      const st = (u) => (!u.open ? 'locked' : u.max && u.lv >= u.max ? 'done' : u.cost <= have ? 'ready' : 'open');
      const tile = (u) => ({ icon: BUB_ICON(u.i), name: u.u[0], top: u.max ? `${u.lv}/${u.max}` : `LV ${u.lv}`, bottom: !u.open ? `${f(x, bubReq(u.i))} made` : u.max && u.lv >= u.max ? 'max' : f(x, u.cost), state: st(u), note: clean(u.u[4]) });
      const cha = ['Hustle', 'Rizz', 'Joy', 'Courage', 'Mindful', 'Savvy'];
      return [
        { type: 'bars', title: 'Next permanent buys', items: [{ icon: 'Quest112', label: `Megaflesh ${n + 1}: ${FLESH[Math.min(11, n)]}`, cur: have, goal: Math.ceil(bubPrice(x, 8)), state: have >= bubPrice(x, 8) ? 'ready' : 'next', note: 'Resets the run. Prices are upper bounds.' }, { icon: 'PetEgg', label: 'Bubba Boon', cur: have, goal: Math.ceil(bubPrice(x, 3)), state: have >= bubPrice(x, 3) ? 'ready' : 'open', note: 'Never resets.' }] },
        { type: 'steps', title: 'Do next', items: [
          have >= bubPrice(x, 8) ? { title: `Buy Megaflesh ${n + 1}`, state: 'ready', text: `${have >= bubPrice(x, 3) + bubPrice(x, 8) ? 'Buy Bubba Boon first, you can afford both. ' : ''}It costs at most ${f(x, bubPrice(x, 8))}.` } : null,
          ups[15]?.open ? { title: smoke >= 13 ? 'Claim the Smoker' : 'Let the Smoker run', state: smoke >= 13 ? 'ready' : 'open', text: `${smoke.toFixed(1)} hours built up. Quality peaks at about 16.` } : null,
          ...[4, 18, 26].map((i) => ups[i]).filter((u) => u?.open && u.cost <= have / 10).sort((p, q) => p.cost - q.cost).slice(0, 2).map((u) => ({ title: `Level ${u.u[0]}`, state: 'ready', text: `${f(x, u.cost)} slices, a tenth of what you hold or less. It cuts every price, the Megaflesh included.` })),
          next ? { title: `Make ${f(x, bubReq(next.i))} slices for ${next.u[0]}`, state: 'open', text: `${f(x, made)} made this run.` } : null] },
        { type: 'tiles', title: 'Upgrades', size: 'm', note: 'Prices leave out the event shop discount.', items: ups.map(tile) },
        { type: 'tiles', title: 'Charisma', size: 'm', note: x.num(b[0]?.[6]) ? `Training ${cha[x.num(b[0]?.[6]) - 1] || 'nothing'} now${x.num(b[0]?.[15]) ? `, ${cha[x.num(b[0]?.[15]) - 1] || ''} emulsified` : ''}.` : undefined, items: ups[6]?.open ? cha.map((c, i) => ({ icon: 'TalentBook' + (1 + (i % 5)), name: c, cur: x.num(b[3]?.[i]), goal: 120, state: x.num(b[0]?.[6]) === i + 1 ? 'ready' : 'open' })) : [] },
        { type: 'tiles', title: 'Megaflesh', size: 's', items: FLESH.map((t, i) => ({ icon: 'Quest112', name: t, top: `#${i + 1}`, state: i < n ? 'done' : i === n ? 'next' : 'locked' })) },
      ];
    }, "Bubba opens in the Arctic Market of World 3.") };
  },
  sources: ['https://gameslikefinder.com/article/idleon-bubba-guide/'],
};

// ---- master classes
const G = { id: 'grimoire', key: 'GrimoireUpg', lv: (x) => x.list(x.s.Grimoire), tab: GRIM, price: gPrice, held: (x, t) => x.num(x.o[330 + t]), real: 52, cur: BONE, word: 'bones' };
const T = { id: 'tesseract', key: 'ArcaneUpg', lv: (x) => x.list(x.s.Arcane), tab: TESS, price: tPrice, held: (x, t) => x.num(x.o[388 + t]), real: 59, cur: TACH, word: 'tachyons' };
const mcNodes = (x, k) => { const lv = k.lv(x), total = x.sum(lv); return x.list(x.C[k.id]).slice(0, k.real).map((n, i) => ({ i, n: n.name, d: String(n.desc || ''), lv: x.num(lv[i]), max: n.max, at: x.num(n.unlock), open: total >= x.num(n.unlock), type: k.tab[i][2], cost: treeCut(x) * k.price(i, x.num(lv[i])), held: k.held(x, k.tab[i][2]) })); };
const mcGoals = (x, k) => x.list(x.ladder(k.id)?.missing).map((m) => { const n = mcNodes(x, k).find((q) => q.n === m.label); return n && { ...n, goal: m.goal, need: treeCut(x) * sumCost(k.price, n.i, n.lv, m.goal) }; }).filter(Boolean);
// Game descriptions with their number placeholders turned into plain words.
function clean(t) {
  return String(t || '').split('@')[0].replace(/\ba 1 in [{}$#~] chance/g, 'a small chance').replace(/1 in [{}$#~]/g, 'some')
    .replace(/\+?[{}$#~]x higher/g, 'higher').replace(/[{}$#~]% cheaper/g, 'cheaper').replace(/\+?[{}$#~]x\b/g, 'more').replace(/\+?[{}$#~]%?/g, 'more')
    .replace(/\bmore more\b/g, 'more').replace(/\s+/g, ' ').trim().slice(0, 140);
}
const mcTile = (x, k, icon) => (n) => ({ id: `${k.id}upgrade:${k.key}${n.i}`, icon: icon(n), name: n.n, top: n.max < 9999 ? `${n.lv}/${n.max}` : `LV ${n.lv}`, bottom: !n.open ? `at ${f(x, n.at)}` : n.lv >= n.max ? 'max' : f(x, n.cost), state: !n.open ? 'locked' : n.lv >= n.max ? 'done' : n.cost <= n.held ? 'ready' : 'open', note: `${k.cur[n.type]}. ${clean(n.d)}` });
// Nodes to buy: the ladder goals first, then the cheapest per held currency.
const buyList = (x, k) => { const g = mcGoals(x, k), keep = new Set(g.filter((n) => n.need > n.held).map((n) => n.type)); return mcNodes(x, k).filter((n) => n.open && n.lv < n.max && n.cost <= n.held && (g.some((q) => q.i === n.i) || !keep.has(n.type))).sort((a, b) => (g.some((q) => q.i === b.i) - g.some((q) => q.i === a.i)) || a.cost / a.held - b.cost / b.held); };
const track = (x, k) => { const t = x.sum(k.lv(x)), l = mcNodes(x, k).filter((n) => !n.open).sort((a, b) => a.at - b.at).slice(0, 6); return { type: 'track', title: 'Next nodes', cur: t, unit: 'total levels', marks: l.map((n) => ({ at: n.at, label: n.n, note: `${k.cur[n.type]}` })) }; };
const doneMap = (x, list, m) => list.some((c) => { const req = x.num(x.list(x.C.mapPortals?.[m])[0]), v = x.s[`KLA_${c.i}`]?.[m]; return Array.isArray(v) && req - x.num(v[0]) > 0; });
const MC_LOCK = { grimoire: 'Promote a Blood Berserker to Death Bringer first.', tesseract: 'Promote a Bubonic Conjuror to Arcane Cultist first.', compass: 'Promote a Siege Breaker or Beast Master to Wind Walker first.' };

const grimoire = {
  id: 'grimoire', name: 'Grimoire', world: 8, icon: 'ClassIcons14', tagline: 'Death Bringer: bones, maps and nodes', ladder: 'grimoire', books: ['grimoire'],
  how: [
    { title: 'Bones drop in Wraith Form', text: 'Each mob drops one of four bones, set by the mob. Deeper maps drop more. Any map your Death Bringer has reached works.', icon: 'ClassIcons14' },
    { title: 'Kill speed beats depth', text: 'Pick the highest map your Wraith still kills quickly, and compare the hourly rate in AFK Info. Take Midas Minded and Jawbreaker off: they raise mob HP in this form.', icon: 'ClassIcons6' },
    { title: 'Graveyard Shift', text: 'Place the gravestone where mobs crowd, such as bottom portals. Fight one cycle so Detonation fires, then use Charred Bones near the end of the cooldown.', icon: 'Quest97' },
    { title: 'Total levels open nodes', text: 'Nodes open by total levels anywhere in the tree. Buy cheap levels of every bone to reach the next one, and keep bones back for goal nodes.', icon: 'TalentBook1' },
    { title: 'Account nodes', text: 'Ribbons, Opals, Grey Tome Book, crop nodes, meal levels, Villager EXP and the Skulls help every character. Bones o\' Plenty and Writhing Grimoire multiply the rest.', icon: 'HoleGshape0' },
    { title: 'Charred Bones', text: '1,000 Charred Fragments unlock them. Then the Death Bringer earns one per AFK hour claimed, worth one hour at the rate in AFK Info.', icon: 'Quest98' },
  ],
  summary(x) {
    const t = x.sum(x.s.Grimoire);
    if (!t) return { headline: 'Not started', sub: cls(x, 'Death Bringer').length ? 'Open the Grimoire talent' : 'Needs a Death Bringer', locked: !cls(x, 'Death Bringer').length };
    const n = mcNodes(x, G).filter((q) => !q.open).sort((a, b) => a.at - b.at)[0];
    return { headline: `${f(x, t)} total levels`, sub: n ? `${n.n} opens at ${f(x, n.at)}`.slice(0, 60) : 'Every node is open', cur: t, goal: n?.at ?? t };
  },
  build(x) {
    const who = cls(x, 'Death Bringer');
    return { blocks: lockOr(x.sum(x.s.Grimoire) > 0, () => {
      const goals = mcGoals(x, G), nodes = mcNodes(x, G), buy = buyList(x, G), tile = mcTile(x, G, (n) => GRIM_ICON[n.i] || 'ClassIcons14');
      const maps = MAPS.filter((m) => m[0] >= 100 && doneMap(x, who.length ? who : x.chars, m[0]));
      const best = [0, 1, 2, 3].map((k) => maps.filter((m) => boneType(m[2]) === k).sort((a, b) => boneQty(b[2]) - boneQty(a[2])).slice(0, 4));
      const need = goals.filter((n) => n.need > n.held).sort((a, b) => b.need / Math.max(1, b.held) - a.need / Math.max(1, a.held))[0], low = [0, 1, 2, 3].map((k) => ({ k, r: Math.min(...nodes.filter((n) => n.open && n.lv < n.max && n.type === k).map((n) => n.cost).concat(1e300)) / Math.max(1, G.held(x, k)) })).filter((q) => q.r < 1e290).sort((a, b) => b.r - a.r)[0];
      const want = need ? need.type : low?.k ?? 0, b0 = best[want][0];
      return [
        { type: 'stats', items: BONE.map((b, k) => ({ label: b, value: G.held(x, k), icon: 'ClassIcons14', tone: k === want ? 'warn' : '', sub: k === want ? 'farm this now' : '' })).concat([{ label: 'Charred Bones', value: x.own('Quest97').total, id: 'item:Quest97', icon: 'Quest97' }]) },
        { type: 'steps', title: 'Do next', items: [
          spreeStep(x, 'grimoire'),
          b0 ? { title: `Farm ${BONE[want]}`, state: 'ready', text: `${need ? `${need.n} ${need.lv} to ${need.goal} costs ${f(x, need.need)}, you hold ${f(x, need.held)}.` : 'Your scarcest bone.'} Best map reached: ${mobNm(x, b0[1])} at ${mapNm(x, b0[0])}, or a weaker one below if kills are slow.${who.length ? ` With ${who.map((c) => c.name).join(' or ')}.` : ''}` } : null,
          ...goals.map((n) => ({ title: `${n.n}: ${n.lv} to ${n.goal}`, state: !n.open ? 'locked' : n.need <= n.held ? 'ready' : 'next', text: `${n.open ? '' : `Opens at ${f(x, n.at)} total levels. `}Costs ${f(x, n.need)} ${BONE[n.type]}, you hold ${f(x, n.held)}.` })),
          x.own('Quest97').total ? { title: `Use ${f(x, x.own('Quest97').total)} Charred Bones`, state: 'open', text: 'Stand on your best bone map, run one gravestone cycle, then hold down on them.', items: ['Quest97'] } : { title: 'Collect Charred Fragments', state: 'open', text: `${f(x, x.own('Quest98').total)} of 1,000 for AFK bones, if that is still locked.`, items: ['Quest98'] }] },
        track(x, G),
        { type: 'places', title: 'Best maps you can reach, per bone', note: 'Number: base bones per kill before bonuses. Your first choice is the top one you kill fast.', items: best.flatMap((l, k) => l.map((m, n) => ({ map: m[0], id: mobId(m[1]), state: k === want && !n ? 'ready' : k === want ? 'next' : 'open', req: `${BONE[k]}, ${f(x, boneQty(m[2]))} per kill` }))) },
        { type: 'tiles', title: 'Buy now', size: 'm', note: 'Goal nodes first, then cheapest. Bones a goal still needs are kept back. Prices include your discounts.', items: buy.slice(0, 16).map(tile) },
        { type: 'tiles', title: 'Nodes that help the whole account', size: 'm', items: nodes.filter((n) => GRIM_ACC.includes(n.i)).map(tile) },
        { type: 'tiles', title: 'All nodes', size: 's', items: nodes.map(tile) },
      ];
    }, MC_LOCK.grimoire) };
  },
  sources: ['https://gameslikefinder.com/article/idleon-death-bringer-build-guide/', 'IdleOn Toolbox grimoire data'],
};

// Portal a master class can open next: [map, door, target].
const frontier = (x, on) => [...on].sort((a, b) => a - b).flatMap((m) => dests(m).map((to, d) => ({ m, d, to }))).filter((q) => !on.has(q.to) && !shut(x, q.m, q.d));
const tessKills = (m) => (m < 25 ? 5 : { 151: 45, 159: 30 }[m] ?? [10, 20, 40, 70, 80, 100, 250, 250][Math.floor(m / 50)]), tessSec = (m) => [360, 270, 230, 210, 200, 190, 180, 180][Math.floor(m / 50)];
const tesseract = {
  id: 'tesseract', name: 'Tesseract', world: 8, icon: 'ClassIcons40', tagline: 'Arcane Cultist: tachyons, portals and nodes', ladder: 'tesseract', books: ['tesseract'],
  how: [
    { title: 'Tachyons have colours', text: 'Each mob drops one colour in Arcanist Form. Green and Red start in World 3, Silver in World 5, Gold in World 6, so your opened portals decide what you can farm.', icon: 'ClassIcons40' },
    { title: 'Opening portals', text: 'In Arcanist Form, kill enough arcane mobs on the map inside the timer. Cast the Arcane Crystal yourself near the middle and charge it: it does not appear on its own.', icon: 'ClassIcons40' },
    { title: 'When a portal fails', text: 'Buy Arcane Charging, Tenteyecle Nostalgia, Arcanist of All Trades and accuracy between tries. A higher Arcane Crystals talent summons more mobs per charge.', icon: 'TalentBook1' },
    { title: 'Farm for a node', text: 'Find the colour of the node you want, then stand on the best opened map of that colour. Take Midas Minded and Jawbreaker off.', icon: 'ClassIcons40' },
    { title: 'Arcane Rocks', text: '1,000 Arcane Fragments unlock them. Then each AFK hour claimed on the Arcane Cultist gives one, worth one hour of tachyons.', icon: 'Quest101' },
    { title: 'Prisma Bubbles', text: 'Arcane mobs drop them and they must be picked up by hand. Each one picked makes the next rarer.', icon: 'aUpgradesP1' },
  ],
  summary(x) {
    const t = x.sum(x.s.Arcane);
    if (!t) return { headline: 'Not started', sub: cls(x, 'Arcane Cultist').length ? 'Open the Tesseract talent' : 'Needs an Arcane Cultist', locked: !cls(x, 'Arcane Cultist').length };
    const g = mcGoals(x, T)[0], n = mcNodes(x, T).filter((q) => !q.open).sort((a, b) => a.at - b.at)[0];
    return { headline: `${f(x, t)} total levels`, sub: (g ? `Goal: ${g.n} ${g.lv} of ${g.goal}` : n ? `${n.n} opens at ${f(x, n.at)}` : 'Every node is open').slice(0, 60), cur: t, goal: n?.at ?? t };
  },
  build(x) {
    const who = cls(x, 'Arcane Cultist');
    return { blocks: lockOr(x.sum(x.s.Arcane) > 0, () => {
      const on = reach(x, x.s.Tess?.[0]), goals = mcGoals(x, T), nodes = mcNodes(x, T), buy = buyList(x, T), tile = mcTile(x, T, () => 'ClassIcons40');
      const best = TACH.map((_, k) => MAPS.filter((m) => on.has(m[0]) && tachType(m[2]) === k).sort((a, b) => tachQty(b[2]) - tachQty(a[2])).slice(0, 3));
      const need = goals.filter((n) => n.need > n.held), lack = [...new Set(need.map((n) => n.type))], gate = lack.filter((t) => !best[t].length).map((t) => ({ t, w: wayTo(x, on, (d) => MAP.has(d) && tachType(MAP.get(d)[2]) === t) })).filter((q) => q.w).sort((a, b) => a.w.hops - b.w.hops)[0];
      const farm = need.filter((n) => n.open && best[n.type].length).sort((a, b) => (a.need - a.held) / tachQty(best[a.type][0][2]) - (b.need - b.held) / tachQty(best[b.type][0][2]))[0];
      const front = frontier(x, on).filter((q) => MAP.has(q.to) || TOWN[q.to]), ask = (m) => (TOWN[m] || m === 61 ? 'town portal' : `${tessKills(m)} arcane kills in ${tessSec(m)} seconds`);
      return [
        { type: 'stats', items: TACH.map((c, k) => ({ label: c, value: T.held(x, k), icon: 'ClassIcons40', tone: lack.includes(k) ? 'warn' : '', sub: best[k].length ? (lack.includes(k) ? 'a goal needs it' : '') : 'no map opened' })) },
        { type: 'steps', title: 'Do next', items: [
          spreeStep(x, 'tesseract'),
          gate ? { title: `Open the portal at ${mapNm(x, gate.w.from)}`, state: 'ready', text: `${ask(gate.w.from) === 'town portal' ? 'Walk through in Arcanist Form' : `Needs ${ask(gate.w.from)}`}. It leads toward ${mapNm(x, gate.w.to)}, your nearest ${TACH[gate.t]} map, ${plural(gate.w.hops, 'portal')} away.${who.length ? ` With ${who.map((c) => c.name).join(' or ')}.` : ''}` } : null,
          farm ? { title: `Farm ${TACH[farm.type]} for ${farm.n}`, state: gate ? 'next' : 'ready', text: `${farm.lv} to ${farm.goal} costs ${f(x, farm.need)}, you hold ${f(x, farm.held)}. Best opened map: ${mobNm(x, best[farm.type][0][1])} at ${mapNm(x, best[farm.type][0][0])}.` } : null,
          ...goals.filter((n) => n.open && n.need <= n.held).map((n) => ({ title: `Buy ${n.n} to ${n.goal}`, state: 'ready', text: `${f(x, n.need)} ${TACH[n.type]} in all, you hold ${f(x, n.held)}.` })),
          { title: x.own('Quest101').total ? `Use ${f(x, x.own('Quest101').total)} Arcane Rocks` : 'Collect Arcane Fragments', state: 'open', text: x.own('Quest101').total ? 'Only on your best tachyon map and loadout.' : `${f(x, x.own('Quest107').total)} of 1,000 held, if AFK tachyons are still locked.`, items: [x.own('Quest101').total ? 'Quest101' : 'Quest107'] }] },
        track(x, T),
        { type: 'places', title: 'Best opened map per colour', note: 'Number: base tachyons per kill. If it is too tough, use the weaker one under it.', items: best.flatMap((l, k) => l.map((m, n) => ({ map: m[0], id: mobId(m[1]), state: lack.includes(k) && !n ? 'ready' : 'open', req: `${TACH[k]}, ${f(x, tachQty(m[2]))} per kill` }))) },
        { type: 'places', title: 'Portals you can open next', note: 'Stand on the map in Arcanist Form and finish the kills inside the timer.', items: front.map((q) => { const t = TOWN[q.to] ? TOWN[q.to][1] : q.to, m = MAP.get(t); return { map: q.m, id: mobId(MAP.get(q.m)?.[1]), name: TOWN[q.m] ? mapNm(x, q.m) : undefined, state: gate && q.m === gate.w.from ? 'ready' : 'next', req: ask(q.m), note: m ? `Leads to ${mapNm(x, t)}: ${TACH[tachType(m[2])]}, ${f(x, tachQty(m[2]))} per kill` : `Leads to ${mapNm(x, q.to)}` }; }).slice(0, 12) },
        { type: 'tiles', title: 'Buy now', size: 'm', note: 'Goal nodes first, then cheapest. Colours a goal still needs are kept back. Prices include your discounts.', items: buy.slice(0, 16).map(tile) },
        { type: 'tiles', title: 'All nodes', size: 'm', items: nodes.map(tile) },
      ];
    }, MC_LOCK.tesseract) };
  },
  sources: ['https://gameslikefinder.com/article/idleon-arcane-cultist-build-guide/', 'IdleOn Toolbox tesseract data'],
};

const cLv = (x, i) => x.num(x.s.Compass?.[0]?.[i]);
const cHeld = (x, k) => x.num(x.o[357 + k]);
const cNodes = (x) => COMP_PATH.flatMap(([path, root, l]) => {
  const open = cLv(x, root);
  return [{ path, i: root, at: 0, pos: 0, ok: true }, ...l.map((i, n) => ({ path, i, at: n + 1, pos: n, ok: n + 1 <= open }))].map((u) => { const [a, g, , max] = COMP[u.i], lv = cLv(x, u.i), type = +(CDUST[u.i] || 0); return { ...u, root: u.i === root, n: x.C.compass?.[u.i]?.name || `Node ${u.i}`, d: String(x.C.compass?.[u.i]?.desc || ''), lv, max: max || 0, type, cost: compassPrice(x, u.i, 3.1 * a * (u.i === root ? 1 : Math.max(1, (3.69 - l.length / 27) ** u.pos)) * g ** lv, lv, u.i === root), held: cHeld(x, type) }; });
});
const PATH_ICON = { Elemental: 'EquipmentBowsTempest1', Fighter: 'ClassIcons6', Survival: 'FoodHealth1', Nomadic: 'ClassIcons1' };
const compTile = (x) => (n) => ({ id: 'compassupgrade:CompassUpg' + n.i, icon: PATH_ICON[n.path], name: n.n, top: n.max ? `${n.lv}/${n.max}` : `LV ${n.lv}`, bottom: !n.ok ? `path ${n.at}` : n.max && n.lv >= n.max ? 'max' : f(x, n.cost), state: !n.ok ? 'locked' : n.max && n.lv >= n.max ? 'done' : n.cost <= n.held ? 'ready' : 'open', note: n.ok ? `${DUST[n.type]}. ${clean(n.d)}` : `Opens at ${n.path} Path LV ${n.at}` });
const compass = {
  id: 'compass', name: 'Compass', world: 8, icon: 'ClassIcons29', tagline: 'Wind Walker: dust, portals and paths', ladder: 'compass', books: ['compass'],
  how: [
    { title: 'Dust drops in Tempest Form', text: 'Each mob drops one dust. World 1 to 4 give Stardust, Moondust and Solardust; Cooldust starts in World 5. Deeper maps give more.', icon: 'ClassIcons29' },
    { title: 'Portals cost dust', text: 'Hold down on a portal for 2 seconds to pay for it. Deeper portals cost a dust type by world, so a farm map and a portal can want the same dust.', icon: 'ClassIcons29' },
    { title: 'Four paths', text: 'Elemental (gear, medallions), Fighter (damage), Survival (health and dust), Nomadic (account bonuses). Levelling a path root opens its next node.', icon: 'TalentBook1' },
    { title: 'Dust first, then account', text: 'Guides open the early Survival dust nodes first, then Nomadic nodes such as Exalted Stamps, Moons, atom discounts and opals.', icon: 'FoodHealth1' },
    { title: 'Gear', text: 'A Tempest Bow of Dust with one dust ring and one Ring of Power farms well. Always use the 10% stones and pick the bow of the mob weakness for bosses.', icon: 'EquipmentBowsTempest0' },
    { title: 'Aethermoons', text: '1,000 Aether Fragments unlock them. Then the Wind Walker earns one per AFK hour claimed, worth one hour of dust on your current map.', icon: 'Quest96' },
  ],
  summary(x) {
    const t = x.sum(x.s.Compass?.[0]);
    return t ? { headline: `${f(x, t)} total levels`, sub: `${x.list(x.s.Compass?.[3]).length} medallions, ${x.list(x.s.Compass?.[1]).filter((v) => x.num(v) > 0).length} abominations` } : { headline: 'Not started', sub: cls(x, 'Wind Walker').length ? 'Open the Compass talent' : 'Needs a Wind Walker', locked: !cls(x, 'Wind Walker').length };
  },
  build(x) {
    const who = cls(x, 'Wind Walker');
    return { blocks: lockOr(x.sum(x.s.Compass?.[0]) > 0, () => {
      const on = reach(x, x.s.Compass?.[2]), best = [0, 1, 2, 3].map((k) => MAPS.filter((m) => on.has(m[0]) && dustType(m[2]) === k).sort((a, b) => dustQty(b[2]) - dustQty(a[2])).slice(0, 3));
      const doors = frontier(x, on).map((q) => ({ ...q, cost: doorCost(x, q.m, q.d), k: doorDust(q.m) })).sort((a, b) => a.cost / Math.max(1, cHeld(x, a.k)) - b.cost / Math.max(1, cHeld(x, b.k)));
      const nodes = cNodes(x), buy = nodes.filter((n) => n.ok && !(n.max && n.lv >= n.max) && n.cost <= n.held).sort((a, b) => a.cost / a.held - b.cost / b.held), tile = compTile(x);
      const up = doors.map((q) => { const t = TOWN[q.to] ? TOWN[q.to][1] : q.to, m = MAP.get(t); return { ...q, t, gain: m ? dustQty(m[2]) / Math.max(1, best[dustType(m[2])]?.[0] ? dustQty(best[dustType(m[2])][0][2]) : 1) : 0, mk: m ? dustType(m[2]) : 0, mq: m ? dustQty(m[2]) : 0 }; });
      const good = up.filter((q) => q.gain > 1 && q.cost <= cHeld(x, q.k)).sort((a, b) => b.gain - a.gain)[0], weak = [0, 1, 2, 3].filter((k) => best[k].length).sort((a, b) => cHeld(x, a) - cHeld(x, b))[0] ?? 0, b0 = best[weak][0];
      const moons = x.own('Quest96').total;
      return [
        { type: 'stats', items: DUST.map((d, k) => ({ label: d, value: cHeld(x, k), icon: 'ClassIcons29', sub: k === 4 ? (cLv(x, 33) ? '' : 'needs Novadust Discovery') : !best[k]?.length ? 'no map opened' : k === weak ? 'lowest' : '' })).concat([{ label: 'Aethermoons', value: moons, id: 'item:Quest96', icon: 'Quest96' }]) },
        { type: 'steps', title: 'Do next', items: [
          spreeStep(x, 'compass'),
          good ? { title: `Open the portal at ${mapNm(x, good.m)}`, state: 'ready', text: `${f(x, good.cost)} ${DUST[good.k]}, you hold ${f(x, cHeld(x, good.k))}. It leads to ${mapNm(x, good.t)}: ${DUST[good.mk]} at ${f(x, good.mq)} per kill, ${best[good.mk]?.length ? `${good.gain.toFixed(1)}x your best opened map` : `your first ${DUST[good.mk]} map`}.` } : null,
          b0 ? { title: `Farm ${DUST[weak]} overnight`, state: good ? 'next' : 'ready', text: `${mobNm(x, b0[1])} at ${mapNm(x, b0[0])}, ${f(x, dustQty(b0[2]))} base per kill.${who.length ? ` With ${who.map((c) => c.name).join(' or ')}.` : ''}` } : null,
          moons ? { title: `Use ${f(x, moons)} Aethermoons`, state: 'open', text: 'Only on your best dust map and loadout: each pays one hour at the AFK Info rate.', items: ['Quest96'] } : { title: 'Collect Aether Fragments', state: 'open', text: `${f(x, x.own('Quest100').total)} of 1,000 for AFK dust, if that is still locked.`, items: ['Quest100'] },
          buy[0] ? { title: `Buy ${buy[0].n}`, state: 'ready', text: `${plural(buy.length, 'node')} affordable now. The cheapest takes ${f(x, buy[0].cost)} ${DUST[buy[0].type]}.` } : null] },
        { type: 'places', title: 'Best opened map per dust', note: 'Number: base dust per kill.', items: best.flatMap((l, k) => l.map((m, n) => ({ map: m[0], id: mobId(m[1]), state: !n ? (k === weak ? 'ready' : 'next') : 'open', req: `${DUST[k]}, ${f(x, dustQty(m[2]))} per kill` }))) },
        { type: 'places', title: 'Portals you can open next', items: up.slice(0, 12).map((q) => ({ map: q.m, id: mobId(MAP.get(q.m)?.[1]), name: TOWN[q.m] ? mapNm(x, q.m) : undefined, state: q.cost <= cHeld(x, q.k) ? 'ready' : 'next', req: `${f(x, q.cost)} ${DUST[q.k]}, you hold ${f(x, cHeld(x, q.k))}`, note: q.mq ? `Leads to ${mapNm(x, q.t)}: ${DUST[q.mk]}, ${f(x, q.mq)} per kill` : `Leads to ${mapNm(x, q.to)}` })) },
        { type: 'tiles', title: 'Buy now', size: 'm', note: 'Cheapest against the dust you hold. Prices include your discounts.', items: buy.slice(0, 18).map(tile) },
        { type: 'bars', title: 'Paths', items: COMP_PATH.map(([n, root]) => ({ icon: PATH_ICON[n], label: `${n} Path`, cur: cLv(x, root), goal: COMP[root][3] || 1, state: cLv(x, root) >= (COMP[root][3] || 1) ? 'done' : 'next' })) },
        ...COMP_PATH.map(([p]) => ({ type: 'tiles', title: `${p} Path`, size: 's', items: nodes.filter((n) => n.path === p).map(tile) })),
      ];
    }, MC_LOCK.compass) };
  },
  sources: ['https://gameslikefinder.com/article/idleon-wind-walker-build-guide/', 'IdleOn Toolbox compass data'],
};

// The daily sale of the Legend talent spent well: goal nodes first, then nodes the whole account feels, one level at a time.
export function spreePlan(x) {
  const s = spree(x); if (!s.left) return { ...s, list: [], used: 0 };
  const cand = [], add = (tree, page, n, price, held, rank, key) => cand.push({ tree, page, name: n.n || n.name, i: n.i ?? n.id, from: n.lv, to: n.lv, max: n.max || 1e9, goal: n.goal || 0, price, held, rank, key });
  for (const [k, tree, acc] of [[G, 'Grimoire', new Set(GRIM_ACC)], [T, 'Tesseract', new Set()]]) {
    if (!(x.sum(k.lv(x)) > 0)) continue;
    const goals = new Map(mcGoals(x, k).map((g) => [g.i, g.goal]));
    for (const n of mcNodes(x, k)) if (n.open && n.lv < n.max && (goals.has(n.i) || acc.has(n.i))) add(tree, k.id, { ...n, goal: goals.get(n.i) }, (lv) => treeCut(x) * k.price(n.i, lv), n.held, goals.has(n.i) ? 0 : 1, k.id + n.type);
  }
  if (x.sum(x.s.Compass?.[0]) > 0) {
    const want = new Set(x.list(x.ladder('compass')?.missing).map((m) => m.label));
    for (const n of cNodes(x)) if (n.ok && !(n.max && n.lv >= n.max) && (want.has(n.n) || (n.path === 'Nomadic' && n.cost > n.held * 0.001))) add('Compass', 'compass', n, (lv) => (n.cost * (COMP[n.i][1]) ** (lv - n.lv)), n.held, want.has(n.n) ? 0 : 1, 'compass' + n.type);
  }
  // Royal resources are the scarcest money, and total armory levels open the next world: the cheapest levels go first there.
  if (postOpen(x)) {
    const total = armTotal(x), need = shelfNeeds(x), open = need.filter((v) => v <= total).length;
    SHELVES.slice(0, open).forEach((id, slot) => { const lv = armLv(x, id), kind = ARM[id][2], now = armCost(x, slot); if (lv < x.num(x.C.armory?.[id]?.max)) add('Royal Armory', 'royal-armory', { n: armName(x, id), i: id, lv, max: x.num(x.C.armory[id].max), goal: lv + s.left }, (l) => now * ARM[id][1] ** (l - lv), x.num(rg(x, 1)[kind]), -1, 'armory' + kind); });
  }
  const purse = {}, out = []; let left = s.left;
  for (const c of cand.sort((a, b) => a.rank - b.rank || a.price(a.from) / a.held - b.price(b.from) / b.held)) {
    purse[c.key] ??= c.held; const top = Math.min(c.max, c.goal || c.from + 8);
    while (left > 0 && c.to < top && c.price(c.to) * s.cut <= purse[c.key] * (c.rank < 0 ? 1 : 0.5)) { purse[c.key] -= c.price(c.to) * s.cut; c.to++; left--; }
    if (c.to > c.from) out.push(c);
  }
  return { ...s, list: out.map(({ tree, page, name, i, from, to }) => ({ tree, page, name, i, from, to })), used: s.left - left };
}
const spreeStep = (x, page) => { const p = spreePlan(x), l = p.list.filter((q) => q.page === page); return p.left ? { title: `Use today's ${plural(p.left, 'cheap upgrade')}`, state: l.length ? 'ready' : 'open', text: `Daily Shopping Spree: the first ${p.all} levels you buy each day in Grimoire, Tesseract, Compass or the Royal Armory cost 80% less.${l.length ? ` Here: ${l.map((q) => `${q.name} ${q.from} to ${q.to}`).join(', ')}.` : ` Better spent today on ${[...new Set(p.list.map((q) => q.tree))].join(' and ') || 'another tree'}.`}` } : null; };

const abHp = (i) => 400 + (123 + 2 * i ** 3.5 + 50 * i * i) * 2.4 ** i;
const abWeak = (a) => WEAK[a[1] < 50 ? 0 : a[1] < 100 ? 3 : a[1] < 150 ? 2 : a[1] < 200 ? 1 : a[2]];
const hunt = {
  id: 'compass-hunt', name: 'Medallions and abominations', world: 8, icon: 'EquipmentBowsTempest1', tagline: 'Every remaining one and the map it is on', books: [],
  how: [
    { title: 'Medallions', text: 'Any mob can drop its own medallion in Tempest Form only, once Medallion Collection is bought. The base chance is 1 in 5,000 and gets worse in later worlds. Pick them up by hand.', icon: 'EquipmentBowsTempest1' },
    { title: 'Morning kills', text: 'Top of the Mornin\' gives your first kills of the day a 200x chance for Tempest drops. Spend them on one mob whose medallion you lack, on a map you clear fast.', icon: 'ClassIcons29' },
    { title: 'Luck', text: 'The Luck Factor passes part of your normal Drop Rate to Tempest drops, so wear drop rate gear for the hunt. Medallion Drops adds more.', icon: 'ClassIcons21' },
    { title: 'Abominations', text: 'One giant boss per listed map, fought in Tempest Form. Kill the weakest one alive first. Each kill opens a slayer node in the Compass.', icon: 'ClassIcons6' },
    { title: 'Weakness', text: 'World 1 is weak to Fire, World 2 to Ice, World 3 to Grass, World 4 to Wind; later ones vary. Bring that bow and two Tempest Rings of Power (Purple Mushroom).', icon: 'EquipmentBowsTempest2' },
    { title: 'Magnate', text: 'Medallion Magnate gives Tempest damage and accuracy for every medallion you own, so the hunt makes the next boss easier.', icon: 'TalentBook1' },
  ],
  summary(x) {
    const m = x.list(x.s.Compass?.[3]).length, a = x.list(x.s.Compass?.[1]).filter((v) => x.num(v) > 0).length;
    return x.sum(x.s.Compass?.[0]) ? { headline: `${m} of ${MEDAL.length} medallions`, sub: `${a} of ${ABOM.length} abominations slain`, cur: m + a, goal: MEDAL.length + ABOM.length } : { headline: 'Not started', sub: 'Needs a Wind Walker', locked: true };
  },
  build(x) {
    const who = cls(x, 'Wind Walker');
    return { blocks: lockOr(x.sum(x.s.Compass?.[0]) > 0, () => {
      const on = reach(x, x.s.Compass?.[2]), own = new Set(x.list(x.s.Compass?.[3]).map(String)), kills = x.list(x.s.Compass?.[1]), hit = x.num(x.o[445]), morn = x.resetPassed ? 0 : Math.max(0, x.num(x.o[365]));
      const ab = ABOM.map((a, i) => ({ i, n: a[0], m: a[1], hp: abHp(i), weak: abWeak(a), on: on.has(a[1]), dead: x.num(kills[i]) > 0 })), alive = ab.filter((a) => !a.dead).sort((p, q) => p.hp - q.hp), nextAb = alive.find((a) => a.on) || alive[0];
      const med = [...new Set(MEDAL)].map((raw) => { const p = x.w.mobPlace(raw), mp = MAPS.find((m) => m[1] === raw && on.has(m[0])) || MAPS.find((m) => m[1] === raw), map = mp ? mp[0] : p?.map; return { raw, got: own.has(raw), map, on: map != null && on.has(map), how: p?.how, place: mp ? mapNm(x, mp[0]) : p?.place || 'Special fight', w: p?.w || (map != null ? Math.floor(map / 50) + 1 : 0) }; });
      const easy = med.filter((m) => !m.got && m.on).sort((a, b) => a.map - b.map);
      const mobs = ab.filter((a) => a.i < 60);
      return [
        { type: 'stats', items: [{ label: 'Medallions', value: `${med.filter((m) => m.got).length} / ${med.length}`, tone: 'gold' }, { label: 'On opened maps', value: easy.length, sub: 'still missing', tone: easy.length ? 'good' : '' }, { label: 'Abominations', value: `${ab.filter((a) => a.dead).length} / ${ab.length}` }, { label: 'Best Tempest hit', value: hit, icon: 'ClassIcons6' }, { label: 'Morning kills left', value: x.resetPassed ? 'reset' : morn, sub: x.resetPassed ? 'full again today' : 'at save time' }] },
        { type: 'steps', title: 'Do next', items: [
          easy[0] ? { title: `Hunt the ${mobNm(x, easy[0].raw)} medallion`, state: 'ready', text: `${easy[0].place}, in Tempest Form with drop rate gear.${who.length ? ` With ${who.map((c) => c.name).join(' or ')}.` : ''} The Luck Factor is LV ${cLv(x, 7)} of ${COMP[7][3] || 25}.` } : null,
          nextAb ? { title: hit > 0 && nextAb.hp / hit > 5000 ? `Raise Tempest damage for ${nextAb.n}` : `Kill ${nextAb.n}`, state: nextAb.on ? 'next' : 'locked', text: `${mapNm(x, nextAb.m)}, about ${f(x, nextAb.hp)} HP, weak to ${nextAb.weak}. ${hit > 0 ? `About ${f(x, nextAb.hp / hit)} of your best hits before the weakness.` : ''}${nextAb.on ? '' : ' No portal you opened leads there.'}` } : null,
          { title: 'Level Medallion Magnate', state: 'open', text: `LV ${cLv(x, 6)} with ${own.size} medallions: +${2 * cLv(x, 6) * own.size}% Tempest damage and accuracy.` }] },
        { type: 'places', title: 'Missing medallions on maps you opened', note: 'Easiest first.', items: easy.slice(0, 18).map((m, k) => ({ map: m.map, id: mobId(m.raw), state: k < 3 ? 'ready' : 'open' })) },
        { type: 'places', title: 'Abominations still alive', note: 'Weakest first.', items: alive.map((a) => ({ map: a.m, name: a.n, icon: x.w.node('monster:' + (MAP.get(a.m)?.[1] || ''))?.i, state: a === nextAb && a.on ? 'ready' : a.on ? 'next' : 'locked', req: `${f(x, a.hp)} HP, ${a.weak} bow`, note: a.on ? '' : 'Portal not opened in the Compass yet' })) },
        { type: 'tiles', title: 'All medallions', size: 's', note: 'Top: world.', items: med.map((m) => ({ id: mobId(m.raw), icon: x.w.node('monster:' + m.raw)?.i, name: mobNm(x, m.raw), top: m.w ? `W${m.w}` : '', state: m.got ? 'done' : m.on ? 'ready' : m.how === 'event' || m.how === 'special' ? 'locked' : 'open', note: m.place })) },
        { type: 'tiles', title: 'All abominations', size: 's', items: mobs.map((a) => ({ id: 'map:' + a.m, icon: x.w.node('monster:' + (MAP.get(a.m)?.[1] || ''))?.i || 'ClassIcons6', name: a.n, top: `W${Math.floor(a.m / 50) + 1}`, bottom: a.dead ? 'slain' : f(x, a.hp), state: a.dead ? 'done' : a.on ? 'next' : 'locked', note: `${mapNm(x, a.m)}, weak to ${a.weak}` })) },
      ];
    }, MC_LOCK.compass) };
  },
  sources: ['https://gameslikefinder.com/article/idleon-wind-walker-build-guide/', 'IdleOn Toolbox compass data'],
};

export default [spelunk, chapters, shop, disc, menagerie, kingdom, armory, royalStatues, legend, zenith, gallery, clam, coral, kid, advice, tourny, bubba, grimoire, tesseract, compass, hunt];
