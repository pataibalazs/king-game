// Small people, 24 pixels tall, turned slightly. A look says who they are, a pose says what they do.
const SPRITE = { width: 48, height: 56, footX: 24, footY: 50 };

const HEAD_ROWS = [
  '...HHHHHH...', '..HHHHHHHH..', '.HHHHHHHHHh.', '.HHhSSSSSHh.', '.HhSSSSSSSh.',
  '.hSSSESSES..', '.hSSSESSES..', '.sSSSSSSSSs.', '..sSSmmSSs..', '...sSSSSs...',
];
const SMILE_ROWS = { 7: '.sSSmSSmSSs.', 8: '..sSSmmSSs..' };
const TORSO_ROWS = [
  '..CLCssCCc..', '.CLCCCCCCcc.', '.CLCCCCCCcc.', 'CLcLCCCCccCc', 'CLcLCCCCccCc', 'SScLCCCCccSs', '.s.BBBBBBb.s', '...CCCCCcc..',
];
// Leg rows end on the floor. One step is stride, push, pass, reach. In a stride the legs are lower by one row, so the
// top row is there twice: the body sinks over it (see WALK_SINK in visitors.js).
const TROUSER_ROWS = {
  stand: ['...PPPPPpp..', '...PPp.PPp..', '...PPp.PPp..', '...PPp.PPp..', '...KKK.KKK..', '..KKKK.KKKk.'],
  rest: ['...PPPPPpp..', '...PPp.PPp..', '...PPp.PPp..', '...KKK.KKK..', '..KKKK.KKKk.'],
  stride: ['...PPPPPpp..', '...PPPPPpp..', '..PPp..PPp..', '.PPp....PPp.', '.KKk....KKK.', '.KK.....KKKk'],
  push: ['...PPPPPpp..', '...PPp.PPp..', '..PPp..PPp..', '..KKk..PPp..', '..KK...KKK..', '.......KKKk.'],
  reach: ['...PPPPPpp..', '...PPpPPp...', '...PPp.PPp..', '...PPp..KKK.', '...KKK..KKKk', '..KKKK......'],
  pass: ['...PPPPPpp..', '...PPpPPp...', '...PPpPPp...', '...PPpKKk...', '...KKK......', '..KKKK......'],
};
const SKIRT_ROWS = {
  stand: ['..QCCCCCcc..', '..QCCCCCcc..', '.QCCCCCCCcc.', '.QCCCCCCCcc.', '.QCCCCCCCcc.', '.cCCCCCCccc.', '...KK..KK...'],
  rest: ['..QCCCCCcc..', '..QCCCCCcc..', '.QCCCCCCCcc.', '.QCCCCCCCcc.', '.cCCCCCCccc.', '...KK..KK...'],
  stride: ['..QCCCCCcc..', '..QCCCCCcc..', '..QCCCCCcc..', '.QCCCCCCCcc.', 'QCCCCCCCCccc', 'cCCCCCCCcccc', '..KK....KK..'],
  push: ['..QCCCCCcc..', '..QCCCCCcc..', '.QCCCCCCCcc.', '.QCCCCCCCcc.', 'QCCCCCCCCcc.', '.cCCCCCCccc.', '..KK...KK...'],
  reach: ['..QCCCCCcc..', '..QCCCCCcc..', '..QCCCCCCcc.', '.QCCCCCCCcc.', '.QCCCCCCCccc', '..cCCCCCcccc', '...KK...KK..'],
  pass: ['..QCCCCCcc..', '..QCCCCCcc..', '..QCCCCCCcc.', '.QCCCCCCCcc.', '.QCCCCCCCcc.', '..cCCCCCccc.', '....KKKK....'],
};

const STANDING = {
  legs: 'stand', // stand | stride | push | pass | reach
  eyesClosed: false,
  mouthOpen: false,
  headTurned: false,
  smiling: false,
  itemHidden: false,
};

function personColors(look, pose) {
  const skin = PALETTE[look.skin] ?? PALETTE.skin;
  const hair = PALETTE[look.hair || 'brown'];
  const top = PALETTE[look.top];
  const legs = PALETTE[look.legs || 'brown'];
  const mouth = pose.mouthOpen ? '#7a1f2e' : skin[1];
  return {
    H: hair[3], h: hair[2], S: skin[3], s: skin[2], m: mouth, E: OUTLINE,
    C: top[2], c: top[1], L: top[3], Q: top[3], B: PALETTE.brown[1], b: PALETTE.brown[0],
    P: legs[2], p: legs[1], K: PALETTE.brown[1], k: PALETTE.brown[0],
  };
}

// Returns a rectangle brush in the person's own 12 pixel wide grid, mirrored when flipped.
function gridBrush(layer, left, top, flipped) {
  return (x, y, width, height, color) => {
    const column = flipped ? 12 - x - width : x;
    layer.rect(left + column, top + y, width, height, color);
  };
}

const HATS = {
  straw(brush) {
    const gold = PALETTE.gold;
    brush(-1, 2, 14, 2, gold[3]);
    brush(2, -1, 8, 3, gold[3]);
    brush(2, 1, 8, 1, PALETTE.red[2]);
    brush(7, -1, 3, 2, gold[2]);
  },
  baker(brush) {
    brush(1, -3, 10, 4, '#ffffff');
    brush(8, -2, 3, 3, PALETTE.white[2]);
    brush(2, 1, 8, 2, PALETTE.white[2]);
  },
  scarf(brush, look) {
    const cloth = PALETTE[look.scarf || 'red'];
    brush(1, 0, 10, 3, cloth[3]);
    brush(2, -1, 8, 1, cloth[3]);
    brush(1, 3, 2, 5, cloth[2]);
    brush(9, 3, 2, 5, cloth[2]);
    brush(3, 9, 5, 1, cloth[2]);
  },
  hood(brush, look) {
    const cloth = PALETTE[look.top];
    brush(1, -1, 10, 4, cloth[2]);
    brush(0, 2, 3, 8, cloth[2]);
    brush(9, 2, 2, 7, cloth[1]);
    brush(2, -1, 5, 1, cloth[3]);
  },
  helmet(brush) {
    const steel = PALETTE.stone;
    brush(1, -1, 10, 5, steel[3]);
    brush(2, -1, 4, 2, steel[4]);
    brush(8, 0, 3, 4, steel[2]);
    brush(5, -4, 2, 3, PALETTE.red[3]);
  },
  cap(brush, look) {
    const cloth = PALETTE[look.capColor || 'blue'];
    brush(1, -1, 10, 3, cloth[2]);
    brush(1, -1, 7, 1, cloth[3]);
    brush(9, 1, 4, 1, cloth[1]);
    brush(2, -4, 1, 4, PALETTE.gold[3]);
  },
};

function drawHead(layer, look, pose, colors, left, top, flipped) {
  const rows = [...HEAD_ROWS];
  if (pose.eyesClosed) rows[5] = rows[5].replaceAll('E', 'S');
  if (pose.smiling) Object.assign(rows, SMILE_ROWS);
  const brush = gridBrush(layer, left, top, flipped);
  layer.map(rows, colors, left, top, flipped);
  if (look.beard) {
    const beard = PALETTE[look.beard];
    brush(2, 8, 8, 2, beard[3]);
    brush(3, 10, 6, 2, beard[2]);
    brush(4, 12, 4, 1, beard[2]);
    brush(5, 8, 2, pose.mouthOpen ? 2 : 1, colors.m);
  }
  const drawHat = HATS[look.hat];
  if (drawHat) drawHat(brush, look);
  FACES[look.face]?.(brush, look);
}

function drawLegs(layer, look, pose, colors, left, flipped) {
  const legRows = look.skirt ? SKIRT_ROWS[pose.legs] : TROUSER_ROWS[pose.legs];
  const finalRows = look.socks ? putOnSocks(legRows) : legRows;
  const finalColors = look.socks ? { ...colors, ...SOCK_COLORS } : colors;
  layer.map(finalRows, finalColors, left, SPRITE.footY - finalRows.length, flipped);
}

function drawBody(layer, look, colors, left, top, flipped) {
  const brush = gridBrush(layer, left, top, flipped);
  const visibleTorso = look.skirt ? TORSO_ROWS.slice(0, 7) : TORSO_ROWS;
  layer.map(visibleTorso, colors, left, top + 10, flipped);
  if (look.apron) {
    brush(4, 12, 5, 9, PALETTE.white[2]);
    brush(4, 12, 2, 9, '#ffffff');
  }
  if (look.tabard) {
    brush(4, 11, 4, 1, PALETTE.stone[4]);
    brush(4, 13, 1, 1, PALETTE.gold[3]);
    brush(6, 13, 1, 1, PALETTE.gold[3]);
    brush(4, 14, 4, 1, PALETTE.gold[3]);
  }
}

// Draws a person in three parts that can move on their own: legs, body (with the thing in the hand) and head.
function drawPerson(look, pose, flipped, breadLevel) {
  const colors = personColors(look, pose);
  const left = SPRITE.footX - 6;
  const top = SPRITE.footY - 24;
  const headFlipped = pose.headTurned ? !flipped : flipped;
  const drawItem = pose.itemHidden ? null : ITEMS[look.item];
  const pieces = [
    ['legs', (layer) => drawLegs(layer, look, pose, colors, left, flipped)],
    ['body', (layer) => drawBody(layer, look, colors, left, top, flipped)],
    ['head', (layer) => drawHead(layer, look, pose, colors, left, top, headFlipped)],
    ['body', (layer) => drawItem?.(layer, flipped ? left : left + 12, top + 15, flipped ? -1 : 1)],
  ].map(([part, draw]) => {
    const layer = new PixelLayer(SPRITE.width, SPRITE.height);
    draw(layer);
    return [layer, part];
  });
  const finished = new PixelLayer(SPRITE.width, SPRITE.height);
  finished.outlined((layer) => pieces.forEach(([piece]) => layer.stamp(piece)));
  colorFaceForBread(finished, look, breadLevel, headFlipped);
  return splitDrawing(finished, pieces, 'body');
}

// Each look and pose is drawn once and then reused.
const personSprites = new Map();
function personSprite(look, pose, flipped, breadLevel) {
  if (look.id) return castParts(look, pose, flipped, breadLevel); // one of the cast, see cast-motion.js
  const key = JSON.stringify([look, pose, flipped, breadLevel]);
  if (!personSprites.has(key)) personSprites.set(key, drawPerson(look, pose, flipped, breadLevel));
  return personSprites.get(key);
}

// lift: how high the feet are above the floor, sink: how much lower the body is, headDrop: how much lower the head is.
// dim: shade on the person, lit: light on the person, both from 0 to 1 (see light.js).
function stampPerson(painter, sprite, x, y, { lift = 0, sink = 0, headDrop = 0 } = {}, { dim = 0, lit = 0 } = {}) {
  const left = x - SPRITE.footX;
  const top = y - SPRITE.footY - lift;
  const stampParts = (parts) => {
    painter.stamp(parts.legs, left, top);
    painter.stamp(parts.body, left, top + sink);
    painter.stamp(parts.head, left, top + sink + headDrop);
  };
  stampParts(sprite);
  if (dim > 0) painter.faded(dim, () => stampParts(shadedParts(sprite)));
  if (lit > 0) painter.faded(lit, () => stampParts(litParts(sprite, PERSON_BEAM)));
}

function drawShadow(painter, x, y, radius, strength = 0.35) {
  for (let row = -2; row <= 1; row += 1) {
    const half = Math.round(radius * Math.sqrt(1 - (row / 2.6) ** 2));
    painter.rect(x - half, y + row, half * 2, 1, `rgba(30, 12, 48, ${strength})`);
  }
}

// The same picture, looking to the other side.
function mirrored(layer) {
  const copy = new PixelLayer(layer.width, layer.height);
  copy.context.translate(layer.width, 0);
  copy.context.scale(-1, 1);
  copy.context.drawImage(layer.canvas, 0, 0);
  return copy;
}
