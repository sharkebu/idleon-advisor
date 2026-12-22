// Prints the live advice and the pages of chosen files for a save, to review them. Usage:
//   node tools/audit.mjs <playbooks/early|boards/w1|...> [more files] [--early] [--save=<snapshot file>]
// --early trims the save to a young World 2 account, to see what a newer player would be told.
import fs from 'node:fs';
import path from 'node:path';
import { loadSave } from '../engine/parse.mjs';
import { tome } from '../engine/tome.mjs';
import { ladders } from '../engine/ladders.mjs';
import { context, liveSteps } from '../engine/context.mjs';
import { boardContext } from '../engine/boards/index.mjs';

const root = path.join(import.meta.dirname, '..'), args = process.argv.slice(2), files = args.filter((a) => !a.startsWith('--')), dir = path.join(root, 'data/snapshots');
const C = JSON.parse(fs.readFileSync(path.join(root, 'app/catalog.json'), 'utf8'));
const save = args.find((a) => a.startsWith('--save='))?.slice(7) || fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort().at(-1);
const raw = JSON.parse(fs.readFileSync(path.join(dir, save), 'utf8'));
if (args.includes('--early')) {
  const d = raw.data || raw, zero = (v) => { if (typeof v === 'string' && /^\s*[[{]/.test(v)) { try { return JSON.stringify(zero(JSON.parse(v))); } catch { return v; } } return typeof v === 'number' ? 0 : Array.isArray(v) ? v.map(zero) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k === 'length' ? x : zero(x)])) : v; };
  for (const k of Object.keys(d)) { const m = /_(\d+)$/.exec(k); if (m && +m[1] >= 2) delete d[k]; else if (!/^(TimeAway|playerNames|CharacterClass_|Lv0_|CurrentMap_|AFKtarget_)/.test(k)) d[k] = zero(d[k]); }
  for (const i of [0, 1]) { d[`Lv0_${i}`] = [55, 25, 20, 22, 12, 10, 8, ...Array(13).fill(0)]; d[`CharacterClass_${i}`] = i ? 19 : 7; d[`CurrentMap_${i}`] = 52; d[`AFKtarget_${i}`] = 'sandyPot'; }
}
const s = loadSave(raw), t = tome(s, C), l = ladders(s, C), now = Date.now(), x = context(s, C, t, l, now), bx = boardContext(s, C, t, l, now);
for (const f of files) {
  const m = (await import(`../engine/${f}.mjs`)).default;
  for (const b of m) {
    if (b.steps) { console.log(`\n### ${b.id}  leverage ${b.leverage} effort ${b.effort}`); for (const st of liveSteps(b, x)) console.log(`- [${st.id} | ${st.when} | ${st.minutes}m] ${st.do}\n    ${st.detail}`); } else {
      console.log(`\n### page ${b.id}`, JSON.stringify(b.summary?.(bx)));
      for (const k of b.build(bx).blocks) console.log(`  <${k.type}> ${k.title || ''} | ${k.note || ''}\n     ${JSON.stringify(k.items || k.rows || k.cells || k.marks || '').slice(0, 700)}`);
    }
  }
}
