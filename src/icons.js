// Icons built from the room's own squares and colours. Every drawer gets an empty layer; size is [width, height].
const ICON_BOX = { width: 28, height: 20 }; // every icon sits in the middle of the same box
const ICON_SCALE = 8; // icons are drawn large and shown smaller, so their squares stay even
const CROWN_MARK = ['o..oo..o', 'oo.oo.oo', 'oooooooo', 'oooooooo', '.oooooo.'];
const LOG_END = [
  '..lll..', '.lllll.', 'llmmmll', 'lmlllml', 'lmlmlml', 'lmlmlml',
  'lmlmlml', 'lmlllml', 'llmmmll', 'lllllll', '.lllll.', '..lll..',
];
const FARMER_LOOK = { hair: 'gold', top: 'blue', hat: 'straw' };
const LADY_LOOK = { hair: 'gold', top: 'purple' };
const GEAR_RADIUS = 8;
const GEAR_TEETH = 8;
const GEAR_HOLE = 2.6;

function drawCoin(part) {
  const { gold } = PALETTE;
  const radius = 8;
  for (let y = -radius; y < radius; y += 1) {
    for (let x = -radius; x < radius; x += 1) {
      const distance = Math.hypot(x + 0.5, y + 0.5);
      if (distance > radius) continue;
      const isRim = distance > radius - 1.3;
      const rimColor = x + y < -2 ? gold[4] : gold[2];
      const color = isRim ? rimColor : gold[3];
      part.dot(9 + x, 9 + y, color);
    }
  }
  part.map(CROWN_MARK, { o: gold[1] }, 5, 6);
}

function drawLoaf(part) {
  const light = PALETTE.gold[4];
  part.blob(10, 7.5, 9, 6.5, PALETTE.orange, 0.12);
  [5, 10, 15].forEach((x) => {
    part.rect(x, 3, 1, 3, light);
    part.rect(x - 1, 6, 1, 2, light);
  });
}

function drawLog(part) {
  const { wood } = PALETTE;
  part.rect(5, 1, 15, 12, wood[2]);
  part.rect(5, 1, 15, 2, wood[3]);
  part.rect(11, 5, 6, 1, wood[1]);
  part.rect(13, 9, 5, 1, wood[1]);
  part.map(LOG_END, { l: wood[4], m: wood[3] }, 1, 1);
}

function drawBust(part, look, left, top, flipped) {
  const pose = { ...STANDING, smiling: true };
  const colors = personColors(look, pose);
  const shoulders = TORSO_ROWS.slice(0, 5);
  part.map(shoulders, colors, left, top + 10, flipped);
  drawHead(part, look, pose, colors, left, top, flipped);
}

function drawGear(part) {
  const steel = PALETTE.stone;
  for (let y = -GEAR_RADIUS; y < GEAR_RADIUS; y += 1) {
    for (let x = -GEAR_RADIUS; x < GEAR_RADIUS; x += 1) {
      const distance = Math.hypot(x + 0.5, y + 0.5);
      const angle = Math.atan2(y + 0.5, x + 0.5);
      const isTooth = Math.cos(angle * GEAR_TEETH) > 0.05;
      const edge = isTooth ? GEAR_RADIUS : GEAR_RADIUS - 2.2;
      if (distance > edge || distance < GEAR_HOLE) continue;
      const light = -(x + y) / GEAR_RADIUS;
      const wantedTone = Math.round(3 + light * 0.9);
      const tone = clamp(wantedTone, 2, 4);
      part.dot(9 + x, 9 + y, steel[tone]);
    }
  }
}

// A heart with a face: how happy the people are.
const HEART_ROWS = [
  '...mmmm...mmmm...', '..mwwmmm.mmmmmm..', '.mwwmmmmmmmmmmmm.', 'mwwmmmmmmmmmmmmmd', 'mwmmmmmmmmmmmmmmd', 'mmmmmmmmmmmmmmmmd',
  'mmmmmmmmmmmmmmmdd', '.mmmmmmmmmmmmmdd.', '..mmmmmmmmmmmdd..', '...mmmmmmmmmdd...', '....mmmmmmmdd....', '.....mmmmmdd.....',
  '......mmmdd......', '.......mdd.......', '........d........',
];
const HEART_FACES = {
  happy: { ramp: 'red', rows: ['oo...oo', 'oo...oo', '.......', 'o.....o', 'oo...oo', '.ooooo.'] },
  calm: { ramp: 'orange', rows: ['oo...oo', 'oo...oo', '.......', '.......', '.ooooo.', '.......'] },
  sad: { ramp: 'blue', rows: ['oo...oo', 'oo...oo', '.......', '.ooooo.', 'oo...oo', 'o.....o'] },
};
const HEART_SIZE = [19, 17];
function drawHeart(part, feeling) {
  const { ramp, rows } = HEART_FACES[feeling];
  const colors = PALETTE[ramp];
  part.map(HEART_ROWS, { w: colors[4], m: colors[3], d: colors[2] }, 1, 1);
  part.map(rows, { o: colors[1] }, 6, 5);
}

const SPEAKER_ROWS = ['....ll', '...lll', 'lllllm', 'lmmmmm', 'lmmmmm', 'lmmmmm', 'lmmmmm', 'lmmmmd', '...mmd', '....dd'];
const SOUND_WAVES = ['....l..', '.....l.', '.l....l', '..l...l', '..l...l', '..l...l', '..l...l', '.l....l', '.....l.', '....l..'];
const SOUND_CROSS = ['.......', '.......', '.l...l.', '..l.l..', '...l...', '...l...', '..l.l..', '.l...l.', '.......', '.......'];
function drawSpeaker(part, rows) {
  const steel = PALETTE.stone;
  const colors = { l: steel[4], m: steel[3], d: steel[2] };
  part.map(SPEAKER_ROWS, colors, 1, 1);
  part.map(rows, { l: steel[4] }, 8, 1);
}

const ICONS = {
  gold: { size: [18, 18], draw: (layer) => layer.outlined(drawCoin) },
  bread: { size: [20, 15], draw: (layer) => layer.outlined(drawLoaf) },
  wood: { size: [21, 14], draw: (layer) => layer.outlined(drawLog) },
  people: {
    size: [24, 18],
    draw(layer) {
      layer.outlined((part) => drawBust(part, LADY_LOOK, 11, 1, true));
      layer.outlined((part) => drawBust(part, FARMER_LOOK, 1, 2, false));
    },
  },
  happiness: { size: HEART_SIZE, draw: (layer) => layer.outlined((part) => drawHeart(part, 'happy')) },
  calmHeart: { size: HEART_SIZE, draw: (layer) => layer.outlined((part) => drawHeart(part, 'calm')) },
  sadHeart: { size: HEART_SIZE, draw: (layer) => layer.outlined((part) => drawHeart(part, 'sad')) },
  gear: { size: [18, 18], draw: (layer) => layer.outlined(drawGear) },
  soundOn: { size: [16, 12], draw: (layer) => layer.outlined((part) => drawSpeaker(part, SOUND_WAVES)) },
  soundOff: { size: [16, 12], draw: (layer) => layer.outlined((part) => drawSpeaker(part, SOUND_CROSS)) },
};

function addressOf(layer) {
  const large = document.createElement('canvas');
  large.width = layer.width * ICON_SCALE;
  large.height = layer.height * ICON_SCALE;
  const context = large.getContext('2d');
  context.imageSmoothingEnabled = false;
  context.drawImage(layer.canvas, 0, 0, large.width, large.height);
  return large.toDataURL();
}

function pictureOf(layer) {
  const address = addressOf(layer);
  return `<img src="${address}" alt="">`;
}

function drawIcon(name) {
  const { size, draw } = ICONS[name];
  const [width, height] = size;
  const layer = new PixelLayer(width, height);
  draw(layer);
  return layer;
}

// All icons of the counters in boxes of one size.
function boxedIcon(name) {
  const icon = drawIcon(name);
  const box = new PixelLayer(ICON_BOX.width, ICON_BOX.height);
  const left = Math.floor((ICON_BOX.width - icon.width) / 2);
  const top = Math.floor((ICON_BOX.height - icon.height) / 2);
  box.stamp(icon, left, top);
  return box;
}

function iconPicture(name) {
  const box = boxedIcon(name);
  return pictureOf(box);
}

function iconAddress(name) {
  const box = boxedIcon(name);
  return addressOf(box);
}

function gearPicture() {
  const gear = drawIcon('gear');
  return pictureOf(gear);
}

function soundPicture(isOn) {
  const speaker = drawIcon(isOn ? 'soundOn' : 'soundOff');
  const box = new PixelLayer(16, 16);
  box.stamp(speaker, 0, 2);
  return pictureOf(box);
}
