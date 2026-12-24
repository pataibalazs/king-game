// The royal forest: a marker runs along a bar, and the axe should fall when it is in the green part. Four good blows fell
// a tree. Then its logs jump on the cart, and the forester walks on to the next one.
const TRUNK = { x: 88, half: 9, ground: 92, cut: 80 }; // the tree that is cut
const TREE = { width: 90, height: 112, ground: 102, cut: 90, middle: 45 }; // its drawing
const TREE_STRENGTH = 4; // a good blow takes 1, a perfect one 2
const TREE_GAP = 104; // squares from one tree to the next; the forest comes again after two of them
const FORESTER = { x: 58, y: 93 };
const CART = { x: 33, y: 95 };
const FOREST_SWINGS = 12;
const WOOD_FOR_BLOW = 2;
const FOREST_SHARE = 1 / 4; // of the logs; a good round is worth about as much as one ordinary answer in the hall
const CHOP_BAR = { x: 50, y: 99, width: 72, height: 6 };
const MARKER_SPEED = { start: 2.35, perTree: 0.55 };
const ZONE = { start: 18, perTree: 2.5, least: 8, perfect: 0.34 }; // the green part; the last one is the share of the bright middle
const BLOW_TIMES = { up: 0.05, over: 0.1, strike: 0.15, stop: 0.07, perfectStop: 0.13, back: 0.24 }; // seconds
const FALL = { creak: 0.32, land: 1.12, logs: 1.6, walk: 1.75, end: 2.95, angle: 84 }; // moments in seconds, and degrees
const LOG_FLIGHT = 0.5;
const CRACK = 0.12; // from the last blow until the tree starts to fall
const LOGS_OF_A_TREE = 3; // on the cart
const PARALLAX = 0.35;
const WIND = { way: 9, speed: 1.5 }; // squares to each side, and how fast the green part goes there and back

// ---- still things. Both pictures go on at their edges, so the forest can pass by.
function aroundTheForest(draw) {
  [-VIEW.width, 0, VIEW.width].forEach(draw);
}

function drawStandingTree(layer, x, top, { base, width, ramp, bark, crown }) {
  for (let y = top; y < base; y += 1) {
    const root = Math.max(0, y - base + 4) * 0.4;
    const half = width / 2 + root;
    for (let left = Math.round(-half); left < half; left += 1) layer.dot(x + left, y, toneAt(bark, 0.62 - (left / half) * 0.34, x + left, y, 0.5));
  }
  layer.blob(x - crown * 0.6, top + 2, crown, crown * 0.8, ramp, -0.12);
  layer.blob(x + crown * 0.7, top + 1, crown, crown * 0.8, ramp, -0.06);
  layer.blob(x, top - 5, crown, crown * 0.8, ramp, 0.05);
}

function drawForestFar(layer) {
  const { leaf, wood } = PALETTE;
  const stops = ['#bfe0c4', '#d9efc9', '#f1f6cf', '#e4efbd'];
  for (let y = -CEILING_HEIGHT; y < VIEW.height; y += 1) for (let x = 0; x < VIEW.width; x += 1) layer.dot(x, y, toneAt(stops, (y + 5) / 84, x, y, 1));
  const rows = [
    { count: 17, base: 74, width: 3, crown: 9, mist: 0.66 },
    { count: 12, base: 78, width: 5, crown: 12, mist: 0.4 },
  ];
  rows.forEach(({ count, base, width, crown, mist }, row) => {
    const look = { base, width, crown, ramp: mixRamp(leaf, '#d6eccb', mist), bark: mixRamp(wood, '#d6eccb', mist) };
    for (let i = 0; i < count; i += 1) {
      const x = Math.round(((i + 0.5) / count) * VIEW.width + (noiseAt(i, row, 6) - 0.5) * 10);
      const top = Math.round(3 + noiseAt(i, row, 7) * 11);
      aroundTheForest((shift) => { if (Math.abs(x + shift - VIEW.width / 2) < VIEW.width / 2 + 30) drawStandingTree(layer, x + shift, top, look); });
    }
  });
}

function drawForestGround(layer) {
  const { grass, dirt, plaster, leaf, wood, red, white } = PALETTE;
  const turn = (Math.PI * 2) / VIEW.width;
  const path = [mixColors(dirt[3], plaster[1], 0.35), mixColors(dirt[4], plaster[2], 0.45), mixColors(dirt[4], plaster[3], 0.7)];
  const meadow = [grass[2], mixColors(grass[2], grass[3], 0.45), grass[3]];
  [[38, 7, 15], [142, 8, 17]].forEach(([x, width, crown], i) => aroundTheForest((shift) => {
    drawStandingTree(layer, x + shift, 5 + i * 3, { base: 80, width, crown, ramp: leaf, bark: wood });
  }));
  for (let x = 0; x < VIEW.width; x += 1) {
    const top = Math.round(76 - 1.6 * Math.sin(x * turn * 3) - 0.8 * Math.sin(x * turn * 7));
    for (let y = top; y < VIEW.height; y += 1) {
      const fromPath = Math.abs(y - 98 - 1.5 * Math.sin(x * turn * 2)) - 9.5 - Math.sin(x * turn * 5);
      const isPath = fromPath + ditherAt(x, y) * 2.4 < 0;
      layer.dot(x, y, isPath ? toneAt(path, 0.5 - fromPath * 0.05, x, y, 0.8) : toneAt(meadow, 0.92 - (y - top) * 0.03, x, y, 0.9));
    }
    if (noiseAt(x, 1) > 0.5) layer.rect(x, top - 1 - Math.floor(noiseAt(x, 2) * 3), 1, 4, grass[3]);
  }
  // bushes and ferns at the edge
  [[8, 9, 5], [22, 6, 4], [64, 8, 5], [112, 10, 6], [126, 6, 4], [168, 9, 5], [184, 7, 4]].forEach(([x, radiusX, radiusY], i) => aroundTheForest((shift) => {
    layer.blob(x + shift, 76, radiusX, radiusY, leaf, i % 2 ? 0.02 : -0.08);
    layer.blob(x + shift + radiusX * 0.8, 78, radiusX * 0.7, radiusY * 0.7, leaf, 0.08);
  }));
  // tufts, stones, flowers and mushrooms
  for (let i = 0; i < 46; i += 1) {
    const x = Math.floor(noiseAt(i, 8) * (VIEW.width - 4)) + 1;
    const y = 80 + Math.floor(noiseAt(i, 9) * 31);
    if (y > 86 && y < 109) {
      if (i % 3 === 0) { layer.rect(x, y, 3, 2, dirt[4]); layer.rect(x, y, 2, 1, plaster[3]); }
      continue;
    }
    [[0, 2], [1, 3], [3, 2]].forEach(([left, height]) => layer.rect(x + left, y - height, 1, height, i % 2 ? leaf[2] : leaf[3]));
    if (i % 4 === 0) { layer.rect(x + 5, y - 2, 2, 2, i % 8 ? '#ffffff' : red[4]); layer.dot(x + 5, y, leaf[1]); }
  }
  [[72, 83], [118, 84], [176, 83]].forEach(([x, y]) => {
    layer.rect(x, y - 2, 2, 3, white[3]);
    layer.rect(x - 2, y - 4, 6, 2, red[2]);
    layer.rect(x - 1, y - 5, 4, 1, red[3]);
    layer.dot(x, y - 4, '#ffffff');
  });
}

// ---- the trees that are cut
const TREE_KINDS = [
  { bark: PALETTE.wood, crown: PALETTE.leaf, mark: PALETTE.wood[1] },
  { bark: mixRamp(PALETTE.white, PALETTE.plaster[3], 0.4), crown: ['#2c5a2c', '#4f8a34', '#8bbd3e', '#c9dc55', '#f1f08a'], mark: PALETTE.black[2] },
  { bark: PALETTE.brown, crown: ['#6b2430', '#a63a2c', '#d9682c', '#f39a3a', '#ffd070'], mark: PALETTE.brown[1] },
];
const CROWN = [[22, 24, 20, 14, -0.12], [68, 23, 20, 14, -0.06], [45, 28, 22, 13, -0.08], [32, 13, 19, 11, 0.02], [59, 12, 19, 11, 0.05]];

function drawTreeKind({ bark, crown, mark }) {
  const fill = new PixelLayer(TREE.width, TREE.height);
  for (let y = 20; y < TREE.ground; y += 1) {
    const half = TRUNK.half + Math.max(0, y - 95) * 0.8;
    for (let x = Math.round(-half); x < half; x += 1) fill.dot(TREE.middle + x, y, toneAt(bark, 0.72 - Math.abs(x / half + 0.35) * 0.55, x, y, 0.5));
    if (y % 7 === 3 && y < 96) fill.rect(39 + (y % 5), y, 5, 1, mark);
  }
  CROWN.forEach(([x, y, radiusX, radiusY, bias]) => fill.blob(x, y, radiusX, radiusY, crown, bias));
  const stump = new PixelLayer(TREE.width, 24);
  stump.outlined((part) => {
    part.context.drawImage(fill.canvas, 0, TREE.cut, TREE.width, TREE.height - TREE.cut, 0, 4, TREE.width, TREE.height - TREE.cut);
    part.blob(TREE.middle, 4.5, 9, 3, [bark[2], PALETTE.wood[4], PALETTE.plaster[3]], 0.3);
    part.rect(TREE.middle - 4, 4, 7, 1, PALETTE.wood[3]);
  });
  const whole = new PixelLayer(TREE.width, TREE.height);
  whole.outlined((part) => part.stamp(fill));
  const dotsOf = () => new Uint32Array(fill.context.getImageData(0, 0, TREE.width, TREE.cut).data.buffer);
  const standing = dotsOf();
  fill.rect(TREE.middle - TRUNK.half, TREE.cut - 2, TRUNK.half * 2, 2, PALETTE.plaster[2]); // the cut end, seen when it falls
  return { whole, stump, crown, standing, falling: dotsOf() };
}

// The part above the cut, turned to the right around the edge of the stump. Every square is looked up in the drawing, and
// the outline is made again, so a leaning tree has the same whole squares as a standing one.
const LEANING = { width: 158, height: 116, x: 54, y: 96, hinge: TREE.middle + 6 };
const OUTLINE_BITS = new Uint32Array(new Uint8Array([29, 18, 48, 255]).buffer)[0];

function drawLeaning(layer, dotsOfTree, degrees) {
  const { width, height, x: pivotX, y: pivotY, hinge } = LEANING;
  const image = layer.context.createImageData(width, height);
  const dots = new Uint32Array(image.data.buffer);
  const [cos, sin] = [Math.cos((degrees * Math.PI) / 180), Math.sin((degrees * Math.PI) / 180)];
  const isFilled = new Uint8Array(width * height);
  for (let y = 0; y < height - 1; y += 1) {
    if (y >= pivotY + TRUNK.ground + 6 - TRUNK.cut) break; // what is under the ground
    for (let x = 1; x < width - 1; x += 1) {
      const [dx, dy] = [x + 0.5 - pivotX, y + 0.5 - pivotY];
      const fromX = Math.floor(dx * cos + dy * sin + hinge);
      const fromY = Math.floor(dy * cos - dx * sin + TREE.cut);
      if (fromX < 0 || fromY < 0 || fromX >= TREE.width || fromY >= TREE.cut) continue;
      const color = dotsOfTree[fromY * TREE.width + fromX];
      if (color === 0) continue;
      dots[y * width + x] = color;
      isFilled[y * width + x] = 1;
    }
  }
  for (let i = width; i < width * (height - 1); i += 1) {
    if (!isFilled[i] && (isFilled[i - 1] || isFilled[i + 1] || isFilled[i - width] || isFilled[i + width])) dots[i] = OUTLINE_BITS;
  }
  layer.context.putImageData(image, 0, 0);
}

// The wedge that the axe has cut out so far.
function drawNotch(damage) {
  const depth = 2 + damage * 3;
  const layer = new PixelLayer(18, 13);
  for (let row = -5; row <= 5; row += 1) {
    const width = Math.round(depth * (1 - Math.abs(row) / 6));
    if (width < 1) continue;
    layer.rect(0, row + 6, width, 1, PALETTE.plaster[row < 0 ? 1 : 3]);
    layer.rect(width - 1, row + 6, 1, 1, PALETTE.wood[1]);
  }
  return layer;
}

// ---- the forester with his axe in four drawings. Places are squares of a person's drawing, see SPRITE.
const SWING_POSES = {
  back: { legs: 'stand', hands: [17, 37], head: [8, 28], blade: [4, 25] },
  over: { legs: 'stand', hands: [27, 25], head: [26, 13], blade: [27, 10] },
  hit: { legs: 'stride', hands: [33, 40], head: [42, 37], blade: [40, 36] },
};

function drawSwinging(look, { legs, hands, head, blade }) {
  const pose = { ...STANDING, legs };
  const colors = personColors(look, pose);
  const left = SPRITE.footX - 6;
  const top = SPRITE.footY - 24;
  const torso = TORSO_ROWS.map((row, i) => (i < 3 ? row : `..${row.slice(2, 10)}..`)); // without the arms that hang down
  const arm = (layer, shoulder, color) => [0, 1].forEach((row) => layer.line(shoulder, 37 + row, hands[0], hands[1] + row, color));
  const pieces = [
    ['legs', (layer) => drawLegs(layer, look, pose, colors, left, false)],
    ['body', (layer) => { arm(layer, 21, colors.c); layer.map(torso, colors, left, top + 10); }],
    ['head', (layer) => drawHead(layer, look, pose, colors, left, top, false)],
    ['body', (layer) => {
      layer.line(...hands, ...head, PALETTE.wood[4]);
      layer.rect(...blade, 4, 6, PALETTE.stone[4]);
      layer.rect(blade[0], blade[1] + 5, 4, 1, PALETTE.stone[2]);
      arm(layer, 27, colors.C);
      layer.rect(hands[0] - 1, hands[1], 3, 2, colors.S);
    }],
  ].map(([part, draw]) => {
    const layer = new PixelLayer(SPRITE.width, SPRITE.height);
    draw(layer);
    return [layer, part];
  });
  const finished = new PixelLayer(SPRITE.width, SPRITE.height);
  finished.outlined((layer) => pieces.forEach(([piece]) => layer.stamp(piece)));
  return splitDrawing(finished, pieces, 'body');
}

// The way of the blade through the air.
function drawSwoosh() {
  const layer = new PixelLayer(SPRITE.width, SPRITE.height);
  for (let y = 0; y < SPRITE.height; y += 1) {
    for (let x = 24; x < SPRITE.width; x += 1) {
      const [dx, dy] = [x - 23, y - 36];
      const along = shareOf(Math.atan2(dy, dx), -1.35, 1.5);
      const distance = Math.hypot(dx, dy);
      if (dy > 3 || along === 0 || distance > 21 || distance < 21 - along * 6) continue;
      layer.dot(x, y, distance > 19 ? '#ffffff' : PALETTE.plaster[4]);
    }
  }
  return layer;
}

// ---- the cart
function drawCart(turn) {
  return outlinedThing(46, 22, (part) => {
    const { wood, stone, brown } = PALETTE;
    part.rect(4, 8, 30, 3, wood[3]);
    part.rect(4, 8, 30, 1, wood[4]);
    [4, 32].forEach((x) => part.rect(x, 1, 2, 8, wood[2]));
    part.line(34, 9, 43, 4, wood[3]);
    part.line(34, 10, 43, 5, wood[2]);
    [10, 28].forEach((middle) => {
      for (let y = -5; y < 6; y += 1) {
        for (let x = -5; x < 6; x += 1) {
          const distance = Math.hypot(x, y);
          if (distance > 5.4) continue;
          const isSpoke = turn ? x === 0 || y === 0 : Math.abs(x) === Math.abs(y);
          let color = isSpoke ? wood[4] : brown[0];
          if (distance > 3.9) color = wood[y < 0 ? 3 : 2];
          if (distance < 1.2) color = stone[3];
          part.dot(middle + x, 15 + y, color);
        }
      }
    });
  });
}

function drawLogEnd() {
  return outlinedThing(9, 9, (part) => {
    const { wood, plaster } = PALETTE;
    part.blob(4.5, 4.5, 3.6, 3.6, wood, 0.05);
    part.blob(4.5, 4.5, 2.5, 2.5, [wood[3], wood[4], plaster[2]], 0.15);
    part.rect(4, 4, 1, 1, wood[2]);
  });
}

function drawFlyingLog(turn) {
  return outlinedThing(20, 20, (part) => {
    const { wood, plaster } = PALETTE;
    const angle = (turn / 4) * Math.PI;
    for (let y = 0; y < 20; y += 1) {
      for (let x = 0; x < 20; x += 1) {
        const along = (x - 9.5) * Math.cos(angle) + (y - 9.5) * Math.sin(angle);
        const across = (y - 9.5) * Math.cos(angle) - (x - 9.5) * Math.sin(angle);
        if (Math.abs(along) > 8 || Math.abs(across) > 3) continue;
        part.dot(x, y, along > 6 ? plaster[2] : wood[across < -1 ? 3 : 2]);
      }
    }
  });
}
// The places on the cart, from the bottom to the top.
const PILE = [5, 4, 3, 2, 1].flatMap((count, row) => Array.from({ length: count }, (_, i) => [i * 6 - (count - 1) * 3, row * 5]));

function drawSquirrel() {
  return outlinedThing(14, 13, (part) => {
    const { orange } = PALETTE;
    part.blob(4, 5, 3, 4.5, orange, -0.05);
    part.rect(6, 6, 4, 5, orange[2]);
    part.rect(8, 3, 4, 4, orange[2]);
    part.rect(9, 2, 1, 1, orange[2]);
    part.dot(10, 4, OUTLINE);
    part.rect(8, 7, 2, 3, orange[4]);
  });
}

const BIRD_ROWS = [['b...b..', '.b.bb..', '..bbbby', '...ww..'], ['.......', '....bb.', 'bbbbbby', '.bbww..']];

class ForestPlace extends GamePlace {
  constructor(tools) {
    super('forest', tools, {
      rules: 'Swing the axe when the marker is in the green. The bright middle counts twice. Four good blows fell a tree.',
      startLabel: 'Take the axe', key: 'wood', spot: { x: CART.x, y: CART.y - 14 }, share: FOREST_SHARE,
    });
    this.far = buildScene(drawForestFar, true);
    this.ground = buildScene(drawForestGround, true, 0.4);
    this.beam = buildBeam({ half: 13, lean: 34, foot: 3 }, 86 + CEILING_HEIGHT, 0.62);
    this.trees = TREE_KINDS.map(drawTreeKind);
    this.leaning = new PixelLayer(LEANING.width, LEANING.height);
    this.notches = Array.from({ length: TREE_STRENGTH }, (_, damage) => drawNotch(damage));
    this.look = { ...NEW_PEOPLE.hazel.look, item: 'axe' };
    this.host = { isTalking: false };
    this.poses = Object.fromEntries(Object.entries(SWING_POSES).map(([name, pose]) => [name, drawSwinging(this.look, pose)]));
    this.swoosh = drawSwoosh();
    this.carts = [drawCart(false), drawCart(true)];
    this.logEnd = drawLogEnd();
    this.flyingLogs = [0, 1, 2, 3].map(drawFlyingLog);
    this.squirrel = drawSquirrel();
    this.birds = BIRD_ROWS.map((rows) => {
      const bird = new PixelLayer(7, 4);
      bird.map(rows, { b: '#5d7fae', w: '#ffffff', y: PALETTE.gold[2] }, 0, 0);
      return bird;
    });
    this.reset();
  }

  reset() {
    this.points = 0;
    this.swings = this.ruled('swings', FOREST_SWINGS);
    this.damage = 0;
    this.felled = 0;
    this.swing = null; // seconds since the tap
    this.shake = null; // seconds since the last good blow
    this.fall = null; // seconds since the last blow for this tree
    this.ending = null; // seconds until the note comes
    this.logs = 0; // on the cart
    this.flying = [];
    this.leaves = [];
    this.untilLeaf = 1;
    this.cartDip = 0;
    this.phase = 0;
    this.barShown = 0;
    this.barHit = null; // what the last blow did to the bar: { points, time }
    this.newZone();
    this.zoneFrom = this.zone.from;
  }

  newZone() {
    const width = Math.max(ZONE.least, (ZONE.start - this.felled * ZONE.perTree) * this.ruled('green', 1));
    const edge = this.ruled('drift', 0) ? WIND.way + 2 : 5;
    const from = randomBetween(edge, CHOP_BAR.width - width - edge);
    this.zone = { from, middle: from, width };
  }

  // What a tree can take tonight.
  get strength() {
    return this.ruled('hard', TREE_STRENGTH);
  }

  // How many logs a blow brings. Some trees are as much wood as three.
  logsFor(blow) {
    return blow * WOOD_FOR_BLOW * (this.felled === 0 ? this.ruled('first', 1) : 1);
  }

  enter() {
    super.enter();
    this.reset();
  }

  begin() {
    this.reset();
    this.setTally('Tap, or press space!');
  }

  showTally(change) {
    const goal = this.ruled('goal', 0);
    this.setTally(`${goal ? `${this.points} of ${goal} logs` : countOf(this.points, 'log')}, ${countOf(this.swings, 'swing')} left`, change);
  }

  get marker() {
    return (0.5 - 0.5 * Math.cos(this.phase)) * CHOP_BAR.width;
  }

  // The marker runs again as soon as the axe comes back.
  get isMarkerFree() {
    return this.isPlaying && this.fall === null && this.ending === null && (this.swing === null || this.swing > this.swingEnd - BLOW_TIMES.back);
  }

  // ---- a swing. What it is worth is decided with the tap; the axe arrives a moment later.
  tap() {
    if (!this.isMarkerFree || this.pace < 1) return;
    this.swing = 0;
    this.swings -= 1;
    const distance = Math.abs(this.marker - this.zone.from - this.zone.width / 2);
    this.blow = 0;
    if (distance <= this.zone.width / 2 + 0.5) this.blow = distance <= (this.zone.width * ZONE.perfect) / 2 + 0.5 ? 2 : 1;
    sound.play('whoosh', { volume: 0.4, tone: -4, delay: BLOW_TIMES.up });
    this.playBlow(BLOW_TIMES.strike);
  }

  playBlow(delay) {
    const isPerfect = this.blow === 2;
    if (this.blow === 0) sound.play('chopbad', { volume: 0.45, delay });
    else sound.play('chop', { volume: isPerfect ? 0.8 : 0.6, tone: isPerfect ? 2 : randomBetween(-1, 1), delay });
    if (isPerfect) sound.play('pair', { volume: 0.16, tone: 3, delay });
    if (this.damage + this.blow >= this.strength) sound.play('chop', { volume: 0.5, tone: -9, delay: delay + CRACK });
  }

  press(key) {
    if (this.isPlaying) this.tap();
    else super.press(key);
  }

  get swingEnd() {
    return BLOW_TIMES.strike + (this.blow === 2 ? BLOW_TIMES.perfectStop : BLOW_TIMES.stop) + BLOW_TIMES.back;
  }

  strike() {
    const { blow } = this;
    const isPerfect = blow === 2;
    const logs = this.logsFor(blow);
    this.points += logs;
    this.damage += blow;
    this.barHit = { points: blow, time: 0 };
    this.showTally(blow || -1);
    if (blow === 0) {
      this.did('badSwing');
      this.showGain(TRUNK.x, 56, 'Missed!', 'is-bad');
      this.scatter(TRUNK.x - TRUNK.half, TRUNK.cut, PALETTE.stone, 3, 0.6, -14);
    } else {
      this.did('goodSwing');
      this.did('log', logs);
      if (isPerfect) this.did('perfectSwing');
      this.shake = 0;
      this.scatter(TRUNK.x - TRUNK.half + 1, TRUNK.cut, PALETTE.plaster, isPerfect ? 18 : 10, isPerfect ? 1.2 : 0.9, -24);
      this.dropLeaves(isPerfect ? 7 : 4);
      this.showGain(TRUNK.x, 56, `${isPerfect ? 'Perfect! ' : ''}+${logs}`);
    }
    if (this.damage >= this.strength) this.fall = -CRACK; // after the axe has stopped
    else if (this.swings === 0) this.ending = 1;
    else if (blow > 0) this.newZone();
  }

  // ---- every frame
  update(realDelta) {
    const delta = this.paced(realDelta);
    super.update(delta);
    if (this.swing !== null) this.updateSwing(delta);
    if (this.shake !== null) this.shake += delta;
    if (this.barHit) this.barHit.time += delta;
    if (this.fall !== null) this.updateFall(delta);
    this.cartDip *= Math.max(0, 1 - delta * 12);
    this.updateLeaves(delta);
    this.updateLogs(delta);
    const isReady = this.isPlaying && this.fall === null && this.ending === null;
    this.barShown = clamp(this.barShown + (isReady ? delta : -delta) * 4, 0, 1);
    if (this.ruled('drift', 0)) this.zone.from = this.zone.middle + Math.sin(this.time * WIND.speed) * WIND.way;
    this.zoneFrom += (this.zone.from - this.zoneFrom) * Math.min(1, delta * 16);
    if (this.isMarkerFree) this.phase += delta * (MARKER_SPEED.start + this.felled * MARKER_SPEED.perTree) * this.ruled('quick', 1);
    if (this.ending === null) return;
    this.ending -= delta;
    if (this.ending <= 0) this.endRound();
  }

  updateSwing(delta) {
    const before = this.swing;
    this.swing += delta;
    if (before < BLOW_TIMES.strike && this.swing >= BLOW_TIMES.strike) this.strike();
    if (this.swing >= this.swingEnd) this.swing = null;
  }

  endRound() {
    this.ending = null;
    const { points, felled } = this;
    const trees = felled === 0 ? '' : `, and ${countOf(felled, 'tree')} down`;
    const isLost = points < this.ruled('goal', 0);
    this.finish(isLost ? 0 : points, points > 0 ? `${countOf(points, 'log')}${trees}!${this.recordWords(points)}` : 'The tree says thank you.');
  }

  // Creaks, falls, bounces; then the logs jump on the cart, and everybody goes on to the next tree.
  updateFall(delta) {
    const before = this.fall;
    const passes = (moment) => before < moment && this.fall >= moment;
    this.fall += delta;
    if (passes(0)) sound.play('squirrel', { volume: 0.12, delay: 0.3 });
    if (passes(FALL.creak)) sound.play('whoosh', { volume: 0.5, tone: -12, delay: 0.35 });
    if (passes(FALL.land - SOUND_AHEAD)) sound.play('treefall', { volume: 0.6, delay: SOUND_AHEAD });
    if (passes(FALL.land)) this.landTree();
    if (passes(FALL.logs)) this.throwLogs();
    if (this.swings === 0 && passes(FALL.walk + 0.4)) {
      this.ending = 0.3;
      return;
    }
    if (this.swings === 0) this.fall = Math.min(this.fall, FALL.walk + 0.4);
    else if (this.fall >= FALL.walk) this.walkOn(before);
  }

  walkOn(before) {
    const moved = TREE_GAP * (this.walked(this.fall) - this.walked(before));
    this.sparks.forEach((spark) => { spark.x -= moved; });
    this.leaves.forEach((leaf) => { leaf.x -= moved; });
    if (this.fall < FALL.end) return;
    this.fall = null;
    this.shake = null;
    this.damage = 0;
    this.felled += 1;
    this.phase = 0;
    this.newZone();
    this.zoneFrom = this.zone.from;
  }

  // How much of the way to the next tree is behind them, from 0 to 1.
  walked(time) {
    return smooth(shareOf(time, FALL.walk, FALL.end - FALL.walk));
  }

  get kind() {
    return this.trees[this.felled % this.trees.length];
  }

  landTree() {
    this.did('tree');
    const ground = TRUNK.ground + 5;
    for (let i = 0; i < 6; i += 1) this.puff(TRUNK.x + 8 + i * 15, ground, PALETTE.plaster[3], 3, { spread: 30, rise: 14, size: 4, seconds: 0.9 });
    this.scatter(TRUNK.x + 64, ground - 16, this.kind.crown, 34, 1.7);
    for (let i = 0; i < 12; i += 1) this.addLeaf(TRUNK.x + randomBetween(25, 95), randomBetween(40, 70));
  }

  throwLogs() {
    this.puff(TRUNK.x + 45, TRUNK.ground - 4, PALETTE.plaster[3], 14, { spread: 60, rise: 12, size: 4 });
    const count = LOGS_OF_A_TREE * (this.felled === 0 ? this.ruled('first', 1) : 1);
    for (let i = 0; i < count; i += 1) {
      const [x, up] = PILE[(this.logs + i) % PILE.length];
      this.flying.push({ time: -i * 0.13, sound: (this.logs + i) % 2 ? 'log1' : 'log2', from: { x: TRUNK.x + 20 + (i % 3) * 20, y: TRUNK.ground - 4 }, to: { x: CART.x - 4 + x, y: CART.y - 19 - up } });
    }
  }

  updateLogs(delta) {
    this.flying.forEach((log) => {
      log.time += delta;
      if (log.time < LOG_FLIGHT - SOUND_AHEAD || log.isHeard) return;
      log.isHeard = true;
      sound.play(log.sound, { volume: 0.45, delay: LOG_FLIGHT - log.time });
    });
    const landed = this.flying.filter(({ time }) => time >= LOG_FLIGHT);
    this.flying = this.flying.filter(({ time }) => time < LOG_FLIGHT);
    landed.forEach((log) => {
      this.logs += 1;
      this.cartDip = 1.6;
      this.puff(log.to.x, CART.y - 8, PALETTE.plaster[4], 3, { spread: 16, rise: 5, size: 2, seconds: 0.4 });
    });
  }

  // ---- leaves
  addLeaf(x, y) {
    if (wantsLessMotion.matches) return;
    this.leaves.push({ x, y, time: randomBetween(0, 6), color: this.kind.crown[2 + Math.floor(Math.random() * 3)], ground: randomBetween(80, 108) });
  }

  dropLeaves(count) {
    for (let i = 0; i < count; i += 1) this.addLeaf(TRUNK.x + randomBetween(-36, 38), randomBetween(18, 28));
  }

  updateLeaves(delta) {
    this.untilLeaf -= delta;
    if (this.untilLeaf <= 0) {
      this.untilLeaf = randomBetween(0.8, 2.2);
      this.addLeaf(randomBetween(10, 200), 20);
    }
    this.leaves.forEach((leaf) => {
      leaf.time += delta;
      leaf.x += Math.cos(leaf.time * 3.4) * 15 * delta;
      leaf.y += (13 + 9 * Math.sin(leaf.time * 6.8)) * delta;
    });
    this.leaves = this.leaves.filter(({ y, ground }) => y < ground);
  }

  // ---- drawing
  draw() {
    const { painter, felled } = this;
    const walked = this.fall === null ? 0 : this.walked(this.fall);
    const way = (felled + walked) * TREE_GAP;
    const sinceLanding = this.fall === null ? -1 : this.fall - FALL.land;
    const jolt = sinceLanding > 0 && sinceLanding < 0.3 && !wantsLessMotion.matches ? Math.sin(sinceLanding * 42) * 1.6 * (1 - sinceLanding / 0.3) : 0;
    this.drawPassing(this.far, way * PARALLAX, 0);
    this.drawBird();
    this.drawPassing(this.ground, way, jolt);
    this.drawBeams(way);
    this.drawTrees(walked, jolt);
    this.drawCart(walked, jolt);
    this.drawForester(walked, jolt);
    this.drawCaller();
    this.flying.forEach((log) => this.drawFlying(log));
    this.leaves.forEach(({ x, y, time, color }) => painter.rect(x, y, Math.sin(time * 3.4) > 0 ? 2 : 1, 1, color));
    this.drawSparks();
    if (this.barShown > 0) this.drawBar();
  }

  drawPassing(layer, way, jolt) {
    const left = way % VIEW.width;
    this.painter.stamp(layer, -left, jolt - CEILING_HEIGHT);
    if (left > 0) this.painter.stamp(layer, VIEW.width - left, jolt - CEILING_HEIGHT);
  }

  drawBird() {
    if (wantsLessMotion.matches) return;
    const time = this.time % 13;
    const x = -10 + time * 34;
    if (x < VIEW.width) this.painter.stamp(this.birds[Math.floor(time * 7) % 2], x, 34 + Math.sin(time * 1.7) * 5);
  }

  drawBeams(way) {
    [22, 128, 176].forEach((x, i) => {
      const road = VIEW.width + 60;
      const place = ((((x - way * 0.7) % road) + road) % road) - 20;
      const strength = 0.75 + 0.25 * Math.sin(this.time * 0.5 + i * 2);
      this.painter.faded(strength, () => this.painter.stamp(this.beam.layer, place - this.beam.x, 86 + i * 4 - this.beam.y));
    });
  }

  // The stump that is left, the tree in front of the forester, and the next one.
  drawTrees(walked, jolt) {
    const { painter, felled, trees } = this;
    const placeOf = (index) => TRUNK.x + (index - felled - walked) * TREE_GAP - TREE.middle;
    const top = TRUNK.ground - TREE.ground + jolt;
    const kindOf = (index) => trees[index % trees.length];
    const stumpAt = (index) => painter.stamp(kindOf(index).stump, placeOf(index), TRUNK.cut - 4 + jolt);
    if (felled > 0) stumpAt(felled - 1);
    painter.stamp(kindOf(felled + 1).whole, placeOf(felled + 1), top);
    if (this.fall === null || this.fall < 0) {
      this.drawSquirrelAtHome();
      this.drawTreeInFront(top);
      return;
    }
    stumpAt(felled);
    if (this.fall < FALL.logs) this.stampLeaningTree(this.kind.falling, this.fallAngle(), jolt);
    if (this.fall > 0.3) this.drawSquirrelRun();
  }

  // A blow shakes it, most at the top.
  drawTreeInFront(top) {
    const { painter, shake } = this;
    const angle = shake === null || shake > 0.55 || wantsLessMotion.matches ? 0 : Math.sin(shake * 34) * 1.5 * (1 - shake / 0.55) ** 2 * this.blow;
    if (Math.abs(angle) < 0.15) painter.stamp(this.kind.whole, TRUNK.x - TREE.middle, top);
    else {
      this.stampLeaningTree(this.kind.standing, angle, 0);
      painter.within(0, TRUNK.cut - 1, VIEW.width, TREE.height - TREE.cut, () => painter.stamp(this.kind.whole, TRUNK.x - TREE.middle, top));
    }
    if (this.damage > 0) painter.stamp(this.notches[clamp(Math.ceil((this.damage / this.strength) * TREE_STRENGTH), 1, TREE_STRENGTH) - 1], TRUNK.x - TRUNK.half - 1, TRUNK.cut - 6);
  }

  stampLeaningTree(dots, angle, jolt) {
    drawLeaning(this.leaning, dots, angle);
    this.painter.stamp(this.leaning, TRUNK.x + LEANING.hinge - TREE.middle - LEANING.x, TRUNK.cut - LEANING.y + jolt);
  }

  // First a little to the wrong side, then faster and faster, and a bounce at the end.
  fallAngle() {
    const { fall } = this;
    if (fall < FALL.creak) return -2.4 * smooth(shareOf(fall, 0, FALL.creak));
    if (fall < FALL.land) return -2.4 + (FALL.angle + 2.4) * shareOf(fall, FALL.creak, FALL.land - FALL.creak) ** 2.5;
    return FALL.angle - 6 * arch(shareOf(fall, FALL.land, 0.24)) - 2 * arch(shareOf(fall, FALL.land + 0.24, 0.16));
  }

  // Now and then somebody looks out from behind the tree.
  drawSquirrelAtHome() {
    const out = smooth(shareOf(this.time % 9, 5, 0.25)) - smooth(shareOf(this.time % 9, 7.2, 0.2));
    if (out > 0) this.painter.stamp(this.squirrel, TRUNK.x - 3 + out * 9, 48);
  }

  drawSquirrelRun() {
    const run = shareOf(this.fall, 0.3, 1.5);
    if (run < 1) this.painter.stamp(this.squirrel, TRUNK.x + 8 + run * 130, 92 - Math.abs(Math.sin(run * 20)) * 7);
  }

  drawCart(walked, jolt) {
    const { painter } = this;
    const isRolling = walked > 0 && walked < 1;
    const bump = isRolling ? Math.abs(Math.sin(walked * 26)) * 0.8 : 0;
    const top = CART.y - 19 - bump + jolt;
    painter.rect(CART.x - 16, CART.y, 34, 2, 'rgba(30, 12, 48, 0.3)');
    const shown = this.stillThere(Math.min(this.logs, PILE.length));
    for (let i = 0; i < shown; i += 1) painter.stamp(this.logEnd, CART.x - 5 + PILE[i][0], CART.y - 20 - PILE[i][1] - bump + this.cartDip + jolt);
    painter.stamp(this.carts[Math.floor(walked * 22) % 2], CART.x - 20, top + this.cartDip * 0.6);
  }

  drawFlying({ time, from, to }) {
    if (time < 0) return;
    const share = time / LOG_FLIGHT;
    const x = from.x + (to.x - from.x) * share;
    const y = from.y + (to.y - from.y) * share - 34 * arch(share);
    this.painter.stamp(this.flyingLogs[3 - (Math.floor(share * 9) % 4)], x - 6, y - 6);
  }

  // The axe goes back over the shoulder, comes down, stops in the wood, and comes back slowly.
  drawForester(walked, jolt) {
    const { painter, swing, look } = this;
    const { y } = FORESTER;
    drawShadow(painter, FORESTER.x, y, 8);
    if (swing !== null && swing < this.swingEnd - BLOW_TIMES.back * 0.55) {
      let pose = 'hit';
      if (swing < BLOW_TIMES.up + 0.045) pose = 'back';
      else if (swing < BLOW_TIMES.over + 0.02) pose = 'over';
      const isHit = pose === 'hit';
      const lean = isHit ? 2 : { back: -1.6, over: 0 }[pose];
      stampLeaning(painter, this.poses[pose], FORESTER.x + (isHit ? 2 : 0), y, { lean, sink: isHit ? 1 : 0 });
      if (isHit && swing < BLOW_TIMES.strike + 0.05) painter.stamp(this.swoosh, FORESTER.x + 3 - SPRITE.footX, y - SPRITE.footY);
      return;
    }
    const isWalking = walked > 0 && walked < 1;
    const distance = walked * TREE_GAP * 0.55;
    const isGlad = this.fall !== null && this.fall > FALL.land + 0.1 && !isWalking;
    const pose = { ...STANDING, legs: isWalking ? walkingLegs(distance) : 'stand', smiling: isGlad, mouthOpen: this.host.isTalking && isMouthOpen(this.time), eyesClosed: this.time % 7 < BLINK_LENGTH };
    const back = swing === null ? 0 : 1 - shareOf(swing, this.swingEnd - BLOW_TIMES.back * 0.55, BLOW_TIMES.back * 0.55);
    const breath = this.isPlaying ? 0.35 * (1 - Math.cos(this.time * 3)) : 0;
    stampLeaning(painter, personSprite(look, pose, false, 1), FORESTER.x + smooth(back) * 2, y + jolt, { lean: smooth(back) * 1.6, sink: isWalking ? walkingSink(distance) : breath * 0.5 });
  }

  drawBar() {
    const { painter, zone, barHit } = this;
    const { x, width, height } = CHOP_BAR;
    const y = CHOP_BAR.y + (1 - overshoot(this.barShown)) * 16;
    const { green, plaster, gold, red } = PALETTE;
    const isFresh = barHit !== null && barHit.time < 0.22;
    const isMiss = isFresh && barHit.points === 0;
    const shiver = isMiss && !wantsLessMotion.matches ? Math.sin(barHit.time * 70) * 1.4 : 0;
    const left = x + shiver;
    painter.rect(left - 2, y - 1, width + 4, height + 2, OUTLINE);
    painter.rect(left - 1, y - 2, width + 2, height + 4, OUTLINE);
    painter.rect(left, y, width, height, plaster[1]);
    painter.rect(left, y, width, 1, plaster[2]);
    painter.rect(left, y + height - 1, width, 1, plaster[0]);
    const middle = zone.width * ZONE.perfect;
    const isLit = isFresh && barHit.points > 0 && barHit.time < 0.09;
    painter.rect(left + this.zoneFrom, y, zone.width, height, isLit ? '#ffffff' : green[3]);
    painter.rect(left + this.zoneFrom, y, zone.width, 1, green[4]);
    painter.rect(left + this.zoneFrom + (zone.width - middle) / 2, y, middle, height, isLit ? '#ffffff' : gold[4]);
    const marker = left + this.marker;
    const grow = this.isMarkerFree ? 0 : 1;
    painter.rect(marker - 2, y - 4 - grow, 4, height + 8 + grow * 2, OUTLINE);
    painter.rect(marker - 1, y - 3 - grow, 2, height + 6 + grow * 2, isMiss ? red[3] : '#ffffff');
  }
}
