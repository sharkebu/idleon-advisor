// Reads your own cloud save over plain web calls, with a session you signed in for. Only ever reads.
// A session is { key, project, token }: the game's public project address and the player's own sign-in.
const fail = (message, code) => Object.assign(new Error(message), { code });
const OUT = 'The sign-in ran out. Connect this phone again from your PC.';

async function json(fetch, url, opt) {
  let r;
  try { r = await fetch(url, { ...opt, signal: AbortSignal.timeout(30e3) }); } catch { throw fail('No connection. Showing your last save.', 'offline'); }
  const j = await r.json().catch(() => null);
  if (r.ok) return j;
  const why = String(j?.error?.message || j?.error || r.status);
  if (/TOKEN_EXPIRED|USER_DISABLED|USER_NOT_FOUND|INVALID_REFRESH_TOKEN|INVALID_GRANT|MISSING_REFRESH/i.test(why)) throw fail(OUT, 'signedout');
  throw fail(`The game's server answered: ${why.slice(0, 120)}`, 'server');
}

// Firestore wraps every value in its type
export function plain(v) {
  if ('mapValue' in v) return fields(v.mapValue.fields);
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(plain);
  if ('integerValue' in v || 'doubleValue' in v) return Number(v.integerValue ?? v.doubleValue);
  if ('nullValue' in v) return null;
  if ('timestampValue' in v) { const t = Date.parse(v.timestampValue); return { seconds: Math.floor(t / 1000), nanoseconds: (t % 1000) * 1e6 }; }
  return Object.values(v)[0];
}
const fields = (f) => Object.fromEntries(Object.entries(f || {}).map(([k, v]) => [k, plain(v)]));

const okProject = (p) => /^[a-z][a-z0-9-]{3,40}$/.test(p);
export async function readCloud(session, fetch = globalThis.fetch) {
  const { key, project, token } = session;
  if (!okProject(project)) throw fail(OUT, 'signedout');
  const t = await json(fetch, `https://securetoken.googleapis.com/v1/token?key=${encodeURIComponent(key)}`, { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: token }).toString() });
  const id = t.id_token, uid = encodeURIComponent(t.user_id);
  const [doc, names] = await Promise.all([
    json(fetch, `https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents/_data/${uid}`, { headers: { authorization: `Bearer ${id}` } }),
    json(fetch, `https://${project}.firebaseio.com/_uid/${uid}.json?auth=${encodeURIComponent(id)}`),
  ]);
  if (!doc?.fields) throw fail('This account has no cloud save yet.', 'server');
  const list = names && typeof names === 'object' ? Object.values(names) : null;
  return { session: { key, project, token: t.refresh_token || token }, save: { ...fields(doc.fields), ...(list?.length ? { playerNames: list } : {}) } };
}

/* ---- handing the session to a phone: the QR holds it locked, the short code on the PC screen opens it ---- */
const ABC = '23456789ABCDEFGHJKMNPQRSTUVWXYZ'; // no letters that look alike
const b64 = (u) => btoa(String.fromCharCode(...u)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const un64 = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
const cleanCode = (c) => String(c).toUpperCase().replace(/[^0-9A-Z]/g, '');
export function newCode() {
  let s = '';
  while (s.length < 8) for (const b of crypto.getRandomValues(new Uint8Array(16))) if (b < 248 && s.length < 8) s += ABC[b % 31];
  return `${s.slice(0, 4)}-${s.slice(4)}`;
}
async function lockKey(code, salt) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(cleanCode(code)), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 600e3 }, k, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
export async function lock(session, code, now = Date.now()) {
  const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
  const text = new TextEncoder().encode([Math.round(now / 1000), session.project, session.key, session.token].join('~'));
  const box = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await lockKey(code, salt), text));
  return b64(new Uint8Array([...salt, ...iv, ...box]));
}
export async function unlock(text, code, now = Date.now()) {
  let parts;
  try {
    const u = un64(text);
    parts = new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: u.slice(16, 28) }, await lockKey(code, u.slice(0, 16)), u.slice(28))).split('~');
  } catch { throw fail('That code does not fit. Check the eight characters on your PC.', 'code'); }
  const [at, project, key, token] = parts;
  if (now / 1000 - at > 15 * 60) throw fail('This QR code is too old. Make a new one on your PC.', 'code');
  if (!okProject(project) || !key || !token) throw fail('That is not a sign-in from this app.', 'code');
  return { project, key, token };
}
