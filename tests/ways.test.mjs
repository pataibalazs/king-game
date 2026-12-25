// The people of src/court/ways.js: what they say, how their visits go on, and what the king finds out about them.
import './without-founders.mjs';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test } from 'node:test';

const { openKingdom, seeded } = createRequire(import.meta.url)('../tools/balance/court.js');
const NUMBER = '(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|dozen|half|\\d+)';
const GOODS = '(?:gold|coins?|money|loaf|loaves|breads?|logs?|wood|planks?|boards?|beams?|people|folk|famil(?:y|ies))';
const AMOUNT = new RegExp(`(?<![-\\w])${NUMBER}(?: (?!of |or |and |for |to |in |at |on |my |your )[a-z-]+){0,2} ${GOODS}\\b`, 'i');
const LONGEST = 14; // words in one sentence
const LIMITS = { question: 120, bubble: 100, answer: 84, ribbon: 86, news: 110 };
const plain = (value) => JSON.parse(JSON.stringify(value ?? null));

const world = openKingdom(5);
const ways = world.kingdom.part('ways');
ways.guests = [{ id: 'ben-the-carpenter', name: 'Ben the Carpenter', day: 1, thing: 'wood', amount: 7 }];
ways.answers = [true, false, true];
const EXTRAS = { nobody: ['tail~ben-the-carpenter', 'letter~ben-the-carpenter', 'shadow~ben-the-carpenter', 'real~ben-the-carpenter'], dora: ['0', '1', '3'] };
const visitsOf = ([name, { story, ever }]) => [...new Set([...story, ...ever])].flatMap((visit) => (EXTRAS[name] ?? ['']).map((extra) => `${name}-${visit}${extra && `~${extra}`}`));
const everyVisit = [...Object.entries(ways.all).flatMap(visitsOf), 'barney-late'];

// All questions of a visit, whatever the king answers.
function questionsOf(request, depth = 1) {
  assert.ok(depth <= 6, `${request.id} never ends`);
  const next = [true, false].map((accepted) => request.follow?.(accepted)).filter(Boolean);
  const late = request.patience ? [request.patience.next()] : [];
  return [request, ...late, ...next.flatMap((step) => questionsOf(step, depth + 1))];
}
const everyQuestion = everyVisit.flatMap((id) => questionsOf(ways.requestOf(id)));

test('every bubble is short, plain and without an amount before the answer', () => {
  everyQuestion.forEach((request) => {
    const { id, dialogue, words, thanks, sorry, news = {}, court } = request;
    const said = dialogue.map((line) => line.words);
    assert.equal(said.at(-1), words, id);
    assert.ok(said.length <= 4, `${id} says too much`);
    said.forEach((line) => assert.ok(!AMOUNT.test(line), `${id} names an amount: ${line}`));
    said.flatMap((line) => line.split(/[.!?:]+/)).forEach((sentence) => assert.ok(sentence.trim().split(/\s+/).length <= LONGEST, `${id}: ${sentence}`));
    assert.ok(words.length <= LIMITS.question, `${id}: ${words}`);
    said.slice(0, -1).forEach((line) => assert.ok(line.length <= LIMITS.bubble, `${id}: ${line}`));
    [thanks, sorry].forEach((line) => assert.ok(line.length <= LIMITS.answer, `${id}: ${line}`));
    Object.values(news).filter(Boolean).forEach((line) => assert.ok(line.length <= LIMITS.ribbon, `${id}: ${line}`));
    ['yes', 'no'].flatMap((answer) => court.later[answer]).forEach((outcome) => assert.ok(outcome.news.length <= LIMITS.news, `${id}: ${outcome.news}`));
    [...said, thanks, sorry].forEach((line) => assert.match(line, /^[\x20-\x5f\x61-\x7e]+$/, id));
    [...said, thanks, sorry].forEach((line) => assert.doesNotMatch(line, /\{/, id));
  });
});

test('who comes again says first who he is and how it ended', () => {
  ways.texts.forEach(({ endings }, visit) => {
    if (!endings) return;
    const [name] = visit.split('-');
    ['yes', 'no'].forEach((end) => {
      const line = `${ways.all[name].hello} ${endings[end]}`;
      assert.ok(line.length <= LIMITS.bubble, line);
      assert.doesNotMatch(line, AMOUNT);
    });
  });
  ways.people.pim = { last: 1, seen: 1, said: 'pim-button', end: 'yes' };
  assert.equal(ways.requestOf('pim-chair').dialogue[0].words, 'Hello. It is Pim. You gave me a button.');
  delete ways.people.pim;
});

test('every yes and every no moves something, or somebody goes on', () => {
  everyQuestion.forEach((request) => {
    const { id, court, follow } = request;
    [[true, 'yes', request.change], [false, 'no', request.changeIfRefused]].forEach(([accepted, answer, change]) => {
      const isMoving = Object.values(change ?? {}).some((amount) => amount !== 0) || court.later[answer].length > 0;
      assert.ok(isMoving || follow?.(accepted), `${id}: nothing comes of a ${answer}`);
    });
  });
});

// Lets somebody be the first in the queue of a kingdom without a picture.
function visited(id, answers) {
  const kingdom = openKingdom(9);
  const part = kingdom.kingdom.part('ways');
  const [first] = kingdom.game.openRequests;
  delete first.follow;
  Object.assign(first, part.requestOf(id));
  const before = plain(kingdom.amounts());
  const decisions = kingdom.game.decisions;
  answers.forEach((accepted, i) => {
    assert.equal(Boolean(kingdom.ask().request.isStep), i > 0, `${id}, answer ${i + 1}`);
    kingdom.answer(accepted);
  });
  assert.equal(kingdom.game.decisions, decisions + 1, 'one guest of the day');
  assert.ok(!kingdom.ask().request.isStep, 'he has gone');
  const after = kingdom.amounts();
  return { kingdom, part, moved: Object.fromEntries(Object.entries(before).map(([key, amount]) => [key, after[key] - amount])) };
}

test('Bartolo gets cheaper with every no, and he is paid once', () => {
  const [dear, cheap] = [visited('bartolo-kettle', [true]), visited('bartolo-kettle', [false, false, true])];
  assert.ok(dear.moved.gold < cheap.moved.gold && cheap.moved.gold < 0);
  assert.equal(visited('bartolo-kettle', [false, false, false]).moved.gold, 0);
  assert.equal(cheap.part.people.bartolo.end, 'yes');
  assert.equal(cheap.kingdom.game.today.length, 1);
  assert.equal(cheap.kingdom.game.today[0].accepted, true);
  assert.equal(cheap.kingdom.run('court.later.length'), 1);
  assert.equal(cheap.kingdom.run('answersOfDay.list.length'), 1);
  assert.equal(cheap.kingdom.run('answersOfDay.list[0].moved.gold'), cheap.moved.gold);
});

test('Etta is content at four fingers and greedy at five', () => {
  const [content, greedy] = [visited('etta-garden', [true, true, true, true, false]), visited('etta-garden', [true, true, true, true, true])];
  assert.ok(content.moved.gold > 0);
  assert.ok(greedy.moved.gold < 0);
  assert.equal(content.part.people.etta.end, 'yes'); // he did help her
});

test('In Backwards a yes is a no, but only while the hat sits on the foot', () => {
  assert.ok(visited('bob-gold', [false]).moved.gold > 0);
  assert.ok(visited('bob-gold', [true]).moved.gold <= 0);
  assert.ok(visited('bob-bread', [true]).moved.bread > 0);
  assert.notEqual(ways.requestOf('bob-gold').look, ways.requestOf('bob-bread').look);
});

test('Nobody takes what the guest got, and he can always be told from the real one', () => {
  const guest = world.kingdom.audience.personOf('ben-the-carpenter');
  const [tail, letter, shadow, real] = EXTRAS.nobody.map((extra) => ways.requestOf(`nobody-more~${extra}`));
  assert.deepEqual(plain(tail.change), { wood: -7 });
  assert.equal(tail.name, guest.name);
  assert.notEqual(letter.name, guest.name);
  assert.equal(world.run('figureOf')(shadow.look).shadow.radius, 0);
  assert.equal(real.look, guest.look);
  assert.equal(real.name, guest.name);
  assert.equal(real.lookAfter, undefined);
});

test('Yorick gets what he dreams of at the moment', () => {
  const request = ways.requestOf('yorick-gate');
  assert.ok(request.change.gold < 0);
  request.dreamOf('loaf');
  assert.deepEqual(Object.keys(request.change), ['bread']);
  request.dreamOf('goose');
  assert.ok(request.change.bread > 0);
  assert.match(request.news.yes, /goose/i);
  request.dreamOf('loaf');
  assert.equal(request.news?.yes, undefined);
});

test('Rufus does what the king did with the last three', () => {
  const kingdom = openKingdom(3);
  const part = kingdom.kingdom.part('ways');
  part.answers = [false, false, false];
  const request = part.requestOf('rufus-nursery');
  assert.match(request.dialogue[1].words, /No, no, no!/);
  part.answers = [false, true, true];
  request.copyAgain();
  assert.match(request.dialogue[1].words, /No, yes, yes!/);
  assert.match(request.words, /No, yes, yes!/, 'he copies them in the same order');
});

test('The box of Dora is empty as soon as it does not shine any more', () => {
  const first = ways.requestOf('dora-box~2');
  const second = first.follow(true);
  const third = second.follow(true);
  assert.deepEqual([first, second, third].map(({ rattles }) => rattles), [true, true, false]);
  assert.equal(third.follow(true), null);
  assert.ok(first.changeIfRefused.gold < second.changeIfRefused.gold && second.changeIfRefused.gold < third.changeIfRefused.gold);
  assert.ok((third.change.gold ?? 0) <= 0);
});

test('Barney stands there again as the last one of the day', () => {
  const kingdom = openKingdom(4);
  const part = kingdom.kingdom.part('ways');
  Object.assign(kingdom.game.openRequests[0], part.requestOf('barney-baker'));
  const day = kingdom.day;
  const names = [];
  const places = kingdom.game.decisionsWanted;
  while (!kingdom.isDayOver) {
    names.push(kingdom.ask().request.id);
    kingdom.answer(false);
  }
  assert.equal(day, 1);
  assert.equal(names.length, places + 1);
  assert.equal(names.at(-1), 'special:way:barney-late');
});

test('the fuse answers for the king, and it rests while he cannot answer', () => {
  const kingdom = openKingdom(6);
  const seconds = (isCalm) => kingdom.run(`(() => {
    const scene = kingdom.part('way-scene');
    const request = kingdom.part('ways').requestOf('presto-guards');
    const given = [];
    Object.defineProperty(scene, 'isWaiting', { value: ${isCalm}, configurable: true });
    kingdom.game = { state: 'asking', choice: { canAccept: true }, bubble: { root: document, waitsForAnswer: false }, answer(accepted) { given.push(accepted); this.state = 'reacting'; }, queue: { first: { request }, leaving: [], visitors: [] } };
    let time = 0;
    while (given.length === 0 && time < 100) { scene.update(0.1); time += 0.1; }
    kingdom.game.state = 'arriving';
    scene.update(0.1);
    return { time, given, thanks: request.thanks };
  })()`);
  const usual = seconds(true);
  assert.ok(usual.time >= 12 && usual.time < 25);
  assert.deepEqual(plain(usual.given), [true]);
  assert.match(usual.thanks, /Silence/);
  assert.equal(seconds(false).given.length, 0);
});

test('a saved visitor begins again with his first question', () => {
  const saved = plain(ways.pack());
  const kingdom = openKingdom(7);
  kingdom.kingdom.unpack({ ways: saved });
  const part = kingdom.kingdom.part('ways');
  assert.deepEqual(plain(part.pack()), saved);
  everyVisit.forEach((id) => {
    const request = kingdom.run('specials').requestOf({ id: `special:way:${id}` });
    assert.equal(request.id, `special:way:${id}`);
    assert.ok(!request.isStep);
  });
  assert.equal(part.requestOf('bartolo-nothing'), null);
  assert.equal(part.requestOf('constructor-x'), null);
  kingdom.kingdom.unpack({}); // an old kingdom
});

test('one of them comes every second or third day, and nobody else has to stay away', () => {
  const counts = {};
  const kingdoms = 4;
  for (let seed = 1; seed <= kingdoms; seed += 1) {
    const kingdom = openKingdom(seed);
    const chance = seeded(seed * 31);
    const days = [];
    while (kingdom.day <= 40) {
      while (!kingdom.isDayOver) {
        const { request, canPay } = kingdom.ask();
        const [group, kind, name] = String(request.id).split(':');
        if (group === 'special' && !request.isStep) counts[kind] = (counts[kind] ?? 0) + 1;
        if (kind === 'way' && !request.isStep && name !== 'barney-late') days.push([kingdom.day, name.split('-')[0]]);
        kingdom.answer(request.isForced || (canPay && chance() < 0.45));
      }
      kingdom.sleep({ evening: { gold: 5 } });
    }
    assert.equal(new Set(days.map(([day]) => day)).size, days.length, 'never two on a day');
    assert.ok(days.filter(([day]) => day <= 11).length >= 3); // the first small case or rule day takes one of the days
    assert.ok(days.length >= 12 && days.length <= 20, String(days.length));
    assert.ok(new Set(days.map(([, name]) => name)).size >= 8); // nine or ten in most kingdoms, eight in every fourth
  }
  const least = { regular: 25, mender: 1.5, crook: 1, rival: 4, trader: 4, secret: 1.5 };
  Object.entries(least).forEach(([kind, count]) => assert.ok((counts[kind] ?? 0) / kingdoms >= count, `${kind}: ${counts[kind]}`));
});
