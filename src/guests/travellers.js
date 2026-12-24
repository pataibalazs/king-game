// Fifteen guests who come from far away, from the marsh, the desert, the sky and the sea.
{
  const GROUP = 'travellers';
  const P = PALETTE;
  const WHITE = '#ffffff';

  // ---- brushes. A person has the brush of gridBrush(); a whole body of its own gets the same kind of brush for its layer.
  const brushOf = (layer) => (x, y, width, height, color) => layer.rect(x, y, width, height, color);
  const INK = {
    k: OUTLINE, W: WHITE, w: P.white[2], v: P.white[1], r: P.red[3], R: P.red[2], Q: P.red[1], q: P.red[4], o: P.orange[3], O: P.orange[2], 0: P.orange[4],
    y: P.gold[3], Y: P.gold[4], g: P.gold[2], G: P.gold[1], p: P.pink[3], b: P.blue[3], B: P.blue[2], c: P.blue[4], C: P.blue[1], n: P.wood[4], N: P.wood[3],
    m: P.wood[2], M: P.wood[1], t: P.teal[2], T: P.teal[3], h: P.teal[1], H: P.teal[4], l: P.leaf[3], L: P.leaf[2], j: P.leaf[1], J: P.leaf[4],
    s: P.stone[3], S: P.stone[2], z: P.stone[4], x: P.stone[1], a: P.plaster[4], A: P.plaster[3], d: P.plaster[2], D: P.plaster[1], u: P.purple[3], U: P.purple[2],
  };
  const paint = (brush, rows, left, top, own = {}) => brushRows(brush, rows, { ...INK, ...own }, left, top);

  // A ball in clear bands of one ramp, lit from the top left.
  const ball = (brush, centerX, centerY, radiusX, radiusY, ramp, bias = 0) => {
    for (let y = Math.floor(centerY - radiusY); y <= centerY + radiusY; y += 1) {
      for (let x = Math.floor(centerX - radiusX); x <= centerX + radiusX; x += 1) {
        const nx = (x + 0.5 - centerX) / radiusX;
        const ny = (y + 0.5 - centerY) / radiusY;
        const distance = nx * nx + ny * ny;
        if (distance > 1) continue;
        const brightness = 0.42 - nx * 0.28 - ny * 0.34 + Math.sqrt(1 - distance) * 0.3 + bias;
        brush(x, y, 1, 1, ramp[clamp(Math.floor(brightness * ramp.length), 1, 4)]);
      }
    }
  };
  const line = (brush, x0, y0, x1, y1, color, size = 1) => {
    const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    for (let i = 0; i <= steps; i += 1) brush(Math.round(x0 + ((x1 - x0) * i) / steps), Math.round(y0 + ((y1 - y0) * i) / steps), size, size, color);
  };
  // Draws something in front of what is there already, with a dark edge between the two.
  const over = (layer, draw) => {
    const part = new PixelLayer(layer.width, layer.height);
    draw(brushOf(part), part);
    const filledIn = ({ context }) => {
      const { data } = context.getImageData(0, 0, layer.width, layer.height);
      return (x, y) => x >= 0 && y >= 0 && x < layer.width && y < layer.height && data[(y * layer.width + x) * 4 + 3] > 0;
    };
    const isPart = filledIn(part);
    const isBehind = filledIn(layer);
    for (let y = 0; y < layer.height; y += 1) {
      for (let x = 0; x < layer.width; x += 1) {
        const touches = isPart(x - 1, y) || isPart(x + 1, y) || isPart(x, y - 1) || isPart(x, y + 1);
        if (touches && !isPart(x, y) && isBehind(x, y)) layer.dot(x, y, OUTLINE);
      }
    }
    layer.stamp(part);
  };
  const stepOf = (pose) => ({ stride: 1, push: 1, pass: -1, reach: -1 }[pose.legs] || 0);
  const headAt = (layer, pose, look, left, top) => drawCastHead(layer, look, pose, castColors(look, pose), left, top, false);
  const trousersAt = (layer, pose, look, left) => {
    const legs = TROUSER_ROWS[pose.legs];
    layer.map(legs, castColors(look, pose), left, SPRITE.footY - legs.length);
  };
  // Colours the squares of a long coat again: colorOf(row, isLight, isDark).
  const dyeCoat = (brush, pose, colorOf) => {
    const skirt = SKIRT_ROWS[pose.legs];
    const paintCloth = (rows, top) => rows.forEach((row, y) => [...row].forEach((letter, x) => {
      if ('CcLQ'.includes(letter)) brush(x, top + y, 1, 1, colorOf(top + y, 'LQ'.includes(letter), letter === 'c'));
    }));
    paintCloth(TORSO_ROWS.slice(0, 7), 10);
    paintCloth(skirt, 24 - skirt.length);
  };
  const blush = (brush) => { brush(3, 7, 2, 1, P.pink[3]); brush(9, 7, 1, 1, P.pink[3]); };

  // ---------------------------------------------------------------- the map maker looks through a hole in his map
  const MAP = [
    'aaaaaaaaaaaaaaaaaaaaaa', 'aalllaaaaaaaaaaaaaraaa', 'allNllaaaaaaaaaaarRraa', 'alNNNlaaDDDDDDaaaaraaa', 'lNWNNlaD......DDaaaaaa', 'lllllaD.........Daaaaa',
    'alllaaD.........Daaaaa', 'aalaaaD.........Daaaca', 'aaaraaD.........Daaccc', 'aaaaaaD.........Daaccc', 'aaaraaaD.......Daacccc', 'aaaaaaaaD.....Daaccccc',
    'aaaraaaaaDDDDDaaaccbcc', 'aaaaaaaaaaaaaaaacccccc', 'aaarararaaaaaaaccxcxcx', 'llaaaaaaaaaaaaaccsssss', 'lllaaaaaraaaaacccsSsSs', 'llLlaaaaaaaaaaccbsskss',
    'llLllaaararaaacccsskss', 'lLlllaaaaaaraacbcbcbcb', 'llllaaaaaaaaaaaccccccc', 'lllaaaaaaaaraRacccbccc', 'laaaaaaaaaaaaRaRaccccc', 'aaaaaaaaaaaaaaRaaacccc',
    'aaaaaaaaaaaaaRaRaaaacc', 'dddddddddddddddddddddd',
  ];
  const mapMan = { hair: 'orange', top: 'green', legs: 'brown' };
  const mapMaker = (layer, pose) => {
    const brush = brushOf(layer);
    trousersAt(layer, pose, mapMan, 18);
    paint(brush, [ // his hat looks over the edge
      '...........qr.', '..........qrr.', '..........qrR.', '.....332..rR..', '...33332222R..', '...333322222..', '..3333322222..', '..rrrrrrRRRR..', '.333332222221.', '33333322222211',
    ], 17, 8, { 3: P.green[3], 2: P.green[2], 1: P.green[1] });
    headAt(layer, pose, mapMan, 18, 20);
    brush(20, 27, 7, 1, P.orange[2]);
    paint(brush, MAP, 13, 18);
    [[10, 0], [35, 1]].forEach(([x, isFar]) => { // the ends roll up
      brush(x, 16, 3, 29, P.plaster[isFar ? 2 : 3]);
      brush(x, 16, 1, 29, P.plaster[isFar ? 3 : 4]);
      brush(x + 2, 16, 1, 29, P.plaster[1]);
      brush(x, 32, 4 - isFar, 3, P.skin[3]);
      brush(x, 34, 4 - isFar, 1, P.skin[2]);
    });
  };
  addGuest(GROUP, {
    name: 'Anselm Almost', look: { animal: mapMaker },
    quest: {
      words: 'My new map is nearly right, Your Majesty! Only your castle is in the sea. May I sell it?',
      thanks: 'Thank you! The market is left. Or is it right?', sorry: 'Then I will go home. If my map lets me.', change: { gold: 30, people: -1 },
    },
    voice: { voice: 'robin', tone: 0.75, mark: 'scroll' },
    story: `series | 5 | plain | sometimes
      Everybody who has my map walks into the duck pond, Your Majesty. May I move the pond? | Good! That is easier than drawing it again. | Then the ducks will go on having visitors. | w-3 p4
      I drew your kingdom twice as big by mistake, Your Majesty. Shall we leave it like that? | Congratulations! You now have a volcano. | Then I must rub out Pudding Hill. I liked it. | w5 g-2
      Our neighbours have my map and want to visit us. They never arrive! May I go and look? | I will find them! With somebody else's map. | Then please wave, in case they can see us. | p3 b-2`,
  });

  // ---------------------------------------------------------------- the wind seller hangs under her best bag, and a stone holds her down
  const windGirl = { hair: 'gold', skin: 'tan', top: 'purple', legs: 'teal' };
  const windSeller = (layer, pose) => {
    const brush = brushOf(layer);
    const kick = stepOf(pose);
    ball(brush, 21.5, 47.5, 5, 3.4, P.stone);
    paint(brush, ['..RRr.', 'Rrrrrr', '.rr...', 'Rr....'], 8, 32); // her scarf blows away
    paint(brush, ['.UUUUUU.', '.UUuUUU.', 'UUUuUUU.', '.gGgggG.'], 15, 34); // she swings
    if (kick === 0) paint(brush, ['..tT.tTt', '.tTttTt.', '.mm.mm..', 'mm.mm...'], 13, 38);
    else if (kick > 0) paint(brush, ['.tTt..tTt.', 'tTt....tTt', 'mm......mm', 'm........m'], 13, 38);
    else paint(brush, ['....tTTt', '...tTTt.', '..mmmm..', '..mm.mm.'], 13, 38);
    brush(21, 38, 1, 8, P.plaster[1]);
    paint(brush, ['ddd', 'DDD'], 20, 45);
    line(brush, 23, 35, 27, 27, P.purple[3], 2);
    headAt(layer, pose, windGirl, 13, 24);
    paint(brush, ['.gyy...', 'gyyyy..', '.gyyyyy', '..ggyy.', '.gg....'], 8, 24); // and so does her hair
    brush(15, 33, 8, 2, P.red[3]);
    ball(brush, 28, 16, 10.5, 7, P.plaster, 0.06);
    [[21, 12, 24, 20], [28, 10, 28, 21], [35, 12, 32, 20]].forEach(([x0, y0, x1, y1]) => line(brush, x0, y0, x1, y1, P.plaster[1])); // seams
    paint(brush, ['ddDDD', '.dDD.', 'qrrrR', '.dDD.', 'dADAD'], 26, 22);
    brush(27, 26, 3, 3, SKIN_TONES.tan[3]);
    paint(brush, ['GGGGG', 'GooOG', 'GoOOG', 'GGGGG'], 31, 14);
    paint(brush, ['..WWW.', '.W...W', '.....W', 'WWWWW.'], 39, 14); // some of it gets out
  };
  addGuest(GROUP, {
    name: 'Esme Gustaway', look: { animal: windSeller },
    quest: {
      words: 'Fresh wind, Your Majesty! I caught it on a mountain. Hardly used! Will you buy a bag?',
      thanks: 'Only open it outside! Oh. You opened it.', sorry: 'Then please hold my foot, or I am gone.', change: { gold: -20, people: 3 },
    },
    voice: { voice: 'marla', tone: 3.25, mark: 'whoosh' },
    story: `gamble | 5 | odd | sometimes
      Your bag of wind blew forty hats into your garden, Your Majesty! Shall we sell them back? | Hats! Who has lost a hat? It has a bird in it! | Then the roses can wear them. | g8
      You opened my bag indoors, Your Majesty. Your roof is in the next kingdom. Shall I fetch it? | I will be back with most of it! | Well, you can see the stars from your bed now. | w-6 g1`,
  });

  // ---------------------------------------------------------------- the lighthouse keeper is dressed as a lighthouse, just in case
  HATS.travelLamp = (brush) => {
    paint(brush, [
      '......y......', '......r......', '....rrrRR....', '..rqrrrrRRR..', '.rqrrrrrRRRR.', '...xYYYYYx...', '...xYWWYyx...', '...xYWWYyx...', '...xYYYyyx...', '.xxxxxxxxxxx.', '.x.x.x.x.x.x.', '.zzzzzzssssS.',
    ], 0, -10);
  };
  ITEMS.travelNightLight = rowsItem(12, 9, INK, ['...Y..', '..YYy.', '..yWo.', '..yoo.', '...x..', '..WWw.', '..WWw.', '.zWWwS', '.sssSS', '..sS..']);
  const TEDDY = [
    'NN..NN.', 'NnNNnN.', '.nNNNN.', '.kNNkN.', 'nNnaNN.', '.nakaN.', '..NNN..', '.nnnNNN', 'nNnnNmN', 'nNnnNm.', '.nnNNm.', '.NN.NN.', '.NN.NN.',
  ];
  addGuest(GROUP, {
    name: 'Edwin Nightlight',
    look: {
      hair: 'brown', top: 'white', skirt: true, hat: 'travelLamp', item: 'travelNightLight',
      front(brush, pose) {
        dyeCoat(brush, pose, (y, isLight, isDark) => {
          const ramp = Math.floor((y - 10) / 3) % 2 === 0 ? P.red : P.white;
          return ramp[2 + isLight - isDark + (ramp === P.white)];
        });
        paint(brush, TEDDY, -7, 8);
      },
      face(brush) { brush(3, 3, 2, 1, P.brown[1]); brush(8, 3, 2, 1, P.brown[1]); blush(brush); },
    },
    quest: {
      words: 'My lighthouse shines on the whole sea, but never on my bed! May I have one more candle?',
      thanks: 'Thank you! I was not afraid. Teddy was.', sorry: 'Then Teddy and I will hum. Very loudly.', change: { gold: -20, people: 3 },
    },
    voice: { voice: 'gus', tone: 4.35, volume: 0.6 },
    story: `series | 5 | odd | sometimes
      The candle is lovely, Your Majesty, but it makes shadows! May somebody brave come with me? | Good! He can look under the bed first. | Then I must make friends with the shadows. | p-1 g4
      There WAS something under my bed, Your Majesty! It is a seal. May I keep him? | He snores so loudly that no monster dares to come! | He is already wearing my slippers. | b-2 p4
      I looked out at night, Your Majesty. The dark is full of stars! Did you know that? | And nobody told me? All those years! | Then go outside and look! You may borrow Teddy. | p3`,
  });

  // ---------------------------------------------------------------- the diver
  HATS.travelDiving = (brush) => {
    const copper = P.roof;
    ball((x, y, width, height, color) => {
      const nx = (x + 0.5 - 7) / 4.8;
      const ny = (y + 0.5 - 5.6) / 4;
      if (nx * nx + ny * ny > 1) brush(x, y, width, height, color);
    }, 5.5, 3.5, 9, 8, copper, 0.08);
    paint(brush, ['..yYYYYyy.', '.y......yg', 'y........g', 'y........g', 'y........g', 'y........g', 'yy......gg', '.yggggggG.'], 2, 2);
    paint(brush, ['.yg.', 'ycbg', 'ybbg', '.gG.'], -3, 2); // a little window at the side
    brush(4, 4, 1, 2, WHITE);
    paint(brush, ['.p...', 'ppppP', '.ppP.', '.p.P.'], -1, -7); // somebody came along
    paint(brush, ['yYYYYYyyyyyygg', 'yg.yg.yg.yg.gG'], -1, 11);
    paint(brush, ['gg.gg.gg.gg'], 0, 12);
  };
  ITEMS.travelBootFish = rowsItem(11, 5, INK, [ // somebody lives in the boot
    '.cb...bb..', '.cbb.bbB..', '.cbbbbbB..', '..cbbbB...', '...cbB....', '..cbbBB...', '..cbbBB...', '.nnnnnnN..', '.nNNNNNm..', '..NNNNm...', '..NNNNmm..', '..NNNNNNNm', '.mNNNNNNNN', '.MMMMMMMMM',
  ]);
  addGuest(GROUP, {
    name: 'Dagmar Deepboot',
    look: {
      build: 'round', skin: 'tan', hair: 'black', top: 'warm', legs: 'warm', hat: 'travelDiving', item: 'travelBootFish',
      back(brush) { // her air comes along in a barrel
        paint(brush, ['..HTTt.....', '.HT..Tt....', 'HT.....t...', 'Tt.........', 'HT.........', 'Tt.........', 'HTgg.......', '.nNNm......', 'nNNNNm.....', 'yyyygg.....', 'nNNNNm.....', 'nNNNNm.....', 'nNNNNm.....', 'yyyygg.....', '.NNNm......'], -8, 4);
      },
      front(brush) { brush(2, 13, 8, 1, P.stone[1]); brush(5, 13, 3, 3, P.stone[2]); },
    },
    quest: {
      words: 'At the bottom of your lake there is a plug on a chain, Your Majesty! May I pull it?',
      thanks: 'Stand back, everybody! ... Glug.', sorry: 'You sound like my mother. She also says no.', change: { gold: 30, bread: -2 },
    },
    voice: { voice: 'marla', tone: -5, volume: 0.6 },
    story: `series | 5 | odd | sometimes
      The lake is gone, Your Majesty! I found 300 boots, two crowns and a piano. Do we keep them? | One crown fits! The piano is a bit wet inside. | Then I shall push them down the hole, too. | g7 p-2
      The fish live in your bath now, Your Majesty. They want their lake back. Shall I plug it? | Listen! They clap. With everything they have. | Then please knock before you have a bath. | w-3 b5
      There is a plug at the bottom of the sea, too, Your Majesty! It is much bigger. May I? | Hold on to something! ... It is stuck. Phew! | Good. I think that one holds the whole sea. | p4 g-1`,
  });

  // ---------------------------------------------------------------- the snail rider
  const rider = { hair: 'black', skin: 'brown', top: 'red', legs: 'blue', hat: 'travelRacer' };
  HATS.travelRacer = (brush, look) => {
    paint(brush, ['...WWWRRRw..', '..WWWWRRRww.', '.WWWWWRRRwww', '.WWWWWRRRwww'], 0, -4);
    HATS.goggles(brush, look);
  };
  const snailRider = (layer, pose) => {
    const brush = brushOf(layer);
    const creep = stepOf(pose);
    paint(brush, ['..............JJJJJJJJ............', '....JJJJJJJJJJllllllllllJJJJ......', '.JJJllllllllllllllllllllllllll....', 'llllllllllllllllllllllllllllLL....', '.LLjLLLjLLLjLLLjLLLjLLLjLLLLj.....'], 7 - creep, 45);
    paint(brush, ['...JlllL', '...JlllL', '...JlllL', '..JJlllL', '.JJllllL', 'JJlllllL', 'llllllLL'], 29, 39);
    const open = ['JJl.JJl', 'WWW.WWW', 'WWk.WWk'];
    const shut = ['JJl.JJl', 'lll.lll', 'jjj.jjj'];
    const mouth = pose.smiling ? ['Jllllllljj', 'JllljjjjjL'] : ['JlllllllLL', 'JllllljjjL'];
    paint(brush, [...(pose.eyesClosed ? shut : open), '.l...l.', '.l..ll.', '.Jl.l..'], 33, 27);
    paint(brush, ['..JJllll..', '.JJlllllL.', ...mouth, '.lllllllL.', '..JlllLL..'], 31, 33);
    ball(brush, 20, 37, 10.5, 9.5, P.orange, 0.04);
    paint(brush, [ // the turns of the shell
      '......OOOOOO.....', '....OO......OO...', '...O..........O..', '..O....OOOO....O.', '..O...O....O...O.', '.O...O..OO..O..O.', '.O...O.O.O..O..O.', '.O...O...O..O..O.', '..O...OOO..O..O..', '...O......O...O..', '....OOOOOO...O...',
    ], 12, 31);
    over(layer, (part) => paint(part, ['UUUUUUUUUU', '.uUUUUUUU.'], 15, 26)); // a saddle
    over(layer, (part) => paint(part, ['bbB...', 'bbBB..', '.bbB..', '.bbB..', '.mmM..', '.mmmM.', '.MMMMM'], 20, 27)); // a leg over the shell
    paint(brush, ['..rrrr....', '.rRRRRRr..', 'rrRRRRRRr.', 'rrRRRRRRrr', '.QRRRRR.rr'], 14, 22);
    line(brush, 25, 27, 32, 36, P.wood[1]);
    brush(24, 26, 2, 2, SKIN_TONES.brown[3]);
    paint(brush, ['..yyy..yy', 'yyyyyyyyy', '.y..ggggg'], 5, 21); // the scarf flies as if they were fast
    headAt(layer, pose, rider, 13, 12);
  };
  addGuest(GROUP, {
    name: 'Dash Mudgallop', look: { animal: snailRider },
    quest: {
      words: 'Hold on to your crown, Your Majesty! We nearly reached walking speed! May we race here?',
      thanks: 'WHOOOSH! ... Are we past you yet?', sorry: 'Whoa, boy! WHOA! He is so hard to stop.', change: { people: 3, bread: -2 },
    },
    voice: { voice: 'robin', tone: 8 },
    story: `varied | 5 | odd | sometimes
      We came second, Your Majesty. A mushroom was first. May we have one more try? | Now we will train! Uphill! Against the rain! | Then the mushroom goes home with the cup. | g-2 p4
      Your guard gave us a ticket, Your Majesty! Too fast at last! Will you sign it for me? | It says: "Move, please." He could not keep up! | Then he will eat it. He eats all our prizes. | g4
      He ate the flag, the finish line and a field of salad, Your Majesty. May I pay for it all? | Here you are! It is a bit slimy. | Then we must flee! Quick! ... Quick! | g6 b-4`,
  });

  // ---------------------------------------------------------------- the leader of a very small caravan
  HATS.travelWrap = (brush) => {
    paint(brush, ['...bbbbBB...', '..bbccbBBB..', '.bccbbbBBBB.', '.bbbBBBBBBC.', 'bbB......BC.', 'bB..........', 'bB..........', 'bB..........', 'bBB.........', 'bbBB......B.', '.bbBBBBBBBC.', '..BBBBBBCC..'], 0, -2);
    brush(5, 0, 2, 2, P.gold[3]);
  };
  const CAMEL = [
    '..........4.4...', '.........43332..', '.........3E333..', '.........332333.', '.........33.111.', '........332.....', '........332.....', '........332.....', '.33333333332....', '3322222222332...', '2222222222222...', '12222222222221..', '.1111111122222..', '..1111111111.2..',
  ];
  const CAMEL_LOAD = [
    '....lJ.Jl...', '..lJll.llJl.', '..l..lml..l.', '.....nm.....', '.qrrrrrrrrR.', 'QrQrrrrrrRQR', 'QrQRRRRRRRQR', '.QRRRRRRRRR.', '.HTTTTTTTTt.', 'hThTTTTTTtht', '.httttttttt.', '..nNNNNNNm..', '..NnNGYGNm..', '..MMMMMMMM..', '..NNNNNNNm..', '...yyYyyg...', '..yYyyyygG..', '..gyyyyygG..', 'uuuuuuuuuuU.', 'uyuuyuuyuuU.', 'UUUUUUUUUU..',
  ];
  addGuest(GROUP, {
    name: 'Aziza Manydunes',
    look: {
      skin: 'dark', hair: 'black', top: 'blue', skirt: true, hat: 'travelWrap',
      front(brush, pose) {
        const step = stepOf(pose);
        brush(4, 11, 3, 9, P.gold[2]);
        brush(4, 11, 1, 9, P.gold[3]);
        const fur = { 4: P.plaster[3], 3: P.plaster[2], 2: P.plaster[1], 1: P.dirt[3], E: pose.eyesClosed ? P.dirt[2] : OUTLINE };
        [[16, -step], [21, step]].forEach(([x, move]) => brush(x + move, 18, 2, 6, P.dirt[3]));
        [[13, step], [23, -step]].forEach(([x, move]) => { brush(x + move, 18, 2, 6, P.plaster[1]); brush(x + move, 18, 1, 6, P.plaster[2]); });
        paint(brush, CAMEL, 12, 5, fur);
        paint(brush, CAMEL_LOAD, 11, -7);
      },
    },
    quest: {
      words: 'This is Mountain, Your Majesty, my whole caravan! He can carry one more thing. May we trade?',
      thanks: 'Take the dates! Slowly, or he will float away.', sorry: 'Come, Mountain. Only a thousand dunes to go.', change: { gold: -20, bread: 6 },
    },
    voice: { voice: 'marla', tone: -3.3, mark: 'pouch' },
    story: `varied | 6 | plain | sometimes
      The big camels laugh at Mountain, Your Majesty. May he carry your crown around town? | He is under it somewhere. Look, it walks! | Then he will carry a bun and hold his head high. | g4 b-1
      Mountain's mother wants to see where he works, Your Majesty. She is huge. May she come in? | She loves your hall! She fills it so well. | Then you tell her, please. I do not dare. | w-4 g7
      A butterfly sat down on Mountain, Your Majesty, and that was one too many. May we rest here? | He is asleep now. The butterfly, too. | Then please ask the butterfly to walk. | g4 b-2`,
  });

  // ---------------------------------------------------------------- a message in a bottle
  const messageMan = { hair: 'brown', top: 'orange', legs: 'blue', beard: 'brown' };
  const bottleMan = (layer, pose) => {
    const brush = brushOf(layer);
    const legs = TROUSER_ROWS[pose.legs].slice(-4);
    layer.map(legs, castColors(messageMan, pose), 18, SPRITE.footY - legs.length);
    paint(brush, ['.nNNm.', 'nNNNNm', '.NNNm.'], 21, 10);
    paint(brush, ['HHTTTTtt', '.HTTTTt.', '.HTTTTt.', '.HTTTTt.', '.HTTTTt.', 'HHTTTTtt'], 20, 13);
    const sides = [6, 8, 9, 10, 10];
    for (let y = 19; y < 47; y += 1) {
      const half = y > 45 ? 9 : sides[Math.min(y - 19, 4)];
      brush(24 - half, y, half * 2, 1, P.teal[3]);
      brush(24 - half, y, 2, 1, P.teal[4]);
      brush(24 + half - 3, y, 3, 1, P.teal[2]);
    }
    brush(14, 44, 20, 2, P.teal[2]);
    const inside = new PixelLayer(SPRITE.width, SPRITE.height);
    inside.map(TORSO_ROWS, castColors(messageMan, pose), 18, 34);
    inside.map(TROUSER_ROWS.stand.slice(0, 3), castColors(messageMan, pose), 18, 42);
    headAt(inside, pose, messageMan, 18, 24);
    inside.context.globalCompositeOperation = 'source-atop';
    inside.context.globalAlpha = 0.16;
    inside.rect(0, 0, SPRITE.width, SPRITE.height, P.teal[3]);
    layer.stamp(inside);
    brush(16, 24, 1, 12, WHITE);
    brush(16, 38, 1, 2, WHITE);
    brush(31, 26, 1, 5, P.teal[4]);
    paint(brush, ['WWWWWW', 'WrryrW', 'WryyrW', 'WrrrrW', 'WWWWWW'], 27, 38);
  };
  addGuest(GROUP, {
    name: 'Caspar Corkwell', needs: 'harbour-open', look: { animal: bottleMan },
    quest: {
      words: 'I am a letter, Your Majesty! We had no paper, so they posted me. May I read myself to you?',
      thanks: 'Ahem! "Dear king, we have no paper. And no soup."', sorry: 'Then please put me back into the sea. Gently.', change: { bread: -4, people: 4 },
    },
    voice: { voice: 'stranger', tone: 4.5, mark: 'hop', volume: 0.42 },
    story: `series | 5 | odd | sometimes
      They loved your soup, Your Majesty! My shirt is still empty. Will you write back on it? | Ha ha! That tickles! Was that a comma? | Then I go home as a blank page. | b-2 g4
      Your answer is here, Your Majesty! It is my aunt, in the big bottle. Shall I pull the cork? | POP! Stand back, she has a lot to say. | She can shout through glass, you know. | p4
      My whole island wants to visit you, Your Majesty! May I have every empty bottle you own? | All aboard! Grandma gets the jam jar. | Then they must share one, and hold their breath. | p5 b-4`,
  });

  // ---------------------------------------------------------------- a mermaid on wheels
  const seaLady = { hair: 'teal', skin: 'brown', top: 'purple', style: 'long' };
  const mermaid = (layer, pose) => {
    const brush = brushOf(layer);
    const step = stepOf(pose);
    paint(brush, [ // the tail hangs out at the back
      '.0o.....', '0ooo..o.', '0oooooo.', '.ooOooO.', '..oOoO..', '...oO...', '...ooO..', '...0oOO.', '...0ooOO', '....0ooO', '....0oOo', '.....0oo', '.....0oo', '......oo',
    ], 5, 20);
    layer.map(TORSO_ROWS.slice(0, 7), castColors(seaLady, pose), 18, 27);
    headAt(layer, pose, seaLady, 18, 17);
    paint(brush, ['..T.', '.TTT', '.TTt', 'TTTt', 'TTTt', 'TTt.', '.TTt', '..Tt'], 15, 22);
    paint(brush, ['..r..', 'rrrrr', '.rrr.', 'rr.rr'], 17, 15);
    paint(brush, ['.cccccccccccccccccccccc.', 'cbcWWcbbbbccbbbbWWcbbbbB'], 11, 33);
    for (let y = 35; y < 45; y += 1) {
      const inset = y > 41 ? 1 : 0; // narrower at the bottom
      const isHoop = y === 37 || y === 42;
      for (let x = 11 + inset; x < 35 - inset; x += 1) {
        const isGap = (x - 11) % 4 === 3 && x < 34;
        const tone = x < 16 ? 4 : x > 29 ? 2 : 3;
        brush(x, y, 1, 1, isHoop ? P.stone[tone] : P.wood[isGap ? 1 : tone]);
      }
    }
    brush(10, 34, 26, 1, P.wood[4]);
    const wheel = step ? ['.sss.', 'smsms', 'ssNss', 'smsms', '.sss.'] : ['.sss.', 'ssmss', 'smNms', 'ssmss', '.sss.']; // they turn
    [13, 28].forEach((x) => paint(brush, wheel, x, 45));
    brush(17, 32, 4, 2, SKIN_TONES.brown[3]);
    line(brush, 29, 32, 33, 25, P.purple[2], 2);
    paint(brush, ['.33', '333', '33.'], 33, 22, { 3: SKIN_TONES.brown[3] });
  };
  addGuest(GROUP, {
    name: 'Delphine Splashwell', look: { animal: mermaid },
    quest: {
      words: 'I need a holiday from the sea, Your Majesty. It is so damp! May I roll around your kingdom?',
      thanks: 'Somebody push! Not down the stairs!', sorry: 'Then somebody turn me round, please. I have no brakes.', change: { gold: 30, wood: -2 },
    },
    voice: { voice: 'marla', tone: 6.2 },
    story: `varied | 5 | odd | sometimes
      Everybody here has two legs, and nobody looks surprised! May I see a knee, Your Majesty? | It bends! It BENDS! I must tell my sister. | Then I will look at the chair. It has four. | p3
      The cook put salt and carrots into my barrel, Your Majesty. He smiled! Should I worry? | I knew it! And I still held the spoon for him. | Oh, good. Then he may warm it up a bit more. | b-1 p3
      My sister is here with a bath tub and a sail, Your Majesty. May we race down your hill? | Everybody away from the bakery! And from the wall! | Then we will race in the corridor. When you sleep. | w-3 g6`,
  });

  // ---------------------------------------------------------------- a ferryman without a river
  ITEMS.travelOar = rowsItem(12, -7, { ...INK, 3: P.skin[3], 2: P.skin[2] }, ['..nN..', '.nNNm.', '.nNNm.', '.nNNm.', '.nNNm.', '.nNNm.', '..Nm..', ...Array(9).fill('..Nm..'), '.3333.', '.3322.', ...Array(4).fill('..Nm..')]);
  HATS.travelFerry = (brush) => {
    paint(brush, ['...WWWWWw...', '..WWWWWWww..', '..BBBBBBBC..', '.WWWWWWWWWw.', '........CCCC'], 0, -3);
  };
  const DUCK = ['..yyy...', '..yEyoo.', '..yyy...', 'y.yyyg..', 'yyyyyyg.', '.yyyyyg.'];
  const HULL = [
    'nn...........................nnn', 'nNn.........................nNN.', 'nNNnnnnnnnnnnnnnnnnnnnnnnnnnNNm.', '.rrrrrrrrrrrrrrrrrrrrrrrrrrrRR..', '.WWWWWWWWWWWWWWWWWWWWWWWWWwww...', '..NNNNNNNNNNNNNNNNNNNNNNNmmm....', '...mmmmmmmmmmmmmmmmmmmmmmMM.....', '.....MMMMMMMMMMMMMMMMMMMM.......',
  ];
  addGuest(GROUP, {
    name: 'Bastian Paddlefoot',
    look: {
      build: 'round', hair: 'grey', beard: 'grey', top: 'teal', legs: 'blue', hat: 'travelFerry', item: 'travelOar',
      front(brush, pose) {
        paint(brush, ['.n......n.', '.n......n.'], 1, 10);
        paint(brush, DUCK, 15, 6, { E: pose.eyesClosed ? P.gold[2] : OUTLINE });
        paint(brush, HULL, -10, 11);
      },
    },
    quest: {
      words: 'My village has no river, Your Majesty, so I wear my boat. May I ferry people over puddles?',
      thanks: 'All aboard! Keep your feet in. I need mine out.', sorry: 'Then the duck and I will paddle on alone.', change: { gold: 20, wood: -1 },
    },
    voice: { voice: 'gus', tone: -2.7, mark: 'shipbell' },
    story: `changer | 5 | plain | sometimes
      The puddle ferry is full every morning, Your Majesty! May I build a bigger one, with a deck? | Aye aye! One coin a puddle, two with waves! | Then somebody must sit on the duck again. | w-5 p2 | | gold
      The duck wants to be captain, Your Majesty. She already has a whistle. Shall I let her? | Quack, captain! She says we are late. | She heard that. Now we only sail in circles. | b-2 g5`,
  });

  // ---------------------------------------------------------------- one single person in a tent
  const EYES = [[21, 27, 2], [25, 32, 2], [19, 35, 2], [24, 39, 1]]; // x, y, height
  const tent = (layer, pose) => {
    const brush = brushOf(layer);
    const step = stepOf(pose);
    const feet = [[12, P.red], [17, P.green], [22, P.grey], [27, P.blue], [32, P.wood]];
    feet.forEach(([x, ramp], index) => {
      const isUp = step !== 0 && index % 2 === (step > 0 ? 0 : 1);
      brush(x, 45, 2, isUp ? 3 : 4, ramp[2]);
      brush(x, isUp ? 47 : 48, 4, 2, ramp[2]);
      brush(x, isUp ? 47 : 48, 2, 1, ramp[3]);
    });
    line(brush, 20, 8, 25, 16, P.wood[3], 2);
    line(brush, 28, 8, 23, 16, P.wood[2], 2);
    for (let y = 13; y < 45; y += 1) {
      const half = 1.5 + (y - 13) * 0.45;
      for (let x = Math.round(24 - half); x < Math.round(24 + half); x += 1) {
        const across = (x + 0.5 - 24) / half;
        const isStripe = y < 19 || Math.floor((across + 1) * 3.5) % 2 === 0;
        const ramp = isStripe ? P.orange : P.plaster;
        const tone = across < -0.75 ? 4 : across > 0.55 ? 2 : 3;
        brush(x, y, 1, 1, ramp[tone]);
      }
    }
    for (let y = 22; y < 45; y += 1) { // it is dark inside
      const half = Math.round(1 + (y - 22) * 0.34);
      brush(23 - half, y, half * 2 + 2, 1, P.orange[1]);
      brush(24 - half, y, half * 2, 1, P.black[0]);
    }
    EYES.forEach(([x, y, height]) => {
      [x, x + 3].forEach((left) => {
        if (pose.eyesClosed) return brush(left, y + 1, 2, 1, P.black[3]);
        if (pose.smiling) return brush(left, y, 2, 1, WHITE);
        brush(left, y, 2, height, WHITE);
        return brush(left + 1, y, 1, height, P.black[0]);
      });
    });
    if (pose.mouthOpen) brush(26, 35, 3, 2, P.red[2]);
    paint(brush, ['DDDD', 'DrrD', 'DrRD', 'DDDD'], 11, 39);
    over(layer, (part) => paint(part, ['.zz.', 'zssS', 'zssS', '.sS.', '.z..', '.z..', '.z..', 'aaA.', 'aaA.', 'BBB.', '.BBB'], 32, 28, { a: SKIN_TONES.tan[3], A: SKIN_TONES.tan[2] })); // ready for the soup
  };
  addGuest(GROUP, {
    name: 'Emmet Undercanvas', look: { animal: tent },
    quest: {
      words: 'I am one person, Your Majesty. Only one! May I have a bowl of soup? And seven spoons?',
      thanks: 'Thank you! Ow! That was my foot, Grandma.', sorry: 'Then we will go. I! I mean I will go.', change: { bread: -3, people: 1 },
    },
    voice: { voice: 'gus', tone: 2.5, volume: 0.55 },
    story: `series | 4 | odd | often
      I, who am alone, need more tent, Your Majesty. My left side snores. May I have some wood? | Three cheers! No, wait. One cheer! | Then my left side must sleep outside. | w-4 p2
      Fine, Your Majesty, we are eleven. And a goat. May all of me live here? | Come out, everybody! Nine, ten... who has Grandpa? | Then I am one person again. Hello! | p11 b-7
      Grandpa is still in the tent, Your Majesty. He says he is one person. Shall we believe him? | Then he wants a bowl of soup. And four spoons. | Quite right. I heard two of him laugh. | b-2 g4`,
  });

  // ---------------------------------------------------------------- the marsh walker
  const marshLady = { hair: 'red', top: 'leaf', legs: 'brown', style: 'braids' };
  const STILTS = { stand: [[19, 19], [27, 27]], stride: [[17, 13], [28, 32]], push: [[18, 15], [27, 30]], pass: [[20, 22], [26, 25]], reach: [[19, 18], [27, 29]] };
  const stiltWalker = (layer, pose) => {
    const brush = brushOf(layer);
    const [[backTop, backFoot], [frontTop, frontFoot]] = STILTS[pose.legs];
    [[backTop, backFoot, 1], [frontTop, frontFoot, 2]].forEach(([top, foot, tone]) => {
      for (let y = 27; y < 50; y += 1) {
        const x = Math.round(top + ((foot - top) * (y - 27)) / 22);
        brush(x, y, 2, 1, P.wood[tone + 1]);
        if (y < 42) { // trousers as long as the stilts, nearly
          const isGold = y % 6 < 3;
          brush(x - 1, y, 4, 1, isGold ? P.gold[tone + 1] : P.brown[tone]);
          brush(x - 1, y, 1, 1, isGold ? P.gold[3] : P.brown[3]);
        }
      }
    });
    brush(18, 26, 12, 3, P.brown[2]);
    layer.map(TORSO_ROWS.slice(0, 7), castColors(marshLady, pose), 18, 21);
    headAt(layer, pose, marshLady, 18, 12);
    paint(brush, [
      '........l........', '..l....Nmm....l..', '.Nmm...Nmm...Nmm.', '.Nmm...Nmm...Nmm.', '.Nmm...Nmm...Nmm.', '..l.....l.....l..', '..ll.ddldd...ll..', '...ldAAAAdDDl....', '..ddAAAAAddDDDD..', 'ddAAAAAAdddddDDDD', '.DDDDDDDDDDDDDDD.',
    ], 16, 5);
  };
  addGuest(GROUP, {
    name: 'Agatha Longreed', look: { animal: stiltWalker },
    quest: {
      words: 'In the marsh we all walk like this, Your Majesty. May I pick the highest apples for you?',
      thanks: 'Catch! Catch! ... You are not very good at this.', sorry: 'Then I will only look in at the upstairs windows.', change: { bread: 5, gold: -5 },
    },
    voice: { voice: 'marla', tone: 8 },
    story: `varied | 5 | plain | sometimes
      Your guards cannot see far, Your Majesty. May I teach them to walk on stilts? | First we learn to fall. They are good at that! | Then I will tell them what I see. A cow. | g-2 p4
      A stork wants to marry me, Your Majesty. I said that I must ask you first. May he? | Oh dear. I was hoping for a no. | Good! I will say that you are a strict king. | p3
      My daughter wants to walk on the ground, Your Majesty! On her feet! Is that safe? | She is down! She says it is all so near. | I knew it. People fall over down there! | p3 w-1`,
  });

  // ---------------------------------------------------------------- the collector of echoes
  HATS.travelEars = (brush) => {
    const horn = ['..gyyyyg...', '.gyMMMMyg..', 'gyMMMMMMyg.', 'gyMMMMMMyg.', 'gyyMMMMyyg.', '.gYyyyyyyg.', '..gYyyyyyg.', '...gYyyyyyg', '.....gYyyyg', '.......gyyy'];
    paint(brush, horn, -10, -6);
    paint(brush, horn.map((row) => [...row].reverse().join('')), 11, -6);
    brush(1, 0, 10, 2, P.brown[1]);
    brush(1, 0, 5, 1, P.brown[2]);
  };
  ITEMS.travelEchoJar = rowsItem(11, 8, { ...INK, '-': P.teal[3], '=': P.teal[4] }, ['..nNNm..', '.nNNNNm.', '..====..', '.=-----t', '==rrrr-t', '=rQQQQrt', '=rQqqQrt', '=-rrrr-t', '.=-----t', '..tttt..']);
  addGuest(GROUP, {
    name: 'Conrad Halloo',
    look: {
      hair: 'black', skin: 'tan', style: 'bald', top: 'orange', legs: 'green', hat: 'travelEars', item: 'travelEchoJar',
      face(brush) { brush(3, 7, 7, 1, P.black[2]); brush(2, 8, 2, 1, P.black[2]); brush(9, 8, 2, 1, P.black[2]); },
    },
    quest: {
      words: 'I collect echoes, Your Majesty. Majesty. Jesty. May I shout in your cellar? Cellar? Ar?',
      thanks: 'HALLOO! Halloo! Loo! Oh, what a beauty!', sorry: 'What a pity. Pity. Ity.', change: { gold: 20, bread: -1 },
    },
    voice: { voice: 'robin', tone: 2.9 },
    story: `varied | 5 | odd | sometimes
      This echo is a hundred years old, Your Majesty! It is an angry cook. May I open the jar? | "WHO ATE MY PIE? Pie? Ie?" Oh, he is still cross! | Then he must go on asking the jar. Jar. Ar. | b3
      An echo got out, Your Majesty! It says yes to everybody, in your voice. Shall I catch it? | Got it! Wait. Was that you, or was that the echo? | Was that a no? Then it cannot be the echo. | g5 p-1
      I want an echo of you for my best shelf, Your Majesty. Will you say something wise? | "Is it lunch yet?" Perfect. Erfect. Fect. | "No." Short, but it will ring for years. Years. | p3 b-1`,
  });

  // ---------------------------------------------------------------- a hermit crab with a good address
  const teapotCrab = (layer, pose) => {
    const brush = brushOf(layer);
    const step = stepOf(pose);
    const shell = { 4: P.orange[3], 3: P.red[3], 2: P.red[2], 1: P.red[1] };
    [[9, -1], [15, 1], [21, -1], [27, 1]].forEach(([x, side]) => {
      const move = step * side;
      line(brush, x + 2, 43, x + move, 46, P.red[2], 2);
      brush(x - 1 + move, 47, 2, 3, P.red[2]);
      brush(x - 1 + move, 47, 1, 3, P.red[3]);
    });
    paint(brush, ['Www...', 'WWww..', '.WWw..', '.WWww.', '..WWw.', '..WWww', '...WWw', '...WWW', '....WW'], 4, 25); // the spout
    ball(brush, 18, 35.5, 11, 9, P.white, 0.12);
    paint(brush, ['...bb...', '..bBBb..', 'l.bBBb.l', '.lLbbLl.', '..lLLl..', '....L...'], 12, 33);
    paint(brush, ['b.b.b.b.b.b.b.b', '.b.b.b.b.b.b.b.'], 11, 28);
    paint(brush, ['.....yg.....', '.....gG.....', '...WWWWww...', '.WWWWWWwwwv.', 'bbbbbbbbbBBB'], 12, 22);
    over(layer, (part) => { // the crab looks out at the front
      paint(part, ['..444433...', '.4433333332', '43333333332', '43333333322', '43333333322', '43333333322', '.3333333221', '..22222211.', '...11111...'], 26, 38, shell);
      const eyes = pose.eyesClosed ? ['33332', '33332', '11111', '.222.'] : ['WWWWw', 'WWkkw', 'WWkkw', '.www.'];
      paint(part, ['.32.', '.32.', '.32.', '.32.'], 27, 35, shell);
      paint(part, ['.32.', '.32.', '.32.', '.32.', '.32.'], 33, 34, shell);
      paint(part, eyes, 26, 32, shell);
    });
    over(layer, (part) => {
      paint(part, ['.yyyyy.', 'yWWWWWy', 'yWWkkWg', 'yWWkkWg', 'yWWWWWg', '.ggggg.'], 32, 28, pose.eyesClosed ? { W: P.red[3], k: P.red[3] } : {}); // a monocle
      brush(38, 34, 1, 5, P.gold[2]);
    });
    if (pose.mouthOpen) brush(31, 42, 4, 2, '#7a1f2e');
    else if (pose.smiling) paint(brush, ['Q...Q', '.QQQ.'], 30, 42);
    else brush(31, 43, 4, 1, P.red[0]);
    over(layer, (part) => { // one claw is for the tea
      line(part, 35, 45, 39, 43, P.red[2], 2);
      paint(part, ['.44...', '443.3.', '443.33', '433333', '.33332', '..222.'], 38, 38, shell);
      paint(part, ['bbbbBB', 'WWWWwWW', 'WWWww.W', '.WWwWW.'], 39, 34);
    });
    over(layer, (part) => paint(part, ['.44..33', '443..33', '443.332', '4333332', '4333322', '.33322.', '..222..'], 19, 41, shell));
  };
  addGuest(GROUP, {
    name: 'Earl Pinchpot', rank: 'noble', look: { animal: teapotCrab },
    quest: {
      words: 'I live in a tea pot, Your Majesty, but the wind comes in at the spout. May I have a cork?',
      thanks: 'Wonderful! Do come in. One at a time, sideways.', sorry: 'Then I shall sit in the wind and sneeze tea.', change: { wood: -1, gold: 20 },
    },
    voice: { voice: 'octopus', tone: 4 },
    story: `series | 5 | odd | sometimes
      Somebody poured hot water on me, Your Majesty. And lemon! May I have a door with a lock? | And a sign, please: "This is not tea." | Then stir gently, at least. | w-2 g4
      I have grown, Your Majesty. My tea pot is tight at the elbows. Have you a bigger pot? | A soup pot! With TWO handles! I feel like a duke. | Then I must breathe in until spring. | b-1 p3
      My twelve cousins need homes too, Your Majesty. May they look into your cupboard? | The gravy boat is taken! It has a sea view. | Then please look into your cup before you drink. | p5 b-3`,
  });

  // ---------------------------------------------------------------- the cloud shepherd
  HATS.travelRain = (brush) => {
    paint(brush, ['...YyyyGg...', '..Yyyyyggg..', '..yyyyyggG..', '.yyyyyygggg.', 'yyyyyyygggGG', 'gg........GG'], 0, -3);
  };
  const CLOUD = [
    '......WWWW.......', '....WWWWWWW.WW...', '..W.WWWWWWWWWWWw.', '.WWWWWWWWWWWWWWww', 'WWWWWWWWWWWWWWWww', 'WWWWWEWWWWEWWWWww', 'WWWWWEWWWWEWWWwww', 'wWWWppWmmWppWWwwv', '.wwWWWWWWWWWwwwv.', '..vwwwwvwwwwvvv..',
  ];
  addGuest(GROUP, {
    name: 'Alma Fairweather',
    look: {
      hair: 'white', skin: 'light', top: 'blue', skirt: true, hat: 'travelRain',
      back(brush) { // her crook
        brush(-3, -1, 1, 25, P.wood[3]);
        paint(brush, ['.nNN.', 'n...N', 'N...N', 'N....'], -7, -4);
        paint(brush, ['N'], -3, -1);
      },
      front(brush, pose) {
        paint(brush, CLOUD, 9, -13, { E: pose.eyesClosed ? P.white[1] : OUTLINE, m: pose.mouthOpen ? '#7a1f2e' : pose.smiling ? P.pink[2] : P.white[1] });
        line(brush, 12, 15, 17, -3, P.plaster[2]);
        [[21, 0], [25, 3], [21, 7]].forEach(([x, y]) => paint(brush, ['.c', 'cb', 'cb'], x, y));
        brush(1, 22, 4, 2, P.gold[3]);
        brush(7, 22, 4, 2, P.gold[2]);
      },
      face: blush,
    },
    quest: {
      words: 'Puff is a cloud, Your Majesty, but he is afraid of heights. May he practise in your hall?',
      thanks: 'Up, Puff! Look at me, not down! One whole step!', sorry: 'Come down, Puff. Oh. You are down.', change: { gold: 20, wood: -1 },
    },
    voice: { voice: 'marla', tone: 4.75, mark: 'shimmer' },
    story: `series | 5 | odd | sometimes
      Puff has learned to thunder, Your Majesty! It is very small. Would you like to hear it? | (Pfft.) There! Did you jump? Please say you jumped. | Good. He is so shy that the whole sky went pink. | p4
      Puff flew over a chimney today, Your Majesty! All alone! May I have a longer string for him? | There he goes! I am not crying. That is Puff. | Then I will jump beside him, as high as I can. | g-3 b6
      Puff came home with forty friends, Your Majesty! They are ALL afraid of heights. May I help? | Sit, everybody! Sit! Your hall is so soft now. | Then they will wait at the door. As fog. | p3 b-2`,
  });

  // ---------------------------------------------------------------- the explorer
  HATS.travelExplorer = (brush) => {
    paint(brush, ['...rrr......', '...rrrr.....', '...m........', '..mNNNNmm...', '..NNNNNmm...', '..rrrrrRR...', 'nNNNNNNNNmmM'], 0, -6);
  };
  ITEMS.travelFlag = rowsItem(12, -8, INK, ['.y..........', '.nWWWW..WWW.', '.nWWWWWWWWWw', '.nWWkWWkWWWw', '.nWWWWWWWWWw', '.nWoooooooWw', '.noOWWWWoOow', '.nWWWWwwwWww', '.nwww....ww.', ...Array(23).fill('.n..........')]);
  addGuest(GROUP, {
    name: 'Archibald Firstfoot',
    look: {
      hair: 'gold', top: 'dirt', legs: 'dirt', hat: 'travelExplorer', item: 'travelFlag',
      back(brush) {
        paint(brush, [
          '....rr.........', '...rrrrr..nnn..', '.b...rm..nHcHn.', 'bbbb..m..ncHcn.', 'bbbbb.m..nHcHn.', '..bm..m...nnn..', '...m..m....m...', '..YyyyyyyygG...', '.YyGyyyyyyGyg..', '.yyGyyyyyyGyg..', '..ggggggggGG...', '.LlllLLLLLLL...',
          'LllllLLLLLLLj..', 'LllLLLLLLLLLj..', 'LnnnnnnnnnnLj..', 'LLLgLLLLLgLLj..', 'LlLLLLLLLLLLj..', '.sssLLLLLLLLj..', 'szSSSLLLLLLjj..', 'sSSSSjjjjjjj...', '.SSS...........',
        ], -12, -5);
      },
      face(brush) { paint(brush, ['...00000..', '.00.....00'], 1, 7); },
    },
    quest: {
      words: 'I have discovered this castle, Your Majesty! You got here first? How? May I put up a flag?',
      thanks: 'I name it: Castle! Nobody has thought of that.', sorry: 'Then I will now discover the door. Goodbye!', change: { gold: 20, wood: -2 },
    },
    voice: { voice: 'stranger', tone: -2.3, mark: 'fanfare' },
    story: `series | 5 | odd | sometimes
      I have discovered a river, Your Majesty! A woman was washing socks in it. Shall I tell her? | She knew! She says it was there yesterday, too. | You are right. Let her enjoy the surprise. | p3 g1
      I found a people who stand in line all day to talk to a man with a gold hat! May I watch? | Amazing! The man with the hat is speaking to me! | Then I must stop. The line is moving, anyway. | g3 b-1
      I sailed around the world to a new land, Your Majesty! My mother lives in it. May I stay? | She has discovered that I need a bath. | Then I must discover my own breakfast. | w6 b-3 p1`,
  });
}
