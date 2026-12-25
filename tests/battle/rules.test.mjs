// The rules of the battle: the field, who stands where, the fight, the odds, and the film that is made out of a fight.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { loadGame } from '../load-game.mjs';

// The rules need nothing of the court, only the countries and the chance that comes out of a seed.
const run = loadGame({ last: '', more: ['src/palette.js', 'src/pixels.js', 'src/motion.js', 'src/realm/countries.js', 'src/realm/map-maker.js', 'src/battle/rules.js', 'src/battle/story.js'] });
const plain = (value) => JSON.parse(JSON.stringify(value));
const rules = run(`({ UNITS, FIELD, BATTLE_RULES, WALLS, COUNTRY_IDS, makeField, placeSquads, canStand, fight, oddsOf, enemySquads, isWayOpen, battleStory, placeAt, menAt })`);
const { UNITS, FIELD, BATTLE_RULES, COUNTRY_IDS, makeField, placeSquads, canStand, fight, oddsOf, enemySquads, battleStory, placeAt, menAt } = rules;

const squad = (unit, from = 'army', more = {}) => ({ unit, men: UNITS[unit].men, from, ...more });
const OURS = [squad('spear'), squad('spear'), squad('archer'), squad('archer'), squad('militia', 'people')];
const battleOf = ({ seed = 1, enemies = 6, wall = 1, more = [], ours = OURS, theirs, morale = 60, equipment = 1, stakes = 0, land = { hill: 0.12, tree: 0.1, water: 0.05 }, perks = {}, isCoast = false } = {}) => {
  const id = COUNTRY_IDS[seed % COUNTRY_IDS.length];
  return {
    seed, with: id, land, isCoast, town: { wall, stakes, equipment, stable: 0 }, ours: [...ours, ...more], theirs: theirs ?? enemySquads(id, enemies),
    morale: { ours: morale, theirs: 60 }, perks: { ours: perks.ours ?? [], theirs: perks.theirs ?? [] },
  };
};
const seeds = (count) => Array.from({ length: count }, (_, i) => i * 31 + 7);
// How many of a hundred fights we win.
const wins = (options, count = 120) => Math.round((100 * seeds(count).filter((seed) => fight(battleOf({ ...options, seed })).isWon).length) / count);

// ---- the field
test('the same seed is the same field, and another seed is another one', () => {
  assert.deepEqual(plain(makeField(battleOf({ seed: 90125 }))), plain(makeField(battleOf({ seed: 90125 }))));
  const all = new Set(seeds(20).map((seed) => JSON.stringify(makeField(battleOf({ seed })))));
  assert.ok(all.size > 15, `only ${all.size} fields of 20 are different`);
});

test('there is always a way for the enemy, even when there is much more water than a field can take', () => {
  seeds(150).forEach((seed) => {
    const field = makeField(battleOf({ seed, land: { hill: 0.3, tree: 0.3, water: 0.9 }, stakes: seed % 4, wall: seed % 4 }));
    assert.equal(field.squares.length, FIELD.height);
    field.squares.forEach((row) => assert.equal(row.length, FIELD.width));
    assert.ok(rules.isWayOpen(field.squares), `no way in the field ${seed}`);
    field.squares.forEach((row) => row.slice(0, FIELD.ours).forEach((kind) => assert.notEqual(kind, 'water', 'our own squares stay dry')));
  });
});

test('the wall has a piece for every row, the towers come with its levels, and a coast has a beach', () => {
  assert.equal(makeField(battleOf({ wall: 0 })).walls.length, 0);
  assert.deepEqual([1, 2, 3].map((wall) => makeField(battleOf({ wall })).walls.filter(({ hasTower }) => hasTower).length), [0, 1, 2]);
  assert.deepEqual([1, 2, 3].map((wall) => makeField(battleOf({ wall })).walls.length), [6, 6, 6]);
  assert.ok(makeField(battleOf({ isCoast: true })).squares.every((row) => row.at(-1) === 'beach'));
  const stakes = (level) => makeField(battleOf({ stakes: level })).squares.flat().filter((kind) => kind === 'stakes').length;
  assert.ok(stakes(0) === 0 && stakes(1) > 3 && stakes(3) > stakes(1));
});

// ---- the placing
test('everybody gets a good square of his own: dry, on the right side, and archers where they are high', () => {
  seeds(80).forEach((seed) => {
    const battle = battleOf({ seed, enemies: 8, wall: seed % 4, more: [squad('sword', 'called', { name: 'Edgar' }), squad('rider'), squad('sheep', 'people'), squad('militia', 'people')] });
    const field = makeField(battle);
    const ready = placeSquads(battle, field);
    assert.deepEqual(plain(ready.ours.map(({ unit }) => unit)), battle.ours.map(({ unit }) => unit), 'the order stays');
    ready.ours.forEach((one) => assert.ok(canStand(ready, field, one, one.x, one.y)));
    ready.theirs.forEach(({ x, y }) => assert.ok(x >= FIELD.width - 3 && field.squares[y][x] !== 'water'));
    const squares = [...ready.ours, ...ready.theirs].map(({ x, y }) => `${x} ${y}`);
    assert.equal(new Set(squares).size, squares.length, 'two squads on one square');
    field.walls.filter(({ hasTower }) => hasTower).forEach(({ y }) => assert.ok(ready.ours.some((one) => one.unit === 'archer' && one.x === FIELD.wall - 1 && one.y === y), 'nobody on the tower'));
  });
});

test('whoever has been put somewhere stays there, and nobody can be put behind the wall or on a full square', () => {
  const battle = battleOf({ seed: 5 });
  const field = makeField(battle);
  const [first, ...others] = placeSquads(battle, field).ours;
  const free = [0, 1, 2, 3, 4, 5].map((y) => ({ x: 0, y })).find(({ x, y }) => !others.some((one) => one.x === x && one.y === y));
  const moved = placeSquads({ ...battle, ours: [{ ...first, ...free }, ...others] }, field);
  assert.deepEqual([moved.ours[0].x, moved.ours[0].y], [free.x, free.y]);
  assert.deepEqual(plain(moved.ours.slice(1)), plain(others));
  assert.equal(canStand(battle, field, first, FIELD.ours, 2), false);
  assert.equal(canStand(battle, field, first, -1, 2), false);
  assert.equal(canStand(battle, field, first, 1, FIELD.height), false);
});

test('friends come in the second round, and with fast ships they are there from the beginning', () => {
  const more = [squad('sword', 'ally', { country: 'snow' })];
  const [late, early] = [battleOf({ seed: 3, more }), battleOf({ seed: 3, more, perks: { ours: ['fast-ships'] } })];
  const field = makeField(late);
  assert.equal(placeSquads(late, field).ours.at(-1).x, -1);
  assert.equal(canStand(late, field, late.ours.at(-1), 1, 1), false);
  assert.ok(placeSquads(early, field).ours.at(-1).x >= 0);
  const arrivals = (battle) => fight(battle, field).events.filter(({ type }) => type === 'arrive').map(({ round }) => round);
  assert.deepEqual(plain(arrivals(late)), [BATTLE_RULES.late]);
  assert.deepEqual(plain(arrivals(early)), []);
  const up = fight(late, field).events.filter(({ type, side, i }) => type === 'move' && side === 'ours' && i === late.ours.length - 1);
  assert.ok(up.length > 0, 'late friends do not stay at the back');
});

// ---- the fight
test('the same battle is always the same fight, and it does not change what it was given', () => {
  seeds(12).forEach((seed) => {
    const battle = battleOf({ seed, enemies: 7 });
    const before = JSON.stringify(battle);
    assert.deepEqual(plain(fight(battle)), plain(fight(battle)));
    assert.equal(JSON.stringify(battle), before);
  });
});

test('the numbers at the end are the numbers of the events', () => {
  seeds(60).forEach((seed) => {
    const battle = battleOf({ seed, enemies: 4 + (seed % 5), wall: seed % 4, morale: 20 + (seed % 70), more: [squad('sheep', 'people'), squad('rider', 'ally', { country: 'dunes' })] });
    const result = fight(battle);
    assert.ok(result.rounds <= BATTLE_RULES.rounds);
    ['ours', 'theirs'].forEach((side) => {
      const other = side === 'ours' ? 'theirs' : 'ours';
      result[side].forEach((one, i) => {
        const hurt = result.events.filter((event) => event.type === 'hit' && event.side === other && event.target === i).reduce((sum, { damage }) => sum + damage, 0);
        assert.equal(one.unit, battle[side][i].unit);
        assert.equal(one.men + one.fell, battle[side][i].men);
        assert.equal(one.fell, hurt);
        assert.equal(one.hasFled, result.events.some((event) => event.type === 'flee' && event.side === side && event.i === i));
      });
    });
    assert.deepEqual([result.events.at(-1).type, result.events.at(-1).side], ['end', result.isWon ? 'ours' : 'theirs']);
  });
});

test('nobody walks into the water, through a wall that stands, or onto somebody else', () => {
  seeds(60).forEach((seed) => {
    const battle = battleOf({ seed, enemies: 8, wall: seed % 4, land: { hill: 0.1, tree: 0.2, water: 0.15 } });
    const field = makeField(battle);
    const ready = placeSquads(battle, field);
    const at = { ours: ready.ours.map(({ x, y }) => `${x} ${y}`), theirs: ready.theirs.map(({ x, y }) => `${x} ${y}`) };
    const walls = new Set(field.walls.map(({ x, y }) => `${x} ${y}`));
    fight(ready, field).events.forEach((event) => {
      if (event.type === 'breach') walls.delete(`${field.walls[event.wall].x} ${field.walls[event.wall].y}`);
      if (event.type === 'beaten' || event.type === 'flee') at[event.side][event.i] = null;
      if (event.type !== 'move') return;
      event.path.forEach(([x, y]) => {
        assert.notEqual(field.squares[y][x], 'water');
        assert.ok(!walls.has(`${x} ${y}`), 'through the wall');
        assert.ok(![...at.ours, ...at.theirs].includes(`${x} ${y}`), 'onto somebody');
        at[event.side][event.i] = `${x} ${y}`;
      });
    });
  });
});

test('a flock of sheep stands there, hurts nobody, and is not worth a battle', () => {
  const result = fight(battleOf({ seed: 38, wall: 0, ours: [squad('spear'), squad('sheep', 'people')], enemies: 4 }));
  assert.equal(result.events.filter(({ type, side, i }) => ['hit', 'move'].includes(type) && side === 'ours' && i === 1).length, 0);
  const alone = fight(battleOf({ seed: 38, wall: 0, ours: [squad('militia', 'people'), squad('sheep', 'people')], enemies: 6 }));
  assert.equal(alone.isWon, false);
  const onlySheep = filmOf({ seed: 38, ours: [squad('sheep', 'people')], enemies: 4 });
  assert.equal(onlySheep.result.isWon, false);
  assert.ok(onlySheep.story.length > 0);
});

// ---- what makes a difference. The table is in docs/realm-design.md, section 5. The limits are wide: only a rule that is broken is found.
test('the chances to win are about those of the plan', () => {
  const table = [[0, 5, 53, 22], [0, 7, 0, 18], [1, 5, 98, 12], [1, 7, 49, 20], [2, 8, 29, 24], [3, 7, 90, 14]];
  const measured = table.map(([wall, enemies]) => wins({ wall, enemies }));
  table.forEach(([wall, enemies, wanted, around], i) => assert.ok(Math.abs(measured[i] - wanted) <= around, `wall ${wall} against ${enemies}: ${measured[i]}, planned ${wanted}`));
});

test('friends, somebody who has been called, stakes, long bows and iron can all be felt', () => {
  const usual = wins({ enemies: 7 });
  const better = {
    friends: wins({ enemies: 7, more: [squad('spear', 'ally', { country: 'snow' }), squad('archer', 'ally', { country: 'snow' })] }),
    called: wins({ enemies: 7, more: [squad('sword', 'called', { name: 'Edgar' })] }),
    bows: wins({ enemies: 7, perks: { ours: ['long-bows'] } }),
    iron: wins({ enemies: 7, equipment: 3 }),
  };
  Object.entries(better).forEach(([name, won]) => assert.ok(won >= usual + 10, `${name}: ${won}, without ${usual}`));
  assert.ok(wins({ enemies: 7, morale: 25 }) < usual, 'whoever is afraid runs away');
  assert.ok(wins({ enemies: 7, perks: { theirs: ['long-bows', 'heavy-horses'] } }) < usual, 'they can be good at something, too');
  assert.equal(wins({ enemies: 7, perks: { ours: ['a-word-nobody-knows'] } }), usual);
});

test('a gift counts', () => {
  const plainOnes = wins({ enemies: 7, more: [squad('archer', 'called', { name: 'Wren' })] });
  assert.ok(wins({ enemies: 7, more: [squad('archer', 'called', { name: 'Wren', gift: { range: 1, attack: 1 } })] }) > plainOnes);
});

test('the odds are between 0 and 1, always the same, near to what happens, and quick', () => {
  const battle = battleOf({ seed: 77, enemies: 7 });
  oddsOf(battle);
  const start = performance.now();
  const odds = oddsOf(battle);
  assert.ok(performance.now() - start < 120, 'the odds take too long'); // about 8 ms on a quiet computer
  assert.equal(odds, oddsOf(battle));
  assert.ok(odds >= 0 && odds <= 1);
  const mean = (options) => seeds(60).reduce((sum, seed) => sum + oddsOf(battleOf({ ...options, seed })), 0) / 60;
  assert.ok(Math.abs(mean({ enemies: 7 }) * 100 - wins({ enemies: 7 })) < 15);
  assert.ok(mean({ enemies: 4, wall: 2 }) > 0.9 && mean({ enemies: 8, wall: 0 }) < 0.1);
});

// ---- the film
const filmOf = (options) => {
  const battle = battleOf(options);
  const field = makeField(battle);
  const ready = placeSquads(battle, field);
  const result = fight(ready, field);
  return { battle: ready, field, result, story: battleStory(ready, field, result) };
};

test('a film is long enough to be seen and short enough to be watched', () => {
  const lengths = seeds(80).map((seed) => filmOf({ seed, enemies: 4 + (seed % 5), wall: seed % 4 }).story.length);
  assert.ok(Math.min(...lengths) > 8 && Math.max(...lengths) < 27, `from ${Math.min(...lengths).toFixed(1)} to ${Math.max(...lengths).toFixed(1)} seconds`);
  const mean = lengths.reduce((sum, length) => sum + length, 0) / lengths.length;
  assert.ok(mean > 16 && mean < 23, `${mean.toFixed(1)} seconds`);
});

test('in the film nobody hits while he walks, nobody is hit before his time, and the numbers are right at the end', () => {
  seeds(40).forEach((seed) => {
    const { story, result } = filmOf({ seed, enemies: 4 + (seed % 5), wall: seed % 4, more: [squad('sword', 'ally', { country: 'isle' })] });
    ['ours', 'theirs'].forEach((side) => story.squads[side].forEach((track, i) => {
      const { men } = track.hurts.at(-1) ?? { men: track.began };
      assert.equal(men, result[side][i].men);
      track.blows.forEach((blow) => assert.ok(!track.moves.some((move) => move.t < blow.end - 0.01 && move.end > blow.t + 0.01), 'he walks and hits'));
      track.hurts.reduce((before, hurt) => { assert.ok(hurt.t > before.t && hurt.men < before.men); return hurt; }, { t: -1, men: track.began + 1 });
      track.moves.reduce((before, move) => { assert.ok(move.t >= before - 0.001); return move.end; }, 0);
    }));
    const last = story.squads.ours.reduce((sum, track, i) => sum + (result.ours[i].hasFled ? 0 : result.ours[i].men), 0);
    if (story.squads.ours.every(({ knownAt }) => knownAt < Infinity)) assert.equal(menAt(story.squads.ours, 999), last);
    story.walls.filter(({ fallAt }) => fallAt !== null).forEach((wall) => {
      story.squads.theirs.forEach((track) => track.moves.forEach((move) => {
        for (let t = move.t; t < Math.min(move.end, wall.fallAt); t += 0.05) {
          const { x, y } = placeAt(track, t);
          assert.ok(!(Math.abs(x - wall.x) < 0.4 && Math.abs(y - wall.y) < 0.4), 'he walks through a piece that still stands');
        }
      }));
    });
  });
});
