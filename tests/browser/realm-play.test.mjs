// Debt, taxes and unrest in the real game: the buttons, closing the page at any moment, two windows and the other places.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pause } from './browser.mjs';
import { askFor, assertNoProblems, options, pressKey, reopen, SIZES, tapWithFinger, useBrowser, whenReady, WORST } from './realm-page.mjs';

const page = useBrowser();
const REASON = "document.querySelector('.why-not').hidden ? '' : document.querySelector('.why-not').textContent";
const decisionsOf = (tab) => tab.run('game.decisions');
const goldShown = "document.querySelector('.stock-label b').textContent";

// Every way to press one of the two buttons.
async function pressInEveryWay(tab, name, letter) {
  await tab.click(`#${name}`);
  await pause(450);
  await tapWithFinger(tab, `#${name}`);
  await tab.run(`document.getElementById('${name}').focus()`);
  await pressKey(tab, 'Enter', 'Enter', '\r');
  await tab.run(`document.getElementById('${name}').focus()`);
  await pressKey(tab, ' ', 'Space', ' ');
  await tab.run('document.activeElement.blur()');
  await pressKey(tab, letter, `Key${letter.toUpperCase()}`, letter);
}

test('a price that leads exactly to the limit can be paid with a click, and the debt can be seen', options, async () => {
  const tab = await page.open();
  await askFor(tab, { gold: -250 }, { gold: 50 });
  assert.equal(await tab.run(REASON), '');
  await tab.click('#accept');
  assert.equal(await tab.run('stockBar.amountOf("gold")'), -200);
  assert.equal(await decisionsOf(tab), 1);
  await tab.run('step(3)');
  assert.equal(await tab.run(goldShown), '\u2212200');
  await tab.until("getComputedStyle(document.querySelector('.stock-label b')).color === 'rgb(255, 143, 122)'"); // it fades to red
  assertNoProblems(tab);
});

for (const [name, size] of Object.entries(SIZES)) {
  test(`${name}: one gold more cannot be accepted by mouse, finger or key, and a no still works`, options, async () => {
    const tab = await page.open(size);
    await askFor(tab, { gold: -251 }, { gold: 50 });
    const reason = await tab.run(REASON);
    assert.equal(reason, await tab.run('REALM_WORDS.blocked.gold'));
    assert.ok(await tab.run("document.getElementById('announcer').textContent.includes(REALM_WORDS.blocked.gold)"), 'it is also read aloud');
    await pressInEveryWay(tab, 'accept', 'a');
    assert.equal(await decisionsOf(tab), 0);
    assert.equal(await tab.run('stockBar.amountOf("gold")'), 50);
    assert.equal(await tab.run('game.state'), 'asking');
    await tab.click('#refuse');
    assert.equal(await decisionsOf(tab), 1);
    await tab.run("goTo('asking')");
    assert.equal(await tab.run("document.getElementById('accept').getAttribute('aria-disabled')"), 'false', 'the next guest has both answers again');
    assertNoProblems(tab);
  });
}

test('the same presses do count when the answer is possible', options, async () => {
  const tab = await page.open(SIZES.flat);
  const ways = {
    mouse: () => tab.click('#accept'),
    finger: () => tapWithFinger(tab, '#accept'),
    enter: async () => {
      await tab.run("document.getElementById('accept').focus()");
      await pressKey(tab, 'Enter', 'Enter', '\r');
    },
  };
  let expected = 0;
  for (const [name, press] of Object.entries(ways)) {
    await askFor(tab, { gold: -1 }, { gold: 50 });
    await press();
    expected += 1;
    assert.equal(await decisionsOf(tab), expected, name);
  }
});

test('gold that comes in while somebody waits opens the way to a yes', options, async () => {
  const tab = await page.open();
  await askFor(tab, { gold: -10 }, { gold: -195 });
  assert.notEqual(await tab.run(REASON), '');
  await tab.run('{ stockBar.apply({ gold: 5 }); step(0.1); }');
  assert.equal(await tab.run(REASON), '');
  await tab.click('#accept');
  assert.equal(await tab.run('stockBar.amountOf("gold")'), -200);
});

test('when nobody lends any more, the tax collector is first and only a yes is possible', options, async () => {
  const tab = await page.open();
  await tab.run(`goTo('asking'); setStock(${JSON.stringify(WORST)}); finishDay(false);`);
  await tab.run('goOn(); talkOver(); step(0.7);');
  await pause(700);
  const before = await tab.run('({ ...kingdomNow(), id: game.queue.first.request.id, change: game.queue.first.request.change, words: game.queue.first.request.words })');
  assert.equal(before.id, 'tax-collector');
  assert.ok(before.words.includes(String(before.change.gold)));
  assert.equal(await tab.run(REASON), await tab.run('REALM_WORDS.forced'));
  await pressInEveryWay(tab, 'refuse', 'd');
  assert.equal(await decisionsOf(tab), 0);
  await tab.click('#accept');
  assert.equal(await decisionsOf(tab), 1);
  assert.equal(await tab.run('stockBar.amountOf("gold")'), before.stock.gold + before.change.gold);
  const ids = await tab.run('finishDay(false)');
  assert.equal(ids.length, 6, 'seven decisions with the collector');
  assertNoProblems(tab);
});

const STATES = ['arriving', 'asking', 'reacting', 'evening', 'summary', 'night', 'morning'];
for (const state of STATES) {
  test(`closed and opened again while the game is "${state}", nothing of the debts and the unrest is lost`, options, async () => {
    const tab = await page.open();
    await tab.run(`goTo('asking'); setStock(${JSON.stringify(WORST)}); finishDay(false);`);
    await tab.run('goOn(); finishDay(false);'); // the second evening, in unrest and with a tax behind it
    await tab.run('setStock({ gold: -200 })');
    const reach = {
      arriving: "game.goToSleep(); goTo('arriving');",
      asking: 'goOn();',
      reacting: 'goOn(); game.answer(true); step(0.5);',
      evening: "goOn(); while (game.state !== 'evening') { goTo('asking', 'evening'); if (game.state === 'asking') game.answer(game.choice.canAccept); step(0.05); if (game.state === 'reacting') goTo('arriving', 'asking', 'evening'); }",
      summary: 'goOn(); finishDay(false);',
      night: 'game.goToSleep();',
      morning: "game.goToSleep(); goTo('morning');",
    };
    await tab.run(reach[state]);
    assert.equal(await tab.run('game.state'), state);
    const saved = await tab.run('{ saveKingdom(); JSON.parse(localStorage.getItem(SAVE_KEY)); }');
    await reopen(tab);
    const now = await tab.run('kingdomNow()');
    assert.deepEqual(now.stock, saved.stock);
    assert.deepEqual(now.morning, saved.morning);
    assert.equal(now.day, saved.day);
    assert.equal(now.decisions, saved.decisions);
    const savedGuests = saved.queue.map(({ id, isForced }) => id + (isForced ? ' forced' : ''));
    assert.deepEqual(now.guests.slice(0, savedGuests.length), savedGuests);
    if (['arriving', 'asking', 'night', 'morning'].includes(state)) {
      assert.equal(now.guests[0], 'tax-collector forced');
      assert.ok(now.guests.includes('angry-villagers'));
    }
    const answered = await tab.run("game.state === 'summary' || game.isDayOver ? 0 : finishDay(false).length");
    assert.equal(now.decisions + answered, 7, 'the day has seven decisions');
    await tab.run("goTo('summary'); goOn();");
    assert.equal(await tab.run('game.decisionsWanted'), 7);
    assertNoProblems(tab);
  });
}

test('a night in the open game and a night with a closed page end the same', options, async () => {
  const tab = await page.open();
  await tab.run(`goTo('asking'); setStock(${JSON.stringify({ ...WORST, gold: 30 })}); finishDay(false); audience.guestBook.morningGifts = { bread: 2, people: 1 }; game.goToSleep();`);
  const packed = await tab.run('game.pack()');
  await tab.run("goTo('arriving')");
  const played = await tab.run('kingdomNow()');
  assert.deepEqual(played.stock, packed.stock);
  assert.deepEqual(played.morning, packed.morning);
  assert.equal(played.day, packed.day);
});

test('in the morning some have left, a line says so, and the angry villagers can be calmed', options, async () => {
  const tab = await page.open();
  await tab.run("goTo('asking'); finishDay(true); setStock({ gold: 100, bread: 50, wood: 50, people: 100, happiness: 20 }); game.goToSleep(); goTo('morning');");
  const { stock, morning } = await tab.run('kingdomNow()');
  assert.equal(morning.people, 100);
  assert.ok(stock.people < 100);
  await tab.run("goTo('asking')");
  await tab.run('step(1)');
  const toasts = await tab.run("[document.getElementById('toast').textContent, ...places.messages.map(({ text }) => text)].join(' / ')");
  assert.match(toasts, new RegExp(String(100 - stock.people)));
  assert.equal(await tab.run('game.town.mood'), 'unrest');
  await tab.run("while (game.queue.first.request.id !== 'angry-villagers') { game.answer(false); step(0.1); goTo('asking'); }");
  const before = await tab.run('stockBar.amounts()');
  await tab.run('game.answer(true)');
  const after = await tab.run('stockBar.amounts()');
  assert.ok(after.happiness - before.happiness > 10);
  assertNoProblems(tab);
});

test('a kingdom from before the happiness opens in the game', options, async () => {
  const tab = await page.open();
  await tab.run(`{
    goTo('asking'); game.answer(true); step(3); saveKingdom(); kingdomSave.isOff = true;
    const old = JSON.parse(localStorage.getItem(SAVE_KEY));
    delete old.stock.happiness; delete old.morning.happiness; old.stock.people = 63; old.morning.people = 61;
    localStorage.setItem(SAVE_KEY, JSON.stringify(old));
  }`);
  await reopen(tab);
  const { stock, morning, decisions } = await tab.run('kingdomNow()');
  assert.equal(decisions, 1);
  assert.equal(stock.happiness, 63);
  assert.equal(morning.happiness, 61);
});

test('a second window takes over what the first one has saved, debts and happiness as well', options, async () => {
  const tab = await page.open();
  await tab.run(`goTo('asking'); game.answer(false); step(3); setStock(${JSON.stringify(WORST)});`);
  await tab.run('kingdomSave.isOff = true'); // this window sleeps now
  const other = await tab.run(`(() => { // what the other window writes
    const kingdom = { version: SAVE_VERSION, savedAt: lastMoment, ...game.pack(), ...packAudience(audience, game.openRequests), fleet: fleet.pack(), paid: places.pack(), known: [], shown: [], album: album.pack() };
    kingdom.stock = { gold: -150, bread: -3, wood: 7, people: 44, happiness: 12 };
    localStorage.setItem(SAVE_KEY, JSON.stringify(kingdom));
    kingdomSave.isOff = false;
    return kingdom.stock;
  })()`);
  await tab.waitForLoad(() => tab.run('lookForNewerKingdom()'));
  await whenReady(tab);
  assert.deepEqual(await tab.run('stockBar.amounts()'), other);
});

test('other places sell nothing on credit, and people from the inn arrive happy', options, async () => {
  const tab = await page.open();
  await tab.run(`{
    goTo('asking'); game.storybook.facts.add('harbour-open'); game.storybook.facts.add('inn-open');
    setStock({ gold: -50, people: 30, happiness: 30 });
    places.arrive('harbour'); step(1);
  }`);
  const buttonCount = await tab.run("(() => { const buttons = [...document.querySelectorAll('.place-harbour button')]; buttons.forEach((button) => button.click()); return buttons.length; })()");
  assert.ok(buttonCount > 3);
  assert.equal(await tab.run('fleet.ships.length'), 1, 'no new ship');
  assert.equal(await tab.run('stockBar.amountOf("gold")'), -50);
  const share = await tab.run('places.room.priceOf(60)');
  assert.deepEqual([share.canBuy, share.share], [false, 0]);
  await tab.run("places.arrive('inn'); step(1); places.room.start(); places.room.finish(10, 'Well played.'); step(3);");
  const { people, happiness } = await tab.run('stockBar.amounts()');
  assert.ok(people > 30);
  assert.equal(happiness - 30, people - 30);
  assertNoProblems(tab);
});

test('taxes that are paid are told in the evening, also after the page was closed', options, async () => {
  const tab = await page.open();
  await tab.run(`goTo('asking'); setStock(${JSON.stringify(WORST)}); finishDay(false);`);
  await tab.run('goOn(); game.answer(true); step(3); saveKingdom();');
  await reopen(tab);
  await tab.run("finishDay(false); goTo('summary');");
  const lines = await tab.run("[...document.querySelectorAll('.news li')].map((line) => line.textContent.trim())");
  const taxed = await tab.run('REALM_WORDS.taxed');
  const told = lines.filter((line) => taxed.includes(line));
  assert.equal(told.length, 1);
});
