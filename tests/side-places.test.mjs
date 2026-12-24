// One round in a side place is worth about as much as one ordinary answer in the hall: never nothing, and never a second hall.
// These are the amounts of a hamlet; they grow with the rank, see evening-matters.test.mjs.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { loadGame } from './load-game.mjs';

const GOOD_ROUND = [6, 10]; // loaves or logs, so much an answer in the hall moves in a hamlet
const POOR_ROUND = 5;
const HALL_BREAD_A_DAY = 2.8; // what visitors bring a king who always says yes, see docs/balance.md
const HALL_PEOPLE_A_DAY = 2;
const run = loadGame({ last: 'src/inn.js', without: ['src/sound.js', 'src/day-plan.js'], world: { localStorage: { getItem: () => null, setItem() {} } } });
const numbers = run('({ KITCHEN_SHARE, FOREST_SHARE, FOREST_SWINGS, WOOD_FOR_BLOW, INN_REWARDS, ROUND_MOST, CATCHES, WORMS_PER_DAY })');

test('a perfect round pays more than a poor one, and a poor one still pays', () => {
  const { KITCHEN_SHARE, FOREST_SHARE, FOREST_SWINGS, WOOD_FOR_BLOW, INN_REWARDS, ROUND_MOST } = numbers;
  const forest = (good, perfect) => Math.ceil((good + perfect * 2) * WOOD_FOR_BLOW * FOREST_SHARE); // blows
  const kitchen = (rolls) => Math.ceil(rolls * KITCHEN_SHARE);
  const [least, most] = GOOD_ROUND;
  [forest(6, 5), kitchen(42)].forEach((amount) => assert.ok(amount >= least && amount <= most, `good: ${amount}`));
  [forest(5, 1), kitchen(20)].forEach((amount) => assert.ok(amount <= POOR_ROUND, `poor: ${amount}`));
  [forest(1, 0), kitchen(1)].forEach((amount) => assert.equal(amount, 1));
  assert.ok(forest(0, FOREST_SWINGS) > most && forest(0, FOREST_SWINGS) <= ROUND_MOST.wood);
  assert.ok(kitchen(56) > most && kitchen(56) <= ROUND_MOST.bread); // more rolls than anybody catches in 30 seconds
  const people = INN_REWARDS.map((reward) => reward.people);
  const best = Math.max(...people);
  const worst = Math.min(...people);
  assert.ok(worst >= 1 && best > worst && best <= HALL_PEOPLE_A_DAY + 1);
  assert.ok(best <= ROUND_MOST.people);
  assert.equal(INN_REWARDS.at(-1).turns, Infinity);
});

test('a day of fishing brings no more bread than the hall, and hardly any gold', () => {
  const { CATCHES, WORMS_PER_DAY } = numbers;
  const allWeights = CATCHES.reduce((sum, { weight }) => sum + weight, 0);
  const aDayOf = (key) => CATCHES.reduce((sum, { weight, change }) => sum + (weight / allWeights) * (change?.[key] ?? 0), 0) * WORMS_PER_DAY;
  assert.ok(aDayOf('bread') > 1 && aDayOf('bread') <= HALL_BREAD_A_DAY + 0.3, `${aDayOf('bread')}`);
  assert.ok(aDayOf('gold') <= 4); // a villager brings 10 to 30
});
