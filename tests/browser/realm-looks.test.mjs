// Five numbers fit into the column and into the evening, also with debts and large amounts. Pictures of it are made when
// REALM_PICTURES names a folder.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pause } from './browser.mjs';
import { askFor, assertNoProblems, options, SIZES, useBrowser } from './realm-page.mjs';

const page = useBrowser();
const WIDEST = { gold: -200, bread: -20, wood: 12345, people: 88888, happiness: 100 };
const GRUMBLING = { ...WIDEST, happiness: 30 };
const folder = process.env.REALM_PICTURES;
const BOXES = `(selector) => [...document.querySelectorAll(selector)].filter((node) => node.offsetParent !== null).map((node) => {
  const { left, right, top, bottom } = node.getBoundingClientRect();
  return { name: node.id || node.className + ' ' + node.textContent, left, right, top, bottom };
})`;
const isInside = (box, frame) => box.left >= frame.left - 0.5 && box.right <= frame.right + 0.5 && box.top >= frame.top - 0.5 && box.bottom <= frame.bottom + 0.5;
const isApart = (one, other) => one.right <= other.left + 0.5 || other.right <= one.left + 0.5 || one.bottom <= other.top + 0.5 || other.bottom <= one.top + 0.5;

function assertApart(boxes) {
  boxes.forEach((box, i) => {
    const later = boxes.slice(i + 1);
    later.forEach((other) => assert.ok(isApart(box, other), `${box.name} and ${other.name}`));
  });
}

for (const [name, size] of Object.entries(SIZES)) {
  const screen = { left: 0, top: 0, right: size.width, bottom: size.height };

  test(`${name}: five numbers and a blocked answer fit`, options, async () => {
    const tab = await page.open(size);
    await askFor(tab, { gold: -120 }, WIDEST);
    await pause(700);
    const numbers = await tab.run(`(${BOXES})('.stock-label')`);
    assert.equal(numbers.length, 5);
    const [hud] = await tab.run(`(${BOXES})('.hud')`);
    numbers.forEach((box) => assert.ok(isInside(box, screen) && isInside(box, hud), box.name));
    const buttons = await tab.run(`(${BOXES})('.gear, .answers .answer, .why-not')`);
    assertApart([...numbers, ...buttons]);
    const [bubble] = await tab.run(`(${BOXES})('#bubble')`);
    assert.ok(isInside(bubble, screen), 'the bubble is in the picture');
    if (folder) await tab.picture(`${folder}/hall-${name}.png`);
    assertNoProblems(tab);
  });

  // The longest sentences of the game, and the longest reason.
  test(`${name}: a long wish of a tall guest that is too dear fits, with the whole reason`, options, async () => {
    const tab = await page.open(size);
    for (const id of ['hopkin-barleybrew', 'hattie-brimble', 'baron-bristlewick']) {
      await tab.run(`{
        goTo('asking');
        const guest = audience.guestBook.guests.get('${id}');
        const { first } = game.queue;
        first.look = guest.look;
        first.request = { ...first.request, ...guest.visits[0], id: guest.id, name: guest.name, look: guest.look, change: { gold: -500 } };
        setStock({ gold: 150 });
        game.startAsking();
        step(0.1); talkOver(); step(0.7);
      }`);
      await pause(700);
      if (folder) await tab.picture(`${folder}/too-dear-${id}-${name}.png`);
      const reason = await tab.run("document.querySelector('.why-not').textContent");
      assert.equal(reason, 'People lend at most 200 gold. For this you need 300 in your purse.');
      const parts = await tab.run(`(${BOXES})('.gear, .stock-label, #bubble .name, .answers .answer, .why-not')`);
      parts.forEach((box) => assert.ok(isInside(box, screen), `${id}: ${box.name}`));
      assertApart(parts);
    }
    assertNoProblems(tab);
  });

  test(`${name}: the sentence about the first debt fits beside three other lines`, options, async () => {
    const tab = await page.open(size);
    await tab.run("goTo('asking'); finishDay(true); game.toldLines = [];"); // as if no card had told anything
    await tab.run(`{
      setStock({ gold: -200, bread: -20, wood: -20, people: 40, happiness: 30 }); game.morningStock = { gold: 120, bread: 4, wood: 20, people: 40, happiness: 40 };
      game.storybook.news = ['A bakery opened by the gate. It smells wonderful.', 'Something took a bite out of the moon.']; game.outcome.moment = null; game.openSummary(); step(5);
    }`);
    await pause(3600);
    const [frame] = await tab.run(`(${BOXES})('#summary')`);
    const news = await tab.run(`(${BOXES})('.news li')`);
    assert.equal(news.length, 4);
    assert.ok(news.some(({ name }) => /You owe 200 gold/.test(name)));
    const parts = await tab.run(`(${BOXES})('.summary-list li > *, .summary-mood, #summary .moon, #next-day, .summary-guests canvas')`);
    const everything = [...news, ...parts];
    if (folder) await tab.picture(`${folder}/first-debt-${name}.png`);
    everything.forEach((box) => assert.ok(isInside(box, frame), `${box.name} is in the window`));
    assertApart(everything);
    assertNoProblems(tab);
  });

  test(`${name}: five rows, four lines of news, the button and seven guests with the two wide groups fit into the evening`, options, async () => {
    const tab = await page.open(size);
    await tab.run("goTo('asking'); finishDay(true); game.toldLines = [];"); // as if no card had told anything
    await tab.run(`{
      const others = game.today.slice(0, 5);
      game.today = [{ id: 'tax-collector', accepted: true }, ...others, { id: 'angry-villagers', accepted: false }];
      setStock(${JSON.stringify(GRUMBLING)}); game.morningStock = { gold: 120, bread: 4, wood: 11111, people: 87654, happiness: 55 };
      game.storybook.news = ['The whole town danced until midnight.', 'A bakery opened by the gate. It smells wonderful.', 'Something took a bite out of the moon.']; game.outcome.moment = null; game.openSummary(); step(5);
    }`);
    await pause(3600);
    const [frame] = await tab.run(`(${BOXES})('#summary')`);
    const rows = await tab.run(`(${BOXES})('.summary-list li > *')`);
    assert.equal(rows.length, 5 * 4);
    const news = await tab.run(`(${BOXES})('.news li')`);
    assert.equal(news.length, 4); // the mood is new, so it is told as well
    const [button] = await tab.run(`(${BOXES})('#next-day')`);
    const guests = await tab.run(`(${BOXES})('.summary-guests canvas')`);
    assert.equal(guests.length, 7);
    const [moon] = await tab.run(`(${BOXES})('#summary .moon')`);
    const moonWidth = moon.right - moon.left;
    const moonHeight = moon.bottom - moon.top;
    assert.ok(Math.abs(moonWidth - moonHeight) < 1, 'the moon is round');
    if (folder) await tab.picture(`${folder}/evening-${name}.png`);
    const everything = [moon, ...rows, ...news, button, ...guests];
    everything.forEach((box) => assert.ok(isInside(box, frame), `${box.name} is in the window`));
    assertApart(everything);
    const red = await tab.run("[...document.querySelectorAll('.summary-list b.is-below')].map((number) => number.textContent)");
    assert.deepEqual(red, ['\u2212200', '\u221220']);
    if (folder) await tab.picture(`${folder}/evening-${name}.png`);
    assertNoProblems(tab);
  });
}
