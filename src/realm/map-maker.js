// Makes the map of the countries out of one number. The same seed is the same map, today and on every other computer: so there is
// only whole-number chance and + - * / in here, never Math.random() and never Math.sin(), which browsers may round in their own way.
// Only the seed is saved. Whoever changes this file changes the map of everybody who plays, so another way of making it needs another
// number in REALM.maker, and the old way has to stay for the old kingdoms.
//
// traitsOf(seed) returns the strength and the perk of every country, at once. makeRealm(seed) takes a moment and returns
//   { seed, width, height, owner, places, countries, rivers, things }
//   owner      a number for every square: 0 is the sea, and places[n] is the country with the number n (places[1] is ours)
//   countries  id -> { id, capital: { x, y }, size, borders: { id: squares }, hasCoast, strength, perk }; ours has no strength and no perk
//   rivers     [[{ x, y }]] from the spring to the sea
//   things     [{ kind: 'tree' | 'fir' | 'hill' | 'pool' | 'dune' | 'field', x, y, at }] what stands in a country, "at" is its id
const REALM = {
  maker: 1, width: 180, height: 80,
  coast: 127, coastSways: 9, // the sea is in the east, as on the map of the kingdom
  isle: { x: 156, y: 41, sways: 9, wide: 19, high: 17 },
  room: 7, wantedRoom: 13, // squares from the castle to the next border, at least, and how many are enough
  castle: { wide: 29, up: 15, down: 19 }, // squares that a castle needs around it on the map, with its name under it
  mostOverlap: 100, // so many squares of them may lie over each other: a flag behind the edge of a name
  least: 760, // squares of a country
  ourCoast: 12, // squares, the harbour needs them
  ourNeighbours: 4, // on land, so that there is always somebody to fall out with
  tries: 200, // about every second try is good, so nobody ever gets there
  strengths: [34, 42, 49, 57, 64, 74], // one for every country, so there is always a weak one and a strong one
};
// Where a country can begin, and which of the five on the mainland may begin there: the snow in the north, the sand in the south.
const REALM_SLOTS = [
  { x: 60, y: 15, fits: ['snow', 'hills', 'woods'] },
  { x: 107, y: 14, fits: ['snow', 'hills', 'woods'] },
  { x: 20, y: 32, fits: ['hills', 'woods', 'marsh'] },
  { x: 44, y: 63, fits: ['marsh', 'dunes', 'hills', 'woods'] },
  { x: 96, y: 66, fits: ['dunes', 'marsh'] },
];
const OUR_SLOT = { x: 96, y: 40 };
const OPEN_SEA = 0;

// ---- chance
function realmChance(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let mixed = Math.imul(state ^ (state >>> 15), state | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

// Always the same number between 0 and 1 for the same square.
const wholeTimes = Math.imul;
const wholeBelow = Math.floor;
function hashAt(seed, x, y) {
  let mixed = wholeTimes(x + 374761, 668265263) ^ wholeTimes(y + 1274126, 1597334677) ^ wholeTimes(seed + 12345, 1103515245);
  mixed = wholeTimes(mixed ^ (mixed >>> 13), 1274126177);
  mixed = wholeTimes(mixed ^ (mixed >>> 15), 668265263);
  return ((mixed ^ (mixed >>> 16)) >>> 0) / 4294967296;
}

// Soft waves between 0 and 1, "wide" squares from one to the next. It is asked for every square many times, so there are no lists here.
function wavesAt(seed, x, y, wide) {
  const column = wholeBelow(x / wide);
  const row = wholeBelow(y / wide);
  const alongX = x / wide - column;
  const alongY = y / wide - row;
  const softX = alongX * alongX * (3 - 2 * alongX);
  const left = hashAt(seed, column, row);
  const leftBelow = hashAt(seed, column, row + 1);
  const upper = left + (hashAt(seed, column + 1, row) - left) * softX;
  const lower = leftBelow + (hashAt(seed, column + 1, row + 1) - leftBelow) * softX;
  return upper + (lower - upper) * alongY * alongY * (3 - 2 * alongY);
}

function shuffledBy(chance, list) {
  const mixed = [...list];
  for (let i = mixed.length - 1; i > 0; i -= 1) {
    const other = Math.floor(chance() * (i + 1));
    [mixed[i], mixed[other]] = [mixed[other], mixed[i]];
  }
  return mixed;
}

// One of its choices for everybody, and nobody gets the same: [[name, [choices]]] -> { name: choice }, or null.
function oneForEach(wishes, taken = {}) {
  if (wishes.length === 0) return taken;
  const [[name, choices], ...others] = wishes;
  for (const choice of choices) {
    if (Object.values(taken).includes(choice)) continue;
    const all = oneForEach(others, { ...taken, [name]: choice });
    if (all) return all;
  }
  return null;
}

// ---- the ground
class RealmGrid {
  constructor(seed) {
    const { width, height } = REALM;
    Object.assign(this, { seed, width, height, owner: new Uint8Array(width * height) });
  }

  at(x, y) {
    return x < 0 || y < 0 || x >= this.width || y >= this.height ? null : this.owner[y * this.width + x];
  }

  // The squares beside a square, as places in the list. The edge of the map has fewer.
  beside(place) {
    const x = place % this.width;
    const all = [];
    if (x + 1 < this.width) all.push(place + 1);
    if (x > 0) all.push(place - 1);
    if (place + this.width < this.owner.length) all.push(place + this.width);
    if (place >= this.width) all.push(place - this.width);
    return all;
  }

  // From some places outwards, the nearest first. "costOf" is a whole number above 0, or 0 where nobody can go.
  // Returns how far every square is, and from which one somebody comes there.
  spread(starts, costOf) {
    const far = new Int32Array(this.owner.length).fill(-1);
    const from = new Int32Array(this.owner.length).fill(-1);
    const waiting = [[]]; // by distance
    starts.forEach((place) => waiting[0].push([place, -1]));
    for (let distance = 0; distance < waiting.length; distance += 1) {
      for (const [place, before] of waiting[distance] ?? []) {
        if (far[place] >= 0) continue;
        far[place] = distance;
        from[place] = before;
        this.beside(place).forEach((next) => {
          const cost = far[next] >= 0 ? 0 : costOf(next, place);
          if (cost > 0) (waiting[distance + cost] ??= []).push([next, place]);
        });
      }
    }
    return { far, from };
  }
}

// The mainland in the west with a coast that is never straight, and the island in the sea.
function landOf(grid, chance) {
  const { width, height, seed } = grid;
  const { coast, coastSways, isle } = REALM;
  const isLand = new Uint8Array(width * height);
  const islandY = isle.y + Math.round((chance() * 2 - 1) * isle.sways);
  for (let y = 0; y < height; y += 1) {
    const shore = coast + (wavesAt(seed, 5, y, 17) - 0.5) * 2 * coastSways + (wavesAt(seed, 9, y, 5) - 0.5) * 5;
    for (let x = 0; x < width; x += 1) {
      const [besideIt, aboveIt] = [(x - isle.x) / isle.wide, (y - islandY) / isle.high];
      const isIsland = besideIt * besideIt + aboveIt * aboveIt + (wavesAt(seed + 1, x, y, 7) - 0.5) * 0.7 < 0.9;
      if (x < shore) isLand[y * width + x] = 1;
      else if (isIsland && x > shore + 5) isLand[y * width + x] = 2;
    }
  }
  return { isLand, islandY };
}

// Every country grows from its castle over the mainland, over easy ground faster. So all of them hang together, and nothing is left over.
function growCountries(grid, isLand, starts, chance) {
  const { width, seed, owner } = grid;
  const haste = starts.map((_, i) => (i === 0 ? 0.97 : 0.92 + chance() * 0.24)); // ours first: it has to get to the sea and to four neighbours
  const mine = new Uint8Array(owner.length);
  const best = new Float64Array(owner.length).fill(Infinity);
  const ground = (x, y) => 0.55 + wavesAt(seed + 2, x, y, 13) * 1.1 + wavesAt(seed + 3, x, y, 5) * 0.7;
  starts.forEach(({ x: startX, y: startY }, i) => {
    for (let place = 0; place < owner.length; place += 1) {
      if (isLand[place] !== 1) continue;
      const x = place % width;
      const y = Math.floor(place / width);
      const across = x - startX;
      const down = (y - startY) * 1.15;
      const reach = (Math.sqrt(across * across + down * down) + 16 * ground(x + i * 31, y + i * 17)) * haste[i];
      if (reach < best[place]) {
        best[place] = reach;
        mine[place] = i + 1;
      }
    }
  });
  // What does not hang together with its castle goes to whoever is beside it.
  const placeOf = ({ x, y }) => y * width + x;
  const whole = new Uint8Array(owner.length);
  starts.forEach((start, i) => {
    const { far } = grid.spread([placeOf(start)], (place) => (mine[place] === i + 1 ? 1 : 0));
    far.forEach((distance, place) => { if (distance >= 0) whole[place] = i + 1; });
  });
  const known = [...whole.keys()].filter((place) => whole[place] > 0);
  const { from } = grid.spread(known, (place) => (isLand[place] === 1 ? 1 : 0));
  const ownerFor = (place) => { while (whole[place] === 0 && from[place] >= 0) place = from[place]; return whole[place]; };
  whole.forEach((_, place) => { if (isLand[place] === 1) owner[place] = ownerFor(place); });
}

// Where the castles stand: far from every border, and so that no castle and no name lies over another one or beside the map.
function heartsOf(grid, places) {
  const { width, height, owner } = grid;
  const { wide, up, down } = REALM.castle;
  const taken = [];
  const overlapAt = (x, y) => taken.reduce((sum, other) => sum + Math.max(0, wide - Math.abs(other.x - x)) * Math.max(0, up + down - Math.abs(other.y - y)), 0);
  const beyondMap = (x, y) => Math.max(0, up - y) + Math.max(0, y + down - height) + Math.max(0, wide / 2 - x) + Math.max(0, x + wide / 2 - width);
  const place = (number) => {
    const edge = [...owner.keys()].filter((one) => owner[one] === number && (grid.beside(one).length < 4 || grid.beside(one).some((next) => owner[next] !== number)));
    const { far } = grid.spread(edge, (one) => (owner[one] === number ? 1 : 0));
    const deepest = far.reduce((most, distance) => Math.max(most, distance), 0);
    let best = { score: -Infinity };
    far.forEach((distance, one) => {
      if (distance < Math.min(deepest * 0.6, REALM.room)) return; // the steps only say which squares are worth a look, the straight way to the border counts
      const x = one % width;
      const y = wholeBelow(one / width);
      const overlap = overlapAt(x, y);
      const beyond = beyondMap(x, y);
      const loss = overlap * 0.08 + beyond * 2;
      if (REALM.wantedRoom - loss <= best.score) return; // it cannot be better, however wide the country is here
      let nearest = Infinity;
      for (const other of edge) {
        const across = (other % width) - x;
        const along = wholeBelow(other / width) - y;
        if (across * across + along * along < nearest) nearest = across * across + along * along;
      }
      const room = Math.sqrt(nearest);
      const score = Math.min(room, REALM.wantedRoom) - loss;
      if (score > best.score) best = { x, y, room, overlap, beyond, score };
    });
    taken.push(best);
    return best;
  };
  const numbers = places.map((_, number) => number).slice(1);
  const inOrder = [places.indexOf('isle'), ...numbers.filter((number) => places[number] !== 'isle')]; // ours comes before those who can move aside
  const found = Object.fromEntries(inOrder.map((number) => [number, place(number)]));
  return numbers.map((number) => found[number]);
}

function bordersOf(grid) {
  const borders = {};
  const coast = {};
  const size = {};
  grid.owner.forEach((number, place) => {
    if (number === OPEN_SEA) return;
    size[number] = (size[number] ?? 0) + 1;
    const beside = new Set(grid.beside(place).map((next) => grid.owner[next]).filter((other) => other !== number));
    beside.forEach((other) => {
      if (other === OPEN_SEA) coast[number] = (coast[number] ?? 0) + 1;
      else (borders[number] ??= {})[other] = (borders[number]?.[other] ?? 0) + 1;
    });
  });
  return { borders, coast, size };
}

// ---- what lies on it
// A river finds the easiest way from a spring in the north or the west to the sea. It goes around every castle.
function riversOf(grid, places, hearts, chance) {
  const { width, seed, owner } = grid;
  const seaside = [...owner.keys()].filter((place) => owner[place] === OPEN_SEA && place % width < REALM.isle.x - REALM.isle.wide);
  const isNearCastle = (x, y) => hearts.some((heart) => Math.abs(heart.x - x) < 13 && y > heart.y - 15 && y < heart.y + 12);
  const costOf = (place) => {
    const [x, y] = [place % width, Math.floor(place / width)];
    if (owner[place] === OPEN_SEA || owner[place] === places.indexOf('isle')) return 0;
    return 2 + Math.floor(wavesAt(seed + 5, x, y, 6) * 14) + (isNearCastle(x, y) ? 60 : 0);
  };
  const { from, far } = grid.spread(seaside, costOf);
  const springs = shuffledBy(chance, ['snow', 'hills', 'woods']).slice(0, 2).map((id) => hearts[places.indexOf(id) - 1]);
  return springs.map((heart) => {
    const side = heart.x > 40 ? 15 : -11;
    let place = clamp(heart.y + 4, 3, grid.height - 4) * width + clamp(heart.x + side, 3, width - 4);
    const river = [];
    while (place >= 0 && far[place] > 0) {
      river.push({ x: place % width, y: Math.floor(place / width) });
      place = from[place];
    }
    return river;
  }).filter((river) => river.length > 8);
}

const THINGS_OF_LAND = { // kind: how many of a thousand squares try to have one
  hill: { hill: 12, tree: 3 }, coast: { tree: 5 }, snow: { fir: 10 }, marsh: { pool: 9, tree: 3 }, forest: { tree: 20, fir: 9 }, sand: { dune: 11 }, field: { field: 4, tree: 5 },
};
const THING_NEEDS = { hill: 13, tree: 9, fir: 9, pool: 11, dune: 13, field: 13 }; // squares to the next thing

function thingsOf(grid, places, hearts, rivers) {
  const { width, height, seed, owner } = grid;
  const water = new Set(rivers.flat().map(({ x, y }) => y * width + x));
  const things = [];
  const isFree = (x, y, number, need) => {
    for (let dy = -4; dy <= 2; dy += 1) for (let dx = -4; dx <= 4; dx += 1) if (grid.at(x + dx, y + dy) !== number || water.has((y + dy) * width + x + dx)) return false;
    const heart = hearts[number - 1];
    if (Math.abs(heart.x - x) < 13 && y > heart.y - 15 && y < heart.y + 12) return false;
    return things.every((other) => Math.abs(other.x - x) + Math.abs(other.y - y) * 1.5 >= Math.max(need, THING_NEEDS[other.kind]));
  };
  for (let y = 6; y < height - 2; y += 1) {
    for (let x = 4; x < width - 4; x += 1) {
      const number = owner[y * width + x];
      if (number === OPEN_SEA) continue;
      const at = places[number];
      const wishes = THINGS_OF_LAND[at === OUR_COUNTRY ? 'field' : COUNTRIES[at].land];
      let luck = hashAt(seed + 7, x, y) * 1000 / 6; // most tries find no room
      const kind = Object.keys(wishes).find((one) => { luck -= wishes[one]; return luck < 0; });
      if (kind && isFree(x, y, number, THING_NEEDS[kind])) things.push({ kind, x, y, at });
    }
  }
  return things;
}

// ---- all together
function tryRealm(seed) {
  const chance = realmChance(seed);
  const grid = new RealmGrid(seed);
  const slots = shuffledBy(chance, REALM_SLOTS);
  const mainland = COUNTRY_IDS.filter((id) => id !== 'isle');
  const slotOf = oneForEach(shuffledBy(chance, mainland).map((id) => [id, slots.filter(({ fits }) => fits.includes(id))]));
  const places = [null, OUR_COUNTRY, ...mainland, 'isle'];
  const moved = ({ x, y }) => ({ x: x + Math.round((chance() * 2 - 1) * 7), y: y + Math.round((chance() * 2 - 1) * 4) });
  const starts = [OUR_SLOT, ...mainland.map((id) => slotOf[id])].map(moved);
  const { isLand } = landOf(grid, chance);
  growCountries(grid, isLand, starts, chance);
  const islandHeart = [...isLand.keys()].filter((place) => isLand[place] === 2);
  const middle = islandHeart[Math.floor(islandHeart.length / 2)];
  const { far } = grid.spread([middle], (place) => (isLand[place] === 2 ? 1 : 0));
  far.forEach((distance, place) => { if (distance >= 0) grid.owner[place] = places.indexOf('isle'); });

  const { borders, coast, size } = bordersOf(grid);
  const hasNeighbours = Object.keys(borders[1] ?? {}).length >= REALM.ourNeighbours && (coast[1] ?? 0) >= REALM.ourCoast;
  const isWide = hasNeighbours && places.every((id, number) => id === null || size[number] >= REALM.least);
  const hearts = isWide ? heartsOf(grid, places) : [];
  return { grid, places, hearts, borders, coast, size, chance, isGood: isWide && hearts.every(({ room, overlap, beyond }) => room >= REALM.room && overlap <= REALM.mostOverlap && beyond <= 1) };
}

// How strong every country is and what it is good at: { hills: { strength, perk } }. It comes from the seed as well, but not from the
// ground, so whoever only asks for this does not have to wait for a whole map.
function traitsOf(seed) {
  const chance = realmChance(seed + 77);
  const strengths = shuffledBy(chance, REALM.strengths);
  const perks = oneForEach(shuffledBy(chance, COUNTRY_IDS).map((id) => [id, shuffledBy(chance, COUNTRIES[id].fits)]));
  return Object.fromEntries(COUNTRY_IDS.map((id, i) => [id, { strength: strengths[i] + Math.round(chance() * 6) - 3, perk: perks[id] }]));
}

function makeRealm(seed) {
  let found = null;
  for (let turn = 0; turn < REALM.tries && !found?.isGood; turn += 1) found = tryRealm((seed + wholeTimes(turn, 7919)) >>> 0);
  const { grid, places, hearts, borders, coast, size, chance } = found;
  const traits = traitsOf(seed);
  const rivers = riversOf(grid, places, hearts, chance);
  const countries = Object.fromEntries(places.slice(1).map((id, i) => {
    const { x, y } = hearts[i];
    const next = Object.fromEntries(Object.entries(borders[i + 1] ?? {}).map(([number, squares]) => [places[number], squares]));
    return [id, { id, capital: { x, y }, size: size[i + 1], borders: next, hasCoast: (coast[i + 1] ?? 0) > 0, ...traits[id] }];
  }));
  return { seed, width: grid.width, height: grid.height, owner: grid.owner, places, countries, rivers, things: thingsOf(grid, places, hearts, rivers) };
}

// The id of the country on a square, 'ours', or null for the sea and beside the map.
function countryAt(realm, x, y) {
  if (x < 0 || y < 0 || x >= realm.width || y >= realm.height) return null;
  return realm.places[realm.owner[y * realm.width + x]];
}

// The ground on both sides of our border with a country. A battle will stand on it: { land, hill, tree, water }, the last three as
// numbers of things within some steps of the border. Nobody shares a border with the isle, so a battle with it is on our coast.
const BORDERLAND_REACH = 9;
function borderlandWith(realm, id) {
  const { countries: { [OUR_COUNTRY]: us, [id]: them }, things, rivers, width } = realm;
  const [ours, theirs] = [realm.places.indexOf(OUR_COUNTRY), realm.places.indexOf(id)];
  const isShared = Boolean(us.borders[id]);
  const line = [...realm.owner.keys()].filter((place) => realm.owner[place] === ours && [1, -1, width, -width].some((step) => realm.owner[place + step] === (isShared ? theirs : OPEN_SEA)));
  const isNear = ({ x, y }) => line.some((place) => Math.abs((place % width) - x) + Math.abs(Math.floor(place / width) - y) <= BORDERLAND_REACH);
  const count = (...kinds) => things.filter((thing) => kinds.includes(thing.kind) && isNear(thing)).length;
  return { land: isShared ? COUNTRIES[id].land : 'coast', isShared, hill: count('hill', 'dune'), tree: count('tree', 'fir'), water: count('pool') + rivers.filter((river) => river.some(isNear)).length, strength: them.strength };
}
