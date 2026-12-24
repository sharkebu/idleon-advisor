// Playbooks for worlds 3 to 5. Each step reads the save it is given; nothing about the player is written here.

import { atomPrice } from '../boards/w3.mjs';

// ---- text
const fit = (items, max) => { let out = '', n = 0; for (const t of items) { if (out && (out + ', ' + t).length > max) break; out += (out ? ', ' : '') + t; n++; } return { out, n }; };
const pack = (items, max = 150) => { const { out, n } = fit(items, max); return n < items.length ? `${out} and ${items.length - n} more` : out; };
const short = (t, n = 60) => { const s = String(t).split(/[.!?,]\s/)[0].replace(/[{%]/g, '').replace(/[.!?,]$/, '').trim(); return s.length > n ? s.slice(0, n - 3).trim() + '...' : s; };

// ---- save lookups
// A system's rung only counts once the system itself is open in the save.
const built = (i) => (x) => x.num(x.s.Tower?.[i]) > 0;
const skilled = (k) => (x) => x.chars.some((c) => c.lv(k) > 0);
const OPEN = {
  sampling: built(0), saltlick: built(3), deathnote: built(2), atoms: built(8), prayers: (x) => x.sum(x.s.TotemInfo?.[0]) > 0, breeding: skilled(11),
  cooking: (x) => x.list(x.s.Meals?.[0]).some((v) => x.num(v) > 0), divinity: skilled(14), sailing: (x) => skilled(13)(x) && Array.isArray(x.s.Sailing),
};
const missing = (x, id) => (OPEN[id] && !OPEN[id](x) ? [] : x.ladder(id)?.missing || []);
const cloud = (x, i) => x.num(x.s.WeeklyBoss?.['d_' + i]); // -1 = done
const pendingDreams = (x) => { const deep = x.num(x.s.Research?.[0]?.[86]) > 0; return x.C.clouds.map((c, i) => i).filter((i) => cloud(x, i) !== -1 && (i < 36 || deep)); };
const openDreams = (x) => pendingDreams(x).slice(0, Math.min(5, x.num(x.s.Dream?.[2])));
const dreamMet = (x, i) => {
  if (cloud(x, i) >= x.num(x.C.clouds[i]?.goal, 1)) return true;
  if (i === 7) return (flurboPlan(x)?.maxed || 0) >= 5;
  if (i === 25) return x.num(kills(x).find((m) => m.raw === 'mushG')?.kills) >= 1e11;
  if (i === 26) return x.maxOf([211, 212, 213, 214, 215].map((k) => x.o[k])) >= 1e9;
  return i === 27 && Array.isArray(x.s.TotemInfo?.[0]) && TOTEMS.slice(0, 6).every((n, k) => x.num(x.s.TotemInfo[0][k]) >= 121);
};
const isOpen = (x, i) => !!x.s.WeeklyBoss && openDreams(x).includes(i) && !dreamMet(x, i);
const hole = (x, a, b) => x.num(x.s.Holes?.[a]?.[b]);
const cavern = (x, i) => hole(x, 1, 0) > i; // cavern i opens at explorer villager level i + 1
const tomeOpen = (x, i) => { const r = x.tome(i); return r && !r.locked && r.left > 0 ? r : null; };
const best = (x, k, not) => x.chars.filter((c) => !not?.has(c.i)).reduce((a, c) => (!a || c.lv(k) > a.lv(k) ? c : a), null);
const kills = (x) => {
  const out = {};
  for (let c = 0; c < x.s.charCount; c++)
    x.list(x.s[`KLA_${c}`]).forEach((row, m) => { out[m] = (out[m] || 0) + Math.max(0, x.num(x.list(x.C.mapPortals?.[m])[0]) - x.num(row?.[0])); });
  return x.C.deathNote.map((d) => ({ name: d.name, raw: d.raw, w: d.world, kills: x.num(out[x.C.mapEnemies[d.raw]]) }));
};
const SKULL = { 1: 25e3, 2: 1e5, 3: 25e4, 4: 5e5, 5: 1e6, 7: 5e6, 10: 1e8, 20: 1e9 };
const dnBlockers = (x) => {
  const k = kills(x);
  return missing(x, 'deathnote').flatMap((m) => {
    const w = parseInt(/^W(\d)/.exec(m.label)?.[1], 10) - 1, goal = SKULL[m.goal];
    return goal ? k.filter((q) => q.w === w && q.kills < goal).map((q) => ({ ...q, goal })) : [];
  }).sort((a, b) => b.kills / b.goal - a.kills / a.goal);
};
const shinyLv = (x, p) => {
  const cap = x.num(x.s.Menagerie?.[2]?.[11]) >= 1 ? 30 : 20;
  if (!x.num(p)) return 0;
  let lv = 1;
  for (let i = 0; i < cap - 1; i++) if (x.num(p) > Math.floor((1 + Math.pow(i + 1, 1.6)) * Math.pow(1.7, i + 1))) lv = i + 2;
  return lv;
};
const shinyMobs = (x, passive) => x.C.pets.flatMap((w, wi) => w.map((p, pi) => ({ name: p.name, passive: p.passive.replace(/[+{%]/g, '').trim(), lv: shinyLv(x, x.s.Breeding?.[22 + wi]?.[pi]) })))
  .filter((p) => p.passive === passive).sort((a, b) => a.lv - b.lv);
const mobs = (rows) => rows.filter((r) => r?.[0] && r[0] !== 'none'); // [mob, gene, power]
const talent = (x, id) => x.maxOf(x.chars.map((c) => x.s[`SL_${c.i}`]?.[id]));
const prayer = (x, name) => x.num(x.s.PrayOwned?.[x.C.prayers.findIndex((p) => p.name === name)]);
// these superbits pay out every prayer while none is equipped, so an empty bar is a choice
const noPrayer = (x) => (/[iM]/.test(String(x.s.Gaming?.[12] || '')) ? [] : x.chars).filter((c) => Array.isArray(x.s[`Prayers_${c.i}`]) && !x.s[`Prayers_${c.i}`].some((p) => x.num(p, -1) >= 0));
const inGroups = (groups, levels, name, x) => { let lv = 0; groups.forEach((g, k) => { const i = g.findIndex((q) => q.name === name); if (i >= 0) lv = x.num(levels?.[k]?.[i]); }); return lv; };
const stamp = (x, name) => inGroups(['combat', 'skills', 'misc'].map((k) => x.C.stamps[k]), x.s.StampLv, name, x);
const bubble = (x, name) => inGroups(x.C.bubbles, x.s.CauldronInfo, name, x);

// ---- game formulas
const costTo = (f, from, to) => { let t = 0; for (let i = from; i < to; i++) t += f(i); return t; };
const flurboCost = (lv) => Math.floor(1 + Math.pow(1.7 * lv, 1.05) * Math.pow(1.027 + ((lv - 30) / (lv + 30)) * 0.01 * Math.floor((lv + 970) / 1000), lv));
const creditCost = (lv) => Math.floor(2 + Math.pow(1.5 * lv, 1.04) * Math.pow(1.024 + ((lv - 60) / (lv + 60)) * 0.01 * Math.floor((lv + 940) / 1000), lv));
const wish = (x, i, name, tail) => {
  const lv = hole(x, 21, i), cost = i === 2 ? Math.floor(1 + 2 * lv + Math.pow(lv, 1.7)) : Math.floor(lv * { 4: 0.2, 7: 0.05 }[i] + 1), held = hole(x, 11, 25);
  return cavern(x, 6) && held >= cost ? { do: `Spend Lamp wishes on ${name} in The Lamp (Caverns).`, detail: `${x.fmt(held)} wishes held, the next one costs ${x.fmt(cost)}. ${tail}` } : null;
};
const dungeonsOpen = (x) => x.num(x.o[71]) > 0 && Array.isArray(x.s.DungUpg?.[5]) && Array.isArray(x.s.DungUpg?.[1]);
// Flurbo stats to take to 50, cheapest first. The dream counts five maxed ones.
const flurboPlan = (x) => {
  if (!dungeonsOpen(x)) return null;
  const all = x.C.flurbo.map((n, i) => { const lv = x.num(x.s.DungUpg[5][i]); return { n, lv, cost: costTo(flurboCost, lv, 50) }; });
  const maxed = all.filter((a) => a.lv >= 50).length, open = all.filter((a) => a.lv < 50).sort((a, b) => a.cost - b.cost);
  return { maxed, want: maxed < 5 ? open.slice(0, 5 - maxed) : open.slice(0, 1) };
};
const flurboStep = (x) => {
  const p = flurboPlan(x);
  if (!p?.want.length) return null;
  return { do: p.want.length > 1 ? `Put flurbos only into ${pack(p.want.map((w) => w.n), 70)} in the Flurbo Shop, in that order.` : `Put flurbos into ${p.want[0].n} in the Flurbo Shop until it reads 50.`,
    detail: `Stats at 50: ${p.maxed}. ${pack(p.want.map((w) => `${w.n} ${w.lv}/50 (${x.fmt(w.cost)})`), 115)}. ${x.fmt(x.o[73])} flurbos held, next level ${x.fmt(flurboCost(p.want[0].lv))}.` };
};
const SALT = ['Redox', 'Redox', 'Explosive', 'Explosive', 'Spontaneity', 'Spontaneity', 'Dioxide', 'Dioxide', 'Purple', 'Purple', 'Nullo'];
const SALT_COST = [[5, 1.5], [10, 2.3], [5, 1.15], [10, 1.2], [5, 2.2], [10, 1.122], [5, 2.1], [10, 1.4], [5, 2.2], [10, 1.04], [100, 1.22]];
const saltNext = (x) => { const m = missing(x, 'saltlick')[0]; return m ? x.C.saltLicks.findIndex((u) => u.name.replace(/[{%]/g, '').slice(0, 46) === m.label) : -1; };
// Spice recipes by meal index, from the IdleOn wiki Cooking page. Spices are save indices.
const SPICES = { 15: 'Starfield Skies', 16: 'Shores of Eternity', 17: 'Molten Bay', 18: 'Smokey Lake', 19: 'Wurm Catacombs', 20: 'Spirit Fields', 21: 'Bamboo Forest', 22: 'Lullaby Airway', 23: 'Dharma Mesa' };
const RECIPES = { 59: ['Frazzleberry', [16, 18, 19, 20]], 60: ['MrLoin Steak', [21]], 61: ['Large Pohayoh', [17, 18, 19, 20]], 62: ['Bill Jack Pep', [15, 19, 20, 21]], 63: ['Burned Mello', [22]], 64: ['Yumi Peachring', [17, 19, 20, 21]], 65: ['Plumpcakes', [18, 19, 20, 21]], 66: ['Nyanborgir', [23]] };
const unknownMeals = (x) => (!missing(x, 'cooking').some((m) => m.label === 'Meals unlocked') || !x.s.Meals?.[0] ? [] : Object.entries(RECIPES)
  .filter(([i]) => !(x.num(x.s.Meals[0][i]) > 0))
  .map(([, [n, sp]]) => ({ n, sp, text: `${n} = ${sp.map((k) => SPICES[k]).join(' + ')}`, ok: sp.every((k) => x.num(x.s.Meals[3]?.[k]) >= 1) })));
const recipePage = (x, page) => {
  const all = unknownMeals(x).filter((m) => m.ok), first = fit(all.map((m) => m.text), 195).n, r = page ? all.slice(first) : all.slice(0, first);
  if (!r.length) return null;
  const names = r.map((m) => m.n), f = fit(r.map((m) => m.text), 195);
  return { do: page ? `Then set up recipes for the other missing meals: ${pack(names, 80)}.` : `Cook new recipes in the W4 kitchen for ${pack(names, 80)}.`, detail: f.out + '.' };
};
const LAYERS = [['The Motherlode', 1, 1, 'Mining'], ['The Undying Hive', 7, 6, 'Catching'], ['The Evertree', 11, 3, 'Choppin'], ['The Bottomless Trench', 16, 4, 'Fishing']];
const layers = (x) => LAYERS.map(([name, cav, skill, act], t) => {
  const scale = t === 3 ? 100 : 1, lv = Math.max(0, hole(x, 11, 2 * t + 1));
  return { name, cav, skill, act, t, lv, have: hole(x, 11, 2 * t), req: scale * 200 * Math.pow(2.2, 1 + lv), eff: 5000 * scale * Math.pow(1.8, 1 + lv) };
}).filter((l) => cavern(x, l.cav));
const FAMILY = [['Well', 0, 0], ['Harp', 10, 5], ['Jar', 20, 10], ['Fountain', 30, 15]];
const RUPIES = [['Red', 0], ['Green', 0, 100], ['Blue', 0, 1e3], ['Yellow', 3], ['Magenta', 3, 1e4], ['Turquoise', 3, 5e5], ['Orange', 6], ['Ultramarine', 6, 6e6], ['Purple', 6, 5e7], ['Master', 9]];
const JARS = ['Simple', 'Tall', 'Ornate', 'Great', 'Enchanted', 'Artisan', 'Epic', 'Gilded', 'Ceremony', 'Heirloom'];
const BUILD_GOAL = { 1: 101, 6: 20, 9: 70, 10: 70, 11: 70, 12: 70, 13: 90, 14: 70, 15: 90, 16: 90, 17: 40, 18: 200, 19: 200, 20: 200, 21: 200, 22: 200, 23: 200, 24: 200, 25: 200, 26: 200 };
const TOTEMS = ['Goblin Gorefest', 'Wakawaka War', 'Acorn Assault', 'Frosty Firefight', 'Clash of Cans', 'Citringe totem (W5)', 'Leek Spirit totem (W6)', 'Pufferblob totem (W7)'];
const TOTEM_REQ = [1, 10, 30, 40, 50, 60, 80, 100];
const ARENA = [['Rattler', 11, 'Sand Giant or TV'], ['Defender', 1, 'Mimic'], ['Looter', 21, 'Sandy Pot or Mamooth'], ['Refiller', 22, 'Glublin or Walking Stick'], ['Badumdum', 18, 'Whale'], ['Borger', 33, 'Nutto or Flying Worm']];
const arenaPower = (x) => { const rows = mobs([...x.list(x.s.Pets).slice(27), ...x.list(x.s.PetsStored)]); return ARENA.map(([n, g, from]) => ({ n, from, p: x.maxOf(rows.filter((r) => x.num(r[1], -1) === g).map((r) => r[2])) })); };

const sampleStep = (label, id, skill, setup) => ({
  id, when: 'active', minutes: 25, show(x) {
    const m = missing(x, 'sampling').find((r) => r.label === label + ' sample');
    if (!m) return null;
    const c = skill ? best(x, skill) : null;
    return { do: `Re-sample ${label.toLowerCase()} for the 3D Printer (W3) in a full ${skill ? 'skilling' : 'kill'} loadout.`,
      detail: `Record ${x.fmt(m.cur)}, rung asks ${x.fmt(m.goal)}${m.cur > 0 ? ` (${(m.goal / m.cur).toFixed(1)}x)` : ''}. ${c ? `Highest level: ${c.name} (${c.lv(skill)}), but compare the shown rates. ` : ''}${setup}` };
  },
});
const shinyStep = (n) => ({
  id: 'shiny-' + (n + 1), when: 'overnight', minutes: 5, show(x) {
    const m = missing(x, 'breeding').filter((r) => r.label.startsWith('Shiny levels: ')).sort((a, b) => a.goal - a.cur - (b.goal - b.cur))[n];
    if (!m) return null;
    const p = m.label.slice(14), list = shinyMobs(x, p), sh = mobs(x.list(x.s.Pets).slice(0, 27)).filter((r) => x.num(r[1]) === 5).length;
    return list.length ? { do: `Fill the Fenceyard (W4 Breeding) with shiny copies of ${pack(list.map((t) => t.name), 75)}.`,
      detail: `${p}: ${m.cur} of ${m.goal} levels. Feed the lowest first: ${pack(list.map((t) => `${t.name} ${t.lv}`), 75)}. Shiny mobs in the Fenceyard: ${sh}.` } : null;
  },
});

export default [
  {
    id: 'sampling', name: '3D printer samples', kind: 'ladder', leverage: 4, effort: 3,
    why: 'Printed resources feed the refinery, stamps, bubbles and vials every hour of the day.',
    leverageReason: 'A bigger sample pays every hour with no further play, and the five sample records are also Tome rows.',
    mistakes: ['Equipping The Royal Sampler casually: its curse cuts all EXP and you must remove all samples on that character to take it off.', 'Confusing printer output multipliers with sample size: output boosts do not enlarge a new sample.', 'Overwriting a good stored sample with a weaker loadout.'],
    sources: ['ref/arb/mysite/w3/sampling.py', 'ref/itb/data/sampling-setups.js', 'https://gameslikefinder.com/article/idleon-3d-printer-guide/'],
    steps: [
      { id: 'check-rate', when: 'once', minutes: 5, show(x) {
        const r = prayer(x, 'The Royal Sampler');
        return missing(x, 'sampling').length ? { do: 'Check the printer sample rate of a character before you re-sample with it (3D Printer, W3).', detail: `The rate is capped at 90%. Below that The Royal Sampler prayer fills part of the gap${r ? ` (yours is LV ${r})` : ''}; at 90% it adds nothing.` } : null;
      } },
      { id: 'rate-sources', when: 'once', minutes: 10, show(x) {
        if (!missing(x, 'sampling').length) return null;
        const t = [['Salt Lick sample size', x.num(x.s.SaltLick?.[0]), 20], ['Sample It bubble', bubble(x, 'Sample It'), 200], ['Amplestample Stamp', stamp(x, 'Amplestample Stamp'), 32], ['Stample Stamp', stamp(x, 'Stample Stamp'), 60], ['W3 printer merit', x.num(x.s.TaskZZ2?.[2]?.[4]), 10]].filter(([, c, g]) => c < g);
        return t.length ? { do: 'Raise the printer sample-rate sources that are still short (stamps, Salt Lick, Alchemy, merits).', detail: `${pack(t.map(([n, c, g]) => `${n} ${c}/${g}`), 130)}. Only matters while the sampling character is under 90%.` } : null;
      } },
      sampleStep('Spore caps', 'sample-spore', 0, 'Zerg Rushogen, Balance of Pain, multikill cards and bubble.'),
      sampleStep('Goldfish', 'sample-fish', 4, 'Skilled Dimwit and Zerg Rushogen.'),
      sampleStep('Oak logs', 'sample-oak', 3, 'Skilled Dimwit and Zerg Rushogen.'),
      sampleStep('Copper ore', 'sample-copper', 1, 'Skilled Dimwit and Zerg Rushogen.'),
      sampleStep('Fly', 'sample-fly', 6, 'Skilled Dimwit and Zerg Rushogen.'),
    ],
  },
  {
    id: 'saltlick', name: 'Salt Lick', kind: 'ladder', leverage: 2, effort: 1,
    why: 'Cheap permanent account bonuses paid with refinery salts.',
    leverageReason: 'Each bonus is small, but it takes minutes once the salts are banked.',
    mistakes: ['Spending salt on upgrades the next rung does not ask for while the rung waits for the same salt.'],
    sources: ['ref/itb/parsers/world-3/saltLick.ts', 'ref/itb/data/website-data/shared-data.json'],
    steps: [
      { id: 'next', when: 'once', minutes: 5, show(x) {
        const i = saltNext(x), b = SALT_COST[i];
        if (!b) return null;
        const lv = x.num(x.s.SaltLick?.[i]), g = missing(x, 'saltlick')[0].goal, built = x.num(x.s.Tower?.[3]);
        if (built <= i) return { do: 'Level the Salt Lick building in Construction (W3) to open its next upgrade.', detail: `Building LV ${built}; the next upgrade on the ladder is number ${i + 1}.` };
        const raw = 'Refinery' + (Math.floor(i / 2) + 1), at = x.list(x.s.Refinery?.[1]).indexOf(raw), have = x.own(raw).chest + (at >= 0 ? x.num(x.s.Refinery[2]?.[at]) : 0);
        return { do: `At the Salt Lick (W3 Construction), put ${SALT[i]} salt into upgrade ${i + 1} until it reads ${g}.`, detail: `${short(x.C.saltLicks[i].name, 60).replace(/^[+] ?/, '')}: ${lv}/${g}. Needs about ${x.fmt(costTo((l) => b[0] * Math.pow(b[1], l), lv, g))} salt; ${x.fmt(have)} in storage and refinery.` };
      } },
      { id: 'rest', when: 'weekly', minutes: 3, show(x) {
        const first = saltNext(x), t = [[9, 'Total Damage'], [2, 'Refinery Speed'], [10, 'Cooking Mastery EXP']]
          .filter(([i]) => i !== first && x.num(x.s.Tower?.[3]) > i && x.num(x.s.SaltLick?.[i]) < x.C.saltLicks[i].max && (i !== 10 || x.num(x.s.Rift?.[0]) >= 61));
        return t.length ? { do: 'Spend spare salts on the remaining long Salt Lick upgrades.', detail: t.map(([i, n]) => `${n} ${x.num(x.s.SaltLick?.[i])}/${x.C.saltLicks[i].max} (${SALT[i]} salt)`).join(', ') + '.' } : null;
      } },
      { id: 'refinery', when: 'daily', minutes: 2, show(x) {
        if (!x.ladder('saltlick') || x.ladder('saltlick').done) return null;
        const off = x.list(x.s.Refinery).slice(3, 3 + Math.min(6, x.num(x.s.Refinery?.[0]?.[0]))).map((r, i) => [x.C.refinery[i], r]).filter(([n, r]) => n && x.num(r?.[3]) !== 1);
        return off.length ? { do: 'Turn on the refinery salts that are off (W3 Construction, Refinery).', detail: `Off now: ${pack(off.map(([n]) => n))}.` } : null;
      } },
    ],
  },
  {
    id: 'deathnote', name: 'Death Note', kind: 'ladder', leverage: 4, effort: 3,
    why: 'Skulls raise multikill per world, which multiplies drops, coins and EXP.',
    leverageReason: 'The rung only waits for the weakest mob of each world, so a few nights on the right maps move it.',
    mistakes: ['Working on worlds the current rung does not wait for.', 'Chasing 1B on one mob before the 100M holes are closed.'],
    sources: ['ref/itb/parsers/world-3/deathNote.ts', 'ref/itb/data/sampling-setups.js', 'ref/itb/data/website-data/shared-data.json'],
    steps: [
      { id: 'blockers', when: 'overnight', minutes: 10, show(x) {
        const b = dnBlockers(x);
        if (!b.length) return null;
        return { do: `Park one character each on the ${[...new Set(b.map((k) => 'W' + (k.w + 1)))].join(', ')} mobs that block the Death Note rung (${b.length}).`, detail: `${pack(b.map((k) => `${k.name} ${x.fmt(k.kills)}/${x.fmt(k.goal)}`), 165)}. Best killers on the last ones.` };
      } },
      { id: 'loadout', when: 'once', minutes: 10, show(x) {
        const p = ['Fibers of Absence', 'Zerg Rushogen', 'Balance of Pain'].filter((n) => prayer(x, n) > 0);
        return dnBlockers(x).length && p.length ? { do: 'Give the parked characters a kill loadout: prayers, multikill cards and the multikill large bubble.', detail: `Prayers you own for it: ${p.join(', ')}. Drop one where its curse stops you one-shotting or hitting.` } : null;
      } },
      { id: 'next-100m', when: 'overnight', minutes: 8, show(x) {
        const b = dnBlockers(x).map((k) => k.raw), k = kills(x).filter((m) => m.w < 6 && m.kills > 0 && m.kills < 1e8 && !b.includes(m.raw)).sort((p, q) => p.w - q.w || q.kills - p.kills);
        return k.length ? { do: 'As characters finish, move them to the other mobs still under 100M kills, world by world.', detail: pack(k.map((m) => `W${m.w + 1} ${m.name} ${x.fmt(m.kills)}`), 190) + '.' } : null;
      } },
      { id: 'eclipse', when: 'overnight', minutes: 8, show(x) {
        const k = kills(x), b = dnBlockers(x).map((m) => m.raw);
        if (k.some((m) => m.w < 5 && m.kills < 1e8)) return null;
        const c = k.filter((m) => m.w < 6 && m.kills >= 1e8 && m.kills < 1e9 && !b.includes(m.raw)).sort((p, q) => p.w - q.w || q.kills - p.kills);
        return c.length ? { do: 'Push the closest mobs to 1B kills (Eclipse skull), W1 first.', detail: pack(c.map((m) => `W${m.w + 1} ${m.name} ${x.fmt(m.kills)}`), 190) + '.' } : null;
      } },
    ],
  },
  {
    id: 'atoms', name: 'Atom Collider', kind: 'ladder', leverage: 3, effort: 3,
    why: 'Helium adds one free power of 10 to every talent that scales with owned resources, for all characters. Other atoms cheapen stamps, bubbles and cooking.',
    leverageReason: 'Helium is strong but each level costs ten times the last, so saving up and cost cuts decide the pace.',
    mistakes: ["Raising a cheap stamp's max level right before an expensive one: Hydrogen's stored discount resets to 0 on every max-level upgrade.", 'Leaving the collider on: one misclick can destroy a storage stack.'],
    sources: ['ref/itb/parsers/world-3/atomCollider.ts', 'ref/arb/mysite/w3/atom_collider.py', 'ref/arb/mysite/models/w3/atom_collider.py'],
    steps: [
      { id: 'save', when: 'weekly', minutes: 2, show(x) {
        const m = missing(x, 'atoms').map((r) => ({ ...r, n: r.label }));
        if (!m.length) return null;
        const he = m.find((r) => r.n.startsWith('Helium'));
        const buy = he && x.num(x.s.Divinity?.[39]) >= atomPrice(x, 1);
        return { do: buy ? `Buy Helium ${he.cur + 1} in the Atom Collider (W3): your particles cover it.` : `Save particles in the Atom Collider (W3) for ${pack(m.map((r) => `${r.n} ${r.goal}`), 70)}.`, detail: `${m.map((r) => `${r.n} ${r.cur}/${r.goal}`).join(', ')}. ${x.fmt(x.s.Divinity?.[39])} particles held.${he ? ` Helium's next level costs at most ${x.fmt(atomPrice(x, 1))}.` : ''}` };
      } },
      { id: 'discounts', when: 'once', minutes: 10, show(x) {
        return missing(x, 'atoms').length ? { do: 'Before a big atom purchase, take the atom cost cuts that are cheap for you.', detail: `Now: W5 atom merit ${x.num(x.s.TaskZZ2?.[4]?.[6])}/4, Neon ${x.num(x.s.Atoms?.[9])}, Atom Split ${bubble(x, 'Atom Split')}, Atomic Stamp ${stamp(x, 'Atomic Stamp')}, Collider building ${x.num(x.s.Tower?.[8])}. All add into one divisor.` } : null;
      } },
      { id: 'switch', when: 'once', minutes: 1, show(x) {
        if (!(x.num(x.s.Tower?.[8]) > 0) || x.o[132] === undefined) return null;
        const on = x.o[132] === true || x.num(x.o[132]) === 1, low = x.num(x.o[133], 4) < 4;
        return on || low ? { do: 'Set the Atom Collider switch to Off and its storage limit to 1050M.', detail: `${on ? 'The switch is on. ' : ''}${low ? 'The limit is below 1050M. ' : ''}Turn it on only while collecting.` } : null;
      } },
      { id: 'late', when: 'weekly', minutes: 2, show(x) {
        const a = [['Boron', 4], ['Hydrogen', 0], ['Neon', 9], ['Fluoride', 8]].map(([n, i]) => [n, x.num(x.s.Atoms?.[i])]).filter(([, l]) => l < 30);
        return x.num(x.s.Atoms?.[1]) >= 5 && a.length && !x.ladder('atoms')?.done ? { do: 'Between Helium levels, plan the atoms the last rung wants at 30.', detail: `${a.map(([n, l]) => `${n} ${l}/30`).join(', ')}. The level cap is 20 plus Isotope Discovery, Compass, event shop and Menagerie bonuses.` } : null;
      } },
    ],
  },
  {
    id: 'prayers', name: 'Prayers', kind: 'ladder', leverage: 3, effort: 1,
    why: 'Prayer levels pay out on every character, either equipped or, with the right superbits, from an empty prayer bar.',
    leverageReason: 'Equipping costs nothing and applies at once on every character you fix.',
    mistakes: ['Using Unending Energy on characters you claim once a day: it caps AFK time at 10 hours.', 'Equipping The Royal Sampler outside a sampling session.'],
    sources: ['ref/itb/data/website-data/shared-data.json', 'ref/itb/data/sampling-setups.js'],
    steps: [
      { id: 'fight', when: 'once', minutes: 15, show(x) {
        const n = noPrayer(x);
        return n.length && x.sum(x.s.PrayOwned) > 0 ? { do: `Equip prayers on the ${n.length} character${n.length > 1 ? 's' : ''} without any, fighters first (Prayers menu).`, detail: `${pack(n.map((c) => c.name), 90)}. Zerg Rushogen and Balance of Pain for kills, Midas Minded for drops, where you keep one-shotting.` } : null;
      } },
      { id: 'skill', when: 'once', minutes: 10, show(x) {
        const lv = prayer(x, 'Skilled Dimwit');
        return noPrayer(x).length && lv > 0 ? { do: 'On mining, choppin, fishing and catching characters use Skilled Dimwit plus Zerg Rushogen.', detail: `Skilled Dimwit is LV ${lv}/50 and trades skill EXP for efficiency. For shiny critters use Shiny Snitch: bigger bundles at a lower chance.` } : null;
      } },
      { id: 'levels', when: 'weekly', minutes: 5, show(x) {
        const m = missing(x, 'prayers');
        return m.length ? { do: 'Spend worship souls on the prayers the ladder still wants (Prayers, W3).', detail: pack(m.map((r) => `${r.label} ${r.cur}/${r.goal}`)) + '.' } : null;
      } },
    ],
  },
  {
    id: 'equinox', name: 'Equinox dreams', kind: 'ladder', leverage: 3, effort: 4,
    why: 'Only a handful of dreams can be open at once, and nothing further in the list moves until one of them finishes.',
    leverageReason: 'Dreams unlock new Equinox upgrades, raise caps and raise the fill rate for good.',
    mistakes: ['Working on a dream that is not among the open ones.', 'Spending ladles in small piles while the single-use ladle dream is open.'],
    sources: ['ref/itb/parsers/world-3/equinox.ts', 'ref/itb/data/website-data/shared-data.json', 'ref/itb/parsers/world-5/gaming.ts', 'https://www.digitaltq.com/wiki/idleon/equinox-dreams', 'https://gameslikefinder.com/article/idleon-equinox-guide/'],
    steps: [
      { id: 'claim', when: 'once', minutes: 2, show(x) {
        const d = x.s.WeeklyBoss ? openDreams(x).filter((i) => dreamMet(x, i)) : [];
        return d.length ? { do: 'Open the Equinox dream screen: the goal of an open dream looks met.', detail: pack(d.map((i) => short(x.C.clouds[i].label, 58)), 150) + ' (counts once that screen has been opened).' } : null;
      } },
      { id: 'chemical', when: 'daily', minutes: 5, show(x) {
        if (!isOpen(x, 23)) return null;
        const mut = x.num(x.s.Gaming?.[4]);
        return mut < 8 ? { do: 'Unlock the Chemical mutation in the Gaming garden first (open Equinox dream).', detail: `${mut} of 8 mutations unlocked; Chemical is the eighth. The dream then wants 15 Chemical plants at once.` }
          : { do: 'In the Gaming garden, stop picking Chemical plants until 15 stand at once (Equinox dream).', detail: 'All 8 mutations are unlocked. The garden holds up to 25 plants, so keep clearing the other types.' };
      } },
      { id: 'ladles', when: 'weekly', minutes: 5, show(x) {
        if (!isOpen(x, 18)) return null;
        const have = x.own('Ladle').total;
        return have >= 1e5 ? { do: 'Put 100,000 Cooking Ladles in one stack, then hold it down to use them in one go (Equinox dream).', detail: `${x.fmt(have)} ladles owned. Set kitchens to the meals you want first: each ladle advances them by one hour.` }
          : { do: 'Stop using Cooking Ladles until one stack reaches 100,000 (Equinox dream).', detail: `${x.fmt(have)} of 100K owned. They come from AFK in the W4 town kitchen. Then hold the stack down to use it in one go.` };
      } },
      { id: 'flurbo', when: 'weekly', minutes: 3, show(x) { return isOpen(x, 7) ? flurboStep(x) : null; } },
      { id: 'bosses', when: 'weekly', minutes: 60, show(x) {
        const b = [[14, 'Inevitable Snakenhotep', '+20%'], [19, 'Caustic Glaciaxus', '+25%']].filter(([i]) => isOpen(x, i));
        return b.length ? { do: `Work toward the dungeon boss dream${b.length > 1 ? 's' : ''}: ${b.map((t) => t[1]).join(' and ')}.`, detail: `Reward: ${b.map((t) => `${t[2]} Equinox bar fill`).join(', ')}. See the Dungeons guide for the runs.` } : null;
      } },
      { id: 'killroy', when: 'weekly', minutes: 15, show(x) {
        return isOpen(x, 24) ? { do: 'Get 2,000 kills in a single Killroy run (Equinox dream).', detail: `Best counted so far: ${x.fmt(cloud(x, 24))}. The Shades of K upgrade adds a choice to invest in after each run (yours LV ${x.num(x.s.Dream?.[4])}/3).` } : null;
      } },
      { id: 'mushrooms', when: 'overnight', minutes: 3, show(x) {
        const k = isOpen(x, 25) && kills(x).find((m) => m.raw === 'mushG');
        return k && k.kills < 1e11 ? { do: 'Park your best killer on Green Mushrooms for the 100B kill dream (Equinox).', detail: `${x.fmt(k.kills)} of 100B Death Note kills.` } : null;
      } },
      { id: 'sample-1b', when: 'weekly', minutes: 25, show(x) {
        const m = x.maxOf([211, 212, 213, 214, 215].map((i) => x.o[i]));
        return isOpen(x, 26) && m < 1e9 ? { do: 'Take one 3D Printer sample of 1B or more of any item (Equinox dream).', detail: `Your largest sample record is ${x.fmt(m)}.` } : null;
      } },
      { id: 'waves', when: 'active', minutes: 30, show(x) {
        if (!isOpen(x, 27) || !x.s.TotemInfo?.[0]) return null;
        const w = TOTEMS.slice(0, 6).map((n, i) => [n, x.num(x.s.TotemInfo[0][i])]).filter(([, v]) => v < 121);
        return w.length ? { do: 'Reach wave 121 on the first six Worship totems (Equinox dream).', detail: `Still short: ${pack(w.map(([n, v]) => `${n} ${v}`), 160)}.` } : null;
      } },
      { id: 'other-open', when: 'weekly', minutes: 5, show(x) {
        if (!x.s.WeeklyBoss) return null;
        const o = openDreams(x).filter((i) => !dreamMet(x, i) && ![7, 14, 18, 19, 23, 24, 25, 26, 27].includes(i));
        return o.length ? { do: `Work on the other open Equinox dreams (${o.length}).`, detail: pack(o.map((i) => `${short(x.C.clouds[i].label, 58)} (${x.fmt(cloud(x, i))}/${x.fmt(x.C.clouds[i].goal)})`), 190) } : null;
      } },
      { id: 'ahead', when: 'once', minutes: 2, show(x) {
        if (!x.s.WeeklyBoss) return null;
        const o = openDreams(x), nx = pendingDreams(x).slice(o.length, o.length + 4);
        return o.length && nx.length ? { do: 'Know which Equinox dreams open next, and prepare the ones you can.', detail: nx.map((i) => `${i + 1}: ${short(x.C.clouds[i].label, 90)}`).join('; ') } : null;
      } },
    ],
  },
  {
    id: 'breeding', name: 'Breeding (shinies)', kind: 'ladder', leverage: 3, effort: 4,
    why: 'Shiny passives are permanent and apply to the whole account.',
    leverageReason: 'Meal, efficiency and drop bonuses lift everything, and total shiny level is also a Tome row.',
    mistakes: ['Spreading Fenceyard slots over many mobs instead of the ones the rung needs.', 'Pushing one mob far past its partners: cost nearly doubles per level while the sum only gains one.'],
    sources: ['ref/itb/parsers/world-4/breeding.ts', 'ref/itb/data/website-data/petStats.json', 'ref/arb/mysite/w4/breeding.py'],
    steps: [
      shinyStep(0), shinyStep(1), shinyStep(2),
      { id: 'active', when: 'active', minutes: 60, show(x) {
        const bm = x.chars.filter((c) => /Wind Walker|Beast Master/.test(c.cls)).sort((a, b) => x.num(x.s[`SL_${b.i}`]?.[362]) - x.num(x.s[`SL_${a.i}`]?.[362])), ecl = talent(x, 49);
        if (!missing(x, 'breeding').some((r) => r.label.startsWith('Shiny')) || !x.chars.some((c) => c.cls === 'Voidwalker') || !bm.length) return null;
        if (ecl < 150) return { do: 'Raise the Voidwalker talent Enhancement Eclipse to 150 (Talents).', detail: `Best level now: ${ecl}. From 150, active Beast Master kills can advance Fenceyard, spices and eggs.` };
        if (!talent(x, 362)) return { do: 'Learn Whale Wallop on a Wind Walker or Beast Master (Talents).', detail: `Enhancement Eclipse is at ${ecl}. Learning it enables the 50% Fenceyard chance on active kills.` };
        return { do: `Run active sessions on ${bm[0].name} to speed up the Fenceyard.`, detail: `Enhancement Eclipse is ${ecl} (needs 150) and Whale Wallop is learned: active kills have a 50% chance to advance Fenceyard, spices and eggs.` };
      } },
      { id: 'boosts', when: 'daily', minutes: 2, show(x) {
        return missing(x, 'breeding').some((r) => r.label.startsWith('Shiny')) ? wish(x, 4, 'World 4 Stuff', 'It raises shiny level rate. The Breedabilli star sign helps too.') : null;
      } },
      { id: 'arena', when: 'active', minutes: 15, show(x) {
        const m = missing(x, 'breeding').find((r) => r.label === 'Arena wave');
        return m ? { do: `Push the Mob Arena (W4) to wave ${m.goal}.`, detail: `Best wave: ${m.cur}. See the Breeding arena guide.` } : null;
      } },
    ],
  },
  {
    id: 'rift', name: 'Rift', kind: 'ladder', leverage: 1, effort: 1,
    why: 'Rift levels open account-wide masteries, Cooking Mastery among them.',
    leverageReason: 'Once the tasks are done, only the systems the Rift unlocked still grow.',
    mistakes: ['Spending active time on rift tasks for the Tome after that row is already full.'],
    sources: ['ref/itb/parsers/world-4/rift.ts', 'ref/itb/parsers/world-4/cooking.ts'],
    steps: [
      { id: 'push', when: 'active', minutes: 20, show(x) {
        const r = x.num(x.s.Rift?.[0]);
        return r > 0 && r < 61 ? { do: 'Do the current Rift task (W4) on the way to Rift 61, which opens Cooking Mastery.', detail: `Rift level ${r}. Enter the Rift to read the task.` } : null;
      } },
      { id: 'mastery', when: 'weekly', minutes: 3, show(x) {
        const m = x.s.CookMaster;
        return x.num(x.s.Rift?.[0]) >= 61 && Array.isArray(m?.[1]) ? { do: 'Open Cooking Mastery in the W4 kitchen and spend any purple or yellow points you have.', detail: `Cooking Mastery Rank ${x.num(m[1][0]) + 1}. The points come with its levels and are easy to forget.` } : null;
      } },
    ],
  },
  {
    id: 'cooking', name: 'Cooking meals', kind: 'ladder', leverage: 3, effort: 2,
    why: 'Each rung wants more meals unlocked and more total levels, and meal levels are also a Tome row.',
    leverageReason: 'New meals are quick to find with the right spices, and every level counts toward the Tome.',
    mistakes: ['Using small ladle piles while the single-use ladle dream is open.', 'Running a spice mix whose possible dishes are all already known.'],
    sources: ['https://idleon.wiki/wiki/Cooking', 'ref/itb/data/website-data/shared-data.json', 'ref/itb/parsers/world-3/atomCollider.ts'],
    steps: [
      { id: 'recipes', when: 'active', minutes: 20, show(x) { return recipePage(x, 0); } },
      { id: 'recipes-2', when: 'active', minutes: 15, show(x) { return recipePage(x, 1); } },
      { id: 'spices', when: 'daily', minutes: 3, show(x) {
        const r = unknownMeals(x).filter((m) => !m.ok), need = [...new Set(r.flatMap((m) => m.sp.filter((k) => !(x.num(x.s.Meals[3]?.[k]) >= 1))))];
        return need.length ? { do: 'Claim the spices that the next unknown meals need (W4 Breeding, Territory).', detail: `Missing: ${pack(need.map((k) => SPICES[k]), 80)}, for ${pack(r.map((m) => m.n), 80)}.` } : null;
      } },
      { id: 'levels', when: 'daily', minutes: 5, show(x) {
        const m = missing(x, 'cooking').find((r) => r.label === 'Total meal levels');
        return m ? { do: 'Level the cheapest unlocked meals in the W4 kitchen until the total reaches the rung.', detail: `${m.cur} of ${m.goal} total levels, ${m.goal - m.cur} to go. Newly unlocked meals are usually the fastest levels.` } : null;
      } },
      { id: 'thirty', when: 'daily', minutes: 3, show(x) {
        const n = x.list(x.s.Meals?.[0]).filter((v) => x.num(v) > 0 && x.num(v) < 30).length, f = x.num(x.s.Atoms?.[8]);
        return n && f > 0 ? { do: 'Take every unlocked meal to level 30 in the W4 kitchen.', detail: `${n} unlocked meal${n > 1 ? 's are' : ' is'} under 30. Each one at 30+ multiplies cooking speed through the Fluoride atom (LV ${f}).` } : null;
      } },
    ],
  },
  {
    id: 'divinity', name: 'Divinity', kind: 'ladder', leverage: 1, effort: 3,
    why: 'Gods and Divinity levels fill the ladder; afterwards only god ranks are left, a slow Tome row.',
    leverageReason: 'A god rank is worth a few Tome points and takes a long time.',
    mistakes: ['Letting divinity points sit while an offering is affordable.'],
    sources: ['ref/itb/parsers/world-5/divinity.ts'],
    steps: [
      { id: 'ladder', when: 'weekly', minutes: 5, show(x) {
        const m = missing(x, 'divinity')[0];
        if (!m) return null;
        return m.label.startsWith('Gods') ? { do: 'Make offerings in the Divinity menu (W5) to unlock the next god.', detail: `${m.cur} of 10 gods unlocked. Divinity points in this save: ${x.fmt(x.s.Divinity?.[24])}.` }
          : { do: `Raise Divinity (W5): ${m.label.toLowerCase()} to ${m.goal}.`, detail: `Now ${m.cur}. Under ${m.goal}: ${pack(x.chars.filter((c) => c.lv(14) < m.goal).map((c) => `${c.name} ${c.lv(14)}`), 120)}.` };
      } },
      { id: 'rank', when: 'weekly', minutes: 3, show(x) {
        const n = x.num(x.s.Divinity?.[25]), r = tomeOpen(x, 58);
        return n >= 10 && r ? { do: 'In the Divinity menu, make an offering for the next god rank whenever you can afford one.', detail: `God rank ${n - 10}. Divinity points in this save: ${x.fmt(x.s.Divinity?.[24])}. Tome points left in that row: ${r.left}.` } : null;
      } },
    ],
  },
  {
    id: 'sailing', name: 'Sailing artifacts', kind: 'ladder', leverage: 2, effort: 5,
    why: 'Artifacts are account-wide and several read other systems. The last ones sit on the furthest islands.',
    leverageReason: 'The late bonuses help W7 systems, but their odds are very long and some islands are locked behind Research.',
    mistakes: ['Counting The Maw artifacts as a target while its Research square is closed.', 'Leaving the chest shelf full: no new chests arrive.'],
    sources: ['ref/itb/parsers/world-5/sailing.ts', 'ref/itb/data/website-data/artifacts.json', 'ref/arb/mysite/consts/consts_w5.py'],
    steps: [
      { id: 'hunt', when: 'daily', minutes: 5, show(x) {
        const END = ['Deathskull', 'Obsidian', 'Pointagon', 'Ender Pearl'], MAW = ['Fang of the Gods', 'Nomenclature', 'Me First Dollar', 'Bloodclot'];
        const open = x.num(x.s.Research?.[0]?.[106]) > 0, t = missing(x, 'sailing').map((r) => ({ ...r, n: r.label.replace(/ artifact$/, '') })).filter((r) => open || !MAW.includes(r.n));
        if (!t.length) return null;
        const art = new Set(x.list(x.s.Captains).slice(0, x.num(x.s.Sailing?.[2]?.[0]) + 1).map((c, i) => (x.num(c?.[0], -1) >= 0 && (x.num(c[1]) === 3 || x.num(c[2]) === 3) ? i : -1)).filter((i) => i >= 0)), caps = art.size;
        const boats = x.list(x.s.Boats).slice(0, x.num(x.s.Sailing?.[2]?.[1]) + 1), at = boats.filter((b) => x.num(b?.[1]) === 15 && art.has(x.num(b?.[0], -1))).length, names = pack(t.map((r) => `${r.n} ${r.cur}/${r.goal}`), 70);
        if (!t.every((r) => END.includes(r.n))) return { do: 'In Sailing, send your best Artifact Find captains to the islands of the missing artifacts.', detail: `Rung wants ${names} (form owned / form needed). Captains with an Artifact Find bonus: ${caps}.` };
        if (x.num(x.s.Sailing?.[0]?.[15]) !== -1) return { do: "Open the island World's End in Sailing.", detail: `It holds the artifacts the rung still wants: ${names}.` };
        if (!caps || at >= caps) return null;
        return { do: "Put your best Artifact Find captains on World's End in Sailing.", detail: `Rung wants ${names} (form owned / needed). Captains with an Artifact Find bonus: ${caps}; on that island now: ${at}.` };
      } },
      { id: 'menu', when: 'daily', minutes: 4, show(x) {
        return missing(x, 'sailing').length && Array.isArray(x.s.SailChests) ? { do: 'Open the Sailing menu daily, empty the chest shelf first, then leave the menu open.', detail: `Boats only use stored time while this menu is open, and park when the shelf is full. Chests on the shelf: ${x.s.SailChests.length}.` } : null;
      } },
      { id: 'chance', when: 'weekly', minutes: 10, show(x) {
        if (!missing(x, 'sailing').length) return null;
        return { do: 'Raise artifact find chance between sessions: shiny mobs (Breeding) and the Justice Monument bonus.', detail: `Shiny levels: ${pack(shinyMobs(x, 'Higher Artifact Find Chance').map((m) => `${m.name} ${m.lv}`), 70)}.${cavern(x, 9) ? ` Justice artifact bonus LV ${hole(x, 15, 12)}.` : ''} Have boosts in place before chests come in.` };
      } },
      { id: 'maw', when: 'weekly', minutes: 5, show(x) {
        const rl = x.maxOf(x.chars.map((c) => c.lv(20)));
        return rl > 0 && x.num(x.s.Research?.[0]?.[106]) === 0 && missing(x, 'sailing').some((m) => /Fang of the Gods|Nomenclature|Me First|Bloodclot/.test(m.label)) ? { do: 'Plan Research points (W7) toward the grid square The Maw.', detail: `Research LV ${rl}; the square is closed. It opens the island with the last four artifacts and multiplies artifact find chance.` } : null;
      } },
    ],
  },
  {
    id: 'tome:42', name: 'Total Construct Buildings LV', kind: 'tome', leverage: 2, effort: 3,
    why: 'The Tome adds levels across all 27 buildings equally, and the levels help worship, shrines and the book library.',
    leverageReason: 'Building runs on its own, but the points come slowly.',
    mistakes: ['Moving a shrine without the Shrine Collective Bargaining Agreement: progress toward its next level is lost.'],
    sources: ['ref/arb/mysite/w3/buildings.py', 'ref/arb/mysite/consts/consts_w3.py', 'ref/itb/parsers/world-3/construction.ts'],
    steps: [
      { id: 'useful', when: 'daily', minutes: 5, show(x) {
        if (!tomeOpen(x, 42) || !x.s.Tower) return null;
        const boosted = x.num(x.s.Atoms?.[5]) > 0 || x.num(x.s.Rift?.[0]) >= 40;
        const t = Object.entries(BUILD_GOAL).map(([i, g]) => ({ n: x.C.towers[i].name, lv: x.num(x.s.Tower[i]), g: boosted ? g : Math.min(g, x.C.towers[i].max) })).filter((b) => b.lv < b.g).sort((a, b) => b.lv / b.g - a.lv / a.g);
        return t.length ? { do: 'In Construction (W3), keep all build slots busy on buildings under their useful level.', detail: `${pack(t.map((b) => `${b.n} ${b.lv}/${b.g}`), 150)}. Some stop earlier at their own cap.` } : null;
      } },
      { id: 'fastest', when: 'weekly', minutes: 10, show(x) {
        const r = tomeOpen(x, 42), c = x.num(x.s.Tower?.[8]);
        return r && x.s.Tower ? { do: 'Then build whatever level is fastest in Construction, including towers up to their cap.', detail: `${x.fmt(r.q)} levels, ${r.left} Tome points left.${c > 0 && c < 200 ? ` Atom Collider ${c}/200; each level also cuts atom costs.` : ''}` } : null;
      } },
      { id: 'carbon', when: 'weekly', minutes: 2, show(x) {
        const c = x.num(x.s.Atoms?.[5]);
        return tomeOpen(x, 42) && c > 0 && c < 50 ? { do: 'When a wizard tower is capped, buy a Carbon level in the Atom Collider if one is available.', detail: `Carbon is LV ${c}; each level gives +2 max levels on every wizard tower.` } : null;
      } },
      { id: 'gambit', when: 'weekly', minutes: 10, show(x) {
        // points before multipliers, from the run times
        const p = cloud(x, 48), base = [0, 1, 2, 3, 4, 5].map((k) => hole(x, 11, 65 + k)).reduce((a, v, k) => a + (k ? 200 : 100) * (v + 3 * Math.floor(v / 10) + 10 * Math.floor(v / 60)), 0);
        return tomeOpen(x, 42) && cavern(x, 13) && p !== -1 && Math.max(p, base) < 226200 && hole(x, 7, 13) < 6 ? { do: 'Check the Gambit cavern for the bonus that adds 100 max levels to wizard towers.', detail: 'It opens at about 226K total Gambit points and is the largest tower cap jump.' } : null;
      } },
    ],
  },
  {
    id: 'tome:83', name: 'Total Digits of all Cavern Resources', kind: 'tome', leverage: 2, effort: 3,
    why: 'Each cavern resource gives one digit per tenfold increase, so small piles and new types are the cheapest digits.',
    leverageReason: 'Points come slowly, but the same resources also buy schematics and measurements.',
    mistakes: ['Judging the row right after a big spend: it reads what you hold now, so spending can lower the count until you refill.'],
    sources: ['ref/itb/parsers/world-5/hole.ts', 'ref/arb/mysite/consts/caverns/caves/the_jar.py', 'ref/itb/data/website-data/holesInfo.json'],
    steps: [
      { id: 'smallest', when: 'weekly', minutes: 10, show(x) {
        if (!tomeOpen(x, 83) || !x.s.Holes) return null;
        const f = FAMILY.filter(([, , c]) => cavern(x, c)).map(([n, at]) => { const v = x.list(x.s.Holes[9]).slice(at, at + 10).map((q) => x.num(q)); return `${n}: ${v.reduce((t, q) => t + Math.max(0, Math.ceil(x.lavaLog(q))), 0)} digits, ${v.filter((q) => q > 0).length} of 10 types held`; });
        return f.length ? { do: 'In the Caverns, work on the resource types you have least of or have not started.', detail: f.join('. ') + '.' } : null;
      } },
      { id: 'jars', when: 'daily', minutes: 5, show(x) {
        if (!tomeOpen(x, 83) || !cavern(x, 10)) return null;
        const v = RUPIES.map((r, i) => hole(x, 9, 20 + i)), i = v.findIndex((q) => q <= 0), types = hole(x, 11, 37);
        if (i < 0) {
          const lo = v.indexOf(Math.min(...v));
          return { do: `Break ${JARS[RUPIES[lo][1]]} Jars in The Jar (Caverns) for more ${RUPIES[lo][0]} rupies.`, detail: `Every rupie type is found; ${RUPIES[lo][0]} is the smallest pile (${x.fmt(v[lo])}).` };
        }
        const [n, jar, th] = RUPIES[i];
        if (jar > types) return { do: `Unlock the ${JARS[jar]} Jar in The Jar (Caverns) to find ${n} rupies.`, detail: `Jars unlocked up to ${JARS[types]}. A new jar is paid in ${RUPIES[types][0]} rupies; you hold ${x.fmt(v[types])}.` };
        return { do: `Break ${JARS[jar]} Jars in The Jar (Caverns) for the next rupie, ${n}.`, detail: th ? `It needs ${x.fmt(th)} ${RUPIES[i - 1][0]} rupies owned; you have ${x.fmt(v[i - 1])}.` : 'It drops from that jar with no extra requirement.' };
      } },
      { id: 'harp', when: 'daily', minutes: 3, show(x) {
        if (!tomeOpen(x, 83) || !cavern(x, 5)) return null;
        const known = Math.min(10, hole(x, 11, 20) + 1), v = Array.from({ length: known }, (_, i) => hole(x, 9, 10 + i)), lo = v.indexOf(Math.min(...v));
        return { do: 'Retune The Harp (Caverns) to the note with the smallest pile and spend harp power on it.', detail: `Note ${lo + 1} of ${known} is lowest (${x.fmt(v[lo])}). Harp power held: ${x.fmt(hole(x, 11, 22))}.` };
      } },
      { id: 'wish', when: 'daily', minutes: 2, show(x) { return tomeOpen(x, 83) ? wish(x, 7, 'Infinite Resources', 'It multiplies well, harp, jar and fountain gains.') : null; } },
    ],
  },
  {
    id: 'tome:92', name: 'Total Resource Layers Destroyed', kind: 'tome', leverage: 3, effort: 3,
    why: 'Breaking layers is a Tome row of its own and also how the skilling caverns pay opals.',
    leverageReason: 'One habit moves two Tome rows, and the opals feed villagers.',
    mistakes: ['Keeping all skillers in one cavern: its next layer costs 2.2x more each time.'],
    sources: ['ref/itb/parsers/world-5/caverns/motherlode.ts', 'ref/itb/data/website-data/holesInfo.json', 'ref/arb/mysite/models/caverns/caves/skilling_cavern.py'],
    steps: [
      { id: 'send', when: 'overnight', minutes: 10, show(x) {
        const l = layers(x).sort((a, b) => a.t === 3 ? 1 : b.t === 3 ? -1 : a.lv - b.lv);
        if (!tomeOpen(x, 92) || !l.length) return null;
        const used = new Set(), pick = l.map((c) => { const b = best(x, c.skill, used); if (b) used.add(b.i); return b && `${b.name} (${c.act} ${b.lv(c.skill)}) in ${c.name}`; }).filter(Boolean);
        return { do: 'Send your top skillers to the layer caverns.', detail: `By level: ${pack(pick, 160)}. Use skilling presets.` };
      } },
      { id: 'efficiency', when: 'once', minutes: 10, show(x) {
        const l = layers(x);
        return tomeOpen(x, 92) && l.length ? { do: "Compare each skiller's efficiency with the figure the layer cavern shows.", detail: `Aim for: ${pack(l.map((c) => `${c.name} ${x.fmt(c.eff)} ${c.act}`), 150)}. It grows 1.8x per layer.` } : null;
      } },
      { id: 'break', when: 'daily', minutes: 4, show(x) {
        const l = layers(x), left = 6 - x.num(x.o[318]), full = l.filter((c) => c.have >= c.req);
        return tomeOpen(x, 92) && l.length && left > 0 ? { do: 'Visit the layer caverns and break every bar that is full.', detail: `${left} of 6 breaks left today.${full.length ? ` Full for sure: ${full.map((c) => c.name).join(', ')}.` : ''} All layer caverns share the daily limit.` } : null;
      } },
      { id: 'balance', when: 'weekly', minutes: 5, show(x) {
        const l = layers(x).filter((c) => c.t < 3).sort((a, b) => a.lv - b.lv);
        return tomeOpen(x, 92) && l.length > 1 && l[0].lv < l[l.length - 1].lv ? { do: `Favour ${l[0].name}: it has the fewest layers, so its next one is cheapest.`, detail: `${l.map((c) => `${c.name} ${c.lv}`).join(', ')}. The need grows 2.2x per layer inside each cavern.` } : null;
      } },
    ],
  },
  {
    id: 'tome:93', name: 'Total Opals Found', kind: 'tome', leverage: 3, effort: 3,
    why: 'Opals are a Tome row and the currency that speeds up villagers.',
    leverageReason: 'Opals invested in villagers speed the levels that open more cavern upgrades, on top of the Tome row.',
    mistakes: ['Hoarding torches for one perfect search.', 'Farming the same monument for opals: its chance halves with each opal it already gave.'],
    sources: ['ref/arb/mysite/models/caverns/caves', 'ref/itb/parsers/world-5/caverns'],
    steps: [
      { id: 'well', when: 'daily', minutes: 2, show(x) {
        if (!tomeOpen(x, 93) || !cavern(x, 0)) return null;
        const n = hole(x, 11, 9), cost = n === 1 ? 6 : n === 2 ? 60 : (1 + 3 * n + n * n) * Math.pow(3.5 + n / 10, n), have = Math.max(0, hole(x, 9, 0));
        return have >= cost ? { do: 'Trade Gravel for an opal at The Well (Caverns).', detail: `${x.fmt(have)} Gravel, the trade costs ${x.fmt(cost)}.` } : have >= cost * 0.05 ? { do: 'Have buckets on Gravel in The Well (Caverns) until you can pay the next opal trade.', detail: `${x.fmt(have)} of ${x.fmt(cost)} Gravel.` } : null;
      } },
      { id: 'fountain', when: 'daily', minutes: 2, show(x) {
        if (!tomeOpen(x, 93) || !cavern(x, 15)) return null;
        const n = hole(x, 7, 15), cost = 100 * Math.pow(1 + n, 1.5) * Math.pow(4.8, n), have = hole(x, 9, 30 + Math.min(9, Math.floor(n / 5)));
        return have >= cost ? { do: 'Buy the coin opal at the Fountain (Caverns).', detail: `${x.fmt(have)} coins of the right type, it costs ${x.fmt(cost)}.` } : null;
      } },
      { id: 'bell', when: 'daily', minutes: 2, show(x) {
        if (!tomeOpen(x, 93) || !cavern(x, 4)) return null;
        const n = hole(x, 18, 3), req = (10 + 10 * n + Math.pow(n, 2.5)) * Math.pow(1.75, n), have = hole(x, 18, 2);
        return have >= req ? { do: 'Ping The Bell (Caverns) for an instant opal.', detail: `Ping bar ${x.fmt(have)} of ${x.fmt(req)}.` } : { do: hole(x, 11, 19) === 1 ? 'Keep Ping selected at The Bell (Caverns) until its bar is full, then ping for an opal.' : 'Select Ping at The Bell (Caverns) when you want its next opal.', detail: `Ping bar ${x.fmt(have)} of ${x.fmt(req)}${hole(x, 11, 19) === 1 ? ', and Ping is selected now' : '; only the selected action charges, and it is not Ping now'}.` };
      } },
      { id: 'temple', when: 'daily', minutes: 3, show(x) {
        const il = hole(x, 11, 57), cost = 3 * Math.pow(1.075, il) + il, t = hole(x, 11, 56), spend = Math.max(5, t / 4);
        if (!tomeOpen(x, 93) || !cavern(x, 14) || t < 5) return null;
        if (t >= cost) return { do: `In The Temple (Caverns), buy Illuminate${t - cost >= 5 ? ', then Search for the Centurion' : ''}.`, detail: `${x.fmt(t)} torches, Illuminate costs ${x.fmt(cost)} and raises the odds of every later search. A search spends 25% of your torches (minimum 5).` };
        const ch = Math.min(1, 0.05 * (1 + il / 10) * Math.pow(0.7, hole(x, 11, 55)) * Math.log2(spend));
        return { do: 'In The Temple (Caverns), Search for the Centurion.', detail: `A search spends ${x.fmt(spend)} of ${x.fmt(t)} torches for about a ${(100 * ch).toFixed(1)}% chance. Saving helps only with the logarithm of torches.` };
      } },
      { id: 'den', when: 'weekly', minutes: 10, show(x) {
        const n = hole(x, 7, 2), need = 12 * (150 + (30 + n) * n) * Math.pow(1.5, n);
        return tomeOpen(x, 93) && cavern(x, 2) && hole(x, 11, 8) < need ? { do: 'Retry The Dawg Den (Caverns) with your strongest active build when your damage has grown.', detail: `Best score ${x.fmt(hole(x, 11, 8))}; the next opal is at ${x.fmt(need)}.` } : null;
      } },
      { id: 'grotto', when: 'overnight', minutes: 5, show(x) {
        if (!tomeOpen(x, 93) || !cavern(x, 8)) return null;
        const n = hole(x, 11, 26), need = 5e3 * Math.pow(3.4, n), have = hole(x, 11, 27);
        return have >= need ? { do: 'Challenge the Monarch in The Grotto (Caverns): the kill count is met.', detail: `Monarch HP is about ${x.fmt(1e11 * Math.pow(7.5, n))}.` } : { do: 'Let one character kill Gloomie Mushrooms in The Grotto (Caverns).', detail: `${x.fmt(have)} of ${x.fmt(need)} kills to challenge the Monarch. The need grows 3.4x per win.` };
      } },
      { id: 'lamp', when: 'daily', minutes: 2, show(x) { return tomeOpen(x, 93) ? wish(x, 2, 'an opal', 'The price climbs with every opal wished.') : null; } },
      { id: 'gambit', when: 'daily', minutes: 5, show(x) {
        const n = hole(x, 7, 13);
        return tomeOpen(x, 93) && cavern(x, 13) && hole(x, 11, 64) === 0 ? { do: "Use the daily Gambit attempt (Caverns): it was unused when this save was taken.", detail: `${n} Gambit opals so far; the next comes at ${x.fmt(Math.pow(10, n + 1))} total points if that bonus is unlocked.` } : null;
      } },
      { id: 'small', when: 'daily', minutes: 4, show(x) {
        const t = [cavern(x, 10) && `Tall Jars (${hole(x, 7, 10)} opals so far)`, cavern(x, 5) && `the opal string on The Harp (${hole(x, 7, 5)})`].filter(Boolean);
        return tomeOpen(x, 93) && t.length ? { do: 'Take the small opal chances in the Caverns: the opal jar and the opal string.', detail: `${t.join(' and ')}. Each opal found in a cavern lowers that cavern's odds.` } : null;
      } },
      { id: 'monuments', when: 'weekly', minutes: 10, show(x) {
        const m = [['Bravery', 3], ['Justice', 9], ['Wisdom', 12]].filter(([, c]) => cavern(x, c)).map(([n, c]) => [n, hole(x, 7, c)]).sort((a, b) => a[1] - b[1]);
        return tomeOpen(x, 93) && m.length > 1 ? { do: `For monument opals (Caverns), play the Monument of ${m[0][0]} first: it has given the fewest.`, detail: `Opals so far: ${m.map(([n, v]) => `${n} ${v}`).join(', ')}. The chance halves with each opal a monument already gave.` } : null;
      } },
    ],
  },
  {
    id: 'tome:37', name: 'Total Best Wave in Worship', kind: 'tome', leverage: 2, effort: 3,
    why: 'Every wave on every totem counts the same, and waves feed the MSA Totalizer bonuses.',
    leverageReason: 'Each point takes active runs, but a later Equinox dream asks for high waves as well.',
    mistakes: ['Letting enemies slip past without a Voidinator hit on the W6 totem.'],
    sources: ['ref/itb/parsers/world-3/worship.ts', 'ref/itb/data/website-data/shared-data.json', 'https://gameslikefinder.com/article/idleon-tower-defence-setup-guide/'],
    steps: [
      { id: 'lowest', when: 'active', minutes: 20, show(x) {
        if (!tomeOpen(x, 37) || !Array.isArray(x.s.TotemInfo?.[0])) return null;
        const lv = x.maxOf(x.chars.map((c) => c.lv(9))), t = TOTEMS.map((n, i) => [n, x.num(x.s.TotemInfo[0][i]), i]).filter(([, , i]) => lv >= TOTEM_REQ[i] && (i < 6 || skilled(i === 6 ? 16 : 19)(x))).sort((a, b) => a[1] - b[1]).slice(0, 4);
        return t.length ? { do: 'In Worship (W3), push the lowest totems first: every wave counts the same.', detail: `Lowest best waves: ${pack(t.map(([n, v]) => `${n} ${v}`), 170)}.` } : null;
      } },
      { id: 'pufferblob', when: 'active', minutes: 20, show(x) {
        if (!tomeOpen(x, 37) || !Array.isArray(x.s.TotemInfo?.[0]) || x.num(x.s.TotemInfo[0][7]) > 0 || !skilled(19)(x)) return null;
        const c = x.chars.filter((p) => p.lv(9) >= 100).sort((a, b) => b.lv(9) - a.lv(9));
        return c.length ? { do: 'Start the Pufferblob totem (W7) with a Worship 100+ character.', detail: `Candidates: ${pack(c.map((p) => `${p.name} ${p.lv(9)}`), 90)}. It needs 1,000 charge and 2.5M worship efficiency.` } : null;
      } },
      { id: 'towers', when: 'weekly', minutes: 5, show(x) {
        if (!tomeOpen(x, 37) || !x.s.Tower) return null;
        const t = Array.from({ length: 9 }, (_, i) => [x.C.towers[9 + i].name, x.num(x.s.Tower[9 + i])]).sort((a, b) => a[1] - b[1]).slice(0, 3);
        return { do: 'Level wizard towers in Construction and Slow Roast Wiz in Equinox before spending charge.', detail: `Lowest towers: ${t.map(([n, v]) => `${n} ${v}`).join(', ')}. Slow Roast Wiz LV ${x.num(x.s.Dream?.[7])}. Skip a tower that is at its cap.` };
      } },
      { id: 'play', when: 'active', minutes: 20, show(x) {
        return tomeOpen(x, 37) && x.num(x.s.Tower?.[17]) > 0 && x.num(x.s.Dream?.[7]) > 0 ? { do: 'In Worship, put Voidinator near the portal, rush to the boss wave, then let Slow Roast Wiz stack.', detail: 'On Pufferblob stall on the rear platform, use a high Party Starter for range and Stormcallers if enemies survive at low HP.' } : null;
      } },
    ],
  },
  {
    id: 'dungeons', name: 'Dungeons (boosted runs, flurbos, final bosses)', kind: 'system', leverage: 3, effort: 4,
    why: 'Dungeons pay flurbos and credits, hold several Equinox dreams and give permanent damage achievements.',
    leverageReason: 'It unblocks Equinox and damage achievements, but the final bosses may need weeks of dungeon power.',
    mistakes: ['Using boosted runs one at a time outside Happy Hour.', 'Spending flurbos on rings and keychains while the five-maxed-stats dream is open.', 'Skipping a skull statue: without a 100% pass the next difficulty does not open.'],
    sources: ['ref/itb/parsers/dungeons.ts', 'ref/itb/components/account/Misc/Dungeons/Upgrades.js', 'https://www.digitaltq.com/wiki/idleon/dungeons', 'https://www.digitaltq.com/wiki/idleon/crypt-of-snakenhotep-world2-dungeon', 'https://gameslikefinder.com/article/idleon-party-dungeons-guide/'],
    steps: [
      { id: 'credits', when: 'once', minutes: 10, show(x) {
        if (!dungeonsOpen(x)) return null;
        const all = ['Max HP', 'Max MP', 'Base Damage', 'Total Dmg', 'Crit Chance', 'Move Speed', 'Block Chance', 'Drop Rarity'].map((n, i) => { const lv = x.num(x.s.DungUpg[1][i]); return { n, lv, c: creditCost(lv) }; });
        const low = all.filter((s) => s.lv < 50).sort((a, b) => a.c - b.c), u = low.length ? low : all.filter((s) => s.lv < 100).sort((a, b) => a.c - b.c), have = x.num(x.o[72]);
        return u.length && have >= u[0].c ? { do: low.length ? 'Spend dungeon credits on the passive stats that are below 50 (Dungeon menu).' : 'Spend dungeon credits on the cheapest passive stats (Dungeon menu).', detail: `${x.fmt(have)} credits. Level and next cost: ${pack(u.map((s) => `${s.n} ${s.lv} (${x.fmt(s.c)})`), 150)}.` } : null;
      } },
      { id: 'trait', when: 'once', minutes: 2, show(x) {
        if (!dungeonsOpen(x) || !Array.isArray(x.s.DungUpg[2])) return null;
        const G = [[5, 0, 3, 'Beginner'], [10, 3, 3, 'Kinda Cool'], [15, 6, 4, 'Strategery'], [20, 10, 2, 'Da Cred'], [25, 12, 4, 'Drop Drip'], [30, 16, 3, 'Cash Money'], [35, 19, 3, 'ChOiIiCe'], [40, 22, 2, 'Royale'], [50, 24, 4, 'Endothelium']];
        const rank = x.num(x.tome(17)?.q), sel = x.s.DungUpg[2].map((v) => x.num(v, -1)), open = G.filter(([r, a, n]) => rank >= r && !sel.some((v) => v >= a && v < a + n)), next = G.find(([r]) => r === rank + 1);
        return open.length ? { do: `Pick a dungeon trait in: ${open.map((g) => g[3]).join(', ')}.`, detail: `Dungeon rank ${rank} allows it and none is chosen.` } : next ? { do: `Earn one more dungeon rank: the ${next[3]} trait opens at rank ${next[0]}.`, detail: `Dungeon rank ${rank} now.` } : null;
      } },
      { id: 'boosted', when: 'weekly', minutes: 60, show(x) {
        const n = x.num(x.o[76]);
        return dungeonsOpen(x) && n >= 20 ? { do: 'Use boosted dungeon runs in Happy Hour, 20 in one go, in the dungeon you clear most reliably.', detail: `${x.fmt(n)} boosted runs banked. Use the dungeon card set and the Da Cred trait for credits or flurbos.` } : null;
      } },
      { id: 'tissue', when: 'weekly', minutes: 2, show(x) {
        const id = x.C.prayers.findIndex((p) => p.name === 'Vacuous Tissue'), worn = x.chars.some((c) => x.list(x.s[`Prayers_${c.i}`]).some((p) => x.num(p, -1) === id));
        return dungeonsOpen(x) && !worn && x.num(x.o[76]) >= 40 && prayer(x, 'Vacuous Tissue') >= 1 ? { do: 'Equip the Vacuous Tissue prayer for boosted dungeon runs.', detail: `+100% credits and flurbos, but each run uses two passes. Boosted runs banked: ${x.fmt(x.o[76])}.` } : null;
      } },
      { id: 'flurbo', when: 'weekly', minutes: 3, show(x) { const p = isOpen(x, 7) ? null : flurboPlan(x); return p?.want.length && x.num(x.o[73]) >= flurboCost(p.want[0].lv) ? flurboStep(x) : null; } },
      { id: 'snake', when: 'active', minutes: 40, show(x) {
        return dungeonsOpen(x) && isOpen(x, 14) ? { do: 'Attempt Snakenhotep from Heaty Hole (Yum-Yum Desert), breaking every skull statue or tombstone.', detail: 'Each set of five rooms needs a 100% pass to open the next boss. The mining room wants a Platinum, later a Void Pickaxe.' } : null;
      } },
      { id: 'glac', when: 'active', minutes: 40, show(x) {
        if (!dungeonsOpen(x)) return null;
        const a = x.C.ach.map((r, i) => [String(r[2]), i]).filter(([d]) => /Glaciaxus/i.test(d)), open = a.filter(([, i]) => x.num(x.s.AchieveReg?.[i]) !== -1).length;
        return open || isOpen(x, 19) ? { do: 'Attempt Glaciaxus (Glacial Basement, W3), lowest open difficulty first.', detail: `${a.length ? `${open} of ${a.length} Glaciaxus achievements are still open. ` : ''}Follow the job text inside each room.` } : null;
      } },
    ],
  },
  {
    id: 'breeding-arena', name: 'Breeding arena waves 175 and 200', kind: 'system', leverage: 3, effort: 3,
    why: 'Arena waves pay permanent account bonuses: wave 175 doubles monster cash and wave 200 gives 1.40x total damage.',
    leverageReason: 'The bonuses are flat multipliers you earn once, but the power needed for 200 is not published.',
    mistakes: ['Stopping after wave 175: the damage bonus is at wave 200.', 'Expecting the Crucible right after 200: it also needs a Luminous Menagerie unlock.'],
    sources: ['ref/itb/data/website-data/shared-data.json', 'ref/itb/data/website-data/petStats.json', 'ref/arb/mysite/w4/breeding.py', 'ref/itb/parsers/world-4/breeding.ts', 'https://gameslikefinder.com/article/idleon-breeding-guide/'],
    steps: [
      { id: 'team', when: 'once', minutes: 10, show(x) {
        const w = x.num(x.o[89]);
        return w >= 125 && w < 200 ? { do: 'Build the 6-mob arena team, left to right: Rattler, Defender, Looter, Refiller, Badumdum, Borger.', detail: `Best wave ${w}. Your strongest of each: ${arenaPower(x).map((g) => `${g.n} ${g.p ? x.fmt(g.p) : 'none'}`).join(', ')}.` } : null;
      } },
      { id: 'breed', when: 'overnight', minutes: 10, show(x) {
        const w = x.num(x.o[89]);
        if (w < 125 || w >= 200) return null;
        const t = arenaPower(x).sort((a, b) => a.p - b.p).slice(0, 2);
        return { do: `Breed stronger arena mobs (W4 Breeding), weakest gene first: ${t.map((g) => g.n).join(', then ')}.`, detail: `${t.map((g) => `${g.n} (${g.p ? x.fmt(g.p) : 'none'}) from ${g.from}`).join('; ')}. Your best mob of any gene has ${x.fmt(x.tome(46)?.q)} power.` };
      } },
      { id: 'attempt', when: 'active', minutes: 20, show(x) {
        const w = x.num(x.o[89]), next = [2, 5, 8, 12, 15, 20, 25, 35, 50, 65, 80, 100, 125, 150, 175, 200].find((v) => v > w), sp = talent(x, 370);
        return w && next ? { do: `Attempt the Mob Arena (W4) for wave ${next}${sp ? ', with repeats during the Arena Spirit talent' : ''}.`, detail: `Best wave ${w}.${sp ? ` Arena Spirit is LV ${sp}: unlimited entries while it lasts.` : ''} Random abilities make results vary between attempts.` } : null;
      } },
      { id: 'round-100', when: 'active', minutes: 5, show(x) {
        const r = tomeOpen(x, 47);
        return r && r.q > 0 && x.num(x.o[220]) > 0 && x.num(x.o[89]) >= 100 ? { do: 'Watch your round-100 time on full Mob Arena attempts.', detail: `Record ${x.fmt(r.q)} seconds; ${r.left} Tome points left in that row.` } : null;
      } },
    ],
  },
  {
    id: 'tottoise', name: 'Tottoise', kind: 'system', leverage: 1, effort: 4,
    why: 'Tottoise is the shiny form of the W6 trap critter. Its Tome curve flattens fast; the one concrete use found is a lab jewel.',
    leverageReason: 'Past a small stock every further point needs many times more, so only the jewel is worth aiming for.',
    mistakes: ['Spending active time to farm Tottoise for Tome points.'],
    sources: ['ref/itb/data/website-data/shared-data.json'],
    steps: [
      { id: 'jewel', when: 'once', minutes: 3, show(x) {
        if (!Array.isArray(x.s.Lab?.[14]) || x.num(x.s.Lab[14][20]) === 1 || !x.s.Meals) return null;
        const t = [['Tottoise', x.own('Critter11A').chest, 5e3], ['Bill Jack Pep', x.num(x.s.Meals[2]?.[62]), 1e8], ['Lullaby Airway spice', x.num(x.s.Meals[3]?.[22]), 1e4]];
        return t[0][1] > 0 ? { do: t.every(([, a, b]) => a >= b) ? 'Buy the Pure Opal Rhombol jewel in the Lab (W4).' : 'Gather the rest of the Pure Opal Rhombol jewel cost (Lab, W4).', detail: `${t.map(([n, a, b]) => `${n} ${x.fmt(Math.max(0, a))}/${x.fmt(b)}`).join(', ')}. It strengthens all Crop Depot bonuses.` } : null;
      } },
      { id: 'traps', when: 'overnight', minutes: 3, show(x) {
        const have = x.own('Critter11A').chest;
        return Array.isArray(x.s.Lab?.[14]) && x.num(x.s.Lab[14][20]) !== 1 && have < 5e3 && x.own('Critter11').total > 0 ? { do: 'Keep W6 critter traps running on a free trapping character with Shiny Snitch equipped.', detail: `${x.fmt(have)} of 5K Tottoise. That spot asks for 10M trapping efficiency and has the lowest shiny chance.` } : null;
      } },
    ],
  },
];
