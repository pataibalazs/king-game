// The first eight people without their chapters in stories.js, the places that lasting guests open, and old kingdoms.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { gameFile } from './load-game.mjs';
import { MONDAY, openPage, PLANS, TUESDAY, USUAL_DAY } from './open-page.mjs';

const FIRST_EIGHT = ['ben-the-carpenter', 'henny-penny', 'lady-lilac', 'brother-ambrose', 'farmer-gus', 'poppy-the-baker', 'robin-the-bard', 'woody-the-woodcutter'];
const oldSaves = JSON.parse(readFileSync(gameFile('tests/old-saves.json'), 'utf8'));

// Gives a visit an effect before the guest book is made; index 0 is the first visit.
// "isAlone": nobody else has an effect.
const NO_EFFECTS = "Object.values(STORIES).forEach((story) => [story, ...story.later].forEach((visit) => { visit.effect = ''; }));";
function withEffects(effects, { isAlone = false } = {}) {
  const lines = effects.map(([id, index, effect]) => {
    const visit = index === 0 ? `STORIES['${id}']` : `STORIES['${id}'].later[${index - 1}]`;
    return `${visit}.effect = '${effect}';`;
  });
  const begin = isAlone ? [NO_EFFECTS] : [];
  return { 'src/quests/stories.js': [...begin, ...lines].join('\n') };
}

async function meetOnFirstDay(id, accepted, after = {}) {
  const page = await openPage({ answer: (date) => (date === MONDAY ? [id, 'big-otto-the-butcher'] : null), after });
  const request = page.answer(accepted);
  assert.equal(request.id, id);
  return { page, request };
}

test('the first eight ask again 8 days after a no, with the same words', async () => {
  for (const id of FIRST_EIGHT) {
    const { page, request } = await meetOnFirstDay(id, false);
    const { planner } = page.audience.guestBook;
    const { lastPlanned, nextDay } = planner.history.get(id);
    assert.equal(lastPlanned, 1, `${id} is not away for ever`);
    assert.equal(nextDay, 9);
    assert.ok(!planner.isDue(id, 8), `${id} comes too early`);
    assert.ok(planner.isDue(id, 9), `${id} does not come again`);
    assert.equal(page.audience.guestBook.requestOf(id).words, request.words);
  }
});

test('the first eight go on with their next visit after a yes', async () => {
  for (const id of FIRST_EIGHT) {
    const { page } = await meetOnFirstDay(id, true);
    const { planner, guests } = page.audience.guestBook;
    const { days, visits } = guests.get(id);
    assert.ok(planner.isDue(id, 1 + days), id);
    const next = page.audience.guestBook.requestOf(id);
    assert.ok(visits.slice(1).some(({ words }) => words === next.words), `${id} says something new`);
  }
});

test('the first eight really come back: in long kingdoms each of them is seen again, after a no and after a yes', async () => {
  for (const accepted of [true, false]) {
    const visits = new Map(FIRST_EIGHT.map((id) => [id, []]));
    for (let round = 0; round < 6; round += 1) {
      const page = await openPage({ protocol: 'file:' });
      for (let day = 1; day <= 90; day += 1) {
        page.playDay(accepted).forEach(({ id }) => visits.get(id)?.push(`${round}`));
      }
    }
    visits.forEach((rounds, id) => {
      const isAgain = rounds.some((round, i) => rounds.indexOf(round) !== i);
      const isOneTimeOnly = accepted && id === 'woody-the-woodcutter'; // he opens the forest and is done, when goods says so
      assert.ok(isAgain || isOneTimeOnly, `${id} never came again after a ${accepted ? 'yes' : 'no'}`);
    });
  }
});

test('nobody of stories.js comes, and no villager with a job', async () => {
  const page = await openPage({ protocol: 'file:' });
  const { guests } = page.audience.guestBook;
  for (let day = 1; day <= 40; day += 1) {
    page.playDay(day % 3 > 0).forEach(({ id }) => assert.ok(guests.has(id), id));
  }
});

test('a yes opens the place, with its news, and only once', async () => {
  const places = {
    pier: ['harbour-open', /harbour/], kitchen: ['kitchen-open', /kitchen/], forest: ['forest-open', /forest/], inn: ['inn-open', /inn/],
  };
  for (const [effect, [fact, news]] of Object.entries(places)) {
    const after = withEffects([['gaston-bigladle', 0, effect]]);
    const { page } = await meetOnFirstDay('gaston-bigladle', true, after);
    const { storybook } = page.audience;
    assert.ok(storybook.facts.has(fact), effect);
    assert.equal(storybook.news.filter((line) => news.test(line)).length, 1, effect);
    storybook.settle(page.run('PLACE_CHAPTERS')[effect]);
    assert.equal(storybook.news.filter((line) => news.test(line)).length, 1, `${effect} is told twice`);
    const refused = await meetOnFirstDay('gaston-bigladle', false, after);
    assert.ok(!refused.page.audience.storybook.facts.has(fact), `${effect} after a no`);
  }
});

test('the crane and the lighthouse are only offered when the harbour is open', async () => {
  const after = withEffects([['gaston-bigladle', 0, 'crane'], ['hattie-brimble', 0, 'lighthouse']], { isAlone: true });
  const planned = ['gaston-bigladle', 'hattie-brimble', 'big-otto-the-butcher'];
  const answer = (date) => (date === MONDAY ? planned : null);
  const closed = await openPage({ answer, after });
  for (let day = 1; day <= 40; day += 1) {
    const ids = closed.playDay().map(({ id }) => id);
    assert.ok(!ids.includes('gaston-bigladle') && !ids.includes('hattie-brimble'), `day ${day}, also when a date has them`);
    if (day === 1) assert.equal(ids.length, planned.length, 'somebody else comes for them');
  }
  const open = await openPage({ protocol: 'file:', after });
  open.audience.storybook.settle('harbour-plans');
  const seen = new Set();
  for (let day = 1; day <= 120; day += 1) open.playDay().forEach(({ id }) => seen.add(id));
  assert.ok(seen.has('gaston-bigladle') && seen.has('hattie-brimble'));
  assert.ok(open.audience.storybook.facts.has('harbour-crane') && open.audience.storybook.facts.has('harbour-light'));
});

test('kingdoms from before the roles go on: same day, same stock of days, nobody of stories.js, whole days afterwards', async () => {
  for (const saved of oldSaves) {
    const place = `day ${saved.day}, ${saved.decisions} decisions`;
    const page = await openPage({ protocol: 'file:', saved });
    const { guests } = page.audience.guestBook;
    const extra = Math.max(0, saved.guests.mix.odd - 3);
    assert.equal(page.day, saved.day);
    const expected = saved.queue.map(({ id }) => id).filter((id) => guests.has(id));
    const stillHere = page.queue.map(({ id }) => id).filter((id) => expected.includes(id));
    const places = page.wanted - saved.decisions;
    assert.deepEqual(stillHere.slice(0, places), expected.slice(0, places), `${place}: the guests in the hall stay`);
    const rest = page.playDay(false);
    assert.equal(saved.decisions + rest.length, Math.max(saved.decisions + 1, USUAL_DAY + extra), place);
    for (let day = 0; day < 25; day += 1) {
      const requests = page.playDay(false);
      assert.equal(requests.length, USUAL_DAY + extra, place);
      requests.forEach(({ id }) => assert.ok(guests.has(id), id));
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

test('Henny, Ambrose and Robin come back in kingdoms where they had been sent to stories.js', async () => {
  const [, , , , saved] = oldSaves;
  const copy = structuredClone(saved);
  ['henny-penny', 'brother-ambrose', 'robin-the-bard'].forEach((id) => {
    Object.assign(copy.guests.history[id], { lastPlanned: 99999, nextDay: copy.day + 3, visitsDone: 0 });
  });
  const page = await openPage({ protocol: 'file:', saved: copy });
  page.audience.guestBook.planner.history.forEach(({ lastPlanned }, id) => assert.ok(lastPlanned <= copy.day + 1, id));
});
