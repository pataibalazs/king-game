// Plays some kingdoms without a picture (see tools/balance/court.js) and looks whether the money is worth something:
// a careful king rises, a king who says yes to everybody has debts, and one who says no to everybody gets nowhere.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

const { play } = createRequire(import.meta.url)('../tools/balance/court.js');
const KINGDOMS = { sensible: 20, yes: 4, no: 4 }; // the money of a sensible king is another story in every kingdom, so it takes some of them
const DAYS = 40;
const SIZES = [1, 1.5, 2, 3, 4]; // of the ranks, see rank.js

const sizeOn = ({ ranks }, day) => SIZES[ranks.filter((rank) => rank.day < day).length];
const middle = (numbers) => [...numbers].sort((a, b) => a - b)[Math.floor(numbers.length / 2)];
const shareOf = (list, isTrue) => list.filter(isTrue).length / list.length;

const played = new Map();
function eveningsOf(player) {
  if (!played.has(player)) played.set(player, playAll(player));
  return played.get(player);
}

function playAll(player) {
  const logs = Array.from({ length: KINGDOMS[player] }, (_, i) => play(player, i + 1, DAYS));
  const evenings = logs.flatMap((log) => log.evenings.map((evening) => ({ ...evening, size: sizeOn(log, evening.day) })));
  return { logs, evenings };
}

test('a sensible king has enough, but his chest is never safe', () => {
  const { logs, evenings } = eveningsOf('sensible');
  const gold = middle(evenings.map((evening) => evening.gold / evening.size));
  assert.ok(gold > 60 && gold < 350, `in the middle ${gold} gold for the size of the kingdom`);
  assert.ok(shareOf(evenings, (evening) => evening.gold < 100 * evening.size) > 0.09, 'some evenings are thin');
  assert.ok(shareOf(evenings, (evening) => evening.gold < 0) < 0.15, 'debts are the exception');
  const villages = logs.map(({ ranks }) => ranks[0]?.day ?? Infinity);
  assert.ok(middle(villages) >= 9 && middle(villages) <= 18, `in the middle a village on day ${middle(villages)}`); // first there are ten people and their potatoes. Nobody here knows on which days the two knights win, so a real king is faster
  assert.ok(villages.filter((day) => day > 28).length <= 1, `hardly anybody waits longer than four weeks for a village: ${villages}`);
  assert.ok(Math.max(...villages) <= 40, `and nobody for ever: ${villages}`);
  assert.ok(logs.reduce((sum, { falls }) => sum + falls, 0) <= 1, 'hardly anybody has to go: only a frost without bread and wood does it');
  assert.ok(logs.some(({ ranks }) => ranks.length >= 2), 'one of them has a town');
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
