// The countries around ours: the map that a seed makes, what they think of us, who comes because of it, and saving it all.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { gameFile } from '../load-game.mjs';

const { openKingdom } = createRequire(import.meta.url)('../../tools/balance/court.js');
const plain = (value) => JSON.parse(JSON.stringify(value));
const SEEDS = [0, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 4294967295];

const world = openKingdom(1);
const { run } = world;
const IDS = plain(run('COUNTRY_IDS'));
const REALM = plain(run('REALM'));
const PERKS = plain(run('COUNTRY_PERKS'));
const realmOf = (seed) => run(`makeRealm(${seed})`);
const printOf = (realm) => createHash('sha1').update(JSON.stringify([[...realm.owner], realm.countries, realm.rivers, realm.things])).digest('hex');

// The countries of a kingdom that is played by hand: no guests, only what the test does.
const fresh = (seed = 7) => {
  const { run: inside, kingdom, packed } = openKingdom(seed);
  const part = kingdom.part('countries');
  Object.keys(part.relation).forEach((id) => { part.relation[id] = 0; part.history[id] = []; });
  return { inside, kingdom, packed, countries: part, visitors: kingdom.part('country-visitors'), neighbours: kingdom.part('neighbours') };
};

// ---- the map
test('the same seed is the same map, in another game too, and another seed is another map', () => {
  const other = openKingdom(99);
  const prints = SEEDS.slice(0, 5).map((seed) => {
    const print = printOf(realmOf(seed));
    assert.equal(printOf(other.run(`makeRealm(${seed})`)), print, `seed ${seed}`);
    return print;
  });
  assert.equal(new Set(prints).size, prints.length);
});

test('a map that has been made once stays as it is: kingdoms that are played keep their borders', () => {
  assert.equal(REALM.maker, 1, 'another way of making the map needs its own prints here, and the old way for the old kingdoms');
  assert.equal(printOf(realmOf(2026)), '9d830a9059a9a46621f6b46ee8d64674ae49f65b');
});

test('every country is one connected piece, and no square is lost', () => {
  SEEDS.forEach((seed) => {
    const realm = realmOf(seed);
    const { width, height, owner, places } = realm;
    assert.equal(owner.length, width * height);
    assert.deepEqual([...places].slice(1).sort(), [...IDS, 'ours'].sort(), 'the number 0 is the sea');
    assert.ok(owner.every((number) => number < places.length), `seed ${seed}: a square of nobody`);

    const seen = new Uint8Array(owner.length);
    const pieces = {};
    owner.forEach((number, start) => {
      if (seen[start]) return;
      let size = 0;
      const waiting = [start];
      seen[start] = 1;
      while (waiting.length > 0) {
        const place = waiting.pop();
        const x = place % width;
        size += 1;
        [x > 0 && place - 1, x < width - 1 && place + 1, place - width, place + width].forEach((next) => {
          if (next === false || next < 0 || next >= owner.length || seen[next] || owner[next] !== number) return;
          seen[next] = 1;
          waiting.push(next);
        });
      }
      (pieces[number] ??= []).push(size);
    });
    places.forEach((id, number) => assert.equal(pieces[number]?.length, 1, `seed ${seed}: ${id ?? 'the sea'} is in ${pieces[number]?.length} pieces`));
    places.slice(1).forEach((id, i) => {
      assert.equal(realm.countries[id].size, pieces[i + 1][0]);
      assert.ok(pieces[i + 1][0] >= REALM.least, `seed ${seed}: ${id} is too small`);
    });
  });
});

test('the capitals stand at home, whoever has a border with somebody is his neighbour too, and we have a coast and enough neighbours', () => {
  SEEDS.forEach((seed) => {
    const realm = realmOf(seed);
    Object.values(realm.countries).forEach(({ id, capital, borders }) => {
      assert.equal(run('countryAt')(realm, capital.x, capital.y), id);
      Object.keys(borders).forEach((other) => assert.ok(realm.countries[other].borders[id] > 0, `${id} and ${other}`));
    });
    assert.equal(realm.countries.ours.hasCoast, true);
    assert.ok(Object.keys(realm.countries.ours.borders).length >= REALM.ourNeighbours, `seed ${seed}`);
    assert.deepEqual(plain(realm.countries.isle.borders), {}, 'the Isle is an island');
    assert.ok(realm.things.every(({ x, y, at }) => run('countryAt')(realm, x, y) === at), 'nothing stands in the sea or over a border');
    assert.ok(realm.rivers.length > 0);
  });
});

test('every country has a perk that no other one has, and a strength of its own', () => {
  for (let seed = 0; seed < 300; seed += 1) {
    const traits = plain(run(`traitsOf(${seed})`));
    assert.deepEqual(Object.keys(traits).sort(), [...IDS].sort());
    assert.equal(new Set(Object.values(traits).map(({ perk }) => perk)).size, IDS.length, `seed ${seed}`);
    const strengths = Object.values(traits).map(({ strength }) => strength).sort((a, b) => a - b);
    strengths.forEach((strength, i) => assert.ok(Math.abs(strength - REALM.strengths[i]) <= 3, strengths.join()));
    assert.ok(Object.values(traits).every(({ perk }) => perk in PERKS));
  }
  const { hills } = realmOf(5).countries;
  assert.deepEqual({ strength: hills.strength, perk: hills.perk }, plain(run('traitsOf(5).hills')), 'the map and the short way agree');
});

test('every perk has an effect that a later system can read, and says when it works', () => {
  Object.entries(PERKS).forEach(([id, { title, about, isOn, effect }]) => {
    assert.ok(title && about, id);
    assert.ok(['now', 'battle'].includes(isOn), id);
    assert.ok(Object.keys(effect).length > 0, id);
  });
});

test('the battle finds the ground where two countries meet', () => {
  const realm = realmOf(4);
  Object.keys(realm.countries.ours.borders).forEach((id) => assert.ok(run('borderlandWith')(realm, id), id));
});

// ---- the relations
test('a relation never leaves -100 to 100, and change() says how much has really moved', () => {
  const { countries } = fresh();
  countries.relation.hills = 95;
  assert.equal(countries.change('hills', 20, 'a cake'), 5);
  assert.equal(countries.relation.hills, 100);
  assert.equal(countries.change('hills', 20, 'a cake'), 0);
  countries.relation.isle = -95;
  countries.change('isle', -40, 'a song');
  assert.equal(countries.relation.isle, -100);
  assert.equal(countries.change('atlantis', 10, 'nothing'), 0);
});

test('the states follow the number, and every number has one', () => {
  const { countries } = fresh();
  const edges = { 100: 'ally-ready', 50: 'ally-ready', 49: 'friendly', 25: 'friendly', 24: 'neutral', 0: 'neutral', '-11': 'neutral', '-12': 'cool', '-34': 'cool', '-35': 'tense', '-69': 'tense', '-70': 'war-danger', '-100': 'war-danger' };
  Object.entries(edges).forEach(([number, state]) => {
    countries.relation.snow = Number(number);
    assert.equal(countries.stateOf('snow').id, state, number);
  });
  for (let number = -100; number <= 100; number += 1) {
    countries.relation.snow = number;
    assert.ok(countries.stateOf('snow').word, String(number));
  }
});

test('a country remembers its last four reasons, the newest first', () => {
  const { countries } = fresh();
  ['one', 'two', 'three', 'four', 'five'].forEach((why, i) => countries.change('marsh', i + 1, why));
  assert.deepEqual(plain(countries.history.marsh).map(({ why }) => why), ['five', 'four', 'three', 'two']);
  assert.equal(countries.history.marsh[0].by, 5);
});

test('who has cool heads is not so angry', () => {
  const { countries } = fresh();
  countries.known = { seed: countries.seed, of: { ...countries.traits, hills: { strength: 50, perk: 'cool-heads' }, isle: { strength: 50, perk: 'long-bows' } } };
  countries.change('hills', -20, 'a road');
  countries.change('isle', -20, 'a road');
  assert.deepEqual([countries.relation.hills, countries.relation.isle], [-15, -20]);
});

test('every third day a relation goes one step back to 0, an ally stays a friend and a war does not cool down', () => {
  const { countries } = fresh();
  Object.assign(countries.relation, { hills: 10, isle: -10, snow: 0, marsh: 60, woods: 1, dunes: -85 });
  countries.pacts.marsh = { since: 1 };
  countries.wars.dunes = { since: 1, reason: 'a gate', stakes: { win: {}, lose: {} } };
  for (let day = 1; day <= 90; day += 1) countries.morning(day);
  assert.deepEqual(plain(countries.relation), { hills: 0, isle: 0, snow: 0, marsh: 40, woods: 0, dunes: -85 });
});

test('the hearts of the neighbours are read from the same number', () => {
  const { countries, neighbours } = fresh();
  Object.entries({ 100: 5, 40: 2, 9: 0, 0: 0, '-20': -1, '-100': -3 }).forEach(([number, hearts]) => {
    countries.relation.hills = Number(number);
    assert.equal(neighbours.heartsOf('hills'), hearts, number);
  });
  assert.equal(neighbours.friendship, undefined);
});

// ---- the visitors
const rowsOf = ({ visitors }) => [...visitors.rows.values()];

test('every request of the countries has a price list, a face and a voice, and both answers move a relation', () => {
  const kept = fresh();
  assert.ok(kept.visitors.rows.size >= 60);
  const isOfTheArmy = ({ deeds }) => Boolean(deeds); // they move soldiers, see war.test.mjs
  rowsOf(kept).filter((row) => !isOfTheArmy(row)).forEach((row) => {
    const request = kept.visitors.requestOf(row.name);
    assert.ok(request.name && request.voice, `${row.name} has nobody who says it`);
    assert.ok(world.rows.has(`special:country:${row.name}`), `${row.name} has no row in the court`);
    assert.ok(row.about.length > 0, row.name);
    ['yes', 'no'].forEach((answer) => {
      assert.ok(Object.keys(row[answer]).length > 0, `${row.name}: ${answer} moves nobody`);
      assert.ok(Object.values(row[answer]).every((by) => by !== 0 && Math.abs(by) <= 25), row.name);
    });
  });
});

test('most of the usual requests please one country and annoy another one', () => {
  const general = rowsOf(fresh()).filter(({ name }) => !/^(pact|ally|tension|peace|war|after|army)-/.test(name));
  const isTorn = ({ yes, no }) => {
    const all = [...Object.values(yes), ...Object.values(no)];
    return all.some((by) => by > 0) && all.some((by) => by < 0);
  };
  assert.ok(general.length >= 20);
  assert.ok(general.every(isTorn), 'an answer without two sides');
  assert.ok(general.filter(({ yes, no }) => new Set([...Object.keys(yes), ...Object.keys(no)]).size > 1).length >= general.length * 0.6);
  IDS.forEach((id) => assert.ok(general.filter(({ yes, no }) => id in yes || id in no).length >= 3, `${id} is hardly ever meant`));
});

const answer = ({ visitors, inside }, name, accepted) => {
  visitors.answered(visitors.requestOf(name), accepted);
  return inside;
};

test('an ally: the offer comes when they trust us, a yes makes the pact, and one country does not like it', () => {
  const kept = fresh();
  const { countries, visitors } = kept;
  assert.deepEqual(plain(visitors.pact()), []);
  countries.relation.hills = 50;
  assert.equal(visitors.pact()[0][0], 'pact-hills');
  answer(kept, 'pact-hills', true);
  assert.ok(countries.isAllied('hills'));
  assert.equal(countries.stateOf('hills').id, 'allied');
  assert.ok(countries.relation.hills >= 65);
  const { grudge } = run('COUNTRIES').hills;
  assert.ok(countries.relation[grudge] < 0, `${grudge} says nothing about it`);
  assert.deepEqual(plain(visitors.pact()), [], 'nobody offers it twice');
  assert.deepEqual(plain(visitors.ally(100)).map(([name]) => name), ['ally-hills-1', 'ally-hills-2']);

  countries.change('hills', -60, 'a burnt castle');
  assert.ok(!countries.isAllied('hills'), 'nobody keeps an ally whom he hurts so much');
  assert.match(countries.history.hills[0].why, /end of our alliance/);
});

test('a no to an alliance hurts, and it is offered again only later', () => {
  const kept = fresh();
  kept.countries.relation.isle = 55;
  answer(kept, 'pact-isle', false);
  assert.ok(!kept.countries.isAllied('isle'));
  assert.ok(kept.countries.relation.isle < 50);
});

test('the barns of an ally help at supper, those of a stranger do not', () => {
  const { countries, inside } = fresh();
  countries.known = { seed: countries.seed, of: { ...countries.traits, snow: { strength: 42, perk: 'full-barns' } } };
  IDS.filter((id) => id !== 'snow').forEach((id) => { countries.known.of[id] = { strength: 42, perk: 'long-bows' }; });
  const supper = () => inside("bonuses.amount('supper', 100, {})");
  const before = supper();
  countries.pacts.snow = { since: 1 };
  assert.ok(supper() < before);
});

test('a war grows out of three bad messages, stores what it is about, and ends with a peace', () => {
  const kept = fresh();
  const { countries, visitors } = kept;
  countries.relation.dunes = -34;
  assert.deepEqual(plain(visitors.tension(50)), [], 'cool is not enough');
  countries.relation.dunes = -40;
  assert.equal(visitors.tension(50)[0][0], 'tension-dunes-1');
  answer(kept, 'tension-dunes-1', false);
  countries.relation.dunes = -60;
  assert.equal(visitors.tension(50)[0][0], 'tension-dunes-2');
  answer(kept, 'tension-dunes-2', false);
  countries.relation.dunes = -69;
  assert.deepEqual(plain(visitors.tension(50)), [], 'the last question comes only when a war is near');
  countries.relation.dunes = -75;
  assert.deepEqual(plain(visitors.tension(20)), [], 'and nobody attacks a king who was never asked about soldiers');
  assert.equal(visitors.tension(50)[0][0], 'tension-dunes-3');
  answer(kept, 'tension-dunes-3', false);

  assert.equal(countries.enemy, 'dunes');
  assert.equal(countries.stateOf('dunes').id, 'war');
  const { stakes, reason } = countries.wars.dunes;
  assert.ok(reason);
  assert.deepEqual(Object.keys(stakes.win).sort(), ['gold', 'land', 'thanks']);
  assert.deepEqual(Object.keys(stakes.lose).sort(), ['building', 'gold', 'people']);
  assert.ok([...Object.values(stakes.win), ...Object.values(stakes.lose)].every((one) => one > 0));

  countries.relation.isle = -100;
  visitors.quarrel.isle = 2;
  assert.deepEqual(plain(visitors.tension(50)), [], 'one war at a time');
  assert.equal(countries.declareWar('isle', 'a jar'), false);
  assert.ok(visitors.general().every(([name]) => !('dunes' in visitors.rows.get(name).yes) && !('dunes' in visitors.rows.get(name).no)));

  assert.deepEqual(plain(visitors.peace(countries.wars.dunes.since + 10)), [], 'nobody asks for peace before a battle');
  answer(kept, 'peace-dunes', true);
  assert.equal(countries.enemy, null);
  assert.ok(countries.relation.dunes > -70, 'after the peace nobody stands at the door with the next war');
});

test('whoever gives in at the last question has no war, only less in his house', () => {
  const kept = fresh();
  kept.countries.relation.marsh = -80;
  kept.visitors.quarrel.marsh = 2;
  answer(kept, 'tension-marsh-3', true);
  assert.equal(kept.countries.enemy, null);
  assert.ok(kept.countries.relation.marsh > -80);
});

test('at war the four neighbours send no letters, and nobody visits the enemy', () => {
  const { countries, neighbours } = fresh();
  countries.declareWar('hills', 'a road');
  assert.equal(neighbours.hasCourt('hills'), false);
  for (let day = 6; day < 40; day += 1) assert.notEqual(neighbours.nextSpecial([], day)?.neighbourId, 'hills');
});

test('in a played kingdom the countries come, and the relations move but stay whole numbers within their limits', () => {
  let asked = 0;
  [3, 4].forEach((seed) => {
    const kept = openKingdom(seed);
    const { kingdom } = kept;
    let answers = seed;
    while (kept.day <= 50) {
      if (kept.isDayOver) { kept.sleep({ evening: { gold: 15, bread: 15, wood: 15 } }); continue; }
      const { request, canPay } = kept.ask();
      if (request.countryRow) {
        asked += 1;
        assert.ok(kept.queue.slice(1).every(({ name }) => name !== request.name), `${request.name} stands there twice`);
      }
      answers = (answers * 7 + 3) % 11;
      kept.answer(Boolean(request.isForced || (canPay && answers > 4)));
    }
    const { relation } = kingdom.part('countries');
    assert.ok(Object.values(relation).every((one) => Number.isInteger(one) && Math.abs(one) <= 100));
  });
  assert.ok(asked >= 4, `only ${asked} requests in 100 days`);
});

// ---- saving
test('the seed, the relations, the reasons, the pact and the war come back', () => {
  const kept = fresh(11);
  const { countries, visitors } = kept;
  answer(kept, 'road-hills', true);
  countries.relation.isle = 60;
  answer(kept, 'pact-isle', true);
  countries.declareWar('marsh', 'the border stone');
  visitors.quarrel.woods = 2;
  const saved = kept.packed();
  const again = openKingdom(500, saved).kingdom;
  assert.deepEqual(plain(again.part('countries').pack()), plain(countries.pack()));
  assert.deepEqual(plain(again.part('country-visitors').pack()), plain(visitors.pack()));
  assert.equal(printOf(again.part('countries').realm), printOf(countries.realm));
  assert.equal(again.part('countries').stateOf('isle').id, 'allied');
});

test('a kingdom from before the map gets one, and its hearts become points', () => {
  const saved = JSON.parse(fresh(12).packed());
  delete saved.parts.countries;
  delete saved.parts['country-visitors'];
  const { neighbours } = saved.parts;
  Object.assign(neighbours, { isKnown: true, friendship: { hills: 3, isle: -2, snow: 0, marsh: 5 }, history: { hills: ['You said yes to letter 2 from The Hills.'], isle: [], snow: [], marsh: [] } });
  const { kingdom } = openKingdom(13, JSON.stringify(saved));
  const countries = kingdom.part('countries');
  assert.deepEqual(plain(countries.relation), { hills: 60, isle: -40, snow: 0, marsh: 100, woods: 0, dunes: 0 });
  assert.equal(countries.history.hills[0].why, 'You said yes to letter 2 from The Hills.');
  assert.equal(kingdom.part('neighbours').isKnown, true, 'the letters go on');
  assert.equal(Object.keys(countries.realm.countries).length, 7);

  const next = JSON.parse(JSON.stringify(kingdom.pack()));
  assert.equal(next.neighbours.friendship, undefined, 'the old number is not kept beside the new one');
  assert.equal(next.countries.relation.hills, 60);
});

test('kingdoms from long ago, without any of this, still open', () => {
  JSON.parse(readFileSync(gameFile('tests/old-saves.json'), 'utf8')).forEach((saved, i) => {
    const { isKingdom } = run('({ isKingdom })');
    assert.ok(isKingdom(saved), `save ${i}`);
    const { kingdom } = openKingdom(20 + i);
    kingdom.unpack(plain(saved.parts ?? {}));
    assert.ok(Object.values(kingdom.part('countries').relation).every((one) => one === 0));
    assert.equal(kingdom.part('countries').enemy, null);
  });
});

test('broken or foreign data does not break the kingdom', () => {
  const broken = [
    (one) => { one.relation.hills = 1000; },
    (one) => { one.seed = 'abc'; },
    (one) => { delete one.relation.dunes; },
    (one) => { one.wars = { hills: 5 }; },
    (one) => { one.pacts = { atlantis: { since: 3 } }; },
  ];
  broken.forEach((spoil, i) => {
    const saved = JSON.parse(fresh(14).packed());
    spoil(saved.parts.countries);
    const countries = openKingdom(15, JSON.stringify(saved)).kingdom.part('countries');
    assert.ok(IDS.every((id) => countries.stateOf(id).word), `case ${i}`);
    assert.deepEqual(Object.keys(countries.pacts), []);
    assert.equal(countries.enemy, null);
  });
});
