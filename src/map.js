// The map has sides: the kingdom, a landscape with the castle and the places around it; the castle, cut open like a doll's
// house; and the neighbours, as soon as somebody knows them. A place that no story has opened yet lies grey in the mist or
// in dust and shadow. When it opens, a road grows towards it, or a lamp is lit there, and everything in it jumps up.
const MAP_SIZE = { width: 180, height: 80 }; // of every side
const MAP_SPOT = { width: 30, height: 29 }; // where a building can be tapped, see createSpot() in places.js
const MAP_DRAWINGS_PER_SECOND = 12; // everything on the map moves in whole squares
const PLOT = { width: 56, height: 44, x: 28, y: 40 }; // the paper for one building; (x, y) is the middle of its foot
const NEWS_TIMES = { start: 0.5, gap: 0.9, road: 0.45, mist: 0.5, hop: 0.34, hopHeight: 6 }; // seconds, squares
const MAP_ROADS = { // from, bend, to
  forest: [[53, 37], [45, 38], [36, 31]],
  harbour: [[84, 38], [116, 47], [146, 42]],
  square: [[83, 36], [91, 36], [100, 32]],
  kitchen: [[62, 39], [60, 63], [38, 68]],
  market: [[69, 40], [70, 48], [70, 60]],
  inn: [[77, 40], [82, 62], [99, 69]],
};
const MAP_SMOKE = { kitchen: [[9, -30]], inn: [[8, -28]] }; // chimneys, counted from the foot of the house
const SMOKE_PUFFS = [['w'], ['ww', 'wg'], ['.ww.', 'wwww', 'wwgg', '.gg.']];
const MIST_PUFFS = [
  { x: -9, y: -7, puffs: [[-9, 0, 7, 4], [-2, -3, 8, 6], [6, -1, 8, 5], [13, 1, 5, 3]] },
  { x: 9, y: -13, puffs: [[-10, 1, 6, 3], [-3, -2, 8, 5], [5, 0, 7, 4]] },
  { x: 3, y: -2, puffs: [[-13, 0, 6, 3], [-4, -1, 9, 4], [6, 0, 9, 3]] },
];

const coastAt = (y) => 144 + Math.round(3 * Math.sin(y / 8 + 0.6) + 2 * Math.sin(y / 3.4));

// ---- the land
function drawLand(layer) {
  const { width, height } = MAP_SIZE;
  const { plaster, grass, blue, leaf, red, gold, wood } = PALETTE;
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const fromCoast = x - coastAt(y);
      const hills = 0.55 + 0.28 * Math.sin(x / 17 + y / 9) + 0.2 * Math.sin(y / 6 - x / 23 + 2);
      let color = toneAt([grass[2], grass[3]], hills, x, y, 0.5);
      if (fromCoast > -5) color = plaster[fromCoast > -2 ? 2 : 3];
      if (fromCoast >= 0) color = toneAt([blue[4], blue[3], blue[2]], Math.min(0.95, fromCoast / 34), x, y, 0.8);
      layer.dot(x, y, color);
    }
  }
  // fields behind the kitchen and next to the inn
  [[1, 47, 9, 14, gold], [90, 47, 14, 6, leaf], [1, 66, 9, 11, leaf], [124, 58, 13, 9, gold]].forEach(([x, y, fieldWidth, fieldHeight, ramp]) => {
    layer.rect(x, y, fieldWidth, fieldHeight, ramp[3]);
    for (let row = 1; row < fieldHeight; row += 3) layer.rect(x, y + row, fieldWidth, 1, ramp[2]);
    layer.rect(x, y + fieldHeight, fieldWidth, 1, grass[1]);
  });
  for (let i = 0; i < 40; i += 1) {
    const x = Math.floor(noiseAt(i, 1, 4) * 134);
    const y = Math.floor(noiseAt(i, 2, 4) * height);
    layer.rect(x, y, i % 3 ? 2 : 1, 1, i % 3 ? grass[4] : [red[4], '#ffffff', gold[4]][i % 9 / 3]);
  }
  for (let i = 0; i < 3; i += 1) layer.rect(2 + i * 4, 62, 1, 3, wood[2]); // a fence
  layer.rect(0, 63, 12, 1, wood[3]);
}

// A merchant ship, small enough for the map.
function drawMapShip() {
  const { wood, white, red, gold } = PALETTE;
  return outlinedThing(20, 20, (part) => {
    part.rect(9, 2, 1, 12, wood[1]);
    part.rect(4, 1, 5, 2, red[3]);
    [[5, 9], [5, 10], [4, 11], [4, 11], [4, 11], [5, 10], [5, 9]].forEach(([left, wide], row) => {
      part.rect(left, 4 + row, wide, 1, white[4]);
      part.rect(left + wide - 2, 4 + row, 2, 1, white[2]);
    });
    part.map(SAIL_MARK, { g: gold[2] }, 7, 6);
    [[1, 18], [2, 16], [3, 14], [5, 11]].forEach(([left, wide], row) => part.rect(left, 14 + row, wide, 1, wood[[4, 3, 2, 1][row]]));
  });
}

function drawMapTree(part, x, y, size = 1) {
  part.rect(x, y - 3, 1, 3, PALETTE.wood[1]);
  part.blob(x + 0.5, y - 5 - size, 2.4 + size, 2.8 + size, PALETTE.leaf, 0.05);
}

function drawMapFir(part, x, y) {
  part.rect(x, y - 2, 1, 2, PALETTE.wood[1]);
  [[1, -10], [3, -8], [5, -6], [3, -7], [5, -5], [7, -3]].forEach(([wide, up], i) => {
    const left = x - (wide - 1) / 2;
    part.rect(left, y + up, wide, 1, PALETTE.green[i % 3 === 2 ? 1 : 2]);
    part.rect(left, y + up, Math.ceil(wide / 3), 1, PALETTE.green[3]);
  });
}

// Points along a road, one for every square.
function roadPoints([from, bend, to]) {
  const length = Math.ceil(Math.hypot(to[0] - from[0], to[1] - from[1]) * 1.1);
  return Array.from({ length: length + 1 }, (_, i) => {
    const share = i / length;
    const along = (axis) => (1 - share) ** 2 * from[axis] + 2 * share * (1 - share) * bend[axis] + share ** 2 * to[axis];
    return { x: Math.round(along(0)), y: Math.round(along(1)) };
  });
}

// ---- the buildings. Each one is drawn on a plot of its own, standing on PLOT.x, PLOT.y.
function drawWalls(part, x, y, width, height) {
  const { plaster, stone } = PALETTE;
  part.rect(x, y, width, height, plaster[4]);
  part.rect(x + width - 4, y, 4, height, plaster[3]);
  part.rect(x, y + height - 2, width, 2, stone[3]);
}

const MAP_BUILDINGS = {
  hall(part) {
    const { stone, blue, roof, wood, gold } = PALETTE;
    const { x, y } = PLOT;
    part.rect(x - 14, y - 14, 28, 14, stone[4]);
    for (let i = 0; i < 7; i += 1) part.rect(x - 13 + i * 4, y - 16, 2, 2, stone[4]);
    for (let i = 0; i < 9; i += 1) part.rect(x - 12 + noiseAt(i, 1) * 21, y - 12 + noiseAt(i, 2) * 9, 3, 1, stone[3]);
    part.shape([[x - 6, y - 22], [x + 6, y - 22], [x + 6, y - 12], [x - 6, y - 12]], stone, 0.14);
    part.shape([[x - 8, y - 22], [x, y - 30], [x + 8, y - 22]], roof, 0.05);
    [x - 19, x + 11].forEach((left) => {
      part.shape([[left, y - 20], [left + 8, y - 20], [left + 8, y], [left, y]], stone, 0.14);
      part.shape([[left - 1, y - 20], [left + 4, y - 27], [left + 9, y - 20]], blue, 0.1);
      part.rect(left + 3, y - 16, 2, 3, PALETTE.brown[0]);
      part.rect(left + 3, y - 8, 2, 3, gold[4]);
    });
    [x - 3, x + 1].forEach((left) => part.rect(left, y - 19, 2, 4, gold[4]));
    part.rect(x - 4, y - 9, 8, 9, wood[1]);
    part.rect(x - 3, y - 10, 6, 1, wood[1]);
    [x - 2, x + 1].forEach((left) => part.rect(left, y - 8, 1, 8, wood[2]));
    part.rect(x + 2, y - 5, 1, 1, gold[3]);
  },

  // a cottage with a big chimney and a loaf over the door
  kitchen(part, isOpen) {
    const { stone, blue, wood, gold, orange, plaster } = PALETTE;
    const { x, y } = PLOT;
    drawBricks(part, x + 6, y - 27, 7, 14, PALETTE.warm);
    part.rect(x + 5, y - 28, 9, 2, stone[4]);
    drawWalls(part, x - 12, y - 11, 24, 11);
    part.shape([[x - 15, y - 10], [x - 9, y - 21], [x + 9, y - 21], [x + 15, y - 10]], blue, isOpen ? 0 : -0.2);
    [[-12, -13], [-4, -15], [4, -13], [-8, -18], [2, -18]].forEach(([left, up]) => part.rect(x + left, y + up, 4, 1, blue[1]));
    part.rect(x - 3, y - 8, 6, 8, wood[1]);
    if (!isOpen) {
      part.line(x - 5, y - 7, x + 4, y - 3, wood[3]); // boards across the door
      part.line(x - 5, y - 2, x + 4, y - 6, wood[3]);
      part.rect(x + 6, y - 7, 4, 4, PALETTE.brown[0]);
      return;
    }
    part.rect(x - 2, y - 7, 4, 7, wood[2]);
    part.rect(x + 1, y - 4, 1, 1, gold[3]);
    [x + 5, x - 10].forEach((left) => {
      part.rect(left, y - 8, 5, 5, wood[2]);
      part.rect(left + 1, y - 7, 3, 3, gold[4]);
    });
    part.rect(x - 7, y - 19, 13, 8, wood[1]);
    part.rect(x - 6, y - 18, 11, 6, plaster[4]);
    part.blob(x - 0.5, y - 15, 4.6, 2.6, orange, 0.16);
    [x - 3, x, x + 2].forEach((left) => part.rect(left, y - 16, 1, 2, gold[4]));
  },

  // two floors with timber, warm windows and a mug on a sign
  inn(part, isOpen) {
    const { wood, roof, gold, plaster, stone } = PALETTE;
    const { x, y } = PLOT;
    const light = isOpen ? gold[4] : PALETTE.brown[0];
    drawBricks(part, x + 5, y - 26, 6, 9, stone);
    part.rect(x + 4, y - 27, 8, 2, stone[4]);
    drawWalls(part, x - 10, y - 10, 21, 10);
    part.rect(x - 12, y - 18, 25, 9, plaster[4]);
    part.rect(x + 8, y - 18, 5, 9, plaster[3]);
    part.rect(x - 12, y - 10, 25, 2, wood[2]);
    [-12, -4, 4, 11].forEach((left) => part.rect(x + left, y - 18, 2, 9, wood[2]));
    part.shape([[x - 15, y - 17], [x - 8, y - 25], [x + 9, y - 25], [x + 16, y - 17]], roof, 0.02);
    [[-11, -20], [-3, -21], [6, -20], [-6, -23], [2, -23]].forEach(([left, up]) => part.rect(x + left, y + up, 4, 1, roof[1]));
    [-9, -1, 7].forEach((left) => part.rect(x + left, y - 15, 3, 4, light));
    part.rect(x - 2, y - 8, 6, 8, wood[1]);
    part.rect(x - 8, y - 7, 4, 4, light);
    if (!isOpen) {
      part.line(x - 10, y - 7, x - 3, y - 3, wood[3]);
      part.line(x - 4, y - 2, x + 5, y - 6, wood[3]);
      return;
    }
    part.rect(x - 1, y - 7, 4, 7, wood[2]);
    part.rect(x + 2, y - 4, 1, 1, gold[3]);
    part.rect(x + 13, y - 14, 9, 1, wood[1]); // the arm of the sign
    part.rect(x + 14, y - 12, 8, 9, wood[3]);
    part.rect(x + 15, y - 11, 5, 2, '#ffffff');
    part.rect(x + 15, y - 9, 5, 5, gold[2]);
    part.rect(x + 20, y - 8, 1, 3, gold[1]);
  },

  // a thick little wood; the forester's path leads into it
  forest(part, isOpen) {
    const { x, y } = PLOT;
    const rows = [[-14, -20], [-6, -23], [3, -24], [11, -21], [17, -15], [-19, -13], [-10, -14], [-1, -16], [8, -14], [-22, -4], [-14, -5], [-5, -7], [15, -6], [20, -2], [-17, 0], [-9, 0]];
    if (!isOpen) rows.push([4, -5], [9, -1], [0, 0]);
    rows.sort((a, b) => a[1] - b[1]).forEach(([left, up], i) => {
      if (i % 3 === 1) drawMapFir(part, x + left, y + up);
      else drawMapTree(part, x + left, y + up, 1 + (i % 2) * 0.6);
    });
    if (!isOpen) return;
    const { wood } = PALETTE;
    [[2, -2], [7, -2], [4, -5]].forEach(([left, up]) => { // cut logs next to the path
      part.rect(x + left, y + up, 6, 3, wood[2]);
      part.rect(x + left, y + up, 2, 3, wood[4]);
    });
  },

  // a pier with a hut; before the harbour is open there are only some old poles in the sand
  harbour(part, isOpen) {
    const { x, y } = PLOT;
    const { wood, red, gold, plaster } = PALETTE;
    if (!isOpen) {
      [[-14, 7], [-8, 5], [-2, 8], [5, 4]].forEach(([left, tall]) => part.rect(x + left, y - tall, 2, tall, wood[2]));
      part.line(x - 15, y - 6, x - 6, y - 4, wood[3]);
      return;
    }
    part.rect(x - 14, y - 5, 27, 3, wood[3]);
    part.rect(x - 14, y - 5, 27, 1, wood[4]);
    [-13, -6, 1, 8, 11].forEach((left) => part.rect(x + left, y - 2, 2, 3, wood[1]));
    part.rect(x - 15, y - 13, 12, 9, plaster[4]);
    part.rect(x - 6, y - 13, 3, 9, plaster[3]);
    part.shape([[x - 17, y - 12], [x - 13, y - 18], [x - 5, y - 18], [x - 1, y - 12]], red, 0.05);
    part.rect(x - 12, y - 10, 4, 5, wood[1]);
    part.rect(x + 8, y - 16, 1, 11, wood[1]); // a lantern at the end of the pier
    part.rect(x + 7, y - 18, 3, 3, gold[4]);
    part.rect(x, y - 8, 4, 3, wood[2]);
    part.rect(x, y - 8, 4, 1, wood[4]);
  },

  // three stalls under striped cloth; before that only a crate with one apple
  market(part, isOpen) {
    const { x, y } = PLOT;
    const { wood, red, blue, purple, gold, leaf, orange, white } = PALETTE;
    const drawStall = (left, foot, cloth, goods) => {
      part.rect(left + 1, foot - 15, 1, 15, wood[1]);
      part.rect(left + 13, foot - 15, 1, 15, wood[1]);
      part.rect(left + 2, foot - 11, 11, 5, PALETTE.brown[0]); // the shade under the cloth
      for (let i = 0; i < 15; i += 1) {
        const isWhite = Math.floor(i / 3) % 2 === 1;
        part.rect(left + i, foot - 17, 1, 5 + (i % 3 === 1 ? 1 : 0), isWhite ? white[4] : cloth[2]);
        part.rect(left + i, foot - 17, 1, 1, isWhite ? white[4] : cloth[3]);
        part.rect(left + i, foot - 13, 1, 1, isWhite ? white[2] : cloth[1]);
      }
      goods.forEach(([at, ramp, tall]) => part.blob(left + at, foot - 6.4, 1.9, tall, ramp, 0.12));
      part.rect(left, foot - 6, 15, 6, wood[3]);
      part.rect(left, foot - 6, 15, 1, wood[4]);
      part.rect(left + 11, foot - 5, 4, 5, wood[2]);
      part.rect(left, foot - 1, 15, 1, wood[1]);
    };
    if (!isOpen) {
      part.rect(x - 8, y - 8, 14, 8, wood[3]); // the crate
      part.rect(x - 8, y - 8, 14, 1, wood[4]);
      part.rect(x - 8, y - 4, 14, 1, wood[1]);
      part.blob(x - 1, y - 10.5, 2.6, 2.6, red, 0.14);
      part.rect(x - 1, y - 14, 1, 2, wood[1]);
      [-20, 15].forEach((left) => part.rect(x + left, y - 11, 2, 11, wood[2])); // poles of a stall that never came
      part.line(x + 9, y - 1, x + 16, y - 9, wood[3]);
      return;
    }
    drawStall(x - 8, y - 9, purple, [[4, gold, 2.4], [8, blue, 1.8], [12, red, 2.2]]);
    drawStall(x - 20, y, red, [[3, red, 2.2], [7, red, 2], [11, leaf, 2.4]]);
    drawStall(x + 5, y - 1, blue, [[3, orange, 2.4], [8, orange, 2], [12, gold, 2.2]]);
    part.blob(x - 1, y - 3, 3, 3.6, PALETTE.plaster, -0.1); // a sack
    part.rect(x - 2, y - 7, 2, 1, wood[2]);
  },

  // cobbles with the puddle in the middle. What the town has built around them comes from rooms/square.js.
  square(part, isOpen) {
    const { x, y } = PLOT;
    const { stone, blue, wood, dirt } = PALETTE;
    if (!isOpen) {
      part.blob(x, y - 9, 17, 6, dirt, 0.1);
      part.blob(x + 1, y - 9, 8, 3, blue, 0.2);
      part.line(x - 13, y - 5, x - 3, y - 13, wood[3]);
      part.line(x - 12, y - 5, x - 2, y - 13, wood[2]);
      [[-16, -17], [15, -16], [11, -1]].forEach(([left, up]) => part.rect(x + left, y + up - 5, 2, 6, wood[2]));
      return;
    }
    for (let row = -9; row <= 8; row += 1) {
      const half = Math.round(20 * Math.sqrt(1 - (row / 9.4) ** 2));
      for (let left = -half; left <= half; left += 1) {
        const isJoint = row % 3 === 0 || (left + (Math.floor((row + 9) / 3) % 2) * 2 + 40) % 5 === 0;
        part.dot(x + left, y - 9 + row, stone[isJoint ? 3 : 4]);
      }
    }
  },
};

function drawPlot(draw, isOpen = true) {
  const layer = new PixelLayer(PLOT.width, PLOT.height);
  layer.outlined((part) => draw(part, isOpen));
  if (!isOpen) tintHall(layer);
  return layer;
}

// The mist looks like the clouds in the sky of the hall. The later drawings of a puff have more and more holes.
function drawMist(puffs) {
  return [0, 0.25, 0.5, 0.75].map((holes) => {
    const layer = new PixelLayer(44, 20);
    puffs.forEach(([middleX, middleY, radiusX, radiusY]) => {
      for (let y = -radiusY; y < radiusY; y += 1) {
        for (let x = -radiusX; x < radiusX; x += 1) {
          if ((x / radiusX) ** 2 + (y / radiusY) ** 2 >= 1 || ditherAt(x, y) + 0.5 < holes) continue;
          layer.dot(22 + middleX + x, 10 + middleY + y, y < 0 ? '#ffffff' : '#dbeaf7');
        }
      }
    });
    return layer;
  });
}

// ---- one side of the map
class MapSide {
  constructor() {
    this.picture = new PixelLayer(MAP_SIZE.width, MAP_SIZE.height);
    this.canvas = this.picture.canvas;
    this.canvas.setAttribute('aria-hidden', 'true');
    this.time = 0;
    this.sinceOpen = {}; // seconds since a place opened on the map; Infinity when that is old news
    this.touched = null; // the place under the pointer
    this.touchTime = 0;
    this.onStand = null; // (name) when a new house stands
  }

  // opened: the names of the open places, news: those that open now, in front of the king's eyes.
  show(opened, news) {
    this.sinceOpen = Object.fromEntries(opened.map((name) => [name, Infinity]));
    if (!wantsLessMotion.matches) news.forEach((name, i) => { this.sinceOpen[name] = -NEWS_TIMES.start - i * NEWS_TIMES.gap; });
    this.drawing = null;
  }

  touch(name) {
    if (this.touched === name) return;
    this.touched = name;
    this.touchTime = 0;
  }

  update(delta) {
    const standsAt = NEWS_TIMES.road + NEWS_TIMES.hop;
    this.time += delta;
    this.touchTime += delta;
    Object.entries(this.sinceOpen).forEach(([name, before]) => {
      this.sinceOpen[name] = before + delta;
      if (before < standsAt && before + delta >= standsAt) this.onStand?.(name);
    });
    const isBusy = this.touchTime < 1 || Object.values(this.sinceOpen).some((time) => time < 3);
    const drawing = wantsLessMotion.matches ? 0 : Math.floor(this.time * (isBusy ? 30 : MAP_DRAWINGS_PER_SECOND));
    if (drawing === this.drawing) return;
    this.drawing = drawing;
    this.draw();
    kingdom.tell('drawOnMap', this.picture, this.name, this.time);
  }

  sinceOpening(name) {
    return this.sinceOpen[name] ?? -Infinity;
  }

  // How high a house or the things in a room are above their place: it jumps up when it is new, settles, and hops a
  // little under the pointer.
  liftOf(name) {
    const since = this.sinceOpening(name);
    if (since < NEWS_TIMES.road) return 0;
    let lift = NEWS_TIMES.hopHeight * arch(shareOf(since, NEWS_TIMES.road, NEWS_TIMES.hop));
    lift += 1.6 * arch(shareOf(since, NEWS_TIMES.road + NEWS_TIMES.hop, 0.2));
    if (name === this.touched) lift += 2.4 * arch(shareOf(this.touchTime, 0, 0.24));
    return Math.round(lift);
  }

  drawFlag(x, y, [first, second] = [PALETTE.gold[3], PALETTE.red[3]], speed = 6) {
    const wave = [0, 1, 1, 0];
    this.picture.rect(x, y - 5, 1, 6, OUTLINE);
    for (let i = 0; i < 6; i += 1) {
      const down = wave[(Math.floor(this.time * speed) + 8 - i) % 4];
      this.picture.rect(x + 1 + i, y - 5 + down, 1, 4 - Math.floor(i / 2), i < 2 ? first : second);
    }
  }

  drawSmoke(x, y) {
    for (let i = 0; i < 3; i += 1) {
      const age = (this.time * 0.3 + i / 3) % 1;
      const puff = SMOKE_PUFFS[Math.round(2 * arch(0.12 + age * 0.76))];
      this.picture.map(puff, { w: PALETTE.white[3], g: PALETTE.white[1] }, x + Math.round(age * 5), y - 2 - Math.round(age * 13));
    }
  }

  // Somebody of six squares. "step" moves a foot.
  drawSmallPerson(x, y, color, step = 0, hair = PALETTE.brown[2]) {
    const { picture } = this;
    picture.rect(x, y - 6, 2, 8, OUTLINE);
    picture.rect(x - 1, y - 5, 4, 6, OUTLINE);
    picture.rect(x, y - 5, 2, 1, hair);
    picture.rect(x, y - 4, 2, 1, PALETTE.skin[3]);
    picture.rect(x, y - 3, 2, 2, color);
    picture.rect(x + step, y - 1, 1, 1, PALETTE.brown[2]);
  }

  // Somebody is always on the way to and fro. The end of a road may be in front of him, so it is drawn before the houses.
  drawWalker(points, seed) {
    const way = (this.time * 0.1 + seed * 0.37) % 2;
    const { x, y } = points[Math.min(points.length - 1, Math.floor((way > 1 ? 2 - way : way) * points.length))];
    const color = [PALETTE.red, PALETTE.blue, PALETTE.purple][seed % 3][2];
    this.drawSmallPerson(x, y + 1, color, Math.floor(this.time * 5) % 2);
  }
}

// ---- the kingdom
class KingdomSide extends MapSide {
  constructor() {
    super();
    this.name = 'kingdom';
    this.land = new PixelLayer(MAP_SIZE.width, MAP_SIZE.height);
    drawLand(this.land);
    tintLayer(this.land, TINT.view * 0.7); // like the view from the windows
    this.land.outlined((part) => [[44, 14], [92, 11], [141, 26], [136, 12], [50, 58], [89, 76], [15, 55], [131, 78], [137, 63]].forEach(([x, y], i) => drawMapTree(part, x, y, 1 + (i % 2) * 0.5)));
    this.buildings = Object.fromEntries(Object.entries(MAP_BUILDINGS).map(([name, draw]) => [name, { open: drawPlot(draw), closed: drawPlot(draw, false) }]));
    this.mist = MIST_PUFFS.map(({ puffs }) => drawMist(puffs));
    this.roads = Object.fromEntries(Object.entries(MAP_ROADS).map(([name, road]) => [name, roadPoints(road)]));
    const ship = drawMapShip();
    this.shipDrawings = [ship, squeezed(ship, 0.4), mirrored(ship)];
  }

  draw() {
    this.picture.stamp(this.land);
    this.drawSea();
    Object.keys(MAP_ROADS).forEach((name) => this.drawRoad(name));
    ['trophies', 'hall', 'square', 'harbour', 'forest', 'kitchen', 'market', 'inn'].forEach((name) => this.drawPlace(name));
  }

  // Foam at the beach, glitter on the water, and a ship that passes far out.
  drawSea() {
    const { picture, time } = this;
    const swell = Math.floor(time * 1.6) % 4;
    for (let y = 0; y < MAP_SIZE.height; y += 1) picture.rect(coastAt(y) + [0, 1, 2, 1][swell] - 1, y, 2, 1, '#e6f6fa');
    for (let i = 0; i < 18; i += 1) {
      const x = 148 + noiseAt(i, 1) * 30;
      const y = 2 + Math.floor(noiseAt(i, 2) * 74);
      const isBright = Math.floor(time * 1.2 + i * 0.7) % 5 < 3;
      if (isBright) picture.rect(x + (Math.floor(time * 1.2 + i) % 3), y, 3, 1, i % 3 ? PALETTE.blue[4] : '#ffffff');
    }
    this.drawShip();
    this.drawGulls();
  }

  // It comes in from the sea, turns in front of the harbour and sails out again.
  drawShip() {
    const { picture, time } = this;
    const [out, turning, back] = this.shipDrawings;
    const way = ((time + 9) / 15) % 2;
    const isBack = way < 1;
    const x = 150 + Math.floor(Math.abs(1 - way) * 32);
    const drawing = Math.abs(1 - way) < 0.02 ? turning : [out, back][isBack ? 1 : 0];
    picture.stamp(drawing, x, 3 + (Math.floor(time * 1.5) % 2));
    picture.rect(isBack ? x + 18 + (Math.floor(time * 4) % 2) : x - 3 - (Math.floor(time * 4) % 2), 20, 5, 1, '#ffffff');
  }

  drawGulls() {
    [[154, 62, 0.21], [166, 67, 0.17]].forEach(([middleX, middleY, speed], i) => {
      const angle = this.time * speed * 6 + i * 2;
      const x = Math.round(middleX + 9 * Math.cos(angle));
      const y = Math.round(middleY + 4 * Math.sin(angle));
      const up = Math.floor(this.time * 5 + i) % 3 === 0 ? 1 : -1;
      this.picture.rect(x, y, 2, 1, '#ffffff');
      [x - 2, x + 2].forEach((wing) => this.picture.rect(wing, y + up, 2, 1, PALETTE.white[3]));
    });
  }

  // Before a place is open only a few stones of its road can be seen.
  drawRoad(name) {
    const { plaster } = PALETTE;
    const points = this.roads[name];
    const since = this.sinceOpening(name);
    const built = Math.floor(shareOf(since, 0, NEWS_TIMES.road) * points.length);
    points.forEach(({ x, y }, i) => {
      if (i < built) this.picture.rect(x - 1, y, 3, 3, plaster[1]);
      else if (i % 5 === 0) this.picture.rect(x, y + (i % 2), 2, 1, plaster[1]);
    });
    points.slice(0, built).forEach(({ x, y }) => this.picture.rect(x - 1, y, 3, 2, plaster[2]));
    if (since > 3) this.drawWalker(points, name.length);
  }

  drawPlace(name) {
    const { x, y } = PLACES[name].spot;
    const since = this.sinceOpening(name);
    const isOpen = since >= NEWS_TIMES.road;
    const { open, closed } = this.buildings[name];
    const lift = this.liftOf(name);
    this.picture.stamp(isOpen ? open : closed, x - PLOT.x, y - PLOT.y - lift);
    if (name === 'square' && isOpen) this.drawPuddle(x, y - lift);
    if (name === 'hall') this.drawFlag(x, y - 30 - lift);
    if (isOpen) (MAP_SMOKE[name] || []).forEach(([left, up]) => this.drawSmoke(x + left, y + up));
    if (name !== 'hall') this.drawMistAround(x, y, since);
  }

  // The puddle in the middle of the square, until the town has built something nicer around it.
  drawPuddle(x, y) {
    const { picture, time } = this;
    const { blue } = PALETTE;
    const square = kingdom.part('square');
    if (square?.drawOnSquare) {
      square.drawOnSquare(picture, x, y, time);
      return;
    }
    [[-5, -11, 11], [-7, -10, 15], [-7, -9, 15], [-6, -8, 13], [-3, -7, 7]].forEach(([left, up, wide], row) => picture.rect(x + left, y + up, wide, 1, blue[row === 0 ? 2 : 3]));
    picture.rect(x - 4 + (Math.floor(time * 1.5) % 4), y - 10, 3, 1, blue[4]);
  }

  drawMistAround(x, y, since) {
    const gone = shareOf(since, NEWS_TIMES.road - 0.2, NEWS_TIMES.mist);
    if (gone === 1) return;
    MIST_PUFFS.forEach((place, i) => {
      const side = i % 2 ? 1 : -1;
      const drift = Math.round(1.6 * Math.sin(this.time * 0.6 + i * 2)) + side * Math.round(gone * gone * 26);
      const drawings = this.mist[i];
      this.picture.stamp(drawings[Math.floor(gone * drawings.length)], x - 22 + place.x + drift, y - 10 + place.y - Math.round(gone * 5));
    });
  }
}

// ---- the castle, cut open. Everybody can look into its rooms: "left, top, width, height" is the inside of one, "lamp" is
// where its light comes from when it opens.
const CASTLE_GROUND = 44;
const CASTLE_ROOMS = {
  garden: { left: 0, top: 25, width: 34, height: 19, lamp: [17, 31] },
  trophies: { left: 40, top: 10, width: 22, height: 18, lamp: [51, 13] },
  hall: { left: 68, top: 21, width: 52, height: 23, lamp: [95, 28] },
  studio: { left: 68, top: 4, width: 52, height: 14, lamp: [81, 7] }, // under the roof, so its upper corners are cut off
  music: { left: 128, top: 4, width: 25, height: 14, lamp: [140, 6] },
  stable: { left: 130, top: 24, width: 42, height: 20, lamp: [151, 27] },
  cellar: { left: 68, top: 54, width: 52, height: 15, lamp: [88, 58] },
  workshop: { left: 10, top: 55, width: 48, height: 14, lamp: [52, 57] }, // under the garden
  post: { left: 130, top: 55, width: 42, height: 14, lamp: [165, 57] }, // under the stable
};
const LIGHT_EDGE = 7; // squares from the bright to the dark part while a room gets its light
const COBWEB = ['w.w..w.', '.www.w.', 'wwwww..', '.www...', 'ww.....', '..w....', 'w......'];

function drawCastleLand(layer) {
  const { width, height } = MAP_SIZE;
  const { blue, grass, dirt, stone, plaster, leaf } = PALETTE;
  const sky = [blue[4], '#b4e3f7', '#cfeef2', '#ecf6dd'];
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const hill = 33 - 4 * Math.sin(x / 19 + 0.5) - 2 * Math.sin(x / 7);
      let color = toneAt(sky, y / 42, x, y, 1);
      if (y > hill) color = toneAt([grass[2], grass[3]], 0.9 - (y - hill) * 0.05, x, y, 0.5);
      if (y >= CASTLE_GROUND) color = toneAt([dirt[1], dirt[2], dirt[3]], 0.86 - (y - CASTLE_GROUND) * 0.02 + noiseAt(x >> 2, y >> 1, 3) * 0.16 - 0.08, x, y, 0.4);
      layer.dot(x, y, color);
    }
  }
  [[8, 6, 9], [161, 2, 8]].forEach(([x, y, wide]) => { // clouds
    layer.rect(x, y + 2, wide * 2, 2, '#ffffff');
    layer.rect(x + 3, y, wide, 2, '#ffffff');
    layer.rect(x + 2, y + 4, wide * 2 - 3, 1, '#dbeaf7');
  });
  [[125, 31], [177, 34], [36, 33]].forEach(([x, y]) => layer.blob(x, y, 4.5, 5, leaf, 0.02));
  for (let x = 0; x < width; x += 1) layer.rect(x, CASTLE_GROUND, 1, 2 + (noiseAt(x, 5) > 0.6 ? 1 : 0), grass[x % 3 ? 2 : 1]);
  // what lies in the ground: stones, a bone, roots, a boot
  for (let i = 0; i < 26; i += 1) {
    const x = Math.floor(noiseAt(i, 1, 8) * (width - 4));
    const y = 49 + Math.floor(noiseAt(i, 2, 8) * 28);
    layer.rect(x, y, 3 - (i % 2), 2, stone[i % 3 === 0 ? 2 : 1]);
    layer.rect(x, y, 2 - (i % 2), 1, stone[3]);
  }
  [[17, 76], [156, 60]].forEach(([x, y]) => {
    layer.rect(x, y, 7, 1, plaster[4]);
    [[-1, -1], [-1, 1], [7, -1], [7, 1]].forEach(([left, down]) => layer.rect(x + left, y + down, 1, 1, plaster[4]));
  });
  [[8, 46, 5], [26, 46, 7], [174, 46, 6]].forEach(([x, y, long]) => { for (let i = 0; i < long; i += 1) layer.dot(x + (i % 4 < 2 ? 0 : 1), y + i, plaster[0]); });
}

// The walls, white where they are cut. The rooms come later, into the holes.
function drawCastleWalls(part) {
  const { stone, blue, roof, wood, gold } = PALETTE;
  const cut = (x, y, width, height) => {
    drawBricks(part, x, y, width, height, stone);
    part.rect(x, y, 1, height, stone[4]);
    part.rect(x, y, width, 1, stone[4]);
  };
  cut(64, 18, 60, 54); // the throne room and the cellar
  part.shape([[60, 21], [75, 0], [113, 0], [128, 21]], roof, 0.04); // the studio is in its roof
  for (let row = 0; row < 6; row += 1) for (let x = 74 - row * 2; x < 113 + row * 2; x += 7) part.rect(x + (row % 2) * 3, 1 + row * 3, 4, 1, roof[1]);
  [66, 117].forEach((x) => part.shape([[x, 46], [x + 5, 46], [x + 5, 53], [x, 53]], stone, 0));
  cut(36, 8, 30, 36); // the tower
  part.shape([[33, 9], [49, -1], [53, -1], [69, 9]], blue, 0.02);
  [[47, 1], [52, 2], [43, 4], [49, 4], [56, 4], [39, 7], [46, 7], [53, 7], [60, 7]].forEach(([x, y]) => part.rect(x, y, 3, 1, blue[1]));
  part.rect(38, 28, 26, 2, wood[3]);
  part.rect(38, 29, 26, 1, wood[1]);
  // the stable: planks under a red roof
  part.rect(126, 22, 50, 22, wood[2]);
  part.rect(126, 22, 2, 22, wood[3]);
  part.shape([[122, 24], [133, 12], [169, 12], [180, 24]], roof, 0.04);
  for (let row = 0; row < 4; row += 1) for (let x = 134 - row * 3; x < 170 + row * 3; x += 7) part.rect(x + (row % 2) * 3, 14 + row * 3, 4, 1, roof[1]);
  cut(6, 51, 56, 22); // the vault of the workshop
  cut(126, 51, 50, 22); // the burrow of the snail post
  cut(124, 2, 33, 21); // the tower of the music. The cows below like it.
  part.shape([[121, 4], [139, -9], [142, -9], [160, 4]], blue, 0.02);
  [[131, 1], [139, 0], [146, 1], [126, 3], [135, 3], [143, 3], [151, 3]].forEach(([x, y]) => part.rect(x, y, 3, 1, blue[1]));
}

// The hole in the cellar, and the tunnel that leads away from it.
const TUNNEL = [[108, 69, 9, 11], [108, 73, 41, 7]];
function drawTunnel(layer) {
  const { dirt, brown, wood } = PALETTE;
  TUNNEL.forEach(([x, y, width, height]) => layer.rect(x - 1, y, width + 2, height, dirt[1]));
  TUNNEL.forEach(([x, y, width, height]) => layer.rect(x, y, width, height, brown[0]));
  [118, 130, 142].forEach((x) => { layer.rect(x, 73, 1, 7, wood[2]); layer.rect(x - 1, 73, 3, 1, wood[3]); });
  [110, 114].forEach((x) => layer.rect(x, 68, 1, 12, wood[3])); // a ladder
  for (let y = 70; y < 80; y += 3) layer.rect(110, y, 5, 1, wood[4]);
}

// Each room: the walls behind everything, and the things that stand in it.
const CASTLE_DRAWINGS = {
  hall: {
    back(layer, { left, top, width, height }) {
      const { warm, plaster, blue, grass, red, gold } = PALETTE;
      layer.rect(left, top, width, height, plaster[2]);
      layer.rect(left, top, width, 2, warm[2]);
      drawBricks(layer, left, top + 15, width, height - 15, warm);
      layer.rect(left, top + 14, width, 1, plaster[4]);
      [[85, 25], [102, 25]].forEach(([x, y]) => { // windows
        layer.rect(x - 1, y - 1, 9, 11, warm[1]);
        layer.rect(x, y, 7, 9, blue[4]);
        layer.rect(x, y + 5, 7, 4, grass[3]);
        layer.rect(x, y, 1, 1, warm[1]);
        layer.rect(x + 6, y, 1, 1, warm[1]);
        layer.rect(x + 3, y, 1, 9, warm[1]);
      });
      [113].forEach((x) => { // a banner
        layer.rect(x, 23, 4, 10, red[2]);
        layer.rect(x, 23, 1, 10, red[3]);
        layer.rect(x + 1, 33, 2, 1, red[2]);
        layer.rect(x + 1, 27, 2, 2, gold[3]);
      });
      layer.rect(left, 41, width, 3, red[2]); // the carpet
      layer.rect(left, 41, width, 1, red[3]);
      layer.rect(left, 43, width, 1, gold[2]);
    },
    things(part) {
      const { gold, red, stone, wood } = PALETTE;
      part.rect(69, 40, 15, 3, stone[4]);
      part.rect(70, 38, 12, 2, stone[3]);
      part.rect(71, 25, 11, 14, gold[2]); // the throne
      part.rect(73, 26, 7, 12, red[1]);
      part.rect(71, 25, 1, 14, gold[4]);
      [71, 75, 79].forEach((x) => part.rect(x, 23, 3, 2, gold[3]));
      part.rect(95, 31, 2, 3, wood[2]); // a torch
      part.rect(94, 30, 4, 1, gold[2]);
    },
  },

  workshop: {
    back(layer, { left, top, width, height }) {
      const { stone, dirt, wood } = PALETTE;
      drawBricks(layer, left, top, width, height, [stone[0], stone[0], stone[1], stone[1], stone[2]]);
      for (let x = left; x < left + width; x += 1) layer.rect(x, top, 1, 1 + Math.round(noiseAt(x >> 1, 6) * 1.6), dirt[1]);
      [[15, 4], [24, 3], [47, 5]].forEach(([x, long]) => { for (let i = 0; i < long; i += 1) layer.dot(x + (i % 3 === 2 ? 1 : 0), top + i, dirt[3]); });
      layer.rect(left, top + height - 1, width, 1, wood[2]);
    },
    things(part, isOpen) {
      const { wood, stone, gold, red, blue, brown, plaster } = PALETTE;
      if (!isOpen) { // nobody lives here yet: earth, boards and a sign
        part.shape([[10, 69], [14, 62], [22, 60], [30, 65], [36, 69]], brown, 0.05);
        [[40, 57, 14], [38, 61, 17], [41, 65, 14]].forEach(([x, y, wide]) => { part.rect(x, y, wide, 2, wood[3]); part.rect(x, y, wide, 1, wood[4]); });
        return;
      }
      part.rect(11, 60, 10, 1, wood[4]); // a shelf with inventions
      [[12, red[3]], [15, gold[3]], [18, blue[3]]].forEach(([x, color]) => { part.rect(x, 58, 2, 2, color); part.rect(x, 58, 1, 1, '#ffffff'); });
      part.rect(13, 65, 7, 4, wood[3]); // the crate with the lumps
      part.rect(13, 65, 7, 1, wood[4]);
      [14, 16, 18].forEach((x) => part.rect(x, 64, 1, 1, brown[4]));
      const [dark, mid, light] = [brown[3], wood[3], wood[4]];
      part.shape([[27, 60], [30, 58], [39, 58], [42, 60], [42, 68], [27, 68]], [dark, dark, mid, light, plaster[3]], 0.05); // Gulp
      part.rect(27, 62, 15, 1, gold[2]);
      part.rect(31, 55, 7, 1, stone[4]); // his funnel
      part.rect(32, 56, 5, 1, stone[3]);
      part.rect(33, 57, 3, 1, stone[2]);
      [30, 36].forEach((x) => { part.rect(x, 59, 3, 3, '#ffffff'); part.rect(x + 1, 60, 1, 1, OUTLINE); });
      part.rect(32, 63, 5, 4, gold[3]);
      part.rect(33, 64, 3, 2, OUTLINE);
      [28, 39].forEach((x) => part.rect(x, 68, 2, 1, gold[3]));
      part.rect(46, 66, 7, 3, red[2]); // the bellows
      part.rect(45, 65, 9, 1, wood[4]);
    },
  },

  post: {
    back(layer, { left, top, width, height }) {
      const { dirt, wood, stone } = PALETTE;
      for (let y = top; y < top + height; y += 1) for (let x = left; x < left + width; x += 1) layer.dot(x, y, toneAt([dirt[0], dirt[1], dirt[1], dirt[2]], 0.5 + noiseAt(x >> 1, y >> 1, 4) * 0.3 - 0.15, x, y, 0.4));
      [[136, 3], [150, 4], [168, 3]].forEach(([x, long]) => { for (let i = 0; i < long; i += 1) layer.dot(x + (i % 2), top + i, wood[3]); }); // straw from the stable
      layer.rect(left, top + height - 1, width, 1, wood[2]);
      layer.rect(133, 57, 5, 1, stone[1]);
    },
    things(part, isOpen) {
      const { wood, gold, red, blue, plaster, green } = PALETTE;
      if (!isOpen) { // a heap of post that nobody has ever sent
        part.shape([[142, 69], [146, 63], [153, 61], [160, 64], [164, 69]], plaster, -0.25);
        [[147, 65], [153, 63], [156, 66]].forEach(([x, y]) => { part.rect(x, y, 4, 3, plaster[3]); part.rect(x + 1, y + 1, 1, 1, red[2]); });
        return;
      }
      part.rect(131, 57, 13, 11, wood[2]); // the shelf with its pigeonholes
      for (let row = 0; row < 3; row += 1) {
        for (let column = 0; column < 4; column += 1) {
          part.rect(132 + column * 3, 58 + row * 3, 2, 2, wood[0]);
          if ((row * 3 + column) % 4) part.rect(132 + column * 3, 59 + row * 3, 2, 1, [plaster[4], blue[4], plaster[3]][(row + column) % 3]);
        }
      }
      part.rect(147, 64, 9, 5, wood[3]); // her desk
      part.rect(147, 64, 9, 1, wood[4]);
      part.rect(148, 62, 3, 2, plaster[4]);
      part.rect(153, 62, 1, 2, red[2]); // the seal
      part.rect(170, 62, 2, 7, OUTLINE); // the way out for the snails
      part.rect(169, 58, 1, 4, wood[4]);
      part.rect(166, 58, 3, 2, green[3]);
      part.rect(158, 57, 5, 4, plaster[3]); // postcards
      part.rect(159, 58, 2, 2, blue[3]);
      part.rect(161, 58, 1, 1, gold[3]);
    },
  },

  trophies: {
    back(layer, { left, top, width, height }, isOpen) {
      const { wood, brown, red } = PALETTE;
      layer.rect(left, top, width, height, wood[2]);
      for (let x = left; x < left + width; x += 4) layer.rect(x, top, 1, height, brown[1]);
      if (isOpen) layer.rect(left + 3, top + height - 1, width - 6, 1, red[2]);
    },
    things(part, isOpen) {
      const { wood, gold, blue, red, stone, green, plaster, purple } = PALETTE;
      [18, 24].forEach((y) => { part.rect(41, y, 20, 1, wood[4]); part.rect(41, y + 1, 20, 1, wood[1]); });
      if (!isOpen) return;
      part.rect(43, 14, 4, 2, gold[3]); // a cup
      part.rect(44, 16, 2, 1, gold[2]);
      part.rect(43, 17, 4, 1, gold[4]);
      part.blob(51, 15.5, 2.4, 2.6, blue, 0.15); // a vase
      part.rect(50, 12, 2, 2, blue[2]);
      part.rect(55, 13, 5, 5, stone[3]); // a helmet
      part.rect(55, 13, 2, 3, stone[4]);
      part.rect(58, 15, 2, 1, OUTLINE);
      part.rect(57, 11, 1, 2, red[3]);
      part.rect(42, 20, 2, 4, red[2]); // books
      part.rect(44, 21, 2, 3, green[3]);
      part.rect(46, 20, 1, 4, purple[3]);
      part.blob(52, 22, 2, 2, [gold[2], gold[3], '#ffffff'], 0.2); // a clock
      part.rect(56, 20, 4, 4, plaster[3]); // a picture
      part.rect(57, 21, 2, 2, red[3]);
      part.rect(43, 26, 7, 1, gold[1]);
    },
  },

  studio: {
    corners: 0.72, // squares in every row that the roof takes on both sides
    back(layer, { left, top, width, height }, isOpen) {
      const { plaster, wood, blue, red, gold, green, purple } = PALETTE;
      layer.rect(left, top, width, height, plaster[1]);
      for (let y = top + 3; y < top + height; y += 4) layer.rect(left, y, width, 1, plaster[0]);
      layer.rect(left, top + height - 2, width, 2, wood[2]);
      layer.rect(left, top + height - 2, width, 1, wood[3]);
      layer.rect(98, 5, 11, 8, wood[1]); // the window to the north
      layer.rect(99, 5, 9, 7, blue[4]);
      layer.rect(103, 5, 1, 7, wood[1]);
      layer.rect(99, 8, 9, 1, wood[1]);
      if (!isOpen) { layer.rect(90, 16, 3, 1, blue[3]); layer.rect(94, 16, 1, 1, blue[3]); return; } // the blue footprint
      for (let row = 0; row < 5; row += 1) layer.rect(97 - row * 2, 12 + row, 10, 1, 'rgba(255, 249, 214, .3)');
      [[84, red[3]], [89, blue[3]], [95, gold[3]], [101, green[3]], [110, purple[3]]].forEach(([x, color], i) => layer.rect(x, 16 + (i % 2), 2 + (i % 2), 1, color)); // paint on the floor
    },
    things(part, isOpen) {
      const { wood, plaster, red, blue, gold } = PALETTE;
      part.line(84, 17, 88, 8, wood[3]); // the easel
      part.line(94, 17, 90, 8, wood[3]);
      if (!isOpen) return;
      part.rect(84, 7, 10, 7, plaster[4]);
      part.rect(83, 14, 12, 1, wood[4]);
      part.rect(73, 13, 5, 4, gold[2]); // pictures that lean on the wall
      part.rect(74, 14, 3, 2, blue[3]);
      [[106, red[3]], [109, gold[3]]].forEach(([x, color]) => { part.rect(x, 15, 2, 2, plaster[3]); part.rect(x, 14, 2, 1, color); });
    },
  },

  music: {
    back(layer, { left, top, width, height }, isOpen) {
      const { purple, red, wood, gold } = PALETTE;
      layer.rect(left, top, width, height, purple[1]);
      for (let x = left + 2; x < left + width; x += 4) layer.rect(x, top, 1, height, purple[2]);
      if (!isOpen) return;
      [[left, 1], [left + width - 4, -1]].forEach(([x]) => { // the curtain
        layer.rect(x, top, 4, height - 3, red[2]);
        layer.rect(x + 1, top, 1, height - 3, red[3]);
        layer.rect(x, top + height - 6, 4, 1, gold[3]);
      });
      layer.rect(left, top, width, 2, red[2]);
      for (let x = left; x < left + width; x += 3) layer.rect(x, top + 2, 2, 1, red[2]);
      layer.rect(left, top + height - 3, width, 3, wood[2]);
    },
    things(part, isOpen) {
      const { wood, gold, plaster } = PALETTE;
      if (!isOpen) { // one chair, and one very long note
        part.rect(134, 11, 1, 6, wood[3]);
        part.rect(134, 14, 5, 1, wood[3]);
        part.rect(138, 14, 1, 3, wood[3]);
        part.rect(142, 7, 1, 8, gold[2]);
        part.rect(142, 14, 7, 2, gold[2]);
        return;
      }
      part.rect(130, 15, 21, 3, wood[3]); // the stage
      part.rect(130, 15, 21, 1, wood[4]);
      part.rect(136, 12, 1, 3, wood[1]); // the stand with the music
      part.rect(134, 9, 5, 3, plaster[4]);
      part.map(['Ggg....', 'g.sgg..', 'g.s.sgg', 'g.s.s.g', 'g.s.s.g', 'g.s.sg.', 'g.s.g..', 'g.sg...', 'ggg....'], { g: gold[3], G: gold[4], s: plaster[4] }, 143, 6); // a harp
    },
  },

  garden: {
    back(layer, { left, width }, isOpen) {
      const { stone, dirt, leaf } = PALETTE;
      drawBricks(layer, left, 26, width, 18, stone);
      layer.rect(left, 25, width, 1, stone[4]);
      if (isOpen) for (let x = 1; x < width; x += 1) for (let y = 27; y < 37; y += 1) if ((x + y) % 4 === 0 || (x - y + 40) % 4 === 0) layer.dot(left + x, y, leaf[noiseAt(x, y) > 0.5 ? 2 : 3]);
      layer.rect(left, 40, width, 4, dirt[2]);
      for (let x = left; x < left + width; x += 4) layer.rect(x, 41, 2, 1, dirt[1]);
    },
    things(part, isOpen) {
      const { wood, leaf, red, gold, white, purple, stone, green } = PALETTE;
      if (!isOpen) { // weeds up to the windows
        for (let i = 0; i < 17; i += 1) {
          const tall = 6 + Math.floor(noiseAt(i, 3) * 12);
          part.line(1 + i * 2, 43, 1 + i * 2 + (i % 3) - 1, 43 - tall, leaf[i % 2 ? 1 : 2]);
          part.rect(i * 2, 42 - tall, 3, 2, leaf[i % 3 ? 2 : 3]);
        }
        return;
      }
      part.rect(5, 26, 2, 17, wood[2]); // an apple tree
      part.blob(6, 21, 7, 6.5, leaf, 0.06);
      [[3, 20], [8, 18], [9, 23], [5, 24]].forEach(([x, y]) => part.rect(x, y, 2, 2, red[3]));
      [[14, 37, red], [18, 35, gold], [22, 38, purple]].forEach(([x, y, ramp]) => {
        part.rect(x + 1, y, 1, 43 - y, green[2]);
        part.rect(x, y - 1, 3, 3, ramp[3]);
        part.dot(x + 1, y, gold[4]);
      });
      part.rect(12, 41, 14, 3, wood[3]); // a bed of planks
      part.rect(12, 41, 14, 1, wood[4]);
      part.rect(33, 29, 1, 14, wood[1]); // a bird house
      part.rect(31, 25, 5, 5, white[3]);
      part.rect(30, 24, 7, 1, red[2]);
      part.rect(33, 27, 1, 2, OUTLINE);
      part.rect(28, 41, 3, 3, stone[3]);
    },
  },

  stable: {
    back(layer, { left, top, width, height }) {
      const { wood, brown, plaster } = PALETTE;
      layer.rect(left, top, width, height, brown[1]);
      for (let x = left; x < left + width; x += 5) layer.rect(x, top, 1, height, brown[0]);
      layer.rect(left, top + 1, width, 2, wood[1]);
      layer.rect(left, 42, width, 2, plaster[0]);
      for (let x = left; x < left + width; x += 3) layer.rect(x, 42 + (x % 2), 2, 1, plaster[1]);
    },
    things(part, isOpen) {
      const { wood, gold, stone } = PALETTE;
      [130, 145, 159].forEach((x) => part.rect(x, 28, 2, 16, wood[3]));
      [[132, 13], [147, 12]].forEach(([x, wide], i) => {
        if (!isOpen && i === 1) { part.line(147, 42, 157, 36, wood[3]); return; } // a door that fell down
        part.rect(x, 36, wide, 8, wood[2]);
        part.rect(x, 36, wide, 1, wood[4]);
        part.line(x, 43, x + wide - 1, 37, wood[3]);
      });
      if (!isOpen) return;
      part.shape([[162, 38], [165, 34], [170, 34], [172, 38], [172, 44], [162, 44]], gold, 0.02); // hay
      [[163, 39], [167, 41], [169, 37]].forEach(([x, y]) => part.rect(x, y, 3, 1, gold[1]));
      part.rect(152, 24, 1, 2, stone[2]); // a lantern
    },
  },

  cellar: {
    back(layer, { left, top, width, height }) {
      const { stone, black } = PALETTE;
      drawBricks(layer, left, top, width, height, [black[0], black[1], black[2], black[3], stone[2]]);
      [left, left + 17, left + 35, left + width - 1].forEach((x, i) => { // the vault
        for (let row = 0; row < 5; row += 1) {
          const half = 5 - row;
          layer.rect(i === 0 ? x : x - half, top + row, i === 0 || i === 3 ? half + 1 : half * 2, 1, stone[2]);
        }
      });
      layer.rect(left, top + height - 1, width, 1, stone[1]);
    },
    things(part, isOpen) {
      const { wood, stone, red, gold } = PALETTE;
      for (let i = 0; i < 5; i += 1) part.rect(68, 55 + i * 3, 3 + i * 3, 3, stone[i % 2 ? 3 : 4]); // the stairs
      const barrel = (x, y) => {
        part.rect(x, y - 7, 6, 7, wood[2]);
        part.rect(x + 1, y - 7, 1, 7, wood[3]);
        part.rect(x, y - 6, 6, 1, stone[3]);
        part.rect(x, y - 2, 6, 1, stone[3]);
      };
      if (!isOpen) { // the door that is stuck
        part.rect(97, 57, 9, 12, wood[2]);
        [99, 102].forEach((x) => part.rect(x, 57, 1, 12, wood[1]));
        part.rect(97, 60, 9, 1, stone[2]);
        part.rect(104, 63, 1, 2, gold[2]);
        barrel(88, 69);
        return;
      }
      [[88, 69], [95, 69], [91, 62]].forEach(([x, y]) => barrel(x, y));
      part.rect(101, 58, 6, 1, wood[4]); // a shelf with bottles
      [101, 103, 105].forEach((x, i) => part.rect(x, 55, 1, 3, [red[3], stone[4], gold[3]][i]));
    },
  },
};

function hangCobwebs(layer, { left, top, width, height }) {
  const web = { w: PALETTE.white[1] };
  layer.map(COBWEB, web, left, top);
  layer.map(COBWEB, web, left + width - 7, top, true);
  [[0.35, 5], [0.62, 7]].forEach(([share, long]) => layer.rect(left + Math.round(width * share), top, 1, long, web.w)); // a spider was here
  layer.rect(left + Math.round(width * 0.62) - 1, top + 7, 3, 2, PALETTE.black[1]);
  for (let i = 0; i < width / 3; i += 1) layer.dot(left + 1 + Math.floor(noiseAt(i, 4) * (width - 2)), top + 3 + Math.floor(noiseAt(i, 5) * (height - 4)), PALETTE.white[0]); // dust
}

// A room under a roof: the upper corners stay free, so the roof can be seen there.
function cutCorners({ context }, { left, top, width, height }, perRow) {
  for (let row = 0; row < height; row += 1) {
    const far = Math.round((height - 1 - row) * perRow);
    context.clearRect(left, top + row, far, 1);
    context.clearRect(left + width - far, top + row, far, 1);
    context.fillStyle = OUTLINE;
    context.fillRect(left + far, top + row, 1, 1);
    context.fillRect(left + width - far - 1, top + row, 1, 1);
  }
}

function drawTinyKing() {
  const { gold, skin, red, white, brown } = PALETTE;
  const colors = { g: gold[3], G: gold[4], j: red[3], S: skin[3], s: skin[2], E: OUTLINE, h: brown[2], w: white[4], r: red[2], R: red[3], d: red[1], o: gold[2], k: brown[1] };
  const drawRows = (rows) => outlinedThing(9, rows.length + 2, (part) => part.map(rows, colors, 1, 1));
  return {
    head: drawRows(['.g.g.g.', '.GgjgG.', '.SSSSS.', '.SSESE.', '.hhhhh.', '..hhh..']),
    body: drawRows(['wwwwwww', 'RrrrrrS', 'Rrrrrrd', '.rrrrd.', '.kk.kk.']),
  };
}

class CastleSide extends MapSide {
  constructor() {
    super();
    this.name = 'castle';
    const newLayer = () => new PixelLayer(MAP_SIZE.width, MAP_SIZE.height);
    this.shell = newLayer();
    drawCastleLand(this.shell);
    tintLayer(this.shell, TINT.view * 0.7);
    this.shell.outlined(drawCastleWalls);
    this.tunnel = newLayer();
    drawTunnel(this.tunnel);
    this.rooms = Object.fromEntries(Object.entries(CASTLE_ROOMS).map(([name, room]) => [name, this.buildRoom(name, room)]));
    this.mask = newLayer();
    this.king = drawTinyKing();
  }

  buildRoom(name, room) {
    const drawing = CASTLE_DRAWINGS[name];
    const layers = [true, false].map((isOpen) => {
      const back = new PixelLayer(MAP_SIZE.width, MAP_SIZE.height);
      const things = new PixelLayer(MAP_SIZE.width, MAP_SIZE.height);
      drawing.back(back, room, isOpen);
      things.outlined((part) => drawing.things(part, isOpen));
      if (drawing.corners) cutCorners(back, room, drawing.corners);
      return { back, things };
    });
    const [{ back, things }, closed] = layers;
    tintLayer(back, TINT.view);
    closed.back.stamp(closed.things);
    tintHall(closed.back);
    const { left, top, width, height } = room;
    closed.back.rect(left, top, width, height, 'rgba(29, 18, 48, .5)');
    const inset = drawing.corners ? Math.round(height * drawing.corners) : 0;
    hangCobwebs(closed.back, { ...room, left: left + inset, width: width - inset * 2 });
    if (inset) cutCorners(closed.back, room, drawing.corners);
    return { ...room, back, things, dark: closed.back.context.getImageData(left, top, width, height) };
  }

  draw() {
    const { picture } = this;
    picture.stamp(this.shell);
    this.drawFlag(166, 11);
    if (this.sinceOpening('cellar') >= NEWS_TIMES.road) this.drawDigging();
    Object.entries(this.rooms).forEach(([name, room]) => this.drawRoom(name, room));
  }

  drawRoom(name, room) {
    const { picture } = this;
    const since = this.sinceOpening(name);
    const { left, top, width, height, lamp } = room;
    const light = shareOf(since, NEWS_TIMES.road - 0.3, 0.6);
    if (light > 0) {
      const lift = this.liftOf(name);
      picture.context.drawImage(room.back.canvas, left, top, width, height, left, top, width, height);
      this.lifeBehind[name]?.(lift);
      picture.stamp(room.things, 0, -lift);
      this.lifeIn[name]?.(lift);
    }
    if (light < 1) this.drawShadow(room, light * (Math.hypot(width, height) + LIGHT_EDGE));
    if (light === 0) this.drawEyes(name);
    else if (since < 3) this.drawDust(lamp, since - NEWS_TIMES.road, width);
  }

  // The dark of a closed room goes back from its lamp.
  drawShadow({ left, top, width, height, dark, lamp }, radius) {
    const { context } = this.mask;
    const image = new ImageData(new Uint8ClampedArray(dark.data), width, height);
    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        const distance = Math.hypot(left + x + 0.5 - lamp[0], top + y + 0.5 - lamp[1]);
        if (distance + ditherAt(x, y) * LIGHT_EDGE < radius - LIGHT_EDGE / 2) image.data[(y * width + x) * 4 + 3] = 0;
      }
    }
    context.putImageData(image, left, top);
    this.picture.context.drawImage(this.mask.canvas, left, top, width, height, left, top, width, height);
  }

  // Dust that nobody has touched for years flies up.
  drawDust([x, y], time, width) {
    if (time < 0) return;
    for (let i = 0; i < 16; i += 1) {
      const share = shareOf(time, noiseAt(i, 1) * 0.3, 0.9 + noiseAt(i, 2) * 0.7);
      if (share === 0 || share === 1) continue;
      const side = noiseAt(i, 3) - 0.5;
      const size = share < 0.4 ? 2 : 1;
      this.picture.rect(x + side * width * (0.4 + slowDown(share) * 0.6), y + 12 - slowDown(share) * 14 * noiseAt(i, 4) - 3 * share, size, size, i % 3 ? PALETTE.white[2] : PALETTE.plaster[3]);
    }
  }

  // Somebody looks out of the dark.
  // Ida jumps on her bellows, Gulp shakes a little, and the garden gets the smoke through a pipe.
  drawInventor(lift) {
    const { picture, time } = this;
    const { stone, gold, white, rose = PALETTE.pink } = PALETTE;
    this.drawLamp(52, 56, lift);
    const hop = Math.abs(Math.sin(time * 5));
    this.drawSmallPerson(49, 65 - lift - Math.round(hop * 2), PALETTE.green[2], 0, rose[2]);
    [[26, 63], [43, 63]].forEach(([x, y], i) => { // his arms
      const up = Math.round(1.6 * (1 + Math.sin(time * 3 + i * 2)));
      picture.rect(x, y - up - lift, 1, 2 + up, stone[3]);
      picture.rect(x - 1, y - up - 1 - lift, 3, 1, gold[3]);
    });
    picture.rect(30, 38 - lift, 3, 6, OUTLINE);
    picture.rect(31, 38 - lift, 1, 6, stone[3]);
    picture.rect(29, 37 - lift, 5, 1, OUTLINE);
    if (wantsLessMotion.matches) return;
    [0, 0.33, 0.66].forEach((start) => {
      const age = (time * 0.4 + start) % 1;
      const wide = age < 0.7 ? 3 : 2;
      picture.rect(30 + Math.round(2 * Math.sin(age * 5 + start * 9)), 35 - Math.round(age * 13) - lift, wide, wide, age < 0.5 ? '#ffffff' : white[2]);
    });
  }

  // She stamps, and a snail is on its way. It takes half a minute from one side to the other.
  drawPostmistress(lift) {
    const { picture, time } = this;
    const { gold, red, blue, plaster, green } = PALETTE;
    this.drawLamp(165, 57, lift);
    const isDown = time % 2.6 < 0.3;
    this.drawSmallPerson(151, 64 - lift, blue[2], 0, PALETTE.white[3]);
    picture.rect(153, (isDown ? 61 : 58) - lift, 1, 2, red[2]);
    const still = wantsLessMotion.matches;
    const x = still ? 160 : 157 + Math.floor((time * 0.4) % 13);
    if (x > 168) return;
    const y = 68 - lift;
    const reach = !still && Math.floor(time * 1.2) % 2 ? 1 : 0;
    picture.rect(x - 2, y - 4, 7 + reach, 5, OUTLINE);
    picture.rect(x - 1, y, 5 + reach, 1, green[4]);
    picture.rect(x + 3 + reach, y - 2, 1, 2, green[4]);
    picture.rect(x - 1, y - 3, 3, 3, red[3]);
    picture.rect(x, y - 2, 1, 1, plaster[4]);
    picture.rect(x + 3 + reach, y - 3, 1, 1, gold[4]);
  }

  drawEyes(name) {
    const eyes = { cellar: [112, 64], stable: [137, 34] }[name];
    if (!eyes || this.time % 5 > 3.4 || (this.time % 5 > 1.8 && this.time % 5 < 1.95)) return;
    [0, 4].forEach((left) => this.picture.rect(eyes[0] + left, eyes[1], 2, 1, PALETTE.gold[4]));
  }

  // A small light that is never quite still.
  drawLamp(x, y, lift) {
    const { picture, time } = this;
    const flicker = Math.floor(time * 7) % 5 === 0 ? 0 : 1;
    const top = y - lift;
    picture.rect(x - 2, top - 2, 6, 6, 'rgba(255, 224, 130, .22)');
    picture.rect(x - 1, top - 1 - flicker, 4, 5 + flicker, 'rgba(255, 224, 130, .3)');
    picture.rect(x, top - flicker, 2, 2 + flicker, PALETTE.gold[4]);
    picture.rect(x, top + 1, 2, 1, PALETTE.gold[2]);
  }

  // ---- what goes on in the rooms. "lift" is how high the things have just jumped.
  get lifeBehind() {
    return {
      stable: (lift) => this.drawCow(134, 33 - lift),
    };
  }

  get lifeIn() {
    const { picture, time } = this;
    return {
      hall: (lift) => {
        this.drawLamp(95, 28, lift);
        this.drawSmallKing(72, 38 - lift);
        this.drawQueue(lift);
      },
      trophies: (lift) => {
        this.drawLamp(50, 10, lift);
        const shine = Math.floor(time * 9) % 40;
        if (shine < 4) picture.rect(43 + shine, 14 - lift + (shine % 2), 1, 2, '#ffffff');
        if (shine > 14 && shine < 18) picture.rect(41 + shine, 14 - lift, 1, 2, '#ffffff');
      },
      garden: (lift) => this.drawGardener(lift),
      studio: (lift) => this.drawPainter(lift),
      music: (lift) => this.drawMusician(lift),
      stable: (lift) => {
        this.drawLamp(151, 26, lift);
        this.drawPig(149, 38 - lift);
        this.drawHen(165, 34 - lift);
      },
      cellar: (lift) => this.drawLamp(85, 58, lift),
      workshop: (lift) => this.drawInventor(lift),
      post: (lift) => this.drawPostmistress(lift),
    };
  }

  // He nods to everybody who gets a yes.
  drawSmallKing(x, y) {
    const nod = this.time % 4 > 2.6 && this.time % 4 < 2.9 ? 1 : 0;
    this.picture.stamp(this.king.body, x, y - 6);
    this.picture.stamp(this.king.head, x, y - 12 + nod);
  }

  // Every four seconds the first one goes home, and all the others take a step.
  drawQueue(lift) {
    const turn = Math.floor(this.time / 4);
    const share = smooth(shareOf(this.time % 4, 2.9, 0.9));
    const colors = [PALETTE.blue[3], PALETTE.green[3], PALETTE.purple[3], PALETTE.orange[3], PALETTE.white[3], PALETTE.red[3]];
    const hairs = [PALETTE.brown[2], PALETTE.gold[3], PALETTE.black[2], PALETTE.orange[2]];
    const step = share > 0 && share < 1 ? Math.floor(this.time * 7) % 2 : 0;
    const person = (index, x, y) => this.drawSmallPerson(Math.round(x), y - lift, colors[index % 6], step, hairs[index % 4]);
    for (let i = 4; i >= 1; i -= 1) {
      const x = 90 + i * 7 - share * 7;
      if (x < 117) person(turn + i, x, 42);
    }
    const leaving = 90 + share * 30;
    if (leaving < 117) person(turn, leaving, 43);
  }

  // Somebody with a red beret paints. On the easel is the picture that hangs in the throne room, if there is one.
  drawPainter(lift) {
    const { picture, time } = this;
    const { gold, red, blue, green, purple, wood } = PALETTE;
    const small = kingdom.part('studio')?.smallPicture;
    this.drawLamp(80, 7, lift);
    if (small) picture.stamp(small, 85, 8 - lift);
    else [[86, 9, red], [89, 11, blue], [91, 9, gold]].forEach(([x, y, ramp]) => picture.rect(x, y - lift, 2, 2, ramp[3]));
    const isDipping = time % 5 > 3.6;
    const stroke = Math.floor(time * 4) % 4;
    const y = 17 - lift;
    this.drawSmallPerson(98, y, PALETTE.white[3], 0, red[3]);
    picture.rect(97, y - 6, 4, 1, red[2]);
    const [tipX, tipY] = isDipping ? [103, y - 2] : [94 - (stroke % 2), y - 6 + [0, 1, 2, 1][stroke]];
    picture.line(isDipping ? 101 : 97, y - 3, tipX, tipY, wood[4]);
    picture.rect(tipX, tipY, 1, 1, [red, green, purple, blue][Math.floor(time / 5) % 4][3]);
  }

  // He plays, and the notes try to get out.
  drawMusician(lift) {
    const { picture, time } = this;
    const { gold, blue, orange } = PALETTE;
    this.drawLamp(140, 6, lift);
    const plucked = Math.floor(time * 5) % 5;
    if (plucked < 2) picture.rect(145 + plucked * 2, 8 - lift, 1, 5 - plucked * 2, blue[4]); // a string that sounds
    this.drawSmallPerson(140, 15 - lift, blue[3], 0, orange[2]);
    picture.rect(142 + (Math.floor(time * 5) % 2), 12 - lift, 1, 1, PALETTE.skin[3]); // his hand
    for (let i = 0; i < 2; i += 1) {
      const age = (time * 0.35 + i / 2) % 1;
      const x = 137 - Math.round(age * 6 + Math.sin(time * 3 + i * 2));
      const y = 11 - Math.round(age * 6) - lift;
      if (y < 6) continue;
      picture.rect(x, y, 2, 1, gold[4]);
      picture.rect(x + 1, y - 2, 1, 2, gold[4]);
    }
  }

  drawCow(x, y) {
    const { picture, time } = this;
    const { white, brown, rose, plaster } = PALETTE;
    const chew = Math.floor(time * 2.4) % 2;
    const down = Math.floor(time / 3) % 3 === 0 ? 1 : 0;
    const top = y + down;
    picture.rect(x - 1, top - 5, 11, 9, OUTLINE);
    picture.rect(x - 2, top - 6, 2, 3, plaster[4]); // horns
    picture.rect(x + 9, top - 6, 2, 3, plaster[4]);
    picture.rect(x, top - 4, 9, 5, white[4]);
    picture.rect(x + 5, top - 4, 4, 3, brown[1]);
    [x + 2, x + 6].forEach((left) => picture.rect(left, top - 2, 1, 1, OUTLINE));
    picture.rect(x + 1, top + 1, 7, 2 + chew, rose[3]);
    [x + 2, x + 6].forEach((left) => picture.rect(left, top + 1, 1, 1, rose[1]));
    if (Math.floor(time * 3) % 9 === 0) picture.rect(x - 3, top - 3, 2, 1, white[2]); // an ear
    picture.rect(x - 2, top - 3, 1, 1, white[2]);
  }

  drawPig(x, y) {
    const { picture, time } = this;
    const { rose } = PALETTE;
    const up = time % 6 > 4.4 ? Math.round(3 * arch(shareOf(time % 6, 4.4, 1.6))) : 0; // sometimes it looks over its door
    if (up === 0) return;
    picture.context.save();
    picture.context.beginPath();
    picture.context.rect(x - 2, y - 14, 12, 12);
    picture.context.clip();
    const top = y - up * 2 + 2;
    picture.rect(x - 1, top - 5, 9, 8, OUTLINE);
    picture.rect(x, top - 4, 7, 7, rose[3]);
    [x, x + 5].forEach((left) => picture.rect(left, top - 6, 2, 2, rose[2]));
    [x + 1, x + 5].forEach((left) => picture.rect(left, top - 2, 1, 1, OUTLINE));
    picture.rect(x + 2, top - 1, 3, 2, rose[4]);
    picture.context.restore();
  }

  drawHen(x, y) {
    const { picture, time } = this;
    const { white, red, gold } = PALETTE;
    const peck = time % 3 < 1.2 && Math.floor(time * 5) % 2 ? 1 : 0;
    picture.rect(x - 1, y - 5, 6, 5, OUTLINE);
    picture.rect(x - 3, y - 6 + peck, 3, 4, OUTLINE);
    picture.rect(x, y - 4, 4, 3, white[4]);
    picture.rect(x + 2, y - 3, 2, 1, white[2]);
    picture.rect(x - 2, y - 5 + peck, 2, 2, white[4]);
    picture.rect(x - 1, y - 6 + peck, 1, 1, red[3]);
    picture.rect(x - 3, y - 4 + peck, 1, 1, gold[2]);
  }

  // Somebody waters the bed, and a butterfly looks at the flowers.
  drawGardener(lift) {
    const { picture, time } = this;
    const { stone, blue, purple } = PALETTE;
    const isWatering = time % 5 < 2.6;
    const y = 44 - lift;
    this.drawSmallPerson(29, y, PALETTE.green[2], 0, PALETTE.gold[3]);
    picture.rect(25, y - 5 + (isWatering ? 0 : 1), 3, 2, stone[3]);
    picture.rect(24, y - 5 + (isWatering ? 1 : 0), 1, 1, stone[4]);
    if (isWatering) [0, 1, 2].forEach((i) => picture.rect(23 - (i % 2), y - 4 + ((Math.floor(time * 10) + i * 2) % 5), 1, 1, blue[4]));
    const x = Math.round(17 + 7 * Math.sin(time * 0.9) + 2 * Math.sin(time * 2.3));
    const high = Math.round(28 + 4 * Math.sin(time * 1.4 + 1));
    const isOpen = Math.floor(time * 8) % 2;
    picture.rect(x - 1 - isOpen, high - 1, 1 + isOpen, 2, purple[4]);
    picture.rect(x + 1, high - 1, 1 + isOpen, 2, purple[4]);
    picture.rect(x, high - 1, 1, 2, OUTLINE);
  }

  // Under the cellar somebody is at work: the pick goes up slowly and comes down fast.
  drawDigging() {
    const { picture, time } = this;
    const { stone, wood, dirt, blue, gold } = PALETTE;
    picture.stamp(this.tunnel);
    const beat = (time * 0.9) % 1;
    [[143, 74, 6], [140, 75, 9], [142, 76, 7], [144, 77, 5]].forEach(([left, top, wide]) => picture.rect(left, top, wide, 80 - top, 'rgba(255, 224, 130, .14)')); // what his lamp shows
    this.drawSmallPerson(140, 80, blue[3], 0, gold[3]);
    picture.rect(142, 75, 1, 1, gold[4]); // the lamp on his helmet
    const [handleX, handleY, headX, headY] = beat < 0.62 ? [142, 75, 140, 73] : [143, 77, 146, 77];
    picture.line(142, 77, handleX, handleY, wood[4]);
    picture.rect(headX, headY, beat < 0.62 ? 3 : 1, beat < 0.62 ? 1 : 3, stone[4]);
    if (beat < 0.66) return;
    const share = (beat - 0.66) / 0.34;
    [[-3, 5], [-5, 3], [-1, 6]].forEach(([far, high]) => picture.rect(148 + far * share, 77 - high * arch(share * 0.8) + 2 * share, 1, 1, dirt[4]));
  }
}

// ---- the neighbours: four small foreign castles around ours. Who lives there is told in life/neighbours.js.
const NEIGHBOURS_ON_MAP = {
  hills: { title: 'The Hills', spot: { x: 28, y: 33 }, about: 'Green hills, and a sheep on every one of them.' },
  snow: { title: 'The Snow', spot: { x: 90, y: 30 }, about: 'It is always winter there, and they like it.' },
  isle: { title: 'The Isle', spot: { x: 151, y: 48 }, about: 'Sun, sand and a castle that tastes of salt.' },
  marsh: { title: 'The Marsh', spot: { x: 42, y: 71 }, about: 'The mist is thick there. The frogs know the way.' },
};
const OUR_SPOT = { x: 101, y: 70 };
const NEIGHBOUR_ROADS = {
  hills: [[82, 62], [70, 42], [46, 36]],
  snow: [[112, 48], [122, 38], [108, 31]],
  isle: [[121, 66], [130, 66], [138, 54]],
  marsh: [[82, 69], [70, 75], [58, 70]],
};

function drawNeighbourLand(layer) {
  const { grass, blue, plaster, green } = PALETTE;
  const marsh = [mixColors(green[1], grass[1], 0.5), mixColors(green[2], grass[2], 0.35), mixColors(grass[2], green[3], 0.5)];
  for (let y = 0; y < MAP_SIZE.height; y += 1) {
    for (let x = 0; x < MAP_SIZE.width; x += 1) {
      const wave = 3 * Math.sin(x / 11) + 2 * Math.sin(y / 6 + x / 17);
      const hills = 0.55 + 0.28 * Math.sin(x / 17 + y / 9) + 0.2 * Math.sin(y / 6 - x / 23 + 2);
      const fromCoast = x - 124 - Math.round(4 * Math.sin(y / 11 + 1) + 2 * Math.sin(y / 4)) - Math.max(0, 14 - y) * 0.6;
      let color = toneAt([grass[2], grass[3]], hills, x, y, 0.5);
      if (y + wave > 52 && x + wave * 2 < 68) color = toneAt(marsh, hills, x, y, 0.7);
      const cold = 35 - Math.abs(x - 94) * 0.62 + wave - y;
      if (cold > 0) color = cold < 3 && ditherAt(x, y) > 0 ? grass[3] : toneAt(SNOW.slice(2), 0.55 + hills * 0.4, x, y, 0.6);
      if (fromCoast > -5) color = plaster[fromCoast > -2 ? 2 : 3];
      if (fromCoast >= 0) color = toneAt([blue[4], blue[3], blue[2]], Math.min(0.95, fromCoast / 60), x, y, 0.8);
      const island = ((x - 151) / 25) ** 2 + ((y - 47) / 11) ** 2 + 0.05 * Math.sin(x / 3);
      if (island < 1.24) color = blue[4];
      if (island < 1) color = plaster[island > 0.86 ? 2 : 3];
      if (island < 0.6) color = toneAt([grass[2], grass[3]], hills, x, y, 0.5);
      layer.dot(x, y, color);
    }
  }
  [[8, 74, 7], [58, 60, 6], [14, 57, 5], [62, 75, 5]].forEach(([x, y, wide]) => { // pools
    layer.rect(x - wide, y, wide * 2, 2, blue[2]);
    layer.rect(x - wide + 2, y - 1, wide * 2 - 5, 1, blue[3]);
    layer.rect(x - wide + 1, y + 2, wide * 2 - 3, 1, green[1]);
  });
}

const PALM_ROWS = ['..ll....ll...', '.llgg..lggg..', 'lgg.dglgd.gg.', 'g..lggggll.dd', '..lgdggdggl.d', '.lgd.dg..ddg.', '.gd...g....d.', '.d..........d'];

const NEIGHBOUR_DRAWINGS = {
  // green roofs on a round hill
  hills(part) {
    const { x, y } = PLOT;
    const { grass, stone, green, gold, wood } = PALETTE;
    for (let left = -22; left <= 22; left += 1) {
      const tall = Math.round(9 * Math.sqrt(1 - (left / 23) ** 2));
      part.rect(x + left, y - tall, 1, tall, grass[left < 4 ? 3 : 2]);
      part.rect(x + left, y - tall, 1, 1, grass[4]);
    }
    part.rect(x - 9, y - 16, 18, 9, stone[4]);
    part.rect(x + 5, y - 16, 4, 9, stone[3]);
    [-9, -4, 1, 6].forEach((left) => part.rect(x + left, y - 18, 3, 2, stone[4]));
    [[-13, 19, 7], [7, 21, 7]].forEach(([left, tall, wide]) => {
      part.shape([[x + left, y - tall], [x + left + wide, y - tall], [x + left + wide, y - 6], [x + left, y - 6]], stone, 0.14);
      part.shape([[x + left - 1, y - tall], [x + left + wide / 2, y - tall - 7], [x + left + wide + 1, y - tall]], green, 0.16);
      part.rect(x + left + 3, y - tall + 4, 2, 3, gold[4]);
    });
    part.rect(x - 2, y - 13, 5, 6, wood[1]);
  },

  // towers of ice
  snow(part) {
    const { x, y } = PLOT;
    const { blue, white, purple } = PALETTE;
    const ice = [blue[2], blue[3], blue[4], '#c9eef8', '#ffffff'];
    part.rect(x - 11, y - 12, 23, 12, ice[3]);
    part.rect(x + 6, y - 12, 6, 12, ice[2]);
    for (let left = -11; left < 11; left += 5) part.rect(x + left, y - 14, 3, 2, '#ffffff');
    [[-15, 17, 7], [-3, 20, 8], [9, 15, 7]].forEach(([left, tall, wide]) => {
      part.shape([[x + left, y - tall], [x + left + wide, y - tall], [x + left + wide, y], [x + left, y]], ice, 0.1);
      part.shape([[x + left - 1, y - tall], [x + left + wide / 2, y - tall - 7], [x + left + wide + 1, y - tall]], [blue[2], blue[3], blue[4], '#ffffff'], 0.12);
      part.rect(x + left + 3, y - tall + 4, 2, 3, purple[1]);
    });
    part.rect(x - 2, y - 7, 6, 7, blue[1]);
    part.rect(x - 1, y - 8, 4, 1, blue[1]);
    for (let left = -9; left < 12; left += 4) part.rect(x + left, y - 9, 1, 2 + (left & 1), '#ffffff'); // icicles
    part.rect(x - 17, y - 1, 35, 2, white[4]);
  },

  // golden domes between two palms
  isle(part) {
    const { x, y } = PLOT;
    const { plaster, gold, blue, wood, leaf, rose } = PALETTE;
    part.rect(x - 11, y - 11, 22, 11, plaster[4]);
    part.rect(x + 5, y - 11, 6, 11, plaster[3]);
    part.rect(x - 4, y - 18, 9, 8, plaster[4]);
    part.rect(x + 2, y - 18, 3, 8, plaster[3]);
    part.blob(x + 0.5, y - 19, 5.5, 5, gold, 0.06);
    part.rect(x, y - 27, 1, 3, gold[3]);
    [-9, 9].forEach((left) => { part.blob(x + left, y - 12, 3.6, 3.6, rose, 0.08); part.rect(x + left, y - 17, 1, 2, gold[3]); });
    part.rect(x - 2, y - 7, 5, 7, blue[2]);
    part.rect(x - 1, y - 8, 3, 1, blue[2]);
    [-8, 6].forEach((left) => part.rect(x + left, y - 7, 2, 3, blue[3]));
    [[-18, 15, 1], [17, 12, -1]].forEach(([left, tall, lean]) => {
      for (let i = 0; i < tall; i += 1) part.rect(x + left + Math.round((lean * i * i) / 60), y - i, 2, 1, wood[i % 3 ? 3 : 2]);
      const [top, middle] = [y - tall, x + left + lean * Math.round((tall * tall) / 60)];
      part.map(PALM_ROWS, { l: leaf[4], g: leaf[3], d: leaf[2] }, middle - 6, top - 3);
      part.rect(middle, top + 1, 2, 2, wood[1]); // coconuts
    });
  },

  // crooked, on stilts in the water
  marsh(part) {
    const { x, y } = PLOT;
    const { wood, purple, gold, green, stone } = PALETTE;
    const grey = mixRamp(stone, green[2], 0.3);
    [-12, -5, 3, 10].forEach((left) => part.rect(x + left, y - 7, 2, 8, wood[1]));
    part.rect(x - 15, y - 8, 30, 2, wood[2]);
    part.rect(x - 15, y - 8, 30, 1, wood[3]);
    part.rect(x - 11, y - 17, 21, 9, grey[4]);
    part.rect(x + 4, y - 17, 6, 9, grey[3]);
    part.shape([[x - 11, y - 22], [x - 4, y - 21], [x - 3, y - 14], [x - 10, y - 14]], grey, 0.12); // it leans to the left
    part.shape([[x - 13, y - 21], [x - 11, y - 30], [x - 3, y - 20]], purple, 0.1);
    part.shape([[x + 3, y - 16], [x + 12, y - 16], [x + 13, y - 20], [x + 5, y - 20]], grey, 0.1);
    part.shape([[x + 3, y - 19], [x + 11, y - 27], [x + 15, y - 19]], purple, 0.06);
    part.rect(x - 8, y - 19, 2, 3, gold[4]);
    part.rect(x + 8, y - 18, 2, 2, gold[4]);
    part.rect(x - 2, y - 15, 5, 7, wood[1]);
    [-21, -19, 18, 20].forEach((left, i) => { part.rect(x + left, y - 6 - (i % 2) * 3, 1, 7 + (i % 2) * 3, green[2]); part.rect(x + left, y - 8 - (i % 2) * 3, 1, 3, wood[2]); });
  },
};

const BOAT_ROWS = ['...m...', '.wwm...', 'wwwmww.', 'wrwmwww', 'wrwmwww', 'wwwmsss', '...m...', 'bbbbbbb', '.ddddd.'];
const SHEEP_ROWS = [['...wwww', 'kkwwwww', 'kkwwwss', '..sssss', '...k.k.'], ['...wwww', '..wwwww', 'kkwwwss', 'kksssss', '...k.k.']]; // looks, eats
const FROG_ROWS = [['.E..E.', '.GggG.', 'GggggG', 'dggggd'], ['.E..E.', '.GggG.', 'GggggG', '.d..d.']]; // sits, jumps

class NeighbourSide extends MapSide {
  constructor() {
    super();
    this.name = 'neighbours';
    this.land = new PixelLayer(MAP_SIZE.width, MAP_SIZE.height);
    drawNeighbourLand(this.land);
    tintLayer(this.land, TINT.view * 0.7);
    this.land.outlined((part) => {
      [[6, 21], [54, 20], [60, 34], [126, 50], [74, 50], [4, 47], [132, 75]].forEach(([x, y], i) => drawMapTree(part, x, y, 1 + (i % 2) * 0.5));
      [[67, 15], [63, 28], [118, 12], [114, 23]].forEach(([x, y]) => drawMapFir(part, x, y));
    });
    [[67, 15], [63, 28], [118, 12], [114, 23]].forEach(([x, y]) => [[0, -10], [-1, -8], [-1, -5]].forEach(([left, up], i) => this.land.rect(x + left, y + up, i + 1, 1, SNOW[4])));
    this.castles = Object.fromEntries(Object.entries(NEIGHBOUR_DRAWINGS).map(([name, draw]) => [name, drawPlot(draw)]));
    this.ours = drawPlot(MAP_BUILDINGS.hall);
    this.roads = Object.fromEntries(Object.entries(NEIGHBOUR_ROADS).map(([name, road]) => [name, roadPoints(road)]));
    this.mist = drawMist(MIST_PUFFS[0].puffs)[2];
    const { white, black, green } = PALETTE;
    const drawRows = (rows) => outlinedThing(rows[0].length + 2, rows.length + 2, (part) => part.map(rows, { w: white[4], s: white[2], k: black[1], g: green[3], G: green[4], d: green[2], E: OUTLINE }, 1, 1));
    this.boat = outlinedThing(9, 11, (part) => part.map(BOAT_ROWS, { w: white[4], s: white[2], r: PALETTE.red[3], m: PALETTE.wood[1], b: PALETTE.wood[3], d: PALETTE.wood[2] }, 1, 1));
    this.boatHome = mirrored(this.boat);
    this.sheep = SHEEP_ROWS.map(drawRows);
    this.frog = FROG_ROWS.map(drawRows);
  }

  draw() {
    const { picture, time } = this;
    picture.stamp(this.land);
    for (let i = 0; i < 16; i += 1) {
      const x = 134 + noiseAt(i, 1) * 44;
      const y = 2 + Math.floor(noiseAt(i, 2) * 74);
      if (((x - 151) / 27) ** 2 + ((y - 47) / 13) ** 2 < 1.1 || Math.floor(time * 1.2 + i * 0.7) % 5 > 2) continue;
      picture.rect(x + (Math.floor(time * 1.2 + i) % 3), y, 3, 1, i % 3 ? PALETTE.blue[4] : '#ffffff');
    }
    Object.values(this.roads).forEach((points) => points.forEach(({ x, y }, i) => { if (i % 4 < 2) picture.rect(x, y, 2, 1, PALETTE.plaster[1]); }));
    Object.keys(this.roads).forEach((name, i) => { if (name !== 'isle') this.drawWalker(this.roads[name], i + 4); });
    this.drawPostBoat();
    Object.entries(NEIGHBOURS_ON_MAP).forEach(([name, { spot }]) => picture.stamp(this.castles[name], spot.x - PLOT.x, spot.y - PLOT.y - this.liftOf(name)));
    picture.stamp(this.ours, OUR_SPOT.x - PLOT.x, OUR_SPOT.y - PLOT.y - this.liftOf('hall'));
    this.drawFlag(OUR_SPOT.x, OUR_SPOT.y - 30 - this.liftOf('hall'));
    this.drawTheirFlags();
    this.drawSheep();
    this.drawSnowflakes();
    this.drawFrogs();
  }

  drawTheirFlags() {
    const { green, blue, rose, purple, gold, white } = PALETTE;
    const flags = { hills: [10, -27, green[4], white[4]], snow: [1, -26, white[4], blue[2]], isle: [0, -27, rose[3], gold[3]], marsh: [-11, -29, purple[3], green[3]] };
    Object.entries(flags).forEach(([name, [left, up, ...colors]], i) => {
      const { x, y } = NEIGHBOURS_ON_MAP[name].spot;
      this.drawFlag(x + left, y + up - this.liftOf(name), colors, 5 + i * 0.7);
    });
  }

  // A boat with the letters for the isle.
  drawPostBoat() {
    const way = (this.time / 11) % 2;
    const x = 172 - 34 * smooth(Math.abs(1 - way));
    this.picture.stamp(way < 1 ? this.boat : this.boatHome, x - 1, 59 + (Math.floor(this.time * 1.4) % 2));
  }

  drawSheep() {
    [[4, 34, 0], [47, 31, 2], [53, 44, 4], [18, 48, 1]].forEach(([x, y, seed]) => {
      const eats = Math.floor(this.time * 0.6 + seed) % 3 === 0 ? 1 : 0;
      this.picture.stamp(this.sheep[eats], x, y - 7);
    });
  }

  drawSnowflakes() {
    for (let i = 0; i < 16; i += 1) {
      const y = (noiseAt(i, 2) * 36 + this.time * (3 + (i % 3))) % 36;
      const x = 66 + noiseAt(i, 1) * 54 + 2 * Math.sin(this.time * 0.8 + i);
      if (y < 32 - Math.abs(x - 94) * 0.6) this.picture.rect(x, y, 1, 1, '#ffffff');
    }
  }

  drawFrogs() {
    const { picture, time } = this;
    [[8, 73, 0], [66, 59, 1.7], [68, 74, 3]].forEach(([x, y, seed]) => {
      const up = 4 * arch(shareOf((time + seed) % 4.6, 0, 0.45));
      picture.stamp(this.frog[up > 0.5 ? 1 : 0], x - 4, y - 6 - up);
    });
    [[22, 60, 0], [66, 71, 2]].forEach(([x, y, seed]) => picture.stamp(this.mist, x - 22 + 3 * Math.sin(time * 0.4 + seed), y - 8));
  }
}
