// What happens in the dark, see src/court/nights.js: every cause is somebody who can really come, and nobody is robbed twice.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

const { openKingdom } = createRequire(import.meta.url)('../tools/balance/court.js');
const LONGEST = 135; // signs of a reason under the picture
const DAYS = 45;

const { game, rows, kingdom, run } = openKingdom(1);
const nights = kingdom.part('night-events');
const events = [...nights.events.values()];
const { guestBook, storybook } = game.audience;
const isKnown = (key) => {
  const [id, visit = '0'] = key.split('#');
  const guest = guestBook.guests.get(id);
  return rows.has(key) || rows.has(`special:${key}`) || storybook.chapters.has(key) || storybook.regulars.some((regular) => regular.id === key) || Number(visit) < (guest?.visits.length ?? 0);
};

test('every reason belongs to an answer that somebody can give', () => {
  const keys = events.flatMap(({ causes, helpers, spoilers }) => [...causes, ...helpers, ...spoilers]).map(({ key }) => key);
  assert.deepEqual(keys.filter((key) => !isKnown(key)), []);
});

test('a good evening tells whom the king can thank, a bad one only what it is and what is gone', () => {
  events.forEach(({ id, words, wordsAgain, luck, causes, helpers, ends, choice, results, isBad, needs }) => {
    assert.ok(words && (causes.length >= 5 || needs === 'feast-night'), id); // an evening of the calendar comes by itself
    assert.ok(nights.pictures[id], `${id} has no picture`);
    helpers.forEach(({ text }) => assert.ok(text.length > 0 && text.length <= LONGEST, `${id}: ${text}`));
    if (isBad) {
      assert.ok(wordsAgain && ends.length > 0 && helpers.length >= 2, id);
      assert.ok(!choice && luck.length === 0 && results.length === 0, `${id} asks or explains something`);
      assert.ok(causes.every(({ text }) => text === undefined), `${id} tells whose fault it was`);
      ends.forEach(({ change: { fixed, shares } }) => assert.ok(Object.values(fixed).every((amount) => amount < 0) && Object.keys(fixed).length + Object.keys(shares).length > 0, `${id} takes nothing`));
    } else {
      assert.equal(luck.length > 0, needs !== 'feast-night', id);
      causes.forEach(({ text }) => assert.ok(text.length > 0 && text.length <= LONGEST, `${id}: ${text}`));
      assert.ok(choice ? results.some(({ yes }) => yes) && results.some(({ yes }) => !yes) : ends.length === 1, id);
    }
  });
});

test('nothing bad comes on two evenings in a row, and not to a king with debts', () => {
  const player = openKingdom(7);
  const part = player.kingdom.part('night-events');
  const happen = part.happen.bind(part);
  const seen = [];
  part.happen = () => {
    const [gold, day] = [player.amounts().gold, player.day];
    const event = happen(true);
    if (event) seen.push({ day, gold, id: event.id, isBad: nights.events.get(event.id).isBad && !event.isHelped });
    return event;
  };
  while (player.day <= DAYS) {
    while (!player.isDayOver) player.answer(player.ask().canPay && player.game.decisions % 2 === 0);
    player.sleep();
  }
  const bad = seen.filter(({ isBad }) => isBad);
  assert.ok(seen.length > DAYS / 5, `only ${seen.length} evenings`);
  bad.forEach(({ day, gold }, i) => {
    assert.ok(gold >= 0);
    assert.ok(i === 0 || day - bad[i - 1].day > 1);
  });
});

test('nothing happens at a harbour that nobody has built, whatever the king has answered', () => {
  const player = openKingdom(3);
  const part = player.kingdom.part('night-events');
  const far = events.filter(({ needs }) => needs);
  assert.ok(far.length > 0);
  const answers = events.flatMap(({ causes }) => causes).map(({ key, yes }) => ({ key, id: key, day: 5, yes, name: 'Somebody' }));
  for (let i = 0; i < 300; i += 1) {
    Object.assign(part, { answers, tonight: undefined, last: {}, lastDay: 0, wasBad: false });
    part.plan(8);
    const { needs } = nights.events.get(part.tonight?.id) ?? {};
    assert.ok(!needs || player.kingdom.has(needs), part.tonight?.id);
  }
});

const rich = { gold: 400, bread: 200, wood: 200, people: 120, happiness: 100 };

test('the numbers of the hall follow a night, a night without help is a bad one, and the words name what really comes', () => {
  const player = openKingdom(5);
  const part = player.kingdom.part('night-events');
  const { stockBar } = player.kingdom;
  stockBar.set(rich);
  part.choose('thief', 1);
  const { isHelped, differences } = part.settle();
  assert.equal(isHelped, false);
  assert.equal(part.wasBad, true);
  assert.ok(differences.length > 0 && differences.every(({ difference }) => difference < 0));
  stockBar.entries.forEach(({ amount, shown }, key) => assert.equal(shown, amount, key));
  player.court.rank = 4;
  const { id, results } = [...part.events.values()].find((event) => event.results.length > 1);
  results[0].text = 'There were ten coins in it.'; // for a hamlet, and here is a capital
  const told = [];
  for (let i = 0; i < 80; i += 1) {
    part.choose(id, 1);
    [true, false].forEach((answer) => told.push(part.settle(answer)));
  }
  assert.ok(!told.some(({ text }) => text.includes('ten coins')));
});

// ---- the people of court/menders.js
const menders = kingdom.part('menders');
const { people, helpsAgainst, makesItWorse } = menders;

test('for every trouble somebody comes afterwards who can really stop it', () => {
  const bad = events.filter(({ isBad }) => isBad).map(({ id }) => id);
  bad.forEach((id) => assert.ok([...people.values()].some((person) => person.trouble === id && helpsAgainst.has(person.id)), id));
  people.forEach(({ id, trouble, words, thanks, sorry, answers, isLie }) => {
    const row = rows.get(`special:mender:${id}`);
    assert.ok(bad.includes(trouble) && row, id);
    assert.ok(words.length <= LONGEST + 5 && [thanks, sorry].every((text) => text.length <= 90), `${id} talks too long`);
    assert.ok([answers.yes, answers.no].every((text) => text.length <= 13), `${id} has long buttons`);
    assert.equal(row.sort, helpsAgainst.has(id) ? 'ask' : 'trap', id);
    assert.equal(row.later.yes.length > 0, !helpsAgainst.has(id) && !makesItWorse.has(id), `${id}: what comes of a yes is seen in the dark, or it is news`);
    assert.equal(Boolean(row.promise), Boolean(isLie), id);
    if (helpsAgainst.has(id)) assert.ok(nights.events.get(trouble).helpers.some(({ key, yes }) => yes && key === `mender:${id}`), `${id} helps against something else`);
  });
});

test('whoever is paid stands there when the trouble comes back, and whoever is refused does not', () => {
  const player = openKingdom(11);
  const part = player.kingdom.part('night-events');
  const { stockBar } = player.kingdom;
  const meet = (id, day, accepted) => {
    stockBar.set(rich);
    Object.assign(part, { tonight: undefined, answers: [], back: [], wasBad: false, lastDay: 0 });
    player.game.day = day;
    part.choose('wolves', day);
    part.settle();
    assert.equal(part.trouble.id, 'wolves');
    const request = player.kingdom.part('menders').next([], day + 1);
    assert.equal(request.id, id);
    assert.equal(player.kingdom.part('menders').next([], day + 1), null, 'only one comes for a trouble');
    player.game.day = day + 1;
    player.kingdom.tell('answered', request, accepted, []);
    return part.back;
  };
  const [{ day }] = meet('special:mender:wolves-crumb', 10, true);
  stockBar.set(rich);
  assert.equal(part.returned(day - 1), false);
  assert.equal(part.returned(day), true);
  assert.equal(part.tonight.helper.key, 'mender:wolves-crumb');
  assert.equal(part.settle().isHelped, true);
  let returns = 0;
  for (let i = 0; i < 60; i += 1) {
    const [next] = meet('special:mender:wolves-crumb', 100 + i * 20, false);
    if (!next) continue;
    returns += 1;
    stockBar.set(rich);
    assert.equal(part.returned(next.day), true);
    assert.equal(part.tonight.helper, undefined);
    assert.equal(part.settle().isGood, false);
  }
  assert.ok(returns > 20 && returns < 55, `${returns} of 60`);
});

test('somebody with a bad idea comes only once, and nobody comes to a king who cannot pay him', () => {
  const player = openKingdom(13);
  const { stockBar } = player.kingdom;
  const [part, list] = [player.kingdom.part('night-events'), player.kingdom.part('menders')];
  const come = () => {
    part.trouble = { id: 'thief', day: 9, isBack: false };
    return list.next([], 10)?.id.split(':')[2];
  };
  stockBar.set(rich);
  const met = Array.from({ length: 40 }, come);
  assert.equal(met.filter((id) => id === 'thief-expert').length, 1);
  assert.equal(met.filter((id) => id === 'thief-string').length, 39);
  stockBar.set({ ...rich, gold: -500 });
  assert.equal(come(), undefined);
});

test('a very bad idea makes the trouble worse, once, and in front of the king', () => {
  assert.ok(makesItWorse.size >= 3);
  makesItWorse.forEach((id) => {
    const { trouble } = people.get(id);
    const { spoilers } = nights.events.get(trouble);
    const { text, change } = spoilers.find(({ key }) => key === `mender:${id}`);
    assert.ok(!helpsAgainst.has(id) && text.length > 0 && text.length <= LONGEST, id);
    assert.ok(Object.keys(change.shares).length > 0 || Object.values(change.fixed).some((amount) => amount < 0), id);
    const player = openKingdom(17);
    const part = player.kingdom.part('night-events');
    player.kingdom.stockBar.set(rich);
    player.game.day = 20;
    part.choose(trouble, 20);
    part.settle();
    const request = { id: `special:mender:${id}`, name: people.get(id).name };
    player.game.day = 21;
    player.kingdom.tell('answered', request, true, []);
    const [{ day }] = part.back;
    assert.ok(day > 21, id);
    Object.assign(part, { answers: part.answers.filter(({ key }) => key === `mender:${id}`), wasBad: false });
    player.kingdom.stockBar.set(rich);
    assert.equal(part.returned(day), true);
    assert.equal(part.tonight.spoiler.key, `mender:${id}`);
    const packed = JSON.parse(JSON.stringify(part.pack()));
    part.unpack(packed);
    const result = part.settle();
    assert.ok(result.isTold && !result.isHelped && !result.isGood && result.text === text, id);
    assert.equal(part.answers.length, 0, 'he may not try it again');
  });
});

test('every picture can be painted at every moment, with help, without it and after every answer', () => {
  const isNumber = (...numbers) => assert.ok(numbers.every(Number.isFinite), numbers.join());
  const look = people.get('troll-goat').look;
  events.forEach(({ id, isBad, choice }) => {
    const painter = {
      context: run('document').context, stamp: (layer, x = 0, y = 0) => isNumber(x, y), rect: (x, y, width, height) => isNumber(x, y, width, height), turned: (layer, x, y, turn) => isNumber(x, y, turn), glow: (x, y, radius) => isNumber(x, y, radius),
      within: (x, y, width, height, paint) => paint(), faded: (opacity, paint) => { isNumber(opacity); paint(); },
    };
    const plain = { id, isHelped: false, answer: null, since: 0, isGood: !isBad, helper: null, spoiler: null };
    const scenes = [plain, ...(isBad ? [{ ...plain, isHelped: true, helper: look }, { ...plain, spoiler: look }] : [])];
    [0, 1.1, 2.3, 3.4, 5, 40].forEach((time) => scenes.forEach((scene) => nights.pictures[id].draw(painter, time, scene)));
    if (choice) [true, false].forEach((answer) => [true, false].forEach((isGood) => [0, 0.7, 1.6, 30].forEach((since) => nights.pictures[id].draw(painter, 2.5 + since, { ...plain, answer, isGood, since }))));
  });
});

test('the pictures play only sounds that are loaded, and none after five seconds', () => {
  const known = new Set(run('[...EFFECTS, ...PLACE_EFFECTS]'));
  events.forEach(({ id, isBad, choice }) => {
    const { sounds, soundsAfter } = nights.pictures[id];
    const heard = [{}, { isHelped: isBad }, { spoiler: isBad ? {} : null }].flatMap((scene) => (typeof sounds === 'function' ? sounds(scene) : sounds));
    const after = choice ? [true, false].flatMap((answer) => [true, false].flatMap((isGood) => soundsAfter({ answer, isGood }))) : [];
    [...heard, ...after].forEach(([at, name, volume]) => assert.ok(at >= 0 && at < 5 && known.has(name) && volume <= 0.65, `${id}: ${name}`));
  });
});
