// The royal carriage, its horses and whoever sits in it, see journey.js. Everything is drawn facing right in the squares of the hall,
// and everything that turns or steps follows the way that the carriage has gone: a wheel turns as fast as the road runs, and a
// hoof that stands on the road stays where it is.
const ROAD_GROUND = 101; // the row on which the near wheels stand
const REAR_WHEEL = { x: 34, radius: 9 };
const FRONT_WHEEL = { x: 66, radius: 7 };
const WHEEL_TURNS = 14; // drawings from one spoke to the next one
const WHEEL_SPOKES = 6;
const CARRIAGE_BOX = { left: 10, top: 38, width: 84, height: 66 };
const RIM = 78; // the upper edge of the carriage: below it nobody is seen
const CARRIAGE_SEATS = { king: { x: 41, y: 93 }, guest: { x: 57, y: 88 }, box: { x: 75, y: 84 } };
const STRIDE = { length: 20, still: 0.3, lift: 3 }; // squares for a whole step of all four legs at full speed; a slow horse makes smaller ones
const BOUNCE = { height: 0.55, wave: 27, small: 0.25, smallWave: 11 };
const HORSE_BOX = { width: 46, height: 44, x: 20, floor: 40 }; // where the middle of the horse and the ground are in its drawing
const HORSES = { near: { x: 95, y: 103 }, far: { x: 101, y: 98 } };

const BROKEN_DROP = 4; // so much lower the carriage sits without its rear wheel
const LAMP_PLACE = { x: 68, y: 67 };

// Soft light in three steps, in squares.
function drawRoadGlow(painter, x, y, radius, strength, color = '255, 210, 120') {
  [[1, 0.09], [0.64, 0.12], [0.36, 0.2]].forEach(([share, alpha]) => {
    const reach = Math.round(radius * share);
    for (let row = -reach; row <= reach; row += 1) {
      const half = Math.round(Math.sqrt((reach + 0.4) ** 2 - row * row));
      painter.rect(x - half, y + row, half * 2, 1, `rgba(${color}, ${alpha * strength})`);
    }
  });
}

const roadLayer = ({ left, top, width, height }, draw) => {
  const layer = new PixelLayer(width, height);
  layer.context.translate(-left, -top);
  draw(layer);
  return layer;
};

// A part that gets one outline around everything. Its brush knows the places of the picture.
const outlinedPart = (box, draw) => {
  const layer = new PixelLayer(box.width, box.height);
  layer.outlined((part) => {
    part.context.translate(-box.left, -box.top);
    draw(part);
    part.context.setTransform(1, 0, 0, 1, 0, 0);
  });
  return layer;
};

// ---- the wheels
function drawCarriageWheel(radius, turn) {
  const { gold, red } = PALETTE;
  const size = radius * 2 + 3;
  const middle = radius + 1;
  const wheel = new PixelLayer(size, size);
  const spin = ((turn / WHEEL_TURNS) * 2 * Math.PI) / WHEEL_SPOKES;
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const [dx, dy] = [x - middle, y - middle];
      const distance = Math.hypot(dx, dy);
      const isLit = dx + dy < 0;
      if (distance <= radius + 0.6 && distance > radius - 0.5) wheel.dot(x, y, OUTLINE);
      else if (distance <= radius - 0.5 && distance > radius - 2.1) wheel.dot(x, y, isLit ? gold[3] : gold[2]);
    }
  }
  for (let i = 0; i < WHEEL_SPOKES; i += 1) {
    const angle = spin + (i * 2 * Math.PI) / WHEEL_SPOKES;
    wheel.line(middle, middle, Math.round(middle + Math.cos(angle) * (radius - 2)), Math.round(middle + Math.sin(angle) * (radius - 2)), red[3]);
  }
  wheel.rect(middle - 1, middle - 1, 3, 3, gold[3]);
  wheel.dot(middle - 1, middle - 1, gold[4]);
  wheel.dot(middle + 1, middle + 1, gold[1]);
  return wheel;
}

// ---- the carriage itself, in two parts: what is behind the people and what is in front of them
const tubRim = (x) => Math.round(x < 30 ? 71 : x < 36 ? 71 + ((x - 29) / 7) * 7 : x < 62 ? RIM : Math.max(73, RIM - (x - 61)));
const tubFloor = (x) => Math.round(90 - 9 * Math.abs((x - 47) / 24) ** 3.2);

function drawCarriageBack(part) {
  const { black, purple, gold, wood } = PALETTE;
  [[17, 70, 5], [19, 66, 6], [23, 63, 6], [27, 62, 5]].forEach(([x, y, width], i) => { // the hood is folded back
    part.rect(x, y, width, 80 - y, black[i % 2 ? 2 : 1]);
    part.rect(x, y, 1, 80 - y, black[3]);
  });
  part.rect(29, 65, 6, 15, purple[2]); // the cushion behind the king
  part.rect(29, 65, 2, 15, purple[3]);
  part.rect(29, 64, 6, 1, gold[3]);
  part.rect(62, 71, 5, 9, purple[1]);
  part.rect(69, 79, 12, 2, wood[2]); // where the coachman sits
  part.rect(69, 79, 12, 1, wood[3]);
}

function drawCarriageFront(part) {
  const { red, gold, wood } = PALETTE;
  for (let x = 23; x <= 71; x += 1) {
    const top = tubRim(x);
    const bottom = tubFloor(x);
    for (let y = top; y < bottom; y += 1) {
      const down = (y - top) / Math.max(1, bottom - top);
      part.dot(x, y, toneAt(red, 0.74 - down * 0.42 - (x > 58 ? 0.1 : 0), x, y, 0.5));
    }
    part.dot(x, top, gold[4]);
    part.dot(x, top + 1, gold[2]);
    part.dot(x, bottom - 1, gold[2]);
  }
  part.rect(40, 81, 1, 8, red[1]); // the door with the crown
  part.rect(56, 81, 1, 8, red[1]);
  part.rect(41, 81, 1, 8, red[3]);
  part.map(['g..g..g', 'gg.g.gg', 'ggggggg', 'gGGGGGg'], { g: gold[3], G: gold[2] }, 45, 82);
  part.rect(54, 84, 1, 2, gold[4]);
  part.line(80, 81, 85, 77, wood[3]); // where he puts his feet
  part.line(80, 82, 85, 78, wood[2]);
  part.line(72, 81, 70, 90, wood[2]);
}

function drawCarriageFrame(part) {
  const { wood, gold } = PALETTE;
  part.rect(33, 91, 35, 2, wood[2]);
  part.rect(33, 91, 35, 1, wood[3]);
  [[24, 1], [70, -1]].forEach(([x, side]) => { // the springs
    part.line(x, 82, x - side * 3, 87, gold[2]);
    part.line(x - side * 3, 87, x + side * 2, 92, gold[1]);
  });
}

// ---- a horse: the body is one drawing, the neck nods, and the legs are drawn anew in every frame
const HORSE_COATS = {
  white: { coat: ['#8e86a8', '#b9b3cd', '#dcd8e6', '#f6f3f4', '#ffffff'], mane: ['#8a6a62', '#c08a62', '#e8c288'] },
  brown: { coat: PALETTE.brown, mane: [PALETTE.black[0], PALETTE.brown[0], PALETTE.brown[1]] },
};
const HORSE_HEAD = [
  '........c.......', '.......cc.c.....', '.....Mmccccc....', '....Mmccccccc...', '....Mmcccecccc..', '...Mmmcccccrccc.', '...Mmcccccbrcccc',
  '..Mmmccccbbrcccn', '..Mmccccbb.rbbcc', '.Mmmccccb...bbb.', '.Mmccccb........', 'Mmmccccb........', 'Mmcccccb........', 'mmcccccbb.......',
  'mGcccccbb.......', 'cRGccccbb.......', 'ccRGcccbb.......', '.ccRGGcb........', '..ccRRGG........',
];

function drawHorseBody(layer, { coat, mane }) {
  const { red, gold } = PALETTE;
  [[-11, -20, 3], [-13, -19, 3], [-14, -18, 3], [-15, -16, 3], [-15, -13, 3], [-15, -10, 3], [-14, -7, 2]].forEach(([x, y, wide], i) => { // the tail
    layer.rect(x, y, wide, 3, mane[1]);
    layer.rect(x, y, 1, 3, mane[i % 2 ? 2 : 1]);
  });
  layer.blob(-6, -16, 6, 5.8, coat, 0.02);
  layer.blob(0, -15.5, 8, 5, coat, 0.02);
  layer.blob(6, -16.5, 5.4, 6, coat, 0.02);
  layer.rect(-3, -21, 6, 6, red[2]); // the royal blanket
  layer.rect(-3, -21, 2, 6, red[3]);
  layer.rect(-3, -15, 6, 1, gold[3]);
}

function drawHorseHead(layer, { coat, mane }) {
  const { red, gold, brown } = PALETTE;
  layer.map(HORSE_HEAD, { c: coat[3], b: coat[2], M: mane[2], m: mane[1], e: OUTLINE, r: brown[1], n: coat[0], G: gold[3], R: red[2] }, 2, -32);
  layer.rect(8, -33, 1, 2, gold[3]);
  layer.rect(7, -36, 2, 3, red[3]); // a feather, because it is a king's horse
}

const HORSE_AREA = { left: -HORSE_BOX.x, top: -HORSE_BOX.floor, width: HORSE_BOX.width, height: HORSE_BOX.height };

function buildHorse(colors) {
  const parts = [[(layer) => drawHorseBody(layer, colors), 'body'], [(layer) => drawHorseHead(layer, colors), 'head']];
  const finished = outlinedPart(HORSE_AREA, (layer) => parts.forEach(([draw]) => draw(layer)));
  return splitDrawing(finished, parts.map(([draw, name]) => [roadLayer(HORSE_AREA, draw), name]), 'body');
}

// The legs that meet at a corner of the horse go together: the near one in front with the far one behind.
const HORSE_LEGS = [
  { x: -6, bend: -1.6, phase: 0, isFar: true }, { x: 6, bend: 1.4, phase: 0.5, isFar: true },
  { x: -7, bend: -1.6, phase: 0.5 }, { x: 5, bend: 1.4, phase: 0 },
];

// Where a hoof is: half of the time it stands on the road and goes back with it, then it swings to the front.
function hoofAt(phase, reach) {
  const share = phase % 1;
  if (share < 0.5) return { x: reach * (1 - share * 4), lift: 0 };
  const swing = (share - 0.5) * 2;
  return { x: reach * (smooth(swing) * 2 - 1), lift: arch(swing) };
}

function drawHorseLegs(layer, { coat }, { phase, size }) {
  const { context } = layer;
  context.setTransform(1, 0, 0, 1, 0, 0);
  layer.clear();
  context.translate(HORSE_BOX.x, HORSE_BOX.floor);
  const reach = (STRIDE.length / 4) * size;
  const strokes = HORSE_LEGS.map(({ x, bend, phase: own, isFar }) => {
    const hoof = hoofAt(phase + own, reach);
    const foot = { x: Math.round(x + hoof.x), y: Math.round(-1 - hoof.lift * STRIDE.lift * size) };
    const knee = { x: Math.round(x + hoof.x * 0.45 + bend * hoof.lift * 1.6 + bend * 0.2), y: Math.round((foot.y - 12) / 2) };
    return { hip: { x, y: -12 }, knee, foot, isFar };
  });
  const drawLeg = ({ hip, knee, foot, isFar }, extra, colors) => {
    const [upper, lower, hoof] = colors;
    const thick = (from, to, width, color) => {
      const steps = Math.max(1, Math.abs(to.y - from.y));
      for (let i = 0; i <= steps; i += 1) layer.rect(Math.round(from.x + ((to.x - from.x) * i) / steps) - extra, Math.round(from.y + ((to.y - from.y) * i) / steps) - extra, width + extra * 2, 1 + extra * 2, color);
    };
    thick(hip, knee, isFar ? 2 : 3, upper);
    thick(knee, foot, 2, lower);
    layer.rect(foot.x - extra, foot.y - extra, 3 + extra, 1 + extra * 2, hoof);
  };
  const dark = [OUTLINE, OUTLINE, OUTLINE];
  strokes.forEach((stroke) => {
    drawLeg(stroke, 1, dark);
    drawLeg(stroke, 0, stroke.isFar ? [coat[1], coat[1], PALETTE.brown[0]] : [coat[2], coat[3], PALETTE.brown[1]]);
  });
}

// ---- what can lie behind or in the carriage besides people: rows of squares, and where their lower left corner is
const CARRIAGE_INK = {
  k: OUTLINE, W: '#ffffff', w: PALETTE.white[2], v: PALETTE.white[1], o: PALETTE.orange[3], O: PALETTE.orange[2],
  t: PALETTE.wood[3], T: PALETTE.wood[4], u: PALETTE.wood[2], U: PALETTE.wood[1], s: PALETTE.stone[3], d: PALETTE.stone[2],
  g: PALETTE.gold[3], G: PALETTE.gold[4], y: PALETTE.gold[2], r: PALETTE.red[3], R: PALETTE.red[2], b: PALETTE.blue[3], B: PALETTE.blue[2], c: PALETTE.blue[4],
  n: PALETTE.green[3], N: PALETTE.green[2], e: PALETTE.brown[2], E: PALETTE.brown[3], p: PALETTE.plaster[4], P: PALETTE.plaster[2],
};
const CARRIAGE_THINGS = {}; // name -> { rows, x, y, isInFront }, the journeys add theirs
const LUGGAGE_AREA = { left: 0, top: 20, width: 84, height: 74 };

class RoyalCarriage {
  constructor(game) {
    this.game = game;
    this.way = 0; // squares since the castle
    this.step = 0; // whole strides since then
    this.speed = 0; // from 0 to 1
    this.time = 0;
    this.horseCount = 2;
    this.aboard = []; // { look } for whoever sits opposite the king, or { thing }
    this.coachman = null; // his look
    this.isCoachmanTalking = false;
    this.isCoachmanTurned = false; // he looks back to the king
    this.brokenWheel = false; // the rear one is off
    this.lamps = 0; // from 0 to 1
    this.legs = new PixelLayer(HORSE_BOX.width, HORSE_BOX.height);
    this.things = new Map();
  }

  // Everything is drawn once, when the king sets off.
  build() {
    if (this.back) return;
    this.back = outlinedPart(CARRIAGE_BOX, drawCarriageBack);
    this.front = outlinedPart(CARRIAGE_BOX, drawCarriageFront);
    this.frame = outlinedPart(CARRIAGE_BOX, drawCarriageFrame);
    const turnsOf = ({ radius }) => Array.from({ length: WHEEL_TURNS }, (_, turn) => drawCarriageWheel(radius, turn));
    this.wheels = [[REAR_WHEEL, turnsOf(REAR_WHEEL)], [FRONT_WHEEL, turnsOf(FRONT_WHEEL)]];
    this.horses = { near: { ...HORSES.near, colors: HORSE_COATS.white, parts: buildHorse(HORSE_COATS.white) }, far: { ...HORSES.far, colors: HORSE_COATS.brown, parts: buildHorse(HORSE_COATS.brown) } };
  }

  // The size of a step grows with the speed, so slow horses do not slide.
  get strideSize() {
    return STRIDE.still + (1 - STRIDE.still) * this.speed;
  }

  // "squares" is how far the road has gone in this frame, "speed" how fast it is, from 0 to 1.
  roll(squares, speed, delta) {
    this.time += delta;
    this.speed = speed;
    this.way += squares;
    this.step += squares / (STRIDE.length * this.strideSize);
  }

  get bounce() {
    if (wantsLessMotion.matches) return 0;
    const wave = (length) => Math.sin((this.way / length) * 2 * Math.PI);
    return this.speed * (BOUNCE.height * wave(BOUNCE.wave) + BOUNCE.small * wave(BOUNCE.smallWave));
  }

  thingLayer(name) {
    if (!this.things.has(name)) {
      const { rows, x, y } = CARRIAGE_THINGS[name];
      this.things.set(name, outlinedPart(LUGGAGE_AREA, (part) => part.map(rows, CARRIAGE_INK, x, y - rows.length)));
    }
    return this.things.get(name);
  }

  drawThings(painter, wanted, lift) {
    this.aboard.filter(({ thing }) => thing && Boolean(CARRIAGE_THINGS[thing].isInFront) === wanted).forEach(({ thing }) => painter.stamp(this.thingLayer(thing), LUGGAGE_AREA.left, LUGGAGE_AREA.top - lift));
  }

  drawWheels(painter) {
    const wheels = this.brokenWheel ? this.wheels.slice(1) : this.wheels;
    wheels.forEach(([{ x, radius }, turns]) => {
      const spokeWay = (2 * Math.PI * radius) / WHEEL_SPOKES; // squares of road from one spoke to the next one
      const turn = Math.floor((((this.way / spokeWay) % 1) + 1) * WHEEL_TURNS) % WHEEL_TURNS;
      painter.stamp(turns[turn], x - radius - 1, ROAD_GROUND - radius * 2 - 1);
    });
  }

  drawHorse(painter, { x, y, colors, parts }, shift) {
    const isStill = wantsLessMotion.matches;
    const phase = this.step + shift;
    const trot = isStill ? 0 : this.speed * 0.8 * Math.abs(Math.sin(phase * 2 * Math.PI));
    const calm = 1 - this.speed;
    const nod = isStill ? 0 : this.speed * 0.6 * Math.sin(phase * 4 * Math.PI) + calm * 1.1 * smooth(arch(((this.time + shift * 9) / 5.2) % 1));
    const left = x - HORSE_BOX.x;
    const top = y - HORSE_BOX.floor;
    drawShadow(painter, x + 1, y, 13, 0.28);
    drawHorseLegs(this.legs, colors, { phase, size: this.strideSize });
    painter.stamp(this.legs, left, top);
    painter.stamp(parts.head, left, top - trot + nod);
    painter.stamp(parts.body, left, top - trot);
  }

  drawPerson(painter, look, { x, y }, flipped, lift, isTalking = false) {
    const isBlinking = (this.time + x) % 7 < 0.13;
    const pose = { ...STANDING, eyesClosed: isBlinking || Boolean(look.isAsleep), mouthOpen: isTalking && Math.floor(this.time / 0.13) % 2 === 0 };
    const { body, head } = personSprite(look, pose, flipped, this.game.levels.bread);
    const left = x - SPRITE.footX;
    const top = y - SPRITE.footY - lift;
    const breath = wantsLessMotion.matches ? 0 : 0.35 * Math.sin(this.time * 1.4 + x);
    painter.stamp(body, left, top);
    painter.stamp(head, left, top + (look.isAsleep ? 2 + breath : breath * 0.6));
  }

  drawKing(painter, lift) {
    const { king, levels } = this.game;
    const { x, y } = CARRIAGE_SEATS.king;
    king.draw((layer, left, top) => painter.stamp(layer, left + x - king.x, top + y - king.y - lift), levels);
  }

  drawCoachmanLegs(painter, lift) {
    const { x, y } = CARRIAGE_SEATS.box;
    const { blue, brown } = PALETTE;
    painter.rect(x - 3, y - 7 - lift, 9, 4, OUTLINE);
    painter.rect(x + 4, y - 6 - lift, 4, 7, OUTLINE);
    painter.rect(x - 2, y - 6 - lift, 7, 2, blue[1]);
    painter.rect(x + 5, y - 5 - lift, 2, 3, blue[1]);
    painter.rect(x + 5, y - 2 - lift, 2, 2, brown[1]);
  }

  drawReins(painter, lift) {
    const from = { x: 82, y: 74 - lift };
    const lines = this.horseCount === 1 ? [HORSES.near] : [HORSES.far, HORSES.near];
    lines.forEach(({ x, y }) => {
      const to = { x: x + 13, y: y - 25 };
      for (let i = 0; i <= 24; i += 1) {
        const share = i / 24;
        painter.rect(from.x + (to.x - from.x) * share, from.y + (to.y - from.y) * share + arch(share) * 2.2, 1.4, 0.7, PALETTE.brown[0]);
      }
    });
  }

  // Over the darkness of the evening, so it shines.
  drawLampLight(painter) {
    if (this.lamps === 0) return;
    const { x, y } = LAMP_PLACE;
    drawRoadGlow(painter, x + 1.5, y + 2 - this.bounce, 13, this.lamps);
    painter.rect(x, y - this.bounce, 3, 4, `rgba(255, 233, 150, ${this.lamps})`);
  }

  drawLamp(painter, lift) {
    const { gold, black } = PALETTE;
    const x = LAMP_PLACE.x;
    const y = LAMP_PLACE.y - lift;
    painter.rect(x - 1, y - 1, 5, 7, OUTLINE);
    painter.rect(x, y - 1, 3, 1, gold[2]);
    painter.rect(x, y, 3, 4, this.lamps > 0.3 ? gold[4] : PALETTE.blue[4]);
    painter.rect(x, y + 4, 3, 1, gold[2]);
    painter.rect(x + 1, y + 6, 1, 3, black[1]);
  }

  draw(painter) {
    const lift = this.brokenWheel ? -BROKEN_DROP : this.bounce;
    const place = [CARRIAGE_BOX.left, CARRIAGE_BOX.top - lift];
    const guest = this.aboard.find(({ look }) => look);
    drawShadow(painter, 48, ROAD_GROUND + 0.5, 34, 0.3);
    if (this.horseCount > 1) this.drawHorse(painter, this.horses.far, 0.5);
    this.drawThings(painter, false, lift);
    painter.stamp(this.back, ...place);
    painter.stamp(this.frame, CARRIAGE_BOX.left, CARRIAGE_BOX.top);
    if (guest) this.drawPerson(painter, guest.look, CARRIAGE_SEATS.guest, true, lift, Boolean(guest.isTalking));
    this.drawKing(painter, lift);
    if (this.coachman) {
      this.drawPerson(painter, this.coachman, CARRIAGE_SEATS.box, this.isCoachmanTurned, lift, this.isCoachmanTalking);
      this.drawCoachmanLegs(painter, lift);
    }
    painter.stamp(this.front, ...place);
    this.drawLamp(painter, lift);
    this.drawThings(painter, true, lift);
    this.drawWheels(painter);
    this.drawHorse(painter, this.horses.near, 0);
    if (this.coachman) this.drawReins(painter, lift);
  }
}
