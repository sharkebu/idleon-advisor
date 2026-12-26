import { loadSave, num, list, sum } from './parse.mjs';
import { tome, SKILLS } from './tome.mjs';
import { ladders, STAGES } from './ladders.mjs';
import { coach, fmt, owned } from './coach.mjs';
import { track } from './progress.mjs';
import { road } from './goal.mjs';
import { context } from './context.mjs';
import { farOf } from './early.mjs';
import * as world from './world.mjs';

export { STAGES, fmt, SKILLS };

export const ENGINE_VERSION = 5;
const WEEK = 6.5 * 864e5, MONTH = 21 * 864e5;
const unnamed = (s) => !s.names[0] || s.names[0].startsWith('Character ');
// a system of a world nobody has been to is closed, whatever its keys in the save look like
function measure(s, C, cut) {
  const t = tome(s, C, cut), l = ladders(s, C), far = farOf({ ...context(s, C, t, l), w: world });
  for (const v of l) if ((v.world <= 7 ? v.world : 6) > far) v.open = false; // master classes start in World 6
  return { tome: t, ladders: l, far };
}

// The small, permanent record of one save: enough for charts and pace without keeping the save in memory.
export function summarise(id, json, C) {
  const s = loadSave(json), m = measure(s, C, s.servervars?.TomePct);
  return {
    id, time: s.time, total: m.tome.total, q: m.tome.rows.map((r) => r.q), stages: Object.fromEntries(m.ladders.map((l) => [l.id, l.stage])),
    names: unnamed(s) ? null : s.names, cut: s.servervars?.TomePct ?? null, companions: s.companions ?? null, track: track(s), road: road(s),
  };
}

// Which saves the report needs: the newest, the baseline (newest that is at least a week older, else the oldest)
// and the previous visit (newest from an earlier day).
export function pick(sums) {
  const l = [...sums].sort((a, b) => a.time - b.time), now = l.at(-1);
  if (!now) return {};
  const back = [...l].reverse();
  const base = back.find((x) => now.time - x.time > WEEK) || (l.length > 1 ? l[0] : null);
  const last = back.find((x) => now.time - x.time > 12 * 36e5) || null;
  const old = back.find((x) => now.time - x.time > MONTH) || (l.length > 1 ? l[0] : null);
  return { now, base, last, old };
}

// raws: [{ id, json }] any order. fb: values a save may lack (live reads carry no cutoffs or companions).
export function analyse(raws, C, fb = {}) {
  let saves = raws.map((r) => ({ id: r.id, s: loadSave(r.json) })).sort((a, b) => a.s.time - b.s.time);
  // same in-game moment saved twice: keep the last one
  saves = saves.filter((x, i) => i === saves.length - 1 || x.s.time !== saves[i + 1].s.time);
  const names = [...saves].reverse().find((x) => !unnamed(x.s))?.s.names || fb.names;
  if (names) saves.forEach((x) => { if (unnamed(x.s) && names.length >= x.s.charCount) x.s.names = names; });
  const cut = [...saves].reverse().map((x) => x.s.servervars?.TomePct).find(Boolean) || fb.cut;
  const comps = [...saves].reverse().map((x) => x.s.companions).find(Boolean) || fb.companions;
  const reports = saves.map(({ id, s }) => {
    s.companions ||= comps;
    return { id, time: s.time, ...measure(s, C, cut), s };
  });
  const now = reports.at(-1), back = [...reports].reverse();
  const prev = back.find((r) => now.time - r.time > WEEK) || (reports.length > 1 ? reports[0] : null);
  const last = back.find((r) => now.time - r.time > 12 * 36e5) || null;
  const old = back.find((r) => now.time - r.time > MONTH) || (reports.length > 1 && now.time - reports[0].time > 10 * 864e5 ? reports[0] : null);
  const run = (r, p) => coach({ far: r.far, s: r.s, C, tome: r.tome, ladders: r.ladders, old: p });
  return { reports, now, prev, last, actions: run(now, old), lastActions: last ? run(last, null) : null, characters: characters(now.s, prev?.s, C), slab: slab(now.s, C) };
}

function characters(s, p, C) {
  return Array.from({ length: s.charCount }, (_, i) => {
    const lv = list(s[`Lv0_${i}`]).map((v) => num(v)), was = p && list(p[`Lv0_${i}`]).map((v) => num(v));
    return {
      i, name: s.names[i], ci: num(s[`CharacterClass_${i}`]), mapId: num(s[`CurrentMap_${i}`], -1), cls: C.classes[num(s[`CharacterClass_${i}`])] || '?', level: lv[0], gained: was ? lv[0] - was[0] : null,
      map: String(C.mapNames[s[`CurrentMap_${i}`]] || '?').replace(/_/g, ' '), target: s[`AFKtarget_${i}`] === 'Nothing' ? '' : C.mobNames[s[`AFKtarget_${i}`]] || s[`AFKtarget_${i}`],
      away: (s.time / 1000 - num(s[`PTimeAway_${i}`]) * 1000) / 3600,
      skills: SKILLS.slice(1).map((n, k) => ({ n, lv: Math.max(0, lv[k + 1]), d: was ? Math.max(0, lv[k + 1]) - Math.max(0, was[k + 1]) : null })),
      prayers: list(s[`Prayers_${i}`]).filter((x) => num(x, -1) >= 0).map((x) => C.prayers[x]?.name),
      foods: list(s[`EquipOrder_${i}`]?.[2]).map((n, k) => [n, num(s[`EquipQTY_${i}`]?.[2]?.[k])]).filter(([n]) => n && n !== 'Blank').map(([n, q]) => [C.itemNames[n] || n, q, n]),
      talentsMaxed: sum(s[`SL_${i}`]),
    };
  });
}

function slab(s, C) {
  const have = new Set(list(s.Cards1).map(String));
  const missing = C.slab.filter((n) => !have.has(n)).map((n) => C.itemNames[n] || n).filter((n) => n && !/^Equipment|^Quest\d/.test(n));
  const gs = new Set(list(s.GreenStacks).map(String)), own = owned(s);
  const nearGreen = Object.entries(own).filter(([n, q]) => !gs.has(n) && q.chest >= 1e6 && q.chest < 1e7).map(([n, q]) => [C.itemNames[n] || n, q.chest, n]).sort((a, b) => b[1] - a[1]);
  const ready = Object.entries(own).filter(([n, q]) => !gs.has(n) && q.chest >= 1e7 && C.slab.includes(n)).map(([n, q]) => [C.itemNames[n] || n, q.chest]);
  return { total: C.slab.length, have: have.size, missing, nearGreen, ready };
}
