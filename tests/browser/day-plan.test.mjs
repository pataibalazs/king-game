// The real game in a real Chrome: the guests of the date are in the hall, whatever the network does.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { after, before, test } from 'node:test';
import { gameFile } from '../load-game.mjs';
import { CHROME, openBrowser, pause, startServer } from './browser.mjs';

const options = { skip: CHROME ? false : 'no Chrome on this computer' };
const PLAN = ['big-otto-the-butcher', 'tib-and-tab', 'sir-pip-of-the-pot', 'lina-gallop', 'toby-tadpole', 'gwen-goosegirl', 'nell-turnipseed'];
const OTHER_PLAN = ['magnifico', 'lady-lilac', 'professor-inky', 'farmer-gus', 'queen-mimi-the-small', 'bertha-sudds', 'norbert-nodd'];
const IS_PLAYING = "game.state === 'asking' && Boolean(places)";
const GUESTS_IN_QUEUE = 'game.queue.visitors.map(({ request }) => request.id).filter((id) => audience.guestBook.guests.has(id))';
// Another day: every "new Date()" is moved, but not Date.now(), with which the ships count.
const TOMORROW = `{
  const RealDate = Date;
  window.Date = class extends RealDate {
    constructor(...parts) { super(...(parts.length > 0 ? parts : [RealDate.now() + 86400000])); }
  };
}`;
let browser;
let server;
let answer; // date -> { guests } and how the server feels

before(async () => {
  if (!CHROME) return;
  browser = await openBrowser();
  server = await startServer((request) => {
    const { pathname, searchParams } = new URL(request.url, 'http://localhost');
    if (pathname !== '/api/plan') return null;
    const date = searchParams.get('date');
    const { guests, ...rest } = answer(date);
    return { body: { date, guests }, ...rest };
  });
});
after(async () => {
  await browser?.close();
  server?.close();
});

let lastTab = null;
async function openGame() {
  await lastTab?.close(); // like somebody who plays in one window
  const tab = await browser.newPage({ width: 1200, height: 700 });
  lastTab = tab;
  await tab.goTo(`${server.address}/index.html`);
  await tab.until(IS_PLAYING, 20).catch(async (error) => {
    const state = await tab.run("typeof game === 'undefined' ? 'no game' : `${game.state}, day ${game.day}, ${document.visibilityState}`");
    throw new Error(`${error.message}: ${state}, ${tab.problems}`);
  });
  return tab;
}

// Answers until the evening and goes to bed; returns the guests of the day.
const playDay = (tab) => tab.run(`(() => {
  const seen = [];
  const { day } = game;
  for (let i = 0; i < 40000 && game.day === day; i += 1) {
    if (game.state === 'asking') {
      seen.push(game.queue.first.request.id);
      stockBar.set({ ...stockBar.amounts(), gold: 5000, bread: 500, wood: 500, people: 100, happiness: 500 }); // so every yes can be paid
      game.answer(true);
    }
    if (game.state === 'summary') game.goToSleep();
    places.update(1 / 20);
    document.querySelectorAll('dialog[open]').forEach((dialog) => dialog.close());
  }
  return seen.filter((id) => audience.guestBook.guests.has(id));
})()`);
const waitForMorning = (tab) => tab.run("(() => { for (let i = 0; i < 4000 && game.state !== 'asking'; i += 1) places.update(1 / 20); return game.state; })()");
const realProblems = (tab) => tab.problems.filter((text) => !/favicon|api\/me/.test(text)); // not a part of this test

test('the guests of the date come in their order, also after loading again in the middle of the day', options, async () => {
  answer = () => ({ guests: PLAN });
  const tab = await openGame();
  assert.deepEqual(await tab.run(GUESTS_IN_QUEUE), PLAN.slice(0, 6));
  await tab.run("game.answer(true); for (let i = 0; i < 200; i += 1) places.update(1 / 20); saveKingdom();");
  await tab.reload();
  await tab.until(IS_PLAYING);
  assert.deepEqual((await tab.run(GUESTS_IN_QUEUE)).slice(0, 6), PLAN.slice(1));
  assert.deepEqual(await playDay(tab), PLAN.slice(1));
  await waitForMorning(tab);
  assert.notDeepEqual(await playDay(tab), PLAN);
  assert.deepEqual(realProblems(tab), []);
});

test('no plan, no server and strange answers: the game plays as always', options, async () => {
  const moods = [() => ({ guests: null }), () => ({ guests: null, status: 500 }), () => ({ guests: ['the-man-in-the-moon'] })];
  for (const mood of moods) {
    answer = mood;
    const tab = await openGame();
    assert.equal(await tab.run('audience.countOf(1)'), 7);
    assert.equal(await tab.run('audience.guestBook.planDate'), '');
    assert.equal((await playDay(tab)).length, 7);
  }
});

test('a late answer never changes the people in the hall; the next day that is planned uses it', options, async () => {
  answer = () => ({ guests: PLAN, delay: 5000 });
  const tab = await openGame();
  const isHere = 'dayPlan.guestsOn(localDate()) !== null';
  assert.equal(await tab.run(isHere), false);
  const before = await tab.run('game.queue.visitors.map(({ request }) => request.id)');
  await tab.until(isHere);
  assert.deepEqual(await tab.run('game.queue.visitors.map(({ request }) => request.id)'), before);
  await playDay(tab);
  await waitForMorning(tab);
  const second = await playDay(tab);
  assert.deepEqual([...second].filter((id) => PLAN.includes(id)).sort(), [...PLAN].sort());
});

test('on the next date an old kingdom gets the guests of that date before anybody is seen', options, async () => {
  answer = () => ({ guests: null });
  const tab = await openGame();
  await playDay(tab);
  await waitForMorning(tab);
  await tab.run('saveKingdom()');
  await tab.run(`{
    const old = JSON.parse(localStorage.getItem(SAVE_KEY));
    delete old.guests.planDate; // as it was saved before there were plans
    kingdomSave.isOff = true;
    localStorage.setItem(SAVE_KEY, JSON.stringify(old));
    localStorage.removeItem(DAY_PLAN.key);
  }`);
  answer = () => ({ guests: OTHER_PLAN });
  await tab.send('Page.addScriptToEvaluateOnNewDocument', { source: TOMORROW });
  await tab.reload();
  await tab.until(IS_PLAYING);
  assert.equal(await tab.run('game.day'), 2);
  assert.deepEqual(await playDay(tab), OTHER_PLAN);
  assert.deepEqual(realProblems(tab), []);
});

test('a page that stays open begins again on the next date', options, async () => {
  answer = () => ({ guests: PLAN });
  const tab = await openGame();
  await playDay(tab);
  await waitForMorning(tab);
  await tab.run('saveKingdom()');
  answer = () => ({ guests: OTHER_PLAN });
  await tab.waitForLoad(() => tab.run(`${TOMORROW} setTimeout(() => document.dispatchEvent(new Event('visibilitychange')), 0);`));
  // The clock of the new page is right again, so for it nothing has changed.
  await tab.until(IS_PLAYING);
  assert.equal(await tab.run('game.day'), 2);
  await pause(50);
  assert.deepEqual(realProblems(tab), []);
});

test('a kingdom from before the roles is opened and played on', options, async () => {
  answer = () => ({ guests: null });
  const oldSaves = JSON.parse(readFileSync(gameFile('tests/old-saves.json'), 'utf8'));
  for (const saved of [oldSaves[2], oldSaves[7], oldSaves[8]]) {
    const tab = await openGame();
    const text = JSON.stringify({ ...saved, savedAt: Date.now() });
    await tab.run(`kingdomSave.isOff = true; localStorage.setItem(SAVE_KEY, ${JSON.stringify(text)});`);
    await tab.reload();
    await tab.until(IS_PLAYING);
    assert.deepEqual(await tab.run('[game.day, game.decisions]'), [saved.day, saved.decisions]);
    const isOnlyGuests = 'game.queue.visitors.every(({ request }) => audience.guestBook.guests.has(request.id))';
    assert.ok(await tab.run(isOnlyGuests));
    await playDay(tab);
    await waitForMorning(tab);
    const nextDay = await playDay(tab);
    assert.ok(nextDay.length >= 7, `${nextDay.length} guests`);
    assert.deepEqual(realProblems(tab), []);
  }
});
