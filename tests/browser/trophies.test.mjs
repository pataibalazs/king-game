// The trophy room in the real game: a new kingdom, an old save, everything found, and three sizes of the window.
import assert from 'node:assert/strict';
import { after, afterEach, before, test } from 'node:test';
import { CHROME, openBrowser, pause, startServer } from './browser.mjs';

const options = { skip: CHROME ? false : 'no Chrome on this computer' };
const SIZES = {
  wide: { width: 1400, height: 788, pages: 3 },
  flat: { width: 844, height: 390, dots: 2, isPhone: true, pages: 3 },
  upright: { width: 390, height: 844, dots: 2, isPhone: true, pages: 5 },
};
const IS_READY = "typeof albumWindow === 'object' && document.querySelector('#day').textContent !== ''";
const FIND_ALL = `
  TROPHY_GIFTS.forEach(({ guest, visit }) => { game.audience.guestBook.planner.history.get(guest).visitsDone = visit; });
  ROYAL_SEALS.forEach(({ id }) => album.records.seals.set(id, { isNew: false }));
`;
let browser;
let server;
let openTab = null; // only one at a time, the sounds of several games together block each other

before(async () => {
  if (!CHROME) return;
  browser = await openBrowser();
  server = await startServer((request) => {
    const { pathname, searchParams } = new URL(request.url, 'http://localhost');
    if (pathname === '/api/me') return { body: { loginReady: false, user: null } };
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

const realProblems = (tab) => tab.problems.filter((text) => !text.includes('favicon'));
const plateOf = (tab) => tab.run("document.querySelector('.trophy-plate').textContent");
const foundTitles = (tab) => tab.run("[...document.querySelectorAll('.trophy-spot.is-found')].map((spot) => spot.getAttribute('aria-label'))");

async function openGame(size = SIZES.wide) {
  const tab = await browser.newPage(size);
  openTab = tab;
  await tab.goTo(server.address);
  await tab.until(IS_READY);
  return tab;
}

// Over the map, as a player goes there.
async function goToTrophies(tab) {
  await tab.click('#map-button');
  await tab.click("[data-spot='trophies']");
  await tab.until("places.now === 'trophies' && !places.veil.isActive");
}

test('a new kingdom: the tower is open, its shelves are empty, and a yes fills one', options, async () => {
  const tab = await openGame();
  assert.equal(await tab.run("document.getElementById('map-button').classList.contains('has-news')"), false);
  await goToTrophies(tab);
  assert.equal(await plateOf(tab), 'Empty shelves. How very tidy!');
  await tab.until("document.querySelector('.trophy-plate').textContent === 'Gifts: 0 of 26'");
  const labels = await tab.run("[...new Set([...document.querySelectorAll('.trophy-spot')].map((spot) => spot.getAttribute('aria-label')))]");
  assert.deepEqual(labels, ['An empty place']);
  const markup = await tab.run("document.querySelector('.place-trophies').innerHTML");
  const secrets = await tab.run('TROPHY_GIFTS.flatMap(({ guest, title, words }) => [guest, title, words])');
  assert.deepEqual(secrets.filter((secret) => markup.includes(secret)), []);
  await tab.click('.trophy-spot');
  assert.equal(await plateOf(tab), 'This place is still empty.');
  assert.equal(await tab.run("document.querySelector('.trophy-card').open"), false);

  await tab.click('#home');
  await tab.until("places.now === 'hall' && !places.veil.isActive");
  await tab.run(`(() => {
    const { guestBook } = game.audience;
    const request = guestBook.requestOf('linus-hum');
    game.audience.record(request, game.day, true, 1);
    game.onAnswer(request, true);
  })()`);
  const news = await tab.run('places.messages.map(({ text }) => text)');
  assert.ok(news.includes('On the shelf: Jar of Meadow Honey'), news.join());
  await goToTrophies(tab);
  assert.deepEqual(await foundTitles(tab), ['Jar of Meadow Honey', 'Somebody at the Door']);
  await tab.click('.trophy-spot.is-found');
  await tab.until("document.querySelector('.trophy-card').open");
  const card = await tab.run("['h2', '.trophy-words', '.trophy-giver'].map((part) => document.querySelector(`.trophy-card ${part}`).textContent)");
  assert.deepEqual(card, ['Jar of Meadow Honey', 'The spoon went in on Tuesday. It is still in there.', 'Brought by Linus Hum']);
  await tab.click('.trophy-card .answer');
  await tab.until("!document.querySelector('.trophy-card').open");
  assert.deepEqual(realProblems(tab), []);
});

test('an old save fills the shelves, without a mark for news on the map', options, async () => {
  const tab = await openGame();
  await tab.run(`(() => {
    const { history } = game.audience.guestBook.planner;
    history.get('greta-goldenrind').visitsDone = 4;
    history.get('bruna-the-blacksmith').visitsDone = 2;
    history.get('scruff-mcbark').visitsDone = 2;
    saveKingdom();
    kingdomSave.isOff = true;
    const save = JSON.parse(localStorage.getItem(SAVE_KEY));
    save.shown = ['hall']; // from a time before the tower
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  })()`);
  await tab.reload();
  await tab.until(IS_READY);
  await pause(300);
  assert.equal(await tab.run("document.getElementById('map-button').classList.contains('has-news')"), false);
  await goToTrophies(tab);
  assert.deepEqual(await foundTitles(tab), ['Cheese, a Little Alive', 'Chest from the Garden']);
  await tab.reload();
  await tab.until(IS_READY);
  await goToTrophies(tab);
  assert.equal((await foundTitles(tab)).length, 2);
  assert.deepEqual(realProblems(tab), []);
});

test('the keys walk along the gallery, Escape puts a thing back and then leaves', options, async () => {
  const tab = await openGame();
  await tab.run(FIND_ALL);
  await goToTrophies(tab);
  const press = async (key) => {
    await tab.send('Input.dispatchKeyEvent', { type: 'keyDown', key, code: key, windowsVirtualKeyCode: { ArrowRight: 39, ArrowLeft: 37, Escape: 27 }[key] });
    await tab.send('Input.dispatchKeyEvent', { type: 'keyUp', key, code: key });
  };
  await press('ArrowRight');
  await tab.until('Math.abs(places.room.camera - 168) < 0.5');
  await press('ArrowLeft');
  await tab.until('Math.abs(places.room.camera) < 0.5');
  await tab.click('.trophy-spot.is-found');
  await tab.until("document.querySelector('.trophy-card').open");
  await press('Escape');
  await tab.until("!document.querySelector('.trophy-card').open");
  assert.equal(await tab.run('places.now'), 'trophies');
  await press('Escape');
  await tab.until("places.now === 'hall'");
  assert.deepEqual(realProblems(tab), []);
});

for (const [name, size] of Object.entries(SIZES)) {
  test(`${name}: everything can be reached and read, and nothing is cut`, options, async () => {
    const tab = await openGame(size);
    await tab.run(FIND_ALL);
    await goToTrophies(tab);
    const reached = new Set();
    for (let page = 1; page <= size.pages; page += 1) {
      // What can really be tapped here: whole in the picture, and nothing lies over its middle.
      const spots = await tab.run(`(() => {
        const spots = [...document.querySelectorAll('.trophy-spot')];
        const free = spots.filter((spot) => {
          const { left, right, top, bottom } = spot.getBoundingClientRect();
          const isWhole = left >= -1 && right <= innerWidth + 1 && top >= 0 && bottom <= innerHeight;
          return isWhole && document.elementFromPoint((left + right) / 2, (top + bottom) / 2) === spot;
        });
        return free.map((spot) => spot.getAttribute('aria-label'));
      })()`);
      spots.forEach((title) => reached.add(title));
      const isLast = page === size.pages;
      assert.equal(await tab.run("document.querySelector('.trophy-walk:last-child').disabled"), isLast, `page ${page}`);
      if (isLast) break;
      const before = await tab.run('places.room.camera');
      await tab.click('.trophy-walk:last-child');
      await tab.until(`places.room.camera > ${before} && (() => { const now = places.room.camera; const share = now / 28; return Math.abs(share - Math.round(share)) < 0.02 && now === window.lastCamera || (window.lastCamera = now, false); })()`);
      await pause(120);
    }
    assert.equal(reached.size, 42);
    assert.equal(await plateOf(tab), 'Royal seals: 16 of 16');

    const problems = await tab.run(`(() => {
      const problems = [];
      const { room } = places;
      [...room.gifts, ...room.seals].forEach((spot) => {
        room.lookAt(spot);
        const card = room.card.getBoundingClientRect();
        const isWhole = card.left >= 0 && card.top >= 0 && card.right <= innerWidth && card.bottom <= innerHeight;
        const isFull = room.card.scrollHeight > room.card.clientHeight + 1 || room.card.scrollWidth > room.card.clientWidth + 1;
        if (!isWhole || isFull) problems.push(room.card.querySelector('h2').textContent);
        room.card.close();
      });
      document.querySelectorAll('.trophy-plate, .home, .trophy-walk').forEach((node) => {
        const { left, right, top, bottom } = node.getBoundingClientRect();
        const isInside = left >= 0 && right <= innerWidth && top >= 0 && bottom <= innerHeight;
        if (!isInside || node.scrollWidth > node.clientWidth + 1) problems.push(node.className);
      });
      return problems;
    })()`);
    assert.deepEqual(problems, []);

    await tab.run("places.arrive('hall'); places.openMap()");
    await pause(500);
    const names = await tab.run(`[...document.querySelectorAll('.spot-name')].map((node) => {
      const { left, right, top, bottom } = node.getBoundingClientRect();
      return { text: node.textContent, left, right, top, bottom };
    })`);
    const isApart = (one, other) => one.right <= other.left || other.right <= one.left || one.bottom <= other.top || other.bottom <= one.top;
    const tower = names.find(({ text }) => text === 'Trophy room');
    const others = names.filter((other) => other !== tower);
    others.forEach((other) => assert.ok(isApart(tower, other), `the name of the tower and ${other.text}`));
    assert.deepEqual(realProblems(tab), []);
  });
}
