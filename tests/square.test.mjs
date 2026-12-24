// The town square: every house brings something that can be seen, grows with the kingdom and has paid itself back in time.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

const require = createRequire(import.meta.url);
const { openKingdom } = require('../tools/balance/court.js');
const { EGG, table } = require('../tools/balance/square.js');
const RANKS = [0, 1, 2, 3, 4];
const TOWN = 2;
const PLOTS = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

// A kingdom of this rank, with these houses: { id: level }.
function openTown(houses = {}, { rank = TOWN, gold = 500, bread = 200, wood = 200, people = 200, happiness = 160 } = {}) {
  const { kingdom, court } = openKingdom(1);
  court.rank = rank;
  const now = kingdom.stockBar.amounts();
  const wanted = { gold, bread, wood, people, happiness };
  kingdom.stockBar.changeTo(wanted);
  assert.notDeepEqual(now, wanted);
  const square = kingdom.part('square');
  const free = [...PLOTS];
  Object.entries(houses).forEach(([id, level]) => {
    square.plots[id === 'fountain' ? 'middle' : free.shift()] = { id, stage: 'open', gold: 0, wood: 0, people: 0, day: 1, level, seen: 9 };
  });
  square.hasChanged();
  kingdom.storybook.takeNews();
  return { kingdom, court, square };
}
const amounts = (kingdom) => ({ ...kingdom.stockBar.amounts() });
const difference = (before, after) => Object.fromEntries(Object.entries(after).map(([key, amount]) => [key, amount - before[key]]).filter(([, moved]) => moved !== 0));

test('every house and every finer house has paid itself back after 8 to 12 evenings, and none is much better than the others', () => {
  const { square } = openTown();
  const rows = table(square.plans);
  assert.equal(rows.length, 24);
  rows.forEach(({ id, level, days, worth }) => {
    assert.ok(worth >= 5, `${id} ${level}: ${worth}`);
    assert.ok(days >= 8 && days <= 12, `${id} ${level}: ${days}`);
  });
  const plain = rows.filter(({ level }) => level === 'plain');
  assert.ok(Math.max(...plain.map(({ days }) => days)) / Math.min(...plain.map(({ days }) => days)) < 1.35);
  const kinds = new Set(plain.map(({ brings }) => Object.keys(brings).filter((key) => brings[key] > 0).sort().join()));
  assert.ok(kinds.size >= 6, 'they bring different things, so it depends on what is short');
  assert.ok(plain.filter(({ brings }) => Object.values(brings).some((amount) => amount < 0)).length >= 4, 'a few have a price of their own');
});

test('the finer house brings clearly more of everything that it is there for', () => {
  const { square } = openTown();
  Object.entries(square.plans).forEach(([id, { brings: [plain, fine] }]) => {
    const gains = Object.keys(plain).filter((key) => plain[key] > 0);
    const isBetter = id === 'geese' ? EGG.gold / EGG.every > plain.gold : gains.every((key) => fine[key] >= plain[key] * 1.5);
    assert.ok(isBetter, id);
  });
});

test('what a house brings and what it costs grows with the kingdom, and gold stays round', () => {
  const seen = RANKS.map((rank) => openTown({}, { rank }).square).map((square) => ({ pays: square.broughtBy('theatre', 1), price: square.priceOf('theatre') }));
  for (let rank = 1; rank < RANKS.length; rank += 1) {
    assert.ok(seen[rank].pays.gold >= seen[rank - 1].pays.gold);
    assert.ok(seen[rank].price.gold > seen[rank - 1].price.gold);
    assert.equal(seen[rank].pays.gold % 10, 0);
  }
  assert.deepEqual({ ...seen[0].pays }, { gold: 10, bread: -2 });
  assert.deepEqual({ ...seen[TOWN].pays }, { gold: 20, bread: -3 });
  assert.deepEqual({ ...seen[4].pays }, { gold: 40, bread: -6 });
});

test('in the evening everything comes in once, and one line tells how much it was and names a house', () => {
  const { kingdom, square } = openTown({ windmill: 1, library: 2, school: 1 });
  const before = amounts(kingdom);
  square.evening(7);
  const moved = difference(before, amounts(kingdom));
  assert.deepEqual(moved, { gold: 20, bread: 5, people: 1, happiness: 1 }); // somebody new comes with a smile
  const [line, ...others] = kingdom.storybook.news;
  assert.equal(others.length, 0);
  assert.match(line, /^The square: \+20\sgold, \+5\sloaves, \+1\sperson\. The (windmill|library|school) /);
  square.evening(7); // the page was opened again
  assert.deepEqual(difference(before, amounts(kingdom)), moved);
});

test('a house that cannot get what it needs stays shut, and the town hears why', () => {
  const { kingdom, square } = openTown({ theatre: 1, clinic: 1 }, { bread: 1, gold: 300 });
  const before = amounts(kingdom);
  square.evening(8);
  const moved = difference(before, amounts(kingdom));
  assert.deepEqual([moved.gold, moved.people, moved.bread], [-5, 2, undefined]);
  assert.match(kingdom.storybook.news[0], /No bread: the theatre stayed dark\.$/);
  const fed = openTown({ theatre: 1, windmill: 1 }, { bread: 0 });
  assert.deepEqual([...fed.square.workOf(8).open], ['windmill', 'theatre'], 'the miller comes first');
});

test('the line of the evening fits, whatever stands there', () => {
  RANKS.forEach((rank) => {
    const houses = Object.fromEntries(Object.keys(openTown().square.plans).map((id) => [id, 2]));
    const { kingdom, square } = openTown({}, { rank, people: 2400, happiness: 1500 });
    Object.keys(houses).forEach((id, i) => { square.plots[`p${i}`] = { id, stage: 'open', level: 2 }; });
    square.coins = 90;
    for (let day = 1; day < 40; day += 1) {
      square.evening(day);
      kingdom.storybook.news.forEach((line) => assert.ok(line.length <= 110, line));
      kingdom.storybook.takeNews();
    }
  });
});

test('the card of every house says in one short line what it brings', () => {
  RANKS.forEach((rank) => {
    const { square } = openTown({}, { rank });
    Object.keys(square.plans).forEach((id) => [1, 2].forEach((level) => {
      const line = square.promiseOf(id, level);
      assert.ok(line.length <= 90 && !/undefined|NaN|—/.test(line), line);
      Object.values(square.broughtBy(id, level)).forEach((amount) => assert.ok(line.includes(String(Math.abs(amount))), line));
    }));
  });
});

test('the fine hotel has a golden egg every fifth evening', () => {
  const { kingdom, square } = openTown({ geese: 2 });
  const golds = [6, 7, 8, 9, 10, 11].map((day) => {
    const before = amounts(kingdom).gold;
    square.evening(day);
    return amounts(kingdom).gold - before;
  });
  assert.deepEqual(golds, [5, 5, 5, 5, 45, 5]);
});

test('the fountain is filled every night until it is full, and the king can fish it out', () => {
  const { kingdom, square } = openTown({ fountain: 1 });
  square.morningOf = 1;
  const day = kingdom.game.day;
  const seen = [];
  for (let i = 0; i < 8; i += 1) {
    kingdom.game.day = day + 2 + i;
    square.morning();
    seen.push(square.coins);
  }
  assert.deepEqual(seen, [5, 10, 15, 20, 25, 25, 25, 25]);
  assert.ok(square.coinsSeen <= 9);
  assert.equal(square.gift, 'gold');
  assert.equal(square.takeCoins(), 25);
  assert.equal(square.coinsSeen, 0);
});

test('the price is agreed on when the king chooses, also when the kingdom grows meanwhile', () => {
  const { kingdom, court, square } = openTown();
  square.choose('a', 'library');
  assert.deepEqual({ ...square.missing('a') }, { gold: 60, wood: 18, people: 3 });
  court.rank = 4;
  assert.deepEqual({ ...square.missing('a') }, { gold: 60, wood: 18, people: 3 });
  assert.equal(square.priceOf('school').gold, 80);
  const given = square.give('a', square.wantedFor(square.siteOn('a')));
  assert.deepEqual({ ...given }, { gold: 60, wood: 18, people: 3 });
  assert.equal(square.siteOn('a').stage, 'building');
  assert.ok(kingdom.stockBar.amountOf('gold') > 0);
});

test('a square that was saved before still loads, with its old sites and coins', () => {
  const { kingdom } = openTown();
  const old = {
    plots: { a: { id: 'windmill', stage: 'open', gold: 35, wood: 24, people: 0, day: 14, level: 2, seen: 3 }, middle: { id: 'fountain', stage: 'open', gold: 25, wood: 12, people: 0, day: 15, level: 1, seen: 2 }, b: { id: 'library', stage: 'paying', gold: 20, wood: 18, people: 0, day: 0, level: 1, seen: 0 } },
    coins: 9, morningOf: 20, eveningOf: 19, visits: 6,
  };
  kingdom.unpack({ square: JSON.parse(JSON.stringify(old)) });
  const square = kingdom.part('square');
  square.hasChanged();
  assert.deepEqual({ ...square.levels }, { windmill: 2, fountain: 1 });
  assert.equal(square.coins, 9);
  assert.deepEqual({ ...square.missing('b') }, { gold: 40, people: 3 });
  square.choose('c', 'school');
  const packed = JSON.parse(JSON.stringify(square.pack()));
  assert.equal(packed.plots.c.price.gold, 40);
  square.plots = {};
  kingdom.unpack({ square: packed });
  assert.deepEqual(JSON.parse(JSON.stringify(square.pack())), packed);
});
