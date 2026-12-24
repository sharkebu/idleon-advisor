// Runs fight/run.mjs in a process of its own, one at a time on one core, and remembers the last answer.
// The process may read this folder, the package reader and the installed game, and nothing else.
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { PACKAGE } from '../tools/game-reader.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url)), RUN = path.join(HERE, 'run.mjs'), READER = path.join(HERE, '../tools/game-reader.mjs');
export const FIGHT_VERSION = 1;

export function ask(input, { file = PACKAGE, limit = 600e3 } = {}) {
  return new Promise((ok, no) => {
    const lock = process.allowedNodeEnvironmentFlags.has('--permission') ? '--permission' : '--experimental-permission';
    const p = spawn(process.execPath, [lock, ...[HERE, READER, file].map((f) => `--allow-fs-read=${f}`), '--no-warnings', RUN], { windowsHide: true, env: {} });
    const out = [], err = []; let over = false;
    const timer = setTimeout(() => { over = true; p.kill(); }, limit);
    p.stdout.on('data', (b) => out.push(b)); p.stderr.on('data', (b) => err.push(b));
    p.on('error', (e) => { clearTimeout(timer); no(e); });
    p.on('close', () => {
      clearTimeout(timer);
      if (over) return no(new Error('The calculation took too long.'));
      let r; try { r = JSON.parse(Buffer.concat(out).toString('utf8')); } catch { return no(new Error(Buffer.concat(err).toString('utf8').split('\n').find((l) => /Error/.test(l)) || 'The calculation stopped early.')); }
      return r.error ? no(new Error(r.error)) : ok(r);
    });
    p.stdin.on('error', () => { /* reported by close */ });
    p.stdin.end(JSON.stringify({ ...input, package: file }));
  });
}

/**
 * latest(): { id, stamp, read(), fallback() } of the newest save, or null
 * more: what else to ask the runner, such as { boost: true }
 * keep: { load(), save(v) }   onChange(): called when the answer or the state changes
 */
export function createFight({ latest, keep, onChange = () => {}, file = PACKAGE, run = ask, gap = 15 * 60e3, more = {}, now = Date.now }) {
  let held = keep.load() || null, busy = false, again = false, error = null, failedKey = null, timer = null;
  const installed = () => { try { return Math.round(fs.statSync(file).mtimeMs); } catch { return null; } };
  const key = (l, at) => `${FIGHT_VERSION}:${at}:${l.id}:${l.stamp}`;
  async function update() {
    const at = installed(), l = latest(); if (!at || !l) return;
    const k = key(l, at); if (held?.key === k || failedKey === k) return;
    if (busy) { again = true; return; }
    // live reads can come every few minutes; the answer hardly moves in that time
    const wait = held?.at && held.key.startsWith(`${FIGHT_VERSION}:${at}:`) ? held.at + gap - now() : 0;
    if (wait > 0) { clearTimeout(timer); timer = setTimeout(update, wait); timer.unref?.(); return; }
    busy = true; error = null; onChange();
    try { const r = await run({ save: l.read(), ...l.fallback(), ...more }, { file }); held = { key: k, id: l.id, at: now(), ...r }; try { keep.save(held); } catch { /* only a cache */ } } catch (e) { error = e.message; failedKey = k; }
    busy = false; onChange();
    if (again) { again = false; update(); }
  }
  // an answer for an older save is still shown, marked as old, until the new one is in
  return { update, view() { const l = latest(); return { ...(held?.account ? { account: held.account, jelly: held.jelly } : {}), state: installed() == null ? 'no-game' : busy ? 'busy' : error ? 'failed' : held ? 'ready' : 'none', error, old: !!held && held.id !== l?.id, chars: held?.chars || null, lacks: held?.lacks || [] }; } };
}
