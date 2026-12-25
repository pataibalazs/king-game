// How everybody in "The Queen from the Other Hill" looks, and what stands in the hall because of her. See court/queen.js.
// Queen Judith wears blue and silver, as the king wears red and gold, and her collar stands up like a fan. Whatever is hers in the
// hall is blue, too: her banner, her cup, her side of the chess board, and at the end the cloth of her throne.
// "Scene" is all that can be seen there between her visits.
let QueenLooks; // everything else in this file stays in here
{
  const P = PALETTE;
  const INK = {
    k: OUTLINE, K: P.black[1], j: P.black[2], J: P.black[3], W: '#ffffff', w: P.white[2], v: P.white[1], V: P.white[0],
    b: P.blue[3], B: P.blue[2], c: P.blue[4], C: P.blue[1], D: P.blue[0], r: P.red[3], R: P.red[2], q: P.red[1],
    y: P.gold[3], Y: P.gold[4], g: P.gold[2], G: P.gold[1], s: P.stone[3], S: P.stone[4], x: P.stone[2], X: P.stone[1],
    n: P.wood[4], N: P.wood[3], m: P.wood[2], M: P.wood[1], F: P.plaster[4], f: P.plaster[3], A: P.plaster[2], a: P.plaster[1],
    l: P.leaf[3], L: P.leaf[4], z: P.leaf[2], Z: P.leaf[1], o: P.orange[3], O: P.orange[2], p: P.pink[3], t: P.pink[2],
    h: P.skin[3], H: P.skin[2], i: P.skin[4], u: P.purple[3], U: P.purple[2], d: P.brown[3],
  };
  const draw = (brush, left, top, rows) => brushRows(brush, rows, INK, left, top);
  const held = (left, top, rows, hand) => rowsItem(left, top, INK, rows, hand);

  // ================================================================ what they have on their heads and in their hands
  const FEATHERS = ['.uu...yy.....', 'uUuu.yYyy.rr.', '.uUu.yYy.rrRr', '..uUuyYy.rRr.', '..uuuyyrrRr..'];
  Object.assign(HATS, {
    queenCrown: (brush) => draw(brush, 2, -4, ['...W....', 'W..WS..W', 'WS.WS.WS', 'WSSWSSSs', 'SbSSbSSs']),
    queenAmosCap: (brush) => draw(brush, 0, -1, ['..mmmmmmm...', '.mNNNmmmmm..', '.mmmmmmmmmMM', '..........MM']),
    queenHoneyHat: (brush) => { draw(brush, 0, -8, FEATHERS); draw(brush, -2, -3, ['...oooooooooo...', '..oooooooooooO..', '..yyyyyyyyyyyg..', 'ooooooooooooooOO']); },
  });
  const LONG_LIST = ['WWWWWW', 'WkkkWw', 'WWWWWw', 'WkkWWw', 'WWWWWw', 'WkkkWw', 'WWWWWw', 'WkkWWw', 'WWWWWw', 'WkkkWw', 'WWWWww', '.WwWw.'];
  Object.assign(ITEMS, {
    queenNotes: held(9, 11, ['...W..', '..W...', 'CCWCCw', 'CbbbCw', 'CbSbCw', 'CbbbCw', 'CCCCCw']), // she counts, and writes it down
    queenBoard: held(9, 10, ['mmmmmmmmm', 'mWWKKWWKm', 'mWWKKWWKm', 'mKKWWKKWm', 'mKKWWKKWm', 'mWWKKWWKm', 'mWWKKWWKm', 'mmmmmmmmm']),
    queenSong: held(9, 8, ['FFFFFFFF', 'FFkkkkFA', 'FFkFFkFA', 'FkkFkkFA', 'FFFFFFFA', 'FkkkFkFA', 'FFFFFFFA', 'AAAAAAAA']),
    queenOwnLetter: held(9, 10, ['FFFFFFFF', 'FfFFFFfA', 'FFfFFfFA', 'FFFRrFFA', 'FFFqRFFA', 'AAAAAAAA']),
    queenOpenLetter: held(10, 8, ['FFFFFFF', 'FkkkkFA', 'FFFFFFA', 'FkkFkFA', 'fffffff', 'FfFFFfA', 'FFRFrFA', 'AAqAAAA']),
    queenFlower: held(11, 9, ['.cc.', 'cbYc', 'cYbc', '.cc.', '.z..', '.zl.', '.z..', '.z..']),
    queenList: held(9, 9, LONG_LIST),
    queenPaper: held(9, 10, ['FFFFFFF', 'FkkkkFA', 'FFFFFFA', 'FkkkFFA', 'FFFFFFA', 'FFkkRFA', 'AAAAqAA']),
    queenStick: held(11, 2, ['.nn..', 'nNNn.', 'nN.nN', '...nN', ...Array(18).fill('...nN')]),
  });

  // ================================================================ the people
  const FAN = [
    '..c............c..', '.ccc..........ccc.', '.cBbc........cbBc.', '.cBBbc......cbBBc.', '..cBBbbbbbbbbBBc..', '..cBBBBBBBBBBBBc..', '...cBBBBBBBBBBc...', '....CCCCCCCCCC....',
    '...CCCCCCCCCCCC...', '...CCCCCCCCCCCC...', '..DCCCCCCCCCCCCD..', '..DCCCCCCCCCCCCD..', '..DCCCCCCCCCCCCD..', '..DCCCCCCCCCCCCD..', '.DCCCCCCCCCCCCCCD.', '.DCCCCCCCCCCCCCCD.', '.DCCCCCCCCCCCCCCD.', '.DDCCCCCCCCCCCCDD.', '.SSSSSSSSSSSSSSSS.',
  ];
  const gloves = (brush) => [0, 10].forEach((x) => { brush(x, 14, 2, 3, P.white[3]); brush(x, 16, 2, 1, P.white[2]); });
  const JUDITH = {
    hair: 'black', style: 'bun', top: 'blue', skirt: true, hat: 'queenCrown', item: 'queenNotes',
    back: (brush) => draw(brush, -3, 3, FAN),
    face: (brush) => brush(3, 0, 1, 5, P.white[2]), // one white lock: she counts that, too
    front(brush) {
      draw(brush, 2, 10, ['.cSSSSc.', '..bSSb..', '...cc...']);
      brush(5, 13, 1, 9, P.blue[4]);
      brush(1, 22, 10, 1, P.stone[4]);
      gloves(brush);
    },
  };
  const MOODS = {
    calm: {}, chess: { item: 'queenBoard' }, song: { item: 'queenSong' }, letter: { item: 'queenOwnLetter' }, list: { item: 'queenList' },
    dance: { item: 'queenFlower', front(brush) { JUDITH.front(brush); draw(brush, 1, 11, ['SS........', '.SSS......', '...SSS....', '.....SSSS.']); } },
    cross: { item: 'queenPaper', face(brush) { JUDITH.face(brush); draw(brush, 5, 3, ['kk....', '..k.kk']); } },
  };
  const judith = (mood) => ({ ...JUDITH, ...MOODS[mood], id: `queen-judith-${mood}` });

  // His bag is blue, so everybody can see whose letters he carries.
  const amos = { id: 'queen-amos', build: 'old', hair: 'white', beard: 'white', top: 'warm', legs: 'brown', hat: 'queenAmosCap', item: 'queenStick', face(brush) { brush(5, 3, 2, 1, P.white[3]); brush(8, 3, 2, 1, P.white[3]); }, front: (brush) => draw(brush, 0, 10, ['..b.......', '...b......', '....b.....', 'FF...b....', 'FFBBBBB...', 'BbbbbbB...', 'BbSSSbB...', 'BbbbbbB...', 'BBBBBBB...']) };
  const honey = {
    id: 'queen-honey', build: 'round', hair: 'gold', style: 'curly', top: 'pink', legs: 'purple', hat: 'queenHoneyHat', item: 'queenOpenLetter',
    face(brush) { draw(brush, 4, 6, ['p....p', 'RWWWWR', '.RRRR.']); },
    front(brush) { draw(brush, -1, 9, ['.WWWWWWWWWWWW.', 'WWwWWwWWwWWwWW', '.WwWWwWWwWWwW.']); [13, 15].forEach((y) => brush(6, y, 2, 1, P.gold[3])); },
  };

  // ================================================================ her goat
  const GOAT = [
    '...nn.......nn...', '..nN.........Nn..', '..nN..WWWWW..Nn..', '...nNWWWWWWWNn...', 'NNN..WNNWWWW..NNN', '.NNNNNNNNWWWNNNN.', '..mmMNkkNWkkWmm..', '.....NykNWyk.....', '.....NNNWWWW.....', '......NFFFW......', '......FpFpF......',
  ];
  const JAWS = { shut: ['......FFkFF......', '.......FFF.......'], chews: ['......FFFFF......', '.......FkF.......'], rose: ['.....rFFkFF......', '...rRr.FFF.......', '....r............'] };
  const CHEST = ['......bbbbb......', '.....WWWyWWW.....', '....WWNNNWWWWw...', '....WNNNNNWWWw...'];
  const goatRows = (jaw) => {
    const chest = jaw === 'rose' ? CHEST.map((row, y) => (y === 0 ? '....r.bbbbb......' : row)) : CHEST;
    return [...GOAT, ...JAWS[jaw].slice(0, 2), ...chest];
  };
  const GOAT_FLOOR = 70; // the sill hides the rest of him
  const GOAT_WINDOWS = { beside: 82, second: 115, third: 148 };
  // He likes the window beside the throne. When her own throne stands before it, or a cat sleeps on its sill, he takes the next one.
  function goatWindow(story) {
    if (story.isOnThrone) return isOnSteps() ? GOAT_WINDOWS.second : GOAT_WINDOWS.third;
    return kingdom.has('cat-in-hall') ? GOAT_WINDOWS.second : GOAT_WINDOWS.beside;
  }
  const GOAT_TIME = { every: 46, here: 33, rises: 1.2 }; // seconds

  // ================================================================ what stands in the hall
  const outlined = (rows) => {
    const layer = new PixelLayer(Math.max(...rows.map((row) => row.length)) + 2, rows.length + 2);
    layer.outlined((part) => part.map(rows, INK, 1, 1));
    return layer;
  };
  const drawings = new Map();
  const drawingOf = (name, paint) => {
    if (!drawings.has(name)) drawings.set(name, paint());
    return drawings.get(name);
  };
  // Stands with its feet on y, its middle on x.
  const place = (painter, layer, x, y, dim) => stampShaded(painter, layer, Math.round(x - layer.width / 2), y - layer.height + 1, dim);

  // ---- the chess board. He has the red pieces, she has the blue ones, and one of them moves on every visit.
  const START = { reds: [[0, 0], [0, 1], [0, 2], [0, 3], [1, 1]], blues: [[7, 0], [7, 1], [7, 2], [7, 3], [6, 2]] };
  // [side, which piece, where it goes, which piece of the other side is gone]. He never wins.
  const MOVES = [['blues', 4, [5, 2]], ['reds', 4, [2, 1]], ['blues', 4, [3, 2]], ['reds', 2, [2, 3]], ['blues', 4, [2, 1], 4], ['reds', 3, [3, 3]], ['blues', 1, [4, 1]], ['reds', 0, [2, 0]], ['blues', 3, [3, 3], 3], ['reds', 1, [1, 2]], ['blues', 1, [1, 2], 1], ['reds', 0, [1, 0]], ['blues', 0, [3, 0]]];
  function piecesAfter(count) {
    const pieces = { reds: [...START.reds], blues: [...START.blues] };
    MOVES.slice(0, count).forEach(([side, which, to, gone]) => {
      pieces[side][which] = to;
      if (gone !== undefined) pieces[side === 'reds' ? 'blues' : 'reds'][gone] = null;
    });
    return pieces;
  }
  const BOARD = { width: 20, height: 15, left: 2, top: 4 };
  const WEB = [[2, 4], [3, 5], [4, 6], [5, 7], [6, 8], [2, 7], [3, 7], [4, 8], [6, 4], [6, 5], [5, 6], [2, 10], [4, 10], [6, 10], [8, 6], [10, 4], [9, 5], [8, 8], [7, 9]];
  function drawBoard(moves, isDusty) {
    const layer = new PixelLayer(BOARD.width, BOARD.height);
    const { left, top } = BOARD;
    layer.outlined((part) => {
      for (let row = 0; row < 4; row += 1) {
        for (let column = 0; column < 8; column += 1) part.rect(left + column * 2, top + row * 2, 2, 2, (row + column) % 2 ? P.brown[2] : P.plaster[3]);
      }
      part.rect(left - 1, top + 8, 18, 1, P.wood[4]);
      part.rect(left - 1, top + 9, 18, 1, P.wood[2]);
      const pieces = piecesAfter(moves);
      const all = Object.entries(pieces).flatMap(([side, places]) => places.map((at, i) => at && { at, isTall: i === 0, ramp: side === 'reds' ? P.red : P.blue })).filter(Boolean).sort((a, b) => a.at[1] - b.at[1]);
      all.forEach(({ at: [column, row], ramp, isTall }) => {
        const [x, y] = [left + column * 2, top + row * 2];
        part.rect(x, y - (isTall ? 3 : 1), 2, isTall ? 5 : 3, ramp[3]);
        part.rect(x + 1, y, 1, 2, ramp[1]);
        part.dot(x, y - (isTall ? 3 : 1), ramp[4]);
      });
    });
    if (isDusty) WEB.forEach(([x, y]) => layer.dot(x, y, P.white[2]));
    return layer;
  }

  const CUPS = { his: ['rrrrr..', 'rRRRRrr', 'rRyRR.r', 'rRRRRrr', '.qqqq..'], hers: ['bbbbb..', 'bBBBBbb', 'bBSBB.b', 'bBBBBbb', '.CCCC..'] };
  const ON_STEPS = { x: 47, y: 97 };
  const ON_FLOOR = { x: 47, y: 109 }; // the other seats of the king need the room
  const boardPlace = () => (isOnSteps() ? ON_STEPS : ON_FLOOR);
  const STEAM = [[0, 0], [1, -1], [0, -2], [-1, -3], [0, -4]];

  // ---- his banner and hers, on one beam between the windows
  const BANNERS_ROWS = ['nnnnnnnnnnnnnnn', 'mMmmmmmMmmmmmMm', '.rrrrrr.bbbbbb.', '.rRRRRq.bBBBBC.', '.rRyRyq.bBSBBC.', '.rRyyyq.bSSSBC.', '.rRyyyq.bBSBBC.', '.rRRRRq.bBSBBC.', '.rRRRRq.bBBBBC.', '.rRRRRq.bBBBBC.', '.rRRRRq.bBBBBC.', '.rRRRRq.bBBBBC.', '.rRqqRq.bBCCBC.', '.rq..qq.bC..CC.', '.q....q.C....C.'];
  const BANNERS_AT = { x: 98, y: 41 }; // the lowest row

  // ---- the five things that stay
  const hatRows = ['..............uu..', '..rr..yy....uuUu..', '.rRRr.yYy..uUuu...', '.rRrRryYy.uUu.....', '..rrRRryYyuUu.....', '...rrRryyyuu......', '....UUUUUUUUU.....', '...UUuuUUUUUUU....', '...UuuUUUUUUUU....', '...yyyyyYyyyyy....', '.UUUUUUUUUUUUUUU..', 'uuuUUUUUUUUUUUUUU.', '........nN........', '........nN........', '........nN........', '........nN........', '........nN........', '........nN........', '......nnnNNm......', '.....nNNNNNNm.....'];
  const LEFT = {
    // the bridge between the hills, small and of wood, with a flag on each side
    'queen-friends': ['...rr................bb...', '...rrr...............bbb..', '...n.................n....', '...n......nnnnnn.....n....', '..lLl..nnnNNNNNNnnn..lLl..', '.lLLlnnNnNnNnNnNnNnnnlLLl.', 'lLllNNNNNNNNNNNNNNNNNNllLl', 'lllzmm.mm...mm...mm.mmlllz', 'llzz...mm...mm...mm...zllz', 'lzzz...mm...mm...mm...zzlz', 'zzzzbbcmmbbcmmbbbmmcbbzzzz', 'mmmmmmmmmmmmmmmmmmmmmmmmmm', '.MM....................MM.'],
    'queen-hat': hatRows,
    // a piece of the wall, and the hole in it. He has made it himself.
    'queen-wall': ['.SSSSSSx.SSSSSSx.SSSSSx.', '.SsssssxSssssssxSsssssx.', '.xxxxxxxxxxxxxxxxxxxxxx.', '..SSSx.nn.....nn.SSSSx..', '..SssxnN.......NnSsssx..', '.xxxxxnN.WWWWW.Nnxxxxxx.', '.SSx....NNNWWWW....SSSx.', '.SsxNNNNNNNNWWWNNNNSssx.', '.xxxDmmMNkkNkkWmmDDxxxx.', '.SSSxDDDNykNykWDDDSSSSx.', '.SssxDDDNNNWWWWDDDSsssx.', '.xxxxDDDDNFFFWDDDDxxxxx.', '.SSxDDDDDFpFpFDDDDDSSSx.', '.SsxDDDDDFFkFFDDDDDSssx.', '.xxxSSxDDDFFFDDSSxxxxxx.', '.SSxSsxSSxbbbSxSsxSSSSx.', '.SsxSsxSsxyyySxSsxSsssx.', '.xxxxxxxxxxxxxxxxxxxxxx.'],
    // she writes every week, and somebody has tied a ribbon around them
    'queen-enemies': ['.....FFFFFF.........', '..FFFFkkkkFAFFFFFF..', '..FkkFFFFFFAFkkkFA..', '..FFFFFRRFFFFFFFFA..', '..FFRRFFFFAFFRRFFA..', 'nnnnnnnnbbnnnnnnnnnn', 'nNNNNNNbBBbNNNNNNNNm', 'nNmmmmmmbBmmmmmmmmNm', 'nNNNNNNNbBNNNNNNNNNm', 'bbbbbbbbbBbbbbbbbbbB', 'BBBBBBBbBBbBBBBBBBBC', 'nNNNNNbBbBBbNNNNNNNm', 'nNmmmmmmbBmmmmmmmmNm', 'mmmmmmmmmmmmmmmmmmmm'],
  };
  // Before the steps, where a phone shows it, too. The biggest bread of the kingdom may lie there already.
  const LEFT_AT = { get x() { return kingdom.has('great-lump') ? 146 : 90; }, y: 111 };
  const FACTS = Object.keys(LEFT);

  // ---- the second throne: hers, narrower than his, of the same wood or gold, and with blue cloth
  const THRONE_AT = { x: 81, y: 81 };
  const THRONE_AWAY = { x: 101, y: 81 }; // a tower or a big heap under the king would hide her
  const isOnSteps = () => !kingdom.game.seat || kingdom.game.seat === royalSteps;
  const thronePlace = () => (isOnSteps() ? THRONE_AT : THRONE_AWAY);
  const SEAT_HEIGHT = 12; // of the two steps under it, so she can look over the head of whoever sits on the stool
  const THRONE_SIZE = { width: 34, height: 52 };
  function drawSecondThrone(level, steps = SEAT_HEIGHT) {
    const { metal, height: hisBack } = THRONE_LOOKS[level];
    const { ramp, trim, gem } = DAIS_LOOKS[level];
    const cloth = P.blue;
    const height = THRONE_SIZE.height - SEAT_HEIGHT + steps;
    const layer = new PixelLayer(THRONE_SIZE.width, height);
    const x = THRONE_SIZE.width / 2;
    const seat = height - 1 - steps;
    const back = Math.round(hisBack * 0.68);
    layer.outlined((part) => {
      const block = (left, top, width, blockHeight, color) => part.rect(x + left, seat + top, width, blockHeight, color);
      [[13, 0], [15, 6]].filter(([, top]) => top < steps).forEach(([half, top]) => {
        block(-half, top, half * 2, 6, ramp[3]);
        block(-half, top, half * 2, 1, ramp[4]);
        block(-half, top + 5, half * 2, 1, trim || ramp[1]);
        block(-6, top, 12, 6, cloth[2]);
        block(-6, top, 12, 1, cloth[3]);
        block(-6, top + 5, 12, 1, cloth[1]);
      });
      block(8, 3 - back, 4, back - 3, metal[1]); // the light comes from the left, so her side of it is dark
      block(-9, -back, 18, back, metal[2]);
      block(-9, -back, 18, 1, metal[4]);
      block(-9, -back, 1, back, metal[3]);
      block(-7, 3 - back, 14, back - 9, cloth[level === 0 ? 1 : 2]);
      block(-7, 3 - back, 14, 2, cloth[level === 0 ? 0 : 1]);
      block(-7, -6, 14, 6, metal[1]);
      block(-12, -10, 4, 10, metal[2]);
      block(-12, -11, 5, 2, metal[4]);
      block(8, -10, 4, 10, metal[2]);
      block(8, -11, 5, 2, metal[4]);
      if (level === 0) return;
      // where his throne has towers, hers has points like her crown
      [-9, 6].forEach((left) => { block(left, -back - 3, 3, 3, metal[3]); block(left + 1, -back - 5, 1, 2, metal[4]); });
      if (level === 1) return;
      block(-3, -back - 2, 6, 2, metal[3]);
      block(-1, -back - 5, 2, 4, P.stone[4]);
      if (level === 2) return;
      [-11, 9].forEach((left) => block(left, -7, 2, 2, cloth[3]));
      if (level === 3) return;
      [-9, 6].forEach((left) => block(left + 1, -back - 6, 1, 2, P.stone[4]));
      block(-5, -back - 2, 10, 2, metal[3]);
      if (!gem) return;
      block(-2, -back - 6, 4, 4, metal[4]);
      block(-1, -back - 5, 2, 3, cloth[3]);
    });
    return layer;
  }

  // Judith on it, seen from the front like the king. The collar stands up behind her head.
  const SEATED = [
    '.......W........', '...W..WS..W.....', '...WS.WS.WS.....', '...WSSWSSSs.....', '...SbSSbSSs.....', '.c.KKWKKKKKK..c.', 'cb.KWKhhhhhK.bc.', 'cBbKhhhhhhhHKBbc', '.cBKhhkhhkhHKBc.', '.cBKhhkhhkhHKBc.', '..cBhhhhhhhHBc..', '..cBBhhrrhHBBc..',
    '...CBcSSSScBC...', '..CbbBcSScBBbC..', '..CbBBBccBBBBC..', '..CbBBBcBBBBBC..', '..WWBBBcBBBBWW..', '..WWbbbbbbbbWw..', '...bbbbcbbbbB...', '...bBbbcbbBbB...', '...bBbbcbbBbB...', '...bBbbcbbBBC...', '...SSSSSSSSSS...', '....KK....KK....',
  ];
  const SEATED_HEAD = 12; // rows
  const FACE = { talks: (row, y) => (y === 11 ? row.replace('rr', 'qq') : row), closed: (row, y) => (y === 8 || y === 9 ? row.replaceAll('k', y === 8 ? 'h' : 'H') : row), calm: (row) => row };
  function seatedSprite(face) {
    return drawingOf(`seated-${face}`, () => {
      const [head, body, finished] = [0, 1, 2].map(() => new PixelLayer(20, 30));
      head.map(SEATED.slice(0, SEATED_HEAD).map(FACE[face]), INK, 2, 2);
      body.map(SEATED.slice(SEATED_HEAD), INK, 2, 2 + SEATED_HEAD);
      finished.outlined((layer) => [body, head].forEach((piece) => layer.stamp(piece)));
      return splitDrawing(finished, [[body, 'body'], [head, 'head']], 'body');
    });
  }

  // ================================================================ what happens there
  const SPEAKS_AFTER = 1; // seconds after the question stands there
  const TALKS = 0.8; // seconds
  const BLINKS = { every: 4.7, length: 0.14 };
  const LOOKS_DOWN = { every: 29, length: 3 }; // at her notes

  class Scene {
    constructor(story) {
      this.story = story;
      this.time = 0;
      this.askTime = 0; // since the question stands there
      this.words = ''; // in her bubble
    }

    forget() {
      this.askTime = 0;
      this.say('');
    }

    update(delta) {
      this.time += delta;
      const { game } = kingdom;
      const isAsked = this.story.isOnThrone && game.state === 'asking' && game.bubble.waitsForAnswer;
      if (!isAsked) {
        if (this.askTime > 0) this.forget();
        return;
      }
      const isNow = this.askTime <= SPEAKS_AFTER && this.askTime + delta > SPEAKS_AFTER;
      this.askTime += delta;
      if (isNow) this.say(this.story.asideFor(game.queue.first.request));
    }

    say(words) {
      if (words === this.words) return;
      this.words = words;
      if (!this.root) {
        this.root = document.createElement('p');
        this.root.className = 'queen-words';
        this.root.setAttribute('aria-hidden', 'true'); // the announcer reads it
        document.querySelector('.stage').append(this.root);
      }
      this.root.classList.toggle('is-open', Boolean(words));
      this.root.classList.toggle('is-away', !isOnSteps());
      if (!words) return;
      this.root.textContent = words;
      kingdom.game.bubble.announcer.textContent += ` Queen Judith: ${words}`;
    }

    get now() {
      return wantsLessMotion.matches ? 0 : this.time;
    }

    // ---- outside: he comes up behind the sill, chews on a rose, and goes away again
    drawOutside(painter) {
      if (!this.story.signs.goat || this.story.end === 'wall') return; // then he looks through the hole
      const { every, here, rises } = GOAT_TIME;
      const at = (this.now + 8) % every;
      if (at > here) return;
      const up = smooth(Math.min(1, at / rises, (here - at) / rises));
      const isChewing = Math.floor(at / 0.32) % 2 === 1;
      const jaw = at % 15 < 6 ? 'rose' : isChewing ? 'chews' : 'shut';
      const layer = drawingOf(`goat-${jaw}`, () => outlined(goatRows(jaw)));
      painter.stamp(layer, Math.round(goatWindow(this.story) - layer.width / 2), GOAT_FLOOR - Math.round(layer.height * up) + (jaw === 'rose' && isChewing ? 1 : 0));
    }

    drawOnWall(painter) {
      if (this.story.signs.banner) place(painter, drawingOf('banners', () => outlined(BANNERS_ROWS)), BANNERS_AT.x, BANNERS_AT.y, 0);
    }

    // ---- her throne stands a little behind his, so nobody on the stool or on the steps is hidden
    drawBehindPeople(painter) {
      if (!this.story.isOnThrone || !kingdom.game.outcome.seen.has('queen-thrones')) return;
      const { x, y } = thronePlace();
      const level = kingdom.game.levels.gold;
      const throne = drawingOf(`throne-${level}`, () => drawSecondThrone(level));
      painter.rect(x - 17, y, 34, 2, 'rgba(30, 12, 48, 0.25)');
      place(painter, throne, x, y, 0);
      const { head, body } = seatedSprite(this.face);
      const top = y - SEAT_HEIGHT - body.height + 5;
      const breath = 0.4 * (0.5 - 0.5 * Math.cos(this.now * 1.5));
      painter.stamp(body, x - 9, top + breath);
      painter.stamp(head, x - 9, top + breath * 1.6 + this.nod);
    }

    get face() {
      const { now, askTime } = this;
      if (['bedtime', 'night'].includes(kingdom.game.state)) return 'closed';
      if (this.words && askTime < SPEAKS_AFTER + TALKS && Math.floor(now / 0.13) % 2 === 1) return 'talks';
      return now % BLINKS.every > BLINKS.every - BLINKS.length ? 'closed' : 'calm';
    }

    get nod() {
      const { every, length } = LOOKS_DOWN;
      return this.now % every > every - length ? 1 : 0;
    }

    // ---- between the people: the board, the cups, and what is left at the end
    get standing() {
      const { signs, end } = this.story;
      const things = [];
      if (signs.board) things.push({ y: boardPlace().y, draw: (painter, levels, light) => this.drawTable(painter, signs, light) });
      const fact = `queen-${end}`;
      if (FACTS.includes(fact) && kingdom.has(fact) && kingdom.game.outcome.seen.has(fact)) things.push({ y: LEFT_AT.y, draw: (painter, levels, light) => this.drawLeft(painter, fact, light) });
      return things;
    }

    drawTable(painter, { moves, isDusty, cups }, { dim = 0 }) {
      const { x, y } = boardPlace();
      const shown = Math.min(moves, MOVES.length);
      place(painter, drawingOf(`board-${shown}-${isDusty}`, () => drawBoard(shown, isDusty)), x, y, dim);
      if (isDusty) return;
      this.drawCup(painter, 'his', x - 15, y, dim);
      if (cups > 1) this.drawCup(painter, 'hers', x + 14, y, dim);
    }

    drawCup(painter, whose, x, y, dim) {
      place(painter, drawingOf(`cup-${whose}`, () => outlined(CUPS[whose])), x, y, dim);
      const step = Math.floor(this.now / 0.4);
      STEAM.forEach(([across, up], i) => { if ((i + step) % 3 > 0) painter.rect(x - 1 + across, y - 8 + up, 1, 1, `rgba(255, 255, 255, ${0.5 - i * 0.09})`); });
    }

    drawLeft(painter, fact, { dim = 0 }) {
      const { x, y } = LEFT_AT;
      drawShadow(painter, x, y - 1, 10, 0.22);
      place(painter, drawingOf(fact, () => outlined(LEFT[fact])), x, y, dim);
    }
  }

  FACTS.forEach((fact) => {
    Keepsakes.cards[fact] = () => outlined(LEFT[fact]);
    KEEPSAKE_SPOTS[fact] = { get x() { return LEFT_AT.x; }, y: 100 };
  });
  Keepsakes.cards['queen-thrones'] = () => drawSecondThrone(2, 0); // alone, so that all of it is on the card
  KEEPSAKE_SPOTS['queen-thrones'] = { get x() { return thronePlace().x; }, y: 54 };

  QueenLooks = {
    judith, amos, honey, Scene, moods: Object.keys(MOODS),
    // For the test sheets: everything that is no person.
    get pictures() {
      const thrones = THRONE_LOOKS.map((look, level) => [`throne-${level}`, drawSecondThrone(level)]);
      const boards = [0, 3, 6, 12].map((moves) => [`board-${moves}`, drawBoard(moves, false)]);
      const things = { ...LEFT, ...Object.fromEntries(Object.keys(JAWS).map((jaw) => [`goat-${jaw}`, goatRows(jaw)])), banners: BANNERS_ROWS, his: CUPS.his, hers: CUPS.hers, seated: SEATED };
      return Object.fromEntries([...thrones, ...boards, ['board-dusty', drawBoard(5, true)], ...Object.entries(things).map(([name, rows]) => [name, outlined(rows)])]);
    },
  };
}
