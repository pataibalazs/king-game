// The real game for the tests of debt and unrest. Its clock runs as fast as the computer can.
import assert from 'node:assert/strict';
import { after, afterEach, before, beforeEach } from 'node:test';
import { CHROME, openBrowser, pause, startServer } from './browser.mjs';

export const options = { skip: CHROME ? false : 'no Chrome on this computer' };
export const SIZES = {
  wide: { width: 1400, height: 788 },
  flat: { width: 844, height: 390, dots: 2, isPhone: true },
  upright: { width: 390, height: 844, dots: 2, isPhone: true },
};
export const WORST = { gold: -200, bread: -20, wood: -20, people: 40, happiness: 0 };
// src/account.js comes after the game, see src/start.js.
const IS_READY = "typeof saveKingdom === 'function' && typeof PANEL_SCRIPTS === 'object' && document.querySelector('#day').textContent !== ''";
// "var", because a page may get these twice, see whenReady(); a second "const" would be an error.
const HELP = `
  windowQueue.holds = () => false; // the windows that open by themselves would wait for a tap
  talk.isOff = true; // everybody comes to the point
  game.outcome.bringChest = () => false; // nobody would choose one of the three chests
  kingdom.part('pocket').win = () => null; // nobody would press "Take it"
  document.querySelectorAll('dialog[open]').forEach((dialog) => dialog.close()); // some can be open before this runs
  if (kingdom.part('night-events')) kingdom.part('night-events').holds = () => false; // so would a night
  var step = (seconds) => { for (let i = 0; i < seconds * 20; i += 1) places.update(1 / 20); };
  var goTo = (...states) => {
    for (let i = 0; i < 4000 && !states.includes(game.state); i += 1) {
      if (game.state === 'news') game.skipNews(); // the cards wait for the player
      places.update(1 / 20);
    }
    if (!states.includes(game.state)) throw new Error('waited in vain for ' + states + ' in ' + game.state);
    return game.state;
  };
  var setStock = (amounts) => { stockBar.set({ ...stockBar.amounts(), ...amounts }); };
  // Answers until the evening; everybody gets the same answer if it is possible. Whoever asks once more after a no is still one guest.
  var finishDay = (accepted) => {
    const ids = [];
    let last = null;
    while (goTo('asking', 'summary') === 'asking') {
      const { canAccept, canRefuse } = game.choice;
      if (game.queue.first !== last) ids.push(game.queue.first.request.id);
      last = game.queue.first;
      game.answer(canRefuse ? accepted && canAccept : true);
    }
    return ids;
  };
  // A day that ends as badly as it can. The court gives something to a king who refuses, so it is taken away again.
  var ruinDay = (worst) => { goTo('asking'); setStock(worst); const ids = finishDay(false); setStock(worst); return ids; };
  var goOn = () => { game.goToSleep(); return goTo('asking'); };
  // The rest of what somebody says is there at once, and the buttons stand still.
  var talkOver = () => { speechBubble.update(60); speechBubble.update(60); };
  var kingdomNow = () => ({
    day: game.day, decisions: game.decisions, stock: stockBar.amounts(), morning: game.morningStock,
    guests: game.openRequests.map(({ id, isForced }) => id + (isForced ? ' forced' : '')),
  });
`;

export function useBrowser(api) {
  const tools = { browser: null, server: null, answerFor: null, tabs: [] };
  const nothing = () => ({ body: { guests: null } });
  before(async () => {
    if (!CHROME) return;
    tools.browser = await openBrowser();
  });
  beforeEach(async () => {
    if (!CHROME) return;
    tools.answerFor = api ?? nothing; // not the account of the test before
    tools.server = await startServer((...request) => tools.answerFor(...request)); // its own address and storage for every test
  });
  afterEach(async () => {
    for (const tab of tools.tabs) await tab.send('Page.close').catch(() => {});
    tools.tabs = [];
    tools.server?.close(); // a page that is just closing cannot send its kingdom to the next test
  });
  after(() => tools.browser?.close());
  tools.open = async (size = SIZES.wide) => {
    const tab = await tools.browser.newPage(size);
    tools.tabs.push(tab);
    await tab.goTo(`${tools.server.address}/play`);
    await whenReady(tab);
    return tab;
  };
  return tools;
}

// A page that takes over the kingdom of the account loads again soon after it is ready.
export async function whenReady(tab) {
  await tab.until(IS_READY);
  await pause(400);
  await tab.until(IS_READY);
  await tab.run(HELP);
}

export async function reopen(tab) {
  await tab.reload();
  await whenReady(tab);
}

// Somebody stands before the king with a price, and the buttons can be pressed.
export async function askFor(tab, change, amounts) {
  await tab.run("goTo('asking')");
  await tab.run(`{ setStock(${JSON.stringify(amounts)}); game.queue.first.request.change = ${JSON.stringify(change)}; step(0.1); talkOver(); step(0.7); }`);
  await pause(700);
}

export async function tapWithFinger(tab, selector) {
  const place = await tab.run(`(() => {
    const { left, top, width, height } = document.querySelector('${selector}').getBoundingClientRect();
    return { x: left + width / 2, y: top + height / 2 };
  })()`);
  await tab.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [place] });
  await tab.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await pause(500);
}

export async function pressKey(tab, key, code, text) {
  await tab.send('Input.dispatchKeyEvent', { type: 'keyDown', key, code, text, windowsVirtualKeyCode: text?.toUpperCase().charCodeAt(0) ?? 0 });
  await tab.send('Input.dispatchKeyEvent', { type: 'keyUp', key, code });
  await pause(500);
}

export const realProblems = (tab) => tab.problems.filter((text) => !text.includes('favicon') && !text.includes('/api/'));
export const assertNoProblems = (tab) => assert.deepEqual(realProblems(tab), []);
