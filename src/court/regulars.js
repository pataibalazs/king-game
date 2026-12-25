// The regulars of the court: eleven who come again and again, so the king learns to know them. Each of them has one law.
//   Ottoline     always offers a fair swap, and what she says about the others is true
//   Perhaps      a coin that shines nearly always wins, a dull one nearly never
//   Odo          asks for one coin, and counts. Seven coins later he has a mill
//   Smoulder     whoever feeds him sees him sooner. After three noes in a row he is a friend
//   Bramble      five pieces of wall, and each of them makes a sneeze of Smoulder smaller
//   Thimblewick  what can wait can wait. What is "nothing, really" is something
//   Grizel       when the cat on her hat sleeps the magic works, when it stares it goes wrong
//   Pennyfold    has a fur coat, and pays back, always. After two noes in a row he stays away for a long time
//   Squeak       three small yeses, and the mice pay their debt
//   Button       from every second journey he brings something home
//   the cat      with the tail up it brings good things, with the tail down it brings trouble
// The words never say the law, only Ottoline sometimes does. What an answer moves stands in court/words/regulars.js.
// The rogues and the poor souls of court/rogues.js come in the same way: they put themselves into COURT_REGULARS as well.
const COURT_REGULARS = {}; // a short name -> who it is, see "who they are" below
{
  const P = PALETTE;
  const WHITE = '#ffffff';
  const MOUTH = '#7a1f2e';
  const INK = {
    k: OUTLINE, K: P.black[1], j: P.black[2], J: P.black[3], i: P.black[4],
    W: WHITE, w: P.white[2], v: P.white[1],
    r: P.red[3], R: P.red[2], q: P.red[1],
    y: P.gold[3], Y: P.gold[4], g: P.gold[2], G: P.gold[1],
    o: P.orange[3], O: P.orange[2], E: P.orange[1], a: P.orange[4],
    b: P.blue[3], B: P.blue[2], c: P.blue[4], C: P.blue[1],
    n: P.wood[4], N: P.wood[3], m: P.wood[2], M: P.wood[1],
    d: P.brown[3], D: P.brown[2], e: P.brown[1],
    l: P.leaf[3], L: P.leaf[4], z: P.leaf[2], Z: P.leaf[1],
    s: P.stone[3], S: P.stone[4], x: P.stone[2], X: P.stone[1],
    p: P.pink[3], Q: P.pink[2], I: P.pink[4],
    f: P.plaster[3], F: P.plaster[4], A: P.plaster[2],
    u: P.purple[2], U: P.purple[3], V: P.purple[4],
    t: P.teal[3], T: P.teal[2], h: P.skin[3], H: P.skin[2],
    1: P.grey[1], 2: P.grey[2], 3: P.grey[3], 4: P.grey[4],
  };
  const draw = (brush, left, top, rows) => brushRows(brush, rows, INK, left, top);
  const held = (left, top, rows, hand) => rowsItem(left, top, INK, rows, hand);
  const brushOn = (layer, left = 0, top = 0) => (x, y, width, height, color) => layer.rect(left + x, top + y, width, height, color);
  const swingOf = ({ legs }) => ({ stride: 1, pass: -1 }[legs] || 0);

  // ================================================================ how they look
  // ---- Ottoline: a head taller than everybody else, so she is drawn as one figure
  const ottolinesLook = { hair: 'grey', style: 'topBun', top: 'teal', skirt: true, hat: 'regularQuill' };
  HATS.regularQuill = (brush) => {
    FACES.glasses(brush, {});
    draw(brush, -5, -6, ['.W.....', 'WWw....', 'WWWw...', '.WWWw..', '.wWWWw.', '..wWWw.', '...wWn.', '....wn.', '.....n.', '......n']);
  };
  const ottoline = (layer, pose) => {
    const colors = castColors(ottolinesLook, pose);
    const left = SPRITE.footX - 6;
    const top = SPRITE.footY - 30;
    const skirt = SKIRT_ROWS[pose.legs];
    layer.map(skirt, colors, left, SPRITE.footY - skirt.length);
    layer.map(Array(6).fill('..QCCCCCcc..'), colors, left, top + 17);
    layer.map(TORSO_ROWS.slice(0, 7), colors, left, top + 10);
    const brush = brushOn(layer, left, top);
    draw(brush, 3, 9, ['wWWWWw', '.WWWw.', '..gg..']);
    [14, 18, 21, 24].forEach((y) => brush(5, y, 1, 1, P.gold[3]));
    drawCastHead(layer, ottolinesLook, pose, colors, left, top, false);
    draw(brush, 10, 11, ['.fffffff.', 'RrrrrrrFf', 'RryyyrrFf', 'RrryrrrFf', 'RrrrrrrFf', 'RryyyrrFf', 'RrrrrrrFf', 'RrrrrrrFf', 'qRRRRRRR.', '...cc....', '...c.....']);
  };

  // ---- Madame Perhaps: midnight blue, stars, and the coin on her finger tips
  HATS.regularPerhaps = (brush) => {
    brush(-1, 1, 14, 1, P.purple[1]);
    brush(2, -2, 8, 3, P.purple[2]);
    brush(2, -2, 5, 1, P.purple[3]);
    draw(brush, -5, -7, ['...rrr....', '.rrRrrr...', 'rrR..Rrr..', 'rR....Rr..', '.r.....Rr.', '........R.']);
    brush(10, 8, 1, 2, P.gold[4]);
  };
  const starsOnDress = (brush) => {
    draw(brush, 2, 10, ['V......V', '.VV..VV.', '..VyyV..']);
    [[3, 14], [7, 16], [4, 19], [9, 20], [2, 21], [6, 22]].forEach(([x, y]) => brush(x, y, 1, 1, P.gold[4]));
  };
  Object.assign(ITEMS, {
    regularCoinBright: held(12, -1, ['...........W..', '...yYYYy..WWW.', '..YWWYYYy..W..', '.YWWyyyyyg....', 'yWWyyWyyyyg...', 'YWYyWWWyyyg...', 'YYYyyWyyyyg...', 'yYYyWyWyyyg...', '.yYyyyyyyg....', 'W.yyyyyyg.....', '...ggggg......', '..............', '..h.h.........', '.hhhh.........', '.hhh..........']),
    regularCoinDull: held(12, -1, ['..............', '...mNNNm......', '..NmmmmmM.....', '.NmDDDDDmM....', 'mmDDmDDDDmM...', 'NmDmmmDDDmM...', 'mmDDmDDDDmM...', 'mmDmDmDDDmM...', '.mmDDDDDmM....', '..mmmmmmM.....', '...MMMMM......', '..............', '..h.h.........', '.hhhh.........', '.hhh..........']),
    regularEmptyPurse: held(12, 9, ['.VuuuV.', 'VuUUUuV', 'uUUUUUu', 'uUUUUUu', '.wwwww.', '.wWWWw.', '..wWw..', '.......', '...x...']),
  });
  const perhapsAs = (coin) => ({ skin: 'tan', hair: 'black', style: 'long', top: 'blue', skirt: true, hat: 'regularPerhaps', front: starsOnDress, item: coin });

  // ---- Odo: at every age the same red cap with the same patch, and the same ears
  HATS.regularOdo = (brush) => {
    brush(-1, 5, 2, 3, P.skin[2]);
    brush(-1, 5, 1, 2, P.skin[3]);
    brush(1, -1, 10, 4, P.red[2]);
    brush(2, -2, 8, 1, P.red[3]);
    brush(1, -1, 6, 1, P.red[3]);
    brush(8, 2, 6, 1, P.red[1]);
    draw(brush, 3, 0, ['bcb', 'cbb']);
  };
  ITEMS.regularOdoCoin = held(12, 9, ['.YYy.', 'YWyyg', 'Yyyyg', 'yyygg', '.ggg.', 'hh...'], GUEST_CHILD_HAND);
  ITEMS.regularOdoPurse = held(12, 11, ['..yy..', '.dyyd.', '.dDDd.', 'dDddDD', 'DddDDe', '.DDDe.']);
  const shortTrousers = (brush, { legs }) => {
    draw(brush, 3, 12, ['oo.', 'oOo']);
    if (legs === 'stand' || legs === 'rest') [3, 7].forEach((x) => { brush(x, 20, 3, 2, P.skin[3]); brush(x + 2, 20, 1, 2, P.skin[2]); });
  };
  const odosCart = (brush) => draw(brush, -16, 7, [
    '...LlLl.........', '..LlzlLzl.......', '.oOooOoLoOo.....', 'nnnnnnnnnnnn....', 'NNNNNNNNNNNm....', 'nnnnnnnnnnnm....', 'NNNNNNNNNNNmNNNN', 'mmmmmmmmmmmm....', '..mmm...........', '.mNnNm..........', 'mNn.nNm.........', 'mn.M.nm.........', 'mNn.nNm.........', '.mNnNm..........', '..mmm...........',
  ].map((row, i) => (i > 7 ? `...${row}` : row)));
  const flourDust = (brush) => { [[1, 11], [9, 12], [2, 18], [10, 19]].forEach(([x, y]) => brush(x, y, 2, 1, WHITE)); brush(3, 14, 1, 3, P.white[2]); };
  ITEMS.regularFlour = held(11, 5, ['...ff....', '..AffA...', '...nn....', '..fFFff..', '.fFFFfff.', 'fFWFFfffA', 'fFFzzfffA', 'fFzyyzffA', 'fFFzzfffA', 'fFFFffffA', 'ffFfffffA', '.fffffAA.', '..AAAAA..']);
  const odoSmall = { build: 'child', hair: 'brown', top: 'gold', legs: 'blue', hat: 'regularOdo' };
  const odoTall = { hair: 'brown', top: 'gold', legs: 'blue', hat: 'regularOdo', front: shortTrousers };
  const odoMan = { hair: 'brown', top: 'green', legs: 'brown', hat: 'regularOdo', back: odosCart };

  // ---- Smoulder: only his head and a claw fit into the hall. His neck goes on to the edge of the picture, see drawNeck().
  const SCALES = P.green;
  const NECK = { top: 19, bottom: 45 }; // rows of the drawing
  // "away" is the way from the edge of the drawing, so the neck in the hall goes on where the drawing ends.
  const neckColumn = (layer, x, away) => {
    const plate = ((away % 11) + 11) % 11;
    const spike = [0, 2, 4, 5, 4, 2, 1, 0, 0, 0, 0][plate];
    if (spike > 0) layer.rect(x, NECK.top - spike, 1, spike, plate < 4 ? P.gold[3] : P.gold[1]);
    for (let y = NECK.top; y < NECK.bottom; y += 1) {
      const down = (y - NECK.top) / (NECK.bottom - NECK.top);
      const isBelly = down > 0.68;
      const isLine = isBelly && plate % 6 === 5;
      const color = isBelly ? toneAt(P.plaster, isLine ? 0.1 : 0.95 - down * 0.5, x, y, 0.3) : toneAt(SCALES, 0.92 - down * 0.85, x, y, 0.5);
      layer.dot(x, y, color);
    }
    [[2, 5], [7, 9], [4, 13]].forEach(([column, row]) => {
      if (plate === column || plate === column + 1) layer.dot(x, NECK.top + row, SCALES[plate === column ? 1 : 2]);
    });
  };
  const smoulderAs = (isFriend) => (layer, pose) => {
    for (let x = 0; x < 19; x += 1) neckColumn(layer, x, -x);
    const brush = brushOn(layer);
    // the horn behind the head, then the skull, the long snout and the jaw
    draw(brush, 4, 4, ['FF..........', 'fFF.........', '.fFFf.......', '..AffFf.....', '...AAffFf...', '.....AAffFf.', '.......AAffF', '.........AAf', '...........A']);
    const drop = pose.mouthOpen ? 2 : 0;
    layer.blob(31, 38 + drop, 11, 4.6, SCALES, -0.16);
    if (pose.mouthOpen) { layer.rect(27, 35, 16, 4, MOUTH); layer.rect(31, 37, 9, 2, P.orange[3]); layer.rect(33, 37, 4, 1, P.gold[4]); }
    layer.blob(22, 25, 12, 12, SCALES, 0.02);
    layer.blob(35, 29, 10.6, 7.6, SCALES, 0.05);
    layer.blob(41, 24.5, 3.4, 3, SCALES, 0.18);
    layer.rect(40, 24, 2, 2, SCALES[0]);
    layer.rect(26, 35, 18, 1, SCALES[0]);
    [28, 33, 38, 42].forEach((x) => { layer.rect(x, 36, 2, 1, WHITE); layer.rect(x, 37, 1, 1, P.white[2]); });
    // the eye: as large as the head of a child
    if (pose.eyesClosed || (isFriend && pose.smiling)) {
      layer.rect(22, 18, 9, 7, SCALES[2]);
      layer.rect(22, 23, 9, 1, SCALES[0]);
    } else {
      draw(brush, 22, 17, ['.kkkkkkk.', 'kYYYkYYyk', 'kYWYkkYyk', 'kYYkkkyyk', 'kYYkkkygk', 'kyYYkkygk', 'kyyykyggk', '.kkkkkkk.']);
      if (isFriend) layer.rect(22, 17, 9, 3, SCALES[2]);
      else draw(brush, 21, 15, ['ZZ.........', 'ZZZZZ......', '..ZZZZZZZ..']); // the angry brow
    }
    layer.rect(22, 16, 8, 1, isFriend ? SCALES[1] : SCALES[0]);
    [[14, 30], [17, 33], [13, 26], [31, 26], [34, 23]].forEach(([x, y]) => { layer.rect(x, y, 2, 1, SCALES[1]); layer.rect(x, y - 1, 1, 1, SCALES[4]); });
    if (isFriend) draw(brush, 13, 8, ['...wWWWWWw....', '..WWWWWWWWw...', '.WWbbbbbbWWw..', '.WWWWWWWWWWw..', '.wWWWWWWWWww..', '..WbbbbbbWw...', '.WWw..........', '.WWw..........', '.WWw..........', '.wbb..........', '..ww..........']); // a bath towel
    // the claw on the carpet
    const step = swingOf(pose);
    layer.blob(19 + step, 44.5, 9, 5.2, SCALES, -0.04);
    [27, 34, 41].forEach((x) => {
      layer.blob(x + step, 46, 3.6, 3.8, SCALES, 0.1);
      layer.rect(x + step - 4, 45, 1, 5, SCALES[0]);
      draw(brush, x + step + 1, 46, ['FF.', 'FFf', '.Ff', '.fA']);
    });
  };

  // ---- Colonel Bramble: round, red, white whiskers but no moustache, and the plan of the wall
  HATS.regularBramble = (brush) => {
    draw(brush, -3, -6, ['.......WW.........', '......WWWw........', '...KKKWWwKKKK.....', '..KjjjjwjjKKKKK...', '.KjjjKKKKKKyyKKKK.', 'KjjKKKKKKKyYYyKKKK', 'yyyyyyyyyyyyyyyyyy']);
    draw(brush, 0, 4, ['.WW........', 'WWW........', 'WWWw.......', 'wWWWw....w.', '.WWWWw..Ww.', '..wWWw..w..']);
    brush(9, 6, 2, 2, P.red[4]);
  };
  const uniform = (brush) => {
    draw(brush, -1, 10, ['yYy........yYy', 'gyg........gyg', 'g.g...WW...g.g']);
    [12, 14, 16].forEach((y) => { brush(4, y, 1, 1, P.gold[4]); brush(8, y, 1, 1, P.gold[4]); });
    draw(brush, 1, 13, ['b.r', 'y.y']);
  };
  // The plan has a place for each of the five pieces. What stands already is red. In the hall everybody looks to the left, so
  // the plan is drawn from right to left.
  const planOf = (pieces) => held(12, 4, [
    'nnnnnnnnnnnnnnnn', 'fFFFFFFFFFFFFFFf',
    ...['Rr', 'rR', 'Rr', 'rR', 'Rr'].map((brick) => `f${Array.from({ length: 5 }, (_, i) => (i >= 5 - pieces ? brick : 'AA')).join('F')}f`),
    'fFKKFKKFKKFFKKFf', 'fFFFFFFFFFFFFFFf', 'fFFKKKFKKKKFKKFf', 'fFFFFFFFFFFFFFFf', 'nnnnnnnnnnnnnnnn',
  ]);
  [0, 1, 2, 3, 4, 5].forEach((pieces) => { ITEMS[`regularPlan${pieces}`] = planOf(pieces); });

  // ---- Mrs. Thimblewick: small, bent, a cap with frills, all the keys and a bucket under every drop
  HATS.regularFrills = (brush) => {
    draw(brush, -2, -4, ['....WWWWWW....', '..WWWWWWWWWw..', '.WWWWWWWWWWWw.', '.WWpWWpWWpWWw.', 'wWwWwWwWwWwWwW', 'w.w.w.w.w.w.w.']);
    FACES.glasses(brush, {});
  };
  const keysAndShawl = (brush) => {
    draw(brush, 1, 10, ['QpQpQpQpQp', '.QpQpQpQp.', '...QpQp...']);
    brush(2, 16, 9, 1, P.stone[1]);
    [2, 9].forEach((x) => draw(brush, x, 17, ['yy', 'yy', 'y.', 'yy']));
  };
  ITEMS.regularBucket = held(12, 6, ['...c......', '..cb......', '..bb......', '..........', '..xxxxxx..', '.x......x.', 'SSSSSSSSSx', 'ScbcbbcbXx', '.SsssssxX.', '.SsssssxX.', '.XXXXXXXX.', '.SsssssxX.', '..SssssX..', '..XXXXXX..']);

  // ---- Grizel: the hat is crooked because somebody lives on it
  const crookedHat = (brush) => {
    brush(-3, 1, 18, 2, P.purple[1]);
    brush(-2, 1, 9, 1, P.purple[2]);
    brush(1, -3, 10, 4, P.purple[1]);
    brush(1, -3, 5, 4, P.purple[2]);
    brush(1, 0, 10, 1, P.gold[3]);
  };
  HATS.regularCatAsleep = (brush) => {
    crookedHat(brush);
    draw(brush, -3, -10, ['............o..o.', '....ooooo...oooo.', '..ooEooEooo.opop.', '.oaoEooEooooooooo', 'oaoooooooooookkok', 'oooooooooooooooIo', 'EooooaaEaaEaaooa.', '.EEEoooEooEooEE..']);
    draw(brush, 10, -17, ['WWWWW', '.W...', '..W..', '...W.', 'WWWWW']); // he looks to the left, so it is a Z in the hall
  };
  HATS.regularCatAwake = (brush) => {
    crookedHat(brush);
    draw(brush, -3, -16, ['.oo...........', 'oo...o....o...', 'o....oo..oo...', 'o....oooooo...', 'oo...YYoYYo...', '.o...YkoYko...', '.oo..ooIooo...', '..o..aooooE...', '..oo.oaaoo....', '..OooooaooE...', '...OooooaoE...', '....ooooooE...', '....oo.ooE....']);
  };
  const manyPockets = (brush) => { [[2, 12, 'l'], [7, 13, 'b'], [3, 18, 'r'], [8, 19, 'y']].forEach(([x, y, color]) => { brush(x, y, 2, 2, INK[color]); brush(x, y - 1, 2, 1, P.black[1]); }); };
  const wart = (brush) => { brush(9, 6, 2, 2, P.skin[2]); brush(10, 7, 1, 1, P.leaf[3]); };
  ITEMS.regularBroom = held(12, -3, ['.....nN', '.....nN', '....nN.', '....nN.', '....nN.', '...nN..', '...nN..', '...nN..', '...nN..', '..nN...', '..nN...', '..nN...', '..nN...', '.rrr...', '.yyy...', 'ygyyy..', 'ygygyy.', 'yygygyg', 'ygyygyg', 'gygygyg', 'g.gyg.g']);

  // ---- Baron Pennyfold: more coat than man
  const furCoat = (brush) => {
    draw(brush, -3, 9, [
      '..FFfFFFfFFFfFF...', '.FfFFfFFFfFFFfFA..', '.fFFfFFAFFfFFfFA..', '..dAfFFAAFFfAAe...', '.dDddFFAAFFdddDe..', '.ddDdFfAFFdDdddDe.', 'dDdddFFAfFddDddDe.', 'ddDddfFAFfdddDdDe.', 'dDdddFFAFFdDdddDe.', 'hhDddFfAfFddDdDhH.', '.dDddFFAFFdDddDe..', '.ddDdfFAFfddDdDe..', '.DDDDFFAFFDDDDee..', '.FFfFFfAFFfFFfFA..',
    ]);
    brush(6, 12, 1, 1, P.gold[4]);
  };
  HATS.regularTopHat = (brush, look) => {
    HATS.tall(brush, look);
    brush(6, 4, 4, 1, P.gold[3]); brush(6, 7, 4, 1, P.gold[3]); brush(6, 5, 1, 2, P.gold[3]); brush(10, 5, 1, 2, P.gold[3]);
    [8, 9, 10].forEach((y) => brush(10, y, 1, 1, P.gold[2]));
    brush(1, 5, 2, 4, P.grey[3]);
  };
  ITEMS.regularChart = held(13, 5, ['fFFFFFFFFF', 'fRfffffffF', 'fRRffffffF', 'AffRfffffF', 'AffRffRffF', 'AfffRRfRfF', 'AfffffffRF', 'AfKKKKKKKF', 'AAAAAAAAAf', '..nN......', '..nN......', '.nN.......']); // it goes up when he looks to the left

  // ---- Squeak: a mouse on a cushion on a stool, in a tea towel
  const squeak = (layer, pose) => {
    const brush = brushOn(layer);
    draw(brush, 13, 34, ['.QpppppppppppppppppQ.', 'QpIpppppppppppppppppQ', 'yQpppppppppppppppppQy', '.QQQQQQQQQQQQQQQQQQQ.', '..nnnnnnnnnnnnnnnnn..', '..NNNNNNNNNNNNNNNNm..', '...Nm...........Nm...', '...Nm...........Nm...', '...Nm...........Nm...', '...NmmmmmmmmmmmmNm...', '...Nm...........Nm...', '..Nm.............Nm..', '..Nm.............Nm..', '..Nm.............Nm..', '..Nm.............Nm..', '..mm.............mm..']);
    const hop = swingOf(pose) === 0 ? 0 : 1;
    const mouse = brushOn(layer, 0, -hop);
    draw(mouse, 11, 15, [
      '......IIp...pII.......', '.....IpppI.IpppI......', '.....Ippp2.2pppI......', '.....2pp33333pp2......', '......2333333332......', '......33k333k333......', '......33k333k33333....', '......2333333333pp....', '......W233333332......',
      '.....WWWrWWWrWW.......', '....WWWrWWWrWWWF......', '....rrrrrrrrrrrFFF....', 'I...WWWrWWWrWW33Ff....', '.I..WWWrWWWrWW.FFF....', '.II.rrrrrrrrrr.fFf....', '..IIWWWrWWWrWW........', '....WWWrWWWrWWW.......', '....rrrrrrrrrrr.......', '......pp...pp.........',
    ]);
    if (pose.eyesClosed) [19, 23].forEach((x) => { mouse(x, 20, 1, 1, P.grey[3]); mouse(x, 21, 1, 1, P.grey[1]); });
    if (pose.mouthOpen) mouse(24, 23, 2, 1, MOUTH);
  };

  // ---- Sir Button: he looks up at everybody, out of a helmet that belonged to a larger knight
  const sirButton = (layer, pose) => {
    const step = swingOf(pose);
    const brush = brushOn(layer);
    [[19 - step, 1], [25 + step, 2]].forEach(([x, tone]) => { layer.rect(x, 45, 3, 3, P.stone[tone + 1]); layer.rect(x, 48, 4, 2, P.stone[tone]); });
    draw(brush, 17, 39, ['.bBBBBBBB.', 'bbBBYBBBBC', 'bbBYYYBBBC', '.bBBYBBBC.', '.MMMMyMMM.', '.bbBBBBBC.', '..bb...BC.']);
    draw(brush, 15, 20, [
      '....rrr.......', '..rrrrrr......', '.rrR.rrrR.....', '.rR...rrR.....', 'rR....ssS.....', '....SSSSsss...', '...SWSSSssssx.', '..SWSSSsssssxx', '..SSSSsssssssx', '..SSkkkkkkkkkx', '..SkkhkkkhkkKx', '..SSkkkkkkkkkx', '..SSssssssssxx', '..SSs.x.x.x.xx', '..sSs.x.x.x.xx', '..ssssssssssx.', '...xxssssxxx..', '.....xxxx.....', '....SsssssS...',
    ]);
    [20, 24].forEach((x) => layer.rect(x, 30, 1, pose.eyesClosed ? 0 : 1, WHITE));
    if (pose.mouthOpen) layer.rect(21, 34, 5, 1, MOUTH);
    // the fork, and the lid of a pot
    draw(brush, 30, 22, ['S.S.S', 'S.S.S', 'S.S.S', 'SsSsS', '.sss.', '..s..', '..s..', '..s..', '..s..', '..s..', '..s..', '..s..', '..s..', '..s..', '..s..', '..s..', '..s..', '..s..', 'SSsS.', '.Ss..', '..s..', '..s..']);
    draw(brush, 9, 36, ['...gGG...', '..oOOOO..', '.oaoOOOE.', 'oaooOOOOE', 'ooooKKOOE', 'oOOOKKOOE', 'OOOOOOOEE', '.OOOOOEE.', '..EEEEE..']);
  };

  // ---- the grey cat, and what it puts down on the carpet
  const CAT_THINGS = {
    fish: ['....cc....', 'c..bbbbb..', 'cbbbcbbkb.', 'cbbbbbbbbb', 'c..bBBB...'],
    sausage: ['F.........', '.F.dd.....', '..dOoOd...', '..dOOOOdd.', '...dddOOOd', '......ddd.'],
    key: ['.yy.......', 'yGGy......', 'yGGyyyyyyy', '.yy..y.y.y'],
    ribbon: ['.RR...RR..', 'RrrR.RrrR.', '.RrrYrrR..', '..RrYyR...', '.Rr.g.rR..'],
    helmet: ['....rr....', '..SSSSss..', '.SSssssxx.', '.Ssssssxx.', 'SSSSSSsssx'],
    purse: ['...yy.....', '..dyyd....', '..dddD....', '.ddWdDD...', '.dddddDe..', '..DDDDe...'],
    kittens: ['.3..3o..o.', '.3333oooo.', '.k3k3okok.', 'KI3IKaIoIa', 'KKKKKaaaaa', 'kYkYKakaka', 'nnnnnnnnnn', 'mNnNmNnNmN', '.mmmmmmmm.'],
    button: ['...YYYy...', '..YyyyyG..', '..yGyGyG..', '..yyyyyG..', '...GGGG...'],
    cheese: ['......yyy.', '...yyyYYy.', 'yyyYYYYYyg', 'YYYgYYYYyg', 'YgYYYYgYyg', 'yyyyyyyygg'],
    letter: ['FFFFFFFFF.', 'FfFFFFFfF.', 'FFfFrFfFF.', 'FFFrRrFF..', 'FFFFrFF...'],
    slipper: ['..QQ......', '.QppQ.....', '.QppppI...', '.QpppppII.', '.qqqqqqqq.'],
  };
  const greyCat = (thing, isTailUp) => (layer, pose) => {
    const step = swingOf(pose);
    const brush = brushOn(layer);
    if (isTailUp) draw(brush, 6, 20, ['..332.', '.3322.', '.33...', '.33...', '.332..', '.332..', '.111..', '.332..', '.332..', '.111..', '..332.', '..332.', '..332.', '..3322', '...332', '...332', '....33']);
    else draw(brush, 1, 38, ['..........32', '.........332', '........332.', '........332.', '.......111..', '......332...', '.....332....', '....111.....', '..3332......', '3333332.....', '.2222.......']);
    [[13 - step, 1], [17 + step, 2], [23 - step, 1], [27 + step, 2]].forEach(([x, tone]) => { layer.rect(x, 43, 3, 7, P.grey[tone]); layer.rect(x, 48, 4, 2, P.grey[tone + 1]); });
    draw(brush, 11, 34, ['...33333333333......', '.33433343334333.....', '33333133313333333...', '33333133313333333...', '3333313331333333....', '2333333333333332....', '.22333333333322.....', '..222222222222......', '..22........22......']);
    const head = brushOn(layer, 0, isTailUp ? 0 : 2);
    draw(head, 22, 23, ['.3.......3..', '.33.....33..', '.3p3...3p3..', '.333333333..', '333313133333', '334333333333', '33LLk33LLk33', '33Lkk33Lkk33', '333333I33333', 'w33333I3333w', '.w333444333.', '..22344432..', '...222222...']);
    if (pose.eyesClosed) [24, 29].forEach((x) => { head(x, 29, 3, 2, P.grey[3]); head(x, 30, 3, 1, P.grey[1]); });
    if (pose.mouthOpen) head(27, 33, 2, 1, MOUTH);
    head(25, 36, 7, 1, P.red[2]);
    head(28, 37, 1, 1, P.gold[4]);
    draw(brush, 36, 50 - CAT_THINGS[thing].length, CAT_THINGS[thing]);
  };

  // ================================================================ who they are, and all that they say
  // from, every: the first day, and how many days lie between two visits. visits: name -> what is said.
  // counts: a yes to this visit is one step further (a coin for Odo, a piece of wall, a kindness to the mice, a meal).
  const ANSWERS = { coin: { yes: 'One coin', no: 'No coin' }, bet: { yes: 'I bet', no: 'I pass' }, tell: { yes: 'Tell it', no: 'Not now' }, ride: { yes: 'Ride!', no: 'Stay' } };
  const all = (visits, more) => Object.fromEntries(Object.entries(visits).map(([id, visit]) => [id, { ...more, ...visit }]));

  const advisor = {
    name: 'Ottoline Quill', voice: 'quill', tone: 2.6, rank: 'court', from: 2, every: 6,
    lookOf: () => ({ animal: ottoline }),
    visits: {
      hello: {
        words: 'I am Ottoline, your advisor. People ask, and you say yes or no. That is all. Do you understand?',
        thanks: 'That was a yes. You learn quickly, sir.', sorry: 'That was a no. Perfect! You can do it already.', answers: { yes: 'Yes', no: 'No' },
      },
      chair: {
        words: 'The seventh chair is empty. First we must be a village: forty happy people, and 200 gold for a gate. Do you want it?',
        thanks: 'Good. Then we begin small. We are good at small.', sorry: 'You think first. I write: he wants it, but he is polite.', answers: { yes: 'I want it', no: 'Not sure' },
      },
      price: {
        words: 'Nobody will tell you what comes of a yes, sir. Or of a no: that has its price, too. So listen well to what they say. Ready?',
        thanks: 'Then listen to the words, and then look at the face. In this order.', sorry: 'Good. Careful kings last longer. I have a list.', answers: { yes: 'Ready', no: 'Nearly' },
      },
      lamps: {
        words: 'The street lamps drink oil, sir. If we put them out, we save fifty coins, and people bump into each other.', answers: { yes: 'Put out', no: 'Keep' },
        thanks: 'Dark, then. The lady with the coin? Look at the coin, sir.', sorry: 'Light, then. Use it, sir: look closely at the coin of the lady.',
        news: { yes: 'Two neighbours bumped into each other in the dark. They are engaged now.', no: 'The street lamps stay. The moths send their thanks.' },
      },
      clerks: {
        words: 'I have served three kings, sir. The first one hated free days. My clerks ask for one.', answers: { yes: 'Free day', no: 'Work' },
        thanks: 'They have run already. Never feed a dragon twice, sir. He can count.', sorry: 'They sit down again. Feed a dragon, sir, and he comes back sooner.',
        news: { yes: 'The clerks had a free day. One of them has seen a tree.', no: 'The clerks have counted everything twice. It was the same both times.' },
      },
      curtains: {
        words: 'The second king left through that window, sir, down the curtains. A trader offers fifty coins for them.', answers: { yes: 'Sell them', no: 'Keep' },
        thanks: 'Sold. One man in a fur coat is honest, sir. I have checked twice.', sorry: 'I have them washed. The man in the fur coat pays, sir. It surprised me too.',
        news: { yes: 'The curtains are gone. The sun comes in now without asking.', no: 'The washed curtains are blue. Everybody had thought that they were grey.' },
      },
      bell: {
        words: 'The bell rings at five, sir. People get up, earn more, and say bad words about you. Shall it go on?', answers: { yes: 'Ring it', no: 'Let sleep' },
        thanks: 'Ding. The witch talks a lot, sir. Watch her cat instead.', sorry: 'Silence, then. The cat on the hat is silent too, sir. Watch it.',
        news: { yes: 'The bell rang at five. The baker thanked it, the poet did not.', no: 'The town slept until eight, and nobody knew what to do with so much face.' },
      },
      statue: {
        words: 'The third king built a statue of himself, sir. It is large, and children climb on it. Shall we melt it?', answers: { yes: 'Melt it', no: 'Leave it' },
        thanks: 'Sixty coins, sir. When Mrs. Thimblewick says it is nothing, buy a bucket.', sorry: 'It gets a new nose. When Mrs. Thimblewick says nothing, sir, I worry.',
        news: { yes: 'The third king is now a lot of door handles. Everybody shakes his hand.', no: 'Nine children sit on the third king. He has never been so popular.' },
      },
      line: {
        words: 'There is a line in my ledger that I never read out, sir. It says: one cushion, missing. Shall I read on?', answers: { yes: 'Read on', no: 'Not today' },
        thanks: 'It was I, sir. I took it. Now you know my only secret.', sorry: 'Thank you, sir. I have carried it for thirty years. I am used to it.',
        news: { yes: 'Ottoline read out one line, and then she needed a glass of water.', no: 'One line in the ledger was not read out. The ledger closed very softly.' },
      },
      cushion: {
        words: 'The cushion belongs to the seventh chair. I took it, so that nobody wrong could sit well. A new cover is twenty coins.', answers: { yes: 'Mend it', no: 'As it is' },
        thanks: 'Then it is yours, sir. When you sit there one day, it will know you.', sorry: 'Old, then, like me. It waits where it has always waited.',
        news: { yes: 'On a shelf lies a cushion with a new cover. On it stands: soon.', no: 'Ottoline has taken the old cushion home again, under her arm.' },
      },
      doors: {
        words: 'One coin more from every door, sir. They will pay. They will also talk.', answers: { yes: 'Take it', no: 'Leave them' },
        thanks: 'I have sent somebody with thick skin, sir. And a hat.', sorry: 'Then I burn the letters, sir. They were good letters.',
        news: { yes: 'Every door paid one coin. Two doors have pretended to be windows.', no: 'No new tax. The doors stand open, and it smells of cake.' },
      },
      fiddler: {
        words: 'A fiddler in the square costs thirty coins, sir. A quiet square costs nothing, and feels like it.', answers: { yes: 'Music', no: 'Quiet' },
        thanks: 'He knows three songs, sir. Two of them are the same.', sorry: 'Quiet, then. One can hear the money, if one likes that.',
        news: { yes: 'The fiddler played until dark. The guard was seen to turn around, twice.', no: 'It was so quiet in the square that a pigeon said sorry.' },
      },
      cake: {
        words: 'There is cake left from the feast, sir. We can sell it, or we can be loved.', answers: { yes: 'Sell it', no: 'Be loved' },
        thanks: 'Sold, sir. I have kept the crumbs. For the books.', sorry: 'Loved, then. It has cost some butter for the edges, sir.',
        news: { yes: 'The cake is sold. One piece had a tooth in it, and the buyer kept quiet.', no: 'Cake for everybody! There were songs about you, with your mouth full.' },
      },
    },
  };
  advisor.lessons = ['hello', 'chair', 'price'];
  advisor.story = ['lamps', 'clerks', 'curtains', 'bell', 'statue', 'line', 'cushion'];
  advisor.ever = ['doors', 'fiddler', 'cake'];

  const PERHAPS_BRIGHT = ['midnight', 'inn', 'you', 'stone'];
  const perhaps = {
    name: 'Madame Perhaps', voice: 'soraya', tone: -1.4, mark: 'coin1', from: 3, every: 6,
    lookOf: (visit) => (visit === 'supper' ? ['empty', perhapsAs('regularEmptyPurse')] : PERHAPS_BRIGHT.includes(visit) ? ['bright', perhapsAs('regularCoinBright')] : ['dull', perhapsAs('regularCoinDull')]),
    visits: all({
      midnight: {
        words: 'Thirty coins on the carpet, my dear king. My coin goes up, and it comes down at midnight. Double or nothing. Perhaps?',
        thanks: 'Up it goes! Do not wait for it. It hates that.', sorry: 'No? Then I play with the guard. He has such a nice helmet.',
      },
      brother: {
        words: 'My brother sells magic beans, my dear king. I have taste. Thirty coins, double or nothing?',
        thanks: 'How brave! I do like that in other people.', sorry: 'Perhaps you are wise. Perhaps you are only tired.',
      },
      inn: {
        words: 'I won an inn last night, my dear king. It has no roof, but what stars! Thirty coins, to celebrate?',
        thanks: 'Up! If it does not come down, we share the hole.', sorry: 'Then I celebrate with my inn. It has eleven beds, all of them wet.',
      },
      lost: {
        words: 'I have lost the inn again, my dear king. One feels so light! Thirty coins? Luck owes us something.',
        thanks: 'Luck never pays its debts, my dear, but it is good company.', sorry: 'You look like my mother when you do that.',
      },
      horse: {
        words: 'A king once bet his horse against me. He was a good walker. Forty coins, and you may blow on my coin?',
        thanks: 'Not so hard, my dear king! It is not soup.', sorry: 'Then keep your breath. One never knows.',
      },
      supper: {
        words: 'I played against myself last night, my dear king, and I lost everything. May I have some supper? No tricks.', answers: { yes: 'Sit down', no: 'No supper' },
        thanks: 'Soup. How restful. One always knows how it ends.', sorry: 'Of course. I would not have bet on it either.',
      },
      you: {
        words: 'You again, my dear king! Perhaps it was always going to be you. Forty coins, double or nothing?',
        thanks: 'Up, up, up! Look how well it flies today.', sorry: 'Perhaps next time. That is the best word I have.',
      },
      stone: {
        words: 'I have slept like a stone, my dear king. Thirty coins, and we both wake up rich. Perhaps?',
        thanks: 'There it goes! Hold your crown under it, if you like.', sorry: 'Then I go back to bed. It was a very good bed.',
      },
      fingers: {
        words: 'My fingers are so cold today, my dear king. Thirty coins would warm them. Double or nothing?',
        thanks: 'Oh, that is better already. For my fingers.', sorry: 'Then I put them in my pockets. There is room in there.',
      },
      nose: {
        words: 'Everybody at the inn has said no, my dear king. You have a finer nose than they have. Thirty coins?',
        thanks: 'I knew it! What a nose. One could hang a coat on it.', sorry: 'So you all have the same nose. How strange. A large family?',
      },
    }, { answers: ANSWERS.bet }),
    story: ['midnight', 'brother', 'inn', 'lost', 'horse', 'supper'], ever: ['you', 'stone', 'fingers', 'nose'],
  };

  const odoAge = (visit) => {
    if (['coin-1', 'coin-2', 'coin-3', 'again-small'].includes(visit)) return 'small';
    if (['coin-4', 'coin-5', 'again-tall'].includes(visit)) return 'tall';
    return ['coin-6', 'coin-7', 'again-man'].includes(visit) ? 'man' : 'miller';
  };
  const ODO_LOOKS = {
    small: { ...odoSmall, item: 'regularOdoCoin' }, tall: { ...odoTall, item: 'regularOdoPurse' }, man: { ...odoMan, item: 'regularOdoPurse' },
    miller: { build: 'round', hair: 'brown', top: 'green', legs: 'brown', apron: true, hat: 'regularOdo', front: flourDust, item: 'regularFlour' },
  };
  const ODO_VOICES = { small: { voice: 'child', tone: 0.6 }, tall: { voice: 'child', tone: -2.4 }, man: { voice: 'ben', tone: 2.6 }, miller: { voice: 'ben', tone: 1.2 } };
  const odo = {
    name: 'Odo Onecoin', voice: 'child', tone: 0.6, from: 2, every: 3,
    voiceOf: (visit) => ODO_VOICES[odoAge(visit)],
    // After a no his hands are empty.
    lookOf: (visit) => { const age = odoAge(visit); return visit.startsWith('again') ? [`${age}-sad`, { ...ODO_LOOKS[age], item: undefined }] : [age, ODO_LOOKS[age]]; },
    visits: {
      ...all({
        'coin-1': {
          words: 'Good day. I am Odo. May I have one coin, please? I do not know yet what it is for.',
          thanks: 'One! That is my first number.', sorry: 'All right. I was only asking. I think I asked well.',
        },
        'coin-2': {
          words: 'It is me, Odo. I have one coin. With one more I would have two. I have counted it twice.',
          thanks: 'Two! Now they can talk to each other at night.', sorry: 'Then it stays one. It is a good one.',
        },
        'coin-3': {
          words: 'When I jump, my two make a noise, Your Majesty. Three would be music. One coin, please?',
          thanks: 'Three! Listen! Jing, jing, and jing.', sorry: 'Then I sing the third one myself.',
        },
        'coin-4': {
          words: 'My trousers are too short now, and I have three. One coin, please. It is not for trousers.',
          thanks: 'Four! That is one for every corner of the bed.', sorry: 'I see. My knees are cold, but they understand.',
        },
        'coin-5': {
          words: 'I lent all four to a woman with ducks. She gave them back, and an egg. So people do that! One coin?',
          thanks: 'Five! I need my whole hand now.', sorry: 'Then I hold on to the four. And to the egg.',
        },
        'coin-6': {
          words: 'The cart is mine now, Your Majesty. The fourth wheel is not. One coin, as always?',
          thanks: 'Six. I drive around your castle first, so you can see it.', sorry: 'Then I drive on three. One just has to lean.',
        },
        'coin-7': {
          words: 'There is an old mill by the river. It costs all that I have, and one coin.',
          thanks: 'Seven. I know each of them by its face. Thank you.', sorry: 'It has waited for twenty years. It can wait for me, too.',
        },
        'again-small': {
          words: 'It is only me. I have not asked for days. That was hard. One coin, please?',
          thanks: 'I knew it! You were only thinking.', sorry: 'I will come again. I am not angry. I am only small.',
        },
        'again-tall': {
          words: 'I had said that I would not come back. Then my feet did it. One coin, Your Majesty?',
          thanks: 'Thank you. My feet were right. They often are.', sorry: 'Then I tell my feet. They will not like it.',
        },
        'again-man': {
          words: 'You said no, and I understood it well. Here I am again. One coin? I can also wait outside.',
          thanks: 'Thank you. I had practised for the other answer.', sorry: 'Good. A king who always says yes is only a door.',
        },
      }, { answers: ANSWERS.coin, counts: true }),
      flour: {
        words: 'You gave me seven, one by one. I have counted them back in sacks. This is the first flour of my mill.', answers: { yes: 'Well done', no: 'Keep it' },
        thanks: 'One, two, three... No. Today you count, Your Majesty.', sorry: 'Then it stands at your gate. I am good at coming back.',
        news: { yes: 'Odo the miller brought more bread than seven coins can buy.', no: 'At the gate stand seven sacks. On each of them is a number.' },
      },
      boy: {
        words: 'A small boy came to my mill. He asked for one coin, and he did not know what for. Will you give it to him with me?',
        answers: ANSWERS.coin, thanks: 'I held his cap for him while he jumped.', sorry: 'Then I give him mine. I know how it goes on.',
      },
      mice: {
        words: 'The mill turns so well that I am dizzy, Your Majesty. Will you take some flour before the mice do?', answers: { yes: 'Gladly', no: 'No, thanks' },
        thanks: 'Good. I tell the mice that you were faster.', sorry: 'Then the mice will have a birthday.',
        news: { yes: 'A cart of flour came from the mill, with a cap on top.', no: 'The mice at the mill had a very white party.' },
      },
      wheel: {
        words: 'My big wheel has lost two teeth, Your Majesty. Four logs? I pay in bread. You know that I count well.',
        thanks: 'It will bite again by Friday.', sorry: 'Then it eats soup for a while.',
      },
    },
  };

  const WALLS = {
    open: { words: '', sorry: null, news: 'The dragon has sneezed. The fence of the meadow is now in the next meadow.' },
    half: { words: 'A small wall tickles my chin. ', sorry: ['Ah... TCHOO! Oh. Your wall has caught most of it.', 'TCHOO! Now I have a brick in my nose.'], news: 'The dragon sneezed against the wall. Two roofs lost their hats, that was all.' },
    high: { words: 'I stand on my toes for this. ', sorry: ['Ah... tchoo. Oh. That was a small one, was it not?', 'Tchoo. It came back to me. How unpleasant!'], news: 'The dragon sneezed behind the wall. In the town a candle went out, and people clapped.' },
  };
  const HUNGER = {
    first: {
      words: 'I am Smoulder, and this is only my head. Seven loaves, please, or I sneeze.',
      thanks: 'Crunch. How kind! I will remember this door.', sorry: 'Ah... ah... TCHOO! Oh. Was that your fence?',
      news: 'The dragon ate seven loaves, and wrote down the address.',
    },
    more: {
      words: 'You were so kind that I ran. Forty coins and five loaves, or I sneeze.',
      thanks: 'You are my favourite window in the whole valley!', sorry: 'No? But you always... ah... TCHOO!',
      news: 'The dragon has told his stomach about you. Both are very happy.',
    },
    most: {
      words: 'I live nearer now, because of you. Eight loaves and thirty coins, or I sneeze.',
      thanks: 'I have already put a stone at your gate, to sit on.', sorry: 'You were so nice before! Ah... TCHOO!',
      news: 'The dragon has asked at what time there is breakfast.',
    },
    'no-1': {
      words: 'You said no. To me! I was too surprised to be angry. Seven loaves, or I sneeze.',
      thanks: 'There, you see? It did not hurt. It hurt the bread.', sorry: 'Again? Ah... TCHOO! Again.',
      news: 'The dragon went home full, and a little disappointed.',
    },
    'no-2': {
      words: 'Two noes. Only my mother does that. Seven loaves, or I sneeze?',
      thanks: 'Oh. I had hoped... never mind. Crunch.', sorry: 'Tchoo. My mother would like you.',
      news: 'The dragon took the bread. He looked as if he had won, and not liked it.',
    },
  };
  const hungryVisits = Object.fromEntries(Object.entries(WALLS).flatMap(([wall, { words, sorry, news }]) => (
    Object.entries(HUNGER).map(([mood, visit], i) => [`${mood}-${wall}`, {
      words: `Little king. ${words}${visit.words}`, thanks: visit.thanks, sorry: sorry ? sorry[i % sorry.length] : visit.sorry,
      news: { yes: visit.news, no: news }, answers: { yes: 'Feed him', no: 'Bless you' }, counts: true, isHungry: true,
    }]))));
  const wallNow = ({ yeses }) => (yeses >= WALL_PIECES ? 'high' : yeses >= 2 ? 'half' : 'open');
  const NOES_FOR_RESPECT = 3;
  const smoulder = {
    name: 'Smoulder', voice: 'giant', tone: -2.4, mark: 'whoosh', from: 8,
    every: (self) => (self.seen.includes('respect') ? 7 : self.said ? 3 : 6),
    lookOf: (visit) => (hungryVisits[visit] ? ['hungry', { animal: smoulderAs(false) }] : ['friend', { animal: smoulderAs(true) }]),
    visits: {
      ...hungryVisits,
      respect: {
        words: 'Little king. Three noes. I have thought about it in my cave. You are not afraid. May I warm your baths?', answers: { yes: 'Warm them', no: 'No, thanks' },
        thanks: 'I will only breathe. I have talked to my nose.', sorry: 'Four noes! What a king. I shall ask again about something else.',
      },
      oven: {
        words: 'Little king. Your baker is cold in the morning. I could lie next to his oven. I AM an oven.',
        thanks: 'Tell him to knock before he puts something in.', sorry: 'Then I keep my warm belly to myself.',
      },
      owls: {
        words: 'Little king. Something moves in my left ear. I think it is a family of owls. May they stay? They need a shelf.', answers: { yes: 'They stay', no: 'No owls' },
        thanks: 'Hush. They are asleep. I have been whispering since Monday.', sorry: 'Then I will tilt my head. Very slowly.',
      },
      bed: {
        words: 'Little king. Your wall is exactly as long as I am. May I sleep on it? I am also a good roof.', answers: { yes: 'Sleep well', no: 'Not on it' },
        thanks: 'It fits! Who has measured me?', sorry: 'Then I sleep next to it, and look at it.',
        news: { yes: 'A dragon sleeps on the wall. Three people moved in, because nobody robs such a town.', no: 'The dragon sleeps next to the wall. In his sleep he pats it.' },
      },
      washing: {
        words: 'Little king. The washing of your town will not dry. I could sigh at it, for three loaves.',
        thanks: 'Everybody hold on to your socks!', sorry: 'Then they wear it wet. It is good for the skin, my skin says.',
      },
      toast: {
        words: 'Little king. I can make a whole street of toast at once. I need four loaves, and somebody brave with butter.', answers: { yes: 'Toast!', no: 'No toast' },
        thanks: 'On three! One... oh. It is ready.', sorry: 'Pity. I had already cleaned the front teeth.',
      },
      cake: {
        words: 'Little king. The oldest woman in town has a birthday. May I light her candles? From here?', answers: { yes: 'Light them', no: 'Too far' },
        thanks: 'Phew. All ninety. And the curtain, I am sorry.', sorry: 'Then I sing. That is louder than fire.',
        news: { yes: 'Ninety candles burned at once. The oldest woman wished for the same again.', no: 'A dragon sang for a birthday. The windows still hum.' },
      },
    },
    choose(self, others) {
      if (self.seen.includes('respect')) {
        const wall = others.bramble?.yeses >= WALL_PIECES ? ['bed'] : [];
        return nextOf(self, [...wall, 'oven', 'owls'], ['washing', 'toast', 'cake']);
      }
      if (self.noes >= NOES_FOR_RESPECT) return 'respect';
      const mood = self.noes > 0 ? `no-${self.noes}` : self.yeses === 0 ? 'first' : self.yeses % 2 === 1 ? 'more' : 'most';
      return `${mood}-${wallNow(others.bramble ?? { yeses: 0 })}`;
    },
  };

  const WALL_PIECES = 5;
  const bramble = {
    name: 'Colonel Bramble', voice: 'basil', tone: -2.2, rank: 'court', mark: 'stamp', from: 7, every: 6,
    // The plan shows how much of the wall stands. "again" is asked for any of the pieces, so its plan is rolled out to the first.
    lookOf(visit) {
      const pieces = visit === 'again' ? 'again' : Number(visit) ? Number(visit) - 1 : WALL_PIECES;
      return [String(pieces), { build: 'round', hair: 'white', top: 'red', legs: 'white', hat: 'regularBramble', front: uniform, item: `regularPlan${pieces === 'again' ? 1 : pieces}` }];
    },
    visits: {
      ...all({
        1: {
          words: 'Sire! Colonel Bramble! Every dragon wants a door, so we give him a wall! Five pieces. Six logs for the first?',
          thanks: 'Sire! I shall build it where a wall should be! In front!', sorry: 'Sire! Then I draw it bigger! That helps with kings!',
        },
        2: {
          words: 'Sire! The first piece stands! Nobody has walked around it yet, except everybody! Six logs for the second?',
          thanks: 'Sire! Two pieces! That is nearly a corner!', sorry: 'Sire! One piece of wall is a very thin house!',
        },
        3: {
          words: 'Sire! The wall is long enough to hide a colonel! I have tested it for two days! Six logs for the third?',
          thanks: 'Sire! Now it can hide my horse, too!', sorry: 'Sire! Then my horse stays visible! He is shy!',
        },
        4: {
          words: 'Sire! I am standing inside, and I have forgotten the door! Six logs for the fourth piece? With a door?',
          thanks: 'Sire! I came here by ladder! I shall go home like a man!', sorry: 'Sire! Then throw me my supper over it!',
        },
        5: {
          words: 'Sire! The last piece! After that he can sneeze until he is blue! Six logs, and I stop shouting! Nearly!',
          thanks: 'Sire! I am not crying! That is dust! Old, brave dust!', sorry: 'Sire! A wall with a hole is called a gate!',
        },
        again: {
          words: 'Sire! You said no! I have saluted and waited! The wall has a hole where you said no! Six logs?',
          thanks: 'Sire! I had already told the wall that you are a good man!', sorry: 'Sire! I put a chair in the hole! And on the chair, myself!',
        },
      }, { answers: { yes: 'Build it', no: 'No wall' }, counts: true }),
      parade: {
        words: 'Sire! The wall is ready! My soldiers want to walk along it with a drum! Four loaves for them? For both of them!',
        thanks: 'Sire! Left! Right! The other left!', sorry: 'Sire! Then they walk without a drum and say boom!',
      },
      sleeper: {
        words: 'Sire! The enemy sleeps on my wall! He snores! I have brought him a blanket! Is that treason?', answers: { yes: 'It is not', no: 'A little' },
        thanks: 'Sire! Good! He likes the blue one!', sorry: 'Sire! I shall arrest myself! After I have covered his feet!',
        news: { yes: 'The colonel walks around the wall on tiptoe and shouts very quietly.', no: 'The colonel has locked himself up for an hour. He was very strict.' },
      },
      moss: {
        words: 'Sire! Moss is attacking the wall from the north! It is slow, but it never sleeps! Three logs for a ladder?',
        thanks: 'Sire! I shall look it in the eye! Where is its eye?', sorry: 'Sire! Then we lose! In about forty years!',
      },
      flag: {
        words: 'Sire! A wall without a flag is a fence! Twenty coins for some cloth?',
        thanks: 'Sire! It will wave! Even without wind! I pull a string!', sorry: 'Sire! I have hung up my shirt! It is only half a flag!',
      },
      goats: {
        words: 'Sire! Eleven goats are standing on my wall! They do not salute! But they give milk! May they stay?', answers: { yes: 'They stay', no: 'Goats down' },
        thanks: 'Sire! The oldest one is a corporal now!', sorry: 'Sire! They went! One of them ate the order first!',
        news: { yes: 'There is goat cheese from the wall. It tastes of duty.', no: 'The goats have left the wall in a perfect line. The colonel was moved.' },
      },
    },
    choose(self, others) {
      if (self.yeses < WALL_PIECES) return !self.said && self.seen.length > 0 && self.seen.at(-1) !== 'again' ? 'again' : String(self.yeses + 1);
      const isFriend = others.smoulder?.seen.includes('bed');
      return nextOf(self, ['parade', ...(isFriend ? ['sleeper'] : [])], ['moss', 'flag', 'goats']);
    },
  };

  const thimblewick = {
    name: 'Mrs. Thimblewick', voice: 'tilda', tone: 1.4, mark: 'pouch', from: 3, every: 6,
    lookOf: () => ({ build: 'old', hair: 'grey', style: 'bun', top: 'leaf', skirt: true, apron: true, hat: 'regularFrills', front: keysAndShawl, item: 'regularBucket' }),
    visits: all({
      gutter: {
        words: 'Do not get up, Your Majesty. The gutter drips a little. It is nothing, really. Four logs, perhaps?',
        thanks: 'Too kind! I tell my husband that he can come down.', sorry: 'Of course. My husband is up there and holds it.',
      },
      step: {
        words: 'Do not get up, Your Majesty. The third step squeaks. My husband likes the tune. It can wait. Or five logs?',
        thanks: 'A quiet step! He will have to whistle now.', sorry: 'He will be so glad. He dances on it.',
        news: { yes: 'The third step does not squeak any more. Nobody had asked it.', no: 'The third step squeaks. In the evening somebody dances on it.' },
      },
      crack: {
        words: 'Do not get up. There is a crack over the kitchen. My husband holds it up. It is nothing, really. Five logs?',
        thanks: 'He may put his arms down! He has missed his nose.', sorry: 'Then I bring him a chair. To stand on.',
      },
      moth: {
        words: 'Do not get up. A moth lives in the blue curtain. Only one, and she is old. It can wait. A new one is thirty coins.',
        thanks: 'A new curtain! And the moth? I take her home.', sorry: 'I tell her. She has just sat down.',
        news: { yes: 'There is a new blue curtain. The moth looks at it with interest.', no: 'The old moth in the curtain has turned over and sleeps on.' },
      },
      pipe: {
        words: 'Do not get up. My husband has his thumb in a pipe. Since Tuesday. It is nothing, really. Twenty coins?',
        thanks: 'He can wave again! He was always a great one for waving.', sorry: 'As you wish. He has got another thumb.',
      },
      holiday: {
        words: 'Do not get up. My husband has held something for three years. May he let go for a day? He says that it can wait.', answers: { yes: 'Let go', no: 'Hold on' },
        thanks: 'He asks what one does with hands, all day.', sorry: 'He says that he was only asking. He is a good holder.',
        news: { yes: 'Mr. Thimblewick lay in the grass all day. He held a flower, out of habit.', no: 'Mr. Thimblewick holds on. He hums while he does it.' },
      },
      chimney: {
        words: 'Do not get up. The chimney says hm. It is nothing, really. Only the stork has moved out. Four logs?',
        thanks: 'I send my husband in. From above, he likes the view.', sorry: 'Then I close the kitchen door. And the window. And my eyes.',
      },
      paint: {
        words: 'Do not get up. The paint on the back door is tired. So am I. It can wait. Or thirty coins for a new green?',
        thanks: 'Green! Do not lean on it before Sunday.', sorry: 'Good. The old green and I know each other.',
        news: { yes: 'The back door is green. So is the back of the guard.', no: 'The paint on the back door rests. It has earned it.' },
      },
      stairs: {
        words: 'Do not get up. One stair in the tower is gone. It is nothing, really, there are ninety others. Five logs?',
        thanks: 'My husband can stop being a stair, then.', sorry: 'I hang a note there. Below it, I am afraid.',
      },
      clock: {
        words: 'Do not get up. The hall clock is four minutes late, and nobody runs any more. It can wait. Or thirty coins?',
        thanks: 'Tick, tock, on time! Now we must all hurry.', sorry: 'Four minutes, every day. I use mine for tea.',
        news: { yes: 'The clock is right again. The whole castle is out of breath.', no: 'The clock is still four minutes late. They were lovely minutes.' },
      },
    }, { answers: { yes: 'Repair it', no: 'Leave it' } }),
    story: ['gutter', 'step', 'crack', 'moth', 'pipe', 'holiday'], ever: ['chimney', 'paint', 'stairs', 'clock'],
  };

  const CAT_SLEEPS = ['wheat', 'trees', 'love', 'cushion', 'rain', 'money'];
  const grizel = {
    name: 'Grizel', voice: 'witch', tone: -1.6, mark: 'cat-ask', from: 6, every: 6,
    lookOf(visit) {
      const isAsleep = CAT_SLEEPS.includes(visit);
      return [isAsleep ? 'asleep' : 'awake', { skin: 'tan', hair: 'grey', style: 'long', top: 'black', skirt: true, hat: isAsleep ? 'regularCatAsleep' : 'regularCatAwake', face: wart, front: manyPockets, item: 'regularBroom' }];
    },
    visits: all({
      wheat: {
        words: 'Grizel. Magic by the night, thirty coins, no money back. Your wheat is short. I can talk to it. Well?',
        thanks: 'Paid is paid. Do not look out of the window before six.', sorry: 'Short wheat, then. Good for short people.',
      },
      hens: {
        words: 'Golden eggs, king. Thirty coins, no money back. I have done it with a duck before. The duck is fine.',
        thanks: 'Paid is paid. Tell the hens to think of something yellow.', sorry: 'Then they lay what they always lay. How dull for them.',
      },
      summer: {
        words: 'A warm night in the cold, king. Thirty coins, no money back. It stops when I get bored.',
        thanks: 'Paid is paid. Put the butter in the well.', sorry: 'Then wear two hats. I do not sell hats.',
      },
      trees: {
        words: 'Your wood pile is small, king. Thirty coins, and it grows. Do not ask how the trees got here. They walked.',
        thanks: 'Paid is paid. Leave the gate open, they hate to knock.', sorry: 'Then the trees stay in bed.',
      },
      love: {
        words: 'Six people in this town are in love and say nothing. I cannot sleep for it. Thirty coins, and they talk.',
        thanks: 'Paid is paid. Buy rice.', sorry: 'Then they go on looking at their shoes.',
      },
      cushion: {
        words: 'I say it once, king. The cat makes the magic. I make the hat. He wants a cushion of his own. Twenty coins?', answers: { yes: 'He gets it', no: 'No cushion' },
        thanks: 'He says nothing. For him that is a speech.', sorry: 'He has heard it. I would not drink milk this week.',
      },
      rain: {
        words: 'Rain on the fields, king, and not on the people. Thirty coins, no money back. We are very exact now.',
        thanks: 'Paid is paid. Stand still at noon, to be safe.', sorry: 'Then it rains like everywhere. On hats.',
      },
      money: {
        words: 'I can talk to your coins, king. They are lonely. Five of them come with me, and they bring friends.',
        thanks: 'Paid is paid. Leave the chest open a little.', sorry: 'Then they stay lonely. One hears it when you walk.',
      },
      tired: {
        words: 'Thirty coins, king, and tomorrow nobody in the town is tired. No money back. What can go wrong?',
        thanks: 'Paid is paid. Hide the drums.', sorry: 'Then yawn on. You do it well.',
      },
      carpet: {
        words: 'A flying carpet, king. Thirty coins, no money back. It is your own one. I only tell it that it can.',
        thanks: 'Paid is paid. Take your shoes off it, quickly.', sorry: 'Then it goes on lying there. It could have been somebody.',
      },
    }, { answers: { yes: 'Do it', no: 'No magic' } }),
    story: ['wheat', 'hens', 'summer', 'trees', 'love', 'cushion'], ever: ['rain', 'money', 'tired', 'carpet'],
  };

  const AWAY_AFTER = 2; // noes in a row
  const pennyfold = {
    name: 'Baron Pennyfold', voice: 'ambrose', tone: 2.4, rank: 'noble', mark: 'pouch', from: 5,
    every: (self) => (self.noes >= AWAY_AFTER ? 24 : 6),
    lookOf: () => ({ build: 'round', skin: 'light', hair: 'grey', top: 'brown', legs: 'black', hat: 'regularTopHat', front: furCoat, item: 'regularChart' }),
    visits: all({
      umbrellas: {
        words: 'Baron Pennyfold, Majesty! Umbrellas for sheep! Thirty coins, and in four days you get them back, and half on top!',
        thanks: 'Splendid! Four days, Majesty. I have made a knot in a sheep.', sorry: 'I understand. It is the coat. It is always the coat.',
      },
      fog: {
        words: 'Second-hand fog, Majesty! In the mountains they pay for it! Forty coins, four days, and half on top!',
        thanks: 'I have three bottles already! Or are they empty? No, no. Fog.', sorry: 'Then it lies about in your valley, for nothing!',
      },
      boots: {
        words: 'A shop for left boots only, Majesty! Pirates will weep! Eight logs for the shelves, four days, and half on top!',
        thanks: 'And the right boots go to the other pirates!', sorry: 'A pity. So many legs, so little courage.',
      },
      lake: {
        words: 'The coat was my mother\'s, Majesty. People see it and hold their purses. Forty coins for a lake on wheels?',
        thanks: 'You looked at me, and not at the coat. Four days, and half on top.', sorry: 'She would have said no as well. A clever woman.',
      },
      toast: {
        words: 'Bread, Majesty, but baked TWICE! I tremble when I say it! Six loaves, four days, and half on top!',
        thanks: 'They will ask who thought of it. I shall say: we!', sorry: 'One day somebody will do it, Majesty, and I shall chew quietly.',
      },
      pockets: {
        words: 'I have counted my friends, Majesty. One. He sits before me. Fifty coins for our greatest idea: holes that hold things!',
        thanks: 'I call them pockets! Four days, and half on top, my friend!', sorry: 'Then I carry it all in my arms, as before.',
      },
      back: {
        words: 'The neighbours laughed at me, Majesty, and then they were rich. I have missed your honest no. Forty coins?', answers: { yes: 'Welcome', no: 'Still no' },
        thanks: 'Four days, and half on top! Oh, it is good to be home.', sorry: 'Ha! There it is. Then I go back to the rich ones.',
      },
      ice: {
        words: 'Ice for the winter, Majesty! In winter nobody thinks of it! Forty coins, four days, you know the rest!',
        thanks: 'I run! It is already getting smaller!', sorry: 'Then I must drink it. Slowly.',
      },
      snails: {
        words: 'Slower snails, Majesty! For people who find a snail too wild! Thirty coins, four days, half on top!',
        thanks: 'They have started! Nearly!', sorry: 'I tell them. By the time they hear it, it is autumn.',
      },
      apples: {
        words: 'Wooden apples, Majesty! They never go bad! Eight logs, four days, half on top!',
        thanks: 'You have bite, Majesty! The apples will need it.', sorry: 'Then the world goes on with soft apples.',
      },
    }, { answers: { yes: 'I invest', no: 'No, baron' } }),
    choose(self) {
      return self.noes >= AWAY_AFTER ? 'back' : nextOf(self, ['umbrellas', 'fog', 'boots', 'lake', 'toast', 'pockets'], ['ice', 'snails', 'apples']);
    },
  };

  const KINDNESSES = 3; // so many yeses, then the mice pay
  const squeaky = {
    name: 'Ambassador Squeak', voice: 'mouse', tone: -1.5, rank: 'noble', mark: 'fanfare', from: 5, every: 6,
    lookOf: () => ({ animal: squeak }),
    visits: {
      ...all({
        crumb: {
          words: 'Big king! Squeak, Ambassador of the Mice! Our nation asks you for one crumb. We have brought a cart for it.',
          thanks: 'The nation bows! You cannot see it. It is very low.', sorry: 'The nation has heard you. The nation is under your chair.',
        },
        hole: {
          words: 'Big king! The Mice ask for a door in the east wall. So high. No, lower. Lower. Too low!',
          thanks: 'We shall knock! Please listen very hard.', sorry: 'Then we shall not use the door that is not there!',
        },
        cheese: {
          words: 'Big king! Our queen is ill. She can only eat the yellow cheese. The big one. On the left. We did not look.',
          thanks: 'She sits up already! She asks if there is more of her illness.', sorry: 'We shall tell her that you wept.',
        },
        candle: {
          words: 'Big king! There is no sun under the floor. The Mice ask for the end of one candle.',
          thanks: 'So this is what my wife looks like!', sorry: 'Then we go on meeting each other with the nose.',
        },
        wool: {
          words: 'Big king! The Mice are building a bridge over the kitchen. One ball of wool, please, and nobody looks up.',
          thanks: 'You shall cut the ribbon! It is one hair.', sorry: 'We know where there is wool. You are wearing it.',
        },
        peace: {
          words: 'Big king! The cat and the Mice want to talk about peace. We need a small table, and a very long one between us.',
          thanks: 'History, big king! I have put on the clean tea towel!', sorry: 'Then it is war. After breakfast.',
        },
        roof: {
          words: 'Big king! The highest tower of the Mice needs a roof. We ask for one button. A flat one.',
          thanks: 'Eight of us can stand under it! It was measured in the rain!', sorry: 'We have seen your coat, big king. We say no more.',
        },
        wedding: {
          words: 'Big king! There is a wedding under the stairs. We ask for one piece of sugar. She is a very sweet bride.',
          thanks: 'You are invited! Please send only a finger.', sorry: 'Then we give her a poem. She will bite me.',
        },
      }, { answers: { yes: 'Granted', no: 'No' }, counts: true }),
      gold: {
        words: 'Big king! The Mice never forget. We have gone through the walls of three old kings for you. Please lift your feet!', answers: { yes: 'Thanks', no: 'No need' },
        thanks: 'Roll it in! Mind the ambassador! MIND THE AMBASSADOR!', sorry: 'You do not want it? We had to push it for a week!',
        news: { yes: 'Four hundred mice rolled gold over the carpet. It sounded like small rain.', no: 'The mice rolled the gold home again. At night one hears them sigh.' },
      },
      grain: {
        words: 'Big king! You were kind again, so the nation has carried all night. It is grain. Please do not ask whose.', answers: { yes: 'Thanks', no: 'Whose?' },
        thanks: 'It was nobody\'s, big king! It was in a dark place!', sorry: 'You have asked! Now it must all go back!',
        news: { yes: 'The store is fuller than last night, and it is swept.', no: 'The mice brought the grain back to the neighbours. They were not thanked.' },
      },
      toes: {
        words: 'Big king! Our clerk has counted your kindness on all his toes. This is the answer. Please open your hands.', answers: { yes: 'Thanks', no: 'No need' },
        thanks: 'The debt is paid! We begin a new one at once!', sorry: 'Then he must count all his toes back.',
        news: { yes: 'The mice have paid again. The clerk has put his shoes back on.', no: 'The clerk of the mice sits there without shoes, and he is offended.' },
      },
    },
    choose(self) {
      if (self.yeses >= KINDNESSES) return nextOf(self, ['gold', 'grain'], ['toes']);
      return nextOf(self, ['crumb', 'hole', 'cheese', 'candle', 'wool', 'peace'], ['roof', 'wedding', 'candle']);
    },
  };

  const JOURNEYS = ['giant', 'dragon', 'sea', 'princess'];
  const HOMECOMINGS = ['tells-goose', 'teapot', 'tells-pond', 'bucket']; // every second one brings something, and so it goes on
  const button = {
    name: 'Sir Button', voice: 'bear', tone: 0.5, rank: 'court', mark: 'armour', from: 4, every: 6,
    lookOf: () => ({ animal: sirButton }),
    visits: {
      ...all({
        giant: {
          words: 'HO, my king! Sir Button rides at dawn! I need four loaves, and somebody who lifts me onto the horse!',
          thanks: 'Farewell! Do not weep! I can hear that you do not weep!', sorry: 'Then I guard the pantry! No crumb shall pass! Some crumbs!',
        },
        dragon: {
          words: 'HO, my king! A dragon as big as two hills has asked for me! By name! Four loaves, and I go to him!',
          thanks: 'If I am not back on Friday, I come on Saturday!', sorry: 'He will be so sad! I go and guard the sausages!',
        },
        sea: {
          words: 'HO, my king! There is a sea that nobody has crossed on foot! I have long boots! Long for me! Four loaves?',
          thanks: 'I bring you the other side of it! Or a part!', sorry: 'Then the sea may sleep in peace! To the pantry!',
        },
        princess: {
          words: 'HO, my king! A princess sits in a tower! She writes that she likes it there! I save her all the same! Four loaves?',
          thanks: 'Hold on, fair lady! She holds on! To the door!', sorry: 'Lucky lady! To the pantry! The cheese needs me!',
        },
        fork: {
          words: 'HO, my king! My sword is bored! Do not tell it that it is a fork! Four loaves for the road?',
          thanks: 'Did you hear, my sword? We ride! It trembles!', sorry: 'Then it guards the pantry with me! It feels at home there!',
        },
        north: {
          words: 'HO, my king! The north is gone! I have looked for it all morning! Four loaves, and I bring it back!',
          thanks: 'I begin in the south! Nobody ever looks there!', sorry: 'Then you must do without! I shall look in the pantry!',
        },
      }, { answers: ANSWERS.ride }),
      'tells-goose': {
        words: 'HO, my king! I fought a giant for nine hours! He had feathers and he said honk! Shall I tell it, over some bread?', answers: ANSWERS.tell,
        thanks: 'It was dark! It was noon! It was BOTH!', sorry: 'Then only I know how great I was! It is lonely!',
      },
      teapot: {
        words: 'HO, my king! I won a castle with forty towers! I could only carry the teapot! There is something in it!', answers: { yes: 'Open it', no: 'Your tea' },
        thanks: 'Gold! I thought it was a heavy tea!', sorry: 'Then I drink from it like a duke! Ow! There are coins in it!',
        news: { yes: 'The teapot of Sir Button was full of gold. Nobody asked about the forty towers.', no: 'Sir Button has given the teapot to his horse.' },
      },
      'tells-pond': {
        words: 'HO, my king! The sea was as wide as the sky! Fools call it the duck pond! Shall I tell it, over some bread?', answers: ANSWERS.tell,
        thanks: 'You must all row, or it is not true!', sorry: 'Then I tell it to my boots! They were there! They are still there!',
      },
      bucket: {
        words: 'HO, my king! She saved ME! From a bucket! She sends you wood, and she has laughed nine times! I counted!', answers: { yes: 'Well done', no: 'Send back' },
        thanks: 'I shall save her again on Sunday! She asked for it!', sorry: 'All of it? Back up the tower? HO! Ho. Oh.',
        news: { yes: 'A cart of wood came from a princess. On it stood: he is very funny.', no: 'Sir Button carried the wood back, one log a day.' },
      },
      'tells-bush': {
        words: 'HO, my king! A hundred robbers in one bush! They flew off like sparrows! Shall I tell it, over some bread?', answers: ANSWERS.tell,
        thanks: 'I begin with my birth! It was a stormy night!', sorry: 'Then the robbers have escaped twice!',
      },
      sock: {
        words: 'HO, my king! I have found a treasure as heavy as a horse! It is in my sock! Do you want to see it?', answers: { yes: 'Show me', no: 'Please no' },
        thanks: 'There! And the bread is warm from my foot!', sorry: 'Then I keep walking on it! It hurts like glory!',
        news: { yes: 'There was gold in the sock of Sir Button. It has been washed twice.', no: 'Sir Button walks through the castle and jingles on the left side.' },
      },
    },
    // Whoever left with a yes comes back and tells. The homecomings take turns for ever.
    choose(self) {
      const isAway = self.said && self.seen.length > 0 && button.visits[self.seen.at(-1)].answers === ANSWERS.ride;
      if (!isAway) return nextOf(self, JOURNEYS, ['fork', 'north']);
      return HOMECOMINGS.find((visit) => !self.seen.includes(visit)) ?? oldestOf(self, ['tells-bush', 'sock']);
    },
  };

  const TAIL_UP = ['fish', 'key', 'helmet', 'kittens', 'button', 'cheese'];
  const TAKE_IT = { yes: 'Take it', no: 'Shoo' };
  const cat = {
    name: 'The Grey Cat', voice: 'cat', tone: -1.2, from: 4, every: 6,
    lookOf: (visit) => [visit, { animal: greyCat(visit, TAIL_UP.includes(visit)) }],
    visits: all({
      fish: {
        words: '... (The cat puts something on the carpet. It is a fish.)',
        thanks: '... (It looks at you as if you were slow, but not hopeless.)', sorry: '... (It eats the fish itself, and looks at you all the time.)',
        news: { yes: 'The kitchen says that the fish of the cat was better than the one of the cook.', no: 'On the carpet lies a very clean bone.' },
      },
      sausage: {
        words: '... (The cat brings a sausage. It is a very good one, with a string.)',
        thanks: '... (It is gone before you can say thank you.)', sorry: '... (It shrugs. You did not know that cats can do that.)',
      },
      key: {
        words: '... (The cat puts a key on your left foot. Then it yawns.)',
        thanks: '... (It walks to a small door that nobody has ever seen.)', sorry: '... (It puts the key under the carpet, and sits on it.)',
        news: { yes: 'Behind the small door stood a chest, and on the chest lay cat hair.', no: 'There is a hard place under the carpet. It has the shape of a key.' },
      },
      ribbon: {
        words: '... (The cat pushes a red ribbon over to you. It would suit you.)',
        thanks: '... (It looks to the door, and then it is somewhere else.)', sorry: '... (It leaves the ribbon with the guard. He likes it.)',
      },
      helmet: {
        words: '... (The cat lies down in the helmet of the guard. It seems to ask something.)', answers: { yes: 'Stay there', no: 'Out of it' },
        thanks: '... (It turns around three times. The helmet is full now.)', sorry: '... (It gets out so slowly that everybody is ashamed.)',
        news: { yes: 'The guard goes without a helmet, and on tiptoe.', no: 'The helmet is empty. The guard says that it feels cold now.' },
      },
      purse: {
        words: '... (The cat puts a purse on the carpet, and sits down behind the curtain.)',
        thanks: '... (You can still see its feet under the curtain.)', sorry: '... (One paw comes out and takes the purse back.)',
      },
      kittens: {
        words: '... (The cat has brought four kittens. It looks at them, and then at your cushion.)', answers: { yes: 'Make room', no: 'No room' },
        thanks: '... (One of them is asleep in your sleeve already.)', sorry: '... (It counts them, takes the smallest one, and goes.)',
      },
      button: {
        words: '... (The cat drops a gold button. It is still warm.)',
        thanks: '... (It sits down next to you, and not on you. That is a lot.)', sorry: '... (It plays with the button all day, under your bed, all night.)',
        news: { yes: 'The gold button has found a place in the chest.', no: 'Something small rolled around under the bed of the king all night.' },
      },
      cheese: {
        words: '... (The cat comes in backwards. It pulls a whole cheese.)',
        thanks: '... (It lets you have the side without the teeth.)', sorry: '... (It rolls the cheese out again. The door is too small. It waits.)',
        news: { yes: 'There was cheese for everybody. Only the mice asked where it came from.', no: 'A cheese stood in the door until the evening. The guard climbed over it.' },
      },
      letter: {
        words: '... (The cat brings a letter. The seal has been bitten open.)', answers: { yes: 'Read it', no: 'Shoo' },
        thanks: '... (It looks over your arm. It knows it already.)', sorry: '... (It eats one corner, the one with the name.)',
      },
      slipper: {
        words: '... (The cat brings one slipper. It looks for a place where nobody looks.)',
        thanks: '... (It puts it behind you, and is suddenly very tired.)', sorry: '... (It takes the slipper to the next room. You heard nothing.)',
      },
    }, { answers: TAKE_IT }),
    story: ['fish', 'sausage', 'key', 'ribbon', 'helmet', 'purse', 'kittens'], ever: ['button', 'cheese', 'letter', 'slipper'],
  };

  // ================================================================ who comes next
  const REGULARS = Object.assign(COURT_REGULARS, { advisor, perhaps, odo, smoulder, bramble, thimblewick, grizel, pennyfold, squeak: squeaky, button, cat });
  odo.choose = (self) => {
    if (self.yeses >= 7) return nextOf(self, ['flour', 'boy'], ['mice', 'wheel']);
    const isAgain = self.seen.length > 0 && !self.said && !self.seen.at(-1).startsWith('again');
    return isAgain ? `again-${odoAge(`coin-${self.yeses + 1}`)}` : `coin-${self.yeses + 1}`;
  };
  const LUCK = 4; // how much two kingdoms differ in who comes first
  const KNOWN_FIRST = 10; // whoever has been here goes on with his story before somebody new comes
  // Only a few tell their story at the same time, so that the king still knows what each of them wants. The first days have fewer.
  // When one of them has told his, somebody comes whom the king has never seen. So every kingdom has other people in it.
  const CAST = { first: 3, full: 7, days: 2 }; // one more on every second day
  const ROGUES = { who: ['compound', 'vesper', 'pinch', 'crabbe', 'magpie', 'hollow', 'glove', 'velvet', 'balm', 'jory'], most: 2 }; // more than two of these at a time would be too much for any king
  const IN_STORY = 0.75; // of his rhythm: whoever is in the middle of his story comes back sooner
  const TOLD_MOST = { visits: 7, slower: 2.4 }; // whoever has told so much comes less often, and others get his place
  const RESTS_LONG = 12; // days: whoever stays away for so long is not in the middle of a story

  const anyOf = (list) => list[Math.floor(Math.random() * list.length)];
  const oldestOf = ({ seen }, list) => [...list].sort((a, b) => seen.indexOf(a) - seen.indexOf(b))[0];
  // First the story, in its order. Then those that can come for ever, but none of the last two.
  function nextOf(self, story, ever) {
    const fresh = ever.filter((visit) => !self.seen.slice(-2).includes(visit));
    return story.find((visit) => !self.seen.includes(visit)) ?? anyOf(fresh) ?? oldestOf(self, ever);
  }

  class Regulars {
    constructor() {
      // last: the day of the last visit. seen: the names of the visits, the last one at the end. yeses: those that count,
      // noes: in a row, said: the last answer
      this.example = { people: listed({ last: wholeFrom(0), seen: [''], yeses: wholeFrom(0), noes: wholeFrom(0), said: false }) };
      this.people = {};
      this.sneeze = null; // the one that is in the hall right now: { time, size }
      this.neck = null;
    }

    get names() {
      return Object.entries(REGULARS).flatMap(([who, { visits }]) => Object.keys(visits).map((visit) => `${who}-${visit}`));
    }

    selfOf(who) {
      return this.people[who] ?? { last: 0, seen: [], yeses: 0, noes: 0, said: false };
    }

    // How long somebody has waited, compared with his own rhythm. From 1 on it is time.
    waited(who, day) {
      const { from, every } = REGULARS[who];
      const self = this.people[who];
      if (!self) return day < from ? 0 : 1 + (day - from) / 6;
      const hisOwn = typeof every === 'function' ? every(self) : every;
      return (day - self.last) / (hisOwn * (this.isTelling(who) ? IN_STORY : self.seen.length >= TOLD_MOST.visits ? TOLD_MOST.slower : 1));
    }

    isTelling(who) {
      const { every } = REGULARS[who];
      const self = this.people[who];
      return self.seen.length < TOLD_MOST.visits && (typeof every === 'function' ? every(self) : every) < RESTS_LONG;
    }

    // Those who could begin their story now: only while there is room for one more.
    newcomers(day) {
      const telling = Object.keys(this.people).filter((who) => this.isTelling(who));
      if (telling.length >= Math.min(CAST.full, CAST.first + Math.floor(day / CAST.days))) return [];
      const isRogue = (who) => ROGUES.who.includes(who);
      const hasRogues = telling.filter(isRogue).length >= ROGUES.most;
      return Object.keys(REGULARS).filter((who) => !this.people[who] && !kingdom.part('founders')?.has(who) && !(hasRogues && isRogue(who)) && (REGULARS[who].isReady?.() ?? true)); // some wait for something that has to happen first
    }

    next(present, day) {
      const coming = [...Object.keys(this.people), ...this.newcomers(day)];
      const due = coming.filter((who) => !present.includes(REGULARS[who].name) && !kingdom.part('cells')?.isAway(who) && this.waited(who, day) >= 1);
      const turnOf = (who) => (REGULARS[who].early ?? 0) + (this.people[who] ? KNOWN_FIRST + this.waited(who, day) : Math.random() * LUCK);
      const [first] = due.map((who) => ({ who, turn: turnOf(who) })).sort((a, b) => b.turn - a.turn);
      return first ? this.meet(first.who, day) : null;
    }

    meet(who, day) {
      const { choose, story, ever } = REGULARS[who];
      const self = this.selfOf(who);
      const visit = choose ? choose(self, this.people, nextOf) : nextOf(self, story, ever);
      const isPaidBack = who === 'squeak' && !REGULARS.squeak.visits[visit].counts;
      this.people[who] = { ...self, last: day, seen: [...self.seen.filter((other) => other !== visit), visit], yeses: self.yeses - (isPaidBack ? KINDNESSES : 0) };
      return this.requestOf(`${who}-${visit}`);
    }

    // The same request again, also the same look: everything stands in the lists above.
    requestOf(name) {
      const [, who, visit] = /^([a-z]+)-(.+)$/.exec(name) ?? [];
      if (!Object.hasOwn(REGULARS, who ?? '') || !Object.hasOwn(REGULARS[who].visits, visit)) return null;
      const { name: person, voice, tone, rank, mark, voiceOf, lookOf, visits } = REGULARS[who];
      const { counts, isHungry, ...said } = visits[visit];
      const found = lookOf(visit);
      const [variant, look] = Array.isArray(found) ? found : ['', found];
      return {
        name: person, voice, tone, ...(rank && { rank }), ...(mark && { mark }), ...voiceOf?.(visit), ...said,
        id: specialId('regular', name), look: { ...look, id: `regular-${who}${variant && `-${variant}`}` },
      };
    }

    answered(request, accepted) {
      if (!isSpecial(request) || specialKind(request) !== 'regular') return;
      const [, who, visit] = /^special:regular:([a-z]+)-(.+)$/.exec(request.id);
      if (REGULARS[who].lessons?.includes(visit)) return;
      const self = this.selfOf(who);
      const { counts, isHungry } = REGULARS[who].visits[visit];
      this.people[who] = { ...self, said: accepted, yeses: self.yeses + (accepted && counts ? 1 : 0), noes: accepted ? 0 : self.noes + 1 };
      if (isHungry && !accepted) this.startSneeze(visit);
    }

    // What the king has said to him before this visit, see talk.js.
    lastAnswerTo(request) {
      const [, who] = /^special:regular:([a-z]+)-/.exec(request.id);
      const { seen, said } = this.selfOf(who);
      return seen.length > 1 ? said : null;
    }

    moved(difference) {
      Object.values(this.people).forEach((self) => Object.assign(self, movedDays({ last: self.last }, difference)));
    }

    pack() {
      return { people: this.people };
    }

    unpack({ people }) {
      const known = Object.entries(people).filter(([who]) => Object.hasOwn(REGULARS, who));
      this.people = Object.fromEntries(known.map(([who, self]) => [who, { ...self, seen: self.seen.filter((visit) => Object.hasOwn(REGULARS[who].visits, visit)) }]));
    }

    // ---- the dragon in the hall
    isDragon({ look }) {
      return String(look.id).startsWith('regular-smoulder');
    }

    // His neck comes in through the door on the right, behind everybody. He cannot turn around, so he leaves backwards.
    get standing() {
      if (!kingdom.isReady) return [];
      const { visitors, leaving } = kingdom.game.queue;
      leaving.filter((visitor) => this.isDragon(visitor)).forEach((visitor) => Object.assign(visitor, { flipped: true, turnBlinkLeft: 0 }));
      return visitors.filter((visitor) => this.isDragon(visitor)).map((visitor) => ({ y: visitor.y - 1, draw: (painter, levels, { dim = 0 }) => this.drawNeck(painter, visitor, dim) }));
    }

    drawNeck(painter, visitor, dim = 0) {
      const left = Math.round(visitor.x) + SPRITE.width - SPRITE.footX;
      if (left >= VIEW.width) return;
      this.neck ??= buildNeck();
      const { lift, sink, headDrop } = visitor.motion();
      const top = visitor.y - SPRITE.footY + Math.round(sink + headDrop - lift);
      drawShadow(painter, left + this.neck.width / 2, visitor.y, this.neck.width / 2, 0.25);
      // The light on his head fades along the neck.
      for (let i = 0; i <= NECK_SHADES; i += 1) {
        const from = left + i * NECK_SHADE_WIDTH;
        const width = i === NECK_SHADES ? VIEW.width - from : NECK_SHADE_WIDTH;
        if (width > 0) painter.within(from, top, width, SPRITE.height, () => stampShaded(painter, this.neck, left - 2, top, (dim * (i + 1)) / (NECK_SHADES + 1)));
      }
    }

    startSneeze(visit) {
      const size = { open: 1, half: 0.55, high: 0.25 }[visit.split('-').at(-1)];
      this.sneeze = { time: 0, size };
      if (typeof sound === 'object') sound.play('sneeze', { volume: 0.3 + size * 0.4, tone: -7 * size - 2, delay: SNEEZE.starts - 0.25 });
    }

    update(delta) {
      if (!this.sneeze) return;
      this.sneeze.time += delta;
      if (this.sneeze.time > SNEEZE.starts + SNEEZE.lasts) this.sneeze = null;
    }

    drawInFront(painter) {
      const { game } = kingdom;
      game.queue.leaving.filter((visitor) => this.isDragon(visitor)).forEach((visitor) => this.drawNeck(painter, visitor));
      const { first } = game.queue;
      if (this.sneeze && first && this.isDragon(first)) this.drawSneeze(painter, first);
    }

    // Sparks and smoke out of the nose, over the head of the king. Behind a wall it is only a puff.
    drawSneeze(painter, { x, y }) {
      const { time, size } = this.sneeze;
      if (wantsLessMotion.matches || time < SNEEZE.starts) return;
      const count = Math.round(SNEEZE.puffs * size);
      for (let i = 0; i < count; i += 1) {
        const age = (time - SNEEZE.starts - noiseAt(i, 1, 5) * 0.35) / (0.55 + noiseAt(i, 2, 5) * 0.5);
        if (age <= 0 || age >= 1) continue;
        const reach = (26 + noiseAt(i, 3, 5) * 62) * (0.45 + size * 0.55) * (1 - (1 - age) ** 2);
        const height = (noiseAt(i, 4, 5) - 0.6) * 30 * age * size;
        const radius = Math.max(1, Math.round((1 + 3.4 * Math.sin(age * Math.PI)) * (0.5 + size * 0.5)));
        const color = age < 0.22 ? P.gold[4] : age < 0.42 ? P.orange[3] : age < 0.6 ? P.red[3] : P.stone[3];
        const [left, top] = [Math.round(x - 20 - reach), Math.round(y - 25 + height)];
        painter.faded(age < 0.6 ? 1 : (1 - age) * 2, () => {
          painter.rect(left - radius, top - radius + 1, radius * 2, Math.max(1, radius * 2 - 2), color);
          painter.rect(left - radius + 1, top - radius, Math.max(1, radius * 2 - 2), radius * 2, color);
          if (radius > 2) painter.rect(left - radius + 1, top - radius + 1, radius, radius - 1, age < 0.42 ? P.gold[4] : age < 0.6 ? P.orange[4] : P.stone[4]);
        });
      }
    }
  }
  const NECK_SHADES = 6;
  const NECK_SHADE_WIDTH = 3;
  const SNEEZE = { starts: 0.75, lasts: 1.6, puffs: 46 }; // seconds after the answer, and how many clouds

  // As long as the hall is wide. It goes on with the pattern of the drawing.
  function buildNeck() {
    const layer = new PixelLayer(VIEW.width, SPRITE.height);
    layer.outlined((part) => { for (let x = 0; x < part.width; x += 1) neckColumn(part, x, x - 1); });
    return layer;
  }

  const regulars = kingdom.add('regulars', new Regulars());
  SPECIALS.regular = { from: 1, every: 1, next: (present, day) => regulars.next(present, day), requestOf: (name) => regulars.requestOf(name) };
}
