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
// Leg rows end on the floor. "stride" is one row shorter: the body sinks while the legs are apart.
const TROUSER_ROWS = {
  stand: ['...PPPPPpp..', '...PPp.PPp..', '...PPp.PPp..', '...PPp.PPp..', '...KKK.KKK..', '..KKKK.KKKk.'],
  rest: ['...PPPPPpp..', '...PPp.PPp..', '...PPp.PPp..', '...KKK.KKK..', '..KKKK.KKKk.'],
  stride: ['...PPPPPpp..', '..PPp..PPp..', '.PPp....PPp.', '.KKk....KKK.', '.KK.....KKKk'],
  pass: ['...PPPPPpp..', '...PPpPPp...', '...PPpPPp...', '...PPpKKk...', '...KKK......', '..KKKK......'],
};
const SKIRT_ROWS = {
  stand: ['..QCCCCCcc..', '..QCCCCCcc..', '.QCCCCCCCcc.', '.QCCCCCCCcc.', '.QCCCCCCCcc.', '.cCCCCCCccc.', '...KK..KK...'],
  rest: ['..QCCCCCcc..', '..QCCCCCcc..', '.QCCCCCCCcc.', '.QCCCCCCCcc.', '.cCCCCCCccc.', '...KK..KK...'],
  stride: ['..QCCCCCcc..', '..QCCCCCcc..', '.QCCCCCCCcc.', 'QCCCCCCCCccc', 'cCCCCCCCcccc', '..KK....KK..'],
  pass: ['..QCCCCCcc..', '..QCCCCCcc..', '..QCCCCCCcc.', '.QCCCCCCCcc.', '.QCCCCCCCcc.', '..cCCCCCccc.', '....KKKK....'],
};

const STANDING = {
  legs: 'stand', // stand | rest | stride | pass
  eyesClosed: false,
  mouthOpen: false,
  headDown: false,
  headTurned: false,
  smiling: false,
  itemHidden: false,
};

function personColors(look, pose) {
  const skin = PALETTE.skin;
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
}

function drawBody(layer, look, pose, colors, left, top, flipped) {
  const brush = gridBrush(layer, left, top, flipped);
  const legRows = look.skirt ? SKIRT_ROWS[pose.legs] : TROUSER_ROWS[pose.legs];
  layer.map(legRows, colors, left, SPRITE.footY - legRows.length, flipped);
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

// How many pixels lower the body and the head are than in the standing pose.
function bodyDropOf(pose) {
  const isSunken = pose.legs === 'rest' || pose.legs === 'stride';
  return isSunken ? 1 : 0;
}

function headDropOf(pose) {
  const bodyDrop = bodyDropOf(pose);
  return pose.headDown ? bodyDrop + 1 : bodyDrop;
}

function drawPerson(look, pose, flipped) {
  const sprite = new PixelLayer(SPRITE.width, SPRITE.height);
  const colors = personColors(look, pose);
  const left = SPRITE.footX - 6;
  const top = SPRITE.footY - 24 + bodyDropOf(pose);
  const headTop = SPRITE.footY - 24 + headDropOf(pose);
  const headFlipped = pose.headTurned ? !flipped : flipped;
  sprite.outlined((layer) => {
    drawBody(layer, look, pose, colors, left, top, flipped);
    drawHead(layer, look, pose, colors, left, headTop, headFlipped);
    const drawItem = pose.itemHidden ? null : ITEMS[look.item];
    if (!drawItem) return;
    const side = flipped ? -1 : 1;
    const handX = flipped ? left : left + 12;
    drawItem(layer, handX, top + 15, side);
  });
  return sprite;
}

// Each look and pose is drawn once and then reused.
const personSprites = new Map();
function personSprite(look, pose, flipped, breadLevel) {
  if (look.id) return castSprite(look, pose, flipped, breadLevel); // one of the cast
  const key = JSON.stringify([look, pose, flipped, breadLevel]);
  if (!personSprites.has(key)) {
    const sprite = drawPerson(look, pose, flipped);
    const headFlipped = pose.headTurned ? !flipped : flipped;
    const headDrop = headDropOf(pose);
    colorFaceForBread(sprite, look, breadLevel, headFlipped, headDrop);
    personSprites.set(key, sprite);
  }
  return personSprites.get(key);
}

function drawShadow(layer, x, y, radius, strength = 0.35) {
  layer.context.fillStyle = `rgba(30, 12, 48, ${strength})`;
  for (let row = -2; row <= 1; row += 1) {
    const half = Math.round(radius * Math.sqrt(1 - (row / 2.6) ** 2));
    layer.context.fillRect(Math.round(x) - half, Math.round(y) + row, half * 2, 1);
  }
}
