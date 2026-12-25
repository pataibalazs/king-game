// The side "The neighbours" of the map: the countries with their borders, a small castle in each of them, and the card under the
// picture that tells who rules there and what he thinks of us. Where everything lies comes from realm/map-maker.js, the numbers and
// the words from realm/relations.js. Nothing is decided here.
const SMALL_CASTLE = { width: 23, height: 21, x: 11, y: 19 }; // the paper for one castle; (x, y) is the middle of its foot
const CASTLE_SPOT = { width: 26, height: 20 }; // where it can be tapped, besides the whole country
const FOOT_BELOW = 4; // squares from the middle of a country to the foot of its castle

const OUR_COLORS = [PALETTE.red[1], PALETTE.red[2], PALETTE.gold[3]];
const countryColors = (id) => (id === OUR_COUNTRY ? OUR_COLORS : COUNTRIES[id].colors);

// ---- the ground: two or three tones of each land, as on the other sides of the map
const GROUND_OF_LAND = (() => {
  const { grass, green, leaf, gold, plaster, dirt } = PALETTE;
  return {
    field: [grass[2], grass[3]], hill: [mixColors(grass[2], leaf[2], 0.35), mixColors(grass[3], leaf[3], 0.3)], forest: [mixColors(green[1], leaf[1], 0.5), mixColors(green[2], leaf[1], 0.5)],
    snow: [SNOW[2], SNOW[3], SNOW[4]], marsh: [mixColors(green[1], dirt[3], 0.4), mixColors(green[2], dirt[4], 0.35)], sand: [mixColors(gold[3], plaster[3], 0.6), mixColors(gold[4], plaster[4], 0.55)], coast: [grass[2], grass[3]],
  };
})();
const landOfCountry = (id) => (id === OUR_COUNTRY ? 'field' : COUNTRIES[id].land);

// Squares from the nearest square that is not of the same country: 1 at the border, up to "most".
function edgesOf(realm, most = 4) {
  const { owner, width } = realm;
  const far = new Uint8Array(owner.length);
  const isOutside = (place, x, step) => {
    const other = place + step;
    if ((step === 1 && x === width - 1) || (step === -1 && x === 0) || other < 0 || other >= owner.length) return null; // the frame is no border
    return other;
  };
  for (let round = 1; round <= most; round += 1) {
    for (let place = 0; place < owner.length; place += 1) {
      if (far[place]) continue;
      const beside = [1, -1, width, -width].map((step) => isOutside(place, place % width, step)).filter((other) => other !== null);
      if (beside.some((other) => (round === 1 ? owner[other] !== owner[place] : far[other] === round - 1))) far[place] = round;
    }
  }
  return far;
}

function drawCountries(layer, realm, edges) {
  const { owner, width, places } = realm;
  const { blue, plaster } = PALETTE;
  for (let place = 0; place < owner.length; place += 1) {
    const [x, y] = [place % width, Math.floor(place / width)];
    const id = places[owner[place]];
    const light = 0.5 + 0.3 * Math.sin(x / 13 + y / 7) + 0.2 * Math.sin(y / 5 - x / 19 + 2); // only light: a square more or less is no other map
    if (id === null) {
      layer.dot(x, y, edges[place] === 1 ? '#ffffff' : edges[place] === 2 ? blue[4] : toneAt([blue[3], blue[2]], 0.35 + light * 0.3, x, y, 0.8));
      continue;
    }
    const [dark, middle] = countryColors(id);
    const beside = [place + 1, place - 1, place + width, place - width].map((other) => places[owner[other]]);
    const isShore = edges[place] === 1 && beside.includes(null);
    const isLine = edges[place] === 1 && beside.some((other) => other && other !== id);
    let color = toneAt(GROUND_OF_LAND[landOfCountry(id)], light, x, y, 0.6);
    if (edges[place] === 3) color = mixColors(color, middle, ditherAt(x, y) > 0 ? 0.7 : 0.25);
    if (edges[place] === 2) color = isShore ? color : middle;
    if (isShore) color = plaster[4];
    if (isLine) color = owner[place] > Math.min(...[place + 1, place - 1, place + width, place - width].map((other) => owner[other] || 99)) ? OUTLINE : dark;
    layer.dot(x, y, color);
  }
}

// ---- what stands on it
const THING_DRAWINGS = {
  tree: (part, x, y) => drawMapTree(part, x, y, 0.6),
  fir: drawMapFir,
  hill(part, x, y) {
    const { grass, leaf } = PALETTE;
    [[4, 5], [7, 4], [9, 3], [10, 2], [11, 1]].forEach(([wide, up]) => part.rect(x - Math.floor(wide / 2), y - up, wide, 1, grass[3]));
    [[4, 5, -2], [3, 4, -3], [2, 3, -4]].forEach(([wide, up, left]) => part.rect(x + left, y - up, wide, 1, grass[4]));
    [[1, 4, 3], [2, 3, 3], [3, 2, 2], [4, 1, 2]].forEach(([wide, up, left]) => part.rect(x + left, y - up, wide, 1, leaf[2]));
  },
};
const FLAT_THINGS = { // without an outline: they lie in the ground
  pool(layer, x, y) {
    const { blue, green } = PALETTE;
    layer.rect(x - 4, y - 2, 8, 3, green[1]);
    layer.rect(x - 3, y - 2, 6, 2, blue[2]);
    layer.rect(x - 2, y - 2, 3, 1, blue[3]);
  },
  dune(layer, x, y) {
    const { gold, orange } = PALETTE;
    [[3, 4, -1], [6, 3, -2], [8, 2, -4], [10, 1, -5]].forEach(([wide, up, left]) => layer.rect(x + left, y - up, wide, 1, gold[4]));
    [[1, 4, 2], [2, 3, 3], [4, 2, 3], [5, 1, 4]].forEach(([wide, up, left]) => layer.rect(x + left, y - up, wide, 1, mixColors(gold[2], orange[2], 0.3)));
  },
  field(layer, x, y) {
    const ramp = (x + y) % 2 ? PALETTE.gold : PALETTE.leaf;
    layer.rect(x - 4, y - 5, 9, 6, ramp[3]);
    [0, 2, 4].forEach((row) => layer.rect(x - 4, y - 5 + row, 9, 1, ramp[2]));
  },
};

// A field that a battle has won: dark rows with potatoes, and a small flag of ours, so that everybody can see it.
const NEW_FIELD = { width: 9, height: 5, apart: 12, fromCastle: 13 };
function drawNewField(layer, x, y) {
  const { dirt, leaf, wood, red } = PALETTE;
  layer.rect(x - 1, y - 1, NEW_FIELD.width + 2, NEW_FIELD.height + 2, OUTLINE);
  layer.rect(x, y, NEW_FIELD.width, NEW_FIELD.height, dirt[3]);
  [1, 3].forEach((row) => {
    layer.rect(x, y + row, NEW_FIELD.width, 1, dirt[2]);
    for (let i = row % 4 === 1 ? 0 : 1; i < NEW_FIELD.width; i += 2) layer.rect(x + i, y + row - 1, 1, 1, leaf[3]);
  });
  layer.rect(x + NEW_FIELD.width - 1, y - 5, 1, 6, wood[1]);
  layer.rect(x + NEW_FIELD.width - 4, y - 5, 3, 2, red[3]);
}

// ---- the castles, seen from far away
const SMALL_CASTLES = (() => {
  const { stone, wood, gold, green, leaf, blue, rose, purple, plaster, red, orange, brown, roof, grass } = PALETTE;
  const tower = (part, x, y, wide, tall, walls, [roofLight, roofDark], high = 4) => {
    part.rect(x, y - tall, wide, tall, walls[1]);
    part.rect(x + wide - 1, y - tall, 1, tall, walls[0]);
    for (let row = 0; row < high; row += 1) {
      const width = Math.max(1, Math.round((wide + 2) * ((row + 1) / high)));
      const left = x - 1 + Math.floor((wide + 2 - width) / 2);
      part.rect(left, y - tall - high + row, width, 1, roofLight);
      if (width > 1) part.rect(left + width - 1, y - tall - high + row, 1, 1, roofDark);
    }
  };
  return {
    [OUR_COUNTRY](part, x, y) {
      const walls = [stone[2], stone[4]];
      part.rect(x - 7, y - 6, 15, 6, stone[4]);
      [-6, -3, 3, 6].forEach((left) => part.rect(x + left, y - 7, 1, 1, stone[4]));
      tower(part, x - 9, y, 4, 9, walls, [blue[3], blue[1]]);
      tower(part, x + 6, y, 4, 9, walls, [blue[3], blue[1]]);
      tower(part, x - 2, y - 4, 5, 7, walls, [roof[3], roof[1]], 4);
      part.rect(x - 1, y - 4, 3, 4, wood[1]);
      part.rect(x, y - 9, 1, 2, gold[4]);
      [-8, 7].forEach((left) => part.rect(x + left, y - 7, 1, 2, gold[4]));
    },
    // on a round hill, because he always looks for a better one
    hills(part, x, y) {
      [[20, 1], [18, 2], [15, 3], [11, 4]].forEach(([wide, up]) => part.rect(x - Math.floor(wide / 2), y - up, wide, 1, grass[up > 2 ? 4 : 3]));
      const walls = [stone[2], stone[4]];
      part.rect(x - 5, y - 9, 11, 5, stone[4]);
      tower(part, x - 7, y - 4, 4, 8, walls, [green[3], green[1]]);
      tower(part, x + 4, y - 4, 4, 9, walls, [green[3], green[1]]);
      part.rect(x - 1, y - 7, 3, 3, wood[1]);
      part.rect(x - 6, y - 10, 1, 2, gold[4]);
    },
    snow(part, x, y) {
      const ice = [blue[3], '#c9eef8'];
      part.rect(x - 7, y - 6, 15, 6, '#c9eef8');
      tower(part, x - 9, y, 4, 9, ice, ['#ffffff', blue[4]]);
      tower(part, x + 6, y, 4, 8, ice, ['#ffffff', blue[4]]);
      tower(part, x - 2, y - 3, 5, 8, ice, ['#ffffff', blue[4]], 5);
      part.rect(x - 1, y - 4, 3, 4, blue[1]);
      part.rect(x, y - 9, 1, 2, purple[1]);
      part.rect(x - 9, y - 1, 19, 1, '#ffffff');
    },
    isle(part, x, y) {
      part.rect(x - 6, y - 6, 13, 6, plaster[4]);
      part.rect(x + 5, y - 6, 2, 6, plaster[2]);
      part.rect(x - 2, y - 10, 5, 5, plaster[4]);
      part.blob(x + 0.5, y - 11, 3.4, 3.2, gold, 0.1);
      [-5, 6].forEach((left) => part.blob(x + left, y - 7, 2.2, 2.2, rose, 0.1));
      part.rect(x - 1, y - 4, 3, 4, blue[2]);
      part.rect(x - 9, y - 8, 1, 8, wood[3]); // a palm
      part.map(['.ll.ll.', 'lggggdd', 'l.gdg.d', '...d...'], { l: leaf[4], g: leaf[3], d: leaf[2] }, x - 12, y - 11);
    },
    // crooked, and on stilts
    marsh(part, x, y) {
      const grey = [stone[1], mixColors(stone[3], green[3], 0.35)];
      [-7, -2, 3, 7].forEach((left) => part.rect(x + left, y - 3, 1, 3, wood[1]));
      part.rect(x - 9, y - 4, 19, 1, wood[3]);
      part.rect(x - 6, y - 9, 12, 5, grey[1]);
      tower(part, x - 8, y - 4, 5, 8, grey, [purple[3], purple[1]], 5);
      tower(part, x + 4, y - 4, 4, 6, grey, [purple[3], purple[1]], 4);
      part.rect(x - 6, y - 10, 1, 2, gold[4]);
      part.rect(x + 5, y - 8, 1, 2, gold[4]);
      part.rect(x - 1, y - 7, 3, 3, wood[1]);
    },
    // a house in an old oak
    woods(part, x, y) {
      part.rect(x - 2, y - 9, 5, 9, wood[2]);
      part.rect(x - 2, y - 9, 2, 9, wood[3]);
      part.rect(x - 4, y - 1, 9, 1, wood[1]);
      part.blob(x - 5, y - 11, 4.6, 4, leaf, 0.02);
      part.blob(x + 6, y - 11, 4.6, 4, leaf, -0.08);
      part.blob(x + 0.5, y - 14, 5.6, 4, leaf, 0.1);
      part.rect(x - 4, y - 11, 9, 4, wood[4]);
      part.rect(x - 5, y - 12, 11, 1, orange[2]);
      part.rect(x - 4, y - 13, 9, 1, orange[3]);
      [-3, 2].forEach((left) => part.rect(x + left, y - 10, 2, 2, gold[4]));
      part.rect(x, y - 3, 1, 3, brown[1]);
    },
    // steps of clay with a gate of gold
    dunes(part, x, y) {
      const clay = [orange[2], mixColors(gold[3], orange[4], 0.4)];
      [[19, 4, 0], [13, 4, 4], [7, 4, 8]].forEach(([wide, tall, up]) => {
        part.rect(x - Math.floor(wide / 2), y - up - tall, wide, tall, clay[1]);
        part.rect(x + Math.floor(wide / 2) - 1, y - up - tall, 2, tall, clay[0]);
        part.rect(x - Math.floor(wide / 2), y - up - tall, wide, 1, gold[4]);
      });
      part.rect(x - 2, y - 5, 5, 5, gold[3]);
      part.rect(x - 1, y - 4, 3, 4, brown[0]);
      part.rect(x, y - 10, 1, 2, brown[0]);
      [-8, 8].forEach((left) => part.rect(x + left, y - 7, 1, 3, red[3]));
    },
  };
})();

// Where the flag stands: steps to the right of the middle of the castle, and up from its foot to the roof.
const FLAG_STANDS = { [OUR_COUNTRY]: [0, 15], hills: [-5, 16], snow: [0, 16], isle: [0, 14], marsh: [5, 14], woods: [1, 16], dunes: [0, 12] };

const BOAT_ROWS = ['...m...', '.wwm...', 'wwwmww.', 'wrwmwww', 'wwwmsss', 'bbbbbbb', '.ddddd.'];
const SHEEP_ROWS = [['...www', 'kkwwww', 'kkwwss', '..k.k.'], ['..wwww', '..wwww', 'kkwwss', 'kkk.k.']]; // looks, eats

class CountrySide extends MapSide {
  constructor() {
    super();
    this.name = 'neighbours';
    this.realm = countries.realm;
    this.edges = edgesOf(this.realm);
    this.chosen = null;
    this.land = this.drawLand();
    this.castles = Object.fromEntries(Object.entries(SMALL_CASTLES).map(([id, draw]) => {
      const castle = outlinedThing(SMALL_CASTLE.width, SMALL_CASTLE.height, (part) => draw(part, SMALL_CASTLE.x, SMALL_CASTLE.y));
      return [id, castle];
    }));
    const { white, black, red, wood } = PALETTE;
    this.boat = outlinedThing(9, 9, (part) => part.map(BOAT_ROWS, { w: white[4], s: white[2], r: red[3], m: wood[1], b: wood[3], d: wood[2] }, 1, 1));
    this.sheep = SHEEP_ROWS.map((rows) => outlinedThing(8, 6, (part) => part.map(rows, { w: white[4], s: white[2], k: black[1] }, 1, 1)));
    this.fieldSpots = {}; // id -> where its fields lie, when a battle has won some
    this.borders = Object.fromEntries(this.realm.places.slice(1).map((id, i) => [id, this.borderOf(i + 1)]));
  }

  drawLand() {
    const { realm, edges } = this;
    const land = new PixelLayer(MAP_SIZE.width, MAP_SIZE.height);
    drawCountries(land, realm, edges);
    const { blue } = PALETTE;
    realm.rivers.forEach((river) => river.forEach(({ x, y }, i) => {
      land.rect(x, y, 2, 1, blue[3]);
      if (i % 5 < 2) land.dot(x, y, blue[4]);
    }));
    const drawn = [...realm.things].sort((one, other) => one.y - other.y);
    drawn.filter(({ kind }) => kind in FLAT_THINGS).forEach(({ kind, x, y }) => FLAT_THINGS[kind](land, x, y));
    land.outlined((part) => drawn.filter(({ kind }) => kind in THING_DRAWINGS).forEach(({ kind, x, y }) => THING_DRAWINGS[kind](part, x, y)));
    return land;
  }

  // The squares along the edge of a country, to light it up.
  borderOf(number) {
    const { owner, width } = this.realm;
    return [...owner.keys()].filter((place) => owner[place] === number && this.edges[place] <= 2 && this.edges[place] > 0).map((place) => ({ x: place % width, y: Math.floor(place / width), isOuter: this.edges[place] === 1 }));
  }

  // Places for the fields that we win from a country: on our side, as near to it as possible, not on each other, not at the castle
  // and not under its name.
  // The isle has no border with us, so its fields lie at the sea.
  spotsFor(id) {
    const { owner, width, places, countries: { [OUR_COUNTRY]: { capital } } } = this.realm;
    const [ours, theirs] = [places.indexOf(OUR_COUNTRY), places.indexOf(id)];
    const all = [...owner.keys()].map((place) => ({ x: place % width, y: Math.floor(place / width), of: owner[place] }));
    const beside = all.filter(({ of }) => of === theirs);
    const isInside = ({ x, y }) => [[-1, -5], [NEW_FIELD.width, -5], [-1, NEW_FIELD.height], [NEW_FIELD.width, NEW_FIELD.height]].every(([right, down]) => countryAt(this.realm, x + right, y + down) === OUR_COUNTRY);
    const farFrom = (one, other) => Math.max(Math.abs(one.x - other.x), 1.6 * Math.abs(one.y - other.y));
    const isUnderName = ({ x, y }) => Math.abs(x + 4 - capital.x) < 12 && y > capital.y - 5 && y < capital.y + 16;
    const free = all.filter((spot) => spot.of === ours && isInside(spot) && !isUnderName(spot) && farFrom({ x: spot.x + 4, y: spot.y + 2 }, capital) >= NEW_FIELD.fromCastle)
      .map((spot) => ({ ...spot, far: Math.min(...beside.map((other) => farFrom(spot, other))) })).sort((one, other) => one.far - other.far || one.y - other.y || one.x - other.x);
    const taken = Object.values(this.fieldSpots).flat();
    const spots = [];
    free.forEach((spot) => { if (spots.length < 3 && [...taken, ...spots].every((other) => farFrom(spot, other) >= NEW_FIELD.apart)) spots.push(spot); });
    return spots;
  }

  drawNewFields() {
    Object.entries(kingdom.part('war').land).filter(([, count]) => count > 0).forEach(([id, count]) => {
      this.fieldSpots[id] ??= this.spotsFor(id);
      this.fieldSpots[id].slice(0, count).forEach(({ x, y }) => drawNewField(this.picture, x, y));
    });
  }

  // Where the names stand and the castles can be tapped, see buildSide() in places.js.
  get spots() {
    return Object.fromEntries(Object.values(this.realm.countries).map(({ id, capital: { x, y } }) => [id, { x, y: y + FOOT_BELOW, ...CASTLE_SPOT }]));
  }

  draw() {
    const { picture, realm } = this;
    picture.stamp(this.land);
    this.drawSea();
    this.drawNewFields();
    this.lightUp(this.chosen, PALETTE.gold[4], '#ffffff');
    if (countries.enemy) this.lightUp(countries.enemy, PALETTE.red[4], PALETTE.red[2]);
    this.drawSheep();
    const castles = Object.values(realm.countries).sort((one, other) => one.capital.y - other.capital.y);
    castles.forEach(({ id, capital: { x, y } }, i) => {
      const [left, top] = [x - SMALL_CASTLE.x, y + FOOT_BELOW - SMALL_CASTLE.y - this.liftOf(id)];
      const [dark, middle, light] = countryColors(id);
      const [right, up] = FLAG_STANDS[id];
      picture.stamp(this.castles[id], left, top);
      this.drawFlag(x + right, y + FOOT_BELOW - up - this.liftOf(id), id === OUR_COUNTRY ? [PALETTE.gold[3], PALETTE.red[3]] : [middle, id === 'snow' ? dark : light], 5 + i * 0.6);
    });
    this.drawSnowflakes();
  }

  lightUp(id, inner, outer) {
    if (!id) return;
    this.borders[id].forEach(({ x, y, isOuter }) => this.picture.rect(x, y, 1, 1, isOuter ? outer : inner));
  }

  drawSea() {
    const { picture, time, realm } = this;
    for (let i = 0; i < 26; i += 1) {
      const x = 122 + Math.floor(noiseAt(i, 1) * 54);
      const y = 3 + Math.floor(noiseAt(i, 2) * 74);
      if (Math.floor(time * 1.2 + i * 0.7) % 5 > 2 || [0, 4].some((right) => countryAt(realm, x + right, y) !== null)) continue;
      picture.rect(x + (Math.floor(time * 1.2 + i) % 2), y, 3, 1, i % 3 ? PALETTE.blue[4] : '#ffffff');
    }
    const y = 72 + (Math.floor(time * 1.4) % 2);
    const x = 170 - 22 * smooth(Math.abs(1 - ((time / 14) % 2)));
    if (countryAt(realm, Math.round(x), y) === null && countryAt(realm, Math.round(x) + 9, y - 6) === null) picture.stamp(this.boat, x, y - 6);
  }

  drawSheep() {
    const { x, y } = this.realm.countries.hills.capital;
    [[-13, 7, 0], [12, 9, 2], [14, -3, 4]].forEach(([right, down, seed]) => {
      if (['hills'].includes(countryAt(this.realm, x + right + 3, y + down - 2))) this.picture.stamp(this.sheep[Math.floor(this.time * 0.6 + seed) % 3 === 0 ? 1 : 0], x + right, y + down - 5);
    });
  }

  drawSnowflakes() {
    const { x: middle, y: center } = this.realm.countries.snow.capital;
    for (let i = 0; i < 22; i += 1) {
      const y = Math.floor(center - 22 + ((noiseAt(i, 2) * 44 + this.time * (3 + (i % 3))) % 44));
      const x = Math.floor(middle - 32 + noiseAt(i, 1) * 64 + 2 * Math.sin(this.time * 0.8 + i));
      if (countryAt(this.realm, x, y) === 'snow') this.picture.rect(x, y, 1, 1, '#ffffff');
    }
  }
}

// ---- the card under the picture
class CountryCard {
  constructor({ onVisit, onChoose }) {
    Object.assign(this, { onVisit, onChoose });
    this.root = document.createElement('section');
    this.root.className = 'country-card';
    this.root.setAttribute('aria-live', 'polite');
    this.chosen = null;
  }

  // Before he has touched anything: the enemy, or whoever feels the most for us.
  get first() {
    return countries.enemy ?? [...COUNTRY_IDS].sort((one, other) => Math.abs(countries.relation[other]) - Math.abs(countries.relation[one]))[0];
  }

  get current() {
    return this.chosen ?? this.first;
  }

  choose(id) {
    this.chosen = id;
    this.onChoose(id);
    this.render();
  }

  // The words on the map under a castle: the name, and the state as a word on its colour.
  labelOf(id) {
    if (id === OUR_COUNTRY) return { name: 'You', state: null };
    return { name: COUNTRIES[id].short, state: countries.stateOf(id) };
  }

  render() {
    const id = this.current;
    this.root.replaceChildren(...(id === OUR_COUNTRY ? this.ours() : this.theirs(id)));
  }

  part(tag, className, text = '') {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    return element;
  }

  portrait(id) {
    const bust = roundTable.drawRuler(id, { mood: countries.heartsOf(id) >= 2 ? 'happy' : countries.relation[id] <= -35 ? 'grim' : 'calm' }).canvas;
    bust.className = 'country-face';
    bust.setAttribute('role', 'img');
    bust.setAttribute('aria-label', COUNTRIES[id].ruler);
    return bust;
  }

  // A bar from -100 to +100 with the middle marked. The number and the word stand beside it, so nobody needs the colour.
  meter(id) {
    const points = countries.relation[id];
    const state = countries.stateOf(id);
    const row = this.part('p', 'country-meter');
    const word = this.part('b', 'country-state', state.word);
    word.style.setProperty('--state', state.color);
    const bar = this.part('span', 'country-bar');
    bar.setAttribute('aria-hidden', 'true');
    const mark = this.part('i', 'country-mark');
    mark.style.setProperty('--at', `${(points + 100) / 2}%`);
    mark.style.setProperty('--state', state.color);
    bar.append(mark);
    row.append(word, bar, this.part('span', 'country-points', points > 0 ? `+${points}` : String(points).replace('-', '−')));
    return row;
  }

  theirs(id) {
    const { title, ruler, was } = COUNTRIES[id];
    const perk = countries.perkOf(id);
    const who = this.part('div', 'country-who');
    const names = this.part('div', 'country-names');
    names.append(this.part('h3', '', title), this.part('p', 'country-ruler', ruler));
    who.append(names, this.part('p', 'country-was', was), this.meter(id));
    const good = this.part('div', 'country-good');
    const war = countries.wars[id];
    good.append(this.part('b', '', perk.title), ...(war ? [] : [this.part('p', '', perk.about)]), this.part('p', 'country-army', `${armyWord(countries.traits[id].strength)}.${war ? ` At war about ${war.reason}. ${kingdom.part('war').word}` : ''}`));
    const memory = this.part('div', 'country-memory');
    const lines = countries.history[id].slice(0, 3);
    const list = this.part('ul', '');
    list.append(...(lines.length > 0 ? lines.map(({ by, why }) => this.part('li', by < 0 ? 'is-bad' : by > 0 ? 'is-good' : '', `${by > 0 ? `+${by} ` : by < 0 ? `−${-by} ` : ''}${why}`)) : [this.part('li', '', 'Nothing yet.')]));
    memory.append(this.part('b', '', 'What they remember'), list);
    const parts = [this.portrait(id), who, good, memory];
    if (kingdom.part('neighbours').hasCourt(id)) parts.push(evenings.canGoOut ? this.visitButton(id) : this.part('p', 'country-later', `You can visit ${evenings.when.toLowerCase()}.`));
    return parts;
  }

  visitButton(id) {
    const button = this.part('button', 'answer accept country-visit');
    button.type = 'button';
    button.append(this.part('span', 'face', 'Visit'));
    button.setAttribute('aria-label', `Visit ${COUNTRIES[id].ruler}`);
    button.addEventListener('click', () => this.onVisit(id));
    return button;
  }

  ours() {
    const borders = Object.keys(countries.realm.countries[OUR_COUNTRY].borders);
    const allies = Object.keys(countries.pacts);
    const namesOf = (ids) => ids.map((id) => COUNTRIES[id].title).join(', ');
    const who = this.part('div', 'country-who');
    who.append(this.part('h3', '', 'Your kingdom'), this.part('p', 'country-ruler', `Borders: ${namesOf(borders)}.`));
    const good = this.part('div', 'country-good');
    good.append(this.part('b', '', 'Allies'), this.part('p', '', allies.length > 0 ? `${namesOf(allies)}.` : 'None yet.'));
    const war = this.part('div', 'country-memory');
    war.append(this.part('b', '', 'War'), this.part('p', '', countries.enemy ? `With ${COUNTRIES[countries.enemy].title}. ${kingdom.part('war').word}` : 'With nobody.'));
    return [who, good, war];
  }
}
