// The guests of a date in the game itself: first days, late answers, unknown people, midnight and saved kingdoms.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { loadGame } from './load-game.mjs';

const QUEUE_LENGTH = 6;
const { STORY_PLACES, USUAL_DAY } = loadGame({ without: ['src/day-plan.js'] })(`{
  const { plain, odd } = GUESTS_A_DAY;
  ({ STORY_PLACES: STORY_SLOTS.length, USUAL_DAY: plain + odd + STORY_SLOTS.length });
}`);
const MONDAY = '2026-05-04';
const TUESDAY = '2026-05-05';
const PLANS = {
  [MONDAY]: ['big-otto-the-butcher', 'tib-and-tab', 'sir-pip-of-the-pot', 'lina-gallop', 'toby-tadpole'],
  [TUESDAY]: ['magnifico', 'lady-lilac', 'professor-inky', 'farmer-gus', 'queen-mimi-the-small'],
};
// Every "new Date()" of the game shows the date of the test.
const CLOCK = `{
  const RealDate = Date;
  Date = class extends RealDate {
    constructor(...parts) {
      super(...(parts.length > 0 ? parts : [clock.date + 'T12:00:00']));
    }
  };
}`;
const pause = (milliseconds) => new Promise((resolve) => { setTimeout(resolve, milliseconds); });

function memoryStorage(entries = {}) {
  const stored = new Map(Object.entries(entries));
  return {
    getItem: (key) => stored.get(key) ?? null,
    setItem: (key, value) => stored.set(key, String(value)),
    removeItem: (key) => stored.delete(key),
  };
}

// One opened page: the scripts up to save.js, a clock, and a server that answers with "answer(date)".
async function openPage({ date = MONDAY, storage = memoryStorage(), answer = (asked) => PLANS[asked] ?? null, delay = 0, protocol = 'https:', saved = null } = {}) {
  const asked = [];
  const clock = { date };
  const fetch = async (address) => {
    const wanted = new URL(address, 'https://game.test').searchParams.get('date');
    asked.push(wanted);
    await pause(delay);
    const guests = answer(wanted);
    return { ok: true, json: async () => ({ date: wanted, guests }) };
  };
  const world = { fetch, localStorage: storage, location: { protocol }, clock };
  const run = loadGame({ last: 'src/save.js', without: ['src/sound.js', 'src/economy.js'], more: ['src/ships.js'], world, before: CLOCK });
  const loaded = performance.now();
  await run('dayPlanOpened');
  const waited = performance.now() - loaded;
  const page = new Page(run, saved);
  return Object.assign(page, { asked, waited, storage, clock });
}

// Plays like game.js and visitors.js, only without drawing.
class Page {
  constructor(run, saved) {
    this.audience = run('new Audience()');
    this.run = run;
    this.day = saved?.day ?? 1;
    this.decisions = saved?.decisions ?? 0;
    if (saved) {
      assert.ok(run('isKingdom')(saved), 'the save is accepted');
      run('unpackAudience')(this.audience, saved);
    }
    this.queue = [];
    while (this.queue.length < QUEUE_LENGTH) this.callNext();
    this.wanted = this.audience.countOf(this.day);
  }

  callNext() {
    const present = this.queue.map(({ name }) => name);
    const request = this.audience.next(present);
    assert.ok(request.words, 'everybody has something to say');
    assert.ok(!present.includes(request.name), `${request.name} stands in the hall twice`);
    this.queue.push(request);
  }

  answer(accepted = true) {
    const [request] = this.queue;
    this.decisions += 1;
    this.audience.record(request, this.day, accepted, this.decisions);
    this.queue.shift();
    this.callNext();
    return request;
  }

  sleep() {
    assert.equal(this.decisions, this.wanted);
    this.day += 1;
    this.decisions = 0;
    this.wanted = this.audience.countOf(this.day);
  }

  // Returns the requests of the rest of this day. A yes can bring one more guest a day, a no never does.
  playDay(accepted = true) {
    const requests = [];
    while (this.decisions < this.wanted) requests.push(this.answer(accepted));
    this.sleep();
    return requests;
  }

  save() {
    const { audience, day, decisions } = this;
    const stock = { gold: 1, bread: 1, wood: 1, people: 1 };
    const levels = { sails: 0, hold: 0, chest: 0 };
    const kingdom = {
      version: this.run('SAVE_VERSION'), savedAt: 1, day, decisions, stock, morning: stock, known: [], shown: [],
      ...this.run('packAudience')(audience, this.queue),
      fleet: { ships: [], levels, hasMaster: false, gold: 0, worms: 0, wormDay: 0 }, paid: { kitchen: 0, forest: 0, inn: 0 },
    };
    return JSON.parse(JSON.stringify(kingdom));
  }

  guestsOf(requests) {
    const { guests } = this.audience.guestBook;
    return requests.map(({ id }) => id).filter((id) => guests.has(id));
  }
}

test('the first day of a new kingdom has the guests of the date, in their order', async () => {
  const page = await openPage();
  const day = page.playDay();
  assert.equal(day.length, PLANS[MONDAY].length + STORY_PLACES);
  assert.deepEqual(page.guestsOf(day), PLANS[MONDAY]);
  assert.deepEqual(page.asked, [MONDAY, TUESDAY]);
});

test('further days on the same date come by chance', async () => {
  const page = await openPage();
  page.playDay();
  for (let day = 2; day < 12; day += 1) {
    const requests = page.playDay(false);
    assert.equal(requests.length, USUAL_DAY);
    assert.notDeepEqual(page.guestsOf(requests), PLANS[MONDAY]);
  }
});

test('no plan, no server, a broken answer or a page from a file: chance decides', async () => {
  const pages = [
    await openPage({ answer: () => null }),
    await openPage({ answer: () => { throw new Error('offline'); } }),
    await openPage({ answer: () => 'nonsense' }),
    await openPage({ answer: () => [5, null, 'UPPER CASE', '<b>'] }),
    await openPage({ protocol: 'file:' }),
  ];
  pages.forEach((page) => {
    assert.equal(page.audience.guestBook.planDate, '');
    for (let day = 1; day < 10; day += 1) assert.equal(page.playDay(false).length, USUAL_DAY);
  });
  assert.deepEqual(pages.at(-1).asked, []);
});

test('unknown people are left out, and a day with nobody else is no plan', async () => {
  const mixed = await openPage({ answer: () => ['the-man-in-the-moon', 'magnifico', 'magnifico', 'ben-the-carpenter'] });
  const day = mixed.playDay(false);
  assert.deepEqual(mixed.guestsOf(day), ['magnifico', 'ben-the-carpenter']);
  assert.equal(day.length, 2 + STORY_PLACES);
  assert.equal(mixed.playDay(false).length, USUAL_DAY);
  const strange = await openPage({ answer: () => ['the-man-in-the-moon'] });
  assert.equal(strange.playDay(false).length, USUAL_DAY);
});

test('days of one or of twelve people work', async () => {
  const everybody = await openPage();
  const ids = [...everybody.audience.guestBook.guests.keys()].filter((id) => id !== 'marnie-the-fishwife');
  for (const count of [1, 2, 3, 8, 12]) {
    const planned = ids.slice(count, count * 2);
    const page = await openPage({ answer: (date) => (date === MONDAY ? planned : null) });
    const day = page.playDay(false);
    assert.equal(day.length, count + STORY_PLACES);
    assert.deepEqual(page.guestsOf(day), planned);
    for (let next = 2; next < 8; next += 1) assert.equal(page.playDay(false).length, USUAL_DAY);
  }
});

test('a late answer changes nobody in the hall and is used for the next day that is planned', async () => {
  const page = await openPage({ delay: 1000 });
  assert.ok(page.waited > 700 && page.waited < 950, `waited ${page.waited}`);
  const before = page.queue.map(({ id }) => id);
  await pause(400);
  assert.deepEqual(page.queue.map(({ id }) => id), before);
  assert.notDeepEqual(page.guestsOf(page.playDay()), PLANS[MONDAY]);
  const second = page.guestsOf(page.playDay());
  assert.deepEqual(second.filter((id) => PLANS[MONDAY].includes(id)).sort(), [...PLANS[MONDAY]].sort());
});

test('the plan of tomorrow is kept, so the next date works without a network', async () => {
  const monday = await openPage();
  await pause(20);
  const offline = () => { throw new Error('offline'); };
  const tuesday = await openPage({ date: TUESDAY, storage: monday.storage, answer: offline });
  assert.deepEqual(tuesday.guestsOf(tuesday.playDay()), PLANS[TUESDAY]);
});

test('a change since yesterday wins over what was kept; on the same date nothing is waited for', async () => {
  const monday = await openPage();
  await pause(20);
  const changed = ['farmer-gus', 'magnifico'];
  const tuesday = await openPage({ date: TUESDAY, storage: monday.storage, answer: () => changed });
  assert.deepEqual(tuesday.guestsOf(tuesday.playDay()), changed);
  const again = await openPage({ date: TUESDAY, storage: monday.storage, delay: 500 });
  assert.ok(again.waited < 100, `waited ${again.waited}`);
});

// A kingdom that is closed at any moment on Monday and opened on Tuesday.
test('the next day that begins on another date gets the guests of that date, wherever the kingdom was closed', async () => {
  for (let decisions = 0; decisions <= USUAL_DAY; decisions += 1) {
    for (let round = 0; round < 6; round += 1) {
      const monday = await openPage();
      monday.playDay();
      monday.playDay();
      for (let i = 0; i < Math.min(decisions, monday.wanted); i += 1) monday.answer(i % 2 === 0);
      const saved = monday.save();
      const restOfDay = decisions === 0 ? [] : monday.queue.slice(0, monday.wanted - decisions).map(({ id }) => id);
      const storyPeople = monday.queue.slice(decisions === 0 ? 0 : monday.wanted - decisions).filter(({ id }) => monday.audience.storybook.chapters.has(id));
      const tuesday = await openPage({ date: TUESDAY, saved });
      const rest = decisions > 0 ? tuesday.playDay() : [];
      if (decisions > 0) {
        assert.deepEqual(rest.slice(0, restOfDay.length).map(({ id }) => id), restOfDay, 'today goes on as it was');
      }
      const next = tuesday.playDay();
      const guests = tuesday.guestsOf(next);
      const missing = PLANS[TUESDAY].filter((id) => !guests.includes(id));
      const wasHereJustNow = (id) => rest.some((request) => request.id === id); // nobody stands in the hall twice
      assert.equal(next.length, USUAL_DAY);
      assert.ok(missing.every(wasHereJustNow), `closed after ${decisions}: ${guests}`);
      if (rest.length === 0) assert.deepEqual(guests, PLANS[TUESDAY]);
      const { waiting, toldAt, later } = tuesday.audience.storybook;
      storyPeople.forEach(({ id }) => {
        const isHere = tuesday.queue.some((request) => request.id === id);
        const isWaiting = waiting.some((chapter) => chapter.id === id) || later.some(({ chapter }) => chapter.id === id);
        const isTold = [...toldAt.keys()].some((chapter) => chapter.id === id);
        assert.ok(isHere || isWaiting || isTold, `the chapter ${id} got lost`);
      });
    }
  }
});

test('opened again on the same date, a day that has its guests keeps them', async () => {
  const page = await openPage();
  page.answer();
  page.answer();
  page.answer();
  const waiting = page.queue.map(({ id, words }) => [id, words]);
  const again = await openPage({ saved: page.save() });
  assert.deepEqual(again.queue.map(({ id, words }) => [id, words]), waiting);
  again.playDay();
  assert.notDeepEqual(again.guestsOf(again.playDay()), PLANS[MONDAY]);
});

test('an old save without the new field is accepted, and its next day gets the guests of the date', async () => {
  const old = await openPage({ protocol: 'file:' });
  old.playDay();
  old.answer();
  const saved = old.save();
  delete saved.guests.planDate;
  const page = await openPage({ saved });
  page.playDay();
  const planned = page.guestsOf(page.playDay()).filter((id) => PLANS[MONDAY].includes(id));
  assert.equal(planned.length, 5);
  const withoutServer = await openPage({ saved, protocol: 'file:' });
  assert.deepEqual(withoutServer.queue.map(({ id }) => id), old.queue.map(({ id }) => id));
});

test('somebody who has been here says his next words, and one whose story is over still works', async () => {
  const id = 'big-otto-the-butcher';
  const page = await openPage({ answer: () => null });
  const { guestBook } = page.audience;
  const { visits } = guestBook.guests.get(id);
  guestBook.planner.record(id, 1, true);
  Object.assign(guestBook.planner.history.get('magnifico'), { visitsDone: 1, isFinished: true, lastPlanned: 99999 });
  while (page.guestsOf(page.playDay()).includes(id)); // until he is not in the hall
  const visitsDone = guestBook.planner.history.get(id).visitsDone;
  const tuesday = await openPage({ date: TUESDAY, saved: page.save(), answer: () => [id, 'magnifico'] });
  const day = tuesday.playDay();
  assert.deepEqual(tuesday.guestsOf(day), [id, 'magnifico']);
  const expected = tuesday.audience.guestBook.guests.get(id).visits[visitsDone < visits.length ? visitsDone : 1 + ((visitsDone - 1) % (visits.length - 1))];
  assert.equal(day.find((request) => request.id === id).words, expected.words);
  assert.equal(tuesday.audience.guestBook.planner.history.get('magnifico').lastPlanned, 99999, 'he still never comes by chance');
});

test('past midnight in an open game: the next day that is planned uses the new date', async () => {
  const page = await openPage();
  page.playDay();
  await pause(20);
  page.answer();
  page.clock.date = TUESDAY;
  page.playDay();
  const planned = page.guestsOf(page.playDay()).filter((id) => PLANS[TUESDAY].includes(id));
  assert.equal(planned.length, 5);
});
