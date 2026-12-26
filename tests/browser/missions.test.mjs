// The room of the deals, and what happens after the king has ended one, in the real game.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pause } from './browser.mjs';
import { assertNoProblems, options, useBrowser } from './realm-page.mjs';

const page = useBrowser();
const START = `goTo('asking'); setStock({ gold: 600, people: 30, happiness: 50 });
  ['telon-pusk', 'shady-sid'].forEach((id) => { const [visit] = audience.guestBook.guests.get(id).visits; audience.begin({ ...visit, id }, game.day); });
  places.update(1 / 20);`;
const openRoom = async (tab) => {
  await tab.click('#deals-button');
  await tab.until("places.now === 'deals' && !places.veil.isActive");
};
const leaveRoom = async (tab) => {
  await tab.click('#home');
  await tab.until("places.now === 'hall' && !places.veil.isActive");
};
const PAPERS = "[...document.querySelectorAll('.deal-list li')].map((paper) => paper.innerText)";
const firstNow = (tab) => tab.run('({ id: game.queue.first.request.id, words: game.queue.first.request.words, canRefuse: game.choice.canRefuse })');

test('nothing runs at first, and the board says so', options, async () => {
  const tab = await page.open();
  await tab.run("goTo('asking')");
  await openRoom(tab);
  assert.equal(await tab.run("document.querySelectorAll('.deal-list li').length"), 0);
  assert.equal(await tab.run("document.querySelector('.deal-empty').hidden"), false);
  assertNoProblems(tab);
});

test('an ended deal rests, its owner comes next and wants to sign again, and after a no comes once more for the gold', options, async () => {
  const tab = await page.open();
  await tab.run(START);
  await tab.until("document.querySelector('#deals-button').dataset.count === '2'"); // written with the next frame
  await openRoom(tab);
  const papers = await tab.run(PAPERS);
  assert.match(papers[0], /Data center[^]*with Telon Pusk[^]*Since day 1[^]*14 more evenings[^]*every evening[^]*\+40[^]*−2[^]*End the deal/);
  assert.match(papers[1], /Night market[^]*with Shady Sid[^]*4 more evenings[^]*\+25[^]*End the deal/);
  if (process.env.PICTURES) await tab.picture(`${process.env.PICTURES}/deals.png`);
  await tab.click('.deal-list li:first-child .deal-end');
  assert.match((await tab.run(PAPERS))[0], /Over\. An angry visit is coming/);
  assert.equal(await tab.run("document.querySelector('.deal-end').disabled"), true);
  assert.match(await tab.run("document.querySelector('.secretary-words').textContent"), /Telon Pusk knows it/);
  await leaveRoom(tab);
  await tab.run("game.decide(false); goTo('reacting'); goTo('asking')");
  const angry = await firstNow(tab);
  assert.equal(angry.id, 'stop-telon-pusk');
  assert.match(angry.words, /Sign again/);
  await tab.run("talkOver(); game.decide(true); goTo('asking')");
  assert.doesNotMatch((await firstNow(tab)).id, /revenge/);
  assert.equal(await tab.run("audience.effects.missionOf('telon-pusk').isStopping === undefined"), true); // it goes on
  await tab.run("game.stopMission('telon-pusk'); game.decide(false); goTo('reacting'); goTo('asking')");
  assert.equal((await firstNow(tab)).id, 'stop-telon-pusk');
  await tab.run("game.decide(false); goTo('asking')");
  const revenge = await firstNow(tab);
  assert.deepEqual([revenge.id, revenge.canRefuse], ['revenge-telon-pusk', false]);
  assert.match(revenge.words, /200 gold/);
  const before = await tab.run('stockBar.amounts().gold');
  await tab.run('game.decide(true)');
  assert.equal(await tab.run('stockBar.amounts().gold'), before - 200);
  await tab.until("document.querySelector('#deals-button').dataset.count === '1'");
  await tab.run('finishDay(false)');
  assert.equal(await tab.run('game.decisions'), 7);
  assertNoProblems(tab);
});

test('the papers scroll, every one has its button, and nothing covers the secretary', options, async () => {
  const tab = await page.open();
  await tab.run(`goTo('asking'); setStock({ gold: 900, people: 30, happiness: 50 });
    ['telon-pusk', 'shady-sid', 'barnaby-bugg', 'adam-wondra', 'al-liance', 'zark-muckerberg', 'doctor-downside'].forEach((id) => audience.begin(audience.guestBook.requestOf(id), game.day)); places.update(1 / 20);`);
  await openRoom(tab);
  const seen = await tab.run(`(() => {
    const box = (node) => { const { left, right, top, bottom } = node.getBoundingClientRect(); return { left, right, top, bottom }; };
    const board = document.querySelector('.deal-board');
    const stage = document.querySelector('#room').getBoundingClientRect();
    const square = stage.width / VIEW.width;
    const desk = { left: stage.left + DEAL_DESK.x * square, right: stage.left + (DEAL_DESK.x + DEAL_DESK.width) * square, top: stage.top + (SECRETARY.footY - 28) * square, bottom: stage.bottom };
    const others = ['.deal-board', '.secretary-words', '#home', '.hud'].map((name) => box(document.querySelector(name)));
    const buttons = [...document.querySelectorAll('.deal-end')].map(box);
    return { desk, others, buttons, board: box(board), papers: document.querySelectorAll('.deal-list li').length, canScroll: board.scrollHeight > board.clientHeight + 50, isWide: board.scrollWidth > board.clientWidth };
  })()`);
  assert.deepEqual([seen.papers, seen.buttons.length, seen.canScroll, seen.isWide], [7, 7, true, false]);
  const isApart = (one, other) => one.right <= other.left + 1 || other.right <= one.left + 1 || one.bottom <= other.top + 1 || other.bottom <= one.top + 1;
  seen.others.forEach((other, i) => assert.ok(isApart(seen.desk, other), `${i} covers the secretary ${JSON.stringify([seen.desk, other])}`));
  seen.buttons.slice(0, 3).forEach(({ bottom }) => assert.ok(bottom <= seen.board.bottom, 'the first buttons are in sight at once'));
  await tab.run("document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }))");
  await tab.until("document.querySelector('.deal-board').scrollTop > 50");
  assertNoProblems(tab);
});

// Brings a guest as the next one before the king.
const bring = (id) => `goTo('asking'); { const next = game.queue.visitors[1]; next.request = audience.guestBook.requestOf('${id}'); next.look = next.request.look; }
  game.decide(false); goTo('reacting'); goTo('asking'); talkOver();`;

test('the king says how many logs he wants, with the keys, the buttons and the field', options, async () => {
  const tab = await page.open();
  await tab.run(`goTo('asking'); setStock({ gold: -160, wood: 10 }); ${bring('timber-tom')}`);
  const before = await tab.run('({ ...stockBar.amounts(), decisions: game.decisions })');
  await tab.run('game.answer(true)');
  const field = () => tab.run("({ isOpen: !document.querySelector('.pieces').hidden, value: document.querySelector('.pieces input').value, cost: document.querySelector('.pieces-cost').textContent.trim(), hasFocus: document.activeElement === document.querySelector('.pieces input') })");
  assert.deepEqual(await field(), { isOpen: true, value: '10', cost: '= 20', hasFocus: true });
  assert.equal(await tab.run('game.decisions'), before.decisions); // nothing is decided yet
  const type = (text) => tab.run(`{ const input = document.querySelector('.pieces input'); input.value = '${text}'; input.dispatchEvent(new Event('input')); }`);
  await type('99');
  assert.equal((await field()).value, '20'); // the king can borrow forty gold more
  await type('x');
  await tab.run('game.answer(true)');
  assert.equal(await tab.run('game.state'), 'asking'); // without a number nothing is bought
  await type('7');
  await pause(500); // the bubble stands still
  await tab.click('.pieces-more');
  assert.deepEqual([(await field()).value, (await field()).cost], ['8', '= 16']);
  await tab.run("document.querySelector('.pieces input').dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))");
  await tab.until("game.state === 'reacting'");
  const after = await tab.run('({ ...stockBar.amounts(), decisions: game.decisions })');
  assert.deepEqual([after.gold - before.gold, after.wood - before.wood, after.decisions - before.decisions], [-16, 8, 1]);
  await tab.run("goTo('asking')");
  assert.equal((await field()).isOpen, false);
  assertNoProblems(tab);
});

test('the king can flirt with Lumber Jill: no deal, but everybody smiles, and nobody else has that button', options, async () => {
  const tab = await page.open();
  await tab.run(`goTo('asking'); setStock({ gold: 100, wood: 10, happiness: 40 }); ${bring('lumber-jill')}`);
  const now = () => tab.run("({ gold: stockBar.amounts().gold, wood: stockBar.amounts().wood, happiness: stockBar.amounts().happiness, decisions: game.decisions, isThere: !document.querySelector('#flirt').hidden })");
  const before = await now();
  assert.equal(before.isThere, true);
  await pause(1100); // the buttons need a calm moment
  await tab.run("document.dispatchEvent(new KeyboardEvent('keydown', { key: 'f', bubbles: true }))");
  await tab.until("game.state === 'reacting' && document.querySelector('.answers').hidden");
  assert.match(await tab.run("document.querySelector('.words').textContent"), /only work with wood/);
  assert.deepEqual(await now(), { ...before, happiness: before.happiness + 1, decisions: before.decisions + 1 });
  await tab.run(bring('timber-tom'));
  const next = await now();
  assert.equal(next.isThere, false);
  await tab.run("document.dispatchEvent(new KeyboardEvent('keydown', { key: 'f', bubbles: true })); game.flirt()");
  assert.equal(await tab.run('game.state'), 'asking');
  assertNoProblems(tab);
});

test('four right answers bring the gold of the Dark One and are one decision, a wrong one ends it', options, async () => {
  const tab = await page.open();
  await tab.run(`goTo('asking'); setStock({ gold: 100, happiness: 50 }); ${bring('the-dark-one')}`);
  const now = () => tab.run('({ gold: stockBar.amounts().gold, happiness: stockBar.amounts().happiness, decisions: game.decisions, state: game.state })');
  const before = await now();
  await tab.run('game.answer(false); game.answer(false); game.answer(false)');
  assert.deepEqual(await now(), before);
  assert.match(await tab.run("document.querySelector('.words').textContent"), /金子/);
  await tab.run('game.answer(true)');
  assert.deepEqual(await now(), { ...before, gold: before.gold + 200, decisions: before.decisions + 1, state: 'reacting' });
  await tab.run(bring('the-dark-one'));
  const again = await now();
  await tab.run('game.answer(false); game.answer(true)');
  const wrong = await now();
  assert.deepEqual([wrong.gold, wrong.happiness, wrong.decisions, wrong.state], [again.gold, again.happiness - 2, again.decisions + 1, 'reacting']);
  assertNoProblems(tab);
});

test('an invention is shown only after its first evening, and the device that floats goes without a penalty', options, async () => {
  const tab = await page.open();
  await tab.run(`goTo('asking'); setStock({ gold: 600, people: 30, happiness: 50 });
    ['professor-oops', 'doctor-downside'].forEach((id) => audience.begin(audience.guestBook.requestOf(id), game.day)); places.update(1 / 20);`);
  await tab.until("document.querySelector('#deals-button').dataset.count === '2'");
  await openRoom(tab);
  const rows = () => tab.run(PAPERS);
  const [secret, device] = await rows();
  assert.match(secret, /An invention[^]*we will see tonight/);
  assert.match(secret, /At once[^]*−60/);
  assert.match(device, /Antigravity device[^]*until you end it[^]*Each time[^]*−15/);
  if (process.env.PICTURES) await tab.picture(`${process.env.PICTURES}/missions-more.png`);
  await tab.click('.deal-list li:last-child .deal-end');
  await leaveRoom(tab);
  await tab.run("game.decide(false); goTo('reacting'); goTo('asking')");
  assert.equal((await firstNow(tab)).id, 'stop-doctor-downside');
  await tab.run("game.decide(false); goTo('asking')");
  assert.doesNotMatch((await firstNow(tab)).id, /revenge/);
  await tab.run('finishDay(false); goOn()');
  await openRoom(tab);
  const [known, ...others] = await rows();
  assert.deepEqual(others, []);
  assert.match(known, /9 more evenings/);
  assert.doesNotMatch(known, /An invention/);
  assert.match(known, /So far[^]*−|So far[^]*\+/);
  const sum = await tab.run('sumOfMission(audience.effects.missions[0])');
  const [mission] = await tab.run('audience.effects.missions');
  Object.entries(sum).forEach(([key, amount]) => assert.equal(amount, (mission.atOnce[key] ?? 0) + (mission.soFar[key] ?? 0)));
  assertNoProblems(tab);
});

test('with the last guest of the day the owner is the first one of tomorrow', options, async () => {
  const tab = await page.open();
  await tab.run(START);
  await tab.run("while (game.decisionsWanted - game.decisions > 1) { game.decide(false); goTo('asking'); }");
  await tab.run("game.stopMission('shady-sid'); finishDay(false); goOn()");
  assert.equal((await firstNow(tab)).id, 'stop-shady-sid');
  assert.equal(await tab.run("finishDay(false).length"), 7);
  assertNoProblems(tab);
});
