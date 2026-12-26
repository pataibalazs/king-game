// Long missions: what they bring and cost every evening, and how the king gets rid of them.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { loadRules } from './realm/kingdom.mjs';
import { openPage } from './open-page.mjs';

const run = loadRules();
const plain = (value) => JSON.parse(JSON.stringify(value));
const { guests } = run('new GuestBook()');
const MISSIONS = plain(run('MISSIONS'));
const START = { gold: 1000, bread: 50, wood: 50, people: 100, happiness: 50 };
const requestOf = (id, visit = 0) => ({ ...guests.get(id).visits[visit], id });

// Every evening until nothing comes any more.
function playEvenings(audience) {
  const evenings = [];
  let amounts = START;
  for (let day = 1; audience.effects.running.length > 0; day += 1) {
    const after = plain(audience.effects.endDay(day, amounts, []));
    evenings.push({ gold: after.gold - amounts.gold, happiness: after.happiness - amounts.happiness, people: after.people - amounts.people });
    amounts = { ...after, happiness: START.happiness }; // far from both ends
  }
  return evenings;
}

test('every visit of a mission brings and costs the same on each of its evenings', () => {
  const withEnd = Object.entries(MISSIONS).filter(([, { isOpen, isInvention, isJourney, nights }]) => !isOpen && !isInvention && !isJourney && !nights);
  assert.ok(withEnd.length >= 3);
  withEnd.forEach(([id, { evenings, everyEvening }]) => {
    assert.equal(guests.get(id).visits.length, everyEvening.length);
    everyEvening.forEach(({ gold, happiness = 0 }, visit) => {
      const audience = run('new Audience()');
      audience.begin(requestOf(id, visit), 1);
      const played = playEvenings(audience);
      assert.deepEqual(played, Array.from({ length: evenings }, () => ({ gold, happiness, people: 0 })));
    });
  });
});

test('a mission with good and bad evenings: every evening is one of the two, and the save knows how the next ones will go', async () => {
  const page = await openPage();
  const { effects } = page.audience;
  const { good, bad, lines } = plain(page.run('NIGHTS')['boulder-bar']);
  page.audience.begin(requestOf('adam-wondra'), 1);
  const { nights, left } = plain(effects.running[0]);
  const goodCount = [...nights].filter((letter) => letter === 'g').length;
  assert.equal(nights.length, MISSIONS['adam-wondra'].evenings);
  assert.equal(left.gold ?? 0, good.gold * goodCount);
  const opened = await openPage({ saved: page.save() });
  const { audience } = opened;
  assert.deepEqual(plain(audience.effects.running), plain(effects.running));
  let amounts = { ...START };
  [...nights].forEach((letter, i) => {
    const after = plain(audience.endDay(i + 1, amounts));
    const wanted = letter === 'g' ? good : bad;
    const { line } = audience.effects.arrived.find(({ id }) => id === 'adam-wondra');
    assert.deepEqual([after.gold - amounts.gold, after.happiness - amounts.happiness], [wanted.gold, wanted.happiness ?? 0]);
    if (letter === 'b') assert.ok(lines.includes(line), String(line));
    amounts = { ...after, happiness: START.happiness };
  });
  assert.deepEqual(plain(audience.effects.running), []);
});

test('nobody offers a second one while the first one runs', () => {
  const audience = run('new Audience()');
  const { planner } = audience.guestBook;
  assert.equal(planner.mayCome('telon-pusk'), true);
  audience.begin(requestOf('telon-pusk'), 1);
  assert.equal(planner.mayCome('telon-pusk'), false);
  playEvenings(audience);
  assert.equal(planner.mayCome('telon-pusk'), true);
});

test('who is stopped wants to sign again: a yes lets it go on, a no ends it', () => {
  const audience = run('new Audience()');
  audience.begin(requestOf('telon-pusk'), 1);
  audience.effects.askToStop('telon-pusk');
  assert.equal(audience.effects.missions[0].isStopping, true);
  const visitor = run('realmRequest')({ id: 'stop-telon-pusk' });
  const asked = run('readyRequest')(visitor, 1, START);
  assert.deepEqual(plain([asked.change, asked.changeIfRefused]), [{ happiness: -1 }, { happiness: 2 }]);
  audience.record(asked, 1, true, 1);
  assert.equal(audience.effects.missions[0].isStopping, undefined);
  audience.effects.askToStop('telon-pusk');
  audience.record(asked, 1, false, 2);
  assert.deepEqual(plain(audience.effects.missions), []);
});

test('a deal that the king has ended rests until its owner has been there: no gold, no cost, no evening less', () => {
  const audience = run('new Audience()');
  audience.begin(requestOf('telon-pusk'), 1);
  audience.begin(requestOf('barnaby-bugg'), 1);
  audience.effects.askToStop('telon-pusk');
  const before = plain(audience.effects.missionOf('telon-pusk'));
  const after = plain(audience.endDay(1, START));
  assert.deepEqual([after.gold - START.gold, after.happiness - START.happiness], [-10, 2]); // only the beetles
  assert.deepEqual(plain(audience.effects.missionOf('telon-pusk')), before);
  audience.effects.goOnWith('telon-pusk');
  assert.equal(audience.endDay(2, START).gold - START.gold, 30);
});

test('the king can switch off the picture of a deal: it stays off, also in a save, until the deal is signed again', () => {
  const audience = run('new Audience()');
  audience.begin(requestOf('telon-pusk'), 1);
  const { effects } = audience;
  const tonight = () => plain(effects.arrived.find(({ id }) => id === 'telon-pusk'));
  audience.endDay(1, START);
  assert.deepEqual([tonight().isDeal, tonight().isQuiet], [true, undefined]);
  effects.hidePicture('telon-pusk');
  assert.equal(tonight().isQuiet, true); // also when the evening is opened again
  audience.endDay(2, START);
  assert.equal(tonight().isQuiet, true);
  effects.goOnWith('telon-pusk'); // nobody has ended it, so nothing was signed
  assert.equal(effects.missionOf('telon-pusk').isQuiet, true);
  effects.askToStop('telon-pusk');
  effects.goOnWith('telon-pusk');
  audience.endDay(3, START);
  assert.equal(tonight().isQuiet, undefined);
});

test('an older kingdom loses the deals that are none any more, and whoever came about one of them comes as a guest', async () => {
  const page = await openPage();
  page.audience.begin(requestOf('telon-pusk'), 1);
  const saved = page.save();
  const evening = { evenings: 9, isMission: true, left: {} };
  const old = [{ ...evening, id: 'doctor-pricey', cost: { gold: -25 } }, { ...evening, id: 'glitchy-glenn', isOpen: true, cost: { happiness: -3 } }, { ...evening, id: 'professor-oops', title: 'Bread organ', left: { bread: 45 } }];
  saved.effects.running.push(...old);
  saved.effects.arrived.push({ id: 'doctor-pricey', isDeal: true, change: { gold: -25 }, evenings: 9 });
  Object.assign(saved.queue, { 1: { id: 'revenge-doctor-pricey', isForced: true }, 2: { id: 'plea-glitchy-glenn', isForced: false } });
  const opened = await openPage({ saved });
  assert.deepEqual(plain(opened.audience.effects.running).map(({ id }) => id), ['telon-pusk']);
  assert.deepEqual(plain(opened.audience.effects.arrived), []);
  assert.equal(opened.queue.length, page.queue.length);
  assert.deepEqual([opened.queue[1].id, opened.queue[2].id], ['doctor-pricey', 'glitchy-glenn']);
});

test('the revenge cannot be refused, and takes no more than the king can still borrow', () => {
  const priceOf = (id, gold) => {
    const visitor = run('realmRequest')({ id: `revenge-${id}`, isForced: true });
    const { change, isForced, words } = run('readyRequest')(visitor, 1, { ...START, gold });
    assert.equal(isForced, true);
    assert.equal(run('missingGoodFor')(change, { ...START, gold }), undefined);
    const price = Math.abs(change.gold ?? 0);
    assert.equal(words.includes(`${price} gold`), price > 0, words);
    assert.ok(change.happiness < 0);
    return price;
  };
  assert.deepEqual([1000, 0, -150, -190, -200].map((gold) => priceOf('telon-pusk', gold)), [200, 200, 50, 0, 0]);
  assert.deepEqual([1000, -150, -200].map((gold) => priceOf('shady-sid', gold)), [100, 50, 0]);
});

test('an illness takes 20 to 25 percent of the people in the same evening, and the last five live', () => {
  for (let i = 0; i < 50; i += 1) {
    const audience = run('new Audience()');
    audience.begin(requestOf('coughing-carl'), 1);
    const [{ people }] = playEvenings(audience);
    assert.ok(people <= -20 && people >= -25, `${people}`);
    assert.match(audience.effects.arrived[0].line, /died|dead/);
  }
  const audience = run('new Audience()');
  audience.begin(requestOf('coughing-carl'), 1);
  assert.equal(audience.effects.endDay(1, { ...START, people: 5 }, []).people, 5);
});

test('a visitor about a mission takes the next place that is not taken by the realm', () => {
  const request = (id) => ({ id });
  const queue = ['bumbles', 'tax-collector', 'chestnut', 'granny-purl'].map(request);
  const next = run('withVisitorNext')(queue, 'stop-shady-sid', 1);
  assert.deepEqual(next.requests.map(({ id }) => id), ['bumbles', 'tax-collector', 'stop-shady-sid', 'granny-purl']);
  assert.deepEqual([next.place, next.leaving.id], [2, 'chestnut']);
});

test('a save keeps the mission, and that its owner is on the way', async () => {
  const page = await openPage();
  page.audience.begin(requestOf('telon-pusk'), 1);
  page.audience.effects.askToStop('telon-pusk');
  page.queue[1] = page.run('realmRequest')({ id: 'stop-telon-pusk' });
  const opened = await openPage({ saved: page.save() });
  assert.deepEqual(plain(opened.audience.effects.missions), plain(page.audience.effects.missions));
  assert.equal(opened.queue[1].id, 'stop-telon-pusk');
  assert.equal(opened.queue[1].name, 'Telon Pusk');
});

test('all their words fit into the bubble', () => {
  const words = Object.values(run('MISSION_WORDS')).flatMap(({ stop, revenge }) => [stop, revenge]).filter(Boolean);
  words.forEach(({ words: asked, poor = '', thanks, sorry = '' }) => {
    [asked, poor].forEach((line) => assert.ok(line.length <= 106, line));
    [thanks, sorry].forEach((line) => assert.ok(line.length <= 66, line));
  });
});
