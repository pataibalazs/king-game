// "What became of them", the last pages of a reign: whatever is said there has to be true. So whole reigns are played here, every
// answer is written down once more in a list of its own, and every line that is shown is held against that list.
import './without-founders.mjs';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import test from 'node:test';

const { openKingdom } = createRequire(import.meta.url)('../tools/balance/court.js');
const SPECIAL = 'special:';
const GOODS = { wood: /wood|log|plank|board/i, gold: /gold|coin|pay/i, bread: /bread|loaf|loaves/i };
const plain = (value) => JSON.parse(JSON.stringify(value)); // things of the game come from another world

// Plays so many days, and writes down every answer: which visit, who it was, and what the king said.
function reign(seed, days, share, open = openKingdom(seed)) {
  const { kingdom } = open;
  const log = [];
  const ends = {};
  let random = seed * 977 + 5;
  const chance = () => {
    random = (random * 16807) % 2147483647;
    return random / 2147483647;
  };
  kingdom.add('fates-watch', { evening() {
    const { kind, end } = kingdom.part('journey')?.now ?? {};
    if (end) ends[`journey:${kind}`] = end;
  } });
  while (open.day <= days) {
    while (!open.isDayOver) {
      const { request, canPay } = open.ask();
      const yes = Boolean(request.isForced || (canPay && chance() < share));
      if (!request.isStep) log.push({ visit: request.id?.startsWith(SPECIAL) ? request.id.slice(SPECIAL.length) : null, rowId: request.rowId, yes, name: request.name, words: request.words, sort: request.court?.sort });
      open.answer(yes);
    }
    open.sleep();
  }
  return { ...open, fates: kingdom.part('fates'), log, ends };
}

function isTrue({ word, ids }, { log, ends, kingdom }) {
  if (word === 'is') {
    const [story, state] = ids[0].split(' ');
    if (story in ends || story.startsWith('journey:')) return ends[story] === state;
    return (kingdom.part(story).end ? 'over' : 'open') === state;
  }
  const answers = ids.map((id) => log.findLast(({ visit }) => visit === id)?.yes);
  if (word === 'yes') return answers.includes(true);
  if (word === 'no') return answers.includes(false);
  if (word === 'met') return answers.some((answer) => answer !== undefined);
  if (word === 'new') return answers.every((answer) => answer === undefined);
  return !answers.includes(true); // never
}

function isTrueOfGuest({ word, ids: [fact] }, { face, name }, { log }) {
  const guest = face.split('#')[0];
  const visits = log.filter(({ rowId }) => rowId?.split('#')[0] === guest);
  const last = visits.at(-1);
  assert.ok(last, `${name} was never in the hall`);
  assert.equal(last.name, name);
  if (last.yes !== (word === 'yes')) return false;
  if (fact === 'often') return visits.length >= 3 && visits.every(({ yes }) => yes === last.yes);
  if (fact === 'lie') return last.sort === 'trap';
  if (fact === 'gift') return last.sort === 'gift';
  return last.sort === 'ask' && GOODS[fact].test(last.words);
}

const fateOf = (fates, key) => fates.people.flatMap((person) => person.fates.map((fate) => ({ ...fate, kind: person.kind }))).find((fate) => fate.key === key);

const { kingdom: quiet, run } = openKingdom(1);
const people = plain(quiet.part('fates').people);
const all = people.flatMap((person) => person.fates.map((fate) => ({ ...fate, who: person.who, kind: person.kind })));

test('there are enough lines, and the most important people have several', () => {
  assert.ok(all.length >= 90, `${all.length} lines`);
  assert.ok(people.filter(({ fates }) => fates.length >= 2).length >= 40);
  assert.ok(people.find(({ kind }) => kind === 'guest').fates.length >= 20);
  assert.equal(new Set(all.map(({ key }) => key)).size, all.length);
  assert.equal(new Set(all.map(({ did, became }) => `${did} ${became}`)).size, all.length);
});

test('every line speaks of a visit and of a thing that the game has', () => {
  const names = plain(run('FateThings.names'));
  const kinds = Object.keys(plain(run('FATE_RULES.kinds')));
  all.forEach(({ key, tone, kind, conditions, stage }) => {
    assert.ok(['happy', 'dry', 'bad'].includes(tone), key);
    assert.ok(kinds.includes(kind), key);
    assert.ok(names.includes(stage.thing), `${key}: no drawing of ${stage.thing}`);
    if (kind === 'guest') return;
    const ids = [...conditions.filter(({ word }) => word !== 'is').flatMap((one) => one.ids), ...(stage.as ? [stage.as] : [])];
    ids.forEach((id) => assert.ok(run('specials').requestOf({ id: SPECIAL + id })?.words, `${key}: nobody asks ${id}`));
  });
});

test('the lines are short, plain and without numbers of goods', () => {
  const lines = [...all.map(({ key, did, became }) => [key, `${did} ${became}`]), ...Object.entries(plain(run('FATE_LAST_LINES')))];
  lines.forEach(([key, text]) => {
    assert.match(text, /^[ -~]+$/, key);
    assert.doesNotMatch(text, /`| - |;|"|\d/, key);
    assert.match(text, /[.!?]$/, key);
    assert.ok(text.length <= 190, `${key} has ${text.length} signs`);
    text.split(/(?<=[.!?:]) /).forEach((sentence) => assert.ok(sentence.split(' ').length <= 15, `${key}: ${sentence}`));
  });
});

test('every ending has a line for the last picture', () => {
  const source = readFileSync(new URL('../src/life/reign.js', import.meta.url), 'utf8');
  const [list] = /const REIGN_ENDINGS = \[[\s\S]*?\n {2}\];/.exec(source);
  const endings = [...list.matchAll(/\bid: '([^']+)'/g)].map(([, id]) => id);
  const lines = Object.keys(plain(run('FATE_LAST_LINES')));
  assert.equal(endings.length, 10);
  endings.forEach((id) => assert.ok(lines.includes(id), id));
});

test('whatever is told at the end of a reign is true', () => {
  const seen = new Set();
  const rules = plain(run('FATE_RULES'));
  let guests = 0;
  for (let seed = 1; seed <= 12; seed += 1) {
    const played = reign(seed, 28, [0.5, 0.75, 0.3, 1][seed % 4]);
    const { fates } = played;
    const candidates = plain(fates.candidates(1));
    const told = plain(fates.forBook(1));
    assert.ok(told.length >= rules.fewest && told.length <= rules.most, `${told.length} people with ${seed}`);
    told.forEach((one) => {
      const { kind, conditions } = fateOf(fates, one.key);
      seen.add(one.key);
      if (kind === 'guest') guests += 1;
      conditions.forEach((condition) => assert.ok(kind === 'guest' ? isTrueOfGuest(condition, one, played) : isTrue(condition, played), `${seed}: ${one.key} says ${condition.word} ${condition.ids}`));
      assert.doesNotMatch(`${one.did} ${one.became}`, /[{}]|undefined/, one.key);
      assert.ok(one.person || one.stage.isEmpty, `${one.key} has no face`);
    });
    const tones = told.map(({ tone }) => tone);
    assert.doesNotMatch(tones.join(' '), /happy happy happy happy/);
    if (candidates.some(({ tone }) => tone === 'bad')) assert.ok(tones.includes('bad'), `nothing bad with ${seed}`);
    if (candidates.some(({ tone }) => tone === 'happy')) assert.equal(tones.at(-1), 'happy');
    Object.entries(rules.kinds).forEach(([kind, most]) => assert.ok(told.filter(({ key }) => fateOf(fates, key).kind === kind).length <= most, `too many ${kind}`));
    assert.equal(new Set(told.map(({ key }) => key)).size, told.length);
  }
  assert.ok(guests >= 6, `${guests} guests`);
  assert.ok(seen.size >= 30, `only ${seen.size} different lines`);
});

test('nobody has the same line at the end of two reigns, one after the other', () => {
  for (let seed = 21; seed <= 23; seed += 1) {
    const open = openKingdom(seed);
    const fates = open.kingdom.part('fates');
    let before = [];
    [1, 2, 3].forEach((book) => {
      reign(seed + book * 100, book * 28, 0.6, open);
      const now = plain(fates.forBook(book)).map(({ did, became }) => `${did} ${became}`);
      assert.ok(now.length >= 6, `${now.length} people in book ${book}`);
      now.forEach((text) => assert.ok(!before.includes(text), text));
      before = now;
    });
    // A new king has no books yet, but the family remembers.
    const heir = openKingdom(seed);
    Object.defineProperty(heir.kingdom.part('reign'), 'lastFates', { value: before });
    assert.deepEqual([...heir.kingdom.part('fates').toldBefore(1)], before);
  }
});

test('a page that was opened once stays as it is, also in a save', () => {
  const { fates, kingdom } = reign(5, 28, 0.6);
  const told = plain(fates.forBook(1));
  const saved = plain(fates.pack());
  fates.answered({ id: 'special:regular:wim-log' }, true);
  assert.deepEqual(plain(fates.forBook(1)), told);
  fates.unpack({ answers: {}, ends: {}, books: [] });
  fates.unpack(saved);
  assert.deepEqual(plain(fates.pack()), saved);
  assert.deepEqual(plain(fates.forBook(1)), told);
});

test('a kingdom that has just begun has no such page, and an older one tells what it still knows', () => {
  const { kingdom } = openKingdom(3);
  const fates = kingdom.part('fates');
  assert.equal(fates.forBook(1).length, 0);
  assert.equal(fates.books.length, 0);

  const { fates: older, log, ...rest } = reign(4, 28, 0.6);
  older.unpack({ answers: {}, ends: {}, books: [] }); // as if it had been saved before there was this notebook
  older.start();
  const told = plain(older.candidates(1));
  assert.ok(told.length > 0);
  told.filter(({ kind }) => kind !== 'guest').forEach(({ key }) => fateOf(older, key).conditions.filter(({ word }) => ['yes', 'no'].includes(word))
    .forEach((condition) => assert.ok(isTrue(condition, { log, ...rest }), key)));
});

test('the case of the day has no such page', () => {
  const inside = openKingdom(1);
  const source = readFileSync(new URL('../src/life/fates.js', import.meta.url), 'utf8');
  inside.run('var added = []; kingdom.add = (name) => added.push(name);');
  inside.run(`{ ${source} }`);
  assert.deepEqual(plain(inside.run('added')), ['fates']);
  inside.run('added = []; dailyKingdom = {};');
  inside.run(`{ ${source} }`);
  assert.deepEqual(plain(inside.run('added')), []);
});
