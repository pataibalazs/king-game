// Fourteen guests around food, music, games and parties. Many of them are what others eat, play or throw.
// Whole bodies face right and stand on y = 49.
{
  const P = PALETTE;
  const WHITE = '#ffffff';
  const MOUTH = '#7a1f2e';
  const FLOOR = 49;
  const { width: WIDTH, height: HEIGHT } = SPRITE;

  // Letters that every picture may use. The digits are free for a ramp of its own.
  const INK = {
    k: OUTLINE, K: P.black[1], W: WHITE, w: P.white[2], v: P.white[1],
    r: P.red[3], R: P.red[2], Q: P.red[1], q: P.red[4], o: P.orange[3], O: P.orange[2],
    y: P.gold[3], Y: P.gold[4], g: P.gold[2], G: P.gold[1], p: P.pink[3], P: P.pink[2], i: P.pink[4],
    b: P.blue[3], B: P.blue[2], c: P.blue[4], C: P.blue[1], n: P.wood[4], N: P.wood[3], m: P.wood[2], M: P.wood[1],
    t: P.teal[3], T: P.teal[2], l: P.leaf[3], L: P.leaf[2], j: P.leaf[1], J: P.leaf[4],
    s: P.stone[3], S: P.stone[2], z: P.stone[4], x: P.stone[1], a: P.plaster[4], A: P.plaster[3], d: P.plaster[2], D: P.plaster[1],
    u: P.purple[3], U: P.purple[2], f: P.skin[3], F: P.skin[2],
  };
  const digits = (ramp) => Object.fromEntries(ramp.map((color, tone) => [tone, color]));
  const paint = (brush, rows, left, top, own = {}) => brushRows(brush, rows, { ...INK, ...own }, left, top);
  const brushOf = (layer) => (x, y, width, height, color) => layer.rect(x, y, width, height, color);

  // A ball in clear bands of one ramp, lit from the top left. "colorAt" may give a square another colour of the same tone.
  const ball = (brush, centerX, centerY, radiusX, radiusY, ramp, bias = 0, colorAt = (x, y, tone) => ramp[tone]) => {
    for (let y = Math.floor(centerY - radiusY); y <= centerY + radiusY; y += 1) {
      for (let x = Math.floor(centerX - radiusX); x <= centerX + radiusX; x += 1) {
        const nx = (x + 0.5 - centerX) / radiusX;
        const ny = (y + 0.5 - centerY) / radiusY;
        const distance = nx * nx + ny * ny;
        if (distance > 1) continue;
        const brightness = 0.44 - nx * 0.28 - ny * 0.36 + Math.sqrt(1 - distance) * 0.28 + bias;
        brush(x, y, 1, 1, colorAt(x, y, clamp(Math.floor(brightness * 5), 1, 4)));
      }
    }
  };

  // Something from the lathe: half of its width for every row. Light on the left, shade on the right.
  const turned = (brush, centerX, top, halves, ramp) => halves.forEach((half, row) => {
    for (let x = centerX - half; x < centerX + half; x += 1) {
      const across = (x + 0.5 - centerX) / half;
      const tone = across < -0.4 ? 4 : across < 0.3 ? 3 : across < 0.75 ? 2 : 1;
      brush(x, top + row, 1, 1, ramp[tone]);
    }
  });

  const line = (brush, x0, y0, x1, y1, color, size = 1) => {
    const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    for (let i = 0; i <= steps; i += 1) brush(Math.round(x0 + ((x1 - x0) * i) / steps), Math.round(y0 + ((y1 - y0) * i) / steps), size, size, color);
  };

  // Draws a part in front of what is there already, with a dark edge where the two meet.
  const over = (layer, draw) => {
    const part = new PixelLayer(WIDTH, HEIGHT);
    draw(brushOf(part), part);
    const filledIn = ({ context }) => {
      const { data } = context.getImageData(0, 0, WIDTH, HEIGHT);
      return (x, y) => x >= 0 && y >= 0 && x < WIDTH && y < HEIGHT && data[(y * WIDTH + x) * 4 + 3] > 0;
    };
    const isPart = filledIn(part);
    const isBehind = filledIn(layer);
    for (let y = 0; y < HEIGHT; y += 1) {
      for (let x = 0; x < WIDTH; x += 1) {
        const touches = isPart(x - 1, y) || isPart(x + 1, y) || isPart(x, y - 1) || isPart(x, y + 1);
        if (touches && !isPart(x, y) && isBehind(x, y)) layer.dot(x, y, OUTLINE);
      }
    }
    layer.stamp(part);
  };
  // The same for people: an item, and for hats and backs, where only a brush is at hand.
  const edgedItem = (hand, ...draws) => (layer, x, y, side) => draws.forEach((draw) => over(layer, (_, part) => draw(itemBrush(part, x, y, side, hand))));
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

  const stepOf = ({ legs }) => ({ stride: 1, push: 1, pass: -1, reach: -1 }[legs] || 0);
  // How far the back foot and the front foot are from their places: [across, up] for each.
  const FOOT_STEPS = { stand: [[0, 0], [0, 0]], stride: [[-2, 0], [2, 0]], push: [[-1, 1], [1, 0]], pass: [[0, 2], [0, 0]], reach: [[1, 1], [-1, 0]] };
  const feet = (pose, backX, frontX, draw) => {
    const [back, front] = FOOT_STEPS[pose.legs];
    draw(backX + back[0], FLOOR - back[1], true);
    draw(frontX + front[0], FLOOR - front[1], false);
  };
  // Two eyes like those of the people. The upper square closes.
  const eyes = (brush, pose, xs, y, lid) => xs.forEach((x) => {
    brush(x, y, 1, 2, OUTLINE);
    if (pose.eyesClosed) brush(x, y, 1, 1, lid);
  });
  const mouth = (brush, pose, x, y, width, color) => {
    brush(x, y, width, 1, color);
    if (pose.mouthOpen) brush(x, y, width, 2, MOUTH);
    if (pose.smiling) [x - 1, x + width].forEach((corner) => brush(corner, y - 1, 1, 1, color));
  };
  const headAt = (layer, pose, look, left, top) => drawCastHead(layer, look, pose, castColors(look, pose), left, top, false);

  // ---------------------------------------------------------------- the general is a pepper mill. He turns his handle while he talks
  const CHILLI = ['....qr', '...qr.', '..qrR.', '..rrR.', '..rrR.', '.qrrR.', '.qrRR.', '.rrR..', '.rRR..', 'lLLLLl', '..Lj..'];
  const pepperMill = (layer, pose) => {
    const brush = brushOf(layer);
    const isTurning = stepOf(pose) !== 0 || pose.mouthOpen;
    feet(pose, 18, 26, (x, y, isBack) => {
      const tone = isBack ? 1 : 2;
      brush(x, y - 5, 4, 5, P.black[tone]);
      brush(x, y - 1, 6, 2, P.black[tone]);
      brush(x, y - 5, 1, 4, P.black[tone + 1]);
    });
    line(brush, 16, 35, 12, 38, P.wood[2], 2); // one hand on the hip
    paint(brush, ['WW', 'WWw', '.Ww'], 12, 39);
    turned(brush, 24, 33, [5, 5, 6, 6, 7, 7, 8, 9, 10, 10], P.wood);
    turned(brush, 24, 43, [11, 11, 11], P.stone);
    brush(14, 42, 20, 1, P.wood[1]);
    line(brush, 19, 34, 30, 41, P.red[3], 2); // a sash with medals
    line(brush, 19, 35, 29, 41, P.red[2]);
    paint(brush, ['yY.', 'gy.'], 27, 35);
    over(layer, (own) => {
      turned(own, 24, 21, [8, 9, 9, 9, 9, 9, 9, 9, 9, 8, 7], P.wood);
      own(18, 31, 12, 2, P.gold[2]);
      own(18, 31, 7, 1, P.gold[4]);
      [20, 27].forEach((x) => paint(own, pose.eyesClosed ? ['NNN', 'kkk'] : ['WWk', 'WWk'], x, 23));
      paint(own, ['WWW....WWW', '...W..W...'], 20, 21);
      own(24, 24, 2, 2, P.wood[4]);
      own(22, 28, 5, pose.mouthOpen ? 3 : 1, MOUTH);
    });
    paint(brush, pose.smiling ? ['W............W', 'WW..WWWWWW..Ww', '.WWWWWwwWWWWw.', '..wwww..wwww..'] : ['...WWWWWWWW...', '.WWWWWwwWWWWw.', 'WWwww....wwwWw', 'w............v'], 18, 26);
    over(layer, (own) => { // epaulettes
      paint(own, ['.YYy.', 'YyyyG', 'g.g.g'], 14, 32);
      paint(own, ['.yyg.', 'yyygG', 'g.g.G'], 29, 32);
    });
    turned(brush, 24, 14, [2, 5, 7, 8, 8, 9], P.stone);
    brush(15, 20, 18, 1, P.gold[2]);
    brush(15, 20, 9, 1, P.gold[4]);
    brush(23, 11, 2, 3, P.stone[2]);
    brush(isTurning ? 14 : 23, 11, 11, 2, P.stone[3]);
    brush(isTurning ? 14 : 23, 11, 11, 1, P.stone[4]);
    paint(brush, ['rrR', 'rrR', 'RRQ'], isTurning ? 13 : 32, 8);
    over(layer, (own) => { // his sabre is a red pepper
      line(own, 32, 37, 35, 35, P.wood[2], 2);
      paint(own, CHILLI, 33, 22);
      paint(own, ['WWw', 'WWw'], 35, 33);
    });
    if (isTurning) [[21, 47], [24, 48], [23, 46]].forEach(([x, y]) => brush(x, y, 1, 1, P.black[2]));
  };
  addGuest('tales', {
    name: 'General Balthazar Grind', rank: 'court', needs: 'kitchen-open', look: { animal: pepperMill },
    quest: {
      words: 'My army does not shoot, Your Majesty. It sneezes! May I train it in your kitchen?',
      thanks: 'Attention! Left, right, left, right, ACHOO!', sorry: 'Then we train on the salad. It has asked for war.', change: { gold: 20, bread: -2 },
    },
    voice: { voice: 'dwarf', tone: -1.7, mark: 'sneeze' },
    story: `varied | 5 | odd | sometimes
      The enemy cried so much that we made peace, Your Majesty! May they stay for lunch? | Soup for all! And no pepper for that poor table. | One handkerchief each, then, and off they go. | b-3 p4
      Salt wants to be a general, too, Your Majesty. She is only a shaker! Shall I allow it? | Salt on the left, pepper on the right. What a sight! | I told her. She shook. But she always shakes. | p4 g-1
      I am empty, Your Majesty! A general without one single grain! May I buy a small bag? | Crrrk, crrrk! I feel young again! Eyes shut, everybody! | Then I will turn my handle and look dangerous. | g-2 p3`,
  });

  // ---------------------------------------------------------------- the birthday cake. Her candles go out when she shuts her eyes
  const CANDLES = [[17, 'blue'], [21, 'red'], [26, 'gold'], [30, 'green']];
  const FLAMES = {
    calm: ['....', '..o.', '.oY.', '.YWo', '.oWo', '..o.'], high: ['..o.', '..Y.', '.oYo', 'oYWo', 'oWWo', '.oo.'], blown: ['....', '....', 'o...', 'oYo.', '.oWY', '..oo'],
  };
  const LAYERS = [WHITE, P.plaster[3], P.plaster[2], P.red[2], P.plaster[3], P.plaster[2], WHITE, P.plaster[3], P.plaster[2], P.plaster[2], P.plaster[1]];
  const birthdayCake = (layer, pose) => {
    const brush = brushOf(layer);
    feet(pose, 18, 27, (x, y, isBack) => {
      brush(x, y - 3, 2, 3, P.pink[isBack ? 1 : 2]);
      brush(x - 1, y - 1, 5, 2, P.red[isBack ? 1 : 2]);
    });
    over(layer, (own) => { // somebody had a bite already
      const teeth = [[39, 37, 3.4], [37.5, 41, 3.2], [39, 45, 3.4]];
      const missing = (x, y) => Math.min(...teeth.map(([biteX, biteY, radius]) => Math.hypot(x + 0.5 - biteX, y + 0.5 - biteY) - radius));
      const cake = (x, y, width, height, color) => {
        for (let row = y; row < y + height; row += 1) {
          for (let column = x; column < x + width; column += 1) {
            const distance = missing(column, row);
            if (distance > 0) own(column, row, 1, 1, distance < 2.6 && row > 35 ? LAYERS[row - 36] : color);
          }
        }
      };
      turned(cake, 24, 36, [14, 14, 14, 14, 14, 14, 14, 14, 14, 14, 13], P.brown);
      paint(cake, ['WWWWWWWWWWWWWWWWWWWWWwwwwwwww', 'WWWWWWWWWWWWWWWWWWWwwwwwwwww', '.WW.WWW..WW.WWWW.WW.www.www.', '..W..W......W.W...W......w..'], 10, 35);
      [13, 19, 25].forEach((x) => paint(own, ['.p.', 'ppP', '.P.'], x, 41)); // sugar roses
    });
    over(layer, (own) => {
      turned(own, 24, 25, [9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9], [P.plaster[0], P.plaster[1], P.plaster[2], P.plaster[3], P.plaster[4]]);
      paint(own, ['.iiiiiipppppppppp.', 'iiiiippppppppppPPP', 'iippp.ppppp.ppp.PP', '.pp...ppp...pp..P.', '.p.....p........P.'], 15, 23);
      eyes(own, pose, [21, 28], 28, P.plaster[3]);
      [[19, 31], [29, 31]].forEach(([x, y]) => own(x, y, 2, 1, P.pink[3]));
      mouth(own, pose, 24, 32, 2, P.brown[2]);
      if (!pose.smiling) [[20, 27], [29, 27]].forEach(([x, y]) => own(x, y, 1, 1, P.brown[3]));
    });
    CANDLES.forEach(([x, cloth], index) => {
      const top = index % 2 === 0 ? 19 : 18;
      for (let y = top; y < 23; y += 1) brush(x, y, 2, 1, (y - top) % 2 === 0 ? P[cloth][3] : WHITE);
      if (pose.eyesClosed) paint(brush, ['.v.', 'v..', '.v.', '.v.'], x - (index % 2), top - 5);
      else paint(brush, FLAMES[pose.smiling ? 'high' : pose.mouthOpen ? 'blown' : 'calm'], x - 1, top - 6);
    });
    over(layer, (own) => { // "Stop! No blowing!"
      line(own, 33, 33, 36, 31, P.pink[2], 2);
      paint(own, ['W.W.', 'WWWW', 'WWWw', '.ww.'], 36, 27);
      line(own, 14, 33, 11, 35, P.pink[2], 2);
      paint(own, ['WWw', 'WWw', '.w.'], 9, 35);
    });
  };
  addGuest('tales', {
    name: 'Clementine Candlewick', look: { animal: birthdayCake },
    quest: {
      words: 'Everybody sings to me, Your Majesty, and then they blow into my face! May I hide here?',
      thanks: 'Thank you! If somebody starts to sing, I will run.', sorry: 'Then please be quick. And not so wet this time.', change: { bread: 4, wood: -1 },
    },
    voice: { voice: 'tilda', tone: 7.9, mark: 'cheer' },
    story: `series | 5 | odd | often
      It is MY birthday today, Your Majesty, and nobody has asked! May I have a small party? | A present! For me! It is... a cake. Oh dear. | Then I will sing to myself. And nobody blows. | g-2 p4
      My present was a very small cake, Your Majesty. She calls me Mum now! May she stay? | She has one candle, and she is so proud of it! | Then I will carry her on top, where the cherry was. | b4 p1
      Somebody ate my left side, Your Majesty, and it grew again! Shall we sell it by the slice? | Next, please! Hee hee! It only tickles. | Good. I was rather fond of my left side. | b7 p-1`,
  });

  // ---------------------------------------------------------------- the champion of hide and seek. Nobody has ever seen her face
  const TWIG = ['..l...', '.lL.l.', '..ml.l', 'l.mLlL', 'lLm.L.', '.Lm...', '..mlL.', '..mL..', '..m...', '..m...', '..m...'];
  const BUSH = [[14, 34, 7, 7], [34, 34, 7, 7], [24, 34, 12, 9], [14, 25, 7, 7], [34, 25, 7, 7], [19, 18, 7.5, 6.5], [29, 18, 7.5, 6.5], [24, 26, 11, 10]];
  const bushOfNobody = (layer, pose) => {
    const brush = brushOf(layer);
    feet(pose, 19, 27, (x, y, isBack) => {
      for (let row = 0; row < 7; row += 1) brush(x, y - 8 + row, 2, 1, row % 2 === 0 ? P.red[isBack ? 1 : 2] : P.white[isBack ? 1 : 3]);
      brush(x - 1, y - 1, 5, 2, P.brown[isBack ? 1 : 2]);
    });
    BUSH.forEach(([x, y, radiusX, radiusY]) => ball(brush, x, y, radiusX, radiusY, P.leaf, 0.04));
    [[12, 23], [17, 17], [28, 14], [35, 22], [13, 34], [22, 37], [32, 36], [21, 20], [33, 30]].forEach(([x, y], index) => { // single leaves
      brush(x, y, 2, 1, P.leaf[index % 3 === 0 ? 4 : 3]);
      brush(x + 1, y + 1, 2, 1, P.leaf[1]);
    });
    [[16, 21], [31, 16], [11, 30], [19, 38], [34, 33], [28, 39]].forEach(([x, y]) => paint(brush, ['qr', 'rR'], x, y));
    ball(brush, 25.5, 28, 8, 4.6, Array(5).fill(P.black[0]));
    paint(brush, ['.ll.......ll..', 'L..lL..lL...lL'], 19, 22);
    if (pose.eyesClosed) [20, 27].forEach((x) => brush(x, 28, 5, 1, WHITE));
    else if (pose.smiling) [20, 27].forEach((x) => paint(brush, ['.WWW.', 'W...W'], x, 27));
    else [20, 27].forEach((x) => paint(brush, ['.WWW.', 'WWkkW', 'WWkkW', '.WWW.'], x, 26));
    if (pose.mouthOpen) brush(24, 31, 4, 1, P.red[3]);
    over(layer, (own) => paint(own, ['.bbb...', 'bbkbo..', 'cbbb...', '.WWbbbb', '.wWBB..', '..o.o..'].map((row) => [...row].reverse().join('')), 14, 7)); // he thinks that she is a bush
    [[6, 27], [36, 26]].forEach(([x, y], index) => over(layer, (own) => {
      paint(own, TWIG, x, y - 6);
      own(x + 1, y + 2, 3, 3, P.skin[index === 0 ? 3 : 2]);
    }));
  };
  addGuest('townsfolk', {
    name: 'Ivy Neverfound', look: { animal: bushOfNobody },
    quest: {
      words: 'Shh! I have been hiding since I was six, Your Majesty. May I stand here by the wall?',
      thanks: 'Thank you. If anybody asks: you have a new bush.', sorry: 'Then act as if the wind blew me out of the door.', change: { people: 3, wood: 1 },
    },
    voice: { voice: 'henny', tone: -5.1, mark: 'hush', volume: 0.5 },
    story: `series | 5 | odd | often
      Your gardener waters me every morning, and I must not say a word! May I have a towel? | Lovely. Tomorrow he wants to cut my hair, I hear. | I will just drip, then. Bushes do that. | g-1 p3
      The boy who has to find me is a grandfather now, Your Majesty. May I give him a hint? | I coughed! He said: "Bless you, bush." | You are right. A champion does not cough. | p4 b-1
      He found me, Your Majesty! After sixty years! Now it is my turn to look. May I begin? | Ready or not, I am coming! Nice boots, curtain. | I will count to a million first, then. One... two... | w4 p1`,
  });

  // ---------------------------------------------------------------- an egg in armour, and one of his soldiers, who is toast
  const SHELL = [P.warm[2], P.plaster[2], P.plaster[3], P.plaster[4], WHITE];
  const TOAST = ['MNNNNNM', 'MnnAnnM', 'MnAAAnM', 'MeAAeAM', 'MeAAeAM', 'MnAAAnM', 'MnAyyAM', 'MnyyyAM', 'MnAyAnM', 'MnAAAnM', 'MnnAnnM', 'MnAAnnM', 'MNNNNNM'];
  const eggShape = (brush, centerX, centerY, radius, ramp) => { // pointed at the top, round at the bottom
    for (let y = centerY - 16; y < centerY + 12; y += 1) {
      const ny = (y + 0.5 - centerY) / (y < centerY ? 16 : 12);
      const half = Math.round(radius * Math.sqrt(1 - ny * ny));
      for (let x = centerX - half; x < centerX + half; x += 1) {
        const nx = (x + 0.5 - centerX) / radius;
        const light = 0.62 - nx * 0.36 - ny * 0.3 - nx * nx * 0.2;
        brush(x, y, 1, 1, ramp[clamp(Math.floor(light * 5), 1, 4)]);
      }
    }
  };
  const eggKnight = (layer, pose) => {
    const brush = brushOf(layer);
    const step = stepOf(pose);
    [[9, step], [12, -step]].forEach(([x, move]) => { brush(x + move, 46, 1, 3, P.wood[1]); brush(x + move, 49, 2, 1, P.wood[1]); });
    line(brush, 6, 27, 6, 47, P.wood[3]); // a match for a spear
    paint(brush, ['.r.', 'rqr', 'rrR', '.R.'], 5, 24);
    over(layer, (own) => paint(own, TOAST, 8, 33, { e: pose.eyesClosed ? P.plaster[3] : OUTLINE }));
    over(layer, (own) => paint(own, ['..zz...', '.zzzsS.', 'zzzssSS', 'sSSSSSS'], 8, 29));
    brush(5, 38, 3, 2, P.wood[4]);
    feet(pose, 22, 30, (x, y, isBack) => {
      brush(x, y - 5, 4, 5, P.stone[isBack ? 1 : 2]);
      brush(x, y - 5, 1, 5, P.stone[isBack ? 2 : 4]);
      brush(x, y - 1, 6, 2, P.stone[isBack ? 1 : 3]);
    });
    over(layer, (own) => {
      eggShape(own, 27, 28, 11, SHELL);
      paint(own, ['k...', '.k.k', '..k.', '..kk', '...k'], 17, 25); // one day it went tock
      paint(own, ['ii.ii', '.iPi.', 'ii.ii'], 18, 28);
      eyes(own, pose, [26, 32], 25, SHELL[3]);
      [[23, 28], [33, 28]].forEach(([x, y]) => own(x, y, 2, 1, P.pink[3]));
      mouth(own, pose, 28, 29, 3, P.brown[2]);
    });
    over(layer, (own) => { // he stands in an egg cup of steel
      turned(own, 27, 36, [12, 11, 11, 10, 9, 8, 7, 7], P.stone);
      own(15, 35, 24, 1, P.gold[3]);
      own(15, 35, 13, 1, P.gold[4]);
      paint(own, ['yYyg', 'yrRg', '.yg.'], 26, 38);
    });
    over(layer, (own) => { // the helmet
      turned(own, 27, 11, [3, 5, 6, 6, 7], P.stone);
      own(19, 16, 16, 2, P.stone[2]);
      own(19, 16, 9, 1, P.stone[4]);
      [21, 26, 31].forEach((x) => own(x, 17, 1, 1, P.gold[3]));
    });
    over(layer, (own) => paint(own, ['...qqrrrr..', '.qqrrrrrrr.', 'qrrrRRRrrrR', 'rrRR...RRrR', 'rR.......RR', 'R..........'], 16, 6));
    over(layer, (own) => { // his sword is a butter knife
      paint(own, ['.zz.', 'zzsS', 'zzsS', 'zzsS', 'zzsS', 'zzsS', 'zzsS', 'zzsS', '.zS.', 'yyyg', '.NM.', '.NM.', '.NM.'], 37, 18);
      line(own, 35, 34, 37, 31, P.stone[2], 2);
      paint(own, ['zsS', 'zsS', '.sS'], 37, 28);
    });
  };
  addGuest('tales', {
    name: 'Sir Egmont Softshell', rank: 'noble', look: { animal: eggKnight },
    quest: {
      words: 'I fear no dragon, Your Majesty. Only spoons! May I serve you, far away from breakfast?',
      thanks: 'My men and I are yours! They are toast, but brave.', sorry: 'Then we march on. On tiptoe, past the kitchen.', change: { people: 4, bread: -2 },
    },
    voice: { voice: 'stranger', tone: 6.9, mark: 'egg' },
    story: `gamble | 5 | odd | sometimes
      I fell into a hot bath for ten minutes, and now I am hard-boiled! May I lead the army? | Nothing can crack me now! Only please do not roll me. | Then I stay a simple knight. With a little salt. | p5 g-1
      The ducks ate half my men, Your Majesty! They had butter on. May I have some more bread? | Ten fresh men! In line! No, not in the soup. | Then I fight on alone, with crumbs in my boots. | b-5 p2`,
  });

  // ---------------------------------------------------------------- a kite who flies his child
  const KITE = { x: 17, y: 32, halfWidth: 11, up: 10, down: 15 };
  const flyingChild = { build: 'child', top: 'teal', skin: 'brown', hair: 'black', style: 'curly' };
  const kiteFather = (layer, pose) => {
    const brush = brushOf(layer);
    const step = stepOf(pose);
    feet(pose, 13, 19, (x, y, isBack) => {
      brush(x, y - 6, 1, 6, P.wood[isBack ? 1 : 2]);
      brush(x, y - 1, 4, 2, P.blue[isBack ? 1 : 2]);
    });
    line(brush, 29, 32, 30, 19, P.plaster[2]); // the string
    for (let y = KITE.y - KITE.up; y < KITE.y + KITE.down; y += 1) {
      const isUpper = y < KITE.y;
      const share = isUpper ? (y - KITE.y + KITE.up + 0.7) / KITE.up : (KITE.y + KITE.down - y - 0.3) / KITE.down;
      const half = Math.max(1, Math.round(KITE.halfWidth * share));
      for (let x = KITE.x - half; x < KITE.x + half; x += 1) {
        const isLeft = x < KITE.x;
        const ramp = isLeft === isUpper ? P.red : P.gold;
        const isEdge = x === KITE.x - half || x === KITE.x + half - 1;
        brush(x, y, 1, 1, ramp[(isLeft ? 3 : 2) + (isEdge && isLeft ? 1 : 0) - (isEdge && !isLeft ? 1 : 0)]);
      }
    }
    brush(KITE.x, KITE.y - KITE.up, 1, KITE.up + KITE.down, P.wood[1]);
    brush(KITE.x - 10, KITE.y, 20, 1, P.wood[1]);
    ball(brush, 17.5, 31, 5.4, 4.6, P.plaster, 0.3);
    eyes(brush, pose, [16, 20], 29, P.plaster[4]);
    [[13, 32], [21, 32]].forEach(([x, y]) => brush(x, y, 1, 1, P.pink[3]));
    mouth(brush, pose, 17, 33, 2, P.brown[2]);
    over(layer, (own) => { line(own, 25, 36, 28, 34, P.wood[2]); paint(own, ['WWw', 'WWw'], 28, 32); });
    line(brush, 9, 36, 7, 38, P.wood[2]);
    paint(brush, ['WW', 'Ww'], 6, 39);
    over(layer, (own, part) => { // she loves it up there
      const flap = step || (pose.mouthOpen ? 1 : 0);
      own(12, 15, 5, 2, SKIN_TONES.brown[2]); // legs
      own(13, 18, 5, 2, SKIN_TONES.brown[3]);
      own(10, 14, 3, 3, P.red[2]);
      own(11, 17, 3, 3, P.red[3]);
      paint(own, ['..tttttt..', 'TtttttttT.', 'TttttttttT', '.TTtttttT.', '...TTTT...'], 16, 14);
      if (flap > 0) paint(own, ['.f..', '.tf.', '.tT.', '..tT'], 22, 10, { f: SKIN_TONES.brown[3] });
      else paint(own, ['..tT', '.tT.', '.tf.', '.f..'], 21, 18, { f: SKIN_TONES.brown[2] });
      headAt(part, { ...pose, smiling: !pose.mouthOpen }, flyingChild, 26, 8);
    });
    paint(brush, ['...G', '..G.', 'pGp.', '.P..', 'pGp.', '.G..', '.bGb', '..B.', '.bGb'], 6 - step, 16); // the tail is on her foot
  };
  addGuest('tales', {
    name: 'Leopold Longstring', look: { animal: kiteFather },
    quest: {
      words: 'What a wind, Your Majesty! I am flying my child today. May we use your highest tower?',
      thanks: 'Look, she is waving at a goose! It waves back.', sorry: 'We will stay low, then. Please duck now and again.', change: { people: 4, bread: -1 },
    },
    voice: { voice: 'spirit', tone: 1.8, mark: 'whoosh' },
    story: `varied | 4 | odd | often
      My child is stuck in a tree, Your Majesty! It is always the same tree. May we cut it down? | Got her! And two cats, and somebody's kite. | Then she stays up there. She has found the cherries. | w5 b-1
      She flew over the border and came home with a cheese! May I buy some more string? | Higher! And we could do with a sausage, dear! | Then we eat the cheese and look at the clouds. | g-2 b6
      There is no wind today, Your Majesty, so she pulls me. May we run once around your hall? | Faster! Oh, so THAT is what she likes about it! | Then we sit and wait. She blows at me a bit. | p4`,
  });

  // ---------------------------------------------------------------- a pawn who has walked over the whole board
  const pawn = (layer, pose) => {
    const brush = brushOf(layer);
    const step = stepOf(pose);
    const ivory = [P.warm[1], P.warm[3], P.plaster[3], P.plaster[4], WHITE];
    for (let x = 0; x < 30; x += 1) { // her own piece of the board
      [0, 1, 2].forEach((row) => brush(9 + x, 46 + row, 1, 1, (Math.floor(x / 5) + (row === 0 ? 0 : 1)) % 2 === 0 ? P.brown[1] : P.plaster[3]));
      brush(9 + x, 49, 1, 1, P.wood[2]);
    }
    const hop = step === 0 ? 0 : 1;
    over(layer, (own) => {
      turned(own, 24, 41 - hop, [8, 10, 11, 11, 10], ivory);
      own(14, 43 - hop, 20, 1, P.plaster[2]);
      turned(own, 24, 30 - hop, [5, 5, 5, 5, 5, 6, 6, 7, 7, 8, 9], ivory);
    });
    over(layer, (own) => turned(own, 24, 28 - hop, [7, 9, 7], ivory));
    over(layer, (own) => {
      ball(own, 24, 20 - hop, 8.5, 8.5, ivory, 0.06);
      eyes(own, pose, [23, 29], 19 - hop, ivory[3]);
      [[20, 22], [30, 22]].forEach(([x, y]) => own(x, y - hop, 2, 1, P.pink[3]));
      mouth(own, pose, 25, 23 - hop, 3, P.warm[1]);
    });
    over(layer, (own) => { // she brought the crown along, just in case
      paint(own, ['..r.....b..', '..y..Y..y..', 'y.yy.Y.yy.g', 'yYyyyyyyygg', 'yYryybyyrgg', 'yYyyyyyyygG', 'gggggggggGG'], 28, 30 - hop);
      own(27, 35 - hop, 3, 3, ivory[3]);
      own(37, 35 - hop, 3, 3, ivory[2]);
      line(own, 28, 32 - hop, 27, 34 - hop, ivory[3], 2);
    });
  };
  addGuest('tales', {
    name: 'Josephine Onestep', look: { animal: pawn },
    quest: {
      words: 'Six steps, Your Majesty, and never back! They say I become a queen here. Is this the end?',
      thanks: 'Do I look taller? No? Perhaps it takes a minute.', sorry: 'Oh. Then it must be the other end. Excuse me.', change: { people: 4, wood: -1 },
    },
    voice: { voice: 'lilac', tone: -0.6, mark: 'step1' },
    story: `series | 5 | odd | sometimes
      I am a queen now, Your Majesty, and I may go as far as I like! May I go to the window? | Three steps! All at once! Phew. I must sit down. | One step a day, then. I will be there by Friday. | p3 g1
      The other side has waited for my next move since spring, Your Majesty. Shall I make it? | One step! They all gasped. Now THEY must think. | Good. They look so clever while they wait. | g5 b-1
      My seven sisters want to be queens, too, Your Majesty. They are on their way! May they come? | One step at a time, girls! Supper is in winter. | Then they will just stand there. They are good at it. | p8 b-5`,
  });

  // ---------------------------------------------------------------- a bagpipe who would like a hug
  const tartan = (x, y, tone) => {
    const across = (x + 64) % 9;
    const down = (y + 67) % 9;
    if (across < 2 && down < 2) return P.leaf[Math.max(0, tone - 2)];
    if (across < 2 || down < 2) return P.leaf[tone - 1];
    if (across === 5 || down === 5) return P.gold[Math.min(3, tone)];
    return P.red[Math.min(3, tone)];
  };
  const drone = (own, fromX, fromY, toX, toY) => {
    line(own, fromX, fromY, toX, toY, P.black[1], 3);
    line(own, fromX, fromY, toX, toY, P.black[3]);
    [0.3, 0.7].forEach((share) => own(Math.round(fromX + (toX - fromX) * share) - 1, Math.round(fromY + (toY - fromY) * share), 5, 2, P.plaster[4]));
    own(toX - 1, toY - 1, 5, 2, P.black[2]);
    own(toX - 1, toY - 2, 5, 1, P.plaster[4]);
  };
  const HUG = ['W.W.', 'WWWW', 'WWWw', '.Ww.'];
  const bagpipe = (layer, pose) => {
    const brush = brushOf(layer);
    const breath = pose.mouthOpen ? 1 : 0;
    feet(pose, 18, 26, (x, y, isBack) => {
      brush(x, y - 4, 3, 3, isBack ? P.white[1] : WHITE);
      brush(x, y - 1, 5, 2, P.black[isBack ? 1 : 2]);
    });
    over(layer, (own) => { line(own, 31, 42, 37, 47, P.black[1], 3); line(own, 31, 42, 37, 47, P.black[3]); paint(own, ['.aa', 'aaa', 'aad'], 37, 46); }); // the pipe that sings
    [[17, 29, 11, 14], [21, 28, 19, 10], [26, 28, 28, 13]].forEach((place) => over(layer, (own) => drone(own, ...place)));
    line(brush, 14, 20, 20, 23, P.gold[2]); // a cord from pipe to pipe
    line(brush, 22, 23, 26, 21, P.gold[2]);
    over(layer, (own) => { line(own, 15, 38, 10, 34 - breath, P.red[2], 3); paint(own, HUG, 7, 29 - breath); }); // arms, wide open
    over(layer, (own) => { line(own, 32, 37, 36, 33 - breath, P.red[3], 3); paint(own, HUG, 37, 28 - breath); });
    over(layer, (own) => ball(own, 24, 36.5, 10.5 + breath, 9 + breath * 0.6, P.red, 0.1, tartan));
    over(layer, (own) => [22, 29].forEach((x) => {
      paint(own, ['.WWW.', 'WWWWW', 'WWWWW', '.WWW.'], x, 31, pose.eyesClosed ? { W: P.red[4] } : {});
      if (pose.eyesClosed) own(x, 33, 5, 1, OUTLINE);
      else own(x + 2, 32, 2, 2, OUTLINE);
    }));
    if (!pose.smiling) paint(brush, ['...kk.', '.....k'], 27, 28);
    if (pose.mouthOpen) paint(brush, ['.kkkkk.', 'krrrrrk', '.krrrk.', '..kkk..'], 23, 37, { r: MOUTH });
    else paint(brush, pose.smiling ? ['k.....k', 'kk...kk', '.kkkkk.'] : ['..kkk..', '.k...k.'], 23, 37);
    if (pose.mouthOpen) [[13, 6], [23, 4], [32, 7]].forEach(([x, y]) => paint(brush, ['.WW', '.W.', 'WW.'], x, y));
  };
  addGuest('tales', {
    name: 'Dudley Drone', look: { animal: bagpipe },
    quest: {
      words: 'When somebody hugs me, I scream, Your Majesty. So nobody hugs me twice. Will you?',
      thanks: 'WAAAAAH! ...Sorry. That was a very good hug.', sorry: 'I understand. Most people like their ears.', change: { people: 3, gold: -5 },
    },
    voice: { voice: 'goose', tone: 2.2, volume: 0.8 },
    story: `series | 5 | odd | often
      A shepherd hugs me every evening now! But his sheep ran away. May I call them, Your Majesty? | WAAAH! Look how fast they run! In the wrong direction. | We will sit on the hill, he and I, and miss them. | b5 p-1
      Your guards want me, Your Majesty! When I scream, every enemy goes home. May I join them? | WAAAH! You see? Not one enemy! And no guards. | Good. I would rather be hugged than followed. | p3 g-1
      I have learned to whisper, Your Majesty! It took all winter. May I play you to sleep? | Waaaah... Oh. You are awake. You are ALL awake. | I will play it to the hill, then. Hills stay. | g4 p1`,
  });

  // ---------------------------------------------------------------- the dancers in a music box
  const HER = ['..yyy...', '.yyyyy..', '.yffff..', '.yfkfk..', '.yffff..', '..fff...', '.ppppf..', '.pppP.f.', '.pppP..f', '..ppP...', '.pppPP..', '.ppppP..', 'ppppPPP.', 'pppppPP.', 'iipppiPP', '..f..f..'];
  const HIM = ['...KKK..', '..KKKKK.', '..ffffK.', '..kfkfK.', '..ffffK.', '...fff..', '..fBWBC.', '.f.BWBC.', 'f..BBBC.', '...BBCC.', '...BBCC.', '...BB.CC', '...BB.CC', '...BB.CC', '...BB.CC', '...KK.KK'];
  const musicBox = (layer, pose) => {
    const brush = brushOf(layer);
    const step = stepOf(pose);
    const isDancing = step !== 0 || pose.mouthOpen;
    feet(pose, 13, 31, (x, y, isBack) => paint(brush, ['.gg.', 'yygG', 'YygG'], x, y - 2, isBack ? { Y: P.gold[2], y: P.gold[2] } : {}));
    over(layer, (own) => { // the lid with its mirror
      own(12, 12, 24, 25, P.red[2]);
      own(13, 11, 22, 1, P.red[3]);
      own(12, 12, 2, 25, P.red[3]);
      own(34, 12, 2, 25, P.red[1]);
      own(15, 14, 18, 23, P.gold[2]);
      own(15, 14, 18, 1, P.gold[4]);
      own(16, 15, 16, 22, P.blue[4]);
      for (let y = 15; y < 37; y += 1) [38, 39, 42].forEach((slope) => { if (slope - y >= 16 && slope - y < 32) own(slope - y, y, 1, 1, WHITE); });
      own(16, 15, 16, 1, P.blue[3]);
    });
    paint(brush, ['..Y..', '.YyY.', 'YyyyG', '.yGg.'], 22, 8);
    const [hers, his] = isDancing ? [21, 16] : [16, 22];
    const lids = pose.eyesClosed ? { k: P.skin[2] } : {};
    const herRows = isDancing ? HER.map((row) => [...row].reverse().join('')) : HER;
    const hisRows = isDancing ? HIM.map((row) => [...row].reverse().join('')) : HIM;
    over(layer, (own) => paint(own, hisRows, his + (isDancing ? 0 : 1), 20, lids));
    over(layer, (own) => paint(own, herRows, hers + (isDancing ? 1 : 0), 21, lids));
    if (pose.smiling || pose.mouthOpen) paint(brush, ['r.r', 'rRr', '.r.'], 22, 16);
    over(layer, (own) => {
      own(10, 37, 28, 10, P.red[2]);
      own(10, 37, 28, 2, P.gold[3]);
      own(10, 37, 14, 1, P.gold[4]);
      own(30, 38, 8, 1, P.gold[2]);
      own(10, 39, 2, 8, P.red[3]);
      own(35, 39, 3, 8, P.red[1]);
      own(10, 46, 28, 1, P.gold[1]);
      paint(own, ['..y.....y..', '.yYy.y.yYy.', 'y.y.yYy.y.g', '....gyg....', '.....g.....'], 18, 41);
      [[13, 42], [32, 42]].forEach(([x, y]) => paint(own, ['.y.', 'yYg', '.g.'], x, y));
    });
    over(layer, (own) => { // the key
      own(6, 42, 4, 1, P.stone[3]);
      if (isDancing) own(6, 39, 1, 7, P.stone[4]);
      else { paint(own, ['.zs', 'z.s', '.zS', '.zS', 'z.S', '.sS'], 4, 40); }
    });
  };
  addGuest('tales', {
    name: 'Clara and Casimir', look: { animal: musicBox },
    quest: {
      words: 'We have danced to one song for sixty years, Your Majesty! Will you play us another?',
      thanks: 'A polka! Oh, my knees! Casimir, do I have knees?', sorry: 'Once more, Casimir. Tum, tum, tiddle-tum.', change: { gold: -10, people: 4 },
    },
    voice: { voice: 'lilac', tone: 8.4, mark: 'shimmer', volume: 0.6 },
    story: `series | 5 | odd | sometimes
      She is the best dancer I know, but we never talked, Your Majesty. Will you ask her name? | Clara! What a name! I stepped on her foot for joy. | Then I will go on calling her One-two-three. | p4
      We want to marry, Your Majesty, but our song is only a minute long! Can you be quick? | Yes! Yes! Kiss! Tum, tiddle-tum. ...And stop. | Then we will ask again when the key is turned. | g-1 p3
      When the lid is shut we stand in the dark, Your Majesty. May it stay open from now on? | Look, Clara! A whole hall! And a man in a gold hat! | Oh, good. It is quite nice in there, to be honest. | g5`,
  });

  // ---------------------------------------------------------------- a pickle in love
  const pickle = (layer, pose) => {
    const brush = brushOf(layer);
    const skin = [P.leaf[0], P.leaf[1], P.leaf[2], '#5da645', P.leaf[3]];
    feet(pose, 18, 24, (x, y, isBack) => {
      brush(x, y - 5, 2, 4, skin[isBack ? 1 : 2]);
      brush(x, y - 1, 5, 2, P.black[isBack ? 1 : 2]);
      if (!isBack) brush(x, y - 1, 2, 1, P.black[4]);
    });
    for (let y = 18; y < 46; y += 1) {
      const lean = Math.round(Math.sin(((y - 18) / 28) * Math.PI) * -3);
      const half = y > 43 ? 9 - (y - 43) * 2 : y > 40 ? 8 : 7;
      turned(brush, 24 + lean, y, [half], skin);
    }
    [[17, 21], [14, 33], [17, 38], [21, 41], [25, 38], [25, 34], [25, 42], [24, 20]].forEach(([x, y]) => { // warts
      brush(x, y, 2, 1, P.leaf[4]);
      brush(x, y + 1, 2, 1, P.leaf[1]);
    });
    if (pose.smiling) [17, 23].forEach((x) => paint(brush, ['rr.rr', 'rrrrr', '.rrr.', '..r..'], x - (x === 17 ? 1 : 0), 24));
    else [17, 23].forEach((x) => paint(brush, pose.eyesClosed ? ['3333', '3333', 'kkkk'] : ['.WW.', 'WWkk', 'WWkk', '.WW.'], x, 24, digits(skin)));
    [[15, 29], [25, 29]].forEach(([x, y]) => brush(x, y, 2, 1, P.pink[3]));
    mouth(brush, pose, 19, 30, 4, OUTLINE);
    over(layer, (own) => paint(own, ['rr..rR', 'rrWWrR', 'rR..RR'], 18, 34));
    over(layer, (own) => { // the lid of his jar
      paint(own, ['.yyyyyyyyyyyyyg.', 'yYYYyyyyyyyyyygG', 'yYyYyygyygyygygG', 'yYyYyygyygyygygG', 'gggggggggggggGGG'], 15, 14);
    });
    line(brush, 14, 34, 11, 38, skin[2], 2);
    paint(brush, ['WW', 'Ww'], 10, 39);
    over(layer, (own) => { // dill for her
      line(own, 28, 36, 33, 35, skin[2], 2);
      line(own, 34, 38, 34, 24, P.leaf[2]);
      paint(own, ['..y.y.y..', 'y.yYyYy.y', '.yYyyyYy.', 'y.gyyyg.y', '..L.L.L..', '...LLL...', '....L....'], 30, 18);
      paint(own, ['l...l', '.l.l.', 'l.L.l', '.lLl.', '..L..'], 32, 28);
      paint(own, ['.WWW', 'WWWw', '.ww.'], 32, 34);
      paint(own, ['p.p', '.P.', 'p.p'], 33, 38);
    });
  };
  addGuest('tales', {
    name: 'Cornelius Dill', look: { animal: pickle },
    quest: {
      words: 'I love a cucumber, Your Majesty. She is so fresh, and I am so sour! May I visit her?',
      thanks: 'I will roll in some sugar first. Wish me luck!', sorry: 'Then I will sigh in my jar. It makes bubbles.', change: { bread: 3 },
    },
    voice: { voice: 'octopus', tone: -2 },
    story: `series | 5 | odd | sometimes
      She likes me, Your Majesty! But her father is a melon, and he is huge. Will you come along? | He shook my hand! I was flat for an hour. | Then I go alone. Please keep my lid for me. | p4 g-1
      We are married, Your Majesty, and now she is a pickle, too! May we have a bigger jar? | With a view of the cheese! We are so happy. | Then we stay close. Very close. It is lovely. | w-1 g4
      We have forty little pickles, Your Majesty! They have never seen a king. May they come in? | Do not touch the king, children! He is quite dry. | Back into the jar, children! Two by two! Lid on! | b6 p-1`,
  });

  // ---------------------------------------------------------------- the referee has a card for everything
  const CARD_COLORS = ['purple', 'blue', 'teal', 'green', 'orange', 'pink'];
  const tiltedCard = (centerX, centerY, angle, width, height, ramp) => (brush) => {
    const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
    for (let y = Math.floor(centerY - height); y <= centerY + height; y += 1) {
      for (let x = Math.floor(centerX - height); x <= centerX + height; x += 1) {
        const [dx, dy] = [x + 0.5 - centerX, y + 0.5 - centerY];
        const across = dx * cos + dy * sin;
        const along = -dx * sin + dy * cos;
        if (Math.abs(across) > width / 2 || Math.abs(along) > height / 2) continue;
        brush(x, y, 1, 1, ramp[across < -width / 2 + 1.6 ? 4 : across > width / 2 - 1.6 ? 2 : 3]);
      }
    }
  };
  const fanOfCards = (brush) => layered(brush, ...CARD_COLORS.map((color, index) => {
    const angle = -1.75 + index * 0.42;
    return tiltedCard(2 + Math.sin(angle) * 11.5, 12 - Math.cos(angle) * 11.5, angle, 6, 11, P[color]);
  }));
  const refereeShirt = (brush) => {
    [1, 5, 9].forEach((x) => brush(x, 11, 2, 6, x < 9 ? WHITE : P.white[2]));
    [3, 7].forEach((x) => brush(x, 11, 2, 6, P.black[1]));
    brush(3, 10, 6, 1, WHITE);
    brush(1, 19, 11, 1, P.black[1]);
    [3, 7].forEach((x) => { brush(x, 20, 2, 2, WHITE); }); // long socks
  };
  const whistleFace = (brush, pose) => {
    if (pose.mouthOpen) return;
    paint(brush, ['zzzs.', 'zkssS', '.sSS.'], 7, 7);
    brush(6, 8, 1, 1, P.skin[1]);
  };
  HATS.feastRefereeCap = (brush) => {
    brush(1, -2, 10, 4, P.black[2]);
    brush(2, -3, 8, 1, P.black[3]);
    brush(2, -2, 4, 2, P.black[3]);
    brush(9, 1, 5, 1, P.black[1]);
    brush(5, -4, 2, 1, P.gold[3]);
    brush(5, -1, 3, 2, P.gold[3]);
  };
  ITEMS.feastCard = edgedItem(GUEST_HAND,
    (brush) => { line(brush, 11, 12, 14, 3, P.black[2], 2); brush(12, 8, 2, 2, WHITE); },
    (brush) => { brush(12, -10, 9, 12, P.gold[3]); brush(12, -10, 2, 12, P.gold[4]); brush(19, -10, 2, 12, P.gold[2]); brush(12, 1, 9, 1, P.gold[2]); },
    (brush) => { brush(13, 0, 4, 3, P.skin[3]); brush(13, 2, 4, 1, P.skin[2]); });
  addGuest('townsfolk', {
    name: 'Miss Harriet Halt',
    look: { hair: 'orange', style: 'ponytail', top: 'black', legs: 'black', hat: 'feastRefereeCap', item: 'feastCard', back: fanOfCards, front: refereeShirt, face: whistleFace },
    quest: {
      words: 'Yellow card, Your Majesty! You yawned twice. May I keep an eye on everybody here?',
      thanks: 'Good! And you there, in the corner: no leaning!', sorry: 'A no? To ME? Yellow card for the crown, too!', change: { people: -1, gold: 30 },
    },
    voice: { voice: 'poppy', tone: -3.7, mark: 'whistle' },
    story: `varied | 5 | plain | often
      Your cat scratched a chair, Your Majesty, and got the red card. May I send her out? | She looked at the card. Then she ate it. | Look at her! She knew that you would say that! | w3 p-1
      Two clouds pushed each other today, Your Majesty! May I blow my whistle at the weather? | TWEET! There, now the sun comes out. Hands up, sun! | Then it will rain. And I will write it all down. | b6 g-1
      I showed myself the red card, Your Majesty. I walked on the grass! May I send myself home? | I asked myself to be kind. But rules are rules. | You let me off? That is not fair! But... thank you. | p4 b-1`,
  });

  // ---------------------------------------------------------------- a whole orchestra, and it is only one man
  const drumOnBack = (brush) => layered(brush,
    (own) => { line(own, -7, 4, -7, -11, P.stone[2]); paint(own, ['.....', '.YYYyyyyg.', 'yygggggGGG'], -12, -9); paint(own, ['yyygggggGG', '.gggGGGGG.'], -12, -5); },
    (own) => ball(own, -6, 11, 9.5, 9.5, P.red),
    (own) => {
      ball(own, -6, 11, 7.6, 7.6, P.plaster, 0.22);
      paint(own, ['..C.', '..CC', '..C.', 'CCC.', 'CC..'], -8, 9);
    });
  const accordion = (brush, pose) => {
    const pull = pose.mouthOpen ? 3 : pose.smiling ? 1 : 0;
    layered(brush, (own) => {
      for (let x = 1; x < 11 + pull; x += 1) own(x, 11 + (x % 2), 1, 6, x % 2 === 0 ? WHITE : P.black[2]);
    }, (own) => {
      paint(own, ['rrr', 'rYr', 'rRr', 'rYr', 'rRr', 'rYr', 'RRR'], -2, 11);
      paint(own, ['rrR', 'rWR', 'rkR', 'rWR', 'rkR', 'rWR', 'RRR'], 10 + pull, 11);
    }, (own) => {
      own(-3, 13, 2, 3, P.skin[3]);
      own(12 + pull, 13, 2, 3, P.skin[2]);
    });
  };
  HATS.feastBellHat = (brush) => {
    layered(brush, (own) => { // bells on wires
      [[15, -7], [1, -14], [9, -14]].forEach(([x, y]) => paint(own, ['.y..', 'yYy.', 'yyg.', '.k..'], x - 1, y));
      line(own, 15, -4, 10, -1, P.stone[3]);
      line(own, 2, -10, 3, -6, P.stone[3]);
      line(own, 9, -10, 8, -6, P.stone[3]);
    }, (own) => {
      own(2, -6, 8, 6, P.green[2]);
      own(2, -6, 3, 6, P.green[3]);
      own(8, -6, 2, 6, P.green[1]);
      own(2, -2, 8, 2, P.gold[2]);
      own(-1, 0, 14, 2, P.green[2]);
      own(-1, 0, 6, 1, P.green[3]);
    });
  };
  const harmonicaFace = (brush) => {
    brush(3, 6, 1, 2, P.red[4]);
    brush(2, 9, 2, 1, P.stone[2]);
    brush(4, 8, 7, 2, P.stone[4]);
    brush(4, 9, 7, 1, P.stone[2]);
    [5, 7, 9].forEach((x) => brush(x, 9, 1, 1, OUTLINE));
  };
  addGuest('townsfolk', {
    name: 'Cosmo Clatterband', needs: 'inn-open',
    look: { hair: 'brown', top: 'blue', legs: 'purple', hat: 'feastBellHat', back: drumOnBack, front: accordion, face: harmonicaFace },
    quest: {
      words: 'I fell down the stairs at the inn, Your Majesty, and people danced! May I fall here, too?',
      thanks: 'Crash! Ding! Boom! ...And now the slow part.', sorry: 'I will leave quietly. Ding. Sorry. Boom. Sorry.', change: { wood: -2, people: 5 },
    },
    voice: { voice: 'basil', tone: 5.2, mark: 'armour' },
    story: `varied | 5 | plain | sometimes
      I scratched my nose at a party, and it was the wedding march! May those two stay married? | Hooray! I must never sneeze, though. That means war. | Then I will scratch it backwards. Hold my drum. | p2 g2
      My left knee plays the triangle, Your Majesty, and it needs a rest. May I have a chair? | Ahh... TOOT! Who put a trumpet on this chair? Me. | Then we go on, knee. Ding. It is not amused. | w-2 g5
      When I creep home at night, the whole street gets up and dances! May I sleep here instead? | Good night! I hardly ever turn over. BOOM. | Then I wait for the morning. Do you like the tango? | g4 p-1`,
  });

  // ---------------------------------------------------------------- his spoon is too long for his own mouth
  HATS.feastTureen = (brush) => layered(brush, (own) => {
    paint(own, ['.WWw.', '.WWw.', '..w..'], 4, -7);
    paint(own, ['...WWWWww...', '.WWWWWWWWww.', 'WWWWWWWWWwwv', 'bbbbbbbbBBBB', 'WWWWWWWWWwwv'], 0, -4);
    own(-1, 1, 14, 1, P.white[2]);
  });
  const bib = (brush) => {
    paint(brush, ['.WWWWWw.', 'WWWWWWWw', 'WWWWWWWw', 'WrWrWrWw', '.WWWWWw.', '..WWWw..'], 2, 9);
    brush(1, 8, 1, 2, WHITE);
  };
  ITEMS.feastLongSpoon = edgedItem(GUEST_HAND,
    (brush) => { line(brush, -8, 21, 19, 2, P.stone[3], 2); line(brush, -8, 21, 19, 2, P.stone[4]); },
    (brush) => {
      paint(brush, ['...zzzzss...', '.zzoooooOss.', 'zzoooqoooOss', 'zoooooooqOOs', 'zzzoooooOsSS', '.zzssssssSS.', '..zsssssSS..', '....SSSS....'], 16, -5);
      paint(brush, ['.WW...', 'WW....', '.WW..W', '..WW.W', '.WW.WW', '....W.'], 20, -12);
    },
    (brush) => { brush(9, 9, 3, 3, P.skin[2]); brush(1, 15, 3, 3, P.skin[3]); });
  addGuest('townsfolk', {
    name: 'Lorenzo Longspoon',
    look: { skin: 'tan', hair: 'black', top: 'teal', legs: 'brown', hat: 'feastTureen', item: 'feastLongSpoon', front: bib },
    quest: {
      words: 'My spoon is so long that I can feed everybody but me! May I feed you, Your Majesty?',
      thanks: 'Aaah... in it goes! Is it good? I would not know.', sorry: 'Then I will smell it once more. From over here.', change: { bread: 5, wood: -1 },
    },
    voice: { voice: 'stranger', tone: -3.4 },
    story: `series | 5 | plain | often
      I met a woman with a very long fork, Your Majesty! May we sit at the two ends of your table? | I feed her, she feeds me! Why did nobody tell us? | We will eat across the street, then. Mind your head. | b-1 p3
      The whole street eats like that now, and nobody is hungry! May we have a very long table? | Pass the salt, please! ...It will be here by Tuesday. | Then we feed each other from window to window. | w-4 p5
      A man came with a short spoon, Your Majesty. He eats all alone, poor thing! May we help? | We tied his spoon to a broom. Look, he is smiling! | Then I will wave at him. Oops. That was his hat. | p4 g1`,
  });

  // ---------------------------------------------------------------- a child who has kept one snowball since winter
  HATS.feastBobble = (brush) => {
    paint(brush, ['.WWw.', 'WWWWw', 'WWWww', '.www.'], 3, -7);
    paint(brush, ['..bbbbBBB..', '.bbbbbbBBB.', 'bcbbcbbBcBB', 'bbcbbcbbBcB'], 0, -3);
    brush(-1, 1, 13, 2, WHITE);
    brush(8, 1, 4, 2, P.white[2]);
  };
  const winterClothes = (brush) => {
    brush(1, 9, 10, 2, P.red[3]);
    brush(7, 9, 4, 2, P.red[2]);
    brush(-2, 10, 3, 2, P.red[3]);
    brush(-4, 11, 3, 5, P.red[2]);
    [12, 14].forEach((y) => brush(-4, y, 3, 1, WHITE));
  };
  const hotFace = (brush) => {
    brush(2, 7, 2, 2, P.red[4]);
    brush(9, 7, 1, 2, P.red[4]);
    brush(9, 3, 1, 2, P.blue[4]);
    brush(3, 4, 1, 2, P.blue[4]);
  };
  ITEMS.feastSnowball = edgedItem(GUEST_CHILD_HAND,
    (brush) => { brush(18, -4, 1, 18, P.wood[3]); },
    (brush) => { // the parasol
      paint(brush, ['.......nN......', '....WWrrrwRR...', '..WWWrrrrwwRRR.', '.rWWWrrrrwwwRRR', 'rrWWWrrrrwwwRRR', 'r.rW..rr..Rw..R'], 11, -11);
    },
    (brush) => { // a tray of ice on a sledge
      paint(brush, ['cWcccbccccWcb', 'cccWcccbccccb', 'bcccccWcccbbB'], 12, 11);
      paint(brush, ['nnnnnnnnnnnnnN', '.N....N.....N.', 'NNNNNNNNNNNNNNm', '.............nm'], 12, 14);
    },
    (brush) => ball(brush, 18.5, 7, 4.6, 4.6, [P.white[0], P.white[1], P.white[2], WHITE, WHITE]),
    (brush) => { brush(11, 11, 3, 3, P.red[3]); });
  addGuest('townsfolk', {
    name: 'Milo Lastflake',
    look: { build: 'child', skin: 'dark', hair: 'black', top: 'blue', legs: 'black', hat: 'feastBobble', item: 'feastSnowball', front: winterClothes, face: hotFace },
    quest: {
      words: 'This is the last snowball of the winter, and I kept it for you! May I throw it, please?',
      thanks: 'SPLAT! I have waited so long for this!', sorry: 'Phew! To be honest, he is my best friend.', change: { people: 4, bread: -1 },
    },
    voice: { voice: 'woody', tone: 6.5 },
    story: `series | 4 | plain | sometimes
      I scraped him off your robe, Your Majesty, and he is fine! May he live in your ice cellar? | He sleeps next to the butter. They look alike. | Then I must fan him all summer. My arm is so tired. | g-1 p3
      He got thin on Sunday, Your Majesty! May we go up the mountain and find him some snow? | He is so fat now! He rolled home all by himself. | Then he can have my ice cream. All of it. Nearly. | b-2 w5
      It is snowing, Your Majesty! He has never had so many friends. May he go out and play? | There he goes! ...Wait. Which one was he? | You are right. It is really cold out there. | p3`,
  });

  // ---------------------------------------------------------------- a runner who has been running for a long time
  HATS.feastHeadband = (brush) => {
    brush(1, 2, 10, 2, P.red[3]);
    brush(8, 2, 3, 2, P.red[2]);
    brush(1, 2, 1, 2, P.red[4]);
    paint(brush, ['.rrr.....', 'rrrrrrr..', '....Rrrrr', '..rrrrRRr', 'rrrRR....'], -8, 0); // the ends fly behind him
  };
  const runnersShirt = (brush) => {
    paint(brush, ['WWWWWw', 'WWkkWw', 'WkkkWw', 'WWkkWw', 'WWkkWw', 'WkkkkW', 'WWWWWw'], 3, 10);
    brush(2, 17, 8, 3, P.red[2]);
    brush(2, 17, 4, 2, P.red[3]);
  };
  const runnersFace = (brush, pose) => { // the wind has blown his beard over his shoulder for years
    paint(brush, [
      '...................WWWWWWWW.', '................WWWWWWWWWWWW', '..WW.........WWWWWWWWWWWWWWw', '...WWWW...WWWWWWWWwWWWWWWWw.', 'WW..WWWWWWWWWWWWwwWWWWWWWw..', '.WWWWwWWWWWWWwwwWWWWWWWwv...', '..WWWWwwwwwwWWWWWWWWwwv.....', '.....WWWWWWWWWWWWwwvv.......', '..WWWWWWWwwwWWwwvv..........', '.WWWwwwvv.wwwvv.............', '...vvv......................',
    ], -17, 7);
    brush(4, 4, 2, 1, WHITE);
    brush(8, 4, 2, 1, WHITE);
    brush(6, 8, 3, pose.mouthOpen ? 2 : 1, pose.mouthOpen ? MOUTH : P.skin[1]);
    brush(2, 2, 1, 1, P.blue[4]);
  };
  addGuest('travellers', {
    name: 'Fabian Faraway',
    look: { build: 'old', hair: 'white', top: 'gold', legs: 'skin', hat: 'feastHeadband', front: runnersShirt, face: runnersFace },
    quest: {
      words: 'Am I first, Your Majesty? I have not seen another runner for eleven years! May I stop?',
      thanks: 'First! I knew it! I had no beard when we began.', sorry: 'On I go, then! It cannot be far now.', change: { people: 3, bread: -1 },
    },
    voice: { voice: 'tortoise', tone: 2.4 },
    story: `changer | 5 | odd | sometimes
      A man with a long ribbon runs after me, Your Majesty. He shouts "stop"! Shall I run faster? | Ha! He is slow. He carries a whole finish line! | Oh. That IS the finish line? And I ran away from it! | w5 b-1
      The race went once around a church, they say! I missed one turn. May I still have my prize? | A goose! She was a small egg when we started. | Quite right. It was only one turn, but a big one. | b5 g-1
      My legs run on when I sleep, Your Majesty! I wake up far away. May I take the post along? | Good night! Your letters will be there by breakfast. | Then please tie me to the bed. With a double knot. | g3 b-1 | | gold`,
  });
}
