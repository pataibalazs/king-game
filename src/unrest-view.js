// The mood of the village, seen through the windows of the hall: 'calm', 'grumbling' or 'unrest'. A calm village looks as
// always. A grumbling one closes its shutters and puts up a few small signs. In an unrest people stand outside with signs
// and torches, and barrels block the road. Everything is small and pale like the town, and only the flames move.
const FLAME_SECONDS = 0.24; // how long one drawing of a flame is seen
const LIT_BY_TORCHES = 0.4; // how much of the colours can still be seen at night
const CLOTHES = ['red', 'blue', 'green', 'gold', 'purple', 'teal'];

const hasShutters = ({ kind }, mood) => kind === 'house' && mood !== 'calm';
const farColor = (color) => mixColors(color, HAZE, 0.22);

const UNREST_COLORS = {
  W: farColor(PALETTE.wood[1]), h: farColor(PALETTE.brown[2]), s: farColor(PALETTE.skin[3]),
  l: PALETTE.wood[4], v: PALETTE.wood[3], V: PALETTE.wood[2], i: PALETTE.wood[1], m: PALETTE.wood[0],
  p: PALETTE.white[3], q: PALETTE.white[1], r: PALETTE.red[2], k: PALETTE.red[1], o: PALETTE.gold[2], B: PALETTE.blue[2],
};
// Pictures on the signs, no words: a crossed coin, a cross face and an empty bowl.
const SIGN_ROWS = [
  ['ppppr', 'poorp', 'porop', 'proop', 'rpppq'],
  ['ppppp', 'pkpkp', 'ppppp', 'pkkkp', 'kpppk'],
  ['ppppp', 'ppppp', 'BBBBB', 'pBBBp', 'ppppq'],
];
const PERSON_ROWS = ['.h.', '.s.', 'ccc', 'ccd', '.c.', 'W.W'];
const BARREL_ROWS = ['.mmm.', 'vlvvV', 'iiiii', 'vlvvV', 'iiiii', '.vVV.'];
const FLAMES = [['.o.', 'oyo', 'oyo'], ['o..', 'oyo', 'oyo'], ['..o', 'oyo', 'oyo']];
const FLAME_COLORS = { o: PALETTE.orange[3], y: PALETTE.gold[4] };

const drawPicketSign = (layer, x, y, number) => layer.map(SIGN_ROWS[number % SIGN_ROWS.length], UNREST_COLORS, x, y);

function drawFarPerson(layer, x, ground, number) {
  const ramp = PALETTE[CLOTHES[number % CLOTHES.length]];
  const colors = { ...UNREST_COLORS, c: farColor(ramp[3]), d: farColor(ramp[2]) };
  layer.map(PERSON_ROWS, colors, x - 1, ground - PERSON_ROWS.length);
}

// Two barrels with a plank between them block the road.
function drawRoadBlock(layer, x, ground) {
  const top = ground - BARREL_ROWS.length;
  layer.rect(x - 2, top + 2, 4, 2, UNREST_COLORS.l);
  layer.rect(x - 2, top + 3, 4, 1, UNREST_COLORS.V);
  [x - 7, x + 2].forEach((left) => layer.map(BARREL_ROWS, UNREST_COLORS, left, top));
}

// Everything that can stand outside. "box" is its room around the middle of its feet: { left, right, height }, "flame" is
// where a fire burns.
const OUTSIDE_THINGS = {
  sign: {
    box: { left: -2, right: 2, height: 8 },
    draw(layer, x, ground, number) {
      layer.rect(x, ground - 3, 1, 3, UNREST_COLORS.W);
      drawPicketSign(layer, x - 2, ground - 8, number);
    },
  },
  protester: {
    box: { left: -1, right: 4, height: 12 },
    draw(layer, x, ground, number) {
      drawFarPerson(layer, x, ground, number);
      layer.rect(x + 2, ground - 7, 1, 5, UNREST_COLORS.W);
      drawPicketSign(layer, x, ground - 12, number);
    },
  },
  torchbearer: {
    box: { left: -1, right: 3, height: 9 },
    flame: { x: 2, height: 6 },
    draw(layer, x, ground, number) {
      drawFarPerson(layer, x, ground, number);
      layer.rect(x + 2, ground - 6, 1, 4, UNREST_COLORS.W);
    },
  },
  torch: {
    box: { left: -1, right: 1, height: 6 },
    flame: { x: 0, height: 3 },
    draw: (layer, x, ground) => layer.rect(x, ground - 3, 1, 3, UNREST_COLORS.W),
  },
  barricade: {
    box: { left: -7, right: 6, height: 12 },
    draw(layer, x, ground) {
      drawRoadBlock(layer, x, ground);
      layer.map(BARREL_ROWS, UNREST_COLORS, x + 2, ground - 2 * BARREL_ROWS.length);
    },
  },
  lowBarricade: { box: { left: -7, right: 6, height: 6 }, draw: drawRoadBlock },
};

// Where things may stand, for every window from the left to the right: [thing, x, the row under the feet]. The first ones
// that find room are taken, "most" of them. The places in front are the best ones, but a lion, a statue or a pumpkin may
// be there already; the last places of each window are always free.
const GRUMBLING_PLACES = [
  { most: 1, places: [['sign', 14, 58]] },
  { most: 1, places: [['sign', 76, 68], ['sign', 89, 62]] },
  { most: 1, places: [['sign', 107, 68]] },
  { most: 1, places: [['sign', 154, 67], ['sign', 155, 62]] },
  { most: 1, places: [['sign', 175, 67], ['sign', 174, 58]] },
];
const UNREST_PLACES = [
  { most: 1, places: [['torchbearer', 13, 58]] },
  { most: 3, places: [['protester', 74, 69], ['torchbearer', 85, 69], ['protester', 88, 62], ['torch', 75, 60]] },
  { most: 3, places: [['barricade', 115, 69], ['lowBarricade', 115, 69], ['lowBarricade', 115, 66], ['torch', 106, 69], ['torch', 106, 66], ['torch', 123, 69], ['torch', 123, 66]] },
  { most: 3, places: [['torchbearer', 141, 69], ['protester', 152, 69], ['torchbearer', 155, 62], ['torch', 140, 62]] },
  { most: 3, places: [['protester', 173, 69], ['torchbearer', 185, 69], ['sign', 175, 58], ['torchbearer', 187, 59]] },
];
const PLACES_OF_MOOD = { calm: [], grumbling: GRUMBLING_PLACES, unrest: UNREST_PLACES };

function boxOf([kind, x, ground]) {
  const { left, right, height } = OUTSIDE_THINGS[kind].box;
  return { left: x + left, right: x + right + 1, top: ground - height, bottom: ground };
}
const isTouching = (one, other) => one.left < other.right && other.left < one.right && one.top < other.bottom && other.top < one.bottom;

// Nothing stands on a roof, and only somebody whose feet are lower than a house hides a piece of its wall.
function isInFrontOf(box, building) {
  const ground = groundOf(building);
  const reach = building.kind === 'castle' ? 9 : 3;
  const height = { house: 7, church: 12, castle: 16 }[building.kind];
  const roof = { left: building.x - reach, right: building.x + reach + 1, top: ground - height, bottom: ground - 4 };
  const wall = { ...roof, top: ground - 4, bottom: ground };
  if (isTouching(box, roof)) return false;
  return !isTouching(box, wall) || box.bottom > ground;
}

// Is there already something in this part of a layer? The guests have filled the meadow with their gifts.
function isEmptyIn(layer, { left, right, top, bottom }) {
  const { data } = layer.context.getImageData(left, top, right - left, bottom - top);
  return !data.some((value, i) => i % 4 === 3 && value > 0);
}

// Returns the things that stand outside: [[kind, x, ground], …].
function outsideThings(mood, buildings, giftsView) {
  const chosen = [];
  const hasRoom = (thing) => {
    const box = boxOf(thing);
    const isFree = chosen.every((other) => !isTouching(box, boxOf(other)));
    const isBesideHouses = buildings.every((building) => isInFrontOf(box, building));
    const isBesideGifts = !giftsView || isEmptyIn(giftsView, box);
    return isFree && isBesideHouses && isBesideGifts;
  };
  PLACES_OF_MOOD[mood].forEach(({ most, places }) => {
    let count = 0;
    places.forEach((thing) => {
      if (count === most || !hasRoom(thing)) return;
      chosen.push(thing);
      count += 1;
    });
  });
  return chosen;
}

// A closed shutter in the window of a house.
function drawShutter(layer, building) {
  const { x } = building;
  const ground = groundOf(building);
  layer.rect(x + 1, ground - 4, 2, 3, FAR.wood[1]);
  layer.rect(x + 1, ground - 3, 2, 1, FAR.wood[2]);
}

// What the bad mood puts outside. It is drawn once, and again when the town, the gifts or the mood are new.
class VillageUnrest {
  constructor() {
    this.things = [];
    this.isQuiet = true;
    this.layer = null;
    this.reasons = [];
  }

  // homes: the buildings that stand already; the others are still rising.
  renew(mood, buildings, homes, giftsView) {
    const reasons = [mood, buildings, homes.length, giftsView];
    const isKnown = reasons.every((reason, i) => reason === this.reasons[i]);
    if (this.layer && isKnown) return;
    this.reasons = reasons;
    this.isQuiet = mood === 'calm';
    this.things = outsideThings(mood, buildings, giftsView);
    this.layer = new PixelLayer(VIEW.width, VIEW.height);
    homes.filter((home) => hasShutters(home, mood)).forEach((home) => drawShutter(this.layer, home));
    this.things.forEach(([kind, x, ground], i) => OUTSIDE_THINGS[kind].draw(this.layer, x, ground, i));
    tintLayer(this.layer, TINT.view);
  }

  get flames() {
    return this.things.flatMap(([kind, x, ground]) => {
      const { flame } = OUTSIDE_THINGS[kind];
      return flame ? [{ x: x + flame.x, y: ground - flame.height }] : [];
    });
  }

  draw(painter, time) {
    if (this.isQuiet) return;
    painter.stampRows(this.layer, VIEW_ROWS.first, VIEW_ROWS.count);
    this.drawFlames(painter, time);
  }

  drawFlames(painter, time) {
    this.flames.forEach(({ x, y }, i) => {
      const moment = wantsLessMotion.matches ? 0 : Math.floor(time / FLAME_SECONDS) + i;
      const rows = FLAMES[moment % FLAMES.length];
      rows.forEach((row, up) => [...row].forEach((letter, across) => {
        const color = FLAME_COLORS[letter];
        if (color) painter.rect(x - 1 + across, y - 3 + up, 1, 1, color);
      }));
    });
  }

  // In the dark the fires glow, and the people around them can still be seen.
  drawNight(painter, brightness, time) {
    if (this.flames.length === 0) return;
    painter.faded(brightness * LIT_BY_TORCHES, () => painter.stampRows(this.layer, VIEW_ROWS.first, VIEW_ROWS.count));
    painter.faded(brightness, () => {
      this.flames.forEach(({ x, y }) => {
        painter.rect(x - 4, y - 4, 9, 7, LAMP.glow);
        painter.rect(x - 2, y - 5, 5, 9, LAMP.glow);
      });
      this.drawFlames(painter, time);
    });
  }
}
