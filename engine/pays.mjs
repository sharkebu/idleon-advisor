// What a job gets you, in one sentence. The title says what to do, this says why it is worth doing: { "step id": text },
// and one line per system for the steps that all lead to the same thing. Only what the game's own texts say, no numbers
// that depend on the account.
const STEP = {
  'ready:gift': 'Free items every day, and every third day in a row pays double.',
  'ready:code': 'Free gifts for typing one word.', 'ready:xmascode': 'Free event plays, and those pay for permanent upgrades in the event shop.',
  'ready:event': 'Event points buy permanent upgrades in the event shop.',
  'ready:fund': 'Each purchase is a permanent bonus for the whole account.', 'ready:munch': 'Each level is a permanent multiplier for the whole account.',
  'ready:skull': 'It multiplies Drop Rate and Class EXP for good.',
  'ready:vine': 'Every cape on the vine gives its bonus to all your characters.', 'ready:goldvine': 'One more slot on the vine, so one more cape that counts for everyone.',
  'ready:hats': 'A hat on the rack gives its bonus to all your characters.', 'ready:gallery': 'They give their bonus to all your characters, even when nobody wears them.',
  'ready:equinox': 'A permanent bonus, and the bar starts filling again.', 'ready:rank': 'A higher rank makes more salt per cycle, which pays for the Salt Lick and the ranks after it.',
  'ready:meals': 'Each meal gives its bonus to all your characters, and it grows with every level.', 'ready:spice': 'Spices are what you cook new meals with, and each new meal is one more bonus.',
  'ready:villager': 'Villager levels open new caverns, schematics and majiks.', 'ready:missions': 'Shells raise your Menagerie rank, and a higher rank pays more Lumi.',
  'ready:lumi': 'Unlocks and boosts that stay, for Research EXP and other systems.', 'ready:landrank': 'More crop evolution, crop value or Drop Rate from the plots you already have.',
  'ready:exotic': 'Permanent farming bonuses, and some raise Drop Rate or Class EXP.', 'ready:spree': 'The same master class levels for a fifth of the price.',
  'ready:gilded': 'One stamp gets a higher max level for almost no materials.', 'ready:crystalisle': 'Stored days past 14 are lost, so this is loot you would throw away.',
  'ready:bags': 'A bigger bag holds more of each item, so time away stops being wasted.', 'ready:loose': 'Bonuses you already earned start to count.',
  'ready:newchar': 'One more character that gathers, fights and brings EXP while you play another one.',
  'ready:class': 'Your class opens its own talents and special moves.', 'ready:subclass': 'A new set of talents, much stronger than the first one.', 'ready:elite': 'A new set of talents, and most of them help the whole account.',
  'ready:door': 'The next map has better monsters: more EXP, more coins and new drops.', 'ready:gate': 'A whole new world opens, with new systems that raise everything you have.',
  'ready:gem': 'It opens the way to the next world.', 'ready:world': 'New systems, new monsters and new quests are waiting there.',
  'beanstalk-dep': 'That golden food then works on every character for good, without a food slot.', merits: 'Merits are permanent bonuses, and unspent points do nothing.',
  pray: 'A prayer gives kills, drops or efficiency at once, and an empty slot gives nothing.', gear: 'More damage or skilling power from materials you already hold.', statueup: 'A better grade makes every level of that statue count for more.',
  'stamps:buy-levels': 'Stamps help all your characters: damage, efficiency, carry size and more.', 'stamps:raise-max': 'A higher max lets the stamp keep growing, and stamps help all your characters.', 'stamps:w7-quest-stamps': 'New stamps, and each one helps all your characters.',
  'vault:mastery-tom': 'A permanent bonus, and each level is also 2 Tome points.',
  'bubbles:new-bubbles': 'A new bubble is a new bonus that you can level for good.', 'bubbles:brew-luck': 'More luck means you find new bubbles sooner.', 'bubbles:kattlekruk': 'Free bubble levels every day, gone if you do not use them.',
  'vials:max-now': 'The vial gives more, for all your characters.',
  'weekly-battle:daily': 'Trophies buy permanent buffs, and the attempts come back every day.', 'killroy:points': 'Skulls buy small boosts that stay.',
  'sampling:rate-sources': 'Every sample you take later gets bigger, so the printer makes more every hour.',
  'saltlick:refinery': 'Salt pays for the Salt Lick and many other upgrades, and it is made while you are away.',
  'dungeons:credits': 'Flurbos and credits buy bonuses that stay.', 'breeding:arena': 'Certain waves pay a permanent bonus for the whole account.',
  'cooking:thirty': 'Meals at level 30 make all your cooking faster, and every level raises the bonus of the meal.', 'cooking:spices': 'Spices open new meals, and each new meal is one more bonus.',
  'rift:mastery': 'Cooking gets faster, so all your meals grow faster.', 'farming:merit': 'A permanent farming bonus.', 'farming:bean-trade': 'Magic beans buy the upgrades that find new crops faster.',
  'farming:night-spare': 'Night Market upgrades stay and help you find new crops.', 'farming:evo-gmo': 'Crops evolve more often, and every new crop raises your crop bonuses.', 'farming:locks': 'One more plot grows crops all day.',
  'tome:77:talents': 'Your plots rank up faster and their bonuses get stronger.', 'tome:77:empty': 'An empty plot grows nothing and gains no rank.',
  'tome:92:break': 'Broken layers pay opals, and the breaks come back every day.', 'tome:83:wish': 'Your cavern resources come in faster.',
  'zenith:toggle': 'Your statue farming starts to count for clusters, which buy permanent multipliers.', 'zenith:hand-in': 'Clusters buy permanent multipliers at the Zenith Market.', 'zenith:market': 'Each buy is a permanent multiplier for the whole account.',
  'spelunking:page-reads': 'Pages raise your chapters, and each chapter level is a permanent bonus.', 'spelunking:next-boss': 'Each lore boss opens a whole new feature.', 'spelunking:merits': 'Merits are permanent bonuses, and unspent points do nothing.',
  'research:grid-order': 'Each square is a permanent bonus, and Research EXP squares make the rest come sooner.',
  'tome:110:upgrades': 'You hit harder in Depth Charge, and every opponent you beat is a permanent bonus.', 'tome:113:gems': 'Free gems, and gems buy permanent upgrades.', 'tome:113:register': 'One free entry a day, and it counts for your Tome score.',
  'compass:medallion': 'Each medallion makes your Wind Walker stronger and opens more of the Compass.', 'tome:10:royal-worm': 'A trophy with a bonus of its own.', 'tome:10:dice': 'A trophy with a bonus of its own.',
  'menagerie:hidden': 'More mission progress means more shells and a higher rank.',
};
const SYSTEM = {
  stamps: 'Stamps help all your characters: damage, efficiency, carry size and more.', statues: 'Statue levels give damage, skilling power, EXP and more, and they never wear off.', vault: 'Each level is a permanent bonus for the whole account.',
  starsigns: 'A new star sign is a bonus your characters can put on.', owl: 'Feathers give permanent EXP, damage and Drop Rate.', bubbles: 'Bubbles raise damage, efficiency and kills, and they keep growing for good.',
  vials: 'Each vial you unlock is a new bonus for all your characters.', sigils: 'Sigils charge while you are away, and each one ends in a permanent bonus.', armorsets: 'A finished set is a permanent bonus, and nobody has to wear it afterwards.',
  'tome:80': 'Gold balls buy permanent arcade bonuses.', 'tome:25': 'Balls pay gold balls, and those buy permanent arcade bonuses.', 'tome:10': 'Each trophy has a bonus of its own and raises your Tome score.', 'tome:44': 'It raises your Tome score, and that pays a bonus to everyone.', 'tome:36': 'It raises your Tome score, and that pays a bonus to everyone.',
  'weekly-battle': 'Trophies buy permanent buffs.', colosseum: 'Colosseum chests hold cards, statues and other loot.', killroy: 'Skulls buy small boosts that stay.', 'gem-shop': 'A permanent upgrade, bought with gems you already have.',
  sampling: 'The printer makes this resource every hour, even while you are away.', saltlick: 'A permanent bonus for the whole account, paid with salt you already have.', deathnote: 'Each skull raises multikill in that world: more drops, coins and EXP per kill.',
  atoms: 'Permanent bonuses that make stamps, bubbles and cooking cheaper.', prayers: 'A stronger prayer gives more kills, drops or efficiency to whoever wears it.', equinox: 'A finished dream opens the next Equinox upgrade, and those are permanent.',
  breeding: 'Shiny pets give a permanent bonus to the whole account.', 'breeding-arena': 'Certain waves pay a permanent bonus for the whole account.', rift: 'Every few rifts open a new bonus for the whole account.', cooking: 'Each meal gives its bonus to all your characters.',
  divinity: 'Each god brings a new blessing for your account.', sailing: 'Artifacts are permanent and help the whole account.', dungeons: 'Dungeons pay flurbos and credits, and those buy bonuses that stay.', tottoise: 'It finishes a Lab jewel, which is a permanent bonus.',
  'tome:42': 'Building levels help worship, shrines and the book library, and they raise your Tome score.', 'tome:83': 'Cavern resources pay for the upgrades down there and raise your Tome score.', 'tome:92': 'Broken layers pay opals.', 'tome:93': 'Opals make your villagers level faster, and they open more of the caverns.',
  'tome:37': 'Better waves mean more souls, and souls pay for your prayers.', 'tome:111': 'Each crown multiplies your Gaming bits.', farming: 'Every new crop raises your crop bonuses.', 'farming-stickers-og': 'Stickers multiply Class EXP, bits, crop evolution and more.', 'tome:112': 'Stickers multiply Class EXP, bits, crop evolution and more.',
  'tome:77': 'More crop evolution, crop value or Drop Rate from the plots you already have.', beanstalk: 'A golden food you deposit works on every character, without a food slot.',
  grimoire: 'Your Death Bringer gets stronger, and several upgrades help the whole account.', tesseract: 'Your Arcane Cultist gets stronger, and several upgrades help the whole account.', compass: 'Your Wind Walker gets stronger, and several upgrades help the whole account.',
  emperor: 'Every win is a permanent bonus.', 'summoning-stones': 'Wins make your summoning upgrades much stronger and raise your Tome score.', 'ninja-knowledge': 'More jade, stealth and item levels for your ninjas.', 'jade-emporium': 'Each upgrade is permanent and helps the whole account.',
  spelunking: 'More POW and amber, which bring you to the next lore boss and the feature it opens.', research: 'A higher Research level gives grid points and opens Minehead, Sushi and Jelly upgrades.', 'tome:117': 'Each press gives a permanent bonus.', 'tome:110': 'Every opponent you beat is a permanent bonus.',
  'tome:115': 'Each trade lets a Vault upgrade go to a higher level.', 'tome:116': 'Every new sushi is a permanent bonus for the whole account.', 'tome:121': 'Each clear pays a permanent bonus.', menagerie: 'A higher rank pays more Lumi, and Lumi buys Research EXP and unlocks for other systems.',
  zenith: 'Clusters buy permanent multipliers.', 'tome:97': 'A higher reef level opens a permanent bonus.', 'tome:118': 'Royal statues multiply damage, Drop Rate, kills and Class EXP.', 'tome:119': 'Outposts bring in resources while you are away.', 'tome:120': 'Better grades bring in more resources, faster.',
  gallery: 'Trophies and nametags give their bonus to everyone, even when nobody wears them.', 'tome:108': 'Megaflesh is permanent, and each one makes a Bubba bonus stronger.', 'tome:113': 'A free try every day.', 'legend-talents': 'Legend Talents are permanent multipliers for the whole account.',
};
const said = (l) => (l.length > 1 ? `${l.slice(0, -1).join(', ')} and ${l.at(-1)}` : l[0]);
// the sentence for one job of the flow, or '' when nothing is known about it
export function pays(v) {
  if (v.kind === 'quest') { const l = (v.gives || []).slice(0, 3).map((g) => (g.qty > 1 ? `${g.qty.toLocaleString('en-US')} ${g.name === 'Gem' ? 'Gems' : g.name}` : g.name)); return l.length ? `You get ${said(l)}.` : ''; }
  if (v.id === 'boss:gems') return 'Gems buy permanent upgrades, and today\'s limit is gone tomorrow.';
  if (v.kind === 'boss') return 'It can drop cards, obols, statues and trophies, and keys do nothing in the bag.';
  return STEP[v.id] || SYSTEM[v.id.slice(0, v.id.lastIndexOf(':'))] || '';
}
export const KNOWN = { STEP, SYSTEM };
