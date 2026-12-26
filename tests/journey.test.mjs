// The days on which the king travels, see src/court/journey.js: what is said at the road, when he travels, how a way goes on, and
// that a journey can be left and opened again anywhere.
import './without-founders.mjs';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test } from 'node:test';

const { openKingdom, seeded } = createRequire(import.meta.url)('../tools/balance/court.js');
const NUMBER = '(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|dozen|half|\\d+)';
const GOODS = '(?:gold|coins?|money|loaf|loaves|breads?|logs?|wood|planks?|boards?|beams?|people|folk|famil(?:y|ies))';
const AMOUNT = new RegExp(`(?<![-\\w])${NUMBER}(?: (?!of |or |and |for |to |in |at |on |my |your )[a-z-]+){0,2} ${GOODS}\\b`, 'i');
const LONGEST = 14; // words in one sentence
const LIMITS = { question: 120, bubble: 100, answer: 84, ribbon: 86, news: 110, button: 18 };
const plain = (value) => JSON.parse(JSON.stringify(value ?? null));

const world = openKingdom(5);
const journeys = world.kingdom.part('journey');
const all = world.run('JOURNEYS');
const everyStop = Object.values(all).flatMap(({ stops }) => [...stops.values()]);
const everyRequest = everyStop.map(({ name }) => journeys.requestOf(name));

test('every bubble at the road is short, plain and without an amount before the answer', () => {
  everyRequest.forEach(({ id, dialogue, words, thanks, sorry, court, answers }) => {
    const said = dialogue.map((line) => line.words);
    assert.equal(said.at(-1), words, id);
    assert.ok(said.length >= 2 && said.length <= 4, `${id} says ${said.length} bubbles`);
    said.forEach((line) => assert.doesNotMatch(line, AMOUNT, id));
    said.flatMap((line) => line.split(/[.!?:]+/)).forEach((sentence) => assert.ok(sentence.trim().split(/\s+/).length <= LONGEST, `${id}: ${sentence}`));
    assert.ok(words.length <= LIMITS.question, `${id}: ${words.length} ${words}`);
    assert.match(words, /\?/, id);
    said.slice(0, -1).forEach((line) => assert.ok(line.length <= LIMITS.bubble, `${id}: ${line.length} ${line}`));
    [thanks, sorry].forEach((line) => assert.ok(line.length <= LIMITS.answer, `${id}: ${line.length} ${line}`));
    ['yes', 'no'].flatMap((answer) => court.later[answer]).forEach(({ news }) => assert.ok(news.length <= LIMITS.news, `${id}: ${news.length} ${news}`));
    [...said, thanks, sorry].forEach((line) => assert.match(line, /^[\x20-\x5f\x61-\x7e]+$/, id));
    Object.values(answers ?? {}).forEach((label) => assert.ok(label.length <= LIMITS.button && !/\d/.test(label), `${id}: ${label}`));
  });
  Object.values(all).forEach(({ goal, ends }) => [goal, ...ends.map(({ line }) => line)].forEach((line) => assert.ok(line.length <= LIMITS.ribbon, `${line.length} ${line}`)));
});

test('every yes and every no moves something, now, later or on the way', () => {
  everyStop.forEach(({ name, slots, effects }) => {
    const { court, change, changeIfRefused } = journeys.requestOf(name);
    [['yes', change], ['no', changeIfRefused]].forEach(([answer, moved]) => {
      const isMoving = Object.values(moved ?? {}).some((amount) => amount !== 0) || court.later[answer].length > 0 || effects[answer].length > 0 || slots.includes('invite');
      assert.ok(isMoving, `${name}: nothing comes of a ${answer}`);
    });
  });
});

test('everybody and everything that the texts name is there', () => {
  const has = (list, name) => world.run(`Object.hasOwn(${list}, ${JSON.stringify(name)})`);
  Object.values(all).forEach(({ land, scene, cargo, people, stops, ends }) => {
    assert.ok(has('LANDS', land) && has('ROAD_ARRIVALS', scene) && (!cargo || has('CARRIAGE_THINGS', cargo)));
    [...stops.values()].forEach(({ name, person, prop, effects, row }) => {
      assert.ok(person === 'coachman' || person in people, `${name}: ${person}`);
      assert.ok(!prop || has('STOP_PROPS', prop), `${name}: ${prop}`);
      assert.ok(row.words && row.thanks && row.sorry, name);
      [...effects.yes, ...effects.no].forEach((effect) => {
        const [what, which] = effect.split(' ');
        const lists = { guest: () => which in people, thing: () => has('CARRIAGE_THINGS', which), away: () => has('CARRIAGE_THINGS', which) || which === undefined, land: () => has('LANDS', which) };
        assert.ok(effect === 'horse away' || (lists[what]?.() ?? ['late', 'less'].includes(what)), `${name}: ${effect}`);
      });
    });
    ends.forEach(({ name, picture }) => assert.ok(world.run(`ROAD_ARRIVALS.${scene}.lights(${JSON.stringify(picture)})`), name));
    Object.values(people).concat(world.run('COACHMAN')).forEach(({ name, look }) => (look.members?.map((member) => member.look) ?? [look]).forEach(({ hat, item }) => {
      assert.ok(!hat || has('HATS', hat), `${name}: ${hat}`);
      assert.ok(!item || has('ITEMS', item), `${name}: ${item}`);
    }));
  });
});

// Travels one way with answers that a small chance gives, without the days around it.
function travel(kind, random) {
  const { land, cargo } = all[kind];
  journeys.now = { kind, day: world.game.day, stops: [], said: {}, things: [cargo].filter(Boolean), guest: '', land, horses: 2, late: 0, less: 0, end: '' };
  const names = [];
  for (let place = 0; place < 7; place += 1) {
    const request = journeys.strangerAt(place).atThrone();
    names.push(request.id.split(':')[2]);
    journeys.answered(request, random() < 0.5);
  }
  return { names, end: journeys.findEnd().name, now: plain(journeys.now) };
}

test('nobody thanks him for an evening at which he came too late', () => {
  [true, false].forEach((son) => {
    const end = (late) => {
      journeys.now = { kind: 'snow', day: world.game.day, stops: [], said: { son }, things: [], guest: '', land: 'snow', horses: 2, late, less: 0, end: '' };
      journeys.returning = [];
      journeys.arrive();
      return plain([journeys.now.end, journeys.returning.map(({ name }) => name)]);
    };
    assert.deepEqual(end(4), ['out', []]);
    assert.deepEqual(end(3), son ? ['son', ['snow-maritback']] : ['king', ['snow-maritking']]);
  });
  Object.assign(journeys, { now: undefined, returning: [] });
});

test('every way has seven stops, and all stops and all ends can be reached', () => {
  const random = seeded(3);
  Object.entries(all).forEach(([kind, { stops, ends }]) => {
    const seen = { stops: new Set(), ends: new Set() };
    for (let i = 0; i < 600; i += 1) {
      const { names, end } = travel(kind, random);
      assert.equal(new Set(names).size, 7, names.join());
      names.forEach((name) => seen.stops.add(name));
      seen.ends.add(end);
    }
    const onTheWay = [...stops.values()].filter(({ slots }) => slots.some((slot) => /^\d$/.test(slot))).map(({ name }) => name);
    assert.deepEqual(onTheWay.filter((name) => !seen.stops.has(name)), []);
    assert.deepEqual(plain(ends.map(({ name }) => name).filter((name) => !seen.ends.has(name))), []);
    assert.ok(ends.length >= 2);
  });
  journeys.now = undefined;
});

// Whole kingdoms, with a look at every evening.
function playDays(seed, days, atEvening = () => {}) {
  const kingdomOfTest = openKingdom(seed);
  const random = seeded(seed + 100);
  const travels = [];
  while (kingdomOfTest.day <= days) {
    const part = kingdomOfTest.kingdom.part('journey');
    const { day } = kingdomOfTest;
    const isTravel = part.isOn(day);
    const ids = [];
    while (!kingdomOfTest.isDayOver) {
      const { request, canPay } = kingdomOfTest.ask();
      ids.push(request.id);
      const isInvitation = request.id.endsWith('-invite');
      kingdomOfTest.answer(isInvitation ? random() < 0.8 : canPay && random() < 0.5);
    }
    if (isTravel) travels.push({ day, kind: part.now.kind, ids });
    atEvening(kingdomOfTest, day, isTravel, ids);
    kingdomOfTest.sleep();
    if (isTravel) assert.equal(kingdomOfTest.run('evenings').outOn, day, 'he arrives in the evening, and that is enough for one day');
  }
  return { travels, kingdomOfTest };
}

test('about every two weeks he travels, never on a feast or in a hard time, and each time somewhere else', () => {
  const gaps = [];
  let count = 0;
  // In 48 kingdoms it is two and a half journeys for each of them, but chance gives sixteen kingdoms anything from 33 to 46.
  for (let seed = 1; seed <= 24; seed += 1) {
    const { travels } = playDays(seed, 60, ({ kingdom }, day, isTravel, ids) => {
      if (!isTravel) {
        assert.ok(ids.every((id) => !id.startsWith('special:journey:') || /-(invite|\w+back|crow|maritking)$/.test(id)), ids.join());
        return;
      }
      assert.ok(!kingdom.part('seasons').isFeastOn(day), `feast on day ${day}`);
      assert.ok(!kingdom.part('hard-times').isOn(day), `hard time on day ${day}`);
    });
    travels.forEach(({ day, ids }) => {
      assert.ok(day >= 8, `day ${day}`);
      assert.equal(ids.length, 7);
      ids.forEach((id) => assert.match(id, /^special:journey:/));
    });
    travels.slice(1).forEach(({ day, kind }, i) => {
      gaps.push(day - travels[i].day);
      assert.notEqual(kind, travels[i].kind);
    });
    count += travels.length;
  }
  const middle = gaps.sort((a, b) => a - b)[Math.floor(gaps.length / 2)];
  assert.ok(count >= 50, `${count} journeys in 24 kingdoms`);
  assert.ok(gaps[0] >= 9 && middle <= 19, gaps.join());
});

test('nobody is lost on a day of travel: whoever was due comes a day later', () => {
  const away = openKingdom(7);
  const { kingdom } = away;
  const [part, pocket, feasts] = ['journey', 'pocket', 'feast-days'].map((name) => kingdom.part(name));
  part.invitation = { kind: 'sea', day: 1 };
  feasts.visits.push({ name: 'stars', day: 2, at: 2 });
  part.answerInvitation(true);
  assert.ok(part.isOn(2));
  assert.equal(feasts.visitOn(2), undefined);
  assert.equal(feasts.visitOn(3)?.name, 'stars');
  pocket.late.push({ why: 'sleep', from: 1, day: 2, guest: { id: 'somebody' }, isDone: false, isServed: false });
  part.morning(2);
  assert.deepEqual(plain(pocket.late.map(({ day }) => day)), [3]);
  assert.equal(kingdom.audience.countOf(2), 7);
  assert.ok(part.keepsRulersAway(2));
  assert.equal(kingdom.part('hard-times').canBegin(2), false);
  assert.equal(kingdom.part('special-days').canBeginOn(2), false);
});

test('the tax collector does not move the invitation so far back that the way begins without its first stranger', () => {
  const { audience } = openKingdom(7).game;
  const queue = ['~0', 'sea-invite', '~2'].map((name) => ({ id: name.startsWith('~') ? `somebody-${name}` : `special:journey:${name}` }));
  const later = [{ id: 'tax-collector' }, queue[0], { id: 'special:statue:smile' }, queue[1]];
  assert.deepEqual(plain(journeys.inTime(later).map(({ id }) => id)), ['tax-collector', 'somebody-~0', 'special:journey:sea-invite', 'special:statue:smile']);
  assert.equal(journeys.inTime(queue), queue, 'nothing changes on any other day');
  const [collector] = world.run('REALM_VISITORS.filter(({ id }) => id === TAX_COLLECTOR)');
  const coming = audience.makeRoomFor([collector], [{ id: 'basil-purplefoot' }, { id: 'special:statue:smile' }, queue[1], { id: 'isolde-kestrel' }], 5);
  assert.equal(coming.findIndex(({ id }) => id === 'special:journey:sea-invite'), 2);
  assert.equal(coming[0].id, 'tax-collector');
});

test('what is saved in the middle of a way is the same afterwards', () => {
  const random = seeded(9);
  const { now } = travel('hills', random);
  const saved = plain({ ...journeys.pack(), now, lastDay: now.day });
  assert.ok(world.run('fits')(saved, journeys.example));
  const other = openKingdom(6).kingdom.part('journey');
  other.unpack(saved);
  assert.deepEqual(plain(other.pack()), saved);
  assert.equal(other.strangerAt(3).atThrone().id, journeys.strangerAt(3).atThrone().id);
  journeys.now = undefined;
});

test('the carriage starts and stops softly and stands on the right square', () => {
  const roll = world.run('new Roll(100, 152)');
  const steps = [];
  let before = 100;
  while (!roll.isOver) {
    roll.update(1 / 60, false);
    steps.push(roll.way - before);
    before = roll.way;
  }
  assert.equal(before, 252);
  assert.ok(steps.every((step) => step >= 0 && step < 0.8), 'it never goes back and never jumps');
  steps.slice(1).forEach((step, i) => assert.ok(Math.abs(step - steps[i]) < 0.03, `step ${i}: ${steps[i]} to ${step}`));
});
