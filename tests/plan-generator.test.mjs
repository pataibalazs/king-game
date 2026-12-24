// The rules of a month, checked with many seeds: node --test tests/
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { loadGame } from './load-game.mjs';

const run = loadGame({ without: ['src/day-plan.js'], more: ['src/admin/plan-dates.js', 'src/admin/plan-generator.js'] });
const { generatePlan, mixOf, daysBetween, addDays, weekdayOf } = run('({ generatePlan, mixOf, daysBetween, addDays, weekdayOf })');
const datesFrom = (first, count) => Array.from({ length: count }, (_, i) => addDays(first, i));
const guests = run('new GuestBook().guests');
const mix = { ...run('GUESTS_A_DAY') };
const FIRST = '2026-05-01';
const plain = (value) => JSON.parse(JSON.stringify(value)); // objects of the other context are not "strictly equal"
const generate = (options) => plain(generatePlan({ guests, mix, days: {}, ...options }));

function checkDay(ids, date) {
  const { plain: ordinary, odd, animals, unknown } = mixOf(ids, guests);
  assert.deepEqual({ ordinary, odd, unknown }, { ordinary: mix.plain, odd: mix.odd, unknown: 0 }, date);
  assert.ok(animals <= 1, `${animals} animals on ${date}`);
  assert.equal(new Set(ids).size, ids.length, `somebody twice on ${date}`);
}

function visitsIn(plan) {
  const visits = new Map();
  Object.keys(plan).sort().forEach((date) => {
    plan[date].forEach((id) => {
      const dates = visits.get(id) ?? [];
      visits.set(id, [...dates, date]);
    });
  });
  return visits;
}

// Everybody comes back after his own number of days at the earliest, so nobody comes on two days in a row either.
function checkRests(plan) {
  visitsIn(plan).forEach((dates, id) => {
    dates.slice(1).forEach((date, i) => {
      const gap = daysBetween(dates[i], date);
      const { days } = guests.get(id);
      assert.ok(gap >= days, `${id} came again after ${gap} days instead of ${days}, on ${date}`);
    });
  });
}

test('the rules hold for a year, with 40 seeds', () => {
  const dates = datesFrom(FIRST, 365);
  for (let seed = 1; seed <= 40; seed += 1) {
    const plan = generate({ dates, seed });
    assert.equal(Object.keys(plan).length, 365);
    Object.entries(plan).forEach(([date, ids]) => checkDay(ids, date));
    checkRests(plan);
  }
});

test('month after month, as the page does it: each one only knows the 31 days before it', () => {
  for (let seed = 1; seed <= 20; seed += 1) {
    const plan = {};
    for (let month = 0; month < 12; month += 1) {
      const first = addDays(FIRST, month * 30);
      const known = Object.fromEntries(Object.entries(plan).filter(([date]) => date >= addDays(first, -31)));
      const part = generate({ dates: datesFrom(first, 30), days: known, seed: seed * 100 + month });
      Object.assign(plan, part);
    }
    Object.entries(plan).forEach(([date, ids]) => checkDay(ids, date));
    checkRests(plan);
  }
});

test('stories go on: whoever has more to tell comes back soon after his days', () => {
  const lateness = [];
  let lost = 0;
  for (let seed = 1; seed <= 20; seed += 1) {
    const plan = generate({ dates: datesFrom(FIRST, 60), seed });
    visitsIn(plan).forEach((dates, id) => {
      const { days, visits, kind } = guests.get(id);
      const isLongEnough = daysBetween(dates[0], addDays(FIRST, 59)) > days + 15;
      if (visits.length < 2 || kind === 'once' || !isLongEnough) return;
      if (dates.length === 1) lost += 1;
      else lateness.push(daysBetween(dates[0], dates[1]) - days);
    });
  }
  const average = lateness.reduce((sum, days) => sum + days, 0) / lateness.length;
  assert.ok(average < 5, `they come ${average} days late`);
  assert.ok(lost / lateness.length < 0.02, `${lost} of ${lateness.length} did not come back in time`);
});

test('nobody comes much more often than the others', () => {
  for (let seed = 1; seed <= 40; seed += 1) {
    const plan = generate({ dates: datesFrom(FIRST, 30), seed });
    const counts = [...visitsIn(plan).values()].map((dates) => dates.length);
    assert.ok(Math.max(...counts) <= 5, `${Math.max(...counts)} visits in a month`);
  }
});

test('often is more often than sometimes, and very rarely is the rarest', () => {
  const counts = {};
  for (let seed = 1; seed <= 200; seed += 1) {
    const plan = generate({ dates: datesFrom(FIRST, 7), seed });
    Object.values(plan).flat().forEach((id) => {
      const { type, chance } = guests.get(id);
      const key = `${type} ${chance}`;
      counts[key] = (counts[key] ?? 0) + 1;
    });
  }
  const members = {};
  guests.forEach(({ type, chance }) => {
    const key = `${type} ${chance}`;
    members[key] = (members[key] ?? 0) + 1;
  });
  const share = (key) => counts[key] / members[key];
  assert.ok(share('plain often') > share('plain sometimes'));
  assert.ok(share('odd often') > share('odd sometimes'));
  assert.ok(share('odd sometimes') > share('odd rarely'));
  assert.ok(share('odd rarely') > share('odd veryRarely'));
});

test('the same seed gives the same month, another seed another one', () => {
  const dates = datesFrom(FIRST, 30);
  assert.deepEqual(generate({ dates, seed: 5 }), generate({ dates, seed: 5 }));
  assert.notDeepEqual(generate({ dates, seed: 5 }), generate({ dates, seed: 6 }));
});

test('fixed days stay out of it, and the days around them respect them', () => {
  for (let seed = 1; seed <= 60; seed += 1) {
    const all = datesFrom(FIRST, 30);
    const month = generate({ dates: all, seed });
    const again = all.filter((_, i) => i % 3 !== 0);
    const part = generate({ dates: again, days: month, seed: seed + 1000 });
    assert.deepEqual(Object.keys(part).sort(), again);
    const whole = { ...month, ...part };
    Object.entries(whole).forEach(([date, ids]) => checkDay(ids, date));
    visitsIn(whole).forEach((dates, id) => dates.slice(1).forEach((date, i) => {
      assert.ok(daysBetween(dates[i], date) > 1, `${id} on two days in a row`);
    }));
  }
});

test('one day again: other people, and nobody who is there the day before or after', () => {
  for (let seed = 1; seed <= 100; seed += 1) {
    const month = generate({ dates: datesFrom(FIRST, 30), seed });
    const date = addDays(FIRST, seed % 30);
    const { [date]: ids } = generate({ dates: [date], days: month, seed: seed + 500 });
    checkDay(ids, date);
    const neighbours = [addDays(date, -1), date, addDays(date, 1)].flatMap((other) => month[other] ?? []);
    ids.forEach((id) => assert.ok(!neighbours.includes(id), `${id} on ${date}`));
  }
});

test('unknown people in an old plan do no harm', () => {
  const days = { [FIRST]: ['nobody-knows-me', 'ben-the-carpenter'] };
  const plan = generate({ dates: [addDays(FIRST, 1)], days, seed: 3 });
  checkDay(plan[addDays(FIRST, 1)], 'second day');
  assert.ok(!plan[addDays(FIRST, 1)].includes('ben-the-carpenter'));
});

test('a year takes less than a second', () => {
  const begin = performance.now();
  generate({ dates: datesFrom(FIRST, 365), seed: 1 });
  assert.ok(performance.now() - begin < 1000);
});

test('dates: month ends, leap years, summer time and weekdays', () => {
  assert.equal(addDays('2028-02-28', 1), '2028-02-29');
  assert.equal(addDays('2026-12-31', 1), '2027-01-01');
  assert.equal(daysBetween('2026-03-28', '2026-03-30'), 2);
  assert.equal(weekdayOf('2026-12-24'), 3); // Thursday
});
