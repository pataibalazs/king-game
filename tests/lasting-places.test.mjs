// Guests who come back, the places that open by themselves, and old kingdoms with people who do not come any more.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { gameFile } from './load-game.mjs';
import { MONDAY, openPage, PLANS, TUESDAY, USUAL_DAY } from './open-page.mjs';

const oldSaves = JSON.parse(readFileSync(gameFile('tests/old-saves.json'), 'utf8'));
const isOfToday = (page, id) => Boolean(page.audience.guestBook.guests.get(id)?.comesToCourt);

async function meetOnFirstDay(id, accepted) {
  const page = await openPage({ answer: (date) => (date === MONDAY ? [id, ...PLANS[MONDAY].filter((other) => other !== id)] : null) });
  const request = page.answer(accepted);
  assert.equal(request.id, id);
  return { page, request };
}

const SOME_GUESTS = ['paloma-daub', 'odo-bigpumpkin', 'chancellor-quillby', 'chestnut', 'fungilina'];

test('after a no a guest asks again with the same words', async () => {
  for (const id of SOME_GUESTS) {
    const { page, request } = await meetOnFirstDay(id, false);
    const { lastPlanned, nextDay } = page.audience.guestBook.planner.history.get(id);
    assert.equal(lastPlanned, 1, `${id} is not away for ever`);
    assert.equal(nextDay, 9);
    assert.equal(page.audience.guestBook.requestOf(id).words, request.words);
  }
});

test('after a yes he goes on with his next visit', async () => {
  for (const id of SOME_GUESTS) {
    const { page } = await meetOnFirstDay(id, true);
    const { visits } = page.audience.guestBook.guests.get(id);
    assert.equal(page.audience.guestBook.requestOf(id).words, visits[1].words, id);
  }
});

test('only the guests of today come', async () => {
  const page = await openPage({ protocol: 'file:' });
  for (let day = 1; day <= 60; day += 1) {
    page.playDay(day % 3 > 0).forEach(({ id }) => assert.ok(isOfToday(page, id), id));
  }
});

test('every place opens by itself on its day, with its news, and only once', async () => {
  const page = await openPage({ protocol: 'file:' });
  const { storybook } = page.audience;
  const days = { ...page.run('PLACE_DAYS') };
  const chapters = page.run('PLACE_CHAPTERS');
  const factsBefore = storybook.facts.size;
  for (let day = 1; day <= 40; day += 1) {
    const opening = Object.keys(days).filter((place) => days[place] === day);
    storybook.takeNews();
    page.audience.openPlacesOf(day);
    page.audience.openPlacesOf(day);
    assert.equal(storybook.news.length, opening.length, `day ${day}`);
  }
  ['harbour-open', 'kitchen-open', 'forest-open', 'inn-open', 'harbour-crane', 'harbour-light'].forEach((fact) => assert.ok(storybook.facts.has(fact), fact));
  assert.equal(Object.keys(days).length, Object.keys(chapters).length);
  assert.ok(storybook.facts.size > factsBefore);
});

test('an old kingdom gets all the places of its day at once', async () => {
  const page = await openPage({ protocol: 'file:' });
  page.audience.openPlacesOf(19);
  const { facts } = page.audience.storybook;
  assert.deepEqual(['harbour-open', 'kitchen-open', 'forest-open', 'inn-open', 'harbour-crane'].map((fact) => facts.has(fact)), [true, true, true, true, false]);
});

// ---- luck, magic and the wedding
const amountsWith = (gold) => ({ gold, bread: 40, wood: 20, people: 10, happiness: 50 });
const requestAt = (page, id, visit) => {
  page.audience.guestBook.planner.history.get(id).visitsDone = visit;
  return page.audience.guestBook.requestOf(id);
};

test('luck is decided with the yes, comes in the evening, and whoever was lucky for good does not come again', async () => {
  const goodDays = { 'granny-purl': 400, 'scarlet-the-pirate': 500 };
  for (const [id, prize] of Object.entries(goodDays)) {
    const page = await openPage({ protocol: 'file:' });
    const { audience } = page;
    let goodCount = 0;
    const rounds = 3000;
    for (let i = 0; i < rounds; i += 1) {
      audience.storybook.facts.delete(`gone-${id}`);
      audience.effects.running = [];
      audience.begin(requestAt(page, id, 0), 1);
      const [{ left, line }] = audience.effects.running;
      assert.ok(line.length > 0);
      const isGood = left.gold === prize;
      if (isGood) goodCount += 1;
      assert.equal(audience.storybook.facts.has(`gone-${id}`), isGood);
      if (!isGood) assert.deepEqual({ ...left }, { happiness: 1 });
    }
    assert.ok(goodCount > rounds * 0.07 && goodCount < rounds * 0.13, `${id}: ${goodCount} of ${rounds}`);
    audience.storybook.facts.add(`gone-${id}`);
    for (let day = 1; day <= 40; day += 1) page.playDay(false).forEach((request) => assert.ok(day === 1 || request.id !== id, `${id} on day ${day}`));
  }
});

test('Sir Evenfall wins on even days and Sir Oddbright on odd ones, always, and the rest is lost', async () => {
  const page = await openPage({ protocol: 'file:' });
  const drawLuck = page.run('drawLuck');
  const wins = { 'sir-evenfall': 0, 'sir-oddbright': 1 };
  Object.entries(wins).forEach(([id, rest]) => {
    const request = requestAt(page, id, 0);
    for (let day = 1; day <= 40; day += 1) {
      const { isGood, change, line, isLast } = drawLuck(request, day);
      assert.equal(isGood, day % 2 === rest, `${id} on day ${day}`);
      assert.equal(change.gold, isGood ? 100 : undefined, `${id} on day ${day}`);
      assert.ok(line.length > 0 && !isLast);
    }
  });
});

test('Brock takes everything, but not more than he can carry, and gives to a king who has nothing', async () => {
  const page = await openPage({ protocol: 'file:' });
  const ready = (gold) => page.run('readyRequest')(requestAt(page, 'griselda-the-witch', 0), 1, amountsWith(gold));
  assert.equal(ready(120).change.gold, -120);
  assert.equal(ready(300).change.gold, -300);
  assert.equal(ready(5000).change.gold, -300);
  assert.match(ready(5000).words, /three hundred/);
  assert.equal(ready(0).change.gold, 10);
  assert.equal(ready(-50).change.gold, 10);
  const lucky = page.run('goodLuckChange')(page.run("LUCK['griselda-the-witch']"), ready(120));
  assert.equal(lucky.gold, 1200);
});

test('the magic lasts for three guests, begins only with a yes, and is kept in the save', async () => {
  const page = await openPage({ protocol: 'file:' });
  const { audience } = page;
  const other = { id: 'chestnut' };
  audience.countMagic(requestAt(page, 'fungilina', 0), false);
  assert.equal(audience.magic, null);
  audience.countMagic(requestAt(page, 'fungilina', 0), true);
  assert.deepEqual({ ...audience.magic }, { effect: 'funky', left: 3 });
  const saved = page.save();
  const again = await openPage({ protocol: 'file:', saved });
  assert.deepEqual({ ...again.audience.magic }, { effect: 'funky', left: 3 });
  audience.countMagic(other, true);
  audience.countMagic(requestAt(page, 'doc-tremor', 0), true);
  assert.deepEqual({ ...audience.magic }, { effect: 'quake', left: 3 }, 'the new one takes the place of the old one');
  [1, 2, 3].forEach(() => audience.countMagic(other, false));
  assert.equal(audience.magic, null);
});

test('after the wedding Isabella does not ask again', async () => {
  const page = await openPage({ protocol: 'file:' });
  const { audience } = page;
  const proposal = requestAt(page, 'florian-holdstill', 4);
  assert.ok(proposal.isWedding);
  assert.equal(audience.isMarried, false);
  audience.begin(proposal, 1);
  assert.equal(audience.isMarried, true);
  for (let day = 1; day <= 30; day += 1) page.playDay(true).forEach(({ id }) => assert.ok(day === 1 || id !== 'florian-holdstill', `day ${day}`));
  assert.equal((await openPage({ protocol: 'file:', saved: page.save() })).audience.isMarried, true);
});

test('kingdoms from before the roles go on: same day, same stock of days, nobody of stories.js, whole days afterwards', async () => {
  for (const saved of oldSaves) {
    const place = `day ${saved.day}, ${saved.decisions} decisions`;
    const page = await openPage({ protocol: 'file:', saved });
    assert.equal(page.day, saved.day);
    const expected = saved.queue.map(({ id }) => id).filter((id) => isOfToday(page, id));
    const stillHere = page.queue.map(({ id }) => id).filter((id) => expected.includes(id));
    const places = page.wanted - saved.decisions;
    assert.deepEqual(stillHere.slice(0, places), expected.slice(0, places), `${place}: the guests in the hall stay`);
    const rest = page.playDay(false);
    assert.equal(saved.decisions + rest.length, Math.max(saved.decisions + 1, USUAL_DAY), place);
    for (let day = 0; day < 25; day += 1) {
      const requests = page.playDay(false);
      assert.equal(requests.length, USUAL_DAY, place);
      requests.forEach(({ id }) => assert.ok(isOfToday(page, id), id));
    }
    const again = await openPage({ protocol: 'file:', saved: page.save() });
    assert.deepEqual(again.queue.map(({ id }) => id), page.queue.map(({ id }) => id));
  }
});

test('old kingdoms opened on a date with a plan get its guests on the next day that begins', async () => {
  for (const saved of oldSaves) {
    const page = await openPage({ date: TUESDAY, saved });
    if (saved.decisions > 0) page.playDay(false);
    const ids = page.playDay(false).map(({ id }) => id);
    const present = PLANS[TUESDAY].filter((id) => ids.includes(id));
    assert.ok(present.length >= PLANS[TUESDAY].length - 1, `day ${saved.day}, ${saved.decisions} decisions: ${ids}`);
    assert.equal(ids.length, PLANS[TUESDAY].length);
  }
});
