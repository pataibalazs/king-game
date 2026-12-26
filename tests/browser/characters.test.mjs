// The page that shows who comes to the king: exactly those of the game, each with a picture, and nothing to change.
import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { CHROME, openBrowser, startServer } from './browser.mjs';

const skip = CHROME ? false : 'Chrome is not here';
let server;
let browser;

before(async () => {
  if (skip) return;
  server = await startServer();
  browser = await openBrowser();
});

after(async () => {
  await browser?.close();
  server?.close();
});

test('everybody of the game is there with a picture and words, and nothing can be changed', { skip }, async () => {
  const tab = await browser.newPage({ width: 1280, height: 800 });
  await tab.goTo(`${server.address}/characters`);
  await tab.until("document.querySelectorAll('#characters .character').length > 0");
  const shown = await tab.run("[...document.querySelectorAll('#characters h3')].map((title) => title.textContent)");
  const guests = await tab.run('[...new GuestBook().guests.values()].filter(({ comesToCourt }) => comesToCourt).map(({ name }) => name)');
  assert.equal(guests.length, 52);
  assert.deepEqual([...shown].sort(), [...guests, 'Bill Overdue', 'The Angry Villagers', 'Rick'].sort());
  const soon = await tab.run("[...document.querySelectorAll('.timing.is-soon')].map((badge) => [badge.textContent, badge.parentElement.querySelector('h3').textContent, badge.parentElement.querySelectorAll('details').length])");
  assert.deepEqual(soon, [['Coming soon', 'Rick', 0]]); // he is only announced
  const words = await tab.run("[...document.querySelectorAll('#characters .character > p:not(.timing), #characters li li p:not(.effect)')].map((quote) => quote.textContent)");
  words.forEach((text) => assert.match(text, /^[^{}]{8,}$/)); // the Dark One says little
  const everything = words.join('\n');
  const visits = await tab.run('[...TODAYS_CAST.values()].filter(({ id }) => !COMING_SOON.has(id)).flatMap(({ visits }) => visits)');
  const usual = visits.filter(({ takesAll }) => !takesAll);
  const later = usual.flatMap(({ sells, questions }) => [sells?.ask, ...(questions?.asks ?? [])]).filter(Boolean);
  assert.equal(later.length, 8);
  later.forEach((text) => assert.ok(everything.includes(text), text));
  usual.forEach((visit) => [visit.words, visit.thanks, visit.sorry, visit.wisdom ?? ''].forEach((text) => assert.ok(everything.includes(text), text)));
  assert.equal(await tab.run("document.querySelectorAll('#characters canvas').length"), shown.length + 6); // Big Gourdon has seven harvests
  assert.equal(await tab.run("document.querySelectorAll('button, input, textarea, select').length"), 0);
  assert.deepEqual(tab.problems, []);
  await tab.close();
});

test('it shows what a yes and a no change, as the game counts it', { skip }, async () => {
  const tab = await browser.newPage({ width: 1280, height: 800 });
  await tab.goTo(`${server.address}/characters`);
  await tab.until("document.querySelectorAll('#characters .character').length > 0");
  const effectsOf = (name) => tab.run(`(() => {
    const cards = [...document.querySelectorAll('.character')];
    const card = cards.find((item) => item.querySelector('h3').textContent === '${name}');
    return [...card.querySelectorAll('.effect')].map((line) => line.textContent);
  })()`);
  const [coco] = await effectsOf('Coco Splatt');
  assert.match(coco, /−100 gold/);
  const turbo = await effectsOf('Granny Turbo');
  assert.match(turbo.at(-2), /\+400 gold/);
  const angry = await effectsOf('The Angry Villagers');
  assert.match(angry[0], /−150 gold.*\+\d+ happiness/);
  assert.match(angry[1], /−\d+ happiness/);
  const timingFor = (name) => tab.run(`[...document.querySelectorAll('.character')].find((item) => item.querySelector('h3').textContent === '${name}').querySelector('.timing').textContent`);
  assert.equal(await timingFor('Coco Splatt'), 'Works at once');
  assert.equal(await timingFor('Granny Turbo'), 'Works at the end of the day');
  assert.equal(await timingFor('Fungilina'), 'Magic, works at once');
  const about = await tab.run('Object.entries(ABOUT_CHARACTERS)');
  assert.equal(about.length, 55);
  about.forEach(([id, text]) => assert.ok(text.split(/[.?!](?: |$)/).filter(Boolean).length <= 2, `${id}: ${text}`));
  const statistics = await tab.run("[...document.querySelectorAll('#characters .statistics div')].map((row) => [row.className, Number(row.querySelector('dd').textContent)])");
  const badges = await tab.run("[...document.querySelectorAll('.timing')].map((badge) => badge.className.replace('timing ', ''))");
  const [everybody, ...byKind] = statistics;
  assert.deepEqual(everybody, ['is-all', 54]); // the first number: how many there are
  assert.equal(byKind.length, 4);
  byKind.forEach(([kind, count]) => assert.equal(count, badges.filter((badge) => badge === kind).length, kind));
  const everything = await tab.run("[...document.querySelectorAll('.effect')].map((line) => line.textContent)");
  everything.forEach((text) => assert.doesNotMatch(text, /NaN|undefined|null|\{/));
  await tab.close();
});

test('the second page has every deal, with its evening picture and its numbers', { skip }, async () => {
  const tab = await browser.newPage({ width: 1280, height: 800 });
  await tab.goTo(`${server.address}/characters`);
  await tab.until("document.querySelectorAll('.deal').length > 0");
  const openOnes = () => tab.run("['characters', 'deals-page'].filter((id) => !document.getElementById(id).hidden)");
  assert.deepEqual(await openOnes(), ['characters']);
  await tab.click(".pages a[href='#deals']");
  await tab.until("!document.getElementById('deals-page').hidden");
  assert.deepEqual(await openOnes(), ['deals-page']);
  const titles = await tab.run("[...document.querySelectorAll('.deal h3')].map((title) => title.textContent)");
  const missions = await tab.run('Object.entries(MISSIONS).filter(([id]) => !COMING_SOON.has(id)).map(([, { title }]) => title)');
  assert.deepEqual([...titles].sort(), [...missions].sort());
  assert.equal(await tab.run("Number(document.querySelector('#deals-page .statistics dd').textContent)"), missions.length);
  const pictures = await tab.run("[...document.querySelectorAll('.deal-picture')].map((canvas) => canvas.toDataURL())");
  assert.equal(new Set(pictures).size, missions.length + 1); // two evenings of the boulder bar
  const texts = await tab.run("[...document.querySelectorAll('.deal')].map((deal) => deal.innerText)");
  texts.forEach((text) => {
    assert.match(text, /How long[^]*Result[^]*every evening[^]*At once[^]*Signed again[^]*Ended for good[^]*When it is ended:/);
    assert.doesNotMatch(text, /NaN|undefined|null|\{/);
  });
  const data = texts.find((text) => text.includes('Data center'));
  assert.match(data, /14 evenings[^]*\+40[^]*−2[^]*−300[^]*−200/);
  assert.deepEqual(tab.problems, []);
  await tab.close();
});

test('it fits a narrow window', { skip }, async () => {
  const tab = await browser.newPage({ width: 360, height: 640 });
  await tab.goTo(`${server.address}/characters`);
  await tab.until("document.querySelectorAll('#characters .character').length > 0");
  assert.ok(await tab.run('document.documentElement.scrollWidth') <= 360);
  await tab.run("window.location.hash = '#deals'");
  await tab.until("!document.getElementById('deals-page').hidden");
  assert.ok(await tab.run('document.documentElement.scrollWidth') <= 360);
  await tab.close();
});
