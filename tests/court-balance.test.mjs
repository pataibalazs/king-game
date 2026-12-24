// Plays some kingdoms without a picture (see tools/balance/court.js) and looks whether the money is worth something:
// a careful king rises, a king who says yes to everybody has debts, and one who says no to everybody gets nowhere.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

const { play } = createRequire(import.meta.url)('../tools/balance/court.js');
const KINGDOMS = 4;
const DAYS = 40;
const SIZES = [1, 1.5, 2, 3, 4]; // of the ranks, see rank.js

const sizeOn = ({ ranks }, day) => SIZES[ranks.filter((rank) => rank.day < day).length];
const middle = (numbers) => [...numbers].sort((a, b) => a - b)[Math.floor(numbers.length / 2)];
const shareOf = (list, isTrue) => list.filter(isTrue).length / list.length;

function eveningsOf(player) {
  const logs = Array.from({ length: KINGDOMS }, (_, i) => play(player, i + 1, DAYS));
  const evenings = logs.flatMap((log) => log.evenings.map((evening) => ({ ...evening, size: sizeOn(log, evening.day) })));
  return { logs, evenings };
}

test('a sensible king has enough, but his chest is never safe', () => {
  const { logs, evenings } = eveningsOf('sensible');
  const gold = middle(evenings.map((evening) => evening.gold / evening.size));
  assert.ok(gold > 60 && gold < 350, `in the middle ${gold} gold for the size of the kingdom`);
  assert.ok(shareOf(evenings, (evening) => evening.gold < 100 * evening.size) > 0.15, 'some evenings are thin');
  assert.ok(shareOf(evenings, (evening) => evening.gold < 0) < 0.15, 'debts are the exception');
  logs.forEach(({ ranks, falls }) => {
    assert.ok(ranks[0]?.day <= 14, 'a village within two weeks');
    assert.equal(falls, 0);
  });
  assert.ok(logs.some(({ ranks }) => ranks.length >= 3), 'one of them has a city');
});

test('neither yes nor no is always right', () => {
  const { logs } = eveningsOf('sensible');
  const sum = (read) => logs.reduce((all, log) => all + read(log), 0);
  const right = sum((log) => log.goodYes) / sum((log) => log.answers);
  assert.ok(right > 0.3 && right < 0.7, `a yes is right in ${Math.round(100 * right)} of a hundred`);
});

test('whoever says yes to everybody has debts', () => {
  const { evenings } = eveningsOf('yes');
  assert.ok(shareOf(evenings, ({ gold }) => gold < 0) > 0.2);
});

test('whoever says no to everybody stays small and poor', () => {
  const { logs, evenings } = eveningsOf('no');
  logs.forEach(({ ranks }) => assert.equal(ranks.length, 0));
  assert.ok(middle(evenings.map(({ gold }) => gold)) < 300);
});
