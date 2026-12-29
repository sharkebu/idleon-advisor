// What came to the game and when, for players who were away. Dates from the changelog on idleon.wiki, the words are ours.
// Pure, so tests can read it. A day goes in when the game gets something a returning player would want to know.
// w: the world a player must have reached. page: where the advisor shows it. rank: what to look at first, lowest first;
// things that pay after one visit lead, then what grows by itself, then the big systems. once: that one visit is all it
// takes, so a page that already shows something in it does not lead.
export const SINCE = [
  { day: '2024-02-16', name: 'World 6', w: 6, page: '#/world/6', icon: 'ClassIcons57', rank: 40, text: 'Spirited Valley with three skills: farming, sneaking and summoning.' },
  { day: '2024-02-23', name: 'Seraph star signs', w: 6, page: '#/board/starsigns', icon: 'ClassIcons29', rank: 75, text: 'A third set of star signs, open once you have 58 of the older ones.' },
  { day: '2024-03-16', name: 'The Tome', w: 4, page: '#/tome', icon: 'TalentBook1', rank: 60, text: 'One score for the whole account, in the World 4 town. It ranks you against everybody else.' },
  { day: '2024-05-12', name: 'Two more Colosseums', w: 5, page: '#/board/colosseum', icon: 'TixCol', rank: 80, text: 'World 5 and World 6 have their own Colosseum now.' },
  { day: '2024-06-08', name: 'Orion the owl', w: 1, page: '#/board/owl', icon: 'EquipmentHats78', rank: 24, text: 'Makes feathers all the time, also while you are away. Buy upgrades when you pass by.' },
  { day: '2024-06-20', name: 'Poppy the Kangaroo', w: 2, page: '#/board/poppy', icon: 'Fish1', rank: 28, text: 'Fishes for you like Orion collects feathers. The World 2 town shop sells the map to her.' },
  { day: '2024-07-08', name: 'Land ranks', w: 6, page: '#/board/farming-land', icon: 'FarmCrop19', rank: 62, text: 'Farm plots gain ranks from harvests, and ranks buy upgrades. Needs 61 different crops.' },
  { day: '2024-07-27', name: 'Bonus of the week', w: 2, page: '#/board/weekly-votes', icon: 'Timecandy1', rank: 18, text: 'Everybody votes in the World 2 town, and the winner counts for all players for a week.' },
  { day: '2024-08-08', name: 'Event shop', w: 1, page: '#/board/event-shop', icon: 'EventShopBuy9', rank: 34, text: 'Events pay points for permanent bonuses. Points you do not spend stay for the next event.' },
  { day: '2024-11-07', name: 'The Caverns', w: 5, page: '#/board/caverns', icon: 'HoleGshape0', rank: 20, text: 'A whole new area below World 5. It gives bonuses to everything else, so it is worth starting early.' },
  { day: '2024-11-14', name: 'Endless summoning', w: 6, page: '#/board/summoning', icon: 'ClassIcons59', rank: 64, text: 'Summoning battles go on after the last opponent, and every win pays.' },
  { day: '2025-01-19', name: 'Death Bringer', w: 6, page: '#/board/grimoire', icon: 'ClassIcons14', rank: 21, text: 'The first master class, for a Blood Berserker. Masterius on the fourth map of World 6 gives the quest.' },
  { day: '2025-02-03', name: 'Upgrade Vault', w: 1, page: '#/board/vault', icon: 'Quest52', rank: 10, text: 'Permanent upgrades for plain coins, in your Codex. It has grown twice since.' },
  { day: '2025-03-12', name: 'Five more caverns', w: 5, page: '#/board/cavern-jars', icon: 'EquipmentHats44', rank: 50, text: 'Among them the Jar, the Temple and the Evertree, and a villager who studies every cavern.' },
  { day: '2025-03-15', name: 'Gambit and Wisdom', w: 5, page: '#/board/cavern-monuments', icon: 'StampA1', rank: 52, text: 'Two more challenges in the Caverns. Gambit doubles summoning wins and can combine ribbons twice.' },
  { day: '2025-04-22', name: 'Wind Walker', w: 6, page: '#/board/compass', icon: 'ClassIcons29', rank: 22, text: 'The master class of the Beast Master, with an upgrade tree of its own.' },
  { day: '2025-05-29', name: 'The Emperor', w: 6, page: '#/board/emperor', icon: 'CardsZ21', rank: 30, text: 'The World 6 boss. One fight a day, and every win leaves a permanent bonus.' },
  { day: '2025-06-07', name: 'Arcane Cultist', w: 6, page: '#/board/tesseract', icon: 'ClassIcons40', rank: 23, text: 'The master class of the Bubonic Conjuror. The Tesseract has 58 bonuses.' },
  { day: '2025-11-06', name: 'World 7', w: 7, page: '#/world/7', icon: 'ClassIcons60', rank: 32, text: 'Shimmerfin Deep: spelunking, a coral reef, and a gallery that shares trophies with everybody.' },
  { day: '2025-11-15', name: 'Zenith statues', w: 7, page: '#/board/zenith', icon: 'Quest110', rank: 44, text: 'A new top tier for statues that triples what they give. Zenelith on the second map has the quest.' },
  { day: '2025-11-23', name: 'Bubba', w: 3, page: '#/board/bubba', icon: 'Quest112', rank: 26, text: 'A seal who slices meat, next to Orion in your Codex. Nothing resets halfway.' },
  { day: '2025-11-29', name: 'Hat Rack', once: 1, w: 3, page: '#/board/hat-rack', icon: 'EquipmentHats21', rank: 14, text: 'Hand in the premium hats from your storage and keep their bonuses for good.' },
  { day: '2026-02-20', name: 'Research', w: 7, page: '#/board/research', icon: 'ClassIcons61', rank: 36, text: 'The second half of World 7 and a new skill. Research opens parts of many older systems.' },
  { day: '2026-02-20', name: 'Glimbo trades', w: 7, page: '#/board/glimbo', icon: 'CardsJ15', rank: 54, text: 'Swap resources for permanent bonuses on the third map of the Murky Trenches.' },
  { day: '2026-02-20', name: 'Minehead', w: 7, page: '#/board/minehead', icon: 'CardsJ14', rank: 56, text: 'A game of mines against a row of opponents. Each win is a bonus.' },
  { day: '2026-03-06', name: 'Advanced options', w: 1, page: '', icon: 'SmithingHammerChisel', rank: 19, text: 'Sixteen switches in the options of the game, top right. Read them once.' },
  { day: '2026-03-13', name: 'Upgrade Vault, third part', w: 5, page: '#/board/vault', icon: 'Quest52', rank: 10, text: '28 more upgrades for World 5 and World 6.' },
  { day: '2026-03-29', name: 'Sushi Station', w: 7, page: '#/board/sushi', icon: 'CardsJ16', rank: 46, text: 'Combine sushi into higher tiers. Every new tier gives a bonus elsewhere.' },
  { day: '2026-04-05', name: 'The Button', w: 7, page: '#/board/the-button', icon: 'CardsJ19', rank: 70, text: 'At the very end of World 7. Strong multipliers for strong accounts.' },
  { day: '2026-04-10', name: 'Equinox nightmares', w: 7, page: '#/board/equinox', icon: 'ClassIcons55', rank: 58, text: '41 new dream challenges. Research square G8 opens them.' },
  { day: '2026-04-24', name: 'Fountain and Trench', w: 5, page: '#/board/cavern-sentinel', icon: 'CardsH17', rank: 48, text: 'Two more caverns. A third one, the Cove, followed in June.' },
  { day: '2026-05-29', name: 'An eleventh character', w: 1, page: '', icon: 'ClassIcons1', rank: 25, text: 'The game has an eleventh character slot, the first new one since 2022.' },
  { day: '2026-06-01', name: 'Greenstacks stay', once: 1, w: 2, page: '#/board/greenstacks', icon: 'Grasslands1', rank: 12, text: 'Ten million of an item count for good, even after you spend them. Open your storage chest once to register yours.' },
  { day: '2026-06-06', name: 'Cooking mastery', w: 4, page: '#/board/kitchens', icon: 'Ladle', rank: 66, text: 'More to gain from cooking, and five higher ribbons. The Rift opens it at 61.' },
  { day: '2026-06-15', name: 'The Glunko Cove', w: 5, page: '#/board/cavern-sentinel', icon: 'CardsH17', rank: 48, text: 'Cavern 18, and green water in the Fountain.' },
  { day: '2026-08-26', name: 'Royal Guardian', w: 7, page: '#/board/royal-outposts', icon: 'ClassIcons16', rank: 38, text: 'A new master class that builds outposts in every world.' },
  { day: '2026-09-05', name: 'World 7 tasks', w: 7, page: '#/board/tasks', icon: 'TalentBook1', rank: 42, text: 'Four tasks and a merit shop with five upgrades.' },
  { day: '2026-09-19', name: 'Jelly Operator', w: 7, page: '#/board/jelly', icon: 'CardsJ17', rank: 47, text: 'A research game about teams of cells. Research square H3 opens it.' },
  { day: '2026-10-16', name: 'Luminous Menagerie', w: 7, page: '#/board/menagerie', icon: 'w7B8', rank: 45, text: 'A list of missions, each with something to unlock.' },
  { day: '2026-11-01', name: 'Cape Vine', once: 1, w: 4, page: '#/board/cape-vine', icon: 'EquipmentCape3', rank: 16, text: 'Hang up your capes in World 4 and every character gets their bonuses. Capes no longer count when worn.' },
  { day: '2026-12-13', name: 'Ore Munchers and Resource Fund', w: 1, page: '#/board/munchers', icon: 'Ore3', rank: 27, text: 'Seven new mining maps in World 1, and a place that turns spare resources into skill upgrades.' },
  { day: '2026-12-13', name: 'Daily gifts', w: 1, page: '', icon: 'DeliveryBox', rank: 13, text: 'One gift box a day, only for claiming it.' },
];
export const FIRST = '2024-01'; // the oldest month to pick; it stands for everything before it too

const H = 36e5, D = 24 * H;
// When the player stopped, read from the save, or null when it does not look like a long break. The game keeps for each
// character when it was last collected. Someone who is just back has opened one or two; the rest still show the day they left.
export function leftAt({ time, away = [], now }, least = 45) {
  if (!Number.isFinite(time)) return null;
  if (now - time >= least * D) return time;
  const old = away.filter((h) => Number.isFinite(h) && h * H >= least * D && h * H < 12 * 365 * D);
  return old.length && old.length * 2 >= away.length ? time - Math.min(...old) * H : null;
}
export const monthOf = (t) => new Date(t).toISOString().slice(0, 7);
export function months(now) {
  const out = [], end = monthOf(now);
  for (let y = +FIRST.slice(0, 4), m = +FIRST.slice(5); ; m === 12 ? (y++, m = 1) : m++) { const k = `${y}-${String(m).padStart(2, '0')}`; if (k > end) break; out.push(k); }
  return out.reverse();
}

// from: a month or a day. boards: the pages with the player's own standing, where there is a save.
// One page stands in the list once, with the oldest entry the player has not seen.
export function missed(from, far, boards = []) {
  const got = new Set(), l = SINCE.filter((v) => v.day >= from && (!v.page || (!got.has(v.page) && got.add(v.page)))).map((v) => {
    const b = v.page.startsWith('#/board/') && boards.find((k) => k.id === v.page.slice(8)), full = !!b && (b.done || (b.goal != null && b.cur >= b.goal) || (!!v.once && /^[1-9]/.test(b.headline || '')));
    return { ...v, own: b && !b.locked ? b.headline || '' : '', full };
  });
  const open = l.filter((v) => v.w <= far).sort((a, b) => a.full - b.full || a.rank - b.rank), later = l.filter((v) => v.w > far).sort((a, b) => a.w - b.w || a.rank - b.rank);
  return { first: open.filter((v) => !v.full).slice(0, 3), rest: open.filter((v, i) => v.full || i > 2), later, all: l.length };
}
