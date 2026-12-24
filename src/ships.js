// The ships of the harbour. They are drawn like the people: palette ramps, one outline, the same squares.
// Every ship looks to the right and is drawn anew for its sails, its flags, its load and how well the fleet is equipped.
const SHIP_KINDS = [
  { id: 'duckling', name: 'Duckling', kind: 'rowing boat', cost: 0, perHour: 30, seconds: 60, width: 16, hull: 4, sheer: [1, 1], ramp: 'wood', stripe: 'gold', masts: [] },
  { id: 'sprat', name: 'Lucky Sprat', kind: 'sloop', cost: 150, perHour: 30, seconds: 75, width: 21, hull: 5, sheer: [1, 2], ramp: 'green', stripe: 'gold', crew: [4, 14], jib: true, masts: [{ at: 9, height: 22, sail: [12, 12] }] },
  { id: 'dumpling', name: 'Fat Dumpling', kind: 'cog', cost: 200, perHour: 35, seconds: 90, width: 27, hull: 7, sheer: [1, 3], ramp: 'brown', stripe: 'red', stern: 4, crew: [9, 19], masts: [{ at: 13, height: 27, sail: [18, 14], mark: true }] },
  { id: 'swallow', name: 'Silver Swallow', kind: 'caravel', cost: 250, perHour: 35, seconds: 105, width: 33, hull: 7, sheer: [2, 3], ramp: 'stone', stripe: 'blue', stern: 4, crew: [16, 27], jib: true, masts: [{ at: 11, height: 25, sail: [12, 12] }, { at: 21, height: 29, sail: [14, 15], mark: true, nest: true }] },
  { id: 'queen', name: 'Queen Matilda', kind: 'galleon', cost: 300, perHour: 40, seconds: 120, width: 41, hull: 9, sheer: [2, 4], ramp: 'brown', stripe: 'purple', stern: 7, crew: [15, 27, 36], jib: true, figure: true, masts: [{ at: 9, height: 28, sail: [11, 12] }, { at: 20, height: 34, sail: [16, 18], mark: true, nest: true }, { at: 31, height: 28, sail: [11, 13] }] },
];
const SHIP_MARGIN = 8; // empty squares on both sides, for the bowsprit and the flags
const SHIP_WATERLINE = 2; // rows of the hull that are under water
const SAILS_OPEN = 3; // a sail is furled (0), one third, two thirds or fully open
const FLAG_WAVES = 4; // drawings of a waving flag
const SAIL_MARK = ['g.g.g', 'ggggg', 'ggggg'];

function shipSize({ width, masts, hull }) {
  const highest = Math.max(9, ...masts.map(({ height }) => height));
  return { width: width + SHIP_MARGIN * 2, height: highest + hull + 7 };
}

// ---- the hull, column by column: the deck rises towards both ends, the bow is cut like a wedge
function deckRise({ width, sheer: [back, front] }, x) {
  const along = x / (width - 1);
  if (along < 0.3) return Math.round(back * ((0.3 - along) / 0.3) ** 1.5);
  return Math.round(front * clamp((along - 0.55) / 0.45, 0, 1) ** 1.7);
}

function drawHull(part, ship, left, deck) {
  const { width, hull, stripe } = ship;
  const ramp = PALETTE[ship.ramp];
  for (let x = 0; x < width; x += 1) {
    const rise = deckRise(ship, x);
    const depth = Math.ceil(hull * Math.min(1, Math.sqrt((x + 1) / 4), (width - x) / 5));
    for (let row = -rise; row < depth; row += 1) {
      const fromRail = row + rise;
      const isPlankEnd = row > 2 && (x + row * 5) % 9 === 0;
      let tone = row < hull * 0.55 ? 3 : 2;
      if (row >= hull - 2 || isPlankEnd) tone -= 1;
      part.dot(left + x, deck + row, fromRail === 0 ? ramp[4] : ramp[tone]);
      if (fromRail === (hull > 5 ? 2 : 1)) part.dot(left + x, deck + row, PALETTE[stripe][x < width * 0.7 ? 3 : 2]);
    }
  }
  if (width > 24) for (let x = 12; x < width - 7; x += 5) {
    part.rect(left + x, deck + 4, 2, 2, PALETTE.brown[0]);
    part.dot(left + x, deck + 4, PALETTE.gold[3]);
  }
}

// The cabin at the back, with lit windows and a lantern.
function drawStern(part, ship, left, deck) {
  const { width, stern, stripe } = ship;
  const ramp = PALETTE[ship.ramp];
  const long = Math.round(width * 0.27);
  const top = deck - deckRise(ship, 0) - stern;
  part.rect(left - 1, top, long, stern + 2, ramp[3]);
  part.rect(left + long - 3, top, 2, stern + 2, ramp[2]);
  part.rect(left - 2, top, long + 2, 1, ramp[4]);
  part.rect(left - 1, top + stern, long, 1, PALETTE[stripe][3]);
  for (let x = 1; x < long - 3; x += 3) part.rect(left + x, top + 2, 2, Math.max(1, stern - 4), PALETTE.gold[4]);
  part.rect(left - 2, top - 2, 1, 2, PALETTE.wood[1]);
  part.rect(left - 3, top - 4, 2, 2, PALETTE.gold[4]);
}

function drawBow(part, ship, left, deck) {
  const { width, figure } = ship;
  const top = deck - deckRise(ship, width - 1);
  part.line(left + width - 2, top, left + width + 3, top - 3, PALETTE.wood[3]);
  if (!figure) return;
  part.map(['g.g.g', 'ggggg'], { g: PALETTE.gold[3] }, left + width - 1, top + 1); // the queen's own crown
  part.rect(left + width, top + 3, 3, 1, PALETTE.gold[2]);
}

// ---- what stands on the deck
function drawCrew(part, x, deck, color) {
  const cloth = PALETTE[color];
  part.rect(x, deck - 5, 4, 1, cloth[3]);
  part.rect(x, deck - 4, 4, 3, PALETTE.skin[3]);
  part.rect(x, deck - 4, 1, 2, cloth[2]);
  part.dot(x + 2, deck - 3, OUTLINE);
  part.rect(x, deck - 1, 4, 1, cloth[2]);
}

function drawDeckLoad(part, { width }, left, deck, load) {
  const { wood, plaster } = PALETTE;
  [[0.36, 5, 4], [0.52, 4, 3], [0.68, 5, 3]].slice(0, load).forEach(([along, long, high]) => {
    const x = left + Math.round(width * along);
    part.rect(x, deck - high, long, high, wood[3]);
    part.rect(x, deck - high, long, 1, wood[4]);
    part.rect(x + Math.floor(long / 2), deck - high, 1, high, plaster[3]);
  });
}

// The Duckling has no sails: a straw hat, two busy oars and the head of a duck at the bow.
function drawRower(part, { width }, left, deck, wave) {
  const { gold, blue, skin, orange, wood } = PALETTE;
  const x = left + 4;
  part.rect(x, deck - 8, 5, 2, gold[3]);
  part.rect(x - 1, deck - 6, 7, 1, gold[2]);
  part.rect(x, deck - 5, 5, 3, skin[3]);
  part.dot(x + 3, deck - 4, OUTLINE);
  part.rect(x, deck - 2, 5, 3, blue[2]);
  part.rect(x, deck - 2, 2, 3, blue[3]);
  const reach = [-3, 0, 4, 1][wave];
  part.line(x + 4, deck - 1, x + 5 + reach, deck + (wave === 1 ? 1 : 3), wood[4]);
  const bow = left + width - 4;
  part.rect(bow, deck - 5, 4, 4, gold[3]);
  part.rect(bow, deck - 5, 3, 1, gold[4]);
  part.rect(bow + 4, deck - 3, 2, 1, orange[3]);
  part.dot(bow + 2, deck - 4, OUTLINE);
}

// ---- masts, flags and sails
function drawMast(part, ship, { at, height, nest }, left, deck, wave) {
  const { wood } = PALETTE;
  const cloth = PALETTE[ship.stripe];
  const x = left + at;
  part.rect(x, deck - height, 1, height, wood[2]);
  part.rect(x + 1, deck - height, 1, height, wood[1]);
  for (let i = 0; i < 6; i += 1) {
    const swing = Math.round(Math.sin(i * 0.8 - (wave / FLAG_WAVES) * Math.PI * 2) * Math.min(1, i / 3) * 0.75);
    part.rect(x + 2 + i, deck - height + 1 + swing, 1, 3, cloth[swing < 0 ? 2 : 3]);
  }
  if (!nest) return;
  part.rect(x - 2, deck - height + 4, 6, 1, wood[4]);
  part.rect(x - 1, deck - height + 5, 4, 2, wood[2]);
}

function drawSail(part, ship, mast, left, deck, { open, wind, style }) {
  const { height, sail: [width, tall], mark, nest } = mast;
  const x = left + mast.at + 1;
  const top = deck - height + (nest ? 8 : 5);
  const { white, wood, gold } = PALETTE;
  const cloth = PALETTE[ship.stripe];
  const from = Math.round(x - width / 2);
  part.rect(from - 1, top - 1, width + 2, 1, wood[3]);
  if (open === 0) {
    part.rect(from, top, width, 2, white[3]);
    part.rect(from, top + 1, width, 1, white[2]);
    for (let i = 2; i < width - 1; i += 4) part.rect(from + i, top, 1, 2, wood[3]);
    return;
  }
  const rows = Math.round((tall * open) / SAILS_OPEN);
  for (let row = 0; row < rows; row += 1) {
    const swell = (2.1 + wind * 0.45) * Math.sin(((row + 0.5) / rows) * Math.PI) * (open / SAILS_OPEN);
    const start = from + Math.round(swell * 0.4);
    const end = from + width + Math.round(swell);
    for (let column = start; column < end; column += 1) {
      const isStripe = style > 1 ? Math.floor((column - start + 1) / 3) % 2 === 1 : style === 1 && rows - row > 2 && rows - row < 6;
      const isShaded = column < start + 2 || row === rows - 1;
      const isBright = column < end - 3;
      if (isStripe) part.dot(column, top + row, cloth[isShaded || !isBright ? 2 : 3]);
      else part.dot(column, top + row, isShaded ? white[2] : white[isBright ? 4 : 3]);
    }
  }
  if (mark && open === SAILS_OPEN) part.map(SAIL_MARK, { g: gold[2] }, x - 1 + (wind > 1 ? 1 : 0), top + Math.floor(tall / 2) - 3);
}

// The three-cornered sail between the first mast and the bowsprit.
function drawJib(part, ship, left, deck, wind) {
  const mast = ship.masts[ship.masts.length - 1];
  const high = Math.round(mast.height * 0.62);
  const tip = ship.width + 2;
  const from = mast.at + 3;
  for (let row = 0; row < high; row += 1) {
    const share = (row + 1) / high;
    const right = from + (tip - from) * share;
    const slack = Math.sin(share * Math.PI) * (1 + wind * 0.3);
    part.rect(left + from + share * 2, deck - high - 1 + row - share * 2, right - from - share * 2 - slack + 1, 1, PALETTE.white[share > 0.85 ? 2 : 3]);
  }
}

// Thin ropes from the masts to both ends, without an outline.
function drawRopes(layer, ship, left, deck) {
  if (ship.masts.length === 0) return;
  const first = ship.masts[0];
  const last = ship.masts[ship.masts.length - 1];
  const rope = PALETTE.black[2];
  layer.line(left + first.at, deck - first.height + 5, left, deck - (ship.stern || 0) - 2, rope);
  layer.line(left + last.at + 1, deck - last.height + 5, left + ship.width + 2, deck - deckRise(ship, ship.width - 1) - 2, rope);
}

// For a festival: a rope with little flags from the stern over the masts to the bow. The Duckling has one proud flag.
function drawParty(part, ship, left, deck, wave) {
  const colors = ['red', 'gold', 'blue', 'white', 'leaf'].map((name) => PALETTE[name]);
  if (ship.masts.length === 0) {
    part.rect(left, deck - 11, 1, 11, PALETTE.wood[1]);
    colors.slice(0, 3).forEach((ramp, i) => part.rect(left - 5 + (wave + i) % 2, deck - 11 + i, 5 - (wave + i) % 2, 1, ramp[3]));
    return;
  }
  const tops = [[0, deck - (ship.stern || 0) - 5], ...ship.masts.map(({ at, height }) => [at + 1, deck - height]), [ship.width + 3, deck - deckRise(ship, ship.width - 1) - 4]];
  tops.slice(1).forEach(([x, y], i) => {
    const [fromX, fromY] = tops[i];
    const count = Math.max(1, Math.round(Math.hypot(x - fromX, y - fromY) / 5));
    for (let k = 0; k < count; k += 1) {
      const share = (k + 0.5) / count;
      const flagX = Math.round(left + fromX + (x - fromX) * share);
      const flagY = Math.round(fromY + (y - fromY) * share + arch(share) * 2);
      const ramp = colors[(i * 3 + k) % colors.length];
      part.rect(flagX, flagY, 3, 2, ramp[3]);
      part.rect(flagX + ((wave + k) % 2 ? 0 : 1), flagY + 2, 2, 1, ramp[2]);
    }
  });
}

// look: { open: 0..3 of the sails, wave of the flags, wind in the sails 0..2, style of the sails 0..2, load on the deck 0..3, isParty }
function drawShip(ship, look) {
  const { width, height } = shipSize(ship);
  const layer = new PixelLayer(width, height);
  const left = SHIP_MARGIN;
  const deck = height - ship.hull - 1;
  drawRopes(layer, ship, left, deck);
  layer.outlined((part) => {
    ship.masts.forEach((mast) => drawMast(part, ship, mast, left, deck, look.wave));
    if (ship.jib && look.open === SAILS_OPEN) drawJib(part, ship, left, deck, look.wind);
    drawDeckLoad(part, ship, left, deck, ship.masts.length > 0 ? look.load : 0);
    (ship.crew || []).forEach((x, i) => drawCrew(part, left + x, deck, ['red', 'blue', 'orange'][i]));
    ship.masts.forEach((mast) => drawSail(part, ship, mast, left, deck, look));
    if (ship.masts.length === 0) drawRower(part, ship, left, deck, look.wave);
    else drawBow(part, ship, left, deck);
    if (ship.stern) drawStern(part, ship, left, deck);
    drawHull(part, ship, left, deck);
    if (look.isParty) drawParty(part, ship, left, deck, look.wave);
  });
  return layer;
}

function mirrored(layer) {
  const copy = new PixelLayer(layer.width, layer.height);
  copy.context.translate(layer.width, 0);
  copy.context.scale(-1, 1);
  copy.context.drawImage(layer.canvas, 0, 0);
  return copy;
}

// share: how wide the ship looks while it turns round.
const shipDrawings = new Map();
function shipDrawing(ship, look, isBack = false, share = 1) {
  const key = [ship.id, look.open, look.wave, look.wind, look.style, look.load, look.isParty, isBack, share].join();
  if (!shipDrawings.has(key)) {
    const plain = share === 1 ? drawShip(ship, look) : squeezed(shipDrawing(ship, look), share);
    shipDrawings.set(key, isBack ? mirrored(plain) : plain);
  }
  return shipDrawings.get(key);
}

// ---- the same ships far away, and small enough for a list
const SMALL_SHIPS = {
  duckling: ['..hhh.....', '.hhhhh....', '..ss...yy.', 'Bbbbbbbyyo', '.dddddddd.'],
  sprat: ['...ff....', '..mff....', '..mwww...', '..mwwww..', '..mwwww..', '..m......', 'BBBBBBBBB', '.ddddddd.'],
  dumpling: ['.....ff...', '....mff...', '..wwwwww..', '..wwwwwww.', '..wgwgwww.', '..wwwwww..', 'BB..m.....', 'BBBBBBBBBB', '.dddddddd.'],
  swallow: ['......ff....', '..ff.mff....', '..mwwwwww...', '.wwwwwwwww..', '.wwwwwwwww..', '.www.wwww...', 'BB.m..m.....', 'BBBBBBBBBBBB', '.dddddddddd.'],
  queen: ['.......ff.....', '..ff..mff.ff..', '..m.wwwwwwm...', '.wwwwwwwwwwww.', '.wwwwgwgwwwww.', '.wwwwgggwwwww.', 'BBmwwwwwww....', 'BBB...m...m...', 'BBBBBBBBBBBBBB', '.dddddddddddd.', '..dddddddddd..'],
};
function drawSmallShip({ id, ramp, stripe }, outline = OUTLINE) {
  const rows = SMALL_SHIPS[id];
  const layer = new PixelLayer(rows[0].length + 2, rows.length + 2);
  const { gold, skin, wood, orange } = PALETTE;
  const colors = {
    B: PALETTE[ramp][3], b: PALETTE[ramp][3], d: PALETTE[ramp][2], f: PALETTE[stripe][3], w: '#ffffff', g: gold[2], m: wood[1], h: gold[3], s: skin[3], y: gold[3], o: orange[3],
  };
  layer.outlined((part) => part.map(rows, colors, 1, 1), outline);
  return layer;
}
