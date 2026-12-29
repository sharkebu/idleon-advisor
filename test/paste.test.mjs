import test from 'node:test';
import assert from 'node:assert/strict';
import { notSave, inApp } from '../app/paste.js';
import { loadSave } from '../engine/parse.mjs';
import { counter } from '../app/count.js';

const data = { OptLacc: [0], TimeAway: { GlobalTime: 1.79e9 }, Lv0_0: [9] };
test('a save passes, whole or in the wrapper of Copy for support', () => {
  assert.equal(notSave(JSON.stringify(data, null, 2)), '');
  const help = JSON.stringify({ data, charNames: ['Ann'], companion: null, guildData: null, serverVars: { voteCategories: [1] }, accountCreateTime: 1, extraData: { a: 1 } }, null, 2);
  assert.equal(notSave(help), ''); const s = loadSave(help); assert.deepEqual(s.names, ['Ann']); assert.deepEqual(s.servervars.voteCategories, [1]);
});
test('what signing in leaves on the clipboard is named', () => {
  assert.match(notSave(''), /Nothing is copied/); assert.match(notSave('ABC-DEF-GHJ'), /sign-in code/); assert.match(notSave(' HQPT-WNRM '), /sign-in code/);
  assert.match(notSave('https://www.legendsofidleon.com/steamsso/?openid.ns=x'), /Steam sign-in address/); assert.match(notSave('https://idleontoolbox.com/'), /a link/);
  assert.match(notSave('hello there'), /not a save/); assert.match(notSave(JSON.stringify(data).slice(0, 40)), /cut off/);
});
test('only browsers inside other apps are called that', () => {
  const chrome = 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36', safari = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.1 Mobile/15E148 Safari/604.1';
  for (const u of [chrome, safari, safari.replace('Version/26.1', 'CriOS/143.0'), 'Mozilla/5.0 (Android 15; Mobile; rv:146.0) Gecko/146.0 Firefox/146.0', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.1 Safari/605.1.15']) assert.equal(inApp(u), false, u);
  for (const u of [chrome.replace('; K)', '; Pixel 9 Build/X; wv)'), 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148']) assert.equal(inApp(u), true, u);
});
test('each step of a first paste counts once, says only phone or computer, and unknown steps are dropped', () => {
  const kept = new Map(), sent = [], c = counter({ host: 'www.astrocom.space', box: { getItem: (k) => kept.get(k) ?? null, setItem: (k, v) => kept.set(k, v) }, send: (u) => sent.push(new URL(u).searchParams.get('p')) });
  c.step('out', true); c.step('out', true); c.step('wrong', false); c.step('ABC-DEF', true); assert.deepEqual(sent, ['step-out-phone', 'step-wrong-pc']);
  c.off = true; c.step('back', true); assert.equal(sent.length, 2);
});
