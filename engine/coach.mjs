// Turns a save (plus older saves) into a ranked to-do list. Every action states the numbers it came from.
import { num, sum, list, maxOf } from './parse.mjs';
import { worldKills, STAGES, skull } from './ladders.mjs';
import { context } from './context.mjs';
import { gemPlan } from './boards/acct.mjs';
import * as world from './world.mjs';
import { gearUps } from './gear.mjs';

const fmt = (v) => {
  v = num(v);
  if (Math.abs(v) < 1000) return String(+v.toFixed(v % 1 ? 1 : 0));
  const u = ['', 'K', 'M', 'B', 'T', 'Q', 'QQ', 'QQQ'];
  const e = Math.floor(Math.log10(Math.abs(v)) / 3);
  return e < u.length ? +(v / 10 ** (3 * e)).toFixed(2) + u[e] : v.toExponential(2);
};
export { fmt };

export function owned(s) {
  const out = {};
  const put = (n, q, where) => { if (!n || n === 'Blank' || n === 'LockedInvSpace') return; const r = (out[n] ||= { total: 0, loose: 0, chest: 0, worn: 0 }); r.total += num(q); r[where] += num(q); };
  list(s.ChestOrder).forEach((n, i) => put(n, s.ChestQuantity?.[i], 'chest'));
  for (let c = 0; c < s.charCount; c++) {
    list(s[`InventoryOrder_${c}`]).forEach((n, i) => put(n, s[`ItemQTY_${c}`]?.[i], 'loose'));
    list(s[`EquipOrder_${c}`]?.[2]).forEach((n, i) => put(n, s[`EquipQTY_${c}`]?.[2]?.[i], 'worn'));
  }
  return out;
}

export const LORE = [['Scoundrel Pommsie', 'Pebblecove', '50', 15], ['Esquire Numbo', 'Sedimeadow', '15K', 50], ['Sentinelbot 447', 'Rustbelt', '200K', 250], ['Greg', 'Blushpit', '200M', 500], ['Blind Gallopera', 'Chucklemire', '200B', 800], ['Esquire Skuumbus', 'Lunarheim', '80Q', 1000], ['Mister Jazzie', 'Bizarrio', '20QQ', 1100], ['Bah Dazzul', 'Glitter End', '13QQQ', 1800], ['Scoutpost boss', 'Scoutpost', '1e25', 2000], ['Exiled Throne boss', 'Exiled Throne', '3e32', 3000]];

// Curated achievements worth the detour: the reward is a permanent account bonus.
const GOOD_ACH = ['Two-Time Savior', 'Two Desserts!', 'Science Post Doc', 'Doctor Repellant', 'Beanstacker Prodigy', 'Crop Flooding', 'Big Time Land Owner', 'Leet Lanterns', 'Tomb Completionist', 'Boss Defeated', 'Manager Defeated', 'Kingpin Defeated', 'Dungeon Wallop', 'Just Passing By', 'Spectre Stars', 'Big Big Hampter', 'Legumulucky', 'Straw Hat Stacking', 'Cob Enjoyer', 'Chemical Collector', 'Hug from Timmy', 'Yellow Belt', 'Major Overgrowth'];

// Tome rows that are one-off attempts and grow with account power.
const RECORDS = [9, 12, 14, 18, 20, 27, 28, 29, 30, 36, 37, 47, 53, 54, 56, 75, 78, 79, 82, 87, 88, 89, 90, 91, 94, 96, 98, 100, 101, 102, 110];

// the world an action belongs to: before that world is open it is noise. Everything else is open from the start.
const WORLD_OF = { vials: 2, 'vials-max': 2, bubbles: 2, dungeon: 2, keys: 2, statueup: 4, 'dn-100': 3, 'dn-1b': 3, equinox: 3, pray: 3, arena: 4, beanstalk: 6, 'beanstalk-dep': 6, 'beanstalk-soon': 6, emperor: 6, lore: 7, grid: 7, zenith: 7 };

export function coach({ s, C, tome, ladders, old, far = 7 }) {
  const o = s.opt, A = [];
  const own = owned(s);
  // kind: now (minutes) | week (some setup) | project (long); score sorts within the list
  const add = (id, kind, score, system, title, why, steps, data) => A.push({ id, kind, score, system, title, why, steps: steps || [], data: data || [] });

  // ---- one rung from a promotion: tiny missing amounts
  for (const l of ladders) {
    if (l.open === false || !l.next || !l.missing.length) continue;
    const gap = maxOf(l.missing.map((m) => 1 - m.cur / m.goal));
    if (gap <= 0.12 && l.missing.length <= 4 && !['equinox', 'starsigns'].includes(l.id))
      add('near-' + l.id, 'week', 72 - l.stage * 4, l.name, `${l.name}: almost at the next rung`, `You are at rung ${l.tier} of ${l.tiers} (${STAGES[l.stage]}) and only this is missing.`,
        l.missing.map((m) => `${m.label}: ${fmt(m.cur)} → ${fmt(m.goal)}`));
  }

  // ---- the two or three systems furthest behind
  const stageOf = (id) => ladders.find((l) => l.id === id)?.stage ?? 0;
  const reach = ladders.filter((l) => l.open !== false);
  const peers = reach.filter((l) => !l.done).sort((a, b) => a.stage - b.stage);
  const med = median(reach.map((l) => l.stage));
  const covered = ['vials', 'bubbles', 'deathnote', 'beanstalk', 'equinox'];
  for (const l of peers.filter((x) => x.stage <= med - 1 && !covered.includes(x.id) && (med - x.stage >= 2 || x.id === 'farming')))
    add('lag-' + l.id, 'project', 70 + (med - l.stage) * 9, l.name, `${l.name} is ${Math.round(med - l.stage)} stage${med - l.stage >= 2 ? 's' : ''} behind your account`, `${l.why} It sits at ${STAGES[l.stage]}, while your typical system is ${STAGES[Math.round(med)]}.`,
      [l.how, ...l.missing.slice(0, 6).map((m) => `${m.label}: ${fmt(m.cur)} → ${fmt(m.goal)}`)].filter(Boolean));

  // ---- paid-for stamp levels nobody bought
  const gap = [];
  ['combat', 'skills', 'misc'].forEach((k, g) => C.stamps[k].forEach((st, i) => { const d = num(s.StampLvM?.[g]?.[i]) - num(s.StampLv?.[g]?.[i]); if (d > 0) gap.push([st.name, d]); }));
  if (gap.length) add('stampcoins', 'now', 64, 'Stamps', `${sum(gap.map((x) => x[1]))} stamp levels are already unlocked, just not bought`, 'The max level is paid for. These only cost coins.', gap.sort((a, b) => b[1] - a[1]).map(([n, d]) => `${n} +${d}`));

  // ---- idle characters
  const away = [];
  for (let c = 0; c < s.charCount; c++) { const h = (s.time / 1000 - num(s[`PTimeAway_${c}`]) * 1000) / 3600; if (h > 20) away.push([s.names[c], h]); }
  if (away.length) add('claim', 'now', 40, 'Characters', `${away.length} character${away.length === 1 ? ' has' : 's have'} 20+ hours of unclaimed AFK`, 'Unclaimed time does not feed Tome AFK hours, daily kills or item pickups until you log in.', away.map(([n, h]) => `${n}: ${h.toFixed(0)}h`));

  // ---- beanstalk
  const bs = list(s.Ninja?.[104]), jade = String(s.Ninja?.[102]?.[9] || ''), open3 = jade.includes('a') + jade.includes('b') + (num(o[475]) >= 1), dep = [], soon = [];
  C.goldFoods.slice(0, 17).forEach((raw, i) => {
    const lv = num(bs[i]), need = [1e4, 1e5, 1e6][lv], h = own[raw] || { total: 0, worn: 0, chest: 0, loose: 0 }, nm = C.itemNames[raw] || raw;
    if (!need || lv >= open3) return;
    const line = `${nm}: ${fmt(h.total)} owned (${fmt(h.chest + h.loose)} loose, ${fmt(h.worn)} equipped as food), need ${fmt(need)}`;
    if (h.total >= need) dep.push([line, need]); else if (h.total >= need * 0.25) soon.push(line);
  });
  if (dep.length) add('beanstalk-dep', 'now', 90, 'Golden food beanstalk', `You can deposit ${dep.length} golden food${dep.length > 1 ? 's' : ''} right now`, 'A deposit applies to every character forever, without a food slot.', [...dep.map((d) => d[0]), 'Unequip the food on the character that holds it, then give it to the Beanstalk in Sneaking.']);
  if (soon.length) add('beanstalk-soon', 'week', 45, 'Golden food beanstalk', `Golden foods over a quarter of the way: ${soon.length}`, 'Keep stacking these instead of eating them.', soon);

  // ---- death note
  const wk = worldKills(s, C), low = wk.slice(0, 6).flatMap((w, i) => w.filter((m) => m.kills > 0 && m.kills < 1e8).map((m) => ({ ...m, w: i + 1 })));
  if (low.length) add('dn-100', 'week', 80, 'Death Note', `W1-W6 mobs under 100M kills: ${low.length}`, 'Reaching 100M raises a mob to skull rank 10. The closest ones are listed first.', low.sort((a, b) => b.kills - a.kills).map((m) => `W${m.w} ${m.name}: ${fmt(m.kills)}, ${fmt(1e8 - m.kills)} to go for +${10 - skull(m.kills)} points`));
  const ecl = wk.slice(0, 6).flatMap((w, i) => w.filter((m) => m.kills >= 1e8 && m.kills < 1e9).map((m) => ({ ...m, w: i + 1 })));
  if (ecl.length) add('dn-1b', 'project', 50, 'Death Note', `Mobs between 100M and 1B (Eclipse skull): ${ecl.length}`, 'An Eclipse skull is worth 20 multikill points against 10.', ecl.sort((a, b) => b.kills - a.kills).map((m) => `W${m.w} ${m.name}: ${fmt(m.kills)} / 1B`));

  // ---- vials
  const vl = list(s.CauldronInfo?.[4]).slice(0, C.vials.length), locked = C.vials.map((v, i) => ({ ...v, lv: num(vl[i]) })).filter((v) => !v.lv);
  const near = C.vials.map((v, i) => ({ ...v, lv: num(vl[i]) })).filter((v) => v.lv >= 11 && v.lv < 13);
  const byName = Object.fromEntries(Object.entries(own).map(([k, v]) => [C.itemNames[k] || k, v.total]));
  const canRoll = locked.filter((v) => (byName[v.item] || 0) > 0);
  if (locked.length) add('vials', 'week', 86, 'Alchemy vials', `${locked.length} of ${C.vials.length} vials are still locked`, `Unlock count places this system at ${STAGES[stageOf('vials')]}, against ${STAGES[Math.round(med)]} for your typical system. ${Math.max(0, num(s.CauldronP2W?.[5]?.[0]))} of ${3 + num(s.CauldronP2W?.[2]?.[0])} daily attempts were left when this save was taken.`, canRoll.length ? ['You own the ingredient for these, so roll them:', ...canRoll.map((v) => `${v.name} (${v.item})`), ...(locked.length - canRoll.length ? [`${locked.length - canRoll.length} more need an item you do not hold: ${locked.filter((v) => !canRoll.includes(v)).slice(0, 12).map((v) => v.item).join(', ')}`] : [])] : locked.map((v) => `${v.name}: find ${v.item} first`));
  if (near.length) add('vials-max', 'week', 48, 'Alchemy vials', `Vials 1-2 levels from max: ${near.length}`, 'Maxing a vial also boosts every other vial through the rift bonus.', near.map((v) => `${v.name} ${v.lv}/13 (${v.item})`));

  // ---- equinox: only the first five open clouds progress
  const open = C.clouds.map((c, i) => ({ ...c, i, cur: s.WeeklyBoss?.['d_' + i] })).filter((c) => num(c.cur) !== -1 && (c.i < 36 || num(s.Research?.[0]?.[86]) >= 1)).slice(0, Math.min(5, num(s.Dream?.[2], 5) || 5));
  if (open.length) add('equinox', 'week', 78, 'Equinox', `Your open dreams: ${open.length} (nothing else in Equinox can move until these do)`, 'The list only advances when an open dream finishes. Counts refresh when you open the Equinox screen.', open.map((c) => `${c.label} — ${fmt(c.cur)}/${fmt(c.goal)} → ${c.reward}`));

  // ---- dungeons
  const flur = list(s.DungUpg?.[5]), fm = flur.filter((x) => num(x) >= 50).length;
  const dungDream = open.filter((c) => /dungeon|snakenhotep|glaciaxus|flurbo/i.test(c.label)), dungAch = ['Boss Defeated', 'Manager Defeated', 'Kingpin Defeated', 'Dungeon Wallop'].filter((n) => { const i = C.ach.findIndex((a) => a[0] === n); return i >= 0 && num(s.AchieveReg?.[i]) !== -1; });
  if (num(o[76]) > 30 || (fm < 5 && num(o[73]) > 100))
    add('dungeon', 'week', dungDream.length ? 79 : 55, 'Dungeons', `${fmt(o[76])} boosted dungeon runs are sitting unused`, `Dungeon rank ${tome.rows[17].q}, ${fmt(o[73])} flurbos and ${fmt(o[72])} credits banked.${dungDream.length ? ` ${dungDream.length} of your open Equinox dreams need dungeons.` : ''}`,
      [...dungDream.map((c) => `Dream: ${c.label} (${fmt(c.cur)}/${fmt(c.goal)})`), ...C.flurbo.map((n, i) => [n, num(flur[i])]).filter((x) => x[1] < 50).sort((a, b) => b[1] - a[1]).slice(0, Math.max(1, 5 - fm)).map(([n, l]) => `Flurbo shop: ${n} ${l}/50`), ...(dungAch.length ? [`Open dungeon achievements: ${dungAch.join(', ')}`] : [])]);

  // ---- emperor, killroy, colosseum
  const emp = Math.round(1 - num(o[370])), empCap = 5 * (String(s.Ninja?.[102]?.[9] || '').includes('M') ? 1 : 0) + 6 * num(o[382]) + 5;
  const full = emp + 1 + num(o[382]) > empCap;
  if (emp > 1) add('emperor', 'now', full ? 81 : 60, 'Emperor', `${emp} Emperor attempts banked${full ? ', and the stack is full' : ''}`, `${full ? 'New daily attempts are being lost until you fight. ' : ''}${num(o[369])} kills so far. Every kill is a permanent Emperor bonus.`, ['Fight until it stops dying']);

  // ---- statue upgrades: 20,000 of a gold statue makes onyx, 1,000,000 of an onyx one makes zenith
  const stU = C.statues.map((st, i) => { const g = num(s.StuG?.[i]), need = i === 0 || num(o[69]) < 2 ? 0 : g === 1 ? 2e4 : g === 2 && num(o[69]) >= 3 ? 1e6 : 0, h = own['EquipmentStatues' + (i + 1)]; return { n: st.name, need, have: h ? h.chest + h.loose : 0, to: g === 1 ? 'onyx' : 'zenith' }; }).filter((x) => x.need && x.have >= x.need * 0.3).sort((a, b) => b.have / b.need - a.have / a.need);
  const ready = stU.filter((x) => x.have >= x.need);
  if (stU.length) add('statueup', ready.length ? 'now' : 'week', ready.length ? 88 : 57, 'Statues', ready.length ? `Statue upgrades ready: ${ready.length}` : `Statues close to the next grade: ${stU.length}`, 'Gather exactly 20,000 (onyx) or 1,000,000 (zenith) in one stack on one character, so stop depositing these levels for now.', stU.map((x) => `${x.n} → ${x.to}: ${fmt(x.have)} / ${fmt(x.need)}`));

  if (num(s.CYColosseumTickets) > 100) add('colo', 'week', 30, 'Colosseum', `${fmt(s.CYColosseumTickets)} Colosseum tickets unused`, 'Higher scores unlock bonus drops and Tome points.', ['One run per colosseum with your best active build']);
  const keys = list(s.CYKeysAll).map((k) => num(k));
  if (maxOf(keys) > 500) add('keys', 'week', 34, 'Boss keys', `${fmt(sum(keys))} boss keys unused`, 'Bosses drop cards, obols, trophies and statues your Slab still misses.', keys.map((k, i) => `${['Amarok', 'Efaunt', 'Chizoar', 'Troll', 'Kattlekruk', 'Emperor'][i] || 'World ' + (i + 1)}: ${fmt(k)}`).slice(0, 5));

  // ---- merits
  const mer = [];
  C.merits.slice(0, far).forEach((w, wi) => w.forEach((m, i) => { const pts = num(s.TaskZZ4?.[wi + 1]), lv = num(s.TaskZZ2?.[wi]?.[i]); if (m.cost && lv < m.max && pts >= m.cost && !/IDK/.test(m.d)) mer.push(`W${wi + 1}: ${m.d.replace(/ ?Descline2/, '').replace(/[{}]/g, 'X')} ${lv}/${m.max} (cost ${m.cost}, you have ${pts})`); }));
  if (mer.length) add('merits', 'now', 74, 'Merit shop', `Merit purchases you can afford: ${mer.length}`, 'Merit points do nothing while banked.', mer);

  // ---- bubbles under their breakpoints
  const bl = ladders.find((l) => l.id === 'bubbles');
  if (bl?.toNextStage.length) add('bubbles', 'week', 84, 'Alchemy bubbles', `Bubbles: ${bestTargets(bl.toNextStage).length} ${far < 6 ? 'levels worth aiming for next' : `targets to reach ${bl.nextStage}`}`, `Total Bubble LV still holds ${fmt(tome.rows[22].left)} Tome points${tome.rows.every((r) => r.locked || r.left <= tome.rows[22].left) ? ', more than any other row' : ''}. A concentrated push beats spreading levels.`, bestTargets(bl.toNextStage));

  // ---- spelunking lore boss
  const lore = list(s.Spelunk?.[0]).filter((x) => num(x) > 0).length;
  const spelunker = maxOf(Array.from({ length: s.charCount }, (_, c) => s[`Lv0_${c}`]?.[19])) > 0;
  if (s.Spelunk && spelunker && LORE[lore]) add('lore', 'week', 60, 'Spelunking', `Next lore boss: ${LORE[lore][0]} (${LORE[lore][1]})`, `Players report needing about ${LORE[lore][2]} POW and ${LORE[lore][3]}+ stamina. Treat it as a rough guide; your own POW is not in this check.`, ['Buy POW column upgrades at equal amber cost', 'Read the daily chapters (POW and amber) before every push', `Spelunking merit: Spelunking POW is at ${num(s.TaskZZ2?.[6]?.[0])}/15`]);

  // ---- research grid features that gate whole systems and Tome rows
  const g = list(s.Research?.[0]), rl = maxOf(Array.from({ length: s.charCount }, (_, c) => s[`Lv0_${c}`]?.[20]));
  const gi = (n) => C.grid.findIndex((x) => x.name === n);
  const gate = [['Sticker Depot', 'Farming stickers'], ['Rat King of Olde', 'Rat King crowns'], ['Equinox Nightmares', 'more Equinox dreams'], ['The Maw', 'a new Sailing island'], ['Transcendent Artifacts', 'the next artifact tier'], ['Polymer Refinery', 'a new Refinery step'], ['Tiny Cogs', 'Tiny Cogs in Construction']].filter(([n]) => gi(n) >= 0 && num(g[gi(n)]) === 0);
  const mile = 10 * (Math.floor(rl / 10) + 1);
  if (s.Research && rl > 0 && gate.length) add('grid', 'project', 58, 'Research', `Research LV ${rl}: grid squares that open something new, still closed: ${gate.length}`, 'These squares open whole features rather than adding a percentage.', [...gate.map(([n, w]) => `${n} → ${w}`), `Next research milestone: LV ${mile}`]);

  // ---- zenith
  const z = list(s.StuG).filter((x) => num(x) >= 3).length;
  const zc = C.zenith.map((m, i) => { const lv = num(s.Spelunk?.[45]?.[i]); return { ...m, lv, cost: m.x1 == null ? null : Math.floor(lv + m.x1 * Math.pow(m.x2, lv)) }; }).filter((m) => m.cost != null && m.lv < m.max && m.cost <= 15).sort((a, b) => a.cost - b.cost);
  if (z && zc.length) add('zenith', 'week', 62, 'Zenith statues', `Zenith Market upgrades at 15 clusters or less: ${zc.length}`, `You hold ${fmt(num(o[486]))} clusters and ${z} zenith statues. One cluster eats a full stack of 1,000,000 of one statue.`, [num(o[487]) ? 'Cluster farming is on, so full stacks become clusters instead of levels' : 'Cluster farming is off. On turns full stacks into clusters, off keeps them for statue levels: pick one on purpose', ...(own.Quest110 ? [`${fmt(own.Quest110.total)} clusters are sitting in storage, hand them in`] : []), ...zc.map((m) => `${m.name} ${m.lv}/${m.max}: next costs ${m.cost}`)]);

  // ---- arena
  if (s.Breeding && num(o[89]) < 200) add('arena', 'week', 63, 'Breeding arena', `Arena wave ${num(o[89])}: ${num(o[89]) < 175 ? 'wave 175 is 2x coins, ' : ''}wave 200 is 1.4x total damage`, 'A flat multiplier you can finish once with a stronger team, and the Crucible opens behind it.', [`Highest mob power: ${fmt(tome.rows[46].q)}`, 'Breed for power on your newest world, then rebuild the arena team']);

  // ---- achievements
  const ach = C.ach.map((a, i) => ({ n: a[0], q: a[1], d: a[2], r: a[3], cur: num(s.AchieveReg?.[i]) })).filter((a) => GOOD_ACH.includes(a.n) && a.cur !== -1);
  if (ach.length) add('ach', 'week', 52, 'Achievements', `Open achievements with permanent rewards: ${ach.length}`, 'Each of these gives an account bonus that stays.', ach.map((a) => `${a.n}: ${a.d.replace(/SECRET ACHIEVEMENT -+ /, '')} → ${a.r}`));

  // ---- gems
  // one order for the whole app: the Gem shop board's
  const buy = gemPlan({ ...context(s, C, tome, ladders), w: world }).map((g) => ({ n: g.name, t: g.tier, have: g.have, want: g.want, cost: g.cost }));
  if (buy.length) add('gems', buy.some((x) => x.t !== 'B' && x.cost <= num(s.GemsOwned)) ? 'now' : 'project', 36, 'Gem shop', `Next gem purchases (you have ${fmt(s.GemsOwned)})`, 'Same order as the Gem shop page: S, then A, then B.', buy.slice(0, 9).map((x) => `${x.t}: ${x.n} ${x.have}/${x.want} (${x.cost} gems)`));

  // ---- gear you can craft today with what is in storage
  const gu = gearUps(s).filter((g) => g.ready);
  if (gu.length) add('gear', 'now', gu.some((g) => g.slot === 'Weapon') ? 85 : 55, 'Gear', `Gear upgrades ready to craft: ${gu.length}`, 'The materials are already in storage. Craft at the anvil if the recipe is unlocked there, and compare stats before you swap.', gu.sort((a, b) => (b.slot === 'Weapon') - (a.slot === 'Weapon')).map((g) => `${g.who}: ${g.fromName} → ${g.toName} (${g.parts.map((p) => `${fmt(p.qty)} ${p.name}`).join(', ')})`));

  // ---- prayers equipped
  const noPray = s.names.slice(0, s.charCount).filter((_, c) => !list(s[`Prayers_${c}`]).some((p) => num(p, -1) >= 0));
  const emptyBar = /[iM]/.test(String(s.Gaming?.[12] || '')); // superbits that pay out every prayer while none is equipped
  if (noPray.length > 2 && !emptyBar) add('pray', 'now', 46, 'Prayers', `${noPray.length} of ${s.charCount} characters have no prayer equipped`, 'Check each curse before you equip one.', noPray);

  // ---- records that scale with your stats but were not retried
  if (old) {
    const days = Math.round((s.time - old.time) / 864e5);
    const flat = tome.rows.filter((r) => RECORDS.includes(r.i) && !r.locked && r.frac < 0.8 && old.tome.rows[r.i].q === r.q && r.left >= 40);
    if (flat.length) add('flat', 'week', 66, 'Tome', `Personal records unmoved for ${days} days: ${flat.length}`, 'These scale with your stats, so an old attempt is usually beatable now. One try each is enough.', flat.sort((a, b) => b.left - a.left).map((r) => `${r.name}: ${fmt(r.q)} (${r.left} points left)`));
  }
  return A.filter((a) => (WORLD_OF[a.id] || 0) <= far).sort((a, b) => b.score - a.score);
}

const median = (a) => { const b = [...a].sort((x, y) => x - y); return b[Math.floor(b.length / 2)]; };
function bestTargets(rs) {
  const m = new Map();
  for (const r of rs) { const x = m.get(r.label); if (!x || r.goal > x.goal) m.set(r.label, r); }
  return [...m.values()].sort((a, b) => a.goal - a.cur - (b.goal - b.cur)).map((r) => `${r.label}: ${fmt(r.cur)} → ${fmt(r.goal)}`);
}
export { bestTargets, skull };
