// What is seen of the king's byname (byname.js): the board of Nib the sign painter with a picture for every name, as he carries it and as it
// hangs beside the throne, the looks of those who come because of the name, the line in the chapter of the week, and the list in the king's book.
const BynameView = (() => {
  const P = PALETTE;
  const WHITE = '#ffffff';
  const INK = {
    k: OUTLINE, K: P.black[1], j: P.black[2], J: P.black[3], W: WHITE, w: P.white[2], v: P.white[1], r: P.red[3], R: P.red[2], q: P.red[1], y: P.gold[3], Y: P.gold[4], g: P.gold[2], G: P.gold[1],
    o: P.orange[3], O: P.orange[2], b: P.blue[3], B: P.blue[2], c: P.blue[4], n: P.wood[4], N: P.wood[3], m: P.wood[2], M: P.wood[1], d: P.brown[3], D: P.brown[2], e: P.brown[1],
    l: P.leaf[3], L: P.leaf[4], z: P.leaf[2], s: P.stone[3], S: P.stone[4], x: P.stone[2], p: P.pink[3], Q: P.pink[2], I: P.pink[4], f: P.plaster[3], F: P.plaster[4], u: P.purple[2], U: P.purple[3], t: P.teal[3], T: P.teal[2],
    h: P.skin[3], H: P.skin[2], i: P.skin[4],
  };
  const draw = (brush, left, top, rows) => brushRows(brush, rows, INK, left, top);

  // ================================================================ the pictures on the board. ground: the colour behind it
  const SIGNS = {
    open: { ground: P.teal[2], rows: ['...h..h....', '.h.h..h.h..', '.h.h..h.h..', '.hhhhhhhh.h', '.hhhhhhhhhh', '.hhhhhhhhH.', '..hhyhhHH..', '...hhhHH...', '...WWWWW...', '...rrrrr...'] },
    locked: { ground: P.purple[2], rows: ['...SSSSs...', '..SS...ss..', '..S.....s..', '..S.....s..', '.yYYYYYYYg.', '.yYYkkkYYg.', '.yYYkkkYYg.', '.yYYYkYYYg.', '.yYYYkYYYg.', '.ggggggggG.'] },
    yes: { ground: P.leaf[2], rows: ['...........', '......W....', '.....WW...W', 'W...WW...WW', 'WW.WW...WW.', '.WWW.W.WW..', '..W..WWW...', '......W....', '...........', '...........'] },
    fox: { ground: P.blue[2], rows: ['o.........o', 'oo.......oo', 'oWo.....oWo', 'ooooooooooo', 'ookoooookoo', 'WooooooooOW', 'WWWoooooWWW', '.WWWooOWWW.', '...WWWWW...', '....kkk....'] },
    easy: { ground: P.leaf[2], rows: ['...WWWWW...', '..WWWWWWWW.', '.WWWWWWWkkk', 'WWWWWWWkkWk', 'wWWWWWWkkkk', 'wwWWWWWWkk.', '.wwWWWWW...', '..kwwwk....', '..k.k.kk...', '..k.k..k...'] },
    fair: { ground: P.red[1], rows: ['.....Y.....', '.yyyyyyyyy.', '.y...y...y.', 'y.y..y..y.y', 'y.y..y..y.y', 'SSS..y..SSS', '.s...g...s.', '.....g.....', '...yyyyg...', '..yygggGG..'] },
    hungry: { ground: P.blue[2], rows: ['...w...w...', '..w...w....', '...w...w...', '...........', '..nnnnnnn..', '.nnRnnRnnN.', 'nnnnnnnnnNN', 'NmNmNmNmNmN', '.sSSSSSSsx.', '..xxxxxxx..'] },
    beasts: { ground: P.gold[3], rows: ['...........', '...DD.DD...', '...DD.DD...', '.D.DD.DD.D.', 'DD.......DD', 'DD..DDD..DD', '...DDDDD...', '..DDDDDDD..', '..DDDDDDD..', '...DD.DD...'] },
    maybe: { ground: P.purple[2], rows: ['...YYYYY...', '..YYyyyYY..', '..YY...YY..', '.......YY..', '......YYy..', '.....YYy...', '.....YY....', '...........', '.....YY....', '.....yy....'] },
    beloved: { ground: P.plaster[4], rows: ['...........', '..rr...rr..', '.rIIr.rrrr.', '.rIrrrrrrR.', '.rrrrrrrrR.', '..rrrrrrR..', '...rrrrR...', '....rrR....', '.....R.....', '...........'] },
    feared: { ground: P.red[2], rows: ['.K...K...K.', '.KK.KKK.KK.', '.KKKKKKKKK.', '.KKKKKKKKK.', '.KYYKKKYYK.', '.KKYYKYYKK.', '.KKKKKKKKK.', '.KWKWKWKWK.', '.KKWKWKWKK.', '..KKKKKKK..'] },
    penny: { ground: P.stone[2], rows: ['.........rr', '...yyyyyrr.', '..yYYYYrrg.', '.yYYYYrrYg.', '.yYYYrrYYg.', '.yYYrrYYYg.', '.yYrrYYYgG.', '..rrYYYgG..', '.rrgggGG...', 'rr.........'] },
  };
  const BOARD = { width: 13, height: 12, string: 3 };
  const PLACE = { x: 61, y: 39 }; // of the nail's left side: between the throne and the hook of the long swap, where a phone shows it, too
  const PLACE_ABOVE = { x: 61, y: 16 }; // the throne of the queen on the steps, or the arm of his own on a higher seat, would hide a part of the board
  const isLowFree = () => [undefined, royalSteps].includes(kingdom.game?.seat) && !kingdom.part('queen')?.isOnThrone;
  const placeOf = () => (isLowFree() ? PLACE : PLACE_ABOVE);
  const OLD_PAINT = 0.3; // so much of the old name shines through

  // Paints a board with a brush. "under" is the name that stood on it before.
  function paintBoard(rect, key, under, faded) {
    const { width, height } = BOARD;
    rect(0, 0, width, height, P.wood[2]);
    rect(0, 0, width, 1, P.wood[4]);
    rect(0, 0, 1, height, P.wood[4]);
    rect(width - 1, 1, 1, height - 1, P.wood[1]);
    rect(1, 1, width - 2, height - 2, SIGNS[key].ground);
    if (under && SIGNS[under]) faded(OLD_PAINT, () => draw(rect, 0, 1, SIGNS[under].rows));
    draw(rect, 1, 1, SIGNS[key].rows);
  }

  const drawings = new Map();
  function boardOf(key, under = '') {
    const name = `${key}-${under}`;
    if (!drawings.has(name)) {
      const layer = new PixelLayer(BOARD.width + 2, BOARD.height + 2);
      layer.outlined((part) => paintBoard((x, y, width, height, color) => part.rect(x + 1, y + 1, width, height, color), key, under, (share, paint) => {
        part.context.globalAlpha = share;
        paint();
        part.context.globalAlpha = 1;
      }));
      drawings.set(name, layer);
    }
    return drawings.get(name);
  }

  // ---- Nib carries it before him, so that everybody can read it.
  Object.keys(SIGNS).forEach((key) => {
    ITEMS[`bynameBoard-${key}`] = (layer, x, y, side) => {
      const brush = itemBrush(layer, x, y, side);
      const mirrored = (left, top, width, height, color) => brush(10 + (side > 0 ? left : BOARD.width - left - width), top + 8, width, height, color); // the picture is the same from both sides
      paintBoard(mirrored, key, '', () => {});
    };
  });
  HATS.bynamePaintCap = (brush) => draw(brush, -1, -3, ['...FFFFFFF...', '..FFrFFFbFf..', '.FFFFFFFFFff.', '.FFyFFFFrFff.', 'ffffffffffffff']);
  const paintSpots = (brush) => [[3, 11, 'r'], [7, 13, 'b'], [4, 15, 'y'], [8, 17, 'l'], [3, 18, 'b']].forEach(([x, y, color]) => brush(x, y, 2, 1, INK[color]));
  const NIB = { hair: 'orange', style: 'curly', top: 'white', legs: 'blue', apron: true, apronColor: 'plaster', hat: 'bynamePaintCap', front: paintSpots };

  // ================================================================ the others
  const blush = (brush) => [4, 9].forEach((x) => brush(x, 7, 2, 1, P.pink[2]));
  const glasses = (brush) => draw(brush, 3, 4, ['.yyyyyyy', 'yy.yy..y', '.y.yy..y', '.yyy.yyy']);
  const moustache = (color) => (brush) => { brush(5, 7, 6, 1, P[color][2]); brush(4, 8, 2, 1, P[color][2]); brush(10, 8, 1, 1, P[color][2]); };
  const patches = (brush) => { brush(3, 13, 2, 2, P.red[2]); brush(7, 16, 2, 2, P.blue[3]); };
  const buttons = (color) => (brush) => [12, 14, 16].forEach((y) => brush(6, y, 1, 1, P[color][3]));
  const scarf = (color) => (brush) => { brush(2, 10, 8, 2, P[color][3]); brush(2, 11, 8, 1, P[color][2]); brush(2, 12, 2, 4, P[color][2]); };
  const chain = (brush) => draw(brush, 2, 11, ['y......y', '.y....y.', '..yyyy..', '...yy...']);
  const tornTrousers = (brush) => { [[2, 18], [7, 17], [4, 20]].forEach(([x, y]) => brush(x, y, 2, 2, P.skin[3])); };
  const thing = (left, top, rows, hand) => rowsItem(left, top, INK, rows, hand);
  Object.assign(ITEMS, {
    bynameGlove: thing(10, 4, ['...d..d....', '.d.d..d.d..', '.d.d..d.d..', '.dddddddd.D', '.dddddddddD', '.ddddddddD.', '..dddddDD..', '...wwwww...', '...WWWWW...', '...wwwww...', '...hh......']),
    bynameLock: thing(11, 5, ['...SSSSs...', '..SS...ss..', '..S.....s..', '..S.....s..', '.yYYYYYYYg.', '.yYYkkkYYg.', '.yYYkkkYYg.', '.yYYYkYYYg.', '.yYYYkYYYg.', '.ggghhgggG.']),
    bynameCoin: thing(12, 9, ['..yyy..', '.yYYYg.', '.yYyYg.', '.yYYYg.', '..ggg..', '..hh...']),
    bynameNumbers: thing(11, 8, ['FFFFFFFF', 'FkFFkkFF', 'FkFFFkFF', 'FkFFkFFF', 'FkFFkkFF', 'ffffffff', '.hh.....']),
    bynamePaper: thing(12, 3, ['WWWWWWW', 'WkkkkkW', 'WWWWWWW', 'WkkkkWW', 'WWWWWWW', 'WkkkkkW', 'WWWWWWW', 'WkkkWWW', 'WWWWWWW', 'WkkkkkW', 'WWWWWWW', 'WkkkkWW', 'WWWWWWW', '.hhWWWW', '...WWWW', '....www']),
    bynameHat: thing(11, 6, ['..KKKKKK.', '..KjjKKK.', '..KjKKKK.', '..KjKKKK.', '..rrrrrr.', 'KKKKKKKKK', '..hh.....']),
    bynameGlasses: thing(10, 9, ['yyyy.yyyy', 'yccyyyccy', 'yccy.yccy', 'yyyy.yyyy', '..hh.....']),
    bynameCake: thing(10, 7, ['...rr......', '..IIIIIIII.', '.IWWWWWWWWI', '.QpppppppQQ', '.WWWWWWWWWW', '.QpppppppQQ', 'sSSSSSSSSSs', '...hh......']),
    bynameShoe: thing(11, 10, ['.dd......', '.dDd.....', '.dDDddd..', '.dDDDDDd.', '.eeeeeeee', '..hh.....']),
    bynameSoup: thing(10, 6, ['...w..w....', '..w..w.....', '...w..w....', 'XsssssssssX'.toLowerCase(), 'xooooooooox', '.xssssssxx.', '..xsssxxx..', '...xxxxx...', '...hh......']),
    bynameDumplings: thing(9, 3, ['....FFF.....', '...FWWFf....', '..FFFFFFFf..', '.FWWFFWWFf..', '.FFFfFFFfFf.', 'FFWFFFWFFFf.', 'sSSSSSSSSSSs', '.xxxxxxxxxx.', '...hh.......']),
    bynameDonkeyEars: thing(9, 8, ['..x..x.......', '..xx.xx......', '..sx.sx......', '..sssss......', '.sskssss.....', 'sssssssss....', 'FFssssssss...', '.FFsssssssss.', '...ssssssssss', '...ss.ss..sss', '...ss.ss..ss.', '...ss.ss..ss.', '...KK.KK..KK.']),
    bynameFlags: thing(12, -2, ['ELLLLL.', 'nLLLLLL', 'nLLLLL.', 'n......', 'nrrrrr.', 'nrrrrrr', 'nrrrrr.', 'n......', 'n......', 'n......', 'n......', 'n......', 'n......', 'n......', 'hh.....', 'n......', 'n......'].map((row) => row.replace('E', 'n'))),
    bynameDrum: thing(9, 10, ['.....nn..nn.', '......nn.n..', '.WWWWWWWWWW.', 'rWWWWWWWWWWr', 'ryrrryrrryrr', 'rryryryryryr', 'rrryrrryrrrr', '.qqqqqqqqqq.']),
    bynamePot: thing(9, 6, ['...w..w.....', '....w..w....', '...ssssss...', 'xxxxxxxxxxxx', 'xSxxxxxxxxXx'.toLowerCase(), '.xsxxxxxxxx.', '.xsxxxxxxxx.', '..xxxxxxxx..', '...hh..hh...']),
    bynamePurse: thing(12, 9, ['..yy.y.', '...nn..', '..nNNm.', '.nNNNNm', '.nNyNNm', '..mmmm.', '..hh...']),
    bynameTin: thing(11, 8, ['.y..yy..', 'ssssssss', 'sbbbbbbx', 'sbWWWWbx', 'sbbbbbbx', 'sxxxxxxx', '..hh....']),
  });
  const LOOKS = {
    glove: { hair: 'brown', style: 'topBun', top: 'teal', skirt: true, face: glasses, item: 'bynameGlove' },
    field: { skin: 'tan', hair: 'brown', beard: 'brown', top: 'leaf', legs: 'brown', hat: 'straw', front: patches, item: 'bread' },
    numbers: { hair: 'red', style: 'ponytail', top: 'gold', skirt: true, hat: 'cap', capColor: 'red', item: 'bynameNumbers' },
    lock: { build: 'old', hair: 'grey', style: 'bald', top: 'stone', legs: 'black', apron: true, apronColor: 'brown', face: moustache('grey'), item: 'bynameLock' },
    coin: { build: 'child', hair: 'gold', style: 'braids', top: 'blue', skirt: true, front: patches, item: 'bynameCoin' },
    moths: { hair: 'white', style: 'spiky', top: 'purple', legs: 'brown', hat: 'sagaMothHat', face: glasses, item: 'sagaNet' },
    bet: { skin: 'brown', hair: 'black', style: 'curly', top: 'orange', legs: 'leaf', face: blush, item: 'villageTurnip' },
    paper: { hair: 'black', top: 'black', legs: 'black', hat: 'tall', face: both(glasses, moustache('black')), front: buttons('gold'), item: 'bynamePaper' },
    lesson: { build: 'old', hair: 'white', style: 'bun', top: 'purple', skirt: true, hat: 'scarf', scarf: 'purple', front: scarf('white'), item: 'villageCane' },
    contest: { hair: 'orange', beard: 'orange', top: 'red', legs: 'purple', hat: 'courtWideHat', capColor: 'leaf', front: buttons('gold'), item: 'villageHorn' },
    pupil: { build: 'child', hair: 'red', style: 'spiky', top: 'warm', legs: 'leaf', front: patches, item: 'bynameHat' },
    hens: { build: 'round', hair: 'brown', style: 'bun', top: 'pink', skirt: true, apron: true, hat: 'villageKerchief', capColor: 'blue', item: 'hen' },
    bridge: { hair: 'black', top: 'blue', legs: 'black', hat: 'cap', capColor: 'black', face: both(moustache('black'), blush), front: scarf('red'), item: 'townPlan' },
    glasses: { skin: 'dark', hair: 'black', style: 'topBun', top: 'leaf', skirt: true, face: glasses, item: 'bynameGlasses' },
    cousin: { build: 'round', hair: 'orange', style: 'curly', top: 'stone', legs: 'red', face: blush, front: patches, item: 'roadSuitcase' },
    cake: { build: 'child', hair: 'brown', top: 'red', legs: 'blue', item: 'bynameCake' },
    judge: { build: 'old', skin: 'tan', hair: 'white', beard: 'white', top: 'teal', legs: 'black', front: chain, item: 'bynameShoe' },
    tree: { build: 'old', hair: 'grey', style: 'bun', top: 'black', skirt: true, hat: 'scarf', scarf: 'black', item: 'basket' },
    pie: { build: 'round', hair: 'gold', style: 'braids', top: 'white', skirt: true, apron: true, apronColor: 'red', hat: 'baker', item: 'fairPie' },
    soup: { hair: 'grey', style: 'bald', beard: 'grey', top: 'white', legs: 'black', hat: 'courtDoctorHat', face: glasses, item: 'bynameSoup' },
    dumplings: { build: 'round', hair: 'gold', beard: 'gold', top: 'red', legs: 'brown', front: buttons('gold'), item: 'bynameDumplings' },
    donkey: { skin: 'brown', hair: 'black', style: 'braids', top: 'wood', skirt: true, hat: 'straw', item: 'bynameDonkeyEars' },
    trousers: { hair: 'brown', style: 'spiky', top: 'blue', legs: 'gold', hat: 'postCap', front: tornTrousers, item: 'letter' },
    wolf: { skin: 'tan', hair: 'black', beard: 'black', top: 'plaster', legs: 'brown', hat: 'hood', front: scarf('leaf'), item: 'stick' },
    tuesday: { hair: 'wood', style: 'long', top: 'orange', skirt: true, hat: 'villageBonnet', front: patches, item: 'hammer' },
    toss: { hair: 'black', style: 'ponytail', top: 'gold', legs: 'black', face: moustache('black'), item: 'bynameCoin' },
    flag: { hair: 'white', style: 'braids', top: 'blue', skirt: true, hat: 'goggles', item: 'bynameFlags' },
    loan: { hair: 'red', style: 'curly', top: 'pink', skirt: true, hat: 'villageWreath', face: blush, item: 'villageBouquet' },
    song: { hair: 'gold', style: 'long', top: 'teal', legs: 'purple', hat: 'courtBeret', capColor: 'red', item: 'lute' },
    grump: { build: 'old', hair: 'grey', beard: 'grey', top: 'brown', legs: 'black', hat: 'courtFlatCap', capColor: 'stone', front: scarf('stone'), item: 'villageCane' },
    mother: { hair: 'brown', style: 'bun', top: 'stone', skirt: true, hat: 'scarf', scarf: 'blue' },
    boy: { build: 'child', hair: 'brown', style: 'spiky', top: 'gold', legs: 'brown', face: blush },
    toll: { hair: 'black', style: 'bald', top: 'plaster', legs: 'stone', face: glasses, item: 'courtChest' },
    drum: { skin: 'pale', hair: 'black', style: 'long', top: 'black', legs: 'black', hat: 'hood', item: 'bynameDrum' },
    tureen: { build: 'round', skin: 'tan', hair: 'white', style: 'bun', top: 'red', skirt: true, apron: true, face: blush, item: 'bynamePot' },
    crown: { hair: 'black', beard: 'black', top: 'purple', legs: 'black', hat: 'courtTurban', capColor: 'gold', front: chain, item: 'bynamePurse' },
    school: { build: 'child', skin: 'dark', hair: 'black', style: 'topBun', top: 'pink', skirt: true, item: 'bynameTin' },
  };
  function both(...paints) { return (brush, pose) => paints.forEach((paint) => paint(brush, pose)); }
  const lookOf = (name) => ({ ...LOOKS[name], id: `byname-${name}` });
  const nibWith = (key) => ({ ...NIB, id: `byname-nib-${key}`, item: `bynameBoard-${key}` });

  // ================================================================ in the hall
  const SWING = { after: 1.1, size: 3, speed: 6, calm: 1.4 };
  class Scene {
    constructor(part) {
      this.part = part;
      this.time = Infinity; // seconds since it was hung up
    }

    hang() {
      this.time = 0;
      sound.play('hammer', { volume: 0.25, delay: SWING.after });
    }

    update(delta) {
      this.time += delta;
    }

    // It hangs there as long as a painted name is the last one, also while a new one waits for Nib.
    draw(painter) {
      const { shown } = this.part;
      if (!shown || (this.time < SWING.after && !wantsLessMotion.matches)) return;
      const since = this.time - SWING.after;
      const swing = wantsLessMotion.matches || since > SWING.calm * 3 ? 0 : Math.sin(since * SWING.speed) * SWING.size * Math.exp(-since / SWING.calm) * 0.5;
      const hung = placeOf();
      const middle = hung.x + (BOARD.width - 1) / 2;
      const top = hung.y + BOARD.string;
      painter.rect(middle, hung.y - 1, 1, 1, P.stone[4]);
      for (let i = 0; i < BOARD.string; i += 1) [-1, 1].forEach((side) => painter.rect(middle + side * (i + 1) * 1.4 + (swing * i) / BOARD.string, hung.y + i, 1, 1, OUTLINE));
      painter.stamp(boardOf(shown.key, shown.under), hung.x - 1 + swing, top - 1);
    }
  }

  // ================================================================ in the windows
  function pictureOf(key, under) {
    const { canvas, width, height } = boardOf(key, under);
    const copy = document.createElement('canvas');
    Object.assign(copy, { className: 'byname-board', width, height });
    copy.setAttribute('aria-hidden', 'true');
    copy.getContext('2d').drawImage(canvas, 0, 0, width, height);
    return copy;
  }

  const textOf = (tag, text, style = '') => {
    const element = document.createElement(tag);
    element.className = style;
    element.textContent = text;
    return element;
  };

  // The line under the chapter of the week: what the town calls him since this evening, and why.
  function rowFor(key, line) {
    const row = textOf('div', '', 'byname-row');
    const text = textOf('p', '');
    text.append(textOf('b', line), ` ${BYNAME_WORDS.names[key].because}`);
    row.append(pictureOf(key), text);
    return row;
  }

  // For the king's book: every name with its days.
  function listOf(names, today) {
    const list = textOf('div', '', 'byname-list');
    list.append(textOf('h4', BYNAME_WORDS.nib.book));
    names.forEach(({ key, day }, i) => {
      const row = textOf('div', '', 'byname-row');
      const until = names[i + 1]?.day;
      const text = textOf('p', '');
      text.append(textOf('b', asSentence(BYNAME_WORDS.names[key].title)), ` ${until ? `Day ${day} to ${until}` : `Since day ${Math.min(day, today)}`}`);
      row.append(pictureOf(key), text);
      list.append(row);
    });
    return list;
  }

  return { Scene, SIGNS, LOOKS, PLACE, boardOf, lookOf, nibWith, rowFor, listOf };
})();
