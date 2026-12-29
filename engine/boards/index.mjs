// Boards: one visual page per game system. A board is a pure function of the save that returns blocks of data;
// app/blocks.js draws them. See engine/boards/README.md for the block contract.
import * as world from '../world.mjs';
import { context, liveSteps } from '../context.mjs';

// one module per world; add a new file here
import acct from './acct.mjs';
import w1 from './w1.mjs';
import w2 from './w2.mjs';
import w3 from './w3.mjs';
import w4 from './w4.mjs';
import w5 from './w5.mjs';
import w6 from './w6.mjs';
import w7a from './w7a.mjs';
import w7b from './w7b.mjs';
import patch from './patch.mjs';
import live from './live.mjs';
import bags from './bags.mjs';
import secret from './secret.mjs';
import library from './library.mjs';

export const BOARDS = [acct, w1, w2, w3, w4, w5, w6, w7a, w7b, patch, live, bags, secret, library].flat();

export const boardContext = (s, C, tome, ladders, now) => ({ ...context(s, C, tome, ladders, now), w: world });

const bad = /NaN|undefined|Infinity|\[object/;
const safe = (f, d) => { try { return f(); } catch { return d; } };

export function boardSummary(b, x, brief) {
  const r = safe(() => b.summary?.(x), null) || {}, l = b.ladder && x.ladder(b.ladder);
  const steps = (b.books || []).flatMap((id) => brief?.steps?.[id] || []);
  const clean = (t) => (t && !bad.test(t) ? t : '');
  return {
    id: b.id, name: b.name, world: b.world, also: b.also || [], icon: b.icon || '', books: b.books || [], tagline: b.tagline || '', headline: clean(r.headline), sub: clean(r.sub),
    cur: Number.isFinite(r.cur) ? r.cur : null, goal: Number.isFinite(r.goal) && r.goal > 0 ? r.goal : null, locked: !!r.locked,
    stage: l ? l.stage : null, tier: l?.tier ?? null, tiers: l?.tiers ?? null, done: !!l?.done, todo: steps.length, ladder: b.ladder || null,
  };
}

// Adds what the page needs to draw: item briefs, place names, who stands where. Drops anything that did not compute.
function enrich(bl, x) {
  if (!bl || !bl.type) return null;
  const R = (id) => world.ref(id);
  const fill = (it) => { if (it?.id) { const r = R(it.id); if (r) { it.name ??= r.name; it.icon ||= r.icon; } else delete it.id; } return it; };
  const cleanItem = (it) => it && !bad.test([it.name, it.title, it.top, it.bottom, it.note, it.text, it.label, it.value, it.sub, it.req].join(' '));
  if (bl.items) bl.items = bl.items.filter(Boolean).map(fill).filter(cleanItem);
  if (bl.type === 'farm') bl.items = bl.items.filter((it) => world.node('item:' + it.raw)).map((it) => ({ ...world.brief(x.s, it.raw), need: it.need ?? null, note: it.note || '', label: it.label || '' }));
  if (bl.type === 'recipes') bl.items.forEach((it) => { it.parts = (it.parts || []).filter(Boolean).map(fill); });
  if (bl.type === 'steps') bl.items.forEach((it) => { it.items = (it.items || []).filter((r) => world.node('item:' + r)).slice(0, 4).map((r) => world.brief(x.s, r)); });
  if (bl.type === 'grid') bl.cells = (bl.cells || []).map((c) => (c ? fill(c) : null));
  if (bl.type === 'table') bl.rows = (bl.rows || []).map((r) => r.map((c) => (c && typeof c === 'object' ? fill(c) : c))).filter((r) => !bad.test(JSON.stringify(r)));
  if (bl.type === 'places') bl.items.forEach((it) => {
    if (it.map == null) return;
    it.place ??= world.WORLD.mapNames[it.map] || ''; it.world ??= world.node('map:' + it.map)?.w ?? (Math.floor(it.map / 50) + 1);
    it.size = world.WORLD.atlas?.[it.map]; it.spot = world.spot(it.map);
    it.here = x.chars.filter((c) => x.num(x.s[`CurrentMap_${c.i}`], -1) === it.map).map((c) => ({ i: c.i, who: c.name }));
  });
  const n = (bl.items || bl.cells || bl.rows || bl.marks || []).length;
  return n || bl.type === 'track' ? bl : null;
}

export function buildBoard(b, x, brief, books) {
  const r = safe(() => b.build(x), null) || { blocks: [] };
  const blocks = (r.blocks || []).map((bl) => safe(() => enrich(bl, x), null)).filter(Boolean);
  const play = (b.books || []).map((id) => ({ id, book: books.find((k) => k.id === id) })).filter((p) => p.book)
    .map(({ id, book }) => ({ id, name: book.name, why: book.why, mistakes: book.mistakes, steps: (brief?.steps?.[id] || liveSteps(book, x)).map((st) => ({ ...st, items: world.itemsIn(`${st.do} | ${st.detail}`, 3).map((r) => world.brief(x.s, r)) })) }));
  return { ...boardSummary(b, x, brief), how: (r.how || b.how || []).filter((h) => h && !bad.test(h.text)), blocks, play, sources: b.sources || [], next: b.ladder ? x.ladder(b.ladder) : null };
}
