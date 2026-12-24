// The matter of the evening in the real page: somebody asks, the keys of the hall answer, the round has another rule, and
// closing the page changes nothing. See src/court/matters.js.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pause } from './browser.mjs';
import { assertNoProblems, options, pressKey, reopen, SIZES, useBrowser } from './realm-page.mjs';

const page = useBrowser();
const OPEN_PLACES = "['kitchen-open', 'forest-open', 'inn-open'].forEach((fact) => game.storybook.facts.add(fact));";
const STATE = 'places.room.matter?.state';
const matter = "kingdom.part('place-matters')";

// The king goes out in the evening. "id" is who asks there.
async function goOut(tab, id) {
  const [, place] = id.split(/[:-]/);
  await tab.run(`finishDay(false); setStock({ gold: 300, bread: 60, wood: 60, people: 30, happiness: 25 }); ${OPEN_PLACES} step(1);`);
  await tab.run(`${matter}.draw = () => ({ id: '${id}' }); evenings.button.click();`);
  await tab.click(`[data-spot="${place}"]`);
  await tab.until(`places.now === '${place}' && !places.veil.isActive`);
  await pause(700);
}

test('two bubbles, the keys of the hall, and a round with another rule', options, async () => {
  const tab = await page.open();
  await goOut(tab, 'place:kitchen-hot');
  assert.equal(await tab.run(STATE), 'told');
  await pressKey(tab, ' ', 'Space', ' ');
  assert.equal(await tab.run(STATE), 'asked');
  assert.equal(await tab.run('places.room.isPlaying'), false);
  await pause(400);
  await pressKey(tab, 'd', 'KeyD', 'd');
  await tab.until(`${STATE} === 'ready'`);
  assert.equal(await tab.run('places.room.ruled("burnt", 1)'), 0);
  assert.match(await tab.run("document.querySelector('.place-kitchen .note-round').textContent"), /Tonight: .*nothing burns/);
  await pause(1300);
  await pressKey(tab, ' ', 'Space', ' ');
  assert.equal(await tab.run('places.room.isPlaying'), true);
  await tab.run("places.room.finish(40, 'Well.'); step(3)");
  assert.equal(await tab.run('stockBar.amountOf("bread")'), 68);
  assert.equal(await tab.run("document.querySelector('.place-kitchen .name-text').textContent"), await tab.run("PLACES.kitchen.title"));
  assertNoProblems(tab);
});

test('after closing the page the same round waits, with its rule, and only once', options, async () => {
  const tab = await page.open();
  await goOut(tab, 'place:forest-bet');
  await tab.run('step(0.5); places.room.matter.goOn(); step(1); places.room.matter.answer(true); step(1)');
  assert.equal(await tab.run('stockBar.amountOf("gold")'), 270);
  await tab.run('saveKingdom()');
  await reopen(tab);
  await tab.run("goTo('summary')");
  await tab.until('!evenings.button.hidden');
  assert.equal(await tab.run('evenings.wayBack'), 'forest');
  await tab.run('evenings.button.click()');
  await tab.click('[data-spot="inn"]');
  assert.equal(await tab.run('places.now'), 'hall', 'one place is enough for one evening');
  await tab.click('[data-spot="forest"]');
  await tab.until("places.now === 'forest' && !places.veil.isActive");
  assert.deepEqual(await tab.run('[places.room.matter.state, places.room.ruled("goal", 0)]'), ['ready', 26]);
  assert.equal(await tab.run('stockBar.amountOf("gold")'), 270, 'nobody pays twice');
  await tab.run('places.room.start(); step(1); saveKingdom();');
  assert.equal(await tab.run(`${matter}.waitsIn`), null);
  await reopen(tab);
  await tab.run("goTo('summary'); step(1)");
  assert.equal(await tab.run('evenings.button.hidden'), true);
  assertNoProblems(tab);
});

for (const [name, size] of Object.entries(SIZES)) {
  test(`${name}: every question fits into the picture, with its buttons and its rules, also in a capital`, options, async () => {
    const tab = await page.open(size);
    await tab.run(`finishDay(false); ${OPEN_PLACES} step(1); evenings.goOut();`);
    const bad = await tab.run(`(async () => {
      const bad = [];
      const isOutside = (node) => {
        const { left, top, right, bottom } = node.getBoundingClientRect();
        return left < -1 || top < -1 || right > innerWidth + 1 || bottom > innerHeight + 1;
      };
      const matters = ${matter};
      for (const { id, place } of matters.all.values()) {
        for (const [rank, yes] of [[0], [4], [4, true], [4, false]]) {
          court.rank = rank;
          setStock({ gold: rank ? 9000 : 100 });
          matters.tonight = { day: game.day, id, ...(yes !== undefined && { yes }) };
          places.arrive('hall');
          places.arrive(place);
          const { note, matter } = places.room;
          while (matter.state === 'told') { matter.update(1); matter.goOn(); }
          note.getAnimations({ subtree: true }).forEach((motion) => motion.finish());
          if (isOutside(note)) bad.push(id + ' ' + rank + ' ' + yes);
          note.querySelectorAll('.answers .face').forEach((face) => { if (face.scrollWidth > face.clientWidth + 1) bad.push(id + ' ' + rank + ': ' + face.textContent); });
        }
      }
      return bad;
    })()`);
    assert.deepEqual(bad, []);
    assertNoProblems(tab);
  });
}
