// The book of faces in the real game: meeting people, the marks, opening the page again, a new kingdom and an old save.
import assert from 'node:assert/strict';
import { after, afterEach, before, test } from 'node:test';
import { CHROME, openBrowser, pause, startServer } from './browser.mjs';
import { openWindow, turnToPage } from './windows.mjs';

const options = { skip: CHROME ? false : 'no Chrome on this computer' };
const MEMBERS = 259; // everybody who can come into the book
const SIZES = {
  wide: { width: 1400, height: 788 },
  upright: { width: 390, height: 844, dots: 2, isPhone: true },
  small: { width: 360, height: 640, dots: 2, isPhone: true },
  flat: { width: 844, height: 390, dots: 2, isPhone: true },
};
const IS_READY = "typeof albumWindow === 'object' && document.querySelector('#day').textContent !== ''";
// The clock of the game runs as fast as the computer can.
const HELP = `
  const step = (seconds) => { for (let i = 0; i < seconds * 20; i += 1) places.update(1 / 20); };
  windowQueue.holds = () => false; // the windows that open by themselves would wait for a tap
  talk.isOff = true; // everybody comes to the point
  game.outcome.bringChest = () => false; // nobody would choose one of the three chests
  kingdom.part('pocket').win = () => null; // nobody would press "Take it"
  // In the first days only the founders come, and they have no page in the book. So two guests take the place of the first ones.
  const guests = ['marmalade', 'ben-the-carpenter'].filter((id) => audience.guestBook.guests.get(id));
  const waitForGuest = () => {
    for (let i = 0; i < 400 && game.state !== 'asking'; i += 1) step(0.5);
    const request = audience.introduce(audience.guestBook.requestOf(guests.shift()));
    Object.assign(game.queue.first, { request, look: request.look });
    game.startAsking();
    return game.state;
  };
`;
let browser;
let server;
let isLoginReady = false;
let openTab = null; // only one at a time, the sounds of several games together block each other

before(async () => {
  if (!CHROME) return;
  browser = await openBrowser();
  server = await startServer((request) => {
    const { pathname, searchParams } = new URL(request.url, 'http://localhost');
    if (pathname === '/api/me') return { body: { loginReady: isLoginReady, user: null } };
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

async function whenReady(tab) {
  await tab.until(IS_READY);
  await tab.run(HELP);
}

async function openGame(size = SIZES.wide) {
  const tab = await browser.newPage(size);
  openTab = tab;
  await tab.goTo(`${server.address}/play`);
  await whenReady(tab);
  return tab;
}

// Answers the next guest with a real click.
async function answerNext(tab, accepted) {
  assert.equal(await tab.run('waitForGuest()'), 'asking');
  const name = await tab.run('game.queue.first.request.name');
  if (accepted) await tab.run('game.stock.apply({ gold: 500, bread: 500, wood: 500, people: 500 })'); // whatever the guest asks for is there
  await tab.run('step(0.5)');
  await pause(450); // the buttons have sprung out
  await tab.click(accepted ? '#accept' : '#refuse');
  await tab.run('step(3)');
  return name;
}

const cardsOf = (tab) => tab.run(`[...document.querySelectorAll('.face-card:not(.is-unknown)')].map((card) => ({
  name: card.querySelector('.face-name').textContent,
  notes: [...card.querySelectorAll('.face-notes span, .face-notes b')].map((note) => note.textContent).join('|'),
  isNew: card.querySelector('.album-new') !== null,
}))`);
async function readBook(tab) {
  const cards = [];
  for (const page of ['village', 'court', 'crafts', 'animals', 'special', 'far']) {
    await turnToPage(tab, page);
    cards.push(...await cardsOf(tab));
  }
  return cards;
}
const counter = (tab) => tab.run("document.querySelector('.album-count').textContent");
const hasMark = (tab) => tab.run("document.getElementById('album-button').classList.contains('has-news')");

test('people who get an answer come into the book, and stay there', options, async () => {
  const tab = await openGame();
  assert.equal(await hasMark(tab), false);
  const first = await answerNext(tab, true);
  assert.equal(await tab.run("document.getElementById('toast').textContent"), 'Royal seal: Somebody at the Door');
  const second = await answerNext(tab, false);
  assert.equal(await hasMark(tab), true);

  await openWindow(tab, '#album-button', '#album');
  assert.equal(await counter(tab), `2 of ${MEMBERS}`);
  const cards = await readBook(tab);
  assert.deepEqual(cards.map(({ name }) => name).sort(), [first, second].sort());
  assert.ok(cards.every(({ isNew }) => isNew));
  const notes = Object.fromEntries(cards.map((card) => [card.name, card.notes]));
  assert.equal(notes[first], 'First met on day 1|Came once|1 yes0 no|1 yes|0 no');
  assert.equal(notes[second], 'First met on day 1|Came once|0 yes1 no|0 yes|1 no');
  await tab.click('#album-close');
  await tab.until("!document.getElementById('album-button').classList.contains('has-news')");

  await tab.reload();
  await whenReady(tab);
  await openWindow(tab, '#album-button', '#album');
  const again = await readBook(tab);
  assert.deepEqual(again, cards.map((card) => ({ ...card, isNew: false })));
  await tab.click('#album-close');

  await tab.run('game.stock.apply({ gold: 7 }); saveKingdom()');
  await openWindow(tab, '#map-button', '#map');
  await tab.click('#start-over');
  await pause(700);
  await tab.waitForLoad(() => tab.click('#start-over'));
  await whenReady(tab);
  const kingdom = await tab.run('({ day: game.day, decisions: game.decisions, gold: stockBar.amounts().gold })');
  assert.deepEqual(kingdom, { day: 1, decisions: 0, gold: 60 });
  await openWindow(tab, '#album-button', '#album');
  assert.equal(await counter(tab), `2 of ${MEMBERS}`);
  assert.deepEqual(realProblems(tab), []);
});

test('a save without a book opens as before, with the people it knows', options, async () => {
  const tab = await openGame();
  const name = await answerNext(tab, true);
  await answerNext(tab, true);
  await tab.run(`(() => {
    saveKingdom();
    kingdomSave.isOff = true;
    const { album: book, ...old } = JSON.parse(localStorage.getItem(SAVE_KEY));
    localStorage.setItem(SAVE_KEY, JSON.stringify(old));
  })()`);
  await tab.reload();
  await whenReady(tab);
  await openWindow(tab, '#album-button', '#album');
  assert.equal(await counter(tab), `2 of ${MEMBERS}`);
  const cards = await readBook(tab);
  const card = cards.find((known) => known.name === name);
  assert.match(card.notes, /^An old friend\|Came once\|1 yes/);
  assert.equal(card.isNew, false);
  assert.deepEqual(realProblems(tab), []);
});

test('somebody who has not come yet has no name, no hint and empty hands', options, async () => {
  const tab = await openGame();
  await openWindow(tab, '#album-button', '#album');
  await tab.until("document.querySelectorAll('.is-unknown canvas').length === 33");
  const texts = await tab.run("[...new Set([...document.querySelectorAll('.is-unknown')].map((card) => card.textContent))]");
  assert.deepEqual(texts, ['?']);
  const markup = await tab.run("document.querySelector('.album-page').innerHTML");
  const names = await tab.run("album.membersOf('village').flatMap(({ id, name }) => [id, name])");
  assert.deepEqual(names.filter((name) => markup.includes(name)), []);
  const colors = await tab.run(`[...document.querySelectorAll('.is-unknown canvas')].map((canvas) => {
    const { data } = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height);
    const seen = new Set();
    for (let i = 0; i < data.length; i += 4) if (data[i + 3] > 0) seen.add([data[i], data[i + 1], data[i + 2]].join());
    return [...seen].join(' ');
  })`);
  assert.deepEqual([...new Set(colors)], ['75,58,88']);
});

for (const [name, size] of Object.entries(SIZES)) {
  for (const isSignInShown of [false, true]) {
    test(`${name}${isSignInShown ? ' with the sign-in button' : ''}: everything fits`, options, async () => {
      isLoginReady = isSignInShown;
      const tab = await openGame(size);
      if (isSignInShown) await tab.until("!document.getElementById('account').hidden");
      const readRow = `(() => {
        const nodes = [...document.querySelectorAll('.gear:not([hidden]), .home:not([hidden]), .day span, .stock-label')];
        return nodes.map((node) => {
          const { left, right, top, bottom } = node.getBoundingClientRect();
          return { id: node.id || node.className || node.textContent, left, right, top, bottom };
        });
      })()`;
      const checkRow = (row, where) => {
        const isApart = (one, other) => one.right <= other.left + 0.5 || other.right <= one.left + 0.5 || one.bottom <= other.top + 0.5 || other.bottom <= one.top + 0.5;
        const buttons = row.filter(({ id }) => ['gear', 'sound', 'map-button', 'album-button', 'account', 'home'].includes(id));
        buttons.forEach((button) => {
          assert.ok(button.left >= 0 && button.right <= size.width && button.top >= 0, `${button.id} is in the picture, ${where}`);
          const others = row.filter((other) => other !== button);
          others.forEach((other) => assert.ok(isApart(button, other), `${button.id} and ${other.id}, ${where}`));
        });
      };
      checkRow(await tab.run(readRow), 'in the hall');
      await tab.run("places.arrive('harbour')");
      await pause(900);
      checkRow(await tab.run(readRow), 'in the harbour');
      await tab.run("places.arrive('hall')");

      await tab.run('album.members.forEach(({ id }, i) => album.meet({ id, day: 100 + i, accepted: i % 2 === 0, isStoryOver: true }))');
      await tab.run("[...album.records.faces.values()].forEach((face) => { face.yes += 123; face.no += 45; })");
      await openWindow(tab, '#album-button', '#album');
      for (const page of ['village', 'court', 'crafts', 'animals', 'special', 'far', 'seals']) {
        await turnToPage(tab, page);
        await tab.until("albumWindow.toPaint.length === 0");
        const problems = await tab.run(`(() => {
          const problems = [];
          const paper = document.querySelector('.album-page');
          const book = document.getElementById('album').getBoundingClientRect();
          if (book.left < 0 || book.right > innerWidth || book.top < 0 || book.bottom > innerHeight) problems.push('the book is not whole');
          if (paper.scrollWidth > paper.clientWidth) problems.push('scrolls sideways');
          document.querySelectorAll('#album h2, #album p, #album h3, #album .album-tab, #album .face-notes *').forEach((node) => {
            if (node.scrollWidth > node.clientWidth + 1 && getComputedStyle(node).display !== 'inline') problems.push('too long: ' + node.textContent);
          });
          document.querySelectorAll('.album-count, .album-tab-count, .album-tab-name, .face-yes, .face-no, .face-day, .face-times').forEach((node) => {
            const size = parseFloat(getComputedStyle(node).fontSize);
            if (node.offsetHeight > size * 2.2) problems.push('two lines: ' + node.textContent);
          });
          document.querySelectorAll('.face-card canvas, .seal-card canvas').forEach((canvas) => {
            const picture = canvas.getBoundingClientRect();
            const frame = canvas.parentElement.getBoundingClientRect();
            const isInside = picture.left >= frame.left && picture.right <= frame.right && picture.top >= frame.top && picture.bottom <= frame.bottom;
            if (!isInside || picture.height < 20) problems.push('cut: ' + canvas.closest('li').textContent);
          });
          return problems;
        })()`);
        assert.deepEqual(problems, [], page);
      }
      assert.deepEqual(realProblems(tab), []);
    });
  }
}
