// Everything about playing away from the PC: connecting a phone, reading the save there, and jobs that wait for the PC.
import { WEB, $, S, esc, ago, day, dur, api, toast, glyph, pic } from './core.js';
import { qrSvg } from './qr.js';
const view = $('#view');
const post = (u, body) => api(u, { method: 'POST', body: body && JSON.stringify(body) });

const DESKTOP = globalThis.ADVISOR_REPO ? ` <a class="link" href="${esc(globalThis.ADVISOR_REPO)}#desktop-version-optional-windows--linux" target="_blank" rel="noreferrer">How to get it</a>` : '';

/* ---- on the PC: sign in with Google, then show a QR code ---- */
let timer = null;
export async function phone(quiet) {
  clearTimeout(timer);
  let s; try { s = quiet?.state ? quiet : await api('/api/phone'); } catch (e) { s = { state: 'failed', error: /unknown endpoint/.test(e.message) ? 'Restart the tracker first, it still runs an older version.' : e.message }; }
  if (!/^#\/(phone|link)/.test(location.hash)) return;
  const steps = {
    idle: () => `<p class="lead">Sign in once here. Your phone then reads your save straight from the game, also while this PC is off.</p><p><button class="btn" data-p="start">Sign in with Google</button></p><p class="small">For accounts that play with Google. Your password stays on the Google page.</p>`,
    starting: () => '<p class="lead">Asking Google for a code.</p>',
    waiting: () => `<p class="lead">Open the Google page, enter this code and pick the account you play on.</p><p class="gcode">${esc(s.code)}</p><p><a class="btn" href="${esc(s.url)}" target="_blank" rel="noreferrer">Open the Google page</a> <button class="btn ghost" data-p="copy" data-code="${esc(s.code)}">Copy the code</button></p><p class="small">Google names IdleOn there, because this is the sign-in of the game itself. This page moves on by itself.</p>`,
    reading: () => '<p class="lead">Signed in. Reading your save.</p>',
    ready: () => `<div class="qrs">${qrSvg(s.link)}<div><p class="lead">Your save reads fine: ${s.characters} characters, from ${ago(s.time)}.</p><ol class="steps"><li>Scan this with your phone camera and open the link.</li><li>Type this code there:</li></ol><p class="gcode">${esc(s.code)}</p><p class="small">Works for 15 minutes. Whoever has both the QR code and this code can get into your game account, so show them to nobody.</p><p><button class="btn ghost" data-p="stop">Done</button></p></div></div>`,
    failed: () => `<p class="lead">${esc(s.error)}</p><p><button class="btn" data-p="start">Try again</button></p>`,
  };
  view.innerHTML = `<h1>Phone</h1>${(steps[s.state] || steps.idle)()}`;
  view.onclick = async (e) => {
    const b = e.target.closest('[data-p]'); if (!b) return;
    if (b.dataset.p === 'copy') { await navigator.clipboard.writeText(b.dataset.code).then(() => toast('Copied.'), () => toast('Select the code and copy it.')); return; }
    b.disabled = true;
    try { phone(await post(b.dataset.p === 'start' ? '/api/phone' : '/api/phone/stop')); } catch (x) { toast(x.message); b.disabled = false; }
  };
  if (['starting', 'waiting', 'reading', 'ready'].includes(s.state)) timer = setTimeout(async () => { if (!location.hash.startsWith('#/phone')) return; const n = await api('/api/phone').catch(() => null); if (n && n.state !== s.state) phone(n); else timer = setTimeout(phone, 3000); }, 3000);
}

/* ---- on the phone: open the QR link, type the code ---- */
let sealed = null;
export function link(text, done) {
  if (text) { sealed = text; history.replaceState(null, '', '#/link'); } // keep the sign-in out of the address bar and history
  if (!sealed) { view.innerHTML = '<h1>Connect this phone</h1><p class="lead">The QR code is in the desktop version of IdleOn Advisor, a separate program for your PC: open More, then Phone there. Without it, paste your save instead.</p><p><a class="btn" href="#/saves">Paste my save</a></p>'; return; }
  view.innerHTML = `<h1>Connect this phone</h1><p class="lead">Type the code your PC shows under the QR code.</p><form class="codef"><input aria-label="Code from your PC" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="12" placeholder="ABCD-2345"><button class="btn">Connect</button></form>`;
  const f = $('.codef', view); $('input', f).focus();
  f.onsubmit = async (e) => {
    e.preventDefault(); const b = $('button', f), code = $('input', f).value.trim(); if (!code) return;
    b.disabled = true; b.textContent = 'Reading your save';
    try { const r = await post('api/cloud/link', { text: sealed, code }); sealed = null; toast(`Connected. ${r.characters.length} characters.`); await done(); } catch (x) { toast(x.message); b.disabled = false; b.textContent = 'Connect'; }
  };
}

/* ---- on the phone: keeping the save fresh ---- */
const cloud = () => (WEB ? S.SY.cloud : null);
let reading = false;
export function cloudTop() {
  const c = cloud(); if (!c) return '';
  if (c.out) return '<span class="sst">Signed out<small>connect again from your PC</small></span>';
  return `<span class="sst">${reading ? 'Reading' : S.R && !S.R.empty ? `Save ${ago(S.R.time)}` : 'No save yet'}<small>${c.error ? 'last try failed' : c.last ? `checked ${ago(c.last)}` : ''}</small></span><button class="btn ghost sm" data-s="cloud" aria-label="Read my save again" ${reading ? 'disabled' : ''}>${glyph('sync')}</button>`;
}
export async function cloudSync(asked, refresh, draw) {
  const c = cloud(); if (!c || c.out || reading || (!asked && c.last && Date.now() - c.last < 10 * 6e4)) return;
  reading = true; draw(); let say = null;
  try { const r = await post('api/cloud/read'); say = r.changed ? 'New save read.' : asked ? 'Nothing new since the last read.' : null; } catch (e) { say = e.message; }
  reading = false; await refresh(say);
}
export function cloudBlock() {
  const c = cloud();
  if (!c) return `<section class="blk"><h3>${glyph('phone')}Connect your game account</h3><p class="note">Optional. Pasting your save works just as well, this only saves you the pasting.</p><ol class="steps"><li>Get the desktop version. It is a separate free program for your PC, not this website opened on a PC.${DESKTOP}</li><li>In that program open More, then Phone, and sign in with the Google account you play on.</li><li>It shows a QR code. Scan it with your phone camera.</li></ol></section>`;
  return `<section class="blk"><h3>${glyph('phone')}Your game account</h3><p class="note">${c.out ? esc(c.error) : `This device reads your save when you open the app. It only reads. ${c.error ? `Last try: ${esc(c.error)}` : `Last read ${c.last ? ago(c.last) : 'never'}.`}`}</p>${c.out ? '' : '<p><button class="btn ghost" data-pc-out="1">Sign out here</button></p>'}</section>
  <section class="blk"><h3>${glyph('clock')}Phone mode</h3><p><label class="sw"><input type="checkbox" data-pc-mode="1" ${S.U.phone ? 'checked' : ''}> Leave jobs that need a keyboard for the PC</label></p></section>`;
}

/* ---- jobs that wait for the PC ---- */
export const phoneLine = () => (S.U.phone ? '<p class="small">Jobs that suit your phone.</p>' : '');
export const pcButton = (v) => (S.U.phone ? `<button class="link" data-pc="${esc(v.id)}">Leave for the PC</button>` : '');
export function pcList() {
  const l = S.R.brief.pc || []; if (!S.U.phone || !l.length) return '';
  return `<details class="fold pcl" data-id="pc"><summary>For the PC (${l.length})</summary><ul>${l.map((v) => `<li><span class="slot q">${pic(v.icon, 'system')}</span><span><b>${esc(v.title)}</b>${v.sub ? `<small>${esc(v.sub)}</small>` : ''}</span><button class="link" data-here="${esc(v.id)}">Do it here</button></li>`).join('')}</ul></details>`;
}
export function phoneAct(t, saveUser, refresh) {
  const a = t.closest?.('[data-pc], [data-here], [data-pc-out], [data-pc-mode]'); if (a) act(a, a.dataset, saveUser, refresh);
  return !!a;
}
async function act(a, d, saveUser, refresh) {
  if (d.pc) { if (await saveUser({ pc: { [d.pc]: true } })) refresh('Left for the PC.', true); return; }
  if (d.here) { if (await saveUser({ pc: { [d.here]: false } })) refresh('Back on your phone list.', true); return; }
  if (d.pcMode) { if (await saveUser({ phone: a.checked })) refresh(null, true); return; }
  if (confirm('Sign out of your game account on this device? Your saves stay.')) { await post('api/cloud/out').catch((e) => toast(e.message)); refresh('Signed out on this device.', true); }
}
