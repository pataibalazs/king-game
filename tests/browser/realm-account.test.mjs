// Debts and happiness go to the account and come back on another device.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { assertNoProblems, options, useBrowser, whenReady } from './realm-page.mjs';

const USER = { name: 'Test Player', picture: null, isAdmin: false };
const DEBTS = { gold: -170, bread: -11, wood: -4, people: 52, happiness: 23 };

// An account of its own for every test.
function accountOf(user) {
  const account = { save: { kingdom: null, savedAt: null } };
  account.answerFor = (request, body) => {
    const { pathname } = new URL(request.url, 'http://localhost');
    if (pathname === '/api/me') return { body: { loginReady: true, user } };
    if (pathname === '/api/save' && request.method === 'GET') return { body: account.save };
    if (pathname === '/api/save') {
      account.save = { kingdom: body.kingdom, savedAt: body.savedAt };
      return { body: { savedAt: body.savedAt } };
    }
    return { body: { guests: null } };
  };
  return account;
}
const page = useBrowser();

test('another device opens the kingdom with its debts and its happiness', options, async () => {
  const account = accountOf(USER);
  page.answerFor = account.answerFor;
  const first = await page.open();
  await first.run(`goTo('asking'); game.answer(true); step(3); setStock(${JSON.stringify(DEBTS)}); saveKingdom();`);
  await first.waitForLoad(() => first.send('Page.reload')); // the account looks at the save when the page opens
  await whenReady(first);
  const end = Date.now() + 15000;
  while (account.save.kingdom?.stock.gold !== DEBTS.gold && Date.now() < end) await new Promise((resolve) => { setTimeout(resolve, 100); });
  assert.deepEqual(account.save.kingdom?.stock, DEBTS);

  const second = await page.open();
  await second.until("typeof stockBar === 'object' && stockBar.amountOf('gold') === -170", 15);
  await whenReady(second);
  assert.deepEqual(await second.run('stockBar.amounts()'), DEBTS);
  assert.equal(await second.run('game.decisions'), 1);
  assertNoProblems(second);
});

test('an admin calls a guest while the tax collector and the angry villagers wait, and nobody gets lost', options, async () => {
  const account = accountOf({ ...USER, isAdmin: true });
  page.answerFor = account.answerFor;
  const tab = await page.open();
  await tab.run(`(async () => {
    for (const address of PANEL_SCRIPTS) {
      const script = document.createElement('script');
      const isLoaded = new Promise((resolve) => { script.onload = resolve; });
      script.src = address;
      document.head.append(script);
      await isLoaded;
    }
  })()`);
  await tab.run(`goTo('asking'); setStock({ gold: -200, bread: -20, wood: -20, people: 40, happiness: -20 }); finishDay(false); game.goToSleep(); goTo('morning');`);
  await tab.run('{ window.panelKingdom = new PanelKingdom({ game, places, fleet, audience, stockBar }); true; }');
  const idsNow = () => tab.run('game.openRequests.map(({ id }) => id)');
  const before = await idsNow();
  assert.equal(before[0], 'tax-collector');
  const nextWords = await tab.run('panelKingdom.nextRequest.words');
  assert.doesNotMatch(nextWords, /[{}]/);

  const absent = await tab.run("[...audience.guestBook.guests.keys()].find((id) => !game.openRequests.some((request) => request.id === id) && !audience.guestBook.requests.some((request) => request.id === id))");
  await tab.run(`panelKingdom.change(() => panelKingdom.callNext('${absent}', 0))`);
  const withNewGuest = await idsNow();
  assert.deepEqual(withNewGuest.slice(0, 2), [absent, 'tax-collector']);
  assert.equal(withNewGuest.length, 4);
  assert.ok(withNewGuest.includes('angry-villagers'));

  const lastOne = await tab.run(`${JSON.stringify(withNewGuest)}.findLast((id) => audience.guestBook.guests.has(id))`);
  await tab.run(`panelKingdom.change(() => panelKingdom.callNext('${lastOne}', 0))`);
  const afterSwap = await idsNow();
  assert.equal(afterSwap[0], lastOne);
  assert.deepEqual([...afterSwap].sort(), [...withNewGuest].sort());

  const answered = await tab.run('finishDay(false)');
  assert.equal(answered.length, 7);
  assert.equal(answered.filter((id) => id === 'tax-collector').length, 1);
  assertNoProblems(tab);
});

// A page that takes over the kingdom of the account loads again by itself, before or after its helpers were there.
test('the helpers of these tests can come twice into one page', options, async () => {
  const tab = await page.open();
  await whenReady(tab);
  assert.equal(await tab.run("goTo('asking')"), 'asking');
  const answered = await tab.run('finishDay(false)');
  assert.equal(answered.length, 7);
  assertNoProblems(tab);
});
