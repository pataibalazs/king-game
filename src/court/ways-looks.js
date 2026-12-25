// How the people of ways.js look. Whoever has to be read has something to read on him: the three hats of Bartolo sink with every no,
// Etta counts on her fingers, the hat of Bob sits on his head or on his foot, and the box of Dora shines or does not.
// WAY_LOOKS[name](state) gives a look. Every state has a drawing of its own, so each of them needs an id of its own as well.
const WAY_LOOKS = {};
const WAY_DREAMS = {}; // what Yorick dreams of, as rows of squares: thing -> layer
{
  const P = PALETTE;
  const WHITE = '#ffffff';
  const INK = {
    k: OUTLINE, K: P.black[1], j: P.black[2], J: P.black[3], i: P.black[4],
    W: WHITE, w: P.white[2], v: P.white[1],
    r: P.red[3], R: P.red[2], q: P.red[1],
    y: P.gold[3], Y: P.gold[4], g: P.gold[2], G: P.gold[1],
    o: P.orange[3], O: P.orange[2], a: P.orange[4],
    b: P.blue[3], B: P.blue[2], c: P.blue[4], C: P.blue[1],
    n: P.wood[4], N: P.wood[3], m: P.wood[2], M: P.wood[1],
    d: P.brown[3], D: P.brown[2], e: P.brown[1],
    l: P.leaf[3], L: P.leaf[4], z: P.leaf[2], Z: P.leaf[1],
    s: P.stone[3], S: P.stone[4], x: P.stone[2], X: P.stone[1],
    p: P.pink[3], Q: P.pink[2], I: P.pink[4],
    f: P.plaster[3], F: P.plaster[4], A: P.plaster[2],
    u: P.purple[2], U: P.purple[3], V: P.purple[4],
    t: P.teal[3], T: P.teal[2], h: P.skin[3], H: P.skin[2],
  };
  const draw = (brush, left, top, rows) => brushRows(brush, rows, INK, left, top);
  const held = (left, top, rows, hand) => rowsItem(left, top, INK, rows, hand);
  const brushOn = (layer, left = 0, top = 0) => (x, y, width, height, color) => layer.rect(left + x, top + y, width, height, color);

  // Each state is drawn once and then stays the same object, because the drawings are kept by it.
  const known = new Map();
  const addLook = (name, lookFor) => {
    WAY_LOOKS[name] = (state = '') => {
      const id = `way-${name}${state === '' ? '' : `-${state}`}`;
      if (!known.has(id)) known.set(id, { id, ...lookFor(state) });
      return known.get(id);
    };
  };

  // ---- Bartolo Thrice: round, a moustache with two waves, and three hats on top of each other
  const THREE_HATS = [
    '......y.......', '.....rry......', '....rRRR......', '....RRRR......', '..zzzzzzzz....', '...llLlzz.....', '...llllzz.....', '.CCCCCCCCCCCC.', '...bbbbBBB....', '..bbbbbBBBB...', '..bcbbbBBBB...', 'CCCCCCCCCCCCCC',
  ];
  [0, 1, 2, 3].forEach((sunk) => { // so many squares lower: at last he hardly sees the king
    HATS[`wayThreeHats${sunk}`] = (brush) => {
      draw(brush, 2, 7, ['K.....K.', 'KKKKKKKK', '.KK..KK.']);
      draw(brush, -1, -9 + sunk * 2 - (sunk > 1 ? 1 : 0), THREE_HATS);
    };
  });
  const tradersVest = (brush) => {
    draw(brush, 3, 11, ['YyYyYy', 'YyYyYy', 'YyYyYy', 'YyYyYy', 'YyYyYy']);
    [12, 14].forEach((y) => brush(7, y, 1, 1, OUTLINE));
  };
  Object.assign(ITEMS, {
    wayKettle: held(11, 8, ['..xxxxxx..', '.x......x.', 'x........x', 'ssssssssss', '.SSsssxxx.', '.SssssxxX.', '.SssssxxX.', '..ssssxX..', '...XXXX...']),
    wayDog: held(12, 6, ['..mm...mm.', '.mnnnnnnm.', 'mmnknnknmm', 'mm.nnnn.mm', '...nkkn...', '...nnnn...', '...rrrr...', '..nnnnnn..', '..nffffn..', '..nffffn..', '..nn..nn..']),
    wayBell: held(11, 4, ['....yy....', '...y..y...', '....yy....', '...yYgg...', '..yYkgGg..', '..yYgkGg..', '..yYkggG..', '..yYgkgG..', '.yYYggkGG.', 'yyyyyygGGG', '....GG....']),
    wayDonkey: held(11, 0, ['.xx..xx...', '.xs..xs...', '.xs..xs...', '..xssss...', '..sssssss.', '..sskssssf', '..ssssssff', '..sssssfff', '...ssrrrr.', '...sssss..', '...sssss..', '...xxxxx..', '....D.....', '...D......', '..hD......']),
    wayBoots: held(11, 7, ['DDD..DDD..', 'dDe..dDe..', 'dDe..dDe..', 'dDe..dDe..', 'dDDe.dDDe.', 'dDDDDdDDDD', 'eeeeeeeeee']),
    wayLamp: held(11, 3, ['...ggg....', '..g...g...', '..yyyyy...', '.y.aYa.y..', '.y.YWY.y..', '.y.aYa.y..', '.y..o..y..', '.yyyyyyy..', '..ggggg...']),
    wayCarpet: held(12, -2, ['.qqqqq.', 'qRrRrRq', 'yYyYyYy', 'qRrRrRq', 'CbBbBbC', 'qRrRrRq', 'yYyYyYy', 'qRrRrRq', 'CbBbBbC', 'qRrRrRq', 'yYyYyYy', 'qRrRrRq', 'CbBbBbC', 'qRrRrRq', 'yYyYyYy', 'qRrRrRq', '.qqqqq.']),
  });
  const WARES = { kettle: 'wayKettle', carpet: 'wayCarpet', dog: 'wayDog', bell: 'wayBell', donkey: 'wayDonkey', boots: 'wayBoots', lamp: 'wayLamp' };
  addLook('bartolo', (state) => { // "kettle-2": what he sells, and how far his hats have come down
    const [ware, sunk] = state.split('-');
    return { build: 'round', hair: 'black', top: 'purple', legs: 'red', skin: 'tan', hat: `wayThreeHats${sunk}`, front: tradersVest, item: WARES[ware] };
  });

  // ---- Count Presto: everything on him still flies backwards, because he has only just stopped
  HATS.wayPlume = (brush) => {
    draw(brush, -10, -8, ['.......IIppp........', '....IIpppppppp......', '..IIppppQQQQppp.....', 'IIpppQQQ...QQpp.....', '.ppQQ........Qpp....', '..Q.........CBppBB..', '..........CCBBBBBBB.', '..........CbbBBBBBB.', '........yyyyyyyyyyyy', '.........CCCCCCCCCCCC']);
    draw(brush, 6, 7, ['K...K', '.KKK.']);
  };
  const flyingCape = (brush) => draw(brush, -11, 9, [
    '........rRRR', '.....rrrRRRR', '..rrrrrRRRRR', 'rrrrRRRRRRRq', '.rrRRRRRRRqq', '..RRRRRRRqq.', 'rrrRRRRRqqq.', '..RRRRRqqq..', '....RRqqq...', '...RRRqq....', '.....qq.....',
  ]);
  const countsCollar = (brush) => { draw(brush, 2, 9, ['WWwWWwWW', '.WWwWWw.', '...yy...']); [13, 15].forEach((y) => brush(5, y, 2, 1, P.gold[3])); };
  ITEMS.wayHourglass = held(12, 4, ['yyyyyyyy', '.wW..w..', '.wyyyw..', '..yyw...', '...y....', '..w.w...', '.w.y.w..', '.wyyyw..', 'yyyyyyyy']);
  addLook('presto', () => ({ hair: 'black', top: 'blue', legs: 'white', hat: 'wayPlume', back: flyingCape, front: countsCollar, item: 'wayHourglass' }));

  // ---- Etta Andalso: a basket of flowers as a hat, and a large white glove with which she counts
  HATS.wayFlowerBasket = (brush) => {
    draw(brush, -2, -6, ['...rr..yy..pp...', '..rYr.yOy.pYp...', '.zrrlzlyyzlpplz.', 'nnnnnnnnnnnnnnnn', '.mNnmNnmNnmNnm..', '.NmNNmNNmNNmNm..', '..mmmmmmmmmmm...']);
    FACES.glasses(brush, {});
  };
  // Whoever is counted stands up straight, the others are bent. The thumb is the fifth and comes last.
  const countingHand = (count) => {
    const fingers = (y) => [0, 1, 2, 3].map((i) => (i < Math.min(count, 4) || y > 4 ? 'WW' : '..')).join('.');
    const thumb = count > 4 ? ['..WW', '.WWW', 'WWW.', 'WW..'] : ['....', '....', 'w...', 'w...'];
    return held(12, -7, [
      ...[0, 1, 2, 3, 4, 5].map((y) => `.${fingers(y)}`), `.WWWWWWWWWWW${thumb[0]}`, `.WWWWWWWWWWW${thumb[1]}`, `.WWWwwwwwWWW${thumb[2]}`, `.WWWWWWWWWWW${thumb[3]}`, '..wWWWWWWWw', '...wwwwwww.', '....zll....', '...zll.....', '...zll.....', '..zll......', '.zll.......', 'zll........',
    ]);
  };
  const ettasScarf = (brush) => draw(brush, 1, 9, ['pIpIpIpI', '.pIpIpI.', '...pI...']);
  [0, 1, 2, 3, 4, 5].forEach((count) => { ITEMS[`wayFingers${count}`] = countingHand(count); });
  addLook('etta', (count) => ({ build: 'round', hair: 'white', style: 'bun', top: 'leaf', skirt: true, apron: true, hat: 'wayFlowerBasket', front: ettasScarf, item: `wayFingers${count}` }));

  // ---- Pim: more scarf than child, and a wooden duck that follows on a string
  HATS.wayWoolCap = (brush) => {
    draw(brush, -1, -5, ['.....WW.......', '....WWww......', '...bbbbbB.....', '..bcbbbbBB....', '.bcbbbbbbBB...', '.bbbbbbbbBB...', '.CBCBCBCBCB...', '.BCBCBCBCBC...']);
    draw(brush, 0, 7, ['.RrRrRrRrRr.', 'RrRrRrRrRrR.', '.RrRrRrRrR..']); // up to the nose
  };
  const longScarf = (brush) => draw(brush, -6, 9, ['.....RrR', '...RrRrR', '.RrRrR..', 'RrRr....', 'rRr.....', 'r.R.....']);
  const duckOnString = (brush) => {
    draw(brush, -14, 12, ['...yy.......', '..yyky......', '.oyyy.......', '..yyyyyy....', '..yYyyyg.DDD', '..yyyygg....', '..xx.xx.....']);
  };
  addLook('pim', () => ({ build: 'child', hair: 'orange', style: 'spiky', top: 'teal', legs: 'brown', hat: 'wayWoolCap', back: duckOnString, front: longScarf }));

  // ---- Ambassador Bob: his coat is buttoned on the back, and the hat is where a hat sits, or it is not
  const BOBS_HAT = ['.........yY......', '......tttyytt....', '...ttttttyytttt..', 'yttTTTTTTTTTTTTty', '.yyTTTTTTTTTTTyy.', '...yyyyyyyyyyy...'];
  HATS.wayBobsHat = (brush) => draw(brush, -3, -4, BOBS_HAT);
  HATS.wayBobsTuft = (brush) => { draw(brush, 4, -3, ['.O.O', 'O.OO', '.OO.']); };
  const bobsCoat = (hatOnFoot) => (brush) => {
    draw(brush, 0, 10, ['y..........y', 'yy........yy', '............', '...TTTTTT...', '...TyyyyT...', '...TTTTTT...']);
    draw(brush, 2, 7, ['O......O', '.OOOOOO.']);
    if (hatOnFoot) draw(brush, 2, 18, ['......yY......', '...ttttyttt...', '.tttttyyttttt.', 'yTTTTTTTTTTTTy', '.yyyyyyyyyyyy.']);
  };
  addLook('bob', (place) => ({ hair: 'orange', style: place === 'foot' ? 'bald' : undefined, top: 'gold', legs: 'teal', hat: place === 'foot' ? 'wayBobsTuft' : 'wayBobsHat', front: bobsCoat(place === 'foot') }));

  // ---- Nobody, when his face has fallen off: a pale thing in grey that holds the empty face in its hand
  const noFace = (brush) => { brush(1, 2, 10, 7, SKIN_TONES.pale[3]); brush(8, 2, 3, 6, SKIN_TONES.pale[2]); draw(brush, 4, 4, ['vv.vv']); };
  const TAIL = ['....vv', '...vww', '...vw.', '...vw.', 'v..vw.', 'vw.vww', '.vwwwv', '..vvv.'];
  const tail = (brush) => draw(brush, -7, 13, TAIL);
  ITEMS.wayEmptyFace = held(12, 6, ['.nnnnn.', 'nhhhhhn', 'hh.h.hh', 'hh.h.hh', 'hhhhhhh', '.hrrrh.', '..hhh..']);
  addLook('nobody', () => ({ skin: 'pale', style: 'bald', top: 'stone', legs: 'stone', face: noFace, back: tail, item: 'wayEmptyFace' }));

  // The look of a guest, with one thing that is wrong. "null" is somebody whom nobody can play.
  WAY_LOOKS.playedBy = (look, flaw) => {
    const id = `${look.id ?? JSON.stringify(look)}-played-${flaw}`;
    if (!known.has(id)) {
      const played = { ...look, id };
      // The older people have no drawing in the cast: they only name their glasses, and two of their skins are not known there.
      if (typeof look.face === 'string') played.face = (brush) => FACES[look.face](brush, look);
      if (look.skin) SKIN_TONES[look.skin] ??= PALETTE[look.skin];
      if (flaw === 'tail') played.back = (brush, pose) => { look.back?.(brush, pose); tail(brush); };
      if (flaw === 'shadow') figuresKnown.set(played, { ...figureOf(look), shadow: { x: 0, radius: 0 } });
      known.set(id, played);
    }
    return known.get(id);
  };

  // ---- Old Yorick Yawn: a night cap that is longer than he is, a beard to his belt, and a pillow
  HATS.wayNightCap = (brush) => {
    draw(brush, 3, 7, ['WW.WW.WW', 'WWWWWWWW', 'WWWW.WWW', 'wWWWWWWW', '.WWWWWWw', '.wWWWWWw', '..WWWWw.', '..wWWWw.', '...WWw..', '...wWw..', '....w...']); // a beard to his belt
    draw(brush, -9, -5, ['.........bbcbb......', '.......bbbcbbbb.....', '.....bbbCbbbbbbb....', '....bbbCCbbcbbbbb...', '...bbbC.bbbcbbbbbB..', '...bbC..WWWWWWWWWW..', '...bb...wwwwwwwwww..', '...bB...............', '..bbB...............', '.WWw................', 'WWWww...............', '.WWw................']);
  };
  ITEMS.wayPillow = held(9, 8, ['.c......c..', 'ccbccccbcc.', '.ccWcccWcb.', '.cccWcccWb.', '.cWcccWccb.', '.ccWcccWcb.', 'cbbbbbbbbbB', '.B......B..']);
  addLook('yorick', () => ({ build: 'old', hair: 'white', top: 'white', skirt: true, hat: 'wayNightCap', item: 'wayPillow' }));

  const dreamOf = (rows) => {
    const layer = new PixelLayer(13, 10);
    layer.map(rows, INK, 0, 0);
    return layer;
  };
  Object.assign(WAY_DREAMS, {
    loaf: dreamOf(['.............', '...ddddddd...', '.ddoaoaoaodd.', 'doaaoaaoaaood', 'dooaooaooaood', 'dooooooooooDd', '.dDDDDDDDDDd.', '..ddddddddd..']),
    log: dreamOf(['.............', '..MMMMMMMMMM.', '.MnnMnNNNNNNM', 'MnMMnMNNmNNNM', 'MnMnMnMNNNNmM', 'MnMMnMmNNNNNM', '.MnnMmmmmmmM.', '..MMMMMMMMMM.']),
    coin: dreamOf(['....GGGGG....', '...GyyyyyG...', '..GyYWYyyyG..', '..GyWygyygG..', '..GyYygyygG..', '..GyyygyygG..', '..GyyyyyygG..', '...GggggggG..', '....GGGGG....']),
    goose: dreamOf(['.vvv.........', 'vWWWv........', 'oWkWv........', '.vWWv.....vv.', '..vWWvvvvvWv.', '..vWWWWWwwWv.', '..vWWWWwwWv..', '...vWWWWWv...', '....vvvvv....', '.....o.o.....']),
    bed: dreamOf(['m...........m', 'm...........m', 'mWWW........m', 'mWWWrrrrrrrrm', 'mrRrRrRrRrRrm', 'mRRRRRRRRRRRm', 'mmmmmmmmmmmmm', 'm...........m', 'M...........M']),
  });

  // ---- Madame Gavel: a wig like a tower with a small bird in it, one glass for one eye, and her hammer
  HATS.wayTowerWig = (brush) => {
    draw(brush, -2, -17, [
      '......bbb.......', '.....bcbkb......', '...B.bbbbbyy....', '...BBbbccb......', '....BbbccB......', '..nNnNnNnNnNn...', '...NnNnNnNnN....', '...wWWWWWWWv....', '..wWWvWWWvWWv...', '..WWvWWWvWWWv...', '..wWWWWWWWWvv...', '...vvvvvvvvv....', '..wWWWWWWWWWv...', '.wWWvWWWvWWWWv..', '.WWvWWWvWWWvWv..', '.wWWWWWWWWWWvv..', '..WWWWWWWWWWWW..',
      '.WWWWWWWWWWWWWW.', 'WWvW........WvWW', 'wWWv........wWWv', '.vv..........vv.',
    ]);
    draw(brush, 7, 4, ['yyy', 'y.y', 'y.y', 'yyy', '..y', '..y']);
  };
  const madamesCollar = (brush) => draw(brush, 1, 9, ['WwWwWwWwWw', '..yyyyyy..', '...yRRy...']);
  ITEMS.wayGavel = held(12, -4, ['.nN.....nN.', 'nnNNNNNNnNm', 'nnyNNNNynNm', 'nnyNNNNynNm', 'nnNmmmmmnNm', '.nN.nN..nN.', '....nN.....', '....nN.....', '....nN.....', '....nN.....', '...hhh.....', '...hhh.....', '....nN.....']);
  addLook('gavel', () => ({ hair: 'white', top: 'red', skirt: true, hat: 'wayTowerWig', front: madamesCollar, item: 'wayGavel' }));

  // ---- Little King Rufus: a crown of folded paper, a blanket for a cloak and a wooden spoon for a sceptre
  HATS.wayPaperCrown = (brush) => {
    draw(brush, -2, -8, ['.F....F....F....', '.FF..FFF..FF....', '.FFFFFfFFFFf....', '.FFfFFFfFFff....', '.FrFFbFFlFFf....', '.FFFFFFFFFff....', '.fFFFFFFFFff....', '.AAAAAAAAAAA....']);
  };
  const blanketCloak = (brush) => draw(brush, -6, 10, ['.....RrRr..', '....RrWrR..', '...RrRrRr..', '..RrWrRrW..', '..rRrRrRr..', '.RrRrWrRr..', '.rWrRrRrW..', 'RrRrRrRrR..', 'WrRrWrRrR..', 'wWwWwWwWw..']);
  ITEMS.waySpoon = held(12, -4, ['..nnnn', '.nNNNN', '.nNmmN', '.nNmmN', '..NNNm', '...Nm.', '...Nm.', '...Nm.', '...Nm.', '...Nm.', '...Nm.', '...Nm.', '..hhm.', '..hhm.', '...Nm.'], GUEST_CHILD_HAND);
  addLook('rufus', () => ({ build: 'child', hair: 'gold', top: 'blue', legs: 'white', hat: 'wayPaperCrown', back: blanketCloak, item: 'waySpoon' }));

  // ---- the family Elbow: checks, and the elbows of both of them stand out like the handles of a jug
  const elbows = (brush) => {
    draw(brush, -5, 10, ['....OoO.........OoO...', '..OoOoOoOoOoOoOoOoOo..', '.OoOo..oOoOoOoOo..oOo.', 'OoO....OoOoOoOoO....oO', '.oOo...oOoOoOoOo...oO.', '..oOoo.OoOoOoOoO.ooO..', '....hh.OoOoOoOoO.hh...']);
  };
  HATS.wayBowler = (brush) => draw(brush, -1, -5, ['....KKKKKK....', '...KjjKKKKK...', '..KjjKKKKKKK..', '..KjKKKKKKKK..', '..rrrrrrrrrr..', 'KKKKKKKKKKKKKK']);
  addLook('barney', () => ({ build: 'round', hair: 'red', top: 'orange', legs: 'brown', hat: 'wayBowler', front: elbows }));
  addLook('bonny', () => ({ build: 'round', hair: 'red', style: 'braids', top: 'orange', skirt: true, hat: 'wayBowler', front: elbows }));
  ITEMS.wayRolls = held(11, 7, ['..oo.oo.oo.', '.oaOoaOoaO.', 'nnnnnnnnnnn', '.mNmNmNmNm.', '.NmNmNmNmN.', '..mmmmmmm..']);
  addLook('baker', () => ({ hair: 'brown', style: 'bun', top: 'pink', skirt: true, apron: true, hat: 'baker', item: 'wayRolls' }));
  const nursesApron = (brush) => draw(brush, 3, 11, ['WWWWWw', 'WWrrWw', 'WrrrrW', 'WWrrWw', 'WWWWWw', 'WWWWWw', 'WWWWWw', 'WWWWWw', 'WWWWWw']);
  HATS.wayNurseCap = (brush) => { brush(0, -1, 11, 4, WHITE); brush(8, -1, 3, 4, P.white[2]); brush(-1, 2, 3, 8, P.white[2]); brush(4, 0, 3, 1, P.red[3]); brush(5, -1, 1, 3, P.red[3]); };
  ITEMS.wayNurseBag = held(11, 9, ['..DDDD..', '.D....D.', 'dddddddD', 'dDDWWDDe', 'dDWrrWDe', 'dDDWWDDe', 'eeeeeeee']);
  addLook('nurse', () => ({ hair: 'black', skin: 'brown', top: 'blue', skirt: true, hat: 'wayNurseCap', front: nursesApron, item: 'wayNurseBag' }));

  // ---- the Long Ambassador: one coat, two children. Between two buttons somebody looks out
  const upperChild = { hair: 'brown', style: 'curly', top: 'purple', legs: 'black', skin: 'tan', hat: 'wayLongHat' };
  const lowerChild = { build: 'child', hair: 'gold', style: 'spiky', top: 'red', legs: 'blue' };
  HATS.wayLongHat = (brush) => {
    draw(brush, 0, -9, ['..uUUuuuu..', '..uUuuuuu..', '..uUuuuuu..', '..uUuuuuu..', '..uUuuuuu..', '..uUuuuuu..', '..yyyyyyy..', '..yyyyyyy..', 'uuuuuuuuuuuu', '...........']);
    draw(brush, 2, 7, ['K.K..K.K', 'KKKKKKKK', '.KK..KK.']);
  };
  const longCoat = (layer, pose) => {
    const colors = castColors(upperChild, pose);
    const left = SPRITE.footX - 6;
    const top = SPRITE.footY - 37;
    const brush = brushOn(layer, left, top);
    const legs = pickRows(TROUSER_ROWS[pose.legs], [-3, -2, -1]);
    layer.map(legs, castColors(lowerChild, pose), left, SPRITE.footY - legs.length);
    draw(brush, 0, 10, [
      '..uUuyyuuu..', '.uUuuyyuuuj.', '.Uuuuuuuuuj.', 'uUuuuuuuuuuj', 'uUuuuuyuuuuj', 'uUuuuuuuuuuj', 'uuuuuuuuuuuj', 'uUuuuuyuuujj', '.Uuuuuuuuuj.', '.Uuuuuuuuuj.', '.Uuuuukkkkku', 'uUuuuukhkhku', 'uUuuuukhkhku', 'uUuuuukkkkku',
      'uUuuuuyuuuuj', 'uUuuuuuuuuuj', 'uUuuuuuuuuuj', 'uUuuuuyuuuuj', 'uUuuuuuuuuuj', 'uUuuuuuuuuuj', 'UUuuuuyuuuuu', 'Uuuuuuuuuuuj', 'uuuuuujuuuuj', 'uuuuuj.juuuj',
    ]);
    drawCastHead(layer, upperChild, pose, colors, left, top, false);
    draw(brush, 11, 12, ['uu.....', '.uuu...', '..juu..', '....hh.', 'FFFFhhf', 'FAAFFFf', 'FFFFAAf', 'FAAFRFf', 'FFFRRRf', 'fffffff']); // a letter with a seal, drawn with a red pencil
  };
  addLook('long', () => ({ animal: longCoat }));
  // When the coat has opened the two stand there next to each other.
  WAY_LOOKS.children = () => {
    if (!known.has('children')) {
      const first = { ...upperChild, build: 'child' };
      known.set('children', { id: 'way-children', members: [{ look: lowerChild, x: -7, y: 0 }, { look: first, x: 7, y: 0 }] });
    }
    return known.get('children');
  };

  // ---- Double Dora: everything on her is there twice, only the box is not
  HATS.wayTwoBuns = (brush) => {
    draw(brush, -4, -6, ['..IIpp......IIpp....', '.IIpppp....IIpppp...', '.IppppQ....IppppQ...', '.pppppQpppppppppQ...', '..ppQQIIppppppQQ....', '....pIpppppppppQ....', '....pppppppppQpQ....', '....pQ........pQ....']);
    draw(brush, 0, 8, ['y..........y', 'Y..........Y']);
  };
  const dicedDress = (brush) => { [[2, 12], [6, 12], [4, 14], [8, 14], [2, 18], [6, 18], [9, 20], [3, 21], [7, 22]].forEach(([x, y]) => brush(x, y, 1, 1, P.gold[4])); draw(brush, 2, 9, ['YyYyYyYy']); };
  ITEMS.wayBox = held(11, 6, ['..........', '..........', 'nnnnnnnnnn', 'nNNNyyNNNm', 'mmmmyymmmm', 'nNNNggNNNm', 'nNNNNNNNNm', 'nNNNNNNNNm', 'mmmmmmmmmm']);
  ITEMS.wayBoxShines = held(11, 2, ['....Y....W', 'W...Y...Y.', '.Y..W..Y..', '..Y...Y...', 'nnnnnnnnnn', 'nNNNNNNNNm', 'YWWYyyYWWY', 'nNNNyyNNNm', 'mmmmggmmmm', 'nNNNNNNNNm', 'nNNNNNNNNm', 'mmmmmmmmmm']);
  addLook('dora', (box) => ({ hair: 'pink', top: 'orange', skirt: true, hat: 'wayTwoBuns', front: dicedDress, item: box === 'shines' ? 'wayBoxShines' : 'wayBox' }));
}
