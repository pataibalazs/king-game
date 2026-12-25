// Guests who offer a trophy or something that stays may name a price. Every number they say is the number that is taken.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { test } from 'node:test';
import vm from 'node:vm';
import { gameFile, loadGame } from './load-game.mjs';

const require = createRequire(import.meta.url);
const { LEAST_NAMED, saidPrices, describePriceProblem } = require('../tools/balance/said-prices.js');
const world = { location: { protocol: 'file:' } }; // no server that knows the guests of a date
const run = loadGame({ world, more: ['src/trophies/gifts.js'] });
const { guests } = run('new GuestBook()');
const showsHisPrice = run('(id) => LATER_GUESTS.has(id)'); // the button of these guests shows the price, see court/scales.js
const visitsOf = (id) => guests.get(id).visits;
const goldOf = ({ change = {} }) => change.gold ?? 0;
const allVisits = [...guests.values()].flatMap(({ id, visits }) => visits.map((visit, index) => ({ ...visit, id, name: `${id}, visit ${index}` })));
const priced = allVisits.filter((visit) => goldOf(visit) <= -LEAST_NAMED);

test('prices are read from words and from digits', () => {
  assert.deepEqual(saidPrices('One hundred and twenty gold, please.'), [120]);
  assert.deepEqual(saidPrices('Two hundred gold. Or one hundred and a hug. No? Two hundred.'), [200]);
  assert.deepEqual(saidPrices('Seventy-five gold, or 45 gold?'), [75, 45]);
  assert.deepEqual(saidPrices('One last thing: she offers gold for ten carts.'), []);
});

test('every guest takes exactly the gold that he says', () => {
  allVisits.filter(({ id }) => !showsHisPrice(id)).forEach(({ name, words, change }) => assert.equal(describePriceProblem(words, change ?? {}), null, name));
});

test('there are small prices, big ones, and a few that a king has to save for', () => {
  const prices = priced.map((visit) => -goldOf(visit));
  const big = prices.filter((price) => price >= 100 && price <= 250);
  const huge = prices.filter((price) => price >= 300);
  assert.ok(prices.length >= 60, `${prices.length} prices`);
  assert.ok(big.length >= 10, `${big.length} big ones`);
  assert.ok(huge.length >= 3 && huge.length <= 15, `${huge.length} huge ones`);
  assert.equal(Math.max(...prices), 500);
  prices.forEach((price) => assert.equal(price % 5, 0, `${price} is a round number`));
});

test('every amount is a whole number of something that the king has', () => {
  const goods = ['gold', 'bread', 'wood', 'people'];
  allVisits.forEach(({ name, change, changeIfRefused }) => {
    const entries = [...Object.entries(change ?? {}), ...Object.entries(changeIfRefused ?? {})];
    entries.forEach(([key, amount]) => assert.ok(goods.includes(key) && Number.isInteger(amount), `${name}: ${key} ${amount}`));
  });
});

test('a yes always changes the gold, the bread, the wood or the people', () => {
  const pointless = allVisits.filter(({ change = {} }) => ['gold', 'bread', 'wood', 'people'].every((key) => !change[key]));
  const names = pointless.map(({ name }) => name);
  assert.deepEqual(names, []);
});

test('at least half of the trophies cost gold', () => {
  const gifts = run('TROPHY_GIFTS');
  const costly = gifts.filter(({ guest, visit }) => goldOf(visitsOf(guest)[visit - 1]) <= -LEAST_NAMED);
  assert.ok(costly.length >= 12, `${costly.length} of ${gifts.length}`);
});

test('what was decided about single guests stays', () => {
  const goodsOf = (id) => visitsOf(id).map(({ change }) => Object.entries(change).filter(([, amount]) => amount !== 0));
  goodsOf('robin-the-bard').forEach((goods) => {
    const changed = Object.fromEntries(goods);
    assert.ok(changed.gold < 0);
    assert.equal(changed.people, 1);
    assert.equal(goods.length, 2);
  });
  ['prince-tibbles-the-small', 'paloma-daub'].forEach((id) => goodsOf(id).forEach((goods) => {
    assert.deepEqual(goods.map(([key]) => key), ['gold'], id);
    assert.ok(goods[0][1] < 0, id);
  }));
  goodsOf('doug-deepwell').forEach((goods) => assert.deepEqual(goods.map(([key]) => key), ['people']));
  goodsOf('kit-ridgeway').forEach((goods) => assert.deepEqual(goods.map(([key]) => key).sort(), ['people', 'wood']));
});

test('requests fit into the speech bubble', () => {
  priced.forEach(({ name, words }) => assert.ok(words.length <= 103, `${name}: ${words.length}`));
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
  assert.ok(villagers.visits.length >= 8);
  const freeOnes = villagers.visits.filter(({ pays }) => pays === 'nothing');
  assert.ok(freeOnes.length >= 3, 'a king without anything hears different requests, too');
  const visits = [...taxCollector.visits, ...taxCollector.forcedVisits, ...villagers.visits];
  const lines = visits.flatMap(({ words, thanks, sorry }) => [words, thanks, sorry]).filter(Boolean);
  assert.equal(new Set(lines).size, lines.length);
  visits.forEach(({ words }) => assert.ok(withNumber(words).length <= 103, words));
  [...taxCollector.visits, ...villagers.visits].forEach(({ words, sorry }) => assert.ok(sorry, words));
  taxCollector.forcedVisits.forEach(({ words, sorry }) => assert.equal(sorry, undefined, words)); // nobody can refuse
});

test('they say the amount exactly where there is one', () => {
  const placesIn = (words) => [...words.matchAll(/\{(\w+)\}( \w+)/g)].map(([, name, unit]) => name + unit);
  [...taxCollector.visits, ...taxCollector.forcedVisits].forEach(({ words }) => assert.deepEqual(placesIn(words), ['gold gold'], words));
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
