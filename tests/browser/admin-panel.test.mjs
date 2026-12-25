// The admin panel in the real game: only admins see it, every group works, and everything can be put back.
import assert from 'node:assert/strict';
import { after, afterEach, before, beforeEach, test } from 'node:test';
import { CHROME, openBrowser, pause, startServer } from './browser.mjs';
import { openWindow } from './windows.mjs';

const options = { skip: CHROME ? false : 'no Chrome on this computer' };
const SIZES = {
  wide: { width: 1400, height: 788 },
  flat: { width: 844, height: 390, dots: 2, isPhone: true },
  upright: { width: 390, height: 844, dots: 2, isPhone: true },
};
const PAGES = ['kingdom', 'guests', 'places', 'lasting', 'gifts', 'faces'];
const PANEL = '.admin-panel';
const LINKS = "[...document.querySelectorAll('.account-window .account-link')]";
const SAVED = 'JSON.parse(localStorage.getItem(SAVE_KEY))';
let browser;
let server;
let openTab = null;
let user = null; // whoever is signed in
let accountSave = null; // what the account keeps: { kingdom, savedAt }

function answerFor(request, body) {
  const { pathname } = new URL(request.url, 'http://localhost');
  if (pathname === '/api/me') return { body: { loginReady: true, user } };
  if (pathname === '/api/save' && request.method === 'GET') return { body: accountSave ?? { kingdom: null, savedAt: null } };
  if (pathname === '/api/save') {
    const { kingdom, savedAt } = body;
    accountSave = { kingdom, savedAt };
    return { body: { savedAt } };
  }
  return { body: { guests: null } };
}

before(async () => {
  if (!CHROME) return;
  browser = await openBrowser();
  server = await startServer(answerFor);
});
beforeEach(() => {
  user = { name: 'Test Player', picture: null, isAdmin: true };
  accountSave = null;
});
// A page that is left sends its kingdom to the account, and the next test must not get it.
afterEach(async () => {
  await openTab?.goTo(`${server.address}/privacy.html`);
  await pause(100);
  await openTab?.send('Page.close');
  openTab = null;
});
after(async () => {
  await browser?.close();
  server?.close();
});

const realProblems = (tab) => tab.problems.filter((text) => !text.includes('favicon'));
const key = (name) => `${PANEL} [data-key="${name}"]`;
const isOn = (tab, name) => tab.run(`document.querySelector('${key(name)}').getAttribute('aria-checked') === 'true'`);
const statusOf = (tab) => tab.run("document.querySelector('.panel-status').textContent");

// The court has windows that open by themselves, and before some nights a dream, a supper or trouble. Here nobody would close them.
const KEEP_CALM = `{
  windowQueue.holds = () => false;
  kingdomWindows.filter(({ isOpen }) => isOpen).forEach((window) => window.close());
  ['dreams', 'royal-supper', 'night-events'].forEach((name) => { kingdom.part(name).holds = () => false; });
  talk.isOff = true; // everybody comes to the point
  game.outcome.bringChest = () => false; // nobody would choose one of the three chests
  kingdom.part('pocket').win = () => null; // nobody would press "Take it"
  while (speechBubble.isInDialogue) speechBubble.advanceDialogue();
}`;

async function isReady(tab) {
  await tab.until("!document.querySelector('#account').hidden");
  await tab.until("game.state === 'asking'");
  await tab.run(KEEP_CALM);
}

async function openGame(size = SIZES.wide) {
  const tab = await browser.newPage(size);
  openTab = tab;
  await tab.goTo(`${server.address}/privacy.html`); // the storage of the test before this one
  await tab.run('localStorage.clear()');
  await tab.goTo(`${server.address}/play`);
  await isReady(tab);
  return tab;
}

async function openPanel(tab) {
  await openWindow(tab, '#account', '.account-window');
  await tab.run(`${LINKS}.find((link) => link.textContent === 'Admin panel').dataset.test = 'panel'`);
  await tab.click('[data-test=panel]');
  await stands(tab);
}

async function stands(tab) {
  await tab.until(`document.querySelector('${PANEL}')?.open`);
  await tab.run(`Promise.all(document.querySelector('${PANEL}').getAnimations().map(({ finished }) => finished)).then(() => 1)`);
}

async function turnTo(tab, page) {
  await tab.click(`[data-panel-page=${page}]`);
  await tab.until(`document.querySelector('.panel-page').dataset.panel === '${page}'`, 2);
}

async function closePanel(tab) {
  await tab.click('#panel-close');
  await tab.until(`!document.querySelector('${PANEL}').open && !AdminPanel.only.kingdom.hasNewThings`);
}

async function setAmount(tab, name, amount) {
  await tab.click(key(name));
  await tab.run(`document.querySelector('${key(name)}').select()`);
  await tab.type(String(amount));
  await tab.click(key(`${name}-set`));
}

// Lets time run until something is true, without waiting for it.
const runGameUntil = (tab, wanted) => tab.run(`{
  let steps = 0;
  while (!(${wanted}) && steps < 5000) { game.update(0.05); steps += 1; }
  if (steps === 5000) throw new Error('it never came to ${wanted.replaceAll("'", '')}');
}`);

// The advisor speaks first in a new kingdom, and he is not in the guest book. He gets a yes, and then a guest stands there.
const hearGuest = (tab) => tab.run(`{
  const isHere = () => game.state === 'asking' && audience.guestBook.guests.has(game.queue.first.request.id);
  for (let steps = 0; steps < 5000 && !isHere(); steps += 1) {
    if (game.state === 'asking') game.answer(true);
    game.update(0.05);
  }
  if (!isHere()) throw new Error('no guest came');
}`);

async function answerDay(tab) {
  return tab.run(`(() => {
    const ids = [];
    let steps = 0;
    while (game.state !== 'summary' && steps < 9000) {
      if (game.state === 'asking') {
        ids.push(game.queue.first.request.id);
        stockBar.set({ ...stockBar.amounts(), gold: 5000, bread: 500, wood: 500, people: 20, happiness: 500 }); // so every yes can be paid, and the village is too small for a trial
        game.answer(true);
      }
      game.update(0.05);
      steps += 1;
    }
    return ids;
  })()`);
}

test('players and people who are not signed in never see it', options, async () => {
  const usual = { name: 'Test Player', picture: null, isAdmin: false };
  for (const somebody of [usual, null]) {
    user = somebody;
    const tab = await openGame();
    await openWindow(tab, '#account', '.account-window');
    const texts = await tab.run(`${LINKS}.map((link) => link.textContent)`);
    assert.deepEqual(texts, somebody ? ['What is stored about you', 'Delete my account'] : ['What is stored about you']);
    const loaded = await tab.run("performance.getEntriesByType('resource').map(({ name }) => name).filter((name) => name.includes('src/panel') || name.includes('panel.css'))");
    assert.deepEqual(loaded, []);
    assert.ok(!('panelChanges' in await tab.run(SAVED)));
    assert.deepEqual(realProblems(tab), []);
  }
});

Object.entries(SIZES).forEach(([name, size]) => {
  test(`${name}: every page fits, and the amounts stay in sight`, options, async () => {
    const tab = await openGame(size);
    await openPanel(tab);
    for (const page of PAGES) {
      await turnTo(tab, page);
      const { tooWide, small, isOutside } = await tab.run(`(() => {
        const page = document.querySelector('.panel-page');
        const controls = [...page.querySelectorAll('button, input')];
        const { left, right, top, bottom } = document.querySelector('${PANEL}').getBoundingClientRect();
        const edges = page.getBoundingClientRect();
        const sticksOut = (control) => { const box = control.getBoundingClientRect(); return box.left < edges.left || box.right > edges.right + 1; };
        return {
          tooWide: page.scrollWidth > page.clientWidth || controls.some(sticksOut) || controls.some((control) => control.scrollWidth > control.clientWidth + 1),
          small: controls.filter((control) => parseFloat(getComputedStyle(control.querySelector('b') ?? control).fontSize) < 10.4).length,
          isOutside: left < 0 || top < 0 || right > innerWidth || bottom > innerHeight,
        };
      })()`);
      assert.deepEqual({ page, tooWide, small, isOutside }, { page, tooWide: false, small: 0, isOutside: false });
    }
    const isCovered = await tab.run(`(() => {
      const panel = document.querySelector('${PANEL}').getBoundingClientRect();
      const amounts = [...document.querySelectorAll('.stock-label')].map((label) => label.getBoundingClientRect());
      return amounts.some(({ left, right, top, bottom }) => left < panel.right && right > panel.left && top < panel.bottom && bottom > panel.top);
    })()`);
    assert.equal(isCovered, false);
    await turnTo(tab, 'kingdom');
    await tab.click(key('wood+100'));
    assert.equal(await tab.run("document.querySelectorAll('.stock-label b')[2].textContent"), '120');
    assert.deepEqual(realProblems(tab), []);
  });
});

test('goods and the day: quick steps, exact numbers, the keyboard, and what is not a number', options, async () => {
  const tab = await openGame();
  const { words, decisions } = await tab.run('({ words: game.queue.first.request.words, decisions: game.decisions })');
  await openPanel(tab);
  await tab.click(key('gold+10'));
  await tab.click(key('gold+1000'));
  assert.equal(await tab.run("stockBar.amountOf('gold')"), 1160);
  assert.equal(await tab.run('document.activeElement.dataset.key'), 'gold+1000', 'the focus stays');
  await setAmount(tab, 'bread', 0);
  await setAmount(tab, 'people', 999999999);
  await tab.click(key('people+1000'));
  const { gold, bread, wood, people } = await tab.run('stockBar.amounts()');
  assert.deepEqual({ gold, bread, wood, people }, { gold: 1160, bread: 0, wood: 20, people: 999999999 });
  assert.equal(await tab.run("document.querySelectorAll('.panel-icon').length === STOCK_ITEMS.length"), true);
  await setAmount(tab, 'people', '-5');
  assert.match(await tab.run("document.querySelector('.panel-note.is-problem:not(:empty)').textContent"), /whole numbers/);
  assert.equal(await tab.run("stockBar.amountOf('people')"), 999999999);
  await tab.run(`document.querySelector('${key('day')}').focus()`);
  await tab.type('30');
  await tab.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Enter', code: 'Enter', text: '\r', windowsVirtualKeyCode: 13 });
  await tab.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
  assert.equal(await tab.run('game.day'), 30);
  assert.equal(await tab.run("document.querySelector('#day').textContent.includes('30')"), true);
  await closePanel(tab);
  assert.deepEqual(await tab.run('({ words: game.queue.first.request.words, decisions: game.decisions })'), { words, decisions });
  const guests = await answerDay(tab);
  assert.equal(guests.length, 7);
  await tab.run('game.goToSleep()');
  await runGameUntil(tab, "game.state === 'arriving'");
  assert.equal(await tab.run('game.day'), 31);
  assert.equal(await tab.run("game.room.levels.gold === levelOf('gold', stockBar.amountOf('gold'))"), true);
  assert.deepEqual(realProblems(tab), []);
});

test('happiness ends where the game ends it, the panel says so, and more people raise the limit at once', options, async () => {
  const tab = await openGame();
  const wordsOf = () => tab.run(`document.querySelector('${key('happiness')}').form.textContent`);
  await openPanel(tab);
  await tab.run("AdminPanel.only.kingdom.setGood('people', 10); AdminPanel.only.kingdom.setGood('happiness', 10); AdminPanel.only.showPage()");
  assert.match(await wordsOf(), /At most 25 with so many people\./);
  await setAmount(tab, 'happiness', 5000);
  assert.match(await wordsOf(), /Only whole numbers from -20 to 25\./);
  assert.equal(await tab.run("stockBar.amountOf('happiness')"), 10);
  await tab.click(key('happiness+1000'));
  assert.equal(await tab.run("stockBar.amountOf('happiness')"), 25);
  await setAmount(tab, 'people', 100);
  assert.match(await wordsOf(), /At most 150 with so many people\./);
  await setAmount(tab, 'happiness', 150);
  await setAmount(tab, 'gold', -200);
  assert.deepEqual(await tab.run("[stockBar.amountOf('happiness'), stockBar.amountOf('gold')]"), [150, -200]);
  assert.deepEqual(realProblems(tab), []);
});

test('lasting things, places, the harbour, gifts, faces and seals: all on, after a reload too, and all off', options, async () => {
  const tab = await openGame();
  const pageKeys = {
    lasting: ['In the castle', 'Who lives there', 'Outside the windows', 'Every morning', 'Who comes to the king'],
    places: ['places', 'harbour'], gifts: ['gifts'], faces: ['village', 'court', 'crafts', 'animals', 'special', 'far'],
  };
  const isEverything = (page) => tab.run(`[...document.querySelectorAll('.panel-page [role=switch]')].every((button) => button.getAttribute('aria-checked') === 'true')`);
  await openPanel(tab);
  for (const [page, groups] of Object.entries(pageKeys)) {
    await turnTo(tab, page);
    for (const group of groups) await tab.click(key(`${group}-all`));
    if (page !== 'faces') assert.equal(await isEverything(page), true, page);
  }
  await tab.click(key('seals-all'));
  assert.equal(await isEverything('faces'), true);
  await closePanel(tab);
  const look = `({
    towers: game.lasting.things.towers, hen: Boolean(game.hen), parrot: Boolean(game.lasting.parrot), hat: Boolean(game.king.hat), gifts: audience.morningGifts,
    places: places.openPlaces.length, crane: fleet.hasCrane, light: fleet.hasLight, master: fleet.hasMaster, ships: fleet.ships.length, levels: fleet.levels,
    trophies: TROPHY_GIFTS.filter((gift) => isTrophyFound(gift, audience.guestBook.planner.history)).length, faces: album.metCount(), seals: album.sealCount(),
  })`;
  const all = {
    towers: 2, hen: true, parrot: true, hat: true, gifts: { gold: 5, bread: 3, wood: 1, people: 1 },
    places: 6, crane: true, light: true, master: true, ships: 5, levels: { sails: 4, hold: 4, chest: 4 }, trophies: 26, faces: await tab.run('albumMembers().length'), seals: 16,
  };
  assert.deepEqual(await tab.run(look), all);
  await tab.run('saveKingdom()');
  assert.equal(await tab.run(`isKingdom(${SAVED})`), true);
  await tab.reload();
  await isReady(tab);
  assert.deepEqual(await tab.run(look), all, 'after a reload');
  assert.ok(await tab.run('kingdomSave.panelChanges') > 0);
  await openPanel(tab);
  for (const [page, groups] of Object.entries(pageKeys)) {
    await turnTo(tab, page);
    for (const group of groups) await tab.click(key(`${group}-none`));
    if (page === 'faces') await tab.click(key('seals-none'));
  }
  await closePanel(tab);
  const none = {
    towers: 0, hen: false, parrot: false, hat: false, gifts: {}, places: 2, crane: false, light: false, master: false, ships: 1,
    levels: { sails: 0, hold: 0, chest: 0 }, trophies: 0, faces: 0, seals: 0,
  };
  assert.deepEqual(await tab.run(look), none);
  assert.deepEqual(realProblems(tab), []);
});

test('single switches: a later thing brings the earlier one, and no crane without a harbour', options, async () => {
  const tab = await openGame();
  await openPanel(tab);
  await turnTo(tab, 'lasting');
  await tab.click(key('orlando-archwright-2'));
  assert.equal(await isOn(tab, 'orlando-archwright-1'), true);
  await tab.click(key('orlando-archwright-1'));
  assert.equal(await isOn(tab, 'orlando-archwright-2'), false);
  await turnTo(tab, 'places');
  assert.equal(await tab.run(`document.querySelector('${key('crane')}').disabled`), true);
  await tab.click(key('pier'));
  await tab.click(key('crane'));
  assert.equal(await tab.run('fleet.hasCrane'), true);
  await tab.click(key('ships-3'));
  await tab.click(key('sails-2'));
  assert.deepEqual(await tab.run('[fleet.ships.length, fleet.levels.sails]'), [3, 2]);
  await tab.click(key('pier'));
  assert.equal(await tab.run('fleet.hasCrane || fleet.isOpen'), false);
  await turnTo(tab, 'faces');
  await tab.click(key('face-marmalade'));
  assert.equal(await tab.run(`document.querySelector('${key('seal-first-guest')}').disabled`), true, 'an earned seal rests');
  assert.deepEqual(realProblems(tab), []);
});

test('the next guest: found by name, any visit, while somebody speaks and in the evening, and still seven a day', options, async () => {
  const tab = await openGame();
  const speaker = await tab.run('game.queue.first.request.id');
  await openPanel(tab);
  await turnTo(tab, 'guests');
  await tab.click(key('search'));
  await tab.type('FARSI');
  assert.equal(await tab.run("document.querySelectorAll('.panel-guest').length"), 1);
  assert.equal(await tab.run("document.querySelector('.panel-warning')"), null, 'today nobody pushes in');
  await tab.click(key('guest-celeste-farsight'));
  assert.equal(await tab.run("document.querySelectorAll('.panel-visit').length"), 3);
  const isSpeaking = speaker === 'celeste-farsight';
  if (isSpeaking) return; // chance has brought her already
  await tab.click(key('visit-celeste-farsight-2'));
  assert.equal(await statusOf(tab), 'Celeste Farsight comes next.');
  assert.equal(await tab.run('game.lasting.things.star'), 0, 'the hall changes when the window is closed');
  await closePanel(tab);
  assert.equal(await tab.run('game.lasting.things.star'), 2);
  const guests = await answerDay(tab);
  assert.equal(guests.length, 7);
  assert.deepEqual(guests.slice(0, 2), [speaker, 'celeste-farsight']);
  assert.equal(await tab.run("audience.guestBook.planner.history.get('celeste-farsight').visitsDone"), 3);

  await tab.run("AdminPanel.open().then(() => 1)");
  await stands(tab);
  await turnTo(tab, 'guests');
  await tab.run("AdminPanel.only.guests.openId = 'celeste-farsight'; AdminPanel.only.showPage()");
  assert.match(await tab.run("document.querySelector('.panel-next').textContent"), /^First tomorrow/);
  assert.match(await tab.run("document.querySelector('.panel-warning').textContent"), /tax collector or the angry villagers may go first/);
  await tab.click(key('visit-celeste-farsight-0'));
  await closePanel(tab);
  assert.equal(await tab.run("document.querySelector('.summary').classList.contains('is-open')"), true);
  await tab.run('game.goToSleep()');
  await runGameUntil(tab, "game.state === 'arriving'");
  const tomorrow = await answerDay(tab);
  assert.equal(tomorrow.length, 7);
  assert.equal(tomorrow[0], 'celeste-farsight');
  assert.deepEqual(realProblems(tab), []);
});

test('whoever speaks cannot be called, and says the right thing when his things change', options, async () => {
  const tab = await openGame();
  await hearGuest(tab);
  const decisions = await tab.run('game.decisions');
  await openPanel(tab);
  await turnTo(tab, 'guests');
  const speaker = await tab.run('game.queue.first.request.id');
  await tab.run(`AdminPanel.only.guests.toggle('${speaker}')`);
  const { all, resting } = await tab.run("({ all: document.querySelectorAll('.panel-visit').length, resting: document.querySelectorAll('.panel-visit:disabled').length })");
  assert.equal(all, resting);
  await tab.run(`AdminPanel.only.change(() => AdminPanel.only.kingdom.setYesCount('${speaker}', 1))`);
  await closePanel(tab);
  const spoken = await tab.run("({ state: game.state, words: game.queue.first.request.words, wanted: audience.introduce(audience.guestBook.requestOf(game.queue.first.request.id)).words, bubble: document.querySelector('#bubble .words').textContent })");
  assert.equal(spoken.state, 'asking');
  assert.equal(spoken.words, spoken.wanted);
  assert.equal(spoken.bubble.replaceAll(/\s/g, ''), spoken.words.replaceAll(/\s/g, ''));
  assert.equal(await tab.run('game.decisions'), decisions);
});

test('whoever speaks begins again while the king is away: the whole sentence stands there when he comes back', options, async () => {
  const tab = await openGame();
  await tab.run("places.go('trophies')");
  await tab.until('places.isAway && !places.veil.isActive');
  await openPanel(tab);
  await tab.run('AdminPanel.only.kingdom.askAgain()');
  assert.deepEqual(await tab.run('[game.state, Boolean(game.bubble.whatIsNext)]'), ['asking', false]);
  assert.deepEqual(realProblems(tab), []);
});

test('in the harbour the harbour rests, and everything else works', options, async () => {
  const tab = await openGame();
  await openPanel(tab);
  await turnTo(tab, 'places');
  await tab.click(key('pier'));
  await closePanel(tab);
  await tab.run("places.go('harbour')");
  await tab.until("places.now === 'harbour' && !places.veil.isActive");
  await openPanel(tab);
  await turnTo(tab, 'places');
  const resting = await tab.run("[...document.querySelectorAll('.panel-page :disabled')].map(({ dataset }) => dataset.key)");
  ['pier', 'crane', 'lighthouse', 'master', 'ships-2', 'sails-1', 'harbour-all'].forEach((name) => assert.ok(resting.includes(name), name));
  assert.match(await tab.run("document.querySelector('.panel-page').textContent"), /Go back to the throne room first/);
  await tab.click(key('kitchen'));
  assert.equal(await tab.run("places.isOpen('kitchen')"), true);
  await turnTo(tab, 'guests');
  await tab.click(key('search'));
  await tab.type('gus o');
  assert.equal(await tab.run('places.now'), 'harbour', 'typing belongs to the field');
  await closePanel(tab);
  assert.equal(await tab.run('places.now'), 'harbour');
  assert.deepEqual(realProblems(tab), []);
});

test('everything can be put back, with two taps, and the mark goes too', options, async () => {
  const tab = await openGame();
  await tab.run('game.answer(true)');
  await runGameUntil(tab, "game.state === 'asking'");
  await tab.run('saveKingdom()');
  const before = await tab.run(SAVED);
  await openPanel(tab);
  await tab.click(key('gold+1000'));
  await tab.click(key('day+7'));
  await turnTo(tab, 'lasting');
  await tab.click(key('Who lives there-all'));
  await turnTo(tab, 'faces');
  await tab.click(key('animals-all'));
  await closePanel(tab);
  await tab.reload(); // the copy is still there
  await isReady(tab);
  assert.ok(await tab.run(`${SAVED}.panelChanges`) >= 4);
  await openPanel(tab);
  await tab.click(key('back'));
  assert.match(await statusOf(tab), /^Back to day 1\./);
  await tab.until('performance.now() - AdminPanel.only.askedAt > 450');
  await tab.waitForLoad(() => tab.click(key('back')));
  await isReady(tab);
  await tab.run('saveKingdom()');
  const afterwards = await tab.run(SAVED);
  const { savedAt: one, fleet: oneFleet, ...kingdom } = before;
  const { savedAt: other, fleet: otherFleet, ...restored } = afterwards;
  assert.deepEqual(restored, kingdom);
  assert.equal(otherFleet.ships.length, oneFleet.ships.length);
  assert.ok(other >= one);
  assert.equal(await tab.run('sessionStorage.getItem(PANEL_COPY)'), null);
  assert.ok(!('panelChanges' in accountSave.kingdom), 'the account has it too');
  assert.deepEqual(realProblems(tab), []);
});

test('putting back does not wash a kingdom that had the mark before', options, async () => {
  const tab = await openGame();
  await openPanel(tab);
  await tab.click(key('gold+10'));
  await tab.run('sessionStorage.clear()'); // as if the tab had been closed
  await tab.click(key('gold+100'));
  await tab.click(key('back'));
  await tab.until('performance.now() - AdminPanel.only.askedAt > 450');
  await tab.waitForLoad(() => tab.click(key('back')));
  await isReady(tab);
  await tab.run('saveKingdom()');
  assert.deepEqual(await tab.run("[stockBar.amountOf('gold'), JSON.parse(localStorage.getItem(SAVE_KEY)).panelChanges]"), [160, 1]);
  assert.deepEqual(realProblems(tab), []);
});

test('the account keeps the mark, and gives nothing back that the panel took out', options, async () => {
  const tab = await openGame();
  await hearGuest(tab);
  await tab.run('game.answer(true); saveKingdom()');
  await tab.reload();
  await isReady(tab);
  await openPanel(tab);
  await turnTo(tab, 'faces');
  const [face] = await tab.run('[...album.records.faces.keys()]');
  await tab.click(key(`face-${face}`));
  await closePanel(tab);
  await tab.reload();
  await isReady(tab);
  await tab.until('kingdomSave.panelChanges === 1');
  const end = Date.now() + 5000;
  while (accountSave?.kingdom.panelChanges !== 1 && Date.now() < end) await pause(50);
  assert.equal(accountSave.kingdom.panelChanges, 1);
  assert.deepEqual(Object.keys(accountSave.kingdom.album.faces), []);
  assert.equal(await tab.run('album.records.faces.size'), 0);
  assert.deepEqual(realProblems(tab), []);
});
