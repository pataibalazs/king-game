// The window with the long missions, and what happens after the cross, in the real game.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { assertNoProblems, options, useBrowser } from './realm-page.mjs';

const page = useBrowser();
const START = `goTo('asking'); setStock({ gold: 600, people: 30, happiness: 50 });
  ['telon-pusk', 'shady-sid'].forEach((id) => { const [visit] = audience.guestBook.guests.get(id).visits; audience.begin({ ...visit, id }, game.day); });
  places.update(1 / 20);`;
const openWindow = async (tab) => {
  await tab.click('#missions-button');
  await tab.until("document.querySelector('#missions').open && document.querySelector('#missions').getAnimations({ subtree: true }).every(({ playState }) => playState === 'finished')");
};
const firstNow = (tab) => tab.run('({ id: game.queue.first.request.id, words: game.queue.first.request.words, canRefuse: game.choice.canRefuse })');

test('nothing runs at first, and the window says so', options, async () => {
  const tab = await page.open();
  await tab.run("goTo('asking')");
  await openWindow(tab);
  assert.equal(await tab.run("document.querySelectorAll('.missions-list li').length"), 0);
  assert.equal(await tab.run("document.querySelector('.missions-empty').hidden"), false);
  assertNoProblems(tab);
});

test('after the cross its owner comes next, and after a yes comes again for the gold; the day keeps its seven decisions', options, async () => {
  const tab = await page.open();
  await tab.run(START);
  await tab.until("document.querySelector('#missions-button').dataset.count === '2'"); // written with the next frame
  await openWindow(tab);
  const rows = await tab.run("[...document.querySelectorAll('.missions-list li')].map((row) => row.innerText)");
  assert.match(rows[0], /Data center[^]*Telon Pusk, 14 more evenings[^]*\+40[^]*−2/);
  assert.match(rows[1], /Night market[^]*Shady Sid, 4 more evenings[^]*\+25/);
  if (process.env.PICTURES) await tab.picture(`${process.env.PICTURES}/missions.png`);
  await tab.click('.missions-list li:first-child .mission-cross');
  assert.match(await tab.run("document.querySelector('.missions-list li').innerText"), /on the way to you/);
  await tab.click('#missions-close');
  await tab.run("game.answer(false); goTo('reacting'); goTo('asking')");
  assert.equal((await firstNow(tab)).id, 'stop-telon-pusk');
  await tab.run("talkOver()");
  if (process.env.PICTURES) await tab.picture(`${process.env.PICTURES}/stop.png`);
  await tab.run("game.answer(true); goTo('asking')");
  const revenge = await firstNow(tab);
  assert.deepEqual([revenge.id, revenge.canRefuse], ['revenge-telon-pusk', false]);
  assert.match(revenge.words, /200 gold/);
  const before = await tab.run('stockBar.amounts().gold');
  await tab.run('game.answer(true)');
  assert.equal(await tab.run('stockBar.amounts().gold'), before - 200);
  await tab.until("document.querySelector('#missions-button').dataset.count === '1'");
  await tab.run('finishDay(false)');
  assert.equal(await tab.run('game.decisions'), 7);
  assertNoProblems(tab);
});

test('with the last guest of the day the owner is the first one of tomorrow', options, async () => {
  const tab = await page.open();
  await tab.run(START);
  await tab.run("while (game.decisionsWanted - game.decisions > 1) { game.answer(false); goTo('asking'); }");
  await tab.run("game.stopMission('shady-sid'); finishDay(false); goOn()");
  assert.equal((await firstNow(tab)).id, 'stop-shady-sid');
  assert.equal(await tab.run("finishDay(false).length"), 7);
  assertNoProblems(tab);
});
