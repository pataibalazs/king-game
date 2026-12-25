// The happiness counter: its heart, and the small window behind it.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pause } from './browser.mjs';
import { assertNoProblems, options, pressKey, SIZES, tapWithFinger, useBrowser } from './realm-page.mjs';

const folder = process.env.PICTURES;
const page = useBrowser();
const COUNTER = 'button.stock-label';
const windowNow = (tab) => tab.run(`(() => {
  const dialog = document.querySelector('#mood');
  const textOf = (name) => dialog.querySelector(name).textContent;
  return { isOpen: dialog.open, word: textOf('.mood-word'), amount: textOf('.mood-amount'), news: textOf('.mood-news'), mark: dialog.querySelector('.mood-mark').style.left };
})()`);
// The window slides in, and its button can only be hit when it stands still.
const openWindow = async (tab) => {
  await tab.click(COUNTER);
  await tab.until("document.querySelector('#mood').open && document.querySelector('#mood').getAnimations({ subtree: true }).every(({ playState }) => playState === 'finished')");
};
const setAmounts = (tab, amounts) => tab.run(`setStock(${JSON.stringify(amounts)})`);

test('the window says how content the people are, and how many come or go', options, async () => {
  const tab = await page.open();
  await tab.run("goTo('asking')");
  const examples = [
    [{ people: 100, happiness: 10 }, 'Angry', /4 people will leave tonight, and nobody new will come/],
    [{ people: 100, happiness: 32 }, 'Grumpy', /nobody new will come tomorrow/],
    [{ people: 10, happiness: 50 }, 'Content', /1 new person will come tomorrow/],
    [{ people: 1000, happiness: 50 }, 'Content', /10 new people will come tomorrow/],
    [{ people: 100, happiness: 70 }, 'Happy', /5 new people will come tomorrow/],
    [{ people: 1000, happiness: 100 }, 'Delighted', /25 new people will come tomorrow/],
  ];
  for (const [amounts, word, news] of examples) {
    await setAmounts(tab, amounts);
    await openWindow(tab);
    const shown = await windowNow(tab);
    assert.equal(shown.isOpen, true);
    assert.equal(shown.word, word);
    assert.equal(shown.amount, `${amounts.happiness} of 100`);
    assert.equal(shown.mark, `${amounts.happiness}%`);
    assert.match(shown.news, news);
    await tab.click('#mood-close');
    assert.equal((await windowNow(tab)).isOpen, false);
  }
  assertNoProblems(tab);
});

test('the window tells the truth about the next morning', options, async () => {
  const tab = await page.open();
  await tab.run("goTo('asking'); finishDay(true)");
  await setAmounts(tab, { people: 400, happiness: 80, bread: 50, gold: 100 });
  await openWindow(tab);
  const { news } = await windowNow(tab);
  await tab.click('#mood-close');
  const promised = Number(news.match(/\d+/)[0]);
  const gifts = await tab.run('audience.morningGifts.people ?? 0');
  await tab.run("game.goToSleep(); goTo('morning')");
  assert.equal(await tab.run('stockBar.amountOf("people")'), 400 + promised + gifts);
});

test('the heart is sad, calm or happy', options, async () => {
  const tab = await page.open();
  const pictureAt = async (happiness) => {
    await setAmounts(tab, { happiness });
    return tab.run(`[document.querySelector('${COUNTER} img').src, document.querySelector('${COUNTER}').getAttribute('aria-label')]`);
  };
  const [sad, sadLabel] = await pictureAt(39);
  const [calm] = await pictureAt(40);
  const [stillCalm] = await pictureAt(59);
  const [happy] = await pictureAt(60);
  const [sadAgain] = await pictureAt(0);
  assert.equal(new Set([sad, calm, happy]).size, 3);
  assert.equal(calm, stillCalm);
  assert.equal(sad, sadAgain);
  assert.equal(sadLabel, 'Happiness: 39 of 100');
});

test('the keyboard opens and closes the window, and answers nobody meanwhile', options, async () => {
  const tab = await page.open();
  await tab.run("goTo('asking'); step(1); talkOver(); step(1)");
  await tab.run(`document.querySelector('${COUNTER}').focus()`);
  await pressKey(tab, 'Enter', 'Enter', '\r');
  assert.equal((await windowNow(tab)).isOpen, true);
  await pressKey(tab, 'a', 'KeyA', 'a');
  assert.equal(await tab.run('game.decisions'), 0);
  await tab.run("document.querySelector('#mood').close()");
  assert.equal(await tab.run(`document.activeElement === document.querySelector('${COUNTER}')`), true);
  assertNoProblems(tab);
});

for (const [name, size] of Object.entries(SIZES)) {
  test(`${name}: the counter can be hit, and everything in the window fits`, options, async () => {
    const tab = await page.open(size);
    await tab.run("goTo('asking'); step(1); talkOver()");
    await setAmounts(tab, { people: 88888, happiness: 20 });
    if (size.isPhone) await tapWithFinger(tab, COUNTER);
    else await tab.click(COUNTER);
    assert.equal((await windowNow(tab)).isOpen, true);
    const problems = await tab.run(`(() => {
      const dialog = document.querySelector('#mood');
      const frame = dialog.getBoundingClientRect();
      const parts = [...dialog.querySelectorAll('h2, button, p, .mood-scale')];
      const outside = parts.filter((part) => {
        const { left, top, right, bottom } = part.getBoundingClientRect();
        return left < frame.left || top < frame.top || right > frame.right || bottom > frame.bottom;
      });
      const isOnScreen = frame.left >= 0 && frame.top >= 0 && frame.right <= innerWidth && frame.bottom <= innerHeight;
      const wordPage = dialog.querySelector('.mood-page');
      return { outside: outside.map((part) => part.className || part.tagName), isOnScreen, isScrolled: wordPage.scrollHeight > wordPage.clientHeight + 1, hasEmptyRest: frame.bottom - dialog.querySelector('.mood-rule').getBoundingClientRect().bottom > frame.height / 6 };
    })()`);
    assert.deepEqual(problems, { outside: [], isOnScreen: true, isScrolled: false, hasEmptyRest: false });
    if (folder) {
      for (const happiness of [20, 50, 85]) {
        await tab.run("document.querySelector('#mood').close()");
        await setAmounts(tab, { people: 240, happiness });
        if (happiness === 50) await tab.picture(`${folder}/hud-${name}.png`);
        await tab.run(`document.querySelector('${COUNTER}').click()`);
        await pause(700); // the window has opened
        await tab.picture(`${folder}/mood-${name}-${happiness}.png`);
      }
    }
    assertNoProblems(tab);
  });
}
