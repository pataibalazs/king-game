// The ranking has to know how fast somebody can play at best, otherwise it leaves out honest players who tap quickly.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { FASTEST } from '../../lib/ranking-rules.mjs';
import { options, useBrowser } from './realm-page.mjs';

const hall = useBrowser();
// A player who taps in every single frame and answers at once. The clock is that of the game. "gaps" are the seconds from one
// answer to the next, "nights" those with a night between them, and "halves" from the last answer to the new day. Whoever asks
// several times is counted once, see countAnswer() in src/game.js. Windows that wait for the player only make him slower.
const PLAY = `(() => {
  windowQueue.holds = () => false;
  Object.assign(game.outcome, { bringChest: () => false, holds: () => false });
  kingdom.part('pocket').win = () => null;
  if (kingdom.part('night-events')) kingdom.part('night-events').holds = () => false;
  const FRAME = 1 / 60;
  const DAYS = 15;
  const lastDay = game.day + DAYS;
  const found = { gaps: [], nights: [], halves: [] };
  let seconds = 0;
  let answered = null;
  while (game.day < lastDay && seconds < 3000) {
    if (game.state === 'asking') {
      const isCounted = !game.queue.first.request.isStep;
      if (answered && isCounted) found[answered.day === game.day ? 'gaps' : 'nights'].push(seconds - answered.seconds);
      if (isCounted) answered = { day: game.day, seconds };
      game.answer(game.choice.canAccept);
    } else if (game.state === 'news') game.skipNews();
    else if (game.state === 'summary') game.goToSleep();
    else game.hurry();
    const { day } = game;
    places.update(FRAME);
    seconds += FRAME;
    if (game.day > day) found.halves.push(seconds - answered.seconds);
  }
  const shortest = Object.entries(found).map(([name, times]) => [name, Math.min(...times)]);
  return { day: game.day, lastDay, ...Object.fromEntries(shortest) };
})()`;

test('nobody can play faster than the ranking believes', options, async () => {
  const tab = await hall.open();
  const { day, lastDay, gaps, nights, halves } = await tab.run(PLAY);
  assert.equal(day, lastDay);
  assert.ok(gaps >= FASTEST.answer, `${gaps} seconds from one answer to the next`);
  assert.ok(nights >= FASTEST.night + FASTEST.answer, `${nights} seconds over the night`);
  assert.ok(halves >= FASTEST.night - FASTEST.half, `${halves} seconds from the last answer to the new day`);
  assert.ok(gaps < 2 * FASTEST.answer && nights < 2 * FASTEST.night, 'the numbers of the ranking are not much too small either');
});
