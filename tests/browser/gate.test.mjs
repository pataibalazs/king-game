// The window before the game, under a real name as on the live address: nobody plays without a sign-in and a named kingdom.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { after, afterEach, before, beforeEach, test } from 'node:test';
import { gameFile } from '../load-game.mjs';
import { CHROME, openBrowser, pause, startServer } from './browser.mjs';

const options = { skip: CHROME ? false : 'no Chrome on this computer' };
const SIZES = [{ width: 1400, height: 788 }, { width: 844, height: 390, dots: 2 }, { width: 390, height: 844, dots: 2 }, { width: 320, height: 568, dots: 2 }];
const GATE = '.gate-window';
const OLD_SAVES = JSON.parse(readFileSync(gameFile('tests/old-saves.json'), 'utf8'));
const OLD_SAVE = Object.values(OLD_SAVES).find(({ day }) => day > 1);
const TITLE = `document.querySelector('#gate-title').textContent`;
const IS_SEEN = `document.querySelector('${GATE}').open && !document.querySelector('${GATE}').classList.contains('is-quiet')`;
const IS_PLAYING = `typeof game === 'object' && !document.querySelector('${GATE}').open && document.querySelector('#day').textContent !== ''`;
let browser;
let server;
let openTab = null;
let world; // what the server knows

function answerForMe(request, body) {
  if (world.isDown) return { status: 503, body: { error: 'x' }, delay: world.delay };
  if (request.method === 'PUT') {
    world.namings.push(body.kingdomName);
    if (body.kingdomName === 'Taken') return { status: 409, body: { error: 'x', trouble: 'kingdom_name_taken' } };
    if (body.kingdomName === '?!') return { status: 400, body: { error: 'A name has letters.' } };
    world.user.kingdomName = body.kingdomName;
    return { body: { kingdomName: body.kingdomName } };
  }
  return { body: { loginReady: world.loginReady, user: world.user }, delay: world.delay };
}

function answerFor(request, body) {
  const { pathname } = new URL(request.url, 'http://localhost');
  if (pathname === '/api/me') return answerForMe(request, body);
  if (pathname === '/api/auth/google') {
    world.signIns += 1;
    return { body: { note: 'this is Google' } };
  }
  if (pathname === '/api/auth/logout') {
    world.user = null;
    return { body: { user: null } };
  }
  if (pathname === '/api/save' && !world.user) return { status: 401, body: { error: 'Please sign in first' } };
  if (pathname === '/api/save' && request.method === 'GET') return { body: world.save };
  if (pathname === '/api/save') {
    world.save = { kingdom: body.kingdom, savedAt: body.savedAt };
    return { body: { savedAt: body.savedAt } };
  }
  return { body: { guests: null } };
}

before(async () => {
  if (!CHROME) return;
  browser = await openBrowser();
});
beforeEach(async () => {
  if (!CHROME) return;
  world = { loginReady: true, user: null, isDown: false, delay: 0, namings: [], signIns: 0, save: { kingdom: null, savedAt: null } };
  server = await startServer(answerFor);
});
afterEach(async () => {
  await openTab?.close();
  openTab = null;
  server?.close();
});
after(() => browser?.close());

const makeUser = (kingdomName) => ({ name: 'Realname', picture: null, isAdmin: false, kingdomName });

async function open({ size = SIZES[0], save = null, path = '/play', address = server.liveAddress, before: code = '' } = {}) {
  const text = JSON.stringify(JSON.stringify(save));
  const putSave = save ? `if (!localStorage.getItem('king-game-kingdom')) localStorage.setItem('king-game-kingdom', ${text});` : '';
  const tab = await browser.newPage({ ...size, before: `${code}\n${putSave}` });
  openTab = tab;
  await tab.goTo(`${address}${path}`);
  return tab;
}
const words = (tab) => tab.run(`document.querySelector('${GATE}').innerText`);
const press = async (tab, selector = '.answer') => {
  await tab.run(`Promise.all(document.querySelector('${GATE}').getAnimations().map((motion) => motion.finished)).then(() => true)`);
  await tab.click(`${GATE} ${selector}`);
};

test('a stranger sees one window, and nothing behind it can be pressed', options, async () => {
  const tab = await open();
  await tab.until(IS_SEEN);
  assert.equal(await tab.run(TITLE), 'The throne is yours');
  assert.match(await words(tab), /Sign in with Google/);
  await tab.until("typeof game === 'object' && game.state === 'asking' && game.stateTime > 1", 30);
  const { x, y } = await tab.run("(() => { const { left, top, width, height } = document.querySelector('#accept').getBoundingClientRect(); return { x: left + width / 2, y: top + height / 2 }; })()");
  await tab.clickAt({ x, y });
  await tab.press('a');
  await tab.press('d');
  await tab.press('Escape');
  await tab.press('Escape');
  await pause(200);
  assert.deepEqual(await tab.run('[game.state, game.decisions]'), ['asking', 0]);
  assert.equal(await tab.run(IS_SEEN), true, 'Escape does not help either');
  await press(tab);
  await tab.until("location.pathname === '/api/auth/google'");
  assert.equal(world.signIns, 1);
});

test('no single request that is blocked opens the game', options, async () => {
  for (const blocked of ['*/api/me', '*src/account.js', '*src/day-plan.js', '*src/gate.js', '*src/window-parts.js', '*src/start.js', '*account.css', '*/api/plan*']) {
    const tab = await browser.newPage(SIZES[0]);
    openTab = tab;
    await tab.send('Network.enable');
    await tab.send('Network.setBlockedURLs', { urls: [blocked] });
    await tab.goTo(`${server.liveAddress}/play`);
    await pause(2500);
    const canPlay = await tab.run("typeof game === 'object' && !document.querySelector('dialog[open]')");
    assert.equal(canPlay, false, blocked);
    await tab.close();
    openTab = null;
  }
});

test('while the server is thinking nothing can be pressed, and after a moment there are words', options, async () => {
  world.delay = 2500;
  const tab = await open();
  assert.equal(await tab.run(`document.querySelector('${GATE}').open`), true);
  await tab.until(IS_SEEN, 3);
  assert.equal(await tab.run(TITLE), 'One moment');
  await tab.until(`${TITLE} === 'The throne is yours'`);
});

test('whoever is signed in and has a name does not see the window at all', options, async () => {
  world.user = makeUser('Wanda');
  const code = `window.seen = []; document.addEventListener('animationstart', (event) => { if (event.target.matches('${GATE}')) seen.push(event.animationName); }, true);`;
  const tab = await open({ before: code });
  await tab.until(IS_PLAYING);
  await pause(1500);
  assert.deepEqual(await tab.run('seen'), []);
  await tab.until("!document.querySelector('#account').hidden");
});

test('without a server there is a clear sentence, and "Try again" goes on', options, async () => {
  world.isDown = true;
  const tab = await open({ save: OLD_SAVE });
  await tab.until(IS_SEEN);
  assert.match(await words(tab), /not possible right now.*Your kingdom is safe in this browser/s);
  await press(tab);
  await tab.until(`${TITLE} === 'The gate is stuck'`);
  Object.assign(world, { isDown: false, loginReady: false }); // Google is off
  await press(tab);
  await tab.until(`${TITLE} === 'The gate is stuck' && ${IS_SEEN}`);
  world.loginReady = true;
  await press(tab);
  await tab.until(`${TITLE} === 'Day ${OLD_SAVE.day} is waiting'`);
  world.isDown = true;
  await press(tab);
  await tab.until(`${TITLE} === 'The gate is stuck'`);
  assert.equal(world.signIns, 0, 'nobody is sent to an address that does not answer');
});

test('a sign-in that failed is told once', options, async () => {
  const tab = await open({ path: '/play?login=failed' });
  await tab.until(IS_SEEN);
  assert.match(await words(tab), /That did not work/);
  assert.equal(await tab.run('location.search'), '');
});

test('the kingdom gets a name before the first guest gets an answer', options, async () => {
  world.user = makeUser(null);
  const tab = await open();
  await tab.until(`${TITLE} === 'Name your kingdom'`);
  assert.match(await words(tab), /Everybody can read this name in the ranking/);
  assert.equal(await tab.run(`document.querySelector('${GATE} input').value`), '', 'nothing is suggested');
  assert.equal((await words(tab)).includes('Realname'), false);
  assert.equal(await tab.run('document.activeElement.name'), 'kingdom');
  await tab.press('Escape');
  await tab.press('Escape');
  await press(tab, '.answer');
  assert.deepEqual(world.namings, [], 'not without a name');
  for (const [name, message] of [['Taken', /Another kingdom already has this name/], ['?!', /A name has letters/]]) {
    await tab.run(`document.querySelector('${GATE} input').value = ''; document.querySelector('${GATE} input').focus()`);
    await tab.type(name);
    await tab.press('Enter');
    await tab.until(`document.querySelector('${GATE} .name-message').textContent.match(${message})`);
  }
  await tab.run(`document.querySelector('${GATE} input').value = ''`);
  await tab.type('Wandaland');
  await press(tab, '.answer');
  await tab.until(IS_PLAYING);
  assert.deepEqual(world.namings, ['Taken', '?!', 'Wandaland']);
  const end = Date.now() + 5000;
  while (!world.save.kingdom && Date.now() < end) await pause(50);
  assert.equal(world.save.kingdom.day, 1);
});

test('the wrong account can be left before it has a name', options, async () => {
  world.user = makeUser(null);
  const tab = await open();
  await tab.until(`${TITLE} === 'Name your kingdom'`);
  await press(tab, 'footer button');
  await tab.until(`${TITLE} === 'The throne is yours'`);
});

test('a kingdom that was played here without an account goes into the account', options, async () => {
  const tab = await open({ save: OLD_SAVE });
  await tab.until(`${TITLE} === 'Day ${OLD_SAVE.day} is waiting' && ${IS_SEEN}`);
  world.user = makeUser('Wanda');
  await tab.reload();
  await tab.until(IS_PLAYING);
  const end = Date.now() + 8000;
  while (!world.save.kingdom && Date.now() < end) await pause(50);
  assert.equal(world.save.kingdom.day, OLD_SAVE.day);
  assert.equal(await tab.run('game.day'), OLD_SAVE.day);
});

test('beside another kingdom in the account the player chooses', options, async () => {
  world.user = makeUser('Wanda');
  world.save = { kingdom: { ...OLD_SAVE, day: OLD_SAVE.day + 1, guests: { ...OLD_SAVE.guests, day: OLD_SAVE.guests.day } }, savedAt: 1 };
  const other = { ...OLD_SAVE, savedAt: Date.now() };
  const tab = await open({ save: other });
  await tab.until("[...document.querySelectorAll('dialog[open] h2')].some((title) => title.textContent === 'Two kingdoms')", 15);
  assert.equal(await tab.run(`localStorage.getItem('king-game-kingdom') !== null`), true);
});

const HELP = `
  windowQueue.holds = () => false; // the windows of the evening would wait for a tap, and every notice waits for them
  var step = (seconds) => { for (let i = 0; i < seconds * 20; i += 1) places.update(1 / 20); };
  var goTo = (state) => {
    for (let i = 0; i < 4000 && game.state !== state; i += 1) {
      if (game.state === 'news') game.skipNews(); // the cards of the evening
      places.update(1 / 20);
    }
    return game.state;
  };
  var playUntilEvening = () => {
    while (!game.isDayOver) {
      goTo('asking');
      game.answer(!game.choice.canRefuse);
      step(0.1);
    }
    return goTo('summary');
  };`;

// "Next day" comes in the time of the page, not in that of the game.
async function letTheButtonCome(tab) {
  await tab.run('step(10)');
  await tab.run("Promise.all(document.querySelector('#next-day').getAnimations().map((motion) => motion.finished)).then(() => true)");
}

// Signed in and in the evening, but the session has ended and the server has said so.
async function openSignedOutEvening() {
  world.user = makeUser('Wanda');
  const tab = await open();
  await tab.until(`${IS_PLAYING} && !document.querySelector('#account').hidden`);
  await tab.until('localStorage.getItem("king-game-account") !== null');
  await tab.run(HELP);
  world.user = null;
  await tab.run("goTo('asking'); game.answer(!game.choice.canRefuse); step(3); saveKingdom();");
  await tab.run("document.dispatchEvent(new Event('visibilitychange')); window.realNow = Date.now; Date.now = () => realNow() + 20000; window.dispatchEvent(new Event('focus'))");
  await pause(500);
  assert.equal(await tab.run(IS_PLAYING), true, 'nobody is disturbed in the middle of the day');
  assert.equal(await tab.run('playUntilEvening()'), 'summary');
  await letTheButtonCome(tab);
  return tab;
}

test('a sign-in that runs out is asked for again in the evening, and nothing is lost', options, async () => {
  const tab = await openSignedOutEvening();
  await tab.click('#next-day');
  await tab.until(`${TITLE} === 'You were signed out' && ${IS_SEEN}`);
  assert.equal(await tab.run('game.state'), 'summary');
  const decisions = await tab.run('game.decisions');
  assert.equal(await tab.run('JSON.parse(localStorage.getItem(SAVE_KEY)).decisions'), decisions);
  world.user = makeUser('Wanda');
  await tab.waitForLoad(() => press(tab)); // signed in again in another window: the page begins again
  await tab.until(IS_PLAYING);
  const end = Date.now() + 8000;
  while (world.save.kingdom?.decisions !== decisions && Date.now() < end) await pause(50);
  assert.equal(world.save.kingdom.decisions, decisions);
  assert.equal(await tab.run('game.decisions'), decisions);
});

test('when nobody can sign in then, the game goes on and asks in the next evening', options, async () => {
  const tab = await openSignedOutEvening();
  world.isDown = true;
  await tab.click('#next-day');
  await tab.until("game.state !== 'summary'");
  assert.equal(await tab.run(`document.querySelector('${GATE}').open`), false);
  await tab.until("document.querySelector('#toast').textContent.includes('Your kingdom is safe here')", 15);
  world.isDown = false;
  assert.equal(await tab.run("goTo('asking'), playUntilEvening()"), 'summary');
  await letTheButtonCome(tab);
  await tab.click('#next-day');
  await tab.until(`${TITLE} === 'You were signed out' && ${IS_SEEN}`);
});

test('the name stands in the account window and can be changed there', options, async () => {
  world.user = makeUser('Wanda');
  const tab = await open();
  await tab.until(`${IS_PLAYING} && !document.querySelector('#account').hidden`);
  await tab.click('#account');
  await tab.until("document.querySelector('.account-name h3').textContent === 'Wanda'");
  await tab.run('new Promise((resolve) => setTimeout(() => resolve(true), 500))');
  await tab.click('.account-name button');
  await tab.until(`${TITLE} === 'Another name for your kingdom'`);
  await press(tab, '.answer.refuse');
  await tab.until("document.querySelector('.account-window').open");
  assert.deepEqual(world.namings, []);
  await pause(500);
  await tab.click('.account-name button');
  await tab.until(`document.querySelector('${GATE}').open`);
  await tab.run(`document.querySelector('${GATE} input').select()`);
  await tab.type('Tildaland');
  await press(tab, '.answer');
  await tab.until("document.querySelector('.account-name h3').textContent === 'Tildaland'");
  assert.deepEqual(world.namings, ['Tildaland']);
  await pause(500);
  await tab.waitForLoad(() => tab.click('.account-window .answer.refuse'));
  await tab.until(`${TITLE} === 'The throne is yours'`);
});

test('on a computer of one\'s own the game needs no server, and an account there no name', options, async () => {
  world.isDown = true;
  const alone = await open({ address: server.address });
  await alone.until(IS_PLAYING);
  await alone.close();
  Object.assign(world, { isDown: false, user: { name: 'Realname', picture: null, isAdmin: false } });
  const tab = await open({ address: server.address });
  await tab.until(IS_PLAYING);
});

test('the window fits every screen', options, async () => {
  const states = [{}, { isDown: true }, { user: makeUser(null) }];
  for (const size of SIZES) {
    for (const state of states) {
      Object.assign(world, { isDown: false, user: null }, state);
      const tab = await open({ size });
      await tab.until(IS_SEEN);
      await pause(400);
      const cut = await tab.run(`(() => {
        const parts = [document.querySelector('${GATE}'), ...document.querySelectorAll('${GATE} :is(h2, p, input, button, a)')];
        const isCut = ({ left, top, right, bottom }) => left < 0 || top < 0 || right > innerWidth || bottom > innerHeight;
        return parts.filter((part) => isCut(part.getBoundingClientRect())).map((part) => part.className || part.tagName);
      })()`);
      assert.deepEqual(cut, [], `${size.width} x ${size.height} ${JSON.stringify(state)}`);
      const isTooLong = await tab.run(`(() => { const box = document.querySelector('${GATE}'); return box.scrollHeight > box.clientHeight + 1 || box.scrollWidth > box.clientWidth + 1; })()`);
      assert.equal(isTooLong, false);
      await tab.close();
      openTab = null;
    }
  }
});
