// Who a job belongs to. Home puts that character on stage, so a job of the Wind Walker never stands next to somebody else.
const LINES = [ // each class with the classes it grows into
  ['Journeyman', 'Maestro', 'Voidwalker', 'Infinilyte'], ['Barbarian', 'Blood Berserker', 'Death Bringer'], ['Squire', 'Divine Knight', 'Royal Guardian'],
  ['Bowman', 'Siege Breaker'], ['Hunter', 'Beast Master', 'Wind Walker'], ['Wizard', 'Elemental Sorcerer'], ['Shaman', 'Bubonic Conjuror', 'Arcane Cultist'],
];
const OWNER = { grimoire: 'Death Bringer', tesseract: 'Arcane Cultist', compass: 'Wind Walker', 'compass-hunt': 'Wind Walker', medallions: 'Wind Walker', 'royal-outposts': 'Royal Guardian', 'royal-armory': 'Royal Guardian', 'royal-statues': 'Royal Guardian' };
const FORM = [[/Tempest Form/, 'Wind Walker'], [/Wraith/, 'Death Bringer'], [/Arcanist Form/, 'Arcane Cultist']];
const grown = (cls) => { const l = LINES.find((v) => v.includes(cls)); return l ? l.slice(l.indexOf(cls)) : [cls]; };
const NAMES = LINES.flat().filter((n) => !['Wizard', 'Hunter', 'Squire', 'Shaman'].includes(n)); // those four are words of other things too

// the class a job needs, or null when the account does it
export function classOf(v) {
  const text = `${v.title || ''}. ${v.act || (v.goal ? v.why : '') || ''}`;
  return NAMES.find((n) => new RegExp(`\\b${n}\\b`).test(text)) || FORM.find(([re]) => re.test(text))?.[1] || OWNER[v.board] || OWNER[String(v.id || '').split(':')[0]] || null;
}

const SAMPLE = { fish: 'Fishing', oak: 'Chopping', copper: 'Mining', fly: 'Catching' };

// { who, how }: how is 'own' (this one has to do it), 'class' (nobody of that class yet), 'best' (highest skill), 'strong', 'team' or 'any'
export function actor(v, chars, team = []) {
  if (v.who != null && chars[v.who]) return { who: v.who, how: 'own' };
  const best = (l) => l.sort((a, b) => (b.c.level || 0) - (a.c.level || 0) || a.i - b.i)[0]?.i ?? null, all = chars.map((c, i) => ({ c, i }));
  const cls = classOf(v);
  if (cls) {
    const l = all.filter(({ c }) => grown(cls).includes(c.cls)), plan = team.find((r) => l.some((k) => k.i === r.i) && r.board && OWNER[r.board] === cls);
    return l.length ? { who: plan ? plan.i : best(l), how: 'own', cls } : { who: null, how: 'class', cls };
  }
  if (/strongest (?!troph|material|bonus)|strong fighter|highest-damage/.test(`${v.act || ''} ${v.kind === 'boss' ? v.why : ''}`)) return { who: best(all), how: 'strong' };
  const skill = SAMPLE[/^sampling:sample-(\w+)$/.exec(v.id || '')?.[1]], lv = (c) => c.skills?.find((k) => k.n === skill)?.lv || 0;
  if (skill && all.some(({ c }) => lv(c))) return { who: all.sort((a, b) => lv(b.c) - lv(a.c) || a.i - b.i)[0].i, how: 'best', skill };
  return { who: null, how: v.goal ? 'team' : 'any' };
}
