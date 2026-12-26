// The first days of a new kingdom belong to the ten people who were there from the beginning.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test } from 'node:test';

const { openKingdom, play } = createRequire(import.meta.url)('../../tools/balance/court.js');
const plain = (value) => JSON.parse(JSON.stringify(value ?? null));
const kindOf = (id) => /^special:([a-z]+):/.exec(id)?.[1] ?? 'guest';
const nameOf = (id) => id.split(':')[2];
const OF_THE_REALM = ['tax-collector', 'angry-villagers']; // they come because of what the king has done, on any day

// Every visit of a kingdom: [{ day, id, name, yes }]
function visitsOf(who, seed, days) {
  const visits = [];
  let last = null;
  play(who, seed, days, (opened) => {
    last = opened;
    opened.game.today.forEach(({ id, name, accepted }) => visits.push({ day: opened.day, id, name, yes: accepted }));
    return null;
  });
  return { visits, last };
}
const kingdoms = ['sensible', 'random', 'yes', 'no', 'random', 'kind'].map((who, i) => ({ who, ...visitsOf(who, i + 1, 24) }));

test('the first one is Ottoline, and for a week nobody comes but them and those who build something', () => {
  kingdoms.forEach(({ visits, who }) => {
    assert.equal(visits[0].id, 'special:founder:hello', who);
    const others = visits.filter(({ day, id }) => day <= 7 && !['founder', 'town'].includes(kindOf(id)) && !OF_THE_REALM.includes(id));
    assert.deepEqual(others, [], who);
  });
});

test('nobody comes twice on one day, and only what may come again comes again', () => {
  const whoSays = new Map(plain(kingdoms[0].last.run('[...founders.rows.values()].map(({ name, who }) => [name, who])')));
  const again = new Set(plain(kingdoms[0].last.run("[...founders.rows.values()].filter(({ when }) => when.some(({ kind }) => kind === 'again')).map(({ name }) => name)")));
  kingdoms.forEach(({ visits, who }) => {
    const mine = visits.filter(({ id }) => kindOf(id) === 'founder');
    const perDay = mine.map(({ day, id }) => `${day} ${whoSays.get(nameOf(id))}`);
    assert.deepEqual(perDay.filter((one, i) => perDay.indexOf(one) !== i), [], who);
    const names = mine.map(({ id }) => nameOf(id)).filter((name) => !again.has(name));
    assert.deepEqual(names.filter((name, i) => names.indexOf(name) !== i), [], who);
  });
});

test('the place stays small as long as nobody else has heard of it', () => {
  const { evenings } = play('kind', 7, 8);
  assert.ok(evenings.every(({ people }) => people <= 45), String(evenings.map(({ people }) => people)));
  assert.ok(evenings.at(-1).people > 12, String(evenings.at(-1).people));
});

test('the others join step by step: guests who come again and again, then a village with its troubles, then everybody else', () => {
  const EARLY = ['founder', 'town', 'guest', 'trader', 'trial', 'pocket', 'peddler', 'feast'];
  kingdoms.forEach(({ visits, who, last }) => {
    const { opened } = last.kingdom.part('founders');
    const young = visits.filter(({ day }) => day > 8 && !(day >= opened[1]));
    assert.deepEqual(young.filter(({ id }) => !EARLY.includes(kindOf(id)) && !['letter', 'country', 'job'].includes(kindOf(id))), [], who); // these three wait for the village themselves
    const crowds = visits.filter(({ day, id }) => ['day', 'case', 'journey', 'swap', 'queen', 'cells'].includes(kindOf(id)) && !(day >= opened[2]));
    assert.deepEqual(crowds, [], who);
    assert.ok(!(opened[1] < 14) && !(opened[2] < 22), who);
  });
});

test('in the first three weeks the king learns to know a few people, and most of them come again', () => {
  kingdoms.forEach(({ visits, who, last }) => {
    const names = plain(last.run(`${JSON.stringify(visits.filter(({ day }) => day <= 21).map(({ id }) => id))}.map((id) => kingdom.audience.personOf(id)?.name ?? id)`));
    const faces = new Set(names);
    assert.ok(faces.size <= 48, `${who}: ${faces.size} people`);
    assert.ok(names.length / faces.size > 3, `${who}: ${names.length} visits of ${faces.size} people`);
  });
});

test('later they are still there, between the others', () => {
  kingdoms.forEach(({ visits, who }) => {
    const later = visits.filter(({ day }) => day >= 10 && day <= 16);
    const mine = later.filter(({ id }) => kindOf(id) === 'founder').length;
    assert.ok(mine >= 20 && mine < later.length, `${who}: ${mine} of ${later.length}`);
  });
});

test('one answer calls the next visit', () => {
  const opened = openKingdom(9);
  const founders = opened.kingdom.part('founders');
  const isTime = (name, day) => founders.isTime(founders.rows.get(name), day);
  founders.seen = {};
  founders.facts = {};
  assert.equal(isTime('mo-ten', 30), false);
  founders.seen['mo-4'] = { on: 5, yes: false, times: 1 };
  assert.equal(isTime('mo-ten', 30), false, 'nobody has promised it');
  founders.seen['mo-4'].yes = true;
  assert.deepEqual([isTime('mo-ten', 11), isTime('mo-ten', 12)], [false, true]);
  assert.equal(isTime('tower', 20), false);
  founders.facts['ines-gone'] = 17;
  assert.deepEqual([isTime('tower', 19), isTime('tower', 20)], [false, true]);
});

test('what has happened to the cart is true from the first day on, and only the horse that shows it comes', () => {
  const opened = openKingdom(9);
  const founders = opened.kingdom.part('founders');
  const isTime = (name) => founders.isTime(founders.rows.get(name), 50);
  const HORSES = ['cart-mud', 'cart-ball'];
  const truths = Array.from({ length: 200 }, (_, luck) => {
    founders.luck = luck;
    founders.facts = { 'cart-gone': 40 };
    const [came] = [HORSES.filter(isTime)];
    assert.equal(came.length, 1, `luck ${luck}: ${came}`);
    assert.deepEqual(HORSES.filter(isTime), came, 'asked again');
    return came[0];
  });
  HORSES.forEach((name) => assert.ok(truths.filter((one) => one === name).length > 60, name));
  const [mud, ball] = HORSES.map((name) => opened.run(`readWeights(COURT_TEXTS).get('special:founder:${name}').words`));
  const questionOf = (words) => words.split(/(?<=[.!?])\s+/).at(-1);
  assert.equal(questionOf(mud), questionOf(ball), 'only the horse shows it, the question tells nothing');
  assert.notEqual(mud, ball);
});

test('the crown is safe again on each of the ways, also when the king says no to everybody', () => {
  const rows = plain(openKingdom(9).run('[...founders.rows.values()].map(({ name, facts }) => ({ name, facts }))'));
  const waysOf = (answer) => rows.filter(({ facts }) => facts[answer].includes('crown-safe')).map(({ name }) => name);
  assert.deepEqual(waysOf('yes'), ['crown-marla', 'crown-rufus', 'crown-rats', 'crown-last']);
  assert.deepEqual(waysOf('no'), ['crown-last']);
});

test('the brother comes home on each of the ways, or she waits', () => {
  const opened = openKingdom(9);
  const rows = plain(opened.run('[...founders.rows.values()].map(({ name, facts }) => ({ name, facts }))'));
  const home = rows.filter(({ facts }) => [...facts.yes, ...facts.no].includes('brother-home')).map(({ name }) => name);
  assert.deepEqual(home, ['light-3', 'light-late', 'tower', 'ines-chair']);
});

test('there are potatoes until the first bread', () => {
  const opened = openKingdom(9);
  const [potatoes, founders] = ['potatoes', 'founders'].map((name) => opened.kingdom.part(name));
  assert.equal(potatoes.isEaten, true);
  const supper = () => opened.run("(() => { audience = kingdom.audience; const { news } = audience.storybook; audience.supper.tell('loaves', { loaves: 9, logs: 2 }); return news.at(-1); })()".replace('audience = kingdom.audience;', 'const audience = kingdom.audience;'));
  assert.match(supper(), /9 potatoes/);
  founders.facts['first-bread'] = 3;
  assert.equal(potatoes.isEaten, false);
  assert.match(supper(), /9 loaves/);
});

test('a kingdom from before them goes on without them, and a saved one keeps what they know', () => {
  const opened = openKingdom(4);
  const saved = plain(opened.kingdom.part('founders').pack());
  assert.equal(saved.isOn, true);
  const other = openKingdom(5).kingdom.part('founders');
  other.unpack({ ...other.example, isOn: false, seen: {}, facts: {}, last: {}, called: {}, fewerFrom: {}, luck: 1 });
  assert.equal(other.next([], 3), null);
  assert.equal(other.isAlone(3), false);
  assert.equal(other.isTooEarly('case', 3), false);
  assert.equal(other.wages, 1);
});
