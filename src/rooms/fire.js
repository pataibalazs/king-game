// Trouble in the kingdom, and the king runs himself: the mill burns. This file is read before the other troubles (flood.js,
// robbers.js, dragon.js), so it begins with what all four share. When they come is decided in life/troubles.js.
const NOTE_OPENS = 0.4; // seconds
const CALM_PACE = 0.72; // how fast a trouble goes for those who want less motion
const TROUBLE_BAR = { x: 62, y: 103, width: 50, height: 4 }; // how much is still safe
const TROUBLE_MARKS = { good: 0.4, wonderful: 0.75 }; // from this share on

// ---- the king on his feet. He is drawn like on his throne, only his arms and shoes move.
const KING_SHOES = { stand: [[5, 0], [11, 0]], stride: [[2, 0], [14, 0]], push: [[3, 1], [12, 0]], pass: [[6, 1], [9, 0]], reach: [[5, 0], [13, 1]] };
const NIGHTCAP_ROWS = ['...bbb............', '..WWBbbbb.........', '..WWbBBbbbbb......', '.....bBBbbbbbb....', '....WWWWWWWWWw....'];

// hands: [the one behind, the one in front], squares of a person's drawing (see SPRITE), or null for an arm that hangs down.
function drawActingKing(level, { legs = 'stand', hands = [null, null], eyesClosed = false, mouthOpen = false, nightcap = false }) {
  const { rows, colors } = kingDesign(level);
  const [left, top] = [SPRITE.footX - 9, SPRITE.footY - KING_ROWS.length];
  const headRows = rows.slice(0, KING_HEAD_ROW_COUNT);
  if (nightcap) NIGHTCAP_ROWS.forEach((row, i) => { headRows[i] = row; });
  if (eyesClosed) headRows[7] = headRows[7].replaceAll('E', 'S');
  if (mouthOpen) headRows[12] = '....hHHHHrrHHh....';
  const bodyRows = rows.slice(KING_HEAD_ROW_COUNT, -2).map((row, i) => {
    const hasArms = i >= 2 && i <= 9;
    if (!hasArms) return row;
    const behind = hands[0] ? `...${row[3].replace('p', 'P')}` : row.slice(0, 4);
    const front = hands[1] ? `${row[13].replace('p', 'P')}${row[14].replace(/[wS]/, 'p')}...` : row.slice(13);
    return behind + row.slice(4, 13) + front;
  });
  const ink = { ...colors, B: nightcap ? PALETTE.blue[4] : colors.B, b: nightcap ? PALETTE.blue[3] : colors.b };
  const arm = (layer, [fromX, fromY], [toX, toY]) => {
    const steps = Math.max(Math.abs(toX - fromX), Math.abs(toY - fromY), 1);
    const along = (from, to, paint) => {
      for (let i = Math.round(steps * from); i <= steps * to; i += 1) paint(Math.round(fromX + ((toX - fromX) * i) / steps), Math.round(fromY + ((toY - fromY) * i) / steps));
    };
    along(0.25, 0.8, (x, y) => layer.rect(x - 2, y - 2, 5, 5, colors.p)); // so the sleeve can be seen in front of the robe
    along(0, 0.75, (x, y) => layer.rect(x - 1, y - 1, 3, 3, colors.P));
    along(0, 0.7, (x, y) => layer.rect(x - 1, y - 1, 2, 1, colors.Q));
    along(0.76, 0.84, (x, y) => layer.rect(x - 1, y - 1, 3, 3, colors.W));
    layer.rect(toX - 1, toY - 1, 3, 3, colors.S);
    layer.rect(toX - 1, toY + 1, 3, 1, colors.s);
  };
  const pieces = [
    ['body', (layer) => hands[0] && arm(layer, [left + 3, top + 17], hands[0])],
    ['legs', (layer) => KING_SHOES[legs].forEach(([x, lift]) => {
      layer.rect(left + x, top + 30 - lift, 4, 1, colors.K);
      layer.rect(left + x, top + 31 - lift, 5, 1, colors.K);
    })],
    ['body', (layer) => {
      layer.map(bodyRows, { ...colors, b: PALETTE.brown[1] }, left, top + KING_HEAD_ROW_COUNT);
      if (level >= 4) [[4, 18], [5, 22], [5, 26], [15, 23], [15, 26], [10, 25]].forEach(([x, y]) => layer.dot(left + x, top + y, PALETTE.gold[3]));
    }],
    ['head', (layer) => layer.map(headRows, ink, left, top)],
    ['body', (layer) => hands[1] && arm(layer, [left + 14, top + 17], hands[1])],
  ].map(([part, draw]) => {
    const layer = new PixelLayer(SPRITE.width, SPRITE.height);
    draw(layer);
    return [layer, part];
  });
  const finished = new PixelLayer(SPRITE.width, SPRITE.height);
  finished.outlined((layer) => pieces.forEach(([piece]) => layer.stamp(piece)));
  return splitDrawing(finished, pieces, 'body');
}

// A woollen cap, a mask, and a moustache that gets better from year to year: look.curls is 0, 1 or 2.
function drawRobberFace(layer, look, left, top, eyesClosed) {
  const { black, white } = PALETTE;
  const cap = PALETTE[look.woolCap];
  layer.rect(left + 3, top - 1, 6, 1, cap[3]);
  layer.rect(left + 1, top, 10, 4, cap[2]);
  layer.rect(left + 2, top, 4, 1, cap[3]);
  layer.rect(left + 1, top + 3, 10, 1, cap[4]);
  layer.rect(left + 1, top + 5, 9, 2, black[1]);
  if (!eyesClosed) [5, 8].forEach((x) => layer.dot(left + x, top + 5, white[4]));
  const moustache = [['.mm.mm.'], ['m......m', '.mmmmmm.'], ['m.......m', 'm.......m', '.mmmmmmm.', '..mm.mm..']][look.curls];
  layer.map(moustache, { m: black[1] }, left + [4, 3, 3][look.curls], top + [7, 6, 5][look.curls]);
}

// Somebody whose hands do something. "hands" as above.
function drawActingPerson(look, { legs = 'stand', hands, eyesClosed = false, mouthOpen = false, smiling = false, headTurned = false }) {
  const pose = { ...STANDING, legs, eyesClosed, mouthOpen, smiling };
  const colors = personColors(look, pose);
  const [left, top] = [SPRITE.footX - 6, SPRITE.footY - 24];
  const ink = { ...colors, w: PALETTE.white[3], v: PALETTE.white[1] };
  const stripe = (row) => row.replace(/[LC]/g, 'w').replace(/c/g, 'v');
  const torso = TORSO_ROWS.slice(0, look.skirt ? 7 : 8)
    .map((row, i) => (i < 3 ? row : `..${row.slice(2, 10)}..`)) // without the arms that hang down
    .map((row, i) => (look.striped && i % 2 ? stripe(row) : row));
  const arm = (layer, shoulder, [x, y], color) => {
    [0, 1].forEach((row) => layer.line(shoulder, 37 + row, x, y + row, color));
    const steps = Math.max(Math.abs(x - shoulder), Math.abs(y - 37));
    if (look.striped) for (let i = 1; i < steps; i += 2) layer.rect(Math.round(shoulder + ((x - shoulder) * i) / steps), Math.round(37 + ((y - 37) * i) / steps), 1, 2, ink.w);
    layer.rect(x - 1, y, 3, 2, colors.S);
  };
  const pieces = [
    ['legs', (layer) => drawLegs(layer, look, pose, colors, left, false)],
    ['body', (layer) => {
      arm(layer, 20, hands[0], colors.c);
      layer.map(torso, ink, left, top + 10);
      if (look.tie) layer.map(['r.r', 'rrr', 'r.r'], { r: PALETTE.red[3] }, left + 5, top + 10);
      if (!look.apron) return;
      layer.rect(left + 4, top + 12, 5, 9, PALETTE.white[2]);
      layer.rect(left + 4, top + 12, 2, 9, '#ffffff');
    }],
    ['head', (layer) => {
      drawHead(layer, look, pose, colors, left, top, headTurned);
      if (look.mask) drawRobberFace(layer, look, left, top, eyesClosed);
    }],
    ['body', (layer) => arm(layer, 27, hands[1], colors.C)],
  ].map(([part, draw]) => {
    const layer = new PixelLayer(SPRITE.width, SPRITE.height);
    draw(layer);
    return [layer, part];
  });
  const finished = new PixelLayer(SPRITE.width, SPRITE.height);
  finished.outlined((layer) => pieces.forEach(([piece]) => layer.stamp(piece)));
  return splitDrawing(finished, pieces, 'body');
}

// Everybody is drawn once in every pose, and mirrored for the other side.
const actingKnown = new Map();
function actingParts(who, pose, isFlipped, draw) {
  const key = JSON.stringify([who, pose, isFlipped]);
  if (!actingKnown.has(key)) {
    const parts = isFlipped ? Object.fromEntries(Object.entries(actingParts(who, pose, false, draw)).map(([name, part]) => [name, mirrored(part)])) : draw(who, pose);
    actingKnown.set(key, parts);
  }
  return actingKnown.get(key);
}
const actingKing = (level, pose, isFlipped = false) => actingParts(level, pose, isFlipped, drawActingKing);
const actingPerson = (look, pose, isFlipped = false) => actingParts(look, pose, isFlipped, drawActingPerson);

// ---- flames in three sizes, and the mark that shows where and when: both are needed in more than one trouble.
const BLAZES = [{ width: 8, height: 9 }, { width: 11, height: 15 }, { width: 15, height: 22 }];
const BLAZE_FRAMES = 10;
const drawBlaze = ({ width, height }, frame) => {
  const layer = new PixelLayer(width, height);
  const { gold, orange, red } = PALETTE;
  const colors = [red[2], red[3], orange[3], gold[3], gold[4]];
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const up = 1 - y / height;
      const aside = Math.abs((x + 0.5) / width - 0.5) * 2;
      const heat = 1.3 - up * 1.3 - aside ** 2.4 * (0.45 + up * 0.9) + (flameNoise(x / 3.1, y / 4 + (frame / BLAZE_FRAMES) * 5, 5) - 0.5) * 1.35 * (0.3 + up);
      if (heat > 0.24) layer.dot(x, y, colors[clamp(Math.floor((heat - 0.24) * 5.6), 0, 4)]);
    }
  }
  return layer;
};

// The colours of something that has been in the fire.
function charred(layer) {
  const { black } = PALETTE;
  const burnt = new PixelLayer(layer.width, layer.height);
  burnt.stamp(layer);
  const { context } = burnt;
  context.globalCompositeOperation = 'source-atop';
  for (let y = 0; y < layer.height; y += 1) for (let x = 0; x < layer.width; x += 1) burnt.dot(x, y, black[noiseAt(Math.floor(x / 2), Math.floor(y / 2), 8) > 0.6 ? 2 : 1]);
  return burnt;
}

// Four corners around a target. They close while the right moment comes nearer (from 0 to 1), and turn to gold in it.
function drawCorners(painter, middleX, middleY, closeness, isBest) {
  const half = 7 + (1 - closeness) * 7;
  const color = isBest ? PALETTE.gold[4] : '#ffffff';
  const long = isBest ? 5 : 4;
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sideX, sideY]) => {
    const x = middleX + sideX * half;
    const y = middleY + sideY * half;
    const left = (width) => (sideX < 0 ? x : x - width);
    const top = (height) => (sideY < 0 ? y : y - height);
    painter.rect(left(long + 2) + sideX, top(4) + sideY, long + 2, 4, OUTLINE);
    painter.rect(left(4) + sideX, top(long + 2) + sideY, 4, long + 2, OUTLINE);
    painter.rect(left(long), top(2), long, 2, color);
    painter.rect(left(2), top(long), 2, long, color);
  });
}

// ---- a place with a trouble: a note with one sentence, a short game, and one of three ends. Whoever makes one writes
//   reset()            everything as it is before the game
//   play(delta)        every frame of the game; calls this.end() when it is over
//   safe               how much is not lost, from 0 to 1. The bar shows it.
//   isPerfect          what else a wonderful end needs (optional)
//   drawScene()
class TroublePlace extends GamePlace {
  constructor(name, tools, { rules, startLabel, seconds, spot }) {
    super(name, tools, { rules, startLabel, key: 'gold', spot });
    this.seconds = seconds;
    this.turn = troubles.turnOf(name); // 0 for the first trouble of this kind, 1 for the second one, then it stays at 2
    this.title = this.note.querySelector('.name-text');
    this.guardButton = this.add('button', 'answer refuse guard-button');
    this.guardButton.type = 'button';
    this.guardButton.innerHTML = '<span class="face">Let the guard finish</span>';
    this.guardButton.addEventListener('click', () => this.settle('guard'));
  }

  get kingLevel() {
    return this.game.levels.gold;
  }

  enter() {
    this.turn = troubles.turnOf(this.name);
    this.isPlaying = false;
    this.isSettled = false;
    this.untilFocus = 0;
    this.ending = null; // seconds until the note comes
    this.sparks = [];
    this.tally.hidden = true;
    this.guardButton.hidden = false;
    this.title.textContent = PLACES[this.name].title;
    this.barSafe = 1;
    this.barHit = 0;
    this.round = -1;
    this.newRound();
    this.showNote(this.rules, this.startLabel);
  }

  // Whoever leaves in the middle has called the guard. When only the last picture was still to be seen, the result counts.
  leave() {
    if (this.ending !== null) this.settle(this.result);
    super.leave();
    if (!this.isSettled) troubles.leaveToGuard(this.name);
    this.isSettled = true;
  }

  newRound() {
    this.left = this.seconds;
    this.shown = null; // the second that stands in the tally
    this.reset();
  }

  start() {
    if (this.isSettled) kingdom.places.go('hall');
    else super.start();
  }

  begin() {
    this.newRound();
  }

  get isPerfect() {
    return true;
  }

  get result() {
    const { good, wonderful } = TROUBLE_MARKS;
    if (this.safe >= wonderful && this.isPerfect) return 'wonderful';
    return this.safe >= good ? 'good' : 'bad';
  }

  update(realDelta) {
    const delta = this.paced(realDelta) * (wantsLessMotion.matches ? CALM_PACE : 1);
    super.update(delta);
    this.move_(delta);
    this.giveFocus(realDelta);
  }

  // The button can only be chosen for the keyboard when the note can be seen.
  giveFocus(delta) {
    if (this.untilFocus <= 0) return;
    this.untilFocus -= delta;
    if (this.untilFocus <= 0 && document.activeElement === document.body) this.startButton.focus({ focusVisible: false });
  }

  // The part of a frame that is the same for all of them.
  move_(delta) {
    if (this.isPlaying && this.ending === null) {
      this.left = Math.max(0, this.left - delta);
      this.play(delta);
    }
    this.animate(delta);
    this.barSafe += (this.safe - this.barSafe) * Math.min(1, delta * 7);
    this.barHit = Math.max(0, this.barHit - delta);
    if (this.ending === null) return;
    this.ending -= delta;
    if (this.ending <= 0) this.settle(this.result);
  }

  // "seconds": as long the last picture can be seen before the note comes.
  end(seconds) {
    if (this.ending !== null) return;
    this.ending = seconds;
    this.guardButton.hidden = true;
    this.tally.hidden = true;
  }

  settle(result) {
    if (this.isSettled) return;
    if (result === 'guard') this.finish(); // the last picture is the same, but behind the note
    this.isPlaying = false;
    this.isSettled = true;
    this.ending = null;
    this.guardButton.hidden = true;
    this.tally.hidden = true;
    const { title, words, differences } = troubles.settle(this.name, result);
    this.goods.carry(differences, this.rewardSpot);
    if (result !== 'guard') this.did('trouble', 1);
    if (result === 'wonderful') this.did('troubleWonderful', 1);
    this.title.textContent = title;
    sound.play(result === 'wonderful' ? 'win' : 'news', { volume: 0.45 });
    this.showNote(words, 'To the throne');
    this.untilFocus = NOTE_OPENS;
  }

  // The seconds are counted, and the last five can be heard.
  countSeconds() {
    const seconds = Math.ceil(this.left);
    if (seconds === this.shown) return;
    if (seconds > 0 && seconds <= 5) sound.play('row', { volume: 0.25, tone: 5 - seconds });
    this.shown = seconds;
    this.tally.textContent = countOf(seconds, 'second');
  }

  draw() {
    this.drawScene();
    this.drawSparks();
    if (this.isPlaying) this.drawBar();
  }

  // How much is safe, with two small marks for a good and a wonderful end.
  drawBar() {
    const { painter } = this;
    const { x, y, width, height } = TROUBLE_BAR;
    const { green, gold, red, plaster } = PALETTE;
    const shiver = this.barHit > 0 && !wantsLessMotion.matches ? Math.sin(this.barHit * 70) * 3 * this.barHit : 0;
    const left = x + shiver;
    const ramp = [red, gold, green][Number(this.barSafe >= TROUBLE_MARKS.good) + Number(this.barSafe >= TROUBLE_MARKS.wonderful)];
    const filled = Math.round(this.barSafe * width);
    painter.rect(left - 2, y - 1, width + 4, height + 2, OUTLINE);
    painter.rect(left - 1, y - 2, width + 2, height + 4, OUTLINE);
    painter.rect(left, y, width, height, plaster[1]);
    painter.rect(left, y + height - 1, width, 1, plaster[0]);
    painter.rect(left, y, filled, height, ramp[3]);
    painter.rect(left, y, filled, 1, ramp[4]);
    painter.rect(left, y + height - 1, filled, 1, ramp[2]);
    Object.values(TROUBLE_MARKS).forEach((mark) => painter.rect(left + Math.round(mark * width), y - 1, 1, height + 2, OUTLINE));
  }
}

// ---- fire at the mill. People pass buckets, the king throws the water into the burning windows. The nearer a throw is
// to the moment when the bucket arrives, the more water is in it. A cat on the roof has to be hit as well: it hates
// water, and jumps into the cloth that is held under it.
Object.assign(PLACES, { fire: { title: 'The mill burns!', light: { x: 104, y: 60 } } });
Object.assign(BACKGROUND, { fire: { 'music-day': 0.1, kitchen: 0.6 } });
{
  const MILL = { x: 104, base: 93, top: 35, wide: 24, narrow: 13, hub: 29 };
  const FIRE_WINDOWS = [{ x: 104, y: 47 }, { x: 95, y: 62 }, { x: 113, y: 62 }, { x: 91, y: 78 }, { x: 117, y: 78 }]; // their middles
  const FIRE_KING = { x: 64, y: 97 };
  const FIRE_LINE = [{ x: 19, y: 96 }, { x: 33, y: 96 }, { x: 47, y: 96 }]; // from the well to the king
  const WELL = { x: 2, y: 97 };
  const CLOTH = { x: 142, y: 86, side: 14 };
  const REACH = 7; // squares, so far away from a hand to the next
  const FIRE_SECONDS = 32;
  const HALF_BEAT = 0.5; // seconds, a bucket is carried from one side to the other
  const PERFECT = { before: 0.16, after: 0.24 }; // seconds around the moment when the king gets a bucket
  const THROW = { back: 0.08, out: 0.16, toss: 0.4, end: 0.56 }; // seconds
  const WATER_FLIGHT = 0.34;
  const EMBER_FLIGHT = 0.7;
  const HEAT = { most: 3, start: [1.5, 1.1], spark: 0.8, grows: [0.17, 0.2, 0.23], jumps: [4.6, 4, 3.5] }; // by the turn
  const WATER = { plain: 1.35, perfect: 2.4, near: 13, nearShare: 0.3 };
  const DAMAGE = 0.0095; // per second and heat
  const CAT_TIMES = [[6], [5, 13], [4, 10, 17]]; // seconds until each cat looks out, by the turn
  const HOLDERS = [
    { hair: 'orange', top: 'blue', legs: 'brown', hat: 'cap', capColor: 'green' }, { hair: 'black', skin: 'umber', top: 'gold', legs: 'black', beard: 'black' },
  ];
  const PASSERS = [
    { hair: 'brown', top: 'green', legs: 'brown', hat: 'cap', capColor: 'red' }, { hair: 'gold', top: 'purple', skirt: true, apron: true, hat: 'scarf', scarf: 'white' },
    { hair: 'white', skin: 'tan', top: 'orange', legs: 'blue', beard: 'white' },
  ];

  // ---- still things
  const halfOfMill = (y) => MILL.narrow + ((y - MILL.top) / (MILL.base - MILL.top)) * (MILL.wide - MILL.narrow);
  const meadowTop = (x) => Math.round(76 - 1.5 * Math.sin(x / 17) - Math.max(0, 1 - ((x - MILL.x) / 58) ** 2) * 7);

  const drawFireFar = (layer) => {
    const { grass, gold, blue, leaf } = PALETTE;
    const stops = [blue[3], blue[4], '#cfeef2', '#f9f0cf', '#ffe0a6'];
    for (let y = -CEILING_HEIGHT; y < 80; y += 1) for (let x = 0; x < VIEW.width; x += 1) layer.dot(x, y, toneAt(stops, (y + 6) / 76, x, y, 1));
    [[30, 14], [150, 22], [186, 9]].forEach(([x, y]) => layer.stamp(drawCloud(), x, y));
    for (let x = 0; x < VIEW.width; x += 1) {
      const far = Math.round(58 - 4 * Math.sin(x / 26 + 0.6));
      const near = Math.round(67 - 3 * Math.sin(x / 34 + 3.4));
      layer.rect(x, far, 1, 80 - far, grass[3]);
      layer.rect(x, near, 1, 84 - near, grass[2]);
    }
    // the castle, the town, and a field of wheat
    drawFarTower(layer, 40, 57, 12, FAR.blue);
    drawFarTower(layer, 58, 58, 12, FAR.blue);
    layer.rect(41, 48, 17, 10, FAR.wall[3]);
    for (let x = 42; x < 57; x += 3) layer.rect(x, 47, 2, 1, FAR.wall[3]);
    drawFarTower(layer, 49, 57, 18, FAR.red);
    [[28, 60, 'red'], [70, 60, 'red'], [77, 62, 'blue'], [34, 63, 'blue'], [160, 61, 'red'], [168, 60, 'blue']].forEach(([x, base, roof]) => {
      layer.rect(x - 3, base - 4, 7, 4, FAR.wall[3]);
      layer.rect(x + 2, base - 4, 2, 4, FAR.wall[2]);
      layer.rect(x - 3, base - 5, 7, 1, FAR[roof][2]);
      layer.rect(x - 2, base - 6, 5, 1, FAR[roof][3]);
      layer.rect(x - 1, base - 7, 3, 1, FAR[roof][3]);
    });
    for (let x = 150; x < VIEW.width; x += 1) {
      const top = Math.round(66 - (x - 150) * 0.03 + 0.8 * Math.sin(x / 5));
      for (let y = top; y < 78; y += 1) layer.dot(x, y, gold[noiseAt(x, y, 3) > 0.7 ? 4 : 2 + ((x + Math.floor(y / 3)) % 2)]);
    }
    [[182, 62, 7], [193, 60, 9], [204, 63, 7], [2, 62, 8]].forEach(([x, y, radius]) => {
      layer.rect(x - 1, y + 3, 2, 9, PALETTE.wood[1]);
      layer.blob(x, y, radius, radius * 0.9, leaf, 0);
    });
  };

  const drawFireGround = (layer) => {
    const { grass, dirt, plaster, leaf, wood, red, stone, blue, gold } = PALETTE;
    const meadow = [grass[2], mixColors(grass[2], grass[3], 0.45), grass[3]];
    const path = [mixColors(dirt[3], plaster[1], 0.35), mixColors(dirt[4], plaster[2], 0.45), mixColors(dirt[4], plaster[3], 0.7)];
    for (let x = 0; x < VIEW.width; x += 1) {
      const top = meadowTop(x);
      for (let y = top; y < VIEW.height; y += 1) {
        const middle = 98 - Math.max(0, 1 - Math.abs(x - MILL.x) / 24) * 5;
        const fromPath = Math.abs(y - middle - Math.sin(x / 12)) - 5.5 - Math.sin(x / 7) + Math.max(0, x - 150) * 0.12;
        const isPath = fromPath + ditherAt(x, y) * 2.4 < 0;
        layer.dot(x, y, isPath ? toneAt(path, 0.5 - fromPath * 0.05, x, y, 0.8) : toneAt(meadow, 0.95 - (y - top) * 0.026, x, y, 0.9));
      }
      if (noiseAt(x, 1) > 0.5) layer.rect(x, top - 1 - Math.floor(noiseAt(x, 2) * 2), 1, 3, grass[3]);
    }
    for (let i = 0; i < 54; i += 1) {
      const x = Math.floor(noiseAt(i, 8) * (VIEW.width - 4)) + 1;
      const y = 79 + Math.floor(noiseAt(i, 9) * 32);
      if (y > 90 && y < 105 && x < 160) continue;
      [[0, 2], [1, 3], [3, 2]].forEach(([left, height]) => layer.rect(x + left, y - height, 1, height, i % 2 ? leaf[2] : leaf[3]));
      if (i % 4 === 0) { layer.rect(x + 5, y - 2, 2, 2, i % 8 ? '#ffffff' : red[4]); layer.dot(x + 5, y, leaf[1]); }
    }
    // sacks of flour that were saved already, a cart wheel, a fence
    layer.outlined((part) => {
      [172, 186, 200].forEach((x) => part.rect(x, 82, 3, 13, wood[3]));
      [85, 90].forEach((y) => { part.rect(168, y, 40, 2, wood[3]); part.rect(168, y, 40, 1, wood[4]); });
    });
    [[181, 100], [195, 101], [188, 104]].forEach(([x, y]) => layer.outlined((part) => {
      part.blob(x, y - 6, 6, 6, plaster, 0.02);
      part.rect(x - 6, y - 6, 12, 5, plaster[3]);
      part.rect(x + 2, y - 6, 4, 5, plaster[1]);
      part.rect(x - 6, y - 1, 12, 1, plaster[1]);
      part.rect(x - 2, y - 14, 4, 3, plaster[4]);
      part.rect(x - 2, y - 12, 4, 1, wood[2]);
      part.rect(x - 3, y - 6, 1, 3, gold[2]);
      part.rect(x - 4, y - 5, 3, 1, gold[2]);
    }));
    // the well
    layer.outlined((part) => {
      [WELL.x - 9, WELL.x + 8].forEach((x) => part.rect(x, 66, 2, 20, wood[3]));
      part.shape([[WELL.x - 5, 58], [WELL.x + 6, 58], [WELL.x + 13, 67], [WELL.x - 12, 67]], PALETTE.roof, 0.02);
      part.rect(WELL.x - 9, 71, 19, 2, wood[2]);
      part.rect(WELL.x, 72, 1, 10, plaster[1]);
      drawBricks(part, WELL.x - 11, 84, 23, 14, stone);
      part.rect(WELL.x - 12, 82, 25, 3, stone[4]);
      part.rect(WELL.x - 10, 83, 21, 1, blue[2]);
      part.rect(WELL.x - 12, 84, 25, 1, stone[2]);
    });
  };

  const drawMill = (layer) => {
    const { plaster, stone, wood, roof, brown, gold } = PALETTE;
    layer.outlined((part) => {
      for (let y = MILL.top; y < MILL.base; y += 1) {
        const half = halfOfMill(y);
        for (let x = Math.round(-half); x < half; x += 1) {
          const light = 0.86 - Math.abs(x / half + 0.35) * 0.42;
          part.dot(MILL.x + x, y, toneAt(plaster, light, x, y, 0.5));
        }
      }
      for (let i = 0; i < 40; i += 1) {
        const y = MILL.top + 3 + Math.floor(noiseAt(i, 2) * 44);
        const x = Math.round((noiseAt(i, 3) - 0.5) * 1.7 * halfOfMill(y));
        part.rect(MILL.x + x, y, 3, 1, noiseAt(i, 4) > 0.5 ? plaster[1] : plaster[4]);
      }
      // the foot is of stone
      for (let y = 85; y < MILL.base; y += 1) {
        const half = Math.round(halfOfMill(y)) + 1;
        for (let x = -half; x < half; x += 1) {
          const isSeam = (y - 85) % 4 === 3 || (x + half + (Math.floor((y - 85) / 4) % 2 ? 3 : 0)) % 8 === 0;
          part.dot(MILL.x + x, y, isSeam ? stone[1] : stone[x < -half * 0.3 ? 4 : 3]);
        }
      }
      [54, 70].forEach((y) => {
        const half = Math.round(halfOfMill(y)) + 1;
        part.rect(MILL.x - half, y, half * 2, 2, wood[2]);
        part.rect(MILL.x - half, y, half * 2, 1, wood[3]);
      });
      // the cap
      for (let row = 0; row < 19; row += 1) {
        const half = Math.round(Math.sqrt(1 - ((18 - row) / 19.5) ** 2) * 17);
        for (let x = -half; x < half; x += 1) {
          const isEdge = (row + 1) % 4 === 0;
          const shade = 0.8 - Math.abs(x / 17 + 0.3) * 0.5 - (isEdge ? 0.2 : 0);
          part.dot(MILL.x + x, 17 + row, (x + (Math.floor(row / 4) % 2 ? 3 : 0) + 40) % 6 === 0 && !isEdge ? roof[1] : toneAt(roof, shade, x, row, 0.4));
        }
      }
      part.rect(MILL.x - 18, 35, 36, 2, wood[2]);
      part.rect(MILL.x - 18, 35, 36, 1, wood[4]);
      // the door
      part.rect(MILL.x - 5, 80, 10, 13, wood[1]);
      part.rect(MILL.x - 4, 78, 8, 3, wood[1]);
      part.rect(MILL.x - 4, 81, 8, 12, wood[3]);
      part.rect(MILL.x - 3, 79, 6, 2, wood[3]);
      [-2, 1].forEach((x) => part.rect(MILL.x + x, 80, 1, 13, wood[2]));
      part.rect(MILL.x + 2, 86, 1, 2, gold[3]);
    });
    FIRE_WINDOWS.forEach(({ x, y }) => {
      layer.rect(x - 5, y - 6, 10, 12, OUTLINE);
      layer.rect(x - 4, y - 5, 8, 10, wood[3]);
      layer.rect(x - 4, y - 5, 8, 1, wood[4]);
      layer.rect(x - 3, y - 4, 6, 8, brown[0]);
      layer.rect(x - 6, y + 5, 12, 2, OUTLINE);
      layer.rect(x - 5, y + 5, 10, 1, wood[4]);
    });
  };

  // The cross of the sails, turned. After a quarter it looks the same again.
  const SAIL_FRAMES = 18;
  const SAIL_SIZE = 78;
  const drawSails = (frame, isBurnt) => outlinedThing(SAIL_SIZE, SAIL_SIZE, (part) => {
    const { wood, white, plaster, black } = PALETTE;
    const angle = ((frame + 0.5) / SAIL_FRAMES) * (Math.PI / 2);
    const middle = SAIL_SIZE / 2;
    for (let y = 1; y < SAIL_SIZE - 1; y += 1) {
      for (let x = 1; x < SAIL_SIZE - 1; x += 1) {
        const [dx, dy] = [x + 0.5 - middle, y + 0.5 - middle];
        for (let sail = 0; sail < 4; sail += 1) {
          const turn = angle + (sail * Math.PI) / 2;
          const along = dx * Math.cos(turn) + dy * Math.sin(turn);
          const across = dy * Math.cos(turn) - dx * Math.sin(turn);
          if (along < 0 || along > 37) continue;
          if (Math.abs(across) < 1.1) part.dot(x, y, isBurnt ? black[1] : wood[across < 0 ? 3 : 2]);
          else if (along > 9 && across > 0 && across < 8.4) {
            const isFrame = across > 7.3 || along < 10.2 || along > 35.8;
            const isBar = Math.abs(((along - 10) % 6.5) - 3.2) < 0.55;
            if (isBurnt && !isFrame && (!isBar || noiseAt(Math.floor(along / 6.5), sail, 5) > 0.7)) continue;
            let color = noiseAt(Math.floor(along), Math.floor(across), sail) > 0.86 ? white[2] : plaster[4];
            if (isFrame || isBar) color = isBurnt ? black[1] : wood[isFrame ? 3 : 4];
            part.dot(x, y, color);
          }
        }
      }
    }
  });

  // ---- fire and water
  // The wall over a window gets black, in three steps.
  const drawSoot = (stage) => {
    const layer = new PixelLayer(22, 26);
    const { black } = PALETTE;
    for (let y = 0; y < 26; y += 1) {
      for (let x = 0; x < 22; x += 1) {
        const up = (24 - y) / (9 + stage * 6);
        const aside = Math.abs(x + 0.5 - 11) / (4 + stage * 1.6);
        const depth = 1.1 - up ** 1.4 - aside ** 2 * 0.9 + (noiseAt(Math.floor(x / 2), Math.floor(y / 2), stage) - 0.5) * 0.5 + ditherAt(x, y) * 0.35;
        if (depth > 0.15) layer.dot(x, y, depth > 0.72 ? black[0] : black[1]);
      }
    }
    return layer;
  };

  const drawBucketTurned = (turn, isFull) => outlinedThing(13, 13, (part) => {
    const { wood, stone, blue } = PALETTE;
    const angle = (turn / 8) * Math.PI * 2;
    const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
    for (let y = 1; y < 12; y += 1) {
      for (let x = 1; x < 12; x += 1) {
        const [dx, dy] = [x - 6, y - 6];
        const across = dx * cos + dy * sin;
        const down = dy * cos - dx * sin;
        if (down < -4.2 || down > 4.4 || Math.abs(across) > 4.4 - (down + 4) * 0.13) continue;
        let color = wood[across < -1 ? 4 : across > 2 ? 2 : 3];
        if (Math.abs(down - 0.6) < 0.6) color = stone[across > 2 ? 1 : 3];
        if (down < -2.9) color = isFull ? blue[across < 0 ? 4 : 3] : PALETTE.brown[0];
        part.dot(x, y, color);
      }
    }
  });

  // ---- the cat
  const CAT_COLORS = { w: PALETTE.white[3], v: PALETTE.white[1], o: PALETTE.orange[3], q: PALETTE.orange[2], e: OUTLINE, p: PALETTE.rose[3], b: PALETTE.blue[3] };
  const ROOF_CAT = {
    walk: [
      ['o............', 'o.......o..o.', '.o......oowo.', '.o......owwww', '.oowwoooowewe', '..wwwoooowwpw', '..wwwwooowww.', '..wwwwwwwwv..', '..w.v...w.v..', '.w..v..w...v.'],
      ['.o...........', '.o......o..o.', '.o......oowo.', '.o......owwww', '..owwoooowewe', '..wwwoooowwpw', '..wwwwooowww.', '..wwwwwwwwv..', '...wv....wv..', '...wv....wv..'],
    ],
    look: ['.............', '........o..o.', 'o.......oowo.', 'o.......owwww', '.o.wwooo.wewe', '.owwwooooowpw', '..wwwwooowwww', '..wwwwwwwwvww', '..wwww....vw.', '..ww.........'],
    jump: ['.........o..o', 'oo.......oowo', '..o......owww', '...owwooowewe', '....wwoooowpw', '....wwwwwwww.', '...ww....wwww', '..ww.......ww', '.w...........'],
    sit: ['.o..o....', '.oowo....', '.owwww...', '.eweww..o', '.wpwwwo.o', '..wwwooo.', '..wwwooo.', '..wwwwoo.', '..wvwvww.'],
  };
  const catPicture = (rows) => outlinedThing(rows[0].length + 2, rows.length + 2, (part) => part.map(rows, CAT_COLORS, 1, 1));

  const drawCloth = (dip) => outlinedThing(24, 14, (part) => {
    const { red, white } = PALETTE;
    for (let x = 1; x < 23; x += 1) {
      const low = Math.round(arch((x - 0.5) / 22) * dip);
      const color = Math.floor((x - 1) / 4) % 2 ? red[3] : white[3];
      part.rect(x, 2 + low, 1, 3, color);
      part.rect(x, 4 + low, 1, 1, Math.floor((x - 1) / 4) % 2 ? red[2] : white[1]);
    }
  });

  ROOMS.fire = class FirePlace extends TroublePlace {
    constructor(tools) {
      super('fire', tools, {
        rules: 'Tap a burning window, best in the very moment when a bucket arrives!', startLabel: 'Give me a bucket', seconds: FIRE_SECONDS, spot: { x: FIRE_KING.x, y: FIRE_KING.y - 16 },
      });
      this.far = buildScene(drawFireFar, true, 0.4);
      this.ground = buildScene(drawFireGround, true, 0.3);
      this.mill = buildScene(drawMill, true, 0.16);
      const tintedSails = (isBurnt) => Array.from({ length: SAIL_FRAMES }, (_, frame) => {
        const sails = drawSails(frame, isBurnt);
        tintLayer(sails, 0.24);
        return sails;
      });
      this.sails = { whole: tintedSails(false), burnt: tintedSails(true) };
      this.blazes = BLAZES.map((size) => Array.from({ length: BLAZE_FRAMES }, (_, frame) => drawBlaze(size, frame)));
      this.soot = [0, 1, 2].map(drawSoot);
      this.buckets = { full: drawBucketTurned(0, true), empty: Array.from({ length: 8 }, (_, turn) => drawBucketTurned(turn, false)) };
      this.catPictures = { walk: ROOF_CAT.walk.map(catPicture), look: catPicture(ROOF_CAT.look), jump: catPicture(ROOF_CAT.jump), sit: catPicture(ROOF_CAT.sit) };
      this.catLeft = { walk: this.catPictures.walk.map(mirrored), look: mirrored(this.catPictures.look), jump: mirrored(this.catPictures.jump), sit: mirrored(this.catPictures.sit) };
      this.catShade = outlinedThing(11, 11, (part) => part.map(ROOF_CAT.sit, Object.fromEntries(Object.keys(CAT_COLORS).map((key) => [key, PALETTE.black[3]])), 1, 1));
      this.cloths = [0, 3, 6].map(drawCloth);
      this.reset();
    }

    reset() {
      const turn = this.turn;
      this.safeShare = 1;
      this.windows = FIRE_WINDOWS.map((place) => ({ ...place, heat: 0, soot: 0, glow: 0 }));
      [3, 2].forEach((index, i) => { this.windows[index].heat = HEAT.start[i]; });
      this.flow = 0; // half beats since the first bucket left the well
      this.hasBucket = false;
      this.gotAt = -9; // when the king got his bucket
      this.throwing = null; // seconds since the king began to swing
      this.wanted = null; // a tap that came before the bucket: { x, y, time }
      this.aim = { ...FIRE_WINDOWS[3] };
      this.aimShown = { ...this.aim };
      this.waters = []; // in the air: { time, from, to, isPerfect }
      this.tossed = []; // empty buckets on their way back
      this.embers = []; // sparks on their way to the next window: { time, from, to }
      this.untilJump = 2.4;
      this.untilSmoke = 0;
      this.sailTurn = 0;
      this.cats = CAT_TIMES[turn].map((from, i) => ({ from, x: MILL.x + 8 - i * 9, way: i % 2 ? -1 : 1, state: 'hidden', time: 0 }));
      this.clothDip = 0;
      this.clothSpeed = 0;
      this.wet = 0; // of the king, at the end
      this.holders = 0; // how far they have come, from 0 to 1
      this.finale = null; // seconds since the game is over
    }

    // ---- the player: tap a window, or choose one with the arrows and press space
    point(x, y) {
      if (this.isPlaying) this.aimAt(x, y);
    }

    // Whatever is near is meant.
    aimAt(x, y) {
      const cats = this.cats.filter(({ state }) => state === 'walk').map((cat) => ({ x: cat.x, y: 13, cat }));
      const near = [...cats, ...this.windows].map((place) => ({ place, distance: Math.hypot(place.x - x, place.y - y) })).sort((a, b) => a.distance - b.distance)[0];
      const isNear = near.distance < 11;
      this.aim = isNear ? { x: near.place.x, y: near.place.y, cat: near.place.cat } : { x: clamp(x, 74, 136), y: clamp(y, 8, 92) };
    }

    tap(x, y) {
      if (!this.isPlaying || this.ending !== null) return;
      if (x !== undefined) this.aimAt(x, y);
      this.wanted = { time: this.time };
      if (this.hasBucket && this.throwing === null) this.throwWater();
    }

    press(key) {
      if (this.isPlaying) this.tap();
      else super.press(key);
    }

    hold(key, isDown) {
      const way = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[key];
      if (!way || !isDown || !this.isPlaying) return;
      const cats = this.cats.filter(({ state }) => state === 'walk').map((cat) => ({ x: cat.x, y: 13, cat }));
      const others = [...cats, ...this.windows].map((place) => {
        const [dx, dy] = [place.x - this.aim.x, place.y - this.aim.y];
        const along = dx * way[0] + dy * way[1];
        const aside = Math.abs(dx * way[1]) + Math.abs(dy * way[0]);
        return { place, along, cost: along + aside * 2 };
      }).filter(({ along }) => along > 3).sort((a, b) => a.cost - b.cost);
      if (others.length > 0) this.aim = { x: others[0].place.x, y: others[0].place.y, cat: others[0].place.cat };
    }

    // ---- the round
    play(delta) {
      this.spreadFire(delta);
      this.moveEmbers(delta);
      this.passBuckets(delta);
      this.countSeconds();
      const isOut = this.windows.every(({ heat }) => heat <= 0) && this.waters.length === 0 && this.embers.length === 0 && this.left < 6 && this.cats.every(({ state }) => ['safe', 'cloth'].includes(state));
      if (this.left <= 0 || isOut) this.finish();
    }

    get safe() {
      return this.safeShare;
    }

    get isPerfect() {
      return this.cats.every(({ state }) => state === 'cloth' || state === 'safe');
    }

    spreadFire(delta) {
      const { turn } = this;
      this.windows.forEach((spot) => {
        if (spot.heat <= 0) return;
        spot.heat = Math.min(HEAT.most, spot.heat + HEAT.grows[turn] * delta);
        spot.soot = Math.min(2.99, spot.soot + spot.heat * 0.055 * delta);
        this.safeShare = Math.max(0, this.safeShare - spot.heat * DAMAGE * delta);
      });
      this.untilJump -= delta;
      if (this.windows.every(({ heat }) => heat <= 0)) this.untilJump = Math.min(this.untilJump, 0.9); // nobody has time to be bored
      if (this.untilJump > 0 || this.left < 5) return;
      this.untilJump = HEAT.jumps[turn] * randomBetween(0.8, 1.2);
      const free = this.windows.filter(({ heat }) => heat <= 0);
      const to = free[Math.floor(Math.random() * free.length)];
      const from = this.windows.find(({ heat }) => heat > 0) ?? { x: MILL.x, y: 24 };
      if (to) this.embers.push({ time: 0, from, to });
    }

    // A spark jumps from window to window, slowly enough to be seen.
    moveEmbers(delta) {
      this.embers.forEach((ember) => { ember.time += delta; });
      this.embers.filter(({ time }) => time >= EMBER_FLIGHT).forEach(({ to }) => { if (to.heat <= 0) this.light(to, HEAT.spark); });
      this.embers = this.embers.filter(({ time }) => time < EMBER_FLIGHT);
    }

    light(spot, heat) {
      spot.heat = heat;
      spot.glow = 0.3;
      this.barHit = 0.25;
      this.scatter(spot.x, spot.y, PALETTE.orange, 8, 0.8);
      sound.play('whoosh', { volume: 0.4, tone: -9 });
      sound.play('burnt', { volume: 0.25, tone: -5 });
    }

    // One after the other carries a bucket from the left to the right. The last one gives it to the king; as long as he
    // still has one, everybody waits.
    passBuckets(delta) {
      const next = this.nextArrival;
      const moved = this.flow + delta / HALF_BEAT;
      const mustWait = this.hasBucket && moved >= next - 0.05;
      const before = Math.floor(this.flow);
      this.flow = mustWait ? Math.max(this.flow, next - 0.05) : moved;
      if (Math.floor(this.flow) !== before) sound.play('step1', { volume: 0.2, tone: before % 2 ? 5 : 2 });
      if (mustWait || moved < next) return;
      this.hasBucket = true;
      this.gotAt = this.time;
      sound.play('log2', { volume: 0.22, tone: 5 });
      const isWaiting = this.wanted && this.time - this.wanted.time < 0.6;
      if (isWaiting && this.throwing === null) this.throwWater();
    }

    // The king gets a bucket with every odd half beat.
    get nextArrival() {
      return Math.floor((this.flow + 1) / 2) * 2 + 1;
    }

    // From 0 to 1, how near the next bucket is.
    get closeness() {
      if (this.hasBucket) return 1;
      return clamp(1 - (this.nextArrival - this.flow) / 2, 0, 1);
    }

    get isBestMoment() {
      return this.hasBucket && this.time - this.gotAt < PERFECT.after;
    }

    throwWater() {
      const early = this.gotAt - this.wanted.time;
      const isPerfect = early > 0 ? early < PERFECT.before : -early < PERFECT.after;
      this.wanted = null;
      this.hasBucket = false;
      this.throwing = 0;
      const to = { ...this.aim };
      this.next = { isPerfect, to };
      sound.play('whoosh', { volume: 0.45, tone: isPerfect ? -1 : -4, delay: THROW.back });
      sound.play('cast', { volume: isPerfect ? 0.75 : 0.55, tone: isPerfect ? -2 : 1, delay: THROW.out + WATER_FLIGHT });
    }

    letWaterFly() {
      const { isPerfect, to } = this.next;
      if (to.cat) Object.assign(to, { x: to.cat.x + to.cat.way * 2, y: 13 }); // it has walked on
      this.waters.push({ time: 0, from: { x: FIRE_KING.x + 15, y: FIRE_KING.y - 29 }, to, isPerfect, drops: isPerfect ? 15 : 10 });
    }

    hit({ to, isPerfect }) {
      const cat = this.cats.find((other) => other.state === 'walk' && Math.hypot(other.x - to.x, 13 - to.y) < 9);
      this.scatter(to.x, to.y, PALETTE.blue, isPerfect ? 18 : 10, isPerfect ? 1.1 : 0.8);
      if (cat) {
        this.wetCat(cat);
        return;
      }
      const amount = isPerfect ? WATER.perfect : WATER.plain;
      const isAlone = this.windows.map((spot) => {
        const distance = Math.hypot(spot.x - to.x, spot.y - to.y);
        const share = distance < 7 ? 1 : distance < WATER.near ? WATER.nearShare : 0;
        return this.cool(spot, amount * share, isPerfect && share === 1);
      });
      if (isAlone.some(Boolean)) return;
      this.showGain(to.x, to.y - 8, 'Splash!', 'is-name');
    }

    // Returns whether there was something to put out.
    cool(spot, amount, isPerfect) {
      if (amount === 0 || spot.heat <= 0) return false;
      spot.heat -= amount;
      const isOut = spot.heat <= 0.12;
      this.puff(spot.x, spot.y - 4, 'rgba(255, 255, 255, 0.75)', isOut ? 9 : 5, { spread: 16, rise: 20, size: 4, seconds: 0.9 });
      sound.play('burnt', { volume: isOut ? 0.5 : 0.3, tone: isOut ? 2 : 5 });
      if (isPerfect) this.showGain(spot.x, spot.y - 12, isOut ? 'Perfect!' : 'Good throw!', '');
      if (!isOut) return true;
      spot.heat = 0;
      this.did('window', 1);
      if (isPerfect) sound.play('pair', { volume: 0.18, tone: 2 });
      return true;
    }

    // It looks at the king for a moment, very slowly. Then it jumps.
    wetCat(cat) {
      Object.assign(cat, { state: 'jump', time: 0, from: { x: cat.x, y: 7 } });
      sound.play('cat-sad', { volume: 0.5, tone: 3 });
      this.showGain(cat.x + 18, 14, 'MEOW!', 'is-name');
    }

    landCat(cat) {
      cat.state = 'cloth';
      cat.time = 0;
      this.clothSpeed = 70;
      sound.play('hop', { volume: 0.5, tone: -5 });
      sound.play('cat-happy', { volume: 0.35, tone: 1, delay: 0.5 });
      this.showGain(CLOTH.x, CLOTH.y - 14, 'Safe!');
      this.did('cat', 1);
    }

    // At the end everybody throws at once, and one of them hits the king.
    finish() {
      this.embers = [];
      this.windows.forEach((spot, i) => {
        if (spot.heat <= 0) return;
        spot.last = 0.25 + i * 0.09;
      });
      this.finale = 0;
      this.end(3);
      sound.play('whoosh', { volume: 0.5, tone: -3, delay: 0.62 });
      sound.play('cast', { volume: 0.8, tone: -4, delay: 0.95 });
      sound.play('cheer', { volume: 0.4, delay: 1.25 });
    }

    // ---- every frame, also before and after the game
    animate(delta) {
      const isBurning = this.windows.some(({ heat }) => heat > 0);
      this.aimShown.x += (this.aim.x - this.aimShown.x) * Math.min(1, delta * 22);
      this.aimShown.y += (this.aim.y - this.aimShown.y) * Math.min(1, delta * 22);
      this.sailTurn += delta * (isBurning ? 7 : 3.4);
      if (this.throwing !== null) this.swingBucket(delta);
      this.waters.forEach((water) => { water.time += delta; });
      this.waters.filter(({ time }) => time >= WATER_FLIGHT).forEach((water) => this.hit(water));
      this.waters = this.waters.filter(({ time }) => time < WATER_FLIGHT);
      this.tossed.forEach((bucket) => { bucket.time += delta; });
      this.tossed = this.tossed.filter(({ time }) => time < 0.95);
      this.windows.forEach((spot) => { spot.glow = Math.max(0, spot.glow - delta); });
      this.cats.forEach((cat) => this.moveCat(cat, delta));
      this.clothSpeed += (-this.clothDip * 190 - this.clothSpeed * 7) * delta;
      this.clothDip += this.clothSpeed * delta;
      const isWanted = this.holders > 0 || (this.isPlaying && this.seconds - this.left > this.cats[0].from);
      if (isWanted) this.holders = Math.min(1, this.holders + delta * 0.9);
      if (this.finale !== null) this.moveFinale(delta);
      this.makeSmoke(delta);
    }

    swingBucket(delta) {
      const before = this.throwing;
      this.throwing += delta;
      const passes = (moment) => before < moment && this.throwing >= moment;
      if (passes(THROW.out)) this.letWaterFly();
      if (passes(THROW.toss)) {
        this.tossed.push({ time: 0 });
        sound.play('whoosh', { volume: 0.12, tone: 4 });
      }
      if (this.throwing >= THROW.end) this.throwing = null;
    }

    moveFinale(delta) {
      const before = this.finale;
      this.finale += delta;
      this.windows.forEach((spot) => {
        if (spot.heat <= 0 || !(this.finale >= spot.last)) return;
        this.cool(spot, 9, false);
        this.scatter(spot.x, spot.y, PALETTE.blue, 10, 0.9);
      });
      if (before < 0.95 && this.finale >= 0.95) {
        this.wet = 1;
        this.scatter(FIRE_KING.x, FIRE_KING.y - 30, PALETTE.blue, 26, 1.2);
      }
      this.wet = Math.max(0, this.wet - delta * 0.3);
      if (this.wet > 0 && Math.random() < delta * 14) this.sparks.push({ x: FIRE_KING.x + randomBetween(-8, 8), y: FIRE_KING.y - randomBetween(8, 24), speedX: 0, speedY: 6, color: PALETTE.blue[3], size: 1, left: 0.4 });
    }

    moveCat(cat, delta) {
      cat.time += delta;
      if (cat.state === 'hidden' && this.isPlaying && this.seconds - this.left >= cat.from) {
        Object.assign(cat, { state: 'walk', time: 0, isComing: true });
        sound.play('cat-ask', { volume: 0.4 });
      }
      if (cat.state === 'walk') {
        cat.x += cat.way * delta * (cat.time % 3.2 < 1.9 ? 9 : 0); // now and then it stops and looks down
        if (cat.x > MILL.x + 10) cat.way = -1;
        if (cat.x < MILL.x - 10) cat.way = 1;
        if (this.aim.cat === cat) Object.assign(this.aim, { x: cat.x, y: 13 });
      }
      if (cat.state === 'jump' && cat.time > 1.05) this.landCat(cat);
      if (this.finale > 0 && cat.state === 'walk') Object.assign(cat, { state: 'late' });
    }

    makeSmoke(delta) {
      this.untilSmoke -= delta;
      if (this.untilSmoke > 0) return;
      this.untilSmoke = 0.16;
      const hot = this.windows.filter(({ heat }) => heat > 0);
      hot.forEach(({ x, y, heat }) => {
        const height = BLAZES[this.sizeOf(heat)].height;
        if (Math.random() < 0.3 + heat * 0.18) this.puff(x + randomBetween(-3, 3), y - height + 4, PALETTE.black[Math.random() < 0.5 ? 3 : 2], 1, { spread: 5, rise: 24, size: 4, seconds: 1.3 });
        if (Math.random() < heat * 0.12) this.puff(x + randomBetween(-4, 4), y - height + 6, PALETTE.gold[3], 1, { spread: 14, rise: 30, size: 1, seconds: 0.8 });
      });
      this.windows.filter(({ heat, soot }) => heat <= 0 && soot > 0.5).forEach(({ x, y }) => {
        if (Math.random() < 0.12) this.puff(x, y - 3, PALETTE.stone[3], 1, { spread: 3, rise: 14, size: 3, seconds: 1.1 });
      });
    }

    sizeOf(heat) {
      return clamp(Math.floor(heat), 0, 2);
    }

    // ---- drawing
    drawScene() {
      const { painter } = this;
      painter.stamp(this.far, 0, -CEILING_HEIGHT);
      this.drawSailCross();
      painter.stamp(this.ground, 0, -CEILING_HEIGHT);
      painter.stamp(this.mill, 0, -CEILING_HEIGHT);
      this.windows.forEach((spot) => { if (spot.soot >= 0.35) painter.stamp(this.soot[clamp(Math.floor(spot.soot), 0, 2)], spot.x - 11, spot.y - 28); });
      this.cats.forEach((cat) => { if (cat.state === 'walk' || cat.state === 'late') this.drawRoofCat(cat); });
      this.windows.forEach((spot, i) => this.drawFire(spot, i));
      this.embers.forEach((ember) => this.drawEmber(ember));
      this.drawHolders();
      this.drawLine();
      this.drawKing();
      this.tossed.forEach((bucket) => this.drawTossed(bucket));
      this.waters.forEach((water) => this.drawWater(water));
      this.cats.forEach((cat) => { if (cat.state === 'jump') this.drawJumpingCat(cat); });
      if (this.isPlaying && this.ending === null) this.drawAim();
      if (this.isPlaying) this.drawCatsAtBar();
    }

    drawSailCross() {
      const frames = this.safeShare < TROUBLE_MARKS.good ? this.sails.burnt : this.sails.whole;
      const frame = Math.floor(this.sailTurn) % SAIL_FRAMES;
      this.painter.stamp(frames[frame], MILL.x - SAIL_SIZE / 2, MILL.hub - SAIL_SIZE / 2);
    }

    drawFire(spot, index) {
      if (spot.heat <= 0) return;
      const { painter } = this;
      const size = this.sizeOf(spot.heat);
      const { width, height } = BLAZES[size];
      const frame = wantsLessMotion.matches ? index : Math.floor(this.time * 11 + index * 3.7);
      painter.rect(spot.x - 3, spot.y - 4, 6, 8, PALETTE.orange[2]);
      const grown = spot.glow > 0 ? 1 - spot.glow / 0.3 : 1;
      painter.within(spot.x - 10, spot.y - 24, 20, 28, () => painter.stamp(this.blazes[size][frame % BLAZE_FRAMES], spot.x - width / 2, spot.y + 4 - height * grown));
      painter.rect(spot.x - 5, spot.y + 4, 10, 2, PALETTE.orange[4]);
    }

    drawEmber({ time, from, to }) {
      const { gold, orange } = PALETTE;
      [0.1, 0.05, 0].forEach((late, i) => {
        const share = clamp((time - late) / EMBER_FLIGHT, 0, 1);
        const x = from.x + (to.x - from.x) * share;
        const y = from.y - 6 + (to.y - from.y + 4) * share - 13 * arch(share);
        const size = [1, 2, 3][i];
        this.painter.rect(x - size / 2, y - size / 2, size, size, [orange[2], orange[3], gold[4]][i]);
      });
    }

    drawRoofCat({ x, way, time, state }) {
      const pictures = way > 0 ? this.catPictures : this.catLeft;
      const isWalking = time % 3.2 < 1.9 && state === 'walk';
      const picture = isWalking ? pictures.walk[Math.floor(time * 7) % 2] : pictures.look;
      const rise = time < 0.3 ? (1 - smooth(time / 0.3)) * 9 : 0; // it comes up from behind the roof
      const top = 18 - Math.sqrt(Math.max(0, 1 - ((x - MILL.x) / 17) ** 2)) * 1 - 11;
      this.painter.within(MILL.x - 30, -CEILING_HEIGHT, 60, 24, () => this.painter.stamp(picture, x - 7, top + 1 + rise + Math.abs(x - MILL.x) * 0.18));
    }

    // Up in anger, then down into the cloth.
    drawJumpingCat({ time, from }) {
      const share = shareOf(time, 0.12, 0.93);
      const x = from.x + (CLOTH.x - from.x) * share;
      const y = from.y + (CLOTH.y - 9 - from.y) * share ** 2.2 - 13 * Math.sin(Math.min(1, share * 1.9) * Math.PI);
      this.painter.stamp(this.catPictures.jump, x - 7, y - 2);
    }

    drawHolders() {
      const { painter, holders } = this;
      if (holders === 0) return;
      const away = (1 - slowDown(holders)) * 78;
      const isRunning = holders < 1;
      const middle = CLOTH.x + away;
      const safe = this.cats.filter(({ state }) => state === 'cloth');
      const dip = Math.max(0, this.clothDip) + safe.length * 1.6;
      const legs = isRunning ? walkingLegs(away) : 'stand';
      const isGlad = safe.length > 0;
      [[HOLDERS[0], -CLOTH.side, false], [HOLDERS[1], CLOTH.side, true]].forEach(([look, side, isFlipped]) => {
        const hop = this.hopOf(side);
        drawShadow(painter, middle + side, CLOTH.y + 11, 7);
        stampLeaning(painter, actingPerson(look, { legs, hands: [[32, 38], [34, 38]], smiling: isGlad, mouthOpen: isRunning }, isFlipped), middle + side, CLOTH.y + 11, { lift: hop, lean: isRunning ? -1.5 : 0, sink: isRunning ? walkingSink(away) : 0 });
      });
      const cloth = this.cloths[dip > 3.6 ? 2 : dip > 1 ? 1 : 0];
      const top = CLOTH.y - 4 - this.hopOf(0) * 0.5;
      safe.forEach((cat, i) => {
        const bounce = cat.time < 1 ? Math.abs(Math.sin(cat.time * 8)) * 9 * (1 - cat.time) : 0;
        painter.stamp(this.catPictures.sit, middle - 5 + (i - (safe.length - 1) / 2) * 7, top - 7 + Math.min(4, dip) - bounce);
      });
      painter.stamp(cloth, middle - 12, top);
    }

    get isGlad() {
      return this.finale > 1.1 && this.safeShare >= TROUBLE_MARKS.good;
    }

    // At the end everybody hops for joy.
    hopOf(x) {
      if (!this.isGlad || wantsLessMotion.matches) return 0;
      return 5 * arch((this.finale * 2.2 + noiseAt(x, 3)) % 1);
    }

    // The bucket goes from side to side in front of everybody, and the arms go with it.
    drawLine() {
      const { painter, flow } = this;
      const isWorking = this.isPlaying && this.ending === null;
      FIRE_LINE.forEach(({ x, y }, i) => {
        const place = isWorking ? flow - i : i % 2 ? 1 : 0;
        const half = ((Math.floor(place) % 2) + 2) % 2;
        const share = smooth(place - Math.floor(place));
        const reach = (half === 0 ? -1 + share * 2 : 1 - share * 2) * REACH;
        const hasBucket = isWorking && half === 0 && flow >= i;
        const hand = 24 + Math.round(reach / 2) * 2;
        const low = 40 - Math.round(Math.abs(reach) * 0.3);
        const hop = this.hopOf(x);
        const { isGlad } = this;
        const hands = isGlad && this.ending !== null ? [[17, 27], [31, 27]] : [[hand - 1, low], [hand + 2, low]];
        const isBlinking = (this.time + i * 2.3) % 5 < BLINK_LENGTH;
        const sprite = actingPerson(PASSERS[i], { hands, headTurned: reach < 0, smiling: isGlad, eyesClosed: isBlinking });
        drawShadow(painter, x, y, 7);
        stampLeaning(painter, sprite, x, y, { lean: isWorking ? reach * 0.16 : 0, lift: hop });
        if (hasBucket) painter.stamp(this.buckets.full, x + reach * 1.05 - 6, y - 12 + 2 * (1 - Math.abs(reach) / REACH));
      });
    }

    drawKing() {
      const { painter, throwing } = this;
      const { x, y } = FIRE_KING;
      const isWorking = this.isPlaying && this.ending === null;
      let pose = { hands: [null, null] };
      let bucket = null; // [x, y, turn] compared with his feet
      let isFlipped = false;
      let lean = 0;
      if (throwing !== null) {
        if (throwing < THROW.back) { pose = { hands: [[17, 38], [22, 39]] }; bucket = [-6, -13, 7]; lean = -2; }
        else if (throwing < THROW.out) { pose = { hands: [[30, 38], [34, 36]] }; bucket = [10, -16, 0]; lean = 0.5; }
        else if (throwing < THROW.toss) { pose = { hands: [[32, 26], [37, 27]], legs: 'stride', mouthOpen: true }; bucket = [15, -28, 2]; lean = 2.4 * (1 - shareOf(throwing, THROW.out + 0.12, 0.14)); }
        else { pose = { hands: [[19, 22], [30, 24]] }; lean = -0.8; }
      } else if (isWorking && this.hasBucket) {
        const turn = smooth(shareOf(this.time, this.gotAt, 0.14));
        pose = { hands: turn < 0.5 ? [[18, 38], [23, 39]] : [[30, 39], [34, 38]] };
        bucket = [-9 + turn * 19, -14, 0];
      } else if (isWorking) {
        isFlipped = true; // he looks where the next one comes from
        pose = { hands: [[31, 38], [34, 37]] };
        lean = -1;
      } else if (this.finale > 1.1) pose = { hands: this.safeShare >= TROUBLE_MARKS.good ? [[15, 24], [33, 24]] : [null, null], eyesClosed: this.wet > 0.6 };
      const hop = this.safeShare >= TROUBLE_MARKS.good ? this.hopOf(7) : 0;
      const breath = 0.3 * (1 - Math.cos(this.time * 3));
      drawShadow(painter, x, y, 10);
      stampLeaning(painter, actingKing(this.kingLevel, { ...pose, eyesClosed: pose.eyesClosed || this.time % 6 < BLINK_LENGTH }, isFlipped), x, y, { lean, lift: hop, sink: breath });
      if (!bucket) return;
      const [dx, dy, turn] = bucket;
      const picture = turn === 0 || throwing < THROW.back ? this.buckets.full : this.buckets.empty[turn];
      painter.stamp(picture, x + dx - 6 + lean, y + dy - 6);
    }

    drawTossed({ time }) {
      const share = time / 0.95;
      const x = FIRE_KING.x - 5 + (WELL.x - FIRE_KING.x + 5) * share;
      const y = FIRE_KING.y - 34 + (WELL.y - 17 - FIRE_KING.y + 34) * share - 26 * arch(share);
      this.painter.stamp(this.buckets.empty[7 - (Math.floor(time * 15) % 8)], x - 6, y - 6);
    }

    // A swarm of drops, thick in front and thin at the end.
    drawWater({ time, from, to, isPerfect, drops }) {
      const { blue } = PALETTE;
      for (let i = drops - 1; i >= 0; i -= 1) {
        const share = clamp((time - i * 0.011) / WATER_FLIGHT, 0, 1);
        if (share === 0) continue;
        const wide = (noiseAt(i, 2) - 0.5) * (2 + share * 6);
        const x = from.x + (to.x - from.x) * share + wide;
        const y = from.y + (to.y - from.y) * share - (14 + Math.abs(to.x - from.x) * 0.12) * arch(share) + (noiseAt(i, 5) - 0.5) * (2 + share * 6);
        const size = i < 3 ? 4 : i < 8 ? 3 : 2;
        this.painter.rect(x - size / 2, y - size / 2, size, size, i % 4 === 1 ? blue[4] : blue[i % 3 === 2 ? 2 : 3]);
        if (i < (isPerfect ? 6 : 3)) this.painter.rect(x - size / 2, y - size / 2, 1, 1, '#ffffff');
      }
    }

    drawAim() {
      drawCorners(this.painter, this.aimShown.x, this.aimShown.y, this.closeness, this.isBestMoment);
    }

    // Next to the bar everybody can see which cat is still missing.
    drawCatsAtBar() {
      const { painter } = this;
      this.cats.forEach(({ state }, i) => {
        const isSafe = state === 'cloth' || state === 'safe';
        const place = [TROUBLE_BAR.x + TROUBLE_BAR.width + 4 + i * 12, TROUBLE_BAR.y - 5];
        painter.stamp(isSafe ? this.catPictures.sit : this.catShade, ...place);
      });
    }
  };
}
