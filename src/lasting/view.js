// What stands outside and can be seen through the windows. It is drawn in the pale colours of the town, without an outline.
// Everything stands on its own piece of grass and covers no house, however big the town is (see TOWN_LEVELS):
// the towers between the church and the hut, the others in the meadow in front of the houses.
const TOWER_STONE = mixRamp(PALETTE.stone, PALETTE.plaster[3], 0.3);
const HEDGE = PALETTE.leaf;

// ---- the towers of Orlando Archwright: the second one leans the other way and holds the first one, above the hut
const TOWER_WIDTH = 5;
const FIRST_TOWER = { left: 112, base: 56, height: 25, lean: 5, roof: 'red' };
const SECOND_TOWER = { left: 124, base: 56, height: 20, lean: -4, roof: 'blue' };

// "lean" says how many squares the top is away from the place above the foot.
function drawLeaningTower(layer, { left, base, height, lean, roof }) {
  const colors = FAR[roof];
  const steps = Math.abs(lean);
  const leftAt = (up) => {
    const shift = Math.floor((steps * up) / (height - 1));
    return left + Math.sign(lean) * shift;
  };
  for (let up = 0; up < height; up += 1) {
    const x = leftAt(up);
    const y = base - 1 - up;
    const isLedge = up % 9 === 8;
    layer.rect(x, y, TOWER_WIDTH, 1, isLedge ? TOWER_STONE[1] : TOWER_STONE[3]);
    layer.rect(x, y, 1, 1, TOWER_STONE[4]);
    layer.rect(x + 3, y, 2, 1, isLedge ? TOWER_STONE[1] : TOWER_STONE[2]);
  }
  for (let up = 4; up < height; up += 9) {
    const x = leftAt(up);
    layer.rect(x + 1, base - 2 - up, 2, 2, TOWER_STONE[0]);
  }
  const top = base - height;
  const topLeft = leftAt(height - 1);
  layer.rect(topLeft - 1, top - 1, 7, 1, colors[1]);
  layer.rect(topLeft, top - 2, 5, 1, colors[2]);
  layer.rect(topLeft + 1, top - 3, 3, 1, colors[2]);
  layer.rect(topLeft + 2, top - 4, 1, 1, colors[3]);
}

function drawTowers(layer, count) {
  if (count >= 2) drawLeaningTower(layer, SECOND_TOWER);
  if (count >= 1) drawLeaningTower(layer, FIRST_TOWER);
}

// ---- the garden of Fergus Hedgeley: a lion that looks like a potato, later with a maze around it
const POTATO_LION_ROWS = [
  '.33..33..',
  '3443344..',
  '3444444..',
  '34444443.',
  '344k4k432',
  '3444k4432',
  '34k444k32',
  '344kkk432',
  '.33333322',
  '..332.22.',
];
const MAZE_ROWS = [
  '333333333',
  '222222222',
  '2ppppppp2',
  '2p3333p32',
  '2p2222p22',
  '2p2pppppp',
  '2p2p33333',
];

function drawGarden(layer, count) {
  const path = mixColors(PALETTE.plaster[2], HAZE, 0.2);
  const mazeColors = { 3: HEDGE[3], 2: HEDGE[2], p: path };
  const lionColors = { 4: HEDGE[4], 3: HEDGE[2], 2: HEDGE[1], k: HEDGE[0] }; // darker at the edge than the grass
  if (count >= 2) layer.map(MAZE_ROWS, mazeColors, 83, 63);
  if (count >= 1) layer.map(POTATO_LION_ROWS, lionColors, 72, 60);
}

// ---- the pumpkins of Odo Bigpumpkin; somebody lives in the second one
const PUMPKIN = PALETTE.orange;
const PUMPKIN_WINDOW = { x: 179, y: 64 };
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
  '.444334333222.',
  '4433334www3222',
  '4433334w1w3222',
  '433ddd4www3322',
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
  if (count >= 1) layer.map(PUMPKIN_ROWS, colors, 181, 60);
  if (count >= 2) layer.map(PUMPKIN_HOUSE_ROWS, colors, 171, 59);
}

// ---- the statue of Florian Holdstill, with the apple that he had to hold
const STATUE_ROWS = [
  '...443..',
  'rr.4431.',
  'rr.4431.',
  '43..31..',
  '.434431.',
  '..44431.',
  '...44313',
  '...4431.',
  '...4431.',
  '...4431.',
  '...4.31.',
  '..44.331',
  '44444431',
  '.433331.',
  '44444431',
];

function drawStatue(layer) {
  const { stone, red } = PALETTE;
  const colors = { 4: mixColors(stone[4], '#ffffff', 0.45), 3: stone[3], 1: stone[1], r: red[3] };
  layer.map(STATUE_ROWS, colors, 138, 55);
}

// ---- the flags of Lady Lilac above the roofs, later her roses under the window
const FLAG_LINE = { left: 139, right: 157, y: 38 };
const FLAG_COLORS = ['red', 'gold', 'blue', 'green'];
const ROSE_PLACES = [148, 152, 156];

function drawFlagLine(layer, { left, right, y }) {
  const width = right - left;
  [left, right].forEach((x) => {
    const top = y - 1;
    const ground = farHillTop(x) + 2;
    layer.rect(x, top, 1, ground - top, FAR.wood[2]);
  });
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
  '.4333322',
  '..33222.',
  '...tT...',
  '3..tT...',
  '.33tT.3.',
  '..ttTT..',
];

function drawSapling(layer) {
  const colors = { 4: HEDGE[4], 3: HEDGE[3], 2: HEDGE[2], t: PALETTE.wood[2], T: PALETTE.wood[1] };
  layer.map(SAPLING_ROWS, colors, 2, 50);
}

// ---- the scarf of Granny Purl goes around the castle wall. It hangs a bit crooked, so two windows show it, on their sill.
const SCARF = {
  stripe: 3,
  windows: [{ from: 0, to: 20, top: 59, bottom: 62 }, { from: 100, to: 130, top: 66, bottom: 70 }],
};

function scarfColor(place, isEdge) {
  const isGold = Math.floor(place / SCARF.stripe) % 2 === 0;
  if (isGold) return PALETTE.gold[isEdge ? 2 : 3];
  return PALETTE.red[isEdge ? 1 : 2];
}

function drawCastleScarf(layer) {
  SCARF.windows.forEach(({ from, to, top, bottom }) => {
    for (let y = top; y < bottom; y += 1) {
      const isEdge = y === bottom - 1;
      for (let x = from; x < to; x += 1) {
        const color = scarfColor(x + y, isEdge);
        layer.dot(x, y, color);
      }
    }
  });
}

// All of it on one layer that is drawn once, in the morning. The last ones are the nearest.
function buildKeepsakeView(things) {
  const layer = new PixelLayer(VIEW.width, VIEW.height);
  if (things.festival >= 1) drawFlagLine(layer, FLAG_LINE);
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
