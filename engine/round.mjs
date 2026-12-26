// The round: every job the pages call ready in this save, world by world. Each page decides for itself what is ready;
// this only gathers it, so a new page joins the round without a word here.
import { farOf } from './early.mjs';

const slug = (t) => t.toLowerCase().replace(/[\d.,]+[a-z]{0,3}\b/g, '').replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
// the same job under two pages counts once
export function round(x, pages) {
  const far = farOf(x), seen = new Set(), by = new Map();
  for (const p of pages) {
    if (p.locked || (p.world < 8 ? p.world > far : p.world === 8 && far < 6)) continue;
    for (const v of p.blocks.filter((b) => b.type === 'steps').flatMap((b) => b.items)) {
      if (v.state !== 'ready' || !v.title || seen.has(slug(v.title))) continue;
      seen.add(slug(v.title));
      if (!by.has(p.world)) by.set(p.world, []);
      by.get(p.world).push({ id: `round:${p.id}:${slug(v.title)}`, title: v.title, why: v.text || '', board: p.id, system: p.name, icon: p.icon, minutes: v.minutes || 0, kind: v.when === 'daily' ? 'daily' : 'week', items: v.items || [] });
    }
  }
  return [...by].map(([w, jobs]) => ({ w, jobs })).sort((a, b) => a.w - b.w);
}
