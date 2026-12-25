// The ground of the town, its wall, and the picture that is put together from all of it. The town lies inside of a wall with
// eight corners, a moat runs around it, and the castle stands at its upper end.
const TOWN_PLACES = { // id -> the middle of the foot of a building. "more": the other houses of the same kind
  castle: { x: 160, y: 61 },
  windmill: { x: 100, y: 58 },
  bakery: { x: 124, y: 76 },
  stable: { x: 212, y: 62 },
  woodcutter: { x: 70, y: 80 },
  stonemason: { x: 243, y: 86 },
  chapel: { x: 216, y: 104 },
  tavern: { x: 98, y: 112 },
  market: { x: 160, y: 109 },
  smithy: { x: 64, y: 129 },
  barracks: { x: 247, y: 135 },
  houses: { x: 196, y: 146, more: [{ x: 220, y: 144 }, { x: 98, y: 144 }, { x: 123, y: 146 }, { x: 189, y: 81 }] },
};

{
  const { stone, wood, plaster, grass, leaf, red, blue, gold, brown } = PALETTE;
  const NIGHT = brown[0];
  const MIDDLE = { x: 160, y: 100 };
  const WALL = { left: 38, right: 282, top: 40, bottom: 162, cut: 23, high: 11 }; // the line of its foot, and how high it is
  const ROADS = [
    [[0, 94], [44, 94], [84, 92], [120, 84], [160, 82], [204, 84], [236, 92], [276, 94], [320, 94]],
    [[84, 92], [80, 112], [82, 134], [92, 150], [160, 152], [206, 152], [230, 148]],
    [[80, 116], [118, 120], [160, 126], [204, 120], [232, 112], [236, 92]],
    [[160, 60], [160, 84]],
    [[160, 122], [160, 180]],
    [[100, 58], [100, 88]],
    [[210, 68], [212, 86]],
    [[232, 112], [244, 124]],
  ];
  const YARD = { x: 247, y: 128, width: 25, height: 8 }; // the sand where the soldiers practise
  const CORNERS = { // the towers of the wall
    back: [[62, 41], [258, 41], [39, 61], [281, 61]],
    front: [[39, 139], [281, 139], [62, 162], [258, 162]],
  };
  const HOLES = [{ x: 96, half: 13 }, { x: 222, half: 15 }]; // in the front wall, while it is a ruin
  const GATE = { x: 160, half: 9 };

  const distanceToLine = (x, y, [x0, y0], [x1, y1]) => {
    const along = clamp(((x - x0) * (x1 - x0) + (y - y0) * (y1 - y0)) / ((x1 - x0) ** 2 + (y1 - y0) ** 2), 0, 1);
    return Math.hypot(x - x0 - along * (x1 - x0), y - y0 - along * (y1 - y0));
  };
  const distanceToRoad = (x, y) => Math.min(...ROADS.map((road) => Math.min(...road.slice(1).map((point, i) => distanceToLine(x, y, road[i], point)))));

  // How far outside of the wall a square is; inside it is negative.
  const distanceToWall = (x, y) => {
    const { left, right, top, bottom, cut } = WALL;
    const acrossX = Math.abs(x - (left + right) / 2) - (right - left) / 2;
    const acrossY = Math.abs(y - (top + bottom) / 2) - (bottom - top) / 2;
    return Math.max(acrossX, acrossY, (acrossX + acrossY + cut) * Math.SQRT1_2);
  };

  // 0 in the middle of the market place, 1 at its edge. It is a long square with round corners.
  const shareOfMarket = (x, y) => (Math.abs((x - MIDDLE.x) / 43) ** 4 + Math.abs((y - MIDDLE.y - 1) / 20) ** 4) ** 0.25;

  function drawGround(layer) {
    for (let y = 0; y < TOWN_SIZE.height; y += 1) {
      for (let x = 0; x < TOWN_SIZE.width; x += 1) {
        const outside = distanceToWall(x, y);
        const hills = 0.6 + 0.24 * Math.sin(x / 19 + y / 11) + 0.2 * Math.sin(y / 9 - x / 27 + 2) - (outside > 14 ? 0.12 : 0);
        let color = toneAt([grass[2], grass[3]], hills, x, y, 0.5);
        if (outside > 5 && outside < 17) color = grass[2];
        if (outside > 7 && outside < 16) color = PALETTE.dirt[3];
        if (outside > 8 && outside < 15) color = blue[outside < 10 ? 2 : 3];
        const road = distanceToRoad(x, y) + noiseAt(x >> 1, y >> 1) * 0.9;
        const isBridge = outside > 6 && outside < 17 && road < 7;
        if (road < 5.4 && !isBridge) color = plaster[1];
        if (road < 4.4 && !isBridge) color = plaster[2];
        if (((x - YARD.x) / YARD.width) ** 2 + ((y - YARD.y) / YARD.height) ** 2 < 1 - noiseAt(x >> 1, y >> 1) * 0.2) color = plaster[2];
        const market = shareOfMarket(x, y);
        if (market < 1.1) color = plaster[2];
        if (market < 1) {
          const row = Math.floor(y / 4);
          const isJoint = y % 4 === 0 || (x + (row % 2) * 3) % 7 === 0;
          color = stone[isJoint || market > 0.96 ? 2 : 3];
        }
        layer.dot(x, y, color);
      }
    }
    for (let i = 0; i < 90; i += 1) { // blades of grass and small flowers
      const x = Math.floor(noiseAt(i, 1, 4) * 318);
      const y = Math.floor(noiseAt(i, 2, 4) * 178);
      const outside = distanceToWall(x, y);
      if (distanceToRoad(x, y) < 8 || shareOfMarket(x, y) < 1.15 || (outside > 3 && outside < 19)) continue;
      layer.rect(x, y, i % 3 ? 2 : 1, 1, i % 3 ? grass[4] : [red[4], '#ffffff', gold[4]][(i / 3) % 3]);
    }
    for (let i = 0; i < 26; i += 1) { // stones on the roads
      const x = Math.floor(noiseAt(i, 5, 4) * 318);
      const y = Math.floor(noiseAt(i, 6, 4) * 178);
      if (distanceToRoad(x, y) < 3 && shareOfMarket(x, y) > 1.1) layer.rect(x, y, 2, 1, plaster[1]);
    }
  }

  function drawBridge(part, x, y, width, height) {
    part.rect(x, y, width, height, wood[3]);
    if (width > height) {
      for (let left = 2; left < width; left += 3) part.rect(x + left, y, 1, height, wood[2]);
      [y, y + height - 1].forEach((top) => part.rect(x, top, width, 1, wood[4]));
    } else {
      for (let down = 2; down < height; down += 3) part.rect(x, y + down, width, 1, wood[2]);
      [x, x + width - 1].forEach((left) => part.rect(left, y, 1, height, wood[4]));
    }
  }

  // Fields outside of the wall: weeds until the windmill turns.
  function drawFields(layer, mill) {
    [[2, 104, 22, 18, 0], [178, 2, 26, 12, 1], [208, 2, 18, 12, 2], [297, 104, 21, 16, 1], [297, 124, 21, 13, 2], [84, 174, 26, 6, 0], [114, 174, 24, 6, 1]].forEach(([x, y, width, height, kind]) => {
      if (mill === 0) {
        for (let i = 0; i < (width * height) / 14; i += 1) layer.rect(x + noiseAt(i, x, 3) * width, y + noiseAt(i, y, 5) * height, 1, 2, leaf[i % 3 ? 2 : 1]);
        return;
      }
      const isWheat = mill === 3 || kind === 0;
      const ramp = isWheat ? gold : kind === 1 ? leaf : PALETTE.dirt;
      layer.rect(x, y, width, height, ramp[3]);
      for (let row = 1; row < height; row += 3) layer.rect(x, y + row, width, 1, ramp[2]);
      if (isWheat) for (let row = 0; row < height; row += 3) for (let left = row % 2; left < width; left += 3) layer.rect(x + left, y + row, 1, 1, ramp[4]);
      layer.rect(x, y + height, width, 1, grass[1]);
    });
  }

  // ---- the wall. It is drawn column by column, because its corners are cut.
  function drawWallColumn(part, x, foot, high, isLight) {
    const top = foot - high;
    part.rect(x, top, 1, high, stone[2]);
    part.rect(x, top, 1, 3, stone[3]); // the walk behind the battlements
    if (x % 5 < 3) part.rect(x, top - 2, 1, 3, stone[4]);
    part.rect(x, top + 3, 1, 1, stone[1]);
    if (isLight) part.rect(x, top, 1, 1, stone[4]);
    if (noiseAt(x >> 2, foot >> 1, 8) > 0.72) part.rect(x, top + 5 + ((x >> 2) % 3) * 2, 1, 1, stone[1]);
    part.rect(x, foot - 1, 1, 1, stone[1]);
  }

  function drawTower(part, x, foot, level, isGate = false) {
    const half = isGate ? 6 : 5;
    const tall = (isGate ? 24 : 21) + (level === 3 ? 4 : 0);
    part.shape([[x - half, foot - tall], [x + half, foot - tall], [x + half, foot + 1], [x - half, foot + 1]], stone, 0.14);
    part.rect(x - half - 1, foot - tall, half * 2 + 2, 2, stone[4]);
    part.rect(x - 1, foot - tall + 6, 2, 4, NIGHT);
    if (level === 0) {
      part.rect(x - half + 1, foot - tall - 1, half * 2 - 2, 2, NIGHT);
      [-half - 1, half - 2].forEach((left, i) => part.rect(x + left, foot - tall - 3 + i, 3, 3, stone[4]));
      for (let i = 0; i < 12; i += 1) part.rect(x + half - 3 + Math.round(1.3 * Math.sin(i + x)), foot - 13 + i, 1 + (i % 2), 1, leaf[i % 3 ? 2 : 3]);
      return;
    }
    if (level === 1 || isGate) {
      for (let left = -half - 1; left <= half; left += 4) part.rect(x + left, foot - tall - 3, 3, 3, stone[4]);
      if (level < 3) return;
    }
    const ramp = isGate || level === 3 ? red : blue;
    const base = foot - tall - (isGate ? 3 : 0);
    part.shape([[x - half - 3, base + 1], [x, base - half * 2 - 1], [x + half + 3, base + 1]], ramp, 0.06);
    if (level === 3) {
      part.rect(x, base - half * 2 - 5, 1, 5, gold[3]);
      part.rect(x - 1, base - half * 2 - 3, 3, 1, gold[4]);
      part.rect(x - 2, foot - tall + 12, 4, 8, red[3]);
      part.rect(x - 1, foot - tall + 14, 2, 2, gold[3]);
    }
  }

  function drawPalisade(part, from, to, foot) {
    for (let x = from; x < to; x += 1) {
      const place = (x - from) % 4;
      const top = foot - 13 + [2, 0, 1, 3][place];
      part.rect(x, top, 1, foot - top, wood[[4, 3, 3, 1][place]]);
    }
    part.rect(from, foot - 9, to - from, 1, wood[1]);
    part.rect(from, foot - 4, to - from, 1, wood[1]);
  }

  // The back of the wall, and its two sides that are seen from above.
  function drawBackWall(part, level) {
    const { left, right, top, cut, high } = WALL;
    const tall = high + (level === 3 ? 2 : 0);
    for (let x = left; x <= right; x += 1) {
      const fromCorner = Math.min(x - left, right - x);
      const foot = top + Math.max(0, cut - fromCorner);
      drawWallColumn(part, x, foot, tall, false);
    }
    [left - 2, right - 3].forEach((side) => {
      for (let y = top + cut - 6; y < WALL.bottom - cut - 8; y += 1) {
        const isWay = y > 84 && y < 101;
        const isGone = level === 0 && (y < 108 && y > 78);
        if (isWay || isGone) continue;
        part.rect(side, y, 6, 1, stone[3]);
        part.rect(side, y, 1, 1, stone[y % 5 < 3 ? 4 : 2]);
        part.rect(side + 5, y, 1, 1, stone[y % 5 < 3 ? 4 : 2]);
        part.rect(side + 4, y, 1, 1, stone[2]);
      }
      if (level === 0) for (let i = 0; i < 7; i += 1) part.rect(side - 2 + noiseAt(i, side) * 9, 78 + noiseAt(i, side, 2) * 30, 3, 2, stone[3]);
      if (level > 0) [84, 100].forEach((y) => part.rect(side - 1, y - 4, 8, 5, stone[4])); // the posts of the small gates
    });
    CORNERS.back.forEach(([x, foot]) => drawTower(part, x, foot, level));
  }

  function drawFrontWall(part, level) {
    const { left, right, bottom, cut, high } = WALL;
    const tall = high + 2 + (level === 3 ? 2 : 0);
    for (let x = left; x <= right; x += 1) {
      if (Math.abs(x - GATE.x) < GATE.half + 5) continue;
      const foot = bottom - Math.max(0, cut - Math.min(x - left, right - x));
      const hole = HOLES.find(({ x: middle, half }) => Math.abs(x - middle) < half);
      const gone = hole && level < 2 ? Math.round((1 - Math.abs(x - hole.x) / hole.half) * tall * 1.7 + noiseAt(x >> 1, 3) * 3) : 0;
      if (gone < tall - 2) drawWallColumn(part, x, foot, tall, false);
      if (gone > 0) part.context.clearRect(x, foot - tall - 3, 1, Math.min(gone, tall) + 3);
      if (level === 0 && gone > 3 && x % 3 === 0) part.rect(x - 1, foot - 2 - noiseAt(x) * 3 + (gone > tall ? 2 : 0), 3, 2, stone[x % 2 ? 3 : 4]);
    }
    if (level === 1) HOLES.forEach(({ x, half }) => drawPalisade(part, x - half, x + half, bottom + 1));
    CORNERS.front.forEach(([x, foot]) => drawTower(part, x, foot, level));
    // the gate
    const { x, half } = GATE;
    part.rect(x - half - 2, bottom - 17, half * 2 + 4, 18, stone[3]);
    for (let left = -half; left < half; left += 5) part.rect(x + left, bottom - 20, 3, 3, stone[4]);
    part.rect(x - half - 2, bottom - 17, half * 2 + 4, 2, stone[4]);
    part.context.clearRect(x - 6, bottom - 10, 12, 12);
    part.context.clearRect(x - 4, bottom - 12, 8, 2);
    if (level > 0) { // the iron bars, pulled up
      for (let left = -5; left < 6; left += 3) part.rect(x + left, bottom - 12, 1, 5, stone[0]);
      part.rect(x - 5, bottom - 10, 11, 1, stone[0]);
    }
    [x - half - 6, x + half + 6].forEach((middle) => drawTower(part, middle, bottom, level, true));
  }

  const TREES = { // outside of the wall
    trees: [[6, 12], [18, 9], [30, 14], [10, 26], [24, 24], [6, 42], [18, 40], [8, 58], [44, 10], [60, 12], [26, 60], [92, 14], [302, 14], [314, 12], [290, 10], [310, 28], [298, 30], [316, 44], [304, 48], [266, 12], [314, 62], [242, 16], [8, 146], [20, 154], [8, 166], [22, 172], [36, 176], [6, 178], [52, 178], [300, 150], [312, 158], [300, 168], [314, 174], [286, 176], [270, 179], [16, 132], [240, 179]],
    firs: [[16, 20], [34, 26], [14, 52], [40, 18], [296, 20], [308, 38], [282, 18], [314, 54], [14, 160], [30, 166], [306, 162], [292, 172], [4, 34], [318, 24]],
    inside: [[84, 62], [50, 72], [50, 104], [116, 54], [236, 58], [76, 146], [272, 106], [142, 138], [178, 138], [135, 60], [271, 68], [84, 100]],
  };

  // ---- the picture. levels: id -> 0 to 3. Returns a layer with everything that does not move.
  const drawnBuilding = remembering((id, level, number) => {
    const layer = new PixelLayer(TOWN_PAPER.width, TOWN_PAPER.height);
    layer.outlined((part) => {
      part.context.translate(TOWN_PAPER.x, TOWN_PAPER.y);
      TOWN_DRAWINGS[id](part, level, number);
      part.context.setTransform(1, 0, 0, 1, 0, 0);
    });
    return layer;
  });
  const drawnGround = remembering((mill) => {
    const layer = new PixelLayer(TOWN_SIZE.width, TOWN_SIZE.height);
    drawGround(layer);
    drawFields(layer, mill);
    tintLayer(layer, TINT.view * 0.7); // like the land on the map
    layer.outlined((part) => {
      drawBridge(part, 21, 89, 13, 10);
      drawBridge(part, 286, 89, 13, 10);
      drawBridge(part, 154, 163, 12, 17);
    });
    return layer;
  });
  const drawnWall = remembering((level, isFront) => {
    const layer = new PixelLayer(TOWN_SIZE.width, TOWN_SIZE.height);
    layer.outlined((part) => (isFront ? drawFrontWall : drawBackWall)(part, level));
    return layer;
  });
  const drawnTrees = remembering((name) => {
    const layer = new PixelLayer(TOWN_SIZE.width, TOWN_SIZE.height);
    const all = name === 'inside' ? TREES.inside.map((spot) => [...spot, true]) : [...TREES.trees.map((spot) => [...spot, true]), ...TREES.firs.map((spot) => [...spot, false])];
    all.sort((one, other) => one[1] - other[1]).forEach(([x, y, isRound], i) => layer.outlined((part) => (isRound ? drawMapTree(part, x, y, 1 + (i % 2) * 0.5) : drawMapFir(part, x, y))));
    return layer;
  });

  // Everything behind the houses: the land, the moat, the back of the wall and the trees.
  const drawnBack = remembering((mill, wall) => {
    const layer = new PixelLayer(TOWN_SIZE.width, TOWN_SIZE.height);
    [drawnGround(mill), drawnTrees('outside'), drawnWall(wall, false), drawnTrees('inside')].forEach((part) => layer.stamp(part));
    return layer;
  });

  function remembering(draw) {
    const drawn = new Map();
    return (...key) => {
      const name = key.join();
      if (!drawn.has(name)) drawn.set(name, draw(...key));
      return drawn.get(name);
    };
  }

  const castleState = (levels) => {
    const sum = Object.values(levels).reduce((all, level) => all + level, 0);
    return sum >= 22 ? 2 : sum >= 7 ? 1 : 0;
  };

  // Everything that stands inside, from the back to the front: { id, number, x, y }.
  const standing = Object.entries(TOWN_PLACES).flatMap(([id, { x, y, more = [] }]) => [{ x, y }, ...more].map((spot, number) => ({ id, number, ...spot })))
    .sort((one, other) => one.y - other.y);

  Object.assign(TOWN_DRAWINGS, {
    picture(levels, { without = [] } = {}) {
      const layer = new PixelLayer(TOWN_SIZE.width, TOWN_SIZE.height);
      layer.stamp(drawnBack(levels.windmill ?? 0, levels.wall ?? 0));
      standing.filter(({ id }) => !without.includes(id)).forEach(({ id, number, x, y }) => {
        const level = id === 'castle' ? castleState(levels) : levels[id] ?? 0;
        layer.stamp(drawnBuilding(id, level, number), x - TOWN_PAPER.x, y - TOWN_PAPER.y);
      });
      layer.stamp(drawnWall(levels.wall ?? 0, true));
      return layer;
    },
    back: drawnBack, // (level of the windmill, level of the wall): everything behind the houses
    front: (wall) => drawnWall(wall, true),
    building: drawnBuilding,
    castleState,
    standing,
    roads: ROADS,
    isWater: (x, y) => distanceToWall(x, y) > 9 && distanceToWall(x, y) < 14 && distanceToRoad(x, y) > 9,
  });
}
