// Twenty guests who belong to the newest places: the workshop with its machine, the royal supper, the royal ball, the four
// feasts, and a letter that has lost its way. Most of them are things that have had enough of being only a thing.
// "needs" as in lodgers.js. The facts supper-held, ball-held, feast-spring to feast-winter and letters-come are learned in
// keepsakes-feasts.js, when the king has been there for the first time.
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
  const EYES = ['WWWW.WWWW', 'WWXX.WWXX', 'WWee.WWee', '.WW...WW.'];

  // A ball with clean bands of colour, lit from the top left. "from" cuts off what is above this row, for bowls.
  const ball = (layer, centerX, centerY, radiusX, radiusY, ramp, bias = 0, from = -Infinity) => {
    for (let y = Math.max(from, Math.floor(centerY - radiusY)); y <= centerY + radiusY; y += 1) {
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

  // ================================================================ the workshop
  // Whatever the machine did not like is still in him.
  const DOUGH = [P.brown[1], P.wood[2], P.wood[3], P.orange[3], P.orange[4]];
  const lump = ({ hasChick }) => (layer, pose) => {
    const step = swingOf(pose);
    [[17 - step, 0], [31 + step, 0.05]].forEach(([x, bias]) => ball(layer, x, 47, 4.6, 2.8, DOUGH, bias));
    layer.line(10, 33, 6, 21, P.stone[2]); // a spoon
    layer.line(11, 33, 7, 21, P.stone[4]);
    ball(layer, 6, 17.5, 3, 4, P.stone, 0.12);
    layer.map(['.dddd.', 'ddddD.', 'KKKKKK'], INK, 35, 40); // and the heel of a boot
    ball(layer, 24, 38, 14.5, 9.5, DOUGH);
    ball(layer, 21, 30, 10.5, 9, DOUGH, 0.03);
    const bounce = pose.mouthOpen ? 1 : 0;
    layer.map(['SSSSSSS.', '......ss', '.SSSSSSx', 'ss......', 'xSSSSSS.', '......ss', '.SSSSSSx', 'ss......', 'xSSSSSS.'].slice(bounce * 2), INK, 26, 15 + bounce * 2);
    art(layer, pose, [...EYES, '.........', '...uuuu..'], DOUGH, 17, 28, { lid: DOUGH[2], lips: DOUGH[0] });
    [[15, 33], [27, 33]].forEach(([x, y]) => layer.rect(x, y, 2, 1, P.pink[3]));
    [[12, 41], [33, 35], [21, 43]].forEach(([x, y]) => layer.rect(x, y, 2, 1, DOUGH[1]));
    if (hasChick) layer.map(['..yy..', '.yYyy.', '.ykykO', '.yyyOO', 'yYyyy.', 'yyyyg.', '.ggg..'], INK, 14, 15);
    else layer.map(['..w.', '.W..', '..w.', '.w..'], INK, 16, 15);
  };
  LOWER_FEET['lump-number-eleven'] = 47;
  LOWER_FEET['lump-with-chick'] = 47;
  const lumpWithChick = { id: 'lump-with-chick', animal: lump({ hasChick: true }) };
  addGuest('wonders', {
    name: 'Lump Number Eleven', needs: 'workshop-open', look: { animal: lump({}) }, voice: { voice: 'bear', tone: 6.6 },
    quest: { words: 'I came out of the machine, and nobody clapped. I am only a warm lump! May I sit on your lap?', thanks: 'You are warm, too! Are you also a lump?', sorry: 'Then I sit on your foot. It looks cold.', change: { people: 3, wood: 1 } },
    story: `series | 3 | odd | soon
      I am the only lump I know. A lump needs company! Will you make two more with the machine? | Brothers! I shall teach them how to be round. | Then I talk to the butter. It is a good listener. | p4
      A hen sat down on me by mistake, and something went peep! It calls me mother. Am I one? | Peep! It says that my left side is the best side. | Then I am its hill. It climbs me every morning. | b5
      I am getting cold, Your Majesty. A cold lump is a STONE! May I lie by your fire tonight? | Oooh. That is the spot. Please turn me over at nine. | Then the chick sits on ME now. It is very small. | w-2 p4
      Ida could put me into the machine again. I might come out as a crown! Shall I risk it? | I came out as... a warm lump! Again! Hooray! | Good! The chick would not have known me. | g5 p2`,
    leads: [null, { errand: 'brothers' }, { look: lumpWithChick }, { look: lumpWithChick }, { look: lumpWithChick, answers: { yes: 'Risk it!', no: 'Stay a lump' }, news: { yes: 'A lump went into the machine. The same lump came out.', no: 'A lump stays a lump. A chick is very glad about it.' } }],
  });

  const lever = (layer, pose) => {
    const { stone, red, gold, black } = P;
    const step = swingOf(pose);
    const lean = pose.mouthOpen ? 5 : -4 + step * 2;
    const topX = 24 + lean;
    [[14 - step, 1], [30 + step, 2]].forEach(([x, tone]) => { layer.rect(x, 46, 5, 4, black[tone + 1]); layer.rect(x - 1, 48, 7, 2, black[tone]); });
    ball(layer, 24, 41, 10, 9, gold, -0.05); // the quarter circle with its marks
    [[17, 36], [20, 33], [27, 33], [30, 36]].forEach(([x, y]) => layer.rect(x, y, 1, 2, gold[1]));
    for (let i = 0; i < 4; i += 1) layer.line(22 + i, 41, topX - 2 + i, 22, stone[[4, 3, 2, 1][i]]);
    layer.map(['.SSSSSSSSSSSSSSSSSSSSSS.', 'SsssssssssssssssssssssxH', 'SsHssssssssssssssssHssxH', 'SssssssssssssssssssssxxH', 'xxxxxxxxxxxxxxxxxxxxxxxH', '.HHHHHHHHHHHHHHHHHHHHHH.'], INK, 12, 41);
    layer.rect(21, 41, 6, 1, OUTLINE);
    ball(layer, topX, 17, 8, 7.6, red, 0.02);
    layer.rect(topX - 5, 11, 3, 2, P.red[4]);
    art(layer, pose, [...EYES, '.........', '...uuuu..'], red, topX - 3, 14, { lid: red[2], lips: red[0] });
    layer.map(['yy...yy', 'yYyRyYy', 'yYyRyYy', 'yy...yy'], INK, topX - 3, 25); // a bow tie, because people take his hand all day
    layer.line(topX + 2, 27, topX + 6, 30, P.wood[3]);
    layer.map(['WWWWWWWw', 'WWWrrWWw', 'WWWrrWWw', 'WrrrrrrW', 'WWrrrrWw', 'WWWrrWWw', 'wwwwwwww'], INK, topX + 4, 30 + (step > 0 ? 1 : 0)); // always down
  };
  LOWER_FEET['leverett-pull'] = 46;
  addGuest('wonders', {
    name: 'Leverett Pull', needs: 'workshop-open', look: { animal: lever }, voice: { voice: 'donkey', tone: -3.4 },
    quest: { words: 'I am the lever of the machine. All day it is pull, pull, pull! Will you PUSH me for once?', thanks: 'Oh! So that is what is over there! A wall!', sorry: 'Then I stay bent. I tell people that it is a bow.', change: { gold: 20, wood: -1 } },
    story: `series | 4 | plain | soon
      I had a day off, and my arm still went down by itself. Nine times! Will you hold it for me? | Down, up. Down... Ah. Now it is only a hand. | Then I wave at everybody. The town waves back. | p4
      The water pump in the yard goes up when I go down! Is that love? May she visit me at work? | Up, down! Down, up! The whole yard is under water. | Then we nod to each other. All day long. From afar. | b4 p2
      I pulled MYSELF last night, just to see it. Now there is a cow with wheels! Is that bad? | It is good? Then please tell her to drive on the left. | Then do not look out of the window. She waves. | b6 g-2`,
    leads: [{ answers: { yes: 'Push!', no: 'Pull' } }, null, null, { news: { yes: 'A cow with wheels drives around the yard. She rings a bell.', no: 'Somebody saw a cow with wheels. Nobody believes him.' } }],
  });

  // A screw with boots. Her hat has a slot, and rain runs into it.
  const screw = (layer, pose) => {
    const steel = [P.stone[1], P.stone[2], P.stone[3], P.stone[4], '#e4dfe6'];
    const step = swingOf(pose);
    [[15 - step, 1], [30 + step, 2]].forEach(([x, tone]) => {
      layer.rect(x, 38, 3, 10, P.blue[tone]);
      layer.rect(x - 1, pose.legs === 'pass' && tone === 2 ? 46 : 47, 6, 3, P.brown[tone]);
    });
    layer.rect(16, 37, 16, 3, P.blue[2]);
    for (let y = 18; y < 47; y += 1) {
      const wide = y < 34 ? 14 : Math.max(2, 14 - Math.round((y - 34) * 0.95));
      const left = 24 - wide / 2;
      layer.rect(left, y, wide, 1, steel[2]);
      layer.rect(left, y, Math.ceil(wide * 0.3), 1, steel[3]);
      layer.rect(left + wide - Math.ceil(wide * 0.25), y, Math.ceil(wide * 0.25), 1, steel[1]);
    }
    [[33, 18], [36, 15], [39, 12], [42, 8]].forEach(([y, wide]) => {
      const left = 24 - wide / 2;
      layer.line(left - 1, y, left + wide, y + 1, steel[4]);
      layer.line(left - 1, y + 1, left + wide, y + 2, steel[0]);
    });
    layer.map([
      '.....4443....3322.....', '...444443....333322...', '..44444330000333332 ..', '.4444433330003333322..', '444433333333333333322.', '3333333333333333332222', '.11111111111111111111.',
    ].map((row) => row.replace(' ', '2')), { 0: steel[0], 1: steel[1], 2: steel[2], 3: steel[3], 4: steel[4] }, 13, 11);
    art(layer, pose, [...EYES, 'p.......p', '...uuu...'], steel, 19, 20, { lid: steel[2], lips: P.stone[0] });
    const wave = pose.mouthOpen ? -2 : 0;
    layer.rect(31, 28, 5, 2, steel[2]);
    layer.map(['.x.x.', 'xS.sx', 'xSssx', '.xsx.', '..s..', '..s..', '..s..'], INK, 34, 21 + wave); // her suitcase is a spanner
  };
  LOWER_FEET['winona-leftover'] = 47;
  addGuest('wonders', {
    name: 'Winona Leftover', needs: 'workshop-open', look: { animal: screw }, voice: { voice: 'bee', tone: 7.8 },
    quest: { words: 'Ida built the machine, and I was left over. But it WORKS! Does that not worry you a little?', thanks: 'It worries Ida, too. She counts with both hands.', sorry: 'Then I worry alone. I am used to it.', change: { gold: 20, bread: -1 } },
    story: `series | 3 | odd | soon
      I looked around. The clock, the gate and the bridge all miss one screw! Do I pick one? | I took the gate! It does not say "eeeek" any more. | Then I roll from one to the other. Like an aunt. | w5 g-1
      I met three screws in a drawer who look just like me. They are from your THRONE! Do we tell? | Do not lean back. Do not lean left. Do not laugh. | How brave! Then we lie under you, with a cushion. | w-1 p5
      Ida built a machine from all that is left over. It does NOTHING, but so well! May I join? | I am in the very middle! And one nut is left over... | Then somebody has to stay over. It runs in the family. | g5 p2`,
    leads: [null, null, null, { news: { yes: 'A machine does nothing at all. People come from far away.' } }],
  });

  // A star of noise. When it has happened, only a pale one comes back.
  const bang = ({ radius, ramp, isEcho }) => (layer, pose) => {
    const step = swingOf(pose);
    const middle = 44 - radius + (isEcho ? 0 : 0);
    const reach = radius + (pose.mouthOpen ? 1.2 : 0);
    walk(layer, pose, [20, 26], 40, 2, [P.black[1], P.black[2], P.black[3]], P.red);
    for (let y = Math.floor(middle - reach); y <= middle + reach; y += 1) {
      for (let x = Math.floor(24 - reach); x <= 24 + reach; x += 1) {
        const [dx, dy] = [x + 0.5 - 24, y + 0.5 - middle];
        const turn = ((Math.atan2(dy, dx) / (Math.PI * 2)) * 11 + 11.25 + step * 0.12) % 1;
        const spike = Math.abs(turn - 0.5) * 2;
        const edge = reach * (0.62 + 0.38 * spike ** 1.3);
        const far = Math.hypot(dx, dy) / edge;
        if (far > 1) continue;
        layer.dot(x, y, far > 0.86 ? ramp[0] : far > 0.72 ? ramp[1] : far > 0.56 ? ramp[2] : ramp[3]);
      }
    }
    art(layer, pose, isEcho ? ['WWX.WWX', 'WWe.WWe', '.......', '..uuu..'] : ['.kk...kk.', 'k.......k', ...EYES, '.........', '...uuu...', pose.mouthOpen ? '..uuuuu..' : '.........'], ramp, isEcho ? 21 : 20, Math.round(middle) - (isEcho ? 2 : 5), { lid: ramp[2], lips: ramp[isEcho ? 1 : 0] });
    if (isEcho) [[-1, 8], [1, 37]].forEach(([side, x]) => layer.map(side < 0 ? ['.c', 'c.', 'c.', 'c.', '.c'] : ['c.', '.c', '.c', '.c', 'c.'], INK, x, Math.round(middle) - 2));
    else layer.map(['.Y.', 'YWY', '.Y.'], INK, 38, 11);
  };
  const LOUD = [P.red[2], P.orange[3], P.gold[3], P.gold[4]];
  const FAINT = [P.blue[2], P.blue[3], P.blue[4], '#d3effa'];
  LOWER_FEET['babette-bang'] = 45;
  LOWER_FEET['babette-echo'] = 45;
  const babetteEcho = { id: 'babette-echo', animal: bang({ radius: 11, ramp: FAINT, isEcho: true }) };
  addGuest('wonders', {
    name: 'Babette Bang', needs: 'workshop-open', look: { animal: bang({ radius: 16.5, ramp: LOUD }) }, voice: { voice: 'rooster', tone: 4 },
    quest: { words: 'I am a bang that has not happened yet, and I am so nervous! May I happen in your hall?', thanks: 'BANG! Oh! Was that all? It went so fast!', sorry: 'Then I hold it in. My ears are getting warm.', change: { people: 4, wood: -1 } },
    story: `series | 3 | odd | soon
      Ang! I am only my echo now! I flew to the hills and came back in small. May I go once more? | Ng! The hills say hello. They say it twice. | Then I get quiet in this corner. ...Ng. Sorry. | p3 b1
      A drum in town only goes "pff", and everybody laughs at him! May I move in with him? | Rat-a-BANG! Now nobody laughs. They march! | Then I sit next to him and cough at the right time. | g5 b-2
      The drum and I played at the ball, and a duke jumped onto a lamp! May I do that every week? | BANG! The duke brings his own ladder next time. | Then a small one. Like a door in a good mood. | g4 p3`,
    leads: [null, { look: babetteEcho }, { look: babetteEcho }, { news: { yes: 'A bang lives in a drum now. A duke lives on a lamp.' } }],
  });

  Object.assign(HATS, {
    // A cooking pot with a propeller. It turns, but it does not lift.
    revelPropeller(brush) {
      brushRows(brush, ['rrrrr...bbbbb', 'RRRRRyyyBBBBB', '.....yYy.....', '......k......', '...sSSSSSx...', '..sSSssssxx..', '..SSssssssxx.', '..Ssssssssxx.', '.xxxxxxxxxxxH'], INK, -1, -7);
    },
  });
  Object.assign(ITEMS, {
    revelNotes: rowsItem(11, 8, INK, ['..xSx..', 'nNNNNNm', 'nWWWWWm', 'nWlWjWm', 'nWWWWWm', 'nWrWjWm', 'nWWWWWm', 'nWrWjWm', 'mmmmmmm']),
  });
  // An umbrella without its middle makes two wings. Nearly.
  const patchedWing = (brush, { legs }) => {
    const flap = legs === 'pass' ? -1 : 0;
    brushRows(brush, ['.......nn', '.....nntN', '...nnttTN', '.nntyytTN', 'nttTyytTN', 'tTttTttTN', 't.TttTrrN', '...T.trrN', '......T.N'], INK, -9, 6 + flap);
  };
  const numberNine = (brush) => {
    brushRows(brush, ['WWWWWW', 'WWkkkw', 'WWkWkw', 'WWkkkw', 'WWkWWw', 'WWkkkw', 'wwwwww'], INK, 4, 11); // turned round, because in the queue everybody looks to the left
    brush(1, 13, 2, 1, P.white[2]);
    brush(1, 15, 2, 1, P.white[2]);
  };
  addGuest('townsfolk', {
    name: 'Timothy Trythis', needs: 'workshop-open', voice: { voice: 'robin', tone: 4.75 },
    look: { hair: 'orange', style: 'spiky', top: 'brown', legs: 'blue', back: patchedWing, front: numberNine, hat: 'revelPropeller', item: 'revelNotes', face: (brush, pose) => { if (!pose.eyesClosed) brush(2, 6, 3, 1, P.white[3]); brush(3, 7, 1, 2, P.white[3]); } },
    quest: { words: 'I test all the inventions. I am Tester Nine. One to Eight are resting! Do you wish me luck?', thanks: 'Thank you! If I fly past the window, please wave.', sorry: 'Then I use my own luck. There is a little left.', change: { wood: 4, gold: -5 } },
    story: `series | 3 | plain | soon
      I tested a bed with an engine and woke up abroad! They sent a bill for the night. Do we pay? | They were very kind there. They tucked me in again. | Then I send them the bed. It knows the way. | g-3 p5
      I tested a chair, a hat and a sandwich today. Only the sandwich bit me! Do I get a medal? | I shall test the medal first. ...Ouch! It works! | Then I get a plaster. That is a medal, too, but soft. | b5 g-1
      Testers One to Eight are back! But there is only one thing to test: a SPOON. Shall we all? | Nine people say: it IS a spoon! What a day for science! | Then we test the word "no". It works very well. | p5 b-2
      Ida let me test a sentence: "Will you dance with me?" I said that it works. And now what? | I dance with her on Friday! I have tested the floor. | Then I test it again tomorrow. To be quite sure. | g4 p3`,
    leads: [{ answers: { yes: 'Good luck!', no: 'Better not' } }, null, null, null, { answers: { yes: 'Dance!', no: 'Test again' }, news: { yes: 'A tester danced with Ida Kaboom. Nothing exploded.' } }],
  });

  // ================================================================ the royal supper
  const tureen = ({ isCold }) => (layer, pose) => {
    const { white, gold, orange, blue } = P;
    const china = [P.stone[1], white[0], white[2], white[3], white[4]];
    const soup = isCold ? [blue[1], P.orange[1], P.orange[2], P.roof[3], P.roof[4]] : orange;
    const lift = pose.mouthOpen ? 1 : 0;
    walk(layer, pose, [18, 27], 43, 4, [gold[0], gold[1], gold[2]], [gold[1], gold[2], gold[3]]);
    [[6, 0], [37, 1]].forEach(([x, far]) => layer.map(far ? ['wwwv.', '...wv', '...wv', '...wv', 'wwwv.'] : ['.WWWW', 'Ww...', 'Ww...', 'Ww...', '.wwww'], INK, x, 31));
    layer.line(37, 28, 42, 12, P.stone[4]);
    layer.line(38, 28, 43, 12, P.stone[2]);
    layer.map(['.SSs.', 'S...x'], INK, 40, 10);
    ball(layer, 24, 29, 14.5, 14, china, 0, 29);
    ball(layer, 24, 19 - lift, 13, 8.5, china, 0.04);
    layer.rect(10, 20, 29, 9, soup[1]);
    layer.rect(11, 22, 27, 7, soup[3]);
    [[12, 26, 4], [31, 24, 3], [33, 27, 4], [13, 23, 2]].forEach(([x, y, long]) => layer.rect(x, y, long, 1, soup[4]));
    layer.rect(32, 25, 3, 2, P.leaf[3]); // a bit of parsley as an earring
    art(layer, pose, ['VV.....VV', 'WWXX.WWXX', 'WWee.WWee', '.WW...WW.', '..uuuuu..', pose.mouthOpen ? '...uuu...' : '.........'], soup, 19, 21, { lid: P.purple[3], lips: P.red[1] });
    layer.rect(10, 18 - lift, 29, 2, gold[3]);
    layer.rect(10, 19 - lift, 29, 1, gold[1]);
    ball(layer, 24.5, 10.5 - lift, 2.6, 2.2, gold, 0.1);
    layer.rect(8, 28, 33, 2, gold[3]);
    layer.rect(8, 28, 20, 1, gold[4]);
    [[13, 32], [22, 34], [31, 32]].forEach(([x, y]) => layer.map(['.b.b.', 'bbYbb', '.b.b.', '..B..', '.BB..'], INK, x, y));
    if (isCold) {
      layer.map(['rrrwwwrrrwwwrrrwwwrrrwwwrrr', 'rrrwwwrrrwwwrrrwwwrrrwwwrrR', 'RRRvvvRRRvvvRRRvvvRRRvvvRRR'], INK, 11, 29); // a scarf
      layer.map(['rrR', 'wwv', 'rrR', 'wwv', 'r.R'], INK, 13, 32);
      [[12, 20, 4], [16, 20, 2], [31, 20, 3], [36, 20, 5]].forEach(([x, y, long]) => layer.rect(x, y - lift, 1, long, blue[4]));
    } else [[15, 8], [31, 7]].forEach(([x, y]) => layer.map(['.w', 'w.', '.w'], INK, x, y + (swingOf(pose) > 0 ? 1 : 0)));
  };
  LOWER_FEET['lady-bisque'] = 45;
  LOWER_FEET['lady-bisque-cold'] = 45;
  addGuest('wonders', {
    name: 'Lady Bisque', rank: 'noble', needs: 'supper-held', look: { animal: tureen({}) }, voice: { voice: 'peacock', tone: 5.2 },
    quest: { words: 'I am a soup, yes. But I am not a STARTER! May I sit AT your table, and not on it?', thanks: 'A chair! At last somebody sees the whole soup.', sorry: 'Then I go back to the stove and simmer. Loudly!', change: { gold: 30, bread: -1 } },
    story: `series | 3 | odd | soon
      Last night a man looked at me, and he had a SPOON in his hand! May I have a guard, please? | He stands next to me and says "not today, sir". | Then I put my lid down. Good night! Clack! | g4 p-1
      Now I am proud AND cold. The cook says that cold soup is modern! Am I modern, Your Majesty? | Modern! I shall look out of the window all day. | Then I want a small fire and a bigger scarf. Hurry! | w-1 g5
      A small boy stood before me. So hungry, and so polite! May he have ONE spoonful of me? | He had nine! I have never been so happy to be less. | He had one anyway. He said "oh!" I heard it. | b4 p4`,
    leads: [null, null, { look: { id: 'lady-bisque-cold', animal: tureen({ isCold: true }) } }, { news: { yes: 'The proudest soup in town was eaten. She had asked for it.' } }],
  });

  const standingChair = (layer, pose) => {
    const { wood, red, gold } = P;
    const step = swingOf(pose);
    [[17 + step, 1], [29 - step, 1]].forEach(([x, tone]) => layer.rect(x, 38, 3, 10, wood[tone]));
    layer.rect(14, 12, 21, 24, wood[2]);
    layer.rect(14, 12, 2, 24, wood[4]);
    layer.rect(16, 12, 17, 2, wood[3]);
    layer.rect(33, 12, 2, 24, wood[1]);
    [[15, 11], [34, 11]].forEach(([x, y]) => ball(layer, x, y, 2.6, 2.6, gold, 0.08));
    layer.map(['...yYy...', '.yyYWYyy.', 'gyyyyyyyg'], INK, 20, 9);
    layer.rect(17, 14, 15, 20, red[2]);
    layer.rect(17, 14, 15, 1, red[1]);
    layer.rect(17, 14, 2, 20, red[3]);
    layer.rect(30, 14, 2, 20, red[1]);
    [[20, 31], [24, 32], [28, 31]].forEach(([x, y]) => layer.rect(x, y, 1, 1, gold[3]));
    art(layer, pose, ['.kk...kk.', 'kk.....kk', ...EYES, '..q...q..', '...uuu...'], red, 20, 16, { lid: red[3], lips: red[0] });
    layer.map(['.fFfFfFf.', 'fFf.f.fFf'], INK, 20, 24 + (pose.mouthOpen ? -1 : 0)); // the stuffing comes out, it is his moustache
    layer.map(['.rrrrrrrrrrrrrrrrrrrrrrrrr.', 'raarrrrrrrrrrrrrrrrrrrrrrRR', 'rrrrrrrrrrrrrrrrrrrrrrrrRRR', 'RRRRRRRRRRRRRRRRRRRRRRRRRRR'], INK, 11, 33);
    layer.rect(11, 37, 27, 2, wood[3]);
    layer.rect(11, 38, 27, 1, wood[1]);
    for (let x = 12; x < 37; x += 3) layer.rect(x, 39, 1, x % 2 ? 2 : 1, gold[3]);
    [[12 - step, 3], [33 + step, 2]].forEach(([x, tone]) => {
      layer.rect(x, 39, 4, 8, wood[tone]);
      layer.rect(x, 39, 1, 8, wood[Math.min(4, tone + 1)]);
      layer.map(['yyyyy.', 'gyygyy', 'g.g.g.'].slice(0, 2), INK, x - 1, 48);
    });
  };
  LOWER_FEET['mortimer-standwell'] = 47;
  addGuest('wonders', {
    name: 'Mortimer Standwell', needs: 'supper-held', look: { animal: standingChair }, voice: { voice: 'tortoise', tone: 4.2, mark: 'log2' },
    quest: { words: 'I am a chair. Everybody sits on me, and I have stood all my life! May I sit down for once?', thanks: 'Aaah. So THAT is why you all do it!', sorry: 'Then I lean on the wall. That is half a sit.', change: { people: 3, wood: 1 } },
    story: `series | 4 | plain | soon
      I sat down on a stool, and it said "oof!" I never knew that we make a noise! Do I do it too? | And I always thought that it was the people. | Then it was the count! I knew it all the time. | g4 b1
      The baroness sat on me for nine hours and told me everything! Do you want to know it? | She hates the harp. And it is HER harp! | Then I keep it under my cushion, with nine coins. | g5 b-2
      I want to lie down, too. But a chair that lies down is "broken"! Will you tell the others? | Good night! If somebody comes with glue: shhh! | Then I sleep on my feet. The horses gave me tips. | w3 p2`,
    leads: [{ answers: { yes: 'Sit down!', no: 'Chairs stand' } }, null, null, { news: { yes: 'A chair lies in the hall. It is not broken. It is asleep.' } }],
  });

  const ninthFork = (layer, pose) => {
    const silver = [P.stone[0], P.stone[2], P.stone[3], P.stone[4], '#f3f0f4'];
    const step = swingOf(pose);
    [[20 - step, 1], [26 + step, 2]].forEach(([x, tone]) => { layer.rect(x, 42, 2, 7, silver[tone]); layer.rect(x, 48, 4, 2, P.purple[tone + 1]); });
    [15, 20, 25, 30].forEach((x, i) => {
      const top = 11 + (i === 0 || i === 3 ? 1 : 0);
      layer.rect(x, top, 3, 14, silver[3]);
      layer.rect(x, top, 1, 14, silver[4]);
      layer.rect(x + 2, top, 1, 14, silver[1]);
      layer.rect(x + 1, top - 1, 1, 1, silver[4]);
    });
    layer.rect(31, 9, 4, 4, silver[3]); // one of them is bent. It was the peas.
    layer.rect(34, 8, 3, 3, silver[2]);
    layer.map(['.LL.', 'Llll', 'llzz', '.zz.'], INK, 20, 7);
    art(layer, pose, [
      '443333333333333321', '443333333333333321', '443333333333333321', '443333333333333321', '.4433333333333321.', '.4433333333333321.', '..44333333333321..', '...443333333321...', '.....44333321.....', '......443321......', '......443321......', '......443321......', '......443321......', '......443321......', '.....44333321.....', '.....43333321.....', '......333321......',
    ], silver, 15, 24);
    art(layer, pose, [...EYES, '.........', '...uuu...'], silver, 20, 25, { lid: silver[2], lips: silver[1] });
    layer.line(18, 33, 12, 36 - (pose.mouthOpen ? 3 : 0), silver[2]);
    layer.line(30, 33, 35, 35, silver[1]);
    layer.map(['WWWWWWW', 'WWkkkWw', 'WWkWkWw', 'WWkkkWw', 'WWkWWWw', 'WWkkkWw', 'wwwwwww'], INK, 33, 32); // his number, turned round for the queue
    layer.map(['.W.W.', 'WWWWW', '.WwW.', '..w..'], INK, 9, 33 - (pose.mouthOpen ? 3 : 0)); // a napkin
  };
  LOWER_FEET['prongsley-ninth'] = 46;
  addGuest('wonders', {
    name: 'Prongsley Ninth', needs: 'supper-held', look: { animal: ninthFork }, voice: { voice: 'chatter', tone: -2.2, mark: 'coin1' },
    quest: { words: 'I am the ninth fork from the left, and nobody knows what I am for! Is it peas, Your Majesty?', thanks: 'PEAS! At last! One at a time, I suppose.', sorry: 'Not even peas! Then I must be very special.', change: { gold: 20, bread: -1 } },
    story: `series | 3 | odd | soon
      It is not peas. They ran away! The eighth fork says that I am for snails. Shall I meet one? | He lay down on me and slept! Now I am a bed. | Good. He is in training. He wants to be a postman. | p4 b-1
      A lady combed her hair with me last night. It was lovely! Am I a comb? Shall I ask her hair? | Her hair says yes. It is also full of peas now. | Then I was only lost in there. For an hour. | p4 g1
      The orchestra has nobody to wave at it. I have four arms and no job! May I go up there? | They stopped when I stopped! THAT is what I am for! | Then I wave at the soup. It plays a bit flat. | g5 p2`,
    leads: [{ answers: { yes: 'It is peas', no: 'Not peas' } }, null, null, { news: { yes: 'The ninth fork has a job. He leads the royal orchestra.' } }],
  });

  // She remembers everything, until washing day.
  const tablecloth = ({ isWashed }) => (layer, pose) => {
    const { white, gold } = P;
    const step = swingOf(pose);
    const linen = [white[0], white[1], white[2], white[3], white[4]];
    [[14 - step, 1], [32 + step, 2]].forEach(([x, tone]) => { layer.rect(x, 44, 3, 6, P.wood[tone]); layer.rect(x, 48, 4, 2, P.wood[tone + 1]); });
    const folds = [3, 4, 3, 2, 1, 2, 3, 3, 4, 3, 3, 3, 3, 4, 3, 2, 1, 2, 3, 3, 2, 2, 1, 2, 3, 2, 1];
    for (let y = 21; y < 47; y += 1) {
      const flare = Math.floor((y - 21) / 9);
      for (let i = -flare; i < 27 + flare; i += 1) {
        const tone = folds[clamp(i, 0, 26)];
        const end = 45 + [0, 1, 1, 0, -1, -1][(i + 12) % 6] + (step > 0 && i % 12 < 6 ? 1 : 0);
        if (y > end) continue;
        layer.dot(11 + i, y, y === end ? gold[i % 2 ? 3 : 4] : linen[y > 40 ? Math.max(1, tone - 1) : tone]);
      }
    }
    layer.rect(10, 19, 29, 3, linen[4]);
    layer.rect(10, 21, 29, 1, linen[2]);
    // the candles are her hat
    layer.rect(24, 13, 1, 6, gold[3]);
    layer.rect(21, 18, 7, 1, gold[2]);
    layer.map(['.Y.....Y.....Y.', '.o.....o.....o.', 'FFf...FFf...FFf', 'FFf...FFf...FFf', 'yyg...yyg...yyg', '.yyyyyyyyyyyyg.', '......yYg......'], INK, 17, 9 + (pose.legs === 'pass' ? 1 : 0));
    art(layer, pose, ['.kkk....kkk.', 'kkXX....XXkk', '..ee....ee..', '..ee....ee..', 'pp........pp', '....uuuu....', pose.mouthOpen ? '.....uu.....' : '............'], linen, 19, 25, { lid: linen[1], lips: P.stone[1] });
    if (isWashed) {
      [[8, 17], [37, 17]].forEach(([x, y]) => layer.map(['n.m', 'nNm', 'xxx', 'nNm', 'n.m'], INK, x, y)); // still with two pegs
      [[13, 33], [34, 38]].forEach(([x, y]) => layer.map(['..c..', '.cWc.', '..c..'], INK, x, y));
      return;
    }
    layer.map(['.dd...', 'ddddd.', 'dDDddd', '.ddDd.', '..dd..', '..d...'], INK, 12, 33); // the count
    layer.map(['.rr.rr.', 'rrrrrrr', 'rRrrrRr', '.rRRRr.', '..rRr..', '...r...'], INK, 31, 27); // a cherry cake with tears
    layer.map(['.zz.', 'zlzz', '.zz.'], INK, 24, 37);
    layer.map(['VVV.', 'VUUV', '.VV.'], INK, 34, 38);
    layer.map(['.oo', 'ooO', '.O.'], INK, 13, 24);
    layer.map(['.W.W.', '.WRR.', '.WRw.', '..w..', '..w..', '.www.'], INK, 11, 13);
  };
  LOWER_FEET['dorothea-damask'] = 46;
  LOWER_FEET['dorothea-washed'] = 46;
  const washed = { id: 'dorothea-washed', animal: tablecloth({ isWashed: true }) };
  addGuest('wonders', {
    name: 'Dorothea Damask', needs: 'supper-held', look: { animal: tablecloth({}) }, voice: { voice: 'spirit', tone: -1.4 },
    quest: { words: 'I am your tablecloth. Every stain is a secret! The brown one was a count. Shall I tell you?', thanks: 'Gravy! And he said it was the baroness. Ha!', sorry: 'Then I fold myself up. Some things stay inside.', change: { gold: 20, people: 1 } },
    story: `series | 3 | plain | soon
      The red one? A lady cried into her cherry cake, and then she laughed. May I keep that stain? | Good. It has the shape of a heart. Or of a duck. | Then rub gently, please. It was a good evening. | p4 b-1
      Blub! They have washed me, and I have forgotten EVERYTHING! Do we two know each other? | A king! Then I must have seen great things. Tell me one! | How nice! Then I can meet you for the first time. | p5 g-1
      Nobody dares to eat on me now. I am so clean and so bored! Will you spill something on me? | Plop! Gravy! Oh, it all comes back! THE COUNT! | Then I roll in the beetroot. Hold my candles! | g5 b1`,
    leads: [null, null, { look: washed }, { look: washed, news: { yes: 'The king spilled gravy on purpose. The tablecloth cheered.' } }],
  });

  Object.assign(HATS, {
    // He has tasted it. It was a bit dry.
    revelBittenHat(brush) {
      brushRows(brush, ['..KKKK......', '..KjjKK.....', '..KjKKK...K.', '..KjKKKK.KK.', '..KjKKKKKKK.', '..rrrrrrrrR.', '.KKKKKKKKKK.', 'KKKKKKKKKK..'], INK, 0, -6);
    },
  });
  Object.assign(ITEMS, {
    // A candle with a bite, on a fork as long as his arm.
    revelTasting: rowsItem(11, -4, INK, ['...Y....', '..oo....', '...k....', '.FFFF...', '.FFf....', '.Ff.....', '.FFf....', '.FFFf...', '.FFFf...', 'S.S.S...', 'S.S.S...', 'SSSSs...', '.SSs....', '..S.....', '..S.....', '..S.....', '..S.....', '..S.....', '..s.....', '..s.....', '..s.....']),
  });
  const bibOfHonour = (brush) => {
    brushRows(brush, ['.WWWWWWWW.', 'WWWWWWWWWw', 'WWrWWWWWWw', 'WrrrWWdWWw', 'WWrWWddWWw', 'WWWWWWWlWw', 'WWWWoWWWWw', '.WWWWWWWw.', '..WWWWWw..'], INK, 1, 10);
  };
  addGuest('townsfolk', {
    name: 'Bertrand Bitefirst', needs: 'supper-held', voice: { voice: 'ben', tone: -5.4 },
    look: { build: 'round', hair: 'brown', top: 'purple', legs: 'black', front: bibOfHonour, hat: 'revelBittenHat', item: 'revelTasting' },
    quest: { words: 'I taste everything before you do. I have already tasted your chair. It is safe! May I go on?', thanks: 'The door is a bit dry. The candle needs salt.', sorry: 'Then be careful with the curtain. I say no more.', change: { bread: 4, wood: -1 } },
    story: `series | 3 | plain | soon
      I tasted the supper, to be sure. ALL of it. It was very safe! Will you bake another one? | This time I only taste the half that looks guilty. | Then eat the menu. I tasted it, too. Fine paper! | p4 b-2
      Something had no taste at all today! It was a stone. May I try it once more, but warm? | Warm stone! Now I miss my grandmother's bread. | Then I only lick it. That is more like a hello. | g5 w-1
      I have a cold! Everything tastes of soap. The soap, too! Will YOU taste for ME today? | It is good? And you still stand? Then I eat! | Then I just trust the soup. We were never alone. | b5 p2`,
    leads: [null, { errand: 'secondsupper' }, null, { answers: { yes: 'I taste it', no: 'Be brave' }, news: { yes: 'The king tasted for his taster. Both of them are alive.' } }],
  });

  // ================================================================ the royal ball
  const lightSquare = (layer, pose) => {
    const { teal, red, black } = P;
    const glow = [teal[0], teal[1], teal[2], teal[3], teal[4]];
    const step = swingOf(pose);
    walk(layer, pose, [17, 28], 42, 3, [P.pink[1], P.pink[2], P.pink[3]], [black[1], black[1], black[2]]);
    layer.rect(12, 18, 25, 25, glow[2]);
    layer.rect(12, 18, 25, 2, glow[4]);
    layer.rect(12, 18, 2, 25, glow[4]);
    layer.rect(35, 20, 2, 23, glow[1]);
    layer.rect(14, 41, 23, 2, glow[1]);
    layer.rect(16, 22, 17, 17, glow[3]);
    layer.rect(16, 22, 17, 1, '#dcfff4');
    layer.rect(16, 22, 1, 17, '#dcfff4');
    layer.rect(18, 24, 6, 1, '#dcfff4');
    art(layer, pose, [...EYES, 'p.......p', '...uuuu..', pose.mouthOpen ? '....uu...' : '.........'], glow, 20, 27, { lid: glow[2], lips: glow[0] });
    layer.map(['.rrrrrr.......', '.RkkkkrR......', '.rrrrrrR......', '.rarrrRyY.....', '.rrrrrrygrrr..', '.RrrrrrrrrrrrR', '.RRRRRRRRRRRRR', '.KKK..KKKKKKKK'], INK, 17, 10 + (step ? 1 : 0)); // somebody's shoe. She keeps it as a hat.
    [[8, 15], [40, 15], [7, 29], [41, 29]].forEach(([x, y], i) => layer.rect(x, y + (i % 2 ? step : -step), 2, 2, i % 2 ? P.gold[4] : glow[4]));
    layer.rect(31, 36, 1, 2, red[3]);
  };
  LOWER_FEET['tilly-lightstep'] = 43;
  addGuest('wonders', {
    name: 'Tilly Lightstep', needs: 'ball-held', look: { animal: lightSquare }, voice: { voice: 'shape', tone: 6.6, mark: 'shimmer' },
    quest: { words: 'I am a light square from your ball. People step on me, and I LOVE it! Will you do it, too?', thanks: 'Left foot! Perfect! I tingle in all four corners!', sorry: 'Then I glow for myself. A bit green. It is envy.', change: { people: 4, gold: -5 } },
    story: `series | 3 | odd | soon
      At the ball I fell right before your feet, and you stepped on a DUKE! Shall we try it again? | There! That was a very good foot, Your Majesty. | Then ask the duke. He shines a bit now, too. | g4 p1
      By day I am only a grey stone, and people put buckets on me! May I be a small stage instead? | A mouse danced on me! She wants to come back! | Then I shine under the bucket. The fish like it. | p5 b-1
      My sister is afraid of floors. She has hung in the air since Friday! Will you catch her? | You did! She says you smell of cake and safety. | Then she stays up there and practises "down". | g5 p2`,
    leads: [{ answers: { yes: 'Step!', no: 'Not today' } }, null, null, { news: { yes: 'The king caught a falling light. It sleeps in his slipper.' } }],
  });

  // Always the third one from the back. She has a number, a fan and an opinion.
  const thirdGoose = (layer, pose) => {
    const { white, orange, pink, gold } = P;
    const step = swingOf(pose);
    const lifted = pose.legs === 'pass' ? 3 : 0;
    const spread = pose.mouthOpen ? 1 : 0;
    [[6, 33, 0], [4, 27, 1], [6, 21, 2], [11, 16, 3]].forEach(([x, y, i]) => { // a fan of borrowed feathers
      layer.line(15, 34, x + 2, y + 1, pink[1]);
      ball(layer, x + 2 - spread, y + 1, 3.6, 3.6, i % 2 ? P.purple : pink, 0.04);
      layer.rect(x + 1 - spread, y, 2, 2, gold[3]);
    });
    layer.rect(18 - step, 43, 2, 6, orange[2]);
    layer.rect(17 - step, 48, 6, 2, orange[2]);
    layer.rect(26 + step, 43, 2, 6 - lifted, orange[3]);
    layer.rect(25 + step, 48 - lifted, 6, 2, orange[3]);
    ball(layer, 21, 37, 11.5, 8, white, 0.04);
    layer.map(['..33333..', '.3222233.', '322222233', '.21111222', '...11111.'], white, 13, 35 - spread * 2);
    const x = pose.mouthOpen ? 1 : 0;
    layer.shape([[26 + x, 18], [32 + x, 18], [32, 35], [23, 35]], white, 0.12);
    [[23, 31], [26, 33], [29, 34], [32, 32]].forEach(([left, y], i) => ball(layer, left + 0.5, y, 3, 2.8, i % 2 ? pink : [pink[0], pink[1], pink[2], pink[2], pink[3]], 0.02));
    ball(layer, 30 + x, 16, 6, 5.4, white, 0.1);
    layer.map(pose.mouthOpen ? ['oooo..', 'oaooooo', '.uu....', 'OOOOO..'] : ['oooo..', 'oaooooo', 'OOOOOO.'], { ...INK, u: MOUTH }, 35 + x, 15);
    art(layer, pose, ['UUUU', '.WXX', '.Wee'], white, 30 + x, 12, { lid: P.purple[3] });
    layer.map(['..Q..V', '.QV.VV', '.VVVV.', '.yYy..'], INK, 25 + x, 7 + (step > 0 ? 1 : 0));
    layer.map(['WWWWWWW', 'WRRRRWw', 'WRWWWWw', 'WRRRWWw', 'WRWWWWw', 'WRRRRWw', 'wwwwwww'], INK, 23, 37); // a three, turned round for the queue
  };
  LOWER_FEET['gudrun-thirdgoose'] = 45;
  addGuest('animals', {
    name: 'Gudrun Thirdgoose', needs: 'ball-held', look: { animal: thirdGoose }, voice: { voice: 'goose', tone: 8.2 },
    quest: { words: 'Honk! (At the ball she is the third goose from the back. Always! May she be the SECOND one?)', thanks: 'Honk! (What a view! She can see a whole duke!)', sorry: 'Honk. (Then all the others have to take a step.)', change: { people: 4, bread: -1 } },
    story: `series | 3 | plain | soon
      Honk! (In second place a tuba breathes on her neck. May she go to the very FRONT instead?) | HONK! (She led! All the geese danced into the pond!) | Honk. (She ties a scarf around the tuba.) | g5 b-2
      Honk! (In front they all look at her, and she forgot where her feet are! May she sit down?) | Honk. (One foot... two feet. There they are!) | Honk! (She dances on. With somebody else's feet.) | p4
      Honk! (Third from the back has the nicest neighbours! She sees it now. May she go back?) | HONK! (Number four had kept her place warm!) | Honk. (Then all the others move until it fits again.) | g4 p3`,
    leads: [null, null, null, { news: { yes: 'The third goose from the back is third again. She cried.' } }],
  });

  // Three notes in one dance. The big one is Um.
  const waltz = ({ isShort }) => (layer, pose) => {
    const step = swingOf(pose);
    const umUp = step > 0 ? 2 : 0;
    const paUp = step < 0 ? 2 : 0;
    const note = (x, y, rx, ry, ramp, up) => {
      layer.rect(x - 4, 48, 3, 2, P.black[2]);
      layer.rect(x + 1, 48, 4, 2, P.black[2]);
      ball(layer, x, y - up, rx, ry, ramp, 0.03);
    };
    const stem = (x, top, bottom, ramp) => { layer.rect(x, top, 2, bottom - top, ramp[2]); layer.rect(x, top, 1, bottom - top, ramp[3]); };
    const { purple, teal, pink } = P;
    stem(18, 11 - umUp, 42 - umUp, purple);
    layer.map(['33....', '3333..', '.3332.', '..3332', '...332', '....32', '....22', '...22.', '...2..'], purple, 20, 11 - umUp);
    note(12, 41, 8, 6.6, purple, umUp);
    art(layer, pose, ['WWW.WWW', 'WXX.WXX', 'Wee.Wee', '.......', '..uuu..', pose.mouthOpen ? '..uuu..' : '.......'], purple, 9, 37 - umUp, { lid: purple[2], lips: purple[0] });
    stem(31, 23 - paUp, 44 - paUp, teal);
    note(27.5, 44, 5, 4.4, teal, paUp);
    art(layer, pose, ['WX.WX', 'We.We', '.....', '.uuu.'], teal, 25, 41 - paUp, { lid: teal[2], lips: teal[0] });
    if (isShort) {
      layer.map(['33..', '333.', '.332', '..32', '..2.'], teal, 33, 23 - paUp);
      layer.map(['pp...pp..', 'pPp..pPp.', 'pppp.pppp'], INK, 34, 47); // he left his shoes behind
      return;
    }
    const late = pose.mouthOpen ? 1 : 0;
    stem(42, 20 - late, 44 - late, pink);
    note(38.5, 44, 4.8, 4.4, pink, late);
    art(layer, pose, ['WX.WX', 'We.We', '.....', '.uuu.'], pink, 36, 41 - late, { lid: pink[2], lips: pink[0] });
    for (let i = 0; i < 13; i += 1) layer.rect(31 + i, Math.round(22 - paUp - i * 0.25), 1, 4, i < 6 ? teal[2] : pink[2]);
    for (let i = 0; i < 13; i += 1) layer.rect(31 + i, Math.round(22 - paUp - i * 0.25), 1, 1, i < 6 ? teal[4] : pink[4]);
  };
  LOWER_FEET['um-pa-and-pa'] = 48;
  LOWER_FEET['um-and-pa'] = 48;
  addGuest('wonders', {
    name: 'Um, Pa and Pa', needs: 'ball-held', look: { animal: waltz({}) }, voice: { voice: 'frog', tone: -3, mark: 'log1' },
    quest: { words: 'Um! Pa! Pa! We are a waltz, and we can only go in circles! Will you hold the door for us?', thanks: 'Um! Pa! ...Pa! We are out! We are in again!', sorry: 'Pa! Pa! Um! Now you have made us dizzy!', change: { people: 3, wood: 1 } },
    story: `series | 3 | odd | soon
      Um! Pa! ...! A march has hired one of us! It only needs two. May the guard step in for him? | Um! Pa! Cough! It is not quite the same. | Um! Pa! ...! Um! Pa! ...! Do you hear the hole? | g4 p-1
      He is back from the march, but he walks so STRAIGHT now! Will you spin him around a bit? | Wheee! Um! Pa! PA! He is one of us again! | Um! Pa! LEFT! RIGHT! Oh dear. Oh dear. | p5 b-1
      Um! Pa! Pa! At the ball you always step on the last Pa. He is so proud of it! Once more? | Um! Pa! OUCH! Um! Pa! OUCH! What a dance! | Then we only hum. The ouch is missing, though. | g5 p1`,
    leads: [null, { look: { id: 'um-and-pa', animal: waltz({ isShort: true }) } }, null, { news: { yes: 'There is a new dance in town. It goes um, pa, ouch.' } }],
  });

  // She stood at the wall for so long that a piece of it came along.
  const pieceOfWall = (brush) => {
    for (let x = -8; x < 16; x += 1) {
      const top = [-9, -11, -11, -10, -12, -12, -11, -12, -13, -12, -12, -11][(x + 8) % 12];
      const isStripe = (x + 8) % 6 < 3;
      brush(x, top, 1, 18 - top, isStripe ? P.teal[3] : P.teal[2]);
      brush(x, 8, 1, 2, P.wood[4]);
      brush(x, 10, 1, 11, (x + 8) % 6 === 0 ? P.wood[1] : (x + 8) % 6 === 1 ? P.wood[4] : P.wood[3]);
    }
    brush(-8, 10, 24, 1, P.wood[1]);
    [[-7, -1], [-4, 4], [13, 2], [-1, -9], [4, -5], [13, -4]].forEach(([x, y]) => brushRows(brush, ['.p.', 'pIp', '.P.', '.l.'], INK, x, y));
    brushRows(brush, ['yyyyyyyy', 'yccccccg', 'ycWWcccg', 'ycccclLg', 'ylLllllg', 'gggggggg'], INK, 6, -11); // a picture hangs on it
    brushRows(brush, ['..Y.', '..o.', '.FFf', '.FFf', 'yyyg', '.yg.'], INK, -8, -8);
  };
  Object.assign(HATS, {
    revelRose(brush) { brushRows(brush, ['.pIp.', 'pIPIp', 'IPpPI', 'pIPIp', '.pIpl', '...ll'], INK, -1, -3); },
  });
  addGuest('townsfolk', {
    name: 'Flora Wallside', needs: 'ball-held', voice: { voice: 'poppy', tone: 4.8 },
    look: {
      hair: 'brown', style: 'bun', top: 'pink', skirt: 'pink', back: pieceOfWall, hat: 'revelRose',
      front: (brush) => { [[4, 11], [8, 13], [3, 16], [7, 18], [10, 17]].forEach(([x, y]) => { brush(x, y, 1, 1, W); brush(x, y + 1, 1, 1, P.leaf[3]); }); brush(2, 14, 9, 1, P.pink[4]); },
    },
    quest: { words: 'At the ball I always stand by the wall. It is a good wall, we talk! May it come in with me?', thanks: 'It says thank you. It has never been in front.', sorry: 'Then we stay back. Somebody must hold it up.', change: { wood: 4, gold: -5 } },
    story: `series | 3 | plain | soon
      The wall has asked me for a dance! It is very wide, and it has no feet. Do I say yes? | One step! All the pictures fell down. It was lovely! | I said "maybe". Now it has a crack. | p4 b-1
      Since our dance the wall leans to my side. People say that the hall is crooked! Is that bad? | No? Then it may lean on me. I am stronger now. | Then I stand on the other side, too. By turns. | g4 w1
      A young man stood next to me and said nothing, for four whole hours! Do I ask his name? | It is Paul! He also only came because of the wall. | Then the wall will ask him. It is good at silence. | g4 p4`,
    leads: [null, null, null, { news: { yes: 'Two people danced with a wall all night. The wall led.' } }],
  });

  // ================================================================ the four feasts
  const SHELL = [P.plaster[0], P.plaster[1], P.plaster[2], P.plaster[3], P.plaster[4]];
  const racingEgg = (layer, pose) => {
    const { wood } = P;
    const step = swingOf(pose);
    walk(layer, pose, [18, 27], 42, 3, P.orange, P.red);
    layer.line(37, 47, 41, 19, wood[2]);
    layer.line(38, 47, 42, 19, wood[4]);
    ball(layer, 41.5, 15, 3.8, 5, wood, 0.08); // the big spoon
    layer.rect(40, 13, 3, 4, wood[2]);
    ball(layer, 24, 30, 11.5, 15, SHELL, 0.02);
    ball(layer, 24, 33, 12, 12, SHELL, 0.02);
    layer.map(['......aa.', '....aaaaa', '...aWWaaO', '.aaaWWaO.', 'aaaaaaO..', '.aaaO....', '..O......'], INK, 15, 18); // a plaster
    layer.map(['k..', '.k.', 'k..', '.k.'], { k: SHELL[0] }, 30, 21);
    art(layer, pose, [...EYES, '.........', '..uuuuu..'], SHELL, 21, 25, { lid: SHELL[1], lips: SHELL[0] });
    layer.map(['..rrr..', '.rWWWr.', '.rWrWr.', '.rWWWr.', '..rrr..'], INK, 21, 36); // his number in the race
    layer.rect(34, 35 + step, 4, 2, SHELL[1]);
    layer.rect(10, 34 - step, 3, 2, SHELL[2]);
    if (pose.mouthOpen) [[12, 12], [33, 11]].forEach(([x, y]) => layer.map(['.y.', 'yYy', '.y.'], INK, x, y));
  };
  const hatched = (layer, pose) => {
    const { gold, orange } = P;
    const step = swingOf(pose);
    [[19 - step, 2], [27 + step, 3]].forEach(([x, tone]) => { layer.rect(x, 44, 2, 5, orange[tone]); layer.rect(x - 1, 48, 6, 2, orange[tone]); });
    ball(layer, 23, 38, 11, 8, gold, 0.08);
    layer.map(['4..4..4..4..4..4..4..4', '3433433433433433433432', '4333333333333333333321', '.43333333333333333321.', '..433333333333333321..', '...3333333333333221...'], SHELL, 12, 40); // the lower half is a good pair of trousers
    ball(layer, 26, 26, 9.5, 8.5, gold, 0.1);
    layer.map(['.444....', '43333...', '3333333.', '.222222.'].map((row) => row), [gold[0], gold[1], gold[2], gold[3], gold[4]], 11, 33 - (pose.mouthOpen ? 3 : 0));
    art(layer, pose, EYES, gold, 24, 22, { lid: gold[2] });
    layer.map(pose.mouthOpen ? ['ooo.', 'oooo', 'uu..', 'OOO.'] : ['ooo.', 'oooo', 'OOO.'], { ...INK, u: MOUTH }, 34, 25);
    layer.map(['......44443....', '....444443333..', '...44444333332.', '..4444333333322', '..4443333333322', '.44333333333322', '.3.33.333.33.22', '...3...3...2...'], SHELL, 18, 11);
    layer.map(['WWWW', 'WpWw', 'wwww'], INK, 21, 14);
  };
  LOWER_FEET['shelby-wobble'] = 43;
  LOWER_FEET['shelby-hatched'] = 46;
  addGuest('wonders', {
    name: 'Shelby Wobble', needs: 'feast-spring', look: { animal: racingEgg }, voice: { voice: 'duck', tone: 5 },
    quest: { words: 'They carried me in the egg race. On a SPOON! Now the whole room turns. May I lie down here?', thanks: 'Better. Now only the king turns.', sorry: 'Then I roll. It is like lying down, but faster.', change: { bread: 3, people: 1 } },
    story: `series | 3 | odd | soon
      Next time I want to carry THEM! I have a very big spoon. May I start with the butcher? | We came second! He only fell off three times. | Then I practise with a goat. She eats the spoon. | g5 w-1
      Something in me goes knock, knock! I said "come in", but it wants to come OUT! Do I open up? | Careful... crack... crack... Oh! It has a beak! | I told it to wait. Now it knocks in three-four time. | p4 g1
      Peep! It was ME in there, all the time! I am much yellower than I thought. Do you like it? | Peep! And I can run, and nobody needs a spoon! | Peep? Then I put the lid back on. Good night! | g4 p3`,
    leads: [null, null, { answers: { yes: 'Open up!', no: 'Not yet' } }, { look: { id: 'shelby-hatched', animal: hatched }, news: { yes: 'The egg from the race has hatched. It was him all along.' } }],
  });

  Object.assign(HATS, {
    revelStarterCap(brush) { brushRows(brush, ['....rWr.....', '..rrWWWrr...', '.rrrWWWrrr..', '.rrrWWWrrrr.', '.RRRwwwRRRR.', '......KKKKKK'], INK, 0, -2); },
  });
  Object.assign(ITEMS, {
    revelStartFlag: rowsItem(11, -15, INK, [
      '.yy............', '.ynKKWWKKWWKK..', '..nKKWWKKWWKKWW', '..nWWKKWWKKWWKK', '..nWWKKWWKKWWKK', '..nKKWWKKWWKKWW', '..nKKWWKKWWKKWW', '..nWWKKWWKKWWKK', '..nWWKKWWKKWW..', '..n..WWKK......', ...Array(23).fill('..N'),
    ]),
  });
  const referee = (brush) => {
    [2, 4, 6, 8, 10].forEach((x) => brush(x, 10, 1, 8, P.black[1]));
    brush(4, 10, 1, 4, P.red[3]);
    brushRows(brush, ['yyy', 'yWk', 'yy.'], INK, 4, 14);
  };
  const steadyLook = { hair: 'brown', top: 'white', legs: 'black', front: referee, hat: 'revelStarterCap', item: 'revelStartFlag' };
  addGuest('townsfolk', {
    name: 'Freddy Steady', needs: 'feast-spring', voice: { voice: 'gus', tone: 6.1, mark: 'whistle' },
    look: steadyLook,
    quest: { words: 'Ready! Steady! ...I never dare to say the third word. They all RUN! May I practise it here?', thanks: 'G... g... goat! Gooseberry! Good evening! Oh dear.', sorry: 'Then they wait. They are very good at it.', change: { people: 3, gold: 5 } },
    story: `series | 4 | plain | soon
      Nine men still wait at my line since the race. One has a bird in his hat! May they sit down? | Now they SIT and look at me. That is even worse. | Then I bring them soup. With a very long spoon. | p5 b-3
      I met a girl who can only say "Stop!" We understand each other so well! Shall I marry her? | "Ready? Steady?" "STOP!" It was a short wedding. | Then we stand at the gate, and nobody gets anywhere. | p3 g2
      I have painted the word on my flag, so I do not have to SAY it! Will you help me to lift it? | THEY RUN! All of them! The bird, too! I did it! | Then I lift it tonight, when nobody is looking. | g5 p2`,
    leads: [null, { look: { id: 'freddy-stubble', beard: 'brown' } }, { look: { id: 'freddy-stubble', beard: 'brown' } }, { look: { id: 'freddy-longbeard', beard: 'white', build: 'old', hair: 'white' }, answers: { yes: 'Heave!', no: 'Not yet' }, news: { yes: 'The egg race is over at last. The winner has a beard now.' } }],
  });

  const swimmingAnchor = (layer, pose) => {
    const { black, orange, leaf } = P;
    const iron = [black[1], P.stone[0], P.stone[1], P.stone[2], P.stone[3]];
    const step = swingOf(pose);
    [[15 - step, 1], [27 + step, 2]].forEach(([x, tone]) => layer.map(['.44...', '44333.', '3.3.33'], leaf.map((_, i) => leaf[Math.max(0, i - 2 + tone)]), x, 47)); // flippers
    for (let i = 0; i <= 30; i += 1) { // the two arms in one curve
      const angle = 0.12 + (i / 30) * (Math.PI - 0.24);
      ball(layer, 24 - Math.cos(angle) * 14.5, 31 + Math.sin(angle) * 13, 2.9, 2.9, iron, -0.02);
    }
    layer.map(['...4...', '..444..', '.44433.', '4443333', '..33...'], iron, 5, 27);
    layer.map(['...3...', '..332..', '.33322.', '3332222', '...22..'], iron, 37, 27);
    layer.map(['..4444..', '.43..33.', '43....32', '43....32', '.33..22.', '..3322..'], iron, 20, 9);
    layer.rect(14, 16, 21, 4, iron[3]);
    layer.rect(14, 16, 21, 1, iron[4]);
    layer.rect(14, 19, 21, 1, iron[1]);
    layer.rect(18, 20, 13, 24, iron[2]);
    layer.rect(18, 20, 2, 24, iron[4]);
    layer.rect(29, 20, 2, 24, iron[1]);
    const up = pose.mouthOpen ? -2 : 0;
    [[11, 0], [37, 0.04]].forEach(([x, bias], i) => { // wings of air
      ball(layer, x, 18 + (i ? up : 0), 4.2, 5, orange, bias + 0.05);
      layer.rect(x - 4, 17 + (i ? up : 0), 8, 2, W);
      layer.rect(x + 2, 12 + (i ? up : 0), 2, 2, P.blue[4]);
    });
    art(layer, pose, [...EYES, '.........', '..uuuu...'], iron, 20, 23, { lid: iron[1], lips: iron[0] });
    layer.map(['..www..', '.wwwww.', 'www.www'], INK, 21, 32); // a moustache of foam
    [[13, 35], [16, 37], [12, 38]].forEach(([x, y]) => layer.rect(x, y, 1, 1, P.stone[3]));
  };
  LOWER_FEET['angus-sinkwell'] = 47;
  addGuest('wonders', {
    name: 'Angus Sinkwell', needs: 'feast-summer', look: { animal: swimmingAnchor }, voice: { voice: 'bear', tone: -2, mark: 'row' },
    quest: { words: 'They always take me along on the boat, and then they throw me OUT! May I learn to swim here?', thanks: 'Look! I swim! Down. But very straight.', sorry: 'Then I walk home. Along the bottom, as always.', change: { bread: 4, wood: -1 } },
    story: `series | 4 | odd | soon
      I was in the moat race, with wings of air! I came last, but from BELOW. Does that count? | A prize for the deepest one! It holds me down nicely. | Then I go again. I know the way. It is down. | g4 p1
      A small fish has moved in with me. She says I am something to hold on to! Is that good? | I have never held anybody who was GLAD about it. | Then I let her go. ...She has come back! | b5
      A storm wants to take your tents, your flags and the bakery! Shall I hold on to all of it? | I have them! And now somebody hold on to ME, please. | Then wave to the bakery. It is over the mill now. | w4 p4`,
    leads: [null, null, null, { news: { yes: 'The storm got nothing today. Somebody heavy was against it.' } }],
  });

  const leafPile = ({ hasTree }) => (layer, pose) => {
    const { red, orange, gold, brown, wood } = P;
    const step = swingOf(pose);
    const old = [[red[2], orange[2], orange[3], gold[3], brown[4]], [red[1], red[2], orange[2], gold[2], brown[3]], [brown[1], red[1], brown[2], gold[1], brown[2]]];
    layer.line(33, 40, 40, 14, wood[2]);
    layer.line(34, 40, 41, 14, wood[4]);
    layer.map(['H.H.H.H.H', 'x.x.x.x.x', 'sSSsssssx', '....n....'], INK, 36, 10); // the rake that they forgot
    layer.map(['KKKKKKK', 'bbbbbbB', '.bbbbBB', '...bbBB', '...WWWw', '...rrrR', '...WWWw', '...rrrR', '...WWWw'], INK, 7, 20 - (step < 0 ? 1 : 0)); // number eleven, perhaps
    for (let y = 23; y < 50; y += 1) {
      for (let x = 5; x < 44; x += 1) {
        const across = (x + 0.5 - 24.5) / (19 - (y < 34 ? 1.5 : 0));
        const top = 49 - 26 * Math.sqrt(Math.max(0, 1 - across * across)) - noiseAt(Math.floor(x / 3), 5) * 2.4;
        if (Math.abs(across) >= 1 || y < top) continue;
        const column = Math.floor((x + (Math.floor(y / 2) % 2) * 2 + step * (y > 46 ? 1 : 0)) / 4);
        const row = Math.floor(y / 2);
        const depth = clamp(Math.floor((across * 0.5 + (y - 26) / 20) * 1.5 + noiseAt(column + row * 13, 7) * 0.9), 0, 2);
        layer.dot(x, y, old[depth][Math.floor(noiseAt(column * 7 + row, 3) * 4.99)]);
      }
    }
    [[12, 27, 'red'], [19, 21, 'gold'], [31, 23, 'orange'], [38, 33, 'red'], [6, 37, 'gold'], [15, 40, 'orange'], [32, 43, 'gold'], [25, 41, 'red']].forEach(([x, y, color]) => {
      const ramp = P[color];
      layer.map(['..3..', '.343.', '34333', '.322.', '..1..'], ramp, x, y);
    });
    layer.map(['.kkkkkkkkkkkkk.', 'kkkkkkkkkkkkkkk', 'kkkkkkkkkkkkkkk', 'kkkkkkkkkkkkkkk', '.kkkkkkkkkkkkk.'], { k: OUTLINE }, 17, 30);
    art(layer, pose, ['WWWW...WWWW', 'WWXX...WWXX', 'WWee...WWee', '.WW.....WW.'], brown, 19, 30, { lid: brown[3] });
    layer.map(['.uuuu.', 'uuuuuu', '.uuuu.'].slice(0, pose.mouthOpen ? 3 : 1), { u: pose.mouthOpen ? MOUTH : OUTLINE }, 22, 37);
    if (hasTree) {
      layer.rect(23, 14, 1, 8, P.leaf[2]);
      layer.map(['.LL....LL..', 'LlllL.LllL.', '.lllz.lllzz', '..zz..zzz..'], INK, 18, 10);
      layer.map(['.LL.', 'Lllz', '.zz.'], INK, 24, 15);
    }
  };
  LOWER_FEET['old-rustleheap'] = 47;
  LOWER_FEET['old-rustleheap-green'] = 47;
  addGuest('wonders', {
    name: 'Old Rustleheap', needs: 'feast-autumn', look: { animal: leafPile({}) }, voice: { voice: 'snuffle', tone: -0.4 },
    quest: { words: 'I am an old leaf pile. Eleven children jumped into me, and TEN came out! May I look again?', thanks: 'I have him! He has a lamp and a book, and no time.', sorry: 'Then I rustle a bit. That means "supper is ready".', change: { people: 4, bread: -1 } },
    story: `series | 3 | odd | soon
      The new leaves say I am out of fashion. They all wear RED this year! Will you paint me? | Red! I look like a very large tomato! Thank you! | Then I stay brown. Brown always comes back. | p5 g-2
      People lose so much in me: two shoes, a flute and a whole picnic! Shall I give it all back? | The flute still works. The cheese also makes a sound. | Then let them come and jump for it! Mind the rake! | b5 w-1
      I get lower every day and turn into earth. It tickles! May I lie down in your garden? | Here, next to the beans. Good night! Jump softly. | Then I stay out in the wind. A bit of me everywhere. | b6
      Look! Something green has come up in the middle of me, and I did not order it! May it stay? | It is a TREE! It will have leaves! Eleven, so far! | Then it moves next door. It is taller than I am. | w4 p3`,
    leads: [null, null, null, null, { look: { id: 'old-rustleheap-green', animal: leafPile({ hasTree: true }) }, news: { yes: 'A small tree grows in an old leaf pile. He counts its leaves.' } }],
  });

  const leftGlove = (layer, pose) => {
    const { red, white, blue } = P;
    const wool = [red[0], red[1], red[2], red[3], red[4]];
    const step = swingOf(pose);
    [[18 - step, 1], [27 + step, 2]].forEach(([x, tone]) => { layer.rect(x, 46, 4, 4, blue[tone]); layer.rect(x, 48, 6, 2, blue[tone + 1]); });
    const wave = pose.mouthOpen ? 2 : 0;
    layer.line(34, 36, 40, 17 - wave, P.wood[1]); // the hand of the snowman, or what is left of it
    layer.line(35, 36, 41, 17 - wave, P.wood[2]);
    layer.line(38, 25 - wave, 43, 21 - wave, P.wood[1]);
    layer.line(38, 28 - wave, 34, 22 - wave, P.wood[1]);
    ball(layer, 34, 31, 5.2, 7, wool, -0.02); // the thumb
    ball(layer, 23, 23, 10.5, 12, wool, 0.02);
    ball(layer, 23, 31, 11, 10, wool, 0.02);
    [[13, 16], [16, 13], [19, 16], [22, 13], [25, 16], [28, 13], [31, 16]].forEach(([x, y]) => { if (x > 13 && x < 31) { layer.rect(x, y, 2, 1, white[3]); layer.rect(x, y + 1, 1, 1, white[2]); } });
    [[15, 34], [19, 36], [23, 34], [27, 36], [30, 34]].forEach(([x, y]) => layer.rect(x, y, 2, 1, wool[1]));
    layer.map(['bbbbb', 'bWbWb', 'bbbbB', 'bWbWB', 'BBBBB'], INK, 12, 29); // darned
    art(layer, pose, [...EYES, 'p.......p', '...uuu...'], wool, 19, 21, { lid: wool[2], lips: wool[0], p: P.pink[4] });
    for (let x = 12; x < 35; x += 1) layer.rect(x, 38, 1, 8, x % 3 === 0 ? white[1] : x < 28 ? white[3] : white[2]);
    layer.rect(12, 38, 23, 1, W);
    layer.rect(12, 45, 23, 1, white[1]);
    [[8, 12], [39, 38]].forEach(([x, y]) => layer.map(['.c.', 'cWc', '.c.'], INK, x, y + (step > 0 ? 1 : 0)));
  };
  LOWER_FEET['mitzi-lefthand'] = 46;
  addGuest('seasons', {
    name: 'Mitzi Lefthand', needs: 'feast-winter', look: { animal: leftGlove }, voice: { voice: 'sheep', tone: 4.6 },
    quest: { words: 'I am the left glove of the snowman. He melted, and I still hold his hand! May I let go now?', thanks: 'There. It was only a twig. And a wet spot.', sorry: 'Then I hold on. He might come back for it.', change: { people: 4, wood: 1 } },
    story: `series | 3 | plain | soon
      The other glove always says "I am right!" And she IS the right one! What do I say to that? | I said: "And I am what is LEFT!" She had no answer. | Then I say nothing. It is hard to argue with a glove. | g4 b1
      Now she has run off to the forest to look for a firm handshake. Will you help me find her? | Look between the logs, please. She likes to hold on. | Then I clap alone. Listen. ...You see? | p4 g-1
      It snowed, and he is BACK! But he looked at me and asked: "Who are you?" Do I tell him? | I just took his hand. Then he knew. He is a bit slow. | Then I only wave. He waves, too. With a broom. | g4 p4`,
    leads: [{ answers: { yes: 'Let go', no: 'Hold on' } }, null, { errand: 'rightglove' }, { news: { yes: 'The snowman has his left glove again. It holds him.' } }],
  });

  // ================================================================ a letter on its way. Somebody slow will help it.
  const lostLetter = ({ isFull }) => (layer, pose) => {
    const { black, white } = P;
    const paper = [P.dirt[4], P.plaster[1], P.plaster[2], P.plaster[3], P.plaster[4]];
    const step = swingOf(pose);
    const wide = isFull ? 1 : 0;
    walk(layer, pose, [16, 28], 42, 3, [black[1], black[2], black[3]], P.brown);
    if (isFull) ball(layer, 24, 32, 18.5, 13, paper);
    layer.rect(8, 21 - wide * 2, 33, 23 + wide * 2, paper[3]);
    layer.rect(8, 21 - wide * 2, 33, 1, paper[4]);
    layer.rect(8, 21 - wide * 2, 1, 23, paper[4]);
    layer.rect(8, 42, 33, 2, paper[2]);
    layer.rect(39, 22, 2, 22, paper[2]);
    [0, 1].forEach((side) => { // the flap
      for (let i = 0; i < 16; i += 1) layer.rect(side ? 40 - i : 8 + i, Math.round(21 + i * 0.86), 1, 1, paper[1]);
      for (let i = 0; i < 11; i += 1) layer.rect(side ? 40 - i : 8 + i, Math.round(43 - i * 0.8), 1, 1, paper[1]);
    });
    layer.map(['W.W.W.W.W', 'WbbbbbbbW', '.byb.byb.', 'WbyyyyybW', '.bygygyb.', 'WbbbbbbbW', '.W.W.W.W.'], INK, 32, 17 - wide * 2); // her stamp has a small crown
    layer.line(28, 19, 34, 22, black[3]);
    layer.line(28, 21, 34, 24, black[3]);
    ball(layer, 24.5, 35, 3.6, 3.4, P.red, 0.03);
    layer.map(['y.y.y', 'yyyyy'], INK, 22, 34);
    art(layer, pose, [...EYES], paper, 20, 26, { lid: paper[2] });
    layer.map(pose.mouthOpen ? ['uuuuu', '.uuu.'] : ['uuuuu'], { u: pose.mouthOpen ? MOUTH : paper[0] }, 22, 40);
    [[11, 36, 6], [11, 38, 4], [11, 40, 7]].forEach(([x, y, long]) => layer.rect(x, y, long, 1, black[4]));
    layer.map(['kkkk'], { k: P.red[2] }, 11, 38);
    if (isFull) {
      layer.map(['...rr...', '...rR...', '.WWWWWW.', 'WpWpWpWw', 'nNNNNNNm', 'WWWWWWWw', 'nNNNNNNm'], INK, 14, 12); // cake number ninety
      [[10, 29], [36, 38], [33, 30]].forEach(([x, y]) => layer.rect(x, y, 2, 1, P.wood[3]));
    } else layer.map(['..KKKKK..', '.KKjjjKK.', '.KKKyKKK.', '.bbbbbbb.', '.KKKKKKKKK'], INK, 14, 16 - (step > 0 ? 1 : 0));
    layer.rect(6, 31 + step, 2, 5, paper[1]);
    layer.rect(41, 31 - step, 2, 5, white[1]);
  };
  LOWER_FEET['dear-grandma'] = 44;
  LOWER_FEET['dear-grandma-full'] = 44;
  addGuest('travellers', {
    name: 'Dear Grandma', needs: 'letters-come', look: { animal: lostLetter({}) }, voice: { voice: 'mouse', tone: 1.8, mark: 'card' },
    quest: { words: 'I am a letter "To Grandma". But there are FOUR HUNDRED of them in town! Do I ask them all?', thanks: 'Good! I begin on the left. Hello? Grandma?', sorry: 'Then I wait here until one looks like it.', change: { bread: 4, gold: -5 } },
    story: `series | 3 | plain | soon
      I have seen ninety grandmas, and each of them gave me CAKE! I am a parcel now! May I sit? | Thank you. No! No cake! ...Well. A small one. | Then I roll to number ninety-one. It is downhill. | b5 p-1
      A snail wants to carry me. He is slow, he says, but he knows every door! Shall I get on? | Hold on tight! ...We are still in the hall. | Then I walk next to him. I have to wait a lot. | p4 g-1
      I have found her! But her glasses are gone, and she cannot read me. Will YOU read me to her? | "Dear Grandma, it was me who ate the cake." She wept! | Then she just holds me. That is nearly the same. | g4 p4`,
    leads: [null, { look: { id: 'dear-grandma-full', animal: lostLetter({ isFull: true }) } }, null, { news: { yes: 'A letter found the right grandma. It was the last door.' } }],
  });
}
