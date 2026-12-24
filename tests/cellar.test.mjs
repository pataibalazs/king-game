// The cellar: the king digs at his own risk, the beam above him never lies, and what he finds leads somewhere.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

const require = createRequire(import.meta.url);
const { openKingdom, seeded } = require('../tools/balance/court.js');
const { manyEvenings } = require('../tools/balance/cellar.js');
const LAYERS = 6;
const LANDING = 11 * 21; // squares from one landing to the next
const START = 10; // the square at the foot of the stairs

function openMine(seed = 1) {
  const { kingdom, court } = openKingdom(seed);
  const mine = kingdom.part('cellar');
  mine.fillLamp();
  return { kingdom, court, mine };
}
// Digs down from where the king stands. "luck" decides whether the ceiling holds.
function digDown(mine, luck = 1) {
  const id = mine.here + 21;
  const result = mine.strike(id, luck);
  if (!result.falls && mine.isFree(id)) mine.here = id;
  return result;
}
// The square of a find, and the king right above it.
function goTo(mine, thing) {
  for (let id = 0; id < 66 * 21; id += 1) if (!mine.isFree(id) && mine.blockAt(id).kind === thing) { mine.here = id - 21; return id; }
  throw new Error(`no ${thing}`);
}
function digOut(mine, thing) {
  const id = goTo(mine, thing);
  while (!mine.isFree(id)) mine.strike(id, 1);
  mine.find(thing);
  return id;
}

test('the ceiling never comes down before two signs were seen', () => {
  const { mine } = openMine();
  for (let layer = 0; layer < LAYERS; layer += 1) {
    mine.rest();
    mine.oil = 60;
    mine.here = START + layer * LANDING;
    const seen = new Set();
    let result = { falls: false };
    for (let i = 0; i < 60 && !result.falls; i += 1) {
      if (mine.sign > 0) seen.add(mine.sign);
      result = digDown(mine, 0); // the worst luck of the world
    }
    assert.ok(result.falls, `layer ${layer + 1}`);
    assert.ok(seen.size >= 2, `layer ${layer + 1} fell after ${seen.size} signs`);
  }
});

test('a sign is never left out, also when the king goes deeper with the lift', () => {
  const { mine } = openMine();
  const random = seeded(5);
  mine.oil = 60;
  let last = 0;
  for (let i = 0; i < 40; i += 1) {
    mine.here = START + Math.floor(random() * LAYERS) * LANDING + Math.floor(random() * 8);
    digDown(mine, 1);
    assert.ok(mine.sign - last <= 1);
    last = mine.sign;
  }
  assert.equal(last, 4);
});

test('it pays to look at the beam: the middle digger earns the most, about one to one and a half answers', () => {
  const answer = 15; // gold; what an ordinary answer in the hall of a hamlet is worth
  const [careful, middle, greedy] = ['careful', 'middle', 'greedy'].map((digger) => [0, 2, 5].map((layer) => manyEvenings(digger, layer, 110)));
  const mean = (list) => list.reduce((sum, { worth }) => sum + worth, 0) / list.length;
  assert.ok(careful.every(({ falls }) => falls === 0));
  assert.ok(mean(middle) > mean(careful) * 1.05, `${mean(middle)} and ${mean(careful)}`);
  assert.ok(mean(middle) >= answer && mean(middle) <= answer * 1.6, `${mean(middle)}`);
  assert.ok(mean(greedy) < mean(careful) / 2);
});

test('what is in the basket is only his when he goes up', () => {
  const { mine } = openMine();
  mine.basket = { gold: 9, wood: 3, things: [] };
  mine.sign = 4;
  assert.deepEqual({ ...mine.carryUp(), things: 0 }, { gold: 9, wood: 3, things: 0 });
  assert.equal(mine.canDig, false); // or he would dig on with nothing to lose
  mine.fillLamp();
  assert.equal(mine.canDig, false);
  mine.day -= 1;
  mine.fillLamp();
  assert.ok(mine.canDig && mine.sign === 0);
});

test('when the ceiling comes down the depth stays, and the finds roll back to where they were', () => {
  const { mine } = openMine();
  const id = digOut(mine, 'beet');
  mine.basket.gold = 12;
  mine.best = id;
  mine.sign = 4;
  assert.ok(mine.found.includes('beet') && mine.basket.things.includes('beet'));
  const { falls, lost } = mine.strike(id + 21, 0);
  assert.ok(falls && lost.gold === 12);
  assert.deepEqual([mine.basket.gold, mine.found.length, mine.best, mine.isFree(mine.here), mine.canDig], [0, 0, id, true, false]);
  assert.equal(mine.isFree(id), false);
  mine.day -= 1;
  mine.fillLamp();
  digOut(mine, 'beet');
  assert.ok(mine.found.includes('beet'));
});

test('new props cost wood and calm the ceiling, and everything grows with the kingdom', () => {
  const { mine, court } = openMine();
  assert.equal(mine.canProp, false); // nobody needs them under a calm beam
  Object.assign(mine, { sign: 3, strain: 2 });
  assert.equal(mine.price.wood, -6);
  mine.prop();
  assert.deepEqual([mine.sign, mine.strain], [0, 0]);
  court.rank = 3;
  assert.equal(mine.price.wood, -18);
  const id = goTo(mine, 'wood');
  const { amount } = mine.blockAt(id);
  while (!mine.isFree(id)) mine.strike(id, 1);
  assert.equal(mine.basket.wood, amount * 3);
});

test('most finds bring somebody to the hall or a line in the morning, and none of them twice', () => {
  const { mine, kingdom, court } = openMine();
  const things = ['beet', 'jam', 'tooth', 'fern', 'boot', 'boat', 'prism', 'fork', 'quill', 'stool', 'nightcap', 'pan', 'coal'];
  things.forEach((thing) => digOut(mine, thing));
  const { storybook } = kingdom;
  const visitors = () => [...storybook.waiting, ...storybook.later.map(({ chapter }) => chapter)].filter(({ id }) => id.startsWith('cellar-')).map(({ id }) => id);
  const lines = () => court.later.filter(({ id }) => id.startsWith('cellar-'));
  assert.equal(visitors().length + lines().length, 0); // not before they are upstairs
  mine.carryUp();
  assert.ok(visitors().length >= 5 && lines().length >= 5, `${visitors().length} and ${lines().length}`);
  assert.equal(visitors().length + lines().length, things.length);
  assert.ok(lines().every(({ day, news, name, look }) => day > kingdom.day && news.length <= 110 && name && look.hat));
  mine.spreadWord();
  assert.equal(visitors().length + lines().length, things.length);
});

test('who comes because of a find has a price, and something comes of it', () => {
  const { kingdom, rows } = openKingdom(2);
  const chapters = [...kingdom.storybook.chapters.keys()].filter((id) => id.startsWith('cellar-'));
  assert.ok(chapters.length >= 5);
  chapters.forEach((id) => {
    const { words, thanks, sorry } = kingdom.storybook.chapters.get(id);
    [words, thanks, sorry].forEach((text) => assert.ok(text.length <= 120, `${id}: ${text.length}`));
    const row = rows.get(id);
    assert.ok(row, id);
    assert.ok([...Object.values(row.yes), ...row.later.yes.flatMap(({ change }) => Object.values(change))].some((amount) => amount < 0), `${id} costs nothing`);
  });
});

test('a mine from before the basket still opens, and the new one comes back as it was', () => {
  const { mine, kingdom, court } = openMine();
  const old = { seed: 77, day: 3, oil: 5, here: START, best: 10 + 6 * 21, cuts: [(10 + 21) * 4 + 3], found: ['beet', 'fern'], answer: 'yes', loose: -1, haul: 7 };
  kingdom.unpack({ cellar: old });
  assert.deepEqual([mine.seed, mine.oil, mine.found.length, mine.sign, mine.isUp, mine.hasBasket], [77, 5, 2, 0, false, false]);
  mine.carryUp(); // what he found long ago is heard of now
  assert.ok(court.later.some(({ id }) => id === 'cellar-fern'));
  Object.assign(mine, { sign: 2, strain: 1, props: 1, isUp: false, basket: { gold: 8, wood: 2, things: ['fern'] } });
  const saved = JSON.parse(JSON.stringify(mine.pack()));
  mine.rest();
  kingdom.unpack({ cellar: saved });
  assert.deepEqual(JSON.parse(JSON.stringify(mine.pack())), saved);
  kingdom.unpack({ cellar: { ...saved, seed: 5, sign: 9 } });
  assert.equal(mine.seed, 77); // a damaged part is left out
});

test('a page that was closed in the cellar loses nothing', () => {
  const { mine, kingdom } = openMine();
  mine.basket = { gold: 10, wood: 4, things: ['beet'] };
  const { gold, wood } = kingdom.stockBar.amounts();
  mine.morning();
  const now = kingdom.stockBar.amounts();
  assert.deepEqual([now.gold - gold, now.wood - wood, mine.hasBasket], [10, 4, false]);
});
