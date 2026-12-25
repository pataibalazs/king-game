// The army and a war as the king sees them: the fields that he has won on the map, his soldiers in the barracks of the town.
// Pictures of it are made when WAR_PICTURES names a folder.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pause } from './browser.mjs';
import { assertNoProblems, options, SIZES, useBrowser } from './realm-page.mjs';

const page = useBrowser();
const folder = process.env.WAR_PICTURES;
const picture = (tab, name) => (folder ? tab.picture(`${folder}/${name}.png`) : null);
const PEACE = `
  court.rank = 2;
  Object.assign(kingdom.part('town').levels, { wall: 2, barracks: 2, woodcutter: 1, smithy: 1, houses: 1, stable: 1 });
  setStock({ people: 80, gold: 400, bread: 90, wood: 90, happiness: 70 });
  kingdom.part('neighbours').isKnown = true;
  countries.seed = 11;`;

for (const [name, size] of Object.entries(SIZES)) {
  test(`${name}: the fields that were won lie on our side of the border`, options, async () => {
    const tab = await page.open(size);
    await tab.run(`{ ${PEACE}
      kingdom.part('war').land = { hills: 2, isle: 1, dunes: 3 };
      countries.declareWar('snow', 'the statue of the tallest king');
      places.openMap('neighbours');
    }`);
    await pause(700);
    await picture(tab, `fields-${name}`);
    const words = await tab.run("document.querySelector('.country-card').textContent");
    assert.match(words, /They will be here in 3 days\./);
    assert.ok(await tab.run(`((card) => [...card.querySelectorAll('.country-good > *')].every((line) => line.getBoundingClientRect().bottom <= card.getBoundingClientRect().bottom + 2))(document.querySelector('.country-card'))`), 'and it can be read');
    assertNoProblems(tab);
  });

  test(`${name}: the barracks tell who lives there`, options, async () => {
    const tab = await page.open(size);
    await tab.run(`{ ${PEACE}
      ['archer', 'sword', 'rider'].forEach((unit) => kingdom.part('army').recruit(unit));
      kingdom.part('army').squads[0].men = 3;
      kingdom.part('town').hasSeen();
      places.arrive('town');
      step(3);
      places.rooms.town.openHouse('barracks');
    }`);
    await pause(700);
    await picture(tab, `barracks-${name}`);
    const lines = await tab.run("[...document.querySelectorAll('.town-soldiers > *')].map((line) => line.textContent)");
    assert.ok(lines.length >= 5, lines.join());
    const isInside = await tab.run("(({ scrollWidth, clientWidth }) => scrollWidth <= clientWidth + 1)(document.querySelector('.town-soldiers'))");
    assert.ok(isInside);
    assertNoProblems(tab);
  });
}

test('from the question of the captain to the end of the battle, and a reload gives nobody a second try', options, async () => {
  const tab = await page.open(SIZES.wide);
  await tab.run(`{ ${PEACE}
    kingdom.part('army').wasOffered = true;
    ['spear', 'archer', 'spear', 'archer'].forEach((unit) => kingdom.part('army').recruit(unit));
    countries.declareWar('hills', 'the statue of the tallest king');
    const war = kingdom.part('war');
    Object.assign(war.current, { step: 'battle', on: kingdom.day, helpers: ['smoulder'], isCalled: true });
    war.does('fight');
    WindowQueue.prototype.holds.call(windowQueue, 'calm'); // the help of the tests keeps all windows closed
  }`);
  await tab.until('battleView.isOpen && battleView.scene.layout');
  await pause(300);
  await picture(tab, 'battle-1-stakes');
  const before = await tab.run('stockBar.amounts()');
  const card = await tab.run("document.querySelector('.battle-card').textContent");
  assert.match(card, /The Hills are here/);
  assert.match(card, /If we win\+\d+ gold/);
  assert.match(card, /People die, and not only soldiers/);
  await tab.click('.battle-card .answer');
  await pause(200);
  await picture(tab, 'battle-2-placing');
  await tab.click('.battle-go');
  await tab.until("battleView.page === 'fight'");
  const owed = await tab.run("kingdom.part('war').pack().owed.change");
  assert.ok(owed, 'what it costs is saved as soon as it begins');
  await tab.click('.battle-go');
  await tab.until("battleView.page === 'end'");
  await pause(200);
  await picture(tab, 'battle-3-end');
  assert.deepEqual(await tab.run('stockBar.amounts()'), before, 'the goods come when the king is back in the hall');
  await tab.click('.battle-card .answer');
  await tab.until("!battleView.isOpen && !kingdom.part('war').owed");
  const after = await tab.run('stockBar.amounts()');
  assert.equal(after.gold - before.gold, owed.gold);
  assert.equal(after.people - before.people, owed.people || 0);
  await pause(500);
  await picture(tab, 'battle-4-hall');
  assertNoProblems(tab);
});
