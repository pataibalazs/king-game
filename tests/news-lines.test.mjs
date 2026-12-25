// The evening news: every bigger decision has its sentence, and only the biggest of a day become a card.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { loadGame } from './load-game.mjs';

const LONGEST_LINE = 80; // letters; more does not fit into three lines on a phone, see realm-looks.test.mjs
const run = loadGame({ last: 'src/lasting/lasting.js', without: ['src/day-plan.js', 'src/sound.js'] });
const plain = (value) => JSON.parse(JSON.stringify(value));
const isLaterGuest = run('(id) => LATER_GUESTS.has(id)'); // their news come at once, in the hall, see src/court/words/
const everybody = run('new GuestBook()').guests;
const guests = new Map([...everybody].filter(([id]) => !isLaterGuest(id)));
const lines = run('NEWS_LINES');
const newsLineFor = run('newsLineFor');
const newsOfDay = (today) => plain(run('newsOfDay')(today));
const chapters = run('createStorybook()').chapters;

const bigVisits = [...guests.values()].flatMap((guest) => {
  const numbered = guest.visits.map((visit, index) => ({ guest, index, request: { ...visit, id: guest.id } }));
  return numbered.filter(({ request }) => run('isBigDecision')(request, guest.role));
});

// What a yes brings to the evening news by itself.
function startedBy({ request, index }) {
  const known = run('REQUESTS').find(({ words }) => index === 0 && words === request.words);
  const story = known && run('STORY_STARTS')[known.voice].news?.yes;
  const effect = run('EFFECT_NEWS')[request.effect];
  const place = chapters.get(run('PLACE_CHAPTERS')[request.effect])?.news.yes;
  return [story, effect, place].filter(Boolean);
}

test('trades, lasting visits and wishes from 100 gold are the bigger decisions', () => {
  const ids = new Set(bigVisits.map(({ guest }) => guest.id));
  assert.ok(bigVisits.length >= 135);
  ['ben-the-carpenter', 'orlando-archwright', 'baron-bristlewick', 'petunia-trotter'].forEach((id) => assert.ok(ids.has(id), id));
  assert.ok(!ids.has('marmalade'));
  assert.equal(run('isBigDecision')({ id: 'tax-collector' }, undefined), true);
});

test('each of them has a sentence for a yes', () => {
  const silent = bigVisits.filter((visit) => newsLineFor(visit.request, true, visit.guest, startedBy(visit)) === '');
  const names = silent.map(({ guest, index }) => `${guest.id}, visit ${index + 1}`);
  assert.deepEqual(names, [], 'write a line for them in src/quests/news-lines.js');
});

test('there are as many entries as visits, so a new visit cannot move the sentences of the others unseen', () => {
  const wrong = [...guests.values()].filter(({ id, role, visits }) => {
    if (run('TODAYS_CAST').has(id)) return false; // their lines stand with their words
    const mustFit = ['trade', 'lasting'].includes(role);
    const count = lines[id]?.length ?? 0;
    return mustFit ? count !== visits.length : count > visits.length;
  });
  assert.deepEqual(wrong.map(({ id }) => id), []);
  const strangers = Object.keys(lines).filter((id) => !guests.has(id) && !run('realmVisitorsById').has(id));
  assert.deepEqual(strangers, []);
});

test('the sentences are short, without numbers, and none is there twice', () => {
  const entries = Object.values(lines).flat().filter(Boolean);
  const texts = entries.flatMap(({ yes, no }) => [yes, no]).filter(Boolean);
  texts.forEach((text) => {
    assert.ok(text.length <= LONGEST_LINE, `${text.length} letters: ${text}`);
    assert.match(text, /^[A-Z"][^\d{}'\u2014]*[.!"]$/, text);
  });
  assert.equal(new Set(texts).size, texts.length);
  const other = [run('EFFECT_NEWS'), ...Object.values(run('KEEPSAKE_NEWS'))].flatMap((group) => Object.values(group));
  assert.deepEqual(texts.filter((text) => other.includes(text)), []);
});

test('an answer that has started a story uses its line, and a story that is told again finds its line by the visit', () => {
  const guest = guests.get('orlando-archwright');
  const request = { ...guest.visits[1], id: guest.id };
  assert.equal(newsLineFor(request, true, guest, ['The first line.', 'Another one.']), 'The first line.');
  assert.equal(newsLineFor(request, true, guest, []), 'The two leaning towers are friends now.');
  assert.equal(newsLineFor(request, false, guest, []), 'Nobody may sneeze near the tower.');
});

const answer = (id, accepted, gold) => ({ id, accepted, news: `About ${id}.`, change: { gold, happiness: 1 } });

test('at most three cards a day, the biggest ones, in the order of the day', () => {
  const small = { id: 'marmalade', accepted: true };
  const today = [answer('a', true, -20), small, answer('b', true, 100), answer('c', false, 0), answer('d', true, -500), answer('e', true, -60)];
  assert.deepEqual(newsOfDay(today).map(({ id }) => id), ['b', 'd', 'e']);
});

test('a refusal takes only a place that is left, and only one does', () => {
  const today = [answer('a', false, 0), answer('b', true, 100), { ...answer('c', false, 0), change: { bread: -10 } }];
  assert.deepEqual(newsOfDay(today).map(({ id }) => id), ['b', 'c']);
  assert.deepEqual(newsOfDay([answer('a', false, 0), answer('b', false, 0)]).length, 1);
});

test('nobody talks about anything more than about the taxes', () => {
  const today = [answer('tax-collector', true, 100), answer('a', true, -500), answer('b', true, -400), answer('c', true, -300)];
  assert.deepEqual(newsOfDay(today).map(({ id }) => id), ['tax-collector', 'a', 'b']);
});

test('a day of small wishes, or one that an older version has begun, has no card', () => {
  assert.deepEqual(newsOfDay([{ id: 'marmalade', accepted: true }, { id: 'ben-the-carpenter', accepted: true }, { id: 'a', accepted: false, news: '', change: {} }]), []);
  assert.deepEqual(newsOfDay([]), []);
});
