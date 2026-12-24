// Connects a phone: you sign in with Google once here, and a QR code hands that sign-in to the phone.
// It uses the same code sign-in the installed game uses. The game's app key is read from the game's own files when needed
// and never leaves this PC; neither it nor your sign-in is written to disk here.
import fs from 'node:fs';
import { PACKAGE, fromPackage } from '../tools/game-reader.mjs';
import { readCloud, lock, newCode } from '../engine/cloud.mjs';
import { loadSave } from '../engine/parse.mjs';

export function gameKeys(file = PACKAGE, read = fromPackage) {
  if (read === fromPackage && !fs.existsSync(file)) throw new Error('IdleOn from Steam was not found on this PC. It is needed once, to sign in.');
  const login = read(file, 'distBuild/static/game/extra/extra.js').toString(), cfg = read(file, 'distBuild/static/game/lib/firebase.js').toString();
  const one = (t, re) => t.match(re)?.[1];
  const k = { id: one(login, /client_id=([\w.-]+)&client_secret/), secret: one(login, /client_secret=([\w-]+)/), key: one(cfg, /apiKey["']?\s*:\s*["']([\w-]+)/), project: one(cfg, /projectId["']?\s*:\s*["']([\w-]+)/) };
  if (!k.id || !k.secret || !k.key || !k.project) throw new Error('This version of IdleOn signs in differently, so the app cannot connect a phone yet.');
  return k;
}

const post = (body, type = 'application/x-www-form-urlencoded') => ({ method: 'POST', headers: { 'content-type': type }, body: typeof body === 'string' ? body : new URLSearchParams(body).toString(), signal: AbortSignal.timeout(20e3) });
const IDLE = { state: 'idle' };

export function createLink({ site, keys = gameKeys, fetch = globalThis.fetch, now = Date.now, wait = (ms) => new Promise((ok) => setTimeout(ok, ms).unref?.()) }) {
  let st = IDLE, run = null;
  const say = async (r) => ({ ok: r.ok, ...(await r.json().catch(() => ({}))) });

  async function start() {
    const me = (run = {}), k = keys();
    st = { state: 'starting' };
    let d;
    try { d = await say(await fetch('https://oauth2.googleapis.com/device/code', post({ client_id: k.id, scope: 'email profile' }))); } catch { d = {}; }
    if (run !== me) return view();
    if (!d.device_code) { st = { state: 'failed', error: 'Google did not answer. Check the connection and try again.' }; return view(); }
    const until = now() + Math.min(900, d.expires_in || 900) * 1000;
    st = { state: 'waiting', code: d.user_code, url: 'https://www.google.com/device', until };
    follow(me, k, d, until).catch((e) => { if (run === me) st = { state: 'failed', error: e.message }; });
    return view();
  }

  async function follow(me, k, d, until) {
    let every = (d.interval || 5) * 1000;
    for (;;) {
      await wait(every);
      if (run !== me) return;
      if (now() > until) throw new Error('The code ran out. Start again.');
      let t; try { t = await say(await fetch('https://oauth2.googleapis.com/token', post({ client_id: k.id, client_secret: k.secret, device_code: d.device_code, grant_type: 'urn:ietf:params:oauth:grant-type:device_code' }))); } catch { continue; }
      if (run !== me) return;
      if (t.error === 'slow_down') { every += 5000; continue; }
      if (t.error === 'authorization_pending') continue;
      if (t.error === 'access_denied') throw new Error('The sign-in was declined on the Google page.');
      if (!t.id_token) throw new Error(`Google refused the sign-in (${String(t.error || 'no answer').slice(0, 60)}).`);
      st = { state: 'reading' };
      const s = await say(await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithIdp?key=${encodeURIComponent(k.key)}`, post(JSON.stringify({ postBody: new URLSearchParams({ id_token: t.id_token, providerId: 'google.com' }).toString(), requestUri: 'http://localhost', returnSecureToken: true }), 'application/json')));
      if (!s.refreshToken) throw new Error(`The game did not accept the sign-in (${String(s.error?.message || 'no answer').slice(0, 80)}).`);
      if (s.isNewUser) throw new Error('That Google account has no IdleOn account. Start again with the one you play on.');
      // prove that it reads before showing a QR code
      const r = await readCloud({ key: k.key, project: k.project, token: s.refreshToken }, fetch), save = loadSave(r.save);
      const code = newCode(), text = await lock(r.session, code, now());
      if (run !== me) return;
      st = { state: 'ready', link: `${site}#/link/${text}`, code, characters: save.charCount, time: save.time, until: now() + 15 * 60e3 };
      return;
    }
  }

  function view() { if (st.until && now() > st.until) { st = { state: 'failed', error: 'The code ran out. Start again.' }; run = null; } return st; }
  return { start, view, stop() { run = null; st = IDLE; return st; } };
}
