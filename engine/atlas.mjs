// The seven world maps of the game as data: where every map sits, what lives there, which systems stand there, which doors
// each character still has to open. Positions come from the installed game (tools/build-atlas.mjs).
import A from './atlas.json' with { type: 'json' };
import { num, list } from './parse.mjs';
import { WORLD, node, outgoing, ref } from './world.mjs';

// Systems you reach by walking up to something in a town. The boards say where the rest stand.
const TOWN = { 0: ['smithing'], 50: ['bubbles', 'vials', 'cauldrons', 'sigils', 'arcade', 'post-office', 'killroy', 'weekly-votes'], 100: ['refinery', 'buildings', 'cogs', 'printer', 'saltlick', 'atoms', 'prayers'], 120: ['equinox'], 150: ['cooking', 'kitchens', 'spices', 'breeding', 'breeding-arena', 'lab'], 166: ['rift'], 200: ['sailing', 'divinity', 'gaming', 'palette'] };
// Lists of many monsters say little about a place, and dungeons and quests have their own lines
const SKIP = new Set(['quests', 'observations', 'compass-hunt', 'medallions', 'grimoire', 'tesseract', 'compass', 'spelunk-chapters', 'cards']);

export function atlas(s, C, boards = []) {
  const at = {}, chars = s ? Array.from({ length: s.charCount }, (_, i) => i) : [];
  const n = (id) => { const r = ref(id); return r && { id, name: r.name, icon: r.icon || '' }; };
  for (const m of Object.keys(A.at)) {
    const [x, y, mob, side] = A.at[m], id = 'map:' + m, reqs = list(C.mapPortals?.[m]), dest = WORLD.portalDest[m] || [];
    const doors = dest.map((to, d) => ({ to, req: num(reqs[d]), d })).filter((v) => A.at[v.to] && v.to !== +m)
      .map(({ to, req, d }) => ({ to, name: WORLD.mapNames[to], req, left: req > 0 ? chars.map((c) => { const k = list(s[`KLA_${c}`])[m]; return Array.isArray(k) ? Math.max(0, Math.round(num(k[d]))) : req; }) : [] }));
    at[m] = { m: +m, w: Math.floor(m / 50) + 1, name: WORLD.mapNames[m], x, y, mob: mob && node('monster:' + mob) ? { ...n('monster:' + mob), hp: node('monster:' + mob).hp || 0, kind: node('monster:' + mob).c || '' } : null, side: side && node('monster:' + side) ? n('monster:' + side) : null, npcs: [...new Set(outgoing(id, 'hosts').map((e) => e[2]))].map(n).filter(Boolean), shop: outgoing(id, 'hasshop').length > 0, doors, here: chars.filter((c) => num(s[`CurrentMap_${c}`], -1) === +m), systems: [] };
  }
  const by = Object.fromEntries(boards.map((b) => [b.id, b])), put = (m, b, name = '', state = '') => { const p = at[m]; if (p && b && !p.systems.some((v) => v.board === b.id && v.note === name)) p.systems.push({ board: b.id, name: b.name, icon: b.icon, note: name, state }); };
  for (const m in TOWN) for (const id of TOWN[m]) put(m, by[id]);
  for (const b of boards) if (!SKIP.has(b.id)) for (const p of b.places) if (p.map != null) put(p.map, b, p.name && p.name !== at[p.map]?.name ? p.name : '', p.state || '');
  for (const q of by.quests?.places || []) if (at[q.map] && q.name) (at[q.map].quests ||= []).push({ name: q.name, note: q.note || '', state: q.state || '' });
  return { w: A.w, h: A.h, maps: Object.values(at) };
}
