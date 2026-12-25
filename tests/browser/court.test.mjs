// The court in the real game: several bubbles of one visitor, and the window of the night.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pause } from './browser.mjs';
import { assertNoProblems, options, pressKey, SIZES, useBrowser } from './realm-page.mjs';

const page = useBrowser();
const NIGHT = `
  var night = kingdom.part('night-events');
  delete night.holds; // the helper of all tests keeps the nights away
  setStock({ gold: 150, bread: 40, wood: 20, people: 15 }); // ten people are left in peace
  var open = (id, told = {}) => { night.tonight = undefined; night.choose(id, game.day, told); night.holds(); };
  var pass = (seconds) => { for (let i = 0; i < seconds * 20; i += 1) night.view.update(1 / 20); };
  var buttons = () => document.querySelectorAll('.night-window .window-foot .answer:not([hidden])').length;
  var read = () => [...document.querySelectorAll('.night-said > *')].filter((line) => line.offsetParent !== null && line.classList.contains('is-there')).map((line) => line.className.split(' ')[0]);
`;

test('a good evening asks the king, and a bad one only writes down what is gone', options, async () => {
  const tab = await page.open();
  await tab.run(NIGHT);
  await tab.run("open('caravan'); pass(3)");
  assert.equal(await tab.run('buttons()'), 2);
  await tab.run('night.view.decide(true); pass(3)');
  assert.deepEqual(await tab.run('read()'), ['night-end', 'night-moves']);
  await tab.run("night.view.window.close(); open('feast-lights'); pass(3)"); // an evening of the calendar gives no reason
  assert.deepEqual(await tab.run('read()'), ['night-words']);
  assert.equal(await tab.run('buttons()'), 2);
  await tab.run("night.view.window.close(); open('storm'); pass(2)");
  assert.deepEqual(await tab.run('read()'), ['night-words']);
  await tab.run('pass(2)');
  assert.deepEqual(await tab.run('read()'), ['night-words', 'night-end', 'night-moves']);
  assert.equal(await tab.run('buttons()'), 1);
  assert.equal(await tab.run("document.querySelector('.night-moves').classList.contains('is-damage')"), true);
  await tab.run("night.view.window.close(); open('storm', { helper: { key: 'mender:storm-stones', id: 'special:mender:storm-stones', day: game.day, yes: true, name: 'Thea Tiler' } }); pass(4)");
  assert.deepEqual(await tab.run('read()'), ['night-words', 'night-why', 'night-moves']);
  assert.equal(await tab.run("document.querySelector('.night-moves').classList.contains('is-damage')"), false);
  assertNoProblems(tab);
});

for (const [name, size] of Object.entries(SIZES)) {
  test(`${name}: the picture, the words and the button of a night fit`, options, async () => {
    const tab = await page.open(size);
    await tab.run(NIGHT);
    const fits = `[...document.querySelectorAll('.night-window .answer:not([hidden]), .night-picture, .night-moves')].every((node) => {
      const { left, right, top, bottom } = node.getBoundingClientRect();
      return left >= 0 && top >= 0 && right <= innerWidth + 0.5 && bottom <= innerHeight + 0.5;
    })`;
    for (const play of ["open('caravan'); pass(3)", 'night.view.decide(false); pass(3)', "night.view.window.close(); open('wolves'); pass(4)"]) {
      await tab.run(play);
      assert.equal(await tab.run(fits), true, play);
    }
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

test('the name of a long story stands over the words, and a tap on it tells what has happened', options, async () => {
  const tab = await page.open();
  const ask = (id) => tab.run(`{
    const chapter = game.storybook.chapters.get('${id}');
    goTo('asking');
    game.queue.first.request = { ...chapter };
    game.startAsking();
    step(6);
  }`);
  const tale = 'speechBubble.tale';
  await ask('feast-chairs');
  assert.equal(await tab.run(`${tale}.hidden || !${tale}.disabled`), false, 'the first part has nothing to tell yet');
  await tab.run(`['feast-chairs', 'feast-chairs-many'].forEach((id, i) => {
    chronicle.chapters[id] = i ? 'yes' : 'no';
    game.storybook.toldAt.set(game.storybook.chapters.get(id), i + 1);
  })`);
  await ask('feast-chairs-school');
  assert.equal(await tab.run(`${tale}.disabled`), false);
  await tab.run(`${tale}.click()`);
  assert.deepEqual(await tab.run("[...document.querySelectorAll('#so-far .so-far-answer')].map((answer) => answer.closest('li').className)"), ['so-far-row is-no', 'so-far-row is-yes']);
  await tab.run("document.querySelector('#so-far .window-close').click()");
  assert.equal(await tab.run('speechBubble.visitor !== null && game.decisions === 0'), true, 'he still waits for his answer');
  assertNoProblems(tab);
});
