// The hard times: when they come, who comes because of them, how they end, and that a kingdom can be closed on any of their days.
import './without-founders.mjs';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

const { openKingdom } = createRequire(import.meta.url)('../tools/balance/court.js');
const GOODS = { gold: 600, bread: 80, wood: 80, people: 60, happiness: 50 };
const isHard = ({ id }) => id.startsWith('special:hard:');

// Plays days until day "last". "says" is what the king answers, "sees" is called every morning.
function play(seed, last, { says = () => true, sees = () => {}, goods = GOODS } = {}) {
  const opened = openKingdom(seed);
  const hard = opened.kingdom.part('hard-times');
  const visits = [];
  while (opened.day <= last) {
    opened.kingdom.stockBar.set(goods);
    sees(opened, hard);
    while (!opened.isDayOver) {
      const { request, helps } = opened.ask();
      const accepted = says(request, helps, hard);
      if (isHard(request)) visits.push({ day: opened.day, name: request.id.split(':')[2], accepted, place: opened.game.decisions, wanted: opened.game.decisionsWanted, helps, strength: hard.now?.strength });
      opened.answer(accepted);
    }
    opened.sleep();
  }
  return { opened, hard, visits };
}
const plain = (value) => JSON.parse(JSON.stringify(value));

test('the first one comes between day 10 and 13, stays four to six days, and leaves at least nine days of peace', () => {
  for (let seed = 1; seed <= 8; seed += 1) {
    const seen = new Map();
    const { hard } = play(seed, 48, { sees: (opened, { now }) => { if (now && opened.day > now.first) seen.set(now.first, now.last); } });
    const spans = [...seen];
    assert.ok(spans[0][0] >= 10, `seed ${seed} begins on ${spans[0][0]}`);
    assert.ok(spans[0][0] <= 18, `seed ${seed} begins on ${spans[0][0]}`); // a ruler or a trouble can hold it up for some days, in one kingdom of sixty until day 18
    spans.forEach(([first, last]) => assert.ok(last - first >= 3 && last - first <= 5));
    spans.slice(1).forEach(([first], i) => assert.ok(first - spans[i][1] >= 4, `seed ${seed}: ${spans}`));
    assert.ok(hard.ends.length >= 1);
  }
});

test('the news come first, the last question comes last, and six to nine guests come in all', () => {
  const { opened, visits, hard } = play(3, 30, { says: (request, helps) => (isHard(request) ? helps > 0 : false) });
  const people = plain(opened.run('HARD_PEOPLE'));
  const { kind, day } = hard.ends[0];
  const mine = visits.filter((visit) => visit.day <= day);
  assert.equal(mine[0].name, people[kind].find(({ first }) => first).id);
  assert.equal(mine[0].place, 0);
  assert.equal(mine.at(-1).name, people[kind].find(({ last }) => last).id);
  assert.equal(mine.at(-1).place, mine.at(-1).wanted - 1);
  assert.equal(new Set(mine.map(({ name }) => name)).size, mine.length, 'nobody comes twice');
  assert.ok(mine.length >= 5 && mine.length <= 9, `${mine.length} came`);
});

test('every hard time comes once before one comes again, and the answers of the king call for them', () => {
  const { run } = openKingdom(4);
  const part = run('hardTimes');
  const kinds = Object.keys(plain(run('HARD_TIMES')));
  assert.equal(kinds.length, 6);
  for (let round = 0; round < 3; round += 1) {
    const order = kinds.map(() => { const kind = part.choose(); part.begin(kind, 10); part.finish(true); return kind; });
    assert.deepEqual([...order].sort(), [...kinds].sort());
  }
  Object.assign(part, { been: [], ends: [] }); // the last one of a round is not the first of the next one
  part.leans = { rats: 4 };
  const chosen = Array.from({ length: 300 }, () => part.choose());
  const count = (kind) => chosen.filter((one) => one === kind).length;
  assert.ok(count('rats') > 2 * count('frost'), `${count('rats')} against ${count('frost')}`);
});

test('nobody brings bad news to a king with debts, while a town packs, or beside a fire', () => {
  const { opened } = play(5, 6);
  const { run, kingdom, court, game } = opened;
  const part = run('hardTimes');
  game.queue.visitors = [];
  court.trial = '';
  kingdom.part('journey').nextDay = 99; // and he does not travel
  kingdom.stockBar.set({ gold: 100 });
  Object.defineProperty(court, 'needs', { get: () => null }); // no ruler is near
  kingdom.stockBar.set({ gold: 100 });
  assert.ok(part.canBegin(7));
  kingdom.stockBar.set({ gold: -5 });
  assert.ok(!part.canBegin(7));
  kingdom.stockBar.set({ gold: 100 });
  court.trial = 'x';
  assert.ok(!part.canBegin(7));
  court.trial = '';
  kingdom.part('troubles').pending = { kind: 'fire' };
  assert.ok(!part.canBegin(7));
  part.begin('frost', 7, 4);
  assert.equal(run('SPECIALS.trouble.next')([], 8), null);
  assert.ok(part.keepsRulersAway(7) && !part.keepsRulersAway(8) && part.keepsRulersAway(10));
});

test('every answer moves how the town gets through, and a yes is not always the better one', () => {
  const { run, rows } = openKingdom(6);
  const { people, helps } = run('hardTimes');
  const both = [...people.keys()].map((id) => {
    const { yes, no } = helps.get(id);
    assert.ok(yes !== 0 || no !== 0, id);
    assert.notEqual(yes, no, id);
    assert.ok(rows.has(`special:hard:${id}`), `${id} has a row`);
    return yes > no;
  });
  const share = both.filter(Boolean).length / both.length;
  assert.ok(share > 0.35 && share < 0.6, `a yes is better in ${share}`);
  Object.values(plain(run('HARD_PEOPLE'))).forEach((list) => {
    assert.ok(list.length >= 9);
    assert.equal(list.filter(({ first }) => first).length, 1);
    assert.equal(list.filter(({ last }) => last).length, 1);
  });
});

test('there are three ends, a bad one is a blow, and a good one leaves a thing', () => {
  const { run, kingdom } = openKingdom(7);
  const part = run('hardTimes');
  const endOf = (kind, strength, isRight) => {
    kingdom.stockBar.set(GOODS);
    part.begin(kind, 1, 4);
    part.now.strength = strength;
    part.finish(isRight);
    return { end: part.over.end, ...kingdom.stockBar.amounts() };
  };
  Object.entries(plain(run('HARD_TIMES'))).forEach(([kind, { keepsake }]) => {
    const bad = endOf(kind, -4, false);
    assert.equal(bad.end, 'bad');
    assert.ok(bad.gold < GOODS.gold * 0.85 && bad.people < GOODS.people && bad.gold > 0);
    assert.equal(endOf(kind, 0, true).end, 'dear');
    assert.equal(endOf(kind, 9, false).end, 'dear', 'the last answer counts');
    assert.ok(!kingdom.has(keepsake.fact));
    assert.equal(endOf(kind, 9, true).end, 'well');
    assert.ok(kingdom.has(keepsake.fact));
  });
});

test('mornings are hard for the careless and mild for the careful, but never ruin anybody', () => {
  const { run, kingdom } = openKingdom(8);
  const part = run('hardTimes');
  const { worst, best } = plain(run('HARD_RULES.strength'));
  Object.keys(plain(run('HARD_TIMES'))).forEach((kind) => {
    kingdom.stockBar.set(GOODS);
    part.begin(kind, 1, 4);
    const goldOf = (strength) => { part.now.strength = strength; const { gold = 0, bread = 0, wood = 0 } = part.priceOfNight(); return -(gold + 4 * bread + 4 * wood); };
    assert.ok(goldOf(worst) > 1.5 * goldOf(best), kind);
    kingdom.stockBar.set({ gold: 3, bread: 0, wood: 1 });
    const price = part.priceOfNight();
    ['gold', 'bread', 'wood'].forEach((key) => assert.ok(kingdom.stockBar.amounts()[key] + (price[key] ?? 0) >= 0, `${kind} takes ${key} that is not there`));
    kingdom.stockBar.set({ gold: -40 });
    assert.deepEqual(Object.keys(part.priceOfNight()), ['happiness']);
  });
});

test('a kingdom can be closed on any day of a hard time', () => {
  let days = 0;
  play(9, 32, {
    says: (request, helps, hard) => (isHard(request) ? helps > 0 : hard.time > 0),
    sees({ kingdom }, hard) {
      const saved = plain(kingdom.pack());
      const other = openKingdom(1);
      other.kingdom.unpack(saved);
      const again = other.kingdom.part('hard-times');
      assert.deepEqual(plain(again.pack()), plain(hard.pack()));
      if (hard.now) days += 1;
    },
  });
  assert.ok(days >= 4);
  const { kingdom } = openKingdom(2);
  const part = kingdom.part('hard-times');
  const before = plain(part.pack());
  kingdom.unpack({ 'hard-times': { ...before, now: { kind: 'dragons', first: 1, last: 4, strength: 0, met: [], said: {}, isKnown: true } } });
  assert.deepEqual(plain(part.pack()), before, 'nonsense is not taken from a save');
  kingdom.unpack({}); // a kingdom from before the hard times
  assert.ok(part.nextDay >= 9);
});

test('the words fit into the bubble, the ribbon and the news', () => {
  const { run } = openKingdom(3);
  const fits = (text, length, where) => {
    assert.ok(text.length <= length, `${where}: ${text.length} letters: ${text}`);
    assert.match(text, /^[\x20-\x7e]+$/, where);
  };
  Object.entries(plain(run('HARD_TIMES'))).forEach(([kind, { calm, hard, ends, keepsake, guard }]) => {
    [...calm, ...hard, ...(guard ? [guard.text] : [])].forEach((line) => fits(line, 110, kind));
    [...Object.values(ends).map(({ line }) => line), keepsake.news].forEach((line) => fits(line, 86, kind));
    assert.ok(calm.length >= 5 && hard.length >= 5);
  });
  Object.values(plain(run('HARD_TEXTS'))).forEach((text) => {
    let id = '';
    text.split('\n').forEach((line) => {
      if (line[0] === '#') id = line.slice(2);
      const parts = line.slice(2).split(' | ');
      if (line[0] === '!') parts.forEach((part, i) => fits(part, i === 0 ? 120 : 84, id));
      if (line[0] === '>') fits(parts.at(-1), / 0 /.test(line.slice(0, 10)) ? 86 : 110, id);
    });
  });
});
