// What the town calls the king: the name comes from what he has answered, it comes and goes on the seventh evenings, and it is saved.
import './without-founders.mjs';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

const { openKingdom, seeded } = createRequire(import.meta.url)('../tools/balance/court.js');
const plain = (value) => JSON.parse(JSON.stringify(value)); // things of the game come from another world
const times = (count, note) => Array(count).fill(note);

function open(seed = 1, day = 7) {
  const world = openKingdom(seed);
  const part = world.kingdom.part('byname');
  world.game.day = day;
  const decide = (notes, evening = world.game.day) => {
    world.game.day = evening;
    part.notes = notes;
    part.evening(evening);
    return part.now?.key;
  };
  return { ...world, part, decide };
}

// Answers that make each of the names true.
const ANSWERS = {
  open: [...times(16, 'yg'), ...times(7, 'n'), ...times(7, 'y')],
  locked: [...times(20, 'nr'), ...times(10, 'yu')],
  yes: [...times(29, 'y'), 'n'],
  fox: [...times(5, 'ns'), ...times(13, 'y'), ...times(12, 'n')].map((note, i) => (i % 5 === 0 ? `${note}d` : note)),
  easy: [...times(4, 'yl'), ...times(10, 'y'), ...times(16, 'n')],
  fair: [...times(15, 'y'), ...times(15, 'n')],
  hungry: [...times(9, 'yf'), ...times(8, 'y'), ...times(13, 'n')],
  beasts: [...times(8, 'ya'), ...times(8, 'y'), ...times(14, 'n')],
  maybe: Array.from({ length: 30 }, (_, i) => (i % 2 ? 'y' : 'n')),
  beloved: [...times(24, 'yu'), ...times(6, 'nd')].map((note, i) => (i > 14 && i < 24 ? 'nu' : note)),
  feared: [...times(25, 'nd'), ...times(5, 'y')],
  penny: [...times(20, 'ye'), ...times(10, 'ne')],
};

test('every name can be earned, and the answers say which one it is', () => {
  const { part } = open();
  assert.deepEqual(Object.keys(ANSWERS).sort(), plain(part.KEYS).sort());
  Object.entries(ANSWERS).forEach(([key, notes]) => {
    assert.equal(notes.length, 30, key);
    assert.equal(part.nameFor(notes, undefined), key);
  });
});

test('there is no name in the first week, and none for a king who has hardly answered', () => {
  const { decide } = open();
  assert.equal(decide(ANSWERS.fox, 6), undefined);
  assert.equal(decide(ANSWERS.fox.slice(0, 12), 7), undefined);
  assert.equal(decide(ANSWERS.fox, 14), 'fox');
});

test('ten answers in the other direction take the name away, and before that people notice it', () => {
  const { part, decide, game } = open();
  assert.equal(decide(ANSWERS.yes), 'yes');
  part.now.board = 'painted';
  assert.equal(part.strength, 1);
  part.notes = [...ANSWERS.yes.slice(0, 20), ...times(10, 'nr')];
  game.day = 10;
  assert.ok(!part.isTrue);
  assert.equal(part.strength, 0);
  assert.equal(part.now.key, 'yes', 'it stays until the seventh evening');
  assert.notEqual(decide(part.notes, 14), 'yes');
  assert.equal(part.names.length, 2);
});

test('the same name can stay, and Nib does not come again for it', () => {
  const { part, decide } = open();
  decide(ANSWERS.fair);
  assert.equal(part.nextVisit, 'nib-fair');
  part.now.board = 'painted';
  assert.equal(decide(ANSWERS.fair, 14), 'fair');
  assert.equal(part.names.length, 1);
  assert.equal(part.nextVisit, 'fair-cake');
  decide(ANSWERS.feared, 21);
  assert.equal(part.nextVisit, 'next-feared');
});

test('the board shows the painted name with the old one under it, and nothing when the king wants no board', () => {
  const { part, decide } = open();
  const answer = (visit, yes) => part.answered(part.requestOf(visit), yes, []);
  decide(ANSWERS.fox);
  assert.equal(part.shown, null);
  answer('nib-fox', true);
  assert.deepEqual(plain(part.shown), { key: 'fox', under: '' });
  decide(ANSWERS.easy, 14);
  assert.deepEqual(plain(part.shown), { key: 'fox', under: '' }, 'the old board hangs until Nib comes');
  answer('next-easy', true);
  assert.deepEqual(plain(part.shown), { key: 'easy', under: 'fox' });
  decide(ANSWERS.fair, 21);
  answer('next-fair', false);
  assert.equal(part.shown, null);
  assert.equal(part.strength, 0.5);
});

test('Nib comes on the next day, somebody for the name some days later, and nobody on a day that belongs to others', () => {
  const { part, decide, game, run, kingdom } = open(3);
  run('longJokes').parts = [part];
  decide(ANSWERS.maybe);
  assert.ok(run('longJokes').isDue(part, 8));
  assert.ok(kingdom.audience.planOf(8).indexOf('joke:late') >= 4, 'the first four stand in the queue already');
  const nib = run('longJokes').next([], 8, true);
  assert.equal(nib.id, 'special:byname:nib-maybe');
  game.day = 8;
  part.answered(nib, true, []);
  assert.ok(!run('longJokes').isDue(part, 9));
  assert.ok(run('longJokes').isDue(part, 10));
  run(`court.trial = 'x'; court.trialDay = 10`);
  assert.ok(!run('longJokes').isDue(part, 10));
  const free = [11, 12, 13, 14, 15].find((day) => run('longJokes').isDue(part, day));
  const visit = run('longJokes').next([], free, true);
  assert.equal(visit.id, 'special:byname:maybe-tuesday');
  part.answered(visit, true, []);
  assert.ok(!run('longJokes').isDue(part, free + 1), 'only one of them in a week');
});

test('an answer to somebody of the name counts three times', () => {
  const { part, decide } = open();
  decide(ANSWERS.easy);
  part.notes = [];
  part.answered(part.requestOf('easy-bridge'), false, []);
  assert.equal(part.notes.length, 3);
  assert.ok(part.notes.every((note) => note.includes('s')));
});

test('one good and one bad thing come of a name, and they are worth the same', () => {
  const { run, part } = open();
  const words = plain(run('BYNAME_WORDS').names);
  const price = { gold: 1, bread: 4, wood: 4, people: 7, mood: 6 };
  const worth = (line) => Object.entries(plain(run(`readChange('${line.split(' | ')[0]}')`))).reduce((sum, [key, amount]) => sum + price[key] * amount, 0);
  Object.entries(words).forEach(([key, { good, bad, heard, cold, because, title }]) => {
    [...good, ...bad].forEach((line) => assert.ok(line.split(' | ')[1].length <= 110, `${key}: ${line.length}`));
    good.forEach((line) => assert.ok(worth(line) > 0, line));
    bad.forEach((line) => assert.ok(worth(line) < 0, line));
    const sum = [...good, ...bad].reduce((all, line) => all + worth(line), 0);
    assert.ok(Math.abs(sum) <= 8, `${key}: ${sum}`);
    [...heard, ...cold].forEach((line) => assert.ok(line.replace(/^\w+: /, '').length <= 100, `${key}: ${line}`));
    assert.equal(heard.length, 8, key);
    assert.ok(because && title, key);
    assert.equal(Object.keys(part.VISITS[key]).length, 3, key);
  });
});

test('everybody who comes has words that fit, a row, a face, and a voice that exists', () => {
  const { run, part } = open();
  const rows = run('courtScales').rows;
  const visits = plain(part.KEYS).flatMap((key) => [`nib-${key}`, `next-${key}`, ...Object.keys(part.VISITS[key]).map((name) => `${key}-${name}`)]);
  assert.equal(visits.length, 60);
  const names = new Set();
  visits.forEach((visit) => {
    const id = `special:byname:${visit}`;
    const request = run('specials').requestOf({ id });
    assert.ok(rows.has(id) && run('talk').rows.has(id), visit);
    assert.ok(request.words.endsWith('?') && request.words.length <= 120, visit);
    [request.thanks, request.sorry].forEach((line) => assert.ok(line.length <= 84, `${visit}: ${line.length} ${line}`));
    [...rows.get(id).later.yes, ...rows.get(id).later.no].forEach(({ news }) => assert.ok(news.length <= 110, `${visit}: ${news.length} ${news}`));
    [request.look, request.partner?.look].filter(Boolean).forEach(({ hair, top, legs = 'black', hat, item, style = 'bun', skin = 'light' }) => {
      [hair, top, legs].forEach((color) => assert.ok(run('PALETTE')[color], `${visit}: ${color}`));
      assert.ok(!hat || run('HATS')[hat], `${visit}: ${hat}`);
      assert.ok(!item || run('ITEMS')[item], `${visit}: ${item}`);
      assert.ok(run('HAIR_STYLES')[style] && run('SKIN_TONES')[skin], visit);
    });
    if (!/^(nib|next)/.test(visit)) names.add(request.name);
  });
  assert.equal(names.size, 36);
});

test('all pictures of the board have rows of the same width', () => {
  const signs = open().run('BynameView').SIGNS;
  Object.entries(plain(signs)).forEach(([key, { rows, ground }]) => {
    assert.ok(ground, key);
    assert.equal(rows.length, 10, key);
    rows.forEach((row) => assert.equal(row.length, 11, `${key}: ${row}`));
  });
});

test('a guest says the name before his question, never in the first week, and at most three bubbles come before it', () => {
  const { part, decide, game, run, kingdom } = open();
  const ben = { id: 'ben-the-carpenter', rowId: 'nobody', words: 'May I?', look: {} };
  const saysIt = () => {
    let count = 0;
    for (let day = game.day + 1; day <= 60; day += 1) for (let decisions = 0; decisions < 7; decisions += 1) {
      Object.assign(kingdom.game, { day, decisions });
      if (part.greetingOf(ben)) count += 1;
    }
    return count;
  };
  assert.equal(part.greetingOf(ben), null);
  decide(ANSWERS.fox);
  assert.equal(part.greetingOf(ben), null, 'not on the evening itself');
  assert.ok(saysIt() > 100);
  part.notes = ANSWERS.easy;
  Object.assign(kingdom.game, { day: 9, decisions: 1 });
  const lines = new Set(Array.from({ length: 7 }, (_, decisions) => { kingdom.game.decisions = decisions; return part.greetingOf(ben); }).filter(Boolean));
  const { cold } = plain(run('BYNAME_WORDS').names.fox);
  lines.forEach((line) => assert.ok(cold.includes(line), line));
});

test('the kingdom of the day has no names, and a new king begins without one', () => {
  const { part, decide, run } = open();
  decide(ANSWERS.fair);
  run('court').kings = 2;
  part.morning(8);
  assert.equal(part.now, undefined);
  assert.equal(part.notes.length, 0);
});

test('it is saved with everything, and an old kingdom gets its first name on the next seventh evening', () => {
  const random = seeded(4);
  const playUntil = (world, day) => {
    while (world.day < day) {
      while (!world.isDayOver) { const { canPay, request } = world.ask(); world.answer(Boolean(request.isForced || (canPay && random() < 0.6))); }
      world.sleep({ evening: { gold: 20 } });
    }
  };
  const world = openKingdom(8); // a kingdom where Nib finds a place in the queue at once
  playUntil(world, 10);
  const part = world.kingdom.part('byname');
  assert.equal(part.names[0].day, 7);
  assert.notEqual(part.names[0].board, '', 'Nib was here');
  const text = world.packed();
  assert.deepEqual(plain(openKingdom(5, text).kingdom.part('byname').pack()), plain(part.pack()));
  const old = JSON.parse(text);
  delete old.parts.byname;
  const older = openKingdom(5, JSON.stringify(old));
  const kept = older.kingdom.part('byname');
  assert.equal(kept.now, undefined);
  playUntil(older, 15);
  assert.equal(kept.names[0].day, 14);
});

test('nobody of the long swap or of the statue has to wait for somebody who comes because of the name', () => {
  // three kingdoms are too few to tell chance from a mistake: of sixteen it is 239 visits with the names and 257 without them
  const visitsOf = (hasNames) => [1, 2, 3, 4, 5, 6, 7, 8].reduce((sum, seed) => {
    const world = openKingdom(seed);
    if (!hasNames) world.run("kingdom.part('byname').evening = () => {}");
    let visits = 0;
    while (world.day <= 60) {
      while (!world.isDayOver) {
        if (/^special:(swap|statue):/.test(world.ask().request.id)) visits += 1;
        world.answer(true);
      }
      world.sleep({ evening: { gold: 5 } });
    }
    return sum + visits;
  }, 0);
  const [withNames, without] = [visitsOf(true), visitsOf(false)];
  assert.ok(withNames >= without * 0.8, `${withNames} visits with the names, ${without} without them`);
});
