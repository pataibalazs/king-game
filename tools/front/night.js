// The drawings of the front page: the night with the empty throne, the fur of the king's robe and the guests of the stories. Runs inside the opened game, for drawings.mjs, and draws with the game's own tools, colours and people.
const lookOf = (id) => [...game.audience.guestBook.guests.values()].find((guest) => guest.id === id).look;

function putPerson(layer, id, x, y, { flipped = false, sad = false, happy = false, walks = false, look = {}, shadow = 0.3 } = {}) {
  const pose = { ...STANDING, smiling: happy, eyesClosed: sad, legs: walks ? 'stride' : 'stand' };
  const wholeLook = { ...lookOf(id), ...look };
  const parts = personSprite(wholeLook, pose, flipped, 2);
  const headDrop = sad ? 1 : 0;
  const { shadow: place } = figureOf(wholeLook);
  if (shadow > 0) drawShadow(layer, x + (flipped ? -place.x : place.x), y, place.radius, shadow);
  stampPerson(layer, parts, x, y, { headDrop });
}

const NIGHT_LEAF = mixRamp(PALETTE.leaf, '#241c58', 0.38);
const NIGHT_BARK = mixRamp(PALETTE.brown, '#241c58', 0.3);

const NIGHT = { width: 800, height: 268 };
const THRONE = { x: 400, base: 208, size: 1.95 }; // size: how many times larger than in the hall
const HOUSES = [22, 35, 90, 200, 214, 306, 320, 470, 486, 497, 515, 600, 690, 703, 742];
const WAITING = [['gwen-goosegirl', 272, 221], ['granny-purl', 244, 225], ['orlando-archwright', 212, 222]];
const DARK = '#120e30';
const FAR_HILL = '#2f2662';
const NEAR_HILL = '#1f1a4a';
const GRASS = ['#17143c', '#1f2350', '#263560'];
const farTop = (x) => Math.round(184 + 5 * Math.sin(x / 31));
const nearTop = (x) => Math.round(200 + 4 * Math.sin(x / 57 + 1.2));

function nightSky(layer) {
  for (let y = 0; y < NIGHT.height; y += 1) {
    for (let x = 0; x < NIGHT.width; x += 1) layer.dot(x, y, toneAt(SKY_COLORS, Math.max(0, (y - 70) / 160), x, y));
  }
  for (let i = 0; i < 600; i += 1) {
    const x = Math.floor(noiseAt(i, 1) * NIGHT.width);
    const y = Math.floor(noiseAt(i, 2) * 172);
    const isBesideWords = Math.abs(x - THRONE.x) < 46 && y > 52; // no star may look like a comma in the words
    if (!isBesideWords) continue;
    const isBright = noiseAt(i, 3) > 0.72;
    layer.dot(x, y, isBright ? '#ffffff' : '#8d78c4');
  }
}

function nightGround(layer) {
  for (let x = 0; x < NIGHT.width; x += 1) layer.rect(x, farTop(x), 1, NIGHT.height, FAR_HILL);
  HOUSES.forEach((x) => {
    const y = farTop(x) + 1;
    layer.rect(x, y - 6, 8, 9, NEAR_HILL);
    for (let row = 0; row < 5; row += 1) layer.rect(x + 3 - row, y - 11 + row, 2 + row * 2, 1, DARK);
    layer.rect(x + 3, y - 3, 2, 2, '#fccb42');
  });
  for (let x = 0; x < NIGHT.width; x += 1) {
    const top = nearTop(x);
    for (let y = top; y < NIGHT.height; y += 1) layer.dot(x, y, GRASS[1]);
  }
  for (let i = 0; i < 900; i += 1) {
    const x = Math.floor(noiseAt(i, 13) * NIGHT.width);
    const y = nearTop(x) + 3 + Math.floor(noiseAt(i, 14) * (NIGHT.height - nearTop(x)));
    const isLight = noiseAt(i, 15) > 0.5;
    layer.rect(x, y, 2 + Math.floor(noiseAt(i, 16) * 2), 1, isLight ? GRASS[2] : GRASS[0]);
  }
}

// ---- the tree, in any size, lit by the moon from one side
const LEAF_PUFFS = [
  [-44, 66, 20, 15], [44, 70, 21, 16], [-30, 86, 24, 19], [34, 92, 24, 19], [0, 76, 26, 15], [-52, 84, 15, 12], [54, 88, 14, 12], [-14, 106, 25, 19], [18, 110, 23, 17], [0, 92, 26, 18], [2, 122, 17, 12],
];

function leaves(part, puffs, x, base, size, side) {
  puffs.forEach(([dx, up, wide, tall]) => {
    const radiusX = wide * size;
    const radiusY = tall * size;
    const middleX = Math.round(x + dx * size);
    const middleY = Math.round(base - up * size);
    for (let y = -Math.ceil(radiusY); y <= radiusY; y += 1) {
      for (let column = -Math.ceil(radiusX); column <= radiusX; column += 1) {
        const distance = (column / radiusX) ** 2 + (y / radiusY) ** 2;
        const edge = 1 - noiseAt(Math.floor((column + 400) / 3), Math.floor((y + 400) / 3), dx) * 0.22;
        if (distance > edge) continue;
        const light = 0.36 + side * (column / radiusX) * 0.26 - (y / radiusY) * 0.36;
        part.dot(middleX + column, middleY + y, toneAt(NIGHT_LEAF, light, middleX + column, middleY + y, 0.55));
      }
    }
  });
}

function trunk(part, x, base, height, halfAt, side) {
  for (let up = 0; up < height; up += 1) {
    const half = Math.round(halfAt(up));
    for (let column = -half; column < half; column += 1) {
      const across = (column + half) / (half * 2);
      const groove = noiseAt(column, 0, 5) * 0.28 - 0.14;
      const light = side > 0 ? 0.25 + across * 0.55 : 0.8 - across * 0.55;
      part.dot(x + column, base - 1 - up, toneAt(NIGHT_BARK, light + groove, x + column, up, 0.35));
    }
  }
}

function branch(part, fromX, fromY, toX, toY, thick) {
  for (let i = 0; i < thick * 2; i += 1) part.line(fromX + i / 2, fromY - i / 2, toX + i / 2, toY, NIGHT_BARK[i < thick ? 1 : 2]);
}

function smallTree(layer, x, base, size, side) {
  layer.outlined((part) => {
    const halfAt = (up) => (11 + Math.max(0, 9 - up / size) ** 1.55 * 0.62 - Math.min(3, up / size / 16)) * size;
    trunk(part, x, base, Math.round(66 * size), halfAt, side);
    [[-3, 30, -30, 60], [3, 36, 30, 66]].forEach(([dx, fromUp, reach, toUp]) => {
      branch(part, x + dx * size, base - fromUp * size, x + reach * size, base - toUp * size, Math.max(1, Math.round(5 * size)));
    });
  }, DARK);
  layer.outlined((part) => leaves(part, LEAF_PUFFS, x, base, size, side), DARK);
}

// ---- the king's own throne from the front, empty. Its back is the light.
const SHINE = ['#5f2a78', '#96449f', '#d9782f', '#f3a92f', '#fccb42', '#ffe680', '#fff8d2'];

function shiningPanel(part, left, top, width, height, focusY) {
  const middle = left + width / 2;
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const across = (left + x + 0.5 - middle) / (width * 0.62);
      const along = (y - height * focusY) / (height * 0.86);
      const light = 1.06 - Math.sqrt(across ** 2 + along ** 2) * 0.98;
      part.dot(left + x, top + y, toneAt(SHINE, light, left + x, top + y, 0.9));
    }
  }
}

function goldPost(part, left, top, width, height) {
  const { gold } = PALETTE;
  part.rect(left, top, width, height, gold[3]);
  part.rect(left, top, Math.max(1, Math.round(width / 5)), height, gold[4]);
  part.rect(left + width - Math.max(1, Math.round(width / 4)), top, Math.max(1, Math.round(width / 4)), height, gold[2]);
}

function goldLedge(part, left, top, width, height) {
  const { gold } = PALETTE;
  part.rect(left, top, width, height, gold[3]);
  part.rect(left, top, width, 1, '#fff18e');
  part.rect(left, top + height - 1, width, 1, gold[1]);
}

// u: how many squares one measure of the drawing has, 1 for the size it has in the hall
function emptyThrone(layer, m, base, u) {
  const { gold, purple, red, stone, blue } = PALETTE;
  const q = (number) => Math.round(number * u);
  const seatTop = base - q(17);
  const backTop = base - q(52);
  const half = q(16);
  const post = q(5);
  // steps
  const rock = mixRamp(stone, '#483280', 0.35);
  [[30, 0, 5], [26, 5, 4]].forEach(([wide, up, tall]) => {
    layer.outlined((part) => {
      const top = base + q(9) - q(up + tall);
      part.rect(m - q(wide), top, q(wide) * 2, q(tall), rock[3]);
      part.rect(m - q(wide), top, q(wide) * 2, Math.max(1, q(1)), rock[4]);
      part.rect(m - q(wide), top + q(tall) - 1, q(wide) * 2, 1, rock[1]);
      const carpet = q(13);
      part.rect(m - carpet, top, carpet * 2, q(tall), purple[2]);
      part.rect(m - carpet, top, carpet * 2, Math.max(1, q(1)), purple[4]);
      part.rect(m - carpet, top + q(tall) - 1, carpet * 2, 1, purple[1]);
      part.rect(m - carpet - 1, top, 1, q(tall), gold[3]);
      part.rect(m + carpet, top, 1, q(tall), gold[3]);
    });
  });
  // the back with its light
  layer.outlined((part) => {
    part.rect(m - half, backTop + q(6), half * 2, seatTop - backTop, gold[3]);
    goldPost(part, m - half, backTop + q(6), post, seatTop - backTop);
    goldPost(part, m + half - post, backTop + q(6), post, seatTop - backTop);
    goldLedge(part, m - half, backTop + q(5), half * 2, q(5));
    goldPost(part, m - half - q(2), backTop - q(1), q(8), q(8));
    goldPost(part, m + half - q(6), backTop - q(1), q(8), q(8));
    part.rect(m - half - q(2), backTop - q(1), q(8), 1, '#fff18e');
    part.rect(m + half - q(6), backTop - q(1), q(8), 1, '#fff18e');
    part.rect(m - q(6), backTop + q(2), q(6) * 2, q(4), gold[3]);
    part.rect(m - q(4), backTop - q(1), q(4) * 2, q(4), gold[3]);
    part.rect(m - q(6), backTop + q(2), q(2), 1, '#fff18e');
    part.rect(m - q(2), backTop - q(4), q(2) * 2, q(7), purple[4]);
    part.rect(m + q(1), backTop - q(4), q(1), q(7), purple[3]);
  });
  const panelLeft = m - half + post;
  const panelTop = backTop + q(10);
  const panelWidth = (half - post) * 2;
  const panelHeight = seatTop - panelTop;
  shiningPanel(layer, panelLeft, panelTop, panelWidth, panelHeight, 0.62);
  [0, 1].forEach((i) => {
    const inset = q(3 - i * 1.5);
    const row = panelTop + q(i * 1.5);
    layer.rect(panelLeft, row, inset, q(1.5), gold[2]);
    layer.rect(panelLeft + panelWidth - inset, row, inset, q(1.5), gold[2]);
  });
  // seat: a red cushion, and the golden box under it
  layer.outlined((part) => {
    part.rect(m - half + q(2), seatTop + q(4), (half - q(2)) * 2, base - seatTop - q(4), gold[2]);
    goldLedge(part, m - half + q(2), seatTop + q(5), (half - q(2)) * 2, q(3));
    part.rect(m - q(9), seatTop + q(10), q(9) * 2, q(5), gold[1]);
    part.rect(m - q(8), seatTop + q(11), q(8) * 2, q(3), purple[2]);
    part.rect(m - q(2), seatTop + q(11), q(2) * 2, q(3), blue[3]);
  });
  layer.outlined((part) => {
    part.rect(m - half + q(4), seatTop, (half - q(4)) * 2, q(5), red[3]);
    part.rect(m - half + q(5), seatTop - q(1), (half - q(5)) * 2, q(2), '#ffb46b');
    part.rect(m - half + q(4), seatTop + q(4), (half - q(4)) * 2, q(1), red[1]);
  });
  // arms
  [-1, 1].forEach((side) => {
    layer.outlined((part) => {
      const left = side < 0 ? m - half - q(5) : m + half - q(4);
      goldPost(part, left + q(1), seatTop - q(5), q(7), base - seatTop + q(5));
      goldLedge(part, left, seatTop - q(9), q(9), q(4));
      part.rect(left + q(3), seatTop + q(4), q(3), q(3), red[3]);
    });
  });
}

// ---- light in hard steps: every square goes a whole step towards the warm colour or stays as it was
const LIGHT_STEPS = [0, 0.13, 0.27, 0.42, 0.58, 0.74];
function shine(layer, lightAt, extra = 0) {
  const { context } = layer;
  const image = context.getImageData(0, 0, NIGHT.width, NIGHT.height);
  const { data } = image;
  const warm = [255, 190, 52];
  for (let y = 0; y < NIGHT.height; y += 1) {
    for (let x = 0; x < NIGHT.width; x += 1) {
      const light = lightAt(x, y);
      if (light <= 0) continue;
      const step = Math.floor((light + extra) * (LIGHT_STEPS.length - 1) + ditherAt(x, y) * 0.95);
      const share = LIGHT_STEPS[clamp(step, 0, LIGHT_STEPS.length - 1)];
      const i = (y * NIGHT.width + x) * 4;
      for (let channel = 0; channel < 3; channel += 1) data[i + channel] = Math.round(data[i + channel] + (warm[channel] - data[i + channel]) * share);
    }
  }
  context.putImageData(image, 0, 0);
}

// around: how far it goes into the air, ahead: how far it runs over the grass towards us
function throneLight({ x: m, base, heart, around, ahead, open, rays = 0 }) {
  return (x, y) => {
    const dx = x - m;
    const dy = y - heart;
    const distance = Math.hypot(dx, dy * 1.1);
    const angle = Math.atan2(dy, dx);
    const ray = rays > 0 && Math.sin(angle * rays) > 0.25 ? 0.12 : 0;
    const air = y < nearTop(x) + 4 ? Math.max(0, 1 - distance / around) * (0.62 + ray * 2) : 0;
    const down = y - base;
    if (down < -6 || y < nearTop(x)) return air;
    const half = open.near + (down + 6) * open.grows;
    const across = Math.abs(dx) / half;
    if (across > 1.25) return air;
    const side = across < 0.8 ? 1 : Math.max(0, 1 - (across - 0.8) / 0.45);
    const along = Math.max(0, 1 - down / ahead);
    return Math.max(air, side * (0.35 + along * 0.6));
  };
}

const THRONE_LIGHT = { ...THRONE, heart: 158, around: 118, ahead: 92, open: { near: 50, grows: 2.4 }, rays: 14 };

function copyOf(source) {
  const copy = new PixelLayer(NIGHT.width, NIGHT.height);
  copy.stamp(source);
  return copy;
}

// extra: how much stronger the light is than in its calm moment
function litNight(dark, extra) {
  const lit = copyOf(dark);
  const lightAt = throneLight(THRONE_LIGHT);
  shine(lit, lightAt, extra);
  emptyThrone(lit, THRONE.x, THRONE.base, THRONE.size);
  WAITING.forEach(([id, x, y]) => putPerson(lit, id, x, y, { flipped: false, shadow: 0 }));
  return lit;
}

// Returns the picture, and alone the squares that are brighter while the light breathes in.
function nightPicture() {
  const dark = new PixelLayer(NIGHT.width, NIGHT.height);
  nightSky(dark);
  nightGround(dark);
  smallTree(dark, 592, 203, 0.36, -1);
  const calm = litNight(dark, 0);
  const bright = litNight(dark, 0.11);
  const calmData = calm.context.getImageData(0, 0, NIGHT.width, NIGHT.height).data;
  const image = bright.context.getImageData(0, 0, NIGHT.width, NIGHT.height);
  const { data } = image;
  for (let i = 0; i < calmData.length; i += 4) {
    const isSame = calmData[i] === data[i] && calmData[i + 1] === data[i + 1] && calmData[i + 2] === data[i + 2];
    if (isSame) data[i + 3] = 0;
  }
  bright.context.putImageData(image, 0, 0);
  const calmAddress = calm.canvas.toDataURL('image/png');
  const brightAddress = bright.canvas.toDataURL('image/png');
  return { calm: calmAddress, bright: brightAddress };
}

// ---- one tile of the fur, 16 squares wide; its edge is ragged like a real one
function furPicture() {
  const layer = new PixelLayer(16, 11);
  const { white, black } = PALETTE;
  layer.rect(0, 0, 16, 9, '#ffffff');
  layer.rect(0, 8, 16, 1, white[2]);
  [[3, 2], [11, 4]].forEach(([x, y]) => {
    layer.rect(x, y, 2, 2, black[1]);
    layer.rect(x, y + 2, 1, 1, black[1]);
  });
  [0, 1, 5, 6, 7, 12, 13].forEach((x) => layer.rect(x, 9, 1, 1, white[2]));
  return layer.canvas.toDataURL('image/png');
}

// ---- one guest on an empty ground, cut to size
function guestPicture(id, options = {}) {
  const layer = new PixelLayer(80, 64);
  putPerson(layer, id, 40, 58, { shadow: 0, ...options });
  const bounds = boundsOf(layer);
  let bottom = 0;
  const { data } = layer.context.getImageData(0, 0, 80, 64);
  for (let i = 0; i < 80 * 64; i += 1) if (data[i * 4 + 3] > 0) bottom = Math.floor(i / 80) + 1;
  const cut = new PixelLayer(bounds.right - bounds.left, bottom - bounds.top);
  cut.context.drawImage(layer.canvas, -bounds.left, -bounds.top);
  return cut.canvas.toDataURL('image/png');
}
