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
    assert.equal(reason, 'People lend at most 200 gold. For this you need 51 in your purse.');
    assert.ok(await tab.run(`document.getElementById('announcer').textContent.includes('${reason}')`), 'it is also read aloud');
    await pressInEveryWay(tab, 'accept', 'a');
    assert.equal(await decisionsOf(tab), 0);
    assert.equal(await tab.run('stockBar.amountOf("gold")'), 50);
    assert.equal(await tab.run('game.state'), 'asking');
    await tab.click('#refuse');
    assert.equal(await decisionsOf(tab), 1);
    await tab.run("setStock({ gold: 5000, bread: 500, wood: 500 }); goTo('asking')"); // whoever comes next, he can be paid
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
  assert.equal(await tab.run(REASON), 'Nobody lends the king any more.');
  await tab.run('{ setStock({ gold: -189 }); game.queue.first.request.change.gold = -12; step(0.1); }');
  assert.equal(await tab.run(REASON), 'People lend at most 200 gold, and you owe 189 already.', 'the sentence follows the gold');
  await tab.run('{ setStock({ gold: -188 }); step(0.1); }');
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
      reacting: 'goOn(); game.decide(true); step(0.5);',
      evening: "goOn(); while (game.state !== 'evening') { goTo('asking', 'evening'); if (game.state === 'asking') game.decide(game.choice.canAccept); step(0.05); if (game.state === 'reacting') goTo('arriving', 'asking', 'evening'); }",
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
  await tab.run("goTo('asking'); finishDay(true); setStock({ gold: 400, bread: 50, wood: 50, people: 100, happiness: 20 }); game.goToSleep(); goTo('morning');");
  const { stock, morning } = await tab.run('kingdomNow()');
  assert.equal(morning.people, 100);
  assert.ok(stock.people < 100);
  await tab.run("goTo('asking')");
  await tab.run('step(1)');
  const toasts = await tab.run("[document.getElementById('toast').textContent, ...places.messages.map(({ text }) => text)].join(' / ')");
  assert.match(toasts, new RegExp(String(100 - stock.people)));
  assert.equal(await tab.run('game.town.mood'), 'unrest');
  await tab.run("while (game.queue.first.request.id !== 'angry-villagers') { game.decide(false); step(0.1); goTo('asking'); }");
  const before = await tab.run('stockBar.amounts()');
  await tab.run('game.decide(true)');
  const after = await tab.run('stockBar.amounts()');
  assert.ok(after.happiness - before.happiness === 6 && [200, 250].includes(before.gold - after.gold), JSON.stringify([before, after]));
  assertNoProblems(tab);
});

test('a kingdom from before the happiness opens in the game', options, async () => {
  const tab = await page.open();
  await tab.run(`{
    goTo('asking'); setStock({ gold: 5000, bread: 500, wood: 500 }); game.decide(true); step(3); saveKingdom(); kingdomSave.isOff = true;
    const old = JSON.parse(localStorage.getItem(SAVE_KEY));
    delete old.happinessScale; delete old.stock.happiness; delete old.morning.happiness; old.stock.people = 63; old.morning.people = 61;
    localStorage.setItem(SAVE_KEY, JSON.stringify(old));
  }`);
  await reopen(tab);
  const { stock, morning, decisions } = await tab.run('kingdomNow()');
  assert.equal(decisions, 1);
  assert.equal(stock.happiness, 50);
  assert.equal(morning.happiness, 50);
});

test('happiness of the older scale is converted when the kingdom opens, and not a second time', options, async () => {
  const tab = await page.open();
  await tab.run(`{
    goTo('asking'); saveKingdom(); kingdomSave.isOff = true;
    const old = JSON.parse(localStorage.getItem(SAVE_KEY));
    delete old.happinessScale; Object.assign(old.stock, { people: 80, happiness: 60 }); Object.assign(old.morning, { people: 80, happiness: 100 });
    localStorage.setItem(SAVE_KEY, JSON.stringify(old));
  }`);
  await reopen(tab);
  const happinessNow = () => tab.run('[stockBar.amountOf("happiness"), game.morningStock.happiness]');
  assert.deepEqual(await happinessNow(), [38, 63]);
  await tab.run('saveKingdom()');
  await reopen(tab);
  assert.deepEqual(await happinessNow(), [38, 63]);
  assertNoProblems(tab);
});

test('an older kingdom keeps its town, also after some people have left and after closing the page', options, async () => {
  const tab = await page.open();
  await tab.run(`{
    goTo('asking'); saveKingdom(); kingdomSave.isOff = true;
    const old = JSON.parse(localStorage.getItem(SAVE_KEY));
    delete old.leastTown; old.stock.people = 100; old.morning.people = 100;
    localStorage.setItem(SAVE_KEY, JSON.stringify(old));
  }`);
  await reopen(tab);
  const houses = await tab.run('game.town.buildings.length');
  assert.equal(houses, await tab.run('townFor(330).length'));
  assert.ok(houses > await tab.run('townFor(100).length'));
  await tab.run("goTo('asking'); finishDay(true); setStock({ people: 40 }); goOn(); saveKingdom()");
  assert.equal(await tab.run('game.town.buildings.length'), houses);
  await reopen(tab);
  assert.equal(await tab.run('game.town.buildings.length'), houses);
  assertNoProblems(tab);
});

test('a second window takes over what the first one has saved, debts and happiness as well', options, async () => {
  const tab = await page.open();
  await tab.run(`goTo('asking'); game.decide(false); step(3); setStock(${JSON.stringify(WORST)});`);
  await tab.run('kingdomSave.isOff = true'); // this window sleeps now
  const other = await tab.run(`(() => { // what the other window writes
    const kingdom = { version: SAVE_VERSION, happinessScale: 100, savedAt: lastMoment, ...game.pack(), ...packAudience(audience, game.openRequests), fleet: fleet.pack(), paid: places.pack(), known: [], shown: [], album: album.pack() };
    kingdom.stock = { gold: -150, bread: -3, wood: 7, people: 44, happiness: 12 };
    localStorage.setItem(SAVE_KEY, JSON.stringify(kingdom));
    kingdomSave.isOff = false;
    return kingdom.stock;
  })()`);
  await tab.waitForLoad(() => tab.run('lookForNewerKingdom()'));
  await whenReady(tab);
  assert.deepEqual(await tab.run('stockBar.amounts()'), other);
});

test('other places sell nothing on credit, and people from the inn do not move the happiness', options, async () => {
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
  assert.equal(happiness, 30);
  assertNoProblems(tab);
});

test('taxes that are paid are told in the evening, also after the page was closed', options, async () => {
  const tab = await page.open();
  await tab.run(`goTo('asking'); setStock(${JSON.stringify(WORST)}); finishDay(false);`);
  await tab.run('goOn(); game.decide(true); step(3); saveKingdom();');
  await reopen(tab);
  const card = await tab.run("game.decide(false); while (!game.isDayOver) { goTo('asking'); game.decide(false); } goTo('news'); document.querySelector('.news-words').textContent");
  await tab.run("goTo('summary')");
  const others = await tab.run("[...document.querySelectorAll('.news li')].map((line) => line.textContent.trim())");
  const lines = [card, ...others];
  const taxed = await tab.run('REALM_WORDS.taxed');
  const told = lines.filter((line) => taxed.includes(line));
  assert.equal(told.length, 1);
});

test('the first evening with a debt says once how far it can go, also when the page was closed in that evening', options, async () => {
  const tab = await page.open();
  const told = () => tab.run("[...document.querySelectorAll('.news li')].map((line) => line.textContent.trim()).filter((line) => line.startsWith('You owe'))");
  await tab.run("goTo('asking'); setStock({ gold: 500, bread: 200, wood: 200 }); finishDay(false); goTo('summary');");
  assert.deepEqual(await told(), [], 'no debt');
  await tab.run("goOn(); finishDay(false); setStock({ gold: -20 }); goTo('summary'); game.openSummary();");
  const line = 'You owe 20 gold. People lend a king up to 200. After that comes Mortimer Grabb.';
  assert.deepEqual(await told(), [line]);
  await tab.run('saveKingdom()');
  await reopen(tab);
  await tab.run("goTo('summary')");
  assert.deepEqual(await told(), [line], 'nobody has gone to sleep since');
  await tab.run('goOn(); saveKingdom();');
  await reopen(tab);
  await tab.run("goTo('asking'); finishDay(false); setStock({ gold: -90 }); goTo('summary'); game.openSummary();");
  assert.deepEqual(await told(), [], 'he knows it now');
  assertNoProblems(tab);
});

// ---- what the player can also do in the hall, see hall-input.js
const HALL = { x: 700, y: 740 }; // the floor, where nothing can be pressed
const holdOpen = 'places.realUpdate = places.update; places.update = () => {};'; // the clock moves only with step()

test('with a blocked Accept the A key and a tap in the hall change nothing, and D goes on', options, async () => {
  const tab = await page.open();
  await askFor(tab, { gold: -251 }, { gold: 50 });
  await tab.press('a', { times: 5 });
  await pause(450);
  await tab.clickAt(HALL);
  await pause(450);
  await tab.press('a');
  assert.deepEqual(await tab.run('[game.state, game.decisions, game.today.length, stockBar.amountOf("gold")]'), ['asking', 0, 0, 50]);
  assert.notEqual(await tab.run(REASON), '', 'the reason still stands there');
  await pause(450);
  await tab.press('d');
  assert.deepEqual(await tab.run('game.today.map(({ accepted }) => accepted)'), [false]);
  assertNoProblems(tab);
});

test('the reason is read with the buttons, and the name of the tallest guest stays under the buttons at the top', options, async () => {
  const tab = await page.open();
  await tab.run(`{
    goTo('asking');
    const hattie = audience.guestBook.guests.get('hattie-brimble');
    const [visit] = hattie.visits;
    const { first } = game.queue;
    first.look = hattie.look;
    first.request = { ...first.request, ...visit, id: hattie.id, name: hattie.name, look: hattie.look };
    setStock({ wood: -20 });
    game.startAsking();
    talkOver();
  }`);
  await pause(700);
  const seen = await tab.run(`({
    isBlocked: document.querySelector('#accept').getAttribute('aria-disabled'),
    readWith: ['accept', 'refuse'].map((id) => document.getElementById(id).getAttribute('aria-describedby')),
    reason: document.querySelector('#why-not').textContent,
    name: document.querySelector('#bubble .name').getBoundingClientRect().top,
    row: document.querySelector('#gear').getBoundingClientRect().bottom,
  })`);
  assert.equal(seen.isBlocked, 'true');
  assert.deepEqual(seen.readWith, ['why-not', 'why-not']);
  assert.notEqual(seen.reason, '');
  assert.ok(seen.name > seen.row, JSON.stringify(seen));
  assertNoProblems(tab);
});

test('with the forced tax the D key and a tap change nothing, and A pays', options, async () => {
  const tab = await page.open();
  await tab.run(`goTo('asking'); setStock(${JSON.stringify(WORST)}); finishDay(false); goOn(); step(0.7);`);
  await pause(450);
  await tab.clickAt(HALL); // the whole sentence, with its number
  assert.ok(await tab.run('!game.bubble.whatIsNext'));
  await pause(450);
  await tab.press('d', { times: 5 });
  assert.deepEqual(await tab.run('[game.state, game.decisions]'), ['asking', 0]);
  await pause(450);
  await tab.press('a');
  const [{ id, accepted, isForced }] = await tab.run('game.today');
  assert.deepEqual({ id, accepted, isForced }, { id: 'tax-collector', accepted: true, isForced: true });
  assertNoProblems(tab);
});

test('taps between two guests lead to the ready words of the collector, never to an answer', options, async () => {
  const tab = await page.open();
  await tab.run(`goTo('asking'); setStock(${JSON.stringify(WORST)}); finishDay(false); game.goToSleep(); goTo('arriving'); ${holdOpen}`);
  for (let i = 0; i < 6; i += 1) {
    await tab.clickAt(HALL);
    await tab.run('for (let j = 0; j < 8; j += 1) places.realUpdate(1 / 20)');
    await pause(450);
  }
  const { state, id, words, decisions } = await tab.run('({ state: game.state, id: game.queue.first.request.id, words: game.queue.first.request.words, decisions: game.decisions })');
  assert.deepEqual([state, id, decisions], ['asking', 'tax-collector', 0]);
  assert.doesNotMatch(words, /[{}]/);
});

test('the collector and the angry villagers stand among the guests of the evening, also after loading again', options, async () => {
  const tab = await page.open();
  await tab.run(`goTo('asking'); setStock(${JSON.stringify(WORST)}); finishDay(false); goOn(); finishDay(false); step(5); saveKingdom();`);
  const evening = `({
    label: document.querySelector('.summary-guests').getAttribute('aria-label'), mood: document.querySelector('.summary-mood').textContent,
    count: document.querySelectorAll('.summary-guests canvas').length,
  })`;
  const seen = await tab.run(evening);
  assert.equal(seen.count, 7);
  assert.match(seen.label, /The king had no choice: Mortimer Grabb\./);
  assert.equal(seen.mood, 'Nobody went home happy.', 'the collector is not counted');
  assert.match(seen.label, /They got a no: .*The Angry Villagers/);
  await reopen(tab);
  await tab.run("goTo('summary')");
  assert.deepEqual(await tab.run(evening), seen);
  assertNoProblems(tab);
});
