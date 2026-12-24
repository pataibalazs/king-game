// The harbour: the sea, the quay, the ships of fleet.js on their way, the chest with their gold, and a place to fish.
const SEA = { top: 37, quay: 73 };
const TURN_SECONDS = 0.5; // a ship turns round before it leaves
const SAIL_SECONDS = 0.6; // the sails open or are rolled up
const SHIP_LANES = [64, 60, 56, 52, 48]; // how far out each ship sails, as the row of its waterline
// The berths, where the ships leave the picture, how far they come on the horizon, and where the rowing boat fishes: it
// never goes out of sight. "sky" says where a rocket goes up. An upright phone shows less.
const HARBOUR_WIDE = { berths: [64, 85, 110, 143, 182], rows: [73, 73, 73, 73, 73], exit: 234, turns: [0, 170, 100, 188, 154], ground: { x: 156, y: 50 }, sky: (x) => x };
const HARBOUR_UPRIGHT = { berths: [64, 81, 101, 113, 124], rows: [73, 73, 73, 69, 65], exit: 172, turns: [0, 111, 82, 97, 74], ground: { x: 84, y: 50 }, sky: (x) => 22 + x * 0.5 };
const isPhoneUpright = window.matchMedia('(max-aspect-ratio: 1/1)');

const CHEST = { x: 125, y: 90 };
const COIN_FLIGHT = 0.7; // seconds from a ship to the chest
const PAID_AFTER = 1.12; // seconds until the first coins of a price have flown to the harbour
const LIGHTHOUSE = { x: 131, y: 41 };
const FISHER = { x: 47, y: 81 };
const FLOAT = { x: 31, y: 64 };
const FISH_BUCKET = { x: 34, y: 86 };
const QUAY_CAT = { x: 60, y: 86 };
const BITE = { throwAt: 0.2, cast: 0.46, wait: [1.6, 4.2], open: 0.95, quick: 0.4, show: 1.5 }; // seconds
const CATCHES = [
  { chance: 0.16, sound: 'boot', thing: 'boot', text: 'An old boot!', change: null },
  { chance: 0.5, sound: 'catch', thing: 'fish', text: 'A herring!', change: { bread: 1 } },
  { chance: 0.24, sound: 'catch', thing: 'bigFish', text: 'A huge cod!', change: { bread: 2 } },
  { chance: 0.1, sound: 'chest', thing: 'pouch', text: 'A tiny purse!', change: { gold: 1 } },
];
const ROD_POSES = { // from the hand to the tip, compared with the fisher's feet
  rest: [[-6, -10], [-14, -28]],
  back: [[-6, -10], [-1, -27], [6, -33]],
  bent: [[-6, -10], [-11, -24], [-16, -27], [-18, -23]],
};
const MASTER_LOOK = { hair: 'black', top: 'purple', legs: 'black', hat: 'captain', face: 'moustache', item: 'sack' };
const WRIGHT_LOOK = { hair: 'black', skin: 'tan', top: 'teal', legs: 'brown', apron: true, hat: 'cap', capColor: 'gold', item: 'saw' };
const HAND_LOOKS = [
  { hair: 'brown', top: 'blue', legs: 'brown', hat: 'bandana', item: 'sack' },
  { hair: 'orange', skin: 'umber', top: 'green', legs: 'black', beard: 'black', item: 'sack' },
];

// ---- still things
function drawSea(layer) {
  const { blue } = PALETTE;
  const ramp = [blue[4], blue[3], mixColors(blue[3], blue[2], 0.5), blue[2]];
  for (let y = SEA.top; y < SEA.quay; y += 1) {
    for (let x = 0; x < VIEW.width; x += 1) layer.dot(x, y, toneAt(ramp, 0.12 + ((y - SEA.top) / (SEA.quay - SEA.top)) * 0.8, x, y, 1));
  }
  layer.rect(0, SEA.top, VIEW.width, 1, '#e6f6fa');
}

function drawHarbourView(layer) {
  const stops = [PALETTE.blue[3], PALETTE.blue[4], '#c9eef8', '#f4f6d8'];
  for (let y = -CEILING_HEIGHT; y < SEA.top; y += 1) {
    for (let x = 0; x < VIEW.width; x += 1) layer.dot(x, y, toneAt(stops, (y + 8) / 46, x, y, 1));
  }
  drawSea(layer);
  // The castle hill on the left, with the town the king knows from his windows.
  const { grass } = PALETTE;
  for (let x = 0; x < 78; x += 1) {
    const far = Math.round(24 + (x / 78) ** 2 * 14 - 2 * Math.sin(x / 9));
    const near = Math.round(31 + (x / 60) ** 3 * 10);
    layer.rect(x, far, 1, Math.max(0, SEA.top + 1 - far), grass[3]);
    if (near < SEA.top + 3) layer.rect(x, near, 1, SEA.top + 3 - near, grass[2]);
  }
  drawFarTower(layer, 34, 26, 12, FAR.blue);
  drawFarTower(layer, 48, 28, 12, FAR.blue);
  layer.rect(35, 19, 13, 9, FAR.wall[3]);
  drawFarTower(layer, 41, 27, 17, FAR.red);
  [[56, 32, 'red'], [63, 35, 'blue'], [26, 28, 'red']].forEach(([x, base, roof]) => {
    layer.rect(x - 3, base - 4, 7, 4, FAR.wall[3]);
    layer.rect(x - 3, base - 5, 7, 1, FAR[roof][2]);
    layer.rect(x - 2, base - 6, 5, 1, FAR[roof][3]);
    layer.rect(x - 1, base - 7, 3, 1, FAR[roof][3]);
  });
}

function drawKeg(part, x, y, ramp = PALETTE.wood) {
  part.shape([[x + 1, y], [x + 8, y], [x + 9, y + 5], [x + 8, y + 11], [x + 1, y + 11], [x, y + 5]], ramp);
  part.rect(x + 1, y, 7, 1, ramp[4]);
  [2, 8].forEach((row) => part.rect(x, y + row, 9, 1, PALETTE.stone[1]));
}

function drawCargoCrate(part, x, y, size = 11) {
  const { wood } = PALETTE;
  part.rect(x, y, size, size - 1, wood[3]);
  part.rect(x, y, size, 1, wood[4]);
  part.rect(x, y + size - 2, size, 1, wood[1]);
  part.line(x + 1, y + 1, x + size - 2, y + size - 3, wood[1]);
  [x, x + size - 1].forEach((side) => part.rect(side, y, 1, size - 1, wood[2]));
}

function drawRopeCoil(part, x, y) {
  const { plaster } = PALETTE;
  part.blob(x, y, 7, 3.6, plaster, -0.12);
  part.blob(x, y - 2, 6, 3.2, plaster, 0.05);
  part.blob(x, y - 2.5, 2.6, 1.4, [PALETTE.brown[1]]);
}

// The planks and what lies around on them. The lower part is behind the shop, only an upright phone shows it.
function drawQuay(layer) {
  drawPlankFloor(layer, PALETTE.wood, false);
  layer.context.clearRect(0, FLOOR_Y, VIEW.width, SEA.quay - FLOOR_Y);
  layer.rect(0, SEA.quay, VIEW.width, 2, PALETTE.wood[4]);
  layer.rect(0, SEA.quay + 2, VIEW.width, 1, PALETTE.wood[1]);
  layer.outlined((part) => drawKeg(part, 176, 77));
  layer.outlined((part) => drawKeg(part, 184, 79, PALETTE.red));
  layer.outlined((part) => drawRopeCoil(part, 153, 87));
  layer.outlined((part) => drawCargoCrate(part, 28, 96));
  layer.outlined((part) => drawKeg(part, 41, 98));
  layer.outlined((part) => drawRopeCoil(part, 88, 105));
  layer.outlined((part) => drawCargoCrate(part, 124, 98, 12));
  layer.outlined((part) => drawKeg(part, 137, 100, PALETTE.blue));
}

function drawOffice(layer) {
  const { plaster, wood, roof, blue, gold } = PALETTE;
  layer.outlined((part) => {
    drawPlaster(part, 0, 40, 22, 40);
    [0, 11, 20].forEach((x) => part.rect(x, 40, 2, 40, wood[2]));
    part.rect(0, 40, 22, 2, wood[2]);
    part.rect(0, 58, 22, 2, wood[2]);
    for (let row = 0; row < 14; row += 1) part.rect(0, 27 + row, 13 + row, 1, roof[row % 4 === 3 ? 1 : 2]);
    part.rect(0, 40, 26, 1, roof[1]);
    part.rect(4, 45, 6, 8, blue[1]);
    part.rect(5, 46, 4, 6, gold[4]);
    part.rect(4, 63, 9, 17, wood[1]);
    part.rect(5, 64, 7, 16, wood[3]);
    part.rect(10, 72, 1, 1, gold[3]);
    part.rect(4, 53, 6, 1, plaster[4]);
  });
  // a life belt and a net to dry
  layer.outlined((part) => {
    part.blob(16.5, 50.5, 4, 4, PALETTE.white, 0.2);
    [[15, 46], [15, 53], [12, 49], [19, 49]].forEach(([x, y]) => part.rect(x, y, 3, 2, PALETTE.red[3]));
    part.rect(15, 49, 3, 3, plaster[2]);
  });
}

function drawSeaRock(part) {
  part.blob(12, 40, 10, 4, PALETTE.stone);
  part.blob(8, 38, 4, 3, PALETTE.stone);
}

function drawLighthouse(part) {
  const { stone, red, white, gold } = PALETTE;
  drawSeaRock(part);
  for (let row = 0; row < 26; row += 1) {
    const half = 3 + Math.floor(row / 9);
    const isRed = Math.floor(row / 6) % 2 === 0;
    part.rect(12 - half, 12 + row, half * 2, 1, isRed ? red[2] : white[3]);
    part.rect(12 + half - 2, 12 + row, 2, 1, isRed ? red[1] : white[1]);
  }
  part.rect(7, 11, 10, 1, stone[1]);
  part.rect(9, 6, 6, 5, gold[4]);
  part.rect(8, 4, 8, 2, red[2]);
  part.rect(10, 2, 4, 2, red[2]);
  part.rect(11, 34, 2, 4, PALETTE.wood[1]);
}

// The light goes round: wide on one side, narrow, then wide on the other side. Only whole squares, thinner far away.
const BEAM = { length: 58, shares: [0.3, 0.65, 1] };
function drawLightBeam(share) {
  const layer = new PixelLayer(BEAM.length, 25);
  const long = Math.round(BEAM.length * share);
  for (let x = 0; x < long; x += 1) {
    const half = 1.5 + (x / BEAM.length) * 9;
    for (let y = Math.ceil(12 - half); y < 12 + half; y += 1) if (0.72 - (x / long) * 0.8 + ditherAt(x, y) > 0) layer.dot(x, y, 'rgba(255, 244, 178, 0.75)');
  }
  return layer;
}

// lid: 0 closed, 1 half open, 2 open. The chest gets finer when it is made bigger.
const CHEST_STYLES = [['wood', 'gold'], ['red', 'gold'], ['purple', 'gold']];
const CHEST_FILLS = 4;
function drawChestPicture(fill, lid, style) {
  const [ramp, metal] = CHEST_STYLES[style].map((name) => PALETTE[name]);
  const { gold } = PALETTE;
  return outlinedThing(26, 24, (part) => {
    part.rect(3, 13, 20, 9, ramp[2]);
    part.rect(3, 13, 20, 1, ramp[4]);
    part.rect(3, 20, 20, 2, ramp[1]);
    [5, 12, 19].forEach((x) => part.rect(x, 13, 2, 9, metal[2]));
    if (style > 0) [4, 7, 9, 15, 17, 21].forEach((x) => part.dot(x, 17, metal[3]));
    part.rect(11, 14, 4, 4, metal[3]);
    part.rect(12, 15, 2, 2, style > 1 ? PALETTE.red[3] : PALETTE.brown[0]);
    if (lid === 0) {
      part.rect(3, 9, 20, 4, ramp[3]);
      part.rect(4, 7, 18, 2, ramp[3]);
      part.rect(5, 7, 16, 1, ramp[4]);
      [5, 12, 19].forEach((x) => part.rect(x, 7, 2, 6, metal[2]));
      return;
    }
    const top = lid === 1 ? 5 : 2;
    part.rect(3, top, 20, lid === 1 ? 3 : 5, ramp[1]);
    part.rect(3, top, 20, 1, ramp[3]);
    [5, 12, 19].forEach((x) => part.rect(x, top, 2, lid === 1 ? 3 : 5, metal[1]));
    part.rect(3, top + (lid === 1 ? 3 : 5), 20, 13 - top - (lid === 1 ? 3 : 5), PALETTE.brown[0]);
    const high = [0, 2, 4, 7][fill];
    for (let row = 0; row < high; row += 1) {
      const half = 9 - Math.round(row * 0.9);
      for (let x = 13 - half; x < 13 + half; x += 1) part.dot(x, 12 - row, noiseAt(x, row, 4) > 0.45 ? gold[3] : gold[noiseAt(x, row, 5) > 0.5 ? 4 : 2]);
    }
  });
}

// The same picture flatter and wider, or higher and narrower. It stays on its floor.
function pressedDrawing(layer, width, height) {
  const copy = new PixelLayer(layer.width + 8, layer.height + 8);
  const wide = Math.round((layer.width * width) / 2) * 2;
  const high = Math.round(layer.height * height);
  copy.context.imageSmoothingEnabled = false;
  copy.context.drawImage(layer.canvas, (copy.width - wide) / 2, copy.height - high, wide, high);
  return copy;
}

function drawSmallCoin() {
  return outlinedThing(8, 8, (part) => {
    const { gold } = PALETTE;
    part.rect(2, 1, 4, 6, gold[3]);
    part.rect(1, 2, 6, 4, gold[3]);
    part.rect(2, 1, 3, 1, gold[4]);
    part.rect(1, 2, 1, 3, gold[4]);
    part.rect(3, 3, 2, 2, gold[1]);
  });
}

function drawBollard(part) {
  part.rect(2, 3, 4, 5, PALETTE.black[2]);
  part.rect(1, 1, 6, 2, PALETTE.black[3]);
  part.rect(1, 1, 4, 1, PALETTE.black[4]);
}

function drawBuoy(part) {
  const { red, white, gold } = PALETTE;
  part.rect(4, 1, 1, 3, PALETTE.wood[1]);
  part.rect(3, 1, 3, 2, gold[3]);
  [[3, 3], [2, 5], [2, 5], [1, 7], [1, 7]].forEach(([x, width], row) => {
    part.rect(x, 4 + row, width, 1, row % 4 < 2 ? red[3] : white[3]);
    part.rect(x + width - 1, 4 + row, 1, 1, row % 4 < 2 ? red[2] : white[1]);
  });
}

function drawBucket(part, hasFish) {
  const { wood, stone, blue } = PALETTE;
  if (hasFish) {
    part.rect(4, 2, 2, 4, blue[3]);
    part.rect(2, 1, 3, 2, blue[2]);
    part.rect(6, 1, 2, 2, blue[2]);
  }
  part.shape([[1, 5], [10, 5], [9, 13], [2, 13]], wood);
  part.rect(1, 5, 9, 1, wood[4]);
  part.rect(2, 9, 7, 1, stone[1]);
}

// The cat came with the crane. It only cares for the bucket.
function drawQuayCat(part, tail, isBlinking) {
  const { orange, white } = PALETTE;
  part.blob(6, 9.5, 4, 3.4, orange, 0.05);
  part.rect(3, 12, 7, 1, orange[2]);
  part.rect(2, 4, 6, 5, orange[3]);
  part.rect(2, 3, 1, 1, orange[3]);
  part.rect(7, 3, 1, 1, orange[3]);
  part.rect(3, 4, 1, 2, orange[1]);
  part.rect(5, 4, 1, 2, orange[1]);
  if (!isBlinking) [3, 6].forEach((x) => part.dot(x, 6, OUTLINE));
  part.rect(4, 7, 2, 1, white[3]);
  part.rect(3, 12, 2, 1, white[3]);
  part.map([['..o', '..o', 'oo.'], ['.oo', 'o..', 'o..'], ['o..', '.o.', 'oo.']][tail], { o: orange[2] }, 10, 9);
}

function drawRod(points) {
  return outlinedThing(48, 48, (part) => points.slice(1).forEach(([x, y], i) => part.line(28 + points[i][0], 44 + points[i][1], 28 + x, 44 + y, PALETTE.wood[i === points.length - 2 ? 4 : 3])));
}

const SEA_THINGS = {
  fish: (part) => { part.blob(8, 6, 5, 3, PALETTE.blue, 0.2); part.rect(1, 4, 3, 5, PALETTE.blue[2]); part.rect(3, 5, 1, 3, PALETTE.blue[2]); part.dot(11, 5, OUTLINE); },
  bigFish: (part) => { part.blob(10, 7, 7.5, 4.5, PALETTE.teal, 0.15); part.rect(1, 3, 3, 8, PALETTE.teal[2]); part.rect(8, 2, 4, 1, PALETTE.teal[1]); part.dot(14, 6, OUTLINE); part.rect(10, 7, 2, 2, PALETTE.teal[2]); },
  boot: (part) => { part.rect(5, 1, 5, 8, PALETTE.brown[3]); part.rect(5, 7, 9, 3, PALETTE.brown[3]); part.rect(9, 3, 1, 4, PALETTE.brown[2]); part.rect(5, 10, 9, 1, PALETTE.brown[0]); part.rect(5, 1, 5, 1, PALETTE.brown[4]); part.rect(12, 7, 2, 1, PALETTE.skin[3]); },
  pouch: (part) => { part.blob(9, 8, 5, 4, PALETTE.orange); part.rect(7, 2, 4, 2, PALETTE.red[2]); part.rect(8, 7, 2, 2, PALETTE.gold[4]); },
};
const GULL_FRAMES = [['w.....w', '.w...w.', '..www..', '...w...'], ['.......', 'wwwwwww', '..www..', '...w...'], ['.......', '..www..', '.wwwww.', 'w.....w']];
const GULL_FLAPS = [0, 1, 2, 1, 0, 1, 2, 1, 1, 1, 1, 1, 1, 1]; // a few beats, then it glides

// The small pictures of the shop.
const DEAL_PICTURES = {
  sails: () => outlinedThing(13, 13, (part) => {
    const { white, red, wood } = PALETTE;
    part.rect(6, 1, 1, 11, wood[2]);
    part.rect(1, 2, 11, 1, wood[3]);
    for (let row = 0; row < 7; row += 1) for (let x = 1; x < 11; x += 1) part.dot(x + (row > 1 && row < 5 ? 1 : 0), 3 + row, Math.floor(x / 2) % 2 ? red[3] : white[4]);
  }),
  hold: () => outlinedThing(13, 15, (part) => drawKeg(part, 2, 2)),
  chest: () => outlinedThing(17, 15, (part) => {
    const { wood, gold, brown } = PALETTE;
    part.rect(1, 1, 15, 4, wood[1]);
    part.rect(1, 1, 15, 1, wood[3]);
    part.rect(1, 5, 15, 3, brown[0]);
    part.rect(3, 6, 11, 2, gold[3]);
    part.rect(5, 5, 7, 1, gold[4]);
    part.rect(1, 8, 15, 6, wood[2]);
    part.rect(1, 8, 15, 1, wood[4]);
    [3, 12].forEach((x) => part.rect(x, 8, 2, 6, gold[2]));
    part.rect(7, 9, 3, 3, gold[3]);
  }),
  master: () => outlinedThing(20, 21, (part) => drawBust(part, MASTER_LOOK, 4, 5, false)),
  fish: () => outlinedThing(20, 14, SEA_THINGS.bigFish),
  festival: () => outlinedThing(17, 17, (part) => {
    const { red, white, gold, wood, blue, leaf } = PALETTE;
    part.line(3, 15, 7, 9, wood[3]);
    [[5, 9], [6, 8], [7, 7], [8, 6], [9, 5]].forEach(([x, y], i) => part.line(x, y, x + 3, y + 3, i % 2 ? white[4] : red[3]));
    part.shape([[10, 2], [14, 2], [14, 7], [12, 7]], gold);
    [[2, 3, gold[3]], [5, 1, blue[3]], [14, 11, leaf[3]], [12, 14, red[3]]].forEach(([x, y, color]) => part.rect(x, y, 1, 1, color));
  }),
};

// ---- the people of the harbour: they carry something only when they have to, and they do not stay glad or sad for long
const MOOD_SECONDS = 1.7;
class DockHand extends Walker {
  constructor(look, x, y, { isCarrying = false, flipped = false } = {}) {
    super(look, x, y);
    this.home = { x, y, flipped };
    this.flipped = flipped;
    this.isCarrying = isCarrying;
    this.isBusy = false;
    this.untilLook = randomBetween(3, 9);
  }

  pose() {
    return { ...super.pose(), itemHidden: !this.isCarrying };
  }

  feel(reaction) {
    this.reaction = reaction;
    this.reactionTime = 0;
  }

  go(x, y, onArrive, options = {}) {
    this.walk([{ x, y }], { speed: 27, onArrive, ...options });
  }

  goHome() {
    const { x, y, flipped } = this.home;
    this.go(x, y, () => {
      this.isBusy = false;
      this.turnTo(flipped);
    });
  }

  update(delta) {
    super.update(delta);
    if (this.reaction && this.reactionTime > MOOD_SECONDS) this.reaction = null;
    this.untilLook -= delta;
    if (this.untilLook > 0) return;
    this.untilLook = randomBetween(5, 14);
    this.lookAround();
  }
}

// ---- the crane rolls to a ship, lifts the extra load out of it and lets it down into the chest
const CRANE = { rest: 97, reach: 13, y: 81, beam: 41, up: 50, deck: 65, chest: 73 }; // rows and columns
const CRANE_SPEED = { x: 46, hook: 42 }; // squares per second
class HarbourCrane {
  constructor() {
    this.x = CRANE.rest;
    this.hook = CRANE.up;
    this.steps = [];
    this.load = null;
    this.swing = 0; // the rope hangs behind when the crane starts and goes on when it stops
    this.swingSpeed = 0;
    this.speed = 0;
    this.pictures = [0, 1].map((turn) => outlinedThing(34, 46, (part) => this.drawPicture(part, turn)));
    this.hookPicture = outlinedThing(7, 7, (part) => { part.rect(3, 1, 1, 2, PALETTE.stone[4]); part.map(['.s', '.s', 's.'], { s: PALETTE.stone[3] }, 4, 2); part.rect(1, 4, 3, 1, PALETTE.stone[3]); part.dot(1, 3, PALETTE.stone[3]); });
    this.loadPicture = outlinedThing(13, 13, (part) => {
      part.line(6, 1, 2, 4, PALETTE.plaster[1]);
      part.line(6, 1, 10, 4, PALETTE.plaster[1]);
      part.blob(6.5, 8, 5, 4, PALETTE.plaster, 0.05);
      part.rect(5, 7, 3, 3, PALETTE.gold[3]);
      part.dot(5, 7, PALETTE.gold[4]);
    });
  }

  drawPicture(part, turn) {
    const { wood, stone, red } = PALETTE;
    part.rect(9, 6, 3, 34, wood[3]);
    part.rect(11, 6, 1, 34, wood[2]);
    part.line(12, 16, 20, 7, wood[2]);
    part.line(12, 17, 21, 7, wood[2]);
    part.rect(2, 4, 28, 2, wood[4]);
    part.rect(2, 5, 28, 1, wood[3]);
    part.rect(2, 6, 5, 6, stone[2]);
    part.rect(2, 6, 5, 1, stone[3]);
    part.rect(8, 1, 5, 3, red[2]);
    part.rect(8, 1, 5, 1, red[3]);
    part.rect(4, 38, 14, 3, wood[2]);
    part.rect(4, 38, 14, 1, wood[4]);
    [6, 15].forEach((x) => {
      part.blob(x + 0.5, 42.5, 2.5, 2.5, stone);
      part.dot(x + (turn ? 1 : -1), 42, stone[0]);
    });
  }

  get isFree() {
    return this.steps.length === 0;
  }

  // x is the middle of the ship. onDrop is called when the load falls into the chest.
  fetch(x, onDrop) {
    this.load = null;
    this.steps = [
      { key: 'x', to: x - CRANE.reach }, { key: 'hook', to: CRANE.deck, after: () => { this.load = onDrop; } },
      { key: 'hook', to: CRANE.up }, { key: 'x', to: CHEST.x - CRANE.reach },
      { key: 'hook', to: CRANE.chest, after: () => this.drop() }, { key: 'hook', to: CRANE.up }, { key: 'x', to: CRANE.rest },
    ];
  }

  drop() {
    const onDrop = this.load;
    this.load = null;
    onDrop?.();
  }

  // Back to its place at once, for the moment when the king comes or goes.
  reset() {
    Object.assign(this, { x: CRANE.rest, hook: CRANE.up, steps: [], load: null, swing: 0, swingSpeed: 0, speed: 0 });
  }

  update(delta) {
    const before = this.x;
    this.takeStep(delta);
    const speed = (this.x - before) / delta;
    const push = clamp((speed - this.speed) / delta, -400, 400);
    this.speed = speed;
    this.swingSpeed += (-push * 0.55 - this.swing * 30 - this.swingSpeed * 2.2) * delta;
    this.swing = clamp(this.swing + this.swingSpeed * delta, -6, 6);
  }

  takeStep(delta) {
    const step = this.steps[0];
    if (!step) return;
    if (step.time === undefined) Object.assign(step, { time: 0, from: this[step.key], seconds: 0.22 + Math.abs(step.to - this[step.key]) / CRANE_SPEED[step.key] });
    step.time += delta;
    const share = shareOf(step.time, 0, step.seconds);
    this[step.key] = step.from + (step.to - step.from) * smooth(share);
    if (share < 1) return;
    this.steps.shift();
    step.after?.();
  }

  draw(painter) {
    drawShadow(painter, this.x + 0.5, CRANE.y, 10, 0.28);
    painter.stamp(this.pictures[Math.floor(this.x / 2) & 1], this.x - 10, CRANE.y - 45);
  }

  drawHook(painter) {
    const long = this.hook - CRANE.beam;
    const x = this.x + CRANE.reach;
    const offsetAt = (row) => Math.round(this.swing * (row / 24));
    for (let row = 0; row < long; row += 1) painter.rect(x + offsetAt(row), CRANE.beam + row, 1, 1, OUTLINE);
    if (this.load) painter.stamp(this.loadPicture, x - 6 + offsetAt(long), this.hook - 1);
    else painter.stamp(this.hookPicture, x - 3 + offsetAt(long), this.hook - 1);
  }
}

// ---- the festival: it gets dark over the sea, flags hang along the quay and fireworks go up. All of it is ready-made
// drawings on a clock of its own; the people and the sounds are in startFestival() below.
const SHOW = { dusk: 0.9, guests: 5.2, over: 7.4 }; // seconds
const DUSK = '#1f1a57';
const ROCKET = { rise: 0.62, from: 60, burst: 1.45 }; // seconds, a row of the sea, seconds
const ROCKETS = [ // the seconds until it bursts, where, its colours
  { at: 1.3, x: 57, y: 24, ramps: ['red', 'gold'] }, { at: 2.1, x: 166, y: 21, ramps: ['blue', 'white'] }, { at: 2.75, x: 98, y: 27, ramps: ['leaf', 'gold'] },
  { at: 3.4, x: 70, y: 20, ramps: ['purple', 'blue'] }, { at: 3.85, x: 178, y: 26, ramps: ['orange', 'red'] }, { at: 4.7, x: 104, y: 27, ramps: ['gold', 'gold'], isCrown: true },
];
const CROWN_SPARKS = ['x.....x.....x', '.............', 'xx...x.x...xx', '.............', 'x..x.....x..x', '.............', 'x.x.x.x.x.x.x', '.............', 'x.x.x.x.x.x.x'];
const BURST = { size: 45, frames: 22 };

// Where the sparks of a rocket end, from its middle: two rings, or a crown.
function sparksOf(isCrown) {
  if (isCrown) return CROWN_SPARKS.flatMap((row, y) => [...row].flatMap((letter, x) => (letter === 'x' ? [{ x: (x - 6) * 2.6, y: (y - 4) * 2.2, ring: 0 }] : [])));
  return [[16, 18], [9, 10]].flatMap(([count, far], ring) => Array.from({ length: count }, (_, i) => {
    const angle = ((i + ring / 2) / count) * Math.PI * 2;
    return { x: Math.cos(angle) * far, y: Math.sin(angle) * far, ring };
  }));
}

// One drawing of a burst: a glow that thins out square by square, and sparks that fly out, hang and go out.
function drawBurst({ ramps, isCrown }, age) {
  const layer = new PixelLayer(BURST.size, BURST.size);
  const middle = (BURST.size - 1) / 2;
  const colors = ramps.map((name) => PALETTE[name]);
  const grown = 1 - (1 - age) ** 3.4;
  const glow = 17 * grown;
  for (let y = 0; y < BURST.size; y += 1) {
    for (let x = 0; x < BURST.size; x += 1) {
      const far = Math.hypot(x - middle, y - middle) / glow;
      if (!isCrown && far < 1 && (1 - far) * 0.9 * (1 - age) ** 1.6 > ditherAt(x, y) + 0.5) layer.dot(x, y, colors[0][far < 0.4 ? 3 : 2]);
    }
  }
  sparksOf(isCrown).forEach(({ x, y, ring }, i) => {
    if (age > 0.6 && noiseAt(i, 4) < (age - 0.6) / 0.4) return;
    const color = age < 0.12 ? '#ffffff' : colors[ring][age < 0.6 ? 4 : 3];
    const fall = (isCrown ? 2 : 6) * age * age;
    const isTwinkling = age > 0.45 && (i + Math.floor(age * BURST.frames)) % 3 === 0;
    [1, 0.86, 0.7].slice(0, age < 0.5 && !isCrown ? 3 : 1).forEach((share, back) => {
      const size = back === 0 && !isTwinkling && age < 0.75 ? 2 : 1;
      layer.rect(middle + x * grown * share - size / 2 + 0.5, middle + y * grown * share + fall - size / 2 + 0.5, size, size, back === 2 ? colors[ring][2] : color);
    });
  });
  return layer;
}

// Little flags on a rope, along the whole quay.
function drawGarland(part) {
  const colors = ['red', 'gold', 'blue', 'white', 'leaf', 'purple'].map((name) => PALETTE[name]);
  for (let x = 0; x < VIEW.width; x += 1) {
    const sag = Math.round(arch((x % 26) / 26) * 3);
    part.rect(x, 1 + sag, 1, 1, PALETTE.plaster[2]);
    if (x % 5 === 2) {
      const ramp = colors[Math.floor(x / 5) % colors.length];
      part.rect(x - 1, 2 + sag, 3, 2, ramp[3]);
      part.rect(x, 4 + sag, 1, 1, ramp[2]);
    }
  }
}

class HarbourFestival {
  constructor(quay) {
    this.time = null; // null when there is no festival
    this.garland = outlinedThing(VIEW.width, 10, drawGarland);
    this.quay = new PixelLayer(quay.width, quay.height); // the same quay in the evening
    this.quay.stamp(quay);
    this.quay.context.globalCompositeOperation = 'source-atop';
    this.quay.context.globalAlpha = 0.4;
    this.quay.rect(0, 0, quay.width, quay.height, DUSK);
    this.bursts = null;
  }

  get isOn() {
    return this.time !== null;
  }

  // The drawings are made when they are needed for the first time.
  prepare() {
    this.bursts ??= ROCKETS.map((rocket) => Array.from({ length: BURST.frames }, (_, i) => drawBurst(rocket, (i + 0.5) / BURST.frames)));
  }

  start() {
    this.prepare();
    this.time = 0;
  }

  stop() {
    this.time = null;
  }

  update(delta) {
    if (!this.isOn) return;
    this.time += delta;
    if (this.time > SHOW.over + SHOW.dusk) this.stop();
  }

  // 0 by day, 1 in the middle of the festival.
  get share() {
    return this.isOn ? smooth(Math.min(shareOf(this.time, 0, SHOW.dusk), 1 - shareOf(this.time, SHOW.over, SHOW.dusk))) : 0;
  }

  drawSky(painter, placeInSky) {
    if (!this.isOn || wantsLessMotion.matches) return;
    painter.faded(this.share * 0.76, () => painter.rect(0, -CEILING_HEIGHT, VIEW.width, SEA.quay + CEILING_HEIGHT, DUSK));
    for (let i = 0; i < 26; i += 1) {
      const light = this.share * (0.45 + 0.4 * Math.sin(this.time * 3 + i * 2));
      painter.rect(Math.floor(noiseAt(i, 8) * VIEW.width), Math.floor(noiseAt(i, 9) * 32) - 4, 1, 1, `rgba(255, 246, 222, ${Math.max(0, light)})`);
    }
    ROCKETS.forEach((rocket, i) => this.drawRocket(painter, rocket, i, placeInSky(rocket.x)));
  }

  drawRocket(painter, { at, y, ramps }, i, x) {
    const up = shareOf(this.time, at - ROCKET.rise, ROCKET.rise);
    const age = (this.time - at) / ROCKET.burst;
    if (up === 0 || age >= 1) return;
    if (up < 1) {
      for (let k = 0; k < 7; k += 1) {
        const way = slowDown(Math.max(0, up - k * 0.035));
        const row = ROCKET.from + (y - ROCKET.from) * way;
        painter.rect(x - 0.5 + Math.sin(way * 9) * 1.2 + (k % 2) * 0.5, row, 1, k === 0 ? 2 : 1, k === 0 ? '#ffffff' : PALETTE.gold[k < 4 ? 4 : 2]);
      }
      return;
    }
    const picture = this.bursts[i][Math.floor(age * BURST.frames)];
    painter.stamp(picture, x - picture.width / 2, y - picture.height / 2);
    // it shines on the water
    painter.faded((1 - age) * 0.6, () => {
      for (let k = 0; k < 6; k += 1) painter.rect(x - 9 + k + Math.sin(this.time * 5 + k * 2) * 2, SEA.top + 4 + k * 5, 18 - k * 2 - (k % 2) * 4, 1, PALETTE[ramps[0]][3]);
    });
  }

  // The garland unrolls along the quay, and is rolled up again.
  drawQuay(painter) {
    if (!this.isOn) return;
    if (!wantsLessMotion.matches) painter.faded(this.share, () => painter.stamp(this.quay, 0, -CEILING_HEIGHT));
    painter.within(0, 0, VIEW.width * this.share, VIEW.height, () => painter.stamp(this.garland, 0, SEA.quay - 1));
  }
}

const moreGold = (perHour) => `+${perHour} an hour`; // the shop only says what a ship or an upgrade adds

class HarbourPlace extends Place {
  constructor(tools, fleet) {
    super('harbour', tools);
    this.fleet = fleet;
    this.drawPictures();
    this.coins = []; // on their way to the chest; the crane holds the "isHeld" one
    this.shownGold = fleet.gold; // follows the coins that land in the chest
    this.levels = { ...fleet.levels }; // what can be seen of the upgrades, it changes when the price is paid
    this.plans = []; // things that happen a bit later: { left, run }
    this.lid = 0; // 0 closed, 1 open
    this.spring = { size: 0, speed: 0 }; // the chest is a spring
    this.collectedAt = -9;
    this.crane = new HarbourCrane();
    this.festival = new HarbourFestival(this.quay);
    this.guests = []; // they come for a festival
    this.known = { crane: fleet.hasCrane, light: fleet.hasLight };
    this.unload = []; // berths where sacks wait
    this.fishing = { state: 'rest', time: 0 };
    this.fishInBucket = 0;
    this.addPeople();
    this.buildPage();
    fleet.onHome = (ship, amount) => this.welcome(ship, amount);
    fleet.onMaster = () => this.sendMaster();
    fleet.onGuests = () => { if (!this.isHere) this.welcomeGuests(); }; // they go to the town when the king does not watch
  }

  drawPictures() {
    this.view = buildScene(drawHarbourView, true);
    this.quay = buildScene((layer) => { drawQuay(layer); drawOffice(layer); });
    this.rock = outlinedThing(24, 46, drawSeaRock);
    tintLayer(this.rock, 0.3);
    this.lighthouse = outlinedThing(24, 46, drawLighthouse);
    this.beams = { right: BEAM.shares.map(drawLightBeam) };
    this.beams.left = this.beams.right.map(mirrored);
    this.chests = new Map();
    this.cloud = drawCloud();
    tintLayer(this.cloud, TINT.view);
    this.things = Object.fromEntries(Object.entries(SEA_THINGS).map(([name, draw]) => [name, outlinedThing(20, 14, draw)]));
    this.gulls = GULL_FRAMES.map((rows) => {
      const gull = new PixelLayer(7, 4);
      gull.map(rows, { w: '#ffffff' }, 0, 0);
      return gull;
    });
    this.farShips = SHIP_KINDS.map((kind) => {
      const ship = drawSmallShip(kind, '#6d5f92');
      tintLayer(ship, 0.18);
      return { right: ship, left: mirrored(ship) };
    });
    this.bollard = outlinedThing(8, 9, drawBollard);
    this.buoy = outlinedThing(9, 11, drawBuoy);
    this.buckets = [false, true].map((hasFish) => outlinedThing(12, 15, (part) => drawBucket(part, hasFish)));
    this.cats = [0, 1, 2].map((tail) => [false, true].map((isBlinking) => outlinedThing(15, 15, (part) => drawQuayCat(part, tail, isBlinking))));
    this.rods = Object.fromEntries(Object.entries(ROD_POSES).map(([name, points]) => [name, drawRod(points)]));
    const coin = drawSmallCoin();
    this.coinFrames = COIN_TURN.map((share) => squeezed(coin, share));
  }

  addPeople() {
    this.hands = HAND_LOOKS.map((look, i) => new DockHand(look, [97, 200][i], 86, { flipped: i > 0 }));
    this.wright = new DockHand(WRIGHT_LOOK, 161, 86, { isCarrying: true, flipped: true });
    this.fisher = new DockHand({ ...NEW_PEOPLE.nemo.look, item: null }, FISHER.x, FISHER.y, { flipped: true });
    this.master = new DockHand(MASTER_LOOK, 18, 85);
  }

  get people() {
    return [...this.hands, this.wright, this.fisher, ...(this.isMasterHere ? [this.master] : []), ...this.guests];
  }

  get layout() {
    return isPhoneUpright.matches ? HARBOUR_UPRIGHT : HARBOUR_WIDE;
  }

  // Something that happens a bit later, for example when the coins have arrived.
  plan(seconds, run) {
    if (wantsLessMotion.matches) run();
    else this.later(seconds, run);
  }

  later(seconds, run) {
    this.plans.push({ left: seconds, run });
  }

  // ---- buttons
  buildPage() {
    this.chestButton = this.add('button', 'chest-button');
    this.chestButton.type = 'button';
    this.chestPlate = document.createElement('b');
    this.chestButton.append(this.chestPlate);
    this.put(this.chestButton, CHEST.x, CHEST.y);
    this.chestButton.addEventListener('click', () => this.collect());
    this.board = this.add('div', 'fleet-board');
    this.board.innerHTML = '<p class="pace"></p><ul aria-label="Your ships"></ul>';
    [this.pace, this.list] = this.board.children;
    this.berths = [];
    this.shop = this.add('div', 'shop');
    this.deals = [
      this.addDeal(() => this.shipDeal()), ...Object.keys(UPGRADES).map((name) => this.addDeal(() => this.upgradeDeal(name))),
      this.addDeal(() => this.masterDeal()), this.addDeal(() => this.fishingDeal()),
    ];
    // Whoever pulls a fish cannot wait for the finger to go up again.
    this.deals.at(-1).button.addEventListener('pointerdown', () => { if (this.fishing.state === 'bite') this.pull(); });
  }

  // describe() returns { title, detail, price, picture, share, canBuy, buy }. "share" is how much of the price is there,
  // "isGain" writes the detail large.
  addDeal(describe) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'deal';
    button.innerHTML = '<span class="deal-face"><b></b><span class="deal-picture"></span><span></span><i></i></span>';
    const [title, picture, detail, price] = button.firstElementChild.children;
    const entry = { describe, button, title, picture, detail, price, shown: '', drawn: null };
    button.addEventListener('click', () => {
      const deal = describe();
      if (deal.canBuy) deal.buy();
      else this.refuse(entry, deal);
      this.refresh();
    });
    this.shop.append(button);
    return entry;
  }

  // Too poor: the card shakes its head and says how much is missing.
  refuse({ button, price }, { cost }) {
    sound.play('refuse', { volume: 0.2 });
    if (!wantsLessMotion.matches) button.animate({ transform: ['none', 'translateX(-4%)', 'translateX(3.5%)', 'translateX(-2%)', 'none'] }, 320);
    if (!cost) return;
    const gold = this.stockBar.amountOf('gold');
    const missing = cost - gold;
    const onlyKeeps = missing <= 0; // there is enough for the price, but not for the visitors after it
    price.textContent = onlyKeeps ? `Keep ${KEPT_FOR_KING}!` : `${shortAmount(missing)} more!`;
    clearTimeout(this.priceTimer);
    this.priceTimer = setTimeout(() => this.deals.forEach((entry) => { entry.shown = ''; }), 1100);
  }

  refresh() {
    this.deals.forEach((entry) => {
      const { title, detail, price, picture, share = 1, canBuy, isDone, isCalling, isGain } = entry.describe();
      const shown = [title, detail, price, canBuy, share].join('|');
      if (shown === entry.shown) return;
      entry.shown = shown;
      entry.title.textContent = title;
      entry.detail.textContent = detail;
      entry.detail.classList.toggle('is-gain', Boolean(isGain));
      entry.price.textContent = price;
      entry.price.style.setProperty('--share', share);
      entry.button.classList.toggle('is-poor', !canBuy);
      entry.button.classList.toggle('is-done', Boolean(isDone));
      entry.button.classList.toggle('is-calling', Boolean(isCalling));
      entry.button.setAttribute('aria-disabled', String(!canBuy));
      if (entry.drawn !== picture) this.drawDeal(entry, picture);
    });
    this.refreshChest();
    this.refreshList();
  }

  drawDeal(entry, picture) {
    const layer = DEAL_PICTURES[picture] ? DEAL_PICTURES[picture]() : drawSmallShip(SHIP_KINDS.find(({ id }) => id === picture));
    entry.drawn = picture;
    entry.picture.innerHTML = pictureOf(layer);
    entry.picture.style.setProperty('--squares', layer.width);
  }

  refreshChest() {
    const { fleet } = this;
    const isFull = this.shownGold >= fleet.room;
    const gold = shortAmount(Math.round(this.shownGold)); // older kingdoms can have more than fits in
    const words = isFull ? `Full! ${gold}` : `${gold} / ${shortAmount(fleet.room)}`;
    if (words === this.chestWords) return;
    this.chestWords = words;
    this.chestPlate.textContent = words;
    this.chestButton.classList.toggle('is-full', isFull);
    this.chestButton.setAttribute('aria-label', `Collect ${Math.round(this.shownGold)} gold`);
  }

  // Every ship with the seconds until it is back.
  refreshList() {
    const { fleet } = this;
    const pace = fleet.isResting ? 'Resting until morning' : `${fleet.goldPerHour} gold an hour`;
    if (pace !== this.shownPace) this.pace.textContent = pace;
    this.shownPace = pace;
    fleet.ships.forEach((ship, i) => {
      if (!this.berths[i]) this.addToList(ship);
      const { part, left } = fleet.whereIs(ship);
      const words = part === 'dock' ? 'here' : `${Math.ceil(left)} s`;
      const berth = this.berths[i];
      if (words === berth.words) return;
      berth.words = words;
      berth.time.textContent = words;
      berth.entry.classList.toggle('is-home', part === 'dock');
    });
  }

  addToList({ kind }) {
    const entry = document.createElement('li');
    const time = document.createElement('b');
    const layer = drawSmallShip(kind);
    entry.innerHTML = pictureOf(layer);
    entry.firstElementChild.style.setProperty('--squares', layer.width);
    entry.title = kind.name;
    entry.append(time);
    this.list.append(entry);
    this.berths.push({ entry, time, words: '' });
  }

  // ---- the shop
  // The coins fly to "spot"; what they are for happens when they are there.
  pay(cost, spot, onPaid, deal = 0) {
    this.move({ gold: -cost }, spot);
    sound.play('upgrade', { volume: 0.45, delay: wantsLessMotion.matches ? 0 : PAID_AFTER });
    this.plan(PAID_AFTER, () => {
      this.levels = { ...this.fleet.levels };
      this.scatter(spot.x, spot.y, PALETTE.gold, 14, 1);
      onPaid();
    });
    if (!wantsLessMotion.matches) this.deals[deal].button.animate({ transform: ['scale(.94)', 'scale(1.05)', 'none'] }, { duration: 340, easing: SPRING });
    this.saveSoon?.();
  }

  priceOf(cost) {
    const gold = this.stockBar.amountOf('gold');
    const spendable = Math.max(0, gold - KEPT_FOR_KING);
    const steps = Math.floor((spendable / cost) * 20);
    const share = Math.min(1, steps / 20);
    return { cost, price: `${shortAmount(cost)} gold`, canBuy: spendable >= cost, share };
  }

  shipDeal() {
    const { fleet } = this;
    const { nextShip } = fleet;
    if (!nextShip) return this.festivalDeal();
    return {
      ...this.priceOf(nextShip.cost), title: `New ${nextShip.kind}`, detail: moreGold(nextShip.perHour), isGain: true, picture: nextShip.id,
      buy: () => {
        const berth = fleet.ships.length;
        this.pay(nextShip.cost, { x: this.layout.berths[berth], y: 68 }, () => this.wright.feel('happy'));
        fleet.buyShip();
        sound.play('launch', { volume: 0.4, delay: PAID_AFTER + 0.35 });
      },
    };
  }

  // Every berth is taken, so the king can celebrate that, again and again.
  festivalDeal() {
    const { fleet } = this;
    const deal = { title: 'Sea festival', picture: 'festival' };
    if (this.festival.isOn || fleet.guests > 0) return { ...deal, detail: 'Look at the sky!', price: 'Hurray!', canBuy: false, isDone: true };
    return {
      ...deal, ...this.priceOf(fleet.festivalCost), detail: `${fleet.festivalPeople} guests stay for good`,
      buy: () => {
        this.pay(fleet.festivalCost, { x: 104, y: 62 }, () => this.startFestival());
        fleet.holdFestival();
        this.festival.prepare();
      },
    };
  }

  upgradeDeal(name) {
    const { fleet } = this;
    const { title } = UPGRADES[name];
    const level = fleet.levels[name];
    const deal = { title: level > 0 ? `${title} ${level + 1}` : title, picture: name };
    if (fleet.isAtBest(name)) return { ...deal, title, detail: 'As good as it gets', price: 'Done', canBuy: false, isDone: true };
    const price = this.priceOf(fleet.costOf(name));
    const detail = name === 'chest' ? `Room for ${fleet.moreRoom} more` : moreGold(UPGRADES[name].perHour);
    return {
      ...deal, ...price, detail, isGain: true,
      buy: () => {
        const cost = fleet.costOf(name);
        fleet.improve(name);
        if (name === 'chest') this.pay(cost, { x: CHEST.x, y: CHEST.y - 14 }, () => this.showBetterChest(), 3);
        else this.pay(cost, { x: 145, y: 66 }, () => this.showBetterShips(name), name === 'sails' ? 1 : 2);
      },
    };
  }

  showBetterChest() {
    this.spring.speed -= 5;
    this.puff(CHEST.x, CHEST.y - 1, PALETTE.plaster[3], 8, { spread: 40, rise: 4 });
    this.showGain(CHEST.x, CHEST.y - 37, 'A bigger chest!', 'is-name');
  }

  // A happy hop goes through the whole fleet.
  showBetterShips(name) {
    this.showGain(145, 50, name === 'sails' ? 'Whoosh! Faster!' : 'More room for gold!', 'is-name');
    this.wright.feel('happy');
    this.fleet.ships.forEach((ship, i) => {
      ship.hopAt = this.time + i * 0.09;
      const { x, y, isFar } = this.placeOfShip(ship, i);
      if (!isFar) this.scatter(x, y - 8, PALETTE.white, 5, 0.6);
    });
  }

  masterDeal() {
    const { fleet } = this;
    const deal = { title: 'Harbour master', picture: 'master' };
    if (fleet.hasMaster) return { ...deal, detail: 'Carries the gold to you', price: 'Hired', canBuy: false, isDone: true };
    return {
      ...deal, ...this.priceOf(MASTER_COST), detail: 'Empties the chest for you',
      buy: () => {
        fleet.hasMaster = true;
        this.pay(MASTER_COST, { x: 12, y: 72 }, () => this.hireMaster(), 4);
      },
    };
  }

  // He steps out of his office.
  hireMaster() {
    this.isMasterHere = true;
    Object.assign(this.master, { x: 9, y: 81, isBusy: false, isCarrying: false, path: [] });
    this.master.go(this.master.home.x, this.master.home.y, () => this.master.feel('happy'));
    this.showGain(30, 54, 'At your service!', 'is-name');
  }

  // ---- the festival
  startFestival() {
    this.festival.start();
    sound.play('fanfare', { volume: 0.45, delay: 0.15 });
    this.fleet.ships.forEach((ship, i) => {
      ship.hopAt = this.time + 0.1 + i * 0.1;
      sound.play('shipbell', { volume: 0.2, tone: 5 - i * 2, delay: 0.1 + i * 0.1 });
    });
    this.guests = [[-10, 76], [218, 147], [228, 181]].map(([from, to], i) => {
      const guest = new DockHand(villagerLook(i % 2 === 0, null), from, 88);
      guest.go(to, 88, () => guest.feel('happy'), { speed: 42 });
      return guest;
    });
    if (!wantsLessMotion.matches) ROCKETS.forEach(({ at, isCrown }, i) => {
      this.later(at - ROCKET.rise, () => sound.play('whoosh', { volume: 0.18, tone: i }));
      this.later(at, () => {
        sound.play('stamp', { volume: isCrown ? 0.6 : 0.42, tone: 3 - (i % 3) * 2 });
        sound.play('shimmer', { volume: isCrown ? 0.3 : 0.14, tone: (i % 3) * 2 });
      });
    });
    [1.5, 3.6, SHOW.guests].forEach((seconds) => this.later(seconds, () => this.cheer()));
    [1.4, SHOW.guests].forEach((seconds) => this.later(seconds, () => sound.play('cheer', { volume: 0.3 })));
    this.later(SHOW.guests, () => {
      sound.play('win', { volume: 0.35 });
      this.showGain(104, 46, 'They all want to stay!', 'is-name');
      this.welcomeGuests();
    });
    this.later(SHOW.over, () => this.guests.forEach((guest) => guest.go(-12, 89, () => { this.guests = this.guests.filter((other) => other !== guest); }, { speed: 40 })));
  }

  // Hats up, one after the other along the quay.
  cheer() {
    this.people.forEach((person) => this.later(Math.abs(person.x - 104) * 0.004, () => person.feel('happy')));
  }

  // The guests of a festival become people of the town.
  welcomeGuests() {
    const { fleet } = this;
    const people = fleet.guests;
    fleet.guests = 0;
    if (this.isHere) this.move({ people }, { x: 104, y: 66 });
    else this.giveToKing({ people });
    this.saveSoon?.();
  }

  // ---- gold
  welcome(ship, amount) {
    if (!this.isHere) return;
    const berth = this.fleet.ships.indexOf(ship);
    const x = this.layout.berths[berth];
    sound.play(ship.isNew ? 'shipbell' : 'gull', { volume: ship.isNew ? 0.5 : 0.08 });
    this.scatter(x, SEA.quay - 1, ['', '', '#ffffff', PALETTE.blue[4], '#ffffff'], 7, 0.55);
    if (ship.isNew) {
      this.showGain(x, 38, ship.kind.name, 'is-name');
      this.hands.forEach((hand) => hand.feel('happy'));
      this.scatter(x, 50, PALETTE.gold, 14, 1.1);
      return;
    }
    if (amount === 0 && this.fleet.isFull) {
      this.showGain(x, 52, 'The chest is full!', 'is-name is-bad');
      this.spring.speed += 2;
      return;
    }
    if (amount === 0) { // only a part of a coin
      this.showGain(x, 52, 'Ahoy!', 'is-name');
      return;
    }
    this.unload.push(berth);
    this.bringCoins(berth, x, amount);
  }

  bringCoins(berth, x, amount) {
    if (wantsLessMotion.matches) {
      this.showGain(x, 52, `+${shortAmount(amount)}`);
      return;
    }
    const y = this.layout.rows[berth] - 7;
    const canLift = this.fleet.hasCrane && this.crane.isFree;
    const lifted = canLift ? Math.ceil(amount / 3) : 0; // a single coin is carried by the crane alone
    const count = Math.min(6, amount - lifted);
    if (count > 0) this.showGain(x, 52, `+${shortAmount(amount - lifted)}`);
    sharesOf(amount - lifted, count).forEach((share, i) => this.coins.push({ share, x: x + randomBetween(-4, 4), y, time: -i * 0.08, index: i }));
    if (lifted === 0) return;
    const held = { share: lifted, time: 0, isHeld: true };
    this.coins.push(held);
    this.crane.fetch(x, () => {
      if (!this.coins.includes(held)) return; // the king was faster
      this.landCoin(held);
      this.spring.speed -= 4;
      this.scatter(CHEST.x, CHEST.y - 14, PALETTE.gold, 9, 0.8);
      this.showGain(CHEST.x, CHEST.y - 37, `+${shortAmount(lifted)}`);
      sound.play('pouch', { volume: 0.5 });
    });
  }

  landCoin(coin) {
    coin.isDown = true;
    this.shownGold = Math.min(this.fleet.gold, this.shownGold + coin.share);
  }

  // All gold on its way is in the chest now.
  landCoins() {
    this.coins = [];
    this.shownGold = this.fleet.gold;
  }

  collect() {
    if (this.fleet.gold === 0) {
      this.spring.speed += 2.5;
      this.showGain(CHEST.x, CHEST.y - 37, 'Only a moth!', 'is-name');
      sound.play('refuse', { volume: 0.15 });
      return;
    }
    this.landCoins();
    const amount = this.fleet.empty();
    this.shownGold = 0;
    this.collectedAt = this.time;
    this.spring.speed -= 6;
    sound.play('chest', { volume: 0.7 }); // its coins ring when the first one leaves
    this.plan(FIRST_TOKEN, () => {
      this.spring.speed += 4;
      this.scatter(CHEST.x, CHEST.y - 12, PALETTE.gold, 12, 1);
    });
    this.move({ gold: amount }, { x: CHEST.x, y: CHEST.y - 14 });
    this.saveSoon?.();
  }

  // The harbour master fetches the gold with a sack. When nobody is looking, it is simply there.
  sendMaster() {
    const { fleet, master } = this;
    if (!this.isHere || !this.isMasterHere) {
      this.giveToKing({ gold: fleet.empty() });
      return;
    }
    if (master.isBusy) return;
    master.isBusy = true;
    master.go(CHEST.x - 19, 89, () => {
      this.landCoins();
      fleet.carried = fleet.empty();
      this.shownGold = 0;
      this.collectedAt = this.time;
      master.isCarrying = fleet.carried > 0;
      this.spring.speed -= 4;
      sound.play('pouch', { volume: 0.5 });
      master.go(12, 84, () => {
        master.isCarrying = false;
        const amount = fleet.carried;
        fleet.carried = 0;
        if (amount > 0) this.move({ gold: amount }, { x: 12, y: 72 });
        master.goHome();
      }, { speed: 30, delay: 0.35 });
    }, { speed: 34 });
  }

  giveToKing(goods) {
    this.stockBar.apply(goods).forEach(({ key, difference }) => this.stockBar.move(key, difference));
  }

  // ---- the sacks: a free hand goes to the ship and carries one to the chest. Each hand has his own side of it.
  sendHands() {
    this.hands.forEach((hand) => {
      const side = hand.home.x < CHEST.x ? -1 : 1;
      const isMine = (berth) => Math.sign(this.layout.berths[berth] - CHEST.x) === side;
      if (hand.isBusy || !this.unload.some(isMine)) return;
      const berth = this.unload.findLast(isMine);
      this.unload = this.unload.filter((other) => !isMine(other)); // nobody runs after the ships that came earlier
      hand.isBusy = true;
      const far = Math.max(23, Math.abs(this.layout.berths[berth] - CHEST.x) - 4); // he never stands behind the chest
      hand.go(CHEST.x + side * far, 80, () => {
        hand.isCarrying = true;
        hand.go(CHEST.x + side * 20, 87, () => {
          hand.isCarrying = false;
          this.spring.speed -= 2;
          hand.goHome();
        }, { delay: 0.35 });
      });
    });
  }

  // ---- fishing
  fish() {
    const { fishing, fleet, fisher } = this;
    if (fishing.state === 'rest') {
      if (fleet.worms === 0) {
        this.showGain(FISHER.x, FISHER.y - 34, 'No worms left!', 'is-name');
        sound.play('refuse', { volume: 0.2 });
        return;
      }
      fleet.worms -= 1;
      this.setFishing('cast');
      sound.play('cast', { volume: 0.45, delay: BITE.throwAt });
    } else if (fishing.state === 'bite') this.pull();
    else if (fishing.state === 'wait') {
      this.showGain(FLOAT.x + 8, FLOAT.y - 14, 'Too early!', 'is-name is-bad');
      sound.play('refuse', { volume: 0.25 });
      fisher.feel('sad');
      this.setFishing('rest');
    }
  }

  setFishing(state, extra = {}) {
    this.fishing = { state, time: 0, ...extra };
    if (state === 'wait') this.fishing.until = randomBetween(...BITE.wait);
  }

  // Quick hands never pull out a boot.
  pull() {
    const isQuick = this.fishing.time < BITE.quick;
    let luck = isQuick ? randomBetween(CATCHES[0].chance, 1) : Math.random();
    const prize = CATCHES.find(({ chance }) => {
      luck -= chance;
      return luck < 0;
    }) || CATCHES[1];
    sound.play(prize.sound, { volume: 0.45 });
    this.scatter(FLOAT.x, FLOAT.y, ['', '', '#ffffff', PALETTE.blue[4], '#ffffff'], 14, 0.9);
    this.showGain(FISHER.x + 2, FISHER.y - 45, prize.text, 'is-name');
    this.fisher.feel(prize.change ? 'happy' : 'sad');
    if (prize.change) this.move(prize.change, { x: FISHER.x - 4, y: FISHER.y - 33 });
    this.setFishing('show', { thing: prize.thing, text: prize.text, isFish: Boolean(prize.change?.bread) });
  }

  updateFishing(delta) {
    const { fishing } = this;
    fishing.time += delta;
    const { state, time } = fishing;
    if (state === 'cast' && time > BITE.cast) {
      this.scatter(FLOAT.x, FLOAT.y, ['', '', '#ffffff', PALETTE.blue[4], '#ffffff'], 6, 0.5);
      this.setFishing('wait');
    }
    if (state === 'wait' && !fishing.isHeard && time > fishing.until - SOUND_AHEAD) {
      fishing.isHeard = true;
      sound.play('bite', { volume: 0.7, delay: fishing.until - time });
    }
    if (state === 'wait' && time > fishing.until) {
      this.setFishing('bite');
      this.scatter(FLOAT.x, FLOAT.y, ['', '', '#ffffff', PALETTE.blue[4], '#ffffff'], 7, 0.6);
    }
    if (state === 'bite' && time > BITE.open) {
      this.showGain(FLOAT.x + 8, FLOAT.y - 14, 'It got away!', 'is-name is-bad');
      this.fisher.feel('sad');
      this.setFishing('rest');
    }
    if (state === 'show' && time > BITE.show) {
      if (fishing.isFish) {
        this.fishInBucket += 1;
        this.scatter(FISH_BUCKET.x, FISH_BUCKET.y - 9, ['', '', '#ffffff', PALETTE.blue[4], '#ffffff'], 5, 0.4);
      }
      this.setFishing('rest');
    }
  }

  fishingDeal() {
    const { state, text } = this.fishing;
    const { worms } = this.fleet;
    const [title, detail] = {
      rest: ['Go fishing', worms > 0 ? 'Pull when the float dips' : 'New worms come at dawn'],
      cast: ['Wait for it...', 'Pull when the float dips'],
      wait: ['Wait for it...', 'Pull when the float dips'],
      bite: ['Pull!', 'Now! Now! Now!'],
      show: ['Well, well!', text],
    }[state];
    return { title, detail, picture: 'fish', canBuy: state !== 'rest' || worms > 0, isCalling: state === 'bite', price: countOf(worms, 'worm'), buy: () => this.fish() };
  }

  // ---- taps on the picture: the float, and everything that likes to be touched
  tap(x, y) {
    const isNear = (spot, width, height) => Math.abs(x - spot.x) < width && y < spot.y + 3 && y > spot.y - height;
    if (this.fishing.state !== 'rest' || isNear({ x: 40, y: 82 }, 15, 32)) this.fish();
    else if (!this.greetShip(x, y)) this.greetThings(isNear);
    this.refresh();
  }

  greetShip(x, y) {
    const places = this.fleet.ships.map((ship, i) => ({ ship, ...this.placeOfShip(ship, i) }));
    const touched = places.find(({ ship: { kind }, isFar, ...place }) => !isFar && Math.abs(x - place.x) < kind.width / 2 + 2 && y < place.y + 2 && y > place.y - shipSize(kind).height);
    if (!touched) return false;
    touched.ship.hopAt = this.time;
    this.showGain(clamp(touched.x, 30, 185), touched.y - shipSize(touched.ship.kind).height + 2, touched.ship.kind.name, 'is-name');
    sound.play('shipbell', { volume: 0.3, tone: 5 - this.fleet.ships.indexOf(touched.ship) * 2 });
    return true;
  }

  greetThings(isNear) {
    const { fleet } = this;
    if (fleet.hasLight && isNear(LIGHTHOUSE, 9, 44)) this.showGain(LIGHTHOUSE.x, 14, 'Every trip is 15% shorter!', 'is-name');
    else if (fleet.hasCrane && isNear({ x: this.crane.x, y: CRANE.y }, 9, 44)) this.showGain(this.crane.x, 34, `Lifts ${CRANE_HELP.perHour} gold an hour!`, 'is-name');
    else {
      const person = [...this.hands, this.wright].find(({ x, y }) => isNear({ x, y }, 8, 26));
      if (!person) return;
      person.feel('happy');
      this.showGain(person.x, person.y - 32, oneOf(['Ahoy!', 'Aye, aye!', 'Mind the ropes!']), 'is-name');
    }
    sound.play('hop', { volume: 0.25 });
  }

  press(key) {
    if (key === ' ') this.fish();
    this.refresh();
  }

  // ---- every frame
  enter() {
    const { fleet } = this;
    this.isHere = true;
    this.landCoins();
    this.levels = { ...fleet.levels };
    this.lid = this.shownGold > 0 ? 1 : 0;
    this.unload = [];
    this.fishInBucket = 0;
    this.setFishing('rest');
    this.isMasterHere = fleet.hasMaster;
    this.people.forEach((person) => {
      const { x, y, flipped } = person.home;
      Object.assign(person, { x, y, flipped, path: [], isBusy: false, reaction: null, isCarrying: person === this.wright });
    });
    this.showNewBuildings();
    this.refresh();
  }

  // What was built since the last visit.
  showNewBuildings() {
    const { fleet, known } = this;
    if (fleet.hasCrane && !known.crane) this.celebrate(this.crane.x, 34, `The new crane! ${moreGold(CRANE_HELP.perHour)}`, 0.9);
    if (fleet.hasLight && !known.light) this.celebrate(LIGHTHOUSE.x, 14, `The new lighthouse! ${moreGold(LIGHTHOUSE_HELP.perHour)}`, known.crane ? 0.9 : 2.2);
    this.known = { crane: fleet.hasCrane, light: fleet.hasLight };
  }

  celebrate(x, y, words, seconds) {
    this.plan(seconds, () => {
      this.showGain(x, y, words, 'is-name');
      this.scatter(x, y + 6, PALETTE.gold, 18, 1.2);
      this.wright.feel('happy');
      sound.play('build', { volume: 0.4 });
    });
  }

  leave() {
    this.isHere = false;
    this.giveToKing({ gold: this.fleet.carried });
    this.fleet.carried = 0;
    this.landCoins();
    this.plans = [];
    this.sparks = [];
    this.guests = [];
    this.festival.stop();
    this.crane.reset();
  }

  update(delta) {
    super.update(delta);
    this.people.forEach((person) => person.update(delta));
    this.sendHands();
    this.crane.update(delta);
    this.festival.update(delta);
    this.updateFishing(delta);
    this.updateChest(delta);
    this.updateCoins(delta);
    this.plans.forEach((plan) => { plan.left -= delta; });
    const due = this.plans.filter(({ left }) => left <= 0);
    this.plans = this.plans.filter(({ left }) => left > 0);
    due.forEach(({ run }) => run());
    this.refresh();
  }

  updateChest(delta) {
    const { spring } = this;
    const isOpen = this.shownGold > 0 || this.time - this.collectedAt < 1;
    this.lid = clamp(this.lid + (isOpen ? 1 : -1) * delta * 7, 0, 1);
    spring.speed += (-spring.size * 420 - spring.speed * 15) * delta;
    spring.size = clamp(spring.size + spring.speed * delta, -0.3, 0.3);
    const isFull = this.shownGold >= this.fleet.room;
    if (isFull && Math.floor(this.time / 1.6) !== Math.floor((this.time - delta) / 1.6)) spring.speed += 3; // it calls
  }

  updateCoins(delta) {
    this.coins.forEach((coin) => {
      if (coin.isHeld) return;
      coin.time += delta;
      if (coin.time < COIN_FLIGHT) return;
      this.landCoin(coin);
      this.spring.speed -= 1.4;
      sound.play('coin1', { volume: 0.13, tone: coin.index - 4 });
    });
    this.coins = this.coins.filter(({ isDown }) => !isDown);
    if (this.coins.length === 0) this.shownGold = this.fleet.gold;
  }

  // ---- drawing
  draw() {
    const { painter, fleet } = this;
    painter.stamp(this.view, 0, -CEILING_HEIGHT);
    this.drawSky();
    const places = fleet.ships.map((ship, i) => ({ ship, i, ...this.placeOfShip(ship, i) }));
    places.filter(({ isFar }) => isFar).forEach((place) => this.drawFarShip(place));
    this.drawWaves();
    this.festival.drawSky(painter, this.layout.sky);
    this.drawLight();
    painter.stamp(this.buoy, 66, 36 + this.swell(1.9, 0.7));
    places.filter(({ isFar }) => !isFar).sort((a, b) => a.y - b.y).forEach((place) => this.drawShip(place));
    this.drawFishShadow();
    painter.stamp(this.quay, 0, -CEILING_HEIGHT);
    this.festival.drawQuay(painter);
    places.forEach((place) => this.drawMooring(place));
    if (fleet.hasCrane) this.crane.draw(painter);
    if (fleet.hasCrane && !this.crane.load) this.crane.drawHook(painter);
    this.drawPeople();
    this.drawChest();
    if (fleet.hasCrane && this.crane.load) this.crane.drawHook(painter);
    this.coins.forEach((coin) => this.drawCoin(coin));
    this.drawCatch();
    this.drawSparks();
  }

  // Up and down on the water.
  swell(speed, height, start = 0) {
    return wantsLessMotion.matches ? 0 : Math.sin(this.time * speed + start) * height;
  }

  drawSky() {
    const { painter } = this;
    const drift = wantsLessMotion.matches ? 0 : this.time;
    [[70, 6, 1.1], [170, 1, 0.7]].forEach(([x, y, speed]) => painter.stamp(this.cloud, ((x + drift * speed + 44) % 260) - 44, y));
    for (let i = 0; i < 3; i += 1) {
      const x = ((i * 83 + drift * (7 + i * 2)) % 250) - 20;
      const y = 14 + i * 5 + Math.sin(drift * 0.9 + i * 2) * 3;
      const flap = GULL_FLAPS[Math.floor(drift * 7 + i * 5) % GULL_FLAPS.length];
      painter.stamp(this.gulls[flap], x, y);
    }
  }

  drawWaves() {
    const drift = wantsLessMotion.matches ? 0 : this.time;
    for (let i = 0; i < 46; i += 1) {
      const depth = noiseAt(i, 3);
      const y = SEA.top + 2 + Math.floor(depth * (SEA.quay - SEA.top - 3));
      const x = noiseAt(i, 5) * 220 - 6 + Math.sin(drift * 0.7 + i) * (1 + depth * 2);
      const light = 0.5 + 0.5 * Math.sin(drift * 1.3 + i * 1.7);
      this.painter.rect(x, y, 2 + Math.round(depth * 5), 1, `rgba(255, 255, 255, ${0.12 + light * 0.4})`);
    }
  }

  // The rock of Captain Jonas, and the lighthouse on it.
  drawLight() {
    const { painter } = this;
    const { x, y } = LIGHTHOUSE;
    if (!this.fleet.hasLight) {
      painter.stamp(this.rock, x - 12, y - 42);
      painter.rect(x - 10 + this.swell(1.2, 1), y + 1, 20, 1, 'rgba(255, 255, 255, 0.6)');
      return;
    }
    const turn = wantsLessMotion.matches ? 0.9 : Math.sin(this.time * 0.9);
    const size = Math.floor(Math.abs(turn) * 3.4) - 1;
    const beam = this.beams[turn > 0 ? 'right' : 'left'][Math.min(2, size)];
    if (beam) painter.stamp(beam, turn > 0 ? x + 3 : x - 3 - BEAM.length, y - 46);
    painter.stamp(this.lighthouse, x - 12, y - 42);
    if (size < 0) painter.rect(x - 4, y - 36, 8, 5, 'rgba(255, 255, 255, 0.6)'); // it shines into our eyes
    painter.rect(x - 10 + this.swell(1.2, 1), y + 1, 20, 1, 'rgba(255, 255, 255, 0.6)');
  }

  // Where a ship is now: { x, y, open (sails), isBack (looks to the left), share (while it turns), isMoving, rock, isFar }.
  placeOfShip(ship, i) {
    const { part, since, share, length } = this.fleet.whereIs(ship);
    const { berths, rows, exit, turns, ground } = this.layout;
    const berth = { x: berths[i], y: rows[i] };
    const isRowing = ship.kind.masts.length === 0;
    if (part === 'dock') {
      const untilLeave = length - since;
      const turning = clamp((TURN_SECONDS + SAIL_SECONDS - untilLeave) / TURN_SECONDS, 0, 1);
      return {
        ...berth, isBack: turning < 0.5, share: turning === 0 ? 1 : [0.72, 0.3, 0.3, 0.72, 1][Math.floor(turning * 4)],
        open: Math.max(0, Math.ceil((1 - untilLeave / SAIL_SECONDS) * SAILS_OPEN)), stay: since / length, rock: Math.exp(-since * 2) * Math.sin(since * 9) * 1.6,
      };
    }
    if (part === 'far' && !isRowing) {
      const way = smooth(arch(share));
      return { isFar: true, x: exit - 10 + (turns[i] - exit + 10) * way, y: SEA.top, isBack: share < 0.5, isHidden: ship.isNew };
    }
    const goal = isRowing ? ground : { x: exit + ship.kind.width / 2, y: SHIP_LANES[i] };
    if (part === 'far') return { ...goal, isBack: share > 0.5, share: Math.abs(share - 0.5) < 0.06 ? 0.3 : 1, open: 0, rock: 0 };
    // Slowly away from the quay, and slowly back to it. The rowing boat also stops at the other end.
    const isBack = part === 'home';
    const near = isBack ? share : 1 - share;
    const way = isRowing ? 1 - smooth(near) : (1 - near) ** 1.55;
    const depth = isRowing ? way : smooth(Math.min(1, way * 1.9));
    return {
      x: berth.x + (goal.x - berth.x) * way, y: berth.y + (goal.y - berth.y) * depth, isBack, share: 1, isMoving: true, rock: 0,
      open: isBack ? Math.min(SAILS_OPEN, Math.ceil((1 - share) * 12)) : SAILS_OPEN,
    };
  }

  drawFarShip({ i, x, y, isBack, isHidden }) {
    if (isHidden) return;
    const picture = this.farShips[i][isBack ? 'left' : 'right'];
    this.painter.stamp(picture, x - picture.width / 2, y - picture.height + 2 + this.swell(1.3, 0.3, i));
  }

  drawShip({ ship, i, x, y, isBack, share, open, isMoving, stay = 0, rock }) {
    const { painter, levels } = this;
    const { kind, hopAt = -9 } = ship;
    const clock = wantsLessMotion.matches ? 0 : this.time;
    const isRowing = kind.masts.length === 0;
    const most = Math.min(3, 1 + Math.floor(levels.hold / 2));
    const look = {
      open, wind: open === SAILS_OPEN ? [0, 1, 2, 1][Math.floor(clock * 1.7 + i) % 4] : 1,
      wave: isRowing && !isMoving ? 1 : Math.floor(clock * (isRowing ? 4.5 : 6) + i) % FLAG_WAVES,
      isParty: this.festival.isOn, style: Math.floor(levels.sails / 2), load: Math.round(most * Math.abs(1 - stay * 2.2)),
    };
    const drawing = shipDrawing(kind, { ...look, load: Math.min(most, look.load) }, isBack, share);
    const hop = arch(shareOf(this.time, hopAt, 0.4)) * 4;
    const top = y - drawing.height + SHIP_WATERLINE + this.swell(1.7, 0.6, kind.width) - rock - hop;
    const half = (kind.width / 2) * share;
    if (y < SEA.quay - 3) painter.rect(x - half + 1, y, half * 2 - 3, 2, 'rgba(29, 18, 48, 0.24)');
    painter.within(0, -CEILING_HEIGHT, VIEW.width, y + CEILING_HEIGHT, () => painter.stamp(drawing, x - drawing.width / 2, top));
    painter.rect(x - half, y - 1, half * 2, 1, 'rgba(255, 255, 255, 0.75)');
    if (isMoving) this.drawWake(x, y, half, isBack ? 1 : -1);
  }

  // Foam at the bow, and dashes that stay behind.
  drawWake(x, y, half, behind) {
    const { painter, time } = this;
    painter.rect(x - behind * half - (behind > 0 ? 2 : 0), y - 2 - (Math.floor(time * 6) % 2), 2, 1, '#ffffff');
    painter.rect(x - behind * half - (behind > 0 ? 3 : -1), y - 1, 2, 1, '#ffffff');
    for (let k = 0; k < 6; k += 1) {
      const far = (k * 5 + time * 16) % 30;
      const long = 5 - Math.floor(far / 8);
      painter.rect(x + behind * (half + far) - (behind > 0 ? 0 : long), y - 1 + (k % 3), long, 1, `rgba(255, 255, 255, ${0.7 - far * 0.02})`);
    }
  }

  // A ship at the quay is tied to its bollard.
  drawMooring({ ship, i, x, y, stay = 0, share, isFar }) {
    const { painter, layout } = this;
    const bow = ship.kind.width / 2;
    const post = Math.round(layout.berths[i] - bow) - 5;
    painter.stamp(this.bollard, post - 4, 72);
    if (isFar || stay < 0.05 || share !== 1 || stay > 0.75) return;
    const from = { x: x - bow + 1, y: y - ship.kind.hull + 1 + this.swell(1.7, 0.6, ship.kind.width) };
    this.drawLine(from, { x: post, y: 74 }, PALETTE.plaster[3]);
  }

  drawPeople() {
    const { painter } = this;
    const things = this.people.map((person) => ({ y: person.y, draw: () => person.draw(painter, { bread: 1 }) }));
    things.push({ y: FISH_BUCKET.y, draw: () => painter.stamp(this.buckets[Number(this.fishInBucket > 0)], FISH_BUCKET.x - 6, FISH_BUCKET.y - 14) });
    if (this.fleet.hasCrane) things.push({ y: QUAY_CAT.y, draw: () => this.drawCat() });
    things.sort((a, b) => a.y - b.y).forEach(({ draw }) => draw());
    this.drawRod();
  }

  drawCat() {
    const beat = this.time % 7;
    const tail = this.fishing.state === 'show' ? Math.floor(this.time * 8) % 3 : [0, 0, 1, 2, 1, 0, 0][Math.floor(beat)];
    const hop = this.fishing.state === 'show' ? arch(shareOf(this.fishing.time, 0.3, 0.3)) * 3 : 0;
    drawShadow(this.painter, QUAY_CAT.x, QUAY_CAT.y, 5, 0.28);
    this.painter.stamp(this.cats[tail][Number(beat > 6.86)], QUAY_CAT.x - 6, QUAY_CAT.y - 13 - hop);
  }

  // ---- the rod, the line and the float
  get rodPose() {
    const { state, time } = this.fishing;
    if (state === 'cast' && time < BITE.throwAt) return 'back';
    return state === 'bite' || (state === 'show' && time < 0.18) ? 'bent' : 'rest';
  }

  drawRod() {
    const { painter, fishing } = this;
    const [tipX, tipY] = ROD_POSES[this.rodPose].at(-1);
    painter.stamp(this.rods[this.rodPose], FISHER.x - 28, FISHER.y - 44);
    this.rodTip = { x: FISHER.x + tipX, y: FISHER.y + tipY };
    if (['wait', 'bite'].includes(fishing.state) || (fishing.state === 'cast' && fishing.time > BITE.throwAt)) this.drawFloat();
  }

  drawLine(from, to, color = 'rgba(255, 255, 255, 0.85)') {
    const steps = Math.ceil(Math.max(Math.abs(to.x - from.x), Math.abs(to.y - from.y)));
    for (let i = 1; i < steps; i += 1) {
      const share = i / steps;
      this.painter.rect(Math.round(from.x + (to.x - from.x) * share), Math.round(from.y + (to.y - from.y) * share), 1, 1, color);
    }
  }

  // Small nibbles come first; a real bite pulls the float under and calls.
  drawFloat() {
    const { painter, rodTip } = this;
    const { state, time, until } = this.fishing;
    const way = state === 'cast' ? shareOf(time, BITE.throwAt, BITE.cast - BITE.throwAt) : 1;
    const nibble = state === 'wait' ? arch(shareOf(time, until - 0.75, 0.16)) + arch(shareOf(time, until - 0.4, 0.16)) : 0;
    const dip = state === 'bite' ? 3 : nibble * 1.4 + this.swell(2.4, 0.5);
    const x = rodTip.x + (FLOAT.x - rodTip.x) * way;
    const y = rodTip.y + (FLOAT.y - rodTip.y) * way - (state === 'cast' ? arch(way) * 9 : 0) + dip;
    this.drawLine(rodTip, { x, y: y - 3 });
    painter.within(0, 0, VIEW.width, state === 'cast' ? VIEW.height : FLOAT.y + 1, () => {
      painter.rect(x - 2, y - 5, 4, 6, OUTLINE);
      painter.rect(x - 1, y - 4, 2, 2, PALETTE.red[3]);
      painter.rect(x - 1, y - 2, 2, 2, '#ffffff');
    });
    if (state === 'cast') return;
    const ring = state === 'bite' ? 5 + (Math.floor(time * 12) % 3) : 3 + Math.round(nibble * 2);
    painter.rect(x - ring, FLOAT.y + 1, ring * 2, 1, 'rgba(255, 255, 255, 0.8)');
    if (state === 'bite') this.drawCall(x, y - 21 - arch((time * 2.5) % 1) * 2);
  }

  drawCall(x, y) {
    const { painter } = this;
    painter.rect(x - 2, y, 4, 8, OUTLINE);
    painter.rect(x - 2, y + 8, 4, 4, OUTLINE);
    painter.rect(x - 1, y + 1, 2, 6, PALETTE.gold[3]);
    painter.rect(x - 1, y + 9, 2, 2, PALETTE.gold[3]);
  }

  // Something dark comes nearer before it bites.
  drawFishShadow() {
    const { state, time, until } = this.fishing;
    if (state !== 'wait' && state !== 'bite') return;
    const near = state === 'bite' ? 1 : smooth(shareOf(time, until - 1.9, 1.6));
    if (near === 0) return;
    const x = FLOAT.x + 2 + (1 - near) * 22;
    const y = FLOAT.y - 1 - (1 - near * near) * 15 + this.swell(5, 0.8);
    const wag = Math.floor(this.time * 7) % 2;
    this.painter.rect(x, y, 8, 3, 'rgba(29, 18, 48, 0.42)');
    this.painter.rect(x + 1, y - 1, 5, 5, 'rgba(29, 18, 48, 0.3)');
    this.painter.rect(x + 8, y - 1 + wag, 2, 3, 'rgba(29, 18, 48, 0.42)');
  }

  // The catch jumps up over the fisher's head, and then into the bucket. Boots go back into the sea.
  drawCatch() {
    const { state, time, thing, isFish } = this.fishing;
    if (state !== 'show') return;
    const up = slowDown(shareOf(time, 0, 0.42));
    const down = shareOf(time, 1.12, 0.36);
    const top = { x: FISHER.x, y: FISHER.y - 34 };
    const end = isFish ? { x: FISH_BUCKET.x, y: FISH_BUCKET.y - 9 } : { x: FLOAT.x - 2, y: FLOAT.y };
    if (!isFish && thing === 'pouch' && down > 0) return;
    const x = FLOAT.x + (top.x - FLOAT.x) * up + (end.x - top.x) * down;
    const y = FLOAT.y + (top.y - FLOAT.y) * up - arch(up) * 8 + (end.y - top.y) * down * down - arch(down) * 7;
    const picture = this.things[thing];
    this.painter.within(0, -CEILING_HEIGHT, VIEW.width, (down > 0.5 ? end.y : VIEW.height) + CEILING_HEIGHT, () => this.painter.stamp(picture, x - 10, y - 7 + (down === 0 ? this.swell(16, 0.5) : 0)));
  }

  // ---- the chest and its coins
  chestPicture(fill, lid, height) {
    const style = Math.min(2, Math.floor(this.levels.chest / 2));
    const key = [fill, lid, style, height].join();
    if (!this.chests.has(key)) this.chests.set(key, pressedDrawing(drawChestPicture(fill, lid, style), 2 - height, height));
    return this.chests.get(key);
  }

  drawChest() {
    const { painter, fleet } = this;
    const { x, y } = CHEST;
    const share = this.shownGold / fleet.room;
    const fill = share === 0 ? 0 : Math.min(CHEST_FILLS - 1, 1 + Math.floor(share * (CHEST_FILLS - 1)));
    const lid = this.lid < 0.2 ? 0 : 1 + Math.round(this.lid);
    const picture = this.chestPicture(fill, Math.min(2, lid), 1 + Math.round(this.spring.size * 16) / 16);
    drawShadow(painter, x, y - 1, 13);
    painter.stamp(picture, x - picture.width / 2, y - picture.height + 1);
    if (share >= 1) [[-16, -1], [14, -1], [17, -5]].forEach(([left, down], i) => painter.stamp(this.coinFrames[i === 1 ? 1 : 0], x + left - 4, y + down - 6));
    if (fill > 0) this.drawGlint(x, y, fill);
  }

  drawGlint(x, y, fill) {
    const beat = this.time / 0.9;
    const size = Math.floor(arch(beat % 1) * 2.6);
    const spot = Math.floor(beat);
    if (size === 0 || wantsLessMotion.matches) return;
    const left = Math.round(x - 7 + noiseAt(spot, 1) * 14);
    const top = y - 11 - Math.round(noiseAt(spot, 2) * [0, 1, 3, 6][fill]);
    this.painter.rect(left - size + 1, top, size * 2 - 1, 1, '#ffffff');
    this.painter.rect(left, top - size + 1, 1, size * 2 - 1, '#ffffff');
  }

  drawCoin({ x, y, time, index, isHeld }) {
    if (time < 0 || isHeld) return;
    const way = shareOf(time, 0, COIN_FLIGHT);
    const frame = this.coinFrames[Math.floor(time * 14 + index) % this.coinFrames.length];
    this.painter.stamp(frame, x + (CHEST.x - x) * way - 4, y + (CHEST.y - 12 - y) * way - arch(way) * 24 - 4);
  }
}
