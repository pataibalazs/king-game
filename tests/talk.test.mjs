// What people say before their question: every row belongs to somebody, and nobody talks for too long. See src/court/talk.js.
import test from 'node:test';
import assert from 'node:assert/strict';
import { gameScripts, loadGame } from './load-game.mjs';

const KINGDOM = 'src/kingdom.js';
const LONGEST = 110; // signs in one bubble
const MOST_PAGES = 3;
const isAboutPeople = (address) => /court\/(weights|talk|words\/)/.test(address);
const run = loadGame({
  last: KINGDOM,
  without: gameScripts(KINGDOM).filter((address) => address !== KINGDOM),
  more: gameScripts('src/court/scales.js').filter(isAboutPeople),
  before: "const isVillager = ({ id }) => id === 'villager';",
  after: { [KINGDOM]: 'kingdom.game = { day: 1, decisions: 1 };' },
});
const rows = JSON.parse(run('JSON.stringify([...talk.rows])'));
const visits = new Set(JSON.parse(run('JSON.stringify([...readWeights(COURT_TEXTS).keys(), ...readWeights(EXACT_TEXTS, true).keys()])')));
const people = new Set([...visits].map((id) => id.split('#')[0]));

test('every row belongs to a visit, to a person who comes again, or to the talk of the town', () => {
  const unknown = rows.map(([id]) => id).filter((id) => {
    if (id.startsWith('town:')) return false;
    if (id.startsWith('special:rival:blow-')) return false; // their price is a part of the chest, so they have no row in words/rival.js
    const [, name, when] = /^(.+?)(~no|\^yes|\^no)?$/.exec(id); // ~no: he was refused, ^yes and ^no: what the king said to him the last time
    return !visits.has(name) && !(when === '~no' && people.has(name));
  });
  assert.deepEqual(unknown, []);
});

test('the bubbles are short, and there are never more than three', () => {
  rows.forEach(([id, choices]) => choices.forEach((pages) => {
    assert.ok(pages.length <= MOST_PAGES, `${id} has ${pages.length}`);
    pages.forEach(({ words }) => assert.ok(words.length > 0 && words.length <= LONGEST, `${id}: ${words}`));
  }));
});

test('the question is always the last bubble, and whoever was refused remembers it', () => {
  run(`TALK_TEXTS.push('somebody#0 > Hello. | (hop) It is me.\\nsomebody~no > You said no.'); talk.known = null;`);
  const turns = () => JSON.parse(run(`JSON.stringify(talk.turnsOf({ id: 'somebody', rowId: 'somebody#0', words: 'May I?' }).map(({ words, selfAct }) => [words, selfAct ?? '']))`));
  assert.deepEqual(turns(), [['Hello. It is me.', 'hop'], ['May I?', '']]);
  run(`talk.answered({ id: 'somebody', rowId: 'somebody#0' }, false)`);
  assert.deepEqual(turns(), [['You said no.', ''], ['May I?', '']]);
  run(`talk.answered({ id: 'somebody', rowId: 'somebody#0' }, true)`);
  assert.deepEqual(turns().length, 2);
  assert.equal(run(`talk.turnsOf({ id: 'nobody', words: 'May I?' })`), null);
  run(`TALK_TEXTS.push('somebody#0~no > You said no to my hat.'); talk.known = null; talk.answered({ id: 'somebody', rowId: 'somebody#0' }, false)`);
  assert.deepEqual(turns(), [['You said no to my hat.', ''], ['May I?', '']], 'the words for this visit come before those for all his visits');
});

test('what is short comes in one bubble, and what is long, or said by two people, does not', () => {
  const pagesOf = (text) => JSON.parse(run(`JSON.stringify(joined([...readTalk(['x > ${text}']).values()][0][0]).map(({ words }) => words))`));
  assert.deepEqual(pagesOf('I am Ben. | Birch wood makes me sneeze.'), ['I am Ben. Birch wood makes me sneeze.']);
  assert.equal(pagesOf(`${'a'.repeat(60)} | ${'b'.repeat(60)}`).length, 2);
  assert.deepEqual(pagesOf('We are cold. | @ My pocket is empty.'), ['We are cold.', 'My pocket is empty.']);
  assert.deepEqual(pagesOf('{told} | I met her servant.'), ['{told}', 'I met her servant.']);
});

test('somebody who comes again and again knows what the king has said the last time', () => {
  run(`TALK_TEXTS.push('special:regular:hat-2 > It is me again.\\nspecial:regular:hat-2^yes > You have paid for my hat.\\nspecial:regular:hat-2^no > You did not pay for my hat.'); talk.known = null;`);
  run(`kingdom.add('regulars', { said: null, lastAnswerTo() { return this.said; } })`);
  const firstWords = () => run(`talk.turnsOf({ id: 'special:regular:hat-2', words: 'May I?' })[0].words`);
  assert.equal(firstWords(), 'It is me again.');
  run(`kingdom.part('regulars').said = true`);
  assert.equal(firstWords(), 'You have paid for my hat.');
  run(`kingdom.part('regulars').said = false`);
  assert.equal(firstWords(), 'You did not pay for my hat.');
});
