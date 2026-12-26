// The small pictures of the deals: what every deal does in the evening. One of them stands on its card before the results of
// the day, see news-cards.js, and all of them are on the page of the deals, see characters/deals.js. The boulder bar has one for
// a good evening and one for a bad one, and every invention has its own.
const DEAL_PICTURE = { width: 96, height: 52, ground: 47 };
const DEAL_BUST = { width: 28, height: 23, headRow: SPRITE.footY - 29, floorRow: SPRITE.footY + 1 };
const HEAD_BELOW = ['doctor-downside']; // he floats head down
const TALLER_BY = { 'professor-oops': 6, 'doctor-pricey': 4 }; // squares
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

function drawBread(part, x, y) {
  const { orange, gold } = PALETTE;
  part.rect(x + 1, y, 7, 1, gold[3]);
  part.rect(x, y + 1, 9, 3, orange[3]);
  part.rect(x + 1, y + 4, 7, 1, orange[2]);
  [2, 4, 6].forEach((cut) => part.rect(x + cut, y + 1, 1, 1, orange[1]));
}

function drawPictureHouse(part, x, y, width, wall, roof, window) {
  const floor = DEAL_PICTURE.ground - 4;
  const roofHeight = 9;
  part.rect(x, y + roofHeight, width, floor - y - roofHeight, wall[3]);
  part.rect(x + width - 3, y + roofHeight, 3, floor - y - roofHeight, wall[2]);
  for (let row = 0; row < roofHeight; row += 1) {
    const inset = Math.floor((roofHeight - 1 - row) * 0.9);
    part.rect(x - 2 + inset, y + row, width + 4 - inset * 2, 1, row % 3 === 2 ? roof[1] : roof[2]);
  }
  part.rect(x + 4, y + roofHeight + 4, 6, 6, window);
  part.rect(x + 6, y + roofHeight + 4, 1, 6, wall[1]);
}

const drawPillar = (part, x, top, bottom, ramp) => {
  part.rect(x, top, 3, bottom - top, ramp[3]);
  part.rect(x + 2, top, 1, bottom - top, ramp[2]);
};

// ---- the pictures
function drawHummingBarn(layer, { look }) {
  const { roof, wood, black, green, gold, red } = PALETTE;
  const inside = { x: 12, y: 18, width: 50, height: 25 };
  drawEveningOutside(layer);
  layer.outlined((part) => {
    part.rect(6, 14, 62, 29, roof[2]);
    for (let x = 6; x < 68; x += 5) part.rect(x, 14, 1, 29, roof[1]);
    for (let row = 0; row < 11; row += 1) {
      const inset = Math.floor((10 - row) * 2);
      part.rect(3 + inset, 4 + row, 68 - inset * 2, 1, row % 3 === 2 ? wood[1] : wood[2]);
    }
    part.rect(inside.x, inside.y, inside.width, inside.height, black[0]);
  });
  [14, 26, 38, 50].forEach((x, rack) => {
    layer.rect(x, 20, 10, 23, black[2]);
    layer.rect(x, 20, 10, 1, black[4]);
    [0, 1, 2, 3, 4].forEach((shelf) => {
      layer.rect(x + 1, 22 + shelf * 4, 8, 3, black[1]);
      [0, 2, 4].forEach((lamp) => {
        const isRed = noiseAt(rack * 7 + shelf, lamp) > 0.75;
        layer.dot(x + 2 + lamp, 23 + shelf * 4, isRed ? red[3] : green[4]);
      });
    });
  });
  [[70, 10], [75, 7], [80, 4]].forEach(([x, y], i) => { // it hums
    layer.rect(x, y, 1, 5 + i * 3, gold[3]);
    layer.dot(x - 1, y - 1, gold[3]);
    layer.dot(x - 1, y + 5 + i * 3, gold[3]);
  });
  putFigure(layer, look, 80);
}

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

function drawOpenDoor(layer, { look }) {
  const { plaster, roof, gold, red, wood } = PALETTE;
  drawEveningOutside(layer);
  layer.outlined((part) => {
    part.rect(4, 12, 44, 31, plaster[3]);
    part.rect(44, 12, 4, 31, plaster[2]);
    for (let row = 0; row < 10; row += 1) {
      const inset = Math.floor((9 - row) * 1.6);
      part.rect(1 + inset, 3 + row, 50 - inset * 2, 1, row % 3 === 2 ? roof[1] : roof[2]);
    }
    part.rect(22, 18, 18, 25, wood[3]);
    part.rect(24, 20, 14, 23, gold[4]);
    part.map(['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'], { '#': red[3] }, 9, 20); // a heart beside the door
  });
  for (let row = 0; row < 5; row += 1) layer.rect(23 - row, 43 + row, 18 + row * 2, 1, 'rgba(255, 241, 142, .4)');
  putFigure(layer, look, 32, 45);
  [62, 82].forEach((x, i) => putFigure(layer, TOWNSPEOPLE[i], x, DEAL_PICTURE.ground, { isFlipped: true, isSmiling: true }));
}

function drawClimbingWall(layer) {
  const { stone, red, blue, gold, green } = PALETTE;
  const colors = [red[3], blue[3], gold[3], green[3]];
  drawEveningRoom(layer);
  layer.outlined((part) => {
    part.rect(4, 2, 46, 41, stone[2]);
    part.rect(4, 2, 46, 1, stone[4]);
    part.rect(47, 2, 3, 41, stone[1]);
    part.line(4, 16, 20, 9, stone[3]);
    part.line(20, 9, 47, 22, stone[1]);
  });
  for (let i = 0; i < 17; i += 1) {
    const x = 7 + (i % 5) * 9 + Math.floor(noiseAt(i, 5) * 3);
    const y = 6 + Math.floor(i / 5) * 10 + Math.floor(noiseAt(i, 6) * 4);
    layer.rect(x, y, 3, 2, colors[i % 4]);
    layer.rect(x, y + 2, 3, 1, stone[0]);
  }
}

function drawBarTable(part, x) {
  const { wood } = PALETTE;
  part.rect(x, 34, 26, 2, wood[4]);
  part.rect(x + 1, 36, 24, 9, wood[2]);
  part.rect(x + 12, 36, 1, 9, wood[1]);
}

function drawMug(part, x, y) {
  const { gold, white } = PALETTE;
  part.rect(x, y + 1, 4, 4, gold[3]);
  part.rect(x, y, 4, 2, white[4]);
  part.rect(x + 4, y + 2, 1, 2, gold[1]);
}

function drawGoodBarNight(layer, { look }) {
  drawClimbingWall(layer);
  putFigure(layer, TOWNSPEOPLE[0], 14, 37, { isSmiling: true });
  putFigure(layer, TOWNSPEOPLE[1], 36, 31, { isSmiling: true });
  putFigure(layer, look, 62, DEAL_PICTURE.ground, { isSmiling: true });
  layer.outlined((part) => {
    drawBarTable(part, 69);
    [72, 80, 88].forEach((x) => drawMug(part, x, 29));
  });
}

// Somebody has jumped for the top and is in the soup now.
function drawBadBarNight(layer, { look }) {
  const { stone, orange, gold, brown } = PALETTE;
  drawClimbingWall(layer);
  putFigure(layer, look, 60);
  putHeadDown(layer, TOWNSPEOPLE[2], 82, 2);
  layer.outlined((part) => {
    part.rect(70, 29, 24, 2, stone[4]);
    part.rect(71, 31, 22, 10, stone[2]);
    part.rect(73, 41, 18, 2, stone[1]);
    part.rect(74, 43, 3, 3, brown[2]);
    part.rect(87, 43, 3, 3, brown[2]);
  });
  layer.rect(71, 29, 22, 1, orange[3]);
  [[69, 23], [72, 18], [93, 21], [90, 16], [67, 27]].forEach(([x, y]) => {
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

// A large one from the side: round wings, a head with a horn that bends upwards, and three legs. "size" is half its length.
function drawLargeBeetle(part, x, y, ramp, size) {
  const high = size * 0.62;
  const legLong = Math.round(size * 0.3);
  const headX = x + size * 1.05;
  const hornX = Math.round(headX + size * 0.3);
  [-0.55, 0, 0.55].forEach((at) => part.rect(x + at * size, y + high - 1, 1, legLong + 1, ramp[0]));
  part.blob(headX, y + high * 0.3, size * 0.38, high * 0.5, ramp, -0.15);
  part.blob(x, y, size, high, ramp);
  part.line(x + size * 0.45, y - high * 0.8, x + size * 0.55, y + high * 0.75, ramp[0]);
  part.line(hornX, y, hornX + size * 0.25, y - high * 0.5, ramp[1]);
  part.line(hornX + size * 0.25, y - high * 0.5, hornX + size * 0.1, y - high * 1.1, ramp[1]);
}

function drawBeetleMuseum(layer, { look }) {
  const { blue, green, red, purple, gold, orange, plaster, wood } = PALETTE;
  const frames = [[4, 4, green], [24, 4, red], [4, 20, blue], [24, 20, orange]];
  drawEveningRoom(layer, PALETTE.green);
  frames.forEach(([x, y, ramp]) => {
    layer.outlined((part) => {
      part.rect(x, y, 16, 12, gold[2]);
      part.rect(x + 2, y + 2, 12, 8, plaster[4]);
    });
    drawBeetle(layer, x + 3, y + 4, ramp);
  });
  putFigure(layer, look, 58);
  layer.outlined((part) => { // the largest one has a place of his own
    part.rect(72, 34, 22, 11, wood[3]);
    part.rect(71, 32, 24, 2, wood[4]);
    part.rect(79, 38, 8, 3, gold[3]);
  });
  layer.outlined((part) => drawLargeBeetle(part, 81, 25, purple, 7));
  layer.rect(72, 14, 22, 18, 'rgba(147, 216, 246, .22)');
  layer.rect(72, 14, 22, 1, blue[4]);
  layer.rect(75, 17, 1, 9, blue[4]);
}

// Everybody looks into a small light, and nobody at the others.
function drawGlowingBoards(layer, { look }) {
  const { blue, black, white, red } = PALETTE;
  drawEveningOutside(layer);
  layer.outlined((part) => {
    part.rect(29, 3, 38, 15, black[2]);
    part.rect(31, 5, 34, 11, blue[2]);
  });
  layer.map(['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'], { '#': red[3] }, 34, 7);
  [[44, 7, 17], [44, 10, 13], [44, 13, 15]].forEach(([x, y, long]) => layer.rect(x, y, long, 1, white[3]));
  putFigure(layer, look, 48);
  [[8, false], [25, true], [70, false], [87, true]].forEach(([x, isFlipped], i) => {
    const side = isFlipped ? -1 : 1;
    const board = x + side * 5 - 2;
    putFigure(layer, TOWNSPEOPLE[i], x, DEAL_PICTURE.ground, { isFlipped });
    layer.rect(board - 2, 27, 9, 10, 'rgba(147, 216, 246, .35)');
    layer.outlined((part) => part.rect(board, 29, 5, 6, blue[4]));
  });
}

function drawFriendsEverywhere(layer, { look }) {
  const { orange, gold, green, red, blue, white, purple } = PALETTE;
  const { width, height } = DEAL_PICTURE;
  layer.rect(0, 0, width, 14, purple[2]);
  layer.rect(0, 14, width, 12, red[2]);
  layer.rect(0, 26, width, 16, orange[3]);
  fillDisc(layer, 60, 30, 10, gold[4]);
  layer.rect(0, 36, width, 7, blue[2]);
  [[50, 38, 16], [54, 40, 12], [57, 42, 8]].forEach(([x, y, long]) => layer.rect(x, y, long, 1, gold[3]));
  layer.rect(0, 43, width, height, orange[4]);
  layer.rect(0, 43, width, 1, gold[4]);
  putFigure(layer, look, 20, DEAL_PICTURE.ground, { isSmiling: true });
  const friends = [{ x: 58, look: { hair: 'black', top: 'orange', skirt: true }, flag: [green, white, green] }, { x: 80, look: { hair: 'white', top: 'blue', beard: 'white' }, flag: [blue, gold, blue] }];
  friends.forEach(({ x, look: friend, flag }) => {
    layer.outlined((part) => {
      part.rect(x + 9, 8, 1, 38, PALETTE.wood[3]);
      flag.forEach((ramp, row) => part.rect(x - 3, 8 + row * 3, 12, 3, ramp[3]));
    });
    putFigure(layer, friend, x, DEAL_PICTURE.ground, { isFlipped: true, isSmiling: true });
  });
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

function drawHouseOfGlenn(layer, { look }) {
  const { plaster, roof, gold, wood } = PALETTE;
  const whole = new PixelLayer(DEAL_PICTURE.width, DEAL_PICTURE.height);
  drawEveningOutside(layer);
  whole.outlined((part) => {
    drawPictureHouse(part, 12, 6, 38, plaster, roof, gold[4]);
    part.rect(34, 28, 9, 15, wood[2]);
    part.dot(41, 36, gold[3]);
  });
  const strips = [[0, 13, 0], [13, 4, 5], [17, 8, 0], [25, 3, -6], [28, 7, 0], [35, 4, 4], [39, 13, 0]]; // [from, rows, shift]
  strips.forEach(([from, rows, shift]) => {
    layer.context.drawImage(whole.canvas, 0, from, whole.width, rows, shift, from, whole.width, rows);
  });
  [[2, 14, 8, '#4fe0e0'], [55, 14, 9, '#f04fc0'], [1, 26, 6, '#f04fc0'], [54, 36, 7, '#4fe0e0'], [58, 5, 5, '#4fe0e0']].forEach(([x, y, long, color]) => layer.rect(x, y, long, 1, color));
  layer.rect(24, 19, 4, 3, '#4fe0e0');
  layer.rect(63, 9, 3, 3, '#f04fc0');
  putFigure(layer, look, 74);
}

function drawMachine(part, x, y, width, height, ramp) {
  part.rect(x, y, width, height, ramp[2]);
  part.rect(x, y, width, 2, ramp[4]);
  part.rect(x + width - 3, y + 2, 3, height - 2, ramp[1]);
  [[2, 4], [width - 6, 4], [2, height - 4], [width - 6, height - 4]].forEach(([left, top]) => part.rect(x + left, y + top, 2, 2, ramp[4]));
}

function drawCoinWasher(layer, { look }) {
  const { blue, white, stone, wood } = PALETTE;
  drawEveningRoom(layer);
  layer.outlined((part) => drawMachine(part, 8, 10, 36, 33, stone));
  layer.outlined((part) => fillDisc(part, 25, 27, 10, blue[2]));
  fillDisc(layer, 25, 27, 8, blue[3]);
  layer.outlined((part) => [[19, 22], [26, 28], [27, 20], [19, 30]].forEach(([x, y]) => drawPictureCoin(part, x, y)));
  [[12, 5, 3], [20, 2, 2], [33, 4, 3], [42, 7, 2], [47, 2, 2]].forEach(([x, y, radius]) => {
    fillDisc(layer, x, y, radius, blue[4]);
    layer.dot(x - 1, y - 1, white[4]);
  });
  layer.outlined((part) => {
    part.rect(46, 37, 18, 8, wood[3]);
    part.rect(46, 37, 18, 1, wood[4]);
    [[47, 32], [53, 32], [58, 32], [50, 28], [55, 28]].forEach(([x, y]) => drawPictureCoin(part, x, y));
  });
  putFigure(layer, look, 80);
}

function drawBreadOrgan(layer, { look }) {
  const { wood, gold, white, black } = PALETTE;
  drawEveningRoom(layer);
  layer.outlined((part) => {
    [16, 12, 8, 4, 8, 12, 16].forEach((top, i) => {
      part.rect(8 + i * 6, top, 4, 26 - top, gold[3]);
      part.rect(11 + i * 6, top, 1, 26 - top, gold[1]);
      part.rect(9 + i * 6, 20, 2, 2, black[0]);
    });
    part.rect(5, 25, 46, 18, wood[3]);
    part.rect(5, 25, 46, 1, wood[4]);
    part.rect(10, 29, 36, 3, white[4]);
    for (let x = 13; x < 46; x += 4) part.rect(x, 29, 2, 2, black[0]);
  });
  layer.outlined((part) => [[14, 38], [28, 39], [40, 37], [52, 40], [53, 19], [38, 2]].forEach(([x, y]) => drawBread(part, x, y)));
  [[57, 6], [66, 2]].forEach(([x, y]) => { // it sings
    layer.rect(x, y, 1, 7, white[4]);
    layer.rect(x, y, 4, 2, white[4]);
    layer.rect(x - 2, y + 6, 3, 2, white[4]);
  });
  putFigure(layer, look, 80);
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
  'telon-pusk': { draw: drawHummingBarn, words: 'The barn hums all night. The whole town hums now, but not happily.' },
  'shady-sid': { draw: drawNightMarket, words: 'Business was good tonight. Nobody has seen anything.' },
  'doctor-pricey': { draw: drawOpenDoor, words: 'The door is open for everybody. The bill comes to you.' },
  'adam-wondra': { draw: drawGoodBarNight, bad: drawBadBarNight, words: 'A full wall and a full bar. Nobody fell on anybody.' },
  'barnaby-bugg': { draw: drawBeetleMuseum, words: 'The people love the beetles. The beetles love their supper.' },
  'zark-muckerberg': { draw: drawGlowingBoards, words: 'Everybody is together tonight. Nobody has noticed it.' },
  'al-liance': { draw: drawFriendsEverywhere, words: 'Your friends send their best wishes, and a little gold.' },
  'doctor-downside': { draw: drawFloatingSupper, words: 'Supper was above the table again.' },
  'glitchy-glenn': { draw: drawHouseOfGlenn, words: 'His house was in two places tonight. The people do not look out of the window.' },
};
const INVENTION_PICTURES = {
  'Coin washer': { draw: drawCoinWasher, words: 'The coins are clean, and there are more of them.' },
  'Bread organ': { draw: drawBreadOrgan, words: 'It played three songs and eleven loaves.' },
  'Tickle engine': { draw: drawTickleEngine, words: 'The whole town laughed. It had no choice.' },
  'Coin eater': { draw: drawCoinEater, words: 'It was hungry again. It only likes gold.' },
  'Toast cannon': { draw: drawToastCannon, words: 'The moon got its toast. It did not say thank you.' },
  'Screaming clock': { draw: drawScreamingClock, words: 'It was three o\u2019clock. Everybody knows it.' },
};

const pictureOfDeal = (id, title) => INVENTION_PICTURES[title] ?? DEAL_PICTURES[id];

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
