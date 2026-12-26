// A slow connection: the guests of the date come to be known after the first day was planned, but before the doors open.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { MONDAY, PLANS, TUESDAY, USUAL_DAY, openPage } from './open-page.mjs';

const QUEUE_LENGTH = 6;
const PLAN = PLANS[TUESDAY];
const keepPlan = (page, guests = PLAN) => page.run('(date, guests) => dayPlan.keep(date, guests)')(TUESDAY, guests);

// Like inviteLate() in game.js.
function openDoors(page) {
  page.queue = page.audience.inviteLate(page.queue, page.day);
  page.wanted = page.audience.countOf(page.day);
}

test('a plan that comes before the doors open is used on a first day and in every kingdom whose day has not begun', async () => {
  for (let daysBefore = 0; daysBefore < 12; daysBefore += 1) {
    const page = await openPage({ date: TUESDAY, answer: () => null });
    for (let i = 0; i < daysBefore; i += 1) page.playDay(i % 2 === 0);
    keepPlan(page);
    openDoors(page);
    assert.equal(page.queue.length, QUEUE_LENGTH);
    const day = page.playDay();
    assert.deepEqual(page.guestsOf(day), PLAN);
    for (let i = 0; i < 6; i += 1) assert.equal(page.playDay().length, USUAL_DAY);
  }
});

test('whoever was chosen by chance and went home unseen is not taken for somebody who was here', async () => {
  const page = await openPage({ date: TUESDAY, answer: () => null });
  const chosen = page.queue.map(({ id }) => id).filter((id) => !PLAN.includes(id));
  keepPlan(page);
  openDoors(page);
  const { history } = page.audience.guestBook.planner;
  const { lastPlanned: never } = page.run('DayPlanner.newHistory()');
  chosen.forEach((id) => {
    const isExpected = page.audience.guestBook.isExpectedAfter(0, id);
    const isWaiting = page.queue.some((request) => request.id === id);
    if (!isWaiting) assert.equal(isExpected, false, id);
    if (!isWaiting) assert.equal(history.get(id).lastPlanned, never, id);
  });
});

test('without a new plan the same people stay outside, and guests of a date come only once', async () => {
  const page = await openPage({ date: TUESDAY, answer: () => null });
  const before = page.queue;
  openDoors(page);
  assert.equal(page.queue, before);
  keepPlan(page);
  openDoors(page);
  page.playDay();
  const second = page.queue;
  openDoors(page);
  assert.equal(page.queue, second);
});

test('the tax collector and the angry villagers still come when the plan comes late', async () => {
  const page = await openPage({ date: TUESDAY, answer: () => null });
  page.playDay();
  page.audience.effects.running = []; // Monky could have calmed everybody on the first day
  const visitors = page.run("['tax-collector', 'angry-villagers'].map((id) => realmRequest({ id }))");
  const ids = visitors.map(({ id }) => id);
  page.queue = page.audience.makeRoomFor(visitors, page.queue, page.day);
  keepPlan(page);
  openDoors(page);
  const day = page.playDay();
  const seen = day.map(({ id }) => id);
  assert.equal(day.length, USUAL_DAY);
  ids.forEach((id) => assert.equal(seen.filter((other) => other === id).length, 1, id));
  const fromPlan = seen.filter((id) => PLAN.includes(id));
  assert.equal(fromPlan.length, USUAL_DAY - ids.length);
});

test('the guests are expected only while the server has not answered and nobody knows them', async () => {
  const isExpecting = (page) => page.audience.isExpectingPlan;
  const slow = await openPage({ date: TUESDAY, delay: 1500 });
  assert.equal(isExpecting(slow), true);
  keepPlan(slow);
  assert.equal(isExpecting(slow), false, 'they are known');

  const quick = await openPage({ date: TUESDAY });
  assert.equal(isExpecting(quick), false);
  const noPlan = await openPage({ date: TUESDAY, answer: () => null });
  assert.equal(isExpecting(noPlan), false);
  const offline = await openPage({ date: TUESDAY, answer: () => { throw new Error('offline'); } });
  assert.equal(isExpecting(offline), false);
  const file = await openPage({ date: TUESDAY, protocol: 'file:' });
  assert.equal(isExpecting(file), false);
});

test('what this browser knows already is not waited for', async () => {
  const known = await openPage({ date: MONDAY });
  await new Promise((resolve) => { setTimeout(resolve, 20); });
  const nextDate = await openPage({ date: TUESDAY, storage: known.storage, delay: 1500 });
  assert.equal(nextDate.audience.isExpectingPlan, false, 'yesterday asked for it');
  const noPlan = await openPage({ date: TUESDAY, answer: () => null });
  const again = await openPage({ date: TUESDAY, storage: noPlan.storage, delay: 1500 });
  assert.equal(again.audience.isExpectingPlan, false, 'today has no plan');
});
