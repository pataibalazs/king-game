// Deleting an account: nobody loses it with a double click, and whoever wants it gone gets it gone.
import assert from 'node:assert/strict';
import { after, afterEach, before, test } from 'node:test';
import { CHROME, openBrowser, pause, startServer } from './browser.mjs';
import { openWindow } from './windows.mjs';

const options = { skip: CHROME ? false : 'no Chrome on this computer' };
const SIZES = [{ width: 1400, height: 788 }, { width: 844, height: 390, dots: 2 }, { width: 390, height: 844, dots: 2 }];
const USER = { name: 'Test Player', picture: null, isAdmin: false };
const WINDOW = '.account-window';
const DELETE_LINK = `${WINDOW} footer button`;
const DELETE_BUTTON = `${WINDOW} .answer.refuse`;
const TITLE = "document.querySelector('#account-title').textContent";
const QUESTION = 'Delete your account?';
let browser;
let server;
let openTab = null;
let deletions = 0;

function answerFor(request) {
  const { pathname } = new URL(request.url, 'http://localhost');
  if (pathname === '/api/me' && request.method === 'DELETE') {
    deletions += 1;
    return { body: { user: null } };
  }
  if (pathname === '/api/me') return { body: { loginReady: true, user: USER } };
  if (pathname === '/api/save' && request.method === 'GET') return { body: { kingdom: null, savedAt: null } };
  if (pathname === '/api/save') return { body: { savedAt: Date.now() } };
  return { body: { guests: null } };
}

before(async () => {
  if (!CHROME) return;
  browser = await openBrowser();
  server = await startServer(answerFor);
});
afterEach(async () => {
  await openTab?.send('Page.close');
  openTab = null;
});
after(async () => {
  await browser?.close();
  server?.close();
});

async function openAccount(size) {
  deletions = 0;
  const tab = await browser.newPage(size);
  openTab = tab;
  await tab.goTo(`${server.address}/play`);
  await tab.until("!document.querySelector('#account').hidden");
  await openWindow(tab, '#account', WINDOW);
  await tab.until(`${TITLE} === 'Your account'`);
  return tab;
}

async function press(tab, place, clickCount) {
  const mouse = { ...place, button: 'left', clickCount };
  await tab.send('Input.dispatchMouseEvent', { type: 'mousePressed', ...mouse });
  await tab.send('Input.dispatchMouseEvent', { type: 'mouseReleased', ...mouse });
}

const middleOf = (tab, selector) => tab.run(`(() => {
  const { left, top, width, height } = document.querySelector('${selector}').getBoundingClientRect();
  return { x: left + width / 2, y: top + height / 2 };
})()`);

SIZES.forEach((size) => {
  test(`at ${size.width} the second half of a double click deletes nothing`, options, async () => {
    const tab = await openAccount(size);
    const link = await middleOf(tab, DELETE_LINK);
    await press(tab, link, 1);
    await tab.until(`${TITLE} === '${QUESTION}'`);
    const deleteButton = await middleOf(tab, DELETE_BUTTON);
    await press(tab, link, 2);
    await press(tab, deleteButton, 1); // wherever the button is, it is too early
    await pause(300);
    assert.equal(deletions, 0);
    assert.equal(await tab.run(`document.querySelector('${WINDOW}').open && ${TITLE}`), QUESTION);
  });
});

test('after a moment the account can be deleted', options, async () => {
  const [size] = SIZES;
  const tab = await openAccount(size);
  await tab.click(DELETE_LINK);
  await tab.until(`${TITLE} === '${QUESTION}'`);
  assert.equal(await tab.run('document.activeElement.textContent'), 'Keep it');
  await tab.until(`!document.querySelector('${DELETE_BUTTON}').disabled`, 3);
  await tab.click(DELETE_BUTTON);
  await tab.until(`${TITLE} === 'Your account is deleted'`);
  assert.equal(deletions, 1);
});
