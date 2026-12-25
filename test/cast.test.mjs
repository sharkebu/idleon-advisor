// The character on stage has to be the one the job is for.
import test from 'node:test';
import assert from 'node:assert/strict';
import { actor } from '../engine/cast.mjs';
import { BOARDS } from '../engine/boards/index.mjs';

const T = [['Arcane Cultist', 800], ['Royal Guardian', 850], ['Wind Walker', 700], ['Death Bringer', 780], ['Wind Walker', 760], ['Voidwalker', 790]].map(([cls, level], i) => ({ cls, level, name: `C${i}`, skills: [{ n: 'Fishing', lv: i }] }));
const who = (v, team) => { const a = actor(v, T, team); return [a.who, a.how]; };

test('cast: a job of one class puts that class on stage', () => {
  assert.deepEqual(who({ id: 'compass:medallion', board: 'compass', act: 'In Tempest Form, hunt a missing medallion.' }), [4, 'own']);
  assert.deepEqual(who({ id: 'compass:luck', board: 'compass', act: 'Level the medallion nodes.' }), [4, 'own']);
  assert.deepEqual(who({ id: 'grimoire:next', board: 'grimoire', act: 'Push total levels.' }), [3, 'own']);
  assert.deepEqual(who({ id: 'tesseract:farm', board: 'tesseract', act: 'Farm Red tachyons.' }), [0, 'own']);
  assert.deepEqual(who({ id: 'x', act: 'Learn Whale Wallop on a Beast Master.' }), [4, 'own'], 'a grown class counts');
  assert.deepEqual(who({ id: 'x', act: 'Farm statues with a Divine Knight-line setup.' }), [1, 'own']);
});
test('cast: the team plan decides between two of a class, a named character always wins', () => {
  assert.deepEqual(who({ id: 'compass:dust', board: 'compass', act: '' }, [{ i: 2, board: 'compass' }]), [2, 'own']);
  assert.deepEqual(who({ id: 'quest:x', who: 5, board: 'compass' }), [5, 'own']);
});
test('cast: other jobs say who can do them', () => {
  assert.deepEqual(who({ id: 'emperor:fight', act: 'Use your attempts on your highest-damage character.' }), [1, 'strong']);
  assert.deepEqual(who({ id: 'gallery:podiums', act: 'Check that your strongest trophies are on podiums' }), [null, 'any']);
  assert.deepEqual(who({ id: 'tome:1', act: 'Level wizard towers.' }), [null, 'any']);
  assert.deepEqual(who({ id: 'sampling:sample-fish', act: 'Re-sample goldfish.' }), [5, 'best']);
  assert.deepEqual(who({ id: 'goal:send', goal: true, title: 'Move 3 characters' }), [null, 'team']);
  assert.deepEqual(actor({ id: 'x', act: 'Use a Siege Breaker.' }, T), { who: null, how: 'class', cls: 'Siege Breaker' });
});
test('cast: every board that belongs to a class is a real board', () => {
  for (const id of ['grimoire', 'tesseract', 'compass', 'compass-hunt', 'medallions', 'royal-outposts', 'royal-armory', 'royal-statues']) assert.ok(BOARDS.some((b) => b.id === id), id);
});
