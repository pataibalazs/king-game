// The army in peace, and a war from the declaration to the peace: who comes when, what a battle takes and brings, and that a page
// that is opened again gives nobody a second try. The rules of the fight have their own tests in tests/battle/.
import '../without-founders.mjs';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test } from 'node:test';

const { openKingdom } = createRequire(import.meta.url)('../../tools/balance/court.js');
const plain = (value) => JSON.parse(JSON.stringify(value));

// A village with a small town, a kingdom that is played by hand.
function fresh({ seed = 7, saved, levels = { wall: 1, barracks: 1, woodcutter: 1, houses: 1 } } = {}) {
  const kept = openKingdom(seed, saved);
  const { kingdom, court, run } = kept;
  const part = (name) => kingdom.part(name);
  const told = [];
  const announced = [];
  kingdom.game.outcome.ribbon.tell = (line) => told.push(line);
  kingdom.places.announce = (line) => announced.push(line);
  const world = { ...kept, kept, run, told, announced, countries: part('countries'), visitors: part('country-visitors'), army: part('army'), war: part('war'), town: part('town') };
  if (!saved) {
    court.rank = 1;
    world.town.levels = { ...levels };
    kingdom.stockBar.apply({ people: 60, gold: 200, bread: 60, wood: 60, happiness: 60 });
    part('neighbours').isKnown = true;
  }
  world.answer = (name, accepted) => world.visitors.answered(world.visitors.requestOf(name), accepted);
  world.wake = (day) => {
    kingdom.game.day = day;
    const { audience } = kingdom;
    audience.guestBook.guestCounts.set(day, 7); // a kingdom without its number of guests cannot be opened again
    audience.day = audience.guestBook.plannedDay = day;
    kingdom.tell('morning', day);
    return plain(world.visitors.pressing(day).map(([name]) => name));
  };
  world.sleep = () => kingdom.tell('night', kingdom.day);
  // Says how the next battle ends.
  world.endWith = (isWon, change = {}) => run(`fight = (battle) => ({ isWon: ${isWon}, rounds: 5, events: [], ours: battle.ours.map((squad) => ({ ...squad, men: Math.floor(squad.men / 2), fell: Math.ceil(squad.men / 2), hasFled: false, ...${JSON.stringify(change)} })), theirs: [] })`);
  return world;
}

const amounts = ({ kept }) => plain(kept.amounts());
const WAR_ROWS = plain([...fresh().visitors.rows.values()].filter(({ name }) => /^(war|after|army)-/.test(name)));

test('everybody who comes because of the army has a face, a voice, bubbles and a price list, and both answers do something', () => {
  const { visitors, run } = fresh();
  assert.ok(WAR_ROWS.length >= 35);
  WAR_ROWS.forEach(({ name, deeds, about }) => {
    const request = visitors.requestOf(name);
    const id = `special:country:${name}`;
    assert.ok(request.name && request.voice && request.look, `${name} has nobody who says it`);
    assert.ok(about && deeds, name);
    assert.ok(run(`talk.rows.has('${id}')`), `${name} says nothing before the question`);
    const row = plain(run(`(({ yes, no, atOnce, later }) => ({ yes, no, atOnce, later }))(courtScales.rows.get('${id}'))`));
    if (name.startsWith('war-battle')) return; // what it does is the battle
    ['yes', 'no'].forEach((answer) => {
      assert.ok(row.atOnce[answer]?.news || row.later[answer].length > 0, `${name}: nobody tells what came of a ${answer}`);
      assert.ok(Object.keys(row[answer]).length > 0, `${name}: a ${answer} moves nothing`);
    });
  });
});

test('the names in braces are those of the enemy', () => {
  const { countries, war, run } = fresh();
  countries.declareWar('isle', 'a jar');
  assert.equal(war.named('{Enemy} come. I know {enemy} and {ruler}.'), 'The Isle come. I know the Isle and Queen Soraya.');
  const texts = plain(run('[...talk.rows].flatMap(([id, choices]) => choices.flat().map(({ words }) => words)).filter((words) => /\\{(E|e)nemy|\\{ruler/.test(words))'));
  assert.ok(texts.length > 0);
  texts.forEach((text) => assert.ok(!/\{(Enemy|enemy|ruler)\}/.test(run(`courtScales.sized(${JSON.stringify(text)}, { change: {} })`))));
});

// ---- the army
test('there is room for as many squads as the barracks allow, and only those come whose house stands', () => {
  const world = fresh({ levels: { barracks: 1 } });
  const { army, town } = world;
  assert.deepEqual(plain(army.recruits(10)), ['army-spear']);
  town.levels = { barracks: 1, woodcutter: 1, stable: 1, smithy: 3 };
  assert.deepEqual(plain(army.recruits(10)).sort(), ['army-archer', 'army-rider', 'army-spear']);
  world.answer('army-spear', true);
  assert.deepEqual(plain(army.squads), [{ unit: 'spear', men: 10 }]);
  assert.ok(plain(army.recruits(10)).includes('army-spear-more'), 'the second ones do not introduce themselves again');
  world.answer('army-archer', true);
  assert.deepEqual(plain(army.recruits(10)), [], 'two squads are enough for tents');
  town.levels = { ...town.levels, barracks: 2 };
  assert.ok(plain(army.recruits(10)).includes('army-sword'));
  town.levels = {};
  assert.deepEqual(plain(army.recruits(10)), []);
});

test('after a no the recruits come again only a week later', () => {
  const world = fresh({ levels: { barracks: 1 } });
  world.kept.game.day = 10;
  world.answer('army-spear', false);
  assert.deepEqual(plain(world.army.recruits(12)), []);
  assert.deepEqual(plain(world.army.recruits(17)), ['army-spear']);
});

test('soldiers cost gold and bread once in a season, and whoever is not paid is in a bad mood', () => {
  const world = fresh();
  const { army, kingdom, announced } = world;
  army.recruit('spear');
  army.recruit('archer');
  const before = amounts(world);
  world.wake(4);
  const after = amounts(world);
  assert.ok(after.gold < before.gold && after.bread < before.bread);
  assert.match(announced.at(-1), /Your soldiers: −\d+.gold, −\d+.loaves\./);
  world.wake(5);
  assert.equal(amounts(world).gold, after.gold, 'only once');
  kingdom.stockBar.apply({ gold: -after.gold });
  const { mood } = army;
  world.wake(10);
  assert.equal(army.mood, mood - 10);
  assert.equal(amounts(world).gold, 0);
});

test('hurt men get up again, one on every second day', () => {
  const { army } = fresh();
  army.recruit('archer');
  army.squads[0].men = 4;
  army.guard = 9;
  for (let day = 20; day < 24; day += 1) army.morning(day);
  assert.equal(army.squads[0].men, 6);
  assert.equal(army.guard, 10);
});

test('what the soldiers want moves their mood, and nobody wants anything during a war', () => {
  const world = fresh();
  world.army.recruit('spear');
  const { mood } = world.army;
  assert.ok(plain(world.army.wishes(20)).some((name) => name === 'army-soup'));
  world.kept.game.day = 20;
  world.answer('army-soup', true);
  assert.equal(world.army.mood, mood + 10);
  assert.ok(!plain(world.army.wishes(30)).includes('army-soup'), 'not the same one again');
  world.answer('army-shoes', false);
  assert.equal(world.army.mood, mood + 4);
  world.countries.declareWar('hills', 'a road');
  assert.deepEqual(plain(world.army.wishes(40)), []);
});

// ---- the course of a war
test('three days lead to the battle: the call, a friend, the wall', () => {
  const world = fresh();
  const { countries, war } = world;
  world.kept.game.day = 20;
  countries.declareWar('hills', 'a road');
  assert.match(war.word, /in 3 days/);
  assert.deepEqual(world.wake(20), []);
  assert.deepEqual(world.wake(21), ['war-call']);
  assert.match(war.word, /in 2 days/);
  world.answer('war-call', true);
  assert.deepEqual(world.wake(21), [], 'one step a day');
  const help = world.wake(22);
  assert.ok(help.length > 0 && help.every((name) => /^war-(help|dig)/.test(name)), help.join());
  world.answer('war-help-hazel', true);
  assert.deepEqual(world.wake(23), ['war-battle']);
  assert.equal(war.word, 'They are here.');
  const battle = plain(war.battle());
  assert.deepEqual(battle.ours.map(({ unit, from }) => `${unit} ${from}`), ['spear army', 'archer called', 'militia people']);
  assert.ok(battle.theirs.length >= 2 && battle.theirs.every(({ unit }) => unit !== 'sword'), 'no swords for a village');
  assert.ok(battle.says.odds && battle.says.win.length >= 2 && battle.says.lose.length === 3);
});

test('without the people of the town and without a friend the guard stands there alone', () => {
  const world = fresh();
  world.kept.game.day = 20;
  world.countries.declareWar('snow', 'a statue');
  world.wake(21);
  world.answer('war-call', false);
  world.wake(22);
  world.answer('war-dig', false);
  assert.deepEqual(plain(world.war.battle().ours).map(({ unit }) => unit), ['spear']);
});

test('only somebody who has got something from us offers his help', () => {
  const world = fresh({ levels: {} });
  world.kept.game.day = 20;
  world.countries.declareWar('snow', 'a statue');
  world.wake(21);
  world.answer('war-call', true);
  assert.deepEqual(world.wake(22), ['war-help-mira']);
  world.run("kingdom.part('regulars').people.smoulder = { last: 1, seen: ['first-open', 'more-open'], yeses: 2, noes: 0, said: true }");
  world.town.levels = { smithy: 1 };
  assert.deepEqual(world.wake(22).sort(), ['war-help-bruna', 'war-help-mira', 'war-help-smoulder']);
  world.war.rests = { smoulder: 30 };
  assert.ok(!world.wake(22).includes('war-help-smoulder'), 'whoever was beaten rests');
});

const toTheBattle = (world, id = 'hills') => {
  world.kept.game.day = 20;
  world.countries.declareWar(id, 'a road');
  world.wake(21);
  world.answer('war-call', true);
  world.wake(22);
  world.answer('war-dig', true);
  world.wake(23);
};

test('a battle that is won brings gold and a field, and some do not come home', () => {
  const world = fresh();
  toTheBattle(world);
  world.endWith(true);
  const before = amounts(world);
  world.answer('war-battle', false);
  assert.ok(world.war.owed, 'it is decided at once');
  assert.equal(amounts(world).gold, before.gold, 'but it is seen later');
  world.sleep();
  const after = amounts(world);
  assert.ok(after.gold > before.gold);
  assert.ok(after.people < before.people);
  assert.equal(world.war.fallen, before.people - after.people);
  assert.ok(world.war.land.hills >= 1);
  assert.equal(world.army.guard, 5);
  assert.match(world.told[0].text, /You have won against the Hills\. \d+ of our people are dead\./);
  assert.ok(world.countries.relation.woods > 0, 'somebody who does not like the Hills is glad');
  assert.ok(world.countries.isAtWar('hills'), 'the war is not over yet');
  assert.deepEqual(world.wake(24), ['peace-hills']);
  world.answer('peace-hills', true);
  assert.equal(world.countries.enemy, null);
  assert.equal(world.wake(25).length, 1, 'somebody comes because of the battle');
  world.announced.length = 0;
  world.wake(28);
  assert.match(world.announced.join(), /The new fields: \+\d+.loaves\./);
});

test('after a no to the peace they come again, fewer of them and with less gold', () => {
  const world = fresh();
  toTheBattle(world);
  world.endWith(true);
  const count = world.war.battle().theirs.length;
  const { gold } = world.war.stakes('hills').win;
  world.answer('war-battle', false);
  world.sleep();
  world.wake(24);
  world.answer('peace-hills', false);
  assert.ok(!world.wake(25).some((name) => name.startsWith('war-')));
  assert.equal(world.wake(26)[0], 'war-call-again', 'the captain still has the list');
  world.answer('war-call-again', false);
  assert.equal(world.war.battle().ours.filter(({ from }) => from === 'people').length, 0, 'whoever was called the last time is not called now');
  assert.ok(world.war.battle().theirs.length <= count);
  assert.ok(world.war.stakes('hills').win.gold < gold);
  world.wake(27);
  world.answer('war-help-hazel', true);
  assert.equal(world.wake(28)[0], 'war-battle-again');
});

test('a battle that is lost takes gold, people and a level of a house, and ends the war', () => {
  const world = fresh();
  toTheBattle(world);
  world.endWith(false);
  const before = amounts(world);
  world.answer('war-battle', false);
  world.sleep();
  const after = amounts(world);
  assert.ok(after.gold < before.gold && after.people < before.people && after.happiness < before.happiness);
  assert.ok(before.people - after.people <= before.people * 0.35, 'never most of them');
  assert.equal(Object.values(world.town.levels).reduce((sum, level) => sum + level, 0), 3, 'four houses stood there');
  assert.ok(world.town.levelOf('wall') && world.town.levelOf('barracks'), 'what the next battle needs is left');
  assert.equal(world.countries.enemy, null);
  assert.ok(world.countries.relation.hills > -70);
  assert.match(world.told[0].text, /The Hills took what they wanted, and went home\./);
  assert.deepEqual(world.wake(24), ['after-roof']);
  world.answer('after-roof', true);
  assert.ok(world.wake(26).length > 0);
});

test('a house that is a ruin again can be asked for again', () => {
  const { town } = fresh({ levels: { bakery: 1 } });
  assert.match(town.loseLevel(), /Bakery: a ruin again/);
  assert.equal(town.levelOf('bakery'), 0);
  assert.ok(town.buildersOn(50).some(({ builds }) => builds === 'bakery'));
  assert.equal(town.loseLevel(), '');
});

test('the king who comes up on the wall fights when he goes to bed at the latest', () => {
  const world = fresh();
  toTheBattle(world);
  world.endWith(true);
  world.answer('war-battle', true);
  assert.equal(world.war.now.step, 'fight');
  assert.equal(world.war.owed, undefined);
  world.sleep();
  assert.equal(world.war.now.step, 'won');
  assert.equal(world.told.length, 1);
});

test('soldiers fight worse when the king stays in bed', () => {
  const world = fresh();
  toTheBattle(world);
  assert.equal(world.war.battle(false).morale.ours - world.war.battle(true).morale.ours, 10);
});

test('an ally sends squads, and what he is good at', () => {
  const world = fresh();
  world.countries.known = { seed: world.countries.seed, of: { ...plain(world.countries.traits), isle: { strength: 50, perk: 'good-healers' }, marsh: { strength: 50, perk: 'cool-heads' }, woods: { strength: 50, perk: 'long-bows' } } };
  toTheBattle(world);
  const result = { isWon: true, ours: [{ from: 'army', fell: 10 }, { from: 'people', fell: 10 }, { from: 'ally', fell: 10 }] };
  const dead = world.war.deadOf(result);
  world.countries.pacts = { isle: { since: 1 }, woods: { since: 1 } };
  world.countries.relation.isle = 90;
  const allied = plain(world.war.battle().ours.filter(({ from }) => from === 'ally'));
  assert.deepEqual(allied.map(({ country }) => country), ['isle', 'isle', 'isle']);
  assert.ok(plain(world.war.battle().perks.ours).includes('long-bows'));
  assert.ok(world.war.deadOf(result) < dead, 'good healers');
});

test('a battle is saved when it is decided, and one that has not begun comes back', () => {
  const world = fresh();
  toTheBattle(world);
  world.endWith(false);
  world.answer('war-battle', true);
  const waiting = fresh({ saved: world.kept.packed() });
  assert.equal(waiting.war.now.step, 'fight');
  assert.equal(waiting.war.now.seed, world.war.now.seed, 'with the same luck');
  world.war.fightAlone(false);
  const decided = fresh({ saved: world.kept.packed() });
  assert.equal(decided.war.owed.isWon, false);
  assert.equal(decided.countries.enemy, null);
  const before = amounts(decided);
  decided.sleep();
  assert.ok(amounts(decided).people < before.people);
  assert.equal(decided.war.owed, undefined);
});

test('a kingdom from before the battle that is at war hears from the captain the next day', () => {
  const world = fresh();
  world.kept.game.day = 30;
  world.countries.wars.dunes = { since: 12, reason: 'a gate', stakes: { win: { gold: 170, land: 1, fame: 6, thanks: 10 }, lose: { soldiers: 0.35, building: 1, morale: 21 } } };
  const ofTheWar = (names) => names.filter((name) => name.startsWith('war-'));
  assert.deepEqual(ofTheWar(world.wake(30)), []);
  assert.deepEqual(ofTheWar(world.wake(31)), ['war-call']);
  assert.ok(Object.values(world.war.stakes('dunes').lose).every(Number.isFinite));
});

// ---- the first war of a reign
test('a full cellar makes one neighbour envious, once, and not when there was a war', () => {
  const world = fresh();
  Object.assign(world.countries.relation, { hills: 0, isle: 5, snow: 5, marsh: 5, woods: 5, dunes: 5 });
  world.wake(8);
  assert.equal(world.countries.relation.hills, 0);
  world.wake(12);
  assert.equal(world.countries.relation.hills, -50);
  assert.ok(plain(world.kept.game.storybook.news).some((line) => /King Duncan has heard about your potatoes/.test(line)));
  Object.assign(world.countries.relation, { hills: 0 });
  world.wake(13);
  assert.equal(world.countries.relation.hills, 0, 'only once');

  const veteran = fresh();
  veteran.kingdom.learn('war-snow');
  veteran.wake(12);
  assert.ok(Object.values(veteran.countries.relation).every((one) => one > -50));
});

test('in a played kingdom wars begin and end, and nothing breaks', () => {
  let battles = 0;
  [2, 5, 9].forEach((seed) => {
    const kept = openKingdom(seed);
    const { kingdom } = kept;
    const war = kingdom.part('war');
    const town = kingdom.part('town');
    while (kept.day <= 60) {
      if (kept.isDayOver) { kept.sleep({ evening: { gold: 15, bread: 15, wood: 15 } }); continue; }
      const { request, canPay } = kept.ask();
      const isAnnoying = /tension|peace/.test(request.countryRow ?? '');
      kept.answer(Boolean(request.isForced || (canPay && !isAnnoying)));
      if (kept.day === 12) town.levels = { ...town.levels, barracks: 1, wall: 1 };
    }
    battles += war.fought;
    assert.ok(war.fallen >= 0 && Number.isInteger(war.fallen));
    assert.ok(Object.values(war.land).every((count) => count <= 3));
    assert.equal(war.owed, undefined);
  });
  assert.ok(battles >= 2, `only ${battles} battles in 180 days`);
});
