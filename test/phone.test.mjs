import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { plain, readCloud, lock, unlock, newCode } from '../engine/cloud.mjs';
import { createLink } from '../phone/link.mjs';
import { waitsForPc } from '../engine/phone.mjs';
import { today } from '../engine/today.mjs';
import { createService } from '../engine/service.mjs';
import { createStore } from '../store.mjs';
import { qr } from '../app/qr.js';

const reply = (body, ok = true) => ({ ok, status: ok ? 200 : 400, json: async () => body });
const T = Date.parse('2026-12-20T10:00:00Z');
const doc = { fields: { OptLacc: { arrayValue: { values: [{ integerValue: '5' }, { doubleValue: 1.5 }] } }, TimeAway: { stringValue: JSON.stringify({ GlobalTime: T / 1000 }) }, Lv0_0: { arrayValue: { values: [{ integerValue: '9' }] } } } };
const server = (log, over = {}) => async (url, opt = {}) => {
  log.push([url, opt]);
  for (const k in over) if (url.includes(k)) return over[k](url, opt);
  if (url.includes('device/code')) return reply({ device_code: 'dev', user_code: 'AB-CD', expires_in: 1800, interval: 5 });
  if (url.includes('oauth2')) return reply({ id_token: 'google' });
  if (url.includes('signInWithIdp')) return reply({ refreshToken: 'refresh1', localId: 'u1' });
  if (url.includes('securetoken')) return reply({ id_token: 'idt', refresh_token: 'refresh2', user_id: 'u1' });
  if (url.includes('firestore')) return reply(doc);
  if (url.includes('firebaseio')) return reply({ 0: 'Aa' });
  throw new Error('unexpected ' + url);
};
const S = { key: 'K', project: 'some-game', token: 'refresh1' };

test('typed values become the plain save', () => {
  assert.deepEqual(plain({ mapValue: { fields: { a: { integerValue: '12' }, b: { arrayValue: {} }, c: { nullValue: null }, d: { booleanValue: false }, e: { stringValue: '' }, f: { mapValue: {} }, g: { doubleValue: 'NaN' } } } }), { a: 12, b: [], c: null, d: false, e: '', f: {}, g: NaN });
});
test('the save is only read, never written, and the names come along', async () => {
  const log = [], r = await readCloud(S, server(log));
  assert.deepEqual(r.save.OptLacc, [5, 1.5]); assert.deepEqual(r.save.playerNames, ['Aa']); assert.equal(r.session.token, 'refresh2');
  for (const [url, opt] of log) if (!url.includes('securetoken')) assert.ok(!opt.method, url);
});
test('a lost connection and a finished sign-in are told apart', async () => {
  await assert.rejects(readCloud(S, async () => { throw new Error('x'); }), { code: 'offline' });
  await assert.rejects(readCloud(S, server([], { securetoken: () => reply({ error: { message: 'TOKEN_EXPIRED' } }, false) })), { code: 'signedout' });
  await assert.rejects(readCloud({ ...S, project: 'evil.com/x' }, server([])), { code: 'signedout' });
});
test('the QR content opens only with the code, and only for a while', async () => {
  const code = newCode(), text = await lock(S, code, T);
  assert.match(code, /^[2-9A-Z]{4}-[2-9A-Z]{4}$/); assert.match(text, /^[\w-]+$/); assert.ok(!Buffer.from(text, 'base64url').toString('latin1').includes('refresh1'));
  assert.deepEqual(await unlock(text, code.toLowerCase().replace('-', ' '), T + 6e4), S);
  await assert.rejects(unlock(text, 'AAAA-AAAA', T), { code: 'code' }); await assert.rejects(unlock(text, code, T + 16 * 6e4), { code: 'code' });
});
const settle = async (l) => { for (let i = 0; i < 400 && !['ready', 'failed'].includes(l.view().state); i++) await new Promise((ok) => setTimeout(ok, 10)); return l.view(); };
const maker = (over, log = []) => createLink({ site: 'https://x.test/', keys: () => ({ id: 'cid', secret: 'app-secret', key: 'K', project: 'some-game' }), fetch: server(log, over), wait: async () => {} });
test('signing in on the PC ends in a link that carries the sign-in but not the app key of the game', async () => {
  let n = 0; const l = maker({ 'oauth2.googleapis.com/token': () => (n++ < 2 ? reply({ error: 'authorization_pending' }, false) : reply({ id_token: 'google' })) });
  assert.equal((await l.start()).code, 'AB-CD'); const v = await settle(l);
  assert.equal(v.state, 'ready', v.error); assert.equal(v.characters, 1);
  const s = await unlock(v.link.split('#/link/')[1], v.code); assert.deepEqual(s, { key: 'K', project: 'some-game', token: 'refresh2' });
  assert.ok(!JSON.stringify([v, s]).includes('app-secret')); assert.equal(l.stop().state, 'idle');
});
test('a declined sign-in and an account without IdleOn say so', async () => {
  const a = maker({ 'oauth2.googleapis.com/token': () => reply({ error: 'access_denied' }, false) }); await a.start(); assert.match((await settle(a)).error, /declined/);
  const b = maker({ signInWithIdp: () => reply({ refreshToken: 'r', isNewUser: true }) }); await b.start(); assert.match((await settle(b)).error, /no IdleOn account/);
});
test('keyboard and active jobs wait for the PC, and the player has the last word', () => {
  assert.equal(waitsForPc({ id: 'vials:max-now', kind: 'system', when: 'once' }), true); assert.equal(waitsForPc({ id: 'x:y', kind: 'fight', when: 'active' }), true);
  assert.equal(waitsForPc({ id: 'stamps:a', kind: 'system', when: 'daily' }), false);
  assert.equal(waitsForPc({ id: 'vials:max-now' }, { 'vials:max-now': false }), false); assert.equal(waitsForPc({ id: 'stamps:a' }, { 'stamps:a': true }), true);
  const goal = { chosen: true, name: 'Deep', moves: [{ id: 'send', who: [{ i: 0, from: 'A', toName: 'B' }], before: null, after: 40 }] };
  assert.equal(today({ flow: [], goal, aside: (v) => v.id === 'goal:send' }).picks.length, 0);
});
const dir = new URL('../data/snapshots/', import.meta.url), real = { skip: fs.existsSync(dir) && fs.readdirSync(dir).some((f) => f.endsWith('.json')) ? false : 'no saves in data/snapshots' };
test('phone mode fills the day, moves the rest to the PC list, and leaves the PC version alone', real, () => {
  const C = JSON.parse(fs.readFileSync(new URL('../app/catalog.json', import.meta.url), 'utf8')); let h = {};
  const svc = createService({ C, store: createStore(decodeURIComponent(dir.pathname).replace(/^\/(\w:)/, '$1')), keep: { user: { load: () => ({}), save() {} }, history: { load: () => h, save: (v) => (h = v) } } });
  const all = (b) => [...b.today.picks, ...b.flow.flatMap((c) => c.items)];
  const pc = svc.view().brief; assert.deepEqual(pc.pc, []); assert.ok(all(pc).some((v) => waitsForPc(v)));
  svc.patchUser({ phone: true }); const b = svc.view().brief;
  assert.deepEqual(b.failed, []); assert.ok(b.today.minutes > 60 && b.today.minutes <= 90); assert.ok(b.pc.length > 0); assert.ok(!all(b).some((v) => waitsForPc(v)));
  const id = b.today.picks[0].id; svc.patchUser({ pc: { [id]: true } }); const c = svc.view().brief;
  assert.ok(!all(c).some((v) => v.id === id)); assert.ok(c.pc.some((v) => v.id === id));
  svc.patchUser({ pc: { [id]: false } }); assert.ok(all(svc.view().brief).some((v) => v.id === id));
});
test('QR codes keep their shape', () => {
  const m = qr('https://x.test/#/link/' + 'aB3_'.repeat(130)); assert.equal((m.length - 17) % 4, 0);
  for (const [x, y] of [[0, 0], [m.length - 7, 0], [0, m.length - 7]]) assert.equal(m.slice(y, y + 7).map((r) => r.slice(x, x + 7).join('')).join(), '1111111,1000001,1011101,1011101,1011101,1000001,1111111');
  assert.equal(createHash('sha256').update(m.map((r) => r.join('')).join()).digest('hex').slice(0, 12), 'e9377d585fc2'); // this maker matched an independent one bit for bit
});
