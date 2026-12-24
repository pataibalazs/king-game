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

test('for every good there are short lines about what the king regrets', () => {
  const lines = run('REGRET_LINES');
  assert.deepEqual(Object.keys(lines), ['gold', 'bread', 'wood', 'people', 'happiness']);
  Object.values(lines).forEach((some) => {
    assert.ok(some.length >= 5);
    some.forEach((line) => assert.ok(line.length <= 64, line));
  });
});

test('the row of guests has words for readers', () => {
  const text = run('eveningGuestsText');
  assert.equal(text([ada, ben, cid]), 'They got a yes: Ada, Cid. They got a no: Ben.');
  assert.equal(text([ben]), 'They got a no: Ben.');
  assert.equal(text([]), '');
});

test('whoever comes for the forced taxes has got no answer', () => {
  const text = run('eveningGuestsText');
  const collector = { ...guest('Tobias', true), isForced: true };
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
