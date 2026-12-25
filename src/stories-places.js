// Five long stories that play in the newer places. They work like those in stories-sagas.js, but each of them waits until
// its place is open. What they leave behind are the facts mole-embassy, carrot-in-hall, alley-in-hall, mayor-outside and
// day-in-hall, see keepsakes-places.js. The builders of the places (digby, theodora, egon) speak in them, too.
// ---- the people of these stories. Everything is drawn facing right and stands on y = 49.
{
  const P = PALETTE;
  const W = '#ffffff';
  const MOUTH = '#7a1f2e';
  const FLOOR = 49;
  const INK = {
    k: OUTLINE, K: P.black[1], j: P.black[2], J: P.black[3], i: P.black[4],
    W, w: P.white[2], v: P.white[1],
    r: P.red[3], R: P.red[2], q: P.red[1],
    y: P.gold[3], Y: P.gold[4], g: P.gold[2], G: P.gold[1],
    o: P.orange[3], O: P.orange[2], a: P.orange[4],
    p: P.pink[3], P: P.pink[2], I: P.pink[4],
    b: P.blue[3], B: P.blue[2], c: P.blue[4], C: P.blue[1],
    n: P.wood[4], N: P.wood[3], m: P.wood[2], M: P.wood[1],
    t: P.teal[3], T: P.teal[2], h: P.teal[1],
    l: P.leaf[3], L: P.leaf[4], z: P.leaf[2], Z: P.leaf[1],
    s: P.stone[3], S: P.stone[4], x: P.stone[2], H: P.stone[1],
    f: P.plaster[3], F: P.plaster[4], A: P.plaster[2], V: P.purple[3], U: P.purple[2], Q: P.purple[4],
  };
  const art = (layer, pose, rows, ramp, left, top, extra = {}) => {
    const own = { 0: ramp[0], 1: ramp[1], 2: ramp[2], 3: ramp[3], 4: ramp[4] };
    const face = { X: pose.eyesClosed ? extra.lid ?? ramp[3] : OUTLINE, e: OUTLINE, u: pose.mouthOpen ? MOUTH : extra.lips ?? ramp[1] };
    layer.map(rows, { ...INK, ...own, ...face, ...extra }, left, top);
  };
  const ball = (layer, centerX, centerY, radiusX, radiusY, ramp, bias = 0) => {
    for (let y = Math.floor(centerY - radiusY); y <= centerY + radiusY; y += 1) {
      for (let x = Math.floor(centerX - radiusX); x <= centerX + radiusX; x += 1) {
        const nx = (x + 0.5 - centerX) / radiusX;
        const ny = (y + 0.5 - centerY) / radiusY;
        const distance = nx * nx + ny * ny;
        if (distance > 1) continue;
        const brightness = 0.46 - nx * 0.26 - ny * 0.4 + Math.sqrt(1 - distance) * 0.26 + bias;
        layer.dot(x, y, ramp[clamp(Math.floor(brightness * ramp.length), 1, 4)]);
      }
    }
  };
  // Things in a hand, only rows of letters.
  const thing = (left, top, rows, hand) => (layer, x, y, side) => brushRows(itemBrush(layer, x, y, side, hand), rows, INK, left, top);
  const swingOf = ({ legs }) => ({ stride: 1, pass: -1 }[legs] || 0);
  const FUR = [P.black[0], P.black[1], P.black[2], P.black[3], P.black[4]];

  // ---- the moles. It is much too bright up here, so they wear dark glasses.
  const ambassador = (layer, pose) => {
    const step = swingOf(pose);
    [[18 - step, 1], [27 + step, 2]].forEach(([x, tone]) => layer.rect(x, 46, 6, 4, P.pink[tone]));
    ball(layer, 24, 37, 11, 11, FUR);
    for (let i = 0; i < 16; i += 1) layer.rect(17 + i, 30 + i, 3, 2, i % 5 === 2 ? P.gold[4] : P.red[2]); // the ribbon of his office
    layer.map(['.yyy.', 'yYYgy', 'yYrgy', 'yggGy', '.yyy.'], INK, 30, 42);
    layer.map(['.33..', '3443.', '34433', '23333', '.2.22'], P.pink, 9, 34 + step);
    layer.map(['..33.', '.3443', '33443', '33332', '22.2.'], P.pink, 34, 33 - (pose.mouthOpen ? 2 : 0));
    layer.map(['WWWW', 'WvvW', 'WWWW', 'WvvW', 'WWWr'], INK, 38, 29 - (pose.mouthOpen ? 2 : 0));
    ball(layer, 25, 23, 9.5, 8, FUR, 0.05);
    ball(layer, 33, 26, 5, 3.6, P.pink);
    layer.rect(36, 23, 3, 3, P.red[3]);
    layer.rect(36, 23, 1, 1, W);
    [[30, 29, -1], [31, 30, 0]].forEach(([x, y]) => layer.rect(x, y, 6, 1, P.white[1]));
    layer.rect(28, 29, 5, pose.mouthOpen ? 3 : 1, pose.mouthOpen ? MOUTH : FUR[0]);
    layer.map(['kkkkkkkkkkkk', '.CBkk..CBkk.', '.BCkk..BCkk.', '..kk....kk..'], INK, 20, 20);
    if (pose.smiling) layer.rect(22, 26, 2, 1, P.pink[2]);
    layer.map(['..JJjKKK..', '..JjjKKK..', '..JjKKKK..', '..JjKKKK..', '..pppIpp..', '..rrrrrr..', 'KKKKKKKKKK'], INK, 19, 9); // the ribbon of the hat is a worm
    layer.dot(27, 12, P.pink[3]);
  };
  const moleQueen = (layer, pose) => {
    const step = swingOf(pose);
    [[13, 1, step], [33, 2, -step]].forEach(([x, tone, way]) => { // those who carry her
      layer.rect(x - 2 + way, 47, 3, 3, P.pink[tone]);
      layer.rect(x + 2 - way, 47, 3, 3, P.pink[tone]);
      ball(layer, x + 1, 43, 5.5, 5, FUR);
      layer.rect(x, 41, 5, 2, OUTLINE);
      layer.rect(x + 5, 43, 2, 2, P.pink[3]);
      layer.rect(x - 3, 37, 2, 4, P.pink[2]);
      layer.rect(x + 4, 37, 2, 4, P.pink[2]);
    });
    layer.map(['.rrrrrrrrrrrrrrrrrrrrrrrrrr.', 'rrarrrrrrrrrrrrrrrrrrrrrrrrR', 'rrrrrrrrrrrrrrrrrrrrrrrrrrRR', 'yRRRRRRRRRRRRRRRRRRRRRRRRRRy', 'Y.qqqqqqqqqqqqqqqqqqqqqqqq.Y'], INK, 10, 34);
    layer.shape([[19, 26], [29, 26], [34, 35], [14, 35]], P.purple, 0.05);
    layer.map(['y..y..y..y..y', '.y..y..y..y..'], INK, 18, 32);
    layer.map(['.wWwWwWwWwW.', 'WwWwWwWwWwWw', 'wWwWwWwWwWwW', '.wWwWwWwWwW.'], INK, 18, 25); // a wide collar
    ball(layer, 24, 20, 6.5, 6, FUR, 0.05);
    ball(layer, 30, 22, 3.6, 2.6, P.pink);
    layer.rect(32, 20, 2, 2, P.red[3]);
    layer.rect(26, 24, 4, pose.mouthOpen ? 2 : 1, pose.mouthOpen ? MOUTH : FUR[0]);
    layer.map(['RRRRRRRRR', 'RkkR.RkkR', 'RkBR.RkBR', '.RR...RR.'], INK, 20, 17); // red glasses, shaped a bit like hearts
    layer.map(['s.S.y.S.s', 'sSSgyySsx', 'SyyyyyyyS', 'ggggggggg'], INK, 20, 11); // bottle caps and one spoon
    layer.rect(24, 8, 1, 4, P.stone[4]);
    layer.rect(23, 6, 3, 3, P.stone[4]);
    layer.map(['.33', '333', '22.'], P.pink, 33, 28 - (pose.mouthOpen ? 1 : 0));
  };
  LOWER_FEET.mumford = 45;
  LOWER_FEET.tunnella = 46;

  // ---- a girl from the other side of the world. Her hair still thinks that down is up.
  Object.assign(HAIR_STYLES, {
    placeUpBraids(brush, hair) {
      [[-1, -9], [10, -10]].forEach(([x, top]) => {
        brush(x, top, 3, 11, hair[3]);
        [top + 2, top + 5, top + 8].forEach((y) => brush(x, y, 3, 1, hair[1]));
        brush(x, top - 1, 3, 1, P.red[3]);
        brush(x - 1, top - 3, 5, 2, P.red[3]);
        brush(x, top - 4, 1, 1, P.red[4]);
        brush(x + 2, top - 4, 1, 1, P.red[3]);
      });
    },
  });
  Object.assign(ITEMS, {
    // A teddy that sleeps already.
    placeTeddy: thing(11, 9, ['nn..nn.', 'nNNNNn.', '.NkNkN.', '.NFkFN.', '..FFF..', 'nNNNNNn', 'n.NFN.n', '..NNN..', '.mm.mm.', '.mm.mm.'], { x: 12, y: 13 }),
    // The list is longer than the man.
    placePromises: thing(12, 7, [
      'WWWWWW.', 'WjjjjWw', 'WWWWWWw', 'WjjjWWw', 'WWWWWWw', 'WjjjjWw', 'WWWWWWw', 'WjjWWWw', 'WWWWWWw', 'WjjjjWw', 'WWWWWWw', 'WjjjWWw', 'WWWWWWw', 'WjjjjWw', '.WWWWWWwwwww', '..wwwwwwwwwWv',
    ]),
    placeScissors: thing(11, 4, ['......S.S', '.....SS.S', '.....SsSS', '....SSSs.', '....SSs..', '...sSs...', '..RRxRR..', '.R.R.R.R.', '.R.R.R.R.', '..R...R..']),
  });
  // The gardener holds it upright, a little away from her.
  ITEMS.gardenRake = (layer, x, y, side) => {
    const { wood, stone } = P;
    const tip = x + 5 * side;
    layer.line(x, y + 7, tip, y - 12, wood[4]);
    layer.rect(Math.min(tip - 2 * side, tip + 5 * side), y - 14, 8, 1, stone[3]);
    layer.rect(tip, y - 13, 1, 1, stone[2]);
    [-2, 0, 2, 4].forEach((tooth) => layer.rect(tip + (tooth + 0.5) * side - 0.5, y - 17, 1, 3, stone[4]));
  };
  Object.assign(HATS, {
    sunhat(brush) {
      const { gold, rose, leaf } = P;
      brush(-3, 2, 18, 1, gold[3]);
      brush(-2, 3, 16, 1, gold[2]);
      brush(1, -1, 10, 3, gold[3]);
      brush(2, -2, 7, 1, gold[4]);
      brush(1, 1, 10, 1, leaf[2]);
      brush(8, -1, 3, 3, rose[3]);
      brush(9, 0, 1, 1, gold[4]);
    },
    placeVoteHat(brush) {
      brushRows(brush, ['..WWWWWWWWWWW', '..WkWWWkWkkkW', '..WkkWkkWkWWW', '..WkWkWkWkkWW', '..WkWWWkWkWWW', '..WkWWWkWkkkW', '..WWWWWWWWWWW', '......N......', '..FFFFFFFF...', '..rrrWWrrr...', 'AFFFFFFFFFFA.'], INK, 0, -10);
    },
    // Everything he has torn off this year, with a string around it.
    placePaperStack(brush) {
      brushRows(brush, ['..WWWWWWWww.', '..RRRWWRRRR.', '.WWWWWWWWww.', '.vWWWWWWWWw.', '..WRWWWWWww.', '.WWWWWWWWWWw', '.vvvvvvvvvv.'], INK, 0, -5);
      brush(-1, 4, 3, 1, P.gold[4]);
      brush(-2, 5, 1, 1, P.wood[4]);
    },
  });
  const rosettes = (brush) => {
    [[2, 11, 'red'], [6, 12, 'blue'], [4, 15, 'gold']].forEach(([x, y, color]) => {
      const ramp = P[color];
      brush(x, y, 3, 3, ramp[3]);
      brush(x + 1, y + 1, 1, 1, W);
      brush(x, y + 3, 1, 2, ramp[2]);
      brush(x + 2, y + 3, 1, 2, ramp[2]);
    });
  };
  const squareGlasses = (brush) => {
    [3, 7].forEach((x) => {
      brush(x, 4, 5, 5, P.red[2]);
      brush(x + 1, 5, 3, 3, P.white[4]);
      brush(x + 2, 5, 1, 2, OUTLINE);
    });
  };
  const sheets = (brush) => { // a coat of old days
    [[2, 10], [6, 10], [2, 15], [6, 15]].forEach(([x, y], i) => {
      brush(x, y, 4, 5, i % 2 ? P.white[3] : W);
      brush(x, y, 4, 1, P.red[2 + (i % 2)]);
      brush(x + 1, y + 2, 2, 1, P.black[3]);
      brush(x + (i % 3 ? 1 : 2), y + 3, 1, 1, P.black[3]);
    });
  };

  // ---- a street with three houses. It is not good at standing straight. The door is the mouth.
  const slab = (layer, [x0, y0], [x1, y1], thick) => {
    const { stone } = P;
    const long = Math.abs(x1 - x0);
    for (let i = 0; i <= long; i += 1) {
      const x = x0 + Math.sign(x1 - x0) * i;
      const y = Math.round(y0 + ((y1 - y0) * i) / long);
      layer.rect(x, y, 1, thick, stone[2]);
      layer.rect(x, y, 1, 1, stone[4]);
      layer.rect(x, y + thick - 1, 1, 1, stone[1]);
      for (let row = 1; row < thick - 1; row += 1) {
        const isGap = (x + row * 2) % 4 === 0;
        layer.dot(x, y + row, isGap ? stone[1] : (x + row * 2) % 4 === 1 ? stone[3] : stone[2]);
      }
    }
  };
  const smallHouse = (layer, x, bottom, width, height, wall, roof, pose) => {
    layer.rect(x, bottom - height, width, height, wall[3]);
    layer.rect(x, bottom - height, 1, height, wall[4]);
    layer.rect(x + width - 2, bottom - height, 2, height, wall[2]);
    const peak = Math.ceil(width / 2);
    for (let row = 0; row <= peak; row += 1) layer.rect(x - 1 + row, bottom - height - row, width + 2 - row * 2, 1, row === 0 ? roof[1] : row % 2 ? roof[3] : roof[2]);
    layer.rect(x + width - 3, bottom - height - peak, 2, 4, P.brown[2]);
    if (!pose) {
      layer.rect(x + 1, bottom - height + 2, 2, 2, P.gold[4]);
      if (width > 6) layer.rect(x + width - 4, bottom - height + 2, 2, 2, P.gold[4]);
      layer.rect(x + Math.floor(width / 2) - 1, bottom - 3, 2, 3, P.wood[1]);
      return;
    }
    [x + 2, x + width - 5].forEach((left) => { // two windows look at the king
      layer.rect(left, bottom - height + 2, 4, 4, pose.eyesClosed ? P.wood[2] : W);
      if (!pose.eyesClosed) layer.rect(left + 2, bottom - height + 3, 2, 2, OUTLINE);
      layer.rect(left - 1, bottom - height + 6, 6, 1, wall[1]);
    });
    const open = pose.mouthOpen ? 5 : 3;
    layer.rect(x + Math.floor(width / 2) - 1, bottom - open, 4, open, pose.mouthOpen ? P.gold[3] : P.wood[1]);
    if (pose.mouthOpen) layer.rect(x + Math.floor(width / 2) + 2, bottom - open, 3, open, P.wood[2]);
    if (!pose.mouthOpen) layer.dot(x + Math.floor(width / 2) + 1, bottom - 2, P.gold[4]);
  };
  const crookedLane = ({ isOnHoliday, castle }) => (layer, pose) => {
    const step = swingOf(pose);
    [[12, 0], [20, 1], [30, 0], [37, 1]].forEach(([x, far]) => { layer.rect(x + (far ? step : -step), 46, 2, 3, P.black[far ? 3 : 2]); layer.rect(x - 1 + (far ? step : -step), 48, 5, 2, P.black[1]); }); // lamp posts are good legs
    slab(layer, [6, 40], [41, 42], 6);
    slab(layer, [41, 41], [8, 29], 6);
    slab(layer, [8, 29], [36, 24], 6);
    layer.rect(39, 40, 3, 5, P.stone[1]);
    layer.rect(6, 31, 3, 4, P.stone[1]);
    smallHouse(layer, 8, 40, 7, 6, P.plaster, P.blue);
    smallHouse(layer, 30, 36, 7, 6, P.leaf, P.purple);
    if (castle) {
      layer.map(['x.x.x.x.x', 'xsssssssx', '.xssSssx.', '.xsKKssx.', 'xxsssssxx', 'xssKsKssx', 'xssssssss'], INK, 9, 24);
      layer.map(['..rrr', '..rr.', '..N..', '..N..'], INK, 11, 20);
    } else smallHouse(layer, 10, 29, 6, 5, P.orange, P.green);
    smallHouse(layer, 18, 26, 16, 10, P.plaster, P.roof, pose);
    if (isOnHoliday) {
      layer.map(['.yyyyyyyy.', 'yYYYyyyyyg', '.rrrrrrrr.', 'gyyyyyyyyyyg'], INK, 20, 4); // a straw hat
      layer.map(['.rWr.', 'rWrWr', '..N..', '..N..', '..N..'], INK, 35, 32);
    }
  };
  // Straight from one end to the other, with six trees that are cut twice a day.
  const avenue = ({ hasAlley }) => (layer, pose) => {
    const { stone, leaf, white } = P;
    const step = swingOf(pose);
    const shift = hasAlley ? -6 : 0;
    [[20 - step, 1], [26 + step, 2]].forEach(([x, tone]) => { layer.rect(x + shift, 46, 2, 3, P.black[tone + 1]); layer.rect(x + shift - 1, 48, 5, 2, P.red[tone]); });
    [[13, 22], [13, 31], [13, 40], [35, 22], [35, 31], [35, 40]].forEach(([x, y]) => {
      layer.rect(x < 24 ? x + shift : 31 + shift, y + 2, 4, 1, P.wood[2]);
      ball(layer, x + shift, y, 4, 4, leaf, 0.05);
    });
    layer.rect(17 + shift, 11, 14, 36, stone[3]);
    layer.rect(17 + shift, 11, 2, 36, stone[4]);
    layer.rect(29 + shift, 11, 2, 36, stone[2]);
    for (let y = 33; y < 46; y += 5) layer.rect(23 + shift, y, 2, 3, W); // the line in the middle
    layer.map(['.ggg.', 'gYYYg', 'gYWYg', '.ggg.', '..k..'], INK, 21 + shift, 6); // a lamp as a hat
    [[17, 15], [31, 15]].forEach(([x, y]) => layer.rect(x + shift - 1, y, 1, 5, P.gold[4]));
    art(layer, pose, ['k..k...k..k', '.WWWW.WWWW.', '.WWXX.WWXX.', '.WWee.WWee.', '..WW...WW..', '...........', '....RRR....', '...RuuuR...', pose.mouthOpen ? '...RuuuR...' : '....RRR....', pose.mouthOpen ? '....RRR....' : '...........'], stone, 19 + shift, 16, { lid: P.purple[3], lips: P.red[1] });
    layer.rect(18 + shift, 27, 12, 2, white[3]); // a crossing as a necklace
    for (let x = 19; x < 30; x += 4) layer.rect(x + shift, 27, 2, 2, P.black[1]);
    if (!hasAlley) return;
    slab(layer, [34, 45], [44, 46], 4);
    slab(layer, [44, 45], [36, 40], 4);
    layer.rect(35, 40, 1, 1, stone[4]);
    smallHouse(layer, 36, 41, 6, 6, P.pink, P.blue);
    layer.rect(37, 37, 1, 1, OUTLINE);
    layer.rect(40, 37, 1, 1, OUTLINE);
    layer.map(['.y.', 'yYy', '.y.'], INK, 41, 36 + (step > 0 ? 1 : 0)); // something to suck on
  };
  LOWER_FEET['crooked-lane'] = 46;
  LOWER_FEET['crooked-holiday'] = 46;
  LOWER_FEET['crooked-castle'] = 46;
  LOWER_FEET['straight-avenue'] = 47;
  LOWER_FEET['avenue-and-alley'] = 47;

  // ---- she has promised nothing, and that is more than the others
  const mayorGoose = ({ hasCouncil }) => (layer, pose) => {
    const { white, orange, gold } = P;
    const step = swingOf(pose);
    const plume = [white[0], white[1], white[2], white[3], white[4]];
    const x0 = hasCouncil ? 3 : 0;
    if (hasCouncil) [[1, 0], [6, 1], [11, 0]].forEach(([x, up]) => layer.map(['.yy.', 'ykyo', 'yyy.', 'yyyy', '.O.O'], INK, x, 45 - (step > 0 ? up : 0)));
    [[19 - step, 2], [26 + step, 3]].forEach(([x, tone]) => { layer.rect(x + x0, 44, 2, 5, orange[tone]); layer.rect(x + x0 - 1, 48, 6, 2, orange[tone]); });
    ball(layer, 21 + x0, 37, 11.5, 8.5, plume);
    layer.map(['33....', '.333..', '233333', '.22333'], plume, 6 + x0, 30);
    layer.map(['..33333..', '.3444333.', '344433322', '.33333222', '...22222.'], { ...plume, 4: white[3], 3: white[2], 2: white[1] }, 13 + x0, 34 + (pose.mouthOpen ? -1 : 0));
    layer.shape([[26 + x0, 16], [32 + x0, 16], [33 + x0, 36], [23 + x0, 36]], plume, 0.12);
    ball(layer, 30 + x0, 15, 5.5, 5, plume, 0.1);
    layer.map(pose.mouthOpen ? ['ooooo.', 'oaooooo', '.uu....', 'OOOOO..'] : ['oooo..', 'oaooooo', 'OOOOOO.'], { ...INK, u: MOUTH }, 34 + x0, 14);
    art(layer, pose, ['kkk', 'WXX', 'Wee'], plume, 30 + x0, 11, { lid: white[2] });
    layer.map(['yyyy', 'y..y', 'y..y', 'yyyy'], INK, 29 + x0, 11); // half a pair of glasses
    layer.map(['KKKKK...', 'KJjKKKKK', 'KjKKyKKK', '.KKKKKKKK'], INK, 25 + x0, 6); // a hat for two corners
    [[22, 29], [24, 32], [27, 33], [30, 33], [33, 31], [34, 28]].forEach(([x, y]) => { layer.rect(x + x0, y, 3, 3, gold[2]); layer.rect(x + x0, y, 2, 2, gold[4]); });
    layer.map(['.ggggg.', 'gyYYYyg', 'gyYrYyg', 'gyyYyyg', '.ggggg.'], INK, 26 + x0, 35);
    if (hasCouncil) [[14, 25], [19, 26]].forEach(([x, y]) => layer.map(['.yy.', 'ykyo', 'yyy.', 'yyyy'], INK, x + x0, y)); // two of them ride
  };
  LOWER_FEET['madam-honkington'] = 45;
  LOWER_FEET['honkington-council'] = 45;

  // ---- the day that is left over: a small sheet of paper, a small sun and cold feet
  const smallDay = ({ isFeast, isWet }) => (layer, pose) => {
    const { white, red, gold } = P;
    const step = swingOf(pose);
    const top = 21 + (pose.legs === 'pass' ? -1 : 0);
    [[20 - step, 2], [27 + step, 3]].forEach(([x, tone]) => { layer.rect(x, 44, 2, 4, P.skin[tone]); layer.rect(x - 1, 46, 3, 2, P.blue[tone]); layer.rect(x - 1, 48, 5, 2, P.blue[tone]); });
    [[24, -11, 2, 4], [15, -8, 2, 3], [33, -8, 2, 3], [10, -3, 3, 2], [37, -3, 3, 2]].forEach(([x, y, w, h]) => layer.rect(x, top + y + 1, w, h, gold[3])); // the sun comes up behind it
    ball(layer, 25, top, 9, 7, gold, 0.12);
    layer.rect(15, top, 20, 24, white[3]);
    layer.rect(15, top, 1, 24, W);
    layer.rect(33, top, 2, 24, white[2]);
    layer.rect(15, top + 23, 20, 1, white[1]);
    layer.rect(15, top, 20, 5, red[2]);
    layer.rect(15, top, 20, 1, red[3]);
    [18, 30].forEach((x) => { layer.rect(x, top - 2, 2, 4, P.stone[4]); layer.rect(x + 1, top - 2, 1, 4, P.stone[2]); });
    layer.map(['wwwv', 'wwv.', 'wv..', 'v...'], INK, 31, top + 20); // one corner is bent
    layer.rect(33, top + 22, 2, 2, white[0]);
    art(layer, pose, ['WWWW.WWWW', 'WXXW.WXXW', 'WXXW.WXXW', 'WeeW.WeeW', '.........', 'pp.uuu.pp'], white, 21, top + 7, { lid: white[1], W: white[2], X: pose.eyesClosed ? white[1] : OUTLINE, lips: white[0] });
    layer.dot(23, top + 8, W);
    layer.dot(28, top + 8, W);
    [18, 22, 26, 30].forEach((x) => layer.rect(x, top + 16, 2, 2, white[2])); // nothing is written on it yet
    layer.rect(13, top + 13, 2, 5, white[2]);
    layer.rect(35, top + 13, 2, 5, white[1]);
    if (isWet) {
      layer.map(['.bbbbbbb.', 'bBbBbBbBb', 'bbbbbbbbb', 'bBbBbBbBb', 'b.b.b.b.b'], INK, 12, top + 17);
      [[13, 8], [37, 14], [34, 3]].forEach(([x, y]) => layer.rect(x, top + y - 8, 1, 2, P.blue[4]));
    }
    if (isFeast) {
      layer.map(['...Y...', '..yYy..', '...r...', '..rWr..', '..rrr..', '.WrrrW.', '.rrWrr.', 'rrrrrrr'], INK, 22, top - 13);
      ['r', 'y', 'b', 'l', 'p'].forEach((letter, i) => layer.map([`${letter}${letter}${letter}`, `.${letter}.`], INK, 15 + i * 4, top + 19 + (i % 2)));
      layer.map(['YWY', 'WYW', '.n.', '.n.', '.n.', '.n.'], INK, 36, top + 7 - (pose.mouthOpen ? 1 : 0));
    }
  };
  LOWER_FEET['little-someday'] = 45;
  LOWER_FEET['someday-wet'] = 45;
  LOWER_FEET['someday-feast'] = 45;

  Object.assign(NEW_PEOPLE, {
    sorrel: { name: 'Sorrel Moss', voice: 'mira', tone: 0.3, look: { hair: 'orange', top: 'green', skirt: true, apron: true, hat: 'sunhat', item: 'gardenRake' } },
    mumford: { name: 'Mumford of Downbelow', voice: 'snuffle', tone: -4.8, look: { id: 'mumford', animal: ambassador } },
    tunnella: { name: 'Queen Tunnella', rank: 'royal', voice: 'mouse', tone: 8.5, look: { id: 'tunnella', animal: moleQueen } },
    sunniva: { name: 'Sunniva Otherside', voice: 'chatter', tone: 8.5, look: { id: 'place-sunniva', build: 'child', hair: 'orange', style: 'placeUpBraids', skin: 'tan', top: 'blue', legs: 'blue', item: 'placeTeddy', front: (brush) => { [[4, 10], [4, 13], [4, 16]].forEach(([x, y]) => brush(x, y, 5, 1, P.blue[4])); } } },
    crooked: { name: 'Crooked Lane', voice: 'bear', tone: -6, look: { id: 'crooked-lane', animal: crookedLane({}) } },
    philomena: { name: 'Philomena Avenue', voice: 'peacock', tone: 3, look: { id: 'straight-avenue', animal: avenue({}) } },
    baldwin: { name: 'Baldwin Everything', voice: 'basil', tone: 6.1, look: { id: 'place-baldwin', hair: 'brown', top: 'gold', legs: 'blue', front: rosettes, hat: 'placeVoteHat', item: 'placePromises' } },
    honkington: { name: 'Madam Honkington', voice: 'goose', tone: 6.7, look: { id: 'madam-honkington', animal: mayorGoose({}) } },
    someday: { name: 'Little Someday', voice: 'spirit', tone: 8.2, look: { id: 'little-someday', animal: smallDay({}) } },
    almanac: { name: 'Alfons Almanac', voice: 'quill', tone: 8.2, look: { id: 'place-almanac', hair: 'grey', top: 'teal', legs: 'black', front: sheets, hat: 'placePaperStack', face: squareGlasses, item: 'placeScissors' } },
  });
  const holidayLane = { id: 'crooked-holiday', animal: crookedLane({ isOnHoliday: true }) };

  Object.assign(CHAPTERS, {
    // ================================================================ the moles have a kingdom of their own
    'place-moles': {
      who: 'mumford', mark: 'card', once: true, needs: 'cellar-open',
      words: 'We live under your hall. Our sky is your floor, and you STAMP! Will you all wear slippers?',
      thanks: 'Soft as moss! My people can hear themselves chew.', sorry: 'Then we shall answer you. With a broom. From below!',
      change: { people: 5, wood: -1 }, changeIfRefused: { wood: 4 }, then: { yes: 'place-moles-rug', no: 'place-moles-broom' },
      news: { yes: 'The whole court wears slippers. The guard has ducks on his.', no: 'Somebody knocks on the floor of the hall. From below!' },
    },
    'place-moles-broom': {
      who: 'mumford', mark: 'log1', after: 4,
      words: 'THUMP! That was our broom. We have nine more! Shall we make peace at the edge of the rug?',
      thanks: 'Good. We bring the worms. You bring the cake.', sorry: 'Then THUMP it is! In three-four time.',
      change: { bread: -2, people: 5 }, changeIfRefused: { gold: 30 }, then: { yes: 'place-moles-rug', no: 'place-moles-dance' },
      news: { yes: 'There will be peace at the edge of the rug. With cake.', no: 'Ten brooms knock on the floor all night. It has a rhythm.' },
    },
    'place-moles-rug': {
      who: 'mumford', mark: 'scroll', after: 5,
      words: 'A treaty! What is over the rug is yours, and what is under the rug is ours. Will you sign?',
      thanks: 'Signed! Please knock before you sweep.', sorry: 'And who owns the RUG? This will take years!',
      change: { gold: 30, people: 3 }, changeIfRefused: { bread: 5 }, then: { yes: 'place-moles-queen', no: 'place-moles-dance' },
      news: { yes: 'King and moles signed a treaty. It is about a rug.', no: 'Nobody knows who owns the rug. The cat sits on it.' },
    },
    'place-moles-dance': {
      who: 'digby', mark: 'hammer', after: 4,
      words: 'The moles knock from below, and my miners dance to it all night! Shall I knock back, nicely?',
      thanks: 'Knock knock! They ask who is there. I said: you.', sorry: 'Then we go on dancing. My left foot begs for mercy.',
      change: { gold: 30, bread: -1 }, changeIfRefused: { people: 4 }, then: { yes: 'place-moles-queen', no: 'place-moles-queen' },
      news: { yes: 'Two kingdoms knock at each other. It is almost a talk.', no: 'The miners and the moles danced until the rug fell off.' },
    },
    'place-moles-queen': {
      who: 'tunnella', mark: 'fanfare', after: 5,
      words: 'I am the queen of down, and you are the king of up. May I see this "sun" of yours?',
      thanks: 'It is very loud, your sun. Is there a smaller one?', sorry: 'Wise. One must not see it all on the first day.',
      change: { gold: 30, bread: -2 }, changeIfRefused: { people: 4 }, then: { yes: 'place-moles-embassy', no: 'place-moles-sunday' },
      news: { yes: 'The mole queen saw the sun. She asked who pays for it.', no: 'The queen of the moles went home. She waved at a lamp.' },
    },
    'place-moles-embassy': {
      who: 'mumford', mark: 'stamp', after: 5,
      words: 'My queen would like a door into your hall, with a flag and a bell. May I live in your floor?',
      comesBack: 'I have packed my hat and nine worms. It is only one small hole! May I live in your floor?',
      thanks: 'I am in from nine to five. Please ring softly!', sorry: 'Then I stand here with my suitcase. In the sun.',
      change: { people: 10, gold: 30 }, isLast: true, fact: { yes: 'mole-embassy' },
      news: { yes: 'The moles have an embassy in the hall. Mind the hole!' },
    },
    'place-moles-sunday': {
      who: 'tunnella', mark: 'heart', after: 5,
      words: 'You are a good king! Nobody rules down here on Sundays, and we get lazy. Will you do it?',
      thanks: 'Mind your head! The throne is a turnip.', sorry: 'Then we take the turnip itself. It is fair, but slow.',
      change: { bread: 8, people: 8 }, changeIfRefused: { bread: 14 }, isLast: true, fact: { yes: 'mole-embassy' },
      news: { yes: 'On Sundays the king is also king of down. He crawls there.', no: 'The moles have made a turnip their king. It does its best.' },
    },

    // ================================================================ a carrot that does not stop
    'place-carrot': {
      who: 'sorrel', mark: 'chop', once: true,
      words: 'I pulled at a carrot all day long, Your Majesty, and it has no END! Shall I dig after it?',
      thanks: 'Down I go! If I reach the sea, I ring a bell.', sorry: 'Then I pull on. My arms are longer already!',
      change: { bread: 5, wood: -1 }, changeIfRefused: { bread: 4 }, then: { yes: 'place-carrot-cellar', no: 'place-carrot-pull' },
      news: { yes: 'The gardener digs after a carrot. Only her hat is left.', no: 'The gardener pulls at a carrot. The carrot pulls back.' },
    },
    'place-carrot-cellar': {
      who: 'digby', mark: 'hammer', after: 4,
      words: 'A carrot came through my ceiling and went out through my floor! May I dig around the thing?',
      thanks: 'Down and down it goes. It smells of soup there!', sorry: 'Then I hang my hat on it. It is a good carrot.',
      change: { gold: 30 }, changeIfRefused: { wood: 4 }, then: { yes: 'place-carrot-letter', no: 'place-carrot-pull' },
      news: { yes: 'The miners follow a carrot into the deep. They took salt.', no: 'There is a carrot in the mine. Forty hats hang on it.' },
    },
    'place-carrot-pull': {
      who: 'bruno', mark: 'boot', after: 4,
      words: 'I pulled the carrot up two steps. Then it pulled ME down three! May forty men help me?',
      thanks: 'Hup! Hup! Somebody down there says hup, too!', sorry: 'Then I let go. Ow! It went down all by itself.',
      change: { people: -2, bread: 9 }, changeIfRefused: { people: 4 }, then: { yes: 'place-carrot-letter', no: 'place-carrot-letter' },
      news: { yes: 'Forty men pull at one carrot. Somebody pulls against them.', no: 'The strongest man lost against a carrot. They shook hands.' },
    },
    'place-carrot-letter': {
      who: 'calla', mark: 'scroll', after: 5,
      words: 'Somebody has cut words into the carrot! "This is OURS. Who is pulling?" Do we write back?',
      thanks: 'I cut in: "Sorry! Shall we share?" It took a spoon.', sorry: 'Then they will pull harder. I would.',
      change: { people: 5, gold: -5 }, changeIfRefused: { bread: 5 }, then: { yes: 'place-carrot-girl', no: 'place-carrot-snap' },
      news: { yes: 'The post now goes by carrot. It takes one night.', no: 'The carrot shakes at night. Somebody is really cross.' },
    },
    'place-carrot-girl': {
      who: 'sunniva', mark: 'hop', after: 5,
      words: 'Good night! I climbed up along the carrot. At home it is night now! May I stay for lunch?',
      thanks: 'Good night! Who hung that yellow lamp up there?', sorry: 'Then I climb home. I will be there for breakfast.',
      change: { bread: -2, people: 6 }, changeIfRefused: { gold: 30 }, then: { yes: 'place-carrot-tube', no: 'place-carrot-tube' },
      news: { yes: 'A girl from the other side of the world had lunch at night.', no: 'A girl climbed down a carrot. She said good morning at noon.' },
    },
    'place-carrot-tube': {
      who: 'sunniva', mark: 'win', after: 5,
      words: 'We made a hole through the whole carrot! Now we can talk. May this end stay in your hall?',
      comesBack: 'My granny says hello into it all night, and nobody answers! May it stay in your hall?',
      thanks: 'Hello down there! Listen: "Hello up there!"', sorry: 'Then I hold it up myself. It is quite long.',
      change: { people: 9, bread: 7 }, isLast: true, fact: { yes: 'carrot-in-hall' },
      news: { yes: 'A carrot in the hall speaks. It says it is late over there.' },
    },
    'place-carrot-snap': {
      who: 'basil', mark: 'treefall', after: 5,
      words: 'SNAP! They have one half of the carrot, and we have nine carts full! Shall I cook it?',
      thanks: 'Soup for us, for the neighbours and for the sea!', sorry: 'Then it is a bridge. It gets soft when it rains.',
      change: { bread: 16, people: 4 }, changeIfRefused: { wood: 9, people: 8 }, isLast: true,
      news: { yes: 'Everybody eats carrot soup. Everybody can see in the dark.', no: 'There is an orange bridge over the river. Rabbits love it.' },
    },

    // ================================================================ a street on holiday
    'place-street': {
      who: 'crooked', mark: 'log2', once: true, needs: 'built-houses',
      words: 'I am Crooked Lane. I have lain here for ninety years! May I go to the sea for one week?',
      thanks: 'My houses have packed already. Hold on, number nine!', sorry: 'Then I only turn over. Hold on to your cups!',
      change: { gold: 30, people: -1 }, changeIfRefused: { wood: 4 }, then: { yes: 'place-street-beach', no: 'place-street-turn' },
      news: { yes: 'A whole street left the town this morning. It waved.', no: 'Crooked Lane turned over in its sleep. All cups fell down.' },
    },
    'place-street-turn': {
      who: 'theodora', mark: 'build', after: 4,
      words: 'Crooked Lane lies on its other side, and all doors face the wall! Shall I tickle it back?',
      thanks: 'It laughed! Every window laughed. Then it ran away.', sorry: 'Then people use the windows. It keeps them young.',
      change: { people: 4 }, changeIfRefused: { gold: 30 }, then: { yes: 'place-street-castle', no: 'place-street-beach' },
      news: { yes: 'A street was tickled and ran up into the hills.', no: 'The people of Crooked Lane jump out of the window to work.' },
    },
    'place-street-beach': {
      who: 'nemo', mark: 'gull', after: 5,
      words: 'A whole street lies on my beach with its feet in the water! May it stay until Sunday?',
      thanks: 'I caught a fish in number nine. It was cooking!', sorry: 'Then I blow my horn. Streets hate that.',
      change: { gold: 30, bread: -1 }, changeIfRefused: { bread: 6 }, then: { yes: 'place-street-love', no: 'place-street-castle' },
      news: { yes: 'Crooked Lane lies by the sea. Its lamps are getting brown.', no: 'A street ran away from a horn. It ran up into the hills.' },
    },
    'place-street-castle': {
      who: 'crooked', mark: 'armour', after: 5, look: { id: 'crooked-castle', animal: crookedLane({ castle: true }) },
      words: 'Help! King Duncan has parked his castle on me, and he will not move! Do we blow him off?',
      thanks: 'Pfff! It rolled a bit. He called it a nice trip.', sorry: 'Then I carry him. He waves from the window a lot.',
      change: { wood: 6 }, changeIfRefused: { gold: 30 }, then: { yes: 'place-street-love', no: 'place-street-tour' },
      news: { yes: 'A castle was blown off a street. Everybody clapped.', no: 'Crooked Lane has a castle on top now. The rent went up.' },
    },
    'place-street-love': {
      who: 'crooked', mark: 'heart', after: 5, look: holidayLane,
      words: 'I met a street by the sea. She is so STRAIGHT! May she come home and be my corner?',
      thanks: 'A corner of our own! With a lamp and a bench!', sorry: 'Then I lie between here and her. I am long enough.',
      change: { people: 6, wood: -2 }, changeIfRefused: { gold: 30 }, then: { yes: 'place-street-alley', no: 'place-street-tour' },
      news: { yes: 'Two streets are in love. The town calls it a crossroads.', no: 'Crooked Lane is stretched. It is very thin in the middle.' },
    },
    'place-street-alley': {
      who: 'philomena', mark: 'shimmer', after: 6, look: { id: 'avenue-and-alley', animal: avenue({ hasAlley: true }) },
      words: 'We have a small alley now! It is afraid of the dark. May it sleep in your hall at night?',
      comesBack: 'The little alley ran after your guard and fell asleep around him. May it stay in your hall?',
      thanks: 'Say thank you, little one! It said "squeak".', sorry: 'Then it sleeps in a drawer. It is still so short.',
      change: { people: 10, wood: 5 }, isLast: true, fact: { yes: 'alley-in-hall' },
      news: { yes: 'A small alley sleeps in the hall. It snores like a cart.' },
    },
    'place-street-tour': {
      who: 'crooked', mark: 'whistle', after: 5, look: holidayLane,
      words: 'I like it out there! May I see the world? You get a postcard from each of my houses.',
      thanks: '"Dear King, the sea is wet. Kisses, number nine."', sorry: 'Then I lie down and tell the gutters about the sea.',
      change: { gold: 80, people: -2 }, changeIfRefused: { people: 15 }, isLast: true,
      news: { yes: 'A street travels around the world. The post cannot keep up.', no: 'Crooked Lane is home again. It smells of salt and sun.' },
    },

    // ================================================================ a goose in the town hall
    'place-mayor': {
      who: 'baldwin', mark: 'fanfare', once: true, needs: 'built-market',
      words: 'The town needs a mayor! I promise free cake, two summers and no Mondays. May people vote?',
      thanks: 'I promise to win! And I promise a promise!', sorry: 'Then I promise it all to the wall. It listens well.',
      change: { people: 4 }, changeIfRefused: { wood: 4 }, then: { yes: 'place-mayor-goose', no: 'place-mayor-goose' },
      news: { yes: 'There will be a vote! One man has promised everything.', no: 'A man talks to the town wall. The wall leans away from him.' },
    },
    'place-mayor-goose': {
      who: 'egon', mark: 'goose-ask', after: 5,
      words: 'A guest of my hotel wants to be mayor, too! She is a goose and promises nothing. May she?',
      thanks: 'She stands on one leg. It looks very honest.', sorry: 'I told her "no". She understood "now".',
      change: { gold: 30, bread: -1 }, changeIfRefused: { gold: 20 }, then: { yes: 'place-mayor-vote', no: 'place-mayor-march' },
      news: { yes: 'A goose wants to be mayor. She has promised nothing yet.', no: 'Eighty geese are painting signs. They need more white.' },
    },
    'place-mayor-march': {
      who: 'honkington', mark: 'goose-ask', after: 4,
      words: 'HONK! (Eighty geese stand at your gate with signs. The signs say HONK. May she stand now?)',
      thanks: 'Honk! (She bows. Eighty necks bow, too.)', sorry: 'Honk. (They turn around. It takes them a while.)',
      change: { people: 5, bread: -2 }, changeIfRefused: { wood: 5 }, then: { yes: 'place-mayor-vote', no: 'place-mayor-south' },
      news: { yes: 'Eighty geese have won an argument. They only said one word.', no: 'The geese are packing. Half of the town is packing, too.' },
    },
    'place-mayor-vote': {
      who: 'baldwin', mark: 'card', after: 5,
      words: 'I got one vote, Your Majesty. MINE! The goose got all the others. Shall we count again?',
      thanks: 'Now I have none! I must have changed my mind.', sorry: 'Then she has won! I promise to cry only a little.',
      change: { gold: 30 }, changeIfRefused: { people: 4 }, then: { yes: 'place-mayor-desk', no: 'place-mayor-desk' },
      news: { yes: 'They counted again. Now the goose has one vote more.', no: 'The town has a mayor. She has a long neck and no plans.' },
    },
    'place-mayor-desk': {
      who: 'honkington', mark: 'stamp', after: 5,
      words: 'Honk! (Her first law: free bread for everybody who has a beak. Will you sign it?)',
      thanks: 'Honk! (The whole town wears paper beaks today.)', sorry: 'Honk. (She sits down on the law until it hatches.)',
      change: { bread: -5, people: 9 }, changeIfRefused: { bread: 5 }, then: { yes: 'place-mayor-chain', no: 'place-mayor-eggs' },
      news: { yes: 'Everybody with a beak gets bread. Paper is sold out.', no: 'The mayor sits on her first law. It is getting warm.' },
    },
    'place-mayor-chain': {
      who: 'honkington', mark: 'shipbell', after: 5,
      words: 'Honk! (A good job, but from the chair she cannot see the pond. May she have a balcony?)',
      comesBack: 'Honk! (She governs from a barrel now. It rolls. May she please have a proper balcony?)',
      thanks: 'HONK! (It is her longest speech so far. People cry.)', sorry: 'Honk... (She takes a barrel and a careful look.)',
      change: { gold: 40, people: 8 }, isLast: true, fact: { yes: 'mayor-outside' },
      news: { yes: 'The mayor speaks from her balcony every day. Honk!' },
    },
    'place-mayor-eggs': {
      who: 'honkington', mark: 'egg', after: 5, look: { id: 'honkington-council', animal: mayorGoose({ hasCouncil: true }) },
      words: 'Honk! (The law has hatched! It is five goslings. Shall they be the council of the town?)',
      thanks: 'Peep! Peep! HONK! Peep! (A very good meeting.)', sorry: 'Honk. (Then they are only the police. Peep!)',
      change: { people: 10, bread: 5 }, changeIfRefused: { gold: 70 }, isLast: true, fact: { yes: 'mayor-outside' },
      news: { yes: 'Five goslings govern the town. They follow their mother.', no: 'The new police is yellow and very soft. Nobody runs away.' },
    },
    'place-mayor-south': {
      who: 'egon', mark: 'whoosh', after: 5,
      words: 'My geese left for the south. On FOOT! And half the town walks with them! Do I call them?',
      thanks: 'They come back! They got as far as the bakery.', sorry: 'They wrote a card! "It is warm. HONK."',
      change: { bread: 14, people: 3 }, changeIfRefused: { gold: 80, people: -2 }, isLast: true,
      news: { yes: 'The geese are back from the south. It was the bakery.', no: 'Half a street lives in the south now. They say honk there.' },
    },

    // ================================================================ a day is left over
    'place-day': {
      who: 'almanac', mark: 'chop', once: true, needs: 'season-autumn',
      words: 'I made the new calendar, and one small day is left over! No week wants it. May it sit here?',
      thanks: 'It is very quiet. It is mostly afternoon.', sorry: 'Then I put it by the gate. With a small blanket.',
      change: { people: 4 }, changeIfRefused: { gold: 20 }, then: { yes: 'place-day-name', no: 'place-day-door' },
      news: { yes: 'A small day sits in the hall. Nobody knows what date it is.', no: 'A small day sits at the gate. It is Tuesday all around it.' },
    },
    'place-day-door': {
      who: 'someday', mark: 'hush', after: 4, look: { id: 'someday-wet', animal: smallDay({ isWet: true }) },
      words: 'Excuse me. I am a day that nobody has used yet. It rains on me out there. May I come in?',
      thanks: 'Thank you! I will only take one hour. Or two.', sorry: 'All right. I will wait until I am yesterday.',
      change: { bread: -1, people: 5 }, changeIfRefused: { wood: 4 }, then: { yes: 'place-day-name', no: 'place-day-lost' },
      news: { yes: 'The small day has dry feet now. Its sun came up a bit.', no: 'The small day has walked into the town. It looked back once.' },
    },
    'place-day-lost': {
      who: 'edith', mark: 'bell', after: 4,
      words: 'A small day ran through the town! It was Sunday for ten minutes! Do we catch it?',
      thanks: 'I have it! It was hiding behind the evening.', sorry: 'Then look twice in the morning, please.',
      change: { bread: 6 }, changeIfRefused: { people: 4 }, then: { yes: 'place-day-name', no: 'place-day-week' },
      news: { yes: 'The small day was caught with a bun and a bell.', no: 'It is Sunday now and then. Nobody can say when.' },
    },
    'place-day-name': {
      who: 'someday', mark: 'shimmer', after: 5,
      words: 'I have no name. People only call me "not today". May I be your birthday, Your Majesty?',
      thanks: 'A birthday! Is there a hat? There is always a hat!', sorry: 'Then I am "the day after that". It is a start.',
      change: { gold: -10, people: 6 }, changeIfRefused: { bread: 6 }, then: { yes: 'place-day-feast', no: 'place-day-gift' },
      news: { yes: 'The king has a second birthday. Nobody asks how old he is.', no: 'There is a day called "the day after that". It is shy.' },
    },
    'place-day-week': {
      who: 'almanac', mark: 'stamp', after: 5,
      words: 'The small day got into every week! Eight days, and no weekend! May I cut it out again?',
      thanks: 'Snip! It is out. It says that it only wanted to help.', sorry: 'Eight days! Then I need a wider wall.',
      change: { gold: 30 }, changeIfRefused: { wood: 6 }, then: { yes: 'place-day-gift', no: 'place-day-feast' },
      news: { yes: 'The week has seven days again. People miss the eighth.', no: 'A week has eight days now. Everybody is a bit younger.' },
    },
    'place-day-feast': {
      who: 'someday', mark: 'cheer', after: 5, look: { id: 'someday-feast', animal: smallDay({ isFeast: true }) },
      words: 'I practised! I can do morning, noon and a very long evening. May I come every year?',
      comesBack: 'I also do snow now, but only a little, and only on cake. May I please come every year?',
      thanks: 'I am in the calendar! Between cake and Thursday!', sorry: 'Then I practise noon again. It is the hardest part.',
      change: { people: 10, gold: 30 }, isLast: true, fact: { yes: 'day-in-hall' },
      news: { yes: 'There is an extra day now. It begins when somebody laughs.' },
    },
    'place-day-gift': {
      who: 'someday', mark: 'heart', after: 5,
      words: 'King Hugo is six and needs more Saturdays. Shall I go to him, or do I stay with you?',
      answers: { yes: 'Go to Hugo', no: 'Stay here!' },
      thanks: 'I will be the best Saturday he ever had!', sorry: 'You want ME? Then I am your day off! Lie down!',
      change: { gold: 70, wood: 4 }, changeIfRefused: { people: 9, bread: 6 }, isLast: true, fact: { no: 'day-in-hall' },
      news: { yes: 'King Hugo has two Saturdays a week. He sent a snowball.', no: 'The king has a day off that nobody else can see.' },
    },
  });
  SAGA_OPENERS.push('place-moles', 'place-carrot', 'place-street', 'place-mayor', 'place-day');
}
