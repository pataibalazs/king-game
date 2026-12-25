// Five who are bad in five different ways, among the regulars of court/regulars.js. Each has one law, and what they do is seen
// in the hall.
//   Silas Compound   lends gold when the chest is low. Interest never makes the debt smaller. For every no he takes one thing out
//                    of the hall: the one with his seal on it
//   Vesper Silk      does everything for the king. With every yes he stands nearer to the throne and his collar grows
//   Primrose Pinch   collects for three children. Every yes is a new hat. Bread, or two noes in a row, and the children stay here
//   Judge Crabbe     sells laws. Each brings gold for three mornings, and the town gets grey and quiet. The last one is about kings
//   The Magpie       says what she steals next, and asks. A yes makes it small, a no is a challenge. She steals from the others, too
// The words before the question are in court/words/talk-villains.js, what an answer moves is in court/words/villains.js.
{
  const P = PALETTE;
  const WHITE = '#ffffff';
  const INK = {
    k: OUTLINE, K: P.black[1], j: P.black[2], J: P.black[3], i: P.black[4], W: WHITE, w: P.white[2], v: P.white[1],
    r: P.red[3], R: P.red[2], q: P.red[1], y: P.gold[3], Y: P.gold[4], g: P.gold[2], G: P.gold[1],
    o: P.orange[3], O: P.orange[2], b: P.blue[3], B: P.blue[2], c: P.blue[4], C: P.blue[1],
    n: P.wood[4], N: P.wood[3], m: P.wood[2], M: P.wood[1], d: P.brown[3], D: P.brown[2], e: P.brown[1],
    l: P.leaf[3], L: P.leaf[4], z: P.leaf[2], s: P.stone[3], S: P.stone[4], x: P.stone[2], X: P.stone[1],
    p: P.pink[3], Q: P.pink[2], I: P.pink[4], Z: P.pink[1], f: P.plaster[3], F: P.plaster[4], A: P.plaster[2],
    u: P.purple[2], U: P.purple[3], V: P.purple[4], t: P.teal[3], T: P.teal[2], E: P.teal[1], h: P.skin[3], H: P.skin[2], P: P.skin[4],
    1: P.grey[1], 2: P.grey[2], 3: P.grey[3], 4: P.grey[4],
  };
  const draw = (brush, left, top, rows) => brushRows(brush, rows, INK, left, top);
  const held = (left, top, rows, hand) => rowsItem(left, top, INK, rows, hand);
  const brushOn = (layer) => (x, y, width, height, color) => layer.rect(x, y, width, height, color);

  // ================================================================ how they look
  // ---- Silas Compound: an egg with a watch chain, on the smallest feet of the kingdom. What he has under his arm changes
  const UNDER_HIS_ARM = {
    abacus: [31, 27, ['nNNNNNNNNNm', 'nrr.....rRm', 'nxxxxxxxxxm', 'nbbb.....bm', 'nxxxxxxxxxm', 'nyy..yy...m', 'nxxxxxxxxxm', 'nll.....llm', 'nNNNNNNNNNm', '.mmmmmmmmm.']],
    carpet: [30, 20, ['...yRRRy', '..yRrrRy', '..yRRRRy', '..RRrRRq', '..RRRrRq', '..RrRRRq', '..RRrRRq', '..RRRrRq', '..RrRRRq', '..RRrRRq', '..RRRrRq', '..RrRRRq', '..yRRRRy', '..yRRRgy', '..yggggy']],
    tapestry: [30, 18, ['...gyyyg', '..gBBBBy', '..BBbBBC', '..BbBBBC', '..BBBbBC', '..BByBBC', '..ByyyBC', '..BByBBC', '..BBbBBC', '..BbBBBC', '..BBBbBC', '..BBbBBC', '..BbBBBC', '..gBBBBy', '..ygggyy']],
    throne: [29, 13, ['.yy.....yy', '.yg.....yg', '.yyyyyyyyg', '.yUUUUUUyg', '.yUuuuuUyg', '.yUuuuuUyg', '.yUuuuuUyg', '.yUuuuuUyg', '.yUuuuuUyg', '.yUUUUUUyg', 'yyyyyyyyyg', 'yryyyyyyrg', 'ygggggggyg', 'yg......yg', 'yg......yg']],
  };
  const compoundWith = (thing) => (layer, { legs, eyesClosed, mouthOpen, smiling }) => {
    const brush = brushOn(layer);
    const step = { stride: 1, pass: -1 }[legs] ?? 0;
    [[19 - step, 0], [25 + step, 0]].forEach(([x]) => { layer.rect(x, 45, 2, 3, INK.X); layer.rect(x, 48, 3, 2, INK.r); });
    draw(brush, 12, 16, [
      '.......jjjjjjj........', '......jJJjjjjjj.......', '......jJjjjjjjK.......', '......qrrrrrrrq.......', '....KKKKKKKKKKKKK.....', '.....34hhhhhhhh.......', '.....44hhhkhhkh.......', '.....44hhhkhhkh.......', '.....44pphhhhhpp......', '.....34h4444444h......',
      '.....4hh4hhhhh4h......', '......44hhhhhhh.......', '....dd.WWrrrWW.dd.....', '...dddD.WWrWW.Dddd....', '..dddDDoooooooDDdde...', '..ddDDooOoyoOooDDdde..', '.dddDDoooooooooDDdde..', '.dddDooOooyooOooDddee.', '.dddDoooooooooooDddee.', '.dddDoyyoooooyyoDddee.',
      '.dddDooOyyyyyOooDddee.', '.dddDDoooooooooDDdee..', '..dddDDooOyoOoDDddee..', '..dddDDDoooooDDDdee...', '...ddddDDDDDDDdddee...', '....dddddddddddeee....', '......eeeeeeeeee......', '.......ss.xss.x.......', '.......ss.xss.x.......',
    ]);
    if (eyesClosed) [22, 25].forEach((x) => layer.rect(x, 22, 1, 2, INK.H));
    if (mouthOpen) layer.rect(22, 27, 3, 1, '#7a1f2e');
    if (smiling) [20, 26].forEach((x) => layer.rect(x, 25, 1, 1, INK.H));
    const [left, top, rows] = UNDER_HIS_ARM[thing];
    draw(brush, left, top, rows);
    draw(brush, 28, 33, ['ddd..', '.ddhh', '..dhh']);
  };

  // ---- Vesper Silk: thin, black and without a crease. The collar tells how far he has come
  const COLLAR_MOST = 6;
  const collarBehind = (size) => (brush) => {
    const height = 2 + size * 2;
    for (let row = 0; row < height; row += 1) {
      const wide = Math.min(4, 1 + Math.floor((row * (size + 1)) / 10));
      const y = 11 - row;
      const isGolden = size >= 5 || (size >= 3 && row >= height - 2) || (size >= 1 && row === height - 1);
      brush(-wide, y, 12 + wide * 2, 1, isGolden ? P.gold[row % 3 === 2 ? 4 : 3] : row % 2 ? P.white[3] : WHITE);
      brush(11 + wide - 1, y, 1, 1, isGolden ? P.gold[1] : P.white[1]);
    }
    if (size >= COLLAR_MOST) [-3, 1, 5, 9, 13].forEach((x) => { brush(x, 11 - height - 1, 2, 2, P.gold[4]); brush(x, 11 - height - 2, 1, 1, P.red[3]); });
  };
  const tailcoat = (brush) => {
    draw(brush, 3, 10, ['WWWWWW', '.WKKW.', '.wWWW.', '..WjW.', '..WW..', '..Wj..']);
    draw(brush, 0, 14, ['WW........WW', 'WW........ww']);
    draw(brush, -1, 16, ['jj........jj', 'jj.........j', '.j..........']);
  };
  const smoothHair = (brush) => {
    draw(brush, 1, -1, ['.jJJjjjjj.', 'jJjjjjjjjK', 'jjjjjjjjjK', 'KK.......K']);
    brush(4, 8, 6, 1, P.black[2]); // a moustache like a line
    [4, 8].forEach((x) => brush(x, 3, 2, 1, P.black[2])); // brows that know better
  };
  const ON_THE_TRAY = {
    key: ['..........', '..yy......', '.y..yyyyy.', '..yy..y.y.'], letter: ['.WWWWWWWw.', '.WwWWWwWw.', '.WWwrwWWw.', '.WWWWWWWw.'], fish: ['..........', '..sSSs..s.', '.skSSSsss.', '..xsss..x.'],
    purse: ['...yy.....', '..dDDd.y..', '.dDyDDeyy.', '.dDDDDeyy.'], papers: ['..WWWWWw..', '.WXXXXWw..', '.WWWWWWWw.', '.WXXXWWWw.'], crown: ['.y..y..y..', '.yy.yy.yy.', '.yyyryyyg.', '.ggggggg..'], pillow: ['..........', '.UVVVVVU..', 'UVVVVVVUu.', '.uUUUUUu..'], soup: ['...w..w...', '....w..w..', '.WoooooWw.', '..WWWWWw..'],
  };
  Object.entries(ON_THE_TRAY).forEach(([thing, rows]) => { ITEMS[`villainTray-${thing}`] = held(11, 8, [...rows, 'SSSSSSSSSSs', '.xxxxxxxxx.', '..WW.......', '..WW.......']); });
  const vesperWith = (size, thing) => ({ hair: 'black', style: 'bald', top: 'black', legs: 'black', face: smoothHair, back: collarBehind(size), front: tailcoat, ...(thing && { item: `villainTray-${thing}` }) });

  // ---- Miss Primrose Pinch and three children. The hat grows, the coats do not
  const HATS_MOST = 5;
  const HAT_CLOTHS = [P.pink, P.purple, P.teal, P.red, P.gold];
  const hatOf = (size) => (brush) => {
    const brim = 2 + Math.ceil(size * 0.8);
    brush(-brim, 1, 12 + brim * 2, 1, P.pink[3]);
    brush(-brim + 1, 2, 10 + brim * 2, 1, P.pink[1]);
    let y = 1;
    for (let tier = 0; tier <= size; tier += 1) {
      const cloth = HAT_CLOTHS[tier % HAT_CLOTHS.length];
      const half = 5 + Math.round(size * 0.5) - tier + (tier % 2);
      const height = tier === 0 ? 3 : 2;
      y -= height;
      brush(6 - half, y, half * 2, height, cloth[2]);
      brush(6 - half, y, half, 1, cloth[4]);
      brush(6 + half - 1, y, 1, height, cloth[1]);
      if (tier > 0) for (let x = 6 - half; x < 6 + half; x += 3) brush(x, y + height - 1, 1, 1, cloth[4]);
    }
    if (size === 0) { draw(brush, 8, -3, ['.WY', 'WYW', '.W.']); return; }
    if (size >= 2) draw(brush, -brim, -1, ['.r.', 'rRr']); // cherries
    if (size >= 3) draw(brush, 10, -2, ['.W.W', 'WyWy', '.W.W']);
    if (size >= 4) draw(brush, -brim - 1, -6, ['..ss.', '.skss', 'ssSs.', '..ss.']); // the pigeon
    draw(brush, 3, y - 5, ['..bb....', '.bkbb..b', 'ybbbBBb.', '..bbbB..', '...o.o..']); // a bird sits on the top
    if (size >= HATS_MOST) draw(brush, 9, y - 8, ['mrrr', 'mrrR', 'mR..', 'm...', 'm...', 'm...', 'm...', 'm...']);
  };
  for (let size = 0; size <= HATS_MOST; size += 1) HATS[`villainHat${size}`] = hatOf(size);
  const sweetFace = (brush) => {
    brush(3, 7, 2, 1, P.pink[3]); brush(9, 7, 1, 1, P.pink[3]);
    brush(6, 8, 2, 1, P.red[3]);
    [5, 8].forEach((x) => brush(x, 4, 1, 1, P.brown[1]));
  };
  const bows = (brush) => {
    draw(brush, 3, 10, ['.pIpI.', '..RR..', '......', '..pp..']);
    [1, 5, 9].forEach((x) => brush(x, 19, 2, 1, P.pink[4]));
  };
  ITEMS.villainBox = held(11, 9, ['...yy....', '..yYYy...', '..yyyy...', '...gg....', '.rrrrrr..', '.rkkkkR..', '.rWrWrR..', '.rWWWrR..', '.rrWrrR..', '.qqqqqq..', '.hh......']);
  const COATS = 3; // the last one is only patches
  const coatOf = (age) => (brush) => {
    if (age >= 1) draw(brush, 1, 11, ['......bb', '......bb']);
    if (age >= 2) draw(brush, 1, 12, ['ll......', 'll...h..', '...rr...', '...rr..h']);
    if (age >= COATS) draw(brush, 0, 11, ['hh........h.', '..oo........', 'h.oo......h.', '......hh..hh', 'h.h.h..h.h..']);
  };
  const child = (hair, age, more = {}) => ({ build: 'child', hair, top: age >= 2 ? 'stone' : 'teal', legs: 'brown', front: coatOf(age), ...more });
  const THREE = [['orange', { style: 'braids' }], ['brown', {}], ['black', { style: 'spiky' }]];
  const pinchWith = (size, age) => ({ members: [
    ...THREE.map(([hair, more], i) => ({ look: child(hair, age, more), x: -1 - i * 7, y: i === 1 ? -1 : 0 })),
    { look: { hair: 'gold', style: 'curly', top: 'pink', skirt: true, hat: `villainHat${size}`, face: sweetFace, front: bows, item: 'villainBox' }, x: 8, y: 0 },
  ] });
  const newScarf = (cloth) => (brush) => { brush(2, 9, 8, 2, cloth[3]); brush(3, 11, 2, 4, cloth[2]); };
  const HOME_LOOKS = THREE.map(([hair, more], i) => ({ id: `villain-child-${i}`, build: 'child', hair, ...more, top: ['red', 'blue', 'leaf'][i], legs: 'brown', front: newScarf([P.gold, P.red, P.orange][i]) }));
  const threeAtHome = { members: HOME_LOOKS.map((look, i) => ({ look, x: 9 - i * 9, y: 0 })) };

  // ---- Judge Hardiman Crabbe: a wig like a cloud with corners, a nose, and a list that gets longer
  const LIST_MOST = 5;
  HATS.villainWig = (brush) => {
    draw(brush, -4, -4, ['.....wWWWWWWw.....', '...wWWvWWWvWWWw...', '..wWWWWWWWWWWWWw..', '..WWvWWWvWWWvWWW..', '.wWWWWWWWWWWWWWWw.', '.WWWW.......wWWWv.', '.WvWW........vWWv.', '.wWWv........wvW..', '.WWWW.........WWv.', '.WvWW.........vWv.', '.wWWv........wWv..', '.WWWWw.......WWWv.', '.WvWWw.......vWvv.', '.wWWWv.......WWv..', '..wWv.........v...']);
    [[5, 4], [8, 4]].forEach(([x, y]) => brush(x, y, 2, 1, P.grey[1])); // the brows never move
    draw(brush, 10, 5, ['H..', 'hH.', 'hhH', 'HH.']);
  };
  const robe = (brush) => {
    draw(brush, 4, 10, ['.WWWW.', '.Ww.Ww', '.Ww.Ww', '..w..w']);
    draw(brush, 0, 10, ['RR........RR', 'RR........Rq', 'Rq........Rq']);
    [15, 18].forEach((y) => brush(5, y, 1, 1, P.gold[3]));
  };
  const listOf = (length) => held(12, 2, ['nNNNNNm', ...Array.from({ length: 5 + length * 3 }, (_, i) => (i % 3 === 0 ? '.FFFFf.' : i % 3 === 1 ? '.F11Ff.' : '.F1F1f.')), '.FFrRf.', '..Fqf..']);
  for (let length = 0; length <= LIST_MOST; length += 1) ITEMS[`villainList${length}`] = listOf(length);
  ITEMS.villainLogsWished = held(11, 8, ['...ss....', '....ss...', '..ss.....', '..RRRr...', '...RRR...', '..RRr....', '...RRR...', '..RRRr...', 'hh.......', 'hh.......']); // his crooked chimney, a small one of clay
  const crabbeWith = (item) => ({ hair: 'grey', top: 'black', skirt: true, hat: 'villainWig', front: robe, item });

  // ---- The Magpie: black and white, a long tail, and a card with her compliments
  const TAIL = ['..........K', '.........KK', '........KjB', '.......KjBK', '......KjTK.', '.....KjTK..', '....KBTK...', '...KBTK....', '..KBTK.....', '.KTBK......', 'KTBK.......', 'KKK........'];
  const magpieBack = (brush) => { draw(brush, -10, 12, TAIL); draw(brush, -3, 9, ['..WKKKKKKKKKKKKW..', '.WWKKKKKKKKKKKKWW.', '.WWKKKKKKKKKKKKWW.', '..WKKKKKKKKKKKKW..', '..KKKKKKKKKKKKKK..', '..KBKKKKKKKKKKBK..', '..KBTKKKKKKKKTBK..', '...KBTKKKKKKTBK...']); };
  const magpieCoat = (brush) => { draw(brush, 3, 10, ['WWWWWW', '.WWWW.', '.WWWW.', '.WyWW.', '..WW..', '..yW..']); };
  const magpieFace = (brush) => {
    draw(brush, 0, -1, ['...KKKKKKK..', '..KjjKKKKKK.', '.KjKKKKKKKK.', '.KKKKKKKKKK.', '.KKKKKKKKKK.', '.KKK........', '.KKK..WK.WK.', '.KK..KKKKKK.']);
    draw(brush, 10, 6, ['yy..', 'gyyy', '.gg.']); // the mask has a beak
    draw(brush, -3, -7, ['WW.......', '.WWv.....', '..WWKK...', '...WKjK..', '....KKBK.', '......KKK']);
  };
  const cardOf = (mark) => held(11, 9, ['..WWWWWWw', '..WwwwwWw', ...mark, '..WwwwwWw', '..wwwwwww', '.WW......', '.WW......']);
  Object.assign(ITEMS, { villainCard: cardOf(['..WKKWWWw', '..WWKKyWw']), villainUmbrellaLock: held(11, 8, ['...ss...', '..s..s..', '..s..s..', '.yyyyyg.', '.yykkyg.', '.yyykyg.', '.yyyyyg.', '.gggggg.', 'WW......', 'WW......']) });
  ITEMS.villainGoldCrown = held(11, 9, ['..y..y..y', '..yy.y.yy', '..yryyyry', '..yyyyyyg', '..ggggggg', 'WW.......', 'WW.......']);
  const magpieWith = (item) => ({ hair: 'black', top: 'black', legs: 'black', face: magpieFace, back: magpieBack, front: magpieCoat, ...(item && { item }) });

  // ---- Somebody who sits, with the feet over the edge. y is the edge
  const seatedLayers = new Map();
  function seatedLayer(look) {
    if (!seatedLayers.has(look.id)) {
      const { body, head } = personSprite(look, STANDING, true, 1);
      const layer = new PixelLayer(SPRITE.width, SPRITE.height + 8);
      [body, head].forEach((part) => layer.stamp(part, 0, 6));
      layer.outlined((part) => part.map(['jjjjjjj', 'jjjjjjj', 'jj.jj..', 'jj.jj..', 'jj.jj..', 'KK.KK..'], INK, SPRITE.footX - 6, SPRITE.footY - 1));
      seatedLayers.set(look.id, layer);
    }
    return seatedLayers.get(look.id);
  }
  const drawSeated = (painter, look, x, y, dim) => stampShaded(painter, seatedLayer(look), x - SPRITE.footX, y - SPRITE.footY, dim);

  // ================================================================ what they change in the hall
  const PIECES = ['carpet', 'tapestry', 'throne']; // in the order in which Compound takes them
  const SEALS = { carpet: [98, 90], tapestry: [62, 26], throne: [62, 66] };
  const PUFFS = { carpet: [92, 88, 74, 8], tapestry: [26, 18, 42, 46], throne: [28, 30, 38, 46] }; // left, top, width and height of what goes up in dust
  const SEAL_ROWS = ['.rRRq.', 'rYRRRq', 'RRyyRq', 'RRyyRq', 'qRRRqq', '.W.w..', '.W..w.'];
  const TAKES_AFTER = 0.9; // seconds after the answer
  const DUST_LASTS = 0.8;
  const SILK_PLACES = [null, [186, 79], [166, 79], [144, 79], [110, 80], [97, 86], [97, 86]]; // where he stands after so many yeses
  const NOTICES = [[92, 33], [126, 30], [159, 36], [126, 16], [159, 22], [192, 32], [192, 18]];
  const NOTICE_ROWS = ['...s....', 'FFFFFFFf', 'F111FFFf', 'FFFFFFFf', 'F11111Ff', 'F1111FFf', 'F11111Ff', 'FFFFFrrf', 'fffffrqf'];
  const LAST_NOTICE_ROWS = ['.....s......', 'yFFFFFFFFFFg', 'yF11111111Fg', 'yFFFFyFyFFFg', 'yFFFFyyyFFFg', 'yFFFFFFFFFFg', 'yF11111111Fg', 'yF111111FFFg', 'yF11111111Fg', 'yFFFFFFFrrFg', 'yggggggrRRqg', '.......rRRq.', '........q.q.'];
  const PORTRAIT_ROWS = [
    'yYYYYYYYYYYYYYYYYg', 'yccccccccccccccccg', 'ycccccbbccbcccccCg', 'yccccbkbbbbcccccCg', 'ycccccybbbccccccCg', 'ycccctttttttccccCg', 'yccctttttttttcccCg', 'ycccUUUUUUUUUUccCg', 'yccUUUUUUUUUUUUcCg', 'yccppppppppppppcCg', 'ycpppIppppIppppcCg', 'yQQQQQQQQQQQQQQQQg', 'yccccyhhhhhhyccccg', 'yccccyhkhhkhyccccg', 'yccccyphhrhpyccccg', 'yCCpppppppppppCCCg', 'ygGgGgGgGgGgGgGgGg',
  ];
  const FEATHER_ROWS = ['......KK', '....KKBK', '...KBTK.', '..KBTKK.', '.WWKBK..', '.WWWK...', 'WWWv....', 'Wv......', 'v.......'];
  const GROWL_ROWS = ['.WWWWWWWWWWW.', 'WqqqWqqqWqqqW', 'WqWWWqWqWqWqW', 'WqWqWqqWWqqWW', 'WqqqWqWqWqWqW', '.WWWWWWWWWWW.', '...WW........', '...W.........']; // a small bubble: grr
  const CHILD_PLACES = [135, 144, 153];
  const WINDOW_SEAT = { x: 158, y: 70 };
  const STEP_SEAT = { x: 74, y: 84 };
  const GREY = { law: 0.17, most: 0.85, hall: 0.45 }; // how much of the colour of the town goes with every law
  const HUSHED_FROM = 3; // laws

  const picture = remembered((rows) => {
    const layer = new PixelLayer(rows[0].length + 2, rows.length + 2);
    layer.outlined((part) => part.map(rows, INK, 1, 1));
    return layer;
  });

  // Four rows of a wall that has not seen the sun for years, and two nails.
  HALL_PIECES.instead.tapestry = (layer) => {
    layer.rect(27, 17, 38, 48, P.plaster[1]);
    layer.rect(28, 18, 36, 46, mixColors(P.plaster[1], P.plaster[2], 0.6));
    [30, 61].forEach((x) => { layer.rect(x, 15, 2, 2, P.stone[1]); layer.rect(x, 17, 1, 2, P.stone[2]); });
  };
  // Without a throne the king sits on a barrel.
  HALL_PIECES.instead.throne = (layer, { seat }) => {
    layer.outlined((part) => {
      [[-9, 0], [-10, 2], [-11, 5], [-11, 9], [-10, 12]].forEach(([left, y], i, all) => {
        const height = (all[i + 1]?.[1] ?? 14) - y;
        for (let x = left; x < -left; x += 1) part.rect(MID + x, seat - 14 + y, 1, height, (x + 12) % 5 === 0 ? P.wood[1] : x < -6 ? P.wood[4] : x > 6 ? P.wood[2] : P.wood[3]);
      });
      [2, 10].forEach((y) => { part.rect(MID - 11, seat - 14 + y, 22, 2, P.stone[3]); part.rect(MID - 11, seat - 14 + y, 22, 1, P.stone[4]); });
    });
  };

  const PAPER_CROWN = ['....W...W...W.....', '....Ww.WWw.WWw....', '....WWwWWWwWWw....', '....W1W1W1WWWw....', '....wwwwwwwwwv....'];
  const paperCrowned = remembered(({ body, head }) => {
    const copy = new PixelLayer(head.width, head.height);
    copy.stamp(head);
    copy.context.clearRect(0, 0, head.width, 11);
    copy.outlined((part) => { part.map(PAPER_CROWN, INK, 3, 6); part.map(['.KK', 'KBK', 'WTK', 'WW.', 'W..'], INK, 16, 1); });
    return { body, head: copy };
  });

  // ================================================================ what they remember
  const LAWS_BEFORE_THE_LAST = 4;
  const DARES = 3; // so many noes, and the Magpie wants the crown
  const TRUST = 3; // so many yeses, and she wants to stay
  const OF_MISS_PINCH = ['coats', 'shoes', 'bread', 'roof', 'choir', 'leave', 'song', 'cake']; // whoever pays for one of these pays for a hat
  const OF_THE_JUDGE = Object.keys(CRABBE_MORNINGS);
  const INTEREST = ['interest-1', 'interest-2', 'interest-3', 'interest-4', 'robbed'];
  const CLOTH_AWAY = 3; // days, when she may take it
  const POOR = 60; // gold in a hamlet; below it Compound hears the chest

  class Villains {
    constructor() {
      this.example = {
        away: listed(''), backOn: listed(wholeFrom(0)), plans: [''], ends: listed(''), laws: [''], owes: false, turn: wholeFrom(0), isRobbed: false, isTinGone: false,
        steps: wholeFrom(0, COLLAR_MOST), hats: wholeFrom(0, HATS_MOST), dares: wholeFrom(0), isPaper: false,
      };
      this.away = {}; // a piece of the hall -> who has it: compound or magpie
      this.backOn = {}; // a piece -> the day when it comes back
      this.plans = []; // what the Magpie does tonight
      this.ends = {}; // who -> who has won, 'king' or 'villain'
      this.laws = []; // of Judge Crabbe
      this.owes = false; // the king has gold of Mr. Compound
      this.turn = 0; // how often he has come for it
      this.isRobbed = false; // the Magpie was in his cellar
      this.isTinGone = false; // that of Miss Glove
      this.steps = 0; // of Mr. Silk towards the throne
      this.hats = 0; // of Miss Pinch
      this.dares = 0; // how often the Magpie has heard a no
      this.isPaper = false; // the crown on the head of the king
      this.changeIn = null; // seconds until the hall looks different: { left, piece }
      this.dust = null; // { time, piece }
      this.growled = null; // the visit at which the dog has growled already
    }

    // ---- what others may ask
    isAway(piece) {
      return Object.hasOwn(this.away, piece);
    }

    get isPoor() {
      return kingdom.isReady && kingdom.stockBar.amountOf('gold') < POOR * court.size;
    }

    canPayAll() {
      return kingdom.isReady && kingdom.stockBar.amountOf('gold') >= -courtScales.rows.get('special:regular:compound-all').yes.gold * court.size;
    }

    // The next thing that Compound takes. His seal is on it already. A poor hall has no carpet.
    get sealed() {
      if (!this.owes) return null;
      const hasCarpet = (kingdom.game?.levels?.gold ?? 1) > 0;
      return PIECES.find((piece) => !this.isAway(piece) && (piece !== 'carpet' || hasCarpet)) ?? null;
    }

    get isTownHushed() {
      return this.laws.length >= HUSHED_FROM;
    }

    // How much of the colour is gone, from 0 to 1.
    get greyness() {
      return Math.min(GREY.most, this.laws.length * GREY.law);
    }

    hasWon(who) {
      return this.ends[who] === 'villain';
    }

    isBeaten(who) {
      return this.ends[who] === 'king';
    }

    // ---- what an answer does
    answered(request, accepted) {
      const [, who, visit] = /^special:regular:(compound|vesper|pinch|crabbe|magpie)-(.+)$/.exec(request.id) ?? [];
      if (who) this[who](visit, accepted, request);
    }

    compound(visit, accepted) {
      if (visit.startsWith('loan')) {
        if (!accepted) return;
        delete this.ends.compound;
        Object.assign(this, { owes: true, turn: 0, isRobbed: false });
        return;
      }
      if (visit === 'sale' && accepted) this.payBack();
      if (!this.owes) return;
      this.turn += 1;
      if (visit === 'robbed') this.isRobbed = false;
      if (visit === 'all' && accepted) this.payBack();
      if (INTEREST.includes(visit) && !accepted) this.loseSealed();
    }

    loseSealed() {
      const { sealed: piece } = this;
      if (!piece) return;
      this.away[piece] = 'compound';
      if (piece === 'throne') Object.assign(this, { owes: false, ends: { ...this.ends, compound: 'villain' } }); // nothing is left that he would like more
      this.changeIn = { left: TAKES_AFTER, piece, isCarried: true };
    }

    payBack() {
      const [piece] = Object.keys(this.away).filter((name) => this.away[name] === 'compound');
      this.owes = false;
      this.ends.compound = 'king';
      this.bringBack('compound');
      if (piece) this.changeIn = { left: TAKES_AFTER, piece };
    }

    bringBack(who) {
      this.away = Object.fromEntries(Object.entries(this.away).filter(([, owner]) => owner !== who));
    }

    vesper(visit, accepted) {
      if (visit === 'mirror' || visit === 'steps') {
        if (!accepted) this.endFor('vesper', 'king', { steps: 0 });
      } else if (visit === 'sit') {
        if (accepted) this.endFor('vesper', 'villain', { steps: COLLAR_MOST });
      } else if (accepted) this.steps = Math.min(COLLAR_MOST, this.steps + 1);
    }

    endFor(who, winner, more = {}) {
      this.ends[who] = winner;
      Object.assign(this, more);
    }

    pinch(visit, accepted) {
      if (visit.startsWith('kids')) return;
      if (OF_MISS_PINCH.includes(visit) && accepted) this.hats = Math.min(HATS_MOST, this.hats + 1);
      if (visit === 'grand' && accepted) this.endFor('pinch', 'villain', { hats: HATS_MOST });
      if (['bread', 'leave', 'street'].includes(visit) && !accepted) this.endFor('pinch', 'king');
    }

    crabbe(visit, accepted, request) {
      if (visit === 'kings') this.endFor('crabbe', accepted ? 'villain' : 'king', { laws: accepted ? [...this.laws, visit] : [] });
      if (visit === 'repeal' && accepted) this.endFor('crabbe', 'king', { laws: [] });
      if (visit === 'crooked' && !accepted) this.endFor('crabbe', 'king', { laws: [] });
      if (!OF_THE_JUDGE.includes(visit) || !accepted) return;
      this.laws = [...this.laws.filter((law) => law !== visit), visit];
      const { id, name = '', look = {} } = request;
      CRABBE_MORNINGS[visit].forEach(([days, change, news]) => court.later.push({ day: kingdom.day + days, change: readChange(change), news, id, name, look }));
    }

    magpie(visit, accepted) {
      if (!accepted) this.dares += 1;
      const plan = { cloth: accepted ? 'wash' : 'steal', compound: accepted && 'compound', glove: accepted && 'glove', pinch: accepted && 'pinch', royal: accepted && 'stay', crown: accepted ? 'stay' : 'crown' }[visit];
      if (plan) this.plans = [...this.plans, plan];
      if (visit !== 'swap' || !accepted) return;
      const hadCloth = this.away.tapestry === 'magpie';
      this.stay();
      if (hadCloth) this.changeIn = { left: TAKES_AFTER, piece: 'tapestry' };
    }

    // She lives in the window from now on, and nothing of the king is missing.
    stay() {
      this.bringBack('magpie');
      this.backOn = {};
      this.endFor('magpie', 'king', { isPaper: false });
    }

    // What she has announced happens while the king sleeps, so he finds it in the morning.
    night(day) {
      const plans = {
        wash: () => this.takeCloth(day + CLOTH_AWAY),
        steal: () => this.takeCloth(null),
        compound: () => { this.bringBack('compound'); if (this.hasWon('compound')) this.ends.compound = 'king'; this.isRobbed = this.owes; },
        glove: () => { this.isTinGone = true; },
        pinch: () => this.endFor('pinch', 'king'),
        stay: () => this.stay(),
        crown: () => this.endFor('magpie', 'villain', { isPaper: true }),
      };
      this.plans.forEach((plan) => plans[plan]?.());
      this.plans = [];
      Object.keys(this.backOn).filter((piece) => day + 1 >= this.backOn[piece]).forEach((piece) => {
        delete this.away[piece];
        delete this.backOn[piece];
      });
    }

    takeCloth(backOn) {
      if (this.isAway('tapestry')) return;
      this.away.tapestry = 'magpie';
      if (backOn) this.backOn.tapestry = backOn;
    }

    moved(difference) {
      this.backOn = movedDays(this.backOn, difference);
    }

    pack() {
      const { away, backOn, plans, ends, laws, owes, turn, isRobbed, isTinGone, steps, hats, dares, isPaper } = this;
      return { away, backOn, plans, ends, laws, owes, turn, isRobbed, isTinGone, steps, hats, dares, isPaper };
    }

    unpack(saved) {
      const ofHall = (list) => Object.fromEntries(Object.entries(list).filter(([piece]) => PIECES.includes(piece)));
      Object.assign(this, saved, { away: ofHall(saved.away), backOn: ofHall(saved.backOn) });
    }

    // ---- in the hall
    // The simulators have no rooms.
    changeHall() {
      const { game } = kingdom;
      if (!game.room || !game.buildRoom) return;
      game.room = game.buildRoom(game.room.levels);
      if (game.nextRoom) game.nextRoom = game.buildRoom(game.nextRoom.levels);
    }

    update(delta) {
      if (this.dust) this.dust.time += delta;
      if (this.dust?.time > DUST_LASTS) this.dust = null;
      this.hearDog();
      if (!this.changeIn) return;
      this.changeIn.left -= delta;
      if (this.changeIn.left > 0) return;
      const { piece, isCarried } = this.changeIn;
      this.changeIn = null;
      this.dust = { time: 0, piece };
      this.changeHall();
      sound.play(isCarried ? 'slide' : 'shimmer', { volume: 0.5 });
      const { first } = kingdom.game.queue;
      if (isCarried && first && String(first.request.id).startsWith('special:regular:compound-')) first.look = compoundLook(piece);
    }

    // Is this one standing in front of the king, or walking away from him?
    isInQueue(who) {
      const { visitors, leaving } = kingdom.game.queue;
      return [...visitors, ...leaving].some(({ request, x }) => String(request.id).startsWith(`special:regular:${who}-`) && x < VIEW.width);
    }

    // The only one who says something about Mr. Silk.
    get growlingDog() {
      const { game } = kingdom;
      const { first } = game.queue;
      if (game.state !== 'asking' || !String(first?.request.id).startsWith('special:regular:vesper-')) return null;
      return game.lasting.residents.find((resident) => resident.guestId === KEEPSAKE_GIVERS.puppy && !resident.isAway) ?? null;
    }

    hearDog() {
      if (!kingdom.game.lasting?.residents || !this.growlingDog) return;
      const { id } = kingdom.game.queue.first.request;
      if (this.growled === id) return;
      this.growled = id;
      sound.play('growl', { volume: 0.4, delay: 0.5 });
    }

    // The colours go before the walls of the hall are painted over the town, and then a little of those of the hall.
    fade(painter, share) {
      if (share <= 0) return;
      const { context } = painter;
      const before = context.globalCompositeOperation;
      context.globalCompositeOperation = 'saturation';
      painter.faded(share, () => painter.rect(0, -CEILING_HEIGHT, VIEW.width, VIEW.height + CEILING_HEIGHT, '#808080'));
      context.globalCompositeOperation = before;
    }

    drawOverTown(painter) {
      this.fade(painter, this.greyness);
    }

    drawOnWall(painter) {
      this.fade(painter, this.greyness * GREY.hall);
      const { sealed } = this;
      if (sealed && sealed !== 'throne') this.drawSeal(painter, sealed);
      if (this.away.tapestry === 'magpie') painter.stamp(picture(FEATHER_ROWS), 54, 10);
      const papers = this.laws.filter((law) => law !== 'kings');
      papers.forEach((law, i) => painter.stamp(picture(NOTICE_ROWS), NOTICES[i][0], NOTICES[i][1]));
      if (this.laws.includes('kings')) painter.stamp(picture(LAST_NOTICE_ROWS), 90, 17);
      if (this.hasWon('pinch')) painter.stamp(picture(PORTRAIT_ROWS), 155, 14);
    }

    drawSeal(painter, piece) {
      const [x, y] = SEALS[piece];
      painter.stamp(picture(SEAL_ROWS), x, y);
    }

    get standing() {
      if (!kingdom.isReady || !kingdom.game.queue?.leaving) return [];
      const things = [];
      const person = (look, x, y) => things.push({ y, draw: (painter, levels, { dim = 0 }) => { drawShadow(painter, x, y, look.build === 'child' ? 5 : 7, 0.28); stampPerson(painter, personSprite(look, STANDING, true, 1), x, y, {}, { dim }); } });
      if (this.sealed === 'throne') things.push({ y: 0, draw: (painter) => this.drawSeal(painter, 'throne') });
      if (this.steps > 0 && !this.isInQueue('vesper')) {
        if (this.hasWon('vesper')) things.push({ y: STEP_SEAT.y - 60, draw: (painter) => drawSeated(painter, silkLook(COLLAR_MOST), STEP_SEAT.x, STEP_SEAT.y, 0) });
        else person(silkLook(this.steps), ...SILK_PLACES[this.steps]);
      }
      if (this.isBeaten('pinch') && !this.isInQueue('pinch')) HOME_LOOKS.forEach((look, i) => person(look, CHILD_PLACES[i], 80 + (i % 2)));
      if (this.isBeaten('magpie') && !this.isInQueue('magpie')) things.push({ y: 1, draw: (painter, levels, { dim = 0 }) => drawSeated(painter, magpieLook(null), WINDOW_SEAT.x, WINDOW_SEAT.y, dim) });
      return things;
    }

    drawInFront(painter) {
      const { growlingDog: dog } = this;
      if (dog && (dog.time * 3) % 2 < 1.4) painter.stamp(picture(GROWL_ROWS), dog.x + 3, dog.y - 23);
      if (!this.dust || wantsLessMotion.matches) return;
      const [left, top, width, height] = PUFFS[this.dust.piece];
      for (let i = 0; i < 34; i += 1) {
        const age = this.dust.time / DUST_LASTS - noiseAt(i, 1, 21) * 0.3;
        if (age <= 0 || age >= 0.7) continue;
        const radius = 1 + Math.round(2.6 * Math.sin((age / 0.7) * Math.PI));
        const [x, y] = [left + noiseAt(i, 2, 21) * width, top + noiseAt(i, 3, 21) * height - age * 9];
        painter.rect(x - radius, y - radius + 1, radius * 2, radius * 2 - 2, i % 3 ? P.plaster[4] : P.plaster[2]);
        painter.rect(x - radius + 1, y - radius, radius * 2 - 2, radius * 2, i % 3 ? P.plaster[4] : P.plaster[2]);
      }
    }
  }
  const villains = kingdom.add('villains', new Villains());
  HALL_PIECES.isAway = (piece) => villains.isAway(piece);
  KING_CROWN.change = (sprite) => (villains.isPaper ? paperCrowned(sprite) : sprite);

  // Looks that are drawn without a request. The names are the same as those of the visitors, so each is drawn only once.
  const known = new Map();
  const knownLook = (id, make) => {
    if (!known.has(id)) known.set(id, { ...make(), id });
    return known.get(id);
  };
  const compoundLook = (thing) => knownLook(`regular-compound-${thing}`, () => ({ animal: compoundWith(thing) }));
  const silkLook = (size) => knownLook(`villain-silk-${size}`, () => vesperWith(size, null));
  const magpieLook = (item) => knownLook(`villain-magpie-${item ?? 'home'}`, () => magpieWith(item));

  // ================================================================ who they are, and all that they say
  const all = (visits, more) => Object.fromEntries(Object.entries(visits).map(([id, visit]) => [id, { ...more, ...visit }]));
  const NEVER_AGAIN = 999; // days

  const FIRST_YEAR = ['interest-1', 'interest-2', 'slippers', 'all', 'interest-3', 'beans', 'all'];
  const EVER_AFTER = ['interest-4', 'all', 'beans', 'interest-4', 'all', 'slippers'];
  const compound = {
    name: 'Silas Compound', voice: 'ambrose', tone: -1.6, mark: 'abacus', from: 5, early: 2,
    isReady: () => villains.isPoor,
    every: () => (villains.owes ? 6 : villains.hasWon('compound') ? 8 : villains.isPoor ? 6 : NEVER_AGAIN),
    lookOf: (visit) => (visit === 'sale' ? ['throne', { animal: compoundWith('throne') }] : ['abacus', { animal: compoundWith('abacus') }]),
    visits: {
      'loan-1': {
        words: 'I lend you a lot of gold today, dear fellow. You only pay me a little every week. Will you take it?',
        thanks: 'There. A chest full of gold, and a friend. The friend is free.', sorry: 'Quite right. I stay near. A friend is always near an empty chest.', answers: { yes: 'Thank you', no: 'No, thanks' },
      },
      'loan-2': {
        words: 'I lend you a lot of gold. You pay me a little every week, until you pay it all back. Will you take it?',
        thanks: 'How young your chest looks, now that it is full!', sorry: 'Then I wait, dear fellow. I can hear your chest from my garden.', answers: { yes: 'Thank you', no: 'No, thanks' },
      },
      ...all({
        'interest-1': {
          words: 'Today I only want the interest. What I lent you, you still owe me. Will you pay the interest?',
          thanks: 'Thank you. You still owe me just as much as before.', sorry: 'Never mind. Then I take the thing with my red seal on it.',
        },
        'interest-2': {
          words: 'The week is over, so I want my interest again. Will you pay it?',
          thanks: 'Thank you. And you still owe me just as much. Is that not restful?', sorry: 'I am not cross. I only take the thing with the red seal.',
        },
        'interest-3': {
          words: 'The interest is a little higher this week. It grows, like a child. Will you pay it?',
          thanks: 'You pay so nicely. I hope that you never stop.', sorry: 'Dear, dear. Then I take the thing with the red seal. I brought a blanket.',
        },
        'interest-4': {
          words: 'So, dear fellow, I want the interest again, as always. Will you pay it?',
          thanks: 'Until next week, then. And the week after. And the week after that.', sorry: 'As you like. Then I take the thing with the red seal.',
        },
        robbed: {
          words: 'I had a great fright. So the interest is much higher this week. Will you pay it?',
          thanks: 'That calms me. Now I only need a better window.', sorry: 'Then I begin again. I take the thing with the red seal.',
        },
      }, { answers: { yes: 'Pay it', no: 'Not today' } }),
      all: {
        words: 'But we had such a nice time! Will you really pay back everything today, and not only the interest?',
        thanks: 'All of it! I count it twice. Now you owe me nothing. How sad.', sorry: 'Only the interest, then. Why hurry? I am never in a hurry.', answers: { yes: 'All of it', no: 'Only interest' },
      },
      slippers: {
        words: 'I need some wood for a footstool. Then I can sit down and rest. Will you give me the wood?',
        thanks: 'Now I can rest. I have wanted to for thirty years.', sorry: 'Then I must keep walking, until I fall over.', answers: { yes: 'A footstool', no: 'No stool' },
      },
      beans: {
        words: 'I lend you one bean, and every day you owe me one more. Is that good for you? Will you buy the answer?',
        thanks: 'No, dear fellow. It is bad for you. And now think of my gold.', sorry: 'Then keep the bean, and think about it.', answers: { yes: 'Tell me', no: 'No riddles' },
      },
      sale: {
        words: 'I sell you the throne, and all your other things with it. It costs a lot of gold. Will you buy them back?',
        thanks: 'Sit down, sit down! It is still warm. I sat in it.', sorry: 'Then I keep it, dear fellow. I can wait.', answers: { yes: 'Buy it back', no: 'I like barrels' },
      },
    },
    choose(self) {
      if (villains.hasWon('compound')) return 'sale';
      if (!villains.owes) return self.seen.length > 0 ? 'loan-2' : 'loan-1';
      if (villains.isRobbed) return 'robbed';
      const visit = FIRST_YEAR[villains.turn] ?? EVER_AFTER[(villains.turn - FIRST_YEAR.length) % EVER_AFTER.length];
      // Nobody is asked for everything who has not got it. Then comes the small thing that he has not heard for the longest time.
      return visit === 'all' && !villains.canPayAll() ? ['slippers', 'beans', 'interest-4'].sort((a, b) => self.seen.indexOf(a) - self.seen.indexOf(b))[0] : visit;
    },
  };

  const TRAYS = { door: 'key', letters: 'letter', queue: 'fish', count: 'purse', papers: 'papers', crown: 'crown', pillow: 'pillow', soup: 'soup', sit: 'pillow', mirror: 'letter', steps: 'crown' };
  const vesper = {
    name: 'Vesper Silk', voice: 'stranger', tone: 2.4, mark: 'hush', from: 7, early: 1,
    every: () => (villains.isBeaten('vesper') ? NEVER_AGAIN : villains.hasWon('vesper') ? 7 : 6),
    lookOf(visit) {
      const { [visit]: thing } = TRAYS;
      return [`${villains.steps}-${thing}`, vesperWith(villains.steps, thing)];
    },
    visits: {
      ...all({
        door: {
          words: 'Your door is much too heavy for a king. May I stand there, and open it for you?',
          thanks: 'Thank you, sire. From now on I decide when it opens.', sorry: 'As you wish, sire. Then I only stand near it.',
        },
        letters: {
          words: 'There is a letter from your neighbour. You have so much to do. May I answer it for you?',
          thanks: 'It is sealed already, sire. I used your ring.', sorry: 'As you wish, sire. Mind the ink. It is very wet.',
        },
        queue: {
          words: 'Some of them smell of fish. May I decide who comes in to you, and who goes home?',
          thanks: 'You will hardly notice it, sire. It will only be quieter.', sorry: 'Then let them all in, sire. I shall open a window.',
        },
        count: {
          words: 'Give me the key of your chest, and I count your gold every evening. May I have the key?',
          thanks: 'There, sire. I found some coins that you had missed.', sorry: 'As you wish, sire. It begins with one.',
        },
        papers: {
          answers: { yes: 'Sign them', no: 'I read them' },
          words: 'They are long and dull, and the light is bad. Will you sign them, and not read them?',
          thanks: 'Here, sire. And here. And once more here.', sorry: 'You wish to read them, sire? All of them?',
        },
        crown: {
          words: 'You need a rest from it. May I wear the crown for you, only on Mondays?',
          thanks: 'It hardly weighs a thing, sire. I had expected more.', sorry: 'Of course, sire. It was only an idea.',
        },
        pillow: {
          words: 'I also lay in it for a little, to make it warm. May I do that every night?',
          thanks: 'Sleep well, sire. I shall tell you how it was.', sorry: 'Then it stays cold, sire. Like me.',
        },
        soup: {
          words: 'Here is a little bread. May I decide from now on what you eat?',
          thanks: 'Very wise, sire. You were not hungry.', sorry: 'Then please blow on it yourself, sire.',
        },
      }, { answers: { yes: 'Very well', no: 'I do that' } }),
      sit: {
        words: 'But my feet hurt. May I sit down on the step of your throne?',
        thanks: 'Thank you, sire. How different it all looks from here. Next, please!', sorry: 'Of course, sire. I can also stand. I only sway a little.', answers: { yes: 'Sit down', no: 'Stand' },
      },
      mirror: {
        words: 'If you do not like me, I go away for ever. May I stay?',
        thanks: 'I knew it, sire. I had not packed.', sorry: 'Oh. Then I must go, sire. I did not think that you could do it.', answers: { yes: 'Stay', no: 'Go' },
      },
      steps: {
        words: 'You want to get up to your chair? Then you must pay me first. Will you pay?',
        thanks: 'Quickly, then, sire. And do not touch my collar.', sorry: 'But sire, who will do everything then? You?', answers: { yes: 'Pay him', no: 'Off my steps!' },
      },
    },
    choose(self, others, nextOf) {
      if (villains.hasWon('vesper')) return 'steps';
      if (self.noes >= 2 && self.seen.at(-1) !== 'mirror') return 'mirror';
      if (villains.steps >= COLLAR_MOST - 1 && self.seen.at(-1) !== 'sit') return 'sit';
      return nextOf(self, ['door', 'letters', 'queue', 'count', 'papers', 'crown'], ['pillow', 'soup', 'letters', 'papers']);
    },
  };

  const pinch = {
    name: 'Miss Primrose Pinch', voice: 'lilac', tone: 2.6, mark: 'ding', from: 8, early: 1,
    every: () => (villains.isBeaten('pinch') ? 13 : villains.hasWon('pinch') ? 9 : 6),
    lookOf(visit) {
      if (visit.startsWith('kids')) return ['home', threeAtHome];
      const age = Math.min(COATS, { coats: 0, shoes: 1, bread: 2 }[visit] ?? COATS);
      return [`${villains.hats}-${age}`, pinchWith(villains.hats, age)];
    },
    visits: {
      ...all({
        coats: {
          words: 'My poor orphans need warm coats, Majesty! I collect for them in this little box! Will you give me gold for the coats?',
          thanks: 'Ding, ding! It goes straight to my head! I mean, to my heart!', sorry: 'Did you hear, darlings? The king says no. Look sadder, please.',
        },
        shoes: {
          words: 'My poor orphans have holes in their shoes, Majesty! Will you give me gold for new ones?',
          thanks: 'You are an angel! Darlings, carry the money! Not so near your pockets!', sorry: 'Then they walk on their socks! Which socks, darling? Quite right!',
        },
        roof: {
          words: 'It rains on their little beds, Majesty! Will you give me gold for a new roof?',
          thanks: 'It will go over all our heads! Over mine first!', sorry: 'Then hold up your hands, darlings! It is only water!',
        },
        choir: {
          words: 'Hunger makes a voice so clear, Majesty! Will you give me gold for the song?',
          thanks: 'Bravo! Bow, darlings! Lower! Mind my hat!', sorry: 'Stop, darlings! He has not paid for the end!',
        },
        song: {
          words: 'It has nine verses, Majesty! Will you give me gold? Then they stop after the second one!',
          thanks: 'What a kind ear! Stop, darlings! Stop!', sorry: 'All nine, darlings! And slowly!',
        },
        cake: {
          words: 'I will eat one, and tell them how it was! Will you give me gold for a cake?',
          thanks: 'With cream! I shall tell them everything!', sorry: 'Then I tell them about yesterday\'s cake!',
        },
      }, { answers: { yes: 'Poor things', no: 'No' } }),
      bread: {
        words: 'Gold is much lighter to carry, Majesty! Will you give me gold for them, and no bread?',
        thanks: 'So light! You would not believe how light it is!', sorry: 'Here? Now? Oh. They are eating. Who said that you may sit down?', answers: { yes: 'Gold for her', no: 'Bread for them' },
      },
      leave: {
        words: 'If nobody pays, I go away, and you never see me again! Will you pay me?',
        thanks: 'I knew it! Come, darlings, the shops are still open!', sorry: 'Then I go! Come, darlings! Darlings? Who will hold my hat?', answers: { yes: 'Pay her', no: 'Then go' },
      },
      grand: {
        words: 'It has mirrors, and a room for my hats! Will you give me a lot of gold to build it?',
        thanks: 'My name goes over the door! In gold! It is a long door!', sorry: 'No house? But I have so many hats... ouch! My box!', answers: { yes: 'Build it', no: 'No house' },
      },
      street: {
        words: 'Now I want a street with my name! Will you pay for the sign? The darlings will hold it up!',
        thanks: 'Higher, darlings! I must see it from my window!', sorry: 'No? Oh! The wind! My hat! MY HAT!', answers: { yes: 'A street', no: 'No street' },
      },
      kids: {
        name: 'Dot, Bo and Small Ida', mark: 'giggle', voice: 'child', tone: 1,
        words: 'We made you a cushion, out of one of her hats. Do you want it?',
        thanks: 'There is a cherry on it. Do not sit on the cherry.', sorry: 'Then the dog gets it. He asked us twice.', answers: { yes: 'Thank you', no: 'For the dog' },
      },
      'kids-2': {
        name: 'Dot, Bo and Small Ida', mark: 'giggle', voice: 'child', tone: 1,
        words: 'We want to look for him, but first we need some bread. Will you give us some?',
        thanks: 'Ida looks down, Bo looks up, and I hold the bread.', sorry: 'Then we look without bread. We shall not look long.', answers: { yes: 'Find him', no: 'Not today' },
      },
    },
    choose(self, others, nextOf) {
      if (villains.isBeaten('pinch')) return self.seen.at(-1) === 'kids' ? 'kids-2' : 'kids';
      if (villains.hasWon('pinch')) return 'street';
      if (self.noes >= 2) return 'leave';
      if (villains.hats >= HATS_MOST - 1 && self.seen.at(-1) !== 'grand') return 'grand';
      return nextOf(self, ['coats', 'shoes', 'bread', 'roof', 'choir'], ['song', 'cake']);
    },
  };

  const crabbe = {
    name: 'Judge Hardiman Crabbe', voice: 'basil', tone: -1.2, rank: 'court', mark: 'gavel', from: 9, early: 1,
    every: () => (villains.isBeaten('crabbe') ? 20 : 7),
    lookOf(visit) {
      if (visit === 'free') return ['free', crabbeWith('villainLogsWished')];
      const length = Math.min(LIST_MOST, villains.laws.length);
      return [`${length}`, crabbeWith(`villainList${length}`)];
    },
    visits: {
      ...all({
        laugh: {
          words: 'My first law: nobody may laugh on Sundays. Whoever laughs pays you. Will you sign it?',
          thanks: 'Signed. Laugh now, if you must. Today it is still free.', sorry: 'I write it down, sire: the king likes laughing.',
        },
        chimney: {
          words: 'Many chimneys here are crooked. Whoever has one should pay you. Will you sign this law?',
          thanks: 'Signed. I shall measure them all myself.', sorry: 'Then I must look at the ground, sire. It is crooked, too.',
        },
        sing: {
          words: 'My new law: nobody may sing without a good reason. Whoever sings pays you. Will you sign it?',
          thanks: 'Signed. Now listen, sire. Nothing. How beautiful.', sorry: 'Then they go on singing, sire. In the morning, too!',
        },
        lamps: {
          words: 'People should sleep at night. Whoever has a lamp in the window pays you. Will you sign this law?',
          thanks: 'Signed. Good people do not need to see at night.', sorry: 'Then the lamps stay, sire. And people stay up, and talk!',
        },
        late: {
          words: 'Whoever comes late should pay you. Whoever comes early should pay, too. Will you sign this law?',
          thanks: 'Signed, at the right moment. You had one second left.', sorry: 'Then nobody knows when he is, sire.',
        },
        whistle: {
          words: 'It was the wind, they say. Whoever whistles should pay, also the wind. Will you sign this law?',
          thanks: 'Signed. Now I must find out where the wind lives.', sorry: 'Somebody whistled again, sire! Right in my ear!',
        },
        stairs: {
          words: 'Everybody should use every step. Whoever jumps pays you. Will you sign this law?',
          thanks: 'Signed. One step after the other, please.', sorry: 'Then let them jump, sire. I shall close my eyes.',
        },
      }, { answers: { yes: 'Sign it', no: 'No such law' } }),
      kings: {
        words: 'My last law is for kings. You may only sit when I allow it. Will you sign it?',
        thanks: 'Signed. You may sit, sire. Until four.', sorry: 'No? But no king ever said no to it! I must look it up.', answers: { yes: 'Sign it', no: 'No' },
      },
      repeal: {
        words: 'Perhaps nobody wants my laws. Shall I take all of them with me, and go home?',
        thanks: 'Then I go home. Left foot first.', sorry: 'My laws may stay? Thank you, sire! I shall write more!', answers: { yes: 'Go home', no: 'Stay here' },
      },
      crooked: {
        words: 'You sit crooked, three fingers to the left. A king who sits crooked must pay. Will you pay?',
        thanks: 'Better. Now breathe evenly. I am counting.', sorry: 'You do not pay? Then what can I do? I have no law for that!', answers: { yes: 'Pay', no: 'I sit my way' },
      },
      free: {
        words: 'My own chimney is crooked now, and I love it. Will you give me some wood for the fire?',
        thanks: 'It smokes round the corner, sire. You must see it!', sorry: 'Then I only look at it. It is still beautifully crooked.', answers: { yes: 'Take the wood', no: 'Not today' },
      },
    },
    choose(self, others, nextOf) {
      if (villains.isBeaten('crabbe')) return 'free';
      if (villains.hasWon('crabbe')) return 'crooked';
      if (self.noes >= 2) return 'repeal';
      if (villains.laws.length >= LAWS_BEFORE_THE_LAST) return 'kings';
      return nextOf(self, ['laugh', 'chimney', 'sing', 'lamps', 'late'], ['whistle', 'stairs']);
    },
  };

  const MAY_SHE = { yes: 'You may', no: 'You may not' };
  const RESCUES = { // whom she can visit for the king, and when there is something to fetch
    compound: () => Object.values(villains.away).includes('compound'),
    glove: ({ glove }) => (glove?.yeses ?? 0) > 0,
    pinch: () => villains.hats >= 2 && !villains.isBeaten('pinch'),
  };
  const magpie = {
    name: 'The Magpie', voice: 'lilac', tone: -1.4, mark: 'feather', from: 6, early: 1,
    every: () => (villains.ends.magpie ? 9 : 6),
    lookOf(visit) {
      const item = { swap: 'villainGoldCrown', lock: 'villainUmbrellaLock' }[visit] ?? 'villainCard';
      return [item.replace('villain', '').toLowerCase(), magpieWith(item)];
    },
    visits: {
      ...all({
        spoons: {
          words: 'I would like to steal your silver spoons on Thursday. May I?',
          thanks: 'How kind! Then I only take the small ones. Otherwise it is too easy.', sorry: 'You say no? Wonderful! Now I must take them all.',
        },
        buttons: {
          words: 'Tomorrow I would like to steal the buttons of your guard. He will be wearing them. May I?',
          thanks: 'Thank you! Then he may keep his trousers.', sorry: 'A no! Thank you! Then I take his helmet as well.',
        },
        cloth: {
          words: 'The large cloth behind your throne is dirty. I would like to steal it tonight. May I?',
          thanks: 'Then you get it back, and clean. I only want to see if I can carry it.', sorry: 'A no! Then I take it, and I keep it.',
        },
        shoe: {
          words: 'I would like to steal your left shoe on Friday. Then I bring it back. May I?',
          thanks: 'Keep your foot in it, please. That makes it harder.', sorry: 'A no! Then I take both, and I keep them.',
        },
        compound: {
          words: 'I would like to steal them from him, and bring them back to you. May I?',
          thanks: 'Then I go tonight. He sleeps with his abacus in his arms.', sorry: 'No? You are good to him. He is not good to you.',
        },
        glove: {
          words: 'I would like to steal that tin, and bring it to you. May I?',
          thanks: 'Then I go tonight. She has the worst lock in town.', sorry: 'Then it stays there, and you go on paying.',
        },
        pinch: {
          words: 'I would like to steal something there, and I do not mean the hats. May I?',
          thanks: 'Good. They are not heavy. That is what makes me angry.', sorry: 'No? Then I take a hat, and I am cross with you.',
        },
      }, { answers: MAY_SHE }),
      lock: {
        words: 'Your lock is so bad that every thief laughs at it. Will you buy a better one from me?',
        thanks: 'Do not show it to anybody. Not even to me.', sorry: 'Then I hope that only nice thieves come.', answers: { yes: 'Buy it', no: 'No, thanks' },
      },
      royal: {
        words: 'I do not want to steal from you any more. May I live in your window?',
        thanks: 'Then I bring back everything that I took from you.', sorry: 'Quite right. I would not trust me, either.', answers: { yes: 'Move in', no: 'Not here' },
      },
      crown: {
        words: 'Now I want the best thing that you have. It is the crown on your head. May I steal it tonight?',
        thanks: 'I may? Then it is no fun. Keep your crown. I think I will stay here.', sorry: 'Wonderful! Then I come at midnight. Sleep well!', answers: MAY_SHE,
      },
      swap: {
        words: 'It is too heavy for me. Will you buy it back? Then you also get the rest of your things.',
        thanks: 'I missed asking you things. I think I will live in your window.', sorry: 'Then do not go out in the rain, please.', answers: { yes: 'Buy it back', no: 'I like paper' },
      },
      beam: {
        words: 'Another thief will come over the roofs tonight. Shall I send him away?',
        thanks: 'I shall be very polite. That frightens them.', sorry: 'Then I only watch. But I do not like it.', answers: { yes: 'Send him away', no: 'Leave him' },
      },
      dust: {
        words: 'My pigeons are hungry, and they are easily hurt. Will you give them some bread?',
        thanks: 'They say thank you. They say it on your steps, I am afraid.', sorry: 'I shall tell them. They will not like it.', answers: { yes: 'For the birds', no: 'No bread' },
      },
    },
    choose(self, others, nextOf) {
      const last = self.seen.at(-1);
      const rescue = Object.keys(RESCUES).find((who) => !self.seen.slice(-3).includes(who) && RESCUES[who](others) && (who !== 'glove' || !self.seen.includes(who)));
      if (villains.hasWon('magpie')) return 'swap';
      if (villains.isBeaten('magpie')) return rescue ?? nextOf(self, [], ['beam', 'dust', 'lock']);
      if (villains.dares >= DARES) return 'crown';
      if (self.yeses >= TRUST && last !== 'royal') return 'royal';
      if (last && !Object.hasOwn(RESCUES, last) && rescue) return rescue;
      return nextOf(self, villains.isAway('tapestry') ? ['spoons', 'buttons'] : ['spoons', 'buttons', 'cloth'], ['lock', 'shoe']);
    },
  };
  ['spoons', 'buttons', 'cloth', 'shoe', 'compound', 'glove', 'pinch'].forEach((visit) => { magpie.visits[visit].counts = true; });

  Object.assign(COURT_REGULARS, { compound, vesper, pinch, crabbe, magpie });

  // ================================================================ what the others say because of them
  // Once, when it is true, somebody who is known already comes with this visit instead of his own next one.
  function comesOnceWith(who, visit, { looksLike, isTrue, ...said }) {
    const person = COURT_REGULARS[who];
    const { choose, lookOf } = person;
    person.visits[visit] = said;
    person.choose = (self, others, nextOf) => (!self.seen.includes(visit) && self.seen.length > 0 && isTrue(others) ? visit : choose(self, others, nextOf));
    person.lookOf = (name) => lookOf(name === visit ? looksLike : name);
  }

  comesOnceWith('nella', 'fined', {
    looksLike: 'oil', isTrue: ({ nella }) => villains.laws.includes('lamps') && !nella.seen.includes('home') && nella.noes < 2,
    words: 'If I cannot pay, I must put out the lamp. Will you pay for me?',
    thanks: 'Then it can burn on. Thank you.', sorry: 'I have a chair. I can sell it.', answers: { yes: 'Pay for her', no: 'Not today' }, counts: true,
  });
  comesOnceWith('hollow', 'pity', {
    looksLike: 'own', isTrue: () => villains.isTownHushed,
    words: 'I would like the last echo of it, and I pay you for it. Will you sell it to me?',
    thanks: 'Signed. It weighs nothing. I am sorry for you.', sorry: 'Keep it, then. Somebody may want to know how it went.', answers: { yes: 'Sell it', no: 'It stays' },
  });
  comesOnceWith('jory', 'sorted', {
    looksLike: 'leg', isTrue: () => villains.steps >= 3,
    words: 'It was such a shock! Will you give a poor man some gold?',
    thanks: 'Bless you! I limp on both legs now, and it is real!', sorry: 'Then come and see it, sir! He keeps the coins on a plate!', answers: { yes: 'Poor man', no: 'Show me' },
  });
  comesOnceWith('glove', 'robbed', {
    looksLike: 'glass', isTrue: () => villains.isTinGone,
    words: 'I need gold for a new tin and a good lock. Will you pay?',
    thanks: 'So wise. Now nothing can happen to me, either.', sorry: 'But who protects the people who protect people?', answers: { yes: 'Pay her', no: 'What a pity' },
  });
}
