// The garden, the music room, the workshop and the snail post: an evening there is worth about an ordinary answer in the hall,
// also in a large kingdom. And whoever forgets to water a bed is not punished for it.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

const require = createRequire(import.meta.url);
const { openKingdom, seeded } = require('../tools/balance/court.js');
const WORTH = { gold: 1, bread: 2, wood: 2, people: 7, happiness: 0 };
const CAPITAL = 4;
const SUMMER = 8; // the rain of the spring makes every harvest larger
const PLANTS = ['cabbage', 'willow', 'radish', 'sunflower', 'tomato', 'socks', 'hum', 'cactus', 'umbrella', 'cloud', 'pumpkin', 'spoons', 'bean', 'oak', 'shy', 'lamp', 'baa', 'forks', 'letters', 'balloon'];

const worthOf = (change) => Object.entries(change).reduce((sum, [key, amount]) => sum + amount * WORTH[key], 0);
const plain = (value) => JSON.parse(JSON.stringify(value));

function open(place, rank = 0) {
  const { kingdom, court } = openKingdom(3);
  court.rank = rank;
  kingdom.game.day = SUMMER;
  kingdom.stockBar.changeTo({ gold: 900, bread: 300, wood: 300, people: 100, happiness: 90 });
  kingdom.learn(`${place}-open`);
  const part = kingdom.part(place);
  part.learned?.(`${place}-open`);
  return { kingdom, court, part, amounts: () => ({ ...kingdom.stockBar.amounts() }) };
}
// The next morning of the garden, as if the king had slept.
const sleep = (garden) => garden.newDay(garden.day + 1);

// ---- the garden
test('a bed that the king forgets is watered by Sorrel, whether he has been there or not', () => {
  const { part: garden } = open('garden');
  garden.plant(2, 'cabbage');
  garden.weeds = 0;
  garden.beds.forEach((bed) => { bed.weed = false; });
  const { step } = garden.beds[2];
  for (let gulp = 0; gulp < 8; gulp += 1) garden.drink(0); // he comes, and waters only the first one
  garden.growWeed = () => {};
  sleep(garden);
  assert.equal(garden.beds[2].step, step + 1);
  assert.equal(garden.beds[2].sulks, false);
  sleep(garden); // and now he stays away
  assert.equal(garden.beds[2].step, step + 2);
});

test('only a weed stops a plant', () => {
  const { part: garden } = open('garden');
  garden.growWeed = () => {};
  garden.plant(2, 'cabbage');
  garden.beds[2].weed = true;
  sleep(garden);
  assert.deepEqual([garden.beds[2].step, garden.beds[2].sulks], [0, true]);
  garden.pullWeed(2);
  sleep(garden);
  assert.deepEqual([garden.beds[2].step, garden.beds[2].sulks], [1, false]);
});

test('a plant that the king has watered himself says thank you with some gold', () => {
  const harvestOf = (evenings, rank = 0) => {
    const { part: garden } = open('garden', rank);
    garden.growWeed = () => {};
    garden.plant(2, 'oak'); // five nights
    for (let night = 0; night < 5; night += 1) {
      if (night < evenings) for (let gulp = 0; gulp < 8; gulp += 1) garden.drink(2);
      sleep(garden);
    }
    assert.ok(garden.isRipe(garden.beds[2]));
    const result = garden.harvest(2);
    assert.equal(garden.beds[2].care, 0);
    return plain(result.gives);
  };
  assert.deepEqual(harvestOf(0), { wood: 9 });
  assert.deepEqual(harvestOf(1), { wood: 9, gold: 2 });
  assert.deepEqual(harvestOf(3), { wood: 9, gold: 6 });
  assert.deepEqual(harvestOf(5), { wood: 9, gold: 6 }, 'three evenings are enough');
  assert.deepEqual(harvestOf(3, CAPITAL), { wood: 36, gold: 20 });
});

test('a plant that needs longer is worth more, and an evening brings home one or two of them', () => {
  const { part: garden } = open('garden');
  const net = (kind) => worthOf(garden.givesOf(kind)) - garden.priceOf(kind);
  PLANTS.forEach((kind) => {
    assert.ok(net(kind) >= 8 && net(kind) <= 20, `${kind}: ${net(kind)}`);
    assert.ok(garden.priceOf(kind) <= worthOf(garden.givesOf(kind)) / 4, kind);
  });
  const fill = (kinds) => kinds.filter((kind, i) => {
    Object.assign(garden.beds[i], { kind, step: 9, isWild: false });
    const fits = garden.fitsBasket(kind);
    if (fits) garden.harvest(i);
    return fits;
  });
  assert.deepEqual(fill(['cabbage', 'sunflower', 'willow', 'spoons']), ['cabbage', 'sunflower']);
});

test('harvests, seeds, nettles and old coins grow with the kingdom', () => {
  const [small, large] = [open('garden').part, open('garden', CAPITAL).part];
  PLANTS.forEach((kind) => {
    const [before, after] = [worthOf(small.givesOf(kind)), worthOf(large.givesOf(kind))];
    assert.ok(after / before > 3.3 && after / before < 4.7, `${kind}: ${before} and ${after}`);
    assert.equal(large.priceOf(kind) > small.priceOf(kind), small.priceOf(kind) > 0, kind);
  });
  assert.deepEqual([small.clearingPrice, large.clearingPrice], [12, 50]);
  small.cleared = 3;
  assert.equal(small.clearingPrice, undefined);
  const findOf = (garden) => { garden.box = [...PLANTS]; return garden.find().gold; };
  assert.deepEqual([findOf(small), findOf(large)], [5, 20]);
});

test('a garden that was saved before still loads', () => {
  const { kingdom, part: garden } = open('garden');
  const bed = { kind: 'willow', step: 1, seen: 1, wet: 0, weed: false, sleeps: false, sulks: true, isWild: false };
  const old = {
    opened: 5, day: 20, beds: [bed, ...Array.from({ length: 5 }, () => ({ ...bed, kind: '', step: 0, seen: 0, sulks: false }))], box: ['cabbage', 'willow'], fresh: [], found: ['cabbage'], tried: [],
    harvests: 3, weeds: 2, cleared: 1, nextFind: 22, moleHasFind: false, guest: '', guests: 2, nextGuest: 24, luck: 0, visitedOn: 20, basket: { day: 20, worth: 12 },
  };
  kingdom.unpack({ garden: plain(old) });
  assert.equal(garden.harvests, 3);
  assert.equal(garden.beds[0].kind, 'willow');
  assert.equal(garden.thanksOf(garden.beds[0]), 0);
  garden.beds.forEach((one) => { one.weed = false; });
  sleep(garden);
  assert.equal(garden.beds[0].step, 2);
  for (let gulp = 0; gulp < 8; gulp += 1) garden.drink(2);
  garden.plant(2, 'cabbage');
  for (let gulp = 0; gulp < 8; gulp += 1) garden.drink(2);
  assert.equal(garden.beds[2].care, 1);
});

// ---- the music room
test('a concert is worth an answer in the hall, and more in a larger kingdom', () => {
  const paidIn = (rank) => {
    const { part: music } = open('music', rank);
    const seen = [];
    for (let i = 0; i < 40; i += 1) {
      music.wish = { ...music.newWish(i + 1), isDone: false };
      seen.push(music.fulfil().gold);
    }
    return seen;
  };
  const small = paidIn(0);
  assert.ok(small.every((gold) => gold >= 10 && gold <= 20), String(small));
  const large = paidIn(CAPITAL);
  assert.ok(large.every((gold) => gold >= 40 && gold <= 80 && gold % 10 === 0), String(large));
});

// ---- the workshop
function pullAll(workshop, count, random) {
  const results = [];
  for (let i = 0; results.length < count && i < 400; i += 1) {
    const [a, b] = [0, 1].map(() => workshop.things[Math.floor(random() * workshop.things.length)]);
    workshop.day = 0;
    if (workshop.resultOf(a, b) === 'new' && workshop.pull(a, b)) results.push(workshop.take(undefined, () => {}));
  }
  return results;
}

test('what comes out of the machine is worth a part of an answer, and grows with the kingdom', () => {
  const [small, large] = [0, CAPITAL].map((rank) => pullAll(open('workshop', rank).part, 60, seeded(4)).filter(({ id }) => id));
  assert.ok(small.length > 10);
  small.forEach(({ id, change }) => assert.ok(worthOf(change) >= 6 && worthOf(change) <= 15, `${id}: ${worthOf(change)}`));
  const big = new Map(large.map(({ id, change }) => [id, worthOf(change)]));
  small.filter(({ id }) => big.has(id)).forEach(({ id, change }) => assert.ok(big.get(id) >= worthOf(change) * 3, id));
});

test('something that is invented already can be made again and is sold, but a lump stays a lump', () => {
  const { kingdom, part: workshop, amounts } = open('workshop');
  const pull = () => { assert.ok(workshop.pull('bread', 'umbrella')); const deeds = []; return { ...workshop.take(undefined, (deed) => deeds.push(deed)), deeds }; };
  const first = pull();
  assert.deepEqual([first.isSold, plain(first.change), first.deeds], [false, { bread: 5 }, ['invented', 'made-drywich']]);
  const second = pull();
  assert.deepEqual([second.isSold, plain(second.change), second.deeds], [true, { gold: 6 }, ['made-drywich']]);
  assert.equal(workshop.freeLeft, 0);
  const before = amounts();
  const third = pull();
  assert.equal(amounts().wood, before.wood - 2);
  assert.equal(amounts().gold, before.gold + third.change.gold);
  assert.equal(workshop.pull('bread', 'umbrella'), false, 'he is full');
  kingdom.game.day += 1;
  workshop.tried.push(['bread', 'spring'].sort().join('+'));
  const lump = pullAll(workshop, 12, seeded(9)).find(({ id }) => !id);
  assert.ok(lump);
  workshop.day = 0;
  assert.equal(workshop.pull(lump.a, lump.b), false);
});

test('the third try costs more logs in a larger kingdom', () => {
  assert.deepEqual([0, 1, 2, 3, 4].map((rank) => open('workshop', rank).part.price.wood), [2, 3, 4, 6, 8]);
});

// ---- the snail post
function readAll(rank, evenings = 30) {
  const { kingdom, part: post } = open('post', rank);
  const random = seeded(8);
  const brought = [];
  let stamps = 0;
  for (let evening = 0; evening < evenings; evening += 1) { // every third evening he goes there
    for (let day = 0; day < 3; day += 1) {
      kingdom.game.day += 1;
      post.deliver();
    }
    [...post.back].forEach((letter) => brought.push(post.open(letter)));
    while (post.inbox.length > 0 && post.freeSnail >= 0) {
      post.draft = { id: post.inbox[0], picks: [0, 1, 2].map(() => Math.floor(random() * 3)) };
      stamps += post.price;
      if (!post.send('good')) break;
    }
  }
  return { post, brought, evening: (brought.reduce((sum, { change }) => sum + worthOf(change), 0) - stamps) / evenings };
}

test('an evening in the snail post is worth about an answer, and grows with the kingdom', () => {
  const [small, large] = [readAll(0), readAll(CAPITAL)];
  assert.ok(small.brought.length >= 25, String(small.brought.length));
  assert.ok(small.evening >= 10 && small.evening <= 20, String(small.evening));
  assert.ok(large.evening / small.evening > 3 && large.evening / small.evening < 5, `${small.evening} and ${large.evening}`);
  assert.deepEqual([small.post.price, large.post.price], [2, 8]);
});

test('a snail runs for nothing when the king has no gold', () => {
  const { kingdom, part: post } = open('post', CAPITAL);
  kingdom.stockBar.changeTo({ gold: 0, bread: 9, wood: 9, people: 100, happiness: 90 });
  assert.equal(post.price, 0);
  post.draft = { id: post.inbox[0], picks: [0, 0, 0] };
  assert.ok(post.send('good'));
});
