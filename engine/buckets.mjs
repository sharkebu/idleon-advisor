// What makes your damage, sorted by how it counts. The game multiplies about twenty bonuses with each other, and everything
// else is added up first in a few shared pots. A bonus with its own multiplier is worth far more than its number looks, and
// one that still stands at x1 is what people mean by a missing bucket.
// Which bonus belongs where, and the save fields, were checked against damage.ts of IdleonToolbox (GPL-3.0,
// https://github.com/Morta1/IdleonToolbox) and against the numbers of the installed game.
import { cloud, eqCap } from './boards/w3.mjs';
import { bit, bitsOpen } from './boards/w5.mjs';
import { supVal, tealOn } from './boards/w6.mjs';

const r2 = (v) => Math.round(v * 100) / 100;
const cardLevel = (n, per) => { let l = n > 0 ? 1 : 0; for (let i = 0; i < 4; i++) if (n > per * (i + 1 + Math.floor(i / 3)) ** 2) l = i + 2; return l; };

// late: the game leaves it alone. The others are squeezed together once they add up to a lot.
function multipliers(x) {
  const { s, num, list, sum } = x, o = (i) => num(x.o[i]), res = (i) => list(s.Research?.[i]), sq = (i) => num(res(0)[i]), l = [];
  const add = (id, name, world, page, icon, now, v) => l.push({ id, name, world, page, icon, now, top: null, late: false, to: null, open: true, ...v });

  const sc = num(s.Dream?.[6]), cap = Math.max(sc, eqCap(x, 4)), ups = [0, 2, 5, 7].filter((i) => cloud(x, i) === -1).length;
  const more = [[12, 5], [18, 10], [34, 10], [39, 10]].find(([i]) => cloud(x, i) !== -1);
  add('scims', 'Matching Scims', 3, 'equinox', 'ClassIcons55', 1 + sc / 10, {
    top: sc < cap ? 1 + cap / 10 : null, to: sc < cap ? 1.1 + sc / 10 : null, open: num(s.Dream?.[2]) > 0, full: sc >= cap && !more,
    how: !(sc > 0) && ups < 4 ? `An Equinox upgrade, the fifth one. ${4 - ups} more dream${ups === 3 ? '' : 's'} with the reward Unlock next Equinox upgrade open${ups === 3 ? 's' : ''} it.`
      : sc < cap ? `Put the next full Equinox bars here. Every level adds another +10%, and you can take ${cap - sc} more.` : more ? `You are at level ${sc}. Dream ${more[0] + 1} raises the cap by ${more[1]}.` : `At level ${sc}, as far as dreams take it.` });

  const mobs = new Set((x.C.deathNote || []).map((m) => m.raw)), kr = Object.entries(s.KRbest || {}).reduce((t, [k, v]) => t + (mobs.has(k) ? Math.max(0, num(v)) : 0), 0), kp = Math.floor(kr ** 0.4);
  const need = Math.ceil(Math.max(1, kp + 1) ** 2.5 - kr);
  add('killroy', 'Killroy best scores', 2, 'killroy', 'WorshipSkull5', Math.min(3, 1 + kp / 100), { late: true, top: 3, to: kp < 200 ? 1.01 + kp / 100 : null, full: kp >= 200,
    how: kp >= 200 ? 'As high as it goes.' : `Your best kills on every Killroy monster count together. ${x.fmt(Math.max(1, need))} more kill${need > 1 ? 's' : ''} above your old bests give the next 1%.` });

  const wb = Math.min(150, num(s.WeeklyBoss?.g));
  add('weekly', 'Weekly Battle buff', 2, 'weekly-battle', 'Quest69', 1 + wb / 100, { top: 2.5, to: null, open: !!s.WeeklyBoss, full: wb >= 150, how: 'A buff from the Weekly Battle that lasts for the week. Repeat the daily fight and pick the action that gives damage to all characters.' });

  const E = (x.C.deathNote || []).filter((m) => m.world < 6).map((m) => { const at = x.C.mapEnemies?.[m.raw]; const need0 = num(list(x.C.mapPortals?.[at])[0]); return { n: m.name, k: x.chars.reduce((t, c) => { const v = list(s[`KLA_${c.i}`]?.[at]); return t + (v.length ? Math.max(0, need0 - num(v[0])) : 0); }, 0) }; });
  const ecl = E.filter((m) => m.k > 1e9).length, near = E.filter((m) => m.k <= 1e9).sort((a, b) => b.k - a.k)[0], rift = num(s.Rift?.[0]);
  add('eclipse', 'Eclipse skulls', 4, 'deathnote', 'CardsG12', rift >= 20 ? 1 + ecl * 0.05 : 1, { open: rift > 0, to: near ? 1.05 + (rift >= 20 ? ecl * 0.05 : 0) : null, top: E.length ? 1 + E.length * 0.05 : null, full: !near,
    how: rift < 20 ? `Rift level 21 opens it, and you have cleared ${rift}. Then every monster with a billion kills adds 5%.` : near ? `Every monster of Worlds 1 to 6 with a billion kills adds 5%. Closest is ${near.n} with ${x.fmt(near.k)}.` : 'Every monster is done.' });

  const cove = num(x.o[649]), fnt = num(s.Holes?.[31]?.[1]?.[16]), fm = num(s.Holes?.[32]?.[1]?.[16]), expl = num(s.Holes?.[1]?.[0]); // the Explorer opens the caverns one by one
  add('cove', 'DeEmGe in The Cove', 5, 'cavern-sentinel', 'ClassIcons57', 1 + cove / 100, { open: expl >= 18, to: 1.01 + cove / 100, how: expl >= 18 ? 'An upgrade in Crystal Glunko Cove. 1% a level.' : `Crystal Glunko Cove opens at Explorer 18, yours is ${expl}.` });
  const fv = (n) => 1 + Math.round(n * (fm ? 1.5 + 0.5 * fm : 1)) / 100;
  add('fountain', "Swingy O' Sword", 5, 'cavern-sentinel', 'ClassIcons57', fv(fnt), { late: true, open: expl >= 16, to: fv(fnt + 1), how: expl >= 16 ? 'An upgrade of the second water in the Fountain cavern. 1% a level.' : `The Fountain cavern opens at Explorer 16, yours is ${expl}.` });

  const charm = num(s.Ninja?.[107]?.[0]) === 1;
  add('charm', 'Sparkle Log', 6, 'sneaking', 'NjD6', charm ? 1.2 : 1, { top: 1.2, to: 1.2, full: charm, how: charm ? 'In your collection.' : 'A pristine charm. Your ninjas can find it while Sneaking. Add it to the collection once and it is yours for good.' });
  const nm = num(x.o[232]) >= 4;
  add('ninja', 'Sneaking Mastery 4', 6, 'sneaking', 'NjD1', nm ? 1.1 : 1, { late: true, top: 1.1, to: 1.1, full: nm, how: nm ? 'Reached.' : `Reaching the fourth Sneaking Mastery gives it. You are at ${Math.max(0, num(x.o[232]))}.` });
  const wins = list(s.Summon?.[1]).length;
  add('wins', 'Summoning wins', 6, 'summoning', 'ClassIcons59', 1, { now: null, none: !wins, how: 'Many opponents pay damage, and all of them together are one of the biggest multipliers there is. Whatever makes winner bonuses stronger raises this too.' });
  const su = supVal(x, 79) / 100;
  add('tide', 'Whims of the Tide', 7, 'summoning-upgrades', 'ClassIcons59', 1 + su, { open: tealOn(x), to: 1 + su + (su > 0 ? su / Math.max(1, num(s.Summon?.[0]?.[79])) : 0.02), full: num(s.Summon?.[0]?.[79]) >= 250, how: 'A teal Summoning upgrade, 2% a level and up to level 250.' });

  const opp = num(res(7)[4]), wp = Math.max(0, ...x.chars.map((c) => num(s[`EMm0_${c.i}`]?.[1]?.Weapon_Power)));
  add('mine', 'First Minehead win', 7, 'minehead', 'MineH3', opp > 0 ? 1.1 : 1, { top: 1.1, to: 1.1, full: opp > 0, how: opp > 0 ? 'Won.' : 'Beat the first opponent in Depth Charge.' });
  add('minewp', 'Fifth Minehead win', 7, 'minehead', 'MineH3', 1, { now: opp > 4 ? null : 1, none: opp <= 4, full: opp > 4, how: opp > 4 ? 'Won. It gives 1% for every Weapon Power of the weapon itself, so a better weapon counts twice.' : `Beat ${5 - opp} more opponent${opp === 4 ? '' : 's'}. It gives 1% for every Weapon Power of the weapon you hold, often more than double damage.` });
  const rs = num(s.RoyalG?.[0]?.[0]);
  add('royal', 'Royal Statue of damage', 7, 'royal-statues', 'ClassIcons15', rs > 0 ? 3 + 0.15 * (rs - 1) : 1, { to: rs > 0 ? 3 + 0.15 * rs : 3, how: rs > 0 ? 'Each level adds 15%. It takes Parchments of Enchantment and luck.' : 'Opening the very first one with Leafy Marble already gives triple damage. Marble comes from a Royal Guardian.' });
  const jl = num(res(7)[9]); // obstructions beaten in the Jelly Operator
  add('jelly', 'Jelly obstruction 38', 7, 'jelly', 'w7B5', jl > 37 ? 1.1 : 1, { top: 1.1, to: 1.1, full: jl > 37, how: jl > 37 ? 'Beaten.' : `Beat obstruction 38 in the Jelly Operator. You have beaten ${jl}.` });
  const st = sum(res(9)), g47 = sq(47);
  add('stickers', 'Farming stickers', 7, 'farming-land', 'FarmCrop19', 1 + (g47 * st) / 100, { late: true, to: g47 ? 1 + (g47 * (st + 1)) / 100 : null, how: g47 ? `Every sticker adds ${g47}%. You have ${st}.` : 'The Research square Sticker-it To Em turns every farming sticker into damage.' });
  let su50 = 0; for (const v of list(s.Sushi?.[5])) { if (num(v, -1) < 0) break; su50++; }
  add('sushi', '50 kinds of sushi', 7, 'sushi', 'Sushi1', su50 >= 50 ? 1.1 : 1, { late: true, top: 1.1, to: 1.1, full: su50 >= 50, how: su50 >= 50 ? 'Made.' : `Fifty different ones in a row at the Sushi Station. You have ${su50}.` });
  const v75 = num(s.CauldronInfo?.[4]?.[75]);
  add('vial', 'Chapter Chug vial', 7, 'vials', 'Spelunking0', 1 + v75 / 100, { least: v75 > 0, to: v75 < 13 ? 1.01 + v75 / 100 : null, full: v75 >= 13, how: 'The vial made from Chapter One pages. At least 1% a level, times everything that boosts vials.' });
  const pal = num(s.Spelunk?.[9]?.[34]), pv = (n) => 1 + (n / (n + 25)) * 0.5;
  add('palette', 'Maroon Four', 7, 'palette', 'ClassIcons56', pv(pal), { least: pal > 0, to: pv(pal + 1), how: 'A colour of the Gaming palette. The first levels give the most.' });
  const dg = bit(x, 64);
  add('gamer', 'Destructive Gamer', 7, 'gaming', 'ClassIcons56', dg ? 1.1 : 1, { late: true, top: 1.1, to: 1.1, full: dg, open: bitsOpen(x, 64), how: dg ? 'Bought.' : 'A superbit on the third page of Gaming.' });
  const ecs = list(s.CauldronP2W?.[4]).filter((v, i) => i % 2 && num(v) >= 4).length, g127 = sq(127) > 0;
  add('sigils', 'Eclectic sigils', 7, 'research-grid', 'ClassIcons58', g127 ? 1 + ecs / 100 : 1, { late: true, to: g127 ? 1.01 + ecs / 100 : ecs ? 1 + ecs / 100 : null, how: g127 ? 'Every sigil at the Eclectic stage adds 1%.' : `The Research square Eclectoplasmaticism gives 1% for each Eclectic sigil. You have ${ecs}.` });

  // cards count only while they are worn, the best holder shows what the team could have
  const worn = (raw) => x.chars.filter((c) => list(s[`CardEquip_${c.i}`]).includes(raw)).length, card = (id, raw, name, w, per, each, icon) => {
    const n = num(s.Cards0?.[raw]), v = cardLevel(n, per) * each, k = worn(raw);
    add(id, name, w, 'cards', icon, k ? 1 + v / 100 : 1, { late: true, least: k > 0, to: k === x.chars.length ? null : 1 + Math.max(v, each) / 100, own: n > 0, how: !n ? `${each}% for every card level, for whoever wears it. You have none yet.` : k ? `Worn by ${k} of ${x.chars.length}. Give it to everyone who fights.` : `You own it and nobody wears it. ${v}% or more for whoever puts it on.` });
  };
  card('emperor', 'Boss6B', 'Chaotic Emperor card', 6, 9, 8, 'CardsZ22');
  card('doodle', 'w7a2', 'Doodlefish card', 7, 7000, 3, 'CardsJ2');
  const kebab = x.chars.filter((c) => list(s[`EquipOrder_${c.i}`]?.[2]).includes('FoodG2')).length, bean = num(s.Ninja?.[104]?.[1]) > 0;
  add('kebab', 'Golden Kebabs', 1, 'beanstalk', 'FoodG2', 1, { now: kebab || bean ? null : 1, none: !kebab && !bean, own: x.own('FoodG2').total > 0, how: kebab || bean ? `${bean ? 'On your beanstalk' : `Worn by ${kebab} of ${x.chars.length}`}. A bigger stack gives more, and it is never used up.` : 'A golden food that is never used up. Put it in a food slot of everyone who fights.' });

  const vote = num(list(s.servervars?.voteCategories)[0], -1), merit = num(x.o[453], -1), voted = num(x.o[472]) === 1;
  add('ballot', 'Bonus Ballot', 2, 'weekly-votes', 'ClassIcons1', vote === 1 ? 1.25 : 1, { late: true, least: vote === 1, luck: true, how: vote === 1 ? 'This week the ballot is damage. Push maps and bosses before it changes.' : vote > 0 ? 'Another bonus won this week.' : 'Some weeks the vote gives damage to everyone. Tell the Weekly votes page what won this week.' });
  if (merit === 5) add('merit', 'Meritocracy', 7, 'weekly-votes', 'ClassIcons1', voted ? 3 : 1.5, { late: true, least: true, luck: true, how: voted ? 'Damage won this week, and you voted, so you get all of it.' : 'Damage won this week. Vote and you get all of it instead of a quarter.' });
  return l;
}

// The shared pots: these are added to others before they multiply, so one alone moves little. Only what is missing is told.
const ACH = [[58, 2], [59, 3], [60, 5], [62, 5], [119, 2], [120, 3], [121, 5], [189, 4], [185, 2], [186, 3], [187, 5], [240, 1], [280, 1], [297, 3], [303, 2], [364, 2], [354, 4], [375, 3], [371, 1], [384, 1]];
const MEAL = [[0, 'Turkey of Thank', 2], [17, 'Octoplop', 2], [42, 'Onion', 3], [48, 'Massive Fig', 3], [65, 'Plumpcakes', 6]];
function pots(x, far) {
  const { s, num, list } = x, l = [], add = (name, plus, how, page, w) => { if (w <= far) l.push({ name, plus, how, page, w }); };
  const wave = num(x.o[89]);
  if (wave < 8) add('Mob arena wave 8', '+20%', `Your best wave is ${wave}.`, 'breeding-arena', 4);
  if (wave < 200) add('Mob arena wave 200', '+40%', `Your best wave is ${wave}.`, 'breeding-arena', 4);
  for (const [i, text] of [[25, 'It grows with the main stat of the character.'], [2, ''], [8, ''], [27, 'It grows with the gold bars in Sailing.'], [29, '']]) if (!(num(s.Sailing?.[3]?.[i]) > 0)) add(x.C.artifacts?.[i]?.name || 'Artifact', 'grows', `A Sailing artifact you have not found yet. ${text}`.trim(), 'sailing', 5);
  if (far >= 4) { const low = MEAL.map(([i, n, v]) => [n, num(s.Meals?.[0]?.[i]), v]); if (low.some((m) => m[1] < 30)) add('Damage meals', 'grows', `${low.map(([n, v]) => `${n} ${v}`).join(', ')}. Late in the game meals are one of the largest parts of damage.`, 'cooking', 4); }
  const W = (i) => (i < 63 ? 1 : i < 126 ? 2 : i < 209 ? 3 : i < 279 ? 4 : i < 350 ? 5 : 6), un = ACH.filter(([i]) => num(s.AchieveReg?.[i]) !== -1 && W(i) <= far);
  for (const [i, v] of un) { const a = x.C.ach?.[i]; if (a) add(a[0], `+${v}%`, /SECRET/i.test(a[2]) ? 'A secret achievement.' : a[2], 'achievements', W(i)); }
  return l;
}

export function buckets(x, far = 7) {
  const all = multipliers(x), here = all.filter((v) => v.world <= far), none = (v) => v.none ?? (v.now === 1);
  // for the order only: what a step is worth after the game has squeezed it, roughly, for the world the account is in
  const part = far >= 7 ? 0.25 : far >= 6 ? 0.5 : 0.86, worth = (v) => (v.id === 'wins' || v.id === 'minewp' ? 1 : v.id === 'weekly' ? 0.4 : Math.log((v.to || v.now || 1) / (v.now || 1))) * (v.late ? 1 : part) + (v.own && none(v) ? 1 : 0);
  const by = (l) => l.sort((a, b) => worth(b) - worth(a)), shut = (v) => !v.open && none(v), open = here.filter((v) => !v.full && !v.luck && !shut(v));
  const made = here.filter((v) => v.now > 1).reduce((t, v) => t * v.now, 1);
  return { made: r2(made), missing: by(open.filter(none)), grow: by(open.filter((v) => !none(v))), week: here.filter((v) => v.luck), full: here.filter((v) => v.full && !v.luck), later: all.filter((v) => !v.luck && !v.full && (v.world > far || shut(v))), pots: pots(x, far) };
}
