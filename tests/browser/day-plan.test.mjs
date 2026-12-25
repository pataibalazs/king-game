// The real game in a real Chrome: the guests of the date are in the hall, whatever the network does.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { after, before, test } from 'node:test';
import { gameFile } from '../load-game.mjs';
import { CHROME, openBrowser, pause, startServer } from './browser.mjs';

const options = { skip: CHROME ? false : 'no Chrome on this computer' };
const PLAN = ['bertha-sudds', 'chancellor-quillby', 'sir-cedric-clatterby', 'paloma-daub', 'midnight-mittens', 'granny-purl', 'odo-bigpumpkin'];
const OTHER_PLAN = ['a-quiet-stranger', 'chestnut', 'florian-holdstill', 'bumbles', 'fungilina', 'count-valentin-plumeworth', 'goldie-the-wish-fish'];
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
  server = await startServer(async (request) => {
    const { pathname, searchParams } = new URL(request.url, 'http://localhost');
    if (pathname !== '/api/plan') return null;
    const date = searchParams.get('date');
    const { guests, ...rest } = await answer(date);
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

// Answers until the evening and goes to bed; returns everybody who came. The stories and the court bring some of them.
const playWholeDay = (tab) => tab.run(`(() => {
  const seen = [];
  const { day } = game;
  game.outcome.bringChest = () => false; // nobody would choose one of the three chests
  kingdom.part('pocket').win = () => null; // nobody would press "Take it"
  kingdom.part('night-events').holds = () => false; // nobody would look at them to the end
  for (let i = 0; i < 40000 && game.day === day; i += 1) {
    if (game.state === 'asking') {
      seen.push(game.queue.first.request.id);
      stockBar.set({ ...stockBar.amounts(), gold: 5000, bread: 500, wood: 500, people: 100, happiness: 60 }); // so every yes can be paid
      game.answer(true);
    }
    if (game.state === 'news') game.skipNews();
    if (game.state === 'summary') game.goToSleep();
    places.update(1 / 20);
    document.querySelectorAll('dialog[open]').forEach((dialog) => dialog.close());
  }
  return seen;
})()`);
const playDay = async (tab) => {
  const seen = await playWholeDay(tab);
  return tab.run(`${JSON.stringify(seen)}.filter((id) => audience.guestBook.guests.has(id))`);
};
const waitForMorning = (tab) => tab.run(`(() => {
  for (let i = 0; i < 4000 && game.state !== 'asking'; i += 1) {
    places.update(1 / 20);
    document.querySelectorAll('dialog[open]').forEach((dialog) => dialog.close()); // the news of earlier answers
  }
  return game.state;
})()`);
const realProblems = (tab) => tab.problems.filter((text) => !/favicon|api\/me/.test(text)); // not a part of this test

test('the guests of the date come in their order, also after loading again in the middle of the day', options, async () => {
  answer = () => ({ guests: PLAN });
  const tab = await openGame();
  assert.deepEqual(await tab.run(GUESTS_IN_QUEUE), PLAN.slice(0, 4));
  await tab.run("game.answer(true); for (let i = 0; i < 200; i += 1) places.update(1 / 20); saveKingdom();");
  await tab.reload();
  await tab.until(IS_PLAYING);
  assert.deepEqual(await tab.run(GUESTS_IN_QUEUE), PLAN.slice(1, 5));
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
    assert.equal((await playWholeDay(tab)).length, 7);
  }
});

// ---- A slow connection. Nothing here depends on how fast this computer is: the seconds of the game never run faster than
// the clock, and where they have to pass the test lets them pass itself.
const IS_OPEN = "typeof game === 'object' && Boolean(places)";
const IS_KNOWN = 'dayPlan.guestsOn(localDate()) !== null';
const QUEUE_IDS = 'game.queue.visitors.map(({ request }) => request.id)';
const letPass = (tab, seconds) => tab.run(`for (let i = 0; i < ${seconds} * 20; i += 1) {
  places.update(1 / 20);
  takePicture();
}`);

// Writes down who can be seen in every picture: { state, seen }.
const WATCH = `{
  window.pictures = [];
  const isSeen = ({ x, look }) => x - figureOf(look).front < VIEW.width;
  window.takePicture = () => {
    const visible = game.queue.visitors.filter(isSeen);
    const seen = visible.map(({ request }) => request.id);
    window.pictures.push({ state: game.state, seen });
  };
  const look = () => {
    requestAnimationFrame(look);
    if (typeof game === 'object') takePicture();
  };
  requestAnimationFrame(look);
}`;

// The game draws its first picture, and then its time only goes on in letPass().
const STAND_STILL = `{
  let isFirst = true;
  const requestFrame = window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame = (draw) => {
    if (isFirst) requestFrame(draw);
    isFirst = false;
  };
}`;

async function openSlowly({ isStill = false } = {}) {
  await lastTab?.close();
  const tab = await browser.newPage({ width: 1200, height: 700 });
  lastTab = tab;
  await tab.send('Page.addScriptToEvaluateOnNewDocument', { source: WATCH });
  if (isStill) await tab.send('Page.addScriptToEvaluateOnNewDocument', { source: STAND_STILL });
  await tab.goTo(`${server.address}/index.html`);
  await tab.until(IS_OPEN, 20);
  return tab;
}

// Before the first answer everybody who has been seen stays, and nobody is seen while the doors are closed.
async function checkPictures(tab) {
  const pictures = await tab.run('window.pictures');
  assert.ok(pictures.length > 0);
  let before = [];
  pictures.forEach(({ state, seen }) => {
    if (state === 'waiting') assert.deepEqual(seen, [], 'the hall is empty');
    assert.deepEqual(seen.slice(0, before.length), before, 'nobody disappears or is swapped');
    before = seen;
  });
}

test('an answer after 0.3 or 1.5 seconds: the first guests are those of the date', options, async () => {
  for (const delay of [300, 1500]) {
    answer = () => ({ guests: PLAN, delay });
    const tab = await openSlowly();
    await tab.until(IS_PLAYING, 30);
    assert.deepEqual(await tab.run(GUESTS_IN_QUEUE), PLAN.slice(0, 4), `after ${delay} ms`);
    await checkPictures(tab);
    assert.deepEqual(await playDay(tab), PLAN);
    await waitForMorning(tab);
    assert.notDeepEqual(await playDay(tab), PLAN);
    assert.deepEqual(realProblems(tab), []);
  }
});

test('an answer after 10 seconds is not waited for: the guests come by chance and stay', options, async () => {
  answer = () => ({ guests: PLAN, delay: 10000 });
  const tab = await openSlowly();
  await letPass(tab, 4);
  const states = await tab.run('window.pictures.map(({ state }) => state)');
  assert.equal(states[0], 'waiting');
  assert.notEqual(states.at(-1), 'waiting');
  const before = await tab.run(QUEUE_IDS);
  await tab.until('dayPlan.openQuestions.size === 0', 30);
  assert.deepEqual(await tab.run(QUEUE_IDS), before);
  await checkPictures(tab);
  assert.equal(await tab.run('audience.guestBook.planDate'), '');
  assert.equal((await playWholeDay(tab)).length, 7);
});

// Opens the game with a question that the server only answers when the test wants it.
async function openWithoutAnswer() {
  let send;
  const sent = new Promise((resolve) => { send = resolve; });
  answer = () => sent;
  const tab = await openSlowly({ isStill: true });
  await letPass(tab, 10);
  assert.equal(await tab.run('game.state'), 'asking');
  assert.equal(await tab.run(IS_KNOWN), false);
  const sendPlan = async () => {
    send({ guests: PLAN });
    await tab.until(IS_KNOWN);
  };
  return { tab, sendPlan };
}

test('a late answer never changes the people in the hall; the next day uses it', options, async () => {
  const { tab, sendPlan } = await openWithoutAnswer();
  const before = await tab.run(QUEUE_IDS);
  await sendPlan();
  await letPass(tab, 1);
  assert.deepEqual(await tab.run(QUEUE_IDS), before);
  await checkPictures(tab);
  await playDay(tab);
  await waitForMorning(tab);
  const second = await playDay(tab);
  assert.deepEqual([...second].sort(), [...PLAN].sort()); // whoever still stood in the hall yesterday comes a bit later
});

test('an answer in the night comes in time for the morning, also when others were chosen already', options, async () => {
  const { tab, sendPlan } = await openWithoutAnswer();
  await playDay(tab);
  assert.equal(await tab.run('game.state'), 'morning');
  assert.notDeepEqual(await tab.run(GUESTS_IN_QUEUE), PLAN.slice(0, 4));
  await sendPlan();
  await waitForMorning(tab);
  assert.deepEqual(await tab.run(GUESTS_IN_QUEUE), PLAN.slice(0, 4));
  assert.deepEqual(await playDay(tab), PLAN);
  assert.deepEqual(realProblems(tab), []);
});

test('closed while the first guests still wait outside, the kingdom opens with the guests of the date', options, async () => {
  answer = () => new Promise(() => {});
  const tab = await openSlowly({ isStill: true });
  assert.equal(await tab.run('game.state'), 'waiting');
  await tab.run('saveKingdom()');
  answer = () => ({ guests: PLAN });
  await tab.reload();
  await tab.until(IS_OPEN, 20);
  assert.deepEqual(await playDay(tab), PLAN);
  assert.deepEqual(realProblems(tab), []);
});

test('a day that has begun goes on at once, also on a slow connection', options, async () => {
  answer = () => ({ guests: null });
  const tab = await openGame();
  await tab.run("game.answer(true); for (let i = 0; i < 200; i += 1) places.update(1 / 20); saveKingdom(); localStorage.removeItem(DAY_PLAN.key);");
  const waiting = await tab.run(QUEUE_IDS);
  answer = () => new Promise(() => {});
  await tab.reload();
  await tab.until(IS_OPEN, 20);
  assert.notEqual(await tab.run('game.state'), 'waiting');
  assert.deepEqual(await tab.run(QUEUE_IDS), waiting);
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
    await playDay(tab);
    await waitForMorning(tab);
    const nextDay = await playWholeDay(tab);
    assert.ok(nextDay.length >= 7, `${nextDay.length} guests`);
    assert.deepEqual(realProblems(tab), []);
  }
});
