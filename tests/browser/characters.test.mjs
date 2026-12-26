// The page that shows who comes to the king: exactly those of the game, each with a picture, and nothing to change.
import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { CHROME, openBrowser, startServer } from './browser.mjs';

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

test('everybody of the game is there with a picture and words, and nothing can be changed', { skip }, async () => {
  const tab = await browser.newPage({ width: 1280, height: 800 });
  await tab.goTo(`${server.address}/characters`);
  await tab.until("document.querySelectorAll('#characters li').length > 0");
  const shown = await tab.run("[...document.querySelectorAll('#characters h3')].map((title) => title.textContent)");
  const guests = await tab.run('[...new GuestBook().guests.values()].filter(({ comesToCourt }) => comesToCourt).map(({ name }) => name)');
  assert.equal(guests.length, 17);
  assert.deepEqual([...shown].sort(), [...guests, 'Mortimer Grabb', 'The Angry Villagers'].sort());
  const words = await tab.run("[...document.querySelectorAll('#characters p')].map((quote) => quote.textContent)");
  words.forEach((text) => assert.match(text, /^[^{}]{10,}$/));
  assert.equal(await tab.run("document.querySelectorAll('#characters canvas').length"), shown.length);
  assert.equal(await tab.run("document.querySelectorAll('button, input, textarea, select').length"), 0);
  assert.deepEqual(tab.problems, []);
  await tab.close();
});

test('it fits a narrow window', { skip }, async () => {
  const tab = await browser.newPage({ width: 360, height: 640 });
  await tab.goTo(`${server.address}/characters`);
  await tab.until("document.querySelectorAll('#characters li').length > 0");
  assert.ok(await tab.run('document.documentElement.scrollWidth') <= 360);
  await tab.close();
});
