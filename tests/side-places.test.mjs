// One round in a side place is worth about as much as one guest in the hall: never nothing, and never a second hall.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { loadGame } from './load-game.mjs';

const MOST_OF_A_ROUND = 5; // goods
const HALL_BREAD_A_DAY = 2.8; // what visitors bring a king who always says yes, see docs/balance.md
const HALL_PEOPLE_A_DAY = 2;
const run = loadGame({ last: 'src/inn.js', without: ['src/sound.js', 'src/day-plan.js'], world: { localStorage: { getItem: () => null, setItem() {} } } });
const numbers = run('({ KITCHEN_SHARE, FOREST_SHARE, FOREST_SWINGS, WOOD_FOR_BLOW, INN_REWARDS, CATCHES, WORMS_PER_DAY })');

test('a perfect round pays more than a poor one, and a poor one still pays', () => {
  const { KITCHEN_SHARE, FOREST_SHARE, FOREST_SWINGS, WOOD_FOR_BLOW, INN_REWARDS } = numbers;
  const perfectForest = Math.ceil(FOREST_SWINGS * WOOD_FOR_BLOW * 2 * FOREST_SHARE);
  const perfectKitchen = Math.ceil(56 * KITCHEN_SHARE); // more rolls than anybody catches in 30 seconds
  const poorForest = Math.ceil(WOOD_FOR_BLOW * FOREST_SHARE);
  const poorKitchen = Math.ceil(KITCHEN_SHARE);
  [perfectForest, perfectKitchen].forEach((amount) => assert.ok(amount >= 3 && amount <= MOST_OF_A_ROUND, `${amount}`));
  [poorForest, poorKitchen].forEach((amount) => assert.equal(amount, 1));
  const people = INN_REWARDS.map((reward) => reward.people);
  const best = Math.max(...people);
  const worst = Math.min(...people);
  assert.ok(worst >= 1 && best > worst && best <= HALL_PEOPLE_A_DAY);
  assert.equal(INN_REWARDS.at(-1).turns, Infinity);
});

test('a day of fishing brings no more bread than the hall, and hardly any gold', () => {
  const { CATCHES, WORMS_PER_DAY } = numbers;
  const allWeights = CATCHES.reduce((sum, { weight }) => sum + weight, 0);
  const aDayOf = (key) => CATCHES.reduce((sum, { weight, change }) => sum + (weight / allWeights) * (change?.[key] ?? 0), 0) * WORMS_PER_DAY;
  assert.ok(aDayOf('bread') > 1 && aDayOf('bread') <= HALL_BREAD_A_DAY + 0.3, `${aDayOf('bread')}`);
  assert.ok(aDayOf('gold') <= 4); // a villager brings 10 to 30
});
