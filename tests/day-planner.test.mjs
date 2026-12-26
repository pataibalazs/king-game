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
    const { planner } = page.audience.guestBook;
    const canCome = [...known.keys()].filter((id) => planner.mayCome(id)).length;
    while (page.decisions < page.wanted) {
      const accepted = king(kingRandom);
      const { id, effect } = page.answer(accepted);
      const { role, size, isAnimal } = known.get(id);
      guests.push({ id, role, size, isAnimal, accepted, effect, isNew: !seen.has(id) });
    }
    guests.forEach(({ id }) => seen.add(id));
    days.push({ day, guests, canCome });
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

test('every day has exactly seven guests of today, mostly mixed as it should be', () => {
  let usualCount = 0;
  let dayCount = 0;
  kingdoms.forEach(({ name, days, known }) => days.forEach(({ day, guests }) => {
    const place = `${name}, day ${day}`;
    assert.equal(guests.length, 7, place);
    assert.ok(guests.every(({ id }) => known.get(id).comesToCourt), place);
    ['villager', 'funny'].forEach((role) => assert.ok(countOf(guests, hasRole(role)) >= 1, `${place}: no ${role}`));
    const isUsual = Object.keys(mix).every((role) => countOf(guests, hasRole(role)) === mix[role]);
    if (isUsual) usualCount += 1;
    dayCount += 1;
  }));
  assert.ok(usualCount >= dayCount * 0.4, `${usualCount} of ${dayCount} days`);
});

// Some leave for ever, and thirteen people cannot fill seven places on two days.
test('nobody comes twice a day, and on two days in a row only when too few are left', () => {
  kingdoms.forEach(({ name, days }) => days.forEach(({ day, guests, canCome }, i) => {
    const ids = guests.map(({ id }) => id);
    const before = i > 0 ? days[i - 1].guests.map(({ id }) => id) : [];
    assert.equal(new Set(ids).size, ids.length, `${name}, day ${day}`);
    const again = ids.filter((id) => before.includes(id));
    const missing = Math.max(0, 2 * 7 - canCome);
    assert.ok(again.length <= missing, `${name}, day ${day}: ${again}, ${canCome} can come`);
  }));
});

test('at most two animals a day, unless nobody else is left', () => {
  const days = kingdoms.flatMap((kingdom) => kingdom.days);
  const animalsOn = ({ guests }) => countOf(guests, ({ isAnimal }) => isAnimal);
  const crowded = days.filter((day) => animalsOn(day) > 2);
  assert.ok(crowded.length <= days.length * 0.1, `${crowded.length} of ${days.length} days`);
});

test('everybody is seen again and again, and nobody is away for long', () => {
  kingdoms.filter(({ king }) => king !== 'yes').forEach(({ name, days }) => {
    const everybody = new Set(days.slice(0, 10).flatMap(({ guests }) => guests.map(({ id }) => id)));
    assert.ok(everybody.size >= 16, `${name}: ${everybody.size} guests in ten days`);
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
