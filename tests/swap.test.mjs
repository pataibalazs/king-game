// The long swap: every thing is wanted by somebody, no thing hangs there twice, and it ends after seven to ten swaps with one of
// eight ends, whatever the king says.
import './without-founders.mjs';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

const { openKingdom } = createRequire(import.meta.url)('../tools/balance/court.js');
const ENDS = ['ship', 'island', 'dragon', 'cheese', 'house', 'star', 'button', 'kept'];
const plain = (value) => JSON.parse(JSON.stringify(value)); // things of the game come from another world

function open(seed = 1) {
  const { kingdom, game, run } = openKingdom(seed);
  const swap = kingdom.part('swap');
  run('longJokes').parts = [swap]; // the statue rests
  // Day after day somebody may come, and "says" answers him. It gives what happened: [{ day, visit, yes, thing }]
  const play = (says, days = 90) => {
    const seen = [];
    for (let day = game.day + 1; day <= days && !swap.isOver; day += 1) {
      game.day = day;
      const request = run('longJokes').next([], day);
      if (!request) continue;
      const visit = request.id.split(':')[2];
      const yes = says(visit, seen);
      const { thing } = swap;
      swap.answered(run('specials').requestOf(request), yes);
      seen.push({ day, visit, yes, thing, now: swap.thing });
    }
    return seen;
  };
  return { kingdom, game, run, swap, play };
}

test('there are enough things and people, and every thing is wanted', () => {
  const { run } = open();
  const things = plain(run('SWAP_THINGS'));
  const offers = Object.entries(plain(run('SWAP_OFFERS')));
  assert.ok(Object.keys(things).length >= 26 + 7);
  assert.ok(offers.length >= 30 + 7);
  const big = ['ship', 'island', 'dragon', 'cheese', 'house', 'star', 'scraps'];
  const small = Object.keys(things).filter((thing) => !['ship', 'island', 'dragon', 'tower', 'house', 'star'].includes(thing));
  small.forEach((thing) => {
    const own = offers.filter(([visit, { wants }]) => !big.includes(visit) && wants?.includes(thing));
    assert.ok(own.length >= 2, thing);
    assert.ok(new Set(own.map(([, { gives }]) => gives)).size >= 2, `${thing} leads to one thing only`);
    assert.ok(offers.some(([visit, { wants }]) => big.includes(visit) && wants?.includes(thing)), `nobody gives something big for ${thing}`);
    assert.ok(offers.some(([, { gives }]) => gives === thing) || thing === 'button', thing);
  });
  offers.forEach(([visit, { gives, wants }]) => { assert.ok(things[gives], visit); wants?.forEach((thing) => assert.ok(things[thing], visit)); });
  assert.equal(new Set(offers.map(([, { name }]) => name)).size, offers.length);
});

test('all drawings are rows of the same width with known colours, and fit on the hook', () => {
  const { run } = open();
  Object.entries(plain(run('SWAP_THINGS'))).forEach(([thing, { rows, turns = rows, name }]) => {
    assert.ok(name && rows.length <= 17, thing);
    [rows, turns].forEach((drawing) => {
      assert.equal(new Set(drawing.map(({ length }) => length)).size, 1, `${thing}: ${drawing.map(({ length }) => length)}`);
      assert.ok(drawing[0].length <= 19, thing);
    });
    assert.equal(turns.length, rows.length, thing);
  });
});

test('everybody has a look of colours and hats that exist', () => {
  const { run } = open();
  const looks = run('SwapLooks').LOOKS;
  const ids = new Set();
  Object.keys(plain(run('SWAP_OFFERS'))).forEach((visit) => {
    const { hair, top, legs = 'black', skin = 'light', hat, style = 'bun', beard = 'brown', capColor = 'red', apronColor = 'red', item, id } = run('SwapLooks').lookOf(visit);
    assert.ok(looks[visit], visit);
    [hair, top, legs, beard, capColor, apronColor].forEach((color) => assert.ok(run('PALETTE')[color], `${visit}: ${color}`));
    assert.ok(run('SKIN_TONES')[skin], `${visit}: ${skin}`);
    assert.ok(run('HAIR_STYLES')[style], `${visit}: ${style}`);
    assert.ok(!hat || run('HATS')[hat], `${visit}: ${hat}`);
    assert.ok(run('ITEMS')[item], visit);
    ids.add(id);
  });
  assert.equal(ids.size, Object.keys(looks).length - 2);
});

test('whoever always swaps gets something big after seven to ten swaps', () => {
  const found = new Set();
  for (let seed = 1; seed <= 40; seed += 1) {
    const { swap, play } = open(seed);
    const seen = play(() => true);
    assert.ok(swap.isOver, `seed ${seed} never ends`);
    const swaps = seen.filter(({ visit }) => visit !== 'start' && !visit.startsWith('boy-'));
    assert.ok(swaps.length >= 7 && swaps.length <= 10, `${swaps.length} swaps`);
    const hung = seen.map(({ thing }) => thing).filter(Boolean);
    assert.equal(new Set(hung.slice(0, 7)).size, 7, 'the same thing came again');
    seen.slice(1).forEach(({ day }, i) => assert.ok(day - seen[i].day >= 1 && day - seen[i].day <= 12, `${day - seen[i].day} days`));
    assert.equal(seen.at(-1).visit, `boy-${swap.end}`);
    found.add(swap.end);
  }
  assert.deepEqual([...found].sort(), ENDS.filter((end) => end !== 'kept').sort());
});

test('two noes in a row end it, and one alone does not', () => {
  const { swap, play } = open(3);
  const seen = play((visit, before) => before.length < 4);
  assert.equal(swap.end, 'kept');
  assert.equal(seen.filter(({ yes }) => !yes).length, 3); // two of them, and the boy
  const other = open(3);
  other.play((visit, before) => before.length !== 4, 30);
  assert.ok(other.swap.answers.length > 6);
  const stubborn = open(5);
  stubborn.play((visit) => visit === 'start' || visit.startsWith('boy-'));
  assert.equal(stubborn.swap.end, 'button');
  assert.equal(stubborn.swap.thing, ''); // his button is on his coat again
});

test('the boy asks three times for the spoon, and then he stops', () => {
  const { swap, play } = open(2);
  const seen = play(() => false);
  assert.deepEqual(seen.map(({ visit }) => visit), ['start', 'again', 'again']);
  assert.equal(swap.thing, '');
});

test('it goes on after the game is opened again, and old kingdoms can be opened', () => {
  const { swap, play } = open(7);
  play(() => true, 20);
  const saved = plain(swap.pack());
  const other = open(8).swap;
  other.unpack(saved);
  assert.deepEqual(plain(other.pack()), saved);
  other.unpack({ ...saved, thing: 'nothing of ours', called: 'nobody', answers: [...saved.answers, { visit: 'nobody', yes: true, thing: '' }] });
  assert.equal(other.thing, '');
  assert.equal(other.answers.length, saved.answers.length);
  assert.ok(swap.heard.every(({ request }) => request.words && request.look));
  assert.equal(swap.requestOf('constructor'), null);
});

test('nobody comes on a feast, in a hard time, on the day of a trial, or when the other joke has its day', () => {
  const { run, game, kingdom } = open(4);
  const jokes = run('longJokes');
  const swap = kingdom.part('swap');
  game.day = 20;
  assert.ok([21, 22, 23, 24].some((day) => jokes.canComeOn(day, swap)));
  const feast = Array.from({ length: 60 }, (_, i) => 21 + i).find((day) => kingdom.part('seasons').isFeastOn(day));
  assert.ok(feast);
  assert.equal(jokes.canComeOn(feast, swap), false);
  const free = [21, 22, 23, 24].find((day) => jokes.canComeOn(day, swap));
  jokes.parts.push({ calledOn: free });
  assert.equal(jokes.canComeOn(free, swap), false);
  jokes.parts.pop();
  run(`Object.assign(court, { trial: 'x', trialDay: ${free} })`);
  assert.equal(jokes.canComeOn(free, swap), false);
});

test('what everybody says fits, and tells what is wanted', () => {
  const { run } = open();
  const offers = plain(run('SWAP_OFFERS'));
  const words = plain(run('SWAP_WORDS'));
  Object.keys(offers).filter((visit) => words.asks[visit]).forEach((visit) => {
    Object.keys(plain(run('SWAP_THINGS'))).forEach((thing) => {
      const line = words.asks[visit][0].replace('{old}', run('SWAP_THINGS')[thing].name);
      if (!(offers[visit].wants ?? [thing]).includes(thing)) return;
      if (['ship', 'island', 'dragon', 'tower', 'house', 'star'].includes(thing)) return;
      assert.ok(line.length <= 120, `${line.length}: ${line}`);
      line.split(/[.!?:]/).forEach((sentence) => assert.ok(sentence.trim().split(/\s+/).length <= 14, line));
    });
  });
  Object.values(words.evenings).forEach(([, line]) => assert.ok(line.length <= 110, line));
});

test('both noes and yeses of a whole round are worth little', () => {
  const { run } = open();
  const worth = { gold: 1, bread: 4, wood: 4, people: 7, mood: 0 };
  Object.keys(plain(run('SWAP_OFFERS'))).forEach((visit) => {
    const request = run('specials').requestOf({ id: `special:swap:${visit}` });
    ['yes', 'no'].forEach((answer) => {
      const later = plain(request.court?.later?.[answer] ?? []);
      const sum = later.reduce((all, { chance = 100, change }) => all + Object.entries(change).reduce((part, [key, amount]) => part + amount * (worth[key] ?? 0), 0) * chance / 100, 0);
      assert.ok(Math.abs(sum) <= 40, `${visit} ${answer}: ${sum}`);
    });
  });
});
