// The statue under the cloth: eleven answers put it together, every statue is another one, and it goes on after the cloth has fallen.
import './without-founders.mjs';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

const { openKingdom } = createRequire(import.meta.url)('../tools/balance/court.js');
const plain = (value) => JSON.parse(JSON.stringify(value)); // things of the game come from another world

function open(seed = 1) {
  const { kingdom, game, run } = openKingdom(seed);
  const statue = kingdom.part('statue');
  const play = (says, days = 110) => {
    run('longJokes').parts = [statue]; // nobody swaps meanwhile
    const seen = [];
    for (let day = game.day + 1; day <= days; day += 1) {
      game.day = day;
      const request = run('longJokes').next([], day);
      if (!request) continue;
      const visit = request.id.split(':')[2];
      const yes = says(visit);
      statue.answered(run('specials').requestOf(request), yes);
      seen.push({ day, visit, yes, name: request.name });
    }
    return seen;
  };
  return { kingdom, game, run, statue, play };
}

test('eleven questions, then the cloth, and then somebody comes once more', () => {
  const { statue, play, kingdom } = open();
  const seen = play(() => true);
  assert.deepEqual(seen.map(({ visit }) => visit), ['hand', 'head', 'pigeons', 'side', 'nose', 'pedestal', 'ground', 'smile', 'belly', 'gold', 'solid', 'unveil', 'thieves']);
  assert.equal(seen.filter(({ name }) => name === 'Magda Chisel').length, 10);
  seen.slice(1).forEach(({ day }, i) => assert.ok(day - seen[i].day >= 1, 'too soon'));
  assert.ok(statue.isOpen);
  assert.equal(statue.material, 'gold');
  assert.ok(kingdom.storybook.facts.has('statue-gold'));
});

test('the last question belongs to what it is made of', () => {
  const visitsOf = (says) => open(2).play(says).map(({ visit }) => visit).slice(-4);
  assert.deepEqual(visitsOf(() => false), ['gold', 'stone', 'unveil', 'crumbs']);
  assert.deepEqual(visitsOf((visit) => visit !== 'gold'), ['gold', 'stone', 'unveil', 'nest']);
});

test('bread gets smaller day by day, new arms can be baked, and a bell keeps the gold together', () => {
  const { statue, game } = open(3);
  const make = (answers, day) => {
    statue.unpack({ ...plain(statue.pack()), answers: Object.entries(answers).map(([visit, yes]) => ({ visit, yes })), openOn: 10, bakedOn: 10 });
    game.day = day;
    return statue.bites;
  };
  const bread = { gold: false, stone: false, unveil: true };
  const sizes = [10, 14, 20, 30, 60].map((day) => make(bread, day));
  assert.deepEqual(sizes, [...sizes].sort((one, other) => one - other));
  assert.equal(sizes[0], 0);
  assert.ok(sizes[4] >= 10);
  assert.equal(make({ gold: false, stone: true, unveil: true }, 60), 0);
  assert.ok(make({ gold: true, solid: true, unveil: true }, 60) > 1);
  assert.equal(make({ gold: true, solid: true, unveil: true, thieves: true }, 60), 1);
});

test('the plate fits the answers', () => {
  const { statue, run } = open(4);
  const { plate } = plain(run('STATUE_WORDS'));
  const saved = plain(statue.pack());
  const seen = new Set();
  for (let turn = 0; turn < 256; turn += 1) {
    const answers = ['hand', 'head', 'side', 'nose', 'ground', 'smile', 'gold', 'stone'].map((visit, i) => ({ visit, yes: Boolean(turn & (1 << i)) }));
    statue.unpack({ ...saved, answers });
    const says = statue.plate;
    const [part, { yes }] = Object.entries(plate).filter(([, lines]) => lines.yes).flatMap(([name, lines]) => Object.entries(lines).map(([answer, line]) => [name, { line, yes: answer === 'yes' }])).find(([, { line }]) => says.startsWith(line));
    assert.equal(statue.build[part], yes, says);
    assert.ok(says.endsWith(plate[statue.material]), says);
    assert.ok(says.length <= 110, says);
    seen.add(says);
  }
  assert.ok(seen.size > 20);
});

test('it goes on after the game is opened again', () => {
  const { statue, play } = open(5);
  play(() => true, 30);
  const saved = plain(statue.pack());
  const other = open(6).statue;
  other.unpack({ ...saved, answers: [...saved.answers, { visit: 'nobody', yes: true }], called: 'nobody' });
  assert.deepEqual(plain(other.pack()), { ...saved, called: '' });
  assert.ok(other.heard.every(({ request }) => request.words && request.look));
});

test('the town talks about what can really be seen', () => {
  const { statue, run, game, play } = open(7);
  play((visit) => visit !== 'gold');
  const rows = run('talk').rows;
  const heard = new Set();
  for (let day = statue.openOn + 1; day <= statue.openOn + 20; day += 1) {
    game.day = day;
    assert.ok(rows.has(`town:${statue.talkOfTown}`), statue.talkOfTown);
    heard.add(statue.talkOfTown);
  }
  assert.ok(heard.has('statue-hat') && heard.has('statue-nose') && !heard.has('statue-cap') && !heard.has('statue-bread'));
  game.day = statue.openOn + 40;
  assert.equal(statue.talkOfTown, null);
});

test('in a whole kingdom the two jokes never come on the same day, nobody else has to wait for long, and both come to an end', () => {
  const kingdomOfSeed = openKingdom(8);
  const { kingdom } = kingdomOfSeed;
  let visits = 0;
  while (kingdomOfSeed.day <= 125) { // the small cases put them off a little, and chance decides how often somebody swaps
    const today = [];
    while (!kingdomOfSeed.isDayOver) {
      const { request } = kingdomOfSeed.ask();
      const [, joke] = /^special:(swap|statue):/.exec(request.id) ?? [];
      if (joke) today.push(joke);
      kingdomOfSeed.answer(true);
    }
    assert.ok(today.length <= 1, `${today} on day ${kingdomOfSeed.day}`);
    visits += today.length;
    kingdomOfSeed.sleep({ evening: { gold: 5 } });
  }
  assert.ok(visits >= 20, `only ${visits} visits`);
  assert.ok(kingdom.part('swap').isOver && kingdom.part('statue').isOpen);
});

test('every line fits on the ribbon, on its button and on the plate', () => {
  const { run } = open();
  const { told, buttons, evenings } = plain(run('STATUE_WORDS'));
  Object.values(told).flatMap(Object.values).forEach((line) => assert.ok(line.length <= 86, line));
  Object.values(buttons).flatMap(Object.values).forEach((text) => assert.ok(text.length <= 14, text));
  Object.values(evenings).flat().forEach(([, line]) => assert.ok(line.length <= 110, line));
  assert.deepEqual(Object.keys(told), Object.keys(buttons));
});
