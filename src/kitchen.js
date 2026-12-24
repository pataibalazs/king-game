// The castle kitchen: rolls jump out of the oven, and the cook runs with a basket to catch them.
const OVEN = { x: 86, y: 58, half: 17, top: 36, base: 71 }; // its mouth
const KITCHEN_FLOOR = 100;
const BASKET = { y: 86, rim: 90, reach: 13 }; // the row where a roll falls in, the row of the rim, and how wide it is
const COOK = { from: 30, to: 143, speed: 185, push: 1600 }; // his part of the floor, squares per second, and how fast he gets going
const KITCHEN_ROUND = 30; // seconds
const KITCHEN_SHARE = 1 / 5; // of the rolls; a good round is worth about as much as one ordinary answer in the hall
const ROLL_GAPS = [0.98, 0.43]; // seconds between two rolls, at the start and at the end
const ROLL_REACH = [34, 62]; // how far one roll lands from the one before
const ROLL_GRAVITY = 95; // squares per second, per second
const ROLL_START = 62; // speed upwards
const ROLL_TURNS = 8; // drawings of a turning roll
const ROLL_SIZES = [0.6, 0.8, 1]; // they come out of the depth of the oven
const ROLL_LIES = 2.2; // seconds on the floor
const ROLL_KINDS = {
  roll: { ramp: 'orange', points: 1, bias: 0.08, cut: PALETTE.orange[1] },
  golden: { ramp: 'gold', points: 3, bias: 0.16, cut: PALETTE.gold[1] },
  burnt: { ramp: 'black', points: -2, bias: -0.08, cut: PALETTE.red[3] }, // still glowing
};
const GOLDEN_EVERY = [6, 10]; // rolls from one golden one to the next
const MOST_BURNT = 0.5; // of the rolls, however hot the oven is
const BUTTER = { grip: 0.36, spots: [[36, 99, 9], [55, 104, 13], [74, 101, 7], [97, 104, 11], [118, 100, 8], [134, 103, 12]] }; // how well he can push himself off, and where it shines
const STREAK = 10; // so many rolls without a miss call one more
const PIE = { x: 165, y: 41 };
const CAT = { x: 129, y: 82 };
const FIRE_FRAMES = 12;

// ---- still things. The wall is as pale as the hall's, the furniture is stronger, what stands in front has its full colours.
function drawKitchenWall(layer) {
  const { wood, warm, plaster } = PALETTE;
  drawPlaster(layer, 0, -CEILING_HEIGHT, VIEW.width, FLOOR_Y + CEILING_HEIGHT);
  drawBricks(layer, 0, 54, VIEW.width, FLOOR_Y - 54, warm);
  layer.rect(0, 52, VIEW.width, 2, plaster[4]);
  layer.rect(0, 54, VIEW.width, 1, warm[1]);
  drawParquetFloor(layer, false);
  drawPlanks(layer, 0, -CEILING_HEIGHT, VIEW.width, 8, 8);
  [26, 126, 180].forEach((x) => { // the ends of the beams
    layer.rect(x, -CEILING_HEIGHT, 8, 11, wood[2]);
    layer.rect(x, -CEILING_HEIGHT, 2, 11, wood[3]);
    layer.rect(x, 5, 8, 1, wood[0]);
  });
}

const SHELF_THINGS = {
  jar(part, x, y, ramp) {
    part.rect(x, y - 8, 7, 8, ramp[2]);
    part.rect(x + 1, y - 8, 2, 8, ramp[4]);
    part.rect(x + 6, y - 8, 1, 8, ramp[1]);
    part.rect(x - 1, y - 10, 9, 3, PALETTE.red[3]);
    part.rect(x - 1, y - 8, 9, 1, PALETTE.red[1]);
    part.rect(x + 2, y - 5, 4, 3, PALETTE.plaster[4]);
  },
  jug(part, x, y, ramp) {
    part.blob(x + 4, y - 4, 4.5, 4.5, ramp, 0.05);
    part.rect(x + 2, y - 11, 4, 4, ramp[3]);
    part.rect(x + 1, y - 11, 6, 1, ramp[4]);
    part.rect(x + 7, y - 9, 2, 1, ramp[2]);
    part.rect(x + 9, y - 8, 1, 4, ramp[2]);
  },
  loaf(part, x, y) {
    part.blob(x + 6, y - 3, 6.5, 4, PALETTE.orange, 0.06);
    [3, 6, 9].forEach((left) => part.rect(x + left, y - 6, 1, 2, PALETTE.gold[4]));
  },
  plates(part, x, y) {
    [0, 1, 2, 3].forEach((row) => part.rect(x + (row === 3 ? 2 : 0), y - 1 - row * 2, row === 3 ? 7 : 11, 1, PALETTE.white[row % 2 ? 2 : 3]));
    [0, 1, 2].forEach((row) => part.rect(x + 1, y - 2 - row * 2, 9, 1, PALETTE.blue[row === 1 ? 3 : 2]));
  },
  cheese(part, x, y) {
    for (let row = 0; row < 7; row += 1) part.rect(x + 7 - Math.round(row * 1.1), y - 7 + row, 5 + Math.round(row * 1.1), 1, PALETTE.gold[row < 1 ? 4 : 3]);
    part.rect(x + 1, y - 1, 11, 1, PALETTE.gold[2]);
    [[6, 4], [9, 5], [9, 2]].forEach(([left, up]) => part.rect(x + left, y - up, 2, 1, PALETTE.gold[1]));
  },
};

function drawShelf(layer, x, y, width, things) {
  const { wood } = PALETTE;
  layer.outlined((part) => {
    things.forEach(([kind, left, ramp]) => SHELF_THINGS[kind](part, x + left, y, PALETTE[ramp]));
    part.rect(x, y, width, 3, wood[3]);
    part.rect(x, y, width, 1, wood[4]);
    [x + 3, x + width - 5].forEach((left) => part.rect(left, y + 3, 2, 3, wood[2]));
  });
}

function drawOven(layer) {
  const { stone, wood, brown, gold, red, plaster } = PALETTE;
  layer.outlined((part) => {
    part.shape([[70, -CEILING_HEIGHT], [102, -CEILING_HEIGHT], [115, 25], [57, 25]], stone, 0.04);
    part.map(['g...g...g', 'gg.ggg.gg', 'ggggggggg', 'gggrrrggg', 'ggggggggg'], { g: gold[3], r: red[3] }, 81, 13);
    drawBricks(part, 54, 30, 64, 44, stone);
    part.rect(50, 25, 72, 5, wood[3]);
    part.rect(50, 25, 72, 1, wood[4]);
    part.rect(50, 29, 72, 1, wood[1]);
    part.rect(50, 72, 72, 6, stone[3]);
    part.rect(50, 72, 72, 1, stone[4]);
    part.rect(50, 77, 72, 1, stone[1]);
    [57, 113].forEach((x) => part.rect(x, 30, 3, 4, wood[2]));
  });
  // cut stones around the mouth, and the dark inside, which gets warmer towards the fire
  const { x: middle, half, top, base } = OVEN;
  const centerY = top + half;
  for (let y = top - 5; y < base + 1; y += 1) {
    for (let x = middle - half - 5; x < middle + half + 5; x += 1) {
      const across = x + 0.5 - middle;
      const up = Math.min(0, y + 0.5 - centerY);
      const distance = Math.hypot(across, up);
      if (distance > half + 5) continue;
      if (distance <= half) {
        layer.dot(x, y, toneAt([brown[0], brown[0], brown[1], red[1], brown[2]], ((y - top) / (base - top)) * 0.95 - Math.abs(across) * 0.012, x, y, 1));
        continue;
      }
      const stoneNumber = up < 0 ? Math.floor((Math.atan2(up, across) / Math.PI) * 11 + 20) : Math.floor(y / 7);
      const isSeam = up < 0 ? Math.floor((Math.atan2(up, across) / Math.PI) * 11 + 20.12) !== stoneNumber : y % 7 === 0;
      let color = distance > half + 4 ? stone[1] : stone[stoneNumber % 2 ? 4 : 3];
      if (isSeam || distance < half + 1) color = stone[1];
      layer.dot(x, y, color);
    }
  }
  // on the mantel
  layer.outlined((part) => {
    SHELF_THINGS.jug(part, 54, 25, PALETTE.blue);
    SHELF_THINGS.plates(part, 67, 25);
    [[110, 5], [115, 7]].forEach(([x, height]) => {
      part.rect(x, 25 - height, 2, height, plaster[4]);
      part.rect(x, 23 - height, 1, 2, gold[4]);
    });
  });
}

function drawPans(layer) {
  const { stone, wood, orange, gold } = PALETTE;
  layer.rect(124, 13, 27, 2, wood[1]);
  layer.outlined((part) => {
    // a copper pan and an iron one, seen from below, and a ladle
    part.rect(129, 14, 2, 8, wood[2]);
    part.blob(130, 27, 6, 6, orange, 0.08);
    part.blob(130, 27, 3.6, 3.6, gold, -0.1);
    part.rect(143, 14, 2, 6, wood[2]);
    part.blob(144, 24, 4.6, 4.6, stone, 0.05);
    part.blob(144, 24, 2.4, 2.4, stone, -0.25);
  });
  layer.outlined((part) => {
    part.rect(137, 14, 1, 11, stone[4]);
    part.blob(137, 26, 2.4, 2, stone, 0.15);
  });
}

function drawKitchenWindow(layer) {
  const { wood, blue, grass, white, plaster } = PALETTE;
  layer.outlined((part) => {
    part.rect(152, 13, 26, 31, wood[2]);
    part.rect(152, 13, 26, 1, wood[4]);
    for (let y = 15; y < 41; y += 1) for (let x = 154; x < 176; x += 1) part.dot(x, y, toneAt([blue[3], blue[4], '#c9eef8', '#f4f6d8'], (y - 13) / 30, x, y, 1));
    for (let x = 154; x < 176; x += 1) {
      const hill = Math.round(35 + 2.5 * Math.sin(x / 5));
      part.rect(x, hill, 1, 41 - hill, grass[3]);
      part.rect(x, hill + 3, 1, 38 - hill, grass[2]);
    }
    part.rect(154, 41, 22, 3, wood[2]);
    part.rect(164, 15, 2, 26, wood[3]);
    part.rect(154, 25, 22, 1, wood[3]);
    part.rect(149, 42, 32, 3, plaster[4]);
    part.rect(149, 44, 32, 1, plaster[1]);
  });
  // checked curtains
  [[151, 1], [172, -1]].forEach(([left, side]) => layer.outlined((part) => {
    for (let y = 12; y < 30; y += 1) {
      const width = y < 20 ? 7 : 5;
      for (let i = 0; i < width; i += 1) part.dot(side > 0 ? left + i : left + 6 - i, y, (Math.floor(i / 2) + Math.floor(y / 2)) % 2 ? PALETTE.red[3] : white[3]);
    }
  }));
  layer.outlined((part) => {
    // a pie gets cool
    part.blob(PIE.x, PIE.y - 1, 7, 4, PALETTE.orange, 0.12);
    part.rect(PIE.x - 7, PIE.y - 1, 14, 2, PALETTE.orange[2]);
    part.rect(PIE.x - 6, PIE.y + 1, 12, 2, PALETTE.stone[3]);
    [-3, 0, 3].forEach((x) => part.rect(PIE.x + x, PIE.y - 4, 1, 2, PALETTE.brown[2]));
  });
}

function drawKitchenThings(layer) {
  const { wood, leaf, roof } = PALETTE;
  drawShelf(layer, 24, 24, 26, [['jar', 2, 'plaster'], ['loaf', 12]]);
  drawShelf(layer, 24, 44, 26, [['plates', 1], ['jug', 14, 'green']]);
  drawShelf(layer, 184, 28, 30, [['loaf', 2], ['jar', 17, 'gold']]);
  drawShelf(layer, 184, 47, 30, [['cheese', 1], ['jug', 14, 'blue']]);
  drawPans(layer);
  drawKitchenWindow(layer);
  drawOven(layer);
  // herbs and onions from the ceiling
  [[39, 'herb'], [47, 'onions'], [121, 'herb'], [184, 'onions']].forEach(([x, kind]) => layer.outlined((part) => {
    part.rect(x, 3, 1, 4, wood[1]);
    if (kind === 'herb') part.shape([[x - 1, 6], [x + 2, 6], [x + 4, 14], [x - 3, 14]], leaf, 0.1);
    else [[-1, 8], [2, 10], [-1, 13], [1, 16]].forEach(([left, y]) => part.blob(x + left, y, 2.4, 2.2, roof, 0.1));
  }));
  // firewood next to the oven
  const log = drawLogEnd();
  [[123, 74], [131, 74], [139, 74], [127, 67], [135, 67], [131, 60]].forEach(([x, y]) => layer.stamp(log, x, y));
}

// In front: flour, apples and a table where the next rolls are made.
function drawKitchenFront(layer) {
  const { wood, plaster, red, white, stone, leaf, orange, brown } = PALETTE;
  const flour = mixRamp(plaster, white[3], 0.3);
  layer.outlined((part) => {
    part.shape([[33, 64], [43, 64], [48, 84], [28, 84]], flour, 0.02);
    part.rect(35, 60, 7, 4, flour[3]);
    part.rect(34, 59, 3, 2, flour[4]);
    part.rect(40, 59, 3, 2, flour[2]);
    part.rect(34, 64, 9, 1, wood[3]);
    part.rect(38, 68, 1, 14, wood[3]); // an ear of wheat
    [70, 73, 76].forEach((y) => { part.rect(36, y, 2, 2, wood[4]); part.rect(39, y, 2, 2, wood[4]); });
  });
  layer.outlined((part) => {
    // a barrel with apples
    [[3, 60], [9, 58], [15, 60], [6, 56], [12, 56]].forEach(([x, y]) => part.blob(x, y, 3.4, 3.4, red, 0.1));
    part.rect(9, 52, 1, 2, wood[1]);
    part.rect(10, 52, 2, 1, leaf[3]);
    part.shape([[-2, 62], [20, 62], [23, 74], [20, 88], [-2, 88]], wood, 0.02);
    [3, 9, 15].forEach((x) => part.rect(x, 62, 1, 26, wood[1]));
    [66, 82].forEach((y) => { part.rect(0, y, 22, 2, stone[2]); part.rect(0, y, 22, 1, stone[3]); });
  });
  layer.outlined((part) => {
    // rolls that are not baked yet, a rolling pin, eggs in a bowl
    [164, 173].forEach((x) => {
      part.blob(x, 68, 4.4, 3.4, flour, 0.08);
      part.line(x - 2, 67, x, 65, flour[1]);
    });
    part.rect(182, 68, 12, 3, wood[4]);
    part.rect(182, 70, 12, 1, wood[2]);
    [179, 194].forEach((x) => part.rect(x, 69, 3, 1, brown[3]));
    [[200, 64], [204, 63]].forEach(([x, y]) => part.blob(x, y, 2.2, 2.8, white, 0.1));
    part.rect(197, 66, 12, 5, PALETTE.blue[3]);
    part.rect(197, 66, 12, 1, PALETTE.blue[4]);
    part.rect(198, 70, 11, 1, PALETTE.blue[1]);
    part.rect(158, 71, 52, 4, wood[3]);
    part.rect(158, 71, 52, 1, wood[4]);
    part.rect(158, 74, 52, 1, wood[1]);
    [161, 202].forEach((x) => { part.rect(x, 75, 5, 19, wood[2]); part.rect(x, 75, 1, 19, wood[3]); });
    part.rect(166, 84, 36, 3, wood[2]);
    part.rect(176, 78, 14, 6, orange[2]);
    part.rect(176, 78, 14, 1, orange[4]);
    for (let x = 177; x < 190; x += 3) part.rect(x, 80, 1, 3, orange[1]);
  });
  for (let i = 0; i < 26; i += 1) layer.rect(161 + noiseAt(i, 3) * 22, 71 + noiseAt(i, 4) * 2, 1 + (i % 2), 1, white[4]); // spilled flour
}

// It is a bit dark in the corners, and warm around the oven.
function drawKitchenShade(layer) {
  const colors = ['rgba(255, 196, 110, 0.12)', null, `rgba(${SHADE_COLOR}, 0.1)`, `rgba(${SHADE_COLOR}, 0.2)`];
  for (let y = 0; y < PLACE_HEIGHT; y += 1) {
    for (let x = 0; x < VIEW.width; x += 1) {
      const distance = Math.hypot((x - OVEN.x) / 118, (y - OVEN.y) / 78);
      const color = toneAt(colors, distance * 0.95, x, y, 0.16);
      if (color) layer.dot(x, y, color);
    }
  }
}

function buildKitchen() {
  const scene = buildScene(drawKitchenWall);
  scene.stamp(buildScene(drawKitchenThings, true, 0.5));
  drawKitchenShade(scene);
  scene.stamp(buildScene(drawKitchenFront, true, 0.2));
  return scene;
}

// ---- the fire and its light
// Soft noise that comes back after "period" rows, so the flames can go on for ever.
function flameNoise(x, y, period) {
  const [left, top] = [Math.floor(x), Math.floor(y)];
  const [shareX, shareY] = [smooth(x - left), smooth(y - top)];
  const at = (column, row) => noiseAt(column, ((row % period) + period) % period, 4);
  const between = (row) => at(left, row) * (1 - shareX) + at(left + 1, row) * shareX;
  return between(top) * (1 - shareY) + between(top + 1) * shareY;
}

function drawFlames(frame) {
  const width = OVEN.half * 2 - 4;
  const height = 27;
  const layer = new PixelLayer(width, height);
  const { gold, orange, red } = PALETTE;
  const colors = [red[2], red[3], orange[3], gold[3], gold[4]];
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const up = 1 - y / height;
      const aside = Math.abs((x + 0.5) / width - 0.5) * 2;
      const heat = 1.25 - up * 1.35 - aside ** 3 * 0.8 + (flameNoise(x / 4.2, y / 5 + (frame / FIRE_FRAMES) * 5, 5) - 0.5) * 1.5 * (0.35 + up);
      if (heat > 0.24) layer.dot(x, y, colors[clamp(Math.floor((heat - 0.24) * 5.4), 0, 4)]);
    }
  }
  return layer;
}

// The light of the fire on the floor: two steps with broken edges.
function drawFireLight(reach) {
  const layer = new PixelLayer(VIEW.width, VIEW.height);
  for (let y = 78; y < VIEW.height; y += 1) {
    for (let x = 0; x < VIEW.width; x += 1) {
      const distance = Math.hypot((x - OVEN.x) / 62, (y - 74) / 26) / reach + ditherAt(x, y) * 0.22;
      if (distance < 1) layer.dot(x, y, `rgba(255, 178, 74, ${distance < 0.6 ? 0.34 : 0.17})`);
    }
  }
  return layer;
}

// ---- things that move
function drawRoll(kind, turn, size) {
  return outlinedThing(15, 15, (part) => {
    const { ramp: name, bias, cut } = ROLL_KINDS[kind];
    const ramp = PALETTE[name];
    const angle = (turn / ROLL_TURNS) * Math.PI * 2;
    const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
    for (let y = 0; y < 15; y += 1) {
      for (let x = 0; x < 15; x += 1) {
        const [dx, dy] = [(x - 7) / size, (y - 7) / size];
        const along = dx * cos + dy * sin;
        const across = dy * cos - dx * sin;
        const distance = (along / 5.6) ** 2 + (across / 4.1) ** 2;
        if (distance > 1) continue;
        const isCut = across < 0.4 && across > -2.9 && [-2.9, 0, 2.9].some((place) => Math.abs(along + across * 0.4 - place) < 0.55 / size);
        const light = 0.42 - dx * 0.065 - dy * 0.095 + Math.sqrt(1 - distance) * 0.3 + bias;
        part.dot(x, y, isCut ? cut : toneAt(ramp, light, x, y));
      }
    }
  });
}

// "fill" is the number of rolls that can be seen. The flat one is for the moment when a roll falls in.
const HEAP = [[8, 9], [20, 9], [14, 9], [11, 7], [17, 7], [5, 10], [23, 10]]; // he can still look over it
function drawBasket(fill, isFlat) {
  return outlinedThing(30, 21, (part) => {
    const { wood, orange, skin } = PALETTE;
    const wide = isFlat ? 1 : 0;
    HEAP.slice(0, fill).reverse().forEach(([x, y], i) => {
      part.blob(x + 1, y + wide + 1, 3.8, 3, orange, i % 2 ? 0.12 : 0);
      part.rect(x, y + wide - 1, 1, 1, PALETTE.gold[4]);
    });
    part.rect(3 - wide, 11 + wide, 24 + wide * 2, 2, wood[4]);
    part.rect(4 - wide, 13 + wide, 22 + wide * 2, 6 - wide, wood[3]);
    for (let y = 13 + wide; y < 19; y += 2) for (let x = 4 - wide + (y % 4 ? 0 : 2); x < 26; x += 4) part.rect(x, y, 2, 1, wood[2]);
    part.rect(5 - wide, 18, 20 + wide * 2, 1, wood[1]);
    [2 - wide, 26 + wide].forEach((x) => part.rect(x, 13 + wide, 2, 3, skin[3]));
  });
}

const CAT_ROWS = [
  ['..k...k............', '..gk.gk....ggggg...', '..ggggg..ggggggggg.', '.ggggggggggdgdgdggg', '.gkkgkkggggdgdgdggg', '.gggpggggggggggggggd', '..wwwwgggggggggggdd', '...wwwwddddddddddd.'],
  ['...................', '..k...k....ggggg...', '..gk.gk..ggggggggg.', '..gggggggggdgdgdggg', '.gkkgkkggggdgdgdggg', '.gggpggggggggggggggd', '..wwwwgggggggggggdd', '...wwwwddddddddddd.'],
];
const MOUSE_ROWS = ['..pp......', '.gppg.....', 'kggggggg..', '.wggggggg.', '..k...k.tt'];

function drawAnimal(rows, colors) {
  return outlinedThing(rows[0].length + 3, rows.length + 2, (part) => part.map(rows, colors, 1, 1));
}

class KitchenPlace extends GamePlace {
  constructor(tools) {
    super('kitchen', tools, {
      rules: 'Rolls jump out of the oven: run and catch them! A golden one counts three times. Let the burnt ones fall.',
      startLabel: 'Open the oven', key: 'bread', spot: { x: OVEN.x, y: BASKET.y }, share: KITCHEN_SHARE,
    });
    this.scene = buildKitchen();
    this.flames = Array.from({ length: FIRE_FRAMES }, (_, frame) => drawFlames(frame));
    this.fireLights = [0.86, 0.95, 1.04].map(drawFireLight);
    this.rollPictures = Object.fromEntries(Object.keys(ROLL_KINDS).map((kind) => [
      kind, ROLL_SIZES.map((size) => Array.from({ length: ROLL_TURNS }, (_, turn) => drawRoll(kind, turn, size))),
    ]));
    this.baskets = Array.from({ length: HEAP.length + 1 }, (_, fill) => [drawBasket(fill, false), drawBasket(fill, true)]);
    const { stone, white, rose } = PALETTE;
    this.catPictures = CAT_ROWS.map((rows) => drawAnimal(rows, { k: OUTLINE, g: stone[3], d: stone[2], w: white[3], p: PALETTE.red[4] }));
    const mouse = drawAnimal(MOUSE_ROWS, { k: OUTLINE, g: PALETTE.brown[3], w: PALETTE.brown[4], p: rose[4], t: PALETTE.brown[2] });
    this.twinkle = drawSparkFrame(SPARK_FRAMES[0]);
    this.mousePictures = { left: mouse, right: mirrored(mouse) };
    this.cook = new Walker({ ...NEW_PEOPLE.basil.look, item: null }, OVEN.x, KITCHEN_FLOOR);
    this.host = this.cook;
    this.reset();
  }

  reset() {
    this.points = 0;
    this.streak = 0;
    this.left = this.seconds;
    this.rolls = [];
    this.keys = { left: false, right: false };
    this.goal = this.cook.x;
    this.speed = 0;
    this.run = 0;
    this.basket = { x: this.cook.x, speedX: 0, dip: 0, speedY: 0 };
    this.mouse = { roll: null, x: 0 };
    this.dizzy = 0; // seconds after a burnt roll
    this.outro = null; // seconds until the note comes
    this.untilRoll = 0.5;
    this.untilPuff = 0;
    this.lastTarget = OVEN.x;
    this.untilGolden = Math.ceil(4 / this.ruled('golden', 1)); // rolls
  }

  get seconds() {
    return this.ruled('seconds', KITCHEN_ROUND);
  }

  // What a roll counts. On some evenings somebody wants the burnt ones.
  worthOf(kind) {
    return kind === 'burnt' ? this.ruled('black', ROLL_KINDS.burnt.points) : ROLL_KINDS[kind].points;
  }

  enter() {
    super.enter();
    this.cook.x = OVEN.x;
    this.reset();
  }

  begin() {
    this.reset();
    this.showTally();
  }

  showTally(change = 0) {
    const isNew = this.points === 0 && this.left > this.seconds - 2;
    this.setTally(isNew ? 'Run left and right!' : `${countOf(this.points, 'roll')}, ${Math.max(0, Math.ceil(this.left))} s`, change);
  }

  // ---- the player
  point(x) {
    this.goal = clamp(x, COOK.from, COOK.to);
  }

  tap(x) {
    this.point(x);
  }

  hold(key, isDown) {
    const side = { ArrowLeft: 'left', ArrowRight: 'right' }[key];
    if (!side) return;
    this.keys[side] = isDown;
    if (!isDown) this.point(this.cook.x + this.speed * 0.05); // a short way to stop
  }

  // ---- the round
  throwRoll() {
    const progress = 1 - this.left / this.seconds;
    const between = ([start, end]) => start + (end - start) * progress;
    let kind = 'roll';
    this.untilGolden -= 1;
    if (this.untilGolden <= 0) {
      kind = 'golden';
      this.untilGolden = Math.max(1, Math.round(randomBetween(...GOLDEN_EVERY) / this.ruled('golden', 1)));
    } else if (progress > 0.12 && Math.random() < Math.min(MOST_BURNT, (0.09 + progress * 0.18) * this.ruled('burnt', 1))) kind = 'burnt';
    // Every roll lands within reach of the one before, and a burnt one never in the same place.
    const reach = between(ROLL_REACH);
    let way = randomBetween(kind === 'burnt' ? 26 : 0, reach) * (Math.random() < 0.5 ? -1 : 1);
    const isInside = (x) => x >= COOK.from + 2 && x <= COOK.to - 2;
    if (!isInside(this.lastTarget + way)) way = -way;
    const target = clamp(this.lastTarget + way, COOK.from + 2, COOK.to - 2);
    if (kind !== 'burnt') this.lastTarget = target;
    const seconds = (ROLL_START + Math.sqrt(ROLL_START ** 2 + 2 * ROLL_GRAVITY * (BASKET.y - OVEN.y))) / ROLL_GRAVITY;
    this.rolls.push({ kind, x: OVEN.x, y: OVEN.y, speedX: (target - OVEN.x) / seconds, speedY: -ROLL_START, spin: way < 0 ? -1 : 1, time: 0, untilTrail: 0.15, hops: 0, isDown: false });
    this.scatter(OVEN.x, OVEN.y + 8, PALETTE.orange, 4, 0.7);
    sound.play('whoosh', { volume: 0.2, tone: randomBetween(-3, 3) });
    this.untilRoll = between(ROLL_GAPS) / this.ruled('fast', 1);
  }

  update(realDelta) {
    const delta = this.paced(realDelta);
    super.update(delta);
    this.cook.update(delta);
    this.dizzy = Math.max(0, this.dizzy - delta);
    this.moveCook(delta);
    this.moveBasket(delta);
    if (this.isPlaying) this.playOn(delta);
    this.rolls.forEach((roll) => this.moveRoll(roll, delta));
    this.moveMouse(delta);
    this.rolls = this.rolls.filter(({ isGone }) => !isGone);
    this.untilPuff -= delta;
    if (this.untilPuff > 0) return;
    this.untilPuff = 0.34;
    this.puff(PIE.x + randomBetween(-3, 3), PIE.y - 5, 'rgba(255, 255, 255, 0.55)', 1, { spread: 4, rise: 9, size: 2, seconds: 1.5 });
    this.puff(OVEN.x + randomBetween(-9, 9), OVEN.base - 14, PALETTE.gold[3], 1, { spread: 7, rise: 22, size: 1, seconds: 0.9 });
  }

  // What is in the air when the time is over still counts.
  playOn(delta) {
    if (this.outro !== null) {
      this.outro -= delta;
      if (this.outro <= 0) this.endRound();
      return;
    }
    const secondsBefore = Math.ceil(this.left);
    this.left -= delta;
    this.untilRoll -= delta;
    if (this.untilRoll <= 0 && this.left > 0.9) this.throwRoll();
    const seconds = Math.ceil(this.left);
    if (seconds !== secondsBefore && seconds >= 0) this.showTally();
    if (seconds !== secondsBefore && seconds > 0 && seconds <= 5) sound.play('row', { volume: 0.3, tone: 5 - seconds });
    if (this.left <= 0 && this.rolls.every(({ hops, isDown }) => isDown || hops > 0)) this.outro = 0.9;
  }

  endRound() {
    const { points } = this;
    const words = points > 0 ? `${countOf(points, 'roll')} in the basket!${this.recordWords(points)}` : 'The floor is very well fed now.';
    this.outro = null;
    this.rewardSpot.x = this.cook.x;
    this.finish(points, words);
  }

  // ---- the cook. He needs a moment to get going and to stop, and the basket follows him.
  moveCook(delta) {
    const { cook, keys } = this;
    if (keys.left !== keys.right) this.point(cook.x + (keys.left ? -26 : 26));
    const wanted = clamp((this.goal - cook.x) * 12, -COOK.speed, COOK.speed);
    const isSkid = Math.abs(this.speed) > 80 && wanted * this.speed < 0;
    if (isSkid && !this.isSkid) this.puff(cook.x, KITCHEN_FLOOR, PALETTE.plaster[4], 4, { spread: 22, rise: 5, size: 2, seconds: 0.45 });
    this.isSkid = isSkid;
    const push = COOK.push * (this.ruled('butter', 0) ? BUTTER.grip : 1) * delta;
    this.speed += clamp(wanted - this.speed, -push, push);
    cook.x = clamp(cook.x + this.speed * delta, COOK.from - 8, COOK.to + 8); // on butter he slides a bit further than he wants
    this.isRunning = Math.abs(this.speed) > 8;
    this.run += Math.abs(this.speed) * delta * 0.24;
    if (this.isRunning) cook.turnTo(this.speed < 0);
  }

  moveBasket(delta) {
    const { basket, cook } = this;
    basket.speedX += ((cook.x - basket.x) * 420 + (this.speed - basket.speedX) * 26) * delta;
    basket.x += basket.speedX * delta;
    basket.speedY += (-basket.dip * 520 - basket.speedY * 24) * delta;
    basket.dip += basket.speedY * delta;
  }

  // ---- the rolls
  moveRoll(roll, delta) {
    const before = roll.y;
    roll.time += delta;
    if (roll.isTaken) return;
    if (roll.isDown) {
      roll.isGone = roll.time > ROLL_LIES;
      return;
    }
    roll.speedY += ROLL_GRAVITY * delta;
    roll.x += roll.speedX * delta;
    roll.y += roll.speedY * delta;
    this.leaveTrail(roll, delta);
    const isAtRim = roll.hops === 0 && before < BASKET.y && roll.y >= BASKET.y;
    if (isAtRim && this.isPlaying && Math.abs(roll.x - this.basket.x) <= BASKET.reach) this.catchRoll(roll);
    else if (isAtRim) this.soundLanding(roll);
    else if (roll.y >= KITCHEN_FLOOR && roll.speedY > 0) this.landRoll(roll);
  }

  leaveTrail(roll, delta) {
    roll.untilTrail -= delta;
    if (roll.untilTrail > 0 || roll.kind === 'roll') return;
    roll.untilTrail = 0.07;
    if (roll.kind === 'golden') this.puff(roll.x + randomBetween(-4, 4), roll.y + randomBetween(-3, 3), PALETTE.gold[4], 1, { spread: 5, rise: -4, size: 2, seconds: 0.5 });
    else this.puff(roll.x, roll.y - 4, PALETTE.black[3], 1, { spread: 5, rise: 10, size: 3, seconds: 0.7 });
  }

  // It hops once more, then it lies still.
  landRoll(roll) {
    roll.y = KITCHEN_FLOOR;
    this.scatter(roll.x, roll.y + 2, PALETTE[ROLL_KINDS[roll.kind].ramp], roll.hops ? 2 : 6, roll.hops ? 0.3 : 0.6);
    if (roll.hops === 0) this.missRoll(roll);
    roll.hops += 1;
    roll.speedY *= -0.34;
    roll.speedX *= 0.45;
    if (roll.hops < 3) return;
    roll.isDown = true;
    roll.time = 0;
  }

  // Ordered while the roll still falls past the basket, so it is heard when it hits the floor.
  soundLanding({ y, speedY }) {
    const delay = (Math.sqrt(speedY ** 2 + 2 * ROLL_GRAVITY * (KITCHEN_FLOOR - y)) - speedY) / ROLL_GRAVITY;
    sound.play('log1', { volume: 0.16, tone: randomBetween(4, 7), delay });
  }

  missRoll({ x, kind }) {
    const isNear = this.isPlaying && Math.abs(x - this.basket.x) <= BASKET.reach + 8;
    if (kind === 'burnt') {
      if (isNear) this.showGain(x, BASKET.y - 4, 'Phew!', 'is-name');
      return;
    }
    this.streak = 0;
    if (this.isPlaying) this.did('lostRoll');
    if (isNear) this.showGain(x, BASKET.y - 4, 'So close!', 'is-name');
  }

  catchRoll(roll) {
    const { ramp } = ROLL_KINDS[roll.kind];
    const points = this.worthOf(roll.kind);
    const isGood = points > 0;
    roll.isGone = true;
    this.points = Math.max(0, this.points + points);
    this.streak = isGood ? this.streak + 1 : 0;
    this.basket.speedY = isGood ? 62 : 90;
    this.showTally(points);
    this.showGain(roll.x, BASKET.y - 18, isGood ? `+${points}` : `\u2212${-points}`, isGood ? '' : 'is-bad');
    this.scatter(roll.x, BASKET.y, PALETTE[ramp], points > 1 ? 16 : 5, points > 1 ? 1 : 0.7);
    if (!isGood) {
      this.did('burntRoll');
      this.did('lostRoll');
      this.dizzy = 0.6;
      this.puff(roll.x, BASKET.y - 2, PALETTE.black[3], 7, { spread: 26, rise: 14 });
      sound.play('burnt', { volume: 0.6 });
      return;
    }
    if (roll.kind === 'burnt') {
      this.did('burntRoll');
      this.puff(roll.x, BASKET.y - 2, PALETTE.black[3], 5, { spread: 20, rise: 14 });
    } else this.did('roll');
    this.did('rollsInRound', this.points);
    if (roll.kind === 'golden') this.did('goldenRoll');
    // A row of rolls climbs the scale.
    const tone = HAPPY_SCALE[(this.streak - 1) % HAPPY_SCALE.length] - 5;
    sound.play('roll', { volume: 1, tone: tone / 2 });
    if (roll.kind === 'golden') sound.play('coin1', { volume: 0.4, tone });
    if (this.streak % STREAK !== 0) return;
    this.untilGolden = 1;
    this.showGain(this.cook.x, BASKET.y - 28, `${this.streak} in a row!`, 'is-name');
    sound.play('pair', { volume: 0.3, tone: 2 });
  }

  // ---- a mouse takes what fell down
  moveMouse(delta) {
    const { mouse } = this;
    if (!mouse.roll) {
      const found = this.rolls.find(({ isDown, kind }) => isDown && kind !== 'burnt');
      if (!found) return;
      const side = found.x < OVEN.x ? -1 : 1;
      Object.assign(mouse, { roll: found, side, home: side < 0 ? -12 : VIEW.width + 12, hasIt: false });
      mouse.x = mouse.home;
      found.isTaken = true;
    }
    const goal = mouse.hasIt ? mouse.home : mouse.roll.x + mouse.side * 5;
    const way = goal - mouse.x;
    mouse.x += clamp(way, -88 * delta, 88 * delta);
    if (mouse.hasIt) Object.assign(mouse.roll, { x: mouse.x - mouse.side * 2, y: KITCHEN_FLOOR - 4 - (Math.floor(mouse.x / 5) % 2) });
    if (Math.abs(way) > 1) return;
    if (mouse.hasIt) {
      mouse.roll.isGone = true;
      mouse.roll = null;
    } else mouse.hasIt = true;
  }

  // ---- drawing
  draw() {
    const { painter } = this;
    const isStill = wantsLessMotion.matches;
    painter.stamp(this.scene, 0, -CEILING_HEIGHT);
    const frame = isStill ? 0 : Math.floor(this.time * 11);
    painter.stamp(this.fireLights[isStill ? 1 : Math.floor(noiseAt(Math.floor(frame / 2), 2) * 3)]);
    painter.stamp(this.flames[frame % FIRE_FRAMES], OVEN.x - OVEN.half + 2, OVEN.base - 26);
    painter.stamp(this.catPictures[!isStill && this.time % 3.2 < 1.5 ? 1 : 0], CAT.x, CAT.y);
    this.rolls.forEach((roll) => this.drawRollShadow(roll));
    this.rolls.filter(({ isDown }) => isDown).forEach((roll) => this.drawRoll(roll));
    if (this.ruled('butter', 0)) this.drawButter();
    this.drawCook();
    this.drawCaller();
    this.drawMouse();
    this.rolls.filter(({ isDown }) => !isDown).forEach((roll) => this.drawRoll(roll));
    this.drawSparks();
  }

  drawCook() {
    const { painter, cook, basket } = this;
    const { isRunning, speed } = this;
    const look = personSprite(cook.look, {
      ...STANDING,
      legs: isRunning ? walkingLegs(this.run) : 'stand',
      smiling: this.isPlaying && this.dizzy === 0,
      mouthOpen: cook.isTalking && isMouthOpen(cook.time),
      eyesClosed: this.dizzy > 0 || cook.turnBlinkLeft > 0 || cook.time % BLINK_EVERY < BLINK_LENGTH,
    }, cook.flipped, 1);
    const isHappy = this.outro !== null && this.points > 0 && !wantsLessMotion.matches;
    const lift = isHappy ? 5 * arch((this.outro * 2.3) % 1) : 0;
    const shiver = Math.sin(this.dizzy * 60) * this.dizzy * 1.6;
    const x = cook.x + shiver;
    drawShadow(painter, x, cook.y, 9 - lift * 0.5);
    stampLeaning(painter, look, x, cook.y, { lean: (speed / COOK.speed) * 1.8, lift, sink: (isRunning ? walkingSink(this.run) : 0) + clamp(basket.dip * 0.5, 0, 1.4) });
    const isFlat = basket.dip > 0.9;
    const fill = this.stillThere(clamp(Math.ceil(this.points / 4), 0, HEAP.length));
    painter.stamp(this.baskets[fill][isFlat ? 1 : 0], basket.x + shiver - 15, BASKET.rim - 11 + basket.dip - lift);
  }

  // The floor has been polished, and the fire shines in it.
  drawButter() {
    const { painter } = this;
    BUTTER.spots.forEach(([x, y, width], i) => {
      const shine = wantsLessMotion.matches ? 0.5 : 0.5 + 0.18 * Math.sin(this.time * 2 + i * 1.7);
      painter.faded(shine, () => {
        painter.rect(x, y, width, 1, PALETTE.gold[4]);
        painter.rect(x + 2, y + 1, width - 5, 1, PALETTE.gold[3]);
      });
    });
  }

  drawMouse() {
    const { mouse, painter } = this;
    if (!mouse.roll) return;
    const isToLeft = (mouse.side < 0) === mouse.hasIt;
    painter.stamp(this.mousePictures[isToLeft ? 'left' : 'right'], mouse.x - 6, KITCHEN_FLOOR - (Math.floor(mouse.x / 5) % 2));
  }

  // It shows where a roll will land.
  drawRollShadow({ x, y, isTaken }) {
    if (isTaken && y < KITCHEN_FLOOR) return;
    const near = clamp((y - 20) / (KITCHEN_FLOOR - 20), 0, 1);
    drawShadow(this.painter, x, KITCHEN_FLOOR + 3, 2 + near * 4, 0.12 + near * 0.18);
  }

  drawRoll({ kind, x, y, time, spin, hops, isDown, isTaken }) {
    const size = hops > 0 || time > 0.22 ? 2 : Math.floor(time / 0.11);
    const turn = isDown ? 0 : Math.floor(time * 13) * spin;
    const picture = this.rollPictures[kind][size][((turn % ROLL_TURNS) + ROLL_TURNS) % ROLL_TURNS];
    const paint = () => this.painter.stamp(picture, x - 7.5, y - 7.5);
    if (isDown && !isTaken) this.painter.faded(1 - shareOf(time, ROLL_LIES - 0.4, 0.4), paint);
    else paint();
    if (kind === 'golden' && !isDown && Math.floor(time * 9) % 3 === 0) this.painter.stamp(this.twinkle, x + (Math.floor(time * 3) % 2 ? 2 : -7), y - 8);
  }
}
