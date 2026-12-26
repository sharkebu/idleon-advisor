// On the address with a monthly request limit, only the page itself may come from there: a picture or file asked for by a plain
// relative address would go back to counting against it.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = (f) => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8');

test('pictures are always asked for next to the code, not next to the page', () => {
  for (const f of fs.readdirSync(new URL('../app/', import.meta.url)).filter((n) => n.endsWith('.js') && n !== 'core.js')) assert.doesNotMatch(read('app/' + f), /["'`}(]\/?icons\//, f);
});

test('the offline helper takes files from GitHub on the limited address only, and from the page when GitHub is away', async () => {
  const code = read('web/sw.js').replace('__VERSION__', 'v1').replace('__FILES__', '["index.html","app.js"]').replace('__BIG__', '"https://files.example/a/"').replace('__LIMITED__', '/(^|\\.)astrocom\\.space$/');
  const run = async (page, up) => {
    const asked = [], kept = [], on = {};
    const cache = { put: async (k) => { kept.push(k); }, match: async () => undefined };
    vm.runInNewContext(code, { URL, Response, TypeError, Error, Promise, decodeURI, location: new URL(page + 'sw.js'), caches: { open: async () => cache, keys: async () => [] }, self: { addEventListener: (n, f) => { on[n] = f; }, skipWaiting() {} },
      fetch: async (u) => { asked.push(u); if (!up && u.startsWith('https://files.')) throw new TypeError('down'); return new Response('x'); } });
    let work; on.install({ waitUntil: (p) => { work = p; } }); await work;
    return { asked, kept };
  };
  const site = 'https://www.astrocom.space/idleon/', other = 'https://someone.github.io/idleon-advisor/';
  const a = await run(site, true); assert.ok(a.asked.every((u) => u.startsWith('https://files.example/a/'))); assert.deepEqual(a.kept.sort(), [site + 'app.js', site + 'index.html']);
  const b = await run(site, false); assert.equal(b.asked.filter((u) => u.startsWith(site)).length, 2); assert.equal(b.kept.length, 2);
  const c = await run(other, true); assert.ok(c.asked.every((u) => u.startsWith(other)));
});
