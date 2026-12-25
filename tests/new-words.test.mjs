// The guests who come most often have the most to say, and a kingdom from before their new words hears them, too.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { loadRules } from './realm/kingdom.mjs';

const run = loadRules();
const MOST_SEEN = {
  'jingle-the-jester': 6, 'finn-highwind': 5, 'tib-and-tab': 6, 'lina-gallop': 5, 'little-lucian-lark': 5, 'woody-the-woodcutter': 5, 'old-eustace': 5, 'norbert-nodd': 5,
};
const LONGEST = { words: 103, answer: 60 };
const { guests } = run('new GuestBook()');
const mostSeen = Object.keys(MOST_SEEN).map((id) => guests.get(id));

test('those who come most often have three more visits than before', () => {
  mostSeen.forEach(({ id, visits }) => assert.equal(visits.length, MOST_SEEN[id], id));
});

test('all their lines are there, short enough, and nobody in the game says the same', () => {
  const everything = [...guests.values()].flatMap(({ visits }) => visits.flatMap(({ words, thanks, sorry }) => [words, thanks, sorry]));
  mostSeen.forEach(({ id, visits }) => visits.forEach(({ words, thanks, sorry }) => {
    assert.ok(words.length <= LONGEST.words, `${id}: ${words}`);
    [thanks, sorry].forEach((answer) => assert.ok(answer.length > 0 && answer.length <= LONGEST.answer, `${id}: ${answer}`));
    [words, thanks, sorry].forEach((line) => assert.equal(everything.filter((other) => other === line).length, 1, line));
  }));
});

test('funny ones stay cheap: 10 to 40 gold, only the two birthdays cost more', () => {
  const funny = mostSeen.filter(({ role }) => role === 'funny');
  const visits = funny.flatMap(({ visits: all }) => all);
  const amounts = visits.map(({ change }) => Math.abs(change.gold ?? 0));
  const expensive = amounts.filter((gold) => gold > 40);
  assert.deepEqual(expensive, [100]);
  amounts.filter((gold) => gold > 0).forEach((gold) => assert.ok(gold >= 10));
});

test('a guest who had told everything in an older kingdom is expected with the new words', () => {
  const audience = run('new Audience()');
  const { history } = audience.guestBook.planner;
  const old = { visitsDone: 2, nextDay: 9, lastPlanned: 5, lastBefore: -9, isFinished: true, ending: 1 };
  const saved = { ...Object.fromEntries(history), 'finn-highwind': old, 'zuri-hoopla': { ...old, visitsDone: 1 } };
  const unpackGuests = run('unpackGuests');
  unpackGuests(audience, { day: 20, place: 0, plannedDay: 20, morningGifts: {}, bigDays: [], coming: [], history: saved, counts: { 20: 7 } });
  assert.equal(history.get('finn-highwind').isFinished, false);
  assert.equal(history.get('zuri-hoopla').isFinished, true, 'nothing new to say');
  assert.equal(audience.guestBook.requestOf('finn-highwind').words, guests.get('finn-highwind').visits[2].words);
});
