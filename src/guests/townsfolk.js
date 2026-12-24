// People of the town and the court with trades that nobody has heard of. Most of them carry their trade with them:
// a door on the back, a lemonade stand, a bed or a cloud.
{
  const GROUP = 'townsfolk';
  const P = PALETTE;
  const WHITE = '#ffffff';
  const OPEN_MOUTH = '#7a1f2e';

  // Letters that every picture may use, mostly a light and a dark one of each colour.
  const INK = {
    o: OUTLINE, W: WHITE, w: P.white[2], v: P.white[1],
    r: P.red[3], R: P.red[2], q: P.red[1],
    y: P.gold[3], Y: P.gold[4], g: P.gold[2], G: P.gold[1],
    a: P.orange[3], A: P.orange[2],
    b: P.blue[3], B: P.blue[2], c: P.blue[4], C: P.blue[1],
    l: P.leaf[3], L: P.leaf[4], k: P.leaf[2], K: P.leaf[1],
    p: P.pink[3], P: P.pink[2], i: P.pink[4],
    t: P.wood[3], T: P.wood[4], u: P.wood[2], U: P.wood[1],
    f: P.plaster[3], F: P.plaster[4], e: P.plaster[2], E: P.plaster[1],
    s: P.stone[3], S: P.stone[4], d: P.stone[2], D: P.stone[1],
    n: P.black[2], N: P.black[1], m: P.black[3],
    h: P.skin[3], H: P.skin[2], x: P.skin[4],
    z: P.purple[2], Z: P.purple[3],
  };

  // Puts a part on what is there. Where it covers something it gets its own dark edge.
  const stampEdged = (layer, part) => {
    const { width, height } = layer;
    const pixelsOf = ({ context }) => context.getImageData(0, 0, width, height).data;
    const own = pixelsOf(part);
    const under = pixelsOf(layer);
    const isFilled = (pixels, x, y) => x >= 0 && y >= 0 && x < width && y < height && pixels[(y * width + x) * 4 + 3] > 0;
    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        if (isFilled(own, x, y) || !isFilled(under, x, y)) continue;
        const isEdge = isFilled(own, x - 1, y) || isFilled(own, x + 1, y) || isFilled(own, x, y - 1) || isFilled(own, x, y + 1);
        if (isEdge) layer.dot(x, y, OUTLINE);
      }
    }
    layer.stamp(part);
  };
  const edged = (layer, draw) => {
    const part = new PixelLayer(layer.width, layer.height);
    draw(part);
    stampEdged(layer, part);
  };
  // An item made of parts that lie on each other and on the person, every part with its own edge.
  const edgedItem = (...draws) => (layer, x, y, side) => {
    draws.forEach((draw) => edged(layer, (part) => draw(itemBrush(part, x, y, side))));
  };
  const plainItem = (draw) => (layer, x, y, side) => draw(itemBrush(layer, x, y, side));

  // The same for a hat or something on the back, where only a brush is at hand: the parts lie on each other.
  const layered = (brush, ...draws) => {
    const squares = new Map();
    const keyOf = (x, y) => `${x},${y}`;
    draws.forEach((draw) => {
      const part = new Map();
      draw((left, top, width, height, color) => {
        for (let y = top; y < top + height; y += 1) for (let x = left; x < left + width; x += 1) part.set(keyOf(x, y), color);
      });
      [...part.keys()].forEach((key) => {
        const [x, y] = key.split(',').map(Number);
        [keyOf(x - 1, y), keyOf(x + 1, y), keyOf(x, y - 1), keyOf(x, y + 1)].forEach((next) => {
          if (squares.has(next) && !part.has(next)) squares.set(next, OUTLINE);
        });
      });
      part.forEach((color, key) => squares.set(key, color));
    });
    squares.forEach((color, key) => brush(...key.split(',').map(Number), 1, 1, color));
  };

  // A round thing in clear bands of one ramp, light from the top left.
  const ball = (brush, centerX, centerY, radiusX, radiusY, ramp, bias = 0) => {
    for (let y = Math.floor(centerY - radiusY); y <= centerY + radiusY; y += 1) {
      for (let x = Math.floor(centerX - radiusX); x <= centerX + radiusX; x += 1) {
        const nx = (x + 0.5 - centerX) / radiusX;
        const ny = (y + 0.5 - centerY) / radiusY;
        const distance = nx * nx + ny * ny;
        if (distance > 1) continue;
        const brightness = 0.44 - nx * 0.28 - ny * 0.38 + Math.sqrt(1 - distance) * 0.28 + bias;
        brush(x, y, 1, 1, ramp[clamp(Math.floor(brightness * ramp.length), 1, ramp.length - 1)]);
      }
    }
  };
  const rowsAt = (brush, left, top, rows, extra) => brushRows(brush, rows, extra ? { ...INK, ...extra } : INK, left, top);

  // ---- for those who are drawn as one whole figure
  const brushOf = (layer) => (x, y, width, height, color) => layer.rect(x, y, width, height, color);
  const drawHeadAt = (layer, look, pose, left, top) => drawCastHead(layer, look, pose, castColors(look, pose), left, top, false);
  const LAST_LEG_ROWS = 5;
  const drawFeet = (layer, look, pose, left) => {
    const rows = TROUSER_ROWS[pose.legs].slice(-LAST_LEG_ROWS);
    layer.map(rows, castColors(look, pose), left, SPRITE.footY - rows.length);
  };
  const stepOf = ({ legs }) => ({ stride: 1, pass: -1 }[legs] || 0);

  const moustache = (hair) => (brush) => {
    brush(3, 7, 7, 1, hair[1]);
    brush(2, 6, 1, 1, hair[1]);
    brush(10, 6, 1, 1, hair[1]);
  };
  const cheeks = (color) => (brush) => { brush(3, 7, 2, 1, color); brush(9, 7, 1, 1, color); };

  // ---- a woman who sells doors, from door to door. The cat lives in the smallest one.
  const doorOnBack = (brush) => rowsAt(brush, -12, -7, [
    '....llllllk....', '..lllkkkkkkkK..', '.llkkkkkkkkkkK.', 'llkkkkkkkkkkkKK', 'lkkKKKKKKKKkkkK', 'lkkKWcbbbcKkkkK', 'lkkKcbbbbbKkkkK', 'lkkKbbbbbBKkkkK',
    'lkkKKKKKKKKkkkK', 'lkkLLLLLLLLkkkK', 'lkkkkkkkkkkkkkK', 'lkkYyyyygkkkkkK', 'lkkgoooogkkkkkK', 'lkkkkkkkkkkkkkK', 'lYykkkkkkkkkkkK', 'lygkkkkkkkkkkkK',
    'lkkkkkkkkkkkkkK', 'lkKooooooooKkkK', 'lkKoaooooaoKkkK', 'lkKoaaaaaaoKkkK', 'lkKoaoaaoaoKkkK', 'lkKoaaPaaaoKkkK', 'lkKoWWaaWWoKkkK', 'lkkkkkkkkkkkkkK', 'KKKKKKKKKKKKKKK',
  ]);
  ITEMS.townKey = rowsItem(11, 2, INK, ['.YYYy.', 'Yy..yg', 'Yy..yg', 'Yy..yg', '.yyyg.', '..Yg..', '..Yg..', '..Yg..', '..Yg..', '..Yg..', '..Yg..', '..Yyyg', '..Yg..', '..Yyyg', '..Yyg.']);
  addGuest(GROUP, {
    name: 'Opal Knockwell',
    look: {
      skin: 'brown', hair: 'black', top: 'blue', legs: 'black', hat: 'scarf', scarf: 'orange', item: 'townKey', back: doorOnBack,
      front(brush) { [[1, 10], [8, 10]].forEach(([x, y]) => brush(x, y, 2, 6, P.wood[1])); brush(1, 13, 9, 1, P.wood[2]); },
      face: cheeks(SKIN_TONES.brown[2]),
    },
    voice: { voice: 'poppy', tone: 0.75 },
    quest: {
      words: 'I sell doors from door to door, Your Majesty, but everybody has one! Do you need a door?',
      thanks: 'You will love it. It opens. It closes. It has everything!', sorry: 'One door closes, and... oh. The cat opened it again.',
      change: { gold: -20, wood: 6 },
    },
    story: `varied | 5 | plain | often
      Somebody bought my door but has no house, Your Majesty! May I sell him four walls too? | He is so happy. He goes in and out all day long. | Then he must knock at his own meadow. | w-4 g6
      I left one door in the middle of a field, and now there is a queue! May I ask for a coin? | One coin to go in, and two to come out! | Then please shut it. There is a draught in the field. | g5 p-1
      The cat has a door in the door. Now the mouse wants one in the cat's door! May I saw? | And next week, the flea! | Then the mouse must ring the bell. | w3 g1`,
  });

  // ---- the lord who put something between two breads, and wears it
  const sandwich = (brush) => rowsAt(brush, -5, 10, [
    '...tttttttttttttttt...', '.tFFFFFFFFFFFFFFFFFFu.', '.tFFfFFFFFFFfFFFFfFfu.', '.uuuuuuuuuuuuuuuuuuuu.', 'lLllLlllLLllLllLlllLlk', 'k.lkkllkklkkllkklkkl.k', '.RrrRRrrrRRRrrrRRRrrR.',
    'YYYYYYYYyyyyyyyyyyyygg', '.pipppyyppppiipygppPP.', '.PPPPPPyPPPPPPPPPPPPP.', '.tFFFFFFFFFFFFFFFFFFu.', '..uuuuuuuuuuuuuuuuuu..',
  ]);
  const lordsArms = (brush) => {
    [[-7, 0], [16, 1]].forEach(([x, dark]) => {
      brush(x, 13, 3, 3, P.purple[dark ? 1 : 2]);
      brush(x, 16, 3, 1, WHITE);
      brush(x, 17, 3, 2, P.skin[dark ? 2 : 3]);
    });
  };
  ITEMS.townSandwich = edgedItem(sandwich, lordsArms);
  HATS.townOlive = (brush) => {
    HATS.crownlet(brush);
    brush(5, -13, 1, 12, P.wood[4]);
    rowsAt(brush, 2, -10, ['..lll..', '.lLlrR.', 'lLllRRk', 'lllllkk', '.lllkk.', '..kkk..']);
  };
  addGuest(GROUP, {
    name: 'Lord Ludo Crustworth', rank: 'noble',
    look: {
      hair: 'black', top: 'purple', legs: 'white', hat: 'townOlive', item: 'townSandwich',
      face(brush) {
        moustache(P.black)(brush);
        brush(8, 4, 3, 1, P.gold[3]);
        brush(10, 5, 1, 2, P.gold[3]);
        brush(8, 5, 1, 2, OUTLINE);
      },
    },
    voice: { voice: 'basil', tone: 1.75, mark: 'bite' },
    quest: {
      words: 'I put ham between two breads, Your Majesty, and it changed my life. May I tell the world?',
      thanks: 'Ham in the middle! Bread outside! Ha! So simple!', sorry: 'Then I shall go on eating it in secret. In bed.',
      change: { bread: -3, people: 4 },
    },
    story: `series | 5 | odd | sometimes
      A man in town puts the bread INSIDE the ham, Your Majesty! May I write a law, and quickly? | Rule one: bread outside. There is no rule two. | Then nobody will know where to hold it! | g4 p-1
      My best sandwich fell down, Your Majesty, on the open side. May we be sad for one day? | At noon we are all silent. With our mouths full. | You are right. I ate it anyway. It was crunchy. | b-2 p4
      I had a dream of a THIRD bread, Your Majesty. In the middle! May I go that far? | Stand back! This could be the end of lunch! | You are wise. The world is not ready. | b-4 g6`,
  });

  // ---- she collects stamps, and looks at them very closely
  const LENS = [
    '...ggYYy...', '.gYcccccyg.', '.YcWWWWWcy.', 'gcWWWWWWWcg', 'YWWWbbbWWWy', 'YWWbWoobWWy', 'YWWbooobWWy', 'gcWWbbbWWcg', '.ycWWWWWcg.', '.gyccccccg.', '...yyggg...',
  ];
  const CLOSED_LENS = [
    '...ggYYy...', '.gYcccccyg.', '.YcHHHHHcy.', 'gcHHHHHHHcg', 'YHHHHHHHHHy', 'YHHHHHHHHHy', 'YoHHHHHHHoy', 'gcoooooooog', '.ycHHoHHcg.', '.gyccccccg.', '...yyggg...',
  ];
  const bigEye = (brush, pose) => {
    [[9, 0, 1], [7, 1, 2], [6, 3, 5], [7, 8, 2], [9, 10, 1]].forEach(([x, y, height]) => brush(x, y, 1, height, OUTLINE));
    if (!pose.eyesClosed) brush(4, 5, 1, 2, WHITE); // the other eye, at its real size
    rowsAt(brush, 7, 0, pose.eyesClosed ? CLOSED_LENS : LENS, { H: SKIN_TONES.dark[3] });
  };
  ITEMS.townLensHandle = plainItem((brush) => { brush(12, 11, 2, 6, P.wood[2]); brush(12, 11, 1, 6, P.wood[4]); brush(11, 14, 3, 2, SKIN_TONES.dark[3]); });
  HATS.townStampHat = (brush) => {
    brush(1, -1, 10, 3, P.teal[1]);
    brush(1, -1, 6, 2, P.teal[2]);
    rowsAt(brush, 0, -12, ['W.W.W.W.w', 'WWWWWWWWw', '.WbbybbWw', 'WWbyyybWw', '.Wbhhhbww', 'WWbhohbWw', '.Wbuuubww', 'WWRRRRRWw', '.WWWWWWWw', 'WWWWWWWWw', 'w.w.w.w.w']);
  };
  const stampsOnDress = (brush) => [[1, 12, 'red'], [6, 13, 'gold'], [3, 17, 'blue'], [7, 18, 'pink']].forEach(([x, y, color]) => {
    brush(x, y, 4, 4, WHITE);
    brush(x + 1, y + 1, 2, 2, P[color][2]);
    brush(x + 1, y + 1, 1, 1, P[color][4]);
  });
  addGuest(GROUP, {
    name: 'Phoebe Lickwell',
    look: { skin: 'dark', hair: 'grey', style: 'long', top: 'teal', skirt: true, hat: 'townStampHat', item: 'townLensHandle', front: stampsOnDress, face: bigEye },
    voice: { voice: 'poppy', tone: 2.6, mark: 'stamp' },
    quest: {
      words: 'My book needs a stamp with your face on it, Your Majesty! May we print one for all letters?',
      thanks: 'Thousands of people will lick the back of your head!', sorry: 'Then the duck stays on the stamp. He is so proud.',
      change: { gold: -20, people: 2 },
    },
    story: `changer | 5 | odd | sometimes | | gold
      They printed you upside down, Your Majesty! Now everybody wants it. May I sell them all? | Could you stand on your head? Then it would be right. | Then we must turn all the envelopes. | g6 p-1
      I lost a tiny stamp in this hall, Your Majesty. May everybody lie down and look for it? | Found it! It was on my nose. You may get up. | Then nobody moves until spring, please. | p4 b-1`,
  });

  // ---- he loves to stand in a queue, and brings somebody to stand behind him
  const bernard = (brush) => {
    rowsAt(brush, -15, 0, [
      '..uuuuuu..', '..uttttu..', 'uuuuuuuuuU', '.TTTTTTTt.', '.ToTTTToT.', '.ToTTTToT.', '.aTTTTTTa.', '.TTuTTuTt.', '.TTTuuTTt.', '..TTTTTt..', '...TTTt...', '.CCCTTCCC.', 'CbbbCCbbbC', 'CbbbbbbbBC', 'CbbbYbbbBC',
      'CbbbbbbbBC', 'CbbbYbbbBC', 'CbbbbbbbBC', 'CCCCCCCCCC', '...uttu...', 'tttttttttt', 'uuuuuuuuuu', '.no....no.', '.nn....nn.',
    ]);
  };
  HATS.townBowler = (brush) => {
    brush(2, -4, 8, 4, P.brown[2]);
    brush(3, -5, 6, 1, P.brown[2]);
    brush(3, -4, 3, 2, P.brown[4]);
    brush(2, -1, 8, 1, P.brown[0]);
    brush(-1, 0, 14, 2, P.brown[2]);
    brush(-1, 0, 7, 1, P.brown[3]);
    rowsAt(brush, 2, -10, ['.......W.W.', '..pii..L.L.', '.pPPPi.L.L.', '.pPiPp.LLL.', '.PPppPlLoL.', 'llPPPlllLl.', 'kllllllll..']); // a snail, who will be there first
  };
  const TICKET = ['WWWWWWWw', 'WWWRRWWw', 'WWRRRWWw', 'WWWRRWWw', 'WWWRRWWw', 'WWRRRRWw', 'WWWWWWWw', 'wwwwwwww'];
  const MIRRORED_TICKET = TICKET.map((row) => [...row].reverse().join('')); // so the number can be read whichever way he looks
  ITEMS.townTicket = (layer, x, y, side) => rowsAt(itemBrush(layer, x, y, side), 12, 8, side > 0 ? TICKET : MIRRORED_TICKET);
  addGuest(GROUP, {
    name: 'Quentin Linger',
    look: {
      skin: 'tan', hair: 'grey', top: 'leaf', legs: 'dirt', hat: 'townBowler', item: 'townTicket', back: bernard,
      face(brush) { brush(3, 7, 7, 1, P.grey[4]); brush(3, 8, 2, 1, P.grey[3]); brush(9, 8, 1, 1, P.grey[3]); },
    },
    voice: { voice: 'ben', tone: -4.4 },
    quest: {
      words: 'Bernard here is made of wood, so I am never last in the queue. May we queue once more?',
      thanks: 'To the end, Bernard! What a wonderful morning!', sorry: 'Over already? And we came five hours early!',
      change: { people: 3, bread: -1 },
    },
    story: `varied | 4 | odd | often
      Thirty people stand behind me, and nobody knows what for. May I sell them tickets? | Number thirty-one, please! No, I do not know either. | Then we will simply stand here. It is lovely. | g6 p-1
      The baker served Bernard before me, Your Majesty! He never says a word. Is that fair? | You are right. He was very patient. | He did not even blink. He knows what he did. | b3
      A good queue needs a rope and two posts, Your Majesty. May I have some wood? I can wait. | No hurry! Please take much longer than that. | Then I will wait for a yes. Hooray! | w-2 p3`,
  });

  // ---- the mayor of three houses. He wears the whole village.
  HATS.townVillage = (brush) => rowsAt(brush, -5, -12, [
    '..................r...', '.................WWya.', '..........u......WoW..', '.........uuu..v..WWW.w', '........aaaauovo.WWWWw', '...B...aaaaaauvo.wWWw.', '..bBB.oAAAAAAAuo.TTTt.', '.bbBBBoFFFFFfeooTTTTtt',
    'bbbBBBBoFoFofeotttttuu', '.FFFfeooFoFofeooTttuU.', '.FoFfeooFFFFfeooToouU.', '.FFFueooFFuufeooToouU.', 'lLlllLlllLllllLlllllLk', 'kkkkkkkkkkkkkkkkkkkkkk', '...uUuuUuuuuUuuUuuU...',
  ]);
  const chainOfOffice = (brush) => {
    [[1, 11], [2, 13], [4, 14], [7, 14], [9, 13], [10, 11]].forEach(([x, y]) => { brush(x, y, 2, 2, P.gold[3]); brush(x, y, 1, 1, P.gold[4]); });
    rowsAt(brush, 4, 16, ['yyyy', 'yWry', 'yWWy', '.gg.']);
  };
  addGuest(GROUP, {
    name: 'Osmund Threeroof',
    look: {
      build: 'round', hair: 'grey', beard: 'grey', top: 'blue', legs: 'black', hat: 'townVillage', front: chainOfOffice,
      face: cheeks(P.red[4]),
    },
    voice: { voice: 'basil', tone: -0.75, mark: 'cluck' },
    quest: {
      words: 'I am the mayor of Nook, Your Majesty. Three houses, one for the hen. May we have a fourth?',
      thanks: 'Four houses! We are nearly a city! I must tell the hen.', sorry: 'The hen said you would say no. She is never wrong.',
      change: { wood: -5, people: 4 },
    },
    story: `series | 5 | plain | sometimes
      We held an election, Your Majesty, and the hen won. May I give her my golden chain? | It goes round her four times. She looks very grand. | Good. I counted again, and two of the votes were eggs. | b5
      Her first law: breakfast at four in the morning! We are so tired. May I be mayor again? | She took it well. She pecked only two of us. | Then good night, Your Majesty. It is nearly noon. | w5 b-2
      Nook has a road now, Your Majesty! It goes around the hen house. May we have a town gate? | How grand! Next year we build a wall for it. | Then anybody can walk in. And both of them do. | w-4 g6`,
  });

  // ---- he looks nearly like the king
  const checks = (brush, left, top, width, height) => {
    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        const isRed = (Math.floor((left + x + 40) / 2) + Math.floor(y / 2)) % 2 === 0;
        brush(left + x, top + y, 1, 1, isRed ? P.red[2] : P.white[3]);
      }
    }
  };
  const tableclothBack = (brush) => {
    checks(brush, -3, 11, 18, 4);
    checks(brush, -4, 15, 20, 6);
    for (let x = -4; x < 16; x += 2) brush(x, 21, 1, 2, WHITE);
  };
  const tableclothFront = (brush) => {
    checks(brush, -1, 10, 4, 11);
    checks(brush, 9, 10, 4, 11);
    brush(3, 10, 1, 11, WHITE);
    brush(8, 10, 1, 11, P.white[2]);
    brush(-1, 15, 2, 2, P.skin[3]);
    brush(11, 15, 2, 2, P.skin[2]);
  };
  const fork = (x, y, stem) => (brush) => {
    [0, 2, 4].forEach((tine) => brush(x + tine, y, 1, 4, tine < 4 ? P.stone[4] : P.stone[3]));
    brush(x, y + 4, 5, 1, P.stone[4]);
    brush(x + 1, y + 5, 3, 1, P.stone[4]);
    brush(x + 3, y + 5, 1, 1, P.stone[2]);
    brush(x + 1, y + 6, 2, stem, P.stone[4]);
    brush(x + 3, y + 6, 1, stem, P.stone[2]);
  };
  HATS.townForkCrown = (brush) => layered(brush, fork(-3, -10, 3), fork(10, -10, 3), fork(3, -13, 6), (own) => {
    own(-1, -2, 14, 3, P.gold[3]); // the ring of a barrel
    own(-1, -2, 8, 1, P.gold[4]);
    own(9, -1, 4, 2, P.gold[2]);
    [1, 5, 9].forEach((x) => own(x, -1, 2, 1, P.red[2]));
  });
  const broomBeard = (brush, pose) => {
    brush(1, 6, 1, 1, WHITE); // the string that holds it
    brush(2, 7, 1, 1, WHITE);
    brush(10, 7, 1, 1, WHITE);
    brush(3, 8, 7, 1, P.red[2]);
    brush(5, 7, 3, 1, pose.mouthOpen ? OPEN_MOUTH : P.skin[1]);
    brush(2, 9, 9, 5, P.gold[2]);
    [2, 5, 8].forEach((x, i) => brush(x, 9, 2, 6 + (i % 2), P.gold[3]));
    [4, 10].forEach((x) => brush(x, 10, 1, 4, P.gold[1]));
  };
  const LEEK = [
    'k..l...k', 'kl.lk.lk', '.kllkll.', '.klllkk.', '..lllk..', '..lLlk..', '..LLlk..', '..FLLl..', '..WFLe..', '..WWFe..', '..WWFe..', '..WWFe..', '..WWFe..', '..WWFe..', '..WWFe..', '..WWwe..', '.WWWwwe.', '..v.v...',
  ];
  ITEMS.townLeek = edgedItem((brush) => { rowsAt(brush, 12, -3, LEEK); brush(13, 14, 4, 2, P.skin[3]); });
  addGuest(GROUP, {
    name: 'Ned Nearly',
    look: { build: 'round', hair: 'brown', top: 'plaster', legs: 'plaster', hat: 'townForkCrown', item: 'townLeek', back: tableclothBack, front: tableclothFront, face: broomBeard },
    voice: { voice: 'ben', tone: 2.3 },
    quest: {
      words: 'Nobody can tell us apart, Your Majesty! May I sit up there while you have a nap?',
      thanks: 'Ahem! More soup for everybody! Was that right?', sorry: 'I understand. Two of us would be too handsome.',
      change: { bread: -3, people: 4 },
    },
    story: `varied | 4 | odd | often
      I opened a bridge for you, Your Majesty. It was a plank, but they cheered! May I go on? | Tomorrow I open a jar of jam! The whole town will come. | Then who cuts the ribbon? I have already tied it on. | w-1 p3
      A duke gave me a bag of gold, Your Majesty. He thought that I was you! Do you want it? | He bowed as well. I will keep the bow. | Then I will buy a real beard. This one sweeps. | g5
      My beard fell into the soup last night, and all your guests clapped. Shall I do it again? | Tonight with the crown! Watch out for the forks. | Then I will only drop the spoon. Like you do. | b-2 g4`,
  });

  // ---- she is the judge when vegetables quarrel
  const FLORETS = [[-1.5, 5.5, 3, 3.2], [13, 5.5, 3, 3.2], [-0.5, 0.5, 3.6, 3.4], [12, 0.5, 3.6, 3.4], [6, -3, 5, 4], [1.5, -2.5, 3.6, 3.4], [10, -2.5, 3.6, 3.4], [6, -0.5, 3, 2.4]];
  const cabbageLeaf = (left, top, rows) => (brush) => rowsAt(brush, left, top, rows);
  HATS.townCauliflower = (brush) => layered(brush,
    cabbageLeaf(-6, -3, ['.lL...', 'lLk...', 'lLkk..', 'llLkk.', 'llLkk.', 'klLkkk', 'kllLkk', 'kllLkk', '.kllLk', '.kkllL', '..kkll', '...kkk', '....kk']),
    cabbageLeaf(12, -3, ['...lk.', '...klk', '..kklk', '.kklkk', '.kklkk', 'kkllkK', 'kklkkK', 'kklkkK', 'klkkK.', 'lkkKK.', 'kkKK..', 'KKK...', 'KK....']),
    ...FLORETS.map(([x, y, radiusX, radiusY]) => (own) => ball(own, x, y, radiusX, radiusY, P.white, 0.14)));
  const scales = (brush) => rowsAt(brush, 13, 0, [
    '......yy......', '.YYYYYyyyyggg.', '.y....yy....g.', '.y....yy....g.', 'y.y...yy...g.g', 'y.y...yy...g.g', 'ylky..yy..k.lg', 'rrRr..yy...lk.', 'rRRR..yy..aaA.', 'rRRq..yy.aaA..', 'YYYy..yy.yyyg.', '.yy...yy..gg..', '......yy......',
    '......yy......', '....hhhh......', '....hhhH......', '......yg......', '......yg......', '.....yyyg.....',
  ], { h: SKIN_TONES.brown[3], H: SKIN_TONES.brown[2] });
  ITEMS.townScales = edgedItem(scales);
  addGuest(GROUP, {
    name: 'Judge Lettice Marrow', rank: 'court',
    look: {
      skin: 'brown', hair: 'white', top: 'black', skirt: true, hat: 'townCauliflower', item: 'townScales',
      front(brush) { rowsAt(brush, 4, 10, ['WWWw', 'WWWw', '.WWw', 'WWWw', '.Ww.']); brush(1, 21, 10, 1, P.leaf[2]); },
      face(brush) { brush(4, 4, 2, 1, P.white[2]); brush(8, 4, 2, 1, P.white[2]); },
    },
    voice: { voice: 'henny', tone: -2.25 },
    quest: {
      words: 'The tomato says it is a fruit, Your Majesty. The carrots are furious. May I judge them?',
      thanks: 'Silence in the basket! The leek speaks first.', sorry: 'Then they must talk it over in the soup.',
      change: { bread: 5, wood: -1 },
    },
    story: `varied | 5 | odd | sometimes
      An onion made the whole market cry, Your Majesty. May I lock it in the cellar? | One week! And no visits without a handkerchief. | Then it is free. Oh dear, now I am crying too. | b4
      This potato has your nose, Your Majesty, and now it wants a small crown. Shall we allow it? | It bowed! No. It rolled off the table. | Then back in the sack, with all its cousins. | g-1 b5
      The beans climbed over a wall at night, right into a bedroom! May I send them home? | Walk, please! No climbing! Oh, they are so slow. | Then that poor man must share his pillow. | b6 p-1`,
  });

  // ---- a very small person with a very big company
  const STAND = { left: 9, width: 30 };
  const lemonadeStand = (layer, pose) => {
    const brush = brushOf(layer);
    const look = { build: 'child', skin: 'tan', hair: 'black', style: 'braids', top: 'red', legs: 'blue' };
    drawFeet(layer, look, pose, 18);
    [12, 34].forEach((x) => { brush(x, 18, 2, 18, P.wood[3]); brush(x + 1, 18, 1, 18, P.wood[1]); });
    edged(layer, (part) => {
      drawHeadAt(part, look, pose, 18, 23);
      const own = brushOf(part);
      own(20, 18, 8, 5, P.black[2]); // the hat of a director
      own(20, 18, 3, 4, P.black[3]);
      own(20, 22, 8, 1, P.gold[3]);
      own(17, 23, 14, 1, P.black[2]);
      own(17, 23, 6, 1, P.black[3]);
    });
    edged(layer, (part) => rowsAt(brushOf(part), 13, 28, ['..yy...', '.yYyg..', '.yyggy.', '.yyyYyg', 'yYygyyg'])); // lemons
    edged(layer, (part) => rowsAt(brushOf(part), 30, 24, ['WccbW.', 'cYYyb.', 'cYyybW', 'cYyygW', 'cYyybW', 'cYyyb.', 'cYygb.', 'cYyyb.', '.yygb.']));
    edged(layer, (part) => {
      const own = brushOf(part);
      own(10, 34, 28, 11, P.plaster[3]);
      own(10, 34, 8, 11, P.plaster[4]);
      own(32, 34, 6, 11, P.plaster[2]);
      own(9, 33, 30, 2, P.wood[3]);
      own(9, 33, 30, 1, P.wood[4]);
      own(10, 44, 28, 1, P.wood[2]);
      [17, 29].forEach((x) => own(x, 32, 3, 2, SKIN_TONES.tan[3]));
      rowsAt(own, 18, 36, ['....yyyyl...', '..yYYyyyyy..', '.yYYyyyyyyg.', 'yyYyyyyyyygg', '.yyyyyyyygg.', '..gyyyyygg..', '....gggg....']);
      [12, 32].forEach((x) => rowsAt(own, x, 36, ['...r', 'c.rc', 'cyrc', 'cyyc', 'cyyc', '.cc.']));
    });
    edged(layer, (part) => {
      const own = brushOf(part);
      for (let column = 0; column < STAND.width; column += 1) {
        const stripe = Math.floor(column / 5) % 2 === 0;
        const isRound = column % 5 > 0 && column % 5 < 4;
        const x = STAND.left + column;
        const slant = column === 0 || column === STAND.width - 1 ? 1 : 0;
        own(x, 11 + slant, 1, 7 - slant, stripe ? P.gold[3] : WHITE);
        own(x, 11 + slant, 1, 1, stripe ? P.gold[4] : WHITE);
        own(x, 16, 1, isRound ? 4 : 3, stripe ? P.gold[2] : P.white[2]);
      }
    });
  };
  addGuest(GROUP, {
    name: 'Olive Squeezley', look: { animal: lemonadeStand },
    voice: { voice: 'poppy', tone: 5.6, mark: 'coin1' },
    quest: {
      words: 'My company has one lemon and eleven offices, Your Majesty. May I open the twelfth here?',
      thanks: 'Deal! My people will talk to yours. I need people!', sorry: 'I shall write you down as a maybe.',
      change: { wood: -2, gold: 30 },
    },
    story: `series | 4 | plain | often
      I had a meeting with myself and I was late, so I lost my job! May I have me back? | I start on Monday. I am very strict with me. | Then I will work against me. I know all my tricks! | g4 b-1
      The lemon is gone, Your Majesty, so I sell water with a story. May I ask double for it? | Once there was a lemon... one coin, please! | Then I will sell the story dry. | g6 p-1
      I sold my whole company for a frog, Your Majesty. A good frog! May I start a new one? | Frogonade! No. I must think about the name. | Then I shall retire. I am nearly eight. | w-3 g6`,
  });

  // ---- somewhere behind this tuba there is a man
  const TUBA = { x: 24, y: 33, outerX: 13.5, outerY: 11.5, innerX: 7.6, innerY: 6.4 };
  const roundness = (x, y, radiusX, radiusY) => Math.abs(x / radiusX) ** 2.6 + Math.abs(y / radiusY) ** 2.6;
  const tubaPlayer = (layer, pose) => {
    const brush = brushOf(layer);
    const look = { hair: 'brown', top: 'red', legs: 'blue' };
    const gold = P.gold;
    drawFeet(layer, look, pose, 18);
    brush(18, 42, 12, 4, P.blue[2]);
    brush(17, 26, 14, 14, P.skin[3]); // all that can be seen of him
    brush(17, 26, 14, 2, P.brown[2]);
    brush(17, 26, 7, 1, P.brown[3]);
    const cheek = pose.mouthOpen ? 4 : 3;
    brush(17, 35 - cheek + 1, cheek, cheek, P.red[4]);
    brush(31 - cheek, 35 - cheek + 1, cheek, cheek, P.red[4]);
    if (pose.eyesClosed) [20, 26].forEach((x) => brush(x, 32, 3, 1, OUTLINE));
    else [20, 26].forEach((x) => { brush(x, 30, 3, 3, WHITE); brush(x + 1, 30, 2, 3, OUTLINE); brush(x + 1, 30, 1, 1, WHITE); });
    if (pose.smiling) [20, 26].forEach((x) => brush(x, 33, 3, 1, P.skin[2]));
    [20, 26].forEach((x) => brush(x, 28, 3, 1, P.brown[2]));
    edged(layer, (part) => {
      for (let y = 20; y < 46; y += 1) {
        for (let x = 9; x < 39; x += 1) {
          const dx = x + 0.5 - TUBA.x;
          const dy = y + 0.5 - TUBA.y;
          const outer = roundness(dx, dy, TUBA.outerX, TUBA.outerY);
          const inner = roundness(dx, dy, TUBA.innerX, TUBA.innerY);
          if (outer > 1 || inner < 1) continue;
          const across = (inner - 1) / (inner - 1 + (1 - outer) * 6 + 0.001); // 0 inside, 1 outside
          const isLit = dx + dy < 0;
          const tone = across > 0.75 || across < 0.12 ? 2 : 3;
          part.dot(x, y, gold[isLit && across > 0.3 && across < 0.55 ? 4 : tone - (isLit ? 0 : 1) * (across > 0.75 ? 1 : 0)]);
        }
      }
    });
    edged(layer, (part) => { // three valves on the side
      const own = brushOf(part);
      [24, 28, 32].forEach((y) => { own(37, y + 2, 4, 2, P.stone[3]); own(41, y + 1, 2, 4, P.stone[4]); });
    });
    edged(layer, (part) => { // the pipe to the mouth
      const own = brushOf(part);
      own(24, 35, 2, 3, P.stone[4]);
      own(23, 37, 4, 2, P.stone[3]);
      own(24, 39, 2, 3, gold[2]);
    });
    edged(layer, (part) => {
      const own = brushOf(part);
      [[9, 34, 0], [36, 36, 1]].forEach(([x, y, dark]) => { own(x, y, 4, 4, P.skin[dark ? 2 : 3]); own(x, y + 4, 4, 2, gold[3]); });
    });
    edged(layer, (part) => { // the bell
      const own = brushOf(part);
      [[19, 5], [18, 6], [17, 7], [16, 9], [15, 11]].forEach(([y, half]) => { own(24 - half, y, half * 2, 1, gold[2]); own(24 - half, y, half, 1, gold[3]); });
      own(20, 20, 3, 3, gold[3]);
      own(23, 20, 5, 3, gold[2]);
      rowsAt(own, 10, 8, [
        '........YYYYYYYyyyyy........', '.....YYYggggggggggggyyy.....', '...YYggGGGGGGGGGGGGGGggyy...', '..YggGGUUUUUUUUUUUUUUGGggy..', '.YggGUUUNNNNNNNNNNUUUUUGggy.', 'YygGUUNNNNNNNNNNNNNNUUUUGgyg', 'YygGGUUNNNNNNNNNNNNUUUUGGgyg', '.yygGGGUUUUUUUUUUUUUUGGGgyg.', '..yyyggGGGGGGGGGGGGGGgggyg..', '....yyyyygggggggggggyyygg...', '........yyyyyyyyygggg.......',
      ]);
    });
    if (pose.mouthOpen) rowsAt(brush, 36, 3, ['.WWWW', '.W..W', '.W..W', 'WW.WW', 'WW.WW']);
  };
  addGuest(GROUP, {
    name: 'Magnus Oompah', look: { animal: tubaPlayer },
    voice: { voice: 'basil', tone: -4.9 },
    quest: {
      words: 'Oom-pah! I am back here, Your Majesty, behind the tuba. May I play in your hall tonight?',
      thanks: 'Oom! That means thank you. Pah means goodbye.', sorry: 'Pah. (It is a very small one.)',
      change: { gold: -10, people: 4 },
    },
    story: `series | 5 | odd | sometimes
      My wife asked who I am, Your Majesty. She only knows the tuba! May I buy a tiny flute? | Oh, hello! So that is what a king looks like! | Then she must go on kissing the tuba. | g-3 p4
      The flute broke when I breathed in, Your Majesty! May I blow over the old dry trees? | Oom! There goes a tree. Pah! And there goes a sheep. | Then I will only blow on my soup. | w6
      I played an oom last night, Your Majesty, but no pah. Nobody can sleep! May I play the pah? | Pah! ... Listen. The whole town is snoring. | Then we must all lie there and wait for it. | p3 w2`,
  });

  // ---- a nanny with five babies, who are never all asleep
  const baby = (x, y, cloth, face, skin) => (brush) => rowsAt(brush, x, y, ['.LCC.', 'LCCCc', 'CSSSc', ...face, '.sSs.'], { L: P[cloth][4], C: P[cloth][3], c: P[cloth][2], S: SKIN_TONES[skin][3], s: SKIN_TONES[skin][2] });
  const AWAKE = ['CoSoc', 'CSPSc'];
  const ASLEEP = ['Coooc', 'CSSSc'];
  const CRYING = ['CoSoc', 'bqqqb'];
  const DUMMY = ['CoSoc', 'CSyyc'];
  const pram = (brush) => {
    rowsAt(brush, 9, 12, ['WWWWWWWWWWWWWWWWw', 'BbbbbbbbbbbbbbbBC', 'BbcbbbcbbbcbbbbBC', '.BbbbbbbbbbbbBBC.', '..BBbbbbbbbBBBC..', '...CCBBBBBBCCC...']);
  };
  const pramWheels = (brush) => [11, 19].forEach((x) => rowsAt(brush, x, 18, ['.NNN.', 'NssdN', 'NsYdN', 'NsddN', '.NNN.']));
  ITEMS.townPram = edgedItem(
    baby(12, 0, 'green', CRYING, 'light'), baby(18, 0, 'red', DUMMY, 'dark'),
    pramWheels, baby(9, 6, 'gold', ASLEEP, 'brown'), baby(15, 6, 'pink', AWAKE, 'light'), baby(21, 6, 'purple', AWAKE, 'tan'), pram,
  );
  HATS.townNannyCap = (brush) => {
    brush(1, -2, 9, 3, WHITE);
    brush(7, -2, 3, 3, P.white[2]);
    brush(0, 1, 11, 1, P.white[2]);
    rowsAt(brush, -3, -7, ['.yy...', '.yy...', 'cWWc..', 'cWWc..', 'cWWc..', 'wwww..']); // a bottle that she looks for every day
  };
  addGuest(GROUP, {
    name: 'Odette Shushby',
    look: {
      skin: 'brown', hair: 'black', style: 'bun', top: 'purple', skirt: true, apron: true, hat: 'townNannyCap', item: 'townPram',
      face(brush, pose) {
        [4, 8].forEach((x) => brush(x, 7, 2, 1, P.purple[3]));
        if (!pose.eyesClosed) [5, 8].forEach((x) => brush(x, 5, 1, 1, SKIN_TONES.brown[2]));
      },
    },
    voice: { voice: 'henny', tone: 2, volume: 0.4 },
    quest: {
      words: 'Five babies, Your Majesty, and never all asleep! May I push them round your hall a bit?',
      thanks: 'Shhh! Four are asleep. Nobody move. Nobody blink.', sorry: 'Too late. Number three has heard you.',
      change: { bread: -2, people: 4 },
    },
    story: `series | 5 | plain | sometimes
      They all said their first word today, Your Majesty! It was "no". May I have some bread? | Say thank you, children! ... Well, I say thank you. | You see? That is the very word! | b-3 p4
      There are six in here today, Your Majesty, and one has a beard. May I ask him to leave? | Out, Uncle Bert! You have had your milk. | Then he must take turns with the rattle. | p3 g1
      They can walk now! In five directions! May I borrow five of your guards, Your Majesty? | That one bites ankles. Good luck, gentlemen! | Then close the gates! Quickly, please! | g-1 p3`,
  });

  // ---- a thief with a bad conscience
  const fullSack = (brush) => {
    rowsAt(brush, -14, -8, ['..WWWW....', '..WWoWW...', 'aaWWWWW...', 'AAWWWWW...', '...WWWw...', '...WWWw...', '...WWWw...', '...WWww...', '...WWww...']); // a goose
    rowsAt(brush, -5, -8, ['yyyyy', 'yFFFg', 'FoFFe', 'FooFe', 'FFFFe', 'yyyyg', 'yyyyg', 'yyyyg']); // a clock
    ball(brush, -6, 9, 9.5, 9, P.plaster, -0.02);
    brush(-11, 0, 11, 2, P.wood[3]);
    brush(-11, 0, 5, 1, P.wood[4]);
    rowsAt(brush, -12, 8, ['rRrRr', 'RrrrR', 'rrrrr', 'RrrrR', 'rRrRr']); // a patch
  };
  ITEMS.townCandlestick = rowsItem(11, 2, INK, [
    '.a..a..a.', '.Y..Y..Y.', '.W..W..W.', '.W..W..W.', 'yyy.y.yyg', '.y..y..g.', '.yy.y.gg.', '..yyyyg..', '...yyg...', '....y....', '....y....', '....y....', '....y....', '...yyg...', '..yyyyg..',
  ]);
  const thiefMask = (brush, pose) => {
    brush(1, 5, 9, 2, P.black[1]);
    brush(0, 4, 2, 2, P.black[2]);
    brush(-2, 6, 2, 3, P.black[2]);
    if (pose.eyesClosed) return;
    [5, 8].forEach((x) => brush(x, 5, 1, 2, WHITE));
  };
  HATS.townThiefCap = (brush) => {
    brush(1, -1, 10, 3, P.black[2]);
    brush(2, -2, 8, 1, P.black[2]);
    brush(2, -1, 4, 1, P.black[4]);
    brush(1, 2, 10, 1, P.black[1]);
  };
  addGuest(GROUP, {
    name: 'Lola Lightfinger',
    look: {
      skin: 'tan', hair: 'red', style: 'ponytail', top: 'black', legs: 'black', hat: 'townThiefCap', item: 'townCandlestick', back: fullSack, face: thiefMask,
      front(brush) { [11, 13, 15].forEach((y) => { brush(1, y, 10, 1, WHITE); brush(8, y, 3, 1, P.white[2]); }); },
    },
    voice: { voice: 'poppy', tone: -2.4, volume: 0.42, mark: 'pouch' },
    quest: {
      words: 'I stole all this from you on Monday, Your Majesty, and I cannot sleep. May I put it back?',
      thanks: 'The goose is not yours. She just came along.', sorry: 'But where shall I put it? My bed is full of spoons.',
      change: { gold: 30 },
    },
    story: `series | 4 | odd | sometimes
      I climbed in last night to steal your clock, but it was broken. I mended it. Is that fine? | Good. I also washed the cups. | Then I will come tonight and break it again. | g3 p1
      I broke into nine houses last night, Your Majesty, and washed all the plates. May I go on? | Tell them to leave a window open. And a dry towel. | Then I will only look in and sigh. | p3 b-1
      The other thieves threw me out, Your Majesty. May I have a quiet job with many keys? | ALL the keys? Are you sure? Oh, I might cry. | Then I will go on climbing in to tidy up. | g-1 p3`,
  });

  // ---- the oldest page boy of all. He brings an egg.
  const PAGE_FEATHER = ['...wWWWWw.....', '.wWWWWWWWWw...', 'wWWWwWWWWWWw..', 'WWw.wWWwWWWWw.', 'WWWw.w.wWWwWWw', 'wWW.....wWWwWW', '.w.......wWWWW', '..........wWWW', '..........wWWw', '.........wWWw.'];
  HATS.townPageHat = (brush) => layered(brush, (own) => rowsAt(own, -11, -12, PAGE_FEATHER), (own) => {
    own(0, -4, 12, 3, P.purple[3]);
    own(-2, -3, 16, 3, P.purple[2]);
    own(-1, -4, 7, 1, P.purple[4]);
    own(-2, -3, 6, 1, P.purple[3]);
    own(1, 0, 10, 2, P.gold[3]);
    own(8, 0, 3, 2, P.gold[2]);
  });
  const pageCostume = (brush) => {
    for (let x = -1; x < 13; x += 1) brush(x, 14, 1, 3, x % 3 === 0 ? P.gold[2] : P.purple[x < 6 ? 3 : 2]); // very round trousers
    brush(3, 17, 2, 1, P.white[3]);
    brush(7, 17, 2, 1, P.white[2]);
  };
  const pageFace = (brush, pose) => {
    brush(3, 4, 3, 1, WHITE);
    brush(8, 4, 3, 1, WHITE);
    brush(1, 7, 3, 2, WHITE);
    brush(3, 8, 8, 2, WHITE);
    brush(4, 10, 6, 3, WHITE);
    brush(5, 13, 4, 2, P.white[2]);
    brush(9, 9, 1, 4, P.white[2]);
    brush(6, 8, 2, pose.mouthOpen ? 2 : 1, pose.mouthOpen ? OPEN_MOUTH : P.skin[1]);
  };
  ITEMS.townEggCushion = edgedItem((brush) => rowsAt(brush, 11, 2, [
    '.....WW....', '....WWWw...', '....WWWw...', '....yyyg...', '.....yg....', '....yyyg...', 'rrrrrrrrrrR', '.rrRRRRRRq.', 'yRRRRRRRqqg', 'g.........G',
  ]), (brush) => brush(12, 12, 3, 2, P.skin[3]));
  addGuest(GROUP, {
    name: 'Little Lorimer', rank: 'court',
    look: { build: 'child', hair: 'white', top: 'purple', legs: 'white', hat: 'townPageHat', item: 'townEggCushion', front: pageCostume, face: pageFace },
    voice: { voice: 'ben', tone: 5.3 },
    quest: {
      words: 'Here is your egg, Your Majesty! You asked for it when you were six. Do you still want it?',
      thanks: 'Mind your teeth! It may be a little hard by now.', sorry: 'Then I will carry it down again. See you in spring!',
      change: { bread: 2, people: 2 },
    },
    story: `series | 5 | odd | sometimes
      They said I will be promoted when I am big, Your Majesty. I am eighty-four now! May I? | At last! And may I stay up until nine now? | Then I will write to my mother. She keeps asking. | g-1 p4
      I am the BIG page boy now, but my trousers are still so short. May I have long ones? | How warm! But where have my knees gone? | Then my knees will stay famous. | g-2 p4
      There is a new page boy, Your Majesty. He is only seventy-one! May I show him the stairs? | Come along, little one! It is just nine hundred steps. | Then the poor child must find the kitchen alone. | p2 b-1`,
  });

  // ---- he tests beds, and has not found his way out of this one
  const QUILT = ['red', 'gold', 'teal', 'orange', 'blue', 'pink', 'leaf'];
  const bedTester = (layer, pose) => {
    const brush = brushOf(layer);
    const look = { hair: 'orange', top: 'white' };
    const step = stepOf(pose);
    [[17 - step, 0], [26 + step, 1]].forEach(([x, dark]) => { // rabbit slippers
      brush(x, 45, 6, 4, P.pink[dark ? 2 : 3]);
      brush(x, 45, 3, 1, P.pink[dark ? 3 : 4]);
      brush(x - 1, 43, 2, 3, P.pink[dark ? 2 : 3]);
      brush(x + 4, 46, 1, 1, OUTLINE);
      brush(x + 1, 49, 5, 1, WHITE);
    });
    edged(layer, (part) => { // the bed stands on his back
      const own = brushOf(part);
      own(14, 14, 20, 30, P.wood[2]);
      own(15, 12, 18, 2, P.wood[3]);
      own(18, 10, 12, 2, P.wood[3]);
      own(18, 10, 7, 1, P.wood[4]);
      own(15, 12, 9, 1, P.wood[4]);
      own(18, 14, 12, 1, P.wood[1]);
      [11, 34].forEach((x) => { own(x, 13, 3, 32, P.wood[3]); own(x, 13, 1, 32, P.wood[4]); own(x + 2, 13, 1, 32, P.wood[1]); own(x, 10, 3, 3, P.gold[3]); own(x, 10, 1, 2, P.gold[4]); own(x + 2, 11, 1, 2, P.gold[1]); });
    });
    edged(layer, (part) => {
      const own = brushOf(part);
      own(15, 17, 18, 13, P.white[3]);
      own(16, 16, 16, 1, WHITE);
      own(15, 17, 3, 11, WHITE);
      own(30, 18, 3, 12, P.white[2]);
    });
    edged(layer, (part) => {
      drawHeadAt(part, look, pose, 18, 18);
      const own = brushOf(part);
      own(20, 15, 11, 2, P.teal[2]); // the nightcap hangs over the pillow
      own(19, 17, 10, 3, P.teal[3]);
      own(19, 17, 5, 1, P.teal[4]);
      own(30, 16, 3, 5, P.teal[2]);
      own(30, 21, 3, 3, P.gold[3]);
      own(19, 20, 10, 1, WHITE);
    });
    edged(layer, (part) => {
      const own = brushOf(part);
      for (let row = 0; row < 3; row += 1) {
        for (let column = 0; column < 5; column += 1) {
          const cloth = P[QUILT[(column * 3 + row * 5) % QUILT.length]];
          const x = 14 + column * 4;
          const y = 31 + row * 4;
          own(x, y, 4, 4, cloth[2]);
          own(x, y, 3, 1, cloth[3]);
          own(x, y, 1, 3, cloth[3]);
        }
      }
      own(14, 43, 20, 1, P.white[2]);
      own(13, 28, 22, 3, WHITE);
      own(13, 30, 22, 1, P.white[2]);
    });
    edged(layer, (part) => {
      const own = brushOf(part);
      [16, 28].forEach((x) => { own(x, 27, 4, 3, P.skin[3]); own(x + 1, 29, 1, 1, P.skin[2]); });
    });
  };
  addGuest(GROUP, {
    name: 'Pascal Snugg', rank: 'court', look: { animal: bedTester },
    voice: { voice: 'basil', tone: 3.25, volume: 0.42 },
    quest: {
      words: 'I test the royal beds, Your Majesty. This one is too good, I cannot leave it. May I stay in?',
      thanks: 'Ten out of ten. Would you blow out the sun, please?', sorry: 'Then somebody must pull. I will hold on.',
      change: { gold: -10, people: 3 },
    },
    story: `varied | 5 | odd | sometimes
      There is a crumb in bed nine, Your Majesty. A big one! May I call the guards? | Take it away! And bring me the rest of that cake. | Then I must sleep around it. Like a snail. | b-1 p3
      Your guards look so tired, Your Majesty. May they test some beds with me? One hour each. | Listen! Forty snores, and all in tune. | Then they go on sleeping standing up. | p3 g-1
      I fell out of bed, Your Majesty! It was cold and full of people. May I have a fence? | Now I am safe! Only the ceiling worries me a bit. | Then tie me in, please. With a soft rope. | w-3 g4`,
  });

  // ---- she left the corn too close to the fire
  const popcorn = (x, y) => (brush) => rowsAt(brush, x, y, ['.WW..', 'WWWF.', 'WFWWe', '.WYWe', '..ee.']);
  const PUFFS = [[13, 6], [17, 5], [11, 2], [15, 1], [20, 2], [12, -4], [17, -4], [21, -3], [14, -9], [9, 13]];
  const cauldron = (brush) => {
    rowsAt(brush, 10, 10, ['ssssssssssssS', '.nmnnnnnnnnN.', 'nmmnnnnnnnnNN', 'nmnnnnnnnnnNN', 'nnnnnnnnnnnNN', '.nnnnnnnnnNN.', '..NnnnnnNNN..', '...oNNNNNo...']);
    [[9, 13, 3], [22, 12, 2]].forEach(([x, y, tone]) => brush(x, y, 2, 3, P.skin[tone]));
  };
  const lid = (brush) => rowsAt(brush, 11, -15, ['......nN....', '......nN....', '..mmmnnnnN..', '.mmnnnnnnNN.', 'nnnnnnnnnnNN', 'ssssssssssss']);
  ITEMS.townPopcorn = edgedItem(...PUFFS.slice(0, 9).map(([x, y]) => popcorn(x, y)), lid, cauldron, popcorn(...PUFFS[9]));
  HATS.townPopcornCap = (brush) => {
    brush(1, -1, 10, 3, P.leaf[3]);
    brush(1, -1, 5, 1, P.leaf[4]);
    brush(8, 0, 3, 2, P.leaf[2]);
    brush(0, 2, 2, 4, P.leaf[2]);
    [[-1, -4], [4, -5]].forEach(([x, y]) => popcorn(x, y)(brush));
  };
  addGuest(GROUP, {
    name: 'Polly Popwell',
    look: {
      build: 'round', hair: 'orange', style: 'braids', top: 'blue', skirt: true, apron: true, hat: 'townPopcornCap', item: 'townPopcorn',
      face(brush) { cheeks(P.red[4])(brush); [4, 8].forEach((x) => brush(x, 3, 2, 1, P.orange[2])); },
    },
    voice: { voice: 'henny', tone: 4.2, mark: 'housepop' },
    needs: 'kitchen-open',
    quest: {
      words: 'I left corn by your kitchen fire, Your Majesty, and it jumped at me! May I do it again?',
      thanks: 'Lid on! Heads down! Pop! Pop pop! POP!', sorry: 'Then I will sweep it up. With my mouth.',
      change: { bread: 6, wood: -1 },
    },
    story: `gamble | 5 | plain | sometimes
      The whole town wants the jumping corn, Your Majesty. May I sell it at the puppet show? | They eat and stare, eat and stare. Nobody blinks! | Then the puppets must be funny without it. | g6
      The kitchen is full up to the ceiling, and the cook is in there! May we eat our way to him? | Bring salt! Keep chewing! I can hear him! | Then he must eat from his side. He is strong. | b4 g-6`,
  });

  // ---- he writes down everything that the king does
  const FEATHER = { bottom: 17, top: -14 };
  const giantQuill = (brush) => {
    for (let y = FEATHER.top; y <= 8; y += 1) {
      const share = (y - FEATHER.top) / (8 - FEATHER.top);
      const half = Math.round(4.6 * Math.sin(Math.PI * Math.min(1, share * 0.86 + 0.12)) + 0.4);
      const middle = Math.round(13 + 7 * (1 - share) ** 1.6);
      const isCut = [5, 6, 14].includes(y - FEATHER.top - 5);
      brush(middle - half, y, half, 1, WHITE);
      brush(middle, y, isCut ? half - 2 : half, 1, y % 4 === 1 ? P.blue[3] : P.blue[4]);
      brush(middle, y, 1, 1, P.plaster[2]);
    }
    brush(13, 9, 1, 8, P.plaster[3]);
    brush(12, 9, 1, 8, P.plaster[4]);
    brush(12, 17, 2, 2, P.black[1]);
    brush(12, 19, 1, 2, P.black[1]);
    brush(11, 14, 3, 2, SKIN_TONES.tan[3]);
  };
  const longChronicle = (brush) => {
    rowsAt(brush, -3, 14, ['FFFFFe', 'FuuuFe', 'FFFFFe', 'FuuFFe', 'FFFFFe', 'FuuuFe', 'FFFFFe'], {});
    rowsAt(brush, -15, 20, ['.TTTT.............', 'TFFFFe............', 'TFeeFeFFFFFFFFFFFe', '.TFFe.FuuFuuuFuFFe'], {});
  };
  ITEMS.townQuill = edgedItem(longChronicle, giantQuill);
  addGuest(GROUP, {
    name: 'Brother Quincy Blotwell', rank: 'church',
    look: {
      build: 'round', skin: 'tan', hair: 'black', top: 'dirt', skirt: true, item: 'townQuill',
      front(brush) {
        brush(1, 16, 10, 1, P.plaster[3]);
        brush(8, 17, 1, 4, P.plaster[3]);
        [[2, 12, 2, 2], [3, 19, 3, 2], [2, 18, 1, 1], [8, 13, 1, 1]].forEach(([x, y, width, height]) => brush(x, y, width, height, P.blue[1]));
      },
      face(brush) {
        brush(3, 0, 6, 2, SKIN_TONES.tan[3]); // a ring of hair with nothing in it
        brush(4, 0, 2, 1, SKIN_TONES.tan[4]);
        brush(2, 1, 8, 1, SKIN_TONES.tan[3]);
        brush(2, 3, 8, 1, P.black[2]);
        brush(7, 7, 1, 1, P.blue[1]); // and ink on the nose
        brush(3, 7, 2, 2, P.blue[1]);
      },
    },
    voice: { voice: 'ben', tone: 0.75, mark: 'scroll' },
    quest: {
      words: 'I write down all that you do. Page one to forty: "He sat." May I add a battle, Your Majesty?',
      thanks: 'You won! You were very brave, and a bit taller.', sorry: 'Page forty-one: "He said no. Sitting."',
      change: { gold: -5, people: 4 },
    },
    story: `series | 5 | odd | sometimes
      People love the battle! Now they want to see the monster you beat. May we build it of wood? | Page fifty: "The monster is late. Its glue is still wet." | Then I write that it went home to its mum. | w-4 g6
      A blot fell on the day you were born, Your Majesty. May I write that it was a dark night? | Dark, stormy, and shaped a bit like a cow. | Then you were born under a blot. So be it. | g2 b1
      The book is done, Your Majesty! Nine monks want to copy it by hand. May I feed them? | I can hear them write. "He sat. He sat. He sat." | Then there is only one. Please never sneeze near it. | b-4 g5`,
  });

  // ---- she has the umbrellas of the whole town on her back
  const UMBRELLA = ['.TT.', 'T..T', '...T', '...t', '...t', '.Aat', '.Aaa', 'AAab', 'AAab', 'AAab', 'AAab', 'AAab', 'AAab', '.Aab', '.Aab', '.Aab', '.Aab'];
  const umbrella = (left, top, lean, cloth) => (brush) => UMBRELLA.forEach((row, y) => {
    const colors = { ...INK, A: P[cloth][3], a: P[cloth][2], b: P[cloth][1] };
    brushRows(brush, [row], colors, left + Math.round((y * lean) / UMBRELLA.length), top + y);
  });
  const basketOfUmbrellas = (brush) => layered(brush,
    umbrella(1, -16, -4, 'blue'), umbrella(-5, -14, 1, 'gold'), umbrella(-10, -10, 5, 'red'), umbrella(-14, -4, 8, 'teal'),
    (own) => {
      own(-9, 9, 10, 10, P.wood[3]);
      own(-9, 9, 3, 10, P.wood[4]);
      for (let y = 10; y < 19; y += 1) for (let x = -9; x < 1; x += 1) if ((x + y + 30) % 3 === 0) own(x, y, 1, 1, P.wood[2]);
      own(-10, 8, 12, 2, P.wood[4]);
      own(-4, 9, 6, 1, P.wood[2]);
    });
  HATS.townUmbrellaHat = (brush) => {
    brush(5, -8, 2, 3, P.wood[4]);
    rowsAt(brush, -4, -6, [
      '.......WrrW........', '.....WWWrrrRW......', '...WWWWrrrrRwww....', '..rrWWWrrrrRwwwRR..', '.rrrWWWrrrrRwwwRRR.', '.rrrWWWrrrrRwwwRRR.', 'rrrrWWWrrrrRwwwRRRR', 'r..rW..rr..Rw..RR.R',
    ].map((row) => row.slice(0, 19)));
  };
  addGuest(GROUP, {
    name: 'Marigold Brolly',
    look: {
      skin: 'tan', hair: 'brown', style: 'braids', top: 'green', skirt: true, hat: 'townUmbrellaHat', back: basketOfUmbrellas,
      front(brush) { [2, 8].forEach((x) => brush(x, 10, 1, 6, P.wood[4])); brush(1, 21, 10, 1, P.gold[3]); },
      face: cheeks(P.red[4]),
    },
    voice: { voice: 'henny', tone: -0.75 },
    quest: {
      words: 'I carry umbrellas for the whole town, Your Majesty, so it never rains. May I put them down?',
      thanks: 'Plip! Did you feel that? The farmers will kiss you!', sorry: 'Then the sun stays out. The ducks are furious.',
      change: { bread: 6 },
    },
    story: `varied | 5 | plain | often
      One old umbrella is yours, Your Majesty. It has a hole and a tiny crown. May I mend it? | There! From now on the rain will walk around you. | Then please keep to the left. That side is dry. | g4 w-1
      I opened all two hundred to dry them, and now the street is full. May they stay like that? | The children walk on top. They say it is bouncy. | Then I will close them. That takes until Friday. | p3 w1
      A man brought back an umbrella after thirty years! He owes 900 coins. May I ask for a few? | He paid! He says they were thirty dry years. | Then he may keep it. They look alike by now. | g6 p-1`,
  });
}
