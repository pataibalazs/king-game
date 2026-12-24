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
    return id.endsWith('~no') ? !people.has(id.slice(0, -3)) : !visits.has(id);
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
  assert.deepEqual(turns(), [['Hello.', ''], ['It is me.', 'hop'], ['May I?', '']]);
  run(`talk.answered({ id: 'somebody', rowId: 'somebody#0' }, false)`);
  assert.deepEqual(turns(), [['You said no.', ''], ['May I?', '']]);
  run(`talk.answered({ id: 'somebody', rowId: 'somebody#0' }, true)`);
  assert.deepEqual(turns().length, 3);
  assert.equal(run(`talk.turnsOf({ id: 'nobody', words: 'May I?' })`), null);
});
