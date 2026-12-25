// What happens when two parts of the court meet on one day: somebody is sent away while the plan of the day goes on, a real feast and an
// invitation want the same place, a ruler comes on the day on which somebody waits at the end of the queue.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test } from 'node:test';

const { openKingdom } = createRequire(import.meta.url)('../tools/balance/court.js');
const plain = (value) => JSON.parse(JSON.stringify(value ?? null));
const DAY = 22;

// The kingdom on a day in the middle, with the first one of the day in front.
function openOn(seed = 5) {
  const world = openKingdom(seed);
  world.run(`{
    const { game, audience } = kingdom;
    game.day = ${DAY};
    Object.assign(audience, { day: ${DAY}, place: 0, returning: [] });
    audience.guestBook.plannedDay = ${DAY + 1};
    [${DAY - 1}, ${DAY}, ${DAY + 1}].forEach((day) => audience.guestBook.guestCounts.set(day, 3));
  }`);
  return world;
}

test('whoever is sent away gives his place back, and nobody of the plan is missing or comes twice', () => {
  const { kingdom } = openOn();
  const { audience } = kingdom;
  const pocket = kingdom.part('pocket');
  audience.place = 4; // four stand in the queue
  audience.place -= 1; // as in freePlace()
  pocket.late.push({ why: 'soup', from: DAY, day: DAY, guest: { id: 'ben-the-carpenter' }, isDone: false, isServed: false });
  assert.equal(audience.placeInPlan, 4, 'the fifth one of the plan comes next');
  assert.equal(audience.countOf(DAY), audience.planOf(DAY).length, 'he comes back on the same day');
  pocket.late[0].why = 'sleep';
  pocket.late[0].day = DAY + 1;
  assert.equal(audience.countOf(DAY), audience.planOf(DAY).length - 1);
  assert.equal(audience.countOf(DAY + 1), audience.planOf(DAY + 1).length + 1);
});

test('who comes because of this day cannot be sent to another one', () => {
  const { kingdom, run } = openOn();
  const pocket = kingdom.part('pocket');
  const ask = (id) => run(`courtScales.weigh(specials.requestOf({ id: '${id}' }))`);
  ['special:journey:hills-invite', 'special:feast:liar', 'special:hard:frost-queen'].forEach((id) => assert.ok(pocket.isOnlyToday(ask(id)), id));
  assert.ok(!pocket.isOnlyToday(ask('special:queen:goat')));
  run(`kingdom.part('special-days').begin('ink', ${DAY})`);
  assert.ok(pocket.isOnlyToday(ask('special:queen:goat')), 'a day of its own has a list of its own');
});

test('an invitation leaves the place of a real feast alone, and only its own guest can bring it', () => {
  const { kingdom } = openOn();
  const { audience } = kingdom;
  const journeys = kingdom.part('journey');
  kingdom.part('feast-days').visits = [{ name: 'buyer', day: DAY, at: 2 }];
  journeys.invitation = { kind: 'hills', day: DAY };
  const plan = audience.planOf(DAY);
  assert.equal(plan[2], 'feast');
  assert.notEqual(journeys.placeOfInvitation(plan), 2);
  journeys.answered({ id: 'special:journey:snow-invite' }, true);
  assert.equal(journeys.now, undefined);
  journeys.answered({ id: 'special:journey:hills-invite' }, true);
  assert.equal(journeys.now.kind, 'hills');
});

test('the day after a journey is as long in the evening as it was in the morning', () => {
  const { kingdom } = openOn();
  const { audience, game } = kingdom;
  const journeys = kingdom.part('journey');
  journeys.invitation = { kind: 'hills', day: DAY - 1 };
  journeys.answerInvitation(true);
  game.day = DAY + 1;
  const before = plain(audience.planOf(DAY + 1));
  journeys.morning(DAY + 1);
  assert.equal(journeys.now, undefined);
  assert.deepEqual(plain(audience.planOf(DAY + 1)), before);
});

test('a ruler is the last one of the day, and the one who waits at the end comes before him', () => {
  const { kingdom, run } = openOn();
  const { audience } = kingdom;
  run(`court.trial = trials.choose(0); court.trialDay = ${DAY}; kingdom.part('ways').lateDay = ${DAY}`);
  const last = audience.countOf(DAY) - 1;
  const at = (place) => { audience.place = place; return audience.lateCaller(); };
  assert.ok(at(last).trial);
  assert.equal(at(last - 1).id, 'special:way:barney-late');
  assert.ok(!at(last - 2));
});

test('a bet hears everything that a guest moves, and one until supper ends with the day', () => {
  const { kingdom, run } = openOn();
  const bets = kingdom.part('bets');
  const bet = (key, goal) => { bets.active = { key, goal, gold: 50, purse: 20, marks: '' }; bets.result = undefined; };
  bet('thrift', 1);
  run('kingdom.game.nextRequest = {}');
  bets.answered({ id: 'a' }, true, []);
  assert.ok(bets.active, 'he has another question');
  run('kingdom.game.nextRequest = null');
  bets.wentOn({ id: 'a', isStep: true }, true, [{ key: 'gold', difference: -40 }]);
  assert.equal(bets.result.won, false);
  bet('bread', 3);
  bets.answered({ id: 'a' }, false, []);
  bets.evening();
  assert.equal(bets.result.won, true);
  bet('homes', 3);
  bets.evening();
  assert.equal(bets.result.won, false);
});

test('a new king hears nothing of what was promised to the old one', () => {
  const { kingdom, run } = openOn();
  const story = kingdom.part('so-far');
  assert.ok(story.hasCome(DAY - 5, 3));
  assert.ok(!story.hasCome(DAY - 1, 3));
  run('court.kings = 2');
  story.morning(DAY - 3);
  assert.ok(!story.hasCome(DAY - 5, 3));
  assert.ok(story.hasCome(DAY - 3, 2));
  const copy = plain(story.pack());
  story.unpack(copy);
  assert.deepEqual(plain(story.pack()), copy);
});
