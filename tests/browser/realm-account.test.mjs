// Debts and happiness go to the account and come back on another device.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { assertNoProblems, options, useBrowser, whenReady } from './realm-page.mjs';

const USER = { name: 'Test Player', picture: null, isAdmin: false };
const DEBTS = { gold: -170, bread: -11, wood: -4, people: 52, happiness: 23 };
let save = { kingdom: null, savedAt: null };

function answerFor(request, body) {
  const { pathname } = new URL(request.url, 'http://localhost');
  if (pathname === '/api/me') return { body: { loginReady: true, user: USER } };
  if (pathname === '/api/save' && request.method === 'GET') return { body: save };
  if (pathname === '/api/save') {
    save = { kingdom: body.kingdom, savedAt: body.savedAt };
    return { body: { savedAt: body.savedAt } };
  }
  return { body: { guests: null } };
}
const page = useBrowser(answerFor);

test('another device opens the kingdom with its debts and its happiness', options, async () => {
  const first = await page.open();
  await first.run(`goTo('asking'); game.answer(true); step(3); setStock(${JSON.stringify(DEBTS)}); saveKingdom();`);
  await first.waitForLoad(() => first.send('Page.reload')); // the account looks at the save when the page opens
  await whenReady(first);
  const end = Date.now() + 15000;
  while (save.kingdom?.stock.gold !== DEBTS.gold && Date.now() < end) await new Promise((resolve) => { setTimeout(resolve, 100); });
  assert.deepEqual(save.kingdom?.stock, DEBTS);

  const second = await page.open();
  await second.until("typeof stockBar === 'object' && stockBar.amountOf('gold') === -170", 15);
  await whenReady(second);
  assert.deepEqual(await second.run('stockBar.amounts()'), DEBTS);
  assert.equal(await second.run('game.decisions'), 1);
  assertNoProblems(second);
});
