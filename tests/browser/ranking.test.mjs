// The window of the two rankings, with a server that is played here.
import assert from 'node:assert/strict';
import { after, afterEach, before, beforeEach, test } from 'node:test';
import { CHROME, openBrowser, startServer } from './browser.mjs';
import { openWindow } from './windows.mjs';

const options = { skip: CHROME ? false : 'no Chrome on this computer' };
const SIZES = [{ width: 1400, height: 788 }, { width: 844, height: 390, dots: 2 }, { width: 390, height: 844, dots: 2 }, { width: 320, height: 568, dots: 2 }];
const BUTTON = '#ranking-button';
const WINDOW = '.ranking-window';
const EVIL_NAME = '<img src=x>';
const NAMES = ['Marci', 'hencat', EVIL_NAME, 'Queen of the Potatoe', 'zsófi', 'Kovi', 'Tilda', 'Lotte', 'Mr. Pip', 'Ben'];
let browser;
let server;
let openTab = null;
let world; // what the server knows

function entriesOf(key) {
  const isGold = key === 'gold';
  const entries = NAMES.map((name, i) => ({ place: i + 1, name, amount: isGold ? 1234567 - i : 300 - i, day: 40 - i, isMine: false }));
  const own = { place: 27, name: 'Wanda', amount: isGold ? -150 : 12, day: 2, isMine: true };
  const shown = entries.filter(({ name }) => !world.hidden.includes(name));
  return world.isJoined ? [...shown, own] : shown;
}

function changeRanking(method, body) {
  world.changes.push([method, body]);
  if (body.name === 'Taken') return { status: 409, body: { error: 'x', trouble: 'name_taken' } };
  if (method === 'POST') Object.assign(world, { isJoined: true, name: world.name ?? body.name });
  if (method === 'DELETE') world.isJoined = false;
  if (method === 'PATCH') world.hidden = body.isHidden ? [body.name] : [];
  return { body: {} };
}

function answerFor(request, body) {
  const { pathname, searchParams } = new URL(request.url, 'http://localhost');
  if (pathname === '/api/me') return { status: world.meStatus, body: { loginReady: world.loginReady, user: world.user } };
  if (pathname === '/api/save') {
    if (request.method === 'PUT') world.saves.push(body);
    return { body: request.method === 'GET' ? { kingdom: null, savedAt: null } : { savedAt: body.savedAt } };
  }
  if (pathname !== '/api/ranking') return { body: { guests: null } };
  if (request.method !== 'GET') return changeRanking(request.method, body);
  if (world.isDown) return { status: 500, body: { error: 'Something went wrong' } };
  const isPersonal = searchParams.has('me');
  const { name, isJoined, isHidden, trouble } = world;
  const mine = isPersonal ? { name, isJoined, isHidden, isSaved: true, trouble } : null;
  const hidden = isPersonal && world.user.isAdmin ? world.hidden : null;
  const lists = world.isEmpty ? { people: [], gold: [] } : { people: entriesOf('people'), gold: entriesOf('gold') };
  return { body: { ...lists, mine, hidden } };
}

before(async () => {
  if (!CHROME) return;
  browser = await openBrowser();
  server = await startServer(answerFor);
});
beforeEach(() => {
  const user = { name: 'Realname', picture: null, isAdmin: false };
  world = { meStatus: 200, loginReady: true, user, name: null, isJoined: false, isHidden: false, trouble: null, hidden: [], changes: [], saves: [], isDown: false, isEmpty: false };
});
afterEach(async () => {
  await openTab?.send('Page.close');
  openTab = null;
});
after(async () => {
  await browser?.close();
  server?.close();
});

async function openGame(size = SIZES[0]) {
  const tab = await browser.newPage(size);
  openTab = tab;
  await tab.goTo(`${server.address}/index.html`);
  return tab;
}

async function openRanking(size) {
  const tab = await openGame(size);
  await tab.until(`!document.querySelector('${BUTTON}').hidden`);
  if (world.user) await tab.until("document.querySelector('#account').getAttribute('aria-label').startsWith('Signed in')");
  await openWindow(tab, BUTTON, WINDOW);
  await tab.until(`document.querySelector('${WINDOW} .ranking-words').textContent !== 'Counting...'`);
  return tab;
}

const textOf = (tab, selector) => tab.run(`document.querySelector('${WINDOW} ${selector}').textContent`);
const countOf = (tab, selector) => tab.run(`document.querySelectorAll('${WINDOW} ${selector}').length`);
const FOOT = '.ranking-foot';
const ROW = '.ranking-row';

test('a visitor sees both rankings and is asked quietly to sign in', options, async () => {
  world.user = null;
  const tab = await openRanking();
  assert.equal(await countOf(tab, ROW), 10);
  assert.equal(await textOf(tab, `${ROW}:nth-child(3) .ranking-name`), EVIL_NAME, 'a name is only text');
  assert.equal(await countOf(tab, '.ranking-row img'), 0);
  assert.equal(await textOf(tab, `${ROW} .ranking-amount`), '300');
  assert.equal(await textOf(tab, `${ROW} .ranking-day`), 'Day 40');
  await tab.click(`${WINDOW} [data-ranking="gold"]`);
  assert.equal(await textOf(tab, `${ROW} .ranking-amount`), '1,234,567');
  assert.equal(await textOf(tab, FOOT), 'Sign in to join');
  await tab.click(`${WINDOW} ${FOOT} button`);
  await tab.until("document.querySelector('.account-window').open");
  assert.equal(await tab.run(`document.querySelector('${WINDOW}').open`), false);
  const problems = tab.problems.filter((problem) => !problem.includes('favicon.ico'));
  assert.deepEqual(problems, []);
});

test('joining asks for a nickname, says what everybody will see, and can be taken back', options, async () => {
  const tab = await openRanking();
  assert.match(await textOf(tab, FOOT), /Everybody will see your nickname, your people, your gold and your day/);
  await tab.click(`${WINDOW} .answer[type="submit"]`);
  assert.deepEqual(world.changes, [], 'not without a nickname');
  await tab.click(`${WINDOW} input`);
  await tab.type('Taken');
  await tab.click(`${WINDOW} .answer[type="submit"]`);
  await tab.until(`document.querySelector('${WINDOW} .ranking-words').textContent === 'Somebody already has this nickname.'`);
  await tab.run(`document.querySelector('${WINDOW} input').value = 'Wanda'`);
  await tab.click(`${WINDOW} .answer[type="submit"]`);
  await tab.until(`document.querySelector('${WINDOW} .is-mine')`);
  assert.equal(await textOf(tab, '.is-mine.is-further-down .ranking-place'), '27');
  assert.equal(await textOf(tab, FOOT), 'Leave the ranking');
  await tab.click(`${WINDOW} [data-ranking="gold"]`);
  assert.equal(await textOf(tab, '.is-mine .is-below'), '\u2212150', 'debts are shown as they are');
  await tab.click(`${WINDOW} ${FOOT} button`);
  await tab.until(`!document.querySelector('${WINDOW} .is-mine')`);
  assert.deepEqual(world.changes, [['POST', { name: 'Taken' }], ['POST', { name: 'Wanda' }], ['DELETE', {}]]);
  assert.equal(await countOf(tab, 'input'), 0, 'the nickname is known now');
  await tab.click(`${WINDOW} .answer[type="submit"]`);
  await tab.until(`document.querySelector('${WINDOW} .is-mine')`);
  assert.deepEqual(world.changes.at(-1), ['POST', {}]);
});

test('whoever is not ranked is told why in one line', options, async () => {
  Object.assign(world, { name: 'Wanda', isJoined: true, trouble: 'marked' });
  const tab = await openRanking();
  assert.match(await textOf(tab, FOOT), /^This kingdom was changed with the admin panel, so it is not ranked\. A new kingdom will be\./);
  const later = [[{ trouble: 'impossible' }, /do not add up/], [{ isHidden: true, trouble: 'impossible' }, /^An admin has taken/]];
  for (const [change, words] of later) {
    Object.assign(world, change);
    await tab.run(`document.querySelector('${WINDOW}').close()`);
    await openWindow(tab, BUTTON, WINDOW);
    await tab.until(`document.querySelector('${WINDOW} ${FOOT}').textContent.match(${words})`);
  }
});

test('opening the ranking sends the kingdom as it is now', options, async () => {
  const tab = await openRanking();
  const [first] = world.saves;
  assert.equal(first.isChosen, false);
  await tab.run(`document.querySelector('${WINDOW}').close()`);
  await tab.run('window.realNow = Date.now; Date.now = () => window.realNow() + 60000; stockBar.apply({ gold: 3 })');
  await openWindow(tab, BUTTON, WINDOW);
  await tab.until(`document.querySelector('${WINDOW} .ranking-row')`);
  const last = world.saves.at(-1);
  assert.equal(world.saves.length, 2);
  assert.equal(last.kingdom.stock.gold, first.kingdom.stock.gold + 3);
});

test('an admin hides an entry and shows it again', options, async () => {
  world.user.isAdmin = true;
  const tab = await openRanking();
  await tab.click(`${WINDOW} ${ROW}:nth-child(3) button`);
  await tab.until(`document.querySelectorAll('${WINDOW} ${ROW}').length === 9`);
  assert.deepEqual(world.changes, [['PATCH', { name: EVIL_NAME, isHidden: true }]]);
  await tab.click(`${WINDOW} .ranking-hidden button`);
  await tab.until(`document.querySelectorAll('${WINDOW} ${ROW}').length === 10`);
});

test('an empty list, a server that fails, and no server at all', options, async () => {
  world.isEmpty = true;
  const tab = await openRanking();
  assert.equal(await textOf(tab, '.ranking-words'), 'Nobody is in the ranking yet.');
  world.isDown = true;
  await tab.run(`document.querySelector('${WINDOW}').close()`);
  await openWindow(tab, BUTTON, WINDOW);
  await tab.until(`document.querySelector('${WINDOW} .ranking-words').textContent.startsWith('The ranking cannot be read')`);
  assert.equal(await tab.run(`document.querySelector('${WINDOW} ${FOOT}').hidden`), true);
  await tab.send('Page.close');
  world.meStatus = 404;
  const alone = await openGame();
  await alone.until("Boolean(game)");
  await new Promise((resolve) => { setTimeout(resolve, 500); });
  assert.equal(await alone.run(`document.querySelector('${BUTTON}').hidden`), true);
});

test('without the sign-in everybody can look, and nobody is asked to sign in', options, async () => {
  Object.assign(world, { loginReady: false, user: null });
  const tab = await openRanking();
  assert.equal(await countOf(tab, ROW), 10);
  assert.equal(await tab.run(`document.querySelector('${WINDOW} ${FOOT}').hidden`), true);
});

test('the button finds its place in every size, and the window fits', options, async () => {
  for (const size of SIZES) {
    Object.assign(world, { name: 'Wanda', isJoined: false });
    const tab = await openRanking(size);
    const troubles = await tab.run(`(() => {
      const nodes = [...document.querySelectorAll('.gear:not([hidden]), .day, .stock')];
      const boxes = nodes.map((node) => [node.id || node.className, node.getBoundingClientRect()]);
      const isOut = (box) => box.left < -1 || box.top < -1 || box.right > innerWidth + 1;
      const isOver = (one, other) => one.left < other.right - 1 && other.left < one.right - 1 && one.top < other.bottom - 1 && other.top < one.bottom - 1;
      const outside = boxes.filter(([, box]) => isOut(box)).map(([name]) => name);
      const crossing = boxes.flatMap(([name, box], i) => boxes.slice(i + 1).filter(([, other]) => isOver(box, other)).map(([other]) => name + ' over ' + other));
      const dialog = document.querySelector('${WINDOW}');
      const parts = [dialog, ...dialog.querySelectorAll('.wardrobe-top, .ranking-tabs, .ranking-foot, .answer')];
      const cut = parts.filter((part) => { const box = part.getBoundingClientRect(); return isOut(box) || box.bottom > innerHeight + 1; }).map((part) => part.className);
      return [...outside, ...crossing, ...cut];
    })()`);
    assert.deepEqual(troubles, [], `${size.width} x ${size.height}`);
    await tab.send('Page.close');
    openTab = null;
  }
});
