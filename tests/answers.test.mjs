// Every answer counts: a no does something as well as a yes, somebody tells what it was, and the buttons do not give it away.
import './without-founders.mjs';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { test } from 'node:test';

const { openKingdom } = createRequire(import.meta.url)('../tools/balance/court.js');
const GOODS = ['gold', 'bread', 'wood', 'people'];
const LONGEST = { atOnce: 86, later: 120, words: 120 };
const { run } = openKingdom(1);
// Whoever only sings, hums or draws in the air does not have to say what he wants.
const requests = JSON.parse(run(`(() => {
  const { guestBook, storybook } = kingdom.audience;
  const villagers = new Map(VILLAGER_REQUESTS.map((request) => ['villager:' + request.job, request]));
  const regulars = new Map(storybook.regulars.map((request) => [request.id, request]));
  const find = (id) => {
    if (id.startsWith('villager:')) return villagers.get(id);
    if (id.startsWith('special:')) return specials.requestOf({ id });
    if (id.startsWith('place:')) return placeMatters.requestOf(id);
    if (!id.includes('#')) return storybook.chapters.get(id) ?? regulars.get(id);
    const [name, visit] = id.split('#');
    const found = guestBook.guests.get(name)?.visits[Number(visit)];
    return found && courtScales.weigh({ ...found, id: name }, id);
  };
  return JSON.stringify([...courtScales.rows.values()].map((row) => {
    const request = find(row.id);
    return request && { id: row.id, row, no: request.changeIfRefused ?? {}, line: request.news?.no ?? '', words: request.words ?? '', comesBack: request.comesBack ?? '' };
  }).filter(Boolean));
})()`));

// After the last question of a hard time comes its end: it moves a lot, and it has a line of its own. See court/hard-times.js.
const lastQuestions = new Set(JSON.parse(run("JSON.stringify([...hardTimes.people.values()].filter(({ last }) => last).map(({ id }) => 'special:hard:' + id))")));
// What the answer to the last question before a battle does is the battle. See realm/war.js.
const battles = new Set(JSON.parse(run("JSON.stringify([...kingdom.part('country-visitors').rows.values()].filter(({ deeds }) => deeds?.no.some(([deed]) => deed === 'alone')).map(({ name }) => 'special:country:' + name))")));
const isMoving = (change) => GOODS.some((key) => change[key]);

test('a no moves something, at once or some days later', () => {
  assert.ok(requests.length > 1700, String(requests.length));
  const idle = requests.filter(({ id, row, no }) => !lastQuestions.has(id) && !battles.has(id) && !isMoving(no) && !row.later.no.some(({ change }) => isMoving(change)) && !(no.mood && row.later.no.length > 0));
  assert.deepEqual(idle.map(({ id }) => id), []);
});

test('somebody tells what comes of a no, in a line that fits', () => {
  const silent = requests.filter(({ id, row, line }) => !line && row.later.no.length === 0 && !id.startsWith('place:') && !lastQuestions.has(id) && !battles.has(id));
  assert.deepEqual(silent.map(({ id }) => id), []);
  requests.forEach(({ id, row }) => {
    Object.values(row.atOnce).forEach(({ news }) => assert.ok(news.length <= LONGEST.atOnce, `${id}: ${news.length}`));
    [...row.later.yes, ...row.later.no].forEach(({ news }) => assert.ok(news.length > 0 && news.length <= LONGEST.later, `${id}: ${news.length}`));
    const chances = row.later.no.reduce((sum, { chance }) => sum + chance, 0);
    assert.ok(chances <= 100, `${id}: ${chances}%`);
  });
});

test('the line of a no stands on the ribbon, and what it moves comes with it', () => {
  const { run: ask } = openKingdom(2);
  const told = ask(`(() => {
    const visitor = { hands: { x: 0, y: 0 }, request: { name: 'Finn', look: {} } };
    kingdom.game.queue.first = visitor;
    const lines = [];
    kingdom.game.outcome.ribbon = { tell: (line) => lines.push(line), tellTale() {}, close() {} };
    const request = courtScales.weigh({ id: 'finn-highwind', name: 'Finn', words: '', change: { gold: -10 }, changeIfRefused: {} }, 'finn-highwind#0');
    kingdom.game.outcome.show(request, false, [{ key: 'bread', difference: request.changeIfRefused.bread }]);
    return JSON.stringify(lines);
  })()`);
  const [{ text, goods }] = JSON.parse(told);
  assert.match(text, /buns/);
  assert.ok(goods[0].difference < 0);
});

test('the buttons say only yes and no in the words of the visitor', () => {
  const read = (name) => readFileSync(new URL(`../${name}`, import.meta.url), 'utf8');
  ['src/bubble.js', 'src/court/matters.js', 'src/court/scales.js', 'court.css'].forEach((name) => assert.doesNotMatch(read(name), /stake/i, name));
});
