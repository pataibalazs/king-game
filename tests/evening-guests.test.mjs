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
const NEW_ONES = ['grumbold', 'horrible-beast', 'timber-tom', 'crumbs', 'doctor-pricey', 'professor-oops', 'glitchy-glenn', 'just-norman', 'the-dark-one'];

test('all nine come to the court, and what they say fits into the bubble', () => {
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

test('Glenn stays until somebody sends him away, and every four days a neighbour asks for it', () => {
  const audience = run('new Audience()');
  audience.begin(requestOf('glitchy-glenn'), 1);
  const asking = [];
  let amounts = { ...START, happiness: 90 };
  for (let day = 1; day <= 12; day += 1) {
    const after = audience.effects.endDay(day, amounts, []);
    assert.equal(after.happiness - amounts.happiness, -3);
    amounts = after;
    if (audience.visitorsAboutMissions().length > 0) asking.push(day);
  }
  assert.deepEqual(asking, [4, 8, 12]);
  const [visitor] = audience.visitorsAboutMissions();
  const plea = audience.readyRequest(run('realmRequest')(visitor), 13, amounts);
  assert.match(plea.words, /through my wall/);
  audience.record(plea, 13, false, 1);
  assert.equal(audience.effects.missions.length, 1);
  audience.record(plea, 13, true, 1);
  assert.equal(audience.effects.missions.length, 0);
  assert.match(audience.readyRequest(run('realmRequest')(visitor), 13, amounts).words, /gone already/);
});

test('nobody takes a penalty for Glenn', () => {
  assert.equal(run('takesRevenge')('glitchy-glenn'), false);
  ['doctor-pricey', 'professor-oops', 'telon-pusk'].forEach((id) => assert.equal(run('takesRevenge')(id), true));
});

test('a save keeps an invention and the open house', async () => {
  const page = await openPage();
  page.audience.begin(requestOf('professor-oops'), 1);
  page.audience.begin(requestOf('glitchy-glenn'), 1);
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
  audience.begin(requestOf('doctor-pricey'), 1);
  let amounts = { ...START, happiness: 40 };
  for (let day = 1; day <= 3; day += 1) amounts = audience.effects.endDay(day, amounts, []);
  const [mission] = audience.effects.missions;
  assert.deepEqual(plain(mission.soFar), { happiness: 12, gold: -75 });
  assert.deepEqual(plain(run('sumOfMission')(mission)), { happiness: 13, gold: -75 });
});
