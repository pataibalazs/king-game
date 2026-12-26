// The window with the long missions, and what happens after the cross, in the real game.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pause } from './browser.mjs';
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
  await tab.run("game.decide(false); goTo('reacting'); goTo('asking')");
  assert.equal((await firstNow(tab)).id, 'stop-telon-pusk');
  await tab.run("talkOver()");
  if (process.env.PICTURES) await tab.picture(`${process.env.PICTURES}/stop.png`);
  await tab.run("game.decide(true); goTo('asking')");
  const revenge = await firstNow(tab);
  assert.deepEqual([revenge.id, revenge.canRefuse], ['revenge-telon-pusk', false]);
  assert.match(revenge.words, /200 gold/);
  const before = await tab.run('stockBar.amounts().gold');
  await tab.run('game.decide(true)');
  assert.equal(await tab.run('stockBar.amounts().gold'), before - 200);
  await tab.until("document.querySelector('#missions-button').dataset.count === '1'");
  await tab.run('finishDay(false)');
  assert.equal(await tab.run('game.decisions'), 7);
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

test('an invention is shown only after its first evening, and Glenn leaves without a penalty', options, async () => {
  const tab = await page.open();
  await tab.run(`goTo('asking'); setStock({ gold: 600, people: 30, happiness: 50 });
    ['professor-oops', 'glitchy-glenn'].forEach((id) => audience.begin(audience.guestBook.requestOf(id), game.day)); places.update(1 / 20);`);
  await tab.until("document.querySelector('#missions-button').dataset.count === '2'");
  await openWindow(tab);
  const rows = () => tab.run("[...document.querySelectorAll('.missions-list li')].map((row) => row.innerText)");
  const [secret, glenn] = await rows();
  assert.match(secret, /An invention[^]*This evening we will know/);
  assert.equal(await tab.run("document.querySelector('.missions-list li:first-child .mission-cross').disabled"), true);
  assert.match(secret, /At once[^]*−60/);
  assert.match(glenn, /A house for Glenn[^]*until you send him away[^]*At once[^]*\+150[^]*Every evening[^]*−3/);
  if (process.env.PICTURES) await tab.picture(`${process.env.PICTURES}/missions-more.png`);
  await tab.click('.missions-list li:last-child .mission-cross');
  await tab.click('#missions-close');
  await tab.run("game.decide(false); goTo('reacting'); goTo('asking')");
  assert.equal((await firstNow(tab)).id, 'stop-glitchy-glenn');
  await tab.run("game.decide(true); goTo('asking')");
  assert.doesNotMatch((await firstNow(tab)).id, /revenge/);
  await tab.run('finishDay(false); goOn()');
  await openWindow(tab);
  const [known, ...others] = await rows();
  assert.deepEqual(others, []);
  assert.match(known, /9 more evenings/);
  assert.doesNotMatch(known, /An invention/);
  assert.match(known, /All together so far[^]*−|All together so far[^]*\+/);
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
