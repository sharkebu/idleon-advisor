import test from 'node:test';
import assert from 'node:assert/strict';
import { counter } from '../app/count.js';

const make = (o = {}) => {
  const kept = o.kept || new Map(), sent = [], clock = { t: 1e12 };
  const c = counter({ host: 'www.astrocom.space', box: { getItem: (k) => kept.get(k) ?? null, setItem: (k, v) => kept.set(k, v) }, send: (u) => sent.push(new URL(u).searchParams), now: () => clock.t, ...o });
  return { c, sent, kept, clock, names: () => sent.map((q) => q.get('p')) };
};

test('one browser is one visitor and one player, however often it comes back', () => {
  const a = make(); a.c.page('', false); a.c.page('saves', false); a.c.page('', true); a.c.page('', true);
  assert.deepEqual(a.names(), ['site-astrocom', 'new-visitor', '/home', '/saves', 'new-player', '/home']);
  const b = make({ kept: a.kept }); b.c.page('', true);
  assert.deepEqual(b.names(), ['site-astrocom', '/home']);
});
test('coming back after a week counts once', () => {
  const a = make(); a.c.page('', true); a.clock.t += 6 * 864e5; a.c.page('list', true); assert.ok(!a.names().includes('back-after-week'));
  a.clock.t += 2 * 864e5; a.c.page('goal', true); a.c.page('', true);
  assert.equal(a.names().filter((n) => n === 'back-after-week').length, 1);
});
test('a job counts once a day and every job is its own count', () => {
  const a = make(); a.c.job('x'); a.c.job('x'); a.c.job('y'); assert.equal(a.sent.length, 2); assert.equal(a.sent[0].get('ns'), 'true');
  a.clock.t += 864e5; a.c.job('x'); assert.equal(a.sent.length, 3);
});
test('nothing about the job, the page part or the link path leaves the browser', () => {
  const a = make({ from: 'https://forum.example/secret?u=me' }); a.c.page('board', true); a.c.job('team:Kahraman'); a.c.page('Kahraman', true);
  const all = a.sent.map(String).join('\n'); assert.doesNotMatch(all, /Kahraman|secret|me%/); assert.match(all, /forum\.example/);
});
test('the question comes after five jobs, once, and takes only the offered answers', () => {
  const a = make(); for (const i of 'abcd') a.c.job(i); assert.equal(a.c.asks(), false); a.c.job('e'); assert.equal(a.c.asks(), true);
  a.c.answer(15); a.c.answer(30); assert.equal(a.c.asks(), false); assert.deepEqual(a.names().filter((n) => n.startsWith('saved')), ['saved-15']);
  const b = make(); b.c.answer(null); assert.deepEqual(b.names(), []);
});
test('copies elsewhere, robots, browsers without storage and people who said no are not counted', () => {
  for (const o of [{ host: '127.0.0.1' }, { host: 'someone.github.io' }, { host: '' }, { robot: true }]) { const a = make(o); a.c.page('', true); a.c.job('x'); assert.equal(a.sent.length, 0); }
  const full = make({ box: { getItem: () => null, setItem: () => { throw new Error('full'); } } }); full.c.page('', true); full.c.job('x'); assert.ok(!full.names().some((n) => /new-|job/.test(n)));
  const a = make(); a.c.off = true; a.c.page('', true); assert.equal(a.sent.length, 0); a.c.off = false; a.c.page('', true); assert.ok(a.sent.length);
});
