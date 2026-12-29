// Builds the web version into dist/web: plain static files, ready for GitHub Pages or any static host.
// Usage: node tools/build-web.mjs [repo address] [--icons]
// --icons also ships the pictures in data/icons. They belong to the game, so this is off unless asked for.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';

const root = path.join(import.meta.dirname, '..'), out = path.join(root, 'dist/web');
fs.rmSync(out, { recursive: true, force: true });
const copy = (from, to = from) => fs.cpSync(path.join(root, from), path.join(out, to), { recursive: true, filter: (f) => !/README\.md$/.test(f) });
for (const f of ['app.js', 'core.js', 'count.js', 'blocks.js', 'library.js', 'phone.js', 'paste.js', 'news.js', 'since.js', 'back.js', 'qr.js', 'icon-192.png', 'icon-512.png', 'calc.js', 'bench.js', 'jelly.js', 'cogs.js', 'grid.js', 'atlas.js', 'scene.js', 'guide.js', 'game.json', 'style.css', 'app.webmanifest', 'catalog.json']) copy('app/' + f, f);
copy('engine', 'engine');
copy('web/worker.js', 'worker.js');
copy('LICENSE', 'LICENSE');
copy('THIRD-PARTY.md', 'THIRD-PARTY.md');
copy('licenses', 'licenses');
// the public source link shown on the How it works page: node tools/build-web.mjs https://github.com/<you>/<repo>
const args = process.argv.slice(2), icons = args.includes('--icons') && fs.existsSync(path.join(root, 'data/icons'));
if (icons) copy('data/icons', 'icons');
const repo = args.find((a) => !a.startsWith('--')) || process.env.ADVISOR_REPO || '';
// the address people should find; the GitHub one keeps working for those who have their saves there
const HOME = 'https://www.astrocom.space/idleon/index.html';
const ABOUT = 'What to do next in Legends of IdleOn, world by world. Paste your save; it stays in your browser.';
// The first address passes through a host with a monthly request limit, and one visit loads hundreds of files. There only the page
// itself comes from that address (the saves belong to it); all it loads comes straight from GitHub Pages, or from the page's own
// address when GitHub does not answer.
const BIG = process.env.ADVISOR_FILES || 'https://sharkebu.github.io/idleon-advisor/', LIMITED = /(^|\.)astrocom\.space$/;
const html = fs.readFileSync(path.join(root, 'app/index.html'), 'utf8')
  .replace('<script type="module"', `<script>globalThis.ADVISOR_WEB = true;${icons ? ' globalThis.ADVISOR_ICONS = true;' : ''}${repo ? ` globalThis.ADVISOR_REPO = ${JSON.stringify(repo)};` : ''}</script>\n<script type="module"`)
  .replace('<meta name="theme-color"', `<meta name="description" content="${ABOUT}">\n<meta property="og:title" content="IdleOn Advisor">\n<meta property="og:description" content="${ABOUT}">\n<meta property="og:type" content="website">\n<meta property="og:url" content="${HOME}">\n<link rel="canonical" href="${HOME}">\n<meta name="theme-color"`)
  .replace('<link rel="stylesheet" href="style.css">', () => `<script>globalThis.ADVISOR_FILES = ${LIMITED}.test(location.hostname) ? ${JSON.stringify(BIG)} : '';
document.write('<link rel="stylesheet" crossorigin href="' + ADVISOR_FILES + 'style.css" onerror="this.onerror = null; this.href = \\'style.css\\'">');</script>`)
  .replace('<script type="module" src="app.js"></script>', () => `<script>((run) => run(ADVISOR_FILES, ADVISOR_FILES ? () => run('') : null))((at, no) => { const s = document.createElement('script'); s.type = 'module'; s.crossOrigin = 'anonymous'; s.onerror = no; s.src = at + 'app.js'; document.body.append(s); });</script>`);
fs.writeFileSync(path.join(out, 'index.html'), html);
fs.writeFileSync(path.join(out, '.nojekyll'), '');
// the list of files the page keeps for use without a connection; its version is the content itself
const files = [], hash = createHash('sha256');
for (const f of fs.readdirSync(out, { recursive: true }).map((v) => v.replaceAll('\\', '/')).sort()) if (!f.startsWith('icons/') && !f.startsWith('licenses/') && !['LICENSE', '.nojekyll', 'THIRD-PARTY.md'].includes(f) && fs.statSync(path.join(out, f)).isFile()) { files.push(f); hash.update(f).update(fs.readFileSync(path.join(out, f))); }
fs.writeFileSync(path.join(out, 'sw.js'), fs.readFileSync(path.join(root, 'web/sw.js'), 'utf8').replace('__VERSION__', hash.digest('hex').slice(0, 12)).replace('__FILES__', () => JSON.stringify(files)).replace('__BIG__', () => JSON.stringify(BIG)).replace('__LIMITED__', () => String(LIMITED)));
let n = 0, size = 0; const walk = (d) => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) walk(p); else { n++; size += fs.statSync(p).size; } } }; walk(out);
console.log(`dist/web: ${n} files, ${(size / 1e6).toFixed(1)} MB`);
