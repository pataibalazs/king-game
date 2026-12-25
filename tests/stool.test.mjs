// The stool beside the throne: each of the eight has one law that holds for every guest, a week with three visits, and an end that
// depends on how often the king did what he had said.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import test from 'node:test';
import { gameFile } from './load-game.mjs';

const { openKingdom } = createRequire(import.meta.url)('../tools/balance/court.js');
const EIGHT = ['aunt', 'jester', 'general', 'goose', 'ghost', 'poet', 'heir', 'mirror'];

function open(seed = 1) {
  const { kingdom, game, run } = openKingdom(seed);
  game.day = 10;
  kingdom.part('child').end = 'mill'; // on the days of her story nobody asks for the stool
  kingdom.part('queen').end = 'wall'; // nor on those of the queen from the other hill
  const stool = kingdom.part('stool');
  const plain = (value) => JSON.parse(JSON.stringify(value)); // things of the game come from another world
  const words = plain(run('STOOL_WORDS'));
  const people = run('STOOL_PEOPLE');
  const guests = run('[...kingdom.audience.guestBook.guests.keys()].map((id) => kingdom.audience.guestBook.requestOf(id)).filter(Boolean).map((guest) => kingdom.audience.introduce(guest))');
  // Somebody asks, and the king answers.
  const visit = (name, accepted) => stool.answered(run('specials').requestOf({ id: `special:stool:${name}` }), accepted);
  const sit = (who) => visit(`${who}-ask`, true);
  // "part" of his words the king follows, for so many guests.
  const listen = (follows) => {
    let count = 0;
    guests.forEach((request) => {
      if (count >= 12) return;
      const advice = stool.adviceFor(request);
      if (!advice || advice.answer === null) return;
      count += 1;
      stool.answered({ ...request }, follows === advice.answer); // a copy: he thinks about it again
    });
  };
  return { kingdom, game, run, stool, words, people, guests, visit, sit, listen, plain };
}

const wants = (run, request, good) => run('courtScales').askedBy(request).includes(good);
// What an answer is worth, counted here once more in a simple way.
const WORTH = { gold: 1, bread: 4, wood: 4, people: 7, mood: 4 };
const worthOf = (change = {}) => Object.entries(WORTH).reduce((sum, [key, price]) => sum + (change[key] ?? 0) * price, 0);
const valueOf = (request, accepted) => worthOf(accepted ? request.change : request.changeIfRefused) + (request.court?.later[accepted ? 'yes' : 'no'] ?? []).reduce((sum, { chance, change }) => sum + (chance / 100) * worthOf(change), 0);
// Whoever has no mood in his row pleases or hurts people because of his role, so there the difference must be bigger.
const isClear = (request) => Math.abs(valueOf(request, true) - valueOf(request, false)) > ('mood' in (request.change ?? {}) && 'mood' in (request.changeIfRefused ?? {}) ? 12 : 90);
const isBetterYes = (request) => valueOf(request, true) > valueOf(request, false);

test('every law holds for more than two hundred guests', () => {
  const { run, stool, people, guests } = open();
  assert.ok(guests.length > 200);
  const says = (who, request) => people[who].says(request, stool);
  let clear = 0;
  guests.forEach((request) => {
    const { id } = request;
    const asksForGold = wants(run, request, 'gold');
    assert.equal(says('ghost', request), !asksForGold, id);
    assert.equal(says('mirror', request), ['court', 'noble', 'church'].includes(request.rank), id);
    if (!request.look.hat && !request.look.members) assert.equal(says('jester', request), false, id);
    if (['straw', 'helmet', 'baker', 'cap', 'scarf'].includes(request.look.hat)) assert.equal(says('jester', request), true, id);
    if (request.isLie || request.court?.promise) assert.equal(says('goose', request), null, id);
    else if (wants(run, request, 'bread')) assert.equal(says('goose', request), true, id);
    [true, false].forEach((last) => { stool.lastYes = last; assert.equal(says('poet', request), last, id); });
    if (!isClear(request)) return;
    clear += 1;
    const better = isBetterYes(request);
    assert.equal(says('aunt', request), asksForGold ? better : !better, id);
    assert.equal(says('heir', request), !better, id);
    stool.eaten = 0;
    assert.equal(says('general', request), better, id);
    stool.eaten = 9;
    assert.equal(says('general', request), !better, id);
  });
  assert.ok(clear > 60, `${clear}`);
});

test('the plate of the general gets empty in the course of the day, and is full again in the morning', () => {
  const { stool, sit, listen } = open();
  sit('general');
  assert.ok(stool.isPlateFull);
  listen(true);
  assert.ok(!stool.isPlateFull);
  stool.morning(11);
  assert.ok(stool.isPlateFull);
});

test('he speaks to about two of three guests, always with a few words, and never names an amount', () => {
  EIGHT.forEach((who) => {
    const { stool, guests, sit, words } = open();
    sit(who);
    let spoken = 0;
    guests.slice(0, 200).forEach((request) => {
      if (stool.adviceFor(request)?.words) spoken += 1;
      stool.answered({ ...request }, true);
    });
    assert.ok(spoken > 80 && spoken < 185, `${who}: ${spoken}`);
    const { yes, no, known } = words[who];
    [...yes, ...no, ...Object.values(known).flat()].forEach((line) => {
      assert.ok(line.split(' ').length <= 6 && line.length <= 36, line);
      assert.doesNotMatch(line, /\d|\b(gold|coins?|loaves|logs?|planks?|will bring|will come)\b/i, line);
    });
    assert.ok(yes.length >= 5 && no.length >= 5, who);
  });
});

test('the people with lines of their own are people of the game', () => {
  const { words } = open();
  const files = ['src', 'src/court', 'src/cast', 'src/guests', 'src/quests'].flatMap((folder) => readdirSync(gameFile(folder)).filter((name) => name.endsWith('.js') && name !== 'stool.js').map((name) => readFileSync(gameFile(`${folder}/${name}`), 'utf8')));
  const names = new Set(files.flatMap((text) => [...text.matchAll(/\b(?:name|full): (?:'([^']+)'|"([^"]+)")/gi)].map(([, name, other]) => name ?? other)));
  const known = EIGHT.flatMap((who) => Object.keys(words[who].known));
  assert.ok(known.length >= 30, `${known.length}`);
  known.forEach((name) => assert.ok(names.has(name), name));
});

test('every end can be reached: for a king who listens and for one who does not', () => {
  EIGHT.forEach((who) => [true, false].forEach((follows) => {
    const { game, stool, people, visit, sit, listen, plain } = open();
    sit(who);
    listen(follows);
    assert.equal(stool.nextVisit, 'wish');
    visit(`${who}-wish`, true);
    const end = follows ? 'heard' : 'unheard';
    assert.equal(stool.nextVisit, end, who);
    visit(`${who}-${end}`, true);
    if (people[who].stays) {
      assert.equal(stool.sitter, who, `${who} stays`);
      assert.equal(stool.nextVisit, 'more');
      visit(`${who}-more`, false);
    }
    assert.equal(stool.sitter, '', who);
    assert.equal(plain(stool.left[who]).end, end);
    assert.equal(stool.thing, who);
    const { back } = people[who];
    if (!back) return;
    game.day = 30;
    assert.equal(stool.next([], 30).id, `special:stool:${who}-${back[end]}`);
    visit(`${who}-${back[end]}`, false);
    assert.ok(stool.left[who].isBack);
  }));
});

test('one at a time, nobody before the sixth day, and whoever has heard no twice does not ask again', () => {
  const { game, stool } = open();
  game.day = 5;
  assert.equal(stool.next([], 5), null);
  const askers = [];
  for (let day = 6; day < 160; day += 1) {
    game.day = day;
    const request = stool.next([], day);
    if (!request) continue;
    askers.push(request.name);
    stool.answered(request, false);
  }
  assert.equal(askers.length, 16);
  assert.equal(new Set(askers.slice(0, 8)).size, 8);
  game.day = 170;
  stool.asked = {};
  stool.freeFrom = 0;
  const request = stool.next([], 170);
  assert.equal(stool.next([], 171), null, 'somebody stands in the queue already');
  stool.answered(request, true);
  assert.equal(stool.next([], 171), null);
  assert.match(stool.next([], 173).id, /-wish$/);
});

test('the wish is about a guest who was here, and it fits into the bubble', () => {
  const { stool, words, visit, sit, listen, run, guests } = open();
  const longest = 'A'.repeat(26);
  EIGHT.filter((who) => words[who].wish).forEach((who) => assert.ok(words[who].wish.words.replace('{guest}', longest).length <= 120, who));
  sit('aunt');
  listen(true);
  const { words: question } = run('specials').requestOf({ id: 'special:stool:aunt-wish' });
  assert.ok(guests.some(({ name }) => question.startsWith(name)), question);
  visit('aunt-wish', false);
});

test('something good and something bad happens in turn while somebody sits there', () => {
  const { stool, words, kingdom, sit } = open();
  const given = [];
  kingdom.give = (change) => { given.push(change); return []; };
  EIGHT.forEach((who) => assert.deepEqual(words[who].evenings.map(([change]) => Math.sign(Object.values(change)[0])), words[who].evenings.map((_, i) => (i % 2 ? -1 : 1)), who));
  sit('goose');
  stool.evening(10);
  assert.equal(given.length, 0, 'not on the first evening');
  [11, 12].forEach((day) => stool.evening(day));
  assert.equal(given.length, 2);
});

test('saved and opened again he still sits there, and an old kingdom has an empty stool', () => {
  const { stool, sit, listen, kingdom, plain } = open();
  sit('ghost');
  listen(true);
  const saved = plain(kingdom.pack());
  const other = open(2);
  other.kingdom.unpack(saved);
  assert.equal(other.stool.sitter, 'ghost');
  assert.deepEqual(plain(other.stool.pack()), plain(stool.pack()));
  const old = open(3);
  delete saved.stool;
  old.kingdom.unpack(saved);
  assert.equal(old.stool.sitter, '');
  assert.equal(old.stool.next([], 10).id.endsWith('-ask'), true);
});

test('nobody sits there on the day that is the same for everybody', () => {
  const { stool, run, sit } = open();
  sit('poet');
  run('dailyKingdom = {}');
  assert.equal(stool.isHere, false);
  assert.equal(stool.next([], 20), null);
  assert.equal(stool.standing.length, 0);
  run('dailyKingdom = null');
});
