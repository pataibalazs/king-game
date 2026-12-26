// The texts of the founders: short, one can see at once who wants what, both answers have a price, and every story can be reached.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test } from 'node:test';

const { openKingdom } = createRequire(import.meta.url)('../../tools/balance/court.js');
const world = openKingdom(3);
const plain = (value) => JSON.parse(JSON.stringify(value ?? null));
const visits = plain(world.run(`[...founders.rows.values()].map(({ name, who, when, facts, answers }) => {
  const row = readWeights(COURT_TEXTS).get(specialId('founder', name));
  return { name, who, when, facts, answers, ...row, bubbles: talk.rows.get(specialId('founder', name)) };
})`));
const byName = new Map(visits.map((visit) => [visit.name, visit]));
const facts = new Set(visits.flatMap(({ facts: { yes, no } }) => [...yes, ...no]));
const linesOf = ({ atOnce, later }) => [atOnce.yes, atOnce.no, ...later.yes, ...later.no].filter(Boolean);
const bubblesOf = ({ bubbles }) => (Array.isArray(bubbles) ? bubbles : bubbles?.pages ?? []).map((one) => one.words ?? one);

const LIMITS = { bubble: 80, question: 85, inOne: 115, answer: 100, atOnce: 86, later: 125 }; // inOne: a question without a bubble before it
const LONGEST = 15; // words in one sentence

test('everybody is there, and most of them come more than twice', () => {
  const visitsOf = {};
  visits.forEach(({ who }) => { visitsOf[who] = (visitsOf[who] ?? 0) + 1; });
  assert.ok(Object.keys(visitsOf).length <= 17, `${Object.keys(visitsOf).length} people are too many to learn`);
  assert.deepEqual(Object.entries(visitsOf).filter(([, count]) => count < 2), []);
  assert.ok(visits.length > 120, `${visits.length} visits`);
});

test('nothing is longer than its place', () => {
  const long = visits.flatMap((visit) => [
    ...bubblesOf(visit).map((text) => [visit.name, 'bubble', text]),
    [visit.name, bubblesOf(visit).length > 0 ? 'question' : 'inOne', visit.words], [visit.name, 'answer', visit.thanks], [visit.name, 'answer', visit.sorry],
    ...[visit.atOnce.yes, visit.atOnce.no].filter(Boolean).map(({ news }) => [visit.name, 'atOnce', news]),
    ...[...visit.later.yes, ...visit.later.no].map(({ news }) => [visit.name, 'later', news]),
  ]).filter(([, kind, text]) => (text ?? '').length > LIMITS[kind]).map(([name, kind, text]) => `${name} ${kind} ${text.length}: ${text}`);
  assert.deepEqual(long, []);
});

test('the sentences are short', () => {
  const texts = visits.flatMap((visit) => [...bubblesOf(visit), visit.words, visit.thanks, visit.sorry, ...linesOf(visit).map(({ news }) => news)].map((text) => [visit.name, text]));
  const long = texts.flatMap(([name, text]) => String(text ?? '').split(/(?<=[.!?:])\s+/).filter((sentence) => sentence.split(/\s+/).length > LONGEST).map((sentence) => `${name}: ${sentence}`));
  assert.deepEqual(long, []);
});

test('nobody says how much he wants or brings', () => {
  const goods = /\b(\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|twenty)\s+(gold|coins?|potatoes|sacks?|logs?|bread|loaves|loaf|wood)\b/i;
  const told = visits.flatMap((visit) => [...bubblesOf(visit), visit.words].filter((text) => goods.test(text ?? '')).map((text) => `${visit.name}: ${text}`));
  assert.deepEqual(told, []);
});

test('everybody comes to the point: everything in one text, or one bubble and then the question', () => {
  assert.deepEqual(visits.filter(({ words }) => !words.includes('?')).map(({ name }) => name), []);
  assert.deepEqual(visits.filter((visit) => bubblesOf(visit).length > 1).map(({ name }) => name), []);
});

test('both answers move something, and somebody tells what came of each of them', () => {
  const moves = (change, rows) => Object.keys(change).length > 0 || rows.some((one) => Object.keys(one.change ?? {}).length > 0);
  const empty = visits.flatMap(({ name, yes, no, atOnce, later }) => [
    ...(moves(yes, later.yes) ? [] : [`${name}: a yes moves nothing`]), ...(moves(no, later.no) ? [] : [`${name}: a no moves nothing`]),
    ...(atOnce.yes?.news || later.yes.length ? [] : [`${name}: nobody hears of the yes`]), ...(atOnce.no?.news || later.no.length ? [] : [`${name}: nobody hears of the no`]),
  ]);
  assert.deepEqual(empty, []);
});

test('whoever waits for somebody or for something waits for what there is', () => {
  const lost = visits.flatMap(({ name, when }) => when.flatMap(({ kind, what }) => {
    if (['yes', 'no', 'after'].includes(kind)) return byName.has(what) ? [] : [`${name}: no visit "${what}"`];
    if (kind === 'has') return facts.has(what) ? [] : [`${name}: no fact "${what}"`];
    if (kind === 'unless') return facts.has(what) || byName.has(what) ? [] : [`${name}: neither "${what}"`];
    return [];
  }));
  assert.deepEqual(lost, []);
  assert.deepEqual([...facts].filter((fact) => !visits.some(({ when }) => when.some(({ what }) => what === fact))), [], 'a fact that nobody asks for');
});
