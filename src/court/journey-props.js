// Small drawings that stand in the land beside the road, see journey-land.js. Each one stands with its lower edge on the ground.
// They are drawn once, in the season of the journey, and get the soft light of everything that is outside.
const LAND_OUTLINE = mixColors(OUTLINE, '#624c7c', 0.45); // softer than the outline of the people, so the people stand out

function landProp(width, height, draw, { isOutlined = true, tint = 0.3 } = {}) {
  const layer = new PixelLayer(width, height);
  if (isOutlined) layer.outlined(draw, LAND_OUTLINE);
  else draw(layer);
  if (tint > 0) tintLayer(layer, tint);
  return layer;
}

const LEAVES = {
  spring: [PALETTE.leaf, mixRamp(PALETTE.pink, '#ffffff', 0.15)],
  summer: [PALETTE.leaf, PALETTE.green],
  autumn: [PALETTE.orange, [PALETTE.gold[0], PALETTE.gold[1], PALETTE.orange[3], PALETTE.gold[3], PALETTE.gold[4]]],
};
const SNOWY_FIR = [PALETTE.green[0], PALETTE.green[1], SNOW[1], SNOW[3], SNOW[4]];

function drawBareBranches(part, x, base, height) {
  const { brown } = PALETTE;
  part.rect(x - 1, base - height, 3, height, brown[2]);
  part.rect(x - 1, base - height, 1, height, brown[3]);
  [[-1, 0.52, 7, 8], [1, 0.62, 8, 9], [-1, 0.78, 5, 8], [1, 0.9, 4, 7], [0, 1, 1, 7]].forEach(([side, at, wide, high]) => {
    const y = Math.round(base - height * at);
    part.line(x, y, x + side * wide, y - high, brown[2]);
    if (side) part.line(x + side * Math.round(wide / 2), y - Math.round(high / 2), x + side * Math.round(wide / 2), y - high - 2, brown[2]);
  });
}

// A round tree, high enough to pass right behind the carriage.
function roundTree(season, variant = 0) {
  return landProp(36, 48, (part) => {
    const { wood } = PALETTE;
    if (season === 'winter') {
      drawBareBranches(part, 18, 47, 26);
      [[11, 11, 5], [22, 8, 6], [15, 3, 5]].forEach(([x, y, wide]) => part.rect(x, y, wide, 1, SNOW[4]));
      return;
    }
    part.shape([[15, 28], [20, 28], [22, 47], [13, 47]], wood, -0.08);
    const ramp = LEAVES[season][variant % 2];
    part.blob(10, 21, 9, 8, ramp, -0.14);
    part.blob(26, 20, 9, 8, ramp, -0.12);
    part.blob(18, 13, 12, 12, ramp, 0.02);
    part.blob(13, 11, 6, 6, ramp, 0.12);
  });
}

function firTree(season, height = 44) {
  const half = Math.round(height * 0.3);
  return landProp(half * 2 + 3, height + 2, (part) => {
    const middle = half + 1;
    const ramp = season === 'winter' ? SNOWY_FIR : [PALETTE.green[0], PALETTE.green[1], PALETTE.green[2], PALETTE.leaf[3], PALETTE.grass[3]];
    part.rect(middle - 1, height - 5, 3, 6, PALETTE.wood[1]);
    const tiers = 4;
    for (let tier = tiers - 1; tier >= 0; tier -= 1) {
      const top = Math.round(1 + tier * height * 0.19);
      const deep = Math.round(height * 0.34);
      for (let row = 0; row < deep; row += 1) {
        const wide = Math.max(0.5, ((row + 1) / deep) * half * (0.46 + tier * 0.18));
        const snowy = season === 'winter' && row < deep * 0.62;
        for (let x = Math.round(-wide); x <= wide; x += 1) {
          const brightness = 0.6 - (x / wide) * 0.26 - (row / deep) * 0.34 + (snowy ? 0.3 : 0);
          part.dot(middle + x, top + row, toneAt(ramp, brightness, x + 40, row + tier, 0.6));
        }
      }
    }
  });
}

function poplar(season) {
  return landProp(17, 60, (part) => {
    part.rect(7, 50, 3, 9, PALETTE.wood[2]);
    if (season === 'winter') {
      for (let i = 0; i < 9; i += 1) part.line(8, 50 - i * 4, 8 + (i % 2 ? 4 : -4), 42 - i * 4, PALETTE.brown[2]);
      part.rect(8, 6, 1, 46, PALETTE.brown[2]);
      return;
    }
    part.blob(8, 29, 7, 26, LEAVES[season][0], -0.04);
    part.blob(7, 18, 5, 15, LEAVES[season][0], 0.08);
  });
}

function bush(season, variant = 0) {
  return landProp(26, 14, (part) => {
    const ramp = season === 'winter' ? SNOW : LEAVES[season][variant % 2];
    part.blob(7, 9, 6, 5, ramp, -0.12);
    part.blob(18, 9, 7, 5, ramp, -0.08);
    part.blob(12, 7, 7, 6, ramp, 0.06);
  });
}

// A pine of the coast: a leaning trunk and a flat dark crown.
const seaPine = () => landProp(50, 46, (part) => {
  part.line(20, 45, 27, 16, PALETTE.wood[2]);
  part.line(21, 45, 28, 16, PALETTE.wood[3]);
  part.line(22, 45, 28, 18, PALETTE.wood[1]);
  part.line(25, 26, 16, 17, PALETTE.wood[2]);
  part.blob(16, 14, 13, 5, PALETTE.green, -0.06);
  part.blob(34, 13, 14, 6, PALETTE.green, -0.04);
  part.blob(26, 9, 14, 6, PALETTE.green, 0.08);
});

const reeds = (ramp, height = 16) => landProp(18, height + 2, (part) => {
  for (let i = 0; i < 9; i += 1) {
    const x = 2 + i * 1.7;
    const high = height * (0.55 + noiseAt(i, height, 3) * 0.45);
    part.line(x, height + 1, x + (noiseAt(i, 4) - 0.35) * 5, height + 1 - high, ramp[1 + (i % 3)]);
  }
}, { isOutlined: false });

// Tufts, flowers and stones at the edge of the road.
const flowerTuft = (season, color) => landProp(12, 8, (part) => {
  const green = season === 'winter' ? SNOW : season === 'autumn' ? PALETTE.wood : PALETTE.leaf;
  [[2, 3], [4, 5], [6, 4], [8, 6], [10, 3]].forEach(([x, high], i) => part.rect(x, 8 - high, 1, high, green[2 + (i % 2)]));
  if (season === 'winter') return;
  [[2, 3], [9, 1]].forEach(([x, y]) => { part.rect(x - 1, y, 3, 1, color); part.rect(x, y - 1, 1, 3, color); part.dot(x, y, PALETTE.gold[3]); });
}, { isOutlined: false });

const fieldStone = (isSnowy) => landProp(14, 9, (part) => {
  part.blob(7, 5, 5.5, 3.5, PALETTE.stone, 0.05);
  if (isSnowy) part.rect(4, 1, 6, 1, SNOW[4]);
});

function fence(isSnowy) { // two posts wide, it goes on at both ends
  return landProp(26, 14, (part) => {
    const { wood } = PALETTE;
    [4, 8].forEach((y) => { part.rect(0, y, 26, 2, wood[3]); part.rect(0, y + 1, 26, 1, wood[2]); });
    [5, 18].forEach((x) => {
      part.rect(x, 1, 3, 13, wood[3]);
      part.rect(x, 1, 1, 13, wood[4]);
      if (isSnowy) part.rect(x, 0, 3, 1, SNOW[4]);
    });
    if (isSnowy) part.rect(0, 3, 26, 1, SNOW[4]);
  });
}

const milestone = () => landProp(12, 16, (part) => {
  part.shape([[2, 4], [4, 1], [8, 1], [10, 4], [10, 15], [2, 15]], PALETTE.stone, 0.12);
  part.rect(4, 6, 4, 1, PALETTE.stone[1]);
  part.rect(5, 8, 2, 4, PALETTE.stone[1]);
});

// A sign with two arms, left and right.
const forkSign = () => landProp(34, 34, (part) => {
  const { wood } = PALETTE;
  part.rect(16, 2, 3, 32, wood[2]);
  part.rect(16, 2, 1, 32, wood[3]);
  part.shape([[1, 9], [5, 5], [18, 5], [18, 13], [5, 13]], wood, 0.12);
  part.shape([[15, 16], [29, 16], [33, 20], [29, 24], [15, 24]], wood, 0.12);
  part.rect(6, 9, 9, 1, wood[1]);
  part.rect(19, 20, 9, 1, wood[1]);
});

const cottage = (roof, { isSnowy = false, isLit = false } = {}) => landProp(44, 38, (part) => {
  const { plaster, wood, gold, stone } = PALETTE;
  part.rect(31, 2, 5, 12, stone[2]);
  part.rect(31, 2, 2, 12, stone[3]);
  part.shape([[6, 19], [38, 19], [38, 37], [6, 37]], plaster, 0.02);
  [[6, 19], [20, 19], [36, 19]].forEach(([x, y]) => part.rect(x, y, 2, 18, wood[2]));
  for (let row = 0; row < 14; row += 1) {
    const half = 10 + row * 0.75;
    for (let x = Math.round(22 - half); x <= 22 + half; x += 1) part.dot(x, 6 + row, isSnowy && row < 11 ? SNOW[row % 4 === 3 ? 3 : 4] : toneAt(roof, 0.66 - row * 0.02 - (row % 4 === 3 ? 0.2 : 0), x, row, 0.4));
  }
  part.rect(25, 26, 7, 11, wood[2]);
  part.rect(26, 27, 5, 10, wood[3]);
  part.rect(10, 24, 8, 7, wood[1]);
  part.rect(11, 25, 6, 5, isLit ? gold[4] : PALETTE.blue[3]);
  part.rect(13, 25, 1, 5, wood[1]);
});

const windmill = () => landProp(30, 40, (part) => {
  const { plaster, wood, white } = PALETTE;
  part.shape([[11, 16], [20, 16], [23, 39], [8, 39]], plaster, 0.04);
  part.shape([[9, 16], [15, 8], [16, 8], [22, 16]], PALETTE.roof, 0.05);
  part.rect(14, 31, 4, 8, wood[1]);
  [[1, 4, 14, 15], [28, 3, 16, 15], [2, 28, 14, 17], [28, 27, 17, 17]].forEach(([x0, y0, x1, y1]) => {
    part.line(x0, y0, x1, y1, white[3]);
    part.line(x0 + 1, y0, x1 + 1, y1, white[2]);
    part.line(x0, y0 + 1, x1, y1 + 1, wood[3]);
  });
});

const haystack = () => landProp(28, 22, (part) => {
  part.blob(14, 15, 12, 13, PALETTE.gold, -0.12);
  part.rect(1, 21, 26, 2, PALETTE.gold[1]);
  for (let i = 0; i < 9; i += 1) part.line(5 + i * 2.2, 8 + (i % 3) * 3, 3 + i * 2.5, 13 + (i % 3) * 3, PALETTE.gold[1]);
});

const flagPole = (ramp) => landProp(18, 44, (part) => {
  part.rect(3, 2, 2, 42, PALETTE.wood[3]);
  part.dot(3, 1, PALETTE.gold[3]);
  part.shape([[5, 4], [17, 6], [14, 9], [17, 13], [5, 14]], ramp, 0.05);
});

// The neighbour likes to see himself, so he stands at every road.
const kingStatue = () => landProp(20, 38, (part) => {
  const { stone, gold } = PALETTE;
  part.rect(3, 30, 14, 8, stone[2]);
  part.rect(3, 30, 14, 2, stone[4]);
  part.shape([[5, 16], [15, 16], [17, 30], [3, 30]], stone, 0.14);
  part.blob(10, 11, 4, 5, stone, 0.16);
  part.map(['g..g..g', 'ggggggg', 'gGGGGGg'], { g: gold[3], G: gold[2] }, 7, 4);
  part.line(15, 18, 18, 11, stone[3]);
});

const clippedHedge = (season) => landProp(26, 18, (part) => {
  const ramp = season === 'winter' ? SNOW : PALETTE.green;
  part.shape([[0, 6], [26, 6], [26, 18], [0, 18]], ramp, -0.12);
  part.rect(0, 6, 26, 2, ramp[3]);
  part.blob(13, 5, 5, 5, ramp, 0.1);
});

// ---- those who look up when a king drives by: [resting, looking]
const SHEEP_INK = { w: PALETTE.white[4], v: PALETTE.white[2], u: PALETTE.white[1], k: PALETTE.brown[1], f: PALETTE.brown[2], e: '#ffffff' };
const HARE_INK = { w: PALETTE.white[4], v: PALETTE.white[2], p: PALETTE.pink[3], k: OUTLINE };
const GULL_INK = { w: '#ffffff', v: PALETTE.white[2], g: PALETTE.stone[2], o: PALETTE.orange[3], k: OUTLINE };
const PEACOCK_INK = { b: PALETTE.blue[2], c: PALETTE.blue[3], g: PALETTE.green[2], n: PALETTE.green[3], y: PALETTE.gold[3], k: OUTLINE };
const OWL_INK = { b: PALETTE.brown[2], c: PALETTE.brown[3], w: PALETTE.gold[4], k: OUTLINE, t: PALETTE.wood[1] };
const WATCHERS = {
  sheep: { ink: SHEEP_INK, rest: ['....wwwwwww....', '...wwwwwwwwww..', '..wwvwwwwwwww..', '..wwwwwwwvwwwff', '..vwwwvwwwwwfff', '..vvwwwwwwvvfkf', '...vvvvvvvv.ff.', '...k.k..k.k....', '...k.k..k.k....'], look: ['...........fff.', '....wwwwww.fkff', '...wwwwwwwwffff', '..wwvwwwwwwwff.', '..wwwwwwvwwww..', '..vwwwvwwwwww..', '..vvwwwwwwvvv..', '...vvvvvvvvv...', '...k.k..k.k....', '...k.k..k.k....'] },
  hare: { ink: HARE_INK, rest: ['.........', '.........', '...www...', '..wwwwww.', '.wwwwwwkw', 'vwwwwwwwp', '.vvvvvvv.'], look: ['.....w.w.', '.....w.w.', '.....wpwp', '.....wwww', '..wwwwwkw', '.wwwwwwwp', 'vwwwwwww.', '.vvvvvvv.'] },
  gull: { ink: GULL_INK, rest: ['...........', '....ww.....', '...wkw.....', '.oowwwwgg..', '...wwwggggg', '....vvvv...', '.....o.o...'], look: ['....ww.....', '...wkw.....', '.oowww.....', '...wwwgg...', '...wwwggggg', '....vvvv...', '.....o.o...'] },
  peacock: { ink: PEACOCK_INK, rest: ['.y.y.........', '..bb.........', '.kbb.........', 'y.bb.........', '..bbb........', '..cbbbgnn....', '..cbbbbggnyn.', '...cbbb.gnnyn', '....k.k....n.'], look: ['...y.nyn.y...', '..nynngnnyn..', '.ynng.b.gnny.', '.nngyybygynn.', '.ynnkbbkgnny.', '..ngybbygn...', '....bbbb.....', '....cbbb.....', '.....k.k.....'] },
  owl: { ink: OWL_INK, rest: ['.b...b.', '.bbbbb.', '.bkbkb.', '.bbybb.', '.bcbcb.', '.bbcbb.', '..bbb..', 'ttttttt'], look: ['.b...b.', '.bbbbb.', '.wkbwk.', '.bbbbb.', '.bcbcb.', '.bbcbb.', '..bbb..', 'ttttttt'] },
};

const watcherDrawings = (kind) => {
  const { ink, rest, look } = WATCHERS[kind];
  const height = Math.max(rest.length, look.length) + 2;
  const width = Math.max(...[...rest, ...look].map((row) => row.length)) + 2;
  const drawn = (rows) => landProp(width, height, (part) => part.map(rows, ink, 1, height - 1 - rows.length), { tint: 0.15 });
  return { rest: drawn(rest), look: drawn(look) };
};
