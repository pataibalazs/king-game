// The page of the first people: their stories and everything that they say, in the form of the page of characters.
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

test('every visit of the first people is there with both answers, and nothing can be changed', { skip }, async () => {
  const tab = await browser.newPage({ width: 1280, height: 800 });
  await tab.goTo(`${server.address}/first-people.html`);
  await tab.until("document.querySelectorAll('#characters .character').length > 0");
  const [stories, people] = await tab.run("[...document.querySelectorAll('#characters section')].map((section) => section.querySelectorAll('.character').length)");
  assert.equal(stories, 5);
  assert.equal(people, await tab.run('new Set([...founders.rows.values()].map(({ who }) => who)).size'));
  const isTold = "(({ words, thanks, sorry }) => [words, thanks, sorry].every((text) => document.querySelector('section:last-child').textContent.includes(text)))";
  assert.deepEqual(await tab.run(`[...readWeights(COURT_TEXTS)].filter(([id, row]) => id.startsWith('special:founder:') && !${isTold}(row)).map(([id]) => id)`), []);
  assert.equal(await tab.run("[...document.querySelectorAll('#characters .character')].filter((card) => card.querySelector('.picture canvas')?.width > 0).length"), stories + people);
  assert.equal(await tab.run("document.querySelectorAll('main button, main input, main select').length"), 0);
  assert.equal(await tab.run('document.documentElement.scrollWidth <= innerWidth'), true);
  assert.deepEqual(tab.problems, []);
  await tab.close();
});
