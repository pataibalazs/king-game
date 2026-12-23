// The castle orangery. Still parts are drawn once on layers; moving parts are drawn on every frame.
const VIEW = { width: 208, height: 112 };
const CEILING_HEIGHT = 5; // extra beams above the room, so the picture keeps its 16:9 shape
const FLOOR_Y = 72;
const FORWARD = 11; // how much closer the carpet and the queue are than the wall's edge of the floor
const WINDOWS = [
  { x: 179, width: 20, top: 24, base: 72, isDoor: true },
  { x: 148, width: 20, top: 17, base: 69 },
  { x: 115, width: 20, top: 17, base: 69 },
  { x: 82, width: 20, top: 17, base: 69 },
  { x: 10, width: 14, top: 26, base: 62 },
];
const BANNERS = [
  { x: 164, color: 'red' },
  { x: 131, color: 'purple' },
  { x: 98, color: 'red' },
];
const CLOUDS = [
  { x: 60, y: 22 },
  { x: 128, y: 28 },
];
const ROPE = { left: 88, right: 169, step: 20, backY: 77, frontY: 96 };

// ---- textures
function drawPlaster(layer, x, y, width, height) {
  const ramp = PALETTE.plaster;
  layer.rect(x, y, width, height, ramp[2]);
  const strokeCount = (width * height) / 70;
  for (let i = 0; i < strokeCount; i += 1) {
    const strokeX = x + Math.floor(noiseAt(i, x, 1) * (width - 4));
    const strokeY = y + Math.floor(noiseAt(i, y, 2) * (height - 1));
    const strokeWidth = 2 + Math.floor(noiseAt(i) * 3);
    const color = noiseAt(i, 7) > 0.5 ? ramp[3] : ramp[1];
    layer.rect(strokeX, strokeY, strokeWidth, 1, color);
  }
}

function brickToneIndex(random) {
  if (random < 0.2) return 1;
  if (random > 0.86) return 3;
  return 2;
}

function drawBricks(layer, x, y, width, height, ramp) {
  const brickWidth = 13;
  const brickHeight = 6;
  for (let row = 0; row * brickHeight < height; row += 1) {
    const shift = row % 2 ? 6 : 0;
    const top = y + row * brickHeight;
    const visibleHeight = Math.min(brickHeight, height - row * brickHeight);
    for (let column = -1; column * brickWidth < width; column += 1) {
      const left = Math.max(0, column * brickWidth + shift);
      const right = Math.min(width, (column + 1) * brickWidth + shift);
      if (right <= left) continue;
      const tone = brickToneIndex(noiseAt(x + column, y + row, 3));
      layer.rect(x + left, top, right - left, visibleHeight, ramp[tone]);
      layer.rect(x + left, top, right - left, 1, ramp[tone + 1]);
      layer.rect(x + left, top + visibleHeight - 1, right - left, 1, ramp[tone - 1]);
      layer.rect(x + right - 1, top, 1, visibleHeight, ramp[tone - 1]);
    }
  }
}

function drawPlanks(layer, x, y, width, height, plankHeight) {
  const ramp = PALETTE.wood;
  for (let top = 0; top < height; top += plankHeight) {
    const row = top / plankHeight;
    const visibleHeight = Math.min(plankHeight, height - top);
    layer.rect(x, y + top, width, visibleHeight, ramp[2]);
    layer.rect(x, y + top, width, 1, ramp[3]);
    layer.rect(x, y + top + visibleHeight - 1, width, 1, ramp[1]);
    for (let i = 0; i < 9; i += 1) {
      const grainX = x + noiseAt(i, row, 1) * (width - 5);
      layer.rect(grainX, y + top + 2, 5, 1, ramp[1]);
      const jointX = x + i * 34 + Math.floor(noiseAt(i, row, 5) * 20);
      layer.rect(jointX, y + top, 1, visibleHeight, ramp[1]);
    }
  }
}

// ---- outside
function drawSky(layer) {
  const stops = [PALETTE.blue[3], PALETTE.blue[4], '#c9eef8', '#f4f6d8'];
  for (let y = 0; y < 72; y += 1) {
    for (let x = 0; x < VIEW.width; x += 1) {
      const color = toneAt(stops, y / 70, x, y, 1);
      layer.dot(x, y, color);
    }
  }
}

function drawCloud() {
  const cloud = new PixelLayer(44, 20);
  const puffs = [[8, 12, 7, 4], [16, 9, 8, 7], [26, 11, 8, 5], [33, 13, 6, 3]];
  for (const [centerX, centerY, radiusX, radiusY] of puffs) {
    for (let y = -radiusY; y < radiusY; y += 1) {
      for (let x = -radiusX; x < radiusX; x += 1) {
        const isInside = (x / radiusX) ** 2 + (y / radiusY) ** 2 < 1;
        if (!isInside || centerY + y > 15) continue;
        const color = y < 0 ? '#ffffff' : '#dbeaf7';
        cloud.dot(centerX + x, centerY + y, color);
      }
    }
  }
  return cloud;
}

// Two calm green hills, nothing else, so the people stay in focus.
function drawHills(layer) {
  const ramp = PALETTE.grass;
  for (let x = 0; x < VIEW.width; x += 1) {
    const farTop = Math.round(50 - 4 * Math.sin(x / 30 + 1));
    const nearTop = Math.round(60 - 3 * Math.sin(x / 42 + 4));
    layer.rect(x, farTop, 1, FLOOR_Y - farTop, ramp[3]);
    layer.rect(x, nearTop, 1, FLOOR_Y - nearTop, ramp[2]);
  }
}

function buildViewLayer() {
  const layer = new PixelLayer(VIEW.width, VIEW.height);
  drawSky(layer);
  CLOUDS.forEach(({ x, y }) => layer.stamp(drawCloud(), x, y));
  drawHills(layer);
  return layer;
}

// ---- walls and floor
// Half of the window's opening in row y, or -1 where the row is outside of the pointed arch.
function windowHalfWidth(win, y) {
  if (y < win.top || y >= win.base) return -1;
  const archBottom = win.top + win.width * 0.866;
  if (y >= archBottom) return win.width / 2;
  const rise = archBottom - y - 0.5;
  const reach = Math.sqrt(Math.max(0, win.width ** 2 - rise ** 2));
  return reach - win.width / 2;
}

function cutWindow(layer, win) {
  const frame = { ...win, width: win.width + 6, top: win.top - 4 };
  const left = Math.floor(win.x - frame.width / 2);
  for (let y = frame.top; y < win.base; y += 1) {
    for (let x = left; x < win.x + frame.width / 2; x += 1) {
      const distance = Math.abs(x + 0.5 - win.x);
      const frameHalf = windowHalfWidth(frame, y);
      if (distance < windowHalfWidth(win, y)) {
        layer.clearDot(x, y);
      } else if (distance <= frameHalf) {
        layer.dot(x, y, frameColor(win, x, y, distance > frameHalf - 1));
      }
    }
  }
  if (win.isDoor) return;
  layer.rect(win.x, win.top + 2, 1, win.base - win.top - 2, '#ffffff');
  for (const barY of [win.top + 18, win.top + 32]) {
    const half = windowHalfWidth(win, barY);
    layer.rect(win.x - half, barY, half * 2, 1, '#ffffff');
  }
  layer.rect(win.x - win.width / 2 - 4, win.base, win.width + 8, 2, PALETTE.plaster[4]);
}

function frameColor(win, x, y, isEdge) {
  if (isEdge) return OUTLINE;
  if (y % 6 === 0) return PALETTE.warm[2];
  return x < win.x ? PALETTE.plaster[4] : PALETTE.warm[3];
}

function drawTapestry(layer) {
  const blue = PALETTE.blue;
  const crown = ['g...g...g', 'gg.ggg.gg', 'ggggggggg', 'gggrrrggg', 'ggggggggg'];
  layer.outlined((part) => {
    part.rect(25, 14, 42, 2, PALETTE.gold[3]);
    part.rect(27, 16, 38, 50, blue[1]);
    part.rect(29, 16, 34, 48, blue[2]);
    part.rect(30, 16, 1, 48, PALETTE.gold[2]);
    part.rect(61, 16, 1, 48, PALETTE.gold[2]);
    part.map(crown, { g: PALETTE.gold[3], r: PALETTE.red[3] }, 42, 26);
  });
}
