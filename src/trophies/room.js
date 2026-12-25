// The gallery in the round tower, drawn as one long still picture: two bookcases with an arched window after each of them,
// and a glass case for the royal seals. Everything stands on a grid of columns, so a whole number of them fits the view.
const TROPHY_ROOM = { width: 544, firstColumn: 30, columnWidth: 28, columns: 18, sealColumn: 12 };
const TROPHY_FLOOR = 91;
const TROPHY_WINDOWS = [{ x: 170, width: 28, top: 10, base: 58 }, { x: 338, width: 28, top: 10, base: 58 }];
const TROPHY_CASES = [26, 194]; // the left edges of the two bookcases
const TROPHY_CASE_WIDTH = 120; // four columns and the posts
const SHELF_ROWS = [32, 63, 88]; // the first row under the things, from the upper gallery to the glass boxes below
const SHELF_CUSHIONS = ['blue', 'red', 'purple'];
const SEAL_ROWS = [9, 38, 67];
const SEAL_CASE = { x: 361, y: 4, width: 178, height: 98 };
const TROPHY_LADDER = { x: 185, y: 36 };

const trophyColumnX = (column) => TROPHY_ROOM.firstColumn + column * TROPHY_ROOM.columnWidth;

// ---- the places. Each one knows its thing or its seal, and its middle and lower edge in the picture.
function trophyPlaces() {
  const caseColumns = [0, 1, 2, 3, 6, 7, 8, 9];
  const boxColumns = [...caseColumns, 10, 11]; // the glass boxes also stand under the second window
  const columnsOfRow = [caseColumns, caseColumns, boxColumns];
  const spots = columnsOfRow.flatMap((columns, row) => columns.map((column) => ({ column, row })));
  const fromLeft = spots.sort((one, other) => one.column - other.column || one.row - other.row);
  const taken = fromLeft.slice(0, TROPHY_GIFTS.length); // the other places stay empty
  return taken.map(({ column, row }, index) => {
    const gift = TROPHY_GIFTS[index];
    const middle = trophyColumnX(column) + TROPHY_ROOM.columnWidth / 2;
    return { gift, column, row, x: middle, y: SHELF_ROWS[row] };
  });
}

function sealPlaces() {
  const columnsOfRow = [[0, 1, 2, 3, 4, 5], [1, 2, 3, 4], [0, 1, 2, 3, 4, 5]];
  const spots = columnsOfRow.flatMap((columns, row) => columns.map((column) => ({ column, row })));
  const taken = spots.slice(0, ROYAL_SEALS.length);
  return taken.map(({ column, row }, index) => {
    const seal = ROYAL_SEALS[index];
    const x = trophyColumnX(TROPHY_ROOM.sealColumn + column);
    return { seal, column: TROPHY_ROOM.sealColumn + column, x, y: SEAL_ROWS[row] };
  });
}

// ---- the tower itself
function trophyLongLayer() {
  const layer = new PixelLayer(TROPHY_ROOM.width, PLACE_HEIGHT);
  layer.context.translate(0, CEILING_HEIGHT);
  return layer;
}

function stampWholeLayer(target, source) {
  target.context.drawImage(source.canvas, 0, -CEILING_HEIGHT);
}

function tintLongLayer(layer, tint) {
  layer.context.setTransform(1, 0, 0, 1, 0, 0);
  tint(layer);
}

function drawTowerView() {
  const view = new PixelLayer(VIEW.width, FLOOR_Y);
  drawSky(view);
  const cloud = drawCloud();
  view.stamp(cloud, 12, 16);
  view.stamp(cloud, 96, 22);
  drawHills(view);
  tintLayer(view, TINT.view);
  return view;
}

function drawTowerWall() {
  const layer = trophyLongLayer();
  const { width } = TROPHY_ROOM;
  const { wood, plaster, warm, red, gold } = PALETTE;
  drawBricks(layer, 0, -CEILING_HEIGHT, width, TROPHY_FLOOR + CEILING_HEIGHT, warm);
  layer.rect(0, 80, width, 11, warm[2]); // a calm foot of the wall
  layer.rect(0, 79, width, 1, plaster[4]);
  layer.rect(0, 80, width, 1, warm[1]);
  const halfWidth = width / 2;
  [0, halfWidth].forEach((x) => drawPlanks(layer, x, TROPHY_FLOOR, halfWidth, VIEW.height - TROPHY_FLOOR, 7));
  layer.rect(0, TROPHY_FLOOR, width, 1, wood[0]);
  layer.rect(8, 98, width - 16, 10, red[2]); // the carpet
  layer.rect(8, 98, width - 16, 1, gold[3]);
  layer.rect(8, 107, width - 16, 1, gold[3]);
  layer.rect(0, -CEILING_HEIGHT, width, 6, wood[2]); // the beam under the roof
  layer.rect(0, 0, width, 1, wood[3]);
  layer.rect(0, 1, width, 1, wood[0]);
  TROPHY_WINDOWS.forEach((win) => cutWindow(layer, win));
  shadeTowerEnds(layer);
  tintLongLayer(layer, tintHall);
  return layer;
}

// The wall bends away at both ends, because the tower is round.
function shadeTowerEnds(layer) {
  const { width } = TROPHY_ROOM;
  const steps = [6, 13, 21];
  layer.context.globalAlpha = 0.16;
  steps.forEach((reach) => {
    layer.rect(0, -CEILING_HEIGHT, reach, PLACE_HEIGHT, OUTLINE);
    layer.rect(width - reach, -CEILING_HEIGHT, reach, PLACE_HEIGHT, OUTLINE);
  });
  layer.context.globalAlpha = 1;
}

// ---- the furniture
function drawBookcase(part, x) {
  const { wood, plaster, warm, gold } = PALETTE;
  const inside = TROPHY_CASE_WIDTH - 8;
  part.rect(x, 4, TROPHY_CASE_WIDTH, 87, wood[2]);
  part.rect(x, 4, 1, 87, wood[4]);
  part.rect(x + TROPHY_CASE_WIDTH - 1, 4, 1, 87, wood[1]);
  part.rect(x - 2, 2, TROPHY_CASE_WIDTH + 4, 4, wood[3]);
  part.rect(x - 2, 2, TROPHY_CASE_WIDTH + 4, 1, wood[4]);
  [[7, 25], [41, 22], [66, 22]].forEach(([top, height]) => { // the back walls
    part.rect(x + 4, top, inside, height, plaster[2]);
    part.rect(x + 4, top, inside, 2, warm[2]); // the shade of the board above
    part.rect(x + 4, top, 1, height, warm[2]);
  });
  part.rect(x + 1, 36, TROPHY_CASE_WIDTH - 2, 2, gold[2]); // the rail for the ladder
  part.rect(x + 1, 36, TROPHY_CASE_WIDTH - 2, 1, gold[3]);
  SHELF_ROWS.forEach((y) => {
    part.rect(x + 2, y, TROPHY_CASE_WIDTH - 4, 3, wood[3]);
    part.rect(x + 2, y, TROPHY_CASE_WIDTH - 4, 1, wood[4]);
  });
}

function drawTrophyLadder(part) {
  const { wood, gold } = PALETTE;
  const { x, y } = TROPHY_LADDER;
  [0, 9].forEach((left) => {
    part.rect(x + left, y, 2, 61, wood[3]);
    part.rect(x + left, y, 1, 61, wood[4]);
    part.rect(x + left - 1, y - 2, 4, 3, gold[3]);
    part.rect(x + left - 1, y + 60, 4, 3, gold[2]);
  });
  for (let rung = y + 6; rung < y + 58; rung += 7) {
    part.rect(x + 2, rung, 7, 2, wood[3]);
    part.rect(x + 2, rung, 7, 1, wood[4]);
  }
}

// A low bench under the second window, with the glass boxes on it.
function drawWindowBench(part) {
  const { wood } = PALETTE;
  const x = trophyColumnX(10);
  const width = 2 * TROPHY_ROOM.columnWidth;
  part.rect(x, 88, width, 3, wood[3]);
  part.rect(x, 88, width, 1, wood[4]);
  part.rect(x + 3, 91, 4, 4, wood[2]);
  part.rect(x + width - 7, 91, 4, 4, wood[2]);
}

const STITCHED_CROWN = [ // where the middle row has no seals
  '..........g..........', '.........ggg.........', '.g........g........g.', 'ggg......ggg......ggg', '.gg.....gg.gg.....gg.', '.g.g...gg...gg...g.g.',
  '.g..ggg.......ggg..g.', '.g.................g.', '.ggggggggggggggggggg.', '.g..g...g...g...g..g.', '.ggggggggggggggggggg.',
];

function drawSealCase(part) {
  const { wood, gold, purple } = PALETTE;
  const { x, y, width, height } = SEAL_CASE;
  part.rect(x, y, width, height, wood[2]);
  part.rect(x, y, width, 1, wood[4]);
  part.rect(x, y, 1, height, wood[4]);
  part.rect(x + width - 1, y, 1, height, wood[1]);
  part.rect(x + 3, y + 3, width - 6, height - 6, gold[2]);
  part.rect(x + 3, y + 3, width - 6, 1, gold[3]);
  part.rect(x + 4, y + 4, width - 8, height - 8, purple[1]); // velvet
  part.rect(x + 4, y + 4, width - 8, 1, purple[0]);
  part.rect(x + 4, y + 4, 1, height - 8, purple[0]);
  [x + 9, x + width - 30].forEach((left) => part.map(STITCHED_CROWN, { g: gold[1] }, left, y + 41));
  [x + 6, x + width - 14].forEach((left) => part.rect(left, y + height, 8, 3, wood[1]));
}

function drawTrophyFurniture() {
  const layer = trophyLongLayer();
  layer.context.setTransform(1, 0, 0, 1, 0, 0);
  layer.outlined((part) => {
    part.context.translate(0, CEILING_HEIGHT);
    TROPHY_CASES.forEach((x) => drawBookcase(part, x));
    drawWindowBench(part);
    drawSealCase(part);
  });
  layer.outlined((part) => {
    part.context.translate(0, CEILING_HEIGHT);
    drawTrophyLadder(part);
  });
  tintLayer(layer, 0.3);
  return layer;
}

// ---- glass: a box over the things on the lowest shelf, and the pane in front of the seals
function drawGlassBox() {
  const { gold, white, blue } = PALETTE;
  const layer = new PixelLayer(26, 22);
  const { context } = layer;
  context.globalAlpha = 0.07;
  layer.rect(1, 1, 24, 21, blue[4]);
  context.globalAlpha = 0.6;
  layer.line(4, 8, 8, 4, white[4]);
  layer.line(4, 11, 11, 4, white[4]);
  context.globalAlpha = 1;
  layer.rect(0, 0, 26, 1, gold[2]);
  [0, 25].forEach((x) => layer.rect(x, 0, 1, 22, gold[2]));
  [0, 24].forEach((x) => layer.rect(x, 0, 2, 2, gold[3]));
  return layer;
}

// Two streaks of light on the pane, leaning like those on the boxes.
function drawSealPane(layer) {
  const { x, y, width, height } = SEAL_CASE;
  const { white } = PALETTE;
  const streaks = [{ right: 12, wide: 9 }, { right: 27, wide: 3 }];
  const slope = 0.5;
  layer.context.globalAlpha = 0.1;
  streaks.forEach(({ right, wide }) => {
    for (let row = 4; row < height - 4; row += 1) {
      const left = x + width - 4 - right - wide - Math.floor(row * slope);
      layer.rect(left, y + row, wide, 1, white[4]);
    }
  });
  layer.context.globalAlpha = 1;
}

// ---- the whole picture. The empty tower is drawn once; the things are put on its shelves whenever the king comes in.
let emptyTower = null;
function buildEmptyTower() {
  const layer = trophyLongLayer();
  const view = drawTowerView();
  const wall = drawTowerWall();
  const furniture = drawTrophyFurniture();
  TROPHY_WINDOWS.forEach(({ x }, i) => {
    const part = i * 70;
    layer.context.drawImage(view.canvas, part, 0, 60, FLOOR_Y, x - 30, 0, 60, FLOOR_Y);
  });
  stampWholeLayer(layer, wall);
  stampWholeLayer(layer, furniture);
  return layer;
}

function furnishTower(gifts, seals) {
  emptyTower ??= buildEmptyTower();
  const layer = trophyLongLayer();
  const cushions = SHELF_CUSHIONS.map(drawTrophyCushion);
  const glass = drawGlassBox();
  stampWholeLayer(layer, emptyTower);
  gifts.forEach(({ gift, row, x, y, isFound }) => {
    const thing = trophyLayer(gift, isFound);
    layer.stamp(cushions[row], x - 12, y - 6);
    layer.stamp(thing, x - TROPHY_SIZE.width / 2, y - 4 - TROPHY_SIZE.floor);
    if (row === 2) layer.stamp(glass, x - 13, y - 22);
  });
  seals.forEach(({ seal, x, y, isFound }) => {
    const drawing = sealLayer(seal, isFound);
    layer.stamp(drawing, x, y);
  });
  drawSealPane(layer);
  return layer;
}
