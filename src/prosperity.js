// How the kingdom's stock changes the picture. Level 0 is the poorest.
// gold: king and throne (0-6). wood: the hall (0-4). people: the view outside (0-4). bread: how pale the people are (0-2).
const LEVEL_STARTS = {
  gold: [0, 20, 50, 100, 175, 275, 400],
  wood: [0, 20, 50, 100, 200],
  people: [0, 20, 50, 100, 200],
  bread: [0, 20, 50],
};

// A value on the border belongs to the higher level: 20 is level 1, 50 is level 2. Debts look like nothing at all.
function levelOf(resource, amount) {
  const reached = LEVEL_STARTS[resource].filter((start) => amount >= start);
  return Math.max(0, reached.length - 1);
}

function mixColors(from, to, share) {
  const channel = (color, i) => parseInt(color.slice(1 + i * 2, 3 + i * 2), 16);
  const mixed = [0, 1, 2].map((i) => Math.round(channel(from, i) * (1 - share) + channel(to, i) * share));
  const digits = mixed.map((value) => value.toString(16).padStart(2, '0'));
  return `#${digits.join('')}`;
}
const mixRamp = (ramp, color, share) => ramp.map((tone) => mixColors(tone, color, share));

// ---- people: the view outside. Only a few small, pale, still shapes on the far hill, so the queue stays in focus.
const HAZE = '#d3edf0';
const FAR = {
  wall: mixRamp(PALETTE.plaster, HAZE, 0.35),
  red: mixRamp(PALETTE.roof, HAZE, 0.38),
  blue: mixRamp(PALETTE.blue, HAZE, 0.38),
  wood: mixRamp(PALETTE.wood, HAZE, 0.35),
};

// Same curve as the far hill in drawHills().
const farHillTop = (x) => Math.round(50 - 4 * Math.sin(x / 30 + 1));

function drawFarHouse(layer, x, roof, lift = 0) {
  const base = farHillTop(x) + 2 - lift;
  const left = x - 3;
  layer.rect(left, base - 4, 7, 4, FAR.wall[3]);
  layer.rect(left + 5, base - 4, 2, 4, FAR.wall[2]);
  layer.rect(left + 2, base - 7, 3, 1, roof[3]);
  layer.rect(left + 1, base - 6, 5, 1, roof[3]);
  layer.rect(left, base - 5, 7, 1, roof[2]);
  layer.rect(left + 2, base - 2, 1, 2, FAR.wood[1]);
}

function drawFarTower(layer, x, base, height, roof) {
  layer.rect(x - 2, base - height, 4, height, FAR.wall[3]);
  layer.rect(x + 1, base - height, 1, height, FAR.wall[2]);
  layer.rect(x - 1, base - height - 3, 2, 1, roof[3]);
  layer.rect(x - 2, base - height - 2, 4, 1, roof[3]);
  layer.rect(x - 3, base - height - 1, 6, 1, roof[2]);
}

function drawFarCastle(layer, x) {
  const base = farHillTop(x) + 2;
  layer.rect(x - 6, base - 6, 13, 6, FAR.wall[3]);
  for (let left = -5; left < 6; left += 3) layer.rect(x + left, base - 7, 2, 1, FAR.wall[3]);
  layer.rect(x - 6, base - 1, 13, 1, FAR.wall[2]);
  drawFarTower(layer, x - 6, base, 9, FAR.blue);
  drawFarTower(layer, x + 7, base, 9, FAR.blue);
  drawFarTower(layer, x, base, 13, FAR.red);
}

// Each house is [x, roof colour, how many pixels higher up the hill]. Every house stands on its own piece of grass: two
// side by side on top of the hill, the others further down in front of them, so none sits on the roof of another.
const HILL_TOP = 0;
const MEADOW = -8;
const HUT = [[120, 'wood', HILL_TOP]];
const VILLAGE_LEFT = [[77, 'red', HILL_TOP], [87, 'blue', HILL_TOP], [82, 'red', MEADOW]];
const VILLAGE_RIGHT = [[143, 'red', HILL_TOP], [153, 'red', HILL_TOP], [148, 'blue', MEADOW]];
const VILLAGE_MIDDLE = [[120, 'red', HILL_TOP], [115, 'blue', MEADOW]];
const VILLAGE_EDGES = [[10, 'red', HILL_TOP], [176, 'blue', HILL_TOP], [186, 'red', HILL_TOP], [181, 'red', MEADOW]];
const TOWN_MEADOW = [[6, 'red', HILL_TOP], [14, 'blue', HILL_TOP], [110, 'red', MEADOW], [120, 'blue', MEADOW]];
const TOWN_LEVELS = [
  { houses: HUT },
  { houses: [...VILLAGE_LEFT, ...HUT] },
  { houses: [...VILLAGE_LEFT, ...HUT, ...VILLAGE_RIGHT] },
  { houses: [...VILLAGE_LEFT, ...VILLAGE_MIDDLE, ...VILLAGE_RIGHT, ...VILLAGE_EDGES], churchX: 109 },
  { houses: [...VILLAGE_LEFT, ...HUT, ...VILLAGE_RIGHT, ...TOWN_MEADOW], churchX: 109, castleX: 179 },
];

// ---- wood: the hall
function drawWallHole(layer, x, y, width, height) {
  drawBricks(layer, x, y, width, height, PALETTE.warm);
  for (let row = 0; row < height; row += 1) {
    const leftBite = Math.floor(noiseAt(row, x, 3) * 3);
    const rightBite = Math.floor(noiseAt(row, x, 4) * 3);
    layer.rect(x, y + row, leftBite, 1, PALETTE.plaster[2]);
    layer.rect(x + width - rightBite, y + row, rightBite, 1, PALETTE.plaster[2]);
    layer.dot(x + leftBite, y + row, PALETTE.plaster[0]);
  }
  layer.rect(x + 1, y, width - 2, 1, PALETTE.plaster[0]);
}

function drawCrack(layer, x, y, steps) {
  let crackX = x;
  for (let i = 0; i < steps; i += 1) {
    const turn = noiseAt(i, x, 8);
    if (turn > 0.6) crackX += 1;
    if (turn < 0.3) crackX -= 1;
    layer.dot(crackX, y + i, PALETTE.plaster[0]);
  }
}

function drawPlankFloor(layer, ramp, isBroken) {
  const heights = [4, 5, 6, 7, 8, 10];
  let top = FLOOR_Y;
  heights.forEach((height, row) => {
    layer.rect(0, top, VIEW.width, height, ramp[row % 2 ? 2 : 3]);
    layer.rect(0, top, VIEW.width, 1, ramp[4]);
    layer.rect(0, top + height - 1, VIEW.width, 1, ramp[1]);
    for (let i = 0; i < 7; i += 1) {
      const jointX = Math.floor(i * 30 + noiseAt(i, row, 5) * 22);
      layer.rect(jointX, top, 1, height, ramp[1]);
      const grainX = Math.floor(noiseAt(i, row, 6) * VIEW.width);
      layer.rect(grainX, top + 2, 6, 1, ramp[row % 2 ? 1 : 2]);
      const isHole = isBroken && noiseAt(i, row, 7) > 0.8;
      if (isHole) layer.rect(jointX + 2, top + 1, 8, height - 2, PALETTE.brown[0]);
    }
    top += height;
  });
  layer.rect(0, FLOOR_Y, VIEW.width, 1, PALETTE.wood[0]);
}

function polishFloor(layer) {
  WINDOWS.slice(0, 4).forEach((win) => {
    for (let y = FLOOR_Y + 2; y < VIEW.height; y += 1) {
      const shift = (y - FLOOR_Y) * 0.5;
      layer.context.fillStyle = 'rgba(255, 252, 214, 0.32)';
      layer.context.fillRect(Math.round(win.x - 9 - shift), y, 15, 1);
    }
  });
  layer.rect(0, FLOOR_Y + 1, VIEW.width, 2, PALETTE.wood[3]);
  layer.rect(0, FLOOR_Y + 1, VIEW.width, 1, PALETTE.wood[4]);
}

const PARQUET = {
  light: mixColors(PALETTE.wood[4], PALETTE.plaster[4], 0.45),
  dark: mixColors(PALETTE.wood[4], PALETTE.wood[3], 0.35),
  walnut: mixColors(PALETTE.wood[2], PALETTE.wood[3], 0.45),
  seam: mixColors(PALETTE.wood[3], PALETTE.wood[4], 0.3),
};

// Same perspective as a tiled floor, laid from wooden squares.
function drawParquetFloor(layer, hasInlay) {
  for (let y = FLOOR_Y; y < VIEW.height; y += 1) {
    const depth = (y - 58) / 14;
    const row = Math.floor((9 * Math.log2(depth)) / 1.7);
    for (let x = 0; x < VIEW.width; x += 1) {
      const across = (x - 96) / (9 * depth) + 100;
      const column = Math.floor(across);
      const isLight = (column + row) % 2 !== 0;
      const stripe = Math.floor((across - column) * 3);
      const isSeam = !isLight && stripe === 1;
      const darkSquare = hasInlay ? PARQUET.walnut : PARQUET.dark;
      const plain = isLight ? PARQUET.light : darkSquare;
      layer.dot(x, y, isSeam && !hasInlay ? PARQUET.seam : plain);
    }
  }
  layer.rect(0, FLOOR_Y, VIEW.width, 1, PALETTE.wood[0]);
  if (!hasInlay) return;
  polishFloor(layer);
  layer.rect(0, FLOOR_Y + 1, VIEW.width, 3, PALETTE.wood[1]);
  layer.rect(0, FLOOR_Y + 2, VIEW.width, 1, PALETTE.gold[3]);
}

const GILDED = {
  light: mixColors(PALETTE.wood[3], PALETTE.wood[4], 0.15),
  dark: mixColors(PALETTE.wood[2], PALETTE.wood[3], 0.2),
  line: mixColors(PALETTE.gold[2], PALETTE.gold[3], 0.5),
};

// Two warm browns, with a small gold inlay where four squares meet.
function drawGildedFloor(layer) {
  const depthAt = (y) => (y - 58) / 14;
  const rowAt = (y) => Math.floor((9 * Math.log2(depthAt(y))) / 1.7);
  for (let y = FLOOR_Y; y < VIEW.height; y += 1) {
    const row = rowAt(y);
    for (let x = 0; x < VIEW.width; x += 1) {
      const column = Math.floor((x - 96) / (9 * depthAt(y)) + 100);
      const isLight = (column + row) % 2 !== 0;
      layer.dot(x, y, isLight ? GILDED.light : GILDED.dark);
    }
  }
  for (let y = FLOOR_Y + 9; y < VIEW.height; y += 1) {
    const isRowStart = rowAt(y) !== rowAt(y - 1);
    if (!isRowStart) continue;
    const squareWidth = 9 * depthAt(y);
    for (let i = -10; i <= 10; i += 1) {
      const x = Math.round(96 + i * squareWidth);
      layer.rect(x - 2, y, 4, 1, GILDED.line);
      layer.rect(x - 1, y - 1, 2, 3, GILDED.line);
    }
  }
}

function drawPlankWainscot(layer) {
  layer.rect(0, 55, VIEW.width, 17, PALETTE.wood[3]);
  for (let x = 0; x < VIEW.width; x += 6) {
    layer.rect(x, 57, 1, 15, PALETTE.wood[1]);
    layer.rect(x + 1, 57, 1, 15, PALETTE.wood[4]);
  }
  layer.rect(0, 54, VIEW.width, 2, PALETTE.wood[4]);
  layer.rect(0, 56, VIEW.width, 1, PALETTE.wood[1]);
}

function drawCarvedPanels(layer) {
  layer.rect(0, 47, VIEW.width, 25, PALETTE.wood[2]);
  layer.rect(0, 46, VIEW.width, 2, PALETTE.wood[4]);
  layer.rect(0, 48, VIEW.width, 1, PALETTE.wood[1]);
  for (let x = 1; x < VIEW.width; x += 12) {
    layer.rect(x, 51, 10, 18, PALETTE.wood[1]);
    layer.rect(x + 1, 52, 9, 17, PALETTE.wood[4]);
    layer.rect(x + 2, 53, 7, 15, PALETTE.wood[3]);
  }
}

// Repaints the stone window frame as a wooden one.
function frameWindowInWood(layer, win, hasGold) {
  const frame = { ...win, width: win.width + 6, top: win.top - 4 };
  for (let y = frame.top; y < win.base; y += 1) {
    const outer = windowHalfWidth(frame, y);
    const inner = windowHalfWidth(win, y);
    for (let x = Math.floor(win.x - outer); x < win.x + outer; x += 1) {
      const distance = Math.abs(x + 0.5 - win.x);
      const isFrame = distance >= inner && distance <= outer - 1;
      if (!isFrame) continue;
      const isInnerEdge = distance < inner + 1;
      const wood = x < win.x ? PALETTE.wood[4] : PALETTE.wood[2];
      layer.dot(x, y, isInnerEdge && hasGold ? PALETTE.gold[3] : wood);
    }
  }
  layer.rect(win.x - win.width / 2 - 4, win.base, win.width + 8, 2, PALETTE.wood[4]);
}

// A post under the beam, with a slanting brace on both sides.
function drawTimberPost(layer, x, isCarved) {
  layer.outlined((part) => {
    for (let i = 0; i < 12; i += 1) {
      const reach = 13 - i;
      part.rect(x - reach - 1, 10 + i, 4, 1, PALETTE.wood[3]);
      part.rect(x + reach - 2, 10 + i, 4, 1, PALETTE.wood[2]);
    }
    part.rect(x - 3, 10, 6, 62, PALETTE.wood[3]);
    part.rect(x - 3, 10, 1, 62, PALETTE.wood[4]);
    part.rect(x + 1, 10, 2, 62, PALETTE.wood[2]);
    if (!isCarved) return;
    part.rect(x - 5, 10, 10, 3, PALETTE.wood[4]);
    part.rect(x - 4, 13, 8, 1, PALETTE.gold[3]);
    part.rect(x - 4, 45, 8, 3, PALETTE.wood[4]);
    part.rect(x - 4, 48, 8, 1, PALETTE.gold[3]);
  });
}

function drawCarvedPillar(layer, x) {
  layer.outlined((part) => {
    part.shape([[x - 2, 13], [x + 3, 13], [x + 3, 70], [x - 2, 70]], PALETTE.wood, 0.12);
    part.rect(x - 4, 10, 9, 3, PALETTE.wood[4]);
    part.rect(x - 3, 13, 7, 1, PALETTE.wood[2]);
    part.rect(x - 4, 68, 9, 4, PALETTE.wood[3]);
    part.rect(x - 2, 48, 5, 1, PALETTE.gold[3]);
  });
}

function repaintWindowBars(layer, win, color) {
  const bars = [[win.x, win.top + 2, 1, win.base - win.top - 2]];
  for (const barY of [win.top + 18, win.top + 32]) {
    const half = windowHalfWidth(win, barY);
    bars.push([win.x - half, barY, half * 2, 1]);
  }
  bars.forEach(([x, y, width, height]) => {
    layer.context.clearRect(Math.round(x), y, Math.round(width), height);
    if (color) layer.rect(x, y, width, height, color);
  });
}

function nailBoards(layer, win) {
  const left = win.x - win.width / 2 - 4;
  const width = win.width + 8;
  const boards = [{ y: win.top + 12, tilt: 4 }, { y: win.top + 25, tilt: -3 }];
  layer.outlined((part) => {
    boards.forEach(({ y, tilt }) => {
      for (let x = 0; x < width; x += 1) {
        const boardY = y + Math.round((x / width) * tilt);
        part.rect(left + x, boardY, 1, 5, PALETTE.wood[3]);
        part.rect(left + x, boardY, 1, 1, PALETTE.wood[4]);
        part.rect(left + x, boardY + 4, 1, 1, PALETTE.wood[2]);
      }
      part.dot(left + 2, y + 2, PALETTE.stone[1]);
      part.dot(left + width - 3, y + 2 + tilt, PALETTE.stone[1]);
    });
  });
}

function stainGlass(layer, win) {
  const colors = [PALETTE.red[3], PALETTE.gold[3], PALETTE.blue[3], PALETTE.green[3]];
  for (let y = win.top; y < win.top + 10; y += 1) {
    const half = windowHalfWidth(win, y);
    for (let x = Math.ceil(win.x - half); x < win.x + half; x += 1) {
      const isLead = (x - win.x) % 5 === 0 || y === win.top + 9;
      const pane = Math.floor((x - win.x + 20) / 5) + (y > win.top + 5 ? 1 : 0);
      layer.dot(x, y, isLead ? OUTLINE : colors[pane % colors.length]);
    }
  }
}

function drawBeam(layer, level) {
  drawPlanks(layer, 0, 0, VIEW.width, 9, 5);
  layer.rect(0, 9, VIEW.width, 1, OUTLINE);
  if (level === 0) {
    [[34, 12], [104, 17], [152, 10]].forEach(([x, width]) => {
      layer.rect(x, 5, width, 5, PALETTE.brown[0]);
      layer.rect(x + 2, 4, width - 5, 1, PALETTE.brown[0]);
    });
    // Cobweb in the corner.
    for (let i = 0; i < 4; i += 1) layer.line(VIEW.width - 1, 10 + i * 4, VIEW.width - 1 - i * 4, 10, PALETTE.white[2]);
    layer.line(VIEW.width - 1, 10, VIEW.width - 8, 17, PALETTE.white[2]);
  }
  if (level === 3) {
    for (let x = 2; x < VIEW.width; x += 6) {
      layer.rect(x, 6, 4, 3, PALETTE.wood[4]);
      layer.rect(x + 3, 6, 1, 3, PALETTE.wood[2]);
    }
  }
  if (level === 4) {
    layer.rect(0, 7, VIEW.width, 2, PALETTE.gold[2]);
    layer.rect(0, 7, VIEW.width, 1, PALETTE.gold[4]);
  }
  if (level === 4) {
    for (let x = 8; x < VIEW.width; x += 16) {
      layer.map(['.g.', 'gRg', '.g.'], { g: PALETTE.gold[3], R: PALETTE.red[3] }, x, 2);
    }
  }
}

function buildWallsLayer(level) {
  const layer = new PixelLayer(VIEW.width, VIEW.height);
  drawPlaster(layer, 0, 0, VIEW.width, FLOOR_Y);
  if (level >= 3) drawCarvedPanels(layer);
  if (level === 2) drawPlankWainscot(layer);
  if (level < 2) {
    layer.rect(0, 55, VIEW.width, 2, PALETTE.wood[3]);
    layer.rect(0, 57, VIEW.width, 1, PALETTE.wood[1]);
    drawBricks(layer, 0, 58, VIEW.width, 14, PALETTE.warm);
  }
  if (level === 0) {
    drawWallHole(layer, 25, 34, 16, 16);
    drawWallHole(layer, 60, 14, 9, 13);
    drawWallHole(layer, 126, 28, 9, 17);
    [[46, 60], [104, 63], [160, 59]].forEach(([x, y]) => layer.rect(x, y, 8, 5, PALETTE.brown[0]));
  }
  if (level <= 1) {
    drawCrack(layer, 98, 16, 18);
    drawCrack(layer, 22, 12, level === 0 ? 24 : 12);
  }
  WINDOWS.forEach((win, i) => {
    cutWindow(layer, win);
    if (level >= 2) frameWindowInWood(layer, win, level >= 3);
    if (level === 0) repaintWindowBars(layer, win, null);
    if (level === 1) repaintWindowBars(layer, win, PALETTE.wood[3]);
    if (level === 0 && (i === 1 || i === 3)) nailBoards(layer, win);
    if (level === 4) stainGlass(layer, win);
  });
  if (level === 0) drawPlankFloor(layer, mixRamp(PALETTE.wood, '#8a6a5a', 0.35), true);
  if (level === 1) drawPlankFloor(layer, PALETTE.wood, false);
  if (level === 2 || level === 3) drawParquetFloor(layer, level === 3);
  if (level === 2 || level === 3) BANNERS.forEach((banner) => drawTimberPost(layer, banner.x, level === 3));
  if (level === 4) drawGildedFloor(layer);
  if (level === 4) {
    polishFloor(layer);
    BANNERS.forEach((banner) => drawCarvedPillar(layer, banner.x));
  }
  drawBeam(layer, level);
  return layer;
}

// ---- gold: throne, tapestry, carpet, banners and rope
const PATCH_CLOTH = mixRamp(PALETTE.blue, '#8a7a70', 0.35);

function drawRaggedCloth(layer) {
  layer.outlined((part) => {
    part.rect(30, 15, 32, 1, PALETTE.wood[2]);
    for (let x = 33; x < 59; x += 1) {
      const length = 16 + Math.floor(noiseAt(x >> 1, 3) * 8);
      const color = x % 7 === 0 ? PATCH_CLOTH[1] : PATCH_CLOTH[2];
      part.rect(x, 16, 1, length, color);
    }
    part.rect(50, 22, 6, 6, PALETTE.brown[3]);
    part.rect(51, 23, 4, 4, PALETTE.brown[2]);
  });
}

function drawPlainCloth(layer) {
  layer.outlined((part) => {
    part.rect(27, 14, 38, 2, PALETTE.wood[3]);
    part.rect(30, 16, 32, 46, PALETTE.blue[1]);
    part.rect(32, 16, 28, 45, PALETTE.blue[2]);
  });
}

// The liked blue cloth, now with a big crown and a gold fringe.
function drawFringedTapestry(layer) {
  const crown = ['g....g....g', 'gg..ggg..gg', 'ggggggggggg', 'ggrrgggrrgg', 'ggggggggggg', 'ggggggggggg'];
  layer.outlined((part) => {
    part.rect(24, 13, 44, 3, PALETTE.gold[3]);
    part.rect(24, 13, 44, 1, PALETTE.gold[4]);
    part.rect(26, 16, 40, 50, PALETTE.gold[3]);
    part.rect(28, 16, 36, 48, PALETTE.blue[2]);
    part.rect(28, 16, 2, 48, PALETTE.blue[1]);
    for (let x = 26; x < 66; x += 2) part.rect(x, 66, 1, 2, PALETTE.gold[2]);
    part.map(crown, { g: PALETTE.gold[3], r: PALETTE.red[3] }, 41, 19);
  });
}

// One velvet curtain, tied back with a gold cord. side: -1 left, 1 right.
function drawCurtain(layer, side, cloth) {
  layer.outlined((part) => {
    for (let y = 16; y < 68; y += 1) {
      const tieDistance = Math.abs(y - 46);
      const width = Math.min(13, 6 + Math.floor(tieDistance / 3));
      const left = side < 0 ? 22 : 70 - width;
      part.rect(left, y, width, 1, cloth[2]);
      for (let x = left; x < left + width; x += 1) {
        if (x % 4 === 0) part.dot(x, y, cloth[3]);
        if (x % 4 === 2) part.dot(x, y, cloth[1]);
      }
    }
    const tieLeft = side < 0 ? 22 : 63;
    part.rect(tieLeft, 45, 7, 2, PALETTE.gold[3]);
  });
}

function drawPlainRoyalCloth(layer, cloth) {
  layer.outlined((part) => {
    part.rect(26, 16, 40, 50, PALETTE.gold[3]);
    part.rect(28, 16, 36, 48, cloth[2]);
  });
}

function drawCurtainedTapestry(layer) {
  drawFringedTapestry(layer);
  drawCurtain(layer, -1, PALETTE.red);
  drawCurtain(layer, 1, PALETTE.red);
  layer.outlined((part) => {
    part.rect(20, 13, 52, 3, PALETTE.gold[3]);
    part.rect(20, 13, 52, 1, PALETTE.gold[4]);
  });
}

// A plain canopy with a scalloped gold edge.
function drawCanopy(layer, cloth) {
  layer.outlined((part) => {
    part.rect(20, 11, 52, 2, PALETTE.gold[4]);
    part.rect(20, 13, 52, 5, cloth[2]);
    part.rect(20, 13, 52, 1, cloth[3]);
    for (let left = 20; left < 72; left += 13) {
      part.rect(left, 18, 13, 1, PALETTE.gold[3]);
      part.rect(left + 1, 18, 11, 1, cloth[2]);
      part.rect(left + 1, 19, 11, 1, PALETTE.gold[3]);
      part.rect(left + 3, 19, 7, 1, cloth[2]);
      part.rect(left + 3, 20, 7, 1, PALETTE.gold[3]);
    }
  });
}

function drawCanopyTapestry(layer) {
  drawPlainRoyalCloth(layer, PALETTE.blue);
  drawCurtain(layer, -1, PALETTE.red);
  drawCurtain(layer, 1, PALETTE.red);
  drawCanopy(layer, PALETTE.red);
}

// The richest one: purple velvet, and a huge gold crown that reaches up to the beam.
function drawCrownedTapestry(layer) {
  const crown = [
    '......R......',
    'R....ggg....R',
    'gg...ggg...gg',
    'ggg.ggggg.ggg',
    'lgggggggggggg',
    'lggRRgBBgRRgG',
    'lggRRgBBgRRgG',
    'lllgggggggGGG',
  ];
  const colors = { g: PALETTE.gold[3], l: PALETTE.gold[4], G: PALETTE.gold[2], R: PALETTE.red[3], B: PALETTE.blue[3] };
  drawPlainRoyalCloth(layer, PALETTE.blue);
  drawCurtain(layer, -1, PALETTE.purple);
  drawCurtain(layer, 1, PALETTE.purple);
  drawCanopy(layer, PALETTE.purple);
  layer.outlined((part) => part.map(crown, colors, 40, 8));
}

// The treasure next to the throne: a closed chest, an open one, then more and more coins.
function drawTreasure(layer, x, floorY, level) {
  const { gold, wood } = PALETTE;
  const size = level - 3;
  if (size < 0) return;
  layer.outlined((part) => {
    if (size === 0) {
      part.rect(x - 5, floorY - 9, 11, 4, wood[3]);
      part.rect(x - 4, floorY - 10, 9, 1, wood[4]);
    } else {
      part.rect(x - 6, floorY - 14, 13, 4, wood[2]);
      part.rect(x - 6, floorY - 14, 13, 1, wood[4]);
      part.rect(x - 5, floorY - 8 - size, 11, 3 + size, gold[3]);
      part.rect(x - 3, floorY - 9 - size, 7, 1, gold[4]);
    }
    part.rect(x - 6, floorY - 6, 13, 6, wood[2]);
    part.rect(x - 6, floorY - 6, 13, 1, gold[3]);
    part.rect(x - 6, floorY - 1, 13, 1, gold[2]);
    part.rect(x - 1, floorY - 6, 3, 3, gold[4]);
    if (size >= 2) {
      part.rect(x + 3, floorY - 3, 8, 4, gold[3]);
      part.rect(x + 5, floorY - 4, 4, 1, gold[4]);
    }
    if (size === 3) {
      part.rect(x - 9, floorY - 2, 9, 4, gold[3]);
      part.rect(x - 7, floorY - 3, 5, 1, gold[4]);
      part.rect(x + 1, floorY, 12, 2, gold[2]);
    }
  });
  if (size === 0) return;
  const glints = [[-3, -8], [2, -7], [6, -2], [8, -1], [-6, 0], [-3, -1]];
  const visibleGlints = glints.slice(0, size * 2);
  visibleGlints.forEach(([left, up]) => layer.dot(x + left, floorY + up, gold[1]));
}

const THRONE_LOOKS = [
  { metal: mixRamp(PALETTE.wood, '#7d6a5c', 0.25), cloth: PALETTE.brown, height: 30 },
  { metal: PALETTE.wood, cloth: PALETTE.red, height: 35 },
  { metal: PALETTE.gold, cloth: PALETTE.purple, height: 37 },
  { metal: PALETTE.gold, cloth: PALETTE.purple, height: 37 },
  { metal: PALETTE.gold, cloth: PALETTE.purple, height: 39 },
  { metal: PALETTE.gold, cloth: PALETTE.purple, height: 41 },
  { metal: PALETTE.gold, cloth: PALETTE.red, height: 43 },
];

// What the king's own steps are made of, from broken boards to gold with gems. trim: a thin line on every step.
const DAIS_LOOKS = [
  { ramp: THRONE_LOOKS[0].metal, isBroken: true },
  { ramp: PALETTE.wood },
  { ramp: PALETTE.warm },
  { ramp: PALETTE.warm, trim: PALETTE.gold[3] },
  { ramp: PALETTE.gold },
  { ramp: PALETTE.gold, gem: PALETTE.red[3] },
  { ramp: PALETTE.gold, gem: PALETTE.red[3] },
];

function drawThroneFor(layer, x, y, level) {
  const { metal, cloth, height } = THRONE_LOOKS[level];
  layer.outlined((part) => {
    const block = (left, top, width, blockHeight, color) => part.rect(x + left, y + top, width, blockHeight, color);
    block(-17, 3 - height, 5, height - 3, metal[1]);
    block(-12, -height, 23, height, metal[2]);
    block(-12, -height, 23, 1, metal[4]);
    block(-12, -height, 1, height, metal[3]);
    block(-9, 4 - height, 17, height - 14, cloth[level === 0 ? 1 : 2]);
    block(-9, 4 - height, 17, 2, cloth[level === 0 ? 0 : 1]);
    block(-14, -15, 5, 15, metal[2]);
    block(-14, -16, 6, 3, metal[4]);
    block(10, -14, 5, 14, metal[2]);
    block(10, -15, 6, 3, metal[4]);
    block(-9, -9, 19, 9, metal[1]);
    if (level === 0) {
      block(4, -height, 7, 3, PALETTE.brown[0]);
      block(-12, -22, 23, 1, metal[1]);
      return;
    }
    for (const left of [-13, 7]) {
      block(left, -height - 5, 5, 5, metal[3]);
      block(left, -height - 5, 2, 2, metal[4]);
    }
    if (level === 1) return;
    block(-4, -height - 3, 7, 3, metal[3]);
    block(-2, -height - 6, 3, 4, cloth[3]);
    if (level === 2) return;
    block(-13, -10, 3, 3, PALETTE.red[3]);
    block(11, -9, 3, 3, PALETTE.red[3]);
    if (level === 3) return;
    block(-13, -height - 7, 5, 3, metal[4]);
    block(7, -height - 7, 5, 3, metal[4]);
    block(-12, -height - 9, 3, 2, PALETTE.red[3]);
    block(8, -height - 9, 3, 2, PALETTE.red[3]);
    if (level === 4) return;
    block(-7, -height - 3, 13, 3, metal[3]);
    block(-4, -height - 7, 7, 4, metal[4]);
    block(-2, -height - 6, 3, 4, PALETTE.red[3]);
    if (level === 5) return;
    block(-18, -18, 6, 6, metal[3]);
    block(-18, -18, 6, 1, metal[4]);
    block(12, -17, 6, 6, metal[3]);
    block(12, -17, 6, 1, metal[4]);
    block(-16, -16, 2, 2, PALETTE.blue[3]);
    block(14, -15, 2, 2, PALETTE.blue[3]);
  });
}

function drawCarpet(layer, level) {
  if (level === 0) return;
  if (level === 1) {
    layer.rect(88, 79, 78, 5, mixColors(PALETTE.red[2], '#9a7260', 0.35));
    layer.rect(88, 83, 78, 1, PALETTE.red[1]);
    for (let y = 79; y < 84; y += 2) layer.rect(166, y, 2, 1, PALETTE.red[1]);
    return;
  }
  layer.rect(88, 78, 80, 7, PALETTE.red[2]);
  layer.rect(88, 78, 80, 1, PALETTE.gold[3]);
  layer.rect(88, 84, 80, 1, PALETTE.gold[3]);
  for (let y = 78; y < 85; y += 2) {
    layer.rect(86, y, 2, 1, PALETTE.gold[3]);
    layer.rect(168, y, 2, 1, PALETTE.gold[3]);
  }
}

const ROPE_LOOKS = [
  { cord: PALETTE.dirt, post: PALETTE.wood },
  { cord: PALETTE.red, post: PALETTE.wood },
  { cord: PALETTE.red, post: PALETTE.gold },
  { cord: PALETTE.red, post: PALETTE.gold },
  { cord: PALETTE.red, post: PALETTE.gold },
  { cord: PALETTE.purple, post: PALETTE.gold },
  { cord: PALETTE.purple, post: PALETTE.gold },
];

function drawRopeFor(layer, floorY, level) {
  const { left, right, step } = ROPE;
  const { cord, post } = ROPE_LOOKS[level];
  for (let x = left; x + step <= right; x += step) {
    for (let i = 0; i <= step; i += 1) {
      const sag = Math.round(3 * Math.sin((Math.PI * i) / step));
      layer.rect(x + i, floorY - 9 + sag, 1, 2, cord[3]);
      layer.dot(x + i, floorY - 7 + sag, cord[1]);
    }
  }
  layer.outlined((part) => {
    for (let x = left; x <= right; x += step) {
      part.rect(x - 1, floorY - 10, 2, 10, post[3]);
      part.rect(x, floorY - 10, 1, 10, post[2]);
      if (level === 0) continue;
      part.rect(x - 2, floorY - 12, 4, 2, post[4]);
      part.rect(x - 3, floorY - 1, 6, 1, post[2]);
      if (level === 6) part.rect(x - 1, floorY - 14, 2, 2, PALETTE.red[3]);
    }
  });
}

function hangBannersFor(layer, level) {
  if (level === 0) return;
  if (level === 1) {
    hangBanner(layer, BANNERS[1]);
    return;
  }
  BANNERS.forEach((banner) => {
    hangBanner(layer, banner);
    if (level < 5) return;
    layer.rect(banner.x - 3, 18, 1, 21, PALETTE.gold[3]);
    layer.rect(banner.x + 3, 18, 1, 21, PALETTE.gold[3]);
    layer.rect(banner.x - 3, 41, 1, 3, PALETTE.gold[4]);
    layer.rect(banner.x + 3, 41, 1, 3, PALETTE.gold[4]);
  });
}

const CLOTH_LEVELS = [drawRaggedCloth, drawPlainCloth, drawTapestry, drawFringedTapestry, drawCurtainedTapestry, drawCanopyTapestry, drawCrownedTapestry];

const HALL_ITEMS = { rope: false, banners: false }; // switched off: they pulled the eye away from the people

// The hall without the throne, with see-through windows.
function buildHallFor(levels) {
  const hall = buildWallsLayer(levels.wood);
  CLOTH_LEVELS[levels.gold](hall);
  const carpet = new PixelLayer(VIEW.width, VIEW.height);
  drawCarpet(carpet, levels.gold);
  hall.stamp(carpet, 0, FORWARD);
  if (HALL_ITEMS.rope) drawRopeFor(hall, ROPE.backY, levels.gold);
  if (HALL_ITEMS.banners) hangBannersFor(hall, levels.gold);
  return hall;
}

const TREASURE_Y = 104;
// The chest stands in front of the steps, but it is as pale as the hall.
function buildTreasureLayer(goldLevel) {
  const layer = new PixelLayer(VIEW.width, VIEW.height);
  drawTreasure(layer, 76, TREASURE_Y, goldLevel);
  tintHall(layer);
  return layer;
}

function buildCeilingLayer() {
  const layer = new PixelLayer(VIEW.width, CEILING_HEIGHT);
  drawPlanks(layer, 0, 0, VIEW.width, CEILING_HEIGHT, CEILING_HEIGHT);
  tintHall(layer);
  return layer;
}

// Everything in the room that is drawn once and stays until the next morning. The windows are see-through.
// furnish: adds what stays from the king's guests, see lasting/lasting.js.
function buildRoomFor(levels, furnish = null) {
  const hall = buildHallFor(levels);
  furnish?.(hall);
  tintHall(hall);
  return { levels, hall, treasure: buildTreasureLayer(levels.gold), frontRope: buildFrontRopeFor(levels) };
}

const THRONE = { x: 46, y: 81 }; // the throne's place in its own layer, see seats.js

function buildFrontRopeFor(levels) {
  const layer = new PixelLayer(VIEW.width, VIEW.height);
  if (!HALL_ITEMS.rope) return layer;
  drawRopeFor(layer, ROPE.frontY, levels.gold);
  tintLayer(layer, TINT.hall);
  return layer;
}

// ---- gold: the king himself
const SMALL_CROWN_ROWS = ['..................', '..................', '....g..g...g......', '....gg.gg.gg......', '....ggggggggG.....'];
const GRAND_CROWN_ROWS = ['....R...R...R.....', '....gg.ggg.gg.....', '....lgggggggG.....', '....gBgRRRgBG.....', '....lllllllgG.....'];

function kingDesign(level) {
  const colors = kingColors();
  const rows = [...KING_ROWS];
  if (level <= 1) SMALL_CROWN_ROWS.forEach((row, i) => { rows[i] = row; });
  if (level >= 5) GRAND_CROWN_ROWS.forEach((row, i) => { rows[i] = row; });
  if (level === 0) {
    const robe = mixRamp(PALETTE.red, '#8a6048', 0.4);
    const wool = PALETTE.plaster;
    Object.assign(colors, { g: PALETTE.wood[4], G: PALETTE.wood[3], l: PALETTE.wood[4] });
    Object.assign(colors, { P: robe[2], Q: robe[3], p: robe[1], W: wool[2], w: wool[1], k: wool[2], C: wool[1] });
  }
  if (level === 1) Object.assign(colors, { W: PALETTE.plaster[4], w: PALETTE.plaster[3], k: PALETTE.plaster[4], C: PALETTE.plaster[3] });
  return { rows, colors };
}

function decorateKing(layer, level) {
  if (level === 0) {
    layer.rect(6, 29, 3, 3, PALETTE.brown[3]);
    layer.dot(7, 30, PALETTE.brown[4]);
    layer.rect(16, 32, 2, 2, PALETTE.green[2]);
  }
  if (level >= 4) {
    const goldDots = [[7, 24], [8, 28], [8, 32], [18, 24], [18, 29], [18, 32], [13, 28], [13, 31]];
    goldDots.forEach(([x, y]) => layer.dot(x, y, PALETTE.gold[3]));
    layer.rect(12, 20, 2, 2, PALETTE.gold[3]);
  }
}

// The king dressed for the gold level, in two parts: { body, head }.
function drawKingFor(level, eyesClosed) {
  const { rows, colors } = kingDesign(level);
  const headRows = rows.slice(0, KING_HEAD_ROW_COUNT);
  const bodyRows = rows.slice(KING_HEAD_ROW_COUNT);
  const visibleHead = eyesClosed ? headRows.map((row, i) => (i === 7 ? row.replaceAll('E', 'S') : row)) : headRows;
  const body = new PixelLayer(24, 40);
  const head = new PixelLayer(24, 40);
  body.map(bodyRows, colors, 3, 6 + KING_HEAD_ROW_COUNT);
  decorateKing(body, level);
  head.map(visibleHead, colors, 3, 6);
  const finished = new PixelLayer(24, 40);
  finished.outlined((layer) => [body, head].forEach((piece) => layer.stamp(piece)));
  return splitDrawing(finished, [[body, 'body'], [head, 'head']], 'body');
}

function guardLookFor(level) {
  const look = { top: 'blue', legs: 'black', hat: 'helmet', tabard: true, item: 'halberd' };
  if (level === 0) return { ...look, top: 'brown', legs: 'brown', hat: null, tabard: false, item: 'stick' };
  if (level === 1) return { ...look, tabard: false };
  return look;
}

// ---- bread: the people
Object.assign(ITEMS, {
  stick(layer, x, y) {
    layer.line(x, y + 8, x, y - 14, PALETTE.wood[4]);
  },
});

const PALE_SKIN = ['#8d6a60', '#c2a08e', '#dccdb4', '#f0e4cc', '#f9f2e0'];
const HEALTHY_SKIN = ['#8a3f38', '#c4664a', '#ee9a64', '#ffc184', '#ffe0ac'];

function swapColors(sprite, swaps) {
  const image = sprite.context.getImageData(0, 0, sprite.width, sprite.height);
  const pixels = image.data;
  const channels = (color) => [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16));
  const table = new Map(swaps.map(([from, to]) => [channels(from).join(), channels(to)]));
  for (let i = 0; i < pixels.length; i += 4) {
    const target = table.get(`${pixels[i]},${pixels[i + 1]},${pixels[i + 2]}`);
    if (target) pixels.set(target, i);
  }
  sprite.context.putImageData(image, 0, 0);
}

// Changes a finished person sprite: 0 is pale with tired eyes, 1 is ordinary, 2 is rosy. The clothes stay as they are.
function colorFaceForBread(sprite, look, level, flipped) {
  if (level === 1 || (level === 0 && look.skin)) return sprite;
  const left = SPRITE.footX - 6;
  const top = SPRITE.footY - 24;
  const brush = gridBrush(sprite, left, top, flipped);
  const newSkin = level === 0 ? PALE_SKIN : HEALTHY_SKIN;
  swapColors(sprite, PALETTE.skin.map((color, i) => [color, newSkin[i]]));
  if (look.face === 'moustache') return sprite; // it covers the cheeks
  if (level === 0) {
    brush(6, 7, 1, 1, PALE_SKIN[1]);
    brush(8, 7, 1, 1, PALE_SKIN[1]);
    return sprite;
  }
  brush(4, 7, 2, 1, PALETTE.red[3]);
  brush(9, 7, 1, 1, PALETTE.red[3]);
  return sprite;
}
