// The battle on the grid, only in numbers: the field, who stands where, and the fight. The enemy always attacks us.
// Nothing here needs the page or the kingdom, and all chance comes from the seed of the battle, so the same battle is always the
// same fight. How it looks stands in battle/view.js. The plan is docs/realm-design.md, section 5.
//
//   const field = makeField(battle);
//   const ready = placeSquads(battle, field);  // the player may move his squads now, canStand() says where
//   const result = fight(ready, field);        // { isWon, rounds, why, events, ours, theirs }
//
// x goes from our town (0) to the enemy (9), y from the back (0) to the front (5). The wall stands in the column FIELD.wall.
const UNITS = {
  //   pace: who acts first in a round. "wall" is what a hit does to a wall
  militia: { title: 'Settled people', men: 9, attack: 3, defence: 0, range: 1, moves: 1, pace: 1, wall: 2 },
  spear: { title: 'Spears', men: 10, attack: 3, defence: 1, range: 1, moves: 1, pace: 2, wall: 2, againstRiders: 2 },
  archer: { title: 'Archers', men: 7, attack: 3, defence: 0, range: 3, moves: 1, pace: 4, wall: 1 },
  sword: { title: 'Swords', men: 12, attack: 4, defence: 2, range: 1, moves: 1, pace: 3, wall: 3 },
  rider: { title: 'Riders', men: 9, attack: 4, defence: 1, range: 1, moves: 3, pace: 5, wall: 2 },
  sheep: { title: 'Sheep', men: 8, attack: 0, defence: 1, range: 0, moves: 0, pace: 0, wall: 0 }, // they stand there, and nobody can pass
  dragon: { title: 'A dragon', men: 14, attack: 5, defence: 2, range: 2, moves: 1, pace: 3, wall: 0 }, // there is only one, and he is worth so many men
};
const FIELD = { width: 10, height: 6, ours: 3, wall: 3 }; // our squads stand in the first three columns, the wall is the next one

const BATTLE_RULES = {
  rounds: 12, // then the attacker goes home
  luck: 1 / 6, // this part of the hits counts twice
  tired: 0.5, // of the strength of a squad is always there, the rest goes with its men
  beaten: 6, // morale that a beaten squad costs its side
  afraid: 50, // under this morale a squad runs away when only this part of it is left:
  few: 1 / 3,
  givesUp: [{ from: 80, left: 0.3 }, { from: 30, left: 0.4 }, { from: 0, left: 0.55 }], // an army with this part of its men
  perk: 0.5, // of the attack of a perk: a whole point more for all archers of an army would decide every battle alone
  late: 2, // the round in which our friends arrive, when they have no fast ships
  ahead: 3, // squares more than one can walk in a round: when an enemy is so near, our squads go to meet him. Before that they keep their place
};
const WALLS = [null, { men: 9, cover: 1, towers: [] }, { men: 10, cover: 2, towers: [2] }, { men: 16, cover: 2, towers: [1, 4] }]; // by level
// What a smithy is good for, by level. Only for those who have been trained by us, and for whom we have called.
const EQUIPMENT = [{ attack: -1 }, {}, { attack: 1 }, { attack: 1, defence: 1 }, { attack: 2, defence: 1 }];
const WITH_IRON = ['spear', 'sword', 'rider'];
// Who comes with an enemy, from the first squad to the eighth. All six are about as strong, and the table of the win chances in
// docs/realm-design.md holds for them. The Dunes have horses, the Woods have bows.
const ENEMY_ARMIES = {
  hills: ['spear', 'archer', 'militia', 'spear', 'archer', 'spear', 'sword', 'sword'],
  isle: ['spear', 'archer', 'militia', 'spear', 'archer', 'sword', 'spear', 'sword'],
  snow: ['spear', 'archer', 'spear', 'militia', 'archer', 'spear', 'sword', 'sword'],
  marsh: ['spear', 'archer', 'militia', 'spear', 'archer', 'militia', 'sword', 'sword'],
  woods: ['archer', 'spear', 'militia', 'spear', 'archer', 'spear', 'sword', 'archer'],
  dunes: ['spear', 'archer', 'militia', 'rider', 'archer', 'spear', 'sword', 'rider'],
};
const enemySquads = (id, count) => ENEMY_ARMIES[id].slice(0, count).map((unit) => ({ unit, men: UNITS[unit].men, from: 'enemy', country: id }));

const DEFENCE_OF_GROUND = { hill: 1, tree: 1 };
const STEPS_AROUND = [[1, 0], [-1, 0], [0, 1], [0, -1]];

const squareNumber = (x, y) => y * FIELD.width + x;
const isOnField = (x, y) => x >= 0 && y >= 0 && x < FIELD.width && y < FIELD.height;
const stepsBetween = (one, other) => (one.x > other.x ? one.x - other.x : other.x - one.x) + (one.y > other.y ? one.y - other.y : other.y - one.y);
const NO_WAY = 9999;
const isLate = (battle, squad) => squad.from === 'ally' && !(battle.perks?.ours ?? []).includes('fast-ships');

// ---- the field
// { squares: [[kind]], walls: [{ x, y, men, cover, hasTower }] }, squares[y][x] is 'grass', 'hill', 'tree', 'water', 'stakes' or 'beach'.
function makeField(battle) {
  const { width, height, ours, wall } = FIELD;
  const { land = {}, town = {}, isCoast = false } = battle;
  const chance = realmChance(battle.seed);
  const squares = Array.from({ length: height }, () => Array.from({ length: width }, (_, x) => (isCoast && x === width - 1 ? 'beach' : 'grass')));
  const mixedUp = (columns) => {
    const all = columns.flatMap((x) => Array.from({ length: height }, (_, y) => ({ x, y, by: chance() })));
    return all.sort((one, other) => one.by - other.by);
  };
  const wanted = (share, most) => Math.min(most, Math.round((share ?? 0) * width * height));
  const isGrass = ({ x, y }) => squares[y][x] === 'grass';

  // Water comes first, in one or two ponds. A square that would close the way stays dry.
  const middle = Array.from({ length: width - 2 - wall }, (_, i) => wall + 1 + i).slice(0, -1);
  const isBesideWater = ({ x, y }) => STEPS_AROUND.some(([right, down]) => squares[y + down]?.[x + right] === 'water');
  for (let left = wanted(land.water, 8); left > 0; left -= 1) {
    const dry = mixedUp(middle).filter(isGrass).filter(({ x, y }) => {
      squares[y][x] = 'water';
      const isGood = isWayOpen(squares);
      squares[y][x] = 'grass';
      return isGood;
    });
    const next = left % 4 === 0 ? dry[0] : dry.find(isBesideWater) ?? dry[0];
    if (!next) break;
    squares[next.y][next.x] = 'water';
  }

  for (let x = middle[1], row = 0; row < Math.min(town.stakes ?? 0, 3); row += 1) {
    const column = x + [0, -1, 1][row];
    for (let y = 0; y < height; y += 1) if (isGrass({ x: column, y })) squares[y][column] = 'stakes';
  }

  // Hills and trees, some of them on our side too: a good place is worth something.
  const free = [...Array(ours).keys(), ...middle, width - 2];
  ['hill', 'tree'].forEach((kind) => {
    let atHome = 0;
    let left = wanted(land[kind], 14);
    mixedUp(free).filter(isGrass).forEach((square) => {
      const isHome = square.x < ours;
      if (left === 0 || (isHome && atHome === 2)) return;
      squares[square.y][square.x] = kind;
      left -= 1;
      if (isHome) atHome += 1;
    });
  });

  const { men, cover, towers } = WALLS[Math.min(town.wall ?? 0, 3)] ?? {};
  const walls = men ? squares.map((_, y) => ({ x: wall, y, men, cover, hasTower: towers.includes(y) })) : [];
  return { squares, walls };
}

// Can somebody walk from the edge of the enemy to every other dry square, and to at least four squares before the wall?
function isWayOpen(squares) {
  const { width, height, wall } = FIELD;
  const isDry = (x, y) => isOnField(x, y) && squares[y][x] !== 'water';
  const seen = new Set([squareNumber(width - 1, 0)]);
  const waiting = [[width - 1, 0]];
  while (waiting.length > 0) {
    const [x, y] = waiting.pop();
    STEPS_AROUND.map(([right, down]) => [x + right, y + down]).filter((next) => isDry(...next) && !seen.has(squareNumber(...next))).forEach((next) => {
      seen.add(squareNumber(...next));
      waiting.push(next);
    });
  }
  const dry = squares.flat().filter((kind) => kind !== 'water').length;
  return seen.size === dry && squares.filter((row) => row[wall + 1] !== 'water').length >= 4;
}

// ---- who stands where
// Can this squad stand here before the fight? It does not matter whether somebody stands there already: then the two change places.
function canStand(battle, field, squad, x, y) {
  if (!isOnField(x, y) || x >= FIELD.ours || isLate(battle, squad)) return false;
  return field.squares[y][x] !== 'water';
}

// Everybody gets a square that makes sense. Whoever has a good one already keeps it. Friends who come later stand at x = -1.
function placeSquads(battle, field) {
  const { height, ours: columns, width, wall } = FIELD;
  const { squares, walls } = field;
  const isTaken = (squads, x, y) => squads.some((squad) => squad.x === x && squad.y === y);
  const fromMiddle = (y) => Math.abs(y - (height - 1) / 2);
  const place = (squads, order, choices, worth) => {
    const placed = squads.map((squad) => ({ ...squad }));
    placed.forEach((squad) => {
      if (squad.x === undefined || !choices(squad).some(([x, y]) => x === squad.x && y === squad.y)) Object.assign(squad, { x: undefined, y: undefined });
    });
    placed.forEach((squad, i) => {
      if (squad.x !== undefined && placed.slice(0, i).some(({ x, y }) => x === squad.x && y === squad.y)) Object.assign(squad, { x: undefined, y: undefined });
    });
    const waiting = placed.filter(({ x }) => x === undefined);
    waiting.sort((one, other) => order.indexOf(one.unit) - order.indexOf(other.unit)).forEach((squad) => {
      const free = choices(squad).filter(([x, y]) => !isTaken(placed, x, y));
      const [best] = free.map(([x, y]) => ({ x, y, worth: worth(squad, x, y, placed) })).sort((one, other) => other.worth - one.worth || one.y - other.y || one.x - other.x);
      if (best) Object.assign(squad, { x: best.x, y: best.y });
    });
    return placed;
  };
  const allSquares = (from, to) => Array.from({ length: (to - from) * height }, (_, i) => [from + Math.floor(i / height), i % height]);

  // The enemy: heavy squads in front, archers behind them, riders at the sides.
  const front = width - 3;
  const theirs = place(battle.theirs, ['sword', 'spear', 'militia', 'sheep', 'archer', 'rider'], () => allSquares(front, width).filter(([x, y]) => squares[y][x] !== 'water'), (squad, x, y) => {
    const isBehind = ['archer', 'rider'].includes(squad.unit);
    const column = -Math.abs(x - (isBehind ? front + 1 : front)) * 3;
    return column + (squad.unit === 'rider' ? fromMiddle(y) : -fromMiddle(y)) - (squares[y][x] === 'tree' ? 0.4 : 0);
  });

  const riderRows = theirs.filter(({ unit }) => unit === 'rider').map(({ y }) => y);
  const hasWall = walls.length > 0;
  const ours = place(battle.ours, ['archer', 'dragon', 'sheep', 'spear', 'sword', 'militia', 'rider'], (squad) => {
    if (isLate(battle, squad)) return Array.from({ length: height }, (_, y) => [-1, y]);
    return allSquares(0, columns).filter(([x, y]) => canStand(battle, field, squad, x, y));
  }, (squad, x, y, placed) => {
    if (x < 0) return -Math.abs(fromMiddle(y) - 1.5); // between the houses
    const kind = squares[y][x];
    const hasTower = x === wall - 1 && walls.some((piece) => piece.y === y && piece.hasTower);
    const behind = columns - 1 - x;
    const middle = -fromMiddle(y);
    const guards = placed.filter((other) => other.x === x - 1 && other.y === y && other.unit === 'archer').length; // somebody stands before an archer
    if (squad.unit === 'archer') return -Math.abs(behind - (hasWall ? 0 : 1)) * 3 + (hasTower ? 7 : 0) + (kind === 'hill' ? 4 : kind === 'tree' ? 1 : 0) + middle;
    if (squad.unit === 'rider') return -Math.abs(behind - 1) * 2 - middle * 0.5 - (kind === 'tree' ? 1 : 0);
    return -behind * 3 + middle + guards * 2 + (kind === 'hill' ? 1.5 : kind === 'tree' ? 1 : 0) + (squad.unit === 'spear' && riderRows.includes(y) ? 1.5 : 0);
  });
  return { ...battle, ours, theirs, front: wall };
}

// ---- the fight
// What a squad can do in this battle, with its equipment, its gift and the perks of its side.
function strengthOf(battle, squad, isOurs) {
  const { men, attack, defence, range, moves, pace, wall, againstRiders = 0 } = UNITS[squad.unit];
  const all = { men, attack, defence, range, moves, pace, wall, againstRiders };
  const add = (extra) => ['attack', 'defence', 'range', 'moves', 'againstRiders'].forEach((name) => { if (extra?.[name]) all[name] += extra[name]; });
  const { town = {}, perks = {}, theirEquipment = 1 } = battle;
  const isTrained = isOurs ? ['army', 'called'].includes(squad.from) : true;
  if (isTrained && WITH_IRON.includes(squad.unit)) add(EQUIPMENT[clamp(isOurs ? town.equipment ?? 0 : theirEquipment, 0, EQUIPMENT.length - 1)]);
  if (isOurs && squad.unit === 'rider' && (town.stable ?? 0) >= 3) add({ moves: 1 });
  (perks[isOurs ? 'ours' : 'theirs'] ?? []).forEach((id) => {
    const effect = COUNTRY_PERKS[id]?.effect;
    if (effect?.unit === squad.unit) add({ ...effect, attack: (effect.attack ?? 0) * BATTLE_RULES.perk });
  });
  add(squad.gift);
  return all;
}

class BattleFight {
  // "diceSeed" is another one only for the odds: then the field is the same, but not the luck.
  constructor(battle, field, diceSeed, isTold = true) {
    this.battle = battle;
    this.kinds = field.squares.flat();
    this.walls = field.walls.map((piece) => ({ ...piece }));
    this.wallAt = new Array(this.kinds.length).fill(null);
    this.walls.forEach((piece) => { this.wallAt[squareNumber(piece.x, piece.y)] = piece; });
    this.hasWall = this.walls.length > 0;
    this.chance = realmChance(diceSeed);
    this.events = isTold ? [] : null;
    this.round = 0;
    this.morale = { ours: battle.morale?.ours ?? 60, theirs: battle.morale?.theirs ?? 60 };
    this.standing = new Array(this.kinds.length).fill(null); // who stands on each square
    this.far = new Int32Array(this.kinds.length);
    this.costs = new Int32Array(this.kinds.length);
    this.sides = { ours: this.enlist('ours'), theirs: this.enlist('theirs') };
    this.all = [...this.sides.ours, ...this.sides.theirs];
    this.began = { ours: 0, theirs: 0 };
    this.all.forEach((squad) => { if (squad.unit !== 'sheep') this.began[squad.side] += squad.men; });
    this.all.forEach((squad) => { if (squad.isHere) this.standing[squareNumber(squad.x, squad.y)] = squad; });
    // The fast ones first. When two are as fast, we are first: we have waited for them.
    this.order = [...this.all].sort((one, other) => other.pace - one.pace || (one.side === other.side ? one.i - other.i : one.side === 'ours' ? -1 : 1));
    this.winner = null;
    this.why = null;
  }

  enlist(side) {
    return this.battle[side].map((squad, i) => {
      const { men: full, ...strength } = strengthOf(this.battle, squad, side === 'ours');
      const isComing = side === 'ours' && isLate(this.battle, squad);
      return { ...strength, unit: squad.unit, side, i, men: squad.men, full: Math.max(full, squad.men), x: squad.x, y: squad.y, isHere: squad.men > 0 && !isComing, isComing, cameLate: isComing, hasFled: false, isAwake: side === 'theirs' };
    });
  }

  tell(type, details) {
    this.events?.push({ type, round: this.round, ...details });
  }

  run() {
    if (this.began.ours === 0 || this.began.theirs === 0) this.end(this.began.theirs === 0 ? 'ours' : 'theirs', 'beaten'); // sheep alone hold nobody back
    while (!this.winner) {
      this.round += 1;
      this.tell('round', {});
      if (this.round === BATTLE_RULES.late) this.sides.ours.filter(({ isComing }) => isComing).forEach((squad) => this.arrive(squad));
      for (const squad of this.order) {
        if (squad.isHere && !this.winner) this.act(squad);
      }
      if (!this.winner && this.round === BATTLE_RULES.rounds) this.end('ours', 'late');
    }
    const report = (side) => this.battle[side].map((squad, i) => {
      const { men, hasFled } = this.sides[side][i];
      return { ...squad, men, fell: squad.men - men, hasFled };
    });
    return { isWon: this.winner === 'ours', rounds: this.round, why: this.why, events: this.events ?? [], ours: report('ours'), theirs: report('theirs') };
  }

  // why: 'beaten' nobody of the others is left, 'gave-up' they have had enough, 'late' it is evening and the attacker goes home
  end(side, why) {
    this.winner = side;
    this.why = why;
    this.tell('end', { side, why });
  }

  arrive(squad) {
    const rows = Array.from({ length: FIELD.height }, (_, y) => y).sort((one, other) => Math.abs(one - squad.y) - Math.abs(other - squad.y));
    for (let x = 0; x < FIELD.ours; x += 1) {
      const y = rows.find((row) => !this.standing[squareNumber(x, row)] && this.kinds[squareNumber(x, row)] !== 'water');
      if (y === undefined) continue;
      Object.assign(squad, { x, y, isHere: true, isComing: false });
      this.standing[squareNumber(x, y)] = squad;
      this.tell('arrive', { side: squad.side, i: squad.i, x, y });
      return;
    }
  }

  // ---- one squad does something
  act(squad) {
    if (squad.range === 0) return;
    if (this.strikeFrom(squad)) return;
    const path = this.isGoing(squad) ? this.walk(squad) : this.moveUp(squad);
    if (path.length === 0 && squad.side === 'ours') return;
    if (path.length > 0) this.tell('move', { side: squad.side, i: squad.i, path });
    if (!this.strikeFrom(squad)) this.breakWall(squad);
  }

  strikeFrom(squad) {
    const target = this.targetOf(squad);
    if (!target) return false;
    this.strike(squad, target);
    return true;
  }

  reachOf(squad) {
    if (squad.range < 2) return squad.range;
    if (squad.side === 'theirs' && this.hasWall && squad.x > FIELD.wall) return UNITS[squad.unit].range; // over a wall nobody sees so far
    const isHigh = this.kinds[squareNumber(squad.x, squad.y)] === 'hill' || (squad.side === 'ours' && this.wallBefore(squad)?.hasTower);
    return squad.range + (isHigh ? 1 : 0);
  }

  // The piece of the wall that stands before one of our squads.
  wallBefore({ x, y }) {
    if (!this.hasWall || x !== FIELD.wall - 1) return null;
    const piece = this.wallAt[squareNumber(FIELD.wall, y)];
    return piece && piece.men > 0 ? piece : null;
  }

  // The nearest one in reach. Spears look for riders, everybody else takes the squad with the fewest men.
  targetOf(squad) {
    const reach = this.reachOf(squad);
    let best = null;
    let bestWorth = -Infinity;
    for (const other of this.sides[squad.side === 'ours' ? 'theirs' : 'ours']) {
      if (!other.isHere) continue;
      const steps = stepsBetween(squad, other);
      if (steps > reach && !this.isOverWall(squad, other)) continue;
      const worth = -steps * 100 - other.men + (squad.againstRiders > 0 && other.unit === 'rider' ? 20 : 0) - (other.unit === 'sheep' ? 50 : 0);
      if (worth > bestWorth) [best, bestWorth] = [other, worth];
    }
    return best;
  }

  // Whoever stands behind the wall can hit those who are just breaking it, but they cannot hit him.
  isOverWall(squad, other) {
    return squad.side === 'ours' && squad.range === 1 && other.y === squad.y && other.x === FIELD.wall + 1 && this.wallBefore(squad) !== null;
  }

  strike(squad, target) {
    const isOver = this.isOverWall(squad, target);
    const isShot = stepsBetween(squad, target) > 1 && !isOver;
    const cover = target.side === 'ours' && squad.x > FIELD.wall ? this.wallBefore(target)?.cover ?? 0 : 0;
    const defence = target.defence + (DEFENCE_OF_GROUND[this.kinds[squareNumber(target.x, target.y)]] ?? 0) + cover;
    const attack = squad.attack + (target.unit === 'rider' ? squad.againstRiders : 0) - (squad.unit === 'archer' && !isShot ? 1 : 0);
    const isDouble = this.chance() < BATTLE_RULES.luck;
    const strength = BATTLE_RULES.tired + (1 - BATTLE_RULES.tired) * (squad.men / squad.full);
    const damage = Math.min(target.men, Math.max(1, Math.round(Math.max(1, attack - defence) * strength * (isDouble ? 2 : 1))));
    target.men -= damage;
    target.isAwake = true;
    this.tell('hit', { side: squad.side, i: squad.i, target: target.i, damage, men: target.men, isDouble, isShot, isOver });
    this.afterHit(target);
  }

  afterHit(squad) {
    const { side } = squad;
    if (squad.men === 0) {
      this.leave(squad);
      this.tell('beaten', { side, i: squad.i });
      if (squad.unit !== 'sheep') this.morale[side] -= BATTLE_RULES.beaten;
    } else if (this.morale[side] < BATTLE_RULES.afraid && squad.men <= squad.full * BATTLE_RULES.few && squad.unit !== 'sheep') {
      this.leave(squad);
      squad.hasFled = true;
      this.tell('flee', { side, i: squad.i });
    }
    const left = this.sides[side].reduce((sum, { men, unit, hasFled }) => sum + (unit === 'sheep' || hasFled ? 0 : men), 0);
    const winner = side === 'ours' ? 'theirs' : 'ours';
    if (left === 0) this.end(winner, 'beaten');
    else if (left <= this.began[side] * BATTLE_RULES.givesUp.find(({ from }) => this.morale[side] >= from || from === 0).left) this.end(winner, 'gave-up');
  }

  leave(squad) {
    squad.isHere = false;
    this.standing[squareNumber(squad.x, squad.y)] = null;
  }

  // ---- the way
  // Our squads keep their place until somebody is near. With a wall they wait until somebody is inside.
  isGoing(squad) {
    if (squad.side === 'theirs') return true;
    const others = this.sides.theirs;
    if (this.hasWall) return others.some(({ isHere, x }) => isHere && x <= FIELD.wall);
    if (!squad.isAwake) squad.isAwake = others.some((other) => other.isHere && stepsBetween(squad, other) <= squad.moves + BATTLE_RULES.ahead);
    return squad.isAwake;
  }

  // Friends who have come late do not stay at the back: they go on until they stand behind the wall, or behind somebody.
  moveUp(squad) {
    const path = [];
    while (squad.cameLate && this.hasWall && path.length < squad.moves && squad.x + 1 < FIELD.wall && !this.standing[squareNumber(squad.x + 1, squad.y)]) {
      this.standing[squareNumber(squad.x, squad.y)] = null;
      squad.x += 1;
      this.standing[squareNumber(squad.x, squad.y)] = squad;
      path.push([squad.x, squad.y]);
    }
    return path;
  }

  // Steps from every square to the nearest enemy of a side. A wall counts as many steps as it takes to break it. The odds ask for
  // this thousands of times, so it is written for speed: the field is small, and some rounds over all of it need no list.
  measure(squad) {
    const { far, costs, kinds, walls, standing, hasWall } = this;
    const { width, wall } = FIELD;
    const isOurs = squad.side === 'ours';
    const isRider = squad.unit === 'rider';
    const count = kinds.length;
    for (let place = 0; place < count; place += 1) {
      const kind = kinds[place];
      far[place] = NO_WAY;
      costs[place] = kind === 'water' ? NO_WAY : kind === 'tree' || (isRider && kind === 'stakes') ? squad.moves : 1;
      const friend = standing[place];
      if (friend !== null && friend !== squad && friend.side === squad.side) costs[place] += 3 * squad.moves;
    }
    for (const { x, y, men } of walls) if (men > 0) costs[y * width + x] = isOurs ? NO_WAY : 2 + squad.moves * Math.ceil(men / squad.wall);
    for (const other of this.sides[isOurs ? 'theirs' : 'ours']) if (other.isHere && (!isOurs || !hasWall || other.x <= wall)) far[other.y * width + other.x] = 0;
    for (let hasChanged = true, isBack = false; hasChanged; isBack = !isBack) {
      hasChanged = false;
      for (let i = 0; i < count; i += 1) {
        const place = isBack ? count - 1 - i : i;
        const x = place % width;
        let least = NO_WAY;
        if (x < width - 1 && far[place + 1] < least) least = far[place + 1];
        if (x > 0 && far[place - 1] < least) least = far[place - 1];
        if (place >= width && far[place - width] < least) least = far[place - width];
        if (place + width < count && far[place + width] < least) least = far[place + width];
        if (least + costs[place] >= far[place]) continue;
        far[place] = least + costs[place];
        hasChanged = true;
      }
    }
    return far;
  }

  // Goes step by step, and stops where he can hit somebody. Returns the squares on which he has been.
  walk(squad) {
    const far = this.measure(squad);
    const path = [];
    for (let step = 0; step < squad.moves; step += 1) {
      const next = this.nextStep(squad, far);
      if (!next) break;
      this.standing[squareNumber(squad.x, squad.y)] = null;
      [squad.x, squad.y] = next;
      const place = squareNumber(squad.x, squad.y);
      this.standing[place] = squad;
      path.push(next);
      const kind = this.kinds[place];
      if (kind === 'tree' || (kind === 'stakes' && squad.unit === 'rider') || this.targetOf(squad)) break;
    }
    return path;
  }

  // The free square beside him from which it is the least far. When the best one is taken he waits, or goes around.
  nextStep(squad, far) {
    let best = null;
    let least = far[squareNumber(squad.x, squad.y)];
    for (const [right, down] of STEPS_AROUND) {
      const [x, y] = [squad.x + right, squad.y + down];
      if (!isOnField(x, y)) continue;
      const place = squareNumber(x, y);
      if (this.standing[place] || (this.wallAt[place]?.men ?? 0) > 0 || far[place] >= least) continue;
      least = far[place];
      best = [x, y];
    }
    return best;
  }

  // Nobody is in reach and he cannot go on: is there a wall before him?
  breakWall(squad) {
    if (squad.side === 'ours' || squad.x !== FIELD.wall + 1) return;
    const piece = this.wallAt[squareNumber(FIELD.wall, squad.y)];
    if (!piece || piece.men <= 0) return;
    const isDouble = this.chance() < BATTLE_RULES.luck;
    const strength = BATTLE_RULES.tired + (1 - BATTLE_RULES.tired) * (squad.men / squad.full);
    const damage = Math.min(piece.men, Math.max(1, Math.round(squad.wall * strength * (isDouble ? 2 : 1))));
    piece.men -= damage;
    this.tell('wall', { side: squad.side, i: squad.i, wall: this.walls.indexOf(piece), damage, men: piece.men, isDouble });
    if (piece.men === 0) this.tell('breach', { wall: this.walls.indexOf(piece) });
  }
}

const isPlaced = (battle) => [...battle.ours, ...battle.theirs].every(({ x }) => x !== undefined);

function fight(battle, field = makeField(battle)) {
  const ready = isPlaced(battle) ? battle : placeSquads(battle, field);
  return new BattleFight(ready, field, battle.seed ^ 0x5ca1ab1e).run();
}

// How likely we win, from 0 to 1. The luck of these fights is never the luck of the real one.
const ODDS_FIGHTS = 40;
function oddsOf(battle, field = makeField(battle)) {
  const ready = isPlaced(battle) ? battle : placeSquads(battle, field);
  let won = 0;
  for (let i = 1; i <= ODDS_FIGHTS; i += 1) won += new BattleFight(ready, field, battle.seed + i * 7919, false).run().isWon;
  return won / ODDS_FIGHTS;
}
