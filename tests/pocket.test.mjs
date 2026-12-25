// The king's pocket (src/court/pocket.js): what its things do, and that they are true, short and saved.
import './without-founders.mjs';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test } from 'node:test';

const { openKingdom } = createRequire(import.meta.url)('../tools/balance/court.js');
const NUMBER = '(?:one|two|three|four|five|six|seven|eight|nine|ten|twenty|thirty|forty|fifty|hundred|half|\\d+)';
const GOODS = '(?:gold|coins?|money|loaf|loaves|breads?|logs?|wood|planks?|people)';
const AMOUNT = new RegExp(`\\b${NUMBER} (?:[a-z]+ )?${GOODS}\\b`, 'i');
const LONGEST = 14; // words in one sentence
const LIMITS = { bubble: 100, ribbon: 110, name: 24 };
const plain = (value) => JSON.parse(JSON.stringify(value ?? null));

// A kingdom with the real queue and the real answers, and a bubble that only remembers what is said.
function openHall(day = 6) {
  const world = openKingdom(5);
  world.run(`
    kingdom.game.day = ${day};
    const simple = kingdom.game;
    const hall = Object.create(Game.prototype);
    Object.defineProperties(hall, Object.fromEntries(Object.entries(Object.getOwnPropertyDescriptors(simple)).filter(([key]) => !['decisionsWanted', 'openRequests'].includes(key))));
    const nothing = new Proxy(function none() {}, { get: (target, key) => (key === Symbol.toPrimitive ? () => 0 : nothing), apply: () => 0, set: () => true });
    const bubble = {
      root: nothing, visitor: null, dialogue: null, lineIndex: 0, showTale() {}, showChoice() {}, pointAtReason() {}, reply(accepted) { this.last = accepted ? this.visitor.request.thanks : this.visitor.request.sorry; this.dialogue = null; },
      ask(visitor) { this.visitor = visitor; this.dialogue = visitor.request.dialogue ?? null; this.lineIndex = 0; this.pages = this.dialogue ?? [{ words: visitor.request.words }]; },
      close() { this.visitor = null; }, isHeard: false, get waitsForAnswer() { return this.isHeard; },
    };
    audience = simple.audience;
    audience.returning = [];
    Object.assign(hall, { bubble, dayView: nothing, king: nothing, keepsakes: nothing, goods: { carry() {}, announce() {} }, lasting: nothing, happenings: { start: () => 0 }, onAnswer() {}, onLongVisit() {}, hasGuard: true, decisions: 0, guard: { feeling: CALM, enter() {} } });
    hall.outcome = simple.outcome;
    hall.outcome.show = () => {};
    hall.startEvening = () => { hall.state = 'evening'; };
    hall.said = [];
    hall.outcome.ribbon = { tell: ({ text }) => hall.said.push(text), isBusy: false, update() {} };
    kingdom.game = hall;
    kingdom.isReady = true;
    audience.day = ${day}; audience.place = 0;
    audience.guestBook.plannedDay = Math.max(audience.guestBook.plannedDay, ${day});
    while (!audience.guestBook.guestCounts.has(${day}) || !audience.guestBook.guestCounts.has(${day + 1})) audience.guestBook.guestCounts.set(audience.guestBook.guestCounts.has(${day}) ? ${day + 1} : ${day}, 3);
    hall.decisionsWanted = audience.countOf(${day});
    hall.queue = new Queue(audience, hall.decisionsWanted);
    hall.state = 'arriving';
    globalThis.hall = hall;
    globalThis.pocketNow = kingdom.part('pocket');
    globalThis.standFirst = (request) => { hall.queue.visitors[0] = new Visitor(request, 125, QUEUE_Y); hall.state = 'arriving'; hall.greetFirst(); return request; };
    globalThis.guestOf = (id, visit = 0) => { const found = audience.guestBook.guests.get(id); return courtScales.weigh({ ...found.visits[visit], id, name: found.name, look: found.look }, id + '#' + visit); };
    globalThis.fill = (...kinds) => { pocketNow.things = kinds.map((kind) => ({ kind, left: pocketNow.uses[kind] })); };
  `.replace('audience = simple.audience', 'const { audience } = simple').replace(/^\s*const \{ audience \} = simple;$/m, '    var audience = simple.audience;'));
  return world;
}
const has = (world, code) => plain(world.run(code));

test('nothing is there before the first thing, and it comes between day 4 and 7', () => {
  for (const seed of [1, 2, 3, 4]) {
    const world = openKingdom(seed);
    const pocket = world.kingdom.part('pocket');
    let firstDay = 0;
    for (let day = 1; day <= 8 && !firstDay; day += 1) {
      while (!world.isDayOver && !firstDay) {
        assert.equal(world.run('kingdom.part("pocket").things.length'), 0);
        const { canPay } = world.ask();
        world.answer(canPay && world.game.decisions % 3 !== 0);
        if (pocket.things.length > 0) firstDay = day;
      }
      if (firstDay) break;
      world.sleep();
      if (pocket.things.length > 0) firstDay = world.day;
    }
    assert.ok(firstDay >= 4 && firstDay <= 7, `seed ${seed}: day ${firstDay}`);
    assert.ok(['mirror', 'trumpet', 'bell'].includes(pocket.things[0].kind));
  }
});

test('the mirror and the whispers are true for every row of the game', () => {
  const world = openHall();
  const rows = has(world, `[...courtScales.rows].map(([id, row]) => {
    const [name] = id.split('#');
    const request = courtScales.weigh({ id: name, name: 'Somebody', words: '-', thanks: '-', sorry: '-', look: {} }, id);
    return { id, sort: row.sort, promised: Boolean(row.promise), truth: pocketNow.truthOf(request), whisper: pocketNow.whisperAbout(request), later: row.later };
  })`);
  assert.ok(rows.length > 1500);
  rows.filter(({ id }) => !id.startsWith('special:way:')).forEach(({ id, sort, promised, truth, whisper }) => {
    const wanted = promised ? 'lie' : ['trap', 'tempt'].includes(sort) ? 'dark' : 'true';
    assert.equal(truth, wanted, id);
    if (wanted !== 'true') assert.equal(whisper, wanted, id);
    else assert.ok(!['lie', 'dark', 'nobody', 'two'].includes(whisper), id);
  });
  const sum = ({ change }) => Object.values(change).reduce((all, amount) => all + amount, 0);
  rows.filter(({ whisper }) => whisper === 'paysBack').forEach(({ id, later }) => later.yes.forEach((outcome) => assert.ok(sum(outcome) > 0, id)));
  rows.filter(({ whisper }) => whisper === 'angry').forEach(({ id, later }) => later.no.forEach((outcome) => assert.ok(sum(outcome) < 0, id)));
});

test('the mirror knows those who say it in another way', () => {
  const world = openHall();
  const truths = has(world, `[{ id: 'a', isLie: true, court: { sort: 'ask' } }, { id: 'a', runs: true, court: { sort: 'trap' } }, specials.requestOf({ id: 'special:way:long-treaty' }), specials.requestOf({ id: 'special:way:bob-gold' })].map(pocketNow.truthOf)`);
  assert.deepEqual(truths, ['lie', 'nobody', 'two', 'true']);
});

test('every thing works so often as it says, and then it is gone', () => {
  const kinds = has(openHall(), 'pocketNow.kinds');
  assert.equal(kinds.length, 9);
  kinds.forEach((kind) => {
    const world = openHall();
    const uses = has(world, `pocketNow.uses['${kind}']`);
    for (let turn = 1; turn <= uses; turn += 1) {
      world.run(`if (${turn} === 1) fill('${kind}'); pocketNow.refused = { rowId: 'ben-the-carpenter#0', name: 'Ben the Carpenter' }; standFirst(guestOf('gwen-goosegirl'))`);
      assert.equal(world.run('pocketNow.use(0)'), null, kind);
      assert.equal(world.run('pocketNow.things.length'), turn === uses ? 0 : 1, kind);
      world.run('if (hall.state === "asking") hall.answer(true)');
    }
    assert.equal(world.run('pocketNow.use(0)'), 'nobody', kind);
  });
});

test('nothing works while nobody asks, before a ruler, a tax collector or a wager', () => {
  const world = openHall();
  world.run(`fill('mirror', 'bell', 'thread'); hall.state = 'arriving'`);
  assert.equal(world.run('pocketNow.use(0)'), 'nobody');
  const reasonFor = (extra, index = 0) => world.run(`standFirst(Object.assign(guestOf('gwen-goosegirl'), ${extra})); pocketNow.use(${index})`);
  assert.equal(reasonFor('{ isForced: true }'), 'realm');
  assert.equal(reasonFor('{ trial: true }'), 'ruler');
  assert.equal(reasonFor("{ suspects: ['gus'] }"), 'ruler'); // the evening of a case needs an answer of his own
  assert.equal(reasonFor('{ isWager: true }'), 'wager');
  assert.equal(reasonFor("{ errand: 'x' }", 1), 'promise');
  assert.equal(reasonFor('{}', 2), 'thread');
  assert.equal(world.run('pocketNow.things.length'), 3);
});

test('what a guest says about a thing comes first, and his own words come after it unchanged', () => {
  const world = openHall();
  const { pages, words, dialogue } = has(world, `(() => { fill('mirror'); const request = standFirst(guestOf('gwen-goosegirl')); pocketNow.use(0); return { pages: hall.bubble.pages, words: request.words, dialogue: request.dialogue }; })()`);
  assert.equal(pages.length, 3);
  assert.equal(pages[1].name, 'The honest mirror');
  assert.equal(pages.at(-1).words, words);
  assert.equal(dialogue ?? null, null);
});

test('the double penny brings everything twice, also what comes later', () => {
  const amounts = (isDoubled) => {
    const world = openHall();
    return has(world, `(() => {
      fill('penny');
      const request = standFirst({ ...guestOf('gwen-goosegirl'), change: { gold: -7, wood: 3 }, court: { sort: 'ask', later: { yes: [{ days: 2, chance: 100, change: { gold: 9 }, news: 'It is good.' }], no: [] } } });
      const before = stockBar.amounts();
      ${isDoubled ? 'pocketNow.use(0);' : ''}
      hall.answer(true);
      const after = stockBar.amounts();
      return { gold: after.gold - before.gold, wood: after.wood - before.wood, later: court.later.at(-1).change.gold, spell: pocketNow.spell.kind };
    })()`);
  };
  assert.deepEqual(amounts(false), { gold: -7, wood: 3, later: 9, spell: '' });
  assert.deepEqual(amounts(true), { gold: -14, wood: 6, later: 18, spell: '' });
});

test('the frog is a no: a liar loses his purse, and nothing of the request is changed for good', () => {
  const world = openHall();
  const seen = has(world, `(() => {
    fill('frog');
    const request = standFirst({ ...guestOf('gwen-goosegirl'), isLie: true, changeIfRefused: {}, sorry: 'Oh.' });
    const before = stockBar.amounts().gold;
    pocketNow.use(0);
    const heard = hall.bubble.last;
    const won = stockBar.amounts().gold - before;
    hall.finishReaction = Game.prototype.finishReaction; hall.outcome.holds = () => false; hall.finishReaction();
    pocketNow.update(0.1);
    return { won, heard, sorry: request.sorry, hasMoods: 'moods' in request, today: hall.today.length, accepted: hall.today[0].accepted, reaction: hall.queue.leaving.at(-1).reaction };
  })()`);
  assert.ok(seen.won > 0);
  assert.match(seen.heard, /frog/);
  assert.equal(seen.sorry, 'Oh.');
  assert.equal(seen.hasMoods, false);
  assert.deepEqual([seen.today, seen.accepted, seen.reaction], [1, false, 'furious']);
});

// Plays the day to its end with yes, and returns who came.
const PLAY_ON = `
  globalThis.playOn = () => {
    const names = [];
    for (let i = 0; i < 20 && hall.state !== 'evening'; i += 1) {
      if (hall.state === 'arriving') hall.greetFirst();
      const { request } = hall.queue.first;
      names.push({ id: request.id, name: request.name, first: (hall.bubble.pages ?? [])[0]?.words, price: courtScales.scaledFor(request, { gold: -20 }).gold });
      hall.state = 'asking';
      hall.answer(false);
      hall.nextRequest = null;
      hall.outcome.holds = () => false;
      hall.finishReaction();
    }
    return names;
  };`;

test('the kitchen bell: he comes back as the last one of the day and asks for half', () => {
  for (const answered of [0, 2, 4]) {
    const world = openHall();
    const { usual, wanted, seen, left } = has(world, `(() => {
      ${PLAY_ON}
      const usual = hall.decisionsWanted;
      for (let i = 0; i < ${answered}; i += 1) { hall.greetFirst(); hall.state = 'asking'; hall.queue.first.request = guestOf('ben-the-carpenter'); hall.answer(false); hall.nextRequest = null; hall.outcome.holds = () => false; hall.finishReaction(); }
      fill('bell');
      const request = standFirst(guestOf('gwen-goosegirl'));
      request.name = 'Gwen of the Test';
      pocketNow.use(0);
      return { usual, wanted: hall.decisionsWanted, seen: playOn(), left: hall.today.length };
    })()`);
    assert.equal(wanted, usual);
    assert.equal(left, usual, `after ${answered} answers`);
    assert.equal(seen.at(-1).id, 'gwen-goosegirl', `after ${answered} answers`);
    assert.match(seen.at(-1).first, /soup/);
    assert.equal(seen.at(-1).price, -10);
    assert.equal(seen[0].price, -20);
  }
});

test('the sleeping powder: no answer today, and tomorrow he is the last one', () => {
  for (const answered of [0, 5]) {
    const world = openHall();
    const { usual, today, tomorrow, before, seen } = has(world, `(() => {
      ${PLAY_ON}
      const usual = hall.decisionsWanted;
      const before = audience.countOf(7);
      for (let i = 0; i < ${answered}; i += 1) { hall.greetFirst(); hall.state = 'asking'; hall.queue.first.request = guestOf('ben-the-carpenter'); hall.answer(false); hall.nextRequest = null; hall.outcome.holds = () => false; hall.finishReaction(); }
      fill('powder');
      standFirst(guestOf('gwen-goosegirl'));
      pocketNow.use(0);
      const today = playOn().length + ${answered};
      Object.assign(hall, { day: 7, decisions: 0, today: [], state: 'arriving', decisionsWanted: audience.countOf(7) });
      pocketNow.morning(7);
      hall.queue.guestsLeft = hall.decisionsWanted;
      return { usual, today, before, tomorrow: hall.decisionsWanted, seen: playOn() };
    })()`);
    assert.equal(today, usual - 1);
    assert.equal(tomorrow, before + 1);
    assert.equal(seen.length, tomorrow);
    assert.equal(seen.at(-1).id, 'gwen-goosegirl');
    assert.match(seen.at(-1).first, /slept/);
  }
});

test('the red thread brings back the last guest who was sent away, once', () => {
  const world = openHall();
  const { before, tomorrow, request, visits } = has(world, `(() => {
    const before = audience.countOf(7);
    standFirst(guestOf('ben-the-carpenter'));
    const visits = audience.guestBook.planner.history.get('ben-the-carpenter').visitsDone;
    pocketNow.refused = { rowId: 'ben-the-carpenter#0', name: 'Ben the Carpenter' };
    fill('thread');
    standFirst(guestOf('gwen-goosegirl'));
    pocketNow.use(0);
    const count = audience.countOf(7);
    const again = pocketNow.callerAt(audience, 7, count - 1, count);
    return { before, tomorrow: count, request: { id: again.id, name: again.name, pages: again.dialogue, sort: again.court.sort }, visits };
  })()`);
  assert.equal(tomorrow, before + 1);
  assert.equal(request.id, 'special:pocket:again~ben-the-carpenter#0');
  assert.match(request.pages[0].words, /once more/);
  assert.equal(request.pages.length, 2);
  assert.equal(visits, 0);
});

test('the paper hat: the guard answers when everything is said, and never says yes to what cannot be paid', () => {
  const world = openHall();
  const seen = has(world, `(() => {
    fill('hat');
    standFirst(guestOf('gwen-goosegirl'));
    pocketNow.use(0);
    const pages = hall.bubble.pages.map(({ name = '' }) => name);
    pocketNow.update(0.1);
    const early = hall.state;
    hall.bubble.isHeard = true;
    pocketNow.update(0.1);
    const poor = pocketNow.guardSays.call(pocketNow, { id: 'x', court: { sort: 'ask' } });
    return { pages, early, state: hall.state, today: hall.today.length, spell: pocketNow.spell.kind, poor };
  })()`);
  assert.deepEqual([seen.pages[1], seen.pages.at(-1)], ['The guard', 'The guard']);
  assert.deepEqual([seen.early, seen.state, seen.today, seen.spell], ['asking', 'reacting', 1, '']);
});

test('a full pocket: the king gives one of the four away, and nothing is lost before that', () => {
  const world = openHall();
  const waiting = has(world, `(() => { fill('mirror', 'bell', 'frog'); Object.assign(pocketNow, { won: ['mirror'], lastWin: 1 }); pocketNow.win('story'); return { waiting: pocketNow.waiting, things: pocketNow.things.map(({ kind }) => kind), again: pocketNow.win('story') }; })()`);
  assert.deepEqual(waiting.things, ['mirror', 'bell', 'frog']);
  assert.ok(waiting.waiting && !waiting.things.includes(waiting.waiting));
  assert.equal(waiting.again, null);
  const saved = has(world, 'pocketNow.pack()');
  assert.equal(saved.waiting, waiting.waiting);
  const after = has(world, `(() => { pocketNow.giveAway('bell'); return { things: pocketNow.things.map(({ kind }) => kind), guard: pocketNow.guard, waiting: pocketNow.waiting }; })()`);
  assert.deepEqual(after, { things: ['mirror', waiting.waiting, 'frog'], guard: 'bell', waiting: '' });
});

test('things come at most once in four days', () => {
  const world = openHall(9);
  const days = has(world, `(() => { const found = []; for (let day = 1; day < 60; day += 1) { hall.day = day; pocketNow.things = []; if (pocketNow.win('story')) found.push(day); } return found; })()`);
  assert.equal(days[0], 6);
  days.slice(1).forEach((day, i) => assert.ok(day - days[i] >= 4));
});

test('the pocket is saved in the middle, and an old kingdom opens without one', () => {
  const world = openHall();
  const saved = has(world, `(() => { fill('mirror', 'penny', 'powder'); standFirst(guestOf('gwen-goosegirl')); pocketNow.use(0); pocketNow.use(1); return kingdom.pack(); })()`);
  assert.deepEqual(saved.pocket.things, [{ kind: 'mirror', left: 1 }, { kind: 'powder', left: 1 }]);
  assert.equal(saved.pocket.spell.kind, 'penny');
  const other = openKingdom(6);
  other.run(`kingdom.unpack(${JSON.stringify(saved)})`);
  assert.deepEqual(has(other, 'kingdom.part("pocket").pack()'), saved.pocket);
  const old = openKingdom(7);
  const { pocket: none, ...before } = saved;
  assert.ok(none);
  old.run(`kingdom.unpack(${JSON.stringify(before)})`);
  assert.deepEqual(has(old, 'kingdom.part("pocket").things'), []);
  const broken = openKingdom(8);
  broken.run(`kingdom.unpack(${JSON.stringify({ ...saved, pocket: { ...saved.pocket, things: [{ kind: 'sword', left: 1 }] } })})`);
  assert.deepEqual(has(broken, 'kingdom.part("pocket").things'), []);
});

test('a sleeping guest is known again after the page was closed', () => {
  const world = openHall();
  const pack = has(world, `(() => { fill('powder'); standFirst(guestOf('gwen-goosegirl')); pocketNow.use(0); return kingdom.pack(); })()`);
  const other = openKingdom(6);
  const caller = has(other, `(() => { kingdom.unpack(${JSON.stringify(pack)}); const part = kingdom.part('pocket'); const { audience } = kingdom; const count = audience.countOf(7); const request = part.callerAt(audience, 7, count - 1, count); return { id: request.id, first: request.dialogue[0].words, none: part.callerAt(audience, 7, count - 2, count) }; })()`);
  assert.equal(caller.id, 'gwen-goosegirl');
  assert.match(caller.first, /slept/);
  assert.equal(caller.none, null);
});

test('a false frog is sold once, and it is a potato', () => {
  const world = openHall(12);
  const seen = has(world, `(() => {
    pocketNow.won = ['mirror'];
    const request = specials.requestOf({ id: 'special:peddler:frog' });
    const offers = Boolean(SPECIALS.peddler.next([], 12));
    standFirst(request);
    const truth = pocketNow.truthOf(request);
    hall.answer(true);
    return { offers, truth, things: pocketNow.things, again: SPECIALS.peddler.next([], 20) };
  })()`);
  assert.deepEqual(seen, { offers: true, truth: 'lie', things: [{ kind: 'potato', left: 1 }], again: null });
});

test('all words are short, plain and without an amount', () => {
  const world = openHall();
  const { words, refusals, givers, frame } = has(world, '({ words: POCKET_WORDS, refusals: POCKET_REFUSALS, givers: POCKET_GIVERS, frame: POCKET_WINDOW })');
  const linesOf = (value) => (typeof value === 'string' ? [value] : Object.values(value).flatMap(linesOf));
  const long = 'Bartholomew the Beekeeper';
  const all = [words, refusals, givers, frame].flatMap(linesOf).map((line) => line.replace('{name}', long).replace('{who}', 'The guard').replace('{thing}', 'the sleeping powder'));
  all.forEach((line) => {
    assert.match(line, /^[\x20-\x5f\x61-\x7e]+$/, line);
    assert.doesNotMatch(line, AMOUNT, line);
    assert.doesNotMatch(line, /\{|—/, line);
    line.split(/[.!?:]+/).forEach((sentence) => assert.ok(sentence.trim().split(/\s+/).length <= LONGEST, sentence));
    assert.ok(line.length <= LIMITS.bubble + 10, `${line.length}: ${line}`);
  });
  Object.values(words).forEach(({ name, about }) => assert.ok(name.length <= LIMITS.name && about.length <= 80, name));
});
