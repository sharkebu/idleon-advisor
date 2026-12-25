// The guide for new players: what each thing in the game is and what to do with it first.
// It needs no save. The longer cards under "More on this" are the ones the system pages use.
import { $, S, WEB, PICS, esc, api, pic, rich } from './core.js';
let deep = null; // system id -> cards

// [system id, title, picture, what it is, what to do first]
const W = {
  1: ['Blunder Hills', 'Where everyone starts. Learn to fight, mine and craft, then beat Amarok to open the way to World 2.', [
    ['smithing', 'Anvil and forge', 'ClassIcons43', 'The forge melts ore into bars. The anvil makes parts and gear, and keeps making parts while a character is away.', 'Mine Copper Ore, melt it at the forge, then craft Farmer Brim and Orange Tee. Scripticus asks for both.'],
    ['stamps', 'Stamps', 'StampA1', 'A collection that belongs to all your characters. Each stamp gives a small bonus that never goes away.', 'Buy your first one in the town shop and show it to Mr Pigibank. Then put spare coins into stamps, damage and carry capacity first.'],
    ['statues', 'Statues', 'EquipmentStatues1', 'Monsters drop little statues. Handed in at the Town Marble they level up and make the character stronger.', 'Pick them all up. Hand them in at the Town Marble in Blunder Hills whenever you pass.'],
    ['cards', 'Cards', 'CardPack1', 'Every kind of monster can drop its own card. Equipped cards give bonuses, and more copies make a card stronger.', 'Equip whatever you find, an empty card slot is wasted. Swap them later for the job at hand.'],
    ['bribes', 'Bribes', 'EquipmentKeychain5', 'One-time deals with Mr Pigibank. Pay once, keep the effect for the whole account.', 'Look at the list now and then and buy what costs little next to your coins.'],
    ['starsigns', 'Star signs', 'EquipmentKeychain20', 'Stars hang on many maps, each with a small task. Finished tasks pay points, and points buy star signs to equip.', 'Start with the ones that only ask you to walk to the star. They cost nothing but the walk.'],
    ['vault', 'Upgrade Vault', 'Quest52', 'A long list of permanent upgrades you buy with coins. You find it in the Codex.', 'Buy the cheap ones often. The number of levels you own opens the next upgrades.'],
    ['tasks', 'Tasks and merits', 'TalentBook1', 'Each world has a list of tasks. Ranks in them pay merit points, and those buy bonuses for the account.', 'Talk to Grasslands Gary in Blunder Hills. Spend merit points as soon as you have them.'],
    ['owl', 'Orion the owl', 'EquipmentNametag12', 'A little idle game inside the game. The owl makes feathers by itself, and they pay for lasting bonuses.', 'Visit Grand Owl Perch, reached from Valley Of The Beans. Spend feathers, come back later, repeat.']]],
  2: ['Yum-Yum Desert', 'The world of Alchemy. From here on most of your power comes from systems, not from gear.', [
    ['bubbles', 'Bubbles', 'aUpgradesP16', 'The heart of Alchemy. Characters brew at the cauldrons, find new bubbles, and each bubble is a bonus you level with materials.', 'Put a character on Alchemy early. Cowbo Jones in YumYum Grotto walks you through the first bubble.'],
    ['vials', 'Vials', 'Critter11', 'Drop an item on the cauldron for a chance to learn its vial. A vial is a permanent bonus fed with that same item.', 'Stand in front of the cauldron and drag in things you own plenty of, like Copper Ore. Use the daily tries.'],
    ['cauldrons', 'Cauldrons and liquids', 'ClassIcons46', 'The cauldrons brew faster with boosts. Liquids fill up over time and pay for bubble levels.', 'Collect the liquids often, a full cauldron makes nothing. Raise brew speed first.'],
    ['post-office', 'Post office', 'DeliveryBox', 'Companies order items from you. Every order you finish pays a box, and boxes become bonuses for each character.', 'Talk to Postboy Pablob in YumYum Grotto every day. What lies in your storage chest counts.'],
    ['obols', 'Obols', 'ObolPlatinumLuck', 'Small coins with stats that go into slots on a character, plus a shared page for the family.', 'Fill every open slot with anything. Two equal obols merge into a better one at the Obol Altar.'],
    ['arcade', 'Arcade', 'Gold', 'Balls pile up while you are away. Drop them on the board and win gold balls, which buy lasting bonuses.', 'Claim every day or two, because the pile stops growing when it is full.'],
    ['colosseum', 'Colosseum', 'TixCol', 'A short timed arena against waves of monsters. A good score opens chests.', 'Take the free daily ticket. World 1 has an arena too, ask Typhoon in Froggy Fields.'],
    ['killroy', 'Killroy', 'Quest69', 'Once a week you kill as many of one monster as you can before the timer ends. The skulls you win buy rewards.', 'Play it every week and spend all skulls, they vanish at the weekly reset.'],
    ['weekly-battle', 'Weekly battle', 'Trophy2', 'One boss a week. Each of your characters gets one move against it.', 'Try it in YumYum Grotto. You can fight again every day, so an early loss costs nothing.'],
    ['islands', 'Fishing islands', 'Island1', 'Bottles wash up at the docks. They open islands, each with its own little game.', 'Go to Deepwater Docks, collect the bottles and open Trash Island first.']]],
  3: ['Frostbite Tundra', 'The world of Construction. This is where your account starts to work while you sleep.', [
    ['printer', '3D Printer', 'OakTree', 'Takes a sample of what a character gathers and makes that much again and again, even while the character does something else.', 'Build it first. Give your best miner and chopper their best gear before you take a sample, because the sample keeps that size.'],
    ['refinery', 'Refinery', 'Refinery3', 'Turns materials into salts. Salts pay for buildings and many later upgrades.', 'Turn on Redox and keep it fed. Hoggindaz in Frostbite Towndra shows you how.'],
    ['buildings', 'Buildings', 'SmithingHammerChisel', 'Construction makes useful buildings: the printer, a library for talents, storage and more.', 'The 3D Printer and the Talent Book Library come first. The library raises the limit of your talents.'],
    ['cogs', 'Cog board', 'ClassIcons49', 'A board of cogs that decides how fast things get built. Characters can sit on it, too.', 'Put two or three characters on the board, and the others on the shelf to make new cogs.'],
    ['trapping', 'Trapping', 'Critter11A', 'Set traps for critters and collect them later. Critters are used in crafts and upgrades.', 'Lord of the Hunt in Trappers Folley teaches it. Set traps before you log off.'],
    ['worship', 'Worship', 'WorshipSkull7', 'A tower defence game. Characters build up charge, you spend it on a game, and the reward is souls.', 'Wear the wax skull and start with the goblin totem in World 1. More waves mean more souls.'],
    ['prayers', 'Prayers', 'Soul3', 'Strong bonuses that each come with a curse. You unlock them in Worship and pay for them with souls.', 'Read the curse before you wear one. Take it off again when the job is done.'],
    ['shrines', 'Shrines', 'EquipmentStatues14', 'Statues you place on a map. Everyone on that map gets the bonus, and time spent there levels it.', 'Place one where most of your characters stand.'],
    ['deathnote', 'Death Note', 'WorshipSkull5', 'Counts how many of each monster you ever killed. High counts let you hit more monsters at once in that world.', 'Nothing to do at first. It fills by itself while characters fight.'],
    ['saltlick', 'Salt Lick', 'Refinery2', 'A building that trades salts for permanent bonuses.', 'Bigger printer samples come first.'],
    ['atoms', 'Atom Collider', 'Refinery6', 'Turns overflowing printed materials into particles, which buy strong upgrades.', 'Comes late in this world. Build it when your storage is running over.'],
    ['equinox', 'Equinox', 'ClassIcons55', 'A list of dreams, which are challenges for the account. A bar fills over time and each fill is an upgrade.', 'Open the screen now and then. A dream only counts once you look at it with the goal met.']]],
  4: ['Hyperion Nebula', 'Cooking, breeding and a lab. All three keep running for the whole account in the background.', [
    ['cooking', 'Cooking', 'ClassIcons51', 'Kitchens cook meals. Every meal is a bonus for everyone, and more plates of it make the bonus bigger.', 'Learn new meals by mixing spices, then cook the ones that make cooking itself faster.'],
    ['spices', 'Spices', 'Spice0', 'Territories where your pets collect spices for the kitchens.', 'Send four pets to fight for a territory, then leave four there to gather. Claim often.'],
    ['breeding', 'Breeding', 'PetEgg', 'Eggs hatch into pets with powers. Pets fight for territories and give bonuses.', 'Gobo in Outer World Town starts you off with a green mushroom. Keep the eggs hatching.'],
    ['lab', 'Laboratory', 'ClassIcons53', 'Connect characters to a big mainframe. Every light their line reaches turns on a bonus for the account.', 'Upload more than one character and spread them out, so the line reaches further.'],
    ['rift', 'The Rift', 'CardsG12', 'A chain of tasks after the normal maps. Clearing them opens some of the strongest bonuses in the game.', 'Bring Rift Ripper in The Untraveled Octopath what he asks for, then do one task at a time.'],
    ['tome-w4', 'The Tome', 'TalentBook1', 'One score for your whole account, made of records from every system.', 'You need not chase it. It grows when you do anything else, and pays bonuses along the way.']]],
  5: ["Smolderin' Plateau", 'Ships, gods and a garden, and under it all a cave with its own village.', [
    ['sailing', 'Sailing', 'ClassIcons54', 'Boats bring back treasure and, with luck, artifacts. An artifact is a big permanent bonus.', 'Open the Sailing screen often and clear the chests, because boats stop when the shelf is full.'],
    ['divinity', 'Divinity', 'DivGod6', 'Characters meditate and unlock gods. Linked to a god, a character gets that power.', 'Leave characters you do not play at the altar in Magma Rivertown until the first god opens.'],
    ['gaming', 'Gaming', 'ClassIcons56', 'A garden on a computer. Plants grow by themselves, and picking them pays bits for upgrades.', 'Pick the plants, buy upgrades with the bits, let it grow again.'],
    ['caverns', 'The Caverns', 'HoleGshape0', 'A cave full of small games. Opals from all of them level up five villagers, who open more caverns.', 'Do a short round each day and give the opals to the Explorer first, he opens the next cave.']]],
  6: ['Spirited Valley', 'A farm, a ninja castle and armies of slimes.', [
    ['farming', 'Farming', 'ClassIcons57', 'Plant seeds, collect crops. Sometimes a crop turns into the next, rarer kind.', 'Never leave a plot empty. Try to find new kinds, each one counts for good.'],
    ['farming-markets', 'Farm markets', 'Quest80', 'The day market takes crops, the night market takes beans. Both sell upgrades for the farm.', 'Buy land first. Lafu Shi in Spirit Village sends you there.'],
    ['sneaking', 'Sneaking', 'ClassIcons58', 'Each character has a ninja twin that sneaks through a castle and brings back jade and gear.', 'Send every twin in, on a floor where they are rarely caught.'],
    ['jade', 'Jade Emporium', 'W6item0_x1', 'A shop where jade buys one-time unlocks for the whole game.', 'Buy what you can afford within a day or two instead of saving for something far away.'],
    ['summoning', 'Summoning', 'ClassIcons59', 'Battles between slime armies. Each first win is a permanent bonus.', "Fight at the Summoner's Table in Spirit Village. Spend your essence before the next try."],
    ['beanstalk', 'Golden beanstalk', 'FoodG13', 'Feed it big stacks of golden food, and everyone has that bonus without carrying the food.', 'Save your golden food. The Jade Emporium opens the beanstalk, and its first step takes a stack of 10,000.'],
    ['emperor', 'The Emperor', 'CardsZ21', 'A boss at the end of the world who gets tougher after every win. Each win adds a bonus.', 'Bring your hardest hitter and stay out of the way of what he throws, each hit heals him.']]],
  7: ['Shimmerfin Deep', 'The newest world, deep under water. Spelunking and Research open most of what is here.', [
    ['spelunking', 'Spelunking', 'ClassIcons60', 'Dig through tunnels, collect amber and beat the boss at the bottom. Each boss opens something elsewhere in the game.', 'Toobus Goobus in Shimmerfin Grove teaches it. The first boss waits at depth 7.'],
    ['research', 'Research', 'ClassIcons61', 'You find odd spots on maps and study them with lenses. Levels pay points for a grid of upgrades.', 'Finish the three steps at the desk in town. On the grid, take what gives Research EXP first.'],
    ['minehead', 'Minehead', 'CardsJ14', 'A board game about guessing tiles. Each opponent you beat is a permanent bonus.', 'Open it on the Research grid. Early on, turn over one tile and attack.'],
    ['sushi', 'Sushi Station', 'CardsJ16', 'Cook sushi and merge two of a kind into a better one. Every new kind is a bonus.', 'Open it on the Research grid. Keep your best piece on the board, it is half of the next.'],
    ['jelly', 'Jelly Operator', 'CardsJ17', 'Fill a shape with cells, press start and watch them attack.', 'Open it on the Research grid. Leave no slot empty. Our calculator finds a layout for you.'],
    ['menagerie', 'Luminous Menagerie', 'w7B8', 'Missions about things you do anyway. They pay shells, and shells raise your rank.', 'Claim finished missions every day.'],
    ['legend-talents', 'Legend talents', 'TalentBook1', 'Extra talents for the whole account, from high class levels.', 'Whallamus, the whale in Shimmerfin Grove, keeps them.']]],
};

const START = [
  ['hour', 'Your first hour', 'Quest1', 'Blunder Hills has one person you should not lose sight of: Scripticus. His quests teach nearly everything.', [
    ['Follow Scripticus', 'He sends you to the first monsters, then to the shop and the anvil. Do his quests in order.'],
    ['Learn to mine', 'Take the left portal in town and do the first three quests of Glumlee at Tunnels Entrance. They teach mining, smelting and your first forge upgrades.'],
    ['Spend your talent points', 'Every level gives some. Put them in, an unspent point does nothing. You can always change your mind later with a reset.'],
    ['Buy a stamp', 'Mr Pigibank in Blunder Hills asks for one from the town shop. It helps every character you will ever make.'],
    ['Use the map', 'The MAP button takes you back to town, so you never have to walk home.']]],
  ['team', 'A second character', 'ClassIcons1', 'This is the trick of the whole game. You play one character while all the others keep working.', [
    ['Make one at level 8', 'That is when Scripticus tells you to, and he is right. Do not wait until the first one is strong.'],
    ['Give each a job', 'One mines, one chops wood, one fights. They share the storage chest, so what one finds the other can use.'],
    ['Open slots as they come', 'An empty character slot is a worker you do not have. Make one even if you will hardly play it.'],
    ['Do not play them all equally', 'Push one ahead through the maps. The others follow with the gear and the bonuses it opens.']]],
  ['class', 'Choosing a class', 'ClassIcons7', 'At level 10 you talk to Promotheus in Valley Of The Beans and become a Warrior, an Archer or a Mage.', [
    ['There is no wrong pick', 'You will end up with several characters, so you get to have all three.'],
    ['Think of what they gather', 'A Warrior is the natural miner. A Mage chops wood. An Archer catches bugs and later sets traps.'],
    ['Keep one Beginner for later', 'One of your later characters can stay a Beginner. There is a hidden path for it, and it is a good one.']]],
  ['away', 'Before you log off', 'DeliveryBox', 'IdleOn is played as much with the game closed as with it open. What you do in the last minute counts most.', [
    ['Leave nobody in town', 'Put every character where it gathers or fights something. Standing around earns nothing.'],
    ['Pick a monster you beat easily', 'A character that kills in one hit earns more on an easy map than one that struggles on a hard map.'],
    ['Pack food', 'A fighter that runs out of food may not survive. Check it before you leave.'],
    ['Empty the bags', 'Put things in the storage chest. When the bags are full, the rest is lost.']]],
  ['boss', 'Reaching World 2', 'Trophy1', 'Amarok, the first big boss, holds the gem that opens the next world.', [
    ['Get boss keys', 'Dog Bone in Encroaching Forest Villas gives you keys once you did his quest.'],
    ['Beat Amarok', 'Bring food and your best gear. If it goes wrong, get a few levels and stamps and come back.'],
    ['Bring the gem to Builder Bird', 'He stands in Blunder Hills and opens the portal to the desert.'],
    ['Then do it again', 'World 3 works the same way: Efaunt has the gem. For World 4 it is Chizoar.']]],
  ['slip', 'Easy mistakes', 'WorshipSkull5', 'Everybody makes these. You can skip them.', [
    ['Hoarding coins', 'Coins do nothing in the bank. Stamps, bribes and the Upgrade Vault turn them into power that stays.'],
    ['Rushing the next map', 'If you miss often or die, go back one or two maps. You earn more there.'],
    ['Forgetting your old systems', 'World 1 stamps still matter in World 7. Raise them a little whenever you visit.'],
    ['Spending gems on time skips', 'Things that last beat things you use up. Look for permanent upgrades in the gem shop.'],
    ['Doing everything every day', 'You do not have to. Three small things a day are enough to keep moving.']]],
];
const CLASSES = [
  ['warrior', 'Warrior', 7, 'Tough and simple to play. The natural miner of the team.', [
    [8, 'Barbarian', 'Hits hard in close fights and is good at fishing.'], [10, 'Blood Berserker', 'The Barbarian grown up, and your cook in World 4.'], [14, 'Death Bringer', 'The final step, with its own Grimoire of upgrades.'],
    [9, 'Squire', 'The builder. It helps with the refinery and construction in World 3.'], [12, 'Divine Knight', 'The Squire grown up. It is at home in Gaming in World 5.'], [16, 'Royal Guardian', 'The final step, who builds outposts across the maps.']]],
  ['archer', 'Archer', 19, 'Fights from a distance and moves fast.', [
    [20, 'Bowman', 'The bug catcher of the team.'], [22, 'Siege Breaker', 'The Bowman grown up, and captain of your ships in World 5.'],
    [21, 'Hunter', 'The trapper. You will be glad to have one in World 3.'], [25, 'Beast Master', 'The Hunter grown up, who looks after your pets in World 4.'], [29, 'Wind Walker', 'The final step, with a Compass that finds its own upgrades.']]],
  ['mage', 'Mage', 31, 'Strong magic, thin skin. Chops wood better than anyone.', [
    [32, 'Wizard', 'Made for Worship in World 3.'], [34, 'Elemental Sorcerer', 'The Wizard grown up, close to the gods in World 5.'],
    [33, 'Shaman', 'The alchemist. Its talents help you find new bubbles.'], [36, 'Bubonic Conjuror', 'The Shaman grown up, and your lab scientist in World 4.'], [40, 'Arcane Cultist', 'The final step, with a Tesseract full of upgrades.']]],
  ['beginner', 'Beginner', 1, 'Looks weak, and is anything but. Stay a Beginner and follow a hidden path instead of choosing a class.', [
    [2, 'Journeyman', 'The first secret. Better kept for one of your later characters.'], [3, 'Maestro', 'Good at a bit of everything, and a friend of the 3D Printer.'], [4, 'Voidwalker', 'The last step, whose talents lift the whole account.']]],
];
const WORDS = [
  ['AFK', 'Away. Your characters work while you play another one or while the game is closed. You collect it when you come back.'],
  ['AFK gains', 'How much of the full speed a character keeps while away. More is always better.'],
  ['Account and character', 'Some bonuses help only the character that has them, others help everyone. The second kind is worth more to you.'],
  ['Multikill', 'Counting several kills for one when your damage is far above the health of the monster. It multiplies all loot.'],
  ['Respawn', 'How quickly monsters come back. Once you kill in one hit, this is what holds you back.'],
  ['Drop rate', 'Makes rare drops less rare. It multiplies the chance, so a very rare thing stays rare.'],
  ['Accuracy', 'Too little of it and you miss. If many hits fail, that monster is still too strong for you.'],
  ['Efficiency', 'Damage, but for skills. More of it means more ore, logs or fish per hour.'],
  ['Carry capacity', 'How much of one kind fits in one bag slot. Full bags stop a character from earning.'],
  ['Crystal monsters', 'Rare shiny copies of normal ones. They are tougher and drop statues and other good things.'],
  ['Time candy', 'Eat it and a character gets hours of away time at once. Keep it for something slow.'],
  ['Golden food', 'Food that is not eaten to heal. It gives a bonus just by being equipped, and more of it gives more.'],
  ['Greenstack', 'Ten million of one item in your storage. A goal for much later.'],
  ['Active play', 'Fighting yourself with your attacks instead of leaving a character alone. Faster for a while, never required.'],
  ['Souls, salts, jade, bits', 'Each skill has its own money. If you do not know what something is for, search it on the Items page.'],
];

const CH = [['start', 'Quest1', 'Start here'], ['1', 'ClassIcons43', 'World 1'], ['2', 'aUpgradesP16', 'World 2'], ['3', 'SmithingHammerChisel', 'World 3'], ['4', 'PetEgg', 'World 4'], ['5', 'ClassIcons54', 'World 5'], ['6', 'ClassIcons57', 'World 6'], ['7', 'ClassIcons60', 'World 7'], ['classes', 'ClassIcons7', 'Classes'], ['words', 'TalentBook1', 'Words']];
export const guideWorld = (id) => +id || { classes: 8, words: 2 }[id] || 1;
export const SYSTEMS = Object.values(W).flatMap((v) => v[2]);

const more = (id) => (deep?.[id]?.length ? `<details class="gdeep"><summary>More on this, for later</summary><div class="how">${deep[id].map((h, i) => `<article><span class="num">${h.icon ? pic(h.icon, 'system') : i + 1}</span><div><b>${esc(h.title)}</b><p>${esc(h.text)}</p></div></article>`).join('')}</div></details>` : '');
const own = (id) => (S.R && !S.R.empty && S.R.boards.some((b) => b.id === id) ? `<p class="acts"><a class="chunk dim" href="#/board/${id}">See yours</a></p>` : '');
const big = (icon) => `<span class="prop gprop">${pic(icon, 'system').replace(' loading="lazy"', '')}</span>`;
const steps = (l) => `<ol class="gsteps">${l.map(([t, d], i) => `<li><i>${i + 1}</i><div><b>${esc(t)}</b><p>${rich(d)}</p></div></li>`).join('')}</ol>`;
const hero = (ci) => (PICS ? `<span class="portrait gprop"><img src="${WEB ? '' : '/'}icons/Hero${ci}.png" alt=""></span>` : big(`ClassIcons${ci}`));
const BRANCH = new Set([8, 9, 20, 21, 32, 33]); // where a second road begins
const roads = (l) => l.reduce((a, v) => { if (BRANCH.has(v[0]) || !a.length) a.push([]); a.at(-1).push(v); return a; }, []);
const pane = (title, icon, lead, body, top) => `<section class="blk"><header class="gh1">${top || big(icon)}<div><h3>${esc(title)}</h3><p>${rich(lead)}</p></div></header>${body}</section>`;

export function guide(view, id, win, settle) {
  const ch = CH.some((c) => c[0] === id) ? id : 'start', at = CH.findIndex((c) => c[0] === ch), w = W[ch], newbie = !S.R || S.R.empty;
  const parts = ch === 'start' ? START.map(([key, title, icon, lead, l]) => ({ key, title, icon, html: pane(title, icon, lead, steps(l)) }))
    : ch === 'classes' ? CLASSES.map(([key, title, ci, lead, l]) => ({ key, title, icon: `ClassIcons${ci}`, html: pane(title, `ClassIcons${ci}`, lead, `<div class="groads">${roads(l).map((k) => `<ul class="gclass">${k.map(([c, n, d]) => `<li>${pic(`ClassIcons${c}`, 'char').replace(' loading="lazy"', '')}<div><b>${esc(n)}</b><p>${esc(d)}</p></div></li>`).join('')}</ul>`).join('')}</div>`, hero(ci)) }))
    : ch === 'words' ? []
    : w[2].map(([key, title, icon, what, first]) => ({ key, title, icon, html: pane(title, icon, what, `<div class="gfirst"><h4>Do this first</h4><p>${rich(first)}</p></div>${own(key)}${more(key)}`) }));
  const [name, lead] = w ? [`${ch}. ${w[0]}`, w[1]] : { start: ['New to IdleOn?', 'Six short pages to get you going. After that, open the world you are in and read only what you just met.'], classes: ['Classes', 'What each one is good at, and what it grows into.'], words: ['Words', 'What people mean when they talk about the game.'] }[ch];
  const nx = CH[at + 1];
  view.innerHTML = `<div class="board guide"><h1>${esc(name)}</h1><p class="glead">${esc(lead)}</p>
  <nav class="peers gch" aria-label="Chapters">${CH.map(([c, icon, n]) => `<a href="#/guide/${c}" ${c === ch ? 'aria-current="page"' : ''}>${pic(icon, 'system').replace(' loading="lazy"', '')}<span>${n}</span></a>`).join('')}</nav>
  ${parts.length ? win(name, parts, `guide-${ch}`) : `<div class="sheet"><dl class="gwords">${WORDS.map(([t, d]) => `<div><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl></div>`}
  <div class="pn">${newbie ? '<a class="chunk dim" href="#/saves">I already play, add my save</a>' : '<span></span>'}${nx ? `<a class="chunk" href="#/guide/${nx[0]}">Next: ${esc(nx[2])}</a>` : ''}</div></div>`;
  settle(); $('.gch [aria-current]', view)?.scrollIntoView({ block: 'nearest', inline: 'center' });
  // the longer cards come after the page is already there
  if (w && !deep) api('/api/guide').then((d) => { deep = d; if (location.hash === `#/guide/${ch}`) guide(view, id, win, settle); }).catch(() => {});
}
