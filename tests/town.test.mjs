// The town needs more people than before December 25, 2026, but nobody loses a house because of it.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { gameFile, loadGame } from './load-game.mjs';

const run = loadGame({ last: 'src/save.js', without: ['src/day-plan.js', 'src/sound.js'] });
const { townFor, townPeopleFromOldScale, withTown, isKingdom, LEVEL_STARTS } = run('({ townFor, townPeopleFromOldScale, withTown, isKingdom, LEVEL_STARTS })');
const OLD_STARTS = [0, 20, 50, 100, 200];
const [oldSave] = JSON.parse(readFileSync(gameFile('tests/old-saves.json'), 'utf8'));

function oldTownFor(people) {
  const today = LEVEL_STARTS.people;
  LEVEL_STARTS.people = OLD_STARTS;
  const buildings = townFor(people);
  LEVEL_STARTS.people = today;
  return buildings.map(({ id }) => id);
}

test('every town of the older game keeps all its houses', () => {
  for (let people = 0; people <= 1000; people += 1) {
    const before = oldTownFor(people);
    const sameTownToday = townPeopleFromOldScale(people);
    const now = townFor(sameTownToday).map(({ id }) => id);
    const lost = before.filter((id) => !now.includes(id));
    assert.equal(lost.length, 0, `${people} people lose ${lost}`);
    assert.ok(Number.isInteger(sameTownToday));
    assert.ok(now.length - before.length <= 1, `${people} people: ${now.length - before.length} new houses`);
  }
});

test('the least town is noted once when an older kingdom opens, for the most people it shows', () => {
  const withPeople = (morning, stock) => ({ ...oldSave, morning: { ...oldSave.morning, people: morning }, stock: { ...oldSave.stock, people: stock } });
  assert.equal(withTown(withPeople(100, 90)).leastTown, 330);
  assert.equal(withTown(withPeople(90, 100)).leastTown, 330);
  assert.equal(withTown(withPeople(5000, 5000)).leastTown, 900);
  const known = { ...withPeople(100, 100), leastTown: 0 };
  assert.equal(withTown(known).leastTown, 0);
});

test('a save may have a least town, but only a whole number', () => {
  assert.ok(isKingdom(oldSave));
  assert.ok(isKingdom({ ...oldSave, leastTown: 330 }));
  [-1, 1.5, '330', null].forEach((leastTown) => assert.ok(!isKingdom({ ...oldSave, leastTown }), String(leastTown)));
});
