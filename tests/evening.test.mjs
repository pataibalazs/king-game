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

test('a line of the evening says about whom it is, unless the name stands in it', async () => {
  const page = await openPage();
  const isNamedIn = page.run('isNamedIn');
  assert.ok(isNamedIn('Pip the hen ran away.', 'Pip the Hen'));
  assert.ok(isNamedIn('The miller brought bread.', 'Odo the Miller'));
  assert.ok(!isNamedIn('The fire went out.', 'Odo the Miller'));
  const { storybook } = page.audience;
  storybook.takeNews();
  storybook.tellAbout({ name: 'Yorick' }, 'The fire went out.');
  storybook.tellAbout({ name: 'Pip the Hen' }, 'Pip the hen ran away.');
  const { news, tellers } = storybook;
  assert.equal(news.length, 2);
  assert.equal(JSON.stringify([...tellers]), JSON.stringify([['The fire went out.', 'Yorick']]));
  storybook.takeNews();
  assert.equal(storybook.tellers.size, 0);
});

test('the evening knows everybody who has been here, also somebody from the street who never comes again', async () => {
  const { audience } = await openPage();
  const { storybook } = audience;
  const everybody = [...storybook.regulars, ...storybook.chapters.values()];
  storybook.regulars = [];
  everybody.forEach(({ id, name }) => {
    const person = audience.personOf(id);
    assert.equal(person?.name, name, id);
    assert.ok(person.look, id);
  });
});
