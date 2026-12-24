// What the people of the court remember, when a day is set by hand, a save is broken, or the chest is empty.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

const { openKingdom } = createRequire(import.meta.url)('../tools/balance/court.js');

test('days that are set by hand take the small tasks and the answers of the evening along', () => {
  const { kingdom } = openKingdom(1);
  const tasks = kingdom.part('royal-tasks');
  const answers = kingdom.part('answers-of-day');
  Object.assign(tasks, { swappedOn: 20, today: { day: 20, yes: 3, no: 1 }, visits: { harbour: 19 }, task: { kind: 'answers', since: 18 } });
  Object.assign(answers, { day: 20, open: [{ id: 'a', day: 17, accepted: true }], late: [{ id: 'b', day: 16 }] });
  [tasks, answers].forEach((part) => part.moved(-15));
  assert.deepEqual([tasks.swappedOn, tasks.today.day, tasks.visits.harbour, tasks.task.since], [5, 5, 4, 3]);
  assert.deepEqual([answers.day, answers.open[0].day, answers.late[0].day], [5, 2, 1]);
});

test('Tilda only offers what the king can pay, and lends to whoever can pay nothing', () => {
  const { kingdom, court } = openKingdom(2);
  const trader = kingdom.part('trader');
  kingdom.stockBar.set({ gold: -200, bread: 0, wood: 0, people: 40, happiness: 30 });
  for (let i = 0; i < 4; i += 1) assert.match(trader.next([]).id, /:loan-/);
  kingdom.stockBar.set({ gold: 90 * court.size, bread: 0, wood: 60 });
  assert.match(trader.next([]).id, /:bread-/);
  ['bread-foo', 'bread', 'bread--1', 'gold-1'].forEach((name) => assert.equal(trader.requestOf(name), null, name));
});

test('a task without its reward is not taken from a save', () => {
  const { kingdom } = openKingdom(3);
  const tasks = kingdom.part('royal-tasks');
  const saved = tasks.pack();
  const task = { kind: 'no', goal: 3, count: 0, size: 0, reward: {}, thing: 'purse', since: 1, start: 0, last: false, isReached: false, isPaid: false };
  const takes = (other) => { tasks.unpack({ ...saved, task: { ...task, ...other } }); return Boolean(tasks.task); };
  assert.equal(takes({}), false);
  assert.equal(takes({ reward: { gold: 50 } }), true);
  assert.equal(takes({ thing: 'chest' }), true);
  assert.equal(takes({ thing: undefined }), false);
});

test('Queen Sybil judges once', () => {
  const { kingdom, court } = openKingdom(4);
  const story = kingdom.part('rival');
  court.rank = 4;
  const said = Object.fromEntries(story.names.filter((name) => !name.startsWith('judge-') && name !== 'king').map((name) => [name, false]));
  Object.assign(story, { said, proofs: ['a', 'b'], hold: ['1', '2', '3', '4', '5', '6'] });
  assert.equal(story.choose(90), 'judge-weak');
  Object.assign(story, { said: { ...said, 'judge-weak': true }, hold: [], reignFrom: 90 });
  assert.notEqual(story.choose(91), 'judge-strong');
  assert.equal(story.choose(120), 'king');
});

test('news of the morning name what they take, also when the chest is full', () => {
  const { kingdom, court } = openKingdom(5);
  kingdom.stockBar.set({ gold: 900 });
  court.later = [{ day: 1, id: 'x', name: 'X', news: 'It cost 60 coins.', change: { gold: -60 } }];
  court.night(1);
  const [news] = court.report.news;
  assert.ok(news.text.replace('sixty', '60').includes(String(-news.change.gold)), news.text);
});
