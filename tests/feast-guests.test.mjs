// Five guests know the king from a feast: the egg, the starter, the anchor, the leaf pile and the glove. They wait until the
// feast of their season was held for the first time.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

const { openKingdom } = createRequire(import.meta.url)('../tools/balance/court.js');
const FEASTS = { spring: 5, summer: 11, autumn: 17, winter: 23 };

test('the first feast of every season opens the door for the guests who know the king from there', () => {
  Object.entries(FEASTS).forEach(([season, day]) => {
    const { kingdom, game } = openKingdom(1);
    const seasons = kingdom.part('seasons');
    const hold = (choice) => {
      game.day = day;
      Object.assign(seasons, { feastDay: day, feastChoice: choice, feastPaid: false });
      kingdom.tell('evening', day);
      game.day = day + 1;
      kingdom.tell('morning', day + 1);
    };
    hold(0);
    assert.ok(!kingdom.has(`feast-${season}`), `${season}: the king did not choose anything`);
    hold(1);
    Object.keys(FEASTS).forEach((name) => assert.equal(kingdom.has(`feast-${name}`), name === season, `${season}: ${name}`));
  });
});
