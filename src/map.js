// The map of the kingdom: a small living landscape with the castle and the places around it. A place that no story has
// opened yet lies grey in the mist. When it opens, a road grows towards it, the mist parts and the house stands up.
const MAP_SIZE = { width: 148, height: 76 };
const MAP_SPOT = { width: 30, height: 29 }; // where a building can be tapped, see createSpot() in places.js
const MAP_DRAWINGS_PER_SECOND = 12; // everything on the map moves in whole squares
const PLOT = { width: 56, height: 44, x: 28, y: 40 }; // the paper for one building; (x, y) is the middle of its foot
const NEWS_TIMES = { start: 0.5, gap: 0.9, road: 0.45, mist: 0.5, hop: 0.34, hopHeight: 6 }; // seconds, squares
const MAP_ROADS = { // from, bend, to
  forest: [[54, 37], [46, 38], [36, 31]],
  harbour: [[84, 37], [96, 46], [112, 42]],
  kitchen: [[65, 40], [66, 63], [40, 65]],
  inn: [[72, 40], [70, 62], [94, 65]],
};
const MAP_SMOKE = { kitchen: [[9, -30]], inn: [[8, -28]] }; // chimneys, counted from the foot of the house
const SMOKE_PUFFS = [['w'], ['ww', 'wg'], ['.ww.', 'wwww', 'wwgg', '.gg.']];
const MIST_PUFFS = [
  { x: -9, y: -7, puffs: [[-9, 0, 7, 4], [-2, -3, 8, 6], [6, -1, 8, 5], [13, 1, 5, 3]] },
  { x: 9, y: -13, puffs: [[-10, 1, 6, 3], [-3, -2, 8, 5], [5, 0, 7, 4]] },
  { x: 3, y: -2, puffs: [[-13, 0, 6, 3], [-4, -1, 9, 4], [6, 0, 9, 3]] },
];

const coastAt = (y) => 112 + Math.round(3 * Math.sin(y / 8 + 0.6) + 2 * Math.sin(y / 3.4));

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
  [[3, 49, 17, 13, gold], [54, 69, 17, 7, leaf], [6, 67, 14, 9, leaf]].forEach(([x, y, fieldWidth, fieldHeight, ramp]) => {
    layer.rect(x, y, fieldWidth, fieldHeight, ramp[3]);
    for (let row = 1; row < fieldHeight; row += 3) layer.rect(x, y + row, fieldWidth, 1, ramp[2]);
    layer.rect(x, y + fieldHeight, fieldWidth, 1, grass[1]);
  });
  for (let i = 0; i < 34; i += 1) {
    const x = Math.floor(noiseAt(i, 1, 4) * 102);
    const y = Math.floor(noiseAt(i, 2, 4) * height);
    layer.rect(x, y, i % 3 ? 2 : 1, 1, i % 3 ? grass[4] : [red[4], '#ffffff', gold[4]][i % 9 / 3]);
  }
  for (let i = 0; i < 5; i += 1) layer.rect(3 + i * 4, 63, 1, 3, wood[2]); // a fence
  layer.rect(2, 64, 19, 1, wood[3]);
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
function roadPoints(name) {
  const [from, bend, to] = MAP_ROADS[name];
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

class KingdomMap {
  constructor() {
    this.picture = new PixelLayer(MAP_SIZE.width, MAP_SIZE.height);
    this.canvas = this.picture.canvas;
    this.land = new PixelLayer(MAP_SIZE.width, MAP_SIZE.height);
    drawLand(this.land);
    tintLayer(this.land, TINT.view * 0.7); // like the view from the windows
    this.land.outlined((part) => [[44, 14], [96, 12], [103, 20], [58, 57], [76, 74], [24, 56], [107, 74]].forEach(([x, y], i) => drawMapTree(part, x, y, 1 + (i % 2) * 0.5)));
    this.buildings = Object.fromEntries(Object.entries(MAP_BUILDINGS).map(([name, draw]) => [name, { open: drawPlot(draw), closed: drawPlot(draw, false) }]));
    this.mist = MIST_PUFFS.map(({ puffs }) => drawMist(puffs));
    this.roads = Object.fromEntries(Object.keys(MAP_ROADS).map((name) => [name, roadPoints(name)]));
    const ship = drawMapShip();
    this.shipDrawings = [ship, squeezed(ship, 0.4), mirrored(ship)];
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
  }

  draw() {
    const { picture } = this;
    picture.stamp(this.land);
    this.drawSea();
    Object.keys(MAP_ROADS).forEach((name) => this.drawRoad(name));
    ['trophies', 'hall', 'harbour', 'forest', 'kitchen', 'inn'].forEach((name) => this.drawPlace(name));
  }

  // Foam at the beach, glitter on the water, and a ship that passes far out.
  drawSea() {
    const { picture, time } = this;
    const swell = Math.floor(time * 1.6) % 4;
    for (let y = 0; y < MAP_SIZE.height; y += 1) picture.rect(coastAt(y) + [0, 1, 2, 1][swell] - 1, y, 2, 1, '#e6f6fa');
    for (let i = 0; i < 18; i += 1) {
      const x = 116 + noiseAt(i, 1) * 30;
      const y = 2 + Math.floor(noiseAt(i, 2) * 64);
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
    const x = 118 + Math.floor(Math.abs(1 - way) * 32);
    const drawing = Math.abs(1 - way) < 0.02 ? turning : [out, back][isBack ? 1 : 0];
    picture.stamp(drawing, x, 3 + (Math.floor(time * 1.5) % 2));
    picture.rect(isBack ? x + 18 + (Math.floor(time * 4) % 2) : x - 3 - (Math.floor(time * 4) % 2), 20, 5, 1, '#ffffff');
  }

  drawGulls() {
    [[122, 60, 0.21], [134, 64, 0.17]].forEach(([middleX, middleY, speed], i) => {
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
    const since = this.sinceOpen[name] ?? -Infinity;
    const built = Math.floor(shareOf(since, 0, NEWS_TIMES.road) * points.length);
    points.forEach(({ x, y }, i) => {
      if (i < built) this.picture.rect(x - 1, y, 3, 3, plaster[1]);
      else if (i % 5 === 0) this.picture.rect(x, y + (i % 2), 2, 1, plaster[1]);
    });
    points.slice(0, built).forEach(({ x, y }) => this.picture.rect(x - 1, y, 3, 2, plaster[2]));
    if (since > 3) this.drawWalker(name, points);
  }

  // Somebody is always on the way between the castle and an open place.
  drawWalker(name, points) {
    const { picture, time } = this;
    const seed = name.length;
    const way = (time * 0.1 + seed * 0.37) % 2;
    const { x, y } = points[Math.min(points.length - 1, Math.floor((way > 1 ? 2 - way : way) * points.length))];
    const step = Math.floor(time * 5) % 2;
    const color = [PALETTE.red, PALETTE.blue, PALETTE.purple][seed % 3][2];
    picture.rect(x - 1, y - 5, 4, 7, OUTLINE);
    picture.rect(x, y - 4, 2, 2, PALETTE.skin[3]);
    picture.rect(x, y - 2, 2, 2, color);
    picture.rect(x + step, y, 1, 1, PALETTE.brown[2]);
  }

  drawPlace(name) {
    const { x, y } = PLACES[name].spot;
    const since = this.sinceOpen[name] ?? -Infinity;
    const isOpen = since >= NEWS_TIMES.road;
    const corner = { x: x - PLOT.x, y: y - PLOT.y };
    const { open, closed } = this.buildings[name];
    let lift = 0;
    if (isOpen) lift = NEWS_TIMES.hopHeight * arch(shareOf(since, NEWS_TIMES.road, NEWS_TIMES.hop));
    if (isOpen) lift += 1.6 * arch(shareOf(since, NEWS_TIMES.road + NEWS_TIMES.hop, 0.2)); // it settles
    if (name === this.touched && isOpen) lift += 2.4 * arch(shareOf(this.touchTime, 0, 0.24));
    this.picture.stamp(isOpen ? open : closed, corner.x, corner.y - Math.round(lift));
    if (name === 'hall') this.drawFlag(x, y - 30 - Math.round(lift));
    if (isOpen) (MAP_SMOKE[name] || []).forEach(([left, up]) => this.drawSmoke(x + left, y + up));
    if (name !== 'hall') this.drawMistAround(x, y, since);
  }

  drawFlag(x, y) {
    const { gold, red } = PALETTE;
    const wave = [0, 1, 1, 0];
    this.picture.rect(x, y - 5, 1, 6, OUTLINE);
    for (let i = 0; i < 6; i += 1) {
      const down = wave[(Math.floor(this.time * 6) + 8 - i) % 4];
      this.picture.rect(x + 1 + i, y - 5 + down, 1, 4 - Math.floor(i / 2), i < 2 ? gold[3] : red[3]);
    }
  }

  drawSmoke(x, y) {
    for (let i = 0; i < 3; i += 1) {
      const age = (this.time * 0.3 + i / 3) % 1;
      const puff = SMOKE_PUFFS[Math.round(2 * arch(0.12 + age * 0.76))];
      this.picture.map(puff, { w: PALETTE.white[3], g: PALETTE.white[1] }, x + Math.round(age * 5), y - 2 - Math.round(age * 13));
    }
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
