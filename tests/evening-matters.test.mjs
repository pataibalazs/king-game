// The matters of the evening, see src/court/matters.js: every question is complete, everybody has his turn, an answer changes
// the round, and what the king has said is not forgotten when he closes the page.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

const { openKingdom } = createRequire(import.meta.url)('../tools/balance/court.js');
const PLACES = ['kitchen', 'forest', 'inn'];
const LONGEST = 110; // signs of a bubble, and of a line in the morning
const LONGEST_NEWS = 120;
const LONGEST_LABEL = 14;
const LEAST_OF_A_PLACE = 9;
const RULES = {
  kitchen: ['fast', 'seconds', 'burnt', 'golden', 'black', 'butter'],
  forest: ['swings', 'green', 'quick', 'hard', 'first', 'drift', 'goal'],
  inn: ['pairs', 'peek', 'turns', 'fingers'],
};
const PAYS = ['pays', 'wins'];

// A kingdom in the evening, and its king is out.
function open(seed = 1) {
  const world = openKingdom(seed);
  const { kingdom, game, run } = world;
  game.state = 'summary';
  run('evenings').outOn = game.day;
  run('GamePlace.prototype.paced = (delta) => delta'); // there is no window that could be open
  run('GamePlace.prototype.did = () => {}'); // places.js counts what has been done
  run('globalThis.SECONDS_BEFORE_ANSWER = 0.6'); // of hall-input.js, which wants a real page
  const matters = kingdom.part('place-matters');
  const enter = (name) => {
    kingdom.places.rooms[name] ??= run(`(tools) => new { kitchen: KitchenPlace, forest: ForestPlace, inn: InnPlace }['${name}'](tools)`)({ game, stockBar: kingdom.stockBar, goods: kingdom.goods, painter: run('document') });
    kingdom.places.rooms[name].enter();
    return kingdom.places.rooms[name];
  };
  const ask = (id) => {
    matters.tonight = { day: game.day, id };
    return enter(matters.all.get(id).place);
  };
  const reply = ({ matter }, accepted) => {
    while (matter.state === 'told') {
      matter.update(1);
      matter.goOn();
    }
    matter.update(1);
    matter.answer(accepted);
    matter.update(1);
  };
  // A round with a rule of its own, without any question. It is always the first one of its evening.
  const play = (name, round) => {
    const room = enter(name);
    room.paidOn = 0;
    game.audience.household.rounds = { day: 0 };
    room.matter?.close();
    room.isPlaying = false;
    room.setRound(round);
    room.start();
    return room;
  };
  return { ...world, day: undefined, matters, enter, ask, reply, play, all: [...matters.all.values()] };
}

const { all, rows, run } = open();
const people = run('NEW_PEOPLE');

test('every matter is complete, and nobody talks for too long', () => {
  all.forEach(({ id, place, who, answers, pages, yes, no }) => {
    assert.ok(PLACES.includes(place) && people[who], id);
    assert.ok(pages.length >= 1 && pages.length <= 2, `${id} has ${pages.length} bubbles`);
    [...pages, yes.words, no.words].forEach((words) => assert.ok(words.length > 0 && words.length <= LONGEST, `${id}, ${words.length}: ${words}`));
    [answers.yes, answers.no].forEach((label) => assert.ok(label.length > 0 && label.length <= LONGEST_LABEL, `${id}: ${label}`));
    const { later } = rows.get(id);
    const news = [...later.yes, ...later.no];
    assert.ok(news.length > 0, `nothing comes of ${id}`);
    news.forEach(({ news: line }) => assert.ok(line.length > 0 && line.length <= LONGEST_NEWS, `${id}, ${line.length}: ${line}`));
    assert.doesNotMatch(JSON.stringify([pages, yes, no, answers, news]), /—|–/, id);
  });
  assert.equal(new Set(all.flatMap(({ pages, yes, no }) => [...pages, yes.words, no.words])).size, all.length * 2 + all.flatMap(({ pages }) => pages).length, 'no words are said twice');
});

test('an answer always changes the round, and only with the rules of its place', () => {
  all.forEach(({ id, place, yes, no }) => {
    const names = [yes, no].flatMap(({ round }) => Object.keys(round));
    assert.ok(Object.keys(yes.round).length > 0, `${id} changes nothing`);
    names.forEach((name) => assert.ok([...RULES[place], ...PAYS].includes(name), `${id}: ${name}`));
  });
  PLACES.forEach((place) => RULES[place].forEach((name) => assert.ok(all.some((matter) => name in { ...matter.yes.round, ...matter.no.round }), `nobody asks for "${name}"`)));
  assert.throws(() => run('readRound')('fast'));
  assert.throws(() => run('readRound')('wins 20'));
  assert.throws(() => run('readRound')('higher 3'));
});

// Four kings, and what each of them looks at. For every question somebody says yes and somebody says no.
const USUAL = { kitchen: { good: 'bread', amount: 7 }, forest: { good: 'wood', amount: 7 }, inn: { good: 'people', amount: 2 } };
const KINGS = {
  hurried: { sees: 'today', prizes: { gold: 1, bread: 4, wood: 4, people: 7, mood: 3 } },
  careful: { sees: 'worst', prizes: { gold: 1, bread: 4, wood: 4, people: 7, mood: 5 } },
  hopeful: { sees: 'best', prizes: { gold: 1, bread: 4, wood: 4, people: 7, mood: 5 } },
  loved: { sees: 'middle', prizes: { gold: 0.3, bread: 1, wood: 1, people: 7, mood: 9 } },
};

function worthOf({ place, ...matter }, side, { sees, prizes }) {
  const { round } = matter[side];
  const value = (change = {}) => Object.entries(change).reduce((sum, [key, amount]) => sum + amount * (prizes[key] ?? 0), 0);
  const { pays: { times = 1, good = USUAL[place].good } = {}, wins } = round;
  const work = ((round.swings ?? 12) / 12) * ((round.seconds ?? 30) / 30) * (round.fast ?? 1) * (1 + ((round.first ?? 1) - 1) / 2); // the first tree is half of the round
  const luck = { today: 1, worst: 0, best: 1, middle: 0.5 }[sees];
  const paid = wins ? luck * value({ [wins.good]: wins.amount }) : value({ [good]: USUAL[place].amount * times * work });
  const { [side]: now, later } = rows.get(matter.id);
  const news = later[side].map(({ change, chance }) => ({ worth: value(change), chance: chance / 100 }));
  const isSure = news.reduce((sum, { chance }) => sum + chance, 0) >= 1;
  const outcomes = [...news.map(({ worth }) => worth), ...(isSure ? [] : [0])];
  const comes = { today: 0, worst: Math.min(...outcomes), best: Math.max(...outcomes), middle: news.reduce((sum, { worth, chance }) => sum + worth * chance, 0) }[sees];
  return value(now) + paid + comes;
}

test('no answer is the right one for everybody', () => {
  all.forEach((matter) => {
    const says = Object.values(KINGS).map((king) => worthOf(matter, 'yes', king) > worthOf(matter, 'no', king));
    assert.ok(says.includes(true) && says.includes(false), `${matter.id}: ${says}`);
  });
});

test('there are enough matters in a hamlet, and all of them come before one comes again', () => {
  const { matters, court, kingdom } = open(2);
  const drawn = (place, count) => Array.from({ length: count }, () => {
    const { id } = matters.draw(place);
    matters.seen = [...matters.seen.filter((other) => other !== id), id];
    return id;
  });
  PLACES.forEach((place) => {
    const ids = drawn(place, LEAST_OF_A_PLACE);
    assert.equal(new Set(ids).size, LEAST_OF_A_PLACE, place);
    ids.map((id) => matters.all.get(id)).forEach(({ rank, fact }) => assert.ok(!rank && !fact));
  });
  matters.seen = [];
  court.rank = 4;
  all.forEach(({ fact }) => fact && kingdom.storybook.facts.add(fact));
  PLACES.forEach((place) => {
    const { length } = all.filter((matter) => matter.place === place);
    const ids = drawn(place, length + 1);
    assert.deepEqual(new Set(ids.slice(0, length)).size, length);
    assert.notEqual(ids[length], ids[length - 1], 'never the same one twice in a row');
  });
});

test('whoever stands in the hall does not stand in the kitchen as well', () => {
  const { matters, game } = open(3);
  const matter = matters.all.get('place:kitchen-wedding');
  assert.ok(matters.isPossible(matter));
  game.queue.everyone = () => [{ request: { name: people[matter.who].name } }];
  assert.equal(matters.isPossible(matter), false);
});

// ---- the rounds
const rollsOf = (room) => {
  const kinds = [];
  room.rolls = { push: ({ kind }) => kinds.push(kind) };
  while (room.left > 0.9) {
    room.left -= room.untilRoll;
    if (room.left > 0.9) room.throwRoll();
  }
  return kinds;
};
const baking = open();
const manyRolls = (round) => Array.from({ length: 20 }, () => {
  const room = baking.play('kitchen', round);
  room.isPlaying = false;
  return rollsOf(room);
}).flat();
const shareOf = (kinds, wanted) => kinds.filter((kind) => kind === wanted).length / kinds.length;

test('the rules of the kitchen: how many rolls, how many of them burn, and how many shine', () => {
  const usual = manyRolls({});
  assert.ok(manyRolls({ fast: 1.7 }).length > usual.length * 1.5);
  assert.ok(manyRolls({ seconds: 22 }).length < usual.length * 0.8);
  assert.equal(shareOf(manyRolls({ burnt: 0 }), 'burnt'), 0);
  assert.ok(shareOf(manyRolls({ burnt: 2 }), 'burnt') > shareOf(usual, 'burnt') * 1.5);
  assert.ok(shareOf(manyRolls({ golden: 3 }), 'golden') > shareOf(usual, 'golden') * 2);
});

test('a burnt roll can be a good one, and on butter the cook slides', () => {
  const { play } = open();
  const pointsOf = (round) => {
    const room = play('kitchen', round);
    room.points = 5;
    room.catchRoll({ kind: 'burnt', x: 80, y: 90 });
    return room.points;
  };
  assert.equal(pointsOf({}), 3);
  assert.equal(pointsOf({ black: 3 }), 8);
  const slide = (round) => {
    const room = play('kitchen', round);
    room.cook.x = 40;
    room.speed = 150;
    room.goal = 40;
    room.moveCook(0.05);
    return room.cook.x;
  };
  assert.ok(slide({ butter: 1 }) > slide({}));
});

test('the rules of the forest: swings, the green part, the trees and the bet', () => {
  const { play, amounts } = open();
  const forest = (round) => play('forest', round);
  const { zone: { width } } = forest({});
  assert.equal(forest({ swings: 8 }).swings, 8);
  assert.ok(forest({ green: 1.5 }).zone.width > width * 1.4);
  const blowOf = (round) => {
    const room = forest(round);
    Object.assign(room, { blow: 2 });
    room.strike();
    return room;
  };
  assert.equal(blowOf({}).points, 4);
  assert.equal(blowOf({ first: 3 }).points, 12);
  assert.equal(blowOf({}).fall, null);
  assert.notEqual(blowOf({ hard: 2 }).fall, null);
  const phaseAfter = (round) => {
    const room = forest(round);
    const { phase } = room;
    room.update(0.1);
    return room.phase - phase;
  };
  assert.ok(phaseAfter({ quick: 1.2 }) > phaseAfter({}) * 1.1);
  const drifting = forest({ drift: 1 });
  const { from } = drifting.zone;
  drifting.update(0.5);
  assert.notEqual(drifting.zone.from, from);
  const bet = { goal: 26, wins: { amount: 70, good: 'gold' } };
  const goldAfter = (points) => {
    const room = forest(bet);
    const before = amounts().gold;
    room.points = points;
    room.endRound();
    assert.equal(room.pay, 0, 'one try was agreed');
    return amounts().gold - before;
  };
  assert.equal(goldAfter(26), 70);
  assert.equal(goldAfter(24), 0);
});

test('the rules of the inn: pairs, turns, and cards that change places', () => {
  const { play } = open();
  [4, 5, 6, 7].forEach((pairs) => {
    const { cards } = play('inn', { pairs });
    assert.equal(cards.length, pairs * 2);
    assert.equal(new Set(cards.map(({ person }) => person.name)).size, pairs);
  });
  const peek = (round) => Math.max(...play('inn', round).waits.map(({ left, time, at }) => left ?? time ?? at));
  assert.ok(peek({ peek: 2.5 }) > peek({}) + 1);
  const turn = (room) => {
    const [first] = room.cards.filter((card) => !card.isFound);
    const other = room.cards.find((card) => card.person !== first.person && !card.isFound);
    Object.assign(room, { isLocked: false });
    [first, other].forEach((card) => room.choose(card));
  };
  const room = play('inn', { turns: 2, wins: { amount: 90, good: 'gold' } });
  turn(room);
  assert.equal(room.isLost, false);
  room.closeWrongPair();
  turn(room);
  assert.equal(room.isLost, true);
  room.leave();
  assert.equal(room.pay, 0, 'a lost bet is lost, also for a king who runs away');
  const tricky = play('inn', { fingers: 1 });
  const before = tricky.cards.map(({ person }) => person.name);
  tricky.swapCards(null);
  const after = tricky.cards.map(({ person }) => person.name);
  assert.deepEqual([...after].sort(), [...before].sort());
  assert.ok(after.filter((name, i) => name !== before[i]).length <= 2);
  tricky.cards.forEach(({ number }, i) => assert.equal(number, i + 1));
});

test('the pay grows with the kingdom, and can be agreed in another good', () => {
  const { play, court, amounts } = open(4);
  const paid = (rank, round, points) => {
    court.rank = rank;
    const room = play('kitchen', round);
    const before = amounts();
    room.finish(points, 'Well.');
    const after = amounts();
    return Object.fromEntries(Object.keys(after).map((key) => [key, after[key] - before[key]]).filter(([, difference]) => difference !== 0));
  };
  assert.deepEqual(paid(0, {}, 40), { bread: 8 });
  assert.deepEqual(paid(0, {}, 1), { bread: 1 });
  assert.deepEqual([0, 1, 2, 3, 4].map((rank) => paid(rank, {}, 40).bread), [8, 12, 16, 24, 32]);
  assert.deepEqual(paid(0, { pays: { times: 1.5 } }, 40), { bread: 12 });
  assert.deepEqual(paid(0, { pays: { times: 3, good: 'gold' } }, 40), { gold: 24 });
  const smiles = paid(0, { pays: { times: 1, good: 'mood' } }, 40);
  assert.deepEqual(Object.keys(smiles), ['happiness']);
  assert.deepEqual(paid(0, {}, 0), {}, 'nothing for nothing');
});

// ---- the evening
test('the answer counts at once, and everybody hears of it who listens in the hall', () => {
  const { ask, reply, kingdom, court, amounts } = open(5);
  const heard = [];
  ['night-events', 'sold-things'].forEach((name) => {
    const part = kingdom.part(name);
    const { answered } = part;
    part.answered = (request, accepted) => {
      heard.push([name, request.id, accepted]);
      return answered.call(part, request, accepted);
    };
  });
  const before = amounts().gold;
  const room = ask('place:inn-smiths');
  assert.ok(room.matter.isOpen);
  room.start();
  assert.equal(room.isPlaying, false, 'first the answer, then the cards');
  reply(room, true);
  assert.equal(room.matter.isOpen, false);
  assert.equal(room.ruled('fingers', 0), 3);
  assert.ok(amounts().gold > before);
  assert.deepEqual(heard, [['night-events', 'place:inn-smiths', true], ['sold-things', 'place:inn-smiths', true]]);
  assert.ok(court.later.some(({ news }) => /Smith/.test(news)), 'it comes back in some days');
  assert.equal(kingdom.audience.personOf('place:inn-smiths').name, people.rosa.name);
});

test('what cannot be paid cannot be promised', () => {
  const { ask, reply, matters, kingdom } = open(6);
  kingdom.stockBar.changeTo({ ...kingdom.stockBar.amounts(), gold: -500 });
  const room = ask('place:inn-purse');
  reply(room, true);
  assert.equal(matters.tonight.yes, undefined);
  assert.equal(room.matter.isOpen, true);
  reply(room, false);
  assert.equal(matters.tonight.yes, false);
});

test('closing the page brings no other question, and the round keeps its rule', () => {
  const first = open(7);
  const { id } = (() => { first.enter('kitchen'); return first.matters.tonight; })();
  const saved = () => JSON.parse(JSON.stringify(first.matters.pack()));
  const reopen = (part, seed) => {
    const next = open(seed);
    next.matters.unpack(part);
    return next;
  };
  const asked = reopen(saved(), 8);
  assert.equal(asked.matters.waitsIn, 'kitchen');
  assert.equal(asked.enter('kitchen').matter.request.id, id);
  first.reply(first.kingdom.places.rooms.kitchen, false);
  const answered = reopen(saved(), 9);
  const room = answered.enter('kitchen');
  assert.equal(room.matter.isOpen, false, 'he has said it already');
  assert.deepEqual({ ...room.round }, { ...answered.matters.all.get(id).no.round });
  first.kingdom.places.rooms.kitchen.start();
  const begun = reopen(saved(), 10);
  assert.equal(begun.matters.waitsIn, null);
  assert.equal(begun.matters.matterIn({ name: 'kitchen', pay: 1 }), null);
});

test('the save has a place for it, and a save from before still opens', () => {
  const { run: read, matters } = open(11);
  const fits = read('fits');
  matters.tonight = { day: 3, id: 'place:kitchen-hot', yes: true, hasBegun: true };
  matters.seen = ['place:kitchen-hot'];
  assert.ok(fits(JSON.parse(JSON.stringify(matters.pack())), matters.example));
  matters.unpack({ seen: ['place:kitchen-hot', 'place:gone'], tonight: { day: 3, id: 'place:gone' } });
  assert.deepEqual([...matters.seen], ['place:kitchen-hot']);
  assert.equal(matters.tonight, undefined);
  assert.equal(matters.waitsIn, null);
});

test('nobody asks anything by day, after the round, or in the daily kingdom', () => {
  const { matters, game, enter, run: read } = open(12);
  const isAsked = (room) => Boolean(room.matter);
  game.state = 'arriving';
  assert.equal(isAsked(enter('forest')), false);
  game.state = 'summary';
  assert.equal(matters.matterIn({ name: 'forest', pay: 0 }), null);
  assert.equal(matters.matterIn({ name: 'harbour', pay: 1 }), null);
  read('dailyKingdom = {}');
  assert.equal(isAsked(enter('forest')), false);
  read('dailyKingdom = null');
  assert.equal(isAsked(enter('forest')), true);
});
