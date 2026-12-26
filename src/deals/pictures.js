// The small pictures of the deals: what every deal does in the evening. One of them stands on its card before the results of
// the day, see news-cards.js, and all of them are on the page of the deals, see characters/deals.js. The boulder bar has one for
// a good evening and one for a bad one, and every invention has its own.
const DEAL_PICTURE = { width: 96, height: 52, ground: 47 };
const DEAL_BUST = { width: 28, height: 23, headRow: SPRITE.footY - 29, floorRow: SPRITE.footY + 1 };
const HEAD_BELOW = ['doctor-downside']; // he floats head down
const TALLER_BY = { 'professor-oops': 6 }; // squares
const TOWNSPEOPLE = [
  { hair: 'brown', top: 'blue' }, { hair: 'gold', top: 'red', skirt: true }, { hair: 'black', top: 'green' }, { hair: 'red', top: 'purple', skirt: true },
];

function standingFigure(look, { isFlipped = false, isSmiling = false } = {}) {
  const pose = { ...STANDING, smiling: isSmiling };
  const { legs, body, head } = personSprite(look, pose, isFlipped, 1);
  const whole = blankSprite();
  [legs, body, head].forEach((part) => whole.stamp(part));
  forgetDrawings(look);
  return whole;
}

// Head and shoulders of somebody, turned towards the words beside the picture.
function dealBust({ id, look }) {
  const { width, height, headRow, floorRow } = DEAL_BUST;
  const whole = standingFigure(look);
  const firstRow = HEAD_BELOW.includes(id) ? floorRow - height : headRow - (TALLER_BY[id] ?? 0);
  const firstColumn = SPRITE.footX - width / 2;
  const bust = new PixelLayer(width, height);
  bust.stamp(whole, -firstColumn, -firstRow);
  bust.canvas.className = 'deal-bust';
  bust.canvas.setAttribute('aria-hidden', 'true');
  return bust.canvas;
}

// ---- brushes for the pictures
function putFigure(layer, look, x, floor = DEAL_PICTURE.ground, options = {}) {
  const figure = standingFigure(look, options);
  layer.stamp(figure, x - SPRITE.footX, floor - SPRITE.footY);
}

function putHeadDown(layer, look, x, ceiling) {
  const figure = standingFigure(look);
  const { context } = layer;
  context.save();
  context.translate(x - SPRITE.footX, ceiling + SPRITE.footY);
  context.scale(1, -1);
  context.drawImage(figure.canvas, 0, 0);
  context.restore();
}

function fillDisc(layer, centerX, centerY, radius, color) {
  for (let row = -radius; row <= radius; row += 1) {
    const half = Math.round(Math.sqrt(radius * radius + 1 - row * row));
    layer.rect(centerX - half, centerY + row, half * 2 + 1, 1, color);
  }
}

function drawEveningOutside(layer) {
  const { width, height, ground } = DEAL_PICTURE;
  const { blue, grass, white } = PALETTE;
  layer.rect(0, 0, width, 18, blue[0]);
  layer.rect(0, 18, width, 14, '#24296b');
  layer.rect(0, 32, width, height, blue[1]);
  for (let i = 0; i < 26; i += 1) {
    const x = Math.floor(noiseAt(i, 3) * width);
    const y = Math.floor(noiseAt(i, 4) * 26);
    layer.dot(x, y, i % 4 === 0 ? white[4] : white[0]);
  }
  layer.rect(0, ground - 5, width, height, grass[0]);
  layer.rect(0, ground - 5, width, 1, grass[1]);
}

function drawEveningRoom(layer, wall = PALETTE.warm) {
  const { width, height, ground } = DEAL_PICTURE;
  const { wood } = PALETTE;
  layer.rect(0, 0, width, ground - 5, wall[1]);
  for (let x = 0; x < width; x += 12) layer.rect(x, 0, 1, ground - 5, wall[0]);
  layer.rect(0, ground - 6, width, 1, wood[0]);
  layer.rect(0, ground - 5, width, height, wood[2]);
  layer.rect(0, ground - 5, width, 1, wood[3]);
  layer.rect(0, ground, width, 1, wood[1]);
}

function drawPictureMoon(layer, x, y, radius) {
  const { gold, plaster } = PALETTE;
  fillDisc(layer, x, y, radius, plaster[4]);
  fillDisc(layer, x + 2, y + 1, 1, plaster[2]);
  layer.rect(x - 3, y - 2, 2, 1, gold[4]);
}

function drawPictureCoin(part, x, y) {
  const { gold } = PALETTE;
  part.rect(x + 1, y, 3, 5, gold[3]);
  part.rect(x, y + 1, 5, 3, gold[3]);
  part.rect(x + 1, y + 1, 1, 2, gold[4]);
  part.rect(x + 3, y + 1, 1, 3, gold[1]);
}

const drawPillar = (part, x, top, bottom, ramp) => {
  part.rect(x, top, 3, bottom - top, ramp[3]);
  part.rect(x + 2, top, 1, bottom - top, ramp[2]);
};

// ---- the pictures
function drawNightMarket(layer, { look }) {
  const { red, plaster, wood, purple, gold, green, blue } = PALETTE;
  drawEveningOutside(layer);
  drawPictureMoon(layer, 86, 8, 4);
  const stalls = [{ x: 3, cloth: red, goods: [gold, green, blue] }, { x: 58, cloth: purple, goods: [red, gold, green] }];
  stalls.forEach(({ x, cloth, goods }) => layer.outlined((part) => {
    drawPillar(part, x + 1, 18, 43, wood);
    drawPillar(part, x + 30, 18, 43, wood);
    for (let column = 0; column < 34; column += 1) {
      const isColoured = Math.floor(column / 5) % 2 === 0;
      const hang = column % 5 === 0 || column % 5 === 4 ? 9 : 11;
      part.rect(x + column, 11, 1, hang, isColoured ? cloth[2] : plaster[4]);
      part.dot(x + column, 11, isColoured ? cloth[3] : plaster[3]);
    }
    part.rect(x, 33, 34, 10, wood[2]);
    part.rect(x, 33, 34, 2, wood[4]);
    goods.forEach((ramp, i) => {
      part.rect(x + 4 + i * 10, 28, 6, 5, ramp[2]);
      part.rect(x + 4 + i * 10, 28, 6, 1, ramp[4]);
    });
  }));
  [[20, 23], [75, 23]].forEach(([x, y]) => {
    layer.rect(x - 2, y - 1, 5, 6, 'rgba(255, 206, 120, .3)');
    layer.rect(x - 1, y, 3, 4, gold[4]);
  });
  putFigure(layer, look, 47);
}

function drawMug(part, x, y) {
  const { gold, white } = PALETTE;
  part.rect(x, y + 1, 4, 4, gold[3]);
  part.rect(x, y, 4, 2, white[4]);
  part.rect(x + 4, y + 2, 1, 2, gold[1]);
}

// ---- the boulder hall
// Everybody on the wall is seen from behind. Hands and feet are where the holds are, measured from the middle of the hair.
const CLIMBING_POSES = [
  { hands: [[-7, -4], [7, 0]], feet: [[-5, 17], [6, 14]] },
  { hands: [[-7, 1], [6, -5]], feet: [[-7, 14], [4, 18]] },
  { hands: [[-6, -5], [8, -3]], feet: [[-3, 18], [7, 15]] },
];

function drawLimb(part, from, to, ramp) {
  const [fromX, fromY] = from;
  const [toX, toY] = to;
  part.line(fromX, fromY, toX, toY, ramp[3]);
  part.line(fromX + 1, fromY, toX + 1, toY, ramp[2]);
}

function drawClimber(layer, { hair, top, hasLongHair = false }, x, y, { hands, feet }) {
  const { skin, brown, black, gold } = PALETTE;
  const hairRamp = PALETTE[hair];
  const topRamp = PALETTE[top];
  layer.outlined((part) => {
    feet.forEach(([footX, footY], i) => {
      const hip = [x - 3 + i * 4, y + 12];
      drawLimb(part, hip, [x + footX, y + footY], brown);
      part.rect(x + footX - 1, y + footY, 4, 2, black[3]);
    });
    hands.forEach(([handX, handY], i) => {
      const shoulder = [x - 5 + i * 8, y + 7];
      drawLimb(part, shoulder, [x + handX, y + handY], topRamp);
      part.rect(x + handX, y + handY - 1, 2, 2, skin[3]);
    });
    part.rect(x - 4, y + 6, 8, 7, topRamp[3]);
    part.rect(x + 2, y + 6, 2, 7, topRamp[2]);
    part.rect(x - 2, y + 5, 4, 1, skin[2]);
    part.rect(x - 5, y + 2, 10, 2, skin[3]); // the ears
    part.rect(x - 4, y - 1, 8, 6, hairRamp[2]);
    part.rect(x - 3, y - 2, 6, 1, hairRamp[3]);
    part.rect(x - 3, y - 1, 3, 2, hairRamp[3]);
    if (hasLongHair) part.rect(x - 3, y + 5, 6, 4, hairRamp[2]);
    part.rect(x + 1, y + 10, 2, 3, gold[2]); // the bag with the chalk
  });
}

// One wall from side to side, with an edge, a steep part and a roof, and soft mats in front of it.
function drawBoulderHall(layer) {
  const { width, height } = DEAL_PICTURE;
  const { stone, wood, blue, red, gold, green, purple, white } = PALETTE;
  const colors = [red[3], blue[3], gold[3], green[3], purple[4]];
  layer.rect(0, 0, width, 41, stone[2]);
  layer.shape([[30, 0], [58, 0], [48, 41], [22, 41]], stone.map((color, i) => stone[Math.min(3, i + 1)]));
  layer.shape([[70, 0], [96, 0], [96, 41], [80, 41]], stone.map((color, i) => stone[Math.max(1, i - 1)]));
  layer.line(30, 0, 22, 41, stone[4]);
  layer.line(58, 0, 48, 41, stone[1]);
  layer.line(70, 0, 80, 41, stone[0]);
  for (let row = 0; row < 6; row += 1) {
    for (let column = 0; column < 12; column += 1) {
      const place = row * 12 + column;
      const x = column * 8 + (row % 2) * 4 + Math.floor(noiseAt(place, 5) * 3);
      const y = 3 + row * 7 + Math.floor(noiseAt(place, 6) * 3);
      const color = colors[Math.floor(noiseAt(place, 7) * colors.length)];
      layer.rect(x, y, 3, 2, color);
      layer.rect(x, y + 2, 3, 1, stone[0]);
    }
  }
  layer.rect(0, 41, width, 5, blue[2]);
  layer.rect(0, 41, width, 1, blue[4]);
  layer.rect(0, 45, width, 1, blue[0]);
  for (let x = 23; x < width; x += 24) layer.rect(x, 42, 1, 3, blue[1]);
  layer.rect(0, 46, width, height - 46, wood[2]);
  layer.rect(0, 46, width, 1, wood[3]);
  layer.rect(0, 0, width, 1, white[1]);
}

function drawMugs(part, x, y, count) {
  for (let i = 0; i < count; i += 1) drawMug(part, x + i * 8, y);
}

function drawGoodBarNight(layer, { look }) {
  const { wood } = PALETTE;
  const [low, reaching, steep] = CLIMBING_POSES;
  drawBoulderHall(layer);
  drawClimber(layer, { hair: 'brown', top: 'blue' }, 13, 13, low);
  drawClimber(layer, { hair: 'gold', top: 'red', hasLongHair: true }, 35, 7, reaching);
  drawClimber(layer, { hair: 'black', top: 'green' }, 53, 17, steep);
  drawClimber(layer, { hair: 'red', top: 'purple', hasLongHair: true }, 73, 5, low);
  putFigure(layer, look, 72, 50, { isSmiling: true });
  layer.outlined((part) => {
    part.rect(2, 41, 28, 2, wood[4]);
    part.rect(3, 43, 26, 9, wood[2]);
    part.rect(16, 43, 1, 9, wood[1]);
    drawMugs(part, 5, 36, 3);
  });
}

// Somebody has jumped for the top and is in the soup now.
function drawBadBarNight(layer, { look }) {
  const { stone, orange, gold, brown } = PALETTE;
  const [, reaching] = CLIMBING_POSES;
  drawBoulderHall(layer);
  drawClimber(layer, { hair: 'gold', top: 'red', hasLongHair: true }, 47, 7, reaching);
  putHeadDown(layer, TOWNSPEOPLE[2], 18, 5);
  putFigure(layer, look, 72, 50);
  layer.outlined((part) => {
    part.rect(5, 32, 27, 2, stone[4]);
    part.rect(6, 34, 25, 11, stone[1]);
    part.rect(8, 45, 21, 2, stone[0]);
    part.rect(9, 47, 3, 3, brown[2]);
    part.rect(25, 47, 3, 3, brown[2]);
  });
  layer.rect(6, 32, 25, 1, orange[3]);
  [[4, 26], [7, 20], [30, 24], [27, 18], [33, 29]].forEach(([x, y]) => {
    layer.rect(x, y, 2, 2, orange[3]);
    layer.dot(x, y, gold[4]);
  });
}

function drawBeetle(part, x, y, ramp) {
  const long = 7;
  const high = 5;
  part.rect(x + 1, y, long - 2, high, ramp[2]);
  part.rect(x, y + 1, long, high - 2, ramp[2]);
  part.rect(x + 1, y, long - 3, 1, ramp[4]);
  part.rect(x + Math.floor(long / 2), y, 1, high, ramp[0]);
  part.rect(x + long, y + 1, 2, 2, ramp[1]);
  part.rect(x + long + 1, y - 1, 1, 2, ramp[1]); // the horn
}

// The museum has more beetles than walls.
function drawBeetleDrawers(layer, { look }) {
  const { green, red, blue, purple, orange, wood, plaster } = PALETTE;
  const ramps = [green, red, blue, purple, orange];
  drawEveningRoom(layer);
  layer.outlined((part) => {
    part.rect(3, 3, 62, 42, wood[3]);
    part.rect(3, 3, 62, 1, wood[4]);
    part.rect(3, 44, 62, 1, wood[2]);
  });
  for (let row = 0; row < 4; row += 1) {
    for (let column = 0; column < 4; column += 1) {
      const x = 6 + column * 15;
      const y = 6 + row * 9;
      layer.rect(x, y, 12, 8, plaster[4]);
      drawBeetle(layer, x + 1, y + 2, ramps[(column + row * 3) % ramps.length]);
    }
  }
  putFigure(layer, look, 80, DEAL_PICTURE.ground, { isFlipped: true });
}

// The largest computer has a mouth, and gold falls out of it. Its owner has turned round to it, with the switch in his hand.
function drawFlowingGold(layer, { look }) {
  const { black, blue, green, red } = PALETTE;
  const curve = [[12, 21], [18, 16], [24, 18], [35, 10]];
  drawEveningRoom(layer, black);
  layer.rect(4, 4, 40, 39, black[2]);
  layer.rect(4, 4, 40, 1, black[4]);
  for (let y = 6; y < 41; y += 4) {
    layer.rect(5, y, 38, 3, black[1]);
    for (let x = 6; x < 42; x += 2) layer.dot(x, y + 1, noiseAt(x, y) > 0.75 ? red[3] : green[4]);
  }
  layer.outlined((part) => part.rect(9, 8, 30, 17, blue[1]));
  curve.slice(1).forEach(([x, y], i) => layer.line(...curve[i], x, y, green[4]));
  layer.rect(33, 10, 3, 1, green[4]);
  layer.rect(35, 10, 1, 3, green[4]);
  layer.rect(17, 30, 14, 3, black[0]);
  layer.outlined((part) => {
    [[19, 31], [25, 33], [21, 37]].forEach(([x, y]) => drawPictureCoin(part, x, y));
    for (let row = 0; row < 5; row += 1) {
      for (let i = 0; i < 5 - row; i += 1) drawPictureCoin(part, 14 + i * 5 + Math.round(row * 2.5), 43 - row * 4);
    }
  });
  putFigure(layer, look, 67, DEAL_PICTURE.ground, { isFlipped: true, isSmiling: true });
}

function drawSmallHouse(layer, x, y, light) {
  const { plaster, roof } = PALETTE;
  const roofHeight = 4;
  layer.outlined((part) => {
    part.rect(x, y, 12, 9, plaster[2]);
    part.rect(x + 10, y, 2, 9, plaster[1]);
    for (let row = 0; row < roofHeight; row += 1) {
      const inset = Math.round((roofHeight - 1 - row) * 1.5);
      part.rect(x - 1 + inset, y - roofHeight + row, 14 - inset * 2, 1, row === 2 ? roof[1] : roof[2]);
    }
    part.rect(x + 3, y + 3, 3, 3, light);
  });
}

function drawHousesOnStrings(layer, { look }) {
  const { blue, wood } = PALETTE;
  const houses = [[4, 33], [22, 35], [62, 35], [80, 33]];
  drawEveningOutside(layer);
  houses.forEach(([x, y]) => layer.line(x + 6, y - 5, 48, 16, blue[4]));
  houses.forEach(([x, y]) => drawSmallHouse(layer, x, y, blue[4]));
  layer.outlined((part) => {
    part.rect(44, 40, 9, 8, wood[2]);
    part.rect(40, 38, 17, 3, wood[3]);
    part.rect(40, 38, 17, 1, wood[4]);
  });
  putFigure(layer, look, 48, 38, { isSmiling: true });
  fillDisc(layer, 48, 5, 3, blue[4]);
}

HATS.pictureCrown = (brush) => {
  const { gold } = PALETTE;
  brush(2, -2, 8, 3, gold[3]);
  [2, 5, 9].forEach((x) => brush(x, -4, 1, 2, gold[3]));
  brush(2, 0, 8, 1, gold[1]);
};
const FOREIGN_KINGS = [
  { x: 12, top: 'blue', beard: 'white' }, { x: 30, top: 'green', beard: 'brown' }, { x: 66, top: 'purple', beard: 'gold' }, { x: 84, top: 'orange', beard: 'black' },
];

function drawSoupWithKings(layer, { look }) {
  const { red, wood, white, orange } = PALETTE;
  const plates = [18, 36, 56, 74];
  drawEveningRoom(layer, red);
  putFigure(layer, look, 48, 43, { isSmiling: true });
  FOREIGN_KINGS.forEach(({ x, top, beard }) => {
    const king = { hair: 'white', top, beard, hat: 'pictureCrown' };
    putFigure(layer, king, x, 44, { isFlipped: x > 48, isSmiling: true });
  });
  layer.outlined((part) => {
    part.rect(2, 36, 92, 3, wood[4]);
    part.rect(5, 39, 86, 11, wood[2]);
  });
  layer.outlined((part) => plates.forEach((x) => {
    part.rect(x, 32, 9, 2, white[4]);
    part.rect(x + 1, 34, 7, 2, white[2]);
  }));
  plates.forEach((x) => layer.rect(x + 1, 32, 7, 1, orange[3]));
}

// The upper half of the house of Glenn is not there yet, only squares, and a bar shows how far it is.
function drawHalfLoadedHouse(layer, { look }) {
  const { plaster, roof, gold, wood, black, green } = PALETTE;
  const { width, height, ground } = DEAL_PICTURE;
  const floor = ground - 4;
  const house = new PixelLayer(width, height);
  drawEveningOutside(layer);
  house.outlined((part) => {
    part.rect(12, 15, 38, floor - 15, plaster[3]);
    part.rect(47, 15, 3, floor - 15, plaster[2]);
    for (let row = 0; row < 9; row += 1) {
      const inset = Math.floor((8 - row) * 0.9);
      part.rect(10 + inset, 6 + row, 42 - inset * 2, 1, row % 3 === 2 ? roof[1] : roof[2]);
    }
    part.rect(16, 28, 6, 6, gold[4]);
    part.rect(18, 28, 1, 6, plaster[1]);
    part.rect(34, 28, 9, 15, wood[2]);
    part.dot(41, 36, gold[3]);
  });
  layer.stamp(house);
  for (let y = 4; y < 26; y += 4) {
    for (let x = 8; x < 56; x += 4) {
      const [, , , cover] = house.context.getImageData(x + 1, y + 1, 1, 1).data;
      const isHouse = cover > 0;
      if (isHouse) layer.rect(x, y, 4, 4, (x + y) % 8 ? '#f04fc0' : black[0]);
    }
  }
  layer.outlined((part) => part.rect(12, 46, 38, 4, black[1]));
  layer.rect(13, 47, 18, 2, green[3]);
  putFigure(layer, look, 74);
}

function drawFloatingSupper(layer, { look }) {
  const { orange, white, stone, gold, wood, red, brown, blue } = PALETTE;
  drawEveningRoom(layer, PALETTE.purple);
  putFigure(layer, look, 80);
  layer.outlined((part) => { // the table has stayed
    part.rect(8, 36, 34, 2, wood[4]);
    part.rect(11, 38, 2, 8, wood[3]);
    part.rect(37, 38, 2, 8, wood[3]);
    part.rect(29, 34, 7, 1, stone[4]); // and so has the spoon
    part.rect(34, 33, 3, 2, stone[4]);
  });
  layer.outlined((part) => {
    part.rect(12, 26, 14, 2, white[4]);
    part.rect(14, 28, 10, 3, white[2]);
  });
  [[13, 21, 5], [20, 17, 4], [15, 13, 3]].forEach(([x, y, size]) => {
    layer.outlined((part) => part.rect(x, y, size, 3, orange[3]));
    layer.dot(x, y, gold[4]);
  });
  layer.outlined((part) => ITEMS.hen(part, 36, 14, 1));
  layer.outlined((part) => { // a sock and a hat are under the ceiling
    part.rect(49, 1, 3, 6, red[3]);
    part.rect(49, 5, 6, 3, red[3]);
    part.rect(49, 2, 3, 1, white[4]);
  });
  layer.outlined((part) => {
    part.rect(1, 1, 12, 2, blue[2]);
    part.rect(4, 3, 6, 4, blue[2]);
    part.rect(4, 3, 6, 1, gold[3]);
  });
  layer.outlined((part) => { // the chair leaves, too
    part.rect(49, 21, 2, 15, brown[3]);
    part.rect(49, 28, 10, 2, brown[4]);
    part.rect(57, 30, 2, 6, brown[3]);
  });
}

function drawMachine(part, x, y, width, height, ramp) {
  part.rect(x, y, width, height, ramp[2]);
  part.rect(x, y, width, 2, ramp[4]);
  part.rect(x + width - 3, y + 2, 3, height - 2, ramp[1]);
  [[2, 4], [width - 6, 4], [2, height - 4], [width - 6, height - 4]].forEach(([left, top]) => part.rect(x + left, y + top, 2, 2, ramp[4]));
}

function drawCoinWasher(layer, { look }) {
  const { black, stone, blue, white } = PALETTE;
  drawEveningRoom(layer);
  layer.outlined((part) => {
    part.rect(0, 34, 70, 4, black[2]);
    [4, 18, 52, 66].forEach((x) => part.rect(x, 38, 2, 8, stone[2]));
  });
  for (let x = 1; x < 70; x += 5) layer.rect(x, 35, 2, 1, black[4]);
  layer.outlined((part) => drawMachine(part, 20, 10, 24, 24, blue));
  layer.rect(26, 17, 12, 8, blue[4]);
  [[28, 19], [33, 21]].forEach(([x, y]) => layer.rect(x, y, 2, 2, white[4]));
  layer.outlined((part) => { // one goes in, and two come out
    drawPictureCoin(part, 8, 28);
    [[50, 28], [57, 28]].forEach(([x, y]) => drawPictureCoin(part, x, y));
  });
  putFigure(layer, look, 79);
}

function drawTickleEngine(layer) {
  const { purple, red, gold, white, blue } = PALETTE;
  drawEveningOutside(layer);
  const feather = (part, x, y, ramp) => {
    part.rect(x, y, 3, 8, ramp[3]);
    part.rect(x + 1, y - 2, 2, 12, ramp[4]);
    part.rect(x - 1, y + 2, 2, 5, ramp[2]);
  };
  layer.outlined((part) => {
    drawMachine(part, 35, 16, 26, 27, purple);
    part.rect(41, 9, 3, 7, gold[2]);
    part.rect(39, 7, 7, 2, gold[3]);
    part.line(35, 22, 24, 13, gold[2]);
    part.line(35, 23, 24, 14, gold[1]);
    part.line(60, 22, 72, 13, gold[2]);
    part.line(60, 23, 72, 14, gold[1]);
  });
  layer.outlined((part) => {
    fillDisc(part, 48, 30, 6, gold[3]);
    part.rect(47, 26, 2, 5, red[2]);
  });
  [[12, false], [84, true]].forEach(([x, isFlipped], i) => {
    putFigure(layer, TOWNSPEOPLE[i], x, 45, { isFlipped, isSmiling: true });
    layer.rect(x - 9, 9, 3, 1, white[4]); // they laugh
    layer.rect(x + 6, 9, 3, 1, white[4]);
    layer.rect(x - 2, 6, 1, 3, white[4]);
  });
  layer.outlined((part) => feather(part, 21, 16, red));
  layer.outlined((part) => feather(part, 72, 16, blue));
}

function drawCoinEater(layer, { look }) {
  const { green, white, red, black } = PALETTE;
  drawEveningRoom(layer);
  layer.outlined((part) => {
    drawMachine(part, 6, 6, 38, 37, green);
    part.rect(10, 43, 6, 3, green[1]);
    part.rect(34, 43, 6, 3, green[1]);
  });
  [14, 29].forEach((x) => {
    layer.rect(x, 11, 7, 6, white[4]);
    layer.rect(x + 4, 13, 3, 3, black[0]);
  });
  layer.rect(12, 21, 26, 17, black[0]);
  layer.rect(17, 33, 16, 5, red[3]);
  for (let x = 12; x < 38; x += 4) {
    layer.rect(x, 21, 3, 3, white[4]);
    layer.rect(x + 1, 24, 1, 1, white[4]);
  }
  layer.outlined((part) => [[22, 27], [40, 25], [49, 19], [55, 27], [58, 13]].forEach(([x, y]) => drawPictureCoin(part, x, y)));
  putFigure(layer, look, 81);
}

function drawToastCannon(layer, { look }) {
  const { black, wood, stone, orange } = PALETTE;
  drawEveningOutside(layer);
  drawPictureMoon(layer, 84, 10, 7);
  putFigure(layer, look, 13);
  layer.outlined((part) => {
    for (let step = 0; step < 24; step += 1) {
      const y = 38 - Math.round(step * 0.6);
      part.rect(28 + step, y - 5, 2, 10, black[2]);
      part.rect(28 + step, y - 5, 2, 2, black[4]);
    }
    part.rect(50, 17, 4, 13, stone[3]);
  });
  layer.outlined((part) => {
    fillDisc(part, 37, 41, 5, wood[3]);
    fillDisc(part, 37, 41, 1, wood[1]);
  });
  const toast = (part, x, y) => {
    part.rect(x, y, 7, 7, orange[1]);
    part.rect(x + 1, y + 1, 5, 5, orange[4]);
  };
  layer.outlined((part) => [[57, 16], [67, 9], [77, 12]].forEach(([x, y]) => toast(part, x, y)));
  [[53, 13], [55, 27], [58, 25]].forEach(([x, y]) => layer.rect(x, y, 2, 2, stone[4]));
}

function drawScreamingClock(layer) {
  const { wood, plaster, red, black, gold, blue, white, skin, brown } = PALETTE;
  drawEveningRoom(layer, PALETTE.blue);
  layer.outlined((part) => {
    part.rect(10, 3, 26, 41, wood[2]);
    part.rect(8, 2, 30, 3, wood[4]);
    part.rect(8, 42, 30, 3, wood[3]);
  });
  layer.outlined((part) => fillDisc(part, 23, 18, 11, plaster[4]));
  [[23, 8], [33, 18], [13, 18]].forEach(([x, y]) => layer.dot(x, y, black[0]));
  [18, 27].forEach((x) => layer.rect(x, 12, 2, 4, black[0]));
  layer.rect(20, 19, 7, 7, red[1]);
  layer.rect(21, 23, 5, 3, red[3]);
  layer.outlined((part) => {
    part.rect(22, 33, 1, 5, gold[2]);
    fillDisc(part, 22, 38, 2, gold[3]);
  });
  [[41, 13, 48, 8], [42, 18, 51, 18], [41, 23, 48, 28]].forEach(([x0, y0, x1, y1]) => layer.line(x0, y0, x1, y1, gold[4]));
  layer.outlined((part) => { // nobody sleeps
    part.rect(54, 20, 3, 25, wood[3]);
    part.rect(91, 28, 3, 17, wood[3]);
    part.rect(57, 36, 34, 6, wood[2]);
    part.rect(57, 29, 12, 6, white[3]);
    part.rect(67, 31, 24, 7, blue[3]);
    part.rect(67, 31, 24, 1, blue[4]);
  });
  layer.outlined((part) => {
    part.rect(58, 22, 9, 9, skin[3]);
    part.rect(58, 21, 9, 3, brown[2]);
  });
  [60, 64].forEach((x) => {
    layer.rect(x - 1, 25, 3, 3, white[4]);
    layer.dot(x, 26, black[0]);
  });
}

// "words" stand on the card when the owner of the deal has nothing to say himself.
const DEAL_PICTURES = {
  'telon-pusk': { draw: drawFlowingGold, words: 'The barn hums all night. Gold falls out of it, and nobody can sleep.' },
  'shady-sid': { draw: drawNightMarket, words: 'Business was good tonight. Nobody has seen anything.' },
  'adam-wondra': { draw: drawGoodBarNight, bad: drawBadBarNight, words: 'A full wall and a full bar. Nobody fell on anybody.' },
  'barnaby-bugg': { draw: drawBeetleDrawers, words: 'The people love the beetles. The beetles love their supper.' },
  'zark-muckerberg': { draw: drawHousesOnStrings, words: 'Every house is connected now. Nobody has left one for days.' },
  'al-liance': { draw: drawSoupWithKings, words: 'Your friends send their best wishes, and a little gold.' },
  'doctor-downside': { draw: drawFloatingSupper, words: 'Supper was above the table again.' },
};
const EVENT_PICTURES = { 'glitchy-glenn': { draw: drawHalfLoadedHouse } }; // for what happens only once, see EVENING_EVENTS
const INVENTION_PICTURES = {
  'Coin washer': { draw: drawCoinWasher, words: 'The coins are clean, and there are more of them.' },
  'Tickle engine': { draw: drawTickleEngine, words: 'The whole town laughed. It had no choice.' },
  'Coin eater': { draw: drawCoinEater, words: 'It was hungry again. It only likes gold.' },
  'Toast cannon': { draw: drawToastCannon, words: 'The moon got its toast. It did not say thank you.' },
  'Screaming clock': { draw: drawScreamingClock, words: 'It was three o\u2019clock. Everybody knows it.' },
};

const pictureOfDeal = (id, title) => INVENTION_PICTURES[title] ?? DEAL_PICTURES[id] ?? EVENT_PICTURES[id];

// { id, look, title, isBad }: a canvas, drawn anew every time because the card moves it in anew.
function dealPicture({ id, look, title, isBad = false }) {
  const { draw, bad = draw } = pictureOfDeal(id, title);
  const drawThis = isBad ? bad : draw;
  const layer = new PixelLayer(DEAL_PICTURE.width, DEAL_PICTURE.height);
  drawThis(layer, { look });
  layer.canvas.className = 'deal-picture';
  layer.canvas.style.setProperty('--wide', DEAL_PICTURE.width);
  layer.canvas.setAttribute('aria-hidden', 'true');
  return layer.canvas;
}
