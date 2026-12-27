// A copy downloaded from GitHub has no pictures: the server gets a missing one from the published site once and keeps it.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';

test('a missing picture is fetched once, kept, and anything else is refused', async (t) => {
  const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 1, 2, 3]), asked = [], dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pics-'));
  const site = http.createServer((q, r) => { asked.push(q.url); if (q.url === '/Good.png') return r.end(PNG); if (q.url === '/Page.png') return r.end('<html>'); r.writeHead(404); r.end(); });
  await new Promise((ok) => site.listen(0, '127.0.0.1', ok));
  process.env.TRACKER_DATA = dir; process.env.TRACKER_FILES = `http://127.0.0.1:${site.address().port}/`;
  const { server } = await import('../server.mjs'); await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
  t.after(() => { server.close(); server.closeAllConnections(); site.close(); site.closeAllConnections(); fs.rmSync(dir, { recursive: true, force: true }); });
  const get = (n) => fetch(`http://127.0.0.1:${server.address().port}/icons/${n}`);
  const two = await Promise.all([get('Good.png'), get('Good.png')]);
  for (const r of two) { assert.equal(r.status, 200); assert.deepEqual(Buffer.from(await r.arrayBuffer()), PNG); }
  assert.equal((await get('Good.png')).status, 200); assert.deepEqual(asked, ['/Good.png']); assert.deepEqual(fs.readFileSync(path.join(dir, 'icons/Good.png')), PNG);
  assert.equal((await get('Page.png')).status, 404); assert.equal((await get('None.png')).status, 404); assert.deepEqual(fs.readdirSync(path.join(dir, 'icons')), ['Good.png']);
});
