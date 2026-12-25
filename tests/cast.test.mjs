// Who of the regulars comes: a few at a time, soon enough that the king still knows them, and others in every kingdom.
import './without-founders.mjs';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test } from 'node:test';

const { openKingdom, seeded } = createRequire(import.meta.url)('../tools/balance/court.js');
const ROGUES = ['compound', 'vesper', 'pinch', 'crabbe', 'magpie', 'hollow', 'glove', 'velvet', 'balm', 'jory'];
const DAYS = 40;

// Plays a kingdom. Returns who came on which days, and the most that told their story at the same time.
function play(seed) {
  const kingdom = openKingdom(seed);
  const regulars = kingdom.kingdom.part('regulars');
  const chance = seeded(seed * 17);
  const comings = new Map();
  let [mostAtOnce, mostRogues] = [0, 0];
  while (kingdom.day <= DAYS) {
    while (!kingdom.isDayOver) {
      const { request, canPay } = kingdom.ask();
      const [, who] = /^special:regular:([a-z]+)-/.exec(request.id) ?? [];
      if (who) comings.set(who, [...(comings.get(who) ?? []), kingdom.day]);
      kingdom.answer(request.isForced || (canPay && chance() < 0.45));
    }
    const telling = Object.keys(regulars.people).filter((who) => regulars.isTelling(who));
    mostAtOnce = Math.max(mostAtOnce, telling.length);
    mostRogues = Math.max(mostRogues, telling.filter((who) => ROGUES.includes(who)).length);
    kingdom.sleep({ evening: { gold: 5 } });
  }
  return { comings, mostAtOnce, mostRogues };
}
const games = [1, 2, 3, 4].map(play);

test('only a few tell their story at the same time, and only some of them are rogues', () => {
  games.forEach(({ mostAtOnce, mostRogues }) => {
    assert.ok(mostAtOnce <= 9, String(mostAtOnce)); // one more when somebody comes back from a long journey, and one more while the long stories take their places
    assert.ok(mostRogues <= 3, String(mostRogues));
  });
});

test('whoever tells his story comes back within a week, and tells most of it', () => {
  // of all kingdoms together: in one of 24 the middle one is eight days, only by chance
  const gaps = games.flatMap(({ comings }) => [...comings.values()].flatMap((days) => days.slice(1, 6).map((day, i) => day - days[i]))).sort((a, b) => a - b);
  assert.ok(gaps[Math.floor(gaps.length / 2)] <= 7, String(gaps));
  games.forEach(({ comings }) => {
    assert.ok([...comings.values()].filter((days) => days.length >= 5).length >= 3);
  });
});

test('every kingdom has other people in it', () => {
  const casts = games.map(({ comings }) => [...comings.keys()]);
  assert.ok(new Set(casts.flat()).size >= 14, String(new Set(casts.flat()).size));
  casts.forEach((cast) => assert.ok(cast.length <= 16, String(cast)));
});

test('whoever comes again can be looked up: what he asked, and what the king said', () => {
  const kingdom = openKingdom(3);
  const soFar = kingdom.kingdom.part('so-far');
  const [first, second] = ['loan-1', 'interest-1'].map((visit) => kingdom.run(`specials.requestOf({ id: 'special:regular:compound-${visit}' })`));
  soFar.answered(first, true);
  soFar.answered(second, false);
  soFar.answered(kingdom.run(`courtScales.weigh({ id: 'gwen-goosegirl', words: '' }, 'gwen-goosegirl#0')`), true);
  assert.deepEqual([...soFar.visitsOf(first.rowId)].map(([, , answer]) => answer).join(''), 'yn');
  assert.equal(soFar.visitsOf('gwen-goosegirl#1').length, 1);
  assert.equal(soFar.visitsOf('saga-cat').length, 0, 'the stories have a list of their own');
  const saved = JSON.parse(JSON.stringify(soFar.pack()));
  soFar.unpack({ visits: [] });
  soFar.unpack(saved);
  assert.equal(soFar.visitsOf(first.rowId).length, 2);
});
