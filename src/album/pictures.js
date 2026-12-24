// The drawings in the book of faces: people whole and still, dark shapes of those who have not come yet, and wax seals.
const DARK_SHAPE_COLOR = '#4b3a58';
const faceCanvases = new Map(); // "<guestId> met" or "<guestId> unknown" -> a small canvas, drawn once

// Everybody stands in the hall's own drawing. A dark shape has empty hands, so it does not tell what somebody brings.
function drawFace(look, isMet) {
  const pose = { ...STANDING, itemHidden: !isMet };
  const { legs, body, head } = personSprite(look, pose, false, 1);
  const whole = blankSprite();
  [legs, body, head].forEach((part) => whole.stamp(part));
  forgetDrawings(look);
  if (!isMet) darken(whole);
  return trimmedToFloor(whole);
}

function darken({ context, width, height }) {
  context.globalCompositeOperation = 'source-in';
  context.fillStyle = DARK_SHAPE_COLOR;
  context.fillRect(0, 0, width, height);
  context.globalCompositeOperation = 'source-over';
}

// Without the empty edges. The floor stays, so a bee hovers and everybody else stands on one line.
function trimmedToFloor(drawing) {
  const { left, right, top } = boundsOf(drawing);
  const floor = SPRITE.footY + 1; // the outline of the shoes is one row lower
  const picture = new PixelLayer(right - left, floor - top);
  picture.stamp(drawing, -left, -top);
  return picture.canvas;
}

function faceCanvas({ id, look }, isMet) {
  const key = `${id} ${isMet ? 'met' : 'unknown'}`;
  if (!faceCanvases.has(key)) {
    const canvas = drawFace(look, isMet);
    canvas.style.setProperty('--wide', canvas.width); // in squares, see album.css
    faceCanvases.set(key, canvas);
  }
  return faceCanvases.get(key);
}

// ---- the seals
const SEAL_SIZE = { width: 28, height: 32, x: 14, y: 13, radius: 11.4 };
const SEAL_SIGNS = {
  door: ['.#####.', '#######', '#######', '#######', '#####.#', '#######', '#######', '#######', '#######'],
  ten: ['##.####', '##.#..#', '##.#..#', '##.#..#', '##.#..#', '##.#..#', '##.####'],
  twentyFive: ['####.####', '...#.#...', '...#.#...', '####.####', '#.......#', '#.......#', '####.####'],
  fifty: ['####.####', '#....#..#', '#....#..#', '####.#..#', '...#.#..#', '...#.#..#', '####.####'],
  hundred: ['##.####.####', '##.#..#.#..#', '##.#..#.#..#', '##.#..#.#..#', '##.#..#.#..#', '##.#..#.#..#', '##.####.####'],
  crown: ['#...#...#', '##.###.##', '#########', '#########', '#########', '.........', '#########'],
  house: ['.....#.....', '....###....', '...#####...', '..#######..', '.#########.', '..#######..', '..##...##..', '..##...##..', '..##...##..'],
  shield: ['####.####', '####.####', '####.####', '.........', '####.####', '.###.###.', '..##.##..', '...#.#...'],
  hammer: ['.#######.', '#########', '#########', '...###...', '...###...', '...###...', '...###...', '...###...'],
  paw: ['..##.##..', '..##.##..', '##.....##', '##.###.##', '..#####..', '.#######.', '.#######.', '..##.##..'],
  question: ['.#####.', '##...##', '.....##', '...###.', '...##..', '.......', '...##..', '...##..'],
  heart: ['.###.###.', '#########', '#########', '#########', '.#######.', '..#####..', '...###...', '....#....'],
  cross: ['##.....##', '###...###', '.###.###.', '..#####..', '...###...', '..#####..', '.###.###.', '###...###', '##.....##'],
  mug: ['.######...', '#######...', '#######...', '#########.', '#######.#.', '#######.#.', '#########.', '#######...', '#######...'],
  book: ['.###...###.', '#####.#####', '#...#.#...#', '#####.#####', '#...#.#...#', '#####.#####', '#####.#####', '.###...###.'],
  moon: ['...####..', '.####....', '####.....', '###......', '###......', '####....#', '.########', '..######.'],
};

// A blob of wax with an uneven edge: how far it reaches in a direction.
function waxReach(angle, seed) {
  const bumps = Math.sin(angle * 4 + seed) + 0.7 * Math.sin(angle * 7 - seed * 2);
  return SEAL_SIZE.radius + bumps * 0.5;
}

function isInWax(x, y, seed, smaller = 0) {
  const fromX = x + 0.5 - SEAL_SIZE.x;
  const fromY = y + 0.5 - SEAL_SIZE.y;
  const angle = Math.atan2(fromY, fromX);
  const reach = waxReach(angle, seed) - smaller;
  return Math.hypot(fromX, fromY) <= reach;
}

// Light falls from the top left on the thick edge, and into the hollow that the stamp has pressed.
function drawWax(part, ramp, seed) {
  const { width, height, x: middleX, y: middleY } = SEAL_SIZE;
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      if (!isInWax(x, y, seed)) continue;
      const fromMiddle = Math.hypot(x + 0.5 - middleX, y + 0.5 - middleY);
      const isTopLeft = x + y < middleX + middleY;
      const isHollow = fromMiddle < 8.6;
      const isHollowEdge = isHollow && fromMiddle > 7.6;
      let tone = 2;
      if (!isHollow && isTopLeft) tone = 3;
      if (isHollowEdge) tone = isTopLeft ? 1 : 3;
      part.dot(x, y, ramp[tone]);
    }
  }
}

// Two ends of a ribbon, spread under the wax.
function drawRibbon(part, ramp) {
  const top = 20;
  const long = 10;
  for (let row = 0; row < long; row += 1) {
    const spread = Math.floor(row / 2);
    part.rect(8 - spread, top + row, 5, 1, ramp[3]);
    part.rect(15 + spread, top + row, 5, 1, ramp[2]);
  }
  part.clearDot(6, top + long - 1); // the notches at the ends
  part.clearDot(21, top + long - 1);
}

function drawSign(layer, rows, ramp) {
  const widths = rows.map((row) => row.length);
  const wide = Math.max(...widths);
  const left = Math.floor(SEAL_SIZE.x - wide / 2);
  const top = Math.floor(SEAL_SIZE.y - rows.length / 2);
  layer.map(rows, { '#': ramp[0] }, left + 1, top + 1);
  layer.map(rows, { '#': PALETTE.plaster[4] }, left, top);
}

function drawSeal({ wax, sign, title }) {
  const ramp = PALETTE[wax];
  const ribbon = wax === 'gold' || wax === 'orange' ? PALETTE.red : PALETTE.gold;
  const seed = title.length; // so no two of them have the same edge
  const layer = new PixelLayer(SEAL_SIZE.width, SEAL_SIZE.height);
  layer.outlined((part) => drawRibbon(part, ribbon));
  layer.outlined((part) => drawWax(part, ramp, seed));
  drawSign(layer, SEAL_SIGNS[sign], ramp);
  return layer.canvas;
}

// Where a seal will be: only its shape on the paper.
function drawEmptySeal({ title }) {
  const seed = title.length;
  const { width } = SEAL_SIZE;
  const height = 26; // it has no ribbon
  const layer = new PixelLayer(width, height);
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      if (!isInWax(x, y, seed)) continue;
      const isEdge = !isInWax(x, y, seed, 1.2);
      layer.dot(x, y, isEdge ? '#cdb59b' : '#ecdcc6');
    }
  }
  return layer.canvas;
}

function sealCanvas(seal, isEarned) {
  const canvas = isEarned ? drawSeal(seal) : drawEmptySeal(seal);
  canvas.style.setProperty('--wide', canvas.width);
  return canvas;
}

// ---- the button: a red book with somebody on its cover
const BOOK_ICON = [
  '.rrrrrrrrrr.', 'drRRRRRRRRrp', 'dRRhhhhhRRRp', 'dRhhhhhhhRRp', 'dRhsssshhRRp', 'dRhsesesRRRp', 'dRRsssssRRRp', 'dRRRsssRRRRp',
  'dRRbbbbbRRRp', 'dRbbbbbbbRRp', 'dddddddddddp', '.pppppppppp.',
];
ICONS.album = {
  size: [16, 16],
  draw(layer) {
    const { red, blue, brown, skin, plaster } = PALETTE;
    const colors = { r: red[3], R: red[2], d: red[1], h: brown[2], s: skin[3], e: OUTLINE, b: blue[3], p: plaster[4] };
    layer.outlined((part) => part.map(BOOK_ICON, colors, 2, 2));
  },
};
