// The long stories keep their places in the day, also when clubs, names and rumours bring somebody of their own.
import './without-founders.mjs';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test } from 'node:test';

const { openKingdom, seeded } = createRequire(import.meta.url)('../tools/balance/court.js');
const DAYS = 40;
const KINGDOMS = 6;

test('a guest who has lost his place does not take that of a long story', () => {
  const told = { stories: 0, guests: 0 };
  for (let seed = 1; seed <= KINGDOMS; seed += 1) {
    const opened = openKingdom(seed);
    const chance = seeded(seed * 17);
    const { storybook, guestBook } = opened.game.audience;
    while (opened.day <= DAYS) {
      while (!opened.isDayOver) {
        const { request, canPay } = opened.ask();
        if (storybook.chapters.has(request.id)) told.stories += 1;
        else if (guestBook.guests.has(request.id)) told.guests += 1;
        opened.answer(request.isForced || (canPay && chance() < 0.45));
      }
      opened.sleep({ evening: { gold: 5 } });
      const waiting = guestBook.requests.length;
      assert.ok(waiting <= 8, `${waiting} guests wait on day ${opened.day}`);
    }
  }
  assert.ok(told.stories / KINGDOMS >= 15, `${told.stories} chapters in ${KINGDOMS} kingdoms`);
  // The clubs, the builders of the town and the countries around have some of their places, see OWN_PLACES in src/audience.js.
  assert.ok(told.guests / KINGDOMS >= 24, `${told.guests} guests in ${KINGDOMS} kingdoms`);
});
