// The film of a fight. It takes the list of events from fight() and decides who does what at which second: nobody walks through
// somebody, nobody hits before he has arrived, and never do all move at once. Then every picture is only a question of the time.
//
//   const story = battleStory(battle, field, result, { starts });   // starts: where the others stand before it begins
//   story.length          seconds of the film
//   story.at(time)        the second in the story: the last blow is slower than the rest
//   story.squads          { ours: [track], theirs: [track] } with moves, blows, hurts and falls, all in seconds of the story
//   story.walls           [{ x, y, hits: [{ t, left }], fallAt }]
//   placeAt(track, t)     where a squad is, in squares of the field
// The drawing stands in battle/scene.js. Nothing here knows how large a square is.
const STORY_TIMES = {
  walk: 0.5, ride: 0.2, run: 0.26, // seconds for one square
  lift: 0.3, hit: 0.37, blow: 0.8, // a blow: back, then the hit, then home again
  aim: 0.4, fly: 0.36, flySquare: 0.05, shot: 0.72, // a shot: the arrow needs longer when it goes far
  lastLift: 0.55, lastPause: 0.45, // before the last blow everybody waits
  end: 3.4, // running away and cheering
};
const STORY_GAPS = [0.5, 0.42, 0.36, 0.3, 0.25, 0.2, 0.16, 0.12]; // seconds between two squads that begin something
const STORY_LENGTH = 21; // about so long is a fight. A long one gets smaller gaps, and then all of it a bit more speed

// Soft at both ends and steady between them, like somebody who walks.
function strideOf(share, soft = 0.14) {
  const speed = 1 / (1 - soft);
  if (share < soft) return (speed * share * share) / (2 * soft);
  if (share > 1 - soft) return 1 - (speed * (1 - share) ** 2) / (2 * soft);
  return speed * (share - soft / 2);
}

// { x, y, isMoving, isRunning, gone: squares of the way behind him, way: [right, down] }
function placeAt(track, t) {
  let last = null;
  for (const move of track.moves) {
    if (t < move.t) break;
    last = move;
  }
  if (!last) return { x: track.x, y: track.y, isMoving: false, gone: 0, way: null };
  const { path, t: start, end } = last;
  const steps = path.length - 1;
  const share = shareOf(t, start, end - start);
  const gone = (last.isRunning ? share ** 1.15 : strideOf(share)) * steps;
  const step = Math.min(steps - 1, Math.floor(gone));
  const [from, to] = [path[step], path[step + 1]];
  const part = gone - step;
  return { x: from[0] + (to[0] - from[0]) * part, y: from[1] + (to[1] - from[1]) * part, isMoving: share < 1, isRunning: last.isRunning, gone, way: [to[0] - from[0], to[1] - from[1]] };
}

// A way over dry squares, around everything that stands. For those who run home, so nobody runs through a wall.
function wayOver(field, from, isGoal, isShut = () => false) {
  const start = [clamp(Math.round(from[0]), 0, FIELD.width - 1), clamp(Math.round(from[1]), 0, FIELD.height - 1)];
  const before = new Map([[squareNumber(...start), null]]);
  const waiting = [start];
  while (waiting.length > 0) {
    const here = waiting.shift();
    if (isGoal(...here)) {
      const way = [];
      for (let square = here; square; square = before.get(squareNumber(...square))) way.unshift(square);
      return way;
    }
    for (const [right, down] of STEPS_AROUND) {
      const next = [here[0] + right, here[1] + down];
      if (!isOnField(...next) || before.has(squareNumber(...next)) || field.squares[next[1]][next[0]] === 'water' || isShut(...next)) continue;
      before.set(squareNumber(...next), here);
      waiting.push(next);
    }
  }
  return [start];
}

const FIGURES_IN_SQUAD = { rider: 3, dragon: 1 }; // all others are four
const figuresOf = (unit, men, full) => Math.min(FIGURES_IN_SQUAD[unit] ?? 4, Math.ceil(((FIGURES_IN_SQUAD[unit] ?? 4) * men) / full));

// One squad of the film, before anything has happened to it.
function squadTrack(squad, i, isOurs, start = squad) {
  const full = Math.max(UNITS[squad.unit].men, squad.men);
  return {
    squad, i, isOurs, unit: squad.unit, full, began: squad.men, figures: figuresOf(squad.unit, squad.men, full),
    x: start.x, y: start.y, knownAt: -1, moves: [], blows: [], hurts: [], falls: [], gone: null, cheersAt: null, // how somebody is gone: 'beaten', 'flee' in the fight, 'lost' with all others, or only 'home'
  };
}

class BattleStoryteller {
  constructor(battle, field, result, starts, gap) {
    this.battle = battle;
    this.field = field;
    this.gap = gap;
    this.now = 0; // the earliest moment at which the next squad may begin
    this.squads = {
      ours: battle.ours.map((squad, i) => squadTrack(squad, i, true)),
      theirs: battle.theirs.map((squad, i) => squadTrack(squad, i, false, starts?.[i])),
    };
    this.all = [...this.squads.ours, ...this.squads.theirs];
    this.all.forEach((track) => { track.busy = { free: 0, here: 0, hurt: -1, hits: -1 }; });
    this.walls = field.walls.map(({ x, y, men, hasTower }) => ({ x, y, men, hasTower, hits: [], fallAt: null }));
    this.emptyAt = new Array(FIELD.width * FIELD.height).fill(0);
    Object.assign(this, { arrows: [], dust: [], words: [], sounds: [], news: [], shakes: [] });
    this.begin();
    const last = result.why === 'late' ? -1 : result.events.findLastIndex(({ type }) => type === 'hit');
    result.events.forEach((event, number) => this[event.type](event, number === last));
  }

  sound(t, name, volume, tone = 0) {
    this.sounds.push({ t, name, volume, tone });
  }

  say(t, text) {
    this.news.push({ t, text });
  }

  nameOf({ squad, unit, isOurs }) {
    if (squad.name) return squad.name;
    return `${isOurs ? 'Our' : 'Their'} ${unit === 'militia' ? 'settled people' : UNITS[unit].title.toLowerCase()}`;
  }

  // The others come out of the haze and take their places.
  begin() {
    const comers = this.squads.theirs.filter((track) => track.x !== track.squad.x || track.y !== track.squad.y);
    this.squads.ours.filter(({ squad }) => squad.x < 0).forEach((track) => { track.knownAt = Infinity; });
    comers.forEach((track, i) => {
      const { squad } = track;
      const way = wayOver(this.field, [track.x, track.y], (x, y) => x === squad.x && y === squad.y);
      track.knownAt = 0.25 + i * 0.13;
      this.go(track, way, track.knownAt + 0.1, track.unit === 'rider' ? STORY_TIMES.ride : 0.3);
      track.busy.free = track.busy.here;
    });
    this.sound(0, 'drumroll', 0.3);
    this.say(0, comers.length > 0 ? 'Here they come.' : 'They pick up their spears.');
    this.now = 0.9 + comers.length * 0.1;
  }

  // Puts a way into the film, with the dust and the steps that belong to it.
  go(track, way, start, pace, { isRunning = false } = {}) {
    if (way.length < 2) return start;
    const end = start + pace * (way.length - 1);
    const move = { t: start, end, path: way, isRunning };
    track.moves.push(move);
    track.busy.here = end;
    const isRider = track.unit === 'rider';
    const puffs = Math.round((way.length - 1) * (isRider ? 4 : 2));
    for (let i = 0; i < puffs; i += 1) {
      const t = start + ((i + 0.5) / puffs) * (end - start);
      const { x, y } = placeAt(track, t);
      this.dust.push({ t, x, y, left: (noiseAt(i, track.i, 71) - 0.5) * 12, up: noiseAt(i, track.i, 72) * 3, size: isRider || isRunning ? 2 : 1 });
    }
    if (isRider) this.sound(start, 'gallop', 0.26, track.i % 3);
    else for (let i = 0; i < way.length - 1; i += 1) this.sound(start + (i + 0.3) * pace, 'step1', 0.1, -3 + (track.i % 4));
    return end;
  }

  round() {
    this.now += this.gap * 0.4;
  }

  arrive({ side, i, x, y }) {
    const track = this.squads[side][i];
    const start = Math.max(this.now, this.emptyAt[squareNumber(x, y)]);
    track.knownAt = start;
    this.go(track, [[track.x, track.y], ...(y === track.y ? [] : [[track.x, y]]), ...Array.from({ length: x - track.x }, (_, step) => [track.x + 1 + step, y])], start + 0.1, track.unit === 'rider' ? STORY_TIMES.ride * 1.5 : STORY_TIMES.walk * 0.8);
    track.busy.free = track.busy.here;
    this.sound(start, 'fanfare', 0.2);
    const { title = 'Our friends' } = COUNTRIES[track.squad.country] ?? {};
    if (!this.hasFriends) this.say(start, `${title} ${title.endsWith('s') ? 'are' : 'is'} here. Late, but here.`);
    this.hasFriends = true;
    this.now = start + this.gap;
  }

  move({ side, i, path }) {
    const track = this.squads[side][i];
    const { busy } = track;
    const from = track.moves.length > 0 ? track.moves.at(-1).path.at(-1) : [track.x, track.y];
    const pace = track.unit === 'rider' ? STORY_TIMES.ride : STORY_TIMES.walk;
    let start = Math.max(this.now, busy.free, busy.here, busy.hurt + 0.25);
    path.forEach(([x, y], step) => {
      const wall = this.walls.find((piece) => piece.x === x && piece.y === y);
      start = Math.max(start, this.emptyAt[squareNumber(x, y)] - step * pace, (wall?.fallAt ?? -1) + 0.6 - step * pace);
    });
    const end = this.go(track, [from, ...path], start, pace);
    this.emptyAt[squareNumber(...from)] = start + 0.15;
    path.slice(0, -1).forEach((square, step) => { this.emptyAt[squareNumber(...square)] = start + pace * (step + 1); });
    busy.free = end;
    this.now = start + this.gap * 0.6;
  }

  // When everybody is still: before the last blow, and before the end.
  quiet() {
    return Math.max(this.now, ...this.all.filter(({ gone }) => !gone).map(({ busy }) => Math.max(busy.free, busy.hurt + 0.5)));
  }

  hit({ side, i, target: j, damage, men, isDouble, isShot, isOver }, isLast) {
    const track = this.squads[side][i];
    const target = this.squads[side === 'ours' ? 'theirs' : 'ours'][j];
    const [mine, other] = [placeAt(track, Infinity), placeAt(target, Infinity)];
    const way = [other.x - mine.x, other.y - mine.y];
    const far = Math.abs(way[0]) + Math.abs(way[1]);
    const lift = isLast ? STORY_TIMES.lastLift : isShot ? STORY_TIMES.aim : STORY_TIMES.lift;
    const fly = STORY_TIMES.fly + far * STORY_TIMES.flySquare;
    const until = lift + (isShot ? fly : STORY_TIMES.hit - STORY_TIMES.lift); // from the start to the hit
    let start = Math.max(this.now, track.busy.free, track.busy.here, track.busy.hurt + 0.12);
    start = Math.max(start, Math.max(target.busy.here + 0.05, target.busy.hurt + 0.16, target.busy.hits + 0.12) - until);
    if (isLast) start = Math.max(start, this.quiet() + STORY_TIMES.lastPause);
    const hitAt = start + until;
    const blow = { t: start, lift, hitAt: isShot ? start + lift : hitAt, end: start + lift + (isShot ? STORY_TIMES.shot - STORY_TIMES.aim : STORY_TIMES.blow - STORY_TIMES.lift), way, isShot, isOver, isLast };
    track.blows.push(blow);
    track.busy.free = blow.end;
    track.busy.hits = blow.hitAt;
    if (isShot) this.shoot(track, target, start + lift, hitAt, fly);
    else this.sound(start + lift - 0.04, 'whoosh', 0.12, track.i % 3);
    this.hurt(target, { t: hitAt, damage, men, isDouble, way, isShot });
    if (isLast) this.shakes.push({ t: hitAt, strength: 2 });
    this.lastHit = isLast ? hitAt : this.lastHit;
    this.now = start + this.gap;
    if (track.unit === 'dragon' && !this.hasBreathed) {
      this.hasBreathed = true;
      this.say(start, `${this.nameOf(track)} breathes out. He is very sorry about it.`);
    } else if (isShot && !this.hasShot && track.unit !== 'dragon') {
      this.hasShot = true;
      this.say(start, side === 'ours' ? 'Our archers begin.' : 'Their archers begin. Heads down.');
    }
  }

  shoot(track, target, start, end, fly) {
    if (track.unit === 'dragon') {
      this.arrows.push({ track, target, figure: 0, t: start, end, isFire: true });
      this.sound(start, 'whoosh', 0.35, -7);
      this.sound(start + 0.05, 'rumble', 0.2, 5);
      return;
    }
    const men = track.figures - track.falls.filter(({ t }) => t <= start).length;
    for (let k = 0; k < Math.max(1, men); k += 1) {
      const late = k * 0.05;
      this.arrows.push({ track, target, figure: k, t: start + late, end: Math.max(start + late + 0.2, end + late * 0.6), high: 7 + fly * 22, left: (noiseAt(k, this.arrows.length, 81) - 0.5) * 13, up: (noiseAt(k, this.arrows.length, 82) - 0.5) * 7 });
    }
    this.sound(start, 'whoosh', 0.2, 5 + (track.i % 3));
  }

  hurt(target, { t, damage, men, isDouble, way, isShot }) {
    const before = target.hurts.at(-1)?.men ?? target.began;
    const far = Math.hypot(...way) || 1;
    const push = [way[0] / far, way[1] / far];
    target.hurts.push({ t, men, before, isDouble, push, isShot });
    target.busy.hurt = t;
    target.busy.free = Math.max(target.busy.free, t + 0.15);
    const standing = target.figures - target.falls.length;
    const left = figuresOf(target.unit, men, target.full);
    for (let k = standing - 1; k >= left; k -= 1) target.falls.push({ figure: k, t: t + (standing - 1 - k) * 0.08, push });
    this.words.push({ t: t + 0.02, track: target, text: `-${damage}`, isDouble });
    if (target.unit === 'sheep') this.sound(t, 'sheep', 0.4);
    else this.sound(t, isShot ? 'chop' : 'armour', isShot ? 0.16 : 0.3, isDouble ? -3 : (target.i % 5) - 1);
    if (target.unit === 'sheep' && !this.hasSheep) {
      this.hasSheep = true;
      this.say(t, 'The sheep do not understand this war.');
    }
  }

  beaten({ side, i }) {
    const track = this.squads[side][i];
    const { t } = track.hurts.at(-1);
    track.gone = { t: t + 0.12, how: 'beaten' };
    this.leaveSquare(track, t + 0.4);
    if (track.unit !== 'sheep') this.say(t + 0.3, side === 'ours' ? `${this.nameOf(track)} cannot go on.` : `${this.nameOf(track)} are out of this.`);
  }

  flee({ side, i }) {
    const track = this.squads[side][i];
    const t = track.hurts.at(-1).t + 0.35;
    this.runHome(track, t);
    track.gone = { t, how: 'flee' };
    this.leaveSquare(track, t + 0.2);
    this.sound(t, 'grumble', 0.25);
    this.say(t, side === 'ours' ? `${this.nameOf(track)} remember${track.squad.name ? 's' : ''} something at home.` : `${this.nameOf(track)} go home early.`);
  }

  leaveSquare(track, t) {
    const { x, y } = placeAt(track, Infinity);
    if (x >= 0) this.emptyAt[squareNumber(Math.round(x), Math.round(y))] = t;
  }

  // Ours run to the town, theirs to the tents. Whoever only goes home walks.
  runHome(track, t, isRunning = true) {
    const { x, y } = placeAt(track, Infinity);
    const edge = track.isOurs ? 0 : FIELD.width - 1;
    const isShut = (column, row) => this.walls.some((piece) => piece.x === column && piece.y === row && piece.fallAt === null);
    const way = x < 0 ? [[x, y]] : wayOver(this.field, [x, y], (column) => column === edge, isShut);
    const out = track.isOurs ? -1 : 1;
    const last = way.at(-1);
    for (let step = 1; step <= 3; step += 1) way.push([last[0] + out * step, last[1]]);
    const pace = track.unit === 'rider' ? 0.15 : isRunning ? STORY_TIMES.run : 0.42;
    this.go(track, way, t, pace, { isRunning });
  }

  wall({ side, i, wall: number, men, isDouble }) {
    const track = this.squads[side][i];
    const wall = this.walls[number];
    const before = wall.hits.at(-1)?.t ?? -1;
    const start = Math.max(this.now, track.busy.free, track.busy.here, track.busy.hurt + 0.12, before + 0.15 - STORY_TIMES.hit);
    const hitAt = start + STORY_TIMES.hit;
    track.blows.push({ t: start, lift: STORY_TIMES.lift, hitAt, end: start + STORY_TIMES.blow, way: [-1, 0], isWall: true });
    track.busy.free = start + STORY_TIMES.blow;
    track.busy.hits = hitAt;
    wall.hits.push({ t: hitAt, left: men / wall.men, isDouble });
    this.sound(hitAt, (this.battle.town?.wall ?? 1) === 1 ? 'chop' : 'pickaxe', 0.3, (i % 4) - 1);
    this.now = start + this.gap * 0.8;
  }

  breach({ wall: number }) {
    const wall = this.walls[number];
    wall.fallAt = wall.hits.at(-1).t + 0.05;
    const t = wall.fallAt;
    this.emptyAt[squareNumber(wall.x, wall.y)] = t + 0.6;
    this.shakes.push({ t: t + 0.22, strength: 3 });
    this.sound(t, (this.battle.town?.wall ?? 1) === 1 ? 'treefall' : 'rumble', 0.4);
    this.sound(t + 0.2, 'smash', 0.3, -4);
    this.say(t, this.walls.filter(({ fallAt }) => fallAt !== null).length === 1 ? 'The wall has a hole now.' : 'One more hole in the wall.');
  }

  end({ side, why }) {
    const start = why === 'late' || !this.lastHit ? this.quiet() + 0.5 : this.lastHit + 0.45;
    const others = side === 'ours' ? 'theirs' : 'ours';
    const isStanding = ({ gone, knownAt }) => !gone && knownAt !== Infinity;
    this.squads[others].filter(isStanding).forEach((track, i) => {
      const t = Math.max(start + i * 0.12, track.busy.free, track.busy.here);
      if (track.unit === 'sheep') return;
      this.runHome(track, t, why !== 'late');
      track.gone = { t, how: why === 'late' ? 'home' : 'lost' };
    });
    this.squads[side].filter(isStanding).forEach((track, i) => { track.cheersAt = Math.max(start + 0.35 + i * 0.17, track.busy.free, track.busy.here); });
    this.sound(start, side === 'ours' ? 'fanfare' : 'downfall', 0.4);
    if (side === 'ours') this.sound(start + 0.6, 'farcheer', 0.45);
    else this.sound(start + 0.6, 'grumble', 0.35);
    const text = { ours: { late: 'It is evening. They go home.', beaten: 'Nobody of them is left here.', 'gave-up': 'They have had enough.' }, theirs: { beaten: 'Nobody of us is left there.', 'gave-up': 'Our people run.' } }[side][why];
    this.say(start, text);
    this.endAt = start;
  }

  get length() {
    return this.endAt + STORY_TIMES.end;
  }
}

// Tries the gaps from large to small until the film is not too long.
function battleStory(battle, field, result, { starts = null, isCalm = false } = {}) {
  let story = null;
  for (const gap of STORY_GAPS) {
    story = new BattleStoryteller(battle, field, result, starts, gap);
    if (story.length <= STORY_LENGTH) break;
  }
  const rate = clamp(story.length / STORY_LENGTH, 1, 1.5);
  const { lastHit } = story;
  // Just when the last blow lands the time goes slower for a moment. Then the numbers of the clock are a bit behind.
  const slow = lastHit && !isCalm ? { from: lastHit - 0.05, to: lastHit + 0.13, speed: 0.3 } : { from: Infinity, to: Infinity, speed: 1 };
  const slowFor = (slow.to - slow.from) / slow.speed || 0;
  const late = slowFor - (slow.to - slow.from) || 0;
  const at = (time) => {
    const t = time * rate;
    if (t < slow.from) return t;
    return t < slow.from + slowFor ? slow.from + (t - slow.from) * slow.speed : t - late;
  };
  ['sounds', 'news', 'words', 'dust', 'arrows', 'shakes'].forEach((list) => story[list].sort((one, other) => one.t - other.t));
  const { squads, walls, arrows, dust, words, sounds, news, shakes, endAt } = story;
  return { squads, walls, arrows, dust, words, sounds, news, shakes, endAt, isWon: result.isWon, rate, at, length: (story.length + late) / rate };
}

// How many men a side has at this second. Whoever runs away is not one of them any more.
function menAt(tracks, t) {
  return tracks.reduce((sum, { unit, squad, began, hurts, gone, knownAt }) => {
    const isComing = squad.x < 0 && t < knownAt;
    if (unit === 'sheep' || isComing || (gone?.how === 'flee' && t >= gone.t)) return sum;
    return sum + (hurts.findLast((hurt) => hurt.t <= t)?.men ?? began);
  }, 0);
}
