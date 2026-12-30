// A save by character name: what may be typed, what is asked for, and what the answers mean.
import test from 'node:test';
import assert from 'node:assert/strict';
import { profileName, readProfile } from '../engine/profile.mjs';
import { loadSave } from '../engine/parse.mjs';

const data = { OptLacc: [0], TimeAway: '{"GlobalTime":1790000000}', Lv0_0: [9] };
const answer = (status, body) => async (url, opt) => { answer.url = url; answer.opt = opt; return { status, ok: status === 200, json: async () => { if (body === undefined) throw new Error('x'); return body; } }; };
test('a name or the address of a profile', () => {
  for (const [t, n] of [['Ann', 'ann'], [' Ann_2 ', 'ann_2'], ['https://ann.idleonefficiency.com/', 'ann'], ['Ann.idleonefficiency.com/world-1/stamps', 'ann'], ['www.idleonefficiency.com', ''], ['https://www.idleonefficiency.com/profile/upload', ''], ['two words', ''], ['../x', ''], ['', ''], ['a?b', '']]) assert.equal(profileName(t), n, t);
});
test('the save comes back ready to read, and nothing but the name is sent', async () => {
  const r = await readProfile('Ann', answer(200, { ...data, playerNames: ['Ann'] }));
  assert.equal(answer.url, 'https://cdn.idleonefficiency.com/profiles/ann.json'); assert.ok(!answer.opt.body && answer.opt.credentials === 'omit' && answer.opt.referrerPolicy === 'no-referrer');
  assert.deepEqual(loadSave(r.save).names, ['Ann']); assert.deepEqual(loadSave({ rawData: data, playerNames: ['Ann'] }).names, ['Ann']);
});
test('every failure says what to do', async () => {
  await assert.rejects(readProfile('ann', answer(403)), /Press Upload there first/); await assert.rejects(readProfile('ann', answer(500)), /error \(500\)/);
  await assert.rejects(readProfile('ann', answer(200)), /not a save/); await assert.rejects(readProfile('ann', async () => { throw new Error('net'); }), /did not answer/);
  await assert.rejects(readProfile('a b', () => assert.fail('asked anyway')), /first character/);
});
