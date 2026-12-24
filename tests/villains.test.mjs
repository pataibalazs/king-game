// Five villains: each has a law, a story with two ends, and something in the hall that is gone, or new, because of the king.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

const { openKingdom } = createRequire(import.meta.url)('../tools/balance/court.js');
const LONGEST = { words: 120, answer: 84, atOnce: 86, later: 110, label: 14 };
const plain = (value) => JSON.parse(JSON.stringify(value)); // out of the world of the game

function open(seed) {
  const { kingdom, court, rows, run } = openKingdom(seed);
  const [regulars, villains] = ['regulars', 'villains'].map((name) => kingdom.part(name));
  let day = 10;
  // Lets somebody come, gives the answer, and lets the night pass. Returns the name of the visit.
  const visit = (who, accepted) => {
    day += 6;
    const request = regulars.meet(who, day);
    [regulars, villains].forEach((part) => part.answered(request, accepted));
    villains.night(day);
    return request.id.replace(`special:regular:${who}-`, '');
  };
  const visits = (who, answers) => answers.map((accepted) => visit(who, accepted));
  const setGold = (gold) => run('stockBar').apply({ gold: gold - run('stockBar').amountOf('gold') });
  return { kingdom, court, rows, run, regulars, villains, visit, visits, setGold };
}

const MINE = /^(compound|vesper|pinch|crabbe|magpie)-|^(nella-fined|hollow-pity|jory-sorted|glove-robbed)$/;

test('everything that they say fits, and is written in plain signs', () => {
  const { regulars, rows, run } = open(1);
  const names = [...regulars.names].filter((name) => MINE.test(name));
  assert.equal(names.length, 62);
  const check = (name, text, most) => assert.ok(text.length > 0 && text.length <= most && /^[\x20-\x7e]*$/.test(text), `${name}, ${text.length}: ${text}`);
  names.forEach((name) => {
    const { words, thanks, sorry, answers } = regulars.requestOf(name);
    const { atOnce, later } = rows.get(`special:regular:${name}`);
    check(name, words, LONGEST.words);
    [thanks, sorry].forEach((text) => check(name, text, LONGEST.answer));
    [answers.yes, answers.no].forEach((label) => check(name, label, LONGEST.label));
    Object.values(atOnce).filter(Boolean).forEach(({ news }) => check(name, news, LONGEST.atOnce));
    [...later.yes, ...later.no].forEach(({ news }) => check(name, news, LONGEST.later));
  });
  Object.values(run('CRABBE_MORNINGS')).flat().forEach(([, , news]) => check('a law', news, LONGEST.later));
});

test('the price in the question is the price that is paid', () => {
  const { regulars, rows } = open(2);
  [...regulars.names].filter((name) => MINE.test(name)).forEach((name) => {
    const { yes, no, promise } = rows.get(`special:regular:${name}`);
    const sums = [yes, no, promise?.yes ?? {}].map(({ gold = 0 }) => Math.abs(gold));
    [...regulars.requestOf(name).words.matchAll(/(\d+)/g)].forEach(([number]) => assert.ok(sums.includes(Number(number)), `${name}: ${number}`));
  });
});

test('Compound: interest for ever, or all at once', () => {
  const { villains, visit, setGold } = open(3);
  setGold(1000);
  assert.equal(visit('compound', true), 'loan-1');
  assert.equal(villains.owes, true);
  assert.deepEqual(['interest-1', 'interest-2', 'slippers'].map(() => visit('compound', true)), ['interest-1', 'interest-2', 'slippers']);
  assert.deepEqual(plain(villains.away), {}, 'whoever pays keeps his things');
  assert.equal(visit('compound', false), 'all');
  assert.equal(villains.owes, true, 'the interest does not make the debt smaller');
  assert.equal(visit('compound', false), 'interest-3');
  assert.equal(villains.isAway('carpet'), true);
  assert.equal(visit('compound', true), 'beans');
  assert.equal(visit('compound', true), 'all');
  assert.equal(villains.owes, false);
  assert.deepEqual(plain(villains.away), {}, 'everything comes back');
  assert.equal(villains.isBeaten('compound'), true);
});

test('Compound: three noes, and the king sits on a barrel until he buys his throne back', () => {
  const { villains, visit, setGold } = open(4);
  setGold(10); // who is poor is never asked for everything
  visit('compound', true);
  const sealed = [];
  while (!villains.hasWon('compound')) {
    sealed.push(villains.sealed);
    visit('compound', false);
    assert.ok(sealed.length < 20);
  }
  assert.deepEqual([...new Set(sealed)], ['carpet', 'tapestry', 'throne']);
  assert.equal(villains.sealed, null);
  assert.equal(visit('compound', false), 'sale');
  assert.equal(villains.isAway('throne'), true);
  assert.equal(visit('compound', true), 'sale');
  assert.deepEqual(plain(villains.away), {});
});

test('Vesper: with every yes one step nearer, and one word is enough', () => {
  const { villains, visits } = open(5);
  assert.deepEqual(visits('vesper', [true, true, false, false, false]), ['door', 'letters', 'queue', 'count', 'mirror']);
  assert.equal(villains.steps, 0);
  assert.equal(villains.isBeaten('vesper'), true);
  const other = open(5);
  assert.equal(other.visits('vesper', [true, true, true, true, true, true]).at(-1), 'sit');
  assert.equal(other.villains.hasWon('vesper'), true);
  assert.equal(other.visit('vesper', true), 'steps');
  assert.equal(other.villains.hasWon('vesper'), true);
  other.visit('vesper', false);
  assert.equal(other.villains.isBeaten('vesper'), true);
});

test('Miss Pinch: a yes feeds the hat, and bread feeds the children', () => {
  const { villains, visits, visit } = open(6);
  assert.deepEqual(visits('pinch', [true, true, false]), ['coats', 'shoes', 'bread']);
  assert.equal(villains.hats, 2);
  assert.equal(villains.isBeaten('pinch'), true);
  assert.deepEqual([visit('pinch', true), visit('pinch', true), visit('pinch', true)], ['kids', 'kids-2', 'kids']);
  assert.deepEqual(open(6).visits('pinch', [false, false, false]), ['coats', 'shoes', 'leave']);
  const rich = open(6);
  assert.deepEqual(rich.visits('pinch', [true, true, true, true, true, true, false]), ['coats', 'shoes', 'bread', 'roof', 'grand', 'street', 'street']);
  assert.equal(rich.villains.isBeaten('pinch'), true);
});

test('Judge Crabbe: three mornings for every law, a quiet town, and a last law', () => {
  const { court, villains, visits, visit } = open(7);
  assert.equal(visit('crabbe', true), 'laugh');
  assert.equal(court.later.length, 3);
  assert.ok(court.later.every(({ news, change }) => news && change.gold > 0));
  assert.equal(villains.isTownHushed, false);
  visits('crabbe', [true, true]);
  assert.equal(villains.isTownHushed, true);
  assert.ok(villains.greyness > 0.4);
  assert.equal(visit('crabbe', true), 'lamps');
  assert.equal(visit('crabbe', true), 'kings');
  assert.equal(villains.hasWon('crabbe'), true);
  assert.equal(visit('crabbe', false), 'crooked');
  assert.equal(villains.greyness, 0);
  assert.equal(visit('crabbe', true), 'free');
  const quick = open(7);
  assert.deepEqual(quick.visits('crabbe', [true, false, false, true]), ['laugh', 'chimney', 'sing', 'repeal']);
  assert.deepEqual(plain(quick.villains.laws), []);
});

test('the Magpie: a yes is brought back, a no is a challenge', () => {
  const { villains, visit, visits } = open(8);
  assert.deepEqual(visits('magpie', [true, false, false]), ['spoons', 'buttons', 'cloth']);
  assert.equal(villains.isAway('tapestry'), true);
  villains.night(400);
  assert.equal(villains.isAway('tapestry'), true, 'she keeps her word');
  while (villains.dares < 3) visit('magpie', false);
  assert.equal(visit('magpie', false), 'crown');
  assert.equal(villains.isPaper, true);
  assert.equal(visit('magpie', true), 'swap');
  assert.deepEqual([villains.isPaper, villains.isAway('tapestry'), villains.isBeaten('magpie')], [false, false, true]);
  const kind = open(8);
  assert.deepEqual(kind.visits('magpie', [true, true, true]), ['spoons', 'buttons', 'cloth']);
  assert.equal(kind.villains.isAway('tapestry'), true);
  kind.villains.night(400);
  assert.equal(kind.villains.isAway('tapestry'), false, 'washed and ironed');
  assert.equal(kind.visit('magpie', true), 'royal');
  assert.equal(kind.villains.isBeaten('magpie'), true);
});

test('a stolen crown only frightens those who say no: a yes ends the game', () => {
  const { villains, visit } = open(9);
  villains.dares = 3;
  assert.equal(visit('magpie', true), 'crown');
  assert.deepEqual([villains.isPaper, villains.isBeaten('magpie')], [false, true]);
});

test('the Magpie steals from the others, and they talk about it', () => {
  const { regulars, villains, visit, visits } = open(10);
  Object.assign(villains, { owes: true, away: { carpet: 'compound' }, hats: 3 });
  visit('magpie', true);
  assert.equal(visit('magpie', true), 'compound');
  assert.equal(villains.isAway('carpet'), false);
  assert.equal(visit('compound', true), 'robbed');
  regulars.people.glove = { last: 1, seen: ['week'], yeses: 1, noes: 0, said: true };
  const next = [];
  for (let i = 0; i < 8 && !(villains.isBeaten('pinch') && villains.isTinGone); i += 1) next.push(visit('magpie', true));
  assert.ok(next.includes('glove') && next.includes('pinch'), String(next));
  assert.equal(visit('glove', false), 'robbed');
  assert.notEqual(visits('glove', [false])[0], 'robbed');
});

test('others feel the laws and the collar, but only those who are known already', () => {
  const { regulars, villains, visit } = open(11);
  villains.laws = ['laugh', 'chimney', 'lamps'];
  villains.steps = 4;
  assert.notEqual(visit('nella', true), 'fined');
  assert.equal(visit('nella', true), 'fined');
  ['hollow', 'jory'].forEach((who) => { visit(who, false); });
  assert.deepEqual([visit('hollow', false), visit('jory', false)], ['pity', 'sorted']);
  assert.ok(regulars.requestOf('jory-sorted').look.id);
});

test('nobody comes too early, and Compound only to a hollow chest', () => {
  const { regulars, setGold } = open(12);
  const comers = (day) => new Set(Array.from({ length: 300 }, () => { regulars.people = {}; return regulars.next([], day)?.name; }));
  setGold(500);
  const VILLAINS = ['Silas Compound', 'Vesper Silk', 'Miss Primrose Pinch', 'Judge Hardiman Crabbe', 'The Magpie'];
  assert.deepEqual(VILLAINS.filter((name) => comers(5).has(name)), []);
  assert.equal(comers(20).has('Silas Compound'), false);
  setGold(20);
  assert.equal(comers(5).has('Silas Compound'), true);
});

test('what is gone stays gone after loading, and names from nowhere are left out', () => {
  const { run, villains } = open(13);
  const state = { away: { throne: 'compound', roof: 'compound' }, backOn: { tapestry: 30 }, plans: ['crown'], ends: { vesper: 'king' }, laws: ['laugh'], owes: true, turn: 4, isRobbed: true, isTinGone: false, steps: 2, hats: 3, dares: 1, isPaper: true };
  villains.unpack(state);
  assert.deepEqual(plain(villains.pack()), { ...state, away: { throne: 'compound' } });
  villains.moved(-10);
  assert.equal(villains.backOn.tapestry, 20);
  assert.ok(run('fits')(villains.pack(), villains.example));
});
