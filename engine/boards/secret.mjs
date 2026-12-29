// The hidden class path: Beginner, Journeyman, Maestro, Voidwalker. Quests, items and maps come from the game's own data.
// Where to drop what, and the skill levels, are not in it: two guides agree on them.
import { held } from './acct.mjs';

const PATH = ['Beginner', 'Journeyman', 'Maestro', 'Voidwalker'], rank = (c) => { const k = PATH.indexOf(c.cls); return k < 0 && c.cls === 'Infinilyte' ? 3 : k; };
const SKILL = [['Mining', 1], ['Smithing', 2], ['Choppin', 3], ['Fishing', 4], ['Alchemy', 5], ['Catching', 6]];
const did = (x, c, key) => x.num(x.s[`QuestComplete_${c.i}`]?.[key], -1) === 1;

// each step: the class it leads to, the quest that proves it, what it asks for
const STEPS = [
  { to: 1, title: 'Learn to make Peanuts', items: ['Peanut'], text: 'Do the daily quest of Picnic Stowaway in Froggy Fields for the recipe. The whole path to Journeyman takes 1,651 Peanuts and 250 Gold Bars.', done: (x, c) => held(x, 'Peanut') > 0 || did(x, c, 'Bushlyte1') },
  { to: 1, title: 'Wake Bushlyte', map: 24, items: ['Peanut'], text: 'In Vegetable Patch, drop one Peanut on the bush at the bottom right.', done: (x, c) => x.num(x.s[`QuestComplete_${c.i}`]?.Bushlyte1, -1) >= 0 },
  { to: 1, title: 'Feed Bushlyte 650 Peanuts', quest: 'Bushlyte3', needs: [['Peanut', 650]], items: ['Peanut'], text: 'Three quests: 50, 200 and 400. The last one gives you the Stone Peanut.' },
  { to: 1, title: 'Wake Rocklyte', map: 2, items: ['PeanutS'], text: 'In Froggy Fields, drop the Stone Peanut on the rock at the bottom right.', done: (x, c) => x.num(x.s[`QuestComplete_${c.i}`]?.Rocklyte1, -1) >= 0 },
  { to: 1, title: 'Bring Rocklyte 500 Peanuts', quest: 'Rocklyte1', needs: [['Peanut', 500]], items: ['Peanut'], text: 'He gives you the recipe for Golden Peanuts.' },
  { to: 1, title: 'Make 5 Golden Peanuts', quest: 'Rocklyte2', needs: [['PeanutG', 5]], items: ['PeanutG'], text: '100 Peanuts and 50 Gold Bars each. Hand them in, then talk to Rocklyte once more to become a Journeyman.' },
  { to: 2, title: 'Get a Bag o Nuts', items: ['Quest27'], text: 'It is the reward of Dress to Impress, a quest of Goldric in Shifty Sandbox. Cowbo Jones has to send you there first, up to his quest Commence Criminal Crimes.', done: (x, c) => x.num(x.s[`QuestComplete_${c.i}`]?.Cactolyte1, -1) >= 0 },
  { to: 2, title: 'Wake Cactolyte', map: 65, text: 'In Djonnuttown, drop the Bag o Nuts on the cactus at the bottom left.', done: (x, c) => x.num(x.s[`QuestComplete_${c.i}`]?.Cactolyte1, -1) >= 0 },
  { to: 2, title: 'Super Skillage', quest: 'Cactolyte1', skills: { Mining: 32, Smithing: 35, Choppin: 33 }, text: 'Three skill levels on this character.' },
  { to: 2, title: 'Top Skillage', quest: 'Cactolyte2', skills: { Fishing: 23, Alchemy: 25, Catching: 25 }, text: 'Three more. Black Pearls from the Killroy shop help most near level 30.' },
  { to: 2, title: 'Beat Biggie Hours with 1 HP', quest: 'Cactolyte3', map: 52, items: ['Quest35'], text: 'Pete the Peanut in your bag sets your HP to 1. Call the boss by dropping Googley Eyes on the broken hourglass at the top of The Mimic Hole. With 594 Defence it cannot hurt you. Never drop Pete.' },
  { to: 3, title: 'Reach class level 150', level: 150, text: 'Nebulyte only talks to a Maestro of this level. He stands on the right side of Outer World Town, World 4.' },
  { to: 3, title: 'Species Slayer', quest: 'Nebulyte1', text: '1M Death Note kills on every monster of Worlds 1, 2 and 3. All characters count.' },
  { to: 3, title: 'Chizoar on Chaotic', quest: 'Nebulyte2', text: 'Beat Chizoar on Chaotic difficulty with the Maestro.' },
  { to: 3, title: '12M Green Mushrooms', quest: 'Nebulyte3', map: 1, text: 'The Maestro has to kill them alone. Leave it there AFK and use Time Candy. Then talk to Nebulyte once more to become a Voidwalker.' },
];
export function secretPath(x) {
  const l = x.chars.filter((c) => rank(c) >= 0).sort((a, b) => rank(b) - rank(a) || b.lv(0) - a.lv(0)), c = l.find((v) => rank(v) < 3) || l[0] || null;
  if (!c) return { c: null, at: -1, steps: STEPS.map((s) => ({ ...s, state: 'open' })) };
  const at = rank(c); let next = false;
  const steps = STEPS.map((s) => {
    const lack = Object.entries(s.skills || {}).map(([n, v]) => ({ n, v, have: c.lv(SKILL.find((k) => k[0] === n)[1]) })), short = lack.filter((v) => v.have < v.v), items = (s.needs || []).map(([raw, qty]) => ({ raw, qty, have: held(x, raw) }));
    const done = s.to <= at || (s.quest ? did(x, c, s.quest) : s.level ? c.lv(0) >= s.level && at === s.to - 1 : s.done(x, c));
    const able = (s.skills && !short.length) || (items.length > 0 && items.every((v) => v.have >= v.qty));
    const state = done ? 'done' : next ? 'open' : able ? 'ready' : 'next'; if (!done) next = true;
    return { ...s, state, note: done ? '' : [...short.map((v) => `${v.n} ${v.have} of ${v.v}`), ...items.filter((v) => v.have < v.qty).map((v) => `${x.fmt(v.have)} of ${x.fmt(v.qty)} ${x.item(v.raw)}`), ...(s.level ? [`Level ${c.lv(0)} of ${s.level}`] : [])].join(', ') };
  });
  return { c, at, steps, all: at === 3 };
}

export default [{
  id: 'secret-class', name: 'Secret classes', world: 9, also: [1], icon: 'ClassIcons4', tagline: 'Journeyman, Maestro and Voidwalker', books: [],
  how: [
    { title: 'Stay a Beginner', text: 'Do not pick Warrior, Archer or Mage on this character. Picking a class takes the character off the path.', icon: 'ClassIcons1' },
    { title: 'Use a later character', text: 'It is slow at first and lives from what the others gather. A fifth or sixth character has the Peanuts, gear and stamps it needs.', icon: 'Peanut' },
    { title: 'Keep one Maestro in mind', text: 'Many talents of a Maestro help the others while its skills are the highest on the account. That is why it wants every skill, not one.', icon: 'ClassIcons3' },
    { title: 'Why Voidwalker', text: 'Its talents lift the whole account, and its Speedrun counts towards an Equinox dream.', icon: 'ClassIcons4' },
  ],
  summary(x) {
    const p = secretPath(x);
    if (!p.c) return { headline: 'Nobody is on this path', sub: 'It starts with a character that stays a Beginner' };
    const n = p.steps.filter((s) => s.state === 'done').length;
    return p.all ? { headline: 'Voidwalker', sub: p.c.name, cur: 1, goal: 1 } : { headline: `${p.c.name}: ${p.c.cls}`, sub: p.steps.find((s) => s.state !== 'done')?.title || '', cur: n, goal: p.steps.length };
  },
  build(x) {
    const p = secretPath(x), want = p.c && !p.all, one = (s) => ({ title: s.title, text: `${s.text}${s.note ? ` Now: ${s.note}.` : ''}`, state: s.state, items: s.items || [] });
    const part = (to) => ({ type: 'steps', title: `${PATH[to - 1]} to ${PATH[to]}`, items: p.steps.filter((s) => s.to === to).map(one) });
    const nx = want ? p.steps.filter((s) => s.state !== 'done') : [];
    const skills = want && p.at < 2 ? [{ type: 'bars', title: `Skills of ${p.c.name} for Maestro`, items: STEPS.filter((s) => s.skills).flatMap((s) => Object.entries(s.skills)).map(([n, v]) => { const have = p.c.lv(SKILL.find((k) => k[0] === n)[1]); return { label: n, cur: have, goal: v, icon: `ClassIcons${SKILL.find((k) => k[0] === n)[1] + 41}`, state: have >= v ? 'done' : 'next' }; }) }] : [];
    return { blocks: [
      ...(want ? [] : [{ type: 'tips', items: [p.all ? { title: `${p.c.name} is a Voidwalker`, text: 'The path is finished on this account.' } : { title: 'Nobody is on this path', text: 'Your characters all took a class. If you still have a free character slot, keep the next one a Beginner.' }] }]),
      ...(nx.length ? [part(nx[0].to)] : []), ...skills,
      ...[1, 2, 3].filter((k) => k !== nx[0]?.to).map(part),
      { type: 'places', title: 'Where', items: [[24, 'npc:Bushlyte', 'Bush at the bottom right'], [2, 'npc:Rocklyte', 'Rock at the bottom right'], [65, 'npc:Cactolyte', 'Cactus at the bottom left'], [150, 'npc:Nebulyte', 'Right side of the town']].filter(([, id]) => x.w.node(id)).map(([map, id, note]) => ({ map, id, note, state: 'open' })) },
    ] };
  },
  sources: ['https://www.digitaltq.com/wiki/idleon/unlock-voidwalker-guide', 'https://gameslikefinder.com/article/idleon-maestro-build-guide/', 'https://idleon.wiki/wiki/Secrets'],
}];
