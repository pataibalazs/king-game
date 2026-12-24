// What stands outside and can be seen through the windows. It is drawn in the pale colours of the town, without an outline.
// Places: the towers and the garden are in the window next to the king, because the speech bubble never covers it.
const TOWER_STONE = mixRamp(PALETTE.stone, PALETTE.plaster[3], 0.3);
const STATUE_STONE = mixRamp(PALETTE.stone, HAZE, 0.12);
const HEDGE = PALETTE.leaf;

// ---- the towers of Orlando Archwright
const FIRST_TOWER = { x: 90, base: 57, height: 26, lean: -6, roof: 'red' };
const SECOND_TOWER = { x: 74, base: 57, height: 20, lean: 5, roof: 'blue' };

// "lean" says how many squares the top is away from the place above the foot.
function drawLeaningTower(layer, { x, base, height, lean, roof }) {
  const colors = FAR[roof];
  const shiftAt = (up) => Math.round((lean * up) / height);
  for (let up = 0; up < height; up += 1) {
    const left = x - 3 + shiftAt(up);
    const y = base - 1 - up;
    const isLedge = up % 9 === 8;
    layer.rect(left, y, 6, 1, isLedge ? TOWER_STONE[1] : TOWER_STONE[3]);
    layer.rect(left, y, 1, 1, TOWER_STONE[4]);
    layer.rect(left + 4, y, 2, 1, isLedge ? TOWER_STONE[1] : TOWER_STONE[2]);
  }
  for (let up = 4; up < height; up += 9) {
    const left = x - 1 + shiftAt(up);
    layer.rect(left, base - 2 - up, 2, 2, TOWER_STONE[0]);
  }
  const top = base - height;
  const topLeft = x - 3 + shiftAt(height);
  layer.rect(topLeft - 1, top - 1, 8, 1, colors[1]);
  layer.rect(topLeft, top - 2, 6, 1, colors[2]);
  layer.rect(topLeft + 1, top - 3, 4, 1, colors[2]);
  layer.rect(topLeft + 2, top - 4, 2, 1, colors[3]);
  layer.rect(x - 4, base - 1, 8, 1, TOWER_STONE[1]);
}

function drawTowers(layer, count) {
  if (count >= 2) drawLeaningTower(layer, SECOND_TOWER);
  if (count >= 1) drawLeaningTower(layer, FIRST_TOWER);
}

// ---- the garden of Fergus Hedgeley: a lion that looks like a potato, later with a maze around it
const POTATO_LION_ROWS = [
  '..33.....33...',
  '.3443333443...',
  '.344444444332.',
  '344k444k443322',
  '34444k44433322',
  '34k44444k33322',
  '344kkkkk433222',
  '.3344444332222',
  '..33333332222.',
  '..332....322..',
];
const MAZE = { left: 71, right: 93, top: 61, bottom: 69 };

function drawPotatoLion(layer) {
  const colors = { 4: HEDGE[4], 3: HEDGE[3], 2: HEDGE[2], k: HEDGE[0] };
  layer.map(POTATO_LION_ROWS, colors, 74, 55);
  layer.rect(88, 57, 1, 5, HEDGE[2]);
  layer.rect(88, 55, 2, 2, HEDGE[3]);
}

function drawMaze(layer) {
  const { left, right, top, bottom } = MAZE;
  layer.rect(left, top + 1, right - left, bottom - top - 1, mixColors(PALETTE.plaster[2], HAZE, 0.2));
  const hedges = [
    [left, top + 3, 9, 2], [left + 12, top + 3, 11, 2],
    [left, top + 6, 4, 2], [left + 7, top + 6, 10, 2], [left + 20, top + 6, 3, 2],
    [left + 7, top + 4, 2, 3], [left + 16, top + 4, 2, 3],
  ];
  hedges.forEach(([x, y, width, height]) => {
    layer.rect(x, y, width, height, HEDGE[2]);
    layer.rect(x, y - 1, width, 1, HEDGE[3]);
  });
}

function drawGarden(layer, count) {
  if (count >= 2) drawMaze(layer);
  if (count >= 1) drawPotatoLion(layer);
}

// ---- the pumpkins of Odo Bigpumpkin; somebody lives in the second one
const PUMPKIN = PALETTE.orange;
const PUMPKIN_WINDOW = { x: 113, y: 59 };
const PUMPKIN_ROWS = [
  '.....HH....',
  '.....H.....',
  '..4433332..',
  '.443343322.',
  '44333433322',
  '44333433322',
  '43333433322',
  '43333433322',
  '.333343322.',
  '..3333222..',
];
const PUMPKIN_HOUSE_ROWS = [
  '......HHh.....',
  '......H.......',
  '...44443332...',
  '..4443433322..',
  '.444334333222.',
  '4433334www3222',
  '4433334w1w3222',
  '433ddd4www3322',
  '43dDDDd4333322',
  '43dDDDd4333322',
  '43dDDDd4333322',
  '.3dDDnd433322.',
  '..dDDDd33322..',
];

function drawPumpkins(layer, count) {
  const { wood, gold } = PALETTE;
  const colors = {
    4: PUMPKIN[4], 3: PUMPKIN[3], 2: PUMPKIN[2], H: HEDGE[1], h: HEDGE[2], w: wood[4], 1: wood[0], d: wood[4], D: wood[1], n: gold[4],
  };
  if (count >= 1) layer.map(PUMPKIN_ROWS, colors, 115, 56);
  if (count >= 2) layer.map(PUMPKIN_HOUSE_ROWS, colors, 105, 53);
}

// ---- the statue of Florian Holdstill, with the apple that he had to hold
const STATUE_ROWS = [
  '...33....',
  '..4332...',
  '..4332...',
  '..4332..3',
  '...32..33',
  '.4333323.',
  '433332...',
  '43433....',
  '33433....',
  '.3433....',
  '..4332...',
  '..4332...',
  '..4.32...',
  '..3.32...',
  '..3.32...',
  '.33.332..',
  '44444442.',
  '.333322..',
  '.333322..',
  '44444442.',
];

function drawStatue(layer) {
  const colors = { 4: STATUE_STONE[3], 3: STATUE_STONE[2], 2: STATUE_STONE[1] };
  layer.map(STATUE_ROWS, colors, 139, 46);
  layer.rect(147, 47, 2, 2, STATUE_STONE[1]);
}

// ---- the flags of Lady Lilac on the square, later her roses under the windows
const FLAG_LINES = [{ left: 139, right: 157, y: 38 }, { left: 172, right: 190, y: 40 }];
const FLAG_COLORS = ['red', 'gold', 'blue', 'green'];
const ROSE_PLACES = [139, 144, 149, 154, 172, 177, 182, 187];

function drawFlagLine(layer, { left, right, y }) {
  const width = right - left;
  const ground = farHillTop(left) + 4;
  [left, right].forEach((x) => layer.rect(x, y - 1, 1, ground - y, FAR.wood[2]));
  for (let x = 1; x < width; x += 1) {
    const sag = Math.round(3 * arch(x / width));
    layer.dot(left + x, y + sag, FAR.wood[2]);
    const place = (x - 1) % 4;
    if (place === 3) continue;
    const ramp = PALETTE[FLAG_COLORS[Math.floor((x - 1) / 4) % FLAG_COLORS.length]];
    const length = place === 1 ? 3 : 2;
    layer.rect(left + x, y + sag + 1, 1, length, mixColors(ramp[3], HAZE, 0.15));
  }
}

function drawRoses(layer) {
  ROSE_PLACES.forEach((x, i) => {
    const top = 63 + (i % 2);
    layer.rect(x - 2, top + 1, 5, 70 - top, HEDGE[2]);
    layer.rect(x - 1, top, 3, 1, HEDGE[3]);
    layer.rect(x - 2, top + 3, 1, 1, HEDGE[3]);
    layer.rect(x - 1, top + 1, 2, 2, PALETTE.red[3]);
    layer.dot(x, top + 2, PALETTE.red[2]);
    layer.dot(x + 1, top + 4, PALETTE.pink[3]);
  });
}

// ---- the little tree of Azura in the small window behind the king
const SAPLING_ROWS = [
  '...43...',
  '..4433..',
  '.443332.',
  '.4334322',
  '.3333322',
  '..33222.',
  '...tT...',
  '...tT...',
  '3..tT...',
  '.33tT.3.',
  '...tT3..',
  '...tT...',
  '..ttTT..',
];

function drawSapling(layer) {
  const colors = { 4: HEDGE[4], 3: HEDGE[3], 2: HEDGE[2], t: PALETTE.wood[2], T: PALETTE.wood[1] };
  layer.map(SAPLING_ROWS, colors, 4, 48);
}

// ---- the scarf of Granny Purl goes around the castle, so it passes under every window
// One end of it is loose and hangs in front of the wall.
const SCARF = { top: 64, smallWindowTop: 58, thickness: 4, stripe: 3, end: { x: 107, length: 5 } };

function scarfColor(place, isEdge) {
  const isGold = Math.floor(place / SCARF.stripe) % 2 === 0;
  if (isGold) return PALETTE.gold[isEdge ? 2 : 3];
  return PALETTE.red[isEdge ? 1 : 2];
}

function drawCastleScarf(layer) {
  const { top, smallWindowTop, thickness, end } = SCARF;
  for (let x = 0; x < VIEW.width; x += 1) {
    const bandTop = x < 22 ? smallWindowTop : top;
    const wave = Math.round(0.6 * Math.sin(x / 6));
    for (let row = 0; row < thickness; row += 1) {
      const isEdge = row === thickness - 1;
      layer.dot(x, bandTop + wave + row, scarfColor(x + row, isEdge));
    }
  }
  for (let row = 0; row < end.length; row += 1) {
    const color = scarfColor(row + 1, row === 0);
    layer.rect(end.x, top + thickness - 1 + row, 4, 1, color);
  }
}

// All of it on one layer that is drawn once, in the morning. The last ones are the nearest.
function buildKeepsakeView(things) {
  const layer = new PixelLayer(VIEW.width, VIEW.height);
  if (things.festival >= 1) FLAG_LINES.forEach((line) => drawFlagLine(layer, line));
  drawTowers(layer, things.towers);
  drawGarden(layer, things.garden);
  drawPumpkins(layer, things.pumpkins);
  if (things.statue >= 2) drawStatue(layer);
  if (things.sapling >= 2) drawSapling(layer);
  if (things.scarf >= 2) drawCastleScarf(layer);
  if (things.festival >= 2) drawRoses(layer);
  tintLayer(layer, TINT.view);
  return layer;
}
