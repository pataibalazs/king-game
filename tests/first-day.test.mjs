// The first day of a new kingdom: somebody early brings gold, so everybody sees that a yes can pay as well.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { loadGame } from './load-game.mjs';
import { MONDAY, openPage } from './open-page.mjs';
import { alwaysYes, seededRandom, TestKingdom } from './realm/kingdom.mjs';

const PAYERS = ['bertha-sudds']; // of the guests of today only she pays with her first visit
const KINGDOMS = 300;

const world = { chance: seededRandom(5) };
const run = loadGame({ last: 'src/audience.js', without: ['src/day-plan.js', 'src/sound.js'], world, before: 'Math.random = chance;' });
const roleOf = (id) => run('GUEST_ROLES')[id];
const firstDays = Array.from({ length: KINGDOMS }, () => {
  const requests = Array.from(run('new GuestBook()').requests); // an array of this file, not of the game
  return requests.map(({ id, change }) => ({ id, gold: change.gold ?? 0 }));
});
const isPayer = ({ id }) => PAYERS.includes(id);

test('one of the guests two to four brings 30 to 100 gold in every new kingdom', () => {
  firstDays.forEach((day) => {
    const early = day.slice(1, 4);
    const payers = early.filter(({ gold }) => gold >= 30 && gold <= 100);
    assert.ok(payers.some(isPayer), day.map(({ id }) => id).join(' '));
  });
});

test('she comes on all three places, and the day is mixed as always', () => {
  [1, 2, 3].forEach((place) => {
    const count = firstDays.filter((day) => isPayer(day[place])).length;
    assert.ok(count > KINGDOMS / 6, `place ${place}: ${count}`);
  });
  firstDays.forEach((day) => {
    const ids = day.map(({ id }) => id);
    const roles = Array.from(ids, roleOf).sort();
    assert.equal(new Set(ids).size, 7);
    assert.deepEqual(roles, ['funny', 'funny', 'funny', 'trade', 'villager', 'villager', 'villager']);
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
    assert.ok(atOnce + later >= 30, `kingdom ${seed}: ${atOnce} at once and ${later} later`);
  }
});

test('a first day that somebody has planned stays as it was planned', async () => {
  const guests = ['goldie-the-wish-fish', 'paloma-daub', 'fungilina', 'chestnut', 'odo-bigpumpkin', 'bertha-sudds', 'doc-tremor'];
  const page = await openPage({ date: MONDAY, answer: () => guests });
  assert.deepEqual(page.guestsOf(page.playDay()), guests);
});
