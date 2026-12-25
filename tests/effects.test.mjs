// What a yes brings at once, in the evening, or every evening for some days.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { loadGame } from './load-game.mjs';
import { openPage } from './open-page.mjs';

const run = loadGame({ last: 'src/save.js', without: ['src/day-plan.js', 'src/sound.js'] });
const plain = (value) => JSON.parse(JSON.stringify(value)); // an object of this file, not of the game
const TIMINGS = plain(run('GUEST_TIMINGS'));
const START = { gold: 100, bread: 10, wood: 10, people: 10, happiness: 50 };
const partsOf = (id, change, accepted = true) => plain(run('partsOfAnswer')({ id }, accepted, change));
const NOW = 'farmer-gus';
const EVENING = 'woody-the-woodcutter';
const WEEK = 'poppy-the-baker';
const FOR_EVER = 'marnie-the-fishwife';

// Plays evenings until nothing comes any more, and returns what came on each.
function eveningsAfter(later, amounts = START) {
  const effects = run('new RunningEffects()');
  effects.begin('x', later);
  const evenings = [];
  let before = amounts;
  for (let day = 1; effects.running.length > 0 && day < 50; day += 1) {
    before = effects.endDay(day, before, []);
    evenings.push(...plain(effects.arrived));
  }
  return { evenings, after: plain(before) };
}

test('every guest of the game has a timing, and every timing is one of the three', () => {
  const ours = new Set(run('LATER_GUESTS')); // they are not at this court now, and bring everything at once
  const ids = Array.from(run('new GuestBook()').guests.keys()).filter((id) => !ours.has(id));
  assert.deepEqual(Object.keys(TIMINGS).sort(), ids.sort());
  Object.entries(TIMINGS).forEach(([id, { timing, lasts }]) => {
    assert.ok(['now', 'evening', 'daily'].includes(timing), id);
    const hasRightDays = timing === 'daily' ? Number.isInteger(lasts) && lasts >= 0 : lasts === undefined;
    assert.ok(hasRightDays, id);
  });
  assert.deepEqual([NOW, EVENING, WEEK, FOR_EVER].map((id) => TIMINGS[id]), [{ timing: 'now' }, { timing: 'evening' }, { timing: 'daily', lasts: 7 }, { timing: 'daily', lasts: 0 }]);
});

test('now: everything happens with the answer', () => {
  const change = { gold: -40, bread: 25, happiness: 1 };
  assert.deepEqual(partsOf(NOW, change), { now: change, later: null });
  assert.deepEqual(partsOf('tax-collector', { gold: 200, people: -2, happiness: -12 }), { now: { gold: 200, people: -2, happiness: -12 }, later: null });
});

test('evening: the price at once, the goods at the end of the same day', () => {
  const { now, later } = partsOf(EVENING, { bread: -8, wood: 30, happiness: 1 });
  assert.deepEqual(now, { bread: -8, happiness: 1 });
  const { evenings } = eveningsAfter(later);
  assert.deepEqual(evenings, [{ id: 'x', change: { wood: 30 }, evenings: 0 }]);
});

test('daily: whole parts on every evening, the first on the same one, and the sum is what it always was', () => {
  const { now, later } = partsOf(WEEK, { wood: -8, gold: 60, happiness: 1 });
  assert.deepEqual(now, { wood: -8, happiness: 1 });
  const { evenings, after } = eveningsAfter(later);
  assert.deepEqual(evenings.map(({ change }) => change.gold), [9, 9, 9, 9, 8, 8, 8]);
  assert.deepEqual(evenings.map((part) => part.evenings), [6, 5, 4, 3, 2, 1, 0]);
  assert.equal(after.gold, START.gold + 60);
});

test('whoever stays for ever brings the goods of the visit in one evening', () => {
  const { later } = partsOf(FOR_EVER, { gold: -40, bread: 5, happiness: 1 });
  assert.deepEqual(later, { left: { bread: 5 }, evenings: 1 });
});

test('small things end earlier, and nobody promises evenings on which nothing comes', () => {
  const { evenings } = eveningsAfter({ left: { bread: 2, wood: 1 }, evenings: 7 });
  assert.deepEqual(evenings.map(({ change }) => change), [{ bread: 1, wood: 1 }, { bread: 1 }]);
  assert.deepEqual(evenings.map((part) => part.evenings), [1, 0]);
});

test('whoever only takes something brings the happiness later, and a no is always felt at once', () => {
  assert.deepEqual(partsOf(EVENING, { gold: -10, happiness: 2 }), { now: { gold: -10 }, later: { left: { happiness: 2 }, evenings: 1 } });
  assert.deepEqual(partsOf(WEEK, { happiness: -1, wood: 15 }, false), { now: { happiness: -1, wood: 15 }, later: null });
});

test('the sum is the same for every visit of every guest', () => {
  const { guests } = run('new GuestBook()');
  guests.forEach(({ id, role, visits }) => visits.forEach((visit) => {
    const whole = plain(run('changeOfAnswer')({ ...visit, id }, true, role, { happiness: 50 }));
    const { now, later } = partsOf(id, whole);
    const rich = { gold: 5000, bread: 500, wood: 500, people: 500, happiness: 50 };
    const atOnce = run('amountsAfter')(rich, now);
    const { after } = later ? eveningsAfter(later, atOnce) : { after: plain(atOnce) };
    assert.deepEqual(after, plain(run('amountsAfter')(rich, whole)), id);
    Object.entries(whole).filter(([, amount]) => amount < 0).forEach(([key, amount]) => assert.equal(now[key], amount, `${id} is paid at once`));
  }));
});

test('an evening is paid once, happiness stays on its scale, and presents without an end come every evening', () => {
  const effects = run('new RunningEffects()');
  effects.begin('x', { left: { gold: 10, happiness: 4 }, evenings: 2 });
  const presents = [{ id: 'dame-tally-coffers', change: { gold: 1 } }];
  const first = effects.endDay(3, { ...START, happiness: 99 }, presents);
  assert.deepEqual([first.gold, first.happiness], [106, 100]);
  assert.deepEqual(plain(effects.arrived), [{ id: 'x', change: { gold: 5, happiness: 1 }, evenings: 1 }, { id: 'dame-tally-coffers', change: { gold: 1 } }]);
  assert.equal(effects.endDay(3, first, presents), first);
  const second = effects.endDay(4, first, presents);
  assert.equal(second.gold, 112);
});

// ---- the save; the evening itself is played in browser/news-cards.test.mjs
test('a save keeps what is still to come, and an evening that is opened again does not pay twice', async () => {
  const page = await openPage();
  const { audience } = page;
  audience.effects.begin(WEEK, { left: { gold: 60 }, evenings: 7 });
  audience.guestBook.morningGifts = { people: 1 };
  const beforeEvening = page.save();
  const paid = plain(audience.endDay(1, START));
  assert.deepEqual([paid.gold, paid.people], [START.gold + 9, START.people + 1]);
  const evening = page.save();
  assert.deepEqual(evening.effects.running, [{ id: WEEK, left: { gold: 51 }, evenings: 6 }]);

  const early = await openPage({ saved: beforeEvening });
  assert.deepEqual(plain(early.audience.endDay(1, START)), paid);
  const late = await openPage({ saved: evening });
  assert.deepEqual(plain(late.audience.endDay(1, paid)), paid);
  assert.deepEqual(plain(late.audience.effects.arrived), [{ id: WEEK, change: { gold: 9 }, evenings: 6 }, { id: 'doug-deepwell', change: { people: 1 } }]);
  assert.equal(late.audience.endDay(2, paid).gold, paid.gold + 9);
});

test('an older save has nothing to come, and nonsense is no kingdom', async () => {
  const page = await openPage();
  page.answer();
  const { effects, ...older } = plain(page.save());
  const isKingdom = page.run('isKingdom');
  assert.ok(isKingdom(older));
  const opened = await openPage({ saved: older });
  assert.deepEqual(plain(opened.audience.effects.pack()), { running: [], paidOn: 0, arrived: [] });
  const good = { running: [{ id: 'x', left: { gold: 5 }, evenings: 2 }], paidOn: 1, arrived: [{ id: 'x', change: { gold: 5 } }] };
  assert.ok(isKingdom({ ...older, effects: good }));
  const nonsense = [5, {}, { ...good, paidOn: -1 }, { ...good, running: [{ id: 'x', left: { gold: -5 }, evenings: 2 }] }, { ...good, running: [{ id: 'x', left: { gold: 5 }, evenings: 0 }] }, { ...good, arrived: [{ id: 5, change: {} }] }];
  nonsense.forEach((bad) => assert.ok(!isKingdom({ ...older, effects: bad }), JSON.stringify(bad)));
});
