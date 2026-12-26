// The nine guests of the evening of December 26, 2026: pieces for sale, inventions, four questions, a hungry monster and somebody who stays.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { loadRules } from './realm/kingdom.mjs';
import { openPage } from './open-page.mjs';

const run = loadRules();
const plain = (value) => JSON.parse(JSON.stringify(value));
const { guests } = run('new GuestBook()');
const START = { gold: 500, bread: 50, wood: 50, people: 100, happiness: 50 };
const requestOf = (id, visit = 0) => ({ ...guests.get(id).visits[visit], id });
const NEW_ONES = ['grumbold', 'horrible-beast', 'timber-tom', 'crumbs', 'doctor-pricey', 'glitchy-glenn', 'just-norman', 'the-dark-one'];

test('all eight come to the court, and what they say fits into the bubble', () => {
  NEW_ONES.forEach((id) => {
    const { comesToCourt, visits } = guests.get(id);
    assert.equal(comesToCourt, true, id);
    visits.forEach(({ words, thanks, sorry }) => {
      assert.ok(words.length <= 106, `${id}: ${words.length}`);
      [thanks, sorry].forEach((line) => assert.ok(line.length <= 66, `${id}: ${line}`));
    });
  });
});

test('pieces cost two gold each, thirty at most, and no more than the king can pay', () => {
  const mostWith = (id, gold) => run('mostPiecesOf')(requestOf(id), { ...START, gold });
  assert.deepEqual([500, 0, -150, -199, -200].map((gold) => mostWith('timber-tom', gold)), [30, 30, 25, 0, 0]);
  const logs = run('withPieces')(requestOf('timber-tom'), 12);
  const loaves = run('withPieces')(requestOf('crumbs'), 30);
  assert.deepEqual(plain([logs.change, loaves.change]), [{ gold: -24, wood: 12, happiness: 1 }, { gold: -60, bread: 30, happiness: 1 }]);
});

test('Grumbold eats a tenth of the people, at least two, but never the last five', () => {
  const eatenOf = (people) => {
    const { changeIfRefused } = run('readyRequest')(requestOf('grumbold'), 1, { ...START, people });
    return Math.abs(changeIfRefused.people ?? 0);
  };
  assert.deepEqual([200, 100, 15, 6, 5].map(eatenOf), [20, 10, 2, 1, 0]);
});

test('an invention is a secret until the evening, then it runs for ten evenings, and six of ten are good', () => {
  let good = 0;
  const count = 2000;
  for (let i = 0; i < count; i += 1) {
    const audience = run('new Audience()');
    audience.begin(requestOf('professor-oops'), 1);
    const [secret] = audience.effects.missions;
    assert.equal(secret.isSecret, true);
    const after = audience.effects.endDay(1, START, []);
    const [{ line, change }] = audience.effects.arrived;
    const [known] = audience.effects.missions;
    assert.ok(line.length > 10);
    assert.deepEqual([known.isSecret, known.line, known.evenings], [undefined, undefined, 9]);
    assert.ok(known.title);
    const [difference] = Object.values(change);
    if (difference > 0) good += 1;
    assert.notEqual(difference, 0);
    assert.ok(after);
  }
  const share = good / count;
  assert.ok(share > 0.55 && share < 0.65, `${share}`);
});

test('Glenn is no deal: his rent and the screaming come once, in the same evening', () => {
  [0, 1].forEach((visit) => {
    const audience = run('new Audience()');
    audience.begin(requestOf('glitchy-glenn', visit), 1);
    assert.equal(audience.effects.missions.length, 0);
    const after = plain(audience.endDay(1, START));
    assert.deepEqual([after.gold - START.gold, after.happiness - START.happiness], [150, -8]);
    const [{ id, line, isDeal }] = audience.effects.arrived;
    assert.deepEqual([id, isDeal], ['glitchy-glenn', undefined]);
    assert.match(line, /r-rent/);
    assert.deepEqual(plain(audience.endDay(2, START)), START);
  });
});

test('Doctor Pricey is no deal: he is paid once, and everybody is much happier at once', () => {
  const { visits } = guests.get('doctor-pricey');
  assert.deepEqual(plain(visits.map(({ change }) => change)), [{ gold: -100, happiness: 10 }, { gold: -120, happiness: 12 }]);
  const audience = run('new Audience()');
  audience.begin(requestOf('doctor-pricey'), 1);
  assert.equal(audience.effects.running.length, 0);
});

test('nobody takes a penalty for the device that floats', () => {
  assert.equal(run('takesRevenge')('doctor-downside'), false);
  ['shady-sid', 'professor-oops', 'telon-pusk'].forEach((id) => assert.equal(run('takesRevenge')(id), true));
});

test('Rick is not ready yet: nobody meets him, and an older kingdom loses him and his invention without losing a guest', async () => {
  const isOfRick = ({ id }) => id.endsWith('professor-oops');
  const page = await openPage();
  assert.equal(guests.get('professor-oops').comesToCourt, false);
  page.audience.begin(requestOf('professor-oops'), 1);
  for (const id of ['professor-oops', 'stop-professor-oops', 'revenge-professor-oops']) {
    const saved = page.save();
    saved.queue[1] = { id };
    const opened = await openPage({ saved });
    assert.deepEqual(plain(opened.audience.effects.missions), []);
    assert.equal(opened.queue.length, page.queue.length);
    assert.equal(opened.queue.some(isOfRick), false, id);
    const days = [1, 2, 3, 4, 5].map(() => opened.playDay(false));
    days.forEach((day) => {
      assert.equal(day.length, 7);
      assert.equal(day.some(isOfRick), false, id);
    });
  }
});

test('a save keeps a deal with an end and one without', async () => {
  const page = await openPage();
  page.audience.begin(requestOf('telon-pusk'), 1);
  page.audience.begin(requestOf('doctor-downside'), 1);
  const opened = await openPage({ saved: page.save() });
  assert.deepEqual(plain(opened.audience.effects.missions), plain(page.audience.effects.missions));
});

test('the Dark One never comes again before his time', () => {
  for (let seed = 1; seed <= 5; seed += 1) {
    const { planner } = loadRules(seed)('new GuestBook()');
    let last = -99;
    for (let day = 3; day <= 80; day += 1) {
      const isThere = planner.buildDay(day).includes('the-dark-one');
      if (!isThere) continue;
      assert.ok(day - last >= 12, `day ${last} and ${day}`);
      last = day;
      planner.record('the-dark-one', day, true);
    }
    assert.ok(last > 0);
  }
});

test('Big Gourdon brings one thing at a time: a large thing, and now and then a small one', async () => {
  const page = await openPage();
  const { guestBook } = page.audience;
  const { planner } = guestBook;
  const seen = [];
  for (let day = 1; day <= 12; day += 1) {
    const { carries, look, words } = guestBook.requestOf('odo-bigpumpkin');
    const thing = carries || 'pumpkin';
    assert.ok(look, thing);
    assert.equal(look, guestBook.lookOf('odo-bigpumpkin', carries));
    assert.match(words, { pumpkin: /water|pumpkin/, carrot: /carrot/, cabbage: /cabbage/, 'small-carrot': /carrot/, 'small-cabbage': /cabbage/, 'small-pumpkin': /pumpkin/, melon: /melon/ }[thing]);
    seen.push(thing);
    planner.record('odo-bigpumpkin', day, true);
  }
  assert.deepEqual(seen, ['pumpkin', 'carrot', 'cabbage', 'small-carrot', 'pumpkin', 'carrot', 'small-cabbage', 'melon', 'pumpkin', 'small-pumpkin', 'carrot', 'cabbage']);
});

test('a small harvest of Big Gourdon is a good deal, and a large one is a better one', () => {
  const { visits } = guests.get('odo-bigpumpkin');
  const sold = visits.filter(({ change }) => change.gold < 0 && change.bread > 0);
  const isSmall = ({ carries }) => (carries ?? '').startsWith('small');
  const priceOfLoaf = ({ change }) => -change.gold / change.bread;
  const small = sold.filter(isSmall).map(priceOfLoaf);
  const large = sold.filter((visit) => !isSmall(visit)).map(priceOfLoaf);
  const priceOfCrumbs = 2;
  assert.deepEqual([small.length, large.length], [3, 2]);
  assert.ok(Math.max(...small) < priceOfCrumbs);
  assert.ok(Math.max(...large) < Math.min(...small));
});

test('Don Banana only sells bananas: gold for bread, and nothing goes on', () => {
  const { visits } = guests.get('don-banana');
  visits.forEach(({ change, mission }) => {
    assert.ok(change.gold < 0 && change.bread > 0 && change.happiness > 0);
    assert.equal(mission, undefined);
  });
});

test('a mission knows what it has done to the kingdom since the yes', () => {
  const audience = run('new Audience()');
  audience.begin(requestOf('barnaby-bugg'), 1);
  let amounts = { ...START, happiness: 40 };
  for (let day = 1; day <= 3; day += 1) amounts = audience.effects.endDay(day, amounts, []);
  const [mission] = audience.effects.missions;
  const { gold, happiness } = plain(run('sumOfMission')(mission));
  assert.deepEqual(plain(mission.soFar), { happiness: 6, gold: -30 });
  assert.deepEqual([gold, happiness], [(mission.atOnce.gold ?? 0) - 30, (mission.atOnce.happiness ?? 0) + 6]);
});
