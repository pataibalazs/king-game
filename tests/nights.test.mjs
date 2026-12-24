// What happens in the dark, see src/court/nights.js: every cause is somebody who can really come, and nobody is robbed twice.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

const { openKingdom } = createRequire(import.meta.url)('../tools/balance/court.js');
const LONGEST = 135; // signs of a reason under the picture
const DAYS = 45;

const { game, rows, kingdom } = openKingdom(1);
const nights = kingdom.part('night-events');
const events = [...nights.events.values()];
const { guestBook, storybook } = game.audience;
const isKnown = (key) => {
  const [id, visit = '0'] = key.split('#');
  const guest = guestBook.guests.get(id);
  return rows.has(key) || rows.has(`special:${key}`) || storybook.chapters.has(key) || storybook.regulars.some((regular) => regular.id === key) || Number(visit) < (guest?.visits.length ?? 0);
};

test('every reason belongs to an answer that somebody can give', () => {
  const keys = events.flatMap(({ causes, helpers }) => [...causes, ...helpers]).map(({ key }) => key);
  assert.deepEqual(keys.filter((key) => !isKnown(key)), []);
});

test('every event has words for luck, for some answers, and an end', () => {
  events.forEach(({ id, words, luck, causes, helpers, end, choice, results, isBad }) => {
    assert.ok(words && luck.length > 0 && causes.length >= 5, id);
    assert.ok(!isBad || helpers.length >= 2, `${id} has nobody who helps`);
    assert.ok(choice ? results.some(({ yes }) => yes) && results.some(({ yes }) => !yes) : end, id);
    [...causes, ...helpers].forEach(({ text }) => assert.ok(text.length > 0 && text.length <= LONGEST, `${id}: ${text}`));
    assert.ok(nights.pictures[id], `${id} has no picture`);
  });
});

test('nothing bad comes on two evenings in a row, and not to a king with debts', () => {
  const player = openKingdom(7);
  const part = player.kingdom.part('night-events');
  const happen = part.happen.bind(part);
  const seen = [];
  part.happen = () => {
    const [gold, day] = [player.amounts().gold, player.day];
    const event = happen(true);
    if (event) seen.push({ day, gold, id: event.id, isBad: nights.events.get(event.id).isBad && !event.helper });
    return event;
  };
  while (player.day <= DAYS) {
    while (!player.isDayOver) player.answer(player.ask().canPay && player.game.decisions % 2 === 0);
    player.sleep();
  }
  const bad = seen.filter(({ isBad }) => isBad);
  assert.ok(seen.length > DAYS / 5, `only ${seen.length} evenings`);
  bad.forEach(({ day, gold }, i) => {
    assert.ok(gold >= 0);
    assert.ok(i === 0 || day - bad[i - 1].day > 1);
  });
});
