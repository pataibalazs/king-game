// Four more long stories: the first train, Little Winter, a map in four pieces, and a rainbow that got stuck.
// They work like those in stories-sagas.js. In these the king's first answers are remembered: whoever drank coffee, got
// snow on a shoe, swallowed a biscuit or slid down the green hears about it again.
// The facts: train-outside, snow-outside, ship-in-bottle, rainbow-outside.
// ---- the people of these stories, with their hats and things. Everything is drawn facing right.
{
  const P = PALETTE;
  const MOUTH = '#7a1f2e';
  const RAINBOW = [P.red[3], P.orange[3], P.gold[3], P.green[3], P.blue[3], P.purple[3]];

  // Rows of letters on a head or a body.
  const paint = (brush, rows, colors, left, top) => rows.forEach((row, y) => [...row].forEach((letter, x) => {
    if (colors[letter]) brush(left + x, top + y, 1, 1, colors[letter]);
  }));

  Object.assign(HATS, {
    // A station clock instead of a badge. It says a quarter past.
    roadClockCap(brush) {
      brush(0, -1, 12, 4, P.red[2]);
      brush(1, -2, 10, 1, P.red[3]);
      brush(0, 2, 12, 1, P.gold[3]);
      brush(8, 3, 6, 1, P.black[1]);
      paint(brush, ['.ggggg.', 'gWWEWWg', 'gWWEWWg', 'gWWEEEg', 'gWWWWWg', '.ggggg.'], { g: P.gold[3], W: P.white[4], E: OUTLINE }, 3, -5);
    },
    roadIceCrown(brush) {
      brush(0, 0, 12, 3, P.blue[4]);
      brush(0, 0, 7, 1, P.white[4]);
      brush(0, 2, 12, 1, P.blue[3]);
      [[-1, 3], [2, 6], [5, 9], [8, 6], [11, 3]].forEach(([x, height]) => {
        brush(x, -height, 2, height, P.blue[4]);
        brush(x, -height, 1, height, P.white[4]);
        brush(x + 1, -height, 1, 2, P.blue[3]);
      });
    },
    roadLifebelt(brush) {
      const red = P.red[3];
      brush(-2, -1, 16, 4, P.white[3]);
      brush(-1, -2, 14, 1, P.white[4]);
      brush(-1, 3, 14, 1, P.white[2]);
      [[-2, 3], [5, 3], [11, 3]].forEach(([x, width]) => {
        brush(x, -1, width, 4, red);
        brush(x, 2, width, 1, P.red[2]);
      });
    },
    // It was full a minute ago. "capColor" is the paint.
    roadPaintPot(brush, look) {
      const wet = P[look.capColor];
      brush(0, -5, 11, 6, P.stone[3]);
      brush(1, -5, 3, 6, P.stone[4]);
      brush(9, -5, 2, 6, P.stone[2]);
      brush(-1, 0, 13, 2, P.stone[2]);
      brush(-1, 0, 7, 1, P.stone[4]);
      [[-1, 4], [1, 2], [4, 3], [7, 1], [9, 5], [11, 2]].forEach(([x, long]) => brush(x, 2, 2, long, wet[3]));
      brush(-1, 2, 14, 1, wet[3]);
      brush(0, 2, 4, 1, wet[4]);
    },
    // It came along from the pond.
    roadDuck(brush) {
      paint(brush, [
        '......yyy..', '.....yYyEy.', '.....yyyyOO', 'y....yyyyo.', 'yyyyyyyy...', 'yYYyyygy...', '.yyyyyyy...', '..gggggg...',
      ], { y: P.gold[3], Y: P.gold[4], g: P.gold[2], E: OUTLINE, O: P.orange[3], o: P.orange[2] }, 0, -7);
    },
  });

  const lean = (layer, x, y, side, from, to, color) => layer.line(x + from[0] * side, y + from[1], x + to[0] * side, y + to[1], color);

  const BRUSH_ROWS = ['...nN...', '..nNNn..', '.nNNnnn.', '.nNnnnn.', '.NNnnnl.', '.nnnnll.', '.SSSsss.', '..tttu..', 'n.......', 'n.......', '........', 'n.......'];
  const bigBrush = (layer, x, y, side, paints = {}) => {
    lean(layer, x, y, side, [0, 8], [3, -9], P.wood[4]);
    lean(layer, x, y, side, [1, 8], [4, -9], P.wood[2]);
    thing(BRUSH_ROWS.map((row) => row.replace(/[nNl]/g, (letter) => paints[letter] ?? letter)), 0, 18)(layer, x, y, side);
  };

  Object.assign(ITEMS, {
    roadWheel: thing(['..rrrr..', '.rDkkDr.', 'rDkggkDr', 'rkkgGgkr', 'rkggggkr', 'rDkggkDR', '.RDkkDR.', '..RRRR..'], 0, 5),
    roadTimetable: thing([
      '....tttt....', '...tWEWWt...', '...tWEWWt...', '...tWEEWt...', '....tttt....', 'TTTTTTTTTTTT', 'tttttttttttu', '.tT......tu.', '.tu......tu.', '.tu......tu.', '.tu......tu.',
    ], 0, 7),
    roadSuitcase: thing(['...UUUU...', '...U..U...', 'TTTTTTTTTT', 'TtrrttbbtU', 'TtrrttbbtU', 'gtttttttgU', 'TttnnnttuU', 'UUUUUUUUUU'], -1, 2),
    roadSignal(layer, x, y, side) {
      lean(layer, x, y, side, [1, 8], [4, -7], P.wood[4]);
      thing(['..nnnnn..', '.nNWWWnn.', 'nNWNnnWnn', 'nWNnnnnWn', 'nWnnnnnWn', 'nWnnnnnWl', 'nnWnnnWnl', '.nnWWWnl.', '..nnnll..'], 0, 16)(layer, x, y, side);
    },
    roadSnowflake(layer, x, y, side) {
      lean(layer, x, y, side, [0, 5], [3, -6], P.wood[4]);
      thing(['.B..W..B.', '..BWWWB..', '.BWBWBWB.', 'WWWWWWWWW', '.BWBWBWB.', '..BWWWB..', '.B..W..B.'], -1, 14)(layer, x, y, side);
    },
    // Her staff, and the mitten that she found on the way.
    roadIceStaff(layer, x, y, side) {
      lean(layer, x, y, side, [1, 8], [1, -10], P.white[3]);
      lean(layer, x, y, side, [2, 8], [2, -10], P.blue[3]);
      thing(['...B...', '.B.W.B.', '.BWWWc.', 'BWWWBBc', '.BWBBc.', '..BBc..', '...c...'], -2, 18)(layer, x, y, side);
      thing(['.WWW', '.rrr', 'rrrR', '.rrR', '..R.'], 3, 7)(layer, x, y, side);
    },
    // There is a biscuit in this sock.
    roadSock: thing([
      '...tTTTt..', '..tTuTTTt.', '..tTTTuTt.', '..WWWWWWW.', '..WWWWWWw.', '..hhhhhj..', '..HhhhhH..', '..hhhhhj..', '..Hhhhhhj.', '..WhhhhhhWW', '..jWhhhhhWW', '...jjjjjjw.',
    ].map((row) => row.padEnd(11, '.')), -1, 7),
    roadMapPiece: thing(['pppppp.p.', 'pprpppppP', 'pppprppP.', 'pppppprpp', 'bBpppppPP', 'BbbBpprp.', 'bbbbbppPP', 'PbbbbbpP.', '.P.PP..P.'], -1, 5),
    // The painting that a cow found so good.
    roadMeadow: thing([
      'TTTTTTT......', 'TBBBBB.......', 'TBWWBBB...T..', 'TWWWWB...BBt.', 'TBBBBBB.BBBt.', 'TNNBBBBBBNNt.', 'TNnnNNBNNnnt.', 'TnnhnnNnnnnt.', 'TnnnnnnngnLt.', 'TlnnnlnnnnLt.', 'uuuuuuuuuuuu.',
    ].map((row) => row.slice(0, 12)), 0, 7),
    roadGreenBrush: bigBrush,
    roadYellowBrush: (...place) => bigBrush(...place, { n: 'g', N: 'G', l: 'y' }),
    roadTray: thing(['..SSSS..', '.SWWSSs.', 'SWWSSSsd', 'SWSSSSsd', 'SSSSSssd', 'SSSSSssd', 'SSSSsssd', '.SSsssd.', '..dddd..'], -1, 5),
    roadSoup: thing(['....tT....', '....tT....', '..WWtTBB..', '.WWBtTBBb.', '.WBBBBBbb.', 'SSSSSSSSSs', 'dssssssssd', '.SsssssssD', '.dsssssdD.', '..dDDDDD..'], 0, 7),
    roadSnowLetter: thing(['WWWWWWWWWW', 'WBWWWWWWBw', 'WWBWWWWBWw', 'WWWBccBWWw', 'WWWWccWWWw', 'WWWWWWWWWw', 'wBwwwBwwBw', '.B...b..B.', '.........b'].map((row) => row.padEnd(10, '.')), -1, 5),
    // The duck will not get up.
    roadGoldPot: thing([
      '......ggg...', '.....gGgEg..', '.....ggggOO.', 'g....gggg...', 'ggggggggy...', 'gGGgggyyg...', '.yyyyyyyy...', '.GqGGqGGqG..', 'GGgGgGGgGgq.', 'KKKkkkkkkkk.', '.KKkkkkkkk..', 'kKkkkkkkkkk.', 'kkkkkkkkkkk.', '.kkkkkkkkk..', '..k.....k...',
    ], 0, 12),
  });

  // ---- three who have a body of their own. They stand on y = 49, and their middle is x = 24.
  const STEPS = { stand: 0, stride: 1, push: 2, reach: 3, pass: 4 };
  const swing = ({ legs }) => ({ stride: 1, pass: -1 }[legs] || 0);

  const ball = (layer, centerX, centerY, radiusX, radiusY, ramp) => {
    for (let y = Math.floor(centerY - radiusY); y <= centerY + radiusY; y += 1) {
      for (let x = Math.floor(centerX - radiusX); x <= centerX + radiusX; x += 1) {
        const nx = (x + 0.5 - centerX) / radiusX;
        const ny = (y + 0.5 - centerY) / radiusY;
        const distance = nx * nx + ny * ny;
        if (distance > 1) continue;
        const brightness = 0.46 - nx * 0.26 - ny * 0.4 + Math.sqrt(1 - distance) * 0.26;
        layer.dot(x, y, ramp[clamp(Math.floor(brightness * ramp.length), 1, 4)]);
      }
    }
  };

  // The spokes stand up straight or lie across, so the wheel turns while she drives.
  const wheel = (layer, centerX, centerY, radius, step) => {
    for (let y = -radius; y <= radius; y += 1) {
      for (let x = -radius; x <= radius; x += 1) {
        const distance = Math.hypot(x, y);
        if (distance > radius + 0.4) continue;
        const isSpoke = step % 2 === 0 ? x === 0 || y === 0 : Math.abs(x) === Math.abs(y);
        const isRim = distance > radius - 1.3;
        const color = isRim ? P.black[x + y < 0 ? 3 : 2] : isSpoke ? P.gold[3] : P.black[0];
        layer.dot(centerX + x, centerY + y, color);
      }
    }
    layer.rect(centerX - 1, centerY - 1, 2, 2, P.gold[4]);
  };

  const kettle = (layer, pose) => {
    const { red, gold, black, plaster, white, wood } = P;
    const step = STEPS[pose.legs];
    // steam
    const steam = pose.mouthOpen
      ? ['....www..www', '..wWWWWwWWWw', '.wWWWWWWWWWw', '.wWWWWWWWWw.', '..wWWWWWww..', '....wWWw....', '.....WWw....', '......Ww....']
      : ['...ww..', '..wWWw.', '.wWWWWw', '.wWWWw.', '..www..', '.......', '...Ww..', '..Ww...'];
    layer.map(steam, { W: white[4], w: white[2] }, (pose.mouthOpen ? 34 : 36) + (step % 2), 11);
    // the handle
    layer.rect(9, 14, 2, 10, black[2]);
    layer.rect(10, 11, 3, 3, black[2]);
    layer.rect(12, 9, 17, 3, black[2]);
    layer.rect(14, 9, 13, 3, wood[3]);
    layer.rect(14, 9, 13, 1, wood[4]);
    layer.rect(28, 11, 3, 3, black[1]);
    layer.rect(30, 14, 2, 8, black[1]);
    // the spout
    for (let i = 0; i < 12; i += 1) {
      const left = 31 + Math.floor(i / 2);
      layer.rect(left, 34 - i, 5, 1, red[2]);
      layer.rect(left, 34 - i, 2, 1, red[3]);
      layer.rect(left + 4, 34 - i, 1, 1, red[1]);
    }
    layer.rect(35, 20, 8, 3, gold[3]);
    layer.rect(35, 20, 8, 1, gold[4]);
    ball(layer, 21, 30, 13, 10, red);
    layer.rect(12, 21, 18, 2, gold[2]);
    layer.rect(12, 21, 11, 1, gold[4]);
    layer.rect(14, 18, 14, 3, red[3]);
    layer.rect(15, 18, 6, 1, red[4]);
    layer.rect(25, 19, 3, 2, red[2]);
    layer.rect(19, 15, 4, 3, gold[3]);
    layer.rect(19, 15, 2, 1, gold[4]);
    [[12, 27], [15, 33], [11, 31]].forEach(([x, y]) => layer.rect(x, y, 2, 2, plaster[4]));
    // the label of the tea bag
    layer.line(13, 21, 6, 27, white[4]);
    layer.rect(3, 27, 6, 7, plaster[4]);
    layer.rect(3, 33, 6, 1, plaster[2]);
    layer.rect(5, 29, 2, 3, P.leaf[3]);
    // the face
    [20, 28].forEach((x) => {
      if (pose.eyesClosed) return layer.rect(x, 29, 4, 1, OUTLINE);
      layer.rect(x, 26, 4, 5, white[4]);
      return layer.rect(x + 2, 27, 2, 3, OUTLINE);
    });
    layer.rect(19, 24, 4, 1, red[0]);
    layer.rect(23, 25, 1, 1, red[0]);
    layer.rect(28, 25, 1, 1, red[0]);
    layer.rect(29, 24, 3, 1, red[0]);
    if (pose.mouthOpen) layer.rect(24, 32, 4, 4, MOUTH);
    else layer.rect(24, 33, 4, 1, MOUTH);
    if (pose.smiling) [23, 28].forEach((x) => layer.rect(x, 32, 1, 1, MOUTH));
    // everything that drives
    layer.rect(7, 38, 32, 4, black[1]);
    layer.rect(7, 38, 32, 1, black[3]);
    layer.rect(39, 37, 3, 6, gold[3]);
    layer.rect(39, 37, 1, 6, gold[4]);
    wheel(layer, 14, 44, 5, step);
    wheel(layer, 28, 44, 5, step);
    wheel(layer, 38, 46, 3, step);
    const rod = 44 + swing(pose) * 2;
    layer.rect(14, rod, 15, 1, gold[2]);
  };

  // Little Winter: hair of ice, a coat that he will grow into, and only one mitten.
  const littleWinter = (layer, pose) => {
    const { white, blue, red, rose, plaster } = P;
    const step = swing(pose);
    const colors = {
      W: white[4], w: white[2], V: white[1], v: blue[4], b: blue[3], B: blue[2], c: blue[1], r: red[3], R: red[2], i: rose[4], f: plaster[4], F: white[3], g: P.gold[3],
      X: pose.eyesClosed ? blue[4] : OUTLINE, e: OUTLINE, o: blue[4], u: pose.mouthOpen ? MOUTH : blue[2], s: pose.smiling ? blue[2] : blue[4],
    };
    // the end of the scarf, the boots
    layer.map(['rrr..', '.rrrr', '..Rrr', '...RR'], colors, 6 - step, 38);
    layer.rect(18 - step, 47, 5, 3, white[1]);
    layer.rect(26 + step, 47, 5, 3, white[2]);
    layer.map([
      '..........W.........',
      '....W....WW...W.....',
      '....WW..WWW..WW..W..',
      '.W..WWWWWWWWWWW.WW..',
      '.WW.WWWWWWWWWWWWWW..',
      '..WWWWWWWWWWWWWWWw..',
      'W.WWWWWWWWWWWWWWWWww',
      '.WWWWWvWWvWWWvWWWww.',
      '.VWWWvvWvvvWvvvWWw..',
      '..wWvvvvvvvvvvvvw...',
      '..wWvvvXvvvvXvvvw...',
      '..wvvvveovvvevvvw...',
      '...vviivvvvvviivb...',
      '...vvvvvsvvsvvvvb...',
      '....vvvvvuuvvvvb....',
      '.....bvvvvvvvbb.....',
      '..rrrrrrrrrrrrrrrr..',
      '..rRRrrrrrrrrrrRRr..',
      '...bbFFbbbbbbFFBB...',
      '..bbbbbbbbgbbbbbBB..',
      '..bbbbbbbbbbbbbbBB..',
      '..bbbbbbbbgbbbbbBBc.',
      '.bbbbbbbbbbbbbbbBBc.',
      '.FFFFFFFFFFFFFFFFFw.',
      '.FFFFFFFFFFFFFFFFwww',
    ], colors, 14, 23);
    layer.rect(13, 42, 3, 3, blue[4]); // the hand without a mitten
    layer.rect(32, 41, 4, 4, red[3]);
    layer.rect(32, 41, 4, 1, white[4]);
    if (!pose.itemHidden) ITEMS.roadSnowflake(layer, 34, 42, 1);
    [[8, 27], [11, 20], [39, 22], [6, 34]].forEach(([x, y]) => layer.dot(x, y + step, white[4])); // it snows a little wherever he is
  };

  // The captain sits in his bottle. The sailor under it never says a word.
  const halfpint = (layer, pose) => {
    const { blue, white, wood, gold, red, teal, skin, black } = P;
    const step = swing(pose);
    // the sailor
    layer.rect(17 - step, 46, 4, 2, white[3]);
    layer.rect(24 + step, 46, 4, 2, white[2]);
    layer.rect(16 - step, 48, 5, 2, black[1]);
    layer.rect(24 + step, 48, 5, 2, black[1]);
    layer.rect(17, 40, 11, 6, white[4]);
    [40, 42, 44].forEach((y) => layer.rect(17, y, 11, 1, blue[2]));
    layer.rect(17, 45, 11, 2, blue[1]);
    [[13, 29], [29, 29]].forEach(([x, y]) => { // arms up
      layer.rect(x, y, 3, 12, white[4]);
      [33, 35, 37, 39].forEach((stripe) => layer.rect(x, stripe, 3, 1, blue[2]));
      layer.rect(x, y, 3, 3, skin[3]);
    });
    layer.rect(16, 39, 13, 1, blue[2]);
    layer.rect(17, 31, 11, 8, skin[3]);
    layer.rect(17, 31, 2, 7, skin[2]);
    layer.rect(16, 29, 13, 3, red[2]);
    layer.rect(17, 29, 6, 1, red[3]);
    [22, 26].forEach((x) => layer.rect(x, 33, 1, pose.eyesClosed ? 0 : 2, OUTLINE));
    layer.rect(23, 37, 3, 1, skin[1]);
    layer.rect(18, 33, 1, 2, blue[4]); // it is heavy
    // the bottle
    layer.rect(6, 10, 29, 19, teal[3]);
    layer.rect(4, 12, 33, 15, teal[3]);
    layer.rect(36, 15, 4, 9, teal[3]);
    layer.rect(38, 16, 5, 7, teal[2]);
    layer.rect(38, 15, 2, 9, teal[4]);
    layer.rect(43, 17, 3, 5, wood[3]);
    layer.rect(43, 17, 3, 1, wood[4]);
    layer.rect(7, 12, 27, 15, blue[4]);
    layer.rect(6, 14, 30, 11, blue[4]);
    layer.rect(6, 23, 30, 2, blue[2]);
    layer.rect(7, 25, 27, 2, blue[1]);
    [7, 13, 19, 25, 31].forEach((x) => layer.rect(x + step, 23, 3, 1, white[4]));
    // his boat
    layer.rect(12, 21, 16, 2, wood[3]);
    layer.rect(12, 21, 16, 1, wood[4]);
    layer.rect(14, 23, 12, 2, wood[2]);
    layer.map([
      '..ggg.....',
      '.ccccc....',
      '.cccccc...',
      'ggggggg...',
      '.fEffEf...',
      '.WffffW.y.',
      '.WWuuWWyy.',
      '..WWWWyy..',
      '.cWWWcf...',
      '.ccgcc....',
    ], { g: gold[3], c: blue[1], f: skin[3], E: pose.eyesClosed ? skin[2] : OUTLINE, W: white[4], u: pose.mouthOpen ? MOUTH : skin[1], y: gold[2] }, 15, 11);
    layer.rect(8, 13, 9, 1, white[4]); // light on the glass
    layer.rect(7, 14, 1, 5, white[4]);
    layer.rect(31, 13, 2, 1, white[4]);
  };

  // "voice" and "tone" as in people-more.js.
  Object.assign(NEW_PEOPLE, {
    katinka: { // she boils in two minutes and has no time for more
      name: 'Katinka the Kettle', voice: 'octopus', tone: 1.5, look: { id: 'road-katinka', animal: kettle },
    },
    gideon: {
      name: 'Gideon Quarterpast', voice: 'robin', tone: -4.1, rank: 'court',
      look: {
        id: 'road-gideon', skin: 'brown', hair: 'grey', top: 'blue', legs: 'black', hat: 'roadClockCap', item: 'roadSignal',
        front(brush) { // a watch for every pocket
          brush(1, 17, 10, 3, P.blue[2]);
          brush(8, 17, 3, 3, P.blue[1]);
          brush(5, 10, 1, 10, P.blue[0]);
          brush(1, 11, 1, 5, P.gold[2]);
          brush(2, 15, 3, 1, P.gold[2]);
          brush(7, 13, 3, 1, P.gold[2]);
          [[2, 11], [7, 14], [3, 16], [8, 18]].forEach(([x, y]) => {
            brush(x, y, 2, 2, P.gold[3]);
            brush(x, y, 1, 1, P.white[4]);
          });
        },
        face(brush) { brush(2, 7, 8, 1, P.grey[3]); brush(1, 6, 2, 1, P.grey[3]); brush(9, 7, 3, 1, P.grey[3]); }, // his moustache shows the time as well
      },
    },
    winter: { name: 'Little Winter', voice: 'spirit', tone: 6, look: { id: 'road-winter', animal: littleWinter } },
    frost: { // his mother
      name: 'Her Coldness, the Big Winter', voice: 'spirit', tone: -3, rank: 'noble',
      look: {
        id: 'road-frost', skin: 'pale', style: 'long', hair: 'black', top: 'blue', skirt: true, hat: 'roadIceCrown', item: 'roadIceStaff',
        back(brush) {
          brush(-5, 11, 21, 13, P.white[3]);
          brush(-6, 14, 5, 10, P.white[4]);
          brush(12, 13, 5, 11, P.white[2]);
          brush(-7, 21, 25, 3, P.white[4]);
          brush(10, 21, 8, 3, P.white[2]);
          [-5, -1, 13].forEach((x) => brush(x, 18, 1, 2, P.blue[4]));
        },
        front(brush) {
          [[-3, 10, 7], [8, 10, 7]].forEach(([x, y, width]) => { // fur on both shoulders
            brush(x, y, width, 4, P.white[4]);
            brush(x + 1, y + 3, width, 1, P.white[2]);
          });
          brush(5, 13, 3, 3, P.blue[4]); // a brooch of ice
          brush(5, 13, 2, 1, P.white[4]);
          [3, 5, 7, 9].forEach((x, i) => brush(x, 21 - (i % 2), 1, 1, P.white[4]));
        },
        face(brush, pose) { brush(3, 7, 2, 1, P.blue[4]); brush(9, 7, 1, 1, P.blue[4]); if (!pose.mouthOpen) brush(6, 8, 2, 1, P.rose[2]); },
      },
    },
    eudora: {
      name: "Eudora the Ship's Cook", voice: 'tilda', tone: -4,
      look: {
        id: 'road-eudora', build: 'round', skin: 'tan', hair: 'white', top: 'white', skirt: true, hat: 'roadLifebelt', item: 'roadSock',
        front(brush) {
          [11, 13, 15].forEach((y) => brush(0, y, 12, 1, P.blue[2]));
          brush(3, 16, 8, 6, P.red[3]);
          brush(9, 16, 2, 6, P.red[2]);
          paint(brush, ['.W.', 'WWW', '.W.', 'WWW'], { W: P.white[4] }, 5, 17); // an anchor
        },
        face(brush) { brush(3, 7, 2, 1, P.pink[3]); brush(9, 7, 1, 1, P.pink[3]); },
      },
    },
    halfpint: { name: 'Captain Halfpint', voice: 'woody', tone: 7.4, volume: 0.6, look: { id: 'road-halfpint', animal: halfpint } },
    smudge: {
      name: 'Valerio Smudge', voice: 'robin', tone: 2.2,
      look: {
        id: 'road-smudge', hair: 'orange', beard: 'orange', top: 'white', legs: 'brown', hat: 'roadPaintPot', capColor: 'green', item: 'roadGreenBrush',
        front(brush) { // he wipes his hands on himself
          brush(1, 17, 10, 4, P.white[3]);
          brush(9, 17, 2, 4, P.white[1]);
          [[2, 13, 2, 0], [7, 11, 2, 4], [8, 15, 2, 2], [3, 17, 3, 3], [6, 19, 2, 0], [2, 20, 2, 5], [9, 18, 1, 3]].forEach(([x, y, size, tone]) => brush(x, y, size, size, RAINBOW[tone]));
        },
        face(brush) { brush(4, 9, 2, 1, RAINBOW[4]); brush(7, 10, 2, 2, RAINBOW[2]); brush(3, 6, 1, 2, RAINBOW[5]); },
      },
    },
    pepita: { // she comes straight from the slide
      name: 'Little Pepita', voice: 'tilda', tone: 6.8,
      look: {
        id: 'road-pepita', build: 'child', style: 'braids', skin: 'dark', hair: 'black', top: 'red', legs: 'blue', hat: 'roadDuck', item: 'roadTray',
        front(brush) { RAINBOW.slice(0, 5).forEach((color, i) => brush(1, 10 + i, 10, 1, color)); brush(2, 17, 4, 1, P.blue[4]); brush(6, 17, 4, 1, P.blue[4]); },
        face(brush, pose) { brush(2, 7, 2, 1, RAINBOW[2]); brush(9, 7, 1, 1, RAINBOW[2]); if (pose.smiling) brush(6, 8, 2, 1, P.white[4]); },
      },
    },
  });
}

const ROAD_CHAPTERS = {
  // ---- the first train
  'road-train': {
    who: 'pippa', mark: 'whistle', once: true, look: { item: 'roadWheel' },
    words: 'My tea was always late, so I put wheels on the kettle. She ran off! May I lay rails for her?',
    thanks: 'Two rails, in a circle! Then I know where to look.', sorry: 'Then she picks her own way. She loves open doors.',
    change: { wood: -3, gold: 20 }, then: { yes: 'road-train-coffee', no: 'road-train-bed' },
    news: { yes: 'Two rails lie behind the town. Now they need a kettle.', no: 'Close your doors! A kettle is on the road.' },
  },
  'road-train-bed': {
    who: 'plum', mark: 'whistle', words: 'A kettle raced past my bed and poured me a tea, dear! May she stop next time? I take milk.',
    thanks: 'She stopped, dear! For one second. That was the milk.', sorry: 'Then I will hold my cup out of the bed, dear.',
    change: { bread: -1, people: 3 }, changeIfRefused: { people: 2 }, after: 4, then: { yes: 'road-train-coffee', no: 'road-train-coffee' },
    news: { yes: 'The kettle stopped for milk and was late. She wants rails!', no: 'The kettle slid down the stair rail. Now she wants two!' },
  },
  'road-train-coffee': {
    who: 'katinka', mark: 'whistle', words: 'Toot! No time! I run on rails behind your town now! May I have coffee instead of water?',
    thanks: 'COFFEE! Oh. OH! Was that the town? Which town?', sorry: 'Camomile tea, then. Hmm. My wheels feel so... soft.',
    change: { gold: 30, bread: -3 }, changeIfRefused: { people: 3 }, after: 4, fact: { yes: 'train-outside', no: 'train-outside' },
    then: { yes: 'road-train-station', no: 'road-train-table' },
    news: { yes: 'The first train runs on coffee. Hold on to your hat!', no: 'The first train runs on camomile tea. It yawns uphill.' },
  },
  'road-train-station': {
    who: 'gideon', words: 'The train drinks coffee and never stops at my station! May I put wheels on the station?',
    thanks: 'All aboard! No, not the train. The STATION is leaving!', sorry: 'Then we must jump. Grandma, you first! One... two...',
    change: { wood: -4, people: 5 }, changeIfRefused: { gold: -5, people: 3 }, after: 5, then: { yes: 'road-train-yesterday', no: 'road-train-abroad' },
    news: { yes: 'The station left at nine. It hopes to meet the train.', no: 'Forty people jumped into a train. Grandma gave marks.' },
  },
  'road-train-table': {
    who: 'ben', mark: 'hammer', look: { item: 'roadTimetable' }, words: 'The station master wants a time table. Here it is: oak, four legs, room for six! All right?',
    thanks: 'He looked under it for the trains. A strange man.', sorry: "Too small? How many people is nine o'clock, then?",
    change: { wood: 4 }, changeIfRefused: { people: 2 }, after: 5, then: { yes: 'road-train-nap', no: 'road-train-abroad' },
    news: { yes: 'The kingdom has a time table. Lunch is served on it.', no: "The carpenter makes nine o'clock a bit longer." },
  },
  'road-train-yesterday': {
    who: 'katinka', mark: 'whistle', words: 'That coffee! I came in YESTERDAY, and nine of my guests met themselves! May they all stay?',
    thanks: 'Good! Each of them says that the other one is late.', sorry: 'Then nine must leave tomorrow. Or last week? No time!',
    change: { people: 9, gold: 60, bread: -4 }, changeIfRefused: { gold: 50, wood: 5 }, after: 6, isLast: true,
    news: { yes: 'Nine people live here twice. They share a toothbrush.', no: 'Nine people went home last week. We will miss them.' },
  },
  'road-train-nap': {
    who: 'gideon', mark: 'hush', words: 'It is the camomile! The train fell asleep, and her guests built a village. Shall I wake her?',
    thanks: 'TOOT! Here she comes! Oh no. The village comes, too.', sorry: 'Shhh. They call the village Nap. She gets up at noon.',
    change: { people: 7, wood: 9 }, changeIfRefused: { people: 9, wood: 7, bread: -2 }, after: 6, isLast: true,
    news: { yes: 'A train came home and pulled a village behind her.', no: 'The village of Nap has a train. It leaves after lunch.' },
  },
  'road-train-abroad': {
    who: 'oswin', look: { item: 'roadSuitcase' }, words: 'The train took me abroad! They have a king there, too. He looks like you! May I go again?',
    thanks: 'I will tell him hello. He is a bit shorter than you.', sorry: 'What a pity. The other king always says yes.',
    change: { gold: 60, wood: 5 }, changeIfRefused: { gold: 50, people: 5 }, after: 6, isLast: true,
    news: { yes: 'The train goes in a circle. Do not tell the librarian.', no: 'The librarian misses a land far away. He is in it.' },
  },

  // ---- Little Winter
  'road-winter': {
    who: 'winter', mark: 'shimmer', once: true, words: 'I am Little Winter. It is not my turn for months! May I snow a bit? Only on your left shoe?',
    thanks: 'Pfff! There! That was my very first snow, all alone.', sorry: 'Then I hold it in. I hold it... I hold... ACH... no.',
    change: { people: 2 }, then: { yes: 'road-winter-bears', no: 'road-winter-cream' },
    news: { yes: "It snowed today, but only on the king's left shoe.", no: 'A small cold boy sits by the gate and holds his breath.' },
  },
  'road-winter-bears': {
    who: 'hazel', mark: 'bear-ask', words: 'The bears saw the snow on your shoe and went to bed. In MY bed! May I wake them up?',
    thanks: 'They are up. Now they want breakfast, and a story.', sorry: 'Then I sleep in their cave. It is tidier than my hut.',
    change: { bread: -4, wood: 6 }, changeIfRefused: { wood: 4 }, after: 4, then: { yes: 'road-winter-uncle', no: 'road-winter-uncle' },
    news: { yes: 'Three bears had breakfast. They think it is spring.', no: 'Three bears have a hut now. They wipe their feet.' },
  },
  'road-winter-cream': {
    who: 'gaston', look: { item: 'roadSoup' }, words: 'A small cold boy blew on my pea soup, and now it is ice cream! With ham! May he work for me?',
    thanks: 'He starts today. The whole queue has put on scarves.', sorry: 'Then I must chew my soup alone.',
    change: { gold: 40, bread: -3 }, changeIfRefused: { bread: 3 }, after: 4, then: { yes: 'road-winter-hide', no: 'road-winter-hide' },
    news: { yes: 'Pea ice cream with ham is sold out. Nobody knows why.', no: 'A small cold boy has blown on four soups today.' },
  },
  'road-winter-uncle': {
    who: 'frost', mark: 'whoosh', words: 'My little boy ran away, and his first snow is on YOUR shoe! So you are his uncle now, yes?',
    thanks: 'Good. An uncle gets one snowball a day. In the neck.', sorry: 'Then I take the shoe. It belongs to the family.',
    change: { gold: 30, people: 1 }, changeIfRefused: { gold: -10, people: 2 }, after: 6, then: { yes: 'road-winter-stay', no: 'road-winter-wait' },
    news: { yes: 'The king has a nephew. He is small, and he drips.', no: 'The Big Winter has a shoe. The king walks in circles.' },
  },
  'road-winter-hide': {
    who: 'frost', mark: 'whoosh', words: 'I am the Big Winter, and my little boy ran away. He is cold and this small. Is he here?',
    thanks: 'THERE you are! Under the throne! Is that pea soup?', sorry: 'Strange. Your throne just sneezed. Then I will wait.',
    change: { gold: 20, people: 2 }, changeIfRefused: { wood: -2 }, after: 6, then: { yes: 'road-winter-stay', no: 'road-winter-wait' },
    news: { yes: 'The Big Winter hugged her son. It went CRACK.', no: 'The Big Winter took a chair. The chair is blue now.' },
  },
  'road-winter-wait': {
    who: 'basil', look: { item: 'roadSoup' }, words: 'The Big Winter waits for her boy in my kitchen. My soup went CLONK! Shall I make her tea?',
    thanks: 'She melted a little. She ran away once too, she says.', sorry: 'Then they go home. He waved with his only mitten.',
    change: { bread: -2, people: 4 }, changeIfRefused: { gold: 20 }, after: 4, then: { yes: 'road-winter-stay', no: 'road-winter-letter' },
    news: { yes: 'The Big Winter drank hot tea. The kitchen is a pond.', no: 'Little Winter went home. He looked back nine times.' },
  },
  'road-winter-stay': {
    who: 'winter', mark: 'shimmer', words: 'Mum says that I may do this winter all alone! May I do it here? I will snow very softly.',
    comesBack: 'I snowed next door, but the king there shouts at every flake! May I snow here, please?',
    thanks: 'Hooray! Mum has gone for a swim. The sea went CLONK.', sorry: 'Then I snow next door. They have a bigger hill.',
    change: { gold: 70, people: 5, wood: -3 }, after: 5, isLast: true, fact: { yes: 'snow-outside' },
    news: { yes: 'Little Winter stays. Please give your roof a hat.', no: 'It snows next door. A small boy looks over the wall.' },
  },
  'road-winter-letter': {
    who: 'calla', look: { item: 'roadSnowLetter' }, words: 'A letter from Little Winter! He wrote it in snow, and it drips. Shall I read it, quickly?',
    thanks: '"Dear king, next year I will..." Oh. That was the end.', sorry: 'Then we drink it. It tastes like... he misses you.',
    change: { gold: 50, wood: 6 }, changeIfRefused: { gold: 30, wood: 4, people: 5 }, after: 6, isLast: true,
    news: { yes: 'The king got a letter and hung it up to dry.', no: 'The king drank a letter. His nose was red all day.' },
  },

  // ---- the map in four pieces
  'road-map': {
    who: 'eudora', mark: 'shipbell', once: true, needs: 'harbour-open', givesItem: true,
    words: 'We four sailors do not talk. Who took the last biscuit? It was ME! Quick, will you eat it?',
    thanks: 'CRUNCH! Was that the biscuit or your tooth? Not a word!', sorry: 'Then back into my sock. It has been there for years.',
    change: { bread: 1, people: 2 }, then: { yes: 'road-map-knee', no: 'road-map-x' },
    news: { yes: 'The king ate a very old biscuit. He says he did not.', no: 'An old cook walks past. One of her socks crunches.' },
  },
  'road-map-knee': {
    who: 'barnaby', look: { item: 'roadMapPiece' }, words: 'We four cut a treasure map in four, but I do not talk to Nemo! Will you ask how his knee is?',
    thanks: 'It hurts when it rains? Mine, too! Do not tell him.', sorry: 'Then I must worry about his knee in secret.',
    change: { people: 2 }, changeIfRefused: { gold: 20 }, after: 4, then: { yes: 'road-map-crumb', no: 'road-map-crumb' },
    news: { yes: 'The king sent a royal letter. It says: "How is the knee?"', no: 'A captain knits a knee warmer. He will not say why.' },
  },
  'road-map-x': {
    who: 'nemo', look: { item: 'roadMapPiece' }, words: 'My quarter of our treasure map shows only water! May I draw a cross on it myself?',
    thanks: 'There! Now I only need an island under it.', sorry: 'Then I sail around on it. It is very wet paper.',
    change: { wood: -1, gold: 20 }, changeIfRefused: { bread: 4 }, after: 4, then: { yes: 'road-map-sock', no: 'road-map-sock' },
    news: { yes: 'Old Nemo looks for an island that fits his map.', no: 'Old Nemo has a map of water. It is quite exact.' },
  },
  'road-map-crumb': {
    who: 'scarlet', look: { item: 'roadMapPiece' }, words: 'I trust nobody with my piece of the map! What is that in your beard? A VERY old crumb?',
    thanks: 'Our biscuit! It was YOU! Come, all of you! We are angry!', sorry: 'Then comb it, quick! Nemo smells crumbs from far away.',
    change: { bread: 1, people: 2 }, changeIfRefused: { people: 2 }, after: 5, then: { yes: 'road-map-bottle', no: 'road-map-holes' },
    news: { yes: 'Four sailors talk again. They all shout at the king.', no: 'The king has combed his beard. He never does that.' },
  },
  'road-map-sock': {
    who: 'eudora', words: 'I cannot sleep, Your Majesty. My sock crunches! May I show the others the biscuit, and cry?',
    thanks: 'We broke it in four, with a hammer. It tasted of sock.', sorry: 'Then I walk on it for ever. Crunch. Crunch. Crunch.',
    change: { people: 3, bread: -1 }, changeIfRefused: { people: 2 }, after: 5, then: { yes: 'road-map-bottle', no: 'road-map-holes' },
    news: { yes: 'Four old friends share a biscuit. And a dentist.', no: 'Crunch, crunch. The town cannot sleep either.' },
  },
  'road-map-holes': {
    who: 'marla', look: { item: 'roadMapPiece' }, words: 'Four sailors with four bits of a map bought four spades from me! Shall I sell them glue?',
    thanks: 'Glued! Now all four hold the map, and nobody can let go.', sorry: 'Then they dig on, back to back. I have more spades!',
    change: { gold: 20 }, changeIfRefused: { wood: 5 }, after: 4, then: { yes: 'road-map-bottle', no: 'road-map-bottle' },
    news: { yes: 'Four sailors stick to one map, and to each other.', no: 'Four holes became one hole. Four sailors said hello.' },
  },
  'road-map-bottle': {
    who: 'barnaby', mark: 'chest', words: 'The treasure is a ship in a huge bottle, and somebody waves at us! May we bring it to you?',
    comesBack: 'The crew in the bottle put up a sign: "Bored." May we bring the ship to you now, please?',
    thanks: 'Slowly! When we turn it, they all fall out of bed.', sorry: 'Then it stays on the beach. They wave at every gull.',
    change: { wood: -3, gold: 30, people: 3 }, after: 5, fact: { yes: 'ship-in-bottle' }, then: { yes: 'road-map-cork' },
    news: { yes: 'A ship arrived. It never left its bottle.', no: 'A crab knocked at a bottle. Somebody opened a window.' },
  },
  'road-map-cork': {
    who: 'halfpint', mark: 'shipbell', words: 'A hundred years in here, no wind, and somebody ate our last biscuit! Will you pull the cork?',
    thanks: 'Fresh air! Ugh! It smells of cow! Quick, cork back in!', sorry: 'Good! I only asked to be polite. It is dry in here.',
    change: { gold: 60, wood: 6 }, changeIfRefused: { gold: 50, people: 4 }, after: 6, isLast: true,
    news: { yes: 'The cork came out for a minute. A cow looked in.', no: 'A ship sails nowhere, and all on board are happy.' },
  },

  // ---- the rainbow that got stuck
  'road-rainbow': {
    who: 'dugg', mark: 'shimmer', once: true, words: 'A rainbow is stuck on your tower! I pulled at it, and it went BOING. Shall I pull harder?',
    thanks: 'BOING! I was on the roof. Now I am here. Hello!', sorry: 'Then I hang my socks on it. They dry in seven colours.',
    change: { people: 3, gold: -5 }, changeIfRefused: { people: 2 }, fact: { yes: 'rainbow-outside', no: 'rainbow-outside' },
    then: { yes: 'road-rainbow-slide', no: 'road-rainbow-slide' },
    news: { yes: 'A rainbow is stuck on the castle. Now it has a knot.', no: 'A rainbow is stuck on the castle. It wears socks.' },
  },
  'road-rainbow-slide': {
    who: 'pepita', mark: 'duck-ask', words: 'We slide down your rainbow, right into the duck pond! Will you slide, too? Take the green!',
    thanks: 'WHEEEE! Splash! Your crown swims! A duck wants it.', sorry: 'Then I slide twice, once for you. You were very fast!',
    change: { people: 4, gold: -5 }, changeIfRefused: { gold: 10, people: 2 }, after: 4, then: { yes: 'road-rainbow-thief', no: 'road-rainbow-cow' },
    news: { yes: 'The king slid down a rainbow. He says it was work.', no: 'Forty children are striped now. They will not wash.' },
  },
  'road-rainbow-thief': {
    who: 'smudge', look: { id: 'road-smudge-yellow', capColor: 'gold', item: 'roadYellowBrush' },
    words: 'The green of your rainbow is gone, and they all look at ME! May the guards search my beard?',
    thanks: 'Red, blue, a brush and my lunch. But no green! Ha!', sorry: 'Thank you! I only took the yellow. I mean: good day!',
    change: { people: 2, gold: 5 }, changeIfRefused: { gold: 20 }, after: 5, then: { yes: 'road-rainbow-seat', no: 'road-rainbow-seat' },
    news: { yes: 'The guards found a brush, two eggs and a sparrow.', no: 'Who has the green? The frogs swear it was not them.' },
  },
  'road-rainbow-cow': {
    who: 'smudge', mark: 'cow-ask', look: { id: 'road-smudge-cow', item: 'roadMeadow' },
    words: 'I stole the green of your rainbow for this meadow, and a cow ate it! May I take the blue?',
    thanks: 'Now I paint the sea. Please keep your whales away.', sorry: 'Then I paint the cow. She is green by now, anyway.',
    change: { gold: 40, bread: -3 }, changeIfRefused: { bread: 4 }, after: 5, then: { yes: 'road-rainbow-back', no: 'road-rainbow-back' },
    news: { yes: 'A cow is green. She eats only the best paintings.', no: 'A green cow lies in the grass. Nobody can find her.' },
  },
  'road-rainbow-seat': {
    who: 'nimbus', mark: 'whoosh', words: 'That rainbow fell off our washing line, and its green is gone! Would you turn around, sire?',
    thanks: 'There! On the seat of your robe! You took the green!', sorry: 'You sit very still, sire. And why is the throne green?',
    change: { gold: 30 }, changeIfRefused: { people: 2 }, after: 6, then: { yes: 'road-rainbow-pot', no: 'road-rainbow-clouds' },
    news: { yes: 'The green was on the king. He had sat on it.', no: 'The king did not stand up all day. We all know why.' },
  },
  'road-rainbow-back': {
    who: 'nimbus', mark: 'whoosh', words: 'That rainbow fell off our washing line, and your cow wears its green! May we have both back?',
    thanks: 'We pulled and pulled! Your castle came up a bit.', sorry: 'Then it rains on your picnics. We have a long list.',
    change: { wood: -2, people: 3 }, changeIfRefused: { bread: -2 }, after: 6, then: { yes: 'road-rainbow-pot', no: 'road-rainbow-clouds' },
    news: { yes: 'The clouds could lift the castle, but not the cow.', no: 'It rained on one sandwich all day.' },
  },
  'road-rainbow-clouds': {
    who: 'eulalia', words: 'The clouds are not cross, dear. They queue in my bedroom for the rainbow! May they slide?',
    thanks: 'WHEEE! Take a hat, dear. Now it rains from the side.', sorry: 'Then they push in. I cannot see my own tea, dear.',
    change: { bread: 8, wood: 8 }, changeIfRefused: { people: 2, bread: -1 }, after: 4, isLast: true, then: { no: 'road-rainbow-pot' },
    news: { yes: 'The clouds were only jealous. Now they slide until supper.', no: 'There is fog in town. It waits for its turn.' },
  },
  'road-rainbow-pot': {
    who: 'pepita', mark: 'duck-ask', look: { id: 'road-pepita-pot', hat: null, item: 'roadGoldPot' },
    words: 'The rainbow ends in a pot of gold, really! But my duck sits on it. May I ask her to get up?',
    thanks: 'She got up for a bun and a bath! She is a clever duck.', sorry: 'Then she hatches it. Soon we will have little coins!',
    change: { gold: 90, people: 3, bread: -1 }, changeIfRefused: { gold: 50, people: 5 }, after: 6, isLast: true,
    news: { yes: 'A duck sold a pot of gold for one bun. She is happy.', no: 'A duck sits on gold. The first coin has a beak.' },
  },
};
Object.assign(CHAPTERS, ROAD_CHAPTERS);
SAGA_OPENERS.push('road-train', 'road-winter', 'road-map', 'road-rainbow');
