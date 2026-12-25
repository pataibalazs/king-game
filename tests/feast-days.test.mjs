// The real feast days of src/life/feast-days.js: which date has which feast, who comes, what he says, and what is saved.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test } from 'node:test';

const { openKingdom } = createRequire(import.meta.url)('../tools/balance/court.js');
const NUMBER = '(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|twenty|thirty|forty|fifty|hundred|thousand|dozen|half|\\d+)';
const GOODS = '(?:gold|coins?|money|loaf|loaves|breads?|logs?|wood|planks?|people|famil(?:y|ies))';
const AMOUNT = new RegExp(`(?<![-\\w])${NUMBER}(?: (?!of |or |and |for |to |in |at |on |my |your )[a-z-]+){0,2} ${GOODS}\\b`, 'i');
const LONGEST = 14; // words in one sentence
const LONGEST_DAY = 60; // answers
const LIMITS = { question: 120, bubble: 100, answer: 84, ribbon: 86, news: 110 };
const plain = (value) => JSON.parse(JSON.stringify(value ?? null));

// A kingdom that is opened on this date.
function openedOn(date, seed = 3) {
  const world = openKingdom(seed);
  world.feast = world.kingdom.part('feast-days');
  world.setDate = (next) => world.run(`CALENDAR.today = () => '${next}'`);
  world.setDate(date);
  world.feast.start();
  world.kingdom.part('journey').nextDay = 1000; // the king stays at home, or somebody would come a day later
  return world;
}
// Plays the rest of the day. "say" gets the request. Returns who came for the feast.
function playDay(world, say = () => true) {
  const came = [];
  const wanted = world.game.decisionsWanted;
  for (let turn = 0; !world.isDayOver; turn += 1) {
    assert.ok(turn < LONGEST_DAY, 'this day never ends');
    const { request } = world.ask();
    assert.ok(request.words && (!String(request.id).startsWith('special:feast:') || (request.thanks && request.sorry && request.court)), `${request.id} has no words`);
    if (String(request.id).startsWith('special:feast:') && !request.isStep) came.push(request.id.split(':')[2]);
    const isYes = say(request) === true;
    world.answer(isYes && world.ask().canPay);
    if (request.id === `special:feast:${came.at(-1)}`) assert.equal(world.game.decisionsWanted, wanted, 'the day keeps its length');
  }
  world.sleep();
  return came;
}

test('each date has its own feast, and the days around it have none', () => {
  const world = openKingdom(1);
  const on = (date) => plain(world.run(`feastsOn('${date}')`)).map(({ id }) => id);
  const dates = {
    '2026-12-19': [], '2026-12-20': ['christmas'], '2026-12-30': ['christmas'], '2026-12-31': ['newyear', 'christmas'], '2027-01-01': ['newyear', 'christmas'], '2027-01-02': ['christmas'], '2027-01-06': ['christmas'], '2027-01-07': [],
    '2027-02-13': [], '2027-02-14': ['valentine'], '2027-02-15': [], '2027-03-31': [], '2027-04-01': ['april'], '2027-04-02': [],
    '2027-03-26': [], '2027-03-27': ['easter'], '2027-03-28': ['easter'], '2027-03-29': ['easter'], '2027-03-30': [],
    '2027-06-20': [], '2027-06-21': ['summer'], '2027-06-22': [], '2027-10-30': [], '2027-10-31': ['pumpkins'], '2027-11-01': [], '': [], 'nonsense': [],
  };
  Object.entries(dates).forEach(([date, feasts]) => assert.deepEqual(on(date), feasts, date));
  const easters = { 2024: '2024-03-31', 2025: '2025-04-20', 2026: '2026-04-05', 2027: '2027-03-28', 2030: '2030-04-21', 2038: '2038-04-25' };
  Object.entries(easters).forEach(([year, date]) => assert.equal(world.run(`easterOf(${year})`), date));
  assert.equal(world.run("feastsOn('2027-01-03')[0].key"), world.run("feastsOn('2026-12-24')[0].key"), 'one Christmas is one feast, also over New Year');
});

const world = openKingdom(5);
const everyRequest = Object.keys(world.kingdom.part('feast-days').people).map((name) => world.run(`specials.requestOf({ id: 'special:feast:${name}' })`));

test('every bubble is short, plain and without an amount before the answer', () => {
  assert.ok(everyRequest.length >= 20);
  everyRequest.forEach((request) => {
    const { id, dialogue, words, thanks, sorry, news = {}, court } = request;
    const said = dialogue ? dialogue.map((line) => line.words) : [words];
    assert.equal(said.at(-1), words, id);
    assert.ok(said.length <= 4, `${id} says too much`);
    said.forEach((line) => assert.doesNotMatch(line, AMOUNT, id));
    [...said, thanks, sorry].flatMap((line) => line.split(/[.!?:]+/)).forEach((sentence) => assert.ok(sentence.trim().split(/\s+/).length <= LONGEST, `${id}: ${sentence}`));
    assert.ok(words.length <= LIMITS.question, `${id} (${words.length}): ${words}`);
    said.slice(0, -1).forEach((line) => assert.ok(line.length <= LIMITS.bubble, `${id} (${line.length}): ${line}`));
    [thanks, sorry].forEach((line) => assert.ok(line.length <= LIMITS.answer, `${id} (${line.length}): ${line}`));
    Object.values(news).filter(Boolean).forEach((line) => assert.ok(line.length <= LIMITS.ribbon, `${id} (${line.length}): ${line}`));
    ['yes', 'no'].flatMap((answer) => court.later[answer]).forEach(({ news: line }) => assert.ok(line.length <= LIMITS.news, `${id} (${line.length}): ${line}`));
    [...said, thanks, sorry].forEach((line) => assert.match(line, /^[\x20-\x5f\x61-\x7e]+$/, id));
    Object.values(request.answers ?? {}).forEach((button) => assert.doesNotMatch(button, /\d|gold|wood|bread/i, id));
  });
});

test('every yes and every no moves something, or somebody goes on', () => {
  everyRequest.forEach((request) => {
    [[true, 'yes', request.change], [false, 'no', request.changeIfRefused]].forEach(([accepted, answer, change]) => {
      const isMoving = Object.values(change ?? {}).some((amount) => amount !== 0) || request.court.later[answer].length > 0;
      assert.ok(isMoving || request.follow?.(accepted), `${request.id}: nothing comes of a ${answer}`);
    });
  });
});

test('at Christmas somebody comes every day, one at a time, and each of them only once', () => {
  const kingdom = openedOn('2026-12-22');
  const came = Array.from({ length: 13 }, () => playDay(kingdom));
  assert.deepEqual(came[0], [], 'on the first day nobody comes');
  came.forEach((names) => assert.ok(names.length <= 1));
  assert.deepEqual(came.flat(), ['sack', 'socks', 'buyer', 'stable', 'whistle', 'goose', 'dish', 'puppy', 'stars', 'singer']);
  kingdom.setDate('2027-12-22');
  assert.deepEqual(Array.from({ length: 3 }, () => playDay(kingdom)).flat().slice(0, 1), ['sack'], 'and again in the next year');
});

test('the other guests of the day keep their places', () => {
  const [feast, usual] = [openedOn('2026-12-22', 9), openedOn('2026-07-07', 9)];
  [feast, usual].forEach((one) => playDay(one));
  assert.equal(feast.game.decisionsWanted, usual.game.decisionsWanted + 1);
  assert.deepEqual(plain(feast.kingdom.audience.planOf(2)).filter((kind) => kind !== 'feast'), plain(usual.kingdom.audience.planOf(2)));
});

test('the tree has an ornament for every yes and has lost a candle for every no', () => {
  const kingdom = openedOn('2026-12-22');
  for (let turn = 1; !kingdom.isDayOver; turn += 1) {
    assert.ok(turn < LONGEST_DAY, 'this day never ends');
    kingdom.answer(turn % 3 === 0 && kingdom.ask().canPay);
    const { ornaments, out } = kingdom.feast.tree;
    const free = kingdom.game.today.filter(({ isForced }) => !isForced);
    assert.equal(ornaments, free.filter(({ accepted }) => accepted).length);
    assert.equal(ornaments + out, free.length);
  }
  kingdom.sleep();
  assert.deepEqual([kingdom.feast.tree.ornaments, kingdom.feast.tree.out], [0, 0], 'the next morning all candles burn again');
});

test('whoever sells the tree has none, and then a small one', () => {
  const kingdom = openedOn('2026-12-22');
  Array.from({ length: 3 }, () => playDay(kingdom));
  const trees = [];
  playDay(kingdom, () => { trees.push(kingdom.feast.tree); return true; });
  assert.ok(trees[0], 'it stands there in the morning');
  assert.equal(trees.at(-1), null);
  assert.equal(kingdom.feast.tree.isSmall, true);
});

test('a king who has said no all day finds coal under the tree', () => {
  const kingdom = openedOn('2026-12-22');
  playDay(kingdom);
  const came = Array.from({ length: 8 }, () => playDay(kingdom, () => false)).flat();
  assert.ok(came.indexOf('coal') >= 0 && came.indexOf('coal') <= 2, came.join());
  assert.equal(came.filter((name) => name === 'coal').length, 1, 'only once in a year');
});

test('when the feast is over nobody comes any more, and the hall is clean', () => {
  const kingdom = openedOn('2027-01-05');
  playDay(kingdom);
  playDay(kingdom);
  kingdom.feast.things.goose = 2;
  kingdom.setDate('2027-01-07');
  [1, 2].forEach(() => playDay(kingdom)); // whoever stands in the queue may finish
  const later = Array.from({ length: 3 }, () => playDay(kingdom)).flat();
  assert.deepEqual(later, []);
  assert.deepEqual([kingdom.feast.tree, kingdom.feast.present, plain(kingdom.feast.things), kingdom.feast.viewSeason], [null, null, {}, null]);
});

test('a kingdom that is saved in the middle of the feast goes on there', () => {
  const kingdom = openedOn('2026-12-23');
  Array.from({ length: 6 }, () => playDay(kingdom));
  const saved = plain(kingdom.kingdom.pack());
  const other = openedOn('2026-12-23');
  other.kingdom.unpack(saved);
  assert.deepEqual(plain(other.feast.pack()), saved['feast-days']);
  assert.equal(other.feast.nextGuest, kingdom.feast.nextGuest);
  const empty = openedOn('2026-12-23');
  empty.kingdom.unpack({}); // a save from before the feasts
  assert.deepEqual(plain(empty.feast.done), {});
  empty.kingdom.unpack({ 'feast-days': { ...saved['feast-days'], visits: [{ name: 'nobody', day: 2, at: 1 }] } });
  assert.deepEqual(plain(empty.feast.visits), []);
});

test('on the 24th and on the 25th the evening belongs to the lights, one for every yes', () => {
  const kingdom = openedOn('2026-12-24');
  playDay(kingdom);
  const nights = kingdom.kingdom.part('night-events');
  assert.equal(kingdom.feast.lit, '2026-12-24');
  assert.equal(nights.last['feast-lights'], 1);
  playDay(kingdom);
  assert.equal(nights.last['feast-lights'], 1, 'only once on a date');
  kingdom.setDate('2026-12-25');
  playDay(kingdom);
  assert.equal(nights.last['feast-lights'], 3);
  assert.equal(kingdom.feast.lights, kingdom.court.yeses);
  const { words, luck } = nights.events.get('feast-lights');
  assert.ok(luck.length === 0 && !/\d/.test(words), 'nobody reads out how often the king has said yes');
  assert.ok(nights.pictures['feast-lights'].draw);
});

test('no evening without a feast is an evening of the lights', () => {
  const kingdom = openedOn('2026-07-07');
  Array.from({ length: 25 }, () => playDay(kingdom));
  assert.equal('feast-lights' in kingdom.kingdom.part('night-events').last, false);
});

// ---- New Year
const promised = (which) => {
  const kingdom = openedOn('2026-12-31');
  kingdom.heard = []; // the news of every morning
  const { sleep } = kingdom;
  kingdom.sleep = () => { const night = sleep(); kingdom.heard.push(...night.lateNews.map((news) => news.text ?? news)); return night; };
  playDay(kingdom);
  const asked = [];
  playDay(kingdom, ({ id }) => {
    if (id.startsWith('special:feast:promise')) asked.push(id);
    return id === `special:feast:${which}`;
  });
  return { kingdom, asked };
};

test('the advisor offers three promises, and the king takes one or none', () => {
  assert.deepEqual(promised('promise').asked.length, 1);
  const { kingdom, asked } = promised('promise+3');
  assert.equal(new Set(asked).size, 3);
  assert.equal(kingdom.feast.promise.name, 'promise+3');
  assert.equal(promised('none').kingdom.feast.promise, undefined);
});

const laterOf = (kingdom) => plain(kingdom.court.later).filter(({ id }) => id === 'special:feast:promise' ).map(({ news }) => news);

test('a promise is kept after five days, and the town talks about it', () => {
  const { kingdom } = promised('promise+3');
  for (let day = 0; day < 5; day += 1) {
    assert.equal(kingdom.feast.promise.kept, day);
    let first;
    playDay(kingdom, (request) => { first ??= request.name; return request.name !== first; }); // also when the first one asks twice
  }
  assert.equal(kingdom.feast.promise, undefined);
  Array.from({ length: 4 }, () => playDay(kingdom)); // there is only room for some news every morning
  assert.ok(kingdom.heard.some((line) => /You did it five times/.test(line)));
});

test('a broken promise ends at once, and the news says how', () => {
  const { kingdom } = promised('promise');
  const child = { id: 'special:nobody', name: 'A child', look: { build: 'child' }, voice: 'child', court: null, change: {}, changeIfRefused: {} };
  kingdom.feast.watchPromise({ answer: { request: child, accepted: false, isPoor: true } });
  assert.ok(kingdom.feast.promise, 'nobody has to give what he does not have');
  kingdom.feast.watchPromise({ answer: { request: child, accepted: false, isPoor: false } });
  assert.equal(kingdom.feast.promise, undefined);
  assert.match(laterOf(kingdom).at(-1), /crossed out your name/);
  const { kingdom: poor } = promised('promise+2');
  poor.kingdom.stockBar.set({ ...poor.amounts(), gold: -5 });
  poor.feast.evening(poor.day);
  assert.match(laterOf(poor).at(-1), /no debts/);
});

test('the news of the promises are short and plain, too', () => {
  Object.values(world.kingdom.part('feast-days').promises).flatMap(({ kept, broken }) => [kept.news, broken.news]).forEach((line) => {
    assert.ok(line.length <= LIMITS.news, `(${line.length}) ${line}`);
    line.split('.').forEach((sentence) => assert.ok(sentence.trim().split(/\s+/).length <= LONGEST, sentence));
  });
});

test('without a date there is no feast', () => {
  const kingdom = openKingdom(2);
  const feast = kingdom.kingdom.part('feast-days');
  assert.deepEqual([feast.tree, plain(feast.feasts), feast.viewSeason], [null, [], null]);
});
