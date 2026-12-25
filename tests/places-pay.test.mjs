// The snail post: an evening there is worth about an ordinary answer in the hall, also in a large kingdom.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

const require = createRequire(import.meta.url);
const { openKingdom, seeded } = require('../tools/balance/court.js');
const WORTH = { gold: 1, bread: 2, wood: 2, people: 7, happiness: 0 };
const CAPITAL = 4;
const DAY = 8;

const worthOf = (change) => Object.entries(change).reduce((sum, [key, amount]) => sum + amount * WORTH[key], 0);

function open(place, rank = 0) {
  const { kingdom, court } = openKingdom(3);
  court.rank = rank;
  kingdom.game.day = DAY;
  kingdom.stockBar.changeTo({ gold: 900, bread: 300, wood: 300, people: 100, happiness: 90 });
  kingdom.learn(`${place}-open`);
  const part = kingdom.part(place);
  part.learned?.(`${place}-open`);
  return { kingdom, part };
}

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
