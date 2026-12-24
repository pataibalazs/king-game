// The guests of the day: their place in the save, and what the evening says about them.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { loadGame } from './load-game.mjs';
import { openPage } from './open-page.mjs';

const run = loadGame({ last: 'src/evening-guests.js', without: ['src/day-plan.js', 'src/sound.js', 'src/economy.js'] });
const guest = (name, accepted) => ({ name, accepted });
const ada = guest('Ada', true);
const ben = guest('Ben', false);
const cid = guest('Cid', true);

test('the evening counts who went home happy', () => {
  const mood = run('eveningMood');
  assert.equal(mood([ada, ben, cid]), '2 went home happy, 1 did not.');
  assert.equal(mood([ada, cid]), 'Everybody went home happy.');
  assert.equal(mood([ben]), 'Nobody went home happy.');
  assert.equal(mood([]), '');
});

test('the row of guests has words for readers', () => {
  const text = run('eveningGuestsText');
  assert.equal(text([ada, ben, cid]), 'They got a yes: Ada, Cid. They got a no: Ben.');
  assert.equal(text([ben]), 'They got a no: Ben.');
  assert.equal(text([]), '');
});

test('whoever comes for the forced taxes is neither happy nor unhappy', () => {
  const mood = run('eveningMood');
  const text = run('eveningGuestsText');
  const collector = { ...guest('Tobias', true), isForced: true };
  const paid = { ...guest('Tobias', true), isForced: false };
  assert.equal(mood([collector, ada, ben, cid]), '2 went home happy, 1 did not.');
  assert.equal(mood([collector, ada, cid]), 'Everybody went home happy.');
  assert.equal(mood([collector, ben]), 'Nobody went home happy.');
  assert.equal(mood([collector]), '');
  assert.equal(mood([paid, ben]), '1 went home happy, 1 did not.', 'the king could have said no');
  assert.equal(text([collector, ada, ben]), 'They got a yes: Ada. They got a no: Ben. The king had no choice: Tobias.');
});

test('a save is good with today\'s guests and without them, but not with nonsense', async () => {
  const page = await openPage();
  page.answer();
  const old = page.save();
  const isKingdom = page.run('isKingdom');
  assert.equal(page.run('SAVE_VERSION'), 2);
  assert.ok(isKingdom(old));
  assert.ok(isKingdom({ ...old, today: [] }));
  assert.ok(isKingdom({ ...old, today: [{ id: 'magnifico', accepted: true }] }));
  assert.ok(isKingdom({ ...old, today: [{ id: 'tax-collector', accepted: true, isForced: true }] }));
  const nonsense = ['magnifico', {}, [5], [{ id: 5, accepted: true }], [{ id: 'magnifico' }], [{ id: 'magnifico', accepted: 'yes' }], [{ id: 'tax-collector', accepted: true, isForced: 'yes' }]];
  nonsense.forEach((today) => assert.ok(!isKingdom({ ...old, today }), JSON.stringify(today)));
});
