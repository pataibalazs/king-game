// The days of their own: when they come, who comes on them, what the rule of the day brings, and what a save keeps of them.
import './without-founders.mjs';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

const { openKingdom } = createRequire(import.meta.url)('../tools/balance/court.js');
const KINDS = ['fools', 'ink', 'children', 'bed', 'night', 'double', 'things', 'bees', 'voice'];
const copyOf = (value) => JSON.parse(JSON.stringify(value));

// A kingdom in which this day comes tomorrow. The queue of today knows already who stands behind it.
function openBefore(kind, seed = 1) {
  const inside = openKingdom(seed);
  const days = inside.kingdom.part('special-days');
  Object.assign(days, { nextDay: 2, choose: () => kind, canBeginOn: (day) => day === 2 });
  days.morning(1);
  playDay(inside, () => false);
  inside.sleep();
  return Object.assign(inside, { days });
}

// Answers everybody of this day, and returns what they were called.
function playDay(inside, answerOf) {
  const seen = [];
  while (!inside.isDayOver) {
    const question = inside.ask();
    seen.push(question.request.id);
    inside.answer(question.request.isForced || (question.canPay && answerOf(question.request)));
    assert.ok(seen.length < 60, `the day does not end: ${seen.slice(-3).join()}`);
  }
  return seen;
}

const guestOf = (inside, kind, { id }) => inside.run('SPECIAL_DAYS')[kind].guests.find(({ name }) => id === `special:day:${name}`);

test('every day has a name, a rule, a look, and eight guests with a face of their own', () => {
  const { run } = openKingdom(1);
  const all = run('SPECIAL_DAYS');
  const people = run('SPECIAL_DAY_PEOPLE');
  assert.deepEqual(Object.keys(all), KINDS);
  KINDS.forEach((kind) => {
    const { guests, ...day } = all[kind];
    ['name', 'short', 'morning', 'rule', 'well', 'fair', 'badly', 'emblem'].forEach((what) => assert.ok(day[what], `${kind} ${what}`));
    ['well', 'fair', 'badly'].forEach((what) => assert.ok(day[what].length <= 86, `${kind} ${what} fits on the ribbon`));
    assert.ok(guests.length >= 7 && guests.length <= 9, kind);
    const yeses = guests.filter(({ right }) => right === 'yes').length;
    assert.ok(yeses >= 2 && yeses <= guests.length - 2, `${kind}: both answers are right now and then`);
    guests.forEach(({ name, person, yes, no }) => {
      assert.ok(people[name], `${name} has a look`);
      assert.ok(person && yes && no, `${name} has a name and two buttons`);
    });
  });
  const ids = Object.values(people).map(({ id }) => id);
  assert.equal(new Set(ids).size, ids.length);
});

test('whoever follows the rule does better than whoever does the opposite', () => {
  KINDS.forEach((kind) => {
    const inside = openBefore(kind);
    const worth = ({ gold = 0, bread = 0, wood = 0, people = 0, happiness = 0 }) => gold + 4 * bread + 5 * wood + 25 * people + 6 * happiness;
    inside.run('SPECIAL_DAYS')[kind].guests.forEach(({ name, right }) => {
      const request = inside.days.requestOf(name) && inside.run('specials').requestOf({ id: `special:day:${name}` });
      const [yes, no] = [true, false].map((accepted) => {
        const change = inside.run('courtScales').changeOf(request, accepted);
        const later = request.court.later[accepted ? 'yes' : 'no'].reduce((sum, one) => sum + worth(one.change) * (one.chance ?? 1), 0);
        assert.ok(later !== 0 || worth(change) !== 0, `${name}: ${accepted ? 'a yes' : 'a no'} moves something`);
        return worth(change) + later;
      });
      if (kind === 'ink' && right === 'no') return; // these are nice too, but there is not enough ink for them
      assert.ok(right === 'yes' ? yes > no : no > yes, `${name}: ${yes} for a yes, ${no} for a no`);
    });
  });
});

test('all seven guests are those of the day, and the evening tells how it went', () => {
  KINDS.forEach((kind) => {
    const good = openBefore(kind);
    const seen = playDay(good, (request) => guestOf(good, kind, request).right === 'yes');
    assert.equal(seen.length, 7, kind);
    assert.equal(new Set(seen).size, 7, kind);
    assert.ok(seen.every((id) => id.startsWith(`special:day:${kind}-`)), kind);
    assert.equal(good.days.grade, 'well', kind);
    const bad = openBefore(kind);
    playDay(bad, (request) => guestOf(bad, kind, request).right !== 'yes');
    assert.equal(bad.days.grade, 'badly', kind);
    const told = [];
    bad.kingdom.game.outcome.ribbon.tell = (line) => told.push(line);
    bad.days.evening();
    assert.equal(told[0].text, bad.run('SPECIAL_DAYS')[kind].badly);
  });
});

test('there is ink for three yeses', () => {
  const inside = openBefore('ink');
  let written = 0;
  while (!inside.isDayOver) {
    const { request } = inside.ask();
    assert.equal(Boolean(request.whyNoYes()), written === 3);
    const accepted = !request.whyNoYes();
    if (accepted) written += 1;
    inside.answer(accepted);
  }
  assert.equal(written, 3);
  assert.equal(inside.days.inkLeft, 0);
});

test('the king on the throne asks for the real one, and the words before come from the guest', () => {
  const inside = openBefore('double');
  const { request } = inside.ask();
  assert.equal(request.judge.name, 'The Other King');
  const pages = inside.run('talk').turnsOf(request);
  assert.ok(pages.length >= 2);
  assert.deepEqual(pages.map(({ as }) => Boolean(as)), pages.map((_, i) => i === pages.length - 1));
});

test('the first one comes after the first week, they are far apart, and the same one stays away for long', () => {
  [1, 2, 3, 4].forEach((seed) => {
    const inside = openKingdom(seed);
    const days = inside.kingdom.part('special-days');
    const seasons = inside.kingdom.part('seasons');
    const came = [];
    for (let day = 1; day <= 90; day += 1) {
      const isToday = days.isOn(day);
      if (isToday) {
        came.push({ day, kind: days.now.kind });
        assert.ok(!seasons?.isFeastOn(day), `day ${day} is a feast`);
        assert.ok(!inside.court.trial, `day ${day} has a trial`);
      }
      const seen = playDay(inside, () => day % 2 === 0);
      assert.equal(seen.some((id) => id.startsWith('special:day:')), isToday, `day ${day}`);
      if (isToday) assert.ok(seen.every((id) => id.startsWith('special:day:')), seen.join());
      inside.sleep();
    }
    assert.ok(came.length >= 6, `seed ${seed}: ${came.length} days in ninety`);
    assert.ok(came[0].day > 7);
    came.slice(1).forEach(({ day }, i) => assert.ok(day - came[i].day >= 6));
    came.forEach(({ kind, day }, i) => came.slice(0, i).filter((one) => one.kind === kind).forEach((one) => assert.ok(day - one.day >= 40, kind)));
  });
});

test('nothing begins on a feast, before a trial, or in a hard time', () => {
  const inside = openKingdom(2);
  const { kingdom, court } = inside;
  const days = kingdom.part('special-days');
  const free = Array.from({ length: 40 }, (_, i) => 10 + i).find((day) => days.canBeginOn(day));
  assert.ok(free);
  court.trial = { step: 0 };
  assert.equal(days.canBeginOn(free), false);
  court.trial = null;
  const seasons = kingdom.part('seasons');
  const feast = Array.from({ length: 60 }, (_, i) => 10 + i).find((day) => seasons.isFeastOn(day));
  assert.ok(feast);
  assert.equal(days.canBeginOn(feast), false);
  kingdom.part('hard-times').begin('frost', free);
  assert.equal(days.canBeginOn(free), false);
  kingdom.part('hard-times').now = undefined;
  inside.run('dailyKingdom = {}');
  assert.equal(days.canBeginOn(free), false, 'the kingdom of the day has seven guests of its own');
});

test('whoever was due on such a day comes later', () => {
  const inside = openBefore('bees', 3);
  playDay(inside, () => true);
  inside.sleep();
  const seen = playDay(inside, () => true);
  assert.ok(seen.length > 0 && seen.every((id) => !id.startsWith('special:day:')));
});

test('a day that is saved in the middle goes on after it is opened again', () => {
  const inside = openBefore('ink', 4);
  for (let i = 0; i < 3; i += 1) { inside.ask(); inside.answer(true); }
  const saved = copyOf(inside.days.pack());
  const other = openKingdom(5);
  const days = other.kingdom.part('special-days');
  days.unpack(saved);
  assert.deepEqual(copyOf(days.pack()), saved);
  assert.equal(days.inkLeft, 0);
  assert.equal(days.isOn(2), true);
});

test('a save without these days, or with a broken one, opens as an ordinary day', () => {
  const { kingdom } = openKingdom(6);
  const days = kingdom.part('special-days');
  const { nextDay, been } = days.pack();
  const now = { kind: 'fools', day: 7, guests: ['fools-bridge'], answers: {}, isKnown: true };
  days.unpack({ nextDay, been, now });
  assert.equal(days.now, null);
  days.unpack({ nextDay, been, now: { ...now, kind: 'pirates' } });
  assert.equal(days.now, null);
  days.unpack({ nextDay, been });
  assert.equal(days.isOn(7), false);
});

test('days that are set by hand take these days along', () => {
  const { days } = openBefore('night');
  const { day } = days.now;
  const { nextDay } = days;
  days.moved(12);
  assert.deepEqual([days.now.day, days.nextDay, days.been.night], [day + 12, nextDay + 12, day + 12]);
});
