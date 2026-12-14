// Gear upgrades you can craft right now: for every worn item, the item crafted from it, and whether storage covers the
// rest of the recipe, shared across characters so two upgrades never count the same materials twice.
import { num, list } from './parse.mjs';
import { owned } from './coach.mjs';
import { incoming, outgoing, node, WORLD } from './world.mjs';
const setEdges = () => WORLD.edges.filter((e) => e[0] === 'set');

const SLOT = ['Helmet', 'Weapon', 'Armour', 'Pendant', 'Legs', 'Ring', 'Shoes', 'Ring', 'Premium hat', 'Keychain', 'Trophy', 'Nametag', 'Cape', 'Ring'];

export function gearUps(s) {
  // pieces of an armor set you have not registered yet are kept: crafting them away loses the set
  const sets = new Set(String(s.opt?.[379] ?? '').split(',')), keep = new Set();
  for (const e of (setEdges())) if (!sets.has(e[1].slice(9))) keep.add(e[2].slice(5));
  const own = owned(s), left = Object.fromEntries(Object.entries(own).map(([k, v]) => [k, v.total])), out = [];
  for (let c = 0; c < s.charCount; c++) {
    list(list(s[`EquipOrder_${c}`])[0]).forEach((raw, slot) => {
      if (!raw || raw === 'Blank' || slot > 7) return;
      // items whose recipe uses this one as the base
      for (const e of incoming('item:' + raw, 'craft')) {
        const to = e[1].slice(5), recipe = outgoing(e[1], 'craft').map((r) => ({ raw: r[2].slice(5), qty: num(r[3]) })).filter((r) => r.raw !== raw);
        if (!recipe.length || !node(e[1]) || node(e[1]).c !== node('item:' + raw)?.c) continue;
        const parts = recipe.map((r) => ({ ...r, name: node('item:' + r.raw)?.n || r.raw, have: num(left[r.raw]) }));
        const short = parts.filter((p) => p.have < p.qty);
        const hold = keep.has(raw);
        out.push({ c, who: s.names[c], slot: SLOT[slot] || 'Gear', from: raw, fromName: node('item:' + raw)?.n || raw, to, toName: node(e[1]).n, parts, ready: !short.length && !hold, hold, short });
        if (!short.length && !hold) for (const p of parts) left[p.raw] -= p.qty; // reserve, so the next character sees what is left
      }
    });
  }
  return out;
}
