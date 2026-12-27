// What a playbook step sees: the decoded save plus a few lookups. Pure, so a step is a function of the save.
import { num, list, sum, maxOf, lavaLog, parkedAt } from './parse.mjs';
import { fmt, owned } from './coach.mjs';

export function context(s, C, tome, ladders, now = s.time) {
  const own = owned(s), zero = { total: 0, loose: 0, chest: 0, worn: 0 };
  return {
    s, C, o: s.opt || [], num, list, sum, maxOf, lavaLog, fmt,
    own: (raw) => own[raw] || zero, // { total, loose (inventories), chest (storage), worn (equipped food) }
    // the game's daily reset has passed since this save, so its daily counters are out of date
    resetPassed: now > s.time + Math.max(0, num(s.TimeAway?.ShopRestock, 86400)) * 1000,
    item: (raw) => C.itemNames[raw] || raw,
    ladder: (id) => ladders.find((l) => l.id === id), // { stage, tier, tiers, done, missing:[{label,cur,goal}], toNextStage, nextStage }
    tome: (i) => tome.rows[i], // { name, q, points, max, left, locked }
    parked: (i) => !!parkedAt(s, i), // stands in the Lab or at the altar on purpose
    chars: Array.from({ length: s.charCount }, (_, i) => ({ i, name: s.names[i], cls: C.classes[num(s[`CharacterClass_${i}`])] || '?', lv: (k) => num(s[`Lv0_${i}`]?.[k]) })),
  };
}

// Steps of one playbook that apply to this save right now. A step that cannot read the save is left out, never guessed.
export function liveSteps(book, x) {
  const out = [];
  for (const st of book.steps) {
    let r = null;
    try { r = st.show(x); } catch { r = null; }
    if (!r || !r.do || /NaN|undefined|Infinity|\[object/.test(r.do + (r.detail || ''))) continue;
    out.push({ id: `${book.id}:${st.id}`, when: st.when, minutes: st.minutes, do: r.do, detail: r.detail || '' });
  }
  return out;
}
