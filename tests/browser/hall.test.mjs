// The hall in the real game: keys, a tap that skips waiting, the guests in the evening, and the row of buttons.
import assert from 'node:assert/strict';
import { after, afterEach, before, test } from 'node:test';
import { ONE_PRESS_DECIDES, CHROME, openBrowser, pause, startServer } from './browser.mjs';
import { openWindow } from './windows.mjs';

const options = { skip: CHROME ? false : 'no Chrome on this computer' };
const WIDE = { width: 1400, height: 788 };
const SIZES = [WIDE, { width: 390, height: 844, dots: 2, isPhone: true }, { width: 844, height: 390, dots: 2, isPhone: true }];
const GUESTS_A_DAY = 7;
const IS_READY = "typeof albumWindow === 'object' && document.querySelector('#day').textContent !== '' && !document.querySelector('#account').hidden";
// The clock of the game only moves when a test wants it.
const HELP = `
  ${ONE_PRESS_DECIDES}
  places.realUpdate = places.update;
  places.update = () => {};
  const step = (seconds) => { for (let i = 0; i < seconds * 20; i += 1) places.realUpdate(1 / 20); };
  const waitFor = (state) => { for (let i = 0; i < 1200 && game.state !== state; i += 1) { if (game.state === 'news') game.skipNews(); step(0.05); } return game.state; };
  const waitForGuest = () => { const state = waitFor('asking'); step(1); return state; };
  const playUntilEvening = (isYes) => {
    while (!game.isDayOver) {
      waitForGuest();
      stockBar.set({ ...stockBar.amounts(), gold: 5000, bread: 500, wood: 500, people: 100, happiness: 60 }); // so every yes can be paid
      game.decide(isYes(game.decisions));
    }
    return waitFor('summary');
  };
`;
const HALL = { x: 700, y: 740 }; // the floor, where nothing can be pressed
const ONE_MOMENT = 450; // longer than a double click, see hall-input.js
let browser;
let server;
let openTab = null;

before(async () => {
  if (!CHROME) return;
  browser = await openBrowser();
  server = await startServer((request) => {
    const { pathname, searchParams } = new URL(request.url, 'http://localhost');
    if (pathname === '/api/me') return { body: { loginReady: true, user: null } };
    return { body: { date: searchParams.get('date'), guests: null } };
  });
});
afterEach(async () => {
  await openTab?.send('Page.close');
  openTab = null;
});
after(async () => {
  await browser?.close();
  server?.close();
});

async function whenReady(tab) {
  await tab.until(IS_READY);
  await tab.run(HELP);
}
async function openGame(size = WIDE) {
  const tab = await browser.newPage(size);
  openTab = tab;
  await tab.goTo(`${server.address}/play`);
  await whenReady(tab);
  return tab;
}
async function openAtGuest(size) {
  const tab = await openGame(size);
  assert.equal(await tab.run('waitForGuest()'), 'asking');
  await pause(ONE_MOMENT); // the buttons have sprung out
  return tab;
}
const stateOf = (tab) => tab.run('[game.state, game.decisions, game.today.map(({ accepted }) => accepted)]');
const placeOf = (tab, selector) => tab.run(`(() => {
  const { left, top, width, height } = document.querySelector('${selector}').getBoundingClientRect();
  return { x: left + width / 2, y: top + height / 2 };
})()`);
const realProblems = (tab) => tab.problems.filter((text) => !text.includes('favicon'));

test('A accepts, D refuses, also as big letters, and once for one press', options, async () => {
  const tab = await openAtGuest();
  await tab.press('a', { times: 6 });
  assert.deepEqual(await stateOf(tab), ['reacting', 1, [true]]);
  await tab.run('waitForGuest()');
  await pause(ONE_MOMENT);
  await tab.press('d');
  await tab.press('a'); // too late, the guest has an answer
  assert.deepEqual(await stateOf(tab), ['reacting', 2, [true, false]]);
  await tab.run('waitForGuest()');
  await pause(ONE_MOMENT);
  await tab.run("document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'D', bubbles: true }))");
  assert.deepEqual(await stateOf(tab), ['reacting', 3, [true, false, false]]);
  assert.deepEqual(realProblems(tab), []);
});

test('a key that is held down since the last guest does not answer the next one', options, async () => {
  const tab = await openAtGuest();
  await tab.press('a');
  await tab.run('waitForGuest()');
  await pause(ONE_MOMENT);
  await tab.run("for (let i = 0; i < 9; i += 1) document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'a', repeat: true, bubbles: true }))");
  assert.deepEqual(await stateOf(tab), ['asking', 1, [true]]);
});

test('the keys do nothing in a window, in a field, with Ctrl, on the way or in another place', options, async () => {
  const tab = await openAtGuest();
  const untouched = ['asking', 0, []];
  for (const [button, dialog] of [['#gear', '#wardrobe'], ['#account', '.account-window'], ['#album-button', '.album']]) {
    await openWindow(tab, button, dialog);
    await pause(ONE_MOMENT);
    await tab.press('a');
    await tab.press('d');
    assert.deepEqual(await stateOf(tab), untouched, dialog);
    await tab.run("document.querySelector('dialog[open]').close()");
  }
  await pause(ONE_MOMENT);
  await tab.press('a', { withControl: true });
  assert.deepEqual(await stateOf(tab), untouched, 'with Ctrl');
  await tab.run("document.querySelector('.stage').insertAdjacentHTML('beforeend', '<input id=\"field\">'); document.querySelector('#field').focus()");
  await pause(ONE_MOMENT);
  await tab.press('a');
  await tab.press('d');
  assert.equal(await tab.run("document.querySelector('#field').value"), 'ad');
  assert.deepEqual(await stateOf(tab), untouched, 'in a field');
  await tab.run("document.querySelector('#field').remove(); places.go('trophies'); step(0.2)");
  await pause(ONE_MOMENT);
  await tab.press('a');
  assert.deepEqual(await stateOf(tab), untouched, 'on the way');
  await tab.run('step(4)');
  await pause(ONE_MOMENT);
  assert.equal(await tab.run('places.isAway'), true);
  await tab.press('d');
  assert.deepEqual(await stateOf(tab), untouched, 'in another place');
});

test('the letters stand on the buttons for a mouse, not for a finger', options, async () => {
  const letters = "[...document.querySelectorAll('.answer-key')].filter((key) => key.offsetWidth > 0).map((key) => key.textContent)";
  const tab = await openAtGuest();
  if (await tab.run("matchMedia('(hover: hover) and (pointer: fine)').matches")) assert.deepEqual(await tab.run(letters), ['A', 'D']);
  await tab.send('Page.close');
  const phone = await openAtGuest(SIZES[1]);
  if (await phone.run("!matchMedia('(hover: hover) and (pointer: fine)').matches")) assert.deepEqual(await phone.run(letters), []);
});

test('a tap shows the whole sentence, and after an answer it brings the next guest', options, async () => {
  const tab = await openGame();
  await tab.run("waitFor('asking')");
  assert.ok(await tab.run('game.bubble.whatIsNext !== null && Boolean(game.bubble.whatIsNext)'));
  await tab.clickAt(HALL);
  assert.ok(await tab.run('!game.bubble.whatIsNext'), 'the sentence is whole');
  assert.deepEqual(await stateOf(tab), ['asking', 0, []]);
  await tab.run('step(1)');
  const [first, second] = await tab.run('game.queue.visitors.map(({ request }) => request.name)');
  await pause(ONE_MOMENT);
  await tab.click('#accept');
  assert.equal(await tab.run("game.queue.first.request.name"), first);
  const stockAfter = await tab.run('stockBar.amounts()');
  await tab.run('step(0.5)');
  await tab.clickAt(HALL);
  assert.equal(await tab.run('game.queue.first.request.name'), second);
  const seconds = await tab.run("(() => { let i = 0; while (game.state !== 'asking' && i < 200) { step(0.05); i += 1; } return i / 20; })()");
  assert.ok(seconds < 1.2, `the next guest needed ${seconds} seconds`);
  await tab.run('step(4)');
  assert.deepEqual(await tab.run('stockBar.amounts()'), stockAfter);
  assert.deepEqual(await tab.run("[...document.querySelectorAll('.stock-label b')].map((node) => Number(node.textContent.replace('\u2212', '-')))"), Object.values(stockAfter));
  assert.deepEqual(realProblems(tab), []);
});

test('Diogenes has one more thought after a yes, and none after a no', options, async () => {
  for (const isYes of [true, false]) {
    const tab = await openAtGuest();
    await tab.run("Object.assign(game.queue.first.request, audience.guestBook.requestOf('a-quiet-stranger'), { look: game.queue.first.request.look })");
    const wisdom = await tab.run('game.queue.first.request.wisdom');
    await tab.press(isYes ? 'a' : 'd');
    await tab.run('step(2.9)');
    await tab.run('step(1)');
    const words = await tab.run("document.querySelector('.words').textContent.trim()");
    assert.equal(words === wisdom, isYes);
    await tab.run('step(5)');
    assert.notEqual(await tab.run('game.state'), 'reacting');
    await tab.close();
  }
});

test('fast clicks on the same place never answer the next guest', options, async () => {
  const tab = await openAtGuest();
  const accept = await placeOf(tab, '#accept');
  await tab.clickAt(accept);
  await tab.clickAt(accept); // a double click
  await tab.clickAt(accept);
  assert.deepEqual(await stateOf(tab), ['reacting', 1, [true]], 'the thanks can still be read');
  await tab.run('step(0.7)'); // the buttons are gone, so this lands in the hall
  await pause(ONE_MOMENT);
  await tab.clickAt(HALL);
  await tab.run("waitFor('asking')");
  await pause(ONE_MOMENT);
  await tab.click('#accept'); // the buttons are just springing up
  assert.deepEqual(await stateOf(tab), ['asking', 1, [true]]);
});

test('somebody who taps the hall without a pause gets every sentence at once and never answers', options, async () => {
  const tab = await openAtGuest();
  await tab.press('a');
  await tab.run('step(0.5)');
  const next = await tab.run('game.queue.visitors[1].request.name');
  for (let i = 0; i < 12; i += 1) {
    await tab.clickAt(HALL);
    await tab.run('step(0.25)');
  }
  assert.deepEqual(await stateOf(tab), ['asking', 1, [true]]);
  assert.equal(await tab.run('game.queue.first.request.name'), next);
  assert.ok(await tab.run('!game.bubble.whatIsNext'));
});

test('an impatient player who hammers on everything has seven guests a day, and the evening waits', options, async () => {
  const tab = await openAtGuest();
  await tab.run('stockBar.set({ ...stockBar.amounts(), gold: 5000, bread: 500, wood: 500, people: 100 })'); // he always presses Accept first, so he has to be able to pay
  for (let i = 0; i < 200 && await tab.run("game.state !== 'summary'"); i += 1) {
    const accept = await placeOf(tab, '#accept');
    await tab.clickAt(i % 2 === 0 ? accept : HALL);
    await tab.press('d');
    await tab.run('step(0.25)');
    if (i % 2 === 1) await pause(ONE_MOMENT);
  }
  const [state, decisions, answers] = await stateOf(tab);
  assert.equal(state, 'summary');
  assert.equal(decisions, GUESTS_A_DAY);
  assert.equal(answers.length, GUESTS_A_DAY);
  await tab.clickAt(HALL);
  await tab.press('Enter');
  await tab.press(' ');
  assert.equal(await tab.run('game.state'), 'summary');
});

test('in the evening space or Enter goes on, but not before the button is there', options, async () => {
  for (const key of [' ', 'Enter']) {
    const tab = await openGame();
    await tab.run('playUntilEvening(() => true)');
    assert.equal(await tab.run('document.activeElement.id'), 'next-day');
    await tab.press(key);
    assert.equal(await tab.run('game.state'), 'summary');
    await tab.run('step(5)');
    await pause(ONE_MOMENT);
    await tab.press(key);
    assert.equal(await tab.run('game.state'), 'night');
    assert.equal(await tab.run('game.day'), 1);
    await tab.run("waitFor('asking')");
    assert.deepEqual(await tab.run('[game.day, game.decisions, game.today.length]'), [2, 0, 0]);
    await tab.send('Page.close');
  }
  openTab = null;
});

test('a window in the evening gives the focus back to the button', options, async () => {
  const tab = await openGame();
  await tab.run('playUntilEvening(() => true); step(5)');
  await openWindow(tab, '#album-button', '.album');
  await tab.press('Enter'); // for the window
  await tab.run("document.querySelector('dialog[open]')?.close()");
  await tab.until("document.activeElement.id === 'next-day'", 2);
  assert.equal(await tab.run('game.state'), 'summary');
});

test("today's guests stand in the evening, and still do after loading again", options, async () => {
  const tab = await openGame();
  await tab.run('playUntilEvening((i) => i % 3 !== 1); saveKingdom()');
  const look = `({
    refused: [...document.querySelectorAll('.summary-guests canvas')].map((canvas) => canvas.classList.contains('is-refused')),
    text: document.querySelector('.summary-guests').getAttribute('aria-label'),
    mood: document.querySelector('.summary-mood').textContent,
  })`;
  const seen = await tab.run(look);
  assert.deepEqual(seen.refused, [false, true, false, false, true, false, false]);
  assert.equal(seen.mood, '5 went home happy, 2 did not.');
  await tab.reload();
  await whenReady(tab);
  assert.equal(await tab.run("waitFor('summary')"), 'summary');
  assert.deepEqual(await tab.run(look), seen);
  assert.deepEqual(realProblems(tab), []);
});

test('an evening that an older version has saved opens without the guests', options, async () => {
  const tab = await openGame();
  await tab.run('playUntilEvening(() => true); saveKingdom()');
  const saved = await tab.run("Object.keys(localStorage).find((key) => localStorage.getItem(key).includes('\"today\"'))");
  assert.ok(saved, 'the save has the guests');
  await tab.run('window.addEventListener("pagehide", (event) => event.stopImmediatePropagation(), { capture: true })');
  const old = await tab.run(`(() => { const { today, ...rest } = JSON.parse(localStorage.getItem('${saved}')); return JSON.stringify(rest); })()`);
  const before = `if (!sessionStorage.isOld) { sessionStorage.isOld = 1; localStorage.setItem('${saved}', ${JSON.stringify(old)}); }`;
  await tab.send('Page.addScriptToEvaluateOnNewDocument', { source: before });
  await tab.reload();
  await whenReady(tab);
  assert.equal(await tab.run("waitFor('summary')"), 'summary');
  assert.deepEqual(await tab.run("[game.day, game.decisions, document.querySelectorAll('.summary-guests canvas').length, document.querySelector('.summary-guests').hidden]"), [1, 7, 0, true]);
});

test('seven wide, tall or small guests fit under the button, on every screen', options, async () => {
  for (const size of SIZES) {
    const tab = await openGame(size);
    const rows = await tab.run(`(() => {
      const all = [...audience.guestBook.guests.values()];
      const sized = all.map(({ name, look }) => ({ name, look, accepted: true, canvas: eveningFigure({ look, accepted: true }) }));
      const by = (measure) => [...sized].sort((one, other) => other.canvas[measure] - one.canvas[measure]);
      const news = ['Nothing stopped the wind, and it flattened a wheat field.', 'The old kitchen is warm again. It is on the map now.', 'A stranger slept in the stable and left before dawn.', 'The signs are firewood now. It was a warm evening.'];
      playUntilEvening(() => true);
      const realm = ['tax-collector', 'angry-villagers'].map((id) => ({ ...audience.personOf(id), accepted: true }));
      const sevens = [[...realm, ...by('width').slice(0, 5)], by('width').slice(0, 7), by('height').slice(0, 7), by('height').slice(-7)];
      return sevens.map((guests) => {
        const keys = ['gold', 'bread', 'wood', 'people', 'happiness'];
        const results = keys.map((key) => ({ key, label: 'Happiness', amount: 4321, difference: -321 }));
        daySummary.open(3, results, guests, news);
        const box = (node) => node.getBoundingClientRect();
        const figures = [...document.querySelectorAll('.summary-guests canvas')].map(box);
        const outer = box(document.querySelector('.summary'));
        const button = document.querySelector('#next-day');
        const buttonBottom = outer.top + button.offsetTop + button.offsetHeight;
        return {
          count: figures.length, square: document.querySelector('.summary-guests canvas').offsetWidth / document.querySelector('.summary-guests canvas').width, width: Math.min(...figures.map(({ width }) => width)), buttonBottom,
          left: figures[0].left - outer.left, right: outer.right - figures[6].right, bottom: outer.bottom - figures[6].bottom,
          top: Math.min(...figures.map(({ top }) => top)),
        };
      });
    })()`);
    rows.forEach((row) => {
      const seen = JSON.stringify({ size, row });
      assert.equal(row.count, 7);
      assert.ok(row.square * (size.dots ?? 1) >= 2, seen); // still easy to recognise
      assert.ok(row.left > 0 && row.right > 0 && row.bottom > 0, seen);
      assert.ok(row.top >= row.buttonBottom - 0.5, seen);
    });
    await tab.send('Page.close');
  }
  openTab = null;
});

test('the account button stands in the row of the others, and nothing covers the row', options, async () => {
  const tab = await openAtGuest();
  const boxes = "['#gear', '#ranking-button', '#trophies-button', '#album-button', '#account', '#home', '.summary', '#missions-button'].map((name) => { const { left, top, right, bottom } = document.querySelector(name).getBoundingClientRect(); return { left, top, right, bottom }; })";
  const [gear, ranking, trophies, album, account, , , deals] = await tab.run(boxes);
  const row = [deals, ranking, account, album, trophies, gear].filter(({ left, right }) => right > left); // the ranking can be hidden
  row.forEach(({ top }) => assert.equal(top, gear.top));
  const gaps = row.slice(1).map(({ left }, i) => left - row[i].right);
  gaps.forEach((gap) => assert.ok(Math.abs(gap - gaps[0]) < 1 && gap > 0, String(gaps)));
  await tab.run("places.go('trophies'); step(4)");
  const home = (await tab.run(boxes))[5];
  await pause(800);
  assert.ok(home.right < account.left, 'the way to the throne stands beside it');
  await tab.run("places.go('hall'); step(4); playUntilEvening(() => false)");
  await pause(700);
  const summary = (await tab.run(boxes))[6];
  assert.ok(summary.top > gear.bottom, 'the evening window stands under the row');
});

test('nothing of the treasure is left', options, async () => {
  const tab = await openGame();
  assert.equal(await tab.run("[typeof drawTreasure, typeof buildTreasureLayer, 'treasure' in game.room].join()"), 'undefined,undefined,false');
});

test('the sound is a switch in the settings, and the deals are the first button of the row', options, async () => {
  const tab = await openGame();
  const read = () => tab.run("(() => { const button = document.querySelector('#sound'); return [sound.isMuted, button.innerText.trim(), button.getAttribute('aria-pressed')].join(); })()");
  const firstButton = await tab.run("[...document.querySelectorAll('.gear:not([hidden])')].sort((one, other) => one.getBoundingClientRect().left - other.getBoundingClientRect().left)[0].id");
  assert.equal(firstButton, 'missions-button');
  assert.equal(await tab.run("document.querySelector('#missions-title').textContent"), 'Deals');
  assert.equal(await tab.run("document.querySelector('#sound').closest('dialog').id"), 'wardrobe');
  await tab.click('#gear');
  await pause(600);
  const before = await read();
  await tab.click('#sound');
  const after = await read();
  assert.deepEqual([before, after].sort(), ['false,On,true', 'true,Off,false']);
});
