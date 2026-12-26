// The town: visitors bring the first level, the king builds the others, every season brings its harvest, and the wall keeps
// thieves out. An old town square moves into it.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

const require = createRequire(import.meta.url);
const { openKingdom } = require('../tools/balance/court.js');
const { table } = require('../tools/balance/town.js');
const plain = (value) => JSON.parse(JSON.stringify(value));

function openTown(levels = {}, { rank = 0, day = 1, ...stock } = {}) {
  const opened = openKingdom(1);
  const { kingdom, court, run, game } = opened;
  court.rank = rank;
  game.day = day;
  kingdom.stockBar.set({ gold: 500, bread: 100, wood: 100, people: 60, happiness: 60, ...stock });
  const town = kingdom.part('town');
  Object.assign(town, { levels: { ...levels }, seen: { ...levels } });
  return { ...opened, town, houses: run('TOWN_BUILDINGS'), builders: run('TOWN_BUILDERS') };
}

test('every house has three levels, and each of them costs more and brings more than the one before', () => {
  const { houses, builders } = openTown();
  assert.equal(Object.keys(houses).length, 12);
  Object.entries(houses).forEach(([id, { price, brings, looks, harm, harmedBy, shut }]) => {
    assert.deepEqual([price.length, brings.length, looks.length], [3, 3, 4], id);
    [1, 2].forEach((i) => {
      assert.ok(price[i].gold > price[i - 1].gold * 1.8, `${id} ${i}`);
      Object.entries(brings[i]).forEach(([key, amount]) => assert.ok(Math.abs(amount) > Math.abs(brings[i - 1][key]), `${id} ${key}`));
    });
    assert.equal(Boolean(harm), Boolean(harmedBy), id);
    if (brings.some((all) => (all.bread ?? 0) < 0 || (all.wood ?? 0) < 0)) assert.ok(shut, id);
  });
  assert.deepEqual([...builders].map(({ builds }) => builds).sort(), Object.keys(houses).sort(), 'somebody asks for each of them');
});

test('a house pays itself back, but not before it has seen two harvests', () => {
  table(openTown().houses).filter(({ worth }) => worth > 0).forEach(({ id, level, days }) => {
    assert.ok(days > 7 && days < 90, `${id} ${level}: ${days.toFixed(1)} days`);
  });
});

test('the town begins as a ruin and visitors ask for its houses one after the other', () => {
  const { town, builders, kingdom } = openTown();
  assert.equal(town.count, 0);
  assert.equal(town.visitorFor([], 1), null, 'the first day belongs to the advisor');
  const request = town.visitorFor([], 2);
  assert.equal(request.id, `special:town:${builders[0].builds}`);
  assert.equal(town.visitorFor([], 2), null, 'one a day');
  assert.equal(town.obstacle('market'), 'ruin', 'nobody builds a ruin with a tap');
  town.answered(request, true);
  assert.equal(town.levelOf(builders[0].builds), 1);
  assert.ok(kingdom.has(`built-${builders[0].builds}`));
  assert.deepEqual([...town.news], [builders[0].builds]);
  assert.notEqual(town.visitorFor([], 3).id, request.id);
  assert.equal(town.requestOf(builders[0].builds), null, 'a house is not asked for twice');
});

test('after a no the same person waits a few days and then says it with other words', () => {
  const { town, builders } = openTown();
  const [first, second] = builders;
  town.answered(town.visitorFor([], 2), false);
  assert.equal(town.visitorFor([], 3).id, `special:town:${second.builds}`);
  const again = town.visitorFor([], 9);
  assert.equal(again.id, `special:town:${first.builds}`);
  assert.equal(again.rowId, `special:town:${first.builds}#1`);
  assert.notEqual(again.words, first.words);
});

test('every no to a house has its own words, a longer wait, and in the end a smaller price', () => {
  const { town, builders, run } = openTown();
  const { talk, courtScales } = run('({ talk, courtScales })');
  builders.forEach(({ builds, words }) => {
    const asked = [0, 1, 2, 3].map((noes) => {
      Object.assign(town, { levels: {}, noes: noes ? { [builds]: noes } : {}, refusedOn: noes ? { [builds]: 1 } : {} });
      const request = courtScales.weigh(town.requestOf(builds));
      return { words: request.words, sorry: request.sorry, line: request.news.no, before: talk.inTurn(request.rowId)[0].words, gold: request.change.gold };
    });
    ['words', 'sorry', 'line', 'before'].forEach((key) => assert.equal(new Set(asked.map((one) => one[key])).size, 4, `${builds}: ${key}`));
    assert.equal(asked[0].words, words);
    assert.equal(asked[1].gold, asked[0].gold);
    assert.ok(asked[2].gold > asked[0].gold, `${builds} needs less the third time`);
  });
  const waits = [1, 2, 3, 4].map((noes) => {
    Object.assign(town, { noes: { wall: noes }, refusedOn: { wall: 10 } });
    return town.waitsUntil('wall') - 10;
  });
  assert.deepEqual(waits, [4, 6, 9, 9]);
  town.unpack({ levels: {}, seen: {}, refusedOn: { wall: 3 }, harvestOf: 0, calls: 1, calledOn: 2 });
  assert.equal(town.requestOf('wall').row, 'special:town:wall#1', 'a kingdom that was saved before knows only the day of the no');
});

test('a builder has the place of a guest, and the plan of a day stays the same after he has come', () => {
  const { town } = openTown();
  const plan = ['guest', 'story', 'guest', 'regular', 'guest', 'special'];
  assert.deepEqual(plain(town.placesIn(1, plan)), plan);
  const wanted = ['guest', 'story', 'guest', 'regular', 'town', 'special'];
  assert.deepEqual(plain(town.placesIn(2, plan)), wanted);
  town.visitorFor([], 2);
  assert.deepEqual(plain(town.placesIn(2, plan)), wanted);
  const done = openTown(Object.fromEntries(Object.keys(openTown().houses).map((id) => [id, 1])));
  assert.deepEqual(plain(done.town.placesIn(5, plan)), plan, 'nobody comes when everything stands');
});

test('in a whole kingdom most of the houses stand after a month, and never two builders come on a day', () => {
  const opened = openKingdom(3);
  const days = [];
  while (opened.day <= 30) {
    while (!opened.isDayOver) {
      const { request, canPay } = opened.ask();
      if (String(request.id).startsWith('special:town:')) days.push(opened.day);
      opened.answer(Boolean(request.isForced || canPay));
    }
    opened.sleep({ evening: { gold: 60, wood: 10, bread: 20 } });
  }
  assert.equal(new Set(days).size, days.length);
  assert.ok(opened.kingdom.part('town').count >= 7, `${opened.kingdom.part('town').count} houses`);
});

test('the rank decides how high the houses may grow', () => {
  [[0, 1], [1, 2], [2, 3], [4, 3]].forEach(([rank, most]) => {
    const { town } = openTown({ market: 1, smithy: 2, wall: 3 }, { rank, gold: 90000, wood: 9000 });
    assert.equal(town.highest, most, `rank ${rank}`);
    assert.equal(town.obstacle('market'), most > 1 ? null : 'rank');
    assert.equal(town.obstacle('smithy'), most > 2 ? null : 'rank');
    assert.equal(town.obstacle('wall'), 'top');
  });
  assert.equal(openTown({ market: 1 }, { rank: 1, gold: 5 }).town.obstacle('market'), 'poor');
});

test('the stonemason makes the next house cheaper', () => {
  const price = openTown({ market: 1 }).town.writtenPrice('market', 2);
  const cheaper = openTown({ market: 1, stonemason: 3 }).town.writtenPrice('market', 2);
  assert.deepEqual(plain(price), { gold: 80, wood: 18 });
  assert.deepEqual(plain(cheaper), { gold: 56, wood: 13 });
});

test('the harvest comes on the first day of a season, once', () => {
  const { town, kingdom } = openTown({ market: 1, woodcutter: 1, windmill: 1 });
  const before = kingdom.stockBar.amounts();
  const seen = [];
  for (let day = 1; day <= 13; day += 1) {
    const { gold } = kingdom.stockBar.amounts();
    town.morning(day);
    town.morning(day); // the page was opened again
    if (kingdom.stockBar.amounts().gold !== gold) seen.push(day);
  }
  const after = kingdom.stockBar.amounts();
  assert.deepEqual(seen, [7, 13]);
  assert.deepEqual(['gold', 'bread', 'wood'].map((key) => after[key] - before[key]), [40, 16, 16]);
});

test('who needs bread or wood for the work stays shut without it, and the mill comes before the tavern', () => {
  const hungry = openTown({ tavern: 1 }, { bread: 1 }).town.harvest();
  assert.deepEqual(plain(hungry), { change: {}, shut: ['tavern'] });
  const fed = openTown({ tavern: 1, windmill: 1 }, { bread: 0 }).town.harvest();
  assert.deepEqual([fed.shut.length, fed.change.bread, fed.change.gold], [0, 5, 14]);
});

test('wall and barracks keep thieves out, but never all of them, and not every trouble comes through a gate', () => {
  const tries = 4000;
  const shareOf = (levels, event) => {
    const { town } = openTown(levels);
    let kept = 0;
    for (let i = 0; i < tries; i += 1) kept += Number(town.keepsOut(event));
    return kept / tries;
  };
  assert.equal(shareOf({}, 'thief'), 0);
  assert.equal(shareOf({ wall: 3, barracks: 3 }, 'fire'), 0);
  const [low, high] = [shareOf({ wall: 1 }, 'thief'), shareOf({ wall: 3, barracks: 3 }, 'wolves')];
  assert.ok(low > 0.1 && low < 0.2, `a fence: ${low}`);
  assert.ok(high > 0.7 && high < 0.82, `a high wall and soldiers: ${high}`);
});

test('a bad night can take a level away, and a hut always stays', () => {
  const { town, kingdom, run } = openTown({ market: 3, bakery: 1, wall: 3 });
  const told = [];
  for (let i = 0; i < 300; i += 1) told.push(town.sufferFrom('fire'));
  const hits = told.filter(Boolean);
  assert.equal(hits.length, 2);
  assert.match(hits[0], /market.*level 2\.$/);
  assert.deepEqual({ ...town.levels }, { market: 1, bakery: 1, wall: 3 });
  assert.equal(town.news.length, 0, 'nothing is built in front of the king after a fire');
  const events = [...kingdom.part('night-events').events.keys()];
  Object.values(run('TOWN_BUILDINGS')).flatMap(({ harmedBy = [] }) => [...harmedBy]).forEach((event) => assert.ok(events.includes(event), event));
});

test('the town is saved and loaded, and a broken one is not', () => {
  const { town, kingdom } = openTown({ market: 2, wall: 1 });
  town.refusedOn = { chapel: 4 };
  town.harvestOf = 7;
  const packed = plain(town.pack());
  Object.assign(town, { levels: {}, refusedOn: {}, harvestOf: 0 });
  kingdom.unpack({ town: packed });
  assert.deepEqual(plain(town.pack()), packed);
  kingdom.unpack({ town: { ...packed, levels: { market: 9 } } });
  assert.ok(town.levelOf('market') <= 3);
});

test('the houses of an old town square move into the town', () => {
  const { run } = openTown();
  const plots = {
    a: { id: 'windmill', stage: 'open', gold: 0, wood: 0, people: 0, day: 3, level: 2, seen: 9 }, b: { id: 'school', stage: 'open', gold: 0, wood: 0, people: 0, day: 4, level: 1, seen: 9 },
    c: { id: 'theatre', stage: 'building', gold: 0, wood: 0, people: 0, day: 5, level: 1, seen: 1 },
  };
  const { facts, parts } = run('withoutSquare')(['built-windmill', 'built-school', 'square-open', 'met-dragon'], { square: { plots, coins: 3 }, post: { a: 1 } });
  assert.deepEqual(plain(parts), { post: { a: 1 }, town: { levels: { windmill: 2, houses: 1 }, seen: { windmill: 2, houses: 1 }, refusedOn: {}, harvestOf: 0, calls: 2, calledOn: 0 } });
  assert.deepEqual(plain(facts), ['square-open', 'met-dragon', 'built-windmill', 'built-houses']);
  const { kingdom, town } = openTown();
  kingdom.unpack(parts);
  assert.equal(town.count, 2);
});
