// The rules of a day in whole kingdoms: 80 days with many seeds, for kings who say yes, no, or now this and now that.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { openPage, Page } from './open-page.mjs';

const DAYS = 80;
const SEEDS = 150; // with 40 the middle of the days jumped by four, only by chance
const KINGS = {
  yes: () => true,
  mostly: (random) => random() < 0.85,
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
const waitsForSomething = (id) => id in run('GUEST_NEEDS'); // he is no new face before it has happened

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

test('every day has exactly seven guests by role, and the lasting one never comes first', () => {
  kingdoms.forEach(({ name, days }) => {
    const horn = dayOfYes(days, ['guest']);
    const school = dayOfYes(days, ['odd']);
    days.forEach(({ day, guests }) => {
      const place = `${name}, day ${day}`;
      const count = Object.fromEntries(Object.keys(mix).map((role) => [role, countOf(guests, hasRole(role))]));
      assert.equal(guests.length, 7, place);
      assert.equal(count.villager + count.funny, mix.villager + mix.funny, place);
      assert.equal(count.trade + count.lasting, mix.trade + mix.lasting, place);
      assert.ok(count.lasting <= mix.lasting, place);
      const isAfterHorn = day > horn + 1; // the next day can have been planned before the yes
      const isAfterSchool = day > school + 1;
      if (day <= horn && day <= school) assert.equal(count.villager, 2, place);
      if (isAfterHorn) assert.equal(count.villager, 1, `${place}, after the horn`);
      if (isAfterSchool && day <= horn) assert.equal(count.villager, day % 2 === 0 ? 1 : 2, `${place}, after the night school`);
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

test('at most one animal a day and two in any seven days, or three after they have been invited', () => {
  kingdoms.forEach(({ name, days }) => {
    const invited = dayOfYes(days, ['animals']);
    days.forEach(({ day }) => {
      const week = days.slice(Math.max(0, day - 7), day);
      const counts = week.map(({ guests }) => countOf(guests, ({ isAnimal }) => isAnimal));
      const total = counts.reduce((sum, count) => sum + count, 0);
      const most = day <= invited ? 2 : 3;
      assert.ok(Math.max(...counts) <= 1, `${name}, day ${day}`);
      assert.ok(total <= most, `${name}: ${total} animals in the week until day ${day}`);
    });
  });
  const lateWeeks = kingdoms.filter(({ king }) => king === 'yes').map(({ days }) => days.slice(-7).flatMap(({ guests }) => guests));
  assert.ok(lateWeeks.some((guests) => countOf(guests, ({ isAnimal }) => isAnimal) === 3), 'the invitation is good for something');
});

test('animals of every role are seen, not only those of the role that is filled first', () => {
  const guests = kingdoms.flatMap(({ days }) => days.flatMap((day) => day.guests));
  const animals = guests.filter(({ isAnimal }) => isAnimal);
  ['villager', 'funny', 'trade'].forEach((role) => {
    const share = countOf(animals, hasRole(role)) / animals.length;
    assert.ok(share > 0.05, `${role}: ${share.toFixed(2)} of all animals`);
  });
});

const PLACES = ['pier', 'kitchen', 'forest', 'inn'];
const neededVisits = ({ visits }) => {
  const lastWithEffect = visits.map(({ effect }) => Boolean(effect)).lastIndexOf(true);
  return lastWithEffect >= 0 ? lastWithEffect + 1 : visits.length;
};

test('big ones: the first on day 4 to 6, places 5 days after the last one, everything else 7 to 10 days', () => {
  kingdoms.forEach(({ name, days, known }) => {
    const yesCounts = new Map();
    const open = new Set();
    let lastBig = null;
    days.forEach(({ day, guests }) => {
      const big = guests.filter(({ id, size }) => size === 'big' && (yesCounts.get(id) ?? 0) < neededVisits(known.get(id)));
      const place = `${name}, day ${day}, last one on day ${lastBig}`;
      assert.ok(big.length <= 1, place);
      big.forEach(({ id, accepted, effect }) => {
        const isPlace = PLACES.includes(effect);
        if (lastBig === null) assert.ok(day >= 4 && day <= 6, place);
        else assert.ok(day - lastBig >= (isPlace ? 5 : 7), `${place}: ${id}`);
        if (lastBig !== null && open.size === PLACES.length) assert.ok(day - lastBig <= 11, `${place}: ${id}`);
        if (accepted) yesCounts.set(id, (yesCounts.get(id) ?? 0) + 1);
        if (accepted && isPlace) open.add(effect);
        lastBig = day;
      });
    });
  });
});

const dayWhenOpen = ({ days }, count) => {
  const openingDays = days.filter(({ guests }) => guests.some(({ accepted, effect }) => accepted && PLACES.includes(effect))).map(({ day }) => day);
  return openingDays[count - 1] ?? Infinity;
};
const middleOf = (numbers) => [...numbers].sort((one, other) => one - other)[Math.floor(numbers.length / 2)];

test('a king who mostly says yes has all four places by about day 22', (context) => {
  ['yes', 'mostly', 'mixed'].forEach((king) => {
    const own = kingdoms.filter((kingdom) => kingdom.king === king);
    const texts = [1, 2, 3, 4].map((count) => {
      const openedOn = own.map((kingdom) => dayWhenOpen(kingdom, count)).sort((one, other) => one - other);
      return `${count}: ${middleOf(openedOn)} (90% by ${openedOn[Math.floor(own.length * 0.9)]})`;
    });
    context.diagnostic(`king says ${king}, places open on day ${texts.join(', ')}`);
  });
  const ofKing = (king) => kingdoms.filter((kingdom) => kingdom.king === king).map((kingdom) => dayWhenOpen(kingdom, 4));
  assert.ok(Math.max(...ofKing('yes')) <= 22);
  assert.ok(middleOf(ofKing('mostly')) <= 24);
});

test('at most one returning guest a role and day, as long as there are new faces', () => {
  kingdoms.forEach(({ name, days, known }) => {
    const seen = new Set();
    days.forEach(({ day, guests }) => {
      Object.keys(mix).forEach((role) => {
        const returning = countOf(guests, (guest) => guest.role === role && !guest.isNew);
        const newHere = countOf(guests, (guest) => guest.role === role && guest.isNew);
        const left = [...known.values()].filter((guest) => guest.role === role && !guest.isAnimal && !seen.has(guest.id) && !waitsForSomething(guest.id));
        const hadNewFaces = left.length > newHere;
        if (hadNewFaces) assert.ok(returning <= 1, `${name}, day ${day}: ${returning} returning, ${role}`);
      });
      guests.forEach(({ id }) => seen.add(id));
    });
  });
});

test('whoever has added everything only comes for what he has never told, and only when nobody adds something new', () => {
  let laterCount = 0;
  kingdoms.forEach(({ name, days, known }) => {
    const yesCounts = new Map();
    days.forEach(({ day, guests }) => guests.filter(hasRole('lasting')).forEach(({ id, accepted, effect }) => {
      const guest = known.get(id);
      const before = yesCounts.get(id) ?? 0;
      assert.ok(before < guest.visits.length, `${name}, day ${day}: ${id} tells it again`);
      const isLater = before >= neededVisits(guest);
      if (isLater) {
        laterCount += 1;
        assert.equal(effect, '', `${name}, day ${day}: ${id} adds ${effect} again`);
      }
      if (accepted) yesCounts.set(id, before + 1);
    }));
  });
  assert.ok(laterCount > 0, 'later visits are heard');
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
