// The harbour must not earn more than the hall: how much the fleet brings, what the shop sells, and older kingdoms.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { loadGame } from './load-game.mjs';

const HOUR = 60 * 60; // seconds
const NIGHT = 8 * HOUR;
const HALL_GOLD_AN_HOUR = 700; // a king who mostly says yes, measured with tools/balance, see docs/balance.md
const ONE_TRADE = 60; // gold; what one ordinary trade guest brings
const OPEN = ['harbour-open'];
const EVERYTHING = ['harbour-open', 'harbour-crane', 'harbour-light'];
const run = loadGame({ last: 'src/save.js', without: ['src/sound.js', 'src/day-plan.js'], more: ['src/ships.js', 'src/fleet.js'] });
const { Fleet, UPGRADES, CHEST_ROOMS, SHIP_KINDS, MASTER_COST, WORK_A_DAY, isFitting } = run(`({
  Fleet, UPGRADES, CHEST_ROOMS, SHIP_KINDS, MASTER_COST, WORK_A_DAY, isFitting: (fleet) => fits(fleet, SAVE_EXAMPLE.fleet),
})`);
const upgradeNames = Object.keys(UPGRADES);

function newFleet(facts = OPEN) {
  const known = new Set(facts);
  return new Fleet(() => known);
}

function wholeFleet() {
  const fleet = newFleet(EVERYTHING);
  while (fleet.nextShip) fleet.buyShip();
  upgradeNames.forEach((name) => {
    while (!fleet.isAtBest(name)) fleet.improve(name);
  });
  return fleet;
}

// Sails while somebody watches, and collects everything. Every king's day is short, so the crews never rest.
function goldFromSailing(fleet, seconds) {
  let gold = 0;
  for (let second = 0; second < seconds; second += 1) {
    const day = Math.floor(second / 100) + 1;
    fleet.startDay(day);
    fleet.update(1);
    gold += fleet.empty();
    assert.ok(Number.isInteger(gold));
  }
  return gold;
}

test('the first boat and the whole fleet earn what the shop says, and at most half of the hall', () => {
  const first = newFleet();
  const whole = wholeFleet();
  assert.equal(first.goldPerHour, 30);
  assert.equal(whole.goldPerHour, 240);
  assert.ok(whole.goldPerHour <= HALL_GOLD_AN_HOUR / 2);
  [first, whole].forEach((fleet) => {
    const hours = 10;
    const expected = fleet.goldPerHour * hours;
    const gold = goldFromSailing(fleet, hours * HOUR);
    const difference = Math.abs(gold - expected);
    assert.ok(difference <= 25, `${gold} instead of ${expected}`);
  });
});

test('every ship and every upgrade adds exactly what its card says, also with a single boat', () => {
  const fleet = newFleet();
  upgradeNames.forEach((name) => {
    while (!fleet.isAtBest(name)) {
      const before = fleet.goldPerHour;
      const roomBefore = fleet.room;
      const { moreRoom } = fleet;
      fleet.improve(name);
      assert.equal(fleet.goldPerHour - before, UPGRADES[name].perHour, name);
      if (name === 'chest') assert.equal(fleet.room - roomBefore, moreRoom);
      assert.ok(UPGRADES[name].perHour > 0 || fleet.room > roomBefore, `${name} is worth its price`);
    }
  });
  while (fleet.nextShip) {
    const before = fleet.goldPerHour;
    const { perHour } = fleet.nextShip;
    fleet.buyShip();
    assert.equal(fleet.goldPerHour - before, perHour);
  }
  assert.equal(fleet.levels.chest, CHEST_ROOMS.length - 1);
});

test('better sails and the lighthouse make the trips shorter, and the gold still fits', () => {
  const slow = newFleet();
  const quick = newFleet(['harbour-open', 'harbour-light']);
  quick.improve('sails');
  const [duckling] = SHIP_KINDS;
  assert.ok(quick.tripOf(duckling) < slow.tripOf(duckling));
  const gold = goldFromSailing(quick, 10 * HOUR);
  assert.ok(Math.abs(gold - quick.goldPerHour * 10) <= 10, `${gold}`);
});

test('everything pays for itself within some hours, and there is something to buy for many hours', () => {
  const fleet = newFleet();
  let total = MASTER_COST;
  while (fleet.nextShip) {
    const { cost, perHour } = fleet.nextShip;
    assert.ok(cost / perHour <= 8, `${cost} gold for ${perHour} an hour`);
    total += cost;
    fleet.buyShip();
  }
  upgradeNames.forEach((name) => {
    let lastCost = 0;
    while (!fleet.isAtBest(name)) {
      const cost = fleet.costOf(name);
      const { perHour } = UPGRADES[name];
      assert.ok(Number.isInteger(cost) && cost > lastCost, `${name} ${cost}`);
      if (perHour > 0) assert.ok(cost / perHour <= 12, `${name} ${cost}`);
      total += cost;
      lastCost = cost;
      fleet.improve(name);
    }
  });
  const hours = total / fleet.goldPerHour;
  assert.ok(hours > 5, 'even the whole fleet needs hours for the sum of all prices');
});

test('a night away is worth no more than one trade guest, with and without a harbour master', () => {
  [false, true].forEach((hasMaster) => {
    const fleet = wholeFleet();
    fleet.hasMaster = hasMaster;
    const { chest, castle } = fleet.catchUp(NIGHT);
    const gold = chest + castle;
    assert.ok(gold >= 25 && gold <= ONE_TRADE, `${gold}`);
    const longer = wholeFleet();
    longer.hasMaster = hasMaster;
    const week = longer.catchUp(NIGHT * 21);
    assert.equal(week.chest + week.castle, gold, 'a week is no more than a night');
  });
  const single = newFleet();
  const { chest } = single.catchUp(NIGHT);
  assert.ok(chest >= 1, 'one boat brings something, too');
});

test('a page that stays open all night earns no more: the crews rest until the king has slept', () => {
  const fleet = wholeFleet();
  fleet.hasMaster = true;
  let gold = 0;
  fleet.onMaster = () => { gold += fleet.empty(); };
  fleet.startDay(1);
  for (let second = 0; second < NIGHT; second += 1) fleet.update(1);
  assert.ok(fleet.isResting);
  assert.ok(gold + fleet.gold <= ONE_TRADE + 10, `${gold} + ${fleet.gold}`);
  fleet.ships.forEach((ship) => assert.equal(fleet.whereIs(ship).part, 'dock'));
  fleet.startDay(2);
  assert.ok(!fleet.isResting);
  for (let second = 0; second < 30; second += 1) fleet.update(1);
  assert.ok(fleet.ships.some((ship) => fleet.whereIs(ship).part !== 'dock'), 'they sail again');
  assert.ok(WORK_A_DAY >= 2 * 100, 'a usual day of 7 guests ends long before');
});

test('no part of a coin is lost when the page is closed again and again', () => {
  let fleet = newFleet();
  const start = fleet.gold + fleet.rest;
  let gold = 0;
  for (let minute = 0; minute < 600; minute += 1) {
    fleet.startDay(minute);
    for (let second = 0; second < 60; second += 1) fleet.update(1);
    gold += fleet.empty();
    const saved = JSON.parse(JSON.stringify(fleet.pack()));
    assert.ok(isFitting(saved));
    fleet = newFleet();
    fleet.unpack(saved);
    assert.ok(Number.isInteger(fleet.gold));
  }
  assert.ok(Math.abs(gold - start - 300) <= 5, `${gold}`);
});

// Like a page that is closed and opened again: everything goes through the save.
function reopened(fleet, secondsClosed) {
  const saved = JSON.parse(JSON.stringify(fleet.pack()));
  assert.ok(isFitting(saved));
  const next = newFleet(EVERYTHING);
  next.unpack(saved);
  const { chest, castle } = next.catchUp(secondsClosed);
  const inChest = next.empty();
  assert.ok(inChest >= chest);
  return { fleet: next, gold: inChest + castle };
}

// Eight hours of one day of the king: the page is open for a while, then closed for a moment, again and again.
function goldOfOpenings(secondsOpen, secondsClosed) {
  let fleet = wholeFleet();
  let gold = 0;
  fleet.startDay(1);
  const rounds = Math.floor(NIGHT / (secondsOpen + secondsClosed));
  for (let round = 0; round < rounds; round += 1) {
    for (let second = 0; second < secondsOpen; second += 1) fleet.update(1);
    gold += fleet.empty();
    const again = reopened(fleet, secondsClosed);
    fleet = again.fleet;
    gold += again.gold;
    fleet.startDay(1);
  }
  return gold;
}

test('opening the page again and again on one day brings no more than one day and one night', () => {
  const longest = SHIP_KINDS.length * 2; // gold; what is still on board when the crews begin to rest
  [[240, 1], [240, 180], [60, 5], [20, 130], [1, 179], [5, 1]].forEach(([secondsOpen, secondsClosed]) => {
    const gold = goldOfOpenings(secondsOpen, secondsClosed);
    assert.ok(gold <= ONE_TRADE + longest, `${gold} gold, ${secondsOpen} s open and ${secondsClosed} s closed`);
  });
});

test('rested crews are awake again on the next day, also after the page was closed', () => {
  const tired = wholeFleet();
  tired.startDay(1);
  for (let second = 0; second < 400; second += 1) tired.update(1);
  const { fleet } = reopened(tired, 5);
  fleet.startDay(1);
  assert.ok(fleet.isResting, 'the same day');
  fleet.startDay(2);
  assert.ok(!fleet.isResting, 'the next day');
  const { gold } = reopened(fleet, NIGHT);
  assert.ok(gold >= 25, `${gold} gold in the night`);
});

// Saved by the version before: more gold than fits now, times of the old trips, and more levels.
const oldLevels = { sails: 4, hold: 4, chest: 4 };
const OLD_FLEET = { ships: [19.9, 33, 45.9, 57, 75.9], isNew: [false, false, false, true, false], levels: oldLevels, hasMaster: false, gold: 75, worms: 3, wormDay: 40, festivals: 12, guests: 0 };

test('older kingdoms keep their ships, levels and gold, and go on', () => {
  const fleet = newFleet(EVERYTHING);
  fleet.unpack(structuredClone(OLD_FLEET));
  assert.equal(fleet.ships.length, 5);
  assert.deepEqual({ ...fleet.levels }, oldLevels);
  assert.equal(fleet.gold, 75);
  assert.ok(fleet.isFull);
  assert.equal(fleet.goldPerHour, 240);
  fleet.ships.forEach((ship) => {
    const { left, share } = fleet.whereIs(ship);
    assert.ok(left >= 0 && share >= 0 && share <= 1, `${left}`);
  });
  for (let second = 0; second < 300; second += 1) fleet.update(1);
  assert.equal(fleet.gold, 75, 'nothing is taken away, and nothing is added to a full chest');
  assert.equal(fleet.empty(), 75);
  const { chest } = fleet.catchUp(NIGHT);
  assert.ok(chest > 0 && chest <= fleet.room);
  assert.ok(fleet.festivalCost > 0 && Number.isInteger(fleet.festivalCost) && Number.isInteger(fleet.festivalPeople));
});

test('a save may know nothing about the work of the crews, but nothing damaged', () => {
  const saved = wholeFleet().pack();
  const { worked, workedAway, ...older } = saved;
  assert.ok(isFitting(saved) && isFitting(older));
  [null, 'tired', -1].forEach((damaged) => {
    assert.ok(!isFitting({ ...saved, worked: damaged }), String(damaged));
    assert.ok(!isFitting({ ...saved, workedAway: damaged }), String(damaged));
  });
  const fleet = newFleet(EVERYTHING);
  fleet.unpack(older);
  assert.deepEqual([fleet.worked, fleet.workedAway], [0, 0]);
});

test('the oldest saves, without festivals and with too many levels', () => {
  const fleet = newFleet();
  fleet.unpack({ ships: [0, 5], levels: { sails: 9, hold: 9, chest: 9 }, hasMaster: true, gold: 0, worms: 0, wormDay: 0 });
  assert.deepEqual({ ...fleet.levels }, oldLevels);
  assert.equal(fleet.rest, 0);
  const { chest, castle } = fleet.catchUp(NIGHT);
  assert.ok(chest + castle >= 1);
});
