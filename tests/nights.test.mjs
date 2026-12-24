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
    if (event) seen.push({ day, gold, id: event.id, isBad: nights.events.get(event.id).isBad && !event.isHelped });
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

test('nothing happens at a harbour that nobody has built, whatever the king has answered', () => {
  const player = openKingdom(3);
  const part = player.kingdom.part('night-events');
  const far = events.filter(({ needs }) => needs);
  assert.ok(far.length > 0);
  const answers = events.flatMap(({ causes }) => causes).map(({ key, yes }) => ({ key, id: key, day: 5, yes, name: 'Somebody' }));
  for (let i = 0; i < 300; i += 1) {
    Object.assign(part, { answers, tonight: undefined, last: {}, lastDay: 0, wasBad: false });
    part.plan(8);
    const { needs } = nights.events.get(part.tonight?.id) ?? {};
    assert.ok(!needs || player.kingdom.has(needs), part.tonight?.id);
  }
});

test('the numbers of the hall follow a night, a night without help counts as a bad one, and the words name what really comes', () => {
  const player = openKingdom(5);
  const part = player.kingdom.part('night-events');
  const { stockBar } = player.kingdom;
  stockBar.set({ gold: 400, bread: 200, wood: 200, people: 120, happiness: 100 });
  const helper = { key: 'x', id: 'x', day: 1, yes: true, name: 'Nobody' };
  part.choose('thief', 1, { helper });
  const { brave } = nights.events.get('thief');
  const { isHelped } = part.settle(!brave);
  assert.equal(isHelped, false);
  assert.equal(part.wasBad, true);
  stockBar.entries.forEach(({ amount, shown }, key) => assert.equal(shown, amount, key));
  player.court.rank = 4;
  const { id } = events.find(({ results }) => results.some(({ text }) => text.includes('thirty coins')));
  const told = [];
  for (let i = 0; i < 80; i += 1) {
    part.choose(id, 1);
    [true, false].forEach((answer) => told.push(part.settle(answer)));
  }
  assert.ok(!told.some(({ text }) => text.includes('thirty coins')));
});
