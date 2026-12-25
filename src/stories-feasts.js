// Three long stories about a machine that loves an oven, a goose at the opera and two chairs. They work like those in
// stories-places.js. What they leave behind are the facts love-pipe, goose-star and stool-in-hall, see keepsakes-feasts.js.
// ---- the people of these stories. Everything is drawn facing right and stands on y = 49.
{
  const P = PALETTE;
  const W = '#ffffff';
  const MOUTH = '#7a1f2e';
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
  const EYES = ['WWWW.WWWW', 'WWXX.WWXX', 'WWee.WWee', '.WW...WW.'];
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
  const swingOf = ({ legs }) => ({ stride: 1, pass: -1 }[legs] || 0);
  const TIN_ROSE = ['.sSs.', 'sSxSs', 'SxSxs', '.sxs.', '..z..', '.lz..', '..zl.', '..z..', '..z..'];

  // ---- the machine. He left the cellar through the garden, for love.
  const machine = ({ isDressed }) => (layer, pose) => {
    const { stone, wood, gold, brown, black } = P;
    const step = swingOf(pose);
    [[14 - step, 1], [28 + step, 2]].forEach(([x, tone]) => { layer.rect(x, 44, 7, 6, gold[tone]); layer.rect(x, 44, 7, 1, gold[tone + 2]); layer.rect(x + 5, 48, 3, 2, gold[tone]); });
    layer.rect(31, 10, 4, 10, stone[2]); // his pipe
    layer.rect(31, 10, 1, 10, stone[4]);
    layer.rect(30, 9, 6, 2, stone[3]);
    layer.map(['SSSSSSSSSSSSSSSSxx', '.sSSsssssssssxxH..', '..sSSsssssssxxH...', '...sSSssssxxxH....'], INK, 13, 13);
    for (let y = 17; y < 46; y += 1) {
      const cut = y === 17 || y === 45 ? 2 : y === 18 || y === 44 ? 1 : 0;
      for (let x = 11 + cut; x < 38 - cut; x += 1) layer.dot(x, y, x < 14 ? wood[4] : x < 25 ? wood[3] : x < 33 ? wood[2] : brown[2]);
    }
    layer.rect(11, 28, 27, 2, gold[2]);
    layer.rect(11, 28, 12, 1, gold[4]);
    layer.rect(12, 43, 25, 1, gold[2]);
    [17, 31].forEach((x) => {
      ball(layer, x, 22.5, 5.6, 5.6, gold);
      ball(layer, x, 22.5, 3.8, 3.8, [W, W, W, W, W]);
      if (pose.eyesClosed) layer.rect(x - 4, 19, 8, 3, gold[2]);
      layer.rect(x, 22, 3, 3, OUTLINE);
      if (!pose.eyesClosed) layer.rect(x, 22, 1, 1, W);
    });
    ball(layer, 24, 35.5, 9, 7.6, gold);
    ball(layer, 24, 35.5, 7, 5.7, [black[0], black[0], black[0], black[0], black[1]]);
    if (pose.mouthOpen) layer.map(['.rrrrrr.', 'rrpprrrr', '.RRRRRR.'], INK, 20, 37);
    else layer.map(pose.smiling ? ['Y......Y', 'yy....yy', '.yyyyyy.'] : ['Y......Y', '.yyyyyy.'], INK, 20, 35);
    layer.map(['WWW', 'WRW', 'WWW'], INK, 23, 19);
    const wave = pose.mouthOpen ? -2 : 0;
    layer.rect(8, 31, 3, 3, stone[2]);
    layer.rect(6, 26, 3, 7, stone[3]);
    layer.map(['s..x', 'S..x', 'sSsx', '.sx.'], INK, 5, 21);
    layer.rect(38, 31, 3, 3, stone[1]);
    layer.rect(40, 26 + wave, 3, 7 - wave, stone[2]);
    if (isDressed) {
      layer.map(TIN_ROSE, INK, 39, 17 + wave);
      layer.map(TIN_ROSE.slice(0, 6), INK, 36, 20 + wave);
      layer.map(['RR...RR', 'RrRqRrR', 'RrRqRrR', 'RR...RR'], INK, 21, 27); // a bow tie
      layer.map(['..KKKK..', '..KjKK..', '..rrrr..', 'KKKKKKKK'], INK, 15, 9);
    } else layer.map(['s..x', 'S..x', 'sSsx', '.sx.'], INK, 39, 21 + wave);
  };
  // ---- the oven: bricks, a warm heart and very little patience
  const breadOven = ({ isCold }) => (layer, pose) => {
    const { black, orange, gold } = P;
    const bricks = isCold ? [P.black[1], P.stone[0], P.stone[1], P.stone[2], P.stone[3]] : [P.roof[0], P.roof[1], P.roof[2], P.roof[3], P.roof[4]];
    const step = swingOf(pose);
    [[13 - step, 1], [30 + step, 2]].forEach(([x, tone]) => { layer.rect(x, 44, 5, 6, black[tone]); layer.rect(x - 1, 48, 8, 2, black[tone + 1]); });
    layer.rect(28, 9, 6, 12, P.stone[2]);
    layer.rect(28, 9, 2, 12, P.stone[3]);
    layer.rect(27, 9, 8, 2, P.stone[4]);
    for (let y = 15; y < 46; y += 1) {
      const half = y < 31 ? Math.round(16 * Math.sqrt(1 - ((31 - y) / 16.5) ** 2)) : 16;
      for (let x = 24 - half; x < 24 + half; x += 1) {
        const isGap = y % 4 === 2 || (x + (Math.floor((y + 1) / 4) % 2) * 3) % 7 === 0;
        const light = (24 - x) / 16 + (30 - y) / 20;
        const tone = light > 0.9 ? 4 : light > 0.05 ? 3 : 2;
        layer.dot(x, y, bricks[isGap ? tone - 1 : tone]);
      }
    }
    layer.rect(7, 43, 34, 3, P.stone[2]);
    layer.rect(7, 43, 34, 1, P.stone[4]);
    const open = pose.mouthOpen ? 1 : 0; // the door is her mouth
    layer.map(['..xSSSSSSSSSx..', '.xSkkkkkkkkkSx.', 'xSkkkkkkkkkkkSx', 'xSkkkkkkkkkkkSx', 'xSkkkkkkkkkkkSx', 'xSkkkkkkkkkkkSx', 'xSkkkkkkkkkkkSx', 'xSkkkkkkkkkkkSx'], INK, 17, 34 - open);
    if (isCold) {
      layer.map(['v.v..v', '.vwv..', 'v.v...', '.v....'], INK, 27, 35); // a spider has moved in
      layer.map(['.xxx.', 'xsxxx'], INK, 21, 40);
    } else {
      const flame = step > 0 || pose.mouthOpen ? ['...o..o....', '..oao.ao.o.', '.oaYaoaYoao', 'oaYYYaYYYao'] : ['....o..o...', '.o.oao.oo..', 'oaooYaoaao.', 'aYYaYYYaYYa'];
      layer.map(flame, INK, 19, 38 - open);
      layer.map(['.aooo.', 'aooooO', 'OOOOOO'], INK, 21, 40);
    }
    art(layer, pose, ['.UUU....UUU.', 'WWWWW..WWWWW', 'WWXXW..WWXXW', 'WWeeW..WWeeW', '.WWW....WWW.'], bricks, 18, 23, { lid: isCold ? P.blue[3] : P.purple[3], U: isCold ? P.blue[1] : P.purple[2] });
    if (!isCold) [[14, 29], [32, 29]].forEach(([x, y]) => layer.rect(x, y, 3, 2, orange[3]));
    layer.map(isCold ? ['.cc.', 'cccc'] : ['.WWWWWW..', 'WWWWWWWw.', 'WWWWWWWww', '.WWWWWww.', '.vwwwwwv.'], INK, isCold ? 29 : 13, isCold ? 8 : 11); // a cook's hat, a bit to one side
    layer.rect(37, 34, 4, 2, bricks[2]);
    layer.map(['NNNm', 'NmmM', 'NNNm', '.nm.', '.nm.', '.nm.', '.nm.', '.nm.'], INK, 39, 26 - open * 2);
    if (!isCold) layer.rect(40, 25 - open * 2, 1, 1, gold[4]);
  };
  LOWER_FEET['feast-gulp'] = 46;
  LOWER_FEET['feast-gulp-dressed'] = 46;
  LOWER_FEET['feast-oven'] = 46;
  LOWER_FEET['feast-oven-cold'] = 46;

  // ---- the goose who loves to dance. She does not take off her glasses for anybody.
  const operaGoose = ({ isStar }) => (layer, pose) => {
    const { white, orange } = P;
    const step = swingOf(pose);
    const up = pose.mouthOpen ? 1 : 0;
    if (isStar) layer.map(['....rr.........rr..', '.rr.rR.yy..pp..rR.p', 'rRr.l..yg.pPp...l.P'], INK, 6, 47);
    [[18 - step, 2], [25 + step, 3]].forEach(([x, tone]) => { layer.rect(x, 43, 2, 6, orange[tone]); layer.rect(x - 1, 48, 6, 2, orange[tone]); });
    ball(layer, 21, 37, 12, 8.5, white, 0.04);
    layer.map(['44....', '444...', '34444.', '.34444', '..3333'], white, 5, 29 - up);
    layer.map(up ? ['......44', '....4444', '..444443', '.4444433', '.3444332', '..333322', '...2222.'] : ['..444444..', '.44333334.', '4433333333', '.223333222', '...22222..'], white, 13, up ? 29 : 34);
    layer.shape([[26, 17], [32, 17], [33, 36], [23, 36]], white, 0.12);
    ball(layer, 30, 15 - up, 6, 5.4, white, 0.1);
    layer.map(pose.mouthOpen ? ['.oooo..', 'oaooooo', '.uuu...', '.uuu...', 'OOOOOO.'] : ['oooo..', 'oaooooo', 'OOOOOO.'], { ...INK, u: MOUTH }, 35, 14 - up * 2);
    layer.map(['kkkkkkkk', '.kWkkWkk', '.kkkkkkk', '..kk..k.'], { k: P.black[0], W: P.blue[4] }, 29, 12 - up); // she never takes them off
    [[22, 31], [25, 33], [29, 34], [32, 32], [34, 29]].forEach(([x, y], i) => ball(layer, x + 0.5, y, 3.1, 2.9, i % 2 ? P.purple : P.red, 0.05));
    layer.rect(21, 33, 3, 9, P.red[2]);
    layer.rect(21, 33, 1, 9, P.red[3]);
    layer.map(['Y..Y..Y', 'yY.Y.Yy', 'yyyyyyy', 'grgbgrg'], INK, 26, 7 - up);
    if (isStar) layer.map(['...Y...', '..YYy..', 'YYYyyyy', '.Yyyyg.', '.yygyg.', 'yg...gg'], INK, 25, 37);
    if (pose.mouthOpen) layer.map(['.JJJ', '.J.J', 'JJJJ', 'JJJ.'], { J: P.purple[1] }, 41, 7);
  };
  LOWER_FEET['feast-goose'] = 46;
  LOWER_FEET['feast-goose-star'] = 46;

  Object.assign(HATS, {
    // Three ostrich feathers. She has to bend for every door.
    feastPlumes(brush) {
      brushRows(brush, ['...QQQ.....III..', '..QVVVQ..IIpppI.', '..QVUVVQIpppPpp.', '...VUUVVppPPppP.', '....VUUVpPPpp...', 'WWW..VUUpPp.....', 'WwwWW.VUpP......', '.vwwWWyyyy......', '.UUUUUYYyUUUUU..', 'VVVVVVVVVVVVVVVV', '.UUUUUUUUUUUUUU.'], INK, -3, -9);
    },
    feastTallHat(brush) {
      brushRows(brush, ['..KKKKKKKK..', '..KjjKKKKK..', '..KjKKKKKK..', '..KjKKKKKK..', '..KjKKKKKK..', '..KjKKKKKK..', '..KjKKKKKK..', '..rrrrrrRR..', '..RRRYRRRR..', 'KKKKKKKKKKKK', '.jjjjjjjjjj.'], INK, 0, -9);
    },
    // Whoever planes all day has curls of wood.
    feastShavings(brush) {
      brushRows(brush, ['....nn...nn....', '..nnFFn.nFFn...', '.nFn.nFnFn.nn..', '.nn.nnFFFn.nFn.', 'nFFnFFnnFFnFFn.', 'nFnnFn..nFn.nn.', '.rrrrrrrrrrrR..', '.RRRRRRRRRRRR..'], INK, -1, -5);
      brush(9, 3, 5, 1, P.gold[3]); // a pencil behind the ear
      brush(13, 3, 1, 1, OUTLINE);
    },
    kaboom(brush) { // hair that has seen a lot of explosions, burnt at the tips
      const { rose, black, gold } = P;
      brush(0, -1, 12, 4, rose[2]);
      [[0, -3, 2], [2, -4, 3], [5, -3, 2], [7, -4, 2], [9, -3, 3]].forEach(([x, y, wide], i) => { brush(x, y, wide, 3, rose[i % 2 ? 2 : 3]); brush(x + (i % 2), y, 1, 1, i % 2 ? black[1] : rose[4]); });
      [[-2, -2], [-1, 0], [-2, 2], [12, -2], [13, 0], [12, 2]].forEach(([x, y], i) => { brush(x, y, 2, 2, rose[i < 3 ? 3 : 1]); });
      brush(-3, -3, 1, 1, black[1]);
      brush(14, -3, 1, 1, black[1]);
      brush(2, -1, 4, 1, rose[4]);
      brush(4, 2, 7, 1, gold[1]);
    },
  });
  // The brushes of the guests are loaded after this file, so they are asked for only when the thing is drawn.
  const thing = (left, top, rows, hand) => (layer, x, y, side) => brushRows(itemBrush(layer, x, y, side, hand), rows, INK, left, top);
  Object.assign(ITEMS, {
    feastFan: thing(11, 3, ['....I.I.I...', '..I.pIpIp.I.', '.pIpPpPpPpIp', 'IPpPpPpPpPpI', '.pPpPpPpPpP.', '..PpPpPpPp..', '...PnPnPn...', '....PnPn....', '.....nn.....', '.....yy.....', '.....yy.....']),
    // The goose is on it already.
    feastPoster: thing(11, -3, ['MMMMMMMMMMMMM', '.rrrrrrrrrrR.', '.rYYYYYYYYyR.', '.rYYYYWWYYyR.', '.rYYYWkkoYyR.', '.rYYYWWWYYyR.', '.rYYYYWWYYyR.', '.rWYYYWWYYyR.', '.rWWWWWWWYyR.', '.rYWWWWWYYyR.', '.rYYYoYoYYyR.', '.rRRRRRRRRRR.', '.rWkWkkWkkWR.', '.rkkWkWkWkkR.', '.rRRRRRRRRRR.', 'MMMMMMMMMMMMM']),
    feastSaw: thing(11, -2, ['nNm..', 'n.m..', 'nNm..', 'SSs..', 'SSsx.', 'SSs..', 'SSsx.', 'SSs..', 'SSsx.', 'SSs..', 'SSsx.', 'SSs..', 'SSsx.', 'SSs..', 'SSsx.', 'nNm..', 'n.m..', 'nNm..']),
  });
  ITEMS.bigSpanner = (layer, x, y, side) => layer.map(['.SS.sS.', '.Ss..ss', '.Sss.ss', '..Sssss', '..Ssss.', '..Ss...', '..Ss...', '..Ss...', '..Ss...', '..Ss...', '..Rr...', '..Rr...', '..Rr...'], INK, side > 0 ? x : x - 6, y - 10, side < 0);
  const redTrain = (brush) => { // it arrives a moment after her
    brushRows(brush, ['......VV', '.....VUU', '....VUUU', '....VUUU', '...VUUUU', '...VUUUU', '..VUUYUU', '..VUUUUU', '.VUUUUUU', '.VUYUUUU', 'VUUUUUYU', 'VUUUUUUU', 'IWIWIWIW'], INK, -7, 11);
  };
  const manyMedals = (brush) => {
    brush(4, 11, 5, 7, W);
    [12, 14, 16].forEach((y) => brush(6, y, 1, 1, P.black[2]));
    brushRows(brush, ['RRR.RRR', 'RqRRRqR', 'RRR.RRR'], INK, 3, 9);
    brushRows(brush, ['yy...', '..yy.', '....y'], INK, 7, 14);
  };
  const greatMoustache = (brush, pose) => {
    brushRows(brush, ['K.........K', 'KK.KKKKK.KK', '.KKKKKKKKK.'], INK, 2, 6);
    if (!pose.eyesClosed) brushRows(brush, ['YYYY', 'Y..Y', 'Y..Y', 'YYYY'], INK, 8, 3);
  };
  FACES.bigLens = (brush) => { // one eye is much larger than the other one
    const { gold, blue, brown } = P;
    brush(1, 5, 2, 1, brown[0]);
    brush(3, 4, 4, 4, gold[1]);
    brush(4, 5, 2, 2, W);
    brush(5, 5, 1, 1, OUTLINE);
    brush(7, 3, 5, 5, gold[3]);
    brush(8, 4, 3, 3, W);
    brush(9, 5, 2, 2, OUTLINE);
    brush(9, 5, 1, 1, blue[4]);
  };
  const stoolOnBack = (brush) => brushRows(brush, ['.nm...nm', '.nm...nm', '.nm..nm.', '..nmnnm.', 'NNNNNNNN', 'nnnnnnnn', 'mmmmmmmm'], INK, -8, 5);
  const toolBelt = (brush) => {
    brush(2, 17, 9, 2, P.wood[1]);
    brush(6, 17, 2, 2, P.gold[3]);
    brushRows(brush, ['ss', 'ss', 'n.', 'n.'], INK, 9, 16);
    brush(3, 10, 2, 7, P.wood[3]);
    brush(8, 10, 2, 7, P.wood[3]);
  };

  // ---- two chairs. When they stand side by side, somebody small stands between them in the morning.
  const highChair = (layer, pose) => {
    const { blue, wood, gold } = P;
    const dark = [wood[0], wood[1], P.brown[2], wood[2], wood[3]];
    const step = swingOf(pose);
    [[20 + step, 1], [28 - step, 1]].forEach(([x, tone]) => layer.rect(x, 38, 2, 10, dark[tone]));
    layer.map(['....4.....4....', '...343...343...', '..44343.43433..', '.433333333332..', '43322222222222.'], dark, 17, 8);
    layer.rect(16, 13, 17, 22, dark[2]);
    layer.rect(16, 13, 2, 22, dark[4]);
    layer.rect(31, 13, 2, 22, dark[1]);
    layer.rect(18, 15, 13, 13, blue[2]);
    layer.rect(18, 15, 2, 13, blue[3]);
    layer.rect(29, 15, 2, 13, blue[1]);
    [19, 23, 27].forEach((x) => { layer.rect(x, 29, 2, 5, dark[4]); layer.rect(x + 2, 29, 2, 5, OUTLINE); });
    art(layer, pose, ['.k.....k.', ...EYES, '.........', '..uuuu...'], blue, 20, 17, { lid: blue[3], lips: blue[0] });
    layer.map(['WW.WW', '.WWW.', '..W..', '..w..'], INK, 22, 27); // a neat white tie
    layer.map(['.bbbbbbbbbbbbbbbbbb.', 'bccbbbbbbbbbbbbbbbBB', 'BBBBBBBBBBBBBBBBBBBC'], INK, 14, 34);
    layer.rect(14, 37, 20, 2, dark[3]);
    [[15 - step, 3], [31 + step, 2]].forEach(([x, tone]) => { layer.rect(x, 38, 3, 10, dark[tone]); layer.rect(x - 1, 48, 5, 2, gold[tone]); layer.rect(x - 1, 42, 5, 1, dark[4]); });
  };
  const stoolRows = ['.rrrrrrr.', 'raarrrrrR', 'RWkRRWkRR', 'RkkRRkkRR', '.RRRRRRR.', '.nm.n.nm.', '.nm.n.nm.', 'nm..n..nm', 'nm..n..nm'];
  const armchair = ({ hasStool }) => (layer, pose) => {
    const { pink, wood } = P;
    const step = swingOf(pose);
    const shift = hasStool ? -4 : 0;
    [[11 - step, 2], [33 + step, 1]].forEach(([x, tone]) => { layer.rect(x + shift, 43, 4, 6, wood[tone]); layer.rect(x + shift, 48, 5, 2, wood[tone + 1]); });
    ball(layer, 24 + shift, 25, 14, 13, pink, 0.02);
    layer.rect(11 + shift, 26, 27, 14, pink[2]);
    layer.rect(13 + shift, 26, 22, 9, pink[3]);
    [[15, 15], [31, 17], [14, 27], [33, 28], [23, 13]].forEach(([x, y]) => layer.map(['.W.', 'WYW', '.W.'], INK, x + shift, y));
    art(layer, pose, ['k.......k', ...EYES, 'r.......r', '..uuuu...'], pink, 20 + shift, 19, { lid: pink[2], lips: P.red[1] });
    layer.map(['.IIIIIIIIIIIIIIIIIII.', 'IIIIppppppppppppppppp', 'pppppppppppppppppppPP', '.PPPPPPPPPPPPPPPPPPP.'], INK, 14 + shift, 34); // the good cushion
    [[10.5, 0.02], [37.5, -0.04]].forEach(([x, bias]) => { ball(layer, x + shift, 33, 4, 4, pink, bias + 0.06); layer.rect(x - 3.5 + shift, 34, 7, 10, pink[bias > 0 ? 3 : 1]); layer.rect(x - 1 + shift, 32, 2, 2, P.pink[1]); });
    for (let x = 12; x < 37; x += 1) layer.rect(x + shift, 41, 1, 3 + (x % 2), x % 2 ? P.gold[3] : P.gold[2]);
    layer.map(['.WwWwW.', 'WwWwWwW', '.w.w.w.'], INK, 20 + shift, 10); // a lace mat
    if (hasStool) layer.map(stoolRows, INK, 37, 41 - (pose.mouthOpen ? 2 : 0));
  };
  LOWER_FEET['feast-theobald'] = 47;
  LOWER_FEET['feast-cordula'] = 47;
  LOWER_FEET['feast-cordula-stool'] = 47;

  Object.assign(NEW_PEOPLE, {
    ida: { name: 'Ida Kaboom', voice: 'hazel', tone: 4.8, look: { hair: 'rose', top: 'teal', legs: 'brown', hat: 'kaboom', face: 'bigLens', apron: true, item: 'bigSpanner' } },
    gulp: { name: 'Gulp the Machine', voice: 'hound', tone: -3.4, look: { id: 'feast-gulp', animal: machine({}) } },
    ottilie: { name: 'Ottilie the Oven', voice: 'lilac', tone: -4.7, look: { id: 'feast-oven', animal: breadOven({}) } },
    ottavio: { name: 'Ottavio Curtaincall', voice: 'stranger', tone: -4.6, look: { id: 'feast-ottavio', hair: 'black', top: 'red', legs: 'black', front: manyMedals, face: greatMoustache, hat: 'feastTallHat', item: 'feastPoster' } },
    altissima: { name: 'Donna Altissima', rank: 'noble', voice: 'peacock', tone: -2, look: { id: 'feast-altissima', hair: 'rose', style: 'long', top: 'purple', skirt: 'purple', back: redTrain, front: (brush) => { brush(4, 10, 5, 1, P.gold[4]); brush(6, 11, 1, 2, P.red[3]); [[3, 14], [7, 16], [5, 18]].forEach(([x, y]) => brush(x, y, 1, 1, P.pink[4])); }, hat: 'feastPlumes', item: 'feastFan' } },
    dancer: { name: 'The Dancing Goose', voice: 'goose', tone: -1.7, look: { id: 'feast-goose', animal: operaGoose({}) } },
    jorinde: { name: 'Jorinde Splinter', voice: 'mira', tone: 2.2, look: { id: 'feast-jorinde', hair: 'brown', style: 'ponytail', top: 'green', legs: 'blue', back: stoolOnBack, front: toolBelt, hat: 'feastShavings', item: 'feastSaw' } },
    theobald: { name: 'Theobald Highback', voice: 'basil', tone: 7, look: { id: 'feast-theobald', animal: highChair } },
    cordula: { name: 'Cordula Softseat', voice: 'henny', tone: 7.4, look: { id: 'feast-cordula', animal: armchair({}) } },
  });
  const dressed = { id: 'feast-gulp-dressed', animal: machine({ isDressed: true }) };
  const goneOut = { id: 'feast-oven-cold', animal: breadOven({ isCold: true }) };
  const onStage = { id: 'feast-goose-star', animal: operaGoose({ isStar: true }) };
  const withStool = { id: 'feast-cordula-stool', animal: armchair({ hasStool: true }) };

  Object.assign(CHAPTERS, {
    // ================================================================ the machine loves the oven
    'feast-oven': {
      who: 'ida', mark: 'hammer', once: true,
      words: 'Gulp eats only BREAD now, and he sighs at it! He is in love with your oven. Do I tell her?',
      thanks: 'I told her. She got very hot. Well, she is an oven.', sorry: 'Then he sighs on. All my spoons fall off the wall.',
      change: { bread: 4, wood: -1 }, changeIfRefused: { wood: 4 }, then: { yes: 'feast-oven-answer', no: 'feast-oven-walk' },
      news: { yes: 'The machine is in love. The oven burned forty rolls.', no: 'Something sighs under the garden. The carrots shake.' },
    },
    'feast-oven-walk': {
      who: 'gulp', mark: 'log1', after: 4,
      words: 'Clonk! (He walked through the garden to look at her through the window. May he knock?)',
      thanks: 'CLONK! (The door fell in. It was his quiet knock.)', sorry: 'Clonk... (He waves with both spanners. She saw it!)',
      change: { bread: 5, wood: -2 }, changeIfRefused: { gold: 20 }, then: { yes: 'feast-oven-answer', no: 'feast-oven-letters' },
      news: { yes: 'The kitchen needs a new door. Somebody knocked on it.', no: 'A machine stood in the rain and waved at the kitchen.' },
    },
    'feast-oven-answer': {
      who: 'ottilie', mark: 'heart', after: 4,
      words: 'That big thing sends me ROSES! Tin ones! I have never been so warm! May he visit me?',
      thanks: 'Is my door straight? Is there soot on my nose?', sorry: 'Then I bake him something. It is NOT a heart. Well...',
      change: { bread: 6, wood: -1 }, changeIfRefused: { bread: 5 }, then: { yes: 'feast-oven-date', no: 'feast-oven-letters' },
      news: { yes: 'The oven has a visitor tonight. She polished her door.', no: 'There was a loaf like a heart. Nobody asked for whom.' },
    },
    'feast-oven-letters': {
      who: 'basil', mark: 'scroll', after: 4,
      words: 'There is a letter in every roll! "My dear Clonk..." The guests chew on them! Do I stop it?',
      thanks: 'I read one first. I had to sit down. On the butter.', sorry: 'Then the count eats poems. He asked for a second one.',
      change: { bread: 5 }, changeIfRefused: { people: 5 }, then: { yes: 'feast-oven-cold', no: 'feast-oven-date' },
      news: { yes: 'No more letters in the rolls. The rolls taste of nothing.', no: 'People buy rolls and read them. Some of them cry.' },
    },
    'feast-oven-date': {
      who: 'gulp', mark: 'coin1', after: 5, look: dressed,
      words: 'Clonk! (Supper for two! He ate the plates, and she burned the soup. Bliss! May he go again?)',
      thanks: 'CLONK! (He goes at once. He forgot his left foot.)', sorry: 'Clonk. (He keeps the burnt soup under his pillow.)',
      change: { gold: 30, bread: -2 }, changeIfRefused: { wood: 5 }, then: { yes: 'feast-oven-pipe', no: 'feast-oven-cold' },
      news: { yes: 'Two of them had supper. There are no plates any more.', no: 'The machine sleeps next to a bowl of burnt soup.' },
    },
    'feast-oven-cold': {
      who: 'ottilie', mark: 'hush', after: 4, look: goneOut,
      words: 'I have gone out, my king. No fire, no bread, and a spider in my door! May I see him again?',
      thanks: 'Oh! I feel a spark. Take the spider out, quickly!', sorry: 'Then light me with a match. It is not the same.',
      change: { wood: -2, bread: 8 }, changeIfRefused: { wood: -1, bread: 5 }, then: { yes: 'feast-oven-pipe', no: 'feast-oven-friends' },
      news: { yes: 'The oven burns again. The spider moved to the cheese.', no: 'The oven was lit with a match. The bread is polite.' },
    },
    'feast-oven-pipe': {
      who: 'ida', mark: 'whistle', after: 5,
      words: 'He is too big for the kitchen, she hates stairs. But I have a PIPE! May it cross your hall?',
      comesBack: 'He blows kisses out of the window, and they hit people! May I please build the pipe now?',
      thanks: 'Pfff! That was a kiss. Please do not stand in it.', sorry: 'Then he blows them by hand. Close your window!',
      change: { bread: 9, people: 7 }, isLast: true, fact: { yes: 'love-pipe' },
      news: { yes: 'Kisses go through a pipe in the hall. They are hot.' },
    },
    'feast-oven-friends': {
      who: 'gulp', mark: 'heart', after: 5, look: dressed,
      words: 'Clonk. (She likes him, as a friend. She burns him some rolls every day. Is that good, too?)',
      thanks: 'CLONK! (He has never had a friend. He ate the word.)', sorry: 'Clonk. (He eats the tin roses. They are quite crisp.)',
      change: { bread: 10, gold: 30 }, changeIfRefused: { wood: 12 }, isLast: true,
      news: { yes: 'Two good friends sit by the fire. One of them is the fire.', no: 'A machine ate eleven tin roses and feels a bit better.' },
    },

    // ================================================================ the goose gets an offer
    'feast-opera': {
      who: 'ottavio', mark: 'scroll', once: true,
      words: 'I saw your goose dance by the pond! I own an opera with nine hundred seats. May I have her?',
      thanks: 'She has signed! With the whole foot!', sorry: 'Then I sit by her pond and throw flowers.',
      change: { gold: 30, people: -1 }, changeIfRefused: { people: 4 }, then: { yes: 'feast-opera-first', no: 'feast-opera-pond' },
      news: { yes: 'The goose is going to the opera. She packed one feather.', no: 'A man in a tall hat cries at the pond. The frogs clap.' },
    },
    'feast-opera-pond': {
      who: 'dancer', mark: 'hop', after: 4,
      words: 'Honk! (A man throws roses into her pond and weeps so well! May she sing for him, just once?)',
      thanks: 'HONK! (One note. He fell into the water lilies.)', sorry: 'Honk. (She eats the roses. The yellow ones are best.)',
      change: { people: 5, bread: -1 }, changeIfRefused: { gold: 30 }, then: { yes: 'feast-opera-first', no: 'feast-opera-diva' },
      news: { yes: 'The goose sang one note. A man had to be fished out.', no: 'The goose has eaten forty roses. She smells wonderful.' },
    },
    'feast-opera-first': {
      who: 'ottavio', mark: 'cheer', after: 5,
      words: 'She sang HONK for two hours, and nobody left! But she wants a pond on the stage. All right?',
      thanks: 'The first violin has to swim now. He loves it!', sorry: 'Then she takes the bucket of the fire brigade.',
      change: { gold: 40, wood: -2 }, changeIfRefused: { gold: 30 }, then: { yes: 'feast-opera-diva', no: 'feast-opera-strike' },
      news: { yes: 'The opera has a pond. The violins wear rubber boots.', no: 'The goose sang from a bucket. It had a lovely echo.' },
    },
    'feast-opera-diva': {
      who: 'altissima', mark: 'fanfare', after: 4,
      words: 'For thirty years I sang here, and now they clap for a BIRD! Must I share my stage with her?',
      thanks: 'Good! But I stand in front. And I am very wide!', sorry: 'Ha! Then she may carry my train. With her beak.',
      change: { gold: 30 }, changeIfRefused: { people: 4 }, then: { yes: 'feast-opera-duet', no: 'feast-opera-strike' },
      news: { yes: 'Two stars share one stage. One of them is very wide.', no: 'A goose carried a train through the opera. She chewed it.' },
    },
    'feast-opera-strike': {
      who: 'dancer', mark: 'refuse', after: 4, look: onStage,
      words: 'Honk! (She will not sing tonight! The great lady calls her "supper". Shall the two make up?)',
      thanks: 'Honk! (They hugged. There are feathers everywhere. Whose?)', sorry: 'Honk! (Then she sings louder. Two windows are gone.)',
      change: { people: 6, bread: -1 }, changeIfRefused: { wood: 5 }, then: { yes: 'feast-opera-duet', no: 'feast-opera-voice' },
      news: { yes: 'The goose and the great lady hugged. Both lost feathers.', no: 'The opera has two windows less and a lot of fresh air.' },
    },
    'feast-opera-voice': {
      who: 'altissima', mark: 'hush', after: 4,
      words: 'My voice has flown away, over the pond, and now SHE sings with it! Will you ask for it back?',
      thanks: '"Honk." No, that is hers. We must have mixed them up!', sorry: 'Then I dance instead. How hard can it b... Ouch!',
      change: { gold: 30, people: 2 }, changeIfRefused: { gold: 30 }, then: { yes: 'feast-opera-duet', no: 'feast-opera-home' },
      news: { yes: 'The great lady says honk now. She has never been better.', no: 'The great lady danced. The orchestra looked away.' },
    },
    'feast-opera-duet': {
      who: 'ottavio', mark: 'lute', after: 5,
      words: 'Tonight they sing together! A love song about BREAD! May they try it out here in your hall?',
      comesBack: 'They practise in my kitchen, and I have no cups left! May they sing in your hall after all?',
      thanks: 'Bravo! BRAVO! I have thrown my hat! Where is my hat?', sorry: 'Then they sing on the stairs. Do step over them.',
      change: { people: 12, gold: 40 }, isLast: true, fact: { yes: 'goose-star' },
      news: { yes: 'A love song about bread. The whole hall wept into its bun.' },
    },
    'feast-opera-home': {
      who: 'dancer', mark: 'storyend', after: 5, look: onStage,
      words: 'Honk. (Nine hundred people, and not one of them has a crust for her. May she come home?)',
      answers: { yes: 'Come home!', no: 'Sing on!' },
      thanks: 'HONK! (She jumps into the pond with all her jewels on.)', sorry: 'Honk. (One more year. But now with bread in it.)',
      change: { people: 9, bread: 5 }, changeIfRefused: { gold: 90 }, isLast: true, fact: { yes: 'goose-star' },
      news: { yes: 'The goose is home. The pond glitters since last night.', no: 'The goose sings on. Everybody has to bring a crust now.' },
    },

    // ================================================================ two chairs that must not stand side by side
    'feast-chairs': {
      who: 'jorinde', mark: 'build', once: true,
      words: 'Two of your chairs must never stand side by side! Later there are THREE! Do I part them?',
      thanks: 'One by the door, one by the stove. How sad they look!', sorry: 'Then count them tomorrow. And the day after.',
      change: { wood: 5 }, changeIfRefused: { wood: 5, bread: -1 }, then: { yes: 'feast-chairs-door', no: 'feast-chairs-first' },
      news: { yes: 'Two chairs may not stand together. One of them creaks.', no: 'There were eight chairs at supper. Now there are nine.' },
    },
    'feast-chairs-door': {
      who: 'theobald', mark: 'log2', after: 4,
      words: 'I stand by the door, she stands by the stove. I see only ONE of her legs! May I move a bit?',
      thanks: 'One step a day. Nobody will notice. Hello, my dear!', sorry: 'Then I creak. Long, short, long. She creaks back!',
      change: { people: 5 }, changeIfRefused: { gold: 20 }, then: { yes: 'feast-chairs-first', no: 'feast-chairs-night' },
      news: { yes: 'A chair moves one step a day. The guard says it is new.', no: 'Two chairs creak at each other all night. It rhymes.' },
    },
    'feast-chairs-night': {
      who: 'wigbert', mark: 'bell', after: 4,
      words: 'Creak, creak! Somebody walked about at night. I have caught two chairs! Do I arrest them?',
      thanks: 'They are in the cell now. Side by side. Oh. OH!', sorry: 'I gave them a candle and looked at the wall.',
      change: { gold: 30 }, changeIfRefused: { people: 5 }, then: { yes: 'feast-chairs-first', no: 'feast-chairs-first' },
      news: { yes: 'Two chairs are in prison. Nobody can sit down there now.', no: 'The guard looked at a wall for an hour. It was romantic.' },
    },
    'feast-chairs-first': {
      who: 'cordula', mark: 'heart', after: 4, look: withStool,
      words: 'Good morning! This is our little one. Three legs and no manners! May he come to supper?',
      thanks: 'He may hold the salt! He is so proud that he shakes.', sorry: 'Then he stands under the table, with the dog.',
      change: { people: 6, wood: -1 }, changeIfRefused: { bread: 5 }, then: { yes: 'feast-chairs-many', no: 'feast-chairs-many' },
      news: { yes: 'A small stool held the salt at supper. He shook all night.', no: 'A small stool lives under the table. The dog has a friend.' },
    },
    'feast-chairs-many': {
      who: 'jorinde', mark: 'treefall', after: 5,
      words: 'There are FORTY of them now! They ran over my foot, and one bit me! Shall I build a fence?',
      thanks: 'It is up. They jump over it! It is a sport now.', sorry: 'Then mind your feet. And the stairs. And the soup.',
      change: { wood: 6 }, changeIfRefused: { people: 5 }, then: { yes: 'feast-chairs-school', no: 'feast-chairs-party' },
      news: { yes: 'Forty stools jump over a fence. People bet on number six.', no: 'Forty stools ran through the soup. It is a bit wooden.' },
    },
    'feast-chairs-school': {
      who: 'theobald', mark: 'stamp', after: 4,
      words: 'Our little ones must learn to stand still. It is harder than it looks! May I teach them?',
      thanks: 'Lesson one: nobody sits down. They all passed!', sorry: 'Then they learn it from the trees. Trees are good.',
      change: { gold: 30, bread: -1 }, changeIfRefused: { wood: 6 }, then: { yes: 'feast-chairs-last', no: 'feast-chairs-wild' },
      news: { yes: 'Forty stools stood still for one minute. Mother cried.', no: 'Forty stools went to the trees to learn. They like it.' },
    },
    'feast-chairs-party': {
      who: 'plum', mark: 'cheer', after: 4,
      words: 'Forty stools came to my party, dear! For once nobody had to stand! May I keep them a while?',
      thanks: 'They danced on the table! The table did not mind.', sorry: 'Then they go home, dear. One is hiding in my hat.',
      change: { people: 7, bread: -2 }, changeIfRefused: { bread: 6 }, then: { yes: 'feast-chairs-last', no: 'feast-chairs-wild' },
      news: { yes: 'Auntie Plum danced with forty stools. She won.', no: 'Auntie Plum wears a hat with three legs. It giggles.' },
    },
    'feast-chairs-last': {
      who: 'cordula', mark: 'storyend', after: 5, look: withStool,
      words: 'They have all grown up and gone to good houses. Only he is left! May he live with you?',
      comesBack: 'He stands at your door and practises "please sit down". May he live with you after all?',
      thanks: 'Sit down gently, please. He giggles.', sorry: 'Then he comes home with us. We are three again.',
      change: { people: 9, wood: 6 }, isLast: true, fact: { yes: 'stool-in-hall' },
      news: { yes: 'The smallest stool lives in the hall. He tickles back.' },
    },
    'feast-chairs-wild': {
      who: 'jorinde', mark: 'whistle', after: 5,
      words: 'The stools ran off into the forest! They jump over brooks and eat moss! Do I call them back?',
      answers: { yes: 'Call them!', no: 'Let them run' },
      thanks: 'Forty went out, and one came back. He was hungry.', sorry: 'Then listen in the evening. Clop, clop, clop!',
      change: { wood: 8, people: 5 }, changeIfRefused: { wood: 16 }, isLast: true, fact: { yes: 'stool-in-hall' },
      news: { yes: 'One stool came home. The others send him leaves.', no: 'Wild stools live in the forest. Do not sit on them.' },
    },
  });
  SAGA_OPENERS.push('feast-oven', 'feast-opera', 'feast-chairs');
}
