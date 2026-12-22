// Copies the pictures the app names but does not have yet from an IdleonToolbox checkout into data/icons.
// Usage: node tools/fetch-icons.mjs <path to an IdleonToolbox checkout>
// The pictures belong to the game. data/ is git-ignored; they only ship with the web build when --icons is given.
import fs from 'node:fs';
import path from 'node:path';

const src = process.argv[2];
if (!src) throw new Error('path to an IdleonToolbox checkout required');
const from = path.join(src, 'public/data'), to = 'data/icons', names = new Set(), nodes = Object.values(JSON.parse(fs.readFileSync('engine/world.json', 'utf8')).nodes);
for (const n of nodes) if (n.i) names.add(n.i);
// names written in the code itself
for (const dir of ['engine', 'engine/boards', 'engine/playbooks', 'app']) for (const f of fs.readdirSync(dir)) if (/\.m?js$/.test(f)) for (const m of fs.readFileSync(path.join(dir, f), 'utf8').matchAll(/['"`]([A-Za-z][\w-]{2,40})['"`]/g)) names.add(m[1]);
fs.mkdirSync(to, { recursive: true });
const have = new Set(fs.readdirSync(to)), offer = new Set(fs.readdirSync(from));
let added = 0;
for (const n of names) {
  const f = n + '.png';
  if (have.has(f) || !offer.has(f)) continue;
  fs.copyFileSync(path.join(from, f), path.join(to, f)); have.add(f); added++;
}
const missing = [...new Set(nodes.map((n) => n.i).filter((i) => i && !have.has(i + '.png')))];
console.log(`${added} pictures added, ${missing.length} still missing`, missing.slice(0, 20).join(' '));
