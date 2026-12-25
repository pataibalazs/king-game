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
