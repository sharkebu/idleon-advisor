// The way forward for accounts that are still opening worlds: a new character, a class, the next door, the next world.
// Same promise as ready.mjs: a rule only speaks when the save proves it.
import { num, list } from './parse.mjs';
import { fmt } from './coach.mjs';
import { node, WORLD } from './world.mjs';
import { questRows } from './boards/acct.mjs';

// The furthest world the account has been in: a quest taken there or a character standing there. Nothing known means no limit.
export function reached(s, chars, rows) {
  const quest = rows.filter((q) => q.w <= 7 && q.st.some((v) => v >= 0)).map((q) => q.w);
  const maps = chars.map((c) => num(s[`CurrentMap_${c.i}`], -1)).filter((m) => m >= 0).map((m) => Math.floor(m / 50) + 1).filter((w) => w <= 7);
  return quest.length || maps.length ? Math.max(1, ...quest, ...maps) : 7;
}
export const farOf = (x) => reached(x.s, x.chars, questRows(x));

// the main road of each world: its first map and the last one before the boss
const ROAD = { 1: [1, 27], 2: [51, 65], 3: [101, 113], 4: [151, 163], 5: [201, 213] };
const GATE = { // who opens the next world, and the boss that holds the gem
  1: { quest: 'Builder_Bird1', who: 'Builder Bird', boss: 'Amarok', raw: 'wolfA', gem: 'Crystal1', gemName: 'Desert Topaz', town: 0, how: 'Dog Bone in Encroaching Forest Villas gives you boss keys for his quest.' },
  2: { quest: 'Constructor_Crow1', who: 'Constructor Crow', boss: 'Efaunt', raw: 'Boss2A', gem: 'Crystal2', gemName: 'Glacier Quartz', town: 50, how: '' },
  3: { quest: 'Carpenter_Cardinal1', who: 'Carpenter Cardinal', boss: 'Chizoar', raw: 'Boss3A', gem: 'Crystal3', gemName: 'Galaxial Amethyst', town: 100, how: '' },
};

// maps from the start of a world to its end, by the shortest line of doors: [{ m, d, to }]
const ROADS = {};
export function road(w) {
  if (!ROAD[w]) return [];
  if (ROADS[w]) return ROADS[w];
  const [from, end] = ROAD[w], back = { [from]: null }, q = [from];
  while (q.length && !(end in back)) {
    const m = q.shift();
    list(WORLD.portalDest?.[m]).forEach((to, d) => { if (!(to in back) && Math.floor(to / 50) + 1 === w) { back[to] = { m, d, to }; q.push(to); } });
  }
  const out = [];
  for (let e = back[end]; e; e = back[e.m]) out.unshift(e);
  return (ROADS[w] = out);
}

// the first door on the road this character has not opened, or null when the road is clear
export function nextDoor(x, i, w) {
  for (const { m, d, to } of road(w)) {
    const req = num(list(x.C.mapPortals?.[m])[d]), row = list(list(x.s[`KLA_${i}`])[m]), left = Math.ceil(row.length ? num(row[d], req) : req);
    if (req > 0 && left > 0) return { m, to, req, left: Math.min(left, req), name: WORLD.mapNames[m], toName: WORLD.mapNames[to] };
  }
  return null;
}

// class levels of the whole account that open character 2, 3, ...
export const SLOT = { 1: 8, 2: 30, 3: 70, 4: 150, 5: 300, 6: 500, 7: 750, 8: 1100, 9: 1500 };
const cls = (x, c) => num(x.s[`CharacterClass_${c.i}`]);

function step(x, r) {
  if (farOf(x) < r.w) return null;
  const c = x.chars.filter((v) => r.from.includes(cls(x, v)) && v.lv(0) >= r.lv && num(x.s[`QuestComplete_${v.i}`]?.[r.quest], -1) !== 1).sort((a, b) => b.lv(0) - a.lv(0))[0];
  return c && { id: r.id, w: r.w, when: 'once', title: r.title, sub: `${c.name}, level ${c.lv(0)}`, why: `Talk to ${r.who} in ${WORLD.mapNames[r.map]}. ${r.why}`, icon: `ClassIcons${cls(x, c)}`, who: c.i, place: { id: `map:${r.map}`, name: WORLD.mapNames[r.map] }, minutes: 10, value: 224 };
}

export const EARLY = [
  (x) => {
    const n = x.chars.length, tot = x.chars.reduce((t, c) => t + Math.max(0, c.lv(0)), 0), req = SLOT[n];
    return req && tot >= req && { id: 'newchar', w: 0, when: 'once', title: n === 1 ? 'Create a second character' : 'Create a new character', why: `Your class levels add up to ${tot}, and character ${n + 1} opens at ${req}. It gathers and fights while you play another one.`, icon: 'ClassIcons1', minutes: n < 5 ? 10 : 20, value: n < 5 ? 225 : 97 };
  },
  (x) => {
    // one Beginner next to three grown classes is kept on purpose: it has a hidden path of its own
    const l = x.chars.filter((c) => cls(x, c) === 1 && c.lv(0) >= 10), other = x.chars.filter((c) => cls(x, c) > 5).length;
    if (!l.length || (l.length === 1 && other >= 3)) return null;
    const c = l.sort((a, b) => b.lv(0) - a.lv(0))[0];
    return { id: 'class', w: 1, when: 'once', title: 'Choose a class', sub: `${c.name}, level ${c.lv(0)}`, why: `Talk to Promotheus in Valley Of The Beans. A Warrior mines, an Archer catches bugs, a Mage chops wood. You will have all three in time.${x.chars.length >= 4 && !x.chars.some((k) => /Journeyman|Maestro|Voidwalker|Infinilyte/.test(k.cls)) ? ' Or keep it a Beginner: a hidden class path starts there, see Secret classes under Account.' : ''}`, icon: 'ClassIcons7', who: c.i, place: { id: 'map:14', name: 'Valley Of The Beans' }, minutes: 5, value: 224 };
  },
  // the second and the third step of a class, at the person who teaches it
  (x) => step(x, { id: 'subclass', w: 2, from: [7, 19, 31], lv: 30, quest: 'Speccius2', who: 'Speccius', map: 53, title: 'Choose a subclass', why: 'Do his errand first, then he lets you pick one of two roads. The Guide shows both for every class.' }),
  (x) => step(x, { id: 'elite', w: 4, from: [8, 9, 20, 21, 32, 33], lv: 85, quest: 'Eliteus2', who: 'Eliteus', map: 154, title: 'Choose an elite class', why: 'His first errand is a fight against the Greenie Genies, after that he promotes you.' }),
  (x) => {
    const w = farOf(x); if (!ROAD[w]) return null;
    // the character that is furthest on the road leads, the rest follow later
    const lead = x.chars.map((c) => ({ c, d: nextDoor(x, c.i, w), here: Math.floor(num(x.s[`CurrentMap_${c.i}`]) / 50) + 1 === w }))
      .map((v) => ({ ...v, at: v.d ? road(w).findIndex((r) => r.m === v.d.m) : 99 })).sort((a, b) => b.at - a.at || b.here - a.here || b.c.lv(0) - a.c.lv(0))[0];
    if (!lead) return null;
    if (lead.d) return { id: 'door', w, when: 'daily', title: `Work toward ${lead.d.toName}`, sub: `${fmt(lead.d.left)} of ${fmt(lead.d.req)} kills left`, why: `${fmt(lead.d.left)} more kills on ${lead.d.name} open the door for ${lead.c.name}. It does not have to happen in one go: leave ${lead.c.name} fighting there. Kills while away count once you claim them. If many hits miss, go back a map and put coins into stamps first.`, icon: node(`monster:${Object.keys(x.C.mapEnemies).find((r) => x.C.mapEnemies[r] === lead.d.m)}`)?.i || 'Quest1', who: lead.c.i, place: { id: `map:${lead.d.m}`, name: lead.d.name }, minutes: 3, value: 222 };
    const g = GATE[w]; if (!g) return null;
    if (questRows(x).some((q) => q.key === g.quest && (q.done || q.passed))) return { id: 'world', w, when: 'once', title: `Walk to World ${w + 1}`, why: `${g.who} has opened the portal in ${WORLD.mapNames[g.town]}. The new world brings new systems for every character.`, icon: 'Trophy1', who: lead.c.i, place: { id: `map:${g.town}`, name: WORLD.mapNames[g.town] }, minutes: 5, value: 223 };
    if (x.own(g.gem).total > 0) return { id: 'gem', w, when: 'once', title: `Bring the gem to ${g.who}`, why: `You hold the ${g.gemName}. ${g.who} stands in ${WORLD.mapNames[g.town]} and opens the portal to World ${w + 1} with it.`, icon: g.gem, who: lead.c.i, place: { id: `map:${g.town}`, name: WORLD.mapNames[g.town] }, minutes: 3, value: 223 };
    return { id: 'gate', w, when: 'daily', title: `Beat ${g.boss}`, sub: `opens World ${w + 1}`, why: `${g.boss} holds the ${g.gemName}. ${g.how}${g.how ? ' ' : ''}Bring food and your best gear. If it goes wrong, get a few levels and stamps and come back.`, icon: node(`monster:${g.raw}`)?.i, who: lead.c.i, entity: `monster:${g.raw}`, minutes: 10, value: 222 };
  },
];
