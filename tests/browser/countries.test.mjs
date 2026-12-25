// The side of the neighbours on the map: every country has its name and its state beside its castle, a tap or a key opens its card,
// and nothing lies over anything else. Pictures of it are made when REALM_PICTURES names a folder.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pause } from './browser.mjs';
import { assertNoProblems, options, pressKey, SIZES, useBrowser } from './realm-page.mjs';

const page = useBrowser();
const folder = process.env.REALM_PICTURES;
const SEEDS = (process.env.REALM_SEEDS ?? '4,11,23').split(',').map(Number);
const FEELINGS = { hills: 72, isle: -41, snow: 33, marsh: 4, woods: -18, dunes: -78 };
const openCountries = (tab, seed, more = '') => tab.run(`{
  countries.seed = ${seed};
  Object.assign(countries.relation, ${JSON.stringify(FEELINGS)});
  countries.pacts = { hills: { since: 1 } };
  countries.history.hills = [{ day: 3, by: 18, why: 'the road through your fields' }, { day: 2, by: -14, why: 'the sixty sheep' }];
  kingdom.part('neighbours').isKnown = true;
  ${more}
  if (places.map.open) places.map.close();
  delete places.sides.neighbours;
  document.querySelectorAll('[data-side="neighbours"].map-side').forEach((old) => old.remove());
  places.countryCard.chosen = null;
  places.openMap('neighbours');
}`);
const boxesOf = (tab, selector) => tab.run(`[...document.querySelectorAll('${selector}')].filter((node) => node.offsetParent !== null).map((node) => {
  const { left, right, top, bottom } = node.getBoundingClientRect();
  return { name: node.textContent, left, right, top, bottom };
})`);
const isApart = (one, other) => one.right <= other.left + 1 || other.right <= one.left + 1 || one.bottom <= other.top + 1 || other.bottom <= one.top + 1;

for (const [name, size] of Object.entries(SIZES)) {
  test(`${name}: the names stand apart on the map, and the card fits`, options, async () => {
    const tab = await page.open(size);
    for (const seed of SEEDS) {
      await openCountries(tab, seed);
      await pause(700);
      if (folder) await tab.picture(`${folder}/map-${name}-${seed}.png`);
      const names = await boxesOf(tab, '.map-side[data-side="neighbours"] .spot-name');
      assert.equal(names.length, 7);
      names.forEach((box, i) => names.slice(i + 1).forEach((other) => assert.ok(isApart(box, other), `seed ${seed}: ${box.name} lies over ${other.name}`)));
      const [board] = await boxesOf(tab, '.map-board');
      names.forEach((box) => assert.ok(box.left >= board.left && box.right <= board.right && box.top >= board.top && box.bottom <= board.bottom + 2, `seed ${seed}: ${box.name} is on the map`));
      const [card] = await boxesOf(tab, '.country-card');
      assert.ok(card.top >= board.bottom - 1 && card.left >= 0 && card.right <= size.width, `seed ${seed}: the card is under the map`);
      const isWhole = await tab.run('places.map.scrollHeight <= places.map.clientHeight + 1');
      assert.ok(isWhole || name === 'flat', `seed ${seed}: nobody has to scroll`);
    }
    assertNoProblems(tab);
  });
}

test('in the evening the card has a button more, and everything still fits into it', options, async () => {
  for (const [name, size] of Object.entries(SIZES)) {
    const tab = await page.open(size);
    await tab.run("finishDay(true); goTo('summary'); document.querySelectorAll('dialog[open]').forEach((dialog) => dialog.close());");
    await openCountries(tab, SEEDS[0], "countries.history.hills.push({ day: 1, by: 0, why: 'the visit of King Duncan' });");
    await tab.run("places.countryCard.choose('hills')");
    await pause(500);
    if (folder) await tab.picture(`${folder}/map-evening-${name}.png`);
    const [board] = await boxesOf(tab, '.map-board');
    const [card] = await boxesOf(tab, '.country-card');
    const inside = await boxesOf(tab, '.country-card > *, .country-memory li, .country-visit .face');
    assert.ok(inside.some(({ name: words }) => words === 'Visit'), name);
    inside.forEach((box) => assert.ok(box.top >= board.bottom - 2 && box.bottom <= card.bottom + 8 && box.right <= card.right + 1, `${name}: "${box.name}" lies outside`));
    const face = await tab.run("(({ scrollWidth, clientWidth }) => scrollWidth <= clientWidth)(document.querySelector('.country-visit .face'))");
    assert.ok(face, `${name}: the word is wider than its button`);
    assertNoProblems(tab);
  }
});

test('a tap in a country and a key on its castle open its card', options, async () => {
  const tab = await page.open(SIZES.wide);
  await openCountries(tab, SEEDS[0]);
  const titleNow = () => tab.run("document.querySelector('.country-card h3').textContent");
  assert.equal(await titleNow(), 'The Dunes', 'the country that feels the most comes first');
  await tab.run(`{
    const { canvas, realm } = places.sides.neighbours.picture;
    const { x, y } = realm.countries.marsh.capital;
    const box = canvas.getBoundingClientRect();
    canvas.dispatchEvent(new MouseEvent('click', { clientX: box.left + (x + 0.5) / 180 * box.width, clientY: box.top + (y + 0.5) / 80 * box.height, bubbles: true }));
  }`);
  assert.equal(await titleNow(), 'The Marsh');
  await tab.run("document.querySelector('[data-spot=hills]').focus()");
  await pressKey(tab, 'Enter', 'Enter', '\r');
  assert.equal(await titleNow(), 'The Hills');
  const words = await tab.run("document.querySelector('.country-card').textContent");
  ['King Duncan', 'Allied', '+72', 'What they remember', 'the road through your fields'].forEach((part) => assert.ok(words.includes(part), part));
  assert.equal(await tab.run("document.querySelector('[data-spot=hills]').getAttribute('aria-pressed')"), 'true');
  assert.equal(await tab.run("document.querySelectorAll('.country-visit').length"), 0, 'by day he stays at home');
  assert.ok(words.includes('You can visit this evening.'));
  assertNoProblems(tab);
});

test('a war is written on the map and in the card, and nobody visits an enemy', options, async () => {
  const tab = await page.open(SIZES.wide);
  await openCountries(tab, SEEDS[0], "countries.wars = {}; countries.declareWar('snow', 'the statue of the tallest king');");
  await pause(600);
  if (folder) await tab.picture(`${folder}/map-war.png`);
  assert.equal(await tab.run("document.querySelector('[data-spot=snow] .spot-state').textContent"), 'At war');
  const card = await tab.run("document.querySelector('.country-card').textContent");
  assert.ok(card.includes('the statue of the tallest king'), card);
  assert.equal(await tab.run("document.querySelectorAll('.country-visit').length"), 0);
  assertNoProblems(tab);
});
