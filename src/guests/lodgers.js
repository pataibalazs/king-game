// Twenty-four guests who belong to the newer places: the market, the town square with its buildings, the garden, the
// stable, the cellar, the trophy room, the neighbours, a season and the decrees. "needs" is the fact of their place, so
// nobody comes before it is there. Whoever is waiting for a place comes soon after it has opened.
CHANCE_WEIGHTS.soon = 60;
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
    d: P.brown[3], D: P.brown[2], t: P.teal[3], T: P.teal[2], h: P.teal[1],
    l: P.leaf[3], L: P.leaf[4], z: P.leaf[2], Z: P.leaf[1],
    s: P.stone[3], S: P.stone[4], x: P.stone[2], H: P.stone[1],
    f: P.plaster[3], F: P.plaster[4], A: P.plaster[2], V: P.purple[3], U: P.purple[2], Q: P.purple[4],
  };

  // Rows of letters. 0-4 is the ramp of the creature, X/e a tall eye (the upper square closes), u the mouth.
  const art = (layer, pose, rows, ramp, left, top, extra = {}) => {
    const own = { 0: ramp[0], 1: ramp[1], 2: ramp[2], 3: ramp[3], 4: ramp[4] };
    const face = { X: pose.eyesClosed ? extra.lid ?? ramp[3] : OUTLINE, e: OUTLINE, u: pose.mouthOpen ? MOUTH : extra.lips ?? ramp[1] };
    layer.map(rows, { ...INK, ...own, ...face, ...extra }, left, top);
  };

  // A ball with clean bands of colour, lit from the top left.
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

  // How far something swings while somebody walks.
  const swingOf = ({ legs }) => ({ stride: 1, pass: -1 }[legs] || 0);

  // Two legs with shoes. The far one is darker and is lifted for a moment.
  const walk = (layer, pose, [farX, nearX], top, width, ramp, shoe) => {
    const step = swingOf(pose);
    [[farX, 1, 1], [nearX, 2, 0]].forEach(([x, tone, isNear]) => {
      const left = x + (isNear ? step : -step);
      const bottom = pose.legs === 'pass' && isNear ? FLOOR - 1 : FLOOR;
      layer.rect(left, top, width, bottom - top + 1, ramp[tone]);
      layer.rect(left, bottom - 1, width + 2, 2, shoe[tone]);
    });
  };

  // ================================================================ the market
  Object.assign(HATS, {
    // Half a straw hat, cut from the top to the brim.
    lodgerHalfHat(brush) {
      brushRows(brush, ['.....fffF', '...ffffnF', '...fffNnF', '...fffNnF', '...rrrrRF', '...RRRRRF', 'ffffffNnF', '.NNNNNNmA'], INK, -4, -5);
    },
  });
  Object.assign(ITEMS, {
    lodgerHalfUmbrella: rowsItem(12, -7, INK, [
      'N.........', 'Npp.......', 'NppppP....', 'NppPpppP..', 'NppPppPpP.', 'NppPppPppP', 'NppPppPppPP', 'NP.pP.pP.PP', 'N..p..p...p', 'N', 'N', 'N', 'N', 'N', 'N', 'N', 'N', 'N', 'N', 'N', 'N', 'N', 'N.N', 'NN',
    ]),
  });
  // Half a chair on her back, with one and a half legs.
  const halfChair = (brush) => brushRows(brush, ['nN.....', 'nNnnnnF', 'nN....F', 'nNnnnnF', 'nN....F', 'nNnnnnF', 'nN....F', 'nNNNNNF', 'mMMMMMF', 'mM....', 'mM....', 'mM....'], INK, -9, 5);
  const twoHalves = (brush) => {
    brush(6, 10, 4, 6, P.gold[3]);
    brush(6, 10, 4, 1, P.gold[4]);
    brush(6, 16, 5, 6, P.gold[2]);
    brush(6, 10, 1, 12, W); // the seam
  };
  addGuest('townsfolk', {
    name: 'Penelope Halfprice', needs: 'market-open', voice: { voice: 'henny', tone: 0.1 },
    look: { hair: 'orange', style: 'braids', top: 'purple', skirt: 'purple', front: twoHalves, back: halfChair, hat: 'lodgerHalfHat', item: 'lodgerHalfUmbrella' },
    quest: { words: 'Half a hat, half a chair, half an umbrella! All for half the price! Will you buy some?', thanks: 'Here is half a thank you. The other half is extra.', sorry: 'Then I am half sad. The other half is fine.', change: { gold: -2, wood: 4 } },
    story: `series | 3 | plain | soon
      I sell half a bridge now! It goes to the middle of the river. Shall I put it up for you? | Very good for people who change their mind! | Then I put it next to my half river. | g-4 b2 p3
      Another stall sells all my other halves! Will you haggle with those people? Be half as nice! | Good! Half a smile, and then a very long look. | Then we both stay half rich. It is a pity. | b3
      I met the man with the other halves. He has half a ring! May we marry in your hall? | One hat! One chair! One very dry umbrella! | Then we are half married. He is the left half. | b-6 p7`,
    leads: [null, null, { errand: 'halves' }, { news: { yes: 'Two halves got married. The cake was whole for a minute.' } }],
  });

  const scale = (layer, pose) => {
    const { gold, blue } = P;
    const tilt = pose.mouthOpen ? 1 : swingOf(pose) * 2;
    walk(layer, pose, [20, 25], 43, 3, blue, P.black);
    [[-1, 10, tilt], [1, 38, -tilt]].forEach(([, x, sink]) => {
      const y = 33 + sink;
      layer.line(x, 20 + sink, x - 4, y, gold[1]);
      layer.line(x, 20 + sink, x + 4, y, gold[1]);
      layer.map(['4333333321', '.33332221.', '..222211..'], gold, x - 5, y);
    });
    layer.map(['...nnn...', '.nNnNnN..', 'nNNNNNNm.', 'NNNNNNmm.'], INK, 6, 29 + tilt); // a loaf
    layer.map(['....z.', '..VVl.', '.VQVVU', '.VVVVU', '..UUU.'], INK, 35, 28 - tilt); // a plum
    layer.line(10, 19 + tilt, 38, 19 - tilt, gold[4]);
    layer.line(10, 20 + tilt, 38, 20 - tilt, gold[2]);
    [10, 38].forEach((x, i) => layer.rect(x - 1, 18 + (i ? -tilt : tilt), 3, 3, gold[3]));
    layer.shape([[20, 28], [28, 28], [30, 44], [18, 44]], blue, 0.02);
    layer.rect(23, 32, 2, 2, gold[4]);
    layer.rect(23, 37, 2, 2, gold[4]);
    ball(layer, 24, 21, 8, 8.5, gold, 0.1);
    layer.rect(23, 10, 2, 3, gold[2]);
    layer.rect(22, 9, 4, 2, gold[4]);
    art(layer, pose, ['.WW...WW.', '.WX...WX.', '.We...We.', '.........', '..q...q..', 'qqqqqqqqq', '.qq.u.qq.'], gold, 21, 17, { lid: gold[2], lips: gold[2], q: P.brown[1] });
  };
  LOWER_FEET['justus-evenpan'] = 43;
  addGuest('wonders', {
    name: 'Justus Evenpan', needs: 'market-open', look: { animal: scale }, voice: { voice: 'woody', tone: -0.3, mark: 'coin2' },
    quest: { words: 'I am the market scale. I weigh pigs all day, and nobody ever weighs me! Will you lift me?', thanks: 'More than a pig? Less? No! Do not say it aloud.', sorry: 'I understand. I look heavy. It is only the arms.', change: { bread: 3, gold: 1 } },
    story: `series | 3 | odd | soon
      My left pan does not speak to my right pan. It was about a plum! Will you talk to them? | They share the plum now. I have the stone. | Then I lean to one side. People think I am sly. | b-2 g4
      The baker says a loaf weighs a third of a Justus. A third of ME! May that be the law? | You are four Justus and a half, by the way. | Then I am only a man without a measure. | b5 p-1
      They made me a scale of my own, so I can weigh myself every morning! May it stand here? | It says I weigh one Justus. What a relief! | Then I guess again. I guess two pigs. | w-2 g5`,
    leads: [null, null, { news: { yes: 'A loaf weighs a third of a Justus now. It is the law.' } }, null],
  });

  // ================================================================ the buildings of the town square
  // A small wind with a tie. The hat never quite sits on it.
  const breeze = (layer, pose) => {
    const air = [P.blue[1], P.blue[3], P.blue[4], '#c9ecfa', W];
    const step = swingOf(pose);
    [[4, 30, 5], [7, 36, 6], [3, 41, 4]].forEach(([x, y, long], i) => layer.rect(x + (i === 1 ? -step : step), y, long, 1, air[2]));
    ball(layer, 9 + step, 47, 6, 2.2, air);
    ball(layer, 15 + step, 45, 7, 3.6, air);
    ball(layer, 21, 41, 8, 6, air);
    ball(layer, 24, 29, 11, 10, air, 0.06);
    art(layer, pose, ['....1111....', '..11....11..', '.1..1111..1.', '.1.1....1.1.', '1..1.11.1.1.', '1..1..1.1.1.', '.1..11..1...', '..1....1....', '...1111.....'], air, 14, 23);
    art(layer, pose, ['WWWW.WWWW', 'WWXX.WXXW', 'WWee.WeeW', '.WW...WW.', '.........', 'pp..uu.pp', '....uu...'], air, 24, 24, { lid: air[3], lips: P.blue[2] });
    if (pose.mouthOpen) [[36, 28, 4], [37, 31, 6], [36, 34, 4]].forEach(([x, y, long]) => layer.rect(x, y, long, 1, air[2]));
    layer.map(['.WqW.', '.RrR.', '..r..', '.Rrr.', '.Rrr.', '.Rrrr', '..Rr.', '...r.'], INK, 24, 37);
    layer.map(['...MMMM..', '..mm..mm.', 'mmmmmmmmm', 'mNNNNNNNM', 'mNNYYNNNM', 'mNNNNNNNM', 'MMMMMMMMM'], INK, 31, 41 - (pose.legs === 'pass' ? 1 : 0));
    layer.map(['....KKKK.', '...KjjjKK', '...KjKKKK', '...rrrrrr', 'KKKKKKKKKKK', '.KKKKKKKKK'], INK, 17 - step, pose.mouthOpen ? 10 : 12);
  };
  LOWER_FEET['barry-lightbreeze'] = 41;
  addGuest('wonders', {
    name: 'Barry Lightbreeze', needs: 'built-windmill', look: { animal: breeze }, voice: { voice: 'shape', tone: 4, mark: 'whoosh' },
    quest: { words: 'Fff! I am the wind at your mill, from nine to five. May I practise on the hats in here?', thanks: 'Fffff! One is on the roof. My best one so far!', sorry: 'Fine. I go home and blow on my soup.', change: { bread: 5, gold: -1 } },
    story: `series | 3 | plain | soon
      I blow all day, and the FLOUR gets the praise! May I have one day off to be nothing? | Ahh. Listen to that. That is me, not doing it. | Then I go on. Fff. Fff. Fff. With a long face. | b-2 p3
      A big storm has a job for me. I could throw trees! Or shall I stay small, here with you? | I stay! Small, but with my own hook for my tie. | Then I will be HUGE! Hold on to your crown! | b7 p2`,
    leads: [null, null, { answers: { yes: 'Stay!', no: 'Go, be big!' }, then: { no: 'lodger-barry-storm' }, news: { yes: 'The wind at the mill has his own hook now. For his tie.', no: 'A small wind left with a briefcase. The mill is sad.' } }],
  });

  // The curtain of the theatre. When she speaks, she opens.
  const curtain = (layer, pose) => {
    const { red, gold, black } = P;
    const step = swingOf(pose);
    const opens = pose.mouthOpen ? 4 : 0;
    [[17 - step, 1], [27 + step, 2]].forEach(([x, tone]) => { layer.rect(x, 47, 3, 2, P.skin[tone + 1]); layer.rect(x, 49, 6, 1, gold[tone]); });
    layer.rect(12, 20, 25, 27, black[0]);
    if (opens) layer.map(['..Y..', 'YYYYY', '.YYY.', '.Y.Y.'], INK, 22, 37);
    const folds = [2, 3, 3, 2, 1, 2, 3, 2, 1, 2, 2, 1];
    for (let y = 20; y < 48; y += 1) {
      const gap = y < 28 ? 0 : Math.round(opens * Math.min(1, (y - 28) / 5));
      const flare = y > 40 ? Math.floor((y - 40) / 3) : 0;
      for (let i = 0; i < 12; i += 1) {
        const pinch = y > 27 ? gap * (1 - i / 14) : 0;
        layer.dot(24 - i - Math.round(pinch) - (i > 9 ? flare : 0), y, red[folds[i]]);
        layer.dot(25 + i + Math.round(pinch) + (i > 9 ? flare : 0), y, red[Math.max(0, folds[i] - (i > 6 ? 1 : 0))]);
      }
    }
    [[10, 38], [35, 38]].forEach(([x, y]) => layer.map(['yyyyy', 'gggGg', '..y..', '..g..', '.yYg.', '.ygg.', '.y.g.'], INK, x, y));
    layer.map([
      '......yYy...yYy...yYy......', '..yYYYYYYYYYYYYYYYYYYYYYy..', '.yYggggggggggggggggggggggG.', '.yrrrrRrrrrRrrrrRrrrrRrrRG.', '.yrrrrRrrrrRrrrrRrrrrRrrRG.', '.yRrrRRRrrRRRrrRRRrrRRRrRG.', '..yyyG.yyyG.yyyG.yyyG.yyG..', '...y....y....y....y....y...',
    ], INK, 11, 14);
    art(layer, pose, ['k..k..k...k..k..k', '.UUUUU.....UUUUU.', '.WWXXW.....WWXXW.', '.WWeeW.....WWeeW.', '..WWW.......WWW..'], red, 17, 22, { lid: P.purple[3] });
    if (!opens) layer.map(['.qq.qq.', 'qpqqqpq', '.qqqqq.', '..qqq..'], INK, 22, 30);
  };
  addGuest('wonders', {
    name: 'Ramona Redvelvet', needs: 'built-theatre', look: { animal: curtain }, voice: { voice: 'lilac', tone: -3.6 },
    quest: { words: 'They clap when I open, darling! Nobody claps for the actors. May I have the main part?', thanks: 'I shall open. And then, darling, I shall close!', sorry: 'Then I stay shut. Guess what happens in the play!', change: { gold: 5, people: -1 } },
    story: `series | 4 | odd | soon
      I played the queen and fell on top of the king. He may still be under me. Shall we look? | There he is! And two hats. And a small orchestra. | He has been so quiet. A true artist! | p4 g-1
      They want a love scene on a balcony, darling. You have a balcony! May we have it tonight? | I shall hang from it and sigh. Bring everybody! | Then we use a ladder. Love finds a way, darling. | g6 w-2
      A little bath curtain wants to be like me. She has ducks on her! Shall I teach her, darling? | Lesson one: never open for free. Never, darling! | Then she only opens for wet people. | g-2 p4`,
    leads: [null, null, { news: { yes: 'The balcony was in a play. It got flowers.' } }, null],
  });

  // Somebody has cut him out of his page, so he has a white edge and is as thin as paper.
  const villain = (layer, pose) => {
    const step = swingOf(pose);
    const { black } = P;
    const drawInk = (part) => {
      [[19 - step, black[0]], [27 + step, black[1]]].forEach(([x, color]) => {
        part.rect(x, 43, 2, 5, color);
        part.rect(x, 47, 5, 2, color);
      });
      const rows = [
        '..........1111111...........', '..........1331111...........', '..........1331111...........', '..........1331111...........', '..........1331111...........', '..........1311111...........', '..........vvvvvvv...........',
        '.......11111111111111.......', '.........WWWWWWWWW..........', '.........11WWWWW11..........', '.........WW11W11WW..........', '.......1.WWWWWWWWWW.1.......', '......1..WWXWWWXWWW..1......', '......1..WWeWWWeWWWv.1......', '......11.111WWW111W.11......', '.......1111111111111.......',
        '........11.WWWWWW.1.........', '...........WWuuuW...........', '....1......WWWWWW......1....', '....11......11WW......11....', '....1311...11111....1131....', '....13331111WWW1111113331...', '...13131311311W1131131313...', '...13133113311W11331133131..', '..1313313113111131133133131.',
        '..13313313113W1113113313331.', '.133133131131111311331331331', '.133133131131W11311331331331', '133133131113111131113313313.', '133133131113111131113313313.', '1331.13311131111311133.1331.', '.11...131.1311113.1131..11..', '.1.....1...11111...11....1..',
      ];
      art(part, pose, rows, [black[0], black[1], black[2], black[3], black[4]], 10, 13, { lid: W, lips: OUTLINE });
    };
    layer.outlined(drawInk, '#ffffff');
    layer.map(['.r.', '.r.', '.rr', '..r', '.rr', 'rr.', 'rRr'], INK, 34, 42); // the bookmark is caught on his foot
  };
  LOWER_FEET['dreadmore-of-page-nine'] = 44;
  addGuest('tales', {
    name: 'Dreadmore of Page Nine', needs: 'built-library', look: { animal: villain }, voice: { voice: 'quill', tone: -5.5, mark: 'card' },
    quest: { words: 'Ha! I fell out of your library. My book ends on page eight now! Will you hide me here?', thanks: 'Excellent! Behind this candle. I am very flat.', sorry: 'Curses! I turn sideways. Where did I go? Ha!', change: { people: 3, bread: -1 } },
    story: `series | 4 | odd | soon
      Ha! I tied your guard to a chair! He said thank you. He WANTED to sit. Am I still evil? | Ha ha ha! Hem. Thank you. That felt good. | Curses. Then I tie my shoes. To each other! | g4 p-1
      Ha! I stole all the buttons in town! Then I sewed them on again. Tighter! May I go on? | Tremble! Your coat will never open again! | Then I steal nothing! Everybody still has it! Ha! | g3 p3
      The lady in my book is bored. She tied HERSELF to the rails! Shall I go home to page nine? | Left column, at the top. Read me LOUDLY! | Then I stay, and frown at your soup. Ha! | g6 p2`,
    leads: [null, null, null, { news: { yes: 'The book has a bad man again. Everybody reads it.' } }],
  });

  // The soap gets smaller with every visit. In the end all the small rests are pressed together.
  const soap = ({ width, height, ramps, hasFoam }) => (layer, pose) => {
    const step = swingOf(pose);
    const bottom = 45;
    const left = 24 - Math.floor(width / 2);
    const top = bottom - height;
    const main = ramps[0];
    [[left + 2 - step, 1], [left + width - 5 + step, 2]].forEach(([x, tone]) => { layer.rect(x, bottom, 2, 4, main[tone]); layer.rect(x, 49, 4, 1, main[tone]); });
    for (let y = 0; y < height; y += 1) {
      const inset = Math.max(0, 3 - y, 3 - (height - 1 - y));
      const ramp = ramps[Math.floor((y / height) * ramps.length)];
      layer.rect(left + inset, top + y, width - inset * 2, 1, ramp[3]);
      layer.rect(left + inset, top + y, 2, 1, ramp[4]);
      layer.rect(left + width - inset - 3, top + y, 3, 1, ramp[2]);
    }
    layer.rect(left + 3, top, width - 6, 1, main[4]);
    layer.rect(left + 3, bottom - 1, width - 6, 1, ramps.at(-1)[1]);
    const eyeY = top + Math.floor(height * 0.32);
    const eyeX = left + Math.floor(width * 0.42);
    const gap = Math.max(4, Math.floor(width * 0.26));
    [eyeX, eyeX + gap].forEach((x) => { layer.rect(x, eyeY, 2, 1, pose.eyesClosed ? main[2] : OUTLINE); layer.rect(x, eyeY + 1, 2, 2, OUTLINE); if (!pose.eyesClosed) layer.dot(x, eyeY, W); });
    layer.rect(eyeX + 1, eyeY + 5, gap, pose.mouthOpen ? 3 : 1, pose.mouthOpen ? MOUTH : main[1]);
    [eyeX - 3, eyeX + gap + 3].forEach((x) => layer.rect(x, eyeY + 4, 2, 1, main[2]));
    if (width > 20) {
      const crown = ['c.c.c', 'ccccc', 'ccccc'];
      const crownX = left + Math.floor(width / 2) - 3;
      layer.map(crown, { c: main[2] }, crownX, top + height - (ramps.length > 1 ? 7 : 6));
      layer.map(crown, { c: ramps.at(-1)[4] }, crownX, top + height - (ramps.length > 1 ? 6 : 5));
    }
    if (!hasFoam) return;
    [[left + 3, top - 1, 4], [left + 9, top - 3, 5], [left + width - 9, top - 2, 5], [left + width - 4, top, 3]].forEach(([x, y, r]) => ball(layer, x, y, r, r * 0.85, P.white, 0.2));
    layer.rect(left + 6, top - 9, 3, 3, P.blue[4]); // two bubbles that go their own way
    layer.dot(left + 6, top - 9, W);
    const lift = pose.mouthOpen ? -2 : step;
    layer.rect(left + width, bottom - 9, 4, 2, main[2]); // a brush for backs
    layer.map(['wWwWw', 'wWwWw', 'nNNNm', '.nNm.', '..n..', '..n..', '..n..', '..n..', '..n..', '..N..', '..N..'], INK, left + width + 1, bottom - 18 + lift);
  };
  const ROSE = [P.pink[0], P.pink[1], P.pink[2], P.pink[3], P.pink[4]];
  LOWER_FEET['savonia-slipaway'] = 46;
  LOWER_FEET['savonia-smaller'] = 46;
  LOWER_FEET['savonia-tiny'] = 46;
  LOWER_FEET['savonia-again'] = 46;
  addGuest('wonders', {
    name: 'Savonia Slipaway', needs: 'built-bathhouse', look: { animal: soap({ width: 26, height: 24, ramps: [ROSE], hasFoam: true }) }, voice: { voice: 'fish', tone: 7 },
    quest: { words: 'I am the soap of the bathhouse. Everybody holds me, and then I slip! Will you hold tight?', thanks: 'Whoops! That was my longest hug since Monday.', sorry: 'Very wise. The last man is still sliding.', change: { people: 3, gold: -1 } },
    story: `series | 3 | plain | soon
      When people get clean, I get smaller. It is worth it! May I wash the whole street today? | Behind every ear! I found two peas and a coin. | Then I do one knee. Very, very well. | p4 g-1
      Down here! I am nearly gone, and one small boy is still dirty. Shall I do his ears, too? | There was a carrot in the left one! It has leaves! | Then he stays grey. It is a nice grey. | p3 b3
      They pressed all my rests together! I am four soaps now, and we all talk. May we begin? | Whoops! Whoops! Whoops! And whoops! | Then we argue about who smells best. | p5 g-2`,
    leads: [
      null,
      { look: { id: 'savonia-smaller', animal: soap({ width: 18, height: 15, ramps: [ROSE], hasFoam: true }) } },
      { look: { id: 'savonia-tiny', animal: soap({ width: 12, height: 9, ramps: [ROSE] }) } },
      { look: { id: 'savonia-again', animal: soap({ width: 24, height: 26, ramps: [ROSE, P.gold, P.green, P.blue], hasFoam: true }) }, news: { yes: 'Four soaps live in one soap. The bathhouse is very loud.' } },
    ],
  });

  const chimney = (layer, pose) => {
    const { red, stone, white, green } = P;
    const step = swingOf(pose);
    walk(layer, pose, [18, 27], 43, 4, red, P.black);
    const puff = pose.mouthOpen ? 2 : 0;
    [[17 - puff, 11 - puff, 4], [12 - puff + step, 15, 3]].forEach(([x, y, r]) => ball(layer, x, y, r + puff / 2, r * 0.8 + puff / 2, [white[0], white[0], white[1], white[2], white[3]]));
    [[17, 14], [26, 16]].forEach(([x, y]) => { layer.rect(x, y, 6, 20 - y, P.roof[2]); layer.rect(x, y, 2, 20 - y, P.roof[3]); layer.rect(x - 1, y, 8, 2, P.roof[3]); });
    layer.rect(13, 19, 23, 3, stone[3]);
    layer.rect(13, 19, 23, 1, stone[4]);
    layer.rect(15, 22, 19, 23, red[2]);
    for (let row = 0; row < 8; row += 1) {
      const y = 22 + row * 3;
      layer.rect(15, y + 2, 19, 1, red[1]);
      for (let x = 15 + (row % 2) * 3; x < 34; x += 6) layer.rect(x, y, 1, 2, red[1]);
      layer.rect(16 + ((row * 5) % 14), y, 3, 1, red[3]);
    }
    layer.rect(31, 22, 3, 23, red[1]);
    art(layer, pose, ['WWWWW..WWWWW', 'WWXXW..WWXXW', 'WWeeW..WWeeW', '.jjj....jjj.'], red, 20, 24, { lid: red[3] });
    layer.map(['.rrr', 'rRrr', 'rrrr', '.rr.'], { r: P.pink[3], R: W }, 25, 28); // the nose of a cold
    layer.rect(24, 33, 5, pose.mouthOpen ? 3 : 1, pose.mouthOpen ? MOUTH : OUTLINE);
    layer.map(['.........R', '.......wwR', '.....wWw..', '...wWw....', '..Ww......'], INK, 28, 29); // a thermometer
    layer.rect(14, 37, 22, 4, green[3]);
    layer.rect(14, 40, 22, 1, green[2]);
    for (let x = 16; x < 36; x += 5) layer.rect(x, 37, 2, 4, green[4]);
    layer.map(['3333', '4334', '3333', '3223', '2.2.'], green, 12 - step, 40);
  };
  LOWER_FEET['winifred-flue'] = 45;
  addGuest('townsfolk', {
    name: 'Winifred Flue', needs: 'built-clinic', look: { animal: chimney }, voice: { voice: 'snuffle', tone: 5 },
    quest: { words: 'Koff! The doctor says I must stop smoking. I am a CHIMNEY! Will you have a word with him?', thanks: 'Koff! He says one small fire a day. For now.', sorry: 'Koff. Then I hold it in. Do not light anything!', change: { wood: -1, bread: 4 } },
    story: `series | 4 | plain | soon
      Koff! I must breathe fresh air by the sea. A chimney by the sea! May your ship take me? | Koff! I am at the front. They call me a steamer! | Then I open a window and think of fish. | p4 g-2
      Hush! A stork has moved in on top of me, so I may not cough! May I whisper until spring? | (Thank you. He snores. Do not tell him.) | (I will hiccup, then. That is much worse!) | p3 b-1
      I am healthy! The doctor heard nothing in me at all, only a small owl. May I smoke again? | Pfff! Oh, that is good. Bring your sausages! | Then I smoke only on birthdays. Whose is it today? | b7 w-2`,
    leads: [null, null, null, { news: { yes: 'The chimney is healthy. Everybody came with a sausage.' } }],
  });

  // A question that nobody could answer. In the end she stands up straight.
  const question = (layer, pose) => {
    const { purple } = P;
    const step = swingOf(pose);
    const up = pose.legs === 'pass' ? 2 : pose.mouthOpen ? 1 : 0;
    ball(layer, 25, 45.5, 4.5, 4.4, purple, 0.05);
    art(layer, pose, [
      '......3333333333......', '....333333333333332....', '..34433333333333333 2..', '.344333333333333333322.', '.343333333333333333322.', '34433333WWWWW3WWWWW3322', '34433333WWXXW3WWXXW3322', '3433333.WWeeW3WWeeW3222', '333332..3WWW333WWW33222', '.3332....3333333333322.', '..........33uuuu333222.', '.........333uuuu33222..', '........4433333332222..', '.......443333333222....', '.......44333333222.....', '.......4333333222......', '.......433333322.......', '.......43333322........', '.......33333222........', '........222222.........',
    ].map((row) => row.replace(' ', '3')), purple, 12 + step, 18 - up, { lips: purple[1] });
  };
  const exclamation = (layer, pose) => {
    const { green } = P;
    const up = pose.legs === 'pass' ? 2 : pose.mouthOpen ? 1 : 0;
    ball(layer, 24, 45.5, 4.5, 4.4, green, 0.05);
    art(layer, pose, [
      '...33333333...', '.443333333322.', '4433333333332 ', '44333333333322', '4433WWWWWWWWW2', '4433WWXXWWXXW2', '4433WWeeWWeeW2', '44333WWW3WWW22', '4433333333322 ', '.44333uuuu322.', '.44333uuuu322.', '.443333333322.', '..4433333322..', '..4433333322..', '..4433333322..', '...44333322...', '...44333322...', '...44333322...', '....433332....', '....433332....', '.....2222.....',
    ].map((row) => row.replace(' ', '2')), green, 17 + swingOf(pose), 17 - up, { lips: green[1] });
  };
  LOWER_FEET['big-why'] = 41;
  LOWER_FEET['big-why-straight'] = 41;
  addGuest('wonders', {
    name: 'Big Why', needs: 'built-school', look: { animal: question }, voice: { voice: 'chatter', tone: 6 },
    quest: { words: 'Why is the sky up there? The teacher did not know. He went home! Do YOU know, Your Majesty?', thanks: 'Because! Of course! It is so simple!', sorry: 'Nobody knows! Then I stay bent. Ouch.', change: { people: 3, gold: -1 } },
    story: `series | 3 | odd | soon
      Why do cows not fall over? Why is soup? Why is it Tuesday? May I ask you forty more? | Number one: why did you say yes? | Why not? Ha! That is one more! | p4 b-3
      Somebody asked ME something, and I KNEW it! Look, I am straight now! May I stay like this? | YES! NO! TUESDAY! I know all of it! | Oh? Why? Oh no. I am bending again. | p3 g4`,
    leads: [{ answers: { yes: 'Because!', no: 'No idea' } }, { answers: { yes: 'Ask away!', no: 'Not today' } }, { look: { id: 'big-why-straight', animal: exclamation }, news: { yes: 'The biggest question of the school is an answer now.' } }],
  });

  // Fifty feet, and one of them always has an open lace.
  const centipede = (layer, pose) => {
    const { orange } = P;
    const shoes = [P.red, P.blue, P.gold, P.green, P.purple, P.pink, P.teal];
    const step = swingOf(pose);
    const boot = (x, y, ramp, isFar) => {
      layer.rect(x, y - 4, 2, 5, orange[isFar ? 1 : 2]);
      layer.rect(x - 1, y, 3, 2, ramp[isFar ? 1 : 3]);
      layer.rect(x - 1, y + 2, 5, 2, ramp[isFar ? 1 : 2]);
    };
    const floorParts = [5, 11, 17, 23, 29];
    floorParts.forEach((x, i) => boot(x + 1 + (i % 2 ? step : -step), 45, shoes[(i + 3) % 7], true));
    [[33, 32], [35, 26]].forEach(([x, y], i) => { // the upper feet have shoes, too
      const wave = i % 2 ? step : -step;
      layer.rect(x + 2, y + 1, 4, 2, orange[2]);
      layer.rect(x + 5, y - 2 + wave, 2, 5, shoes[i + 4][3]);
      layer.rect(x + 7, y + wave, 2, 3, shoes[i + 4][2]);
    });
    floorParts.forEach((x, i) => ball(layer, x + 1.5, 38 + (i % 2 === 0 ? 0 : -1), 4.6, 4.4, orange));
    [[31, 35], [32, 30], [31, 25]].forEach(([x, y]) => ball(layer, x, y, 4.8, 4.4, orange));
    [[4, 38], [16, 38], [28, 38], [30, 31]].forEach(([x, y]) => layer.rect(x, y - 3, 1, 5, orange[1]));
    floorParts.forEach((x, i) => boot(x + (i % 2 ? -step : step), 45.5 - (pose.legs === 'pass' && i % 2 ? 1 : 0), shoes[i], false));
    ball(layer, 31, 19, 7.5, 6.5, orange, 0.08);
    art(layer, pose, ['WWWW.WWWW', 'WWXX.WWXX', 'WWee.WWee', '.WW...WW.', '...uuuu..'], orange, 28, 15, { lid: orange[3] });
    layer.line(27, 13, 24, 9, orange[1]);
    layer.rect(23, 8, 2, 2, P.gold[4]);
    layer.map(['.GGGG.......', '.ddddn......', '.dddddWd....', '.DddddddWd..', '.DDdddddddd.', 'MMMMMMMMMMMM'], INK, 26, 8); // the shoe that is over
    layer.rect(3 + (step > 0 ? 1 : 0), 48, 3, 1, W); // the open lace
    layer.dot(2, 49, W);
  };
  LOWER_FEET['milford-fiftyfeet'] = 43;
  addGuest('animals', {
    name: 'Milford Fiftyfeet', needs: 'built-shoes', look: { animal: centipede }, voice: { voice: 'mouse', tone: -5, mark: 'step1' },
    quest: { words: 'Tap! (Fifty left shoes hang in the shoe museum. They are HIS. May he have them back?)', thanks: 'Tap-tap-tap! (He will be dressed by Thursday.)', sorry: 'Tap. (He goes home on fifty cold toes.)', change: { people: 3, wood: -1 } },
    story: `series | 4 | plain | soon
      Tap! (He wants to learn dancing. He needs twenty-five partners. Has the guard got friends?) | Tap! Tap! (He only stepped on nineteen of them!) | Tap. (Then he dances with himself. All of him.) | p4 b-2
      Tap! (One of his laces is open, and he does not know which! Will the whole court look?) | Tap! (It was number thirty-seven. It always is.) | Tap... (He falls over in small steps.) | g4
      Tap! (He walks to the mill and back, and treads all the grain! May he do it every day?) | Tap-tap! (He has flour up to number twelve.) | Tap! (Then he runs. The floor is his friend.) | b7 g-2`,
    leads: [{ news: { yes: 'The shoe museum gave fifty shoes back. To one person.' } }, null, null, null],
  });

  // The whole man stands inside his instrument.
  const giantTriangle = (brush) => {
    const { stone } = P;
    for (let y = -8; y < 21; y += 1) {
      const half = Math.round((y + 8) * 0.5);
      brush(5 - half, y, 2, 1, stone[4]);
      brush(4 - half, y, 1, 1, stone[2]);
      brush(6 + half, y, 2, 1, stone[3]);
    }
    brush(-9, 21, 28, 1, stone[4]);
    brush(-9, 22, 28, 1, stone[2]);
    brush(4, -9, 4, 2, stone[4]);
    brush(5, -10, 1, 2, P.red[2]);
  };
  Object.assign(ITEMS, {
    lodgerBeater: rowsItem(11, 5, INK, ['.....SS', '.....Ss', '....SS.', '....Ss.', '....Ss.', '...SS..', '...Ss..', '...Ss..', '..NN...', '.NNm...', '.NN....']),
  });
  addGuest('townsfolk', {
    name: 'Ferdinand Ting', needs: 'built-bandstand', voice: { voice: 'ambrose', tone: 0, mark: 'shimmer' },
    look: { hair: 'white', style: 'spiky', top: 'black', legs: 'black', beard: null, back: giantTriangle, front: (brush) => { brush(4, 10, 4, 6, W); brush(4, 10, 2, 2, P.red[3]); brush(7, 10, 2, 2, P.red[2]); brush(3, 16, 2, 5, P.black[1]); }, item: 'lodgerBeater' },
    quest: { words: 'I play the triangle. One TING in every song, and yesterday I was early! May I practise it?', thanks: 'TING! Thank you. That was all. I am exhausted.', sorry: 'I did it in my head. It was a bit late.', change: { people: 3, bread: -1 } },
    story: `series | 4 | plain | soon
      I wrote a great piece for the triangle. It takes two hours and has one note! Shall I begin? | Now comes the quiet part. It is one hour fifty-nine. | Then you will never know when it comes. Nobody does! | g5 b-2
      Tonight I play TING TING. Twice! My mother is coming. Will you hold my hand in between? | TING... TING! I did it! Mother is on the table! | Then I do TING, and she does the other one. | p4 g-1
      The drummer offers me two TINGS a song, if I leave you out of it. But I owe you! May I stay? | Then the last note is always for you. TING! | Oh. Then I go, and you will miss one thing. TING. | g4 p2`,
    leads: [null, { answers: { yes: 'Begin!', no: 'Not today' } }, { news: { yes: 'TING TING! The whole square talks about the second one.' } }, null],
  });

  // ================================================================ the garden
  const weed = ({ hasName }) => (layer, pose) => {
    const { leaf, warm, dirt } = P;
    const step = swingOf(pose);
    const root = [dirt[1], dirt[2], '#b98a58', '#dcb27c', '#f0d2a0'];
    [[18, -1, 1], [27, 1, 2]].forEach(([x, side, tone]) => {
      const left = x + (tone === 2 ? step : -step);
      layer.rect(left, 42, 4, 5, root[tone + 1]);
      layer.rect(left + side, 46, 3, 3, root[tone]);
      layer.rect(left + side * 2, 48, 3, 2, root[tone]);
      layer.dot(left + side * 4 + 1, 49, root[tone]);
    });
    ball(layer, 24.5, 36, 8.5, 8, root, 0.05);
    [[17, 37, 3], [29, 41, 3], [20, 42, 2]].forEach(([x, y, long]) => layer.rect(x, y, long, 1, root[1]));
    layer.map(['3....', '23...', '.233.', '..223', '....2'].map((row) => row), leaf, 12, 33 + step);
    art(layer, pose, [
      '..............yYYy............', '.............yYgYYy...........', '.............yYYgYg...........', '..............yggg............', '...3...........2........3.....', '.3344..........2.....33443....', '.23443..3.....22....344432....', '..234433443...2...334443322...',
      '3..2234434433.2.3334444332..3.', '343.3322344433323344433322.443', '2344344433444333444332233.4432', '.23444334433444434433344334432', '..223444334443444433444334332.', '...2223334443444344433333222..', '..3322223333343333333222223...', '.232..22222333333332222..222..', '..2.....2222222222222.........',
    ], leaf, 9, 13);
    art(layer, pose, ['kk....kk', '.WWX.WWX', '.WWe.WWe', '........', '..uuuu..'], root, 21, 31, { lid: root[2], lips: root[0], k: leaf[0] });
    if (!hasName) return;
    layer.rect(25, 38, 1, 3, warm[1]);
    layer.map(['nnnnnnnnnn', 'nWWWWWWWWm', 'nWjjWjjjWm', 'nWjjjjWjWm', 'mmmmmmmmmm'], INK, 20, 40);
    layer.map(['.yyy.', 'y..Wy', 'y.W.y', '.yyy.'], INK, 26, 31); // an eyeglass, because he is somebody now
  };
  LOWER_FEET['herbert-the-weed'] = 44;
  LOWER_FEET['herbert-with-name'] = 45;
  const herbertNamed = { id: 'herbert-with-name', animal: weed({ hasName: true }) };
  addGuest('wonders', {
    name: 'Herbert the Weed', needs: 'garden-open', look: { animal: weed({}) }, voice: { voice: 'dwarf', tone: 7 },
    quest: { words: 'You pulled me out nine times, and I came back ten times! May I have a fine long name now?', thanks: 'Herbertus Wonderfulus Rex! Now I am RARE!', sorry: 'Then see you tomorrow. And every tomorrow.', change: { people: 3, bread: 1 } },
    story: `series | 3 | odd | soon
      People come to look at me. They whisper! One lady had a cushion. May I charge a coin? | A coin to look, two coins to pull. Nobody pulls! | Then I grow in the gate, where it is free. | g5 b-2
      My nine hundred cousins heard about it. They all want long names! May they move in? | They are here already. They were always here. | Then they come at night, like last time. | p4 b-2
      I am on the list of plants that need care! ME! Will you water somebody for once? | Not too much! I am used to being shouted at. | Then shout at me a bit. It feels like home. | b4`,
    leads: [{ news: { yes: 'A weed got a long name. Now nobody may pull him out.' } }, { look: herbertNamed }, { look: herbertNamed }, { look: herbertNamed, errand: 'weed' }],
  });

  // First he eats, then he hides, and then he has wings. He would like to use the stairs anyway.
  const GRUB = [P.leaf[1], P.leaf[2], P.leaf[3], P.leaf[4], '#eaf7a2'];
  const grubFace = (layer, pose, left, top) => art(layer, pose, ['WWWW.WWWW', 'WXXW.WXXW', 'WeeW.WeeW', '.WW...WW.', 'p.uuuu..p', '...uu....'], GRUB, left, top, { lid: GRUB[2], lips: GRUB[1] });
  const grub = (layer, pose) => {
    const step = swingOf(pose);
    [15, 21, 27].forEach((x, i) => { layer.rect(x + (i % 2 ? step : -step), 47, 4, 3, P.orange[i === 1 ? 2 : 3]); });
    ball(layer, 12, 43, 6, 5, GRUB);
    ball(layer, 23, 41, 11, 7.5, GRUB);
    ball(layer, 24, 33, 10, 6.5, GRUB);
    [[15, 42], [16, 34]].forEach(([x, y]) => layer.rect(x, y, 18 - (y < 40 ? 2 : 0), 2, P.gold[3]));
    ball(layer, 25, 23, 9.5, 8, GRUB, 0.05);
    layer.line(21, 16, 18, 11, GRUB[1]);
    layer.line(28, 15, 30, 11, GRUB[1]);
    layer.rect(17, 10, 2, 2, P.orange[3]);
    layer.rect(30, 10, 2, 2, P.orange[3]);
    grubFace(layer, pose, 22, 20);
    layer.map(['WWWWWWWWWW', 'WrrWWrrWWw', '.WWWWWWWw.', '..WrrWWw..', '...WWWw...'], INK, 20, 30); // a bib
    layer.rect(33, 35, 4, 2, GRUB[2]);
    layer.map(pose.mouthOpen ? ['.s.s.s.', '.s.s.s.', '.sssss.', '...s...', '...s...', '...s...', '...n...', '...n...'] : ['....ZZ..', '.zz.Zzz.', 'zllz.zll', 'zlLlzlLl', '.zlLlLl.', 'zz.lLlz.', 'zllLlz..', '..Zz....'], INK, 34, 28);
  };
  const cocoon = (layer, pose) => {
    const silk = ['#6d6a45', '#9c9a5e', '#c9c884', '#e6e6b0', '#fbfbe0'];
    const step = swingOf(pose);
    layer.rect(19 - step, 46, 4, 3, silk[1]);
    layer.rect(26 + step, 46, 4, 3, silk[1]);
    layer.rect(19 - step, 48, 5, 2, P.orange[2]);
    layer.rect(26 + step, 48, 5, 2, P.orange[3]);
    ball(layer, 24, 31, 10.5, 16, silk, 0.03);
    [[15, 38, 33, 42], [14, 33, 34, 38], [14, 28, 18, 29], [30, 32, 34, 33], [16, 21, 32, 18], [19, 17, 29, 16], [18, 43, 29, 45]].forEach(([x0, y0, x1, y1]) => layer.line(x0, y0, x1, y1, silk[1]));
    layer.rect(18, 24, 14, 6, OUTLINE); // where he looks out
    art(layer, pose, ['.WWWW.WWWW.', '.WXXW.WXXW.', '.WeeW.WeeW.', '..WW...WW..'], silk, 20, 25, { lid: GRUB[2] });
    layer.map(['.xx.', 'x..x', '...x', '..x.', '.x..'], INK, 23, 11); // the hook he hangs on at night
    layer.map(['.Hs...', '..s...', '.yYy..', '.YWY..', 'gyyyg.'], INK, 34, 27 + (pose.mouthOpen ? 1 : 0)); // a light to read with
    layer.line(33, 26, 35, 27, P.stone[1]);
  };
  const walkingButterfly = (layer, pose) => {
    const { purple, orange, gold } = P;
    const step = swingOf(pose);
    const flap = pose.mouthOpen || pose.legs === 'pass' ? 1 : 0;
    const wing = (side) => {
      const at = (x) => 24 + side * x;
      const upper = side < 0 ? orange : [orange[0], orange[1], orange[1], orange[2], orange[3]];
      const lower = side < 0 ? purple : [purple[0], purple[1], purple[1], purple[2], purple[3]];
      ball(layer, at(16 - flap), 17, 4.5, 4, upper, 0.08);
      ball(layer, at(11.5 - flap), 23, 9.5 - flap, 9, upper);
      ball(layer, at(10 - flap), 39, 7.5 - flap, 6, lower);
      ball(layer, at(13 - flap), 43, 3.4, 3, lower, -0.05);
      ball(layer, at(14 - flap), 21, 4 - flap, 4.4, gold, 0.1);
      ball(layer, at(14 - flap), 21, 1.6, 2, [P.black[0], P.black[0], P.black[0], P.black[1], P.black[1]]);
      ball(layer, at(11 - flap), 39, 3, 2.4, P.pink, 0.1);
    };
    wing(-1);
    wing(1);
    layer.rect(20 - step, 45, 3, 5, GRUB[1]);
    layer.rect(25 + step, 45, 3, 5, GRUB[2]);
    layer.rect(20 - step, 48, 5, 2, P.brown[2]); // good boots for the stairs
    layer.rect(25 + step, 48, 5, 2, P.brown[3]);
    ball(layer, 24, 38, 5.5, 8.5, GRUB);
    layer.rect(19, 37, 11, 2, gold[3]);
    layer.map(['.WWWWWWW.', 'WWwWWwWWw', 'WWWWWWWWw', '.wwwwwww.'], INK, 20, 41); // a cushion, just in case
    ball(layer, 24.5, 24, 8.5, 7.5, GRUB, 0.05);
    grubFace(layer, pose, 21, 22);
    layer.map(['....ssss....', '..sSSSssss..', '.sSSsssssxx.', '.SSssssssxx.', 'xsssssssssxx', 'xxxxxxxxxxxx'], INK, 18, 13); // and a helmet
    layer.line(18, 19, 21, 30, P.brown[2]);
  };
  LOWER_FEET['crispin-nibbleleaf'] = 47;
  LOWER_FEET['crispin-cocoon'] = 46;
  LOWER_FEET['crispin-butterfly'] = 47;
  const crispinWithWings = { id: 'crispin-butterfly', animal: walkingButterfly };
  addGuest('animals', {
    name: 'Crispin Nibbleleaf', needs: 'garden-open', look: { animal: grub }, voice: { voice: 'mouse', tone: 6.5 },
    quest: { words: 'Munch! (He ate a leaf, a bench and half the gate. He is still hungry! May he go on?)', thanks: 'Munch! (He eats the "Keep off the grass" sign.)', sorry: 'Munch? (He eats your "no". It tastes of paper.)', change: { bread: -2, people: 3 } },
    story: `series | 2 | odd | soon
      Mmf! (He is inside. It is dark, and he forgot to bring a book. Will you read to him?) | Mmf! (He knows how it ends. Do not tell him!) | Mmf. (He counts his feet again. Sixteen. Still.) | p4
      Flap! (He has wings! But he is afraid of heights. May he take the stairs, like before?) | Flap! (One step. And one step. With both wings out.) | Flap. (Then he takes the ladder. Backwards.) | p3 w-1
      Flap! (He jumped off a cabbage and FLEW, for one second! May he show the whole hall?) | FLAP! (One second! And a half! And a soft landing!) | Flap. (Then he shows the cabbage. It is proud.) | p4 g3`,
    leads: [null, { look: { id: 'crispin-cocoon', animal: cocoon } }, { look: crispinWithWings }, { look: crispinWithWings, news: { yes: 'A butterfly flew for one second. The town has a new flag.' } }],
  });

  Object.assign(HATS, {
    // A whole sundial. It is useful by day only.
    lodgerDial(brush) {
      brushRows(brush, ['..........4.........', '.........343........', '........3343........', '.......33343........', '......333343........'], { 3: P.gold[2], 4: P.gold[4] }, -5, -8);
      brushRows(brush, ['....SSSSSSSSSSSS....', '.SSSyssssGsssyssss..', 'SSyssssssGssssssyss.', 'xsssyssssssssssyssx.', '.xxxsssysssyssssxx..', '....xxxxxxxxxxxx....'], INK, -4, -3);
    },
  });
  addGuest('townsfolk', {
    name: 'Noona Shadowhand', needs: 'garden-open', voice: { voice: 'poppy', tone: -0.4, mark: 'bell' },
    look: { hair: 'black', style: 'long', skin: 'brown', top: 'gold', skirt: 'gold', hat: 'lodgerDial', item: 'lantern', front: (brush) => { brush(4, 15, 5, 1, P.stone[1]); [[4, 18], [7, 20], [9, 17]].forEach(([x, y]) => brush(x, y, 1, 1, P.gold[4])); } },
    quest: { words: 'I am your sundial. At night I am out of work! May a guard walk around me with a lamp?', thanks: 'It is half past guard! He is a bit slow.', sorry: 'Then the night has no time. Do sleep well!', change: { people: 3, wood: -1 } },
    story: `series | 4 | plain | soon
      Yesterday it was noon for five hours. A cloud sat on the sun! Will you have it moved? | At last! Lunch was getting very long. | Then it is noon again. Pass the soup, please. | b-3 p4
      A snail walks around me and says that it is winning. Against the SUN! May I bet on it? | The sun went to bed first! The snail has won! | How sad. The snail had such good shoes. | g5 b-2
      The town wants to know the time inside, too! May I stand in your hall next to a big mirror? | It is seven minutes to king. Isn't that nice? | Then you will be late for everything. Like the sun. | g4 p2`,
  });

  // ================================================================ the stable
  const cowHen = (layer, pose) => {
    const { white, orange, red, pink, brown } = P;
    const coat = [brown[1], white[0], white[1], white[3], white[4]];
    const step = swingOf(pose);
    [[17 - step, 2], [25 + step, 3]].forEach(([x, tone]) => {
      layer.rect(x, 43, 3, 6, orange[tone]);
      layer.rect(x - 2, 48, 8, 1, orange[tone]);
      layer.rect(x - 3, 49, 2, 1, orange[tone]);
      layer.rect(x + 1, 49, 2, 1, orange[tone]);
      layer.rect(x + 5, 49, 2, 1, orange[tone]);
    });
    [[6, 25, P.green, 9], [4, 30, P.red, 7], [6, 34, P.gold, 6]].forEach(([x, y, ramp, long], i) => { // borrowed feathers, tied on with a string
      for (let k = 0; k < long + 4; k += 1) ball(layer, x + k, y + (k * k) / (12 + i * 4) + 2, 2.2, 2.2 - (k < 2 ? 0.6 : 0), ramp);
    });
    ball(layer, 22, 36, 11.5, 9.5, coat);
    [[14, 32, 6, 4], [27, 41, 4, 3]].forEach(([x, y, w, h]) => ball(layer, x, y, w / 1.4, h / 1.3, brown));
    layer.map(['.fffff..', 'fFfFfFf.', 'ffffffFA', '.fAfAfA.', '..A.A.A.'], INK, 15, 35 + step); // a wing of paper
    ball(layer, 30, 22, 8, 8.5, coat, 0.03);
    ball(layer, 26, 20, 3.5, 4, brown);
    layer.map(['nn...', '.nnn.', '..nnn'], INK, 20, 15);
    layer.map(['...FF', '.FFF.', 'FFF..'], INK, 35, 12);
    layer.map(['ppvv', '.pwW', '...W'], INK, 19, 20);
    ball(layer, 34, 28, 6, 4.5, pink);
    art(layer, pose, ['WWWW.WWWW', 'WWXX.WXXW', 'WWee.WeeW', '.WW...WW.'], coat, 27, 18, { lid: white[1] });
    const beak = pose.mouthOpen ? ['yyy....', 'yYyyy..', 'yyyyyyy', '.......', 'ggggg..', 'ggg....'] : ['yyy....', 'yYyyy..', 'yyyyyyy', 'ggggg..', 'ggg....'];
    layer.map(beak, INK, 35, 25);
    layer.line(27, 27, 35, 28, OUTLINE); // the string of the beak
    layer.map(['..rr..rr....', '.rrrr.rrr.rr', '.rrrrrrrrrrr', 'RrrrrrrrrrrR', '.RRRRRRRRRR.'], INK, 24, 9); // a glove as a comb
    layer.map(['r.r', 'rrr', '.r.'], INK, 33, 33);
    layer.rect(23, 14, 1, 6, red[1]);
  };
  LOWER_FEET['gertrude-cluckmoo'] = 45;
  addGuest('animals', {
    name: 'Gertrude Cluckmoo', needs: 'stable-open', look: { animal: cowHen }, voice: { voice: 'cow', tone: 2.5, mark: 'cluck' },
    quest: { words: 'Moo-cluck! (She is a hen. Do not look at the horns! May she sit with the hens tonight?)', thanks: 'Moo-cluck! (She lays a cheese. Everybody claps.)', sorry: 'Cluck... (She takes the beak off. And on again.)', change: { bread: 5, wood: -1 } },
    story: `series | 4 | plain | soon
      Cluck-moo! (She has sat on a turnip for nine days. It is very warm! Will you be its uncle?) | Moo! (The turnip has your nose. She is sure.) | Moo. (Then the turnip has only a mother.) | p3 g-1
      Cluck! (She sat down in the hen house. Now it is a hen carpet! May she build a new one?) | Cluck! (It has a cow door now. For no reason.) | Moo... (Forty hens sleep on her. She is the house.) | w-4 p6
      Moo! (The hens knew it all the time! They love her anyway. May she stay in costume?) | Moo-cluck! (All the hens wear small horns now.) | Moo. (She folds up the feathers. Very slowly.) | b7 g-1`,
    leads: [null, null, null, { news: { yes: 'All the hens of the stable wear small horns now.' } }],
  });

  // For nine years the horse has carried him. Now it is his turn.
  const underhorse = (layer, pose) => {
    const { brown, stone, red, wood } = P;
    const step = swingOf(pose);
    walk(layer, pose, [19, 26], 42, 4, stone, [stone[0], stone[1], stone[2]]);
    const horse = [wood[0], wood[1], wood[2], wood[3], wood[4]];
    layer.map(['.jjj..', 'jjJj..', 'jj.jj.', 'jj..j.', '.jj...', '..j...'], INK, 7, 18 + (step > 0 ? 1 : 0)); // the tail
    [[14, 1], [32, 1]].forEach(([x, tone], i) => { layer.rect(x, 20, 3, 11 + (i ? step : -step), horse[tone]); layer.rect(x, 30 + (i ? step : -step), 3, 2, P.black[2]); });
    ball(layer, 24, 19, 13, 6, horse);
    [[10, 2], [35, 2]].forEach(([x, tone], i) => { layer.rect(x, 21, 3, 11 + (i ? -step : step), horse[tone]); layer.rect(x, 21, 1, 11, horse[3]); layer.rect(x, 31 + (i ? -step : step), 3, 3, P.black[1]); });
    layer.shape([[31, 11], [37, 9], [40, 17], [31, 22]], horse, 0.05);
    layer.map(['...33.3......', '..3333343....', '.33kk3333....', '.3333333333..', '.2333333FFFf.', '..222333FFkf.', '....222FFFff.', '......2kkff..'], { ...INK, 2: horse[2], 3: horse[3], 4: horse[4] }, 33, 7 + (pose.smiling ? 0 : 1));
    layer.map(['.jj...', 'jjj...', 'jj....', 'jjj...', '.jj...', '.jjj..', '..jj..'], INK, 29, 8);
    layer.map(['rrrrrrr', 'qrryyrr', 'qrrrrrr', '.q.q.q.'], INK, 20, 14); // the saddle blanket
    ball(layer, 24, 38, 7, 6, stone, 0.05);
    layer.rect(18, 35, 13, 1, stone[4]);
    layer.map(['.r.', 'rrr', 'rrr', '.r.'], { r: red[3] }, 23, 37);
    [[15, 27], [31, 27]].forEach(([x, y]) => { layer.rect(x, y, 3, 9, stone[2]); layer.rect(x, y, 1, 9, stone[3]); layer.rect(x, y - 2, 3, 3, stone[4]); });
    layer.map(['..SSSSSSS..', '.SSsssssxx.', 'SSssssssxxx', 'Sskkkkkkkkx', 'SsWWkWWkWWx', 'Ssssssssxxx', 'S.s.s.x.x.x', '.ssssssxxx.'], INK, 19, 24);
    art(layer, pose, ['.fffffff.', '.ffXffXf.', '.ffeffef.', 'nnnnnnnnn', 'n.nuuun.n', '..fffff..'], brown, 20, 26, { lid: P.plaster[2], lips: P.skin[2], n: P.orange[2] });
  };
  LOWER_FEET['sir-roderick-underhorse'] = 43;
  addGuest('travellers', {
    name: 'Sir Roderick Underhorse', rank: 'noble', needs: 'stable-open', look: { animal: underhorse }, voice: { voice: 'gus', tone: 0.3, mark: 'horse-ask' },
    quest: { words: 'He carried me for nine years. Now I carry HIM! May we stay in your stable? He is tired.', thanks: 'Trot, trot! He says I do not bend my knees enough.', sorry: 'He says: turn left. He means me.', change: { gold: 4, bread: -2 } },
    story: `series | 4 | plain | soon
      We ran in the big race! He came first, by a nose. I came last. May I hold half the cup? | I may drink from it. After him! | He says I can smell it. That is fair. | g5 b-2
      I got a stone in my shoe, and he looked at my foot like a doctor. May he call the smith? | An iron shoe! It suits me. Listen: CLING! | Then I hop. He finds hopping rather comfortable. | w-2 p4
      He wants to walk by himself today, the whole way to the gate! I am so nervous! May he? | He did it! He WALKED! They grow up so fast! | He is relieved. He has such small shoes. | g5 p2`,
    leads: [null, null, null, { news: { yes: 'A horse walked to the gate by himself. His knight wept.' } }],
  });

  // ================================================================ the cellar
  const EYES = [[17, 27, 3], [23, 24, 4], [30, 26, 3], [14, 33, 2], [20, 32, 3], [27, 32, 4], [34, 32, 2], [17, 39, 2], [31, 39, 3], [26, 19, 2], [36, 37, 2]];
  const potato = ({ hasGlasses }) => (layer, pose) => {
    const skin = [P.dirt[1], P.dirt[2], P.dirt[3], P.dirt[4], '#e3b680'];
    walk(layer, pose, [18, 27], 43, 3, skin, skin);
    ball(layer, 24, 32, 14, 13, skin);
    ball(layer, 28, 23, 9, 7, skin, 0.02);
    ball(layer, 15, 36, 7, 7, skin, -0.02);
    [[21, 21], [12, 37], [22, 43], [34, 42]].forEach(([x, y]) => layer.rect(x, y, 2, 1, skin[1]));
    [[22, 16, -1], [30, 15, 1]].forEach(([x, y, side]) => { // two sprouts
      layer.line(x, y + 1, x + side * 2, y - 4, P.leaf[3]);
      layer.rect(x + side * 2 - 1, y - 6, 3, 2, P.leaf[4]);
      layer.rect(x + side * 4 - 1, y - 4, 2, 2, P.leaf[2]);
    });
    EYES.forEach(([x, y, size], i) => {
      const isShut = pose.eyesClosed ? i % 4 !== 1 : pose.mouthOpen && i % 5 === 0; // never all of them at once
      layer.rect(x, y, size, size, isShut ? skin[1] : W);
      if (isShut) return;
      const pupil = size > 3 ? 2 : 1;
      layer.rect(x + size - pupil, y + (size > 2 ? 1 : 0), pupil, pupil, OUTLINE);
    });
    if (hasGlasses) {
      [[1, 4], [2, 5], [6, 5], [0, 3], [8, 10], [7, 9]].forEach(([i]) => {
        const [x, y, size] = EYES[i];
        [[x - 1, y - 1, size + 2, 1], [x - 1, y + size, size + 2, 1], [x - 1, y, 1, size], [x + size, y, 1, size]].forEach(([left, top, width, height]) => layer.rect(left, top, width, height, P.purple[2]));
      });
      [[21, 28, 2], [28, 27, 1], [31, 33, 3], [27, 26, 3]].forEach(([x, y, long]) => layer.rect(x, y, long, 1, P.purple[2]));
    }
    layer.rect(22, 39, 6, pose.mouthOpen ? 3 : 1, pose.mouthOpen ? MOUTH : skin[0]);
    if (hasGlasses) return;
    layer.rect(36, 34, 4, 2, skin[2]);
    layer.map(['.Y.', '.y.', '.o.', 'WWw', 'WWw', 'WWw', 'WWw', 'ggg'], INK, 38, 27);
  };
  LOWER_FEET['tatiana-of-the-eleven-eyes'] = 45;
  LOWER_FEET['tatiana-with-glasses'] = 45;
  const tatianaSees = { id: 'tatiana-with-glasses', animal: potato({ hasGlasses: true }) };
  addGuest('wonders', {
    name: 'Tatiana of the Eleven Eyes', needs: 'cellar-open', look: { animal: potato({}) }, voice: { voice: 'octopus', tone: 6 },
    quest: { words: 'I am a potato from your cellar. I have eleven eyes, and it is DARK! May I keep this candle?', thanks: 'Oh! There are stairs! And a very shy onion!', sorry: 'Then I close them all. That takes a while.', change: { bread: 5, wood: -1 } },
    story: `series | 3 | odd | soon
      Now I see that I need glasses. Five pairs and a half! Will you pay the man? He is crying. | You are green! No, wait. That is the plant. | Then I go close to everything. Oh! Hello, nose! | g-3 p5
      My seven sisters are still down there, under the stones! Will you dig until you find them? | They all look like me. But with worse eyes. | Then I wave at the floor. All of them wave back. | p3
      I have seen what the cook does with a peeler. Eleven times! May we be soup with coats on? | Soup with coats on! It is warmer for everybody! | Then I look at him. Day and night. With all of them. | b7 p2`,
    leads: [null, { look: tatianaSees }, { look: tatianaSees, errand: 'sisters' }, { look: tatianaSees, news: { yes: 'The royal soup is cooked with its coat on now.' } }],
  });

  // Only bones, but in a good mood. She closed her eyes for five minutes.
  const fossil = (layer, pose) => {
    const bone = [P.warm[1], P.warm[2], P.plaster[2], P.plaster[3], P.plaster[4]];
    const step = swingOf(pose);
    const joint = (x, y, w = 3, h = 3) => { layer.rect(x, y, w, h, bone[3]); layer.rect(x, y, w, 1, bone[4]); layer.rect(x, y + h - 1, w, 1, bone[2]); };
    [[2, 38, 2, 2], [5, 38, 2, 3], [8, 37, 3, 3], [12, 35, 3, 4]].forEach(([x, y, w, h], i) => joint(x, y - (i < 2 ? step : 0), w, h));
    [[17 - step, 1], [25 + step, 0]].forEach(([x, isFar]) => {
      layer.rect(x, 40, 2, 7, bone[isFar ? 1 : 3]);
      layer.rect(x - 1, 39, 4, 2, bone[isFar ? 2 : 4]);
      layer.rect(x - 1, 46, 4, 1, bone[2]);
      layer.map(['.pII...', 'PppppI.', 'PPPPPPP'], INK, x - 2, 47);
    });
    joint(15, 33, 12, 4);
    [[17, 9], [20, 10], [23, 9], [26, 7]].forEach(([x, long], i) => { layer.rect(x, 26 + (i === 3 ? 1 : 0), 1, long, bone[i % 2 ? 3 : 4]); layer.dot(x + 1, 26 + long - 1, bone[2]); });
    joint(17, 26, 11, 2);
    [[27, 24], [28, 21]].forEach(([x, y]) => joint(x, y, 3, 2));
    layer.line(27, 30, 32, 32, bone[3]);
    layer.line(32, 32, 34, 30, bone[3]);
    layer.map(['.Y.', '.y.', 'WWw', 'WWw', 'WWw', 'ggg'], INK, 34, 24 + (pose.mouthOpen ? 1 : 0));
    const jaw = pose.mouthOpen ? 2 : 0;
    layer.map(['4333333332', '.W3W3W3W3.', '3333333322', '.22222222.'].slice(1), { 2: bone[2], 3: bone[3], 4: bone[4], W }, 28, 20 + jaw);
    art(layer, pose, [
      '...4444444.......', '..444444444443...', '.44333333333333..', '.433kkkk33kkk333.', '.433kXXk33kXk3k3.', '.433keek33kek333.', '.4333kk3333k33333', '..333333333333332', '..W3W3W3W3W3W3W..', '..W.W.W.W.W.W.W..',
    ], bone, 23, 11, { lid: bone[1], X: pose.eyesClosed ? OUTLINE : P.gold[4], e: P.gold[3] });
    layer.map(['.......bbBB....', '.....bbbBBBB...', '...bbcbbBBBBB..', '..bccbbbBBBBBB.', '.bbb.bWWWWWWWW.', 'bbb..wwwwwwwwww', 'bb.............', 'WWw............', 'WWw............'], INK, 18, 7 - (pose.legs === 'pass' ? 1 : 0));
  };
  LOWER_FEET['grandma-fossil'] = 46;
  addGuest('tales', {
    name: 'Grandma Fossil', needs: 'cellar-open', look: { animal: fossil }, voice: { voice: 'tortoise', tone: -1.4, mark: 'log1' },
    quest: { words: 'I only closed my eyes for five minutes! Who put a castle on me? May I sit down, dear?', thanks: 'Crack. Crack. Crack. Ahh. That was my back.', sorry: 'Then I stand, dear. I once stood for an age.', change: { people: 3, bread: -1 } },
    story: `series | 4 | odd | soon
      In my day we had no kings. Only feet! Shall I tell you about the good old mud? | ...and then it rained for nine years. The end. | Young people! Always in a hurry, always with skin. | p4 b-2
      A dog has buried my left leg! He means well, dear. Will you ask him to bring it back? | He wagged, and I wagged. My whole tail came off! | Then I lean on this wall. It is younger than me. | g4 p2
      I am a bit tired again, dear. Five minutes! Will you wake me when the soup is ready? | Good night, dear. Mind the ice when it comes. | Then I sit and guard the soup. Crack. | b7 p2`,
    leads: [null, null, null, { news: { yes: 'Grandma lies down for five minutes. See you in an age.' } }],
  });

  // He does not hang. He stands on the hat, and for him everything falls up.
  const topsyBat = (layer, pose) => {
    const { black, purple, red } = P;
    const fur = [purple[0], purple[1], purple[2], purple[3], purple[4]];
    const step = swingOf(pose);
    const hop = pose.legs === 'pass' ? 1 : 0;
    layer.map(['KKKKKKKKKKKKKKKK', '.KJKKKKKKKKKKKK.', '...RrrrrrrrrR...', '...KJjKKKKKKK...', '...KJjKKKKKKK...', '...KJjKKKKKKK...'], INK, 16, 44 - hop);
    [[19 + step, 13, 2], [26 - step, 12, 3]].forEach(([x, y, tone]) => { // striped socks, high up
      layer.rect(x, y + 3, 3, 8, fur[tone]);
      [0, 2, 4].forEach((row) => layer.rect(x, y + 3 + row, 3, 1, row % 4 ? W : P.orange[3]));
      layer.rect(x, y, 5, 3, P.orange[tone]);
    });
    ball(layer, 24, 27, 7, 7.5, fur);
    const spread = pose.mouthOpen ? 2 : 0;
    [[-1, 13 - spread, 2], [1, 28, 1]].forEach(([side, left, tone]) => layer.map(
      (side < 0 ? ['.......222', '....222222', '..22212222', '.222122122', '2221221222', '2212222122', '212222.122', '1.2.2..12.'] : ['222.......', '222222....', '22221222..', '2212212221', '2221221222', '2212222122', '221.222212', '.21..2.2.1']),
      { 1: fur[0], 2: fur[tone] }, side < 0 ? left - 3 : left + spread, 23));
    layer.map(['...r...', '..rRr..', '..rRr..', '..rrr..', '...R...', '..rrr..'], INK, 21, 26); // the tie falls up
    ball(layer, 24, 38, 8.5, 6.5, fur, 0.08);
    layer.map(['11..........', '1p1.........', '1pp1........', '.1pp1.......', '.111........'], { 1: fur[1], p: P.pink[2] }, 12, 39);
    layer.map(['..........11', '.........1p1', '........1pp1', '.......1pp1.', '........111.'], { 1: fur[1], p: P.pink[2] }, 25, 39);
    const lid = fur[2];
    art(layer, pose, ['...uuuu..', '...W..W..', '.........', '.WW...WW.', 'WeeW.WeeW', 'WXXW.WXXW', 'WWWW.WWWW'], fur, 21, 34, { lid });
    if (red && pose.smiling) layer.rect(20, 36, 2, 1, P.pink[3]);
    layer.rect(16, 43 - hop, 17, 1, black[0]);
  };
  LOWER_FEET['upton-down'] = 44;
  addGuest('wonders', {
    name: 'Upton Down', needs: 'cellar-open', look: { animal: topsyBat }, voice: { voice: 'raven', tone: -3 },
    quest: { words: 'Good morning from below! Why do you all stand on the ceiling? May I turn your hall over?', thanks: 'Much better! Now it is only your hats that fall.', sorry: 'Then I pay my visit on my head, as always.', change: { gold: 4, wood: 1 } },
    story: `series | 3 | odd | soon
      My soup falls up into my nose, every single day! May I have a pot with a lid on both ends? | It rained soup in the cellar! I mean, it rose. | Then I eat only bread. It flies past slowly. | w-2 p4
      I counted your cellar stairs. Ninety go down, and none go up! Shall I build you some? | Ninety up! They look the same, but they feel lighter. | Then nobody can leave. More soup for all of us! | w-4 g6
      I tried it your way: feet down! The blood ran out of my ears. Do you want to try MINE? | See? The crown stays on, if you believe in it! | You are a man of the ceiling. I respect that. | p4 g1`,
    leads: [null, null, { answers: { yes: 'Yes, up!', no: 'No stairs' }, news: { yes: 'The cellar has ninety new stairs. They go up.' } }, null],
  });

  // ================================================================ the trophy room
  const moose = (layer, pose) => {
    const { wood, gold, dirt } = P;
    const coat = [dirt[0], dirt[1], dirt[2], dirt[3], dirt[4]];
    const step = swingOf(pose);
    [[9 - step, 1], [15 + step, 2], [21 - step, 1], [27 + step, 2]].forEach(([x, tone]) => { layer.rect(x, 41, 3, 7, coat[tone]); layer.rect(x, 47, 4, 3, P.black[tone]); });
    ball(layer, 17, 38, 12, 7, coat);
    layer.rect(4, 34, 2, 4, coat[2]);
    // the board of the trophy, with its small plate
    layer.map([
      '......yyyyyyy......', '...yyymmmmmmmyyy...', '.yymmmNNmmmmmmmmyy.', '.ymmNNNmmmmmmmmmmy.', '.ymmNmmmmmmmmmmmmy.', '.ymNNmmmmmmmmmmMmy.', '.ymNmmmmmmmmmmmMmy.', '.ymNmmmmmmmmmmmMmy.', '.ymNmmmmmmmmmmmMmy.', '.ymNmmmmmmmmmmmMmy.', '.ymmmmmmmmmmmmmMmy.', '.ymmmmmmmmmmmmMMmy.', '..ymmmmmmmmmmmMmy..', '..ymmmmmmmmmmMMmy..', '...ymmmgYYYYgmmy...', '....ymmgggggmmy....', '.....yymmmmmyy.....', '.......yyyyy.......',
    ], INK, 15, 24);
    const ears = pose.mouthOpen || pose.legs === 'pass' ? -1 : 0;
    layer.map(['.22', '222', '122'], coat, 16, 25 + ears);
    layer.map(['33.', '332', '322'], coat, 31, 25 - ears);
    const antler = ['3...3...3.....', '43.43..43..3..', '443443.443.43.', '.44444444433443', '.244444444444432', '..24444444444432', '...2444444444322', '.....22444443222', '........24432...', '.........432....'];
    layer.map(antler, P.plaster, 7, 11);
    layer.map(antler, [P.plaster[0], P.plaster[0], P.plaster[0], P.plaster[1], P.plaster[2]], 26, 11, true);
    ball(layer, 25, 27, 6.5, 6.5, coat, 0.06);
    ball(layer, 30, 32.5, 7.5, 5.5, coat, 0.1);
    layer.rect(33, 30, 2, 2, coat[0]);
    art(layer, pose, ['WWW.WWW', 'WXX.WXX', 'Wee.Wee'], coat, 23, 24, { lid: coat[3] });
    layer.rect(28, 35, 6, pose.mouthOpen ? 3 : 1, pose.mouthOpen ? MOUTH : coat[0]);
    layer.rect(27, 38, 4, 4, coat[2]); // the beard of a moose
    layer.rect(28, 42, 2, 1, coat[1]);
    layer.rect(24, 31, 1, 2, gold[0]);
    layer.rect(15, 41, 1, 1, wood[0]);
  };
  LOWER_FEET['moritz-antlerby'] = 43;
  addGuest('wonders', {
    name: 'Moritz Antlerby', needs: 'trophies-open', look: { animal: moose }, voice: { voice: 'deer', tone: -4, mark: 'log2' },
    quest: { words: 'I looked through a hole in your trophy wall. Now I AM a trophy! May I move my ears a bit?', thanks: 'Ha! Nine visitors screamed. What a lovely day!', sorry: 'Then I look stuffed again. My nose itches.', change: { gold: 4, people: 1 } },
    story: `series | 4 | plain | soon
      My wife came to visit me. She says the frame makes me look thin. May she have one, too?  | Now we hang side by side, like an old couple. | Then she looks in from outside. She has sandwiches. | w-3 p4
      Everybody hangs their coats on me! Today I had eleven coats and one small uncle. All right? | The uncle is very happy up there. He sees far. | Then I sneeze, and it all comes down. Wait... | p3 g2
      Somebody has polished my nose! It shines! May I be the night light of the trophy room? | I blink twice for "mind the step". | Then it only shines for me. I read a little. | g6 b-2`,
    leads: [null, null, null, { news: { yes: 'A moose lights up the trophy room. With his nose.' } }],
  });

  const dustBunny = (layer, pose) => {
    const fluff = ['#4b4660', '#6f6a86', '#9a94ab', '#bfbacb', '#e2deea'];
    const step = swingOf(pose);
    const tufts = (cx, cy, r, count, seed) => { for (let i = 0; i < count; i += 1) { const angle = (i / count) * Math.PI * 2; const reach = r + 1 + noiseAt(i, seed) * 2.2; ball(layer, cx + Math.cos(angle) * reach, cy + Math.sin(angle) * reach, 1.4, 1.4, fluff, -0.04); } };
    [[7, 46, 3], [2, 47, 2]].forEach(([x, y, r], i) => { // her little ones
      ball(layer, x, y - (step > 0 && i ? 1 : 0), r + 0.4, r, fluff);
      layer.rect(x - r + 1, y - r * 2 + (step > 0 && i ? -1 : 0), 1, r + 1, fluff[3]);
      layer.rect(x + 1, y - r * 2 + (step > 0 && i ? -1 : 0), 1, r + 1, fluff[2]);
      layer.rect(x, y - 1, 1, 1, OUTLINE);
      layer.rect(x + 2, y - 1, 1, 1, OUTLINE);
    });
    layer.rect(18 - step, 47, 7, 3, fluff[2]);
    layer.rect(27 + step, 47, 8, 3, fluff[3]);
    [[20, 13, -1], [28, 12, 1]].forEach(([x, y, side]) => {
      for (let i = 0; i < 14; i += 1) ball(layer, x + (side * (14 - i)) / 6 + 1, y + i + 1, 2.4, 2, fluff);
      layer.rect(x + side * 1.4 + 0.6, y + 3, 1, 8, P.pink[3]);
    });
    tufts(26, 36, 10, 22, 3);
    ball(layer, 26, 36, 12, 11.5, fluff, 0.04);
    layer.map(['.rr.', 'rRrr', 'rrRr', '.rr.'], INK, 17, 39); // what she has found under beds
    layer.map(['.yy.', 'yYgy', 'ygGy', '.yy.'], INK, 30, 42);
    layer.map(['b', 'b', 'c', 'b', 'b'], INK, 21, 27);
    layer.map(['.WW', 'WwW', 'Ww.', 'v..'], INK, 34, 27);
    art(layer, pose, ['WWWW.WWWW', 'WXXW.WXXW', 'WXXW.WXXW', 'WeeW.WeeW', '.WW.p.WW.', '...uuu...', '....u....'], fluff, 23, 31, { lid: fluff[2], X: pose.eyesClosed ? fluff[2] : OUTLINE });
  };
  LOWER_FEET['lottie-underbed'] = 47;
  addGuest('wonders', {
    name: 'Lottie Underbed', needs: 'trophies-open', look: { animal: dustBunny }, voice: { voice: 'snuffle', tone: 8 },
    quest: { words: 'I am a dust bunny from your top shelf. Somebody came with a CLOTH! May I hide in your beard?', thanks: 'Atchoo! Nobody looks for dust in a king.', sorry: 'Then I roll under the carpet. It is full there.', change: { people: 3, gold: 1 } },
    story: `series | 3 | odd | soon
      I spent one night under your bed. Now there are forty of us! May the little ones say hello? | Atchoo! That means hello. All forty of them! | Then they stay under there. They hold your slippers. | p4 b-2
      One cup is so dirty that my children cannot slide on it any more! Will you dust a little? | Not everything! Leave us the back of the clock. | Then they slide on you. You are quite smooth. | p3
      The maid and I met. We both screamed! Now we have tea together on Mondays. Is that allowed? | She brings the cloth. As a table cloth! | Then we wave through the window. With dust. | g4 p3`,
    leads: [null, null, { errand: 'slide' }, { news: { yes: 'The maid and the dust have tea together. On Mondays.' } }],
  });

  // ================================================================ the neighbours, a season and the decrees
  const moat = (layer, pose) => {
    const { blue, green, white } = P;
    const step = swingOf(pose);
    ball(layer, 24, 45, 20, 4.6, blue, -0.08);
    for (let i = 0; i < 9; i += 1) layer.rect(6 + i * 4 + ((i % 2) * 1) + step, 43 + (i % 3) * 2, 3, 1, i % 2 ? blue[4] : white[3]);
    layer.shape([[18, 27], [30, 27], [36, 44], [12, 44]], blue, 0.08);
    [[16, 36, 5], [22, 39, 6], [29, 37, 4], [19, 32, 4], [26, 33, 3]].forEach(([x, y, long], i) => layer.rect(x + (i % 2 ? step : -step), y, long, 1, blue[4]));
    layer.rect(14, 29, 5, 3, blue[3]);
    layer.rect(12, 31, 3, 5, blue[3]);
    layer.rect(30, 30, 4, 3, blue[2]);
    layer.rect(33, 32, 3, 4, blue[2]);
    ball(layer, 24, 20, 8, 7.5, blue, 0.12);
    [[14, 17, 3, 12], [33, 18, 2, 10], [12, 21, 2, 7]].forEach(([x, y, w, h], i) => { layer.rect(x, y, w, h, blue[i === 1 ? 2 : 3]); layer.rect(x, y + h, w, 2, blue[4]); });
    layer.map(['....ii....', '.II.pp.II.', '.pIIppIIp.', 'zpppIIpppz', 'zzzPPPPzzz', '.zzllllzz.'], INK, 19, 9);
    art(layer, pose, ['WWWW.WWWW', 'WWXX.WWXX', 'WWee.WWee', '.........', '...uuu...'], blue, 21, 18, { lid: blue[3], lips: blue[1] });
    layer.map(['..WW.WW......', '..Wk.Wk......', '.llllllll....', 'lLlllllllllll', 'lllllkkkkkkkk', '.zzzzWzWzWzz.', '..zzzzzzzzz..'], INK, 31, 38 - (pose.mouthOpen ? 1 : 0)); // the only one who stayed with her
    layer.map(['.yy..', 'ykyo.', '.yyo.', 'yyyyy', 'gyyyg'], INK, 6, 38 + (step > 0 ? 1 : 0));
    layer.line(10, 44, 9, 34, green[2]);
    layer.rect(8, 31, 2, 4, P.brown[2]);
  };
  LOWER_FEET['moira-the-moat'] = 43;
  addGuest('travellers', {
    name: 'Moira the Moat', needs: 'neighbour-hills', look: { animal: moat }, voice: { voice: 'lilac', tone: 0.3, mark: 'row' },
    quest: { words: 'King Duncan moved his castle and forgot me! I am the MOAT! May I lie around yours, please?', thanks: 'Round and round! Your gate is only a little wet.', sorry: 'Then I stay a ditch. A ditch with dreams.', change: { people: 3, wood: -1 } },
    story: `series | 4 | odd | soon
      My crocodile eats only carrots now, and nobody is afraid of us! Will you teach him to growl? | "Grr, please." It is a start! | Then he waves at the enemy. They wave back. | p4 b-2
      King Duncan wrote to me! "The castle is so dry. Come home." I am so angry! Shall I go home? | I go! But first I let him wait a tide or two. | Then I stay with you! Look, he has cried on it! | g6 p2`,
    leads: [null, null, { answers: { yes: 'Go home', no: 'Stay here' }, then: { no: 'lodger-moira-stays' }, news: { yes: 'The moat went home to King Duncan. He swam to meet her.' } }],
  });

  Object.assign(HATS, {
    // A nightcap that hangs down to the shoulder, with the moon at the end.
    lodgerNightcap(brush) {
      brushRows(brush, ['.......CCCCC...', '....CCCCBBBCCC.', '..CCCBYBBBBBBCC', '.CCBBBBBBYBBBBC', '.CB.vvWWWWWWWWw', 'CCB.vwwwwwwwwww', 'CB.............', 'CB.............', '.YYY...........', 'YYYY...........', 'YY.............', 'YYYY...........', '.YYY...........'], INK, -5, -4);
    },
  });
  Object.assign(ITEMS, {
    lodgerSnuffer: rowsItem(10, 4, INK, ['......sss', '.....sSssx', '....sSsssx', '....xxxxxx', '....s.....', '...ss.....', '...s......', '...s......', '..ss......', '..s.......', '..s.......', '.s........']),
  });
  const beddingCloak = (brush) => {
    brushRows(brush, ['....VVVVV', '..VVVVVVV', '.VVUUUUUU', '.VUUYUUUU', 'VVUUUUUUU', 'VUUUUUYUU', 'VUUUUUUUU', 'VUYUUUUUU', 'VUUUUUUUU', 'VUUUYUUUU', 'VUUUUUUUU', 'VVUUUUUYU', '.VUUUUUUU', '.VVVVVVVV'], INK, -7, 8);
  };
  addGuest('travellers', {
    name: 'Old Bedtime', needs: 'neighbour-snow', voice: { voice: 'ambrose', tone: -6.5, mark: 'night' },
    look: {
      build: 'old', hair: 'white', beard: 'white', top: 'blue', skirt: 'blue', back: beddingCloak, hat: 'lodgerNightcap', item: 'lodgerSnuffer',
      front: (brush) => { brush(5, 11, 6, 6, W); brush(6, 17, 4, 2, W); brush(5, 11, 1, 6, P.white[2]); brush(7, 19, 2, 1, P.white[2]); },
      face: (brush, pose) => { if (!pose.eyesClosed) { brush(5, 5, 2, 1, P.skin[2]); brush(9, 5, 2, 1, P.skin[2]); } },
    },
    quest: { words: 'King Hugo is six years old, and he sent me away. I am BEDTIME! May I stay here at eight?', thanks: 'Good. Teeth first. And then... aaah... yaaawn.', sorry: 'Then stay up. I sit here. And look at you.', change: { people: 3, gold: -1 } },
    story: `series | 4 | plain | soon
      Your guards sleep at eight now. The robbers, too! It is a very fair night. Shall I go on? | Hush, little kingdom. The moon does the dishes. | Then the owls get everything. They planned this. | g5 b1
      Hugo wrote: "I am so tired, and nobody tells me to stop." Shall I go to the boy tonight? | One story, one glass of water. Then two more glasses. | Then I send him a yawn by mail. It is catching. | p4 g3`,
    leads: [null, null, { answers: { yes: 'Go to him', no: 'Stay a bit' }, news: { yes: 'King Hugo sleeps at last. The whole snow kingdom snores.' } }],
  });

  // She holds on to her twig, so she has brought it along.
  const lastLeaf = (layer, pose) => {
    const ramp = [P.red[1], P.red[2], P.orange[2], P.orange[3], P.orange[4]];
    const step = swingOf(pose);
    const sway = pose.mouthOpen ? 1 : 0;
    [[21 - step, 1], [26 + step, 2]].forEach(([x, tone]) => { layer.rect(x, 39, 2, 10, ramp[tone]); layer.rect(x, 48, 4, 2, P.brown[tone]); });
    layer.line(8, 13, 40, 11, P.wood[1]);
    layer.line(8, 14, 40, 12, P.wood[2]);
    layer.line(14, 13, 11, 10, P.wood[1]);
    layer.line(35, 11, 38, 9, P.wood[1]);
    layer.rect(29, 10, 4, 5, ramp[3]);
    layer.rect(29, 14, 4, 1, ramp[2]);
    layer.line(30, 15, 28, 21, ramp[2]);
    layer.line(31, 15, 29, 21, ramp[1]);
    art(layer, pose, [
      '..............4..............', '.............444.............', '......4......443......3......', '......44....44432....33......', '.4....444..4443322..333....3.', '.444..44444443332333332..332.', '..4444444444433333333333332..', '...44444433443333323333332...',
      '....444443344333323333332....', '..4444444433433323333333322..', '44444444444343323333333332222', '.4444444444433333333333332222', '..444444444433333333333222...', '....44444443333333333322.....', '....44444433333333333222.....', '...444444333333333333222.....',
      '..4444443333333333333322.....', '..444..333333233333322222....', '.......3333332333222..222....', '........33333233222....2.....', '.........333323222...........', '...........3323..............', '.............2...............',
    ].map((row) => row), ramp, 10, 18 + sway);
    art(layer, pose, ['kk......kk', '.WWWW.WWWW', '.WWXX.WWXX', '.WWee.WWee', '.WWWW.WWWW', '..........', '...uuuuu..', '...u...u..'], ramp, 19, 26 + sway, { lid: ramp[3], lips: ramp[0], k: ramp[1] });
    layer.rect(37, 26 + sway, 1, 2, P.blue[4]); // one drop of fear
  };
  LOWER_FEET['aurelia-holdfast'] = 44;
  addGuest('seasons', {
    name: 'Aurelia Holdfast', needs: 'season-autumn', look: { animal: lastLeaf }, voice: { voice: 'hazel', tone: 7.05 },
    quest: { words: 'I am the last leaf on your tree. All the others have jumped! Will you hold my hand first?', thanks: 'Not yet. Not yet. Not yet. Your hand is warm.', sorry: 'Then I hold my own. That makes a knot.', change: { people: 3, bread: -1 } },
    story: `series | 2 | plain | soon
      I JUMPED! I saw four roofs, a cat and my whole life! May I climb up and do it again? | Eeeee! Again! Again! Bring the ladder! | Then I throw smaller leaves. They like it, too. | w3 p2
      The first frost is here. I would like to be pressed in a big book! Is there a page free? | Page forty! Next to a very handsome clover. | Then I go under the snow and keep a spot warm. | p3 g3`,
    leads: [null, null, { news: { yes: 'The last leaf lives on page forty now. With a clover.' } }],
  });

  const royalSeal = (layer, pose) => {
    const { black, white, red, gold, wood } = P;
    const coat = [black[1], black[2], black[3], black[4], '#a7a2b8'];
    const step = swingOf(pose);
    ball(layer, 11, 45, 8, 4, coat);
    layer.map(['33....', '.333..', '..3322', '..2222', '.222..', '22....'], coat, 1, 40 + step);
    ball(layer, 20, 40, 11, 9.5, coat);
    ball(layer, 26, 31, 8, 11, coat);
    ball(layer, 27, 36, 6, 10, white, 0.02);
    ball(layer, 27, 40, 5.5, 5.5, red, 0.02); // the belly is the stamp
    layer.map(['y.y.y', 'yyyyy', 'yYyyy', '.yyy.'], INK, 25, 38);
    ball(layer, 28, 21, 8, 7, coat, 0.06);
    ball(layer, 33, 24, 5, 3.4, white, 0.02);
    layer.rect(36, 21, 3, 2, OUTLINE);
    layer.map(['w..', '.w.', 'w..'], INK, 29, 24);
    art(layer, pose, ['WWWW.WWW', 'WXXW.WXX', 'WeeW.Wee', '.WW..WW.'], coat, 26, 17, { lid: coat[2] });
    layer.rect(32, 26, 4, pose.mouthOpen ? 2 : 1, pose.mouthOpen ? MOUTH : white[0]);
    layer.map(['.3332.', '333322', '33222.', '3322..', '.22...'], coat, 15, 37 - (pose.mouthOpen ? 2 : 0));
    layer.map(['..322.', '.33222', '.33222', '..3222', '...222'], coat, 32, 40);
    layer.rect(24, 47, 9, 3, coat[2]);
    layer.map(['.nNNm.', '.nNNm.', '..Nm..', '..Nm..', '.nNNm.', 'nNNNNm', 'rrrrrR'], INK, 34 + (step > 0 ? 1 : 0), 13); // a stamp on the nose, of course
    layer.map(['y..y..y', 'yy.y.yy', 'yYyyyyy', 'ggggggg'], INK, 21, 11);
    if (pose.smiling) layer.rect(25, 23, 2, 1, gold[2]);
    layer.dot(20, 44, wood[4]);
  };
  LOWER_FEET['sigrid-sealfast'] = 47;
  addGuest('animals', {
    name: 'Sigrid Sealfast', needs: 'decrees-open', look: { animal: royalSeal }, voice: { voice: 'hound', tone: 5, mark: 'stamp' },
    quest: { words: 'Ow-ow! (She heard that every law needs a royal seal. Here she is! May she begin today?)', thanks: 'OW! (She lands on your letter, belly first. Done!)', sorry: 'Ow. (She rolls out and stamps the doormat.)', change: { gold: 4, bread: -2 } },
    story: `series | 4 | plain | soon
      Ow! (She has sealed the door, the soup and one guard. He may not be opened! Is that right?) | Ow! (He is official now. He stands even straighter.) | Ow... (She peels him. He is a little sad.) | p3 g1
      Ow-ow! (She is out of red wax and has used jam. The ants signed it, too. Does it count?) | Ow! (Two hundred ants bow. They are lawyers now.) | Ow. (She licks the law. It was a good one.) | b-3 p5
      Ow! (Her mother is here. She was the GREAT seal of the sea! May she stamp the whole hall?) | OW! (The floor says "By order of the king" now.) | Ow. (She stamps only her daughter. With love.) | g5 p2`,
    leads: [null, null, { news: { yes: 'Two hundred ants work as lawyers now. They carry a lot.' } }, null],
  });
}
