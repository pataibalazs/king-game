// The rules of a month, checked with many seeds: node --test tests/
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { loadGame } from './load-game.mjs';

const run = loadGame({ without: ['src/day-plan.js'] });

// As on the page, where the scripts of the game are loaded first. This one also writes down the visits that add something
// big, because a guest's later visits look the same from outside.
let bigVisits = new Map(); // of the last plan: day -> does it open a place?
globalThis.DayPlanner = class extends run('DayPlanner') {
  constructor(...settings) {
    super(...settings);
    bigVisits = new Map();
  }

  markPlanned(id, day) {
    const isNew = this.history.get(id).lastPlanned < day;
    if (isNew && this.isBig(id)) bigVisits.set(day, this.opensPlace(id));
    super.markPlanned(id, day);
  }

  forget(id, day) {
    const { lastPlanned } = this.history.get(id);
    if (this.isBig(id)) bigVisits.delete(lastPlanned);
    super.forget(id, day);
  }
};
const { addDays, datesFrom, daysBetween, weekdayOf } = await import('../src/admin/plan-dates.js');
const { generatePlan, mixOf } = await import('../src/admin/plan-generator.js');
const { remarksOn } = await import('../src/admin/plan-summary.js');
const guests = run('new GuestBook().guests');
const mix = { ...run('DAY_MIX') };
const suppliers = Object.keys(run('STEADY_SUPPLIERS'));
const FIRST = '2026-05-01';
const plain = (value) => JSON.parse(JSON.stringify(value)); // objects of the other context are not "strictly equal"
const generate = (options) => plain(generatePlan({ guests, mix, days: {}, ...options }));

function checkDay(ids, date) {
  const { animals, unknown, ...roles } = mixOf(ids, guests);
  assert.deepEqual({ ...roles, unknown }, { ...mix, unknown: 0 }, date);
  assert.notEqual(guests.get(ids[0]).role, 'lasting', `${date} begins with the lasting guest`);
  assert.ok(animals <= 1, `${animals} animals on ${date}`);
  assert.equal(new Set(ids).size, ids.length, `somebody twice on ${date}`);
}

// Animals in any seven days.
function checkWeeks(plan) {
  const dates = Object.keys(plan).sort();
  const animalsOn = (date) => mixOf(plan[date] ?? [], guests).animals;
  dates.forEach((date) => {
    const week = datesFrom(date, 7);
    const animals = week.reduce((sum, day) => sum + animalsOn(day), 0);
    assert.ok(animals <= 2, `${animals} animals in the week from ${date}`);
  });
}

// Five days before somebody who opens a place, a week before anybody else big.
function checkBigDays({ visits = bigVisits, latest = 10 } = {}) {
  const days = [...visits.keys()].sort((one, other) => one - other);
  days.slice(1).forEach((day, i) => {
    const distance = day - days[i];
    const least = visits.get(day) ? 5 : 7;
    assert.ok(distance >= least && distance <= latest, `${distance} days between two big ones, day ${day}`);
  });
  return days;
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
    checkWeeks(plan);
    const [firstBig] = checkBigDays();
    assert.ok(firstBig >= 4 && firstBig <= 6, `the first one on day ${firstBig}`);
  }
});

test('month after month, as the page does it: each one only knows the 31 days before it', () => {
  for (let seed = 1; seed <= 60; seed += 1) {
    const plan = {};
    const allVisits = new Map();
    for (let month = 0; month < 12; month += 1) {
      const first = addDays(FIRST, month * 30);
      const known = Object.fromEntries(Object.entries(plan).filter(([date]) => date >= addDays(first, -31)));
      const part = generate({ dates: datesFrom(first, 30), days: known, seed: seed * 100 + month });
      Object.assign(plan, part);
      // Every day counts as what it was when it was generated, whatever the next months take it for.
      const knownDays = Math.min(31, month * 30);
      const newVisits = [...bigVisits].filter(([day]) => day > knownDays);
      newVisits.forEach(([day, opensPlace]) => allVisits.set(month * 30 - knownDays + day, opensPlace));
    }
    checkBigDays({ visits: allVisits });
    Object.entries(plan).forEach(([date, ids]) => checkDay(ids, date));
    checkRests(plan);
    checkWeeks(plan);
  }
});

test('the admin page finds nothing unusual in generated months', () => {
  for (let seed = 1; seed <= 20; seed += 1) {
    const days = {};
    for (let month = 0; month < 4; month += 1) {
      const first = addDays(FIRST, month * 30);
      const known = Object.fromEntries(Object.entries(days).filter(([date]) => date >= addDays(first, -31)));
      Object.assign(days, generate({ dates: datesFrom(first, 30), days: known, seed: seed * 100 + month }));
    }
    const board = { days, guestsOn: (date) => days[date] ?? [] };
    Object.keys(days).forEach((date) => assert.deepEqual(remarksOn(date, board, guests, mix), [], date));
  }
});

test('stories go on: whoever has more to tell comes back soon after his days', (context) => {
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
  context.diagnostic(`on average ${average.toFixed(1)} days after the earliest day; ${lost} of ${lateness.length + lost} not in time`);
});

test('nobody comes much more often than the others', () => {
  for (let seed = 1; seed <= 40; seed += 1) {
    const plan = generate({ dates: datesFrom(FIRST, 30), seed });
    visitsIn(plan).forEach((dates, id) => {
      const most = suppliers.includes(id) ? 6 : 5; // suppliers come a little more often on purpose
      assert.ok(dates.length <= most, `${id}: ${dates.length} visits in a month`);
    });
  }
});

test('often is more often than sometimes, and very rarely is the rarest', (context) => {
  const counts = {};
  for (let seed = 1; seed <= 200; seed += 1) {
    const plan = generate({ dates: datesFrom(FIRST, 7), seed });
    Object.values(plan).flat().forEach((id) => {
      const { role, chance, isAnimal } = guests.get(id);
      if (isAnimal) return; // there is only room for two a week, whatever their chance is
      const key = `${role} ${chance}`;
      counts[key] = (counts[key] ?? 0) + 1;
    });
  }
  const members = {};
  guests.forEach(({ role, chance, isAnimal }) => {
    if (isAnimal) return;
    const key = `${role} ${chance}`;
    members[key] = (members[key] ?? 0) + 1;
  });
  const share = (key) => counts[key] / members[key];
  context.diagnostic(Object.keys(members).map((key) => `${key} ${share(key).toFixed(1)}`).join(', '));
  assert.ok(share('trade often') > share('trade sometimes'));
  assert.ok(share('funny sometimes') > share('funny rarely'));
  assert.ok(share('funny rarely') > share('funny veryRarely'));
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
    checkWeeks(whole);
    checkBigDays({ latest: 30 }); // a big one of a fixed day can be in the way of another one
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
    checkWeeks({ ...month, [date]: ids });
    checkBigDays({ latest: 30 });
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
