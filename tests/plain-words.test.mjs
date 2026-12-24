// Before the king has answered, nobody says how much he wants, and nobody says how much he gives. What it is and what it is for has
// to be heard, the amount is seen afterwards.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const { openKingdom } = createRequire(import.meta.url)('../tools/balance/court.js');
const { run } = openKingdom(1);
const NUMBER = '(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|dozen|half|\\d+)';
const GOODS = '(?:gold|coins?|money|loaf|loaves|breads?|logs?|wood|planks?|boards?|beams?|people|folk|famil(?:y|ies))';
const AMOUNT = new RegExp(`(?<![-\\w])${NUMBER}(?: (?!of |or |and |for |to |in |at |on |my |your )[a-z-]+){0,2} ${GOODS}\\b`, 'i');
const LONGEST = 14; // words in one sentence

// Everybody who can come, with all his bubbles and the question.
const spoken = JSON.parse(run(`(() => {
  const { guestBook, storybook } = kingdom.audience;
  const villagers = new Map(VILLAGER_REQUESTS.map((request) => ['villager:' + request.job, request]));
  const regulars = new Map((storybook.regulars ?? []).map((regular) => [regular.id, regular]));
  const find = (id) => {
    if (id.startsWith('special:')) return specials.requestOf({ id });
    if (id.startsWith('place:')) return placeMatters.requestOf(id);
    if (id.includes('#')) { const [guest, visit] = id.split('#'); const { visits } = guestBook.guests.get(guest); return courtScales.weigh({ ...visits[visit], id: guest }, id); }
    return villagers.get(id) ?? storybook.chapters.get(id) ?? regulars.get(id);
  };
  const questions = [...courtScales.rows.keys()].flatMap((id) => {
    const request = find(id);
    if (!request) return [];
    return [...(request.dialogue ?? []).map(({ words }) => [id, words]), [id, request.words], ...(request.comesBack ? [[id + ' again', request.comesBack]] : [])];
  });
  const bubbles = [...talk.rows].flatMap(([id, choices]) => choices.flat().map(({ words }) => [id, words]));
  const realm = REALM_VISITORS.flatMap(({ id, visits, forcedVisits = [] }) => [...visits, ...forcedVisits].map(({ words }) => [id, words]));
  return JSON.stringify([...questions, ...bubbles, ...realm]);
})()`));

test('nobody names an amount before the king has answered', () => {
  assert.ok(spoken.length > 3000, `${spoken.length} lines`);
  assert.deepEqual(spoken.filter(([, words]) => AMOUNT.test(words)).map(([id, words]) => `${id}: ${words}`), []);
});

test('nobody speaks in long sentences', () => {
  const sentences = spoken.flatMap(([id, words]) => words.split(/[.!?:]+/).map((sentence) => [id, sentence.trim()]));
  assert.deepEqual(sentences.filter(([, sentence]) => sentence.split(/\s+/).length > LONGEST).map(([id, sentence]) => `${id}: ${sentence}`), []);
});
