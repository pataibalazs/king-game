// The things of the trophy room: every one belongs to a guest of ours, and to words that this guest really says.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { loadGame } from '../load-game.mjs';

const world = { location: { protocol: 'file:' } }; // no server that knows the guests of a date
const run = loadGame({ world, more: ['src/trophies/gifts.js', 'src/trophies/drawings.js'] });
const gifts = run('TROPHY_GIFTS');
const rowsOf = run('TROPHY_ROWS');
const newBook = () => run('new GuestBook()');

// What the guest says when the thing comes, before or after the yes.
const WORDS_OF = {
  honey: /made you honey/, pumpkin: /cannot put it down/, cheese: /a little bit alive/, key: /only one lock/, mug: /this mug is yours/, egg: /puts a warm egg in front of you/,
  painting: /does nothing at all/, spoon: /shiny spoon, almost new/, helmet: /one small dent/, flower: /first flower is yours/, chest: /chest in it/, slippers: /slippers will be white/,
  house: /build a house/, fish: /Gerald the Second/, daisy: /ate it on the way/, bun: /buns with your face/, map: /map in my beard/, star: /bring you a piece/, pot: /nobody sleeps/,
  sock: /only socks/, wheat: /cart of wheat/, blanket: /blanket made of herself/, mushrooms: /sing when it rains/, nest: /pigeon lives in your crown box/,
  biscuit: /half of the biscuit/, fur: /half of her fur/,
};

test('every thing belongs to one guest, and nothing is there twice', () => {
  const { guests } = newBook();
  assert.equal(gifts.length, 26);
  ['guest', 'drawing', 'title', 'words'].forEach((key) => {
    const values = new Set(gifts.map((gift) => gift[key]));
    assert.equal(values.size, gifts.length, key);
  });
  gifts.forEach(({ guest }) => assert.ok(guests.has(guest), guest));
});

test('the thing fits what its guest says at that visit', () => {
  gifts.forEach(({ guest, visit, drawing }) => {
    const { guests, planner } = newBook();
    planner.history.get(guest).visitsDone = visit - 1;
    const visitIndex = planner.visitIndexOf(guest);
    const { words, thanks } = guests.get(guest).visits[visitIndex];
    assert.equal(visitIndex, visit - 1, `${guest} comes so often`);
    assert.match(`${words} ${thanks}`, WORDS_OF[drawing], guest);
  });
});

test('nobody whose second visit is a gamble leaves a thing then', () => {
  const { guests } = newBook();
  const late = gifts.filter(({ visit }) => visit > 1);
  late.forEach(({ guest }) => assert.notEqual(guests.get(guest).kind, 'gamble', guest));
});

test('a thing comes with its yes, not before, and only once', () => {
  gifts.forEach((gift) => {
    const { planner } = newBook();
    const { guest, visit } = gift;
    const brought = [];
    for (let day = 1; day <= visit + 3; day += 1) {
      planner.record(guest, day, false);
      planner.record(guest, day, true);
      const isFound = run('isTrophyFound')(gift, planner.history);
      assert.equal(isFound, day >= visit, `${guest}, yes number ${day}`);
      if (run('trophyBroughtBy')(guest, planner.history)) brought.push(day);
    }
    assert.deepEqual(brought, [visit], guest);
  });
});

test('people without a thing and people who are not known bring nothing', () => {
  const { planner } = newBook();
  planner.record('zuri-hoopla', 1, true);
  assert.equal(run('trophyBroughtBy')('zuri-hoopla', planner.history), undefined);
  assert.equal(run('trophyBroughtBy')('villager', planner.history), undefined);
  assert.equal(run('isTrophyFound')({ guest: 'nobody', visit: 1 }, planner.history), false);
});

test('the texts are short, and the drawings fit on their cushions', () => {
  const inks = run('TROPHY_INKS');
  gifts.forEach(({ title, words, drawing }) => {
    const rows = rowsOf[drawing];
    const letters = new Set(rows.join('').replaceAll('.', ''));
    assert.ok(title.length <= 24, title);
    assert.ok(words.length <= 60, words);
    assert.doesNotMatch(words, /\d/, 'no numbers');
    assert.ok(rows.length <= 17 && rows.every((row) => row.length <= 20), drawing);
    letters.forEach((letter) => assert.ok(inks[letter], `${drawing}: ${letter}`));
  });
  const drawn = Object.keys(rowsOf).sort().join();
  const wanted = gifts.map(({ drawing }) => drawing).sort().join();
  assert.equal(drawn, wanted);
});
