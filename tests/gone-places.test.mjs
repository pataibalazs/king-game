// The market, the stable and the studio are no longer on the map. Old kingdoms that know them play on, and nothing in the
// game points to a place that is not there.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

const { openKingdom } = createRequire(import.meta.url)('../tools/balance/court.js');

const GONE = ['market', 'stable', 'studio'];
const GONE_FACTS = GONE.map((place) => `${place}-open`);
const GONE_ERRANDS = ['halves', 'trader', 'hungry', 'cuddle'];
const INVENTIONS = 54;

// What main.js writes and reads. The ships and the evening are not looked at here.
function pack({ kingdom, game, run, requests }) {
  const stock = kingdom.stockBar.amounts();
  const saved = {
    version: run('SAVE_VERSION'), savedAt: 1, day: game.day, decisions: game.decisions, today: [], stock, morning: stock, known: [], shown: [],
    ...run('packAudience')(game.audience, requests), parts: kingdom.pack(), outcome: game.outcome.pack(),
    fleet: { ships: [], levels: { sails: 0, hold: 0, chest: 0 }, hasMaster: false, gold: 0, worms: 0, wormDay: 0 }, paid: { kitchen: 0, forest: 0, inn: 0 },
  };
  return JSON.parse(JSON.stringify(saved));
}

function load(saved, seed) {
  const opened = openKingdom(seed);
  const { kingdom, game, run } = opened;
  run('localStorage').getItem = () => JSON.stringify(saved);
  const read = run('kingdomSave').read();
  assert.ok(read, 'the save is accepted');
  const audience = run('new Audience()');
  run('courtScales').weighBook(audience.storybook);
  kingdom.stockBar.set(read.stock);
  kingdom.unpack(read.parts);
  run('unpackAudience')(audience, read);
  audience.errands.numbers = kingdom.errands.numbers;
  Object.assign(game, { audience, storybook: audience.storybook, day: read.day, decisions: read.decisions });
  Object.assign(kingdom, { audience, errands: audience.errands });
  game.outcome.unpack(read.outcome);
  return { ...opened, audience, read };
}

// The hall as in the game: six people wait, and each answer brings the next one.
function playDays({ kingdom, game, audience }, days) {
  const queue = [];
  const fill = () => { while (queue.length < 6) queue.push(audience.next(queue.map(({ name }) => name))); };
  const met = [];
  fill();
  for (const lastDay = game.day + days; game.day < lastDay; game.day += 1) {
    kingdom.tell('morning', game.day);
    for (game.decisions = 0; game.decisions < audience.countOf(game.day);) {
      const caller = queue.shift();
      const request = caller.atThrone?.() ?? caller; // on a journey it is decided late who stands there
      assert.ok(request.words, `${request.id} has something to say`);
      met.push(request.id);
      game.decisions += 1;
      const accepted = met.length % 4 > 0;
      audience.record(request, game.day, accepted, game.decisions);
      kingdom.tell('answered', request, accepted, []);
      fill();
    }
    kingdom.tell('evening', game.day);
  }
  return met;
}

test('a kingdom that knows the places that are gone is loaded, forgets them and plays on', () => {
  const old = openKingdom(1);
  for (let i = 0; i < 40; i += 1) {
    if (old.isDayOver) old.sleep();
    old.answer(true);
  }
  const saved = pack({ ...old, requests: old.game.openRequests });
  const { stories, errands, guests, parts, outcome, known, shown, queue } = saved;
  stories.facts.push(...GONE_FACTS);
  known.push(...GONE_FACTS);
  shown.push(...GONE);
  stories.waiting.push('errand-trader');
  stories.later.push({ id: 'errand-cuddle-thanks', at: 3 });
  stories.toldAt['errand-hungry'] = 2;
  errands.open.push({ id: 'halves', count: 1, start: 0, isKept: false }, { id: 'hungry', count: 3, start: 0, isKept: true });
  errands.kept.push('trader', 'cuddle');
  errands.askAgainAt.trader = 5;
  errands.visits.places.push(...GONE, 'inn');
  guests.coming.push('gertrude-cluckmoo', 'justus-evenpan', 'nobody-at-all');
  queue.unshift(...GONE.map((place) => ({ id: `special:builder:${place}` })), { id: 'errand-hungry' }, { id: 'penelope-halfprice' }, { id: 'sir-roderick-underhorse' });
  outcome.present = { id: 'cuddle', parcels: ['bread', 'wood', 'market'].map((id) => ({ id, change: { gold: 1 }, much: 0 })) };
  parts.market = { day: 3, bag: { wood: 2 }, prices: [1, 2] };
  parts.stable = { fed: { cow: 2 }, shows: 1 };
  parts.studio = { pictures: ['0123'], hanging: 0 };
  parts.workshop.extras = ['egg', 'paint', 'fish'];
  parts.builders.refusedOn = { market: 2, stable: 3, garden: 1 };
  parts['royal-tasks'] = {
    ...parts['royal-tasks'], recent: ['no', 'sell'], visits: { market: 2, inn: 3 },
    task: { kind: 'sell', goal: 1, count: 0, size: 0, reward: { gold: 50 }, since: 1, start: 0, last: false, isReached: false, isPaid: false },
  };

  const opened = load(saved, 2);
  const { kingdom, game, audience, read, run } = opened;
  GONE_FACTS.forEach((fact) => assert.ok(!kingdom.has(fact), fact));
  assert.deepEqual([...read.known, ...read.shown], []);
  const promises = [...audience.errands.open.map(({ id }) => id), ...audience.errands.kept];
  assert.deepEqual(promises.filter((id) => GONE_ERRANDS.includes(id)), []);
  assert.deepEqual([...audience.errands.visits.places], ['inn']);
  assert.equal(game.outcome.present, null);
  assert.equal(kingdom.part('royal-tasks').task, null);
  assert.deepEqual([...kingdom.part('workshop').extras], ['fish']);
  const waiting = Array.from(audience.returning, ({ id }) => id);
  assert.deepEqual(waiting.slice(0, 2), ['penelope-halfprice', 'sir-roderick-underhorse'], 'who only came to a gone place comes to the hall');
  assert.deepEqual(waiting.filter((id) => GONE.includes(id.replace('special:builder:', ''))), []);

  const met = playDays(opened, 25);
  GONE.forEach((place) => assert.ok(!met.includes(`special:builder:${place}`), place));
  GONE_ERRANDS.forEach((id) => assert.ok(!met.some((one) => one === `errand-${id}` || one === `errand-${id}-thanks`), id));
  const again = pack({ kingdom, game, run, requests: [] });
  assert.ok(run('isKingdom')(again));
  GONE_FACTS.forEach((fact) => assert.ok(!JSON.stringify(again).includes(fact), fact));
  GONE.forEach((place) => assert.ok(!(place in again.parts), place));
});

test('every place that somebody wants to build is on the map, and every rank opens at least one', () => {
  const { run } = openKingdom(3);
  const places = run('PLACES');
  const builders = run('ROOM_BUILDERS').map(({ place }) => place);
  const fromRank = run('PLACES_FROM_RANK');
  const words = run('NEW_WITH_RANK');
  const rooms = { castle: run('CASTLE_ROOMS'), kingdom: run('MAP_BUILDINGS') };
  [...builders, ...Object.keys(fromRank)].forEach((place) => assert.ok(place in places, place));
  Object.keys(fromRank).forEach((place) => assert.ok(builders.includes(place), place));
  Object.entries(places).filter(([, { page }]) => page).forEach(([name, { page }]) => {
    assert.ok(name in rooms[page], `${name} is drawn on the map`);
    assert.ok(name === 'hall' || name in run('ROOMS') || run('PLAYED_PLACES').includes(name) || name === 'harbour', `${name} can be visited`);
  });
  Object.keys({ ...rooms.castle, ...rooms.kingdom, ...run('MAP_ROADS') }).forEach((name) => assert.ok(name in places, `${name} is only a drawing`));
  Object.values(run('ERRANDS')).forEach(({ place, task }) => assert.ok(place in places, task));
  [1, 2, 3].forEach((rank) => {
    const opened = Object.keys(fromRank).filter((place) => fromRank[place] === rank);
    assert.ok(opened.length > 0, `rank ${rank}`);
    opened.forEach((place) => assert.ok(words[rank].toLowerCase().includes(places[place].title.toLowerCase()), `the news of rank ${rank} name the ${place}`));
  });
});

test('every invention can still be made', () => {
  const { kingdom, run } = openKingdom(4);
  const workshop = kingdom.part('workshop');
  kingdom.learn('workshop-open');
  run('stockBar').set({ gold: 500, bread: 500, wood: 500 });
  ['fish', 'harvest', 'dig'].forEach((deed) => workshop.did(deed));
  workshop.answered({ id: 'somebody', thanksFor: 'soup' }, true);
  assert.deepEqual([...workshop.extras].sort(), ['bell', 'bone', 'fish', 'pumpkin']);
  let isNew = true;
  while (isNew) {
    isNew = false;
    const things = [...workshop.things];
    for (const a of things) {
      for (const b of things) {
        if (workshop.resultOf(a, b) !== 'new') continue;
        workshop.used = 0;
        assert.ok(workshop.pull(a, b), `${a} and ${b}`);
        isNew = Boolean(workshop.take(null, () => {}).id) || isNew;
      }
    }
  }
  assert.equal(Object.keys(workshop.made).length, INVENTIONS);
});
