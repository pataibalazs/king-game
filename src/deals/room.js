// The room of the deals: a wall of planks with one large cork board, and below it the king's secretary at her desk. The
// papers on the board belong to the page, see place.js. Everything is measured from the top of the whole picture.
const DEAL_BOARD = { x: 26, y: 2, width: 180, height: 74, frame: 2 }; // the same numbers are in deals.css
const DEAL_FLOOR = 94;
const DEAL_DESK = { x: 56, y: 100, width: 54 };
const SECRETARY = {
  x: 82, footY: 106, blinkEvery: 5, blinkSeconds: 0.14,
  look: { hair: 'black', top: 'green', skirt: true, hat: 'dealsBun' },
};
const DEAL_LIGHTS = [{ x: 82, y: 86 }, { x: 116, y: 24 }];
const DEAL_LIGHT_RINGS = [{ radius: 30, share: 0.05 }, { radius: 21, share: 0.05 }, { radius: 12, share: 0.06 }];

// A tight knot of hair with a pencil in it.
HATS.dealsBun = (brush) => {
  const hair = PALETTE.black;
  brush(4, -3, 4, 3, hair[2]);
  brush(4, -3, 3, 1, hair[3]);
  brush(8, -3, 2, 1, PALETTE.gold[3]);
  brush(2, -1, 2, 1, PALETTE.gold[3]);
};

const DEALS_ICON = [
  '.UUUUUUUUUUU.', 'UTPPPPPPPPPTU', '.qPPPPPPPPPq.', '.qPttttttPPq.', '.qPPPPPPPPPq.', '.qPtttttttPq.', '.qPPPPPPPPPq.',
  '.qPttttPRRRq.', '.qPPPPPRRcRR.', 'UTPPPPPRcRRRU', '.UUUUUUURRRU.', '.......R...R.',
];
ICONS.deals = {
  size: [15, 14],
  draw(layer) {
    layer.outlined((part) => part.map(DEALS_ICON, TROPHY_INKS, 1, 1));
  },
};

function drawDealWall(layer) {
  const { wood } = PALETTE;
  const plankWidth = 9;
  for (let x = 0; x < VIEW.width; x += plankWidth) {
    layer.rect(x, 0, plankWidth, DEAL_FLOOR, wood[2]);
    layer.rect(x, 0, 1, DEAL_FLOOR, wood[1]);
    layer.rect(x + 1, 0, 1, DEAL_FLOOR, wood[3]);
  }
  drawPlanks(layer, 0, DEAL_FLOOR, VIEW.width, PLACE_HEIGHT - DEAL_FLOOR, 7);
  layer.rect(0, DEAL_FLOOR, VIEW.width, 1, wood[0]);
}

function drawCorkBoard(part) {
  const { wood, orange } = PALETTE;
  const { x, y, width, height, frame } = DEAL_BOARD;
  const inside = { x: x + frame, y: y + frame, width: width - 2 * frame, height: height - 2 * frame };
  const dotCount = 420;
  part.rect(x, y, width, height, wood[3]);
  part.rect(x, y, width, 1, wood[4]);
  part.rect(x, y + height - 1, width, 1, wood[2]);
  part.rect(inside.x, inside.y, inside.width, inside.height, orange[4]);
  for (let i = 0; i < dotCount; i += 1) {
    const dotX = inside.x + Math.floor(noiseAt(i, 1) * inside.width);
    const dotY = inside.y + Math.floor(noiseAt(i, 2) * inside.height);
    part.dot(dotX, dotY, wood[4]);
  }
}

// A crate with rolled papers at one end of the room, and a cabinet with drawers at the other end.
function drawDealFurniture(part) {
  const { wood, plaster, gold } = PALETTE;
  const cabinet = { x: 178, y: 80, width: 24, height: 22 };
  part.rect(cabinet.x, cabinet.y, cabinet.width, cabinet.height, wood[2]);
  part.rect(cabinet.x, cabinet.y, cabinet.width, 1, wood[4]);
  [0, 1, 2].forEach((row) => {
    const top = cabinet.y + 2 + row * 7;
    part.rect(cabinet.x + 2, top, cabinet.width - 4, 5, wood[3]);
    part.rect(cabinet.x + 10, top + 2, 4, 1, gold[3]);
  });
  [[44, 82], [48, 80], [52, 83]].forEach(([x, y]) => {
    part.rect(x, y, 3, 14, plaster[4]);
    part.rect(x + 2, y, 1, 14, plaster[2]);
  });
  part.rect(42, 90, 15, 11, wood[3]);
  part.rect(42, 90, 15, 1, wood[4]);
  part.rect(42, 95, 15, 1, wood[1]);
}

function drawDealDesk(part) {
  const { wood, plaster, blue, white, gold, red } = PALETTE;
  const { x, y, width } = DEAL_DESK;
  part.rect(x + 2, y + 3, width - 4, PLACE_HEIGHT - y - 5, wood[3]);
  part.rect(x + 2, y + 3, width - 4, 1, wood[1]);
  [x + 5, x + width - 19].forEach((left) => {
    part.rect(left, y + 6, 14, 6, wood[2]);
    part.rect(left + 5, y + 8, 4, 1, gold[3]);
  });
  part.rect(x, y, width, 3, wood[4]);
  part.rect(x, y + 2, width, 1, wood[2]);
  [0, 1, 2].forEach((sheet) => part.rect(x + 4 + (sheet % 2), y - 2 - sheet * 2, 11, 2, sheet === 1 ? plaster[3] : plaster[4]));
  part.rect(x + 7, y - 7, 2, 1, red[3]); // a seal on the topmost paper
  part.rect(x + 39, y - 4, 6, 4, blue[2]); // ink, with a feather in it
  part.rect(x + 40, y - 4, 3, 1, blue[4]);
  part.line(x + 43, y - 5, x + 48, y - 13, white[4]);
  part.line(x + 44, y - 5, x + 49, y - 12, white[2]);
}

function lightDealRoom({ context }) {
  context.globalCompositeOperation = 'lighter';
  DEAL_LIGHTS.forEach(({ x, y }) => {
    DEAL_LIGHT_RINGS.forEach(({ radius, share }) => {
      context.fillStyle = `rgba(255, 206, 120, ${share})`;
      for (let row = -radius; row <= radius; row += 1) {
        const half = Math.floor(Math.sqrt(radius * radius - row * row));
        context.fillRect(x - half, y + row, half * 2, 1);
      }
    });
  });
  context.globalCompositeOperation = 'source-over';
}

function drawDealRoom() {
  const layer = new PixelLayer(VIEW.width, PLACE_HEIGHT);
  drawDealWall(layer);
  layer.outlined(drawCorkBoard);
  layer.outlined(drawDealFurniture);
  tintLayer(layer, 0.42);
  layer.context.fillStyle = 'rgba(29, 18, 48, .3)';
  layer.context.fillRect(0, 0, VIEW.width, PLACE_HEIGHT);
  lightDealRoom(layer);
  return layer;
}

// She sits behind the desk, so the desk is drawn over her.
function drawSecretary(eyesClosed) {
  const layer = new PixelLayer(VIEW.width, PLACE_HEIGHT);
  const pose = { ...STANDING, eyesClosed, smiling: true };
  const { legs, body, head } = personSprite(SECRETARY.look, pose, false, 1);
  const left = SECRETARY.x - SPRITE.footX;
  const top = SECRETARY.footY - SPRITE.footY;
  [legs, body, head].forEach((part) => layer.stamp(part, left, top));
  layer.outlined(drawDealDesk);
  return layer;
}
