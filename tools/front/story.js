// The four pictures of the story on the front page: the bang, the till, the food and the open door. The king was the cashier
// of a small shabby shop. Runs in the same block as night.js, whose helpers it uses.
const STORY = { width: 176, height: 104, ground: 80 };
const LIT = ['#d9782f', '#f3a92f', '#fccb42', '#ffe08a', '#fff0b8'];
const SIGN_LETTERS = {
  C: ['###', '#..', '#..', '#..', '###'], O: ['###', '#.#', '#.#', '#.#', '###'], R: ['###', '#.#', '##.', '#.#', '#.#'], N: ['#..#', '##.#', '#.##', '#..#', '#..#'],
  E: ['###', '#..', '##.', '#..', '###'], U: ['#.#', '#.#', '#.#', '#.#', '###'], M: ['#...#', '##.##', '#.#.#', '#...#', '#...#'], B: ['##.', '#.#', '##.', '#.#', '##.'], ' ': ['..', '..', '..', '..', '..'],
};

const newPicture = () => new PixelLayer(STORY.width, STORY.height);

// Every letter hangs a little differently, somebody painted them by hand.
function writeSign(layer, words, x, y, color) {
  let left = x;
  [...words].forEach((letter, i) => {
    const rows = SIGN_LETTERS[letter];
    const drop = i % 3 === 1 ? 1 : 0;
    layer.map(rows, { '#': color }, left, y + drop);
    left += rows[0].length + 1;
  });
}

function shadedArea(layer, x, y, width, height, ramp, lightAt) {
  for (let row = 0; row < height; row += 1) {
    for (let column = 0; column < width; column += 1) {
      const light = clamp(lightAt(column / width, row / height), 0, 1);
      layer.dot(x + column, y + row, toneAt(ramp, light, x + column, y + row));
    }
  }
}

// Upright boards, each in its own tone, with gaps between them.
function boards(layer, x, y, width, height, ramp, seed) {
  for (let i = 0; i * 7 < width; i += 1) {
    const wide = Math.min(7, width - i * 7);
    const tone = 1 + Math.floor(noiseAt(i, seed) * 2.4);
    layer.rect(x + i * 7, y, wide, height, ramp[tone]);
    layer.rect(x + i * 7, y, 1, height, ramp[0]);
    const knot = y + 4 + Math.floor(noiseAt(i, seed + 1) * (height - 8));
    if (wide === 7) layer.rect(x + i * 7 + 3, knot, 2, 1, ramp[0]);
  }
}

// The same sky, hills and houses as in the picture of the night above it on the page.
function storySky(layer, bottom = STORY.ground) {
  shadedArea(layer, 0, 0, STORY.width, bottom, SKY_COLORS, (across, down) => down * 0.62);
  for (let i = 0; i < 34; i += 1) {
    const x = Math.floor(noiseAt(i, 1) * STORY.width);
    const y = Math.floor(noiseAt(i, 2) * bottom * 0.6);
    layer.dot(x, y, noiseAt(i, 3) > 0.72 ? '#ffffff' : '#8d78c4');
  }
}

const hillTop = (x) => Math.round(STORY.ground - 9 + 3 * Math.sin(x / 19));

function hills(layer) {
  for (let x = 0; x < STORY.width; x += 1) layer.rect(x, hillTop(x), 1, STORY.ground - hillTop(x), FAR_HILL);
}

// size: how many squares a house is wide. A broken one has lost a part of its roof and its light.
function village(layer, houses, isBroken) {
  houses.forEach(([x, size], i) => {
    const y = hillTop(x) + 3;
    const wall = Math.round(size * 0.75);
    layer.rect(x, y - wall, size, wall + 6, NEAR_HILL);
    const rows = Math.ceil(size / 2) + 1;
    for (let row = 0; row < rows; row += 1) {
      const isMissing = isBroken && row < 2 + (i % 3);
      const left = x + Math.floor(size / 2) - 1 - row;
      const wide = 2 + row * 2;
      if (isMissing) continue;
      layer.rect(left, y - wall - rows + row, isBroken ? Math.ceil(wide * 0.65) : wide, 1, DARK);
    }
    const middle = x + Math.floor(size / 2) - 1;
    layer.rect(middle, y - wall + 3, 2, 3, isBroken ? DARK : '#fccb42');
    if (isBroken) layer.rect(x + size + 1, y + 1, 4, 3, DARK); // what fell off lies beside it
  });
}

function dirt(layer, ramp) {
  const { width, height, ground } = STORY;
  layer.rect(0, ground, width, height - ground, ramp[2]);
  layer.rect(0, ground, width, 1, ramp[3]);
  for (let i = 0; i < 60; i += 1) {
    const x = Math.floor(noiseAt(i, 31) * width);
    const y = ground + 2 + Math.floor(noiseAt(i, 32) * (height - ground));
    const isLight = noiseAt(i, 33) > 0.5;
    layer.rect(x, y, 2 + Math.floor(noiseAt(i, 34) * 3), 1, isLight ? ramp[3] : ramp[1]);
  }
}

// The shop: old boards, a bent tin roof, a patched window and a sign that hangs on one nail.
const HUT = { x: 8, y: 40, width: 66, floor: 86 };
function hut(layer, { isOpen }) {
  const { x, y, width, floor } = HUT;
  const { wood, stone, brown } = PALETTE;
  const old = mixRamp(wood, '#5b4a78', 0.42);
  const tin = mixRamp(stone, '#7a4a6a', 0.25);
  layer.outlined((part) => boards(part, x, y, width, floor - y, old, 5));
  // the roof sinks in the middle and one sheet of it stands up
  layer.outlined((part) => {
    for (let column = -4; column < width + 4; column += 1) {
      const sink = Math.round(3 * Math.sin((column + 4) / (width + 8) * Math.PI));
      const isRidge = column % 4 === 0;
      part.rect(x + column, y - 6 + sink, 1, 6, isRidge ? tin[1] : tin[3]);
    }
    part.rect(x + width - 9, y - 9, 12, 3, brown[3]);
  });
  // chimney pipe
  layer.outlined((part) => { part.rect(x + 9, y - 14, 4, 9, tin[2]); part.rect(x + 8, y - 15, 6, 2, tin[1]); });
  // the sign
  layer.outlined((part) => {
    for (let column = 0; column < 60; column += 1) part.rect(x + 3 + column, y + 1 + Math.round(column / 20), 1, 9, wood[3]);
  });
  writeSign(layer, 'CORNER CRUMB', x + 6, y + 3, '#4a2030');
  // window with a cloth, a cross of tape and a board
  layer.outlined((part) => part.rect(x + 5, y + 17, 24, 17, brown[2]));
  shadedArea(layer, x + 7, y + 19, 20, 13, LIT, (across, down) => 0.85 - down * 0.4);
  layer.line(x + 8, y + 20, x + 15, y + 27, '#fff6de');
  layer.line(x + 15, y + 20, x + 8, y + 27, '#fff6de');
  layer.rect(x + 19, y + 18, 1, 15, brown[2]);
  layer.rect(x + 3, y + 28, 28, 3, old[3]);
  layer.rect(x + 3, y + 30, 28, 1, old[1]);
  // the door
  const door = { x: x + 40, y: y + 16, width: 18, height: floor - y - 16 };
  layer.outlined((part) => part.rect(door.x - 1, door.y - 1, door.width + 2, door.height + 1, brown[2]));
  if (isOpen) shadedArea(layer, door.x, door.y, door.width, door.height, LIT, (across, down) => 0.95 - down * 0.5);
  else boards(layer, door.x, door.y, door.width, door.height, mixRamp(brown, '#5b4a78', 0.2), 9);
}

// The king as he was: the same face and beard, his own hair instead of the crown, and an old apron.
const CASHIER_COLORS = { ...kingColors(), V: PALETTE.green[2], v: PALETTE.green[1], Y: PALETTE.gold[2], T: PALETTE.white[3], t: PALETTE.white[2], D: PALETTE.blue[1], d: PALETTE.blue[0] };
const CASHIER_HEAD = ['....hHHHHHHh......', '...hHHHHHHHHHh....', ...KING_ROWS.slice(5, KING_HEAD_ROW_COUNT)];
const CASHIER_CHEST = {
  reaching: ['...TTVhHHHHhVTT...', '..TTTVVhHHhVVTTT..', '..TTtVVVVVVVVVtTT.', '..TTtVVVVVVVVVtTTS', '..tTTVVVYYVVVvtTSS', '...SSVVVYYVVVv....', '.....VVVVVVVVv....', '.....VVVVVVVVv....'],
  proud: ['...TTVhHHHHhVTT...', '..TTTVVhHHhVVTTT..', '.TTtVVVVVVVVVVtTT.', '.TT.VVVVVVVVVV.TT.', '..TTVVVYYYVVVvTT..', '...SSVVYYYVVvSS...', '....VVVVVVVVVv....', '....VVVVVVVVVv....'],
  calling: ['...TTVhHHHHhVTTT..', '..TTTVVhHHhVVTTT..', '..TTtVVVVVVVVVt...', '..TTtVVVVVVVVv....', '..tTTVVVYYVVVv....', '...SSVVVYYVVVv....', '.....VVVVVVVVv....', '.....VVVVVVVVv....'],
};
const CALLING_ARM = ['SS', 'SS', 'TT', 'TT', 'TT']; // the hand beside his head
const CASHIER_LEGS = ['.....DDDDdDDDd....', '.....DDDd.DDDd....', '.....DDDd.DDDd....', '.....DDDd.DDDd....', '.....DDDd.DDDd....', '.....KKKK.KKKK....', '.....KKKKKKKKKK...'];

function cashier(layer, x, y, chest, hasLegs) {
  const legs = hasLegs ? CASHIER_LEGS : [];
  const rows = [...CASHIER_HEAD, ...CASHIER_CHEST[chest], ...legs];
  layer.outlined((part) => {
    part.map(rows, CASHIER_COLORS, x, y);
    if (chest === 'calling') part.map(CALLING_ARM, CASHIER_COLORS, x + 15, y + 6);
  });
}

// ---- food
const FOOD = {
  loaf(layer, x, floor) { const { bread = PALETTE.brown } = PALETTE; layer.blob(x + 4, floor - 2.5, 4.5, 3, bread, 0.25); layer.rect(x + 3, floor - 5, 1, 2, PALETTE.gold[4]); layer.rect(x + 5, floor - 5, 1, 2, PALETTE.gold[4]); },
  jar(layer, x, floor) { layer.rect(x + 1, floor - 6, 5, 6, PALETTE.red[2]); layer.rect(x + 1, floor - 6, 1, 6, PALETTE.red[4]); layer.rect(x + 1, floor - 8, 5, 2, PALETTE.white[3]); },
  beans(layer, x, floor) { layer.rect(x + 1, floor - 7, 6, 7, PALETTE.blue[2]); layer.rect(x + 1, floor - 5, 6, 3, '#fff6de'); layer.rect(x + 3, floor - 4, 2, 1, PALETTE.brown[2]); layer.rect(x + 1, floor - 8, 6, 1, PALETTE.stone[4]); },
  bottle(layer, x, floor) { layer.rect(x + 2, floor - 7, 4, 7, PALETTE.green[2]); layer.rect(x + 3, floor - 10, 2, 3, PALETTE.green[2]); layer.rect(x + 2, floor - 6, 1, 5, PALETTE.green[4]); },
  cheese(layer, x, floor) { layer.rect(x, floor - 5, 8, 5, PALETTE.gold[3]); layer.rect(x, floor - 5, 8, 1, PALETTE.gold[4]); layer.rect(x + 2, floor - 3, 2, 2, PALETTE.gold[1]); layer.rect(x + 5, floor - 2, 1, 1, PALETTE.gold[1]); },
};
const FOOD_KINDS = Object.values(FOOD);

function fullShelf(layer, x, floor, width, seed, step = 9) {
  const count = Math.floor(width / step);
  for (let i = 0; i < count; i += 1) {
    const draw = FOOD_KINDS[Math.floor(noiseAt(i, seed) * FOOD_KINDS.length)];
    const left = x + 1 + i * step;
    layer.outlined((part) => draw(part, left, floor));
  }
  layer.rect(x, floor, width, 2, PALETTE.wood[2]);
  layer.rect(x, floor, width, 1, PALETTE.wood[4]);
  layer.rect(x, floor + 2, width, 1, '#2a1838');
}

function sack(layer, x, floor) {
  const cloth = mixRamp(PALETTE.wood, '#fff0c8', 0.35);
  layer.outlined((part) => {
    part.blob(x + 9, floor - 8, 9, 9, cloth, 0.05);
    part.rect(x + 2, floor - 3, 14, 3, cloth[1]);
    part.rect(x + 6, floor - 19, 6, 4, cloth[3]);
    part.rect(x + 6, floor - 16, 6, 1, PALETTE.red[2]);
  });
}

function crate(layer, x, floor, width, seed) {
  for (let i = 0; i * 6 < width - 6; i += 1) {
    const ramp = noiseAt(i, seed) > 0.5 ? PALETTE.red : PALETTE.green;
    layer.outlined((part) => part.blob(x + 5 + i * 6, floor - 11, 3.5, 3.5, ramp, 0.1));
  }
  layer.outlined((part) => {
    part.rect(x, floor - 10, width, 10, PALETTE.wood[2]);
    [10, 5].forEach((up) => part.rect(x, floor - up, width, 3, PALETTE.wood[3]));
  });
}

// ---- 1: the bang
const GLOW = ['#241c58', '#3a2a6c', '#5b3480', '#8a4078', '#b8506a', '#dc6a48', '#f3a04a'];
const OLD_SMOKE = ['#261d4e', '#30255c', '#3d2c68', '#4c3472', '#5f3d78', '#78487a']; // of the days after it
// From cold soot to the white middle of the fire.
const HEAT = ['#1f1530', '#2e1c3c', '#452444', '#632c46', '#872f3e', '#b03c34', '#d3552c', '#ea7a2a', '#f6a233', '#fcc648', '#fee48a', '#fff8dc'];
const BANG = { x: 124, base: 76, light: 40 };

// Every big ball of the cloud carries smaller ones on its skin, and these carry smaller ones again, like a cauliflower.
function withBuds(ball, level, seed) {
  if (level === 0 || ball.radius < 2.5) return [ball];
  const count = 9;
  const buds = [];
  for (let i = 0; i < count; i += 1) {
    const turn = ((i + noiseAt(i, seed) * 0.9) / count) * Math.PI * 2;
    const reach = ball.radius * (0.42 + noiseAt(i, seed + 1) * 0.5);
    const size = 0.3 + noiseAt(i, seed + 2) * 0.24;
    const depth = Math.sqrt(Math.max(0, ball.radius ** 2 - reach ** 2)) * 0.82;
    const heat = ball.heat + (noiseAt(i, seed + 3) - 0.5) * 0.2;
    const bud = { x: ball.x + Math.cos(turn) * reach, y: ball.y + Math.sin(turn) * reach, z: ball.z + depth, radius: ball.radius * size, heat };
    buds.push(...withBuds(bud, level - 1, seed * 3 + i + 7));
  }
  return [ball, ...buds];
}

// The ball that is nearest to us at this place, or null: { ball, depth, across, down }, the last two from -1 to 1.
function nearestBall(balls, x, y) {
  let nearest = null;
  balls.forEach((ball) => {
    const across = (x - ball.x) / ball.radius;
    const down = (y - ball.y) / ball.radius;
    const inside = 1 - across ** 2 - down ** 2;
    if (inside <= 0) return;
    const depth = ball.z + Math.sqrt(inside) * ball.radius;
    if (!nearest || depth > nearest.depth) nearest = { ball, depth, across, down };
  });
  return nearest;
}

// Smoke and fire in one: a ball glows by its own heat, more on the side that looks at the middle of the fire, and between
// the balls lies soot.
function fireCloud(layer, balls, ramp = HEAT) {
  const { width, height } = STORY;
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const nearest = nearestBall(balls, x, y);
      if (!nearest) continue;
      const { ball, across, down } = nearest;
      const toFireX = BANG.x - ball.x;
      const toFireY = BANG.light - ball.y;
      const away = Math.hypot(toFireX, toFireY) + 0.01;
      const facing = (across * toFireX + down * toFireY) / away;
      const edge = across ** 2 + down ** 2;
      const light = ball.heat + facing * 0.13 - edge * 0.17 + 0.05;
      layer.dot(x, y, toneAt(ramp, clamp(light, 0, 1), x, y, 0.5));
    }
  }
}

// Something that burns and leaves its smoke behind on a bow through the air.
function burningPiece(layer, [endX, endY], rise) {
  const startX = BANG.x + (endX - BANG.x) * 0.45;
  const startY = 44;
  const steps = 26;
  for (let step = 0; step <= steps; step += 1) {
    const share = step / steps;
    const x = Math.round(startX + (endX - startX) * share);
    const y = Math.round(startY + (endY - startY) * share - Math.sin(share * Math.PI) * rise);
    const tone = Math.round(1 + share * 7);
    const isThick = share > 0.55;
    if (share < 0.3 && ditherAt(x, y) > 0) continue;
    layer.rect(x, y, isThick ? 2 : 1, isThick ? 2 : 1, HEAT[tone]);
  }
  layer.rect(endX, endY, 3, 3, HEAT[9]);
  layer.rect(endX + 1, endY + 1, 1, 1, HEAT[11]);
}

function bangPicture() {
  const layer = newPicture();
  const { width, ground } = STORY;
  storySky(layer);
  // the whole sky is lit, and most of all behind the fire
  for (let y = 0; y < ground; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const distance = Math.hypot((x - BANG.x) * 0.8, y - 52);
      const light = 1 - distance / 100;
      if (light > 0.02 + ditherAt(x, y) * 0.1) layer.dot(x, y, toneAt(GLOW, light, x, y, 0.8));
    }
  }
  hills(layer);
  // the cap: cold and dark on top, burning below
  const cap = [
    { x: 124, y: 13, z: 0, radius: 17, heat: 0.24 }, { x: 105, y: 19, z: 1, radius: 14, heat: 0.27 }, { x: 144, y: 18, z: 1, radius: 14, heat: 0.25 },
    { x: 92, y: 27, z: 2, radius: 9, heat: 0.3 }, { x: 157, y: 27, z: 2, radius: 9, heat: 0.29 },
    { x: 111, y: 28, z: 7, radius: 12, heat: 0.52 }, { x: 137, y: 28, z: 7, radius: 12, heat: 0.5 }, { x: 124, y: 27, z: 10, radius: 13, heat: 0.66 },
    { x: 124, y: 38, z: 14, radius: 10, heat: 0.78 },
  ];
  const stem = [
    { x: 123, y: 47, z: 12, radius: 8, heat: 0.72 }, { x: 126, y: 54, z: 12, radius: 8, heat: 0.66 }, { x: 122, y: 61, z: 13, radius: 9, heat: 0.7 }, { x: 124, y: 70, z: 15, radius: 12, heat: 0.86 },
  ];
  // the dust that rolls away over the ground
  const dust = [
    { x: 108, y: 68, z: 12, radius: 10, heat: 0.58 }, { x: 141, y: 68, z: 12, radius: 10, heat: 0.56 }, { x: 95, y: 71, z: 10, radius: 9, heat: 0.42 }, { x: 154, y: 71, z: 10, radius: 9, heat: 0.4 },
    { x: 83, y: 73, z: 8, radius: 7, heat: 0.3 }, { x: 167, y: 73, z: 8, radius: 7, heat: 0.29 },
  ];
  [[80, 47], [170, 40], [77, 22], [164, 7], [91, 58], [161, 60]].forEach((end, i) => burningPiece(layer, end, 6 + i * 2));
  const balls = [...cap, ...stem, ...dust].flatMap((ball, i) => withBuds(ball, 2, i * 11 + 5));
  fireCloud(layer, balls);
  // sparks, more of them near the fire
  for (let i = 0; i < 70; i += 1) {
    const turn = noiseAt(i, 51) * Math.PI * 2;
    const reach = 22 + noiseAt(i, 52) * 34;
    const x = Math.round(BANG.x + Math.cos(turn) * reach);
    const y = Math.round(44 + Math.sin(turn) * reach * 0.8);
    if (y < ground - 6 && x < width) layer.dot(x, y, HEAT[7 + Math.floor(noiseAt(i, 53) * 4)]);
  }
  village(layer, [[80, 9], [93, 8], [106, 9], [136, 9], [150, 8], [163, 10]], false);
  dirt(layer, mixRamp(PALETTE.brown, '#3c2868', 0.5));
  for (let x = 72; x < width; x += 1) for (let y = ground; y < ground + 18; y += 1) {
    const share = 1.1 - Math.hypot((x - BANG.x) / 50, (y - ground) / 15);
    if (ditherAt(x, y) + 0.5 < share) layer.dot(x, y, share > 0.9 ? '#f3a92f' : '#d9782f');
  }
  hut(layer, { isOpen: false });
  // the fire shines on the side of the shop
  const { x, y, width: wide, floor } = HUT;
  layer.rect(x + wide - 1, y + 2, 1, floor - y - 2, '#f3a92f');
  for (let row = y + 2; row < floor; row += 1) if (row % 2) layer.dot(x + wide - 2, row, '#d9782f');
  layer.rect(x + wide - 9, y - 9, 12, 1, '#fccb42');
  layer.rect(x + wide + 2, y - 9, 1, 3, '#fccb42');
  return layer;
}

// ---- 2: at the till, with food on every side of him
function tillPicture() {
  const layer = newPicture();
  const { width, height } = STORY;
  const { stone, wood, brown, white, gold, green } = PALETTE;
  const wall = mixRamp(wood, '#4a3a68', 0.5);
  boards(layer, 0, 0, width, height, wall, 21);
  [15, 31, 47].forEach((floor, i) => {
    fullShelf(layer, 2, floor, 64, 11 + i * 5);
    fullShelf(layer, 104, floor, 70, 61 + i * 5);
  });
  fullShelf(layer, 2, 63, 46, 41);
  fullShelf(layer, 128, 63, 46, 47);
  [2, 64, 104, 172].forEach((x) => layer.rect(x, 0, 2, 66, wood[1]));
  // the cracked window behind him, with the smoke of the bang in it
  layer.outlined((part) => part.rect(69, 22, 32, 24, brown[2]));
  shadedArea(layer, 71, 24, 28, 20, SKY_COLORS, (across, down) => down * 0.7);
  layer.rect(71, 39, 28, 5, FAR_HILL);
  const farCloud = [{ x: 90, y: 28, z: 0, radius: 4, heat: 0.34 }, { x: 85, y: 29, z: 0, radius: 3, heat: 0.3 }, { x: 95, y: 29, z: 0, radius: 3, heat: 0.3 }, { x: 90, y: 32, z: 3, radius: 3, heat: 0.7 }, { x: 90, y: 36, z: 3, radius: 2, heat: 0.75 }, { x: 90, y: 38, z: 3, radius: 3, heat: 0.7 }];
  fireCloud(layer, farCloud.flatMap((ball, i) => withBuds(ball, 1, i * 7 + 2)));
  [[71, 24, 77, 30], [77, 30, 74, 36], [77, 30, 83, 32]].forEach((points) => layer.line(...points, '#fff6de'));
  // a bulb on its wire
  layer.rect(85, 0, 1, 8, OUTLINE);
  layer.outlined((part) => { part.rect(83, 8, 5, 3, stone[2]); part.blob(85.5, 13, 3, 3, [gold[3], gold[4], '#fff0b8', '#ffffff'], 0.3); });
  cashier(layer, 67, 53, 'reaching', false);
  // the counter, and the old till with its big keys
  layer.outlined((part) => {
    part.rect(20, 73, 136, 31, wood[2]);
    part.rect(16, 72, 144, 4, wood[3]);
    part.rect(16, 72, 144, 1, wood[4]);
  });
  for (let x = 34; x < 154; x += 14) layer.rect(x, 77, 1, 27, wood[1]);
  layer.outlined((part) => {
    part.rect(90, 58, 26, 14, stone[2]);
    part.rect(90, 58, 26, 2, stone[4]);
    part.rect(95, 47, 16, 11, stone[3]);
    part.rect(97, 49, 12, 5, '#1d3a30');
    part.rect(88, 68, 30, 4, stone[1]);
  });
  [99, 102, 105].forEach((x) => layer.rect(x, 50, 2, 3, green[4]));
  for (let row = 0; row < 2; row += 1) for (let i = 0; i < 6; i += 1) layer.rect(93 + i * 4, 61 + row * 3, 2, 2, i === 5 ? PALETTE.red[3] : white[3]);
  // food on the counter, in a pyramid of tins and a heap of loaves
  const onCounter = [['loaf', 20, 72], ['loaf', 30, 72], ['loaf', 40, 72], ['loaf', 25, 67], ['loaf', 35, 67], ['loaf', 30, 62], ['cheese', 51, 72], ['beans', 122, 72], ['beans', 131, 72], ['beans', 140, 72], ['beans', 126, 63], ['beans', 135, 63], ['beans', 131, 54], ['bottle', 150, 72]];
  onCounter.forEach(([kind, x, floor]) => layer.outlined((part) => FOOD[kind](part, x, floor)));
  // and in front of it
  sack(layer, 1, 103);
  crate(layer, 24, 103, 28, 4);
  crate(layer, 56, 103, 28, 15);
  crate(layer, 118, 103, 28, 9);
  sack(layer, 88, 103);
  sack(layer, 153, 103);
  return layer;
}

// ---- 3: all the food
function foodPicture() {
  const layer = newPicture();
  const { width, height } = STORY;
  const wall = mixRamp(PALETTE.wood, '#4a3a68', 0.55);
  boards(layer, 0, 0, width, height, wall, 33);
  layer.rect(0, 90, width, height - 90, PALETTE.brown[1]);
  layer.rect(0, 90, width, 1, PALETTE.brown[3]);
  [14, 30, 46, 62].forEach((floor, i) => fullShelf(layer, 2, floor, 172, 80 + i * 7));
  [2, 58, 116, 172].forEach((x) => layer.rect(x, 0, 2, 90, PALETTE.wood[1]));
  [6, 22, 134, 152].forEach((x) => sack(layer, x, 88));
  [14, 143].forEach((x) => sack(layer, x, 74));
  crate(layer, 104, 90, 28, 4);
  crate(layer, 108, 76, 22, 9);
  // sausages on a string
  layer.line(46, 64, 74, 64, '#1d1230');
  [48, 55, 62, 69].forEach((x) => layer.outlined((part) => { part.rect(x, 65, 3, 8, PALETTE.red[2]); part.rect(x, 65, 1, 8, PALETTE.red[4]); }));
  drawShadow(layer, 87, 95, 9, 0.35);
  cashier(layer, 78, 71, 'proud', true);
  [[38, 97], [50, 100], [122, 98], [136, 101]].forEach(([x, floor], i) => layer.outlined((part) => (i % 2 ? FOOD.cheese : FOOD.loaf)(part, x, floor)));
  return layer;
}

// ---- 4: the door is open
const STORY_QUEUE = [['granny-purl', 95, 92], ['dozy-dave', 113, 90], ['paloma-daub', 132, 93], ['nibbles', 155, 91]];
function doorPicture() {
  const layer = newPicture();
  const { height } = STORY;
  storySky(layer);
  hills(layer);
  const puffs = [[151, 68, 3], [152, 63, 4], [151, 57, 5], [153, 50, 6], [152, 42, 7], [155, 33, 8], [156, 22, 10], [160, 9, 12], [163, -5, 14]];
  const smoke = puffs.map(([x, y, radius], i) => ({ x, y, z: 0, radius, heat: 0.5 - i * 0.03 }));
  const balls = smoke.flatMap((ball, i) => withBuds(ball, 2, i * 13 + 3));
  fireCloud(layer, balls, OLD_SMOKE);
  village(layer, [[80, 9], [96, 8], [110, 9], [125, 8], [140, 9], [162, 10]], true);
  dirt(layer, mixRamp(PALETTE.stone, '#3c2868', 0.55));
  hut(layer, { isOpen: true });
  for (let y = HUT.floor + 1; y < height; y += 1) {
    const down = y - HUT.floor;
    for (let x = 44 - down; x < 68 + down * 2; x += 1) if (ditherAt(x, y) > down * 0.035 - 0.3) layer.dot(x, y, '#a97f62');
  }
  STORY_QUEUE.forEach(([id, x, y]) => putPerson(layer, id, x, y, { flipped: true, happy: true }));
  drawShadow(layer, 61, 95, 8, 0.35);
  cashier(layer, 53, 71, 'calling', true);
  return layer;
}

// The four of them by the names of their files.
function storyPictures() {
  const pictures = { bang: bangPicture(), till: tillPicture(), food: foodPicture(), door: doorPicture() };
  const entries = Object.entries(pictures).map(([name, layer]) => [`story-${name}`, layer.canvas.toDataURL('image/png')]);
  return Object.fromEntries(entries);
}
