// The harbour in the real game: what the cards say, buying, the king's last coins, single coins with a crane, old saves.
import assert from 'node:assert/strict';
import { after, afterEach, before, test } from 'node:test';
import { CHROME, openBrowser, startServer } from './browser.mjs';

const options = { skip: CHROME ? false : 'no Chrome on this computer' };
const IS_READY = "typeof places === 'object' && document.querySelector('#day').textContent !== ''";
const OPEN = "game.storybook.facts.add('harbour-open'); places.arrive('harbour');";
const CARDS = "[...document.querySelectorAll('.deal')].map((card) => card.innerText.split('\\n').filter(Boolean))";
const GOLD = "stockBar.amountOf('gold')";
let browser;
let server;
let tab = null;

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
  await tab?.send('Page.close');
  tab = null;
});
after(async () => {
  await browser?.close();
  server?.close();
});

async function openGame() {
  tab = await browser.newPage({ width: 1400, height: 788 });
  await tab.goTo(`${server.address}/play`);
  await tab.until(IS_READY);
}

// The clock is moved by hand. "seen" are the words that rose over the quay.
const letTimePass = (seconds) => tab.run(`(() => {
  const { harbour } = places.rooms;
  const seen = [];
  const { showGain } = harbour;
  harbour.showGain = (x, y, words, ...others) => {
    seen.push(words);
    return showGain.call(harbour, x, y, words, ...others);
  };
  for (let time = 0; time < ${seconds}; time += 0.05) places.update(0.05);
  delete harbour.showGain;
  return seen;
})()`);

function checkProblems() {
  const problems = tab.problems.filter((text) => !text.includes('favicon'));
  assert.deepEqual(problems, []);
}

test('the cards say only the difference, and the shop leaves the king his last coins', options, async () => {
  await openGame();
  await tab.run(OPEN);
  const cards = await tab.run(CARDS);
  assert.deepEqual(cards.slice(0, 4), [
    ['New sloop', '+30 an hour', '150 gold'], ['Better sails', '+5 an hour', '25 gold'], ['Bigger holds', '+5 an hour', '25 gold'], ['Bigger chest', 'Room for 10 more', '30 gold'],
  ]);
  assert.equal(await tab.run("document.querySelector('.pace').textContent"), '30 gold an hour');
  // 240 gold, the price is 150. The answer is read at once, because the price comes back after a moment.
  const answer = await tab.run("stockBar.set({ ...stockBar.amounts(), gold: 240 }); places.update(0.05); document.querySelector('.deal').click(); document.querySelector('.deal i').textContent");
  assert.equal(answer, 'Keep 100!');
  assert.equal(await tab.run('fleet.ships.length'), 1);
  await tab.run("stockBar.apply({ gold: 10 }); places.update(0.05); document.querySelector('.deal').click()");
  assert.equal(await tab.run('fleet.ships.length'), 2);
  assert.equal(await tab.run(GOLD), 100);
  await letTimePass(3);
  assert.equal(await tab.run("document.querySelector('.pace').textContent"), '60 gold an hour');
  checkProblems();
});

test('single coins reach the chest with and without a crane, and the king gets them', options, async () => {
  for (const hasCrane of [false, true]) {
    await openGame();
    const crane = hasCrane ? "game.storybook.facts.add('harbour-crane');" : '';
    await tab.run(`${crane} ${OPEN}`);
    const seen = await letTimePass(130);
    if (!hasCrane) assert.ok(seen.includes('Ahoy!'), `${seen}`); // the first ship is empty; with the crane it already has a coin
    assert.ok(seen.includes('+1'), `${seen}`);
    assert.ok(!seen.some((words) => /\+0|NaN|undefined|\./.test(words)), `${seen}`);
    const coins = await tab.run('fleet.gold');
    const most = hasCrane ? 2 : 1; // 50 or 30 gold an hour, for a little more than two minutes
    assert.ok(coins >= 1 && coins <= most, `${coins} coins`);
    assert.equal(await tab.run('places.rooms.harbour.shownGold'), coins);
    const before = await tab.run(GOLD);
    await tab.run("document.querySelector('.chest-button').click()");
    assert.equal(await tab.run(GOLD), before + coins);
    checkProblems();
    await tab.send('Page.close');
    tab = null;
  }
});

test('after four minutes of one day the ships rest, and sail again in the morning', options, async () => {
  await openGame();
  await tab.run(OPEN);
  await letTimePass(320);
  assert.equal(await tab.run("document.querySelector('.pace').textContent"), 'Resting until morning');
  assert.equal(await tab.run('fleet.whereIs(fleet.ships[0]).part'), 'dock');
  await tab.run('fleet.startDay(99)');
  await tab.run('fleet.update(8)');
  assert.notEqual(await tab.run('fleet.whereIs(fleet.ships[0]).part'), 'dock');
  checkProblems();
});

test('crews that rest do not sail again because the page is loaded again', options, async () => {
  await openGame();
  await tab.run(OPEN);
  await letTimePass(320);
  const pace = "document.querySelector('.pace').textContent";
  assert.equal(await tab.run(pace), 'Resting until morning');
  await tab.run("document.querySelector('.chest-button').click(); saveKingdom()");
  await tab.reload();
  await tab.until(IS_READY);
  await tab.run("places.arrive('harbour')");
  const seen = await letTimePass(320);
  assert.equal(await tab.run(pace), 'Resting until morning');
  assert.equal(await tab.run('fleet.gold'), 0);
  assert.deepEqual(seen.filter((words) => words.startsWith('+')), []);
  await tab.run('fleet.startDay(99)');
  assert.equal(await tab.run('fleet.isResting'), false);
  checkProblems();
});

test('a kingdom of the version before opens with its ships, levels and gold', options, async () => {
  await openGame();
  await tab.run(`{
    saveKingdom();
    const now = JSON.parse(localStorage.getItem(SAVE_KEY));
    now.fleet = { ships: [19.9, 33, 45.9, 57, 75.9], isNew: [false, false, false, true, false], levels: { sails: 4, hold: 4, chest: 4 }, hasMaster: false, gold: 75, worms: 3, wormDay: 1, festivals: 12, guests: 0 };
    now.stories.facts.push('harbour-open', 'harbour-crane', 'harbour-light');
    kingdomSave.isOff = true;
    localStorage.setItem(SAVE_KEY, JSON.stringify(now));
  }`);
  await tab.reload();
  await tab.until(IS_READY);
  await tab.run("places.arrive('harbour')");
  assert.equal(await tab.run('fleet.ships.length'), 5);
  assert.equal(await tab.run('fleet.gold'), 75);
  assert.equal(await tab.run("document.querySelector('.pace').textContent"), '240 gold an hour');
  assert.equal(await tab.run("document.querySelector('.chest-button b').textContent"), 'Full! 75');
  const before = await tab.run(GOLD);
  await tab.run("document.querySelector('.chest-button').click()");
  assert.equal(await tab.run(GOLD), before + 75);
  await letTimePass(100);
  checkProblems();
});
