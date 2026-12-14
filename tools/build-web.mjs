// Builds the web version into dist/web: plain static files, ready for GitHub Pages or any static host.
// Usage: node tools/build-web.mjs [repo address] [--icons]
// --icons also ships the pictures in data/icons. They belong to the game, so this is off unless asked for.
import fs from 'node:fs';
import path from 'node:path';

const root = path.join(import.meta.dirname, '..'), out = path.join(root, 'dist/web');
fs.rmSync(out, { recursive: true, force: true });
const copy = (from, to = from) => fs.cpSync(path.join(root, from), path.join(out, to), { recursive: true, filter: (f) => !/README\.md$/.test(f) });
for (const f of ['app.js', 'core.js', 'blocks.js', 'style.css', 'app.webmanifest', 'catalog.json']) copy('app/' + f, f);
copy('engine', 'engine');
copy('web/worker.js', 'worker.js');
copy('LICENSE', 'LICENSE');
copy('THIRD-PARTY.md', 'THIRD-PARTY.md');
copy('licenses', 'licenses');
// the public source link shown on the How it works page: node tools/build-web.mjs https://github.com/<you>/<repo>
const args = process.argv.slice(2), icons = args.includes('--icons') && fs.existsSync(path.join(root, 'data/icons'));
if (icons) copy('data/icons', 'icons');
const repo = args.find((a) => !a.startsWith('--')) || process.env.ADVISOR_REPO || '';
const ABOUT = 'What to do next in Legends of IdleOn, world by world. Paste your save; it stays in your browser.';
const html = fs.readFileSync(path.join(root, 'app/index.html'), 'utf8')
  .replace('<script type="module"', `<script>globalThis.ADVISOR_WEB = true;${icons ? ' globalThis.ADVISOR_ICONS = true;' : ''}${repo ? ` globalThis.ADVISOR_REPO = ${JSON.stringify(repo)};` : ''}</script>\n<script type="module"`)
  .replace('<meta name="theme-color"', `<meta name="description" content="${ABOUT}">\n<meta property="og:title" content="IdleOn Advisor">\n<meta property="og:description" content="${ABOUT}">\n<meta property="og:type" content="website">\n<meta name="theme-color"`);
fs.writeFileSync(path.join(out, 'index.html'), html);
fs.writeFileSync(path.join(out, '.nojekyll'), '');
let n = 0, size = 0; const walk = (d) => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) walk(p); else { n++; size += fs.statSync(p).size; } } }; walk(out);
console.log(`dist/web: ${n} files, ${(size / 1e6).toFixed(1)} MB`);
