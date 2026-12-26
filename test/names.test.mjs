// Character names when the copied save has none, as with Toolbox's "Copy raw data".
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadSave } from '../engine/parse.mjs';
import { nameGuess, cleanNames, unnamed } from '../engine/names.mjs';

const save = (more = {}) => ({ OptLacc: [0], TimeAway: { GlobalTime: 1 }, Lv0_0: [9, 1, 1, 1, 1, 1, 1, 1, 50], Lv0_1: [9, 1, 1, 1, 1, 1, 1, 1, 90], Lv0_2: [9, 1, 1, 1, 1, 1, 1, 1, 70], ...more });

test('names beside the save are used, and one missing name does not cost the others', () => {
  assert.deepEqual(loadSave({ data: save(), charNames: ['Ann', 'Bo', 'Cy'] }).names, ['Ann', 'Bo', 'Cy']);
  assert.deepEqual(loadSave({ data: save(), charNames: ['Ann', null, 'Cy'] }).names, ['Ann', 'Character 2', 'Cy']);
  assert.deepEqual(loadSave({ data: save(), charNames: ['Ann', 'Bo'] }).names, ['Ann', 'Bo', 'Character 3']);
  assert.deepEqual(loadSave({ data: save(), charNames: { 0: 'Ann', 2: 'Cy' } }).names, ['Ann', 'Character 2', 'Cy']);
});

test('without them the character cogs give the names, sorted by Construction level', () => {
  const s = loadSave(save({ CogO: ['Player_Cy', 'Blank', 'Player_Bo', 'Player_Ann'], CogM: { 0: { a: 70 }, 2: { a: 90 }, 3: { a: 50 } } }));
  assert.ok(unnamed(s)); assert.deepEqual(nameGuess(s), { found: ['Ann', 'Bo', 'Cy'], guess: ['Ann', 'Bo', 'Cy'] });
});

test('nothing is guessed when the cogs do not cover everyone', () => {
  assert.deepEqual(nameGuess(loadSave(save({ CogO: ['Player_Cy'], CogM: { 0: { a: 70 } } }))), { found: ['Cy'], guess: ['', '', ''] });
  assert.deepEqual(nameGuess(loadSave(save())), { found: [], guess: ['', '', ''] });
});

test('typed names are trimmed and anything else is dropped', () => { assert.deepEqual(cleanNames([' Ann ', 5, 'x'.repeat(99)]), ['Ann', '', 'x'.repeat(30)]); assert.equal(cleanNames('Ann'), null); });
