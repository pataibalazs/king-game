// The court in the real game: several bubbles of one visitor, and the window of the night.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pause } from './browser.mjs';
import { assertNoProblems, options, pressKey, SIZES, useBrowser } from './realm-page.mjs';

const page = useBrowser();
const NIGHT = `
  var night = kingdom.part('night-events');
  delete night.holds; // the helper of all tests keeps the nights away
  var open = (id) => { night.tonight = undefined; night.choose(id, game.day, {}); night.holds(); };
  var pass = (seconds) => { for (let i = 0; i < seconds * 20; i += 1) night.view.update(1 / 20); };
  var read = () => [...document.querySelectorAll('.night-said > *')].filter((line) => line.offsetParent !== null && line.classList.contains('is-there')).map((line) => line.className.split(' ')[0]);
`;

test('a night after a night with a choice has its words again', options, async () => {
  const tab = await page.open();
  await tab.run(NIGHT);
  await tab.run("open('thief'); pass(3); night.view.decide(true); pass(3)");
  assert.deepEqual(await tab.run('read()'), ['night-end', 'night-moves']);
  await tab.run("night.view.window.close(); open('storm'); pass(2.5)");
  assert.deepEqual(await tab.run('read()'), ['night-words', 'night-why']);
  await tab.run('pass(2)');
  assert.deepEqual(await tab.run('read()'), ['night-words', 'night-why', 'night-end', 'night-moves']);
  assertNoProblems(tab);
});

for (const [name, size] of Object.entries(SIZES)) {
  test(`${name}: the picture, the words and the button of a night fit`, options, async () => {
    const tab = await page.open(size);
    await tab.run(NIGHT);
    await tab.run("open('thief'); pass(3)");
    const fits = `[...document.querySelectorAll('.night-window .answer:not([hidden]), .night-picture')].every((node) => {
      const { left, right, top, bottom } = node.getBoundingClientRect();
      return left >= 0 && top >= 0 && right <= innerWidth + 0.5 && bottom <= innerHeight + 0.5;
    })`;
    assert.equal(await tab.run(fits), true);
    await tab.run('night.view.decide(false); pass(3)');
    assert.equal(await tab.run(fits), true);
    assertNoProblems(tab);
  });
}

test('somebody with several bubbles waits for the king before every next one', options, async () => {
  const tab = await page.open();
  await tab.run(`{
    talk.isOff = false;
    const { request } = game.queue.first;
    Object.assign(request, specials.requestOf({ id: specialId('regular', 'marrow-bench') }));
    goTo('asking');
    step(6);
  }`);
  assert.equal(await tab.run('speechBubble.waitsForKing'), true);
  await pressKey(tab, 'a', 'KeyA', 'a');
  assert.equal(await tab.run('game.decisions'), 0, 'nobody can answer before the question');
  for (let presses = 0; presses < 6 && await tab.run('speechBubble.waitsForKing'); presses += 1) {
    await tab.run('step(4)');
    await pressKey(tab, 'Enter', 'Enter', '\r');
  }
  assert.equal(await tab.run('speechBubble.waitsForKing'), false);
  await tab.run('step(4)');
  await pause(700);
  await pressKey(tab, 'a', 'KeyA', 'a');
  assert.equal(await tab.run('game.decisions'), 1);
  assertNoProblems(tab);
});

test('a dog that is sold leaves its place at once, and it has it again when the king takes it back', options, async () => {
  const tab = await page.open();
  const animals = () => tab.run('game.lasting.animals');
  await tab.run(`{
    audience.guestBook.planner.history.set('button', { visitsDone: 1, nextDay: 99, lastPlanned: 1 });
    game.lasting.renew(game.day);
  }`);
  assert.deepEqual(await animals(), ['puppy']);
  await tab.run(`{
    Object.assign(game.queue.first.request, specials.requestOf({ id: specialId('regular', 'velvet-offer-puppy') }));
    goTo('asking');
    game.answer(true);
    step(1);
  }`);
  assert.deepEqual(await animals(), []);
  await tab.run('game.lasting.renew(game.day + 1)');
  assert.deepEqual(await animals(), [], 'it stays with the baron on the next morning, too');
  await tab.run("kingdom.part('sold-things').giveBack('puppy'); game.lasting.renew(game.day + 2)");
  assert.deepEqual(await animals(), ['puppy']);
  assertNoProblems(tab);
});
