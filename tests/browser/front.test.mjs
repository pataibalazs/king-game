// The front page in a real Chrome, under the rules of the real server: node --test tests/browser/front.test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { after, before, test } from 'node:test';
import { gameFile } from '../load-game.mjs';
import { CHROME, openBrowser, startServer } from './browser.mjs';

const SIZES = [[1400, 788], [1920, 1000], [1280, 640], [1024, 700], [820, 1180], [844, 390], [390, 844], [360, 640]];
const SAVED_KEY = 'king-game-kingdom';
const skip = CHROME ? false : 'Chrome is not here';
let server;
let browser;

before(async () => {
  if (skip) return;
  server = await startServer();
  browser = await openBrowser();
});

after(async () => {
  await browser?.close();
  server?.close();
});

async function openFront(size = { width: 1400, height: 788 }) {
  const tab = await browser.newPage(size);
  await tab.goTo(`${server.address}/`);
  await tab.run('document.fonts.ready.then(() => true)');
  return tab;
}

const problemsOf = (tab) => tab.problems.filter((problem) => !problem.includes('/api/'));

test('an answer changes the end of a story', { skip }, async () => {
  const tab = await openFront();
  const first = '#cases li:first-child';
  await tab.run(`document.querySelector('${first}').scrollIntoView({ block: 'center' })`);
  const words = () => tab.run(`document.querySelector('${first}').innerText`);
  assert.match(await words(), /It leans/);
  await tab.click(`${first} [data-answer="no"]`);
  assert.match(await words(), /for the pigeons/);
  assert.doesNotMatch(await words(), /It leans/);
  const pressed = await tab.run(`[...document.querySelectorAll('${first} button')].map((button) => button.getAttribute('aria-pressed'))`);
  assert.deepEqual(pressed, ['false', 'true']);
  assert.deepEqual(problemsOf(tab), []);
  await tab.close();
});

test('the button at the throne starts the game', { skip }, async () => {
  const tab = await openFront();
  assert.equal(await tab.run("document.querySelector('.sit').innerText"), 'Sit down and play');
  await tab.click('.sit');
  await tab.until('typeof game !== "undefined" && game.state');
  assert.equal(await tab.run('location.pathname'), '/play');
  assert.deepEqual(problemsOf(tab), []);
  await tab.close();
});

test('kings who have played before go on where they stopped', { skip }, async () => {
  const text = readFileSync(gameFile('tests/old-saves.json'), 'utf8');
  const saves = Object.values(JSON.parse(text)); // real ones, made by earlier versions of the game
  assert.ok(saves.length > 0);
  for (const save of saves) {
    const { day, decisions, stock } = save;
    const isPlayed = day > 1 || decisions > 0; // an empty kingdom is left behind by everybody who only looks at /play
    const words = isPlayed ? `Back to day ${day}` : 'Sit down and play';
    const tab = await browser.newPage({ width: 1400, height: 788 });
    await tab.goTo(`${server.address}/privacy.html`); // the same storage, and no game that writes into it
    const saved = JSON.stringify(save);
    await tab.run(`localStorage.setItem('${SAVED_KEY}', ${JSON.stringify(saved)})`);
    await tab.goTo(`${server.address}/`);
    assert.equal(await tab.run("document.querySelector('.sit').innerText"), words);
    assert.equal(await tab.run("document.querySelector('.last .answer').innerText"), words);
    assert.equal(await tab.run(`localStorage.getItem('${SAVED_KEY}')`), saved); // the front page only reads
    await tab.click('.sit');
    await tab.until('typeof game !== "undefined" && game.state');
    const { day: dayNow, gold } = await tab.run('({ day: game.day, gold: stockBar.amounts().gold })');
    assert.equal(dayNow, day);
    assert.equal(gold, stock.gold);
    await tab.run('kingdomSave.isOff = true; localStorage.clear()');
    await tab.close();
  }
});

test('something unreadable in the storage does no harm', { skip }, async () => {
  const tab = await openFront();
  for (const text of ['{', 'null', '{"version":1,"day":9}', '{"version":2}']) {
    await tab.run(`localStorage.setItem('${SAVED_KEY}', ${JSON.stringify(text)})`);
    await tab.reload();
    assert.equal(await tab.run("document.querySelector('.sit').innerText"), 'Sit down and play', text);
  }
  assert.deepEqual(problemsOf(tab), []);
  await tab.run('localStorage.clear()');
  await tab.close();
});

test('it fits every window, and the button is in the middle below the throne', { skip }, async () => {
  for (const [width, height] of SIZES) {
    const tab = await openFront({ width, height });
    const { over, off, isCrossed } = await tab.run(`(() => {
      const boxOf = (selector) => document.querySelector(selector).getBoundingClientRect();
      const button = boxOf('.sit');
      const picture = boxOf('.picture');
      const head = boxOf('.head');
      const title = boxOf('h1 span');
      const over = document.documentElement.scrollWidth - innerWidth;
      const off = Math.abs((button.left + button.right) - (picture.left + picture.right)) / 2;
      const isCrossed = title.top < head.bottom - 20; // the box of these letters is higher than they are
      return { over, off, isCrossed };
    })()`);
    const name = `${width}x${height}`;
    assert.ok(over <= 0, `${name} can be moved sideways by ${over}`);
    assert.ok(off <= 1, `${name}: the button is ${off} beside the throne`);
    assert.equal(isCrossed, false, `${name}: the title runs into the links`);
    await tab.close();
  }
});

test('nothing moves for those who want it calm', { skip }, async () => {
  const tab = await browser.newPage({ width: 1400, height: 788 });
  await tab.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await tab.goTo(`${server.address}/`);
  assert.equal(await tab.run('document.getAnimations().length'), 0);
  await tab.close();
});
