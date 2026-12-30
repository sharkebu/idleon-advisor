// The numbers behind "What raises it?", cut out of our own game database: node tools/build-raise.mjs
// Run it after tools/build-game.mjs. Growth curves of everything that raises one of the listed stats, and the gear and
// obols that carry one as a special bonus.
import fs from 'node:fs';
const at = (p) => new URL(`../${p}`, import.meta.url), { k } = JSON.parse(fs.readFileSync(at('app/game.json'), 'utf8'));
const TELLS = /eff[a-z]*c[a-z]*y|effncy|power|drop rate|(class|skills?) (exp|xp)|exp gain|xp gain|monster exp|exp and drop|skills exp|afk gain|multi ?kill|money|cash|coins/i;
const f = {};
for (const t of ['bubble', 'stamp', 'talent', 'vial', 'statue', 'card', 'meal', 'arcade', 'guild', 'chip', 'set', 'vault']) for (const [i, v] of Object.entries(k[t])) if (v.f && TELLS.test(v.d)) (f[t] ||= {})[i] = v.f;
const box = Object.entries(k.box).flatMap(([i, v]) => v.parts.filter((p) => TELLS.test(p.d)).map((p) => [+i, v.n, p.d.replace(/\s+/g, ' '), p.f]));
const guild = Object.entries(k.guild).filter(([, v]) => TELLS.test(v.d)).map(([i, v]) => [+i, v.n, v.d, v.max]);
const GEAR = /^%? ?(.*(Effici?e?ncy|Efficincy|Mining Eff|Mining Eff Multi)|Afk Gains Multi|All Afk Gain|(Fight|Skill|Fish|Catch) Afk Gain|Bonus Class Exp|Class Exp Multi|Xp From Monsters|(Bonus )?Drop Rate( Multi)?|(Bonus |Extra )?Money|Multikill( Per Tier)?|Skill Exp)$/;
const gear = {}, seen = new Set();
for (const [raw, v] of Object.entries(k.item)) for (const [stat, n] of v.u || []) {
  if (!GEAR.test(stat) || /cooking|lab /i.test(stat) || !(n > 0) || /Replica/.test(raw) || seen.has(`${v.n}/${stat}`)) continue;
  seen.add(`${v.n}/${stat}`); (gear[stat.replace(/^% /, '')] ||= []).push([raw, n, v.lv || 0, /Obol/.test(v.t) ? 1 : 0]);
}
for (const l of Object.values(gear)) l.sort((a, b) => b[1] - a[1]);
fs.writeFileSync(at('engine/raise.json'), `${JSON.stringify({ f, box, guild, gear })}\n`);
console.log(Object.entries(f).map(([t, l]) => `${t} ${Object.keys(l).length}`).join(', '), '|', Object.entries(gear).map(([t, l]) => `${t} ${l.length}`).join(', '));
