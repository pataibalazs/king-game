// The rules of a day in whole kingdoms: 60 days with many seeds, for kings who say yes, no, or now this and now that.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { openPage, Page } from './open-page.mjs';

const DAYS = 60;
const SEEDS = 40;
const KINGS = {
  yes: () => true,
  no: () => false,
  mixed: (random) => random() < 0.6,
};
const { run } = await openPage({ protocol: 'file:', answer: () => null });
run(`function setSeed(seed) {
  let state = seed;
  Math.random = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}`);
const mix = { ...run('DAY_MIX') };
const usualDay = mix.villager + mix.funny + mix.trade + mix.lasting;

// Returns one entry for every day: { day, guests: [{ id, role, size, isAnimal, accepted, effect, isNew }] }.
function playKingdom(seed, king) {
  run('setSeed')(seed * 7919);
  const kingRandom = run('Math.random');
  const page = new Page(run);
  const known = page.audience.guestBook.guests;
  const seen = new Set();
  const days = [];
  for (let day = 1; day <= DAYS; day += 1) {
    const guests = [];
    while (page.decisions < page.wanted) {
      const accepted = king(kingRandom);
      const { id, effect } = page.answer(accepted);
      const { role, size, isAnimal } = known.get(id);
      guests.push({ id, role, size, isAnimal, accepted, effect, isNew: !seen.has(id) });
    }
    guests.forEach(({ id }) => seen.add(id));
    days.push({ day, guests });
    page.sleep();
  }
  return { days, known };
}

const kingdoms = Object.entries(KINGS).flatMap(([name, king]) => {
  const seeds = Array.from({ length: SEEDS }, (_, i) => i + 1);
  return seeds.map((seed) => ({ name: `${name}, seed ${seed}`, king: name, ...playKingdom(seed, king) }));
});
const countOf = (guests, isWanted) => guests.filter(isWanted).length;
const hasRole = (wanted) => ({ role }) => role === wanted;

function dayOfYes(days, effects) {
  const found = days.find(({ guests }) => guests.some(({ accepted, effect }) => accepted && effects.includes(effect)));
  return found ? found.day : Infinity;
}

test('every day has its guests by role, and the lasting one never comes first', () => {
  kingdoms.forEach(({ name, days }) => {
    const firstMore = dayOfYes(days, ['guest', 'odd']);
    days.forEach(({ day, guests }) => {
      const place = `${name}, day ${day}`;
      const lasting = countOf(guests, hasRole('lasting'));
      const funny = countOf(guests, hasRole('funny'));
      assert.equal(countOf(guests, hasRole('villager')), mix.villager, place);
      assert.ok(lasting <= mix.lasting, place);
      assert.equal(countOf(guests, hasRole('trade')) + lasting, mix.trade + mix.lasting, place);
      if (day <= firstMore) assert.equal(guests.length, usualDay, place);
      assert.ok(funny >= mix.funny && funny <= mix.funny + 2, place);
      assert.notEqual(guests[0].role, 'lasting', place);
    });
  });
});

test('nobody comes twice a day or on two days in a row', () => {
  kingdoms.forEach(({ name, days }) => days.forEach(({ day, guests }, i) => {
    const ids = guests.map(({ id }) => id);
    const before = i > 0 ? days[i - 1].guests.map(({ id }) => id) : [];
    assert.equal(new Set(ids).size, ids.length, `${name}, day ${day}`);
    assert.ok(ids.every((id) => !before.includes(id)), `${name}, day ${day}`);
  }));
});

test('at most one animal a day and two in any seven days, until somebody invites more of them', () => {
  kingdoms.forEach(({ name, days }) => {
    const invited = dayOfYes(days, ['animals']);
    days.filter(({ day }) => day <= invited).forEach(({ day }) => {
      const week = days.slice(Math.max(0, day - 7), day);
      const counts = week.map(({ guests }) => countOf(guests, ({ isAnimal }) => isAnimal));
      const total = counts.reduce((sum, count) => sum + count, 0);
      assert.ok(Math.max(...counts) <= 1, `${name}, day ${day}`);
      assert.ok(total <= 2, `${name}: ${total} animals in the week until day ${day}`);
    });
  });
});

test('animals of every role are seen, not only those of the role that is filled first', () => {
  const guests = kingdoms.flatMap(({ days }) => days.flatMap((day) => day.guests));
  const animals = guests.filter(({ isAnimal }) => isAnimal);
  ['villager', 'funny', 'trade'].forEach((role) => {
    const share = countOf(animals, hasRole(role)) / animals.length;
    assert.ok(share > 0.05, `${role}: ${share.toFixed(2)} of all animals`);
  });
});

test('big ones: the first in the first week, then at least 7 and at most 10 days between them while any is left', () => {
  kingdoms.forEach(({ name, king, days, known }) => {
    const isBig = ({ size }) => size === 'big';
    const bigDays = days.filter(({ guests }) => guests.some(isBig)).map(({ day }) => day);
    assert.ok(days.every(({ guests }) => countOf(guests, isBig) <= 1), name);
    assert.ok(bigDays[0] <= 7, `${name}: the first one on day ${bigDays[0]}`);
    bigDays.slice(1).forEach((day, i) => {
      const distance = day - bigDays[i];
      assert.ok(distance >= 7 && distance <= 10, `${name}: ${distance} days before day ${day}`);
    });
    const bigCount = [...known.values()].filter(isBig).length;
    const metCount = new Set(days.flatMap(({ guests }) => guests.filter(isBig).map(({ id }) => id))).size;
    const lastDay = bigDays.at(-1);
    const isAnyLeft = king === 'no' || metCount < bigCount;
    if (isAnyLeft) assert.ok(DAYS - lastDay < 10, `${name}: nobody big since day ${lastDay}`);
  });
});

test('at most one returning guest a role and day, as long as there are new faces', () => {
  kingdoms.forEach(({ name, days, known }) => {
    const seen = new Set();
    days.forEach(({ day, guests }) => {
      Object.keys(mix).forEach((role) => {
        const returning = countOf(guests, (guest) => guest.role === role && !guest.isNew);
        const newHere = countOf(guests, (guest) => guest.role === role && guest.isNew);
        const left = [...known.values()].filter((guest) => guest.role === role && !guest.isAnimal && !seen.has(guest.id));
        const hadNewFaces = left.length > newHere;
        if (hadNewFaces) assert.ok(returning <= 1, `${name}, day ${day}: ${returning} returning, ${role}`);
      });
      guests.forEach(({ id }) => seen.add(id));
    });
  });
});

test('whoever has added everything to the game does not come again by chance', () => {
  kingdoms.forEach(({ name, days, known }) => {
    const yesCounts = new Map();
    days.forEach(({ day, guests }) => guests.filter(hasRole('lasting')).forEach(({ id, accepted }) => {
      const { visits } = known.get(id);
      const effects = visits.map(({ effect }) => Boolean(effect));
      const needed = effects.includes(true) ? effects.lastIndexOf(true) + 1 : visits.length;
      const before = yesCounts.get(id) ?? 0;
      assert.ok(before < needed, `${name}, day ${day}: ${id}`);
      if (accepted) yesCounts.set(id, before + 1);
    }));
  });
});

// Not a rule, but the numbers that everybody asks for.
test('the average day', (context) => {
  const periods = [[1, 20], [21, 40], [41, 60]];
  Object.keys(KINGS).forEach((king) => periods.forEach(([first, last]) => {
    const allDays = kingdoms.filter((kingdom) => kingdom.king === king).flatMap((kingdom) => kingdom.days);
    const days = allDays.filter(({ day }) => day >= first && day <= last);
    const average = (isWanted) => (countOf(days.flatMap(({ guests }) => guests), isWanted) / days.length).toFixed(2);
    const roles = Object.keys(mix).map((role) => `${role} ${average(hasRole(role))}`);
    const others = [
      `all ${average(() => true)}`, `animals ${average(({ isAnimal }) => isAnimal)}`,
      `returning ${average(({ isNew }) => !isNew)}`, `big ${average(({ size }) => size === 'big')}`,
    ];
    context.diagnostic(`king says ${king}, days ${first} to ${last}: ${[...roles, ...others].join(', ')}`);
  }));
});
