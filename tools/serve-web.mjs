// Serves dist/web on http://127.0.0.1:8090 to try the web version locally. Usage: node tools/serve-web.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const dir = path.join(import.meta.dirname, '../dist/web'), port = Number(process.env.PORT || 8090);
const T = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json' };
http.createServer((req, res) => {
  const u = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  // testing aid: TEST_SAVE=<file> serves one save at /__save.json so a test page can load it
  // TEST_SAVE may be a file or a folder of saves (then the newest is served)
  if (process.env.TEST_SAVE && u === '/__save.json') {
    try {
      let f = process.env.TEST_SAVE;
      if (fs.statSync(f).isDirectory()) f = path.join(f, fs.readdirSync(f).filter((n) => n.endsWith('.json')).sort().at(-1));
      const buf = fs.readFileSync(f);
      res.writeHead(200, { 'content-type': 'application/json' }); return res.end(buf);
    } catch { res.writeHead(404); return res.end('no test save'); }
  }
  const p = path.join(dir, path.normalize(u.endsWith('/') ? u + 'index.html' : u));
  if (!p.startsWith(dir) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end('not found'); }
  res.writeHead(200, { 'content-type': (T[path.extname(p)] || 'application/octet-stream') + '; charset=utf-8' });
  fs.createReadStream(p).on('error', () => res.destroy()).pipe(res);
}).listen(port, '127.0.0.1', () => console.log(`web version: http://127.0.0.1:${port}/`));
