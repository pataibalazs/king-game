// The inn by the gate: a game of pairs with the faces of the guests. The fewer turns, the more guests stay.
const INN_PAIRS = 6;
// A good round is worth about as much as one ordinary answer in the hall. The turns are those of a game with six pairs.
const INN_REWARDS = [{ turns: 10, people: 3 }, { turns: 14, people: 2 }, { turns: Infinity, people: 1 }];
const INN_FIRE = { x: 27, base: 75, half: 17, top: 45 }; // the mouth of the fireplace
const INN_TABLE = { left: 54, right: 126, y: 91 };
const INN_SEATS = [{ x: 66, flipped: false }, { x: 88, flipped: false }, { x: 114, flipped: true }];
const INN_LOWER = { wide: 2, upright: 6 }; // squares, so that the board does not hide the hats; it is higher on a phone
const ROSA = { x: 140, y: 100, table: 133 };

const CARD = { width: 22, height: 26, side: 1, top: 5, bottom: 1 }; // squares, with some paper around it for the hops
const CARD_TURN = { widths: [1, 0.72, 0.2, 0.2, 0.72, 1], seconds: 0.24, lift: 3 }; // it turns like the coins do
const CARD_HOPS = [{ start: 0, length: 0.24, height: 4 }, { start: 0.27, length: 0.18, height: 2 }];
const CARD_SHAKE = 0.3;
const CARD_TONES = ['blue', 'gold', 'rose', 'leaf', 'purple', 'orange', 'stone']; // one for each pair, and there are never more than seven
const CARD_SWAP = { seconds: 0.5, high: 9 }; // two cards change places, one above the other
const DEAL = { start: 0.25, gap: 0.05, flight: 0.32 }; // seconds; the same flight is in places.css
const PEEK = { wave: 0.03, all: 1.6, wrong: 0.85, least: 0.35 }; // how long all cards, and two wrong ones, can be seen

// ---- the room, in the same three layers as the kitchen: a pale wall, stronger furniture, and what stands in front
function drawInnWall(layer) {
  const { wood } = PALETTE;
  drawPlaster(layer, 0, -CEILING_HEIGHT, VIEW.width, FLOOR_Y + CEILING_HEIGHT);
  drawPlankFloor(layer, wood, false);
  // timber, and boards on the lower part of the wall
  [[50, 3], [104, 3], [151, 3]].forEach(([x, width]) => {
    layer.rect(x, 0, width, 50, wood[2]);
    layer.rect(x, 0, 1, 50, wood[3]);
  });
  for (let x = 0; x < VIEW.width; x += 1) {
    const board = Math.floor(x / 7);
    const tone = x % 7 === 0 ? 1 : 2 + (noiseAt(board, 4) > 0.6 ? 1 : 0);
    layer.rect(x, 50, 1, FLOOR_Y - 50, wood[tone]);
  }
  layer.rect(0, 48, VIEW.width, 3, wood[3]);
  layer.rect(0, 48, VIEW.width, 1, wood[4]);
  layer.rect(0, 51, VIEW.width, 1, wood[1]);
  drawPlanks(layer, 0, -CEILING_HEIGHT, VIEW.width, 8, 8);
  [22, 75, 128, 181].forEach((x) => { // the ends of the beams
    layer.rect(x, -CEILING_HEIGHT, 8, 12, wood[2]);
    layer.rect(x, -CEILING_HEIGHT, 2, 12, wood[3]);
    layer.rect(x, 6, 8, 1, wood[0]);
  });
}

// A barrel that lies on its side: staves from end to end, and two pairs of iron hoops around it.
function drawBarrel(part, left, top, width, height) {
  const { wood, stone } = PALETTE;
  const hoops = [1, 6, width - 8, width - 3];
  const staves = [3, 4, 3, 2, 2, 1]; // tones from the top to the bottom
  for (let x = 0; x < width; x += 1) {
    const across = ((x + 0.5) / width - 0.5) * 2;
    const tall = height - Math.round(across ** 2 * 5);
    const start = Math.floor((height - tall) / 2);
    const isHoop = hoops.some((hoop) => x === hoop || x === hoop + 1);
    for (let row = 0; row < tall; row += 1) {
      const place = (row / tall) * staves.length;
      const tone = staves[Math.floor(place)];
      const isSeam = row > 0 && Math.floor(((row - 1) / tall) * staves.length) !== Math.floor(place);
      let color = isSeam ? wood[1] : wood[tone];
      if (isHoop) color = stone[Math.max(0, tone - 1)];
      part.dot(left + x, top + start + row, color);
    }
  }
}

function drawInnWindow(layer, left) {
  const { wood, blue, red, white, gold, purple } = PALETTE;
  const top = 12;
  layer.outlined((part) => {
    part.rect(left, top, 24, 27, wood[2]);
    part.rect(left, top, 24, 1, wood[4]);
    for (let y = top + 2; y < top + 24; y += 1) for (let x = left + 2; x < left + 22; x += 1) part.dot(x, y, toneAt([blue[0], blue[1], purple[2], purple[3]], (y - top) / 27, x, y, 1));
    [[4, 5], [15, 4], [8, 9], [18, 10]].forEach(([x, y]) => part.dot(left + x, top + y, gold[4])); // stars
    [[3, 19, 5], [9, 17, 6], [16, 20, 5]].forEach(([x, y, width]) => { // the roofs of the town, with some lights
      part.rect(left + x, top + y, width, 24 - y, blue[0]);
      part.rect(left + x + 1, top + y - 1, width - 2, 1, blue[0]);
      part.dot(left + x + 2, top + y + 1, gold[3]);
    });
    part.rect(left + 11, top + 2, 2, 22, wood[3]);
    part.rect(left + 2, top + 12, 20, 1, wood[3]);
    part.rect(left - 3, top + 25, 30, 3, wood[3]);
    part.rect(left - 3, top + 25, 30, 1, wood[4]);
  });
  [[left - 1, 1], [left + 18, -1]].forEach(([start, side]) => layer.outlined((part) => { // curtains
    for (let y = top - 1; y < top + 17; y += 1) {
      const width = y < top + 7 ? 7 : 5;
      for (let i = 0; i < width; i += 1) part.dot(side > 0 ? start + i : start + 6 - i, y, i % 3 === 2 ? red[1] : red[y < top + 1 ? 3 : 2]);
    }
    part.rect(side > 0 ? start : start + 2, top + 8, 5, 1, white[3]);
  }));
}

function drawFireplace(layer) {
  const { stone, wood, plaster, brown, red, gold } = PALETTE;
  const { x, base, half, top } = INN_FIRE;
  layer.outlined((part) => {
    part.shape([[x - 16, -CEILING_HEIGHT], [x + 16, -CEILING_HEIGHT], [x + 21, 31], [x - 21, 31]], stone, 0.02);
    drawBricks(part, x - 23, 35, 46, 43, stone);
    part.rect(x - 26, 30, 52, 5, wood[3]);
    part.rect(x - 26, 30, 52, 1, wood[4]);
    part.rect(x - 26, 34, 52, 1, wood[1]);
    part.rect(x - 26, base, 52, 5, stone[3]);
    part.rect(x - 26, base, 52, 1, stone[4]);
  });
  for (let y = top; y < base; y += 1) {
    const corner = Math.max(0, 5 - (y - top));
    const wide = half - corner;
    layer.rect(x - wide - 1, y, wide * 2 + 2, 1, stone[0]);
    for (let left = x - wide; left < x + wide; left += 1) layer.dot(left, y, toneAt([brown[0], brown[0], brown[1], red[1]], (y - top) / (base - top), left, y, 1));
  }
  layer.outlined((part) => { // a jug, a plate and candles on the mantel
    part.blob(37, 25, 4, 4, PALETTE.teal, 0.08);
    part.rect(35, 18, 4, 4, PALETTE.teal[3]);
    part.rect(34, 18, 6, 1, PALETTE.teal[4]);
    [[45, 7], [49, 5]].forEach(([left, tall]) => part.rect(left, 30 - tall, 2, tall, plaster[4]));
  });
  [[45, 7], [49, 5]].forEach(([left, tall]) => layer.rect(left, 27 - tall, 1, 2, gold[4]));
}

function drawInnThings(layer) {
  const { wood, stone, red, white, gold, orange, plaster, green } = PALETTE;
  drawFireplace(layer);
  [66, 118].forEach((left) => drawInnWindow(layer, left));
  layer.outlined((part) => { // a target between the windows
    [[9, white[2]], [7, red[2]], [5, white[3]], [3, red[3]]].forEach(([radius, color]) => {
      for (let y = -radius; y < radius; y += 1) {
        const reach = Math.round(Math.sqrt(radius ** 2 - (y + 0.5) ** 2));
        part.rect(105 - reach, 26 + y, reach * 2, 1, color);
      }
    });
    part.line(107, 25, 114, 19, wood[1]);
    part.rect(113, 17, 3, 2, PALETTE.blue[3]);
    part.line(101, 30, 96, 35, wood[1]);
    part.rect(94, 35, 3, 2, gold[3]);
  });
  layer.outlined((part) => { // bottles and mugs over the bar
    [[161, green], [167, orange], [173, green]].forEach(([x, ramp], i) => {
      part.rect(x, 18 + (i % 2), 4, 8 - (i % 2), ramp[2]);
      part.rect(x, 18 + (i % 2), 1, 8 - (i % 2), ramp[4]);
      part.rect(x + 1, 14 + (i % 2), 2, 4, ramp[1]);
      part.rect(x + 1, 13 + (i % 2), 2, 1, plaster[3]);
    });
    [182, 191, 200].forEach((x) => {
      part.rect(x, 19, 5, 7, stone[3]);
      part.rect(x, 19, 1, 7, stone[4]);
      part.rect(x + 4, 19, 1, 7, stone[1]);
      part.rect(x + 5, 21, 2, 3, stone[2]);
    });
    part.rect(157, 26, 51, 3, wood[3]);
    part.rect(157, 26, 51, 1, wood[4]);
    [160, 202].forEach((x) => part.rect(x, 29, 2, 3, wood[2]));
  });
  layer.outlined((part) => { // the barrels on their rack
    drawBarrel(part, 157, 37, 25, 18);
    drawBarrel(part, 184, 37, 25, 18);
    part.rect(155, 55, 53, 3, wood[2]);
    part.rect(155, 55, 53, 1, wood[3]);
    [160, 175, 187, 202].forEach((x) => part.rect(x, 53, 4, 2, wood[1]));
  });
  [168, 195].forEach((x) => layer.outlined((part) => { // taps
    part.rect(x, 45, 4, 3, gold[2]);
    part.rect(x, 45, 4, 1, gold[4]);
    part.rect(x + 1, 48, 2, 3, gold[1]);
    part.rect(x, 42, 4, 2, wood[1]);
  }));
}

// In front: the bar, a dog on a rug, and the table that hides the legs of the guests.
function drawInnBar(layer) {
  const { wood, plaster } = PALETTE;
  layer.outlined((part) => {
    part.rect(155, 68, 53, 26, wood[2]);
    for (let x = 157; x < 208; x += 10) {
      part.rect(x, 72, 8, 18, wood[1]);
      part.rect(x + 1, 73, 7, 17, wood[2]);
      part.rect(x + 1, 73, 1, 17, wood[3]);
    }
    part.rect(155, 91, 53, 3, wood[1]);
    [[176, 0], [184, 1]].forEach(([x, i]) => {
      part.rect(x, 57 + i, 6, 7 - i, wood[3]);
      part.rect(x, 60, 6, 1, wood[1]);
      part.rect(x, 55 + i, 6, 2, '#ffffff');
      part.rect(x + 6, 59, 1, 3, wood[4]);
    });
    part.rect(196, 57, 3, 7, plaster[4]);
    part.rect(194, 63, 7, 1, PALETTE.gold[2]);
    part.rect(152, 64, 56, 4, wood[3]);
    part.rect(152, 64, 56, 1, wood[4]);
    part.rect(152, 67, 56, 1, wood[1]);
    for (let y = 66; y < 80; y += 1) part.rect(162, y, 7, 1, PALETTE.white[y === 76 || y === 78 ? 2 : 4]); // a towel
    part.rect(168, 68, 1, 12, PALETTE.white[2]);
  });
  [[173, 97], [191, 99]].forEach(([x, y]) => layer.outlined((part) => { // stools
    [x + 1, x + 8].forEach((leg) => part.rect(leg, y + 3, 2, 8, wood[1]));
    part.rect(x + 2, y + 6, 7, 1, wood[1]);
    part.rect(x, y, 11, 3, wood[3]);
    part.rect(x, y, 11, 1, wood[4]);
  }));
}

function drawInnRug(layer) {
  const { red, plaster } = PALETTE;
  for (let row = 0; row < 11; row += 1) {
    const half = Math.round(22 * Math.sqrt(1 - ((row - 5) / 6) ** 2));
    const isEdge = row === 0 || row === 10;
    layer.rect(28 - half, 84 + row, half * 2, 1, isEdge ? red[1] : red[2]);
    if (!isEdge) layer.rect(28 - half + 3, 84 + row, half * 2 - 6, 1, row === 2 || row === 8 ? plaster[2] : red[2]);
  }
}

function drawInnTable() {
  const { left, right, y } = INN_TABLE;
  const { wood, plaster, red, orange, gold, blue } = PALETTE;
  const layer = new PixelLayer(VIEW.width, VIEW.height);
  layer.outlined((part) => {
    [left + 5, right - 10].forEach((x) => part.rect(x, y + 10, 5, 8, wood[1]));
    part.rect(left, y, right - left, 3, plaster[4]);
    for (let x = left; x < right; x += 1) { // the cloth falls in folds
      const fold = Math.sin(x / 2.6);
      const end = y + 10 + (fold > 0.2 ? 1 : 0);
      part.rect(x, y + 2, 1, end - y - 2, fold > -0.3 ? plaster[4] : plaster[3]);
      part.rect(x, end - 3, 1, 2, fold > -0.3 ? red[3] : red[2]);
    }
    part.rect(left, y + 2, right - left, 1, plaster[2]);
    // soup, bread and a candle
    part.rect(99, y - 2, 9, 3, blue[3]);
    part.rect(100, y - 2, 7, 1, orange[3]);
    part.rect(101, y + 1, 5, 1, blue[1]);
    part.rect(76, y + 1, 13, 1, wood[2]);
    part.blob(82, y - 1, 5, 2.6, orange, 0.12);
    [80, 83].forEach((x) => part.rect(x, y - 3, 1, 2, gold[4]));
    part.rect(121, y - 6, 2, 6, '#ffffff');
    part.rect(119, y - 1, 6, 1, gold[2]);
  });
  tintLayer(layer, 0.12);
  return layer;
}

// The evening: dark in the corners, warm around the fire and the candles.
function drawInnShade(layer) {
  const lights = [{ x: INN_FIRE.x, y: 62, size: 74 }, { x: 122, y: 82, size: 46 }, { x: 197, y: 56, size: 40 }];
  const colors = ['rgba(255, 190, 96, 0.2)', 'rgba(255, 190, 96, 0.1)', null, `rgba(${SHADE_COLOR}, 0.13)`, `rgba(${SHADE_COLOR}, 0.24)`, `rgba(${SHADE_COLOR}, 0.34)`];
  for (let y = 0; y < PLACE_HEIGHT; y += 1) {
    for (let x = 0; x < VIEW.width; x += 1) {
      const distance = Math.min(...lights.map((light) => Math.hypot(x - light.x, (y - light.y) * 1.25) / light.size));
      const color = toneAt(colors, distance * 0.42, x, y, 0.22);
      if (color) layer.dot(x, y, color);
    }
  }
}

function buildInn() {
  const scene = buildScene(drawInnWall);
  scene.stamp(buildScene(drawInnThings, true, 0.42));
  drawInnShade(scene);
  scene.stamp(buildScene((layer) => { drawInnRug(layer); drawInnBar(layer); }, true, 0.3));
  return scene;
}

// The pot over the fire: Maud's soup.
function drawPot() {
  return outlinedThing(22, 28, (part) => {
    const { black, stone, orange } = PALETTE;
    part.rect(11, 0, 1, 9, stone[1]);
    part.line(5, 14, 10, 9, stone[2]);
    part.line(12, 9, 17, 14, stone[2]);
    part.blob(11, 18, 8.5, 7, black, 0.12);
    part.rect(3, 13, 16, 2, black[3]);
    part.rect(5, 13, 12, 1, orange[3]);
  });
}

const DOG_ROWS = [
  ['.......................', '..........bbbbbbb......', '..dbbbd..bbbbbbbbbbb...', '.ddbbbdd.bbbbbbbbbbbbt.', '.ddkbkddbbbbbbdbbbbbbtt', '.d.bbb.dbbbbbbdbbbbbb.t', '..wwwwwwbbbbbbddbbbbb.t', '..wkkwwwwwwbbbbddddbbtt', '...wwwwwwwwwwwwwwwwwtt.'],
  ['..........bbbbbbb......', '.........bbbbbbbbbb....', '..dbbbd..bbbbbbbbbbbb..', '.ddbbbddbbbbbbbbbbbbbt.', '.ddkbkddbbbbbbdbbbbbbtt', '.d.bbb.dbbbbbbdbbbbbb.t', '..wwwwwwbbbbbbddbbbbb.t', '..wkkwwwwwwbbbbddddbbtt', '...wwwwwwwwwwwwwwwwwtt.'],
];

// ---- the guests. While they sit at the table they drink, look around, and laugh when a pair is found.
ITEMS.mugHigh = (layer, x, y, side) => ITEMS.mug(layer, x - 4 * side, y - 5, side);

class InnGuest extends Walker {
  constructor(look, { x, flipped }) {
    super({ ...look, item: 'mug' }, x, INN_TABLE.y + 8);
    this.flipped = flipped;
    this.highLook = { ...this.look, item: 'mugHigh' };
    this.untilDrink = randomBetween(1, 7);
    this.drinkLeft = 0;
    this.toastLeft = 0;
  }

  // delay: people do not laugh all at the same moment.
  laugh(delay = 0) {
    this.reaction = 'happy';
    this.reactionTime = -delay;
    this.drinkLeft = 0;
  }

  // The mug goes up for a drink, or for a toast to all the pairs.
  toast() {
    this.toastLeft = 1.8;
    this.laugh(randomBetween(0, 0.12));
  }

  update(delta) {
    super.update(delta);
    this.untilDrink -= delta;
    this.drinkLeft -= delta;
    this.toastLeft -= delta;
    if (this.reaction && this.reactionTime > 1.5) this.reaction = null;
    if (this.untilDrink > 0) return;
    this.untilDrink = randomBetween(5, 12);
    if (Math.random() < 0.35) this.lookAround();
    else if (!this.reaction) this.drinkLeft = 1.1;
  }

  pose() {
    const isDrinking = this.drinkLeft > 0;
    const isLaughing = this.reaction && this.reactionTime > 0;
    const isGiggling = isLaughing && Math.floor(this.reactionTime / 0.11) % 2 === 0;
    return { ...super.pose(), eyesClosed: isDrinking || isGiggling || super.pose().eyesClosed, mouthOpen: isGiggling || super.pose().mouthOpen, smiling: isLaughing || this.untilDrink > 4 };
  }

  draw(painter) {
    const isHigh = this.drinkLeft > 0 || this.toastLeft > 0;
    const sprite = personSprite(isHigh ? this.highLook : this.look, this.pose(), this.flipped, 1);
    stampPerson(painter, sprite, this.x, this.y, this.motion());
  }
}

// ---- the cards. Each one is a small canvas of its own, so it can turn in whole squares.
function drawCard(lineColor, fill, draw) {
  const { width, height } = CARD;
  const layer = new PixelLayer(width, height);
  layer.rect(1, 0, width - 2, height, OUTLINE);
  layer.rect(0, 1, width, height - 2, OUTLINE);
  layer.rect(1, 1, width - 2, height - 2, lineColor);
  layer.rect(2, 2, width - 4, height - 4, fill);
  draw(layer);
  return layer;
}

function drawCardBack() {
  const { red, gold } = PALETTE;
  return drawCard(gold[3], red[2], (layer) => {
    for (let y = 2; y < CARD.height - 2; y += 1) for (let x = 2; x < CARD.width - 2; x += 1) if ((Math.floor(x / 2) + Math.floor(y / 2)) % 2) layer.dot(x, y, red[1]);
    layer.rect(5, 8, 12, 10, red[1]);
    layer.rect(6, 7, 10, 12, red[1]);
    layer.map(CROWN_MARK, { o: gold[3] }, 7, 10);
  });
}

// The face of a guest; a high hat moves it down.
function drawCardFace(look, tone, isFound) {
  const sprite = personSprite({ ...look, item: null }, { ...STANDING, smiling: true }, false, 1);
  const whole = new PixelLayer(SPRITE.width, SPRITE.height);
  [sprite.legs, sprite.body, sprite.head].forEach((part) => whole.stamp(part));
  const { data } = whole.context.getImageData(0, 0, SPRITE.width, SPRITE.height);
  const firstRow = Math.floor(data.findIndex((value, i) => i % 4 === 3 && value > 0) / 4 / SPRITE.width);
  const headTop = Math.max(8, SPRITE.footY - 24 - firstRow + 3);
  const fill = mixColors(PALETTE[tone][4], '#ffffff', 0.25);
  return drawCard(isFound ? PALETTE.green[3] : PALETTE.gold[3], fill, (layer) => {
    const inner = { width: CARD.width - 4, height: CARD.height - 4 };
    for (let y = 2; y < CARD.height - 2; y += 1) for (let x = 2; x < CARD.width - 2; x += 1) if (y > 14 + ditherAt(x, y) * 8) layer.dot(x, y, mixColors(PALETTE[tone][3], '#ffffff', 0.25));
    layer.context.drawImage(whole.canvas, SPRITE.footX - inner.width / 2, SPRITE.footY - 24 - headTop + 2, inner.width, inner.height, 2, 2, inner.width, inner.height);
  });
}

class GuestCard {
  constructor(person, faces, back, number) {
    Object.assign(this, { person, faces, back, number });
    this.isOpen = false;
    this.isFound = false;
    this.isTouched = false;
    this.turnTime = Infinity; // seconds since it began to turn, to hop, to shake
    this.hopTime = Infinity;
    this.shakeTime = Infinity;
    this.button = document.createElement('button');
    this.button.type = 'button';
    this.button.className = 'guest-card';
    this.canvas = document.createElement('canvas');
    this.canvas.width = CARD.width + CARD.side * 2;
    this.canvas.height = CARD.height + CARD.top + CARD.bottom;
    this.context = this.canvas.getContext('2d');
    this.context.imageSmoothingEnabled = false;
    this.button.append(this.canvas);
    this.button.addEventListener('pointerenter', () => { this.isTouched = true; });
    this.button.addEventListener('pointerleave', () => { this.isTouched = false; });
    this.tell();
    this.update(0);
  }

  // For those who listen to the page.
  tell() {
    const { isOpen, isFound, person, number } = this;
    this.button.setAttribute('aria-label', isOpen ? `${person.name}${isFound ? ', found' : ''}` : `Card ${number}`);
  }

  // Its place on the board, counted from 0.
  lieAt(index) {
    this.number = index + 1;
    this.button.style.order = index;
    this.tell();
  }

  turn(isOpen) {
    if (this.isOpen === isOpen) return;
    this.isOpen = isOpen;
    this.turnTime = wantsLessMotion.matches ? Infinity : 0;
    this.tell();
  }

  hop() {
    if (!wantsLessMotion.matches) this.hopTime = 0;
  }

  shake() {
    if (!wantsLessMotion.matches) this.shakeTime = 0;
  }

  update(delta) {
    this.turnTime += delta;
    this.hopTime += delta;
    this.shakeTime += delta;
    const { widths, seconds, lift } = CARD_TURN;
    const turned = shareOf(this.turnTime, 0, seconds);
    const step = Math.min(widths.length - 1, Math.floor(turned * widths.length));
    const isFace = this.isOpen === step >= widths.length / 2;
    const width = Math.round((CARD.width * widths[step]) / 2) * 2;
    const isRaised = this.isTouched && !this.isOpen;
    const hop = CARD_HOPS.reduce((sum, { start, length, height }) => sum + height * arch(shareOf(this.hopTime, start, length)), 0);
    const high = Math.round(lift * arch(turned) + hop + (isRaised ? 1 : 0));
    const shaken = shareOf(this.shakeTime, 0, CARD_SHAKE);
    const aside = Math.round(1.5 * Math.sin(shaken * 4 * Math.PI) * (1 - shaken * 0.5));
    const key = [isFace, this.isFound, width, high, aside].join();
    if (key === this.drawn) return;
    this.drawn = key;
    this.draw(isFace ? this.faces[this.isFound ? 1 : 0] : this.back, width, high, aside);
  }

  draw(layer, width, high, aside) {
    const { context } = this;
    const left = CARD.side + (CARD.width - width) / 2 + aside;
    context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    context.fillStyle = 'rgba(29, 18, 48, 0.45)';
    context.fillRect(left, CARD.top + CARD.bottom, width, CARD.height); // its shadow stays on the board
    context.drawImage(layer.canvas, left, CARD.top - high, width, CARD.height);
  }
}

class InnPlace extends GamePlace {
  constructor(tools) {
    super('inn', tools, {
      rules: 'Every guest is on two of the cards. The fewer turns you need, the more people will stay in the kingdom.',
      startLabel: 'Deal the cards', key: 'people', spot: { x: 90, y: 66 },
    });
    this.upright = window.matchMedia('(max-aspect-ratio: 1/1)');
    this.scene = buildInn();
    this.frontTable = drawInnTable();
    this.flames = Array.from({ length: FIRE_FRAMES }, (_, frame) => drawFlames(frame));
    this.fireLights = [0.86, 0.95, 1.04].map(drawFireLight);
    this.pot = drawPot();
    const { brown, plaster } = PALETTE;
    this.dog = DOG_ROWS.map((rows) => drawAnimal(rows, { b: brown[4], d: brown[2], w: plaster[4], k: OUTLINE, t: brown[3] }));
    this.candleFlames = [['g.', 'gg', 'og', 'oo'], ['.g', 'gg', 'go', 'oo'], ['..', 'g.', 'gg', 'oo']].map((rows) => {
      const layer = new PixelLayer(2, 4);
      layer.map(rows, { g: PALETTE.gold[4], o: PALETTE.orange[3] }, 0, 0);
      return layer;
    });
    this.cardBack = drawCardBack();
    this.table = this.add('div', 'card-table');
    this.host = new Walker(NEW_PEOPLE.rosa.look, ROSA.x, ROSA.y);
    this.bestTurns = Infinity;
    this.guests = [];
    this.clear();
  }

  get lower() {
    return this.upright.matches ? INN_LOWER.upright : INN_LOWER.wide;
  }

  get pairs() {
    return this.ruled('pairs', INN_PAIRS);
  }

  clear() {
    this.cards = [];
    this.waits = [];
    this.open = []; // one card, or two that do not belong together
    this.wrongPairs = 0;
    this.next = null; // tapped while two wrong cards are still open
    this.found = 0;
    this.turns = 0;
    this.isLost = false; // there are no turns left
    this.isLocked = true;
    this.table.replaceChildren();
    this.table.classList.remove('is-open', 'is-over');
  }

  // Every time somebody else sits at the table, but nobody who waits in the hall.
  enter() {
    this.clear();
    const present = new Set(this.game.queue.everyone().map(({ request }) => request.name));
    const canSit = ({ name, look }) => !present.has(name) && look !== this.host.look && look.hat !== 'pointed';
    this.looks = this.mix(Object.values(NEW_PEOPLE).filter(canSit)).slice(0, INN_SEATS.length).map(({ look }) => look);
    this.guests = this.looks.map((look, i) => new InnGuest(look, INN_SEATS[i]));
    Object.assign(this.host, { x: ROSA.x, flipped: true, path: [] });
    this.untilRound = 5;
    this.untilSteam = 0;
    super.enter();
  }

  // Whoever has a question sits at the table already.
  callIn(look) {
    const seat = Math.max(0, this.looks.indexOf(look));
    this.guests[seat] = new InnGuest(look, INN_SEATS[seat]);
    return this.guests[seat];
  }

  // What was won or lost stays so, also when the king leaves before the cards are put away.
  leave() {
    if (this.isPlaying && (this.isLost || this.found === this.pairs)) this.endRound();
    this.clear();
    super.leave();
  }

  mix(things) {
    return things.map((thing) => ({ thing, order: Math.random() })).sort((a, b) => a.order - b.order).map(({ thing }) => thing);
  }

  after(seconds, action) {
    this.waits.push({ left: seconds, action });
  }

  // ---- a round
  // People who cannot be mixed up: everybody has another kind of hat.
  chooseFaces() {
    const hats = new Set();
    return this.mix(Object.values(NEW_PEOPLE)).filter(({ look: { hat } }) => hat && !hats.has(hat) && hats.add(hat)).slice(0, this.pairs);
  }

  begin() {
    this.clear();
    const pairs = this.chooseFaces().map((person, i) => ({ person, faces: [false, true].map((isFound) => drawCardFace(person.look, CARD_TONES[i], isFound)) }));
    this.cards = this.mix([...pairs, ...pairs]).map(({ person, faces }, i) => new GuestCard(person, faces, this.cardBack, i + 1));
    this.cards.forEach((card) => card.button.addEventListener('click', () => this.choose(card)));
    this.table.append(...this.cards.map(({ button }) => button));
    this.table.dataset.pairs = this.pairs;
    this.table.classList.add('is-open');
    this.deal();
    this.setTally('Remember the faces!');
    Object.assign(this.host, { x: ROSA.x, flipped: true, path: [] });
  }

  // The cards fly out of Maud's hands, show their faces for a moment and turn over.
  deal() {
    const { x, y } = this.host.hands;
    const square = this.root.clientWidth / VIEW.width;
    this.cards.forEach((card, i) => {
      const left = (this.table.offsetLeft + this.table.clientLeft + card.button.offsetLeft) / square;
      const top = (this.table.offsetTop + card.button.offsetTop) / square;
      const thick = Math.floor(i / 4); // the last card lies on top of the pack
      card.button.style.setProperty('--from-x', (x - CARD.width / 2 - left - thick).toFixed(1));
      card.button.style.setProperty('--from-y', (y + this.lower + CEILING_HEIGHT - CARD.height / 2 - top - thick).toFixed(1));
      card.button.style.setProperty('--start', DEAL.start + i * DEAL.gap);
      card.button.classList.add('is-dealt');
      sound.play('card', { volume: 0.2, tone: i * 0.4 - 2, delay: DEAL.start + i * DEAL.gap + DEAL.flight * 0.7 });
    });
    const dealt = DEAL.start + this.cards.length * DEAL.gap + DEAL.flight;
    const closing = dealt + this.cards.length * PEEK.wave + PEEK.all * this.ruled('peek', 1);
    this.turnAll(true, dealt);
    this.turnAll(false, closing);
    this.after(closing + this.cards.length * PEEK.wave + CARD_TURN.seconds * 0.5, () => {
      this.isLocked = false;
      this.showTally();
    });
  }

  turnAll(isOpen, delay) {
    this.cards.forEach((card, i) => this.after(delay + i * PEEK.wave, () => {
      card.turn(isOpen);
      if (i % 3 === 0) this.playCard(0.2);
    }));
  }

  // A card is heard when it stands on its edge.
  playCard(volume) {
    sound.play('card', { volume, tone: randomBetween(-2, 2), delay: wantsLessMotion.matches ? 0 : CARD_TURN.seconds / 2 });
  }

  choose(card) {
    if (this.isLocked || !this.isPlaying || card.isOpen) return;
    if (this.open.length === 2) {
      this.next = card; // no tap gets lost: the wrong pair only turns over earlier
      this.wrongLeft = Math.min(this.wrongLeft, PEEK.least - (PEEK.wrong - this.wrongLeft));
      return;
    }
    card.turn(true);
    this.playCard(0.3);
    this.open.push(card);
    if (this.open.length < 2) return;
    this.turns += 1;
    if (this.open[0].person === this.open[1].person) this.keepPair();
    else this.showWrongPair();
    this.showTally();
    if (this.found < this.pairs && this.turns >= this.ruled('turns', Infinity)) this.lose();
  }

  // The two can be seen first, then the guests laugh.
  keepPair() {
    const pair = this.open;
    this.open = [];
    this.found += 1;
    this.did('pair');
    if (this.found === this.pairs) this.countGame();
    sound.play('pair', { volume: 0.45, tone: this.found - 1, delay: CARD_TURN.seconds });
    this.after(CARD_TURN.seconds, () => {
      pair.forEach((card) => {
        card.isFound = true;
        card.tell();
        card.hop();
      });
      this.showTally(1);
      this.guests.forEach((guest, i) => guest.laugh(i * 0.09));
    });
    if (this.found === this.pairs) this.celebrate();
  }

  // For the promises: the game is won, also when the king leaves before the cards are put away.
  countGame() {
    this.did('cardGame');
    if (this.pairs < INN_PAIRS) return; // that was too easy for the others
    if (this.turns <= 13) this.did('gameIn13');
    if (this.turns <= 10) this.did('gameIn10');
  }

  showWrongPair() {
    this.wrongLeft = PEEK.wrong;
    const pair = this.open;
    this.after(CARD_TURN.seconds + 0.12, () => {
      if (this.open === pair) pair.forEach((card) => card.shake());
      this.guests[Math.floor(Math.random() * this.guests.length)].lookAround();
    });
  }

  closeWrongPair() {
    this.open.forEach((card) => card.turn(false));
    this.open = [];
    this.playCard(0.25);
    const { next } = this;
    this.next = null;
    this.wrongPairs += 1;
    const isTimeToSwap = this.wrongPairs % this.ruled('fingers', Infinity) === 0;
    if (isTimeToSwap && !this.isLocked) this.swapCards(next);
    if (next) this.choose(next);
  }

  // Quick fingers at the table: two closed cards change places. Whoever looks can follow them.
  swapCards(chosen) {
    const closed = this.cards.filter((card) => !card.isOpen && !card.isFound && card !== chosen);
    if (closed.length < 3) return;
    const two = this.mix(closed).slice(0, 2);
    const boxes = two.map(({ button }) => button.getBoundingClientRect());
    const [first, second] = two.map((card) => this.cards.indexOf(card));
    [this.cards[first], this.cards[second]] = [this.cards[second], this.cards[first]];
    this.cards.forEach((card, i) => card.lieAt(i));
    two.forEach(({ button }, i) => {
      const [here, before] = [boxes[1 - i], boxes[i]];
      const [x, y] = [before.left - here.left, before.top - here.top];
      const high = (i ? 1 : -1) * CARD_SWAP.high * (here.width / CARD.width);
      const way = wantsLessMotion.matches
        ? [{ opacity: 0.2 }, { opacity: 1 }]
        : [{ transform: `translate(${x}px, ${y}px)`, zIndex: 2 }, { transform: `translate(${x / 2}px, ${y / 2 + high}px)`, zIndex: 2 }, { transform: 'none', zIndex: 2 }];
      button.animate(way, { duration: CARD_SWAP.seconds * 1000, easing: 'ease-in-out' });
      sound.play('card', { volume: 0.35, tone: i * 3 - 4, delay: i * 0.12 });
    });
  }

  // The turns are used up, and somebody else takes the money.
  lose() {
    this.isLocked = true;
    this.isLost = true;
    this.after(1.3, () => {
      this.guests.forEach((guest) => guest.lookAround());
      sound.play('grumble', { volume: 0.35 });
      this.table.classList.add('is-over');
    });
    this.after(1.9, () => this.endRound());
  }

  // All cards hop in a row, everybody raises a mug, and Maud takes the cards back.
  celebrate() {
    this.isLocked = true;
    this.after(0.95, () => {
      this.cards.forEach((card, i) => this.after(i * 0.045, () => card.hop()));
      this.guests.forEach((guest) => guest.toast());
      sound.play('cheer', { volume: 0.35 });
    });
    this.after(2, () => {
      this.table.classList.add('is-over');
      this.playCard(0.3);
    });
    this.after(2.45, () => this.endRound());
  }

  endRound() {
    const { isLost } = this;
    const turnsOfSix = (this.turns * INN_PAIRS) / this.pairs;
    const { people } = INN_REWARDS.find(({ turns }) => turnsOfSix <= turns);
    const isUsual = this.pairs === INN_PAIRS && !isLost;
    const isBest = isUsual && this.bestTurns < Infinity && this.turns < this.bestTurns;
    const hadFocus = this.table.contains(document.activeElement);
    if (isUsual) this.bestTurns = Math.min(this.bestTurns, this.turns);
    if (isLost) this.finish(0, `${countOf(this.found, 'pair')} of ${this.pairs}, and no turn is left.`);
    else this.finish(people, `All pairs in ${this.turns} turns!${isBest ? ' That is your best round so far!' : ''}`);
    this.clear();
    if (hadFocus) this.after(NOTE_DELAY + 0.1, () => this.focusStart());
  }

  // The button takes the focus only when the note can be seen, so this tries until it works.
  focusStart() {
    if (document.activeElement !== document.body) return;
    this.startButton.focus();
    this.after(0.1, () => this.focusStart());
  }

  showTally(change = 0) {
    const most = this.ruled('turns', 0);
    this.setTally(`${this.found} of ${this.pairs} pairs, ${most ? `${countOf(most - this.turns, 'turn')} left` : countOf(this.turns, 'turn')}`, change);
  }

  // The arrow keys go from card to card, Enter and the space bar turn one over.
  hold(key, isDown) {
    const across = getComputedStyle(this.table).gridTemplateColumns.split(' ').length;
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -across, ArrowDown: across }[key];
    if (!isDown || !step || !this.isPlaying) return;
    const now = this.cards.findIndex(({ button }) => button === document.activeElement);
    const next = this.cards[now === -1 ? 0 : now + step];
    next?.button.focus({ focusVisible: true });
  }

  // ---- every frame
  update(delta) {
    super.update(delta);
    [this.host, ...this.guests].forEach((person) => person.update(delta));
    this.waits.forEach((wait) => { wait.left -= delta; });
    const due = this.waits.filter(({ left }) => left <= 0);
    this.waits = this.waits.filter(({ left }) => left > 0);
    due.forEach(({ action }) => action());
    if (this.open.length === 2) {
      this.wrongLeft -= delta;
      if (this.wrongLeft <= 0) this.closeWrongPair();
    }
    this.cards.forEach((card) => card.update(delta));
    this.lookAfterGuests(delta);
    this.untilSteam -= delta;
    if (this.untilSteam > 0) return;
    this.untilSteam = randomBetween(0.3, 0.7);
    this.puff(INN_FIRE.x + randomBetween(-4, 4), 52, PALETTE.white[2], 1, { spread: 3, rise: 11, size: 2, seconds: 1.1 });
  }

  // Between two rounds Maud goes to the table and back to the bar.
  lookAfterGuests(delta) {
    if (this.isPlaying) return;
    this.untilRound -= delta;
    if (this.untilRound > 0 || wantsLessMotion.matches) return;
    this.untilRound = randomBetween(9, 15);
    const goBack = () => {
      this.guests.at(-1).laugh(0.2);
      this.host.walk([{ x: ROSA.x, y: ROSA.y }], { delay: 1.6, speed: 18, onArrive: () => this.host.turnTo(true) });
    };
    this.host.walk([{ x: ROSA.table, y: ROSA.y }], { speed: 18, onArrive: goBack });
  }

  draw() {
    const { painter, host } = this;
    const time = wantsLessMotion.matches ? 0 : this.time;
    painter.stamp(this.scene, 0, -CEILING_HEIGHT);
    this.drawFire(time);
    painter.stamp(this.dog[Math.floor(time / 1.3) % 2], 14, 80);
    [[197, 54], [45, 20], [49, 22]].forEach(([x, y], i) => this.drawFlame(x, y, time + i * 1.7));
    this.drawSparks();
    painter.context.save();
    painter.context.translate(0, this.lower * ROOM_SCALE);
    this.guests.forEach((guest) => guest.draw(painter));
    painter.stamp(this.frontTable);
    this.drawFlame(121, INN_TABLE.y - 8, time);
    host.draw(painter, { bread: 1 });
    painter.context.restore();
  }

  drawFire(time) {
    const { painter } = this;
    const { x, base } = INN_FIRE;
    const flames = this.flames[Math.floor(time * 11) % FIRE_FRAMES];
    painter.stamp(flames, x - flames.width / 2, base - flames.height);
    painter.stamp(this.pot, x - 11, INN_FIRE.top - 1);
    painter.stamp(this.fireLights[Math.floor(noiseAt(Math.floor(time * 7), 5) * 3)], x - OVEN.x, 0);
  }

  // A candle's flame leans a bit to one side, then to the other.
  drawFlame(x, y, time) {
    const picture = this.candleFlames[[0, 0, 1, 0, 2, 1][Math.floor(time * 5) % 6]];
    this.painter.stamp(picture, x, y - 2);
  }
}
