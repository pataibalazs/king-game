// The first day of a new kingdom: somebody early brings gold, so everybody sees that a yes can pay as well.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { loadGame } from './load-game.mjs';
import { MONDAY, openPage } from './open-page.mjs';
import { alwaysYes, seededRandom, TestKingdom } from './realm/kingdom.mjs';

const PAYERS = ['big-otto-the-butcher', 'bishop-barnabas', 'nell-turnipseed', 'poppy-the-baker', 'sister-philippa'];
const KINGDOMS = 300;

const world = { chance: seededRandom(5) };
const run = loadGame({ last: 'src/audience.js', without: ['src/day-plan.js', 'src/sound.js'], world, before: 'Math.random = chance;' });
const roleOf = (id) => run('GUEST_ROLES')[id];
const firstDays = Array.from({ length: KINGDOMS }, () => {
  const requests = Array.from(run('new GuestBook()').requests); // an array of this file, not of the game
  return requests.map(({ id, change }) => ({ id, gold: change.gold ?? 0 }));
});
const isPayer = ({ id }) => PAYERS.includes(id);

test('one of the guests two to four brings 50 to 100 gold in every new kingdom', () => {
  firstDays.forEach((day) => {
    const early = day.slice(1, 4);
    const payers = early.filter(({ gold }) => gold >= 50 && gold <= 100);
    assert.ok(payers.some(isPayer), day.map(({ id }) => id).join(' '));
  });
});

test('all five of them come, on all three places, and the day is mixed as always', () => {
  const chosen = firstDays.map((day) => day.slice(1, 4).find(isPayer).id);
  assert.deepEqual([...new Set(chosen)].sort(), PAYERS);
  [1, 2, 3].forEach((place) => {
    const count = firstDays.filter((day) => isPayer(day[place])).length;
    assert.ok(count > KINGDOMS / 6, `place ${place}: ${count}`);
  });
  firstDays.forEach((day) => {
    const ids = day.map(({ id }) => id);
    const roles = Array.from(ids, roleOf).sort();
    assert.equal(new Set(ids).size, 7);
    assert.deepEqual(roles, ['funny', 'funny', 'lasting', 'trade', 'trade', 'villager', 'villager']);
    assert.notEqual(roleOf(ids[0]), 'lasting');
  });
});

test('a yes to him is possible, also after a yes to everybody before', () => {
  for (let seed = 1; seed <= 60; seed += 1) {
    const kingdom = new TestKingdom({ seed });
    const seen = kingdom.playDay(alwaysYes);
    const payer = seen.slice(1, 4).find(({ request }) => isPayer(request));
    assert.ok(payer.accepted, `kingdom ${seed}`);
    const atOnce = payer.after.gold - payer.before.gold;
    const later = payer.later?.left.gold ?? 0;
    assert.ok(atOnce + later >= 50, `kingdom ${seed}: ${atOnce} at once and ${later} later`);
  }
});

test('a first day that somebody has planned stays as it was planned', async () => {
  const guests = ['magnifico', 'lady-lilac', 'professor-inky', 'farmer-gus', 'queen-mimi-the-small', 'bertha-sudds', 'norbert-nodd'];
  const page = await openPage({ date: MONDAY, answer: () => guests });
  assert.deepEqual(page.guestsOf(page.playDay()), guests);
});
