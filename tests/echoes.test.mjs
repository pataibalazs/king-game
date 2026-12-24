// Answers that come back: what the baron buys is really gone, and everybody of court/echoes.js goes on from the last answer.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

const { openKingdom } = createRequire(import.meta.url)('../tools/balance/court.js');

function open(seed) {
  const { kingdom, court, rows } = openKingdom(seed);
  const [regulars, sold] = ['regulars', 'sold-things'].map((name) => kingdom.part(name));
  // Lets somebody come on a day and gives the answer. Returns the name of the visit.
  const visit = (who, day, accepted) => {
    const request = regulars.meet(who, day);
    [regulars, sold].forEach((part) => part.answered(request, accepted));
    return request.id.replace(`special:regular:${who}-`, '');
  };
  const visits = (who, answers) => answers.map((accepted, i) => visit(who, 10 + i * 5, accepted));
  return { kingdom, court, rows, regulars, sold, visit, visits };
}

test('the baron comes for what the king loves, and only then', () => {
  const { kingdom, regulars, sold, visits } = open(1);
  assert.deepEqual([...sold.here], []);
  const comes = () => Array.from({ length: 200 }, () => { regulars.people = {}; return regulars.next([], 30).name; }).includes('Baron Velvet');
  assert.equal(comes(), false);
  kingdom.storybook.facts.add('ghost-in-hall');
  assert.equal(comes(), true);
  regulars.people = {};
  assert.deepEqual(visits('velvet', [false, false, true]), ['offer-ghost', 'more-ghost', 'sit']);
  assert.ok(kingdom.storybook.facts.has('ghost-in-hall'), 'two noes, and he is still here');
});

test('what is sold is gone, and it comes back when the king pays', () => {
  const { kingdom, sold, visit } = open(2);
  const { facts } = kingdom.storybook;
  facts.add('dragon-in-hall');
  assert.equal(visit('velvet', 20, true), 'offer-dragon');
  assert.equal(facts.has('dragon-in-hall'), false);
  assert.equal(visit('velvet', 26, true), 'back-dragon');
  assert.equal(facts.has('dragon-in-hall'), true);
  assert.deepEqual({ ...sold.sold }, {});
});

test('a dog that nobody wants back walks home by himself, a cat does not', () => {
  const { kingdom, sold, visit } = open(3);
  const { history } = kingdom.audience.guestBook.planner;
  const givers = { puppy: 'button', cat: 'duchess-snowpuff' };
  Object.values(givers).forEach((id) => history.set(id, { visitsDone: 1, nextDay: 99, lastPlanned: 1 }));
  const living = () => [...sold.here];
  assert.deepEqual(living(), ['puppy', 'cat']);
  assert.equal(visit('velvet', 20, true), 'offer-puppy');
  assert.deepEqual(living(), ['cat']);
  assert.equal(sold.hasTaken('button'), true);
  assert.equal(visit('velvet', 26, false), 'back-puppy');
  const home = kingdom.day + 9;
  sold.night(home - 2);
  assert.deepEqual(living(), ['cat']);
  sold.night(home - 1);
  assert.deepEqual(living(), ['puppy', 'cat']);
  assert.equal(sold.hasTaken('button'), false);
});

test('the page opens again when the baron has an animal: the hall is built before the kingdom is connected', () => {
  const { kingdom, sold } = open(3);
  const { audience } = kingdom;
  audience.guestBook.planner.history.set('button', { visitsDone: 1, nextDay: 99, lastPlanned: 1 });
  sold.take('puppy');
  delete kingdom.audience;
  assert.equal(sold.isAway('puppy', audience), true);
});

test('Dagny digs on with a spoon, and after three times money comes the silver', () => {
  assert.deepEqual(open(4).visits('dagny', [true, false, true, true, false, true, false]), ['dig-1', 'dig-2', 'spoon', 'dig-3', 'vein-1', 'vein-2', 'vein-3']);
  const { regulars, visits } = open(4);
  assert.deepEqual(visits('dagny', [false, false]), ['dig-1', 'spoon']);
  assert.ok(regulars.waited('dagny', 40) < 1, 'sent away twice, she stays away for a month');
});

test('Wim remembers one log for weeks', () => {
  for (const [accepted, next] of [[true, 'captain'], [false, 'closed']]) {
    const { regulars, visit } = open(5);
    assert.equal(visit('wim', 3, accepted), 'warm');
    assert.ok(regulars.waited('wim', 22) < 1);
    assert.ok(regulars.waited('wim', 23) >= 1);
    assert.equal(visit('wim', 23, true), next);
  }
});

test('Moth: two open doors, or one spoon', () => {
  assert.deepEqual(open(6).visits('moth', [true, true, true, false]), ['caught', 'bread', 'purse', 'uncle']);
  assert.deepEqual(open(6).visits('moth', [false, false, true]), ['caught', 'bread', 'bars']);
  assert.deepEqual(open(6).visits('moth', [true, true, false]), ['caught', 'bread', 'purse']);
});

test('who has what is saved, and names from nowhere are left out', () => {
  const { sold } = open(7);
  sold.unpack({ sold: { puppy: 1, unicorn: 3 }, homeOn: { puppy: 30, unicorn: 31 } });
  assert.deepEqual(JSON.parse(JSON.stringify(sold.pack())), { sold: { puppy: 1 }, homeOn: { puppy: 30 } });
  sold.moved(-10);
  assert.equal(sold.homeOn.puppy, 20);
});

test('the price in the question is the price on the button', () => {
  const { court, regulars, rows } = open(8);
  assert.equal(court.size, 1);
  const names = [...regulars.names].filter((name) => /^(velvet|dagny|wim|moth)-/.test(name));
  assert.equal(names.length, 45);
  names.forEach((name) => {
    const { words } = regulars.requestOf(name);
    const { yes, no, promise } = rows.get(`special:regular:${name}`);
    const sums = [yes, no, promise?.yes ?? {}].map(({ gold = 0 }) => Math.abs(gold));
    const prices = [...words.matchAll(/\d+/g)].map(([number]) => Number(number)).filter((number) => number >= 20 && number !== 900);
    prices.forEach((number) => assert.ok(sums.includes(number), `${name}: ${number}`));
  });
});

test('one log is one log, and one coin is one coin, also in a capital', () => {
  const { rows } = open(9);
  const asked = [...rows].filter(([id]) => /^special:regular:(wim-warm|odo-(coin|again|boy))/.test(id));
  assert.equal(asked.length, 12);
  asked.forEach(([id, row]) => {
    assert.equal(row.isExact, true, id);
    assert.equal(row.yes[id.includes('wim') ? 'wood' : 'gold'], -1, id);
  });
});
