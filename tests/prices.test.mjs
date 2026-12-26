// Some guests say the exact price, the others only hint at it: always the same ones, and nobody misleads the king.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { test } from 'node:test';
import vm from 'node:vm';
import { gameFile, loadGame } from './load-game.mjs';

const require = createRequire(import.meta.url);
const { saidAmounts, saidPrices, takesSomething, describePriceProblem } = require('../tools/balance/said-prices.js');
const { PRICE_HINTS, sizeOf, hintsIn } = require('../tools/balance/price-hints.js');
const world = { location: { protocol: 'file:' } }; // no server that knows the guests of a date
const run = loadGame({ world, more: ['src/trophies/gifts.js'] });
const { guests: everybody } = run('new GuestBook()');
const guests = new Map([...everybody].filter(([, { comesToCourt }]) => comesToCourt)); // the others are only known to old kingdoms
const PRICE_TALK = run('PRICE_TALK');
const GOODS = ['gold', 'bread', 'wood'];
const LEAST_PRICE = 10; // less than that is not a price
const visitsOf = (id) => guests.get(id).visits;
const goldOf = ({ change = {} }) => change.gold ?? 0;
// What a mission takes every evening is a price as well, when nothing has to be paid at once.
const withDailyPrice = (visit) => {
  const daily = visit.mission?.everyEvening?.gold ?? 0;
  return daily < 0 && goldOf(visit) === 0 ? { ...visit, change: { ...visit.change, gold: daily } } : visit;
};
const allVisits = [...guests.values()].flatMap(({ id, visits }) => visits.map((visit, index) => ({ ...withDailyPrice(visit), id, name: `${id}, visit ${index}` })));
const priced = allVisits.filter((visit) => goldOf(visit) <= -LEAST_PRICE);
const paying = allVisits.filter(({ change = {}, takesAll }) => takesSomething(change) || takesAll);


test('prices are read from words and from digits', () => {
  assert.deepEqual(saidPrices('One hundred and twenty gold, please.'), [120]);
  assert.deepEqual(saidPrices('Two hundred gold. Or one hundred and a hug. No? Two hundred.'), [200]);
  assert.deepEqual(saidPrices('Seventy-five gold, or 45 gold?'), [75, 45]);
  assert.deepEqual(saidPrices('One last thing: she offers gold for ten carts.'), []);
});

test('bread and wood are read from the words, too', () => {
  assert.deepEqual(saidAmounts('May I have twelve logs, and twenty-five loaves?', 'wood'), [12]);
  assert.deepEqual(saidAmounts('May I have twelve logs, and twenty-five loaves?', 'bread'), [25]);
});

test('who says the number has to say the right one, for every good', () => {
  assert.equal(describePriceProblem('Ten logs and twenty gold, please!', { wood: -10, gold: -20 }, 'says'), null);
  assert.equal(describePriceProblem('May I have some wood?', { wood: -4 }, 'says'), 'takes 4 logs and does not say it');
  assert.equal(describePriceProblem('Ten loaves, please!', { bread: -12 }, 'says'), 'says 10 loaves, but takes 12');
  assert.equal(describePriceProblem('I bring you ten logs!', { wood: 10 }, 'says'), 'says 10 logs, but takes 0'); // a gain is not told
});

test('who only hints says no number, and the hint fits the size', () => {
  assert.equal(describePriceProblem('A chest of gold, please!', { gold: -150 }, 'hints'), null);
  assert.equal(describePriceProblem('May I have it?', { gold: -150 }, 'hints'), 'takes 150 gold without a hint');
  assert.equal(describePriceProblem('A few coins, please!', { gold: -150 }, 'hints'), 'hints at gold with "a few coins" (small), but 150 is big');
  assert.equal(describePriceProblem('Only a few coins, ten gold!', { gold: -10 }, 'hints'), 'only hints at prices, but says "ten gold"');
  assert.equal(describePriceProblem('Two full purses, please!', { gold: -75 }, 'hints'), 'only hints at prices, but says "Two full purses"');
  assert.equal(describePriceProblem('A few coins for you!', { gold: 20 }, 'hints'), 'hints at gold with "a few coins" (small), but takes none');
  assert.equal(describePriceProblem('A gift, please!', { gold: -20 }, undefined), 'takes something, but is not in PRICE_TALK');
});

test('small, middle, big and huge prices are different', () => {
  const sizesOfGold = [10, 40, 50, 75, 100, 200, 250, 500].map((amount) => sizeOf('gold', amount));
  assert.deepEqual(sizesOfGold, ['small', 'small', 'middle', 'middle', 'big', 'big', 'huge', 'huge']);
  assert.deepEqual([9, 10, 20].map((amount) => sizeOf('bread', amount)), ['small', 'middle', 'big']);
});

test('every guest talks about the price in his own way, and what he says is true', () => {
  const known = allVisits.filter(({ takesAll }) => !takesAll); // "all your gold" is no number and no hint
  known.forEach(({ id, name, words, change }) => assert.equal(describePriceProblem(words, change ?? {}, PRICE_TALK[id]), null, name));
});

test('between a third and two thirds or so of those who take something say the number, and nobody else is in the table', () => {
  const payingIds = [...new Set(paying.map(({ id }) => id))].sort();
  const ofToday = Object.keys(PRICE_TALK).filter((id) => guests.has(id)).sort();
  assert.deepEqual(ofToday, payingIds);
  const talks = ofToday.map((id) => PRICE_TALK[id]);
  const sayers = talks.filter((talk) => talk === 'says');
  const hinters = talks.filter((talk) => talk === 'hints');
  assert.equal(sayers.length + hinters.length, talks.length);
  const share = sayers.length / talks.length;
  assert.ok(share >= 0.35 && share <= 0.7, `${sayers.length} of ${talks.length} say it`);
});

test('there are small prices and big ones', () => {
  const prices = priced.map((visit) => -goldOf(visit));
  const big = prices.filter((price) => price >= 100);
  assert.ok(prices.length >= 25, `${prices.length} prices`);
  assert.ok(big.length >= 4, `${big.length} big ones`);
  assert.equal(Math.max(...prices), 500); // the largest data center
  prices.forEach((price) => assert.equal(price % 5, 0, `${price} is a round number`));
});

test('every amount is a whole number of something that the king has', () => {
  const goods = ['gold', 'bread', 'wood', 'people', 'happiness'];
  allVisits.forEach(({ name, change, changeIfRefused }) => {
    const entries = [...Object.entries(change ?? {}), ...Object.entries(changeIfRefused ?? {})];
    entries.forEach(([key, amount]) => assert.ok(goods.includes(key) && Number.isInteger(amount), `${name}: ${key} ${amount}`));
  });
});

test('a yes always changes something, at once or in the evening', () => {
  const pointless = allVisits.filter(({ change = {}, isLucky, takesAll, mission, event }) => !isLucky && !takesAll && !mission && !event && Object.values(change).every((amount) => amount === 0));
  const names = pointless.map(({ name }) => name);
  assert.deepEqual(names, []);
});

test('many of the trophies cost gold', () => {
  const gifts = run('TROPHY_GIFTS');
  const costly = gifts.filter(({ guest, visit }) => goldOf(visitsOf(guest)[visit - 1]) <= -LEAST_PRICE);
  assert.ok(costly.length >= 6, `${costly.length} of ${gifts.length}`);
});

test('requests fit into the speech bubble', () => {
  paying.forEach(({ name, words }) => assert.ok(words.length <= 106, `${name}: ${words.length}`));
});

// ---- the tax collector and the angry villagers
const realmCode = readFileSync(gameFile('src/cast/realm.js'), 'utf8');
const { REALM_VISITORS, REALM_WORDS } = vm.runInNewContext(`${realmCode}\n({ REALM_VISITORS, REALM_WORDS })`);
const [taxCollector, villagers] = ['tax-collector', 'angry-villagers'].map((id) => REALM_VISITORS.find((visitor) => visitor.id === id));
const LONGEST_NUMBER = '500';
const withNumber = (text) => text.replace(/\{\w+\}/g, LONGEST_NUMBER);

test('the tax collector and the villagers have enough to say, and nothing is said twice', () => {
  assert.ok(taxCollector.visits.length >= 6);
  assert.ok(taxCollector.forcedVisits.length >= 4);
  assert.ok(villagers.visits.length >= 5);
  const freeOnes = villagers.visits.filter(({ pays }) => pays === 'nothing');
  assert.ok(freeOnes.length >= 1, 'a king without anything hears a request, too');
  const visits = [...taxCollector.visits, ...taxCollector.forcedVisits, ...villagers.visits];
  const lines = visits.flatMap(({ words, thanks, sorry }) => [words, thanks, sorry]).filter(Boolean);
  assert.equal(new Set(lines).size, lines.length);
  visits.forEach(({ words }) => assert.ok(withNumber(words).length <= 103, words));
  [...taxCollector.visits, ...villagers.visits].forEach(({ words, sorry }) => assert.ok(sorry, words));
  taxCollector.forcedVisits.forEach(({ words, sorry }) => assert.equal(sorry, undefined, words)); // nobody can refuse
});

test('they say the amount exactly where there is one', () => {
  const placesIn = (words) => [...words.matchAll(/\{(\w+)\}( \w+)/g)].map(([, name, unit]) => name + unit);
  [...taxCollector.visits, ...taxCollector.forcedVisits].forEach(({ words }) => assert.deepEqual(placesIn(words).sort(), ['count of', 'gold gold'], words));
  const wanted = { gold: ['price gold'], bread: ['price loaves'], wood: ['price logs'], nothing: [] };
  villagers.visits.forEach(({ pays, words }) => {
    assert.deepEqual(placesIn(words), wanted[pays], words);
    assert.doesNotMatch(words, /\d/);
  });
});

test('evening lines and reasons are short', () => {
  const { blocked, tooMuch, forced, firstDebt, ...evening } = REALM_WORDS;
  Object.entries(evening).forEach(([kind, lines]) => {
    assert.ok(lines.length >= 2, kind);
    lines.forEach((line) => assert.ok(withNumber(line).length <= 64, line));
  });
  ['leaving'].forEach((kind) => evening[kind].forEach((line) => assert.match(line, /^\{count\} people /)));
  assert.deepEqual(Object.keys(blocked).sort(), ['bread', 'gold', 'people', 'wood']);
  [...Object.values(blocked), forced].forEach((line) => assert.ok(line.length <= 45, line));
  assert.ok(firstDebt.length <= 95, firstDebt); // two lines
  Object.values(tooMuch).forEach((line) => assert.ok(line.length <= 80, line));
  [tooMuch.bread, tooMuch.wood].forEach((line) => assert.doesNotMatch(line, /[\d{]/, 'only gold is named with its number'));
});
