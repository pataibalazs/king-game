// Rogues and poor souls: eight more who come again and again, among the regulars of court/regulars.js. Each has one law.
//   Mr. Hollow       buys what cannot be seen. He never lies: exactly what he takes is missing some days later
//   Rosalind Glove   takes money so that nothing happens. Paying never ends. After two noes in a row she sits in a barrel
//   Doctor Balm      the bottle shows it: a clear one is water, a green one makes people ill, a golden one is real
//   Nella            lights a lamp for her father. After three helping hands he comes home, after two noes it goes out
//   Tib Marrow       always asks for a friend. There is no friend
//   Grumble          tells the truth when he looks at you, and lies behind his hands
//   Wenna            pays with things that are worth nothing, and says so. One of them is worth a lot
//   Lame Jory        his crutch changes sides, and his bandage changes eyes
// The words never say the law. What an answer moves stands in court/words/rogues.js.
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
    t: P.teal[3], T: P.teal[2], h: P.skin[3], H: P.skin[2], P: P.skin[4],
    1: P.grey[1], 2: P.grey[2], 3: P.grey[3], 4: P.grey[4],
  };
  const draw = (brush, left, top, rows) => brushRows(brush, rows, INK, left, top);
  const held = (left, top, rows, hand) => rowsItem(left, top, INK, rows, hand);
  const brushOn = (layer, left = 0, top = 0) => (x, y, width, height, color) => layer.rect(left + x, top + y, width, height, color);
  const swingOf = ({ legs }) => ({ stride: 1, pass: -1 }[legs] || 0);

  // ================================================================ how they look
  // ---- Mr. Hollow: a head taller than the others and half as wide, with a sack for what cannot be seen
  const HOLLOW_SACKS = {
    small: [6, 25, ['.........mm.', '........mNm.', '.........mm.', '.......AAA..', '.....AAfAAA.', '....AffffAA.', '...AffffAAAp', '...AfffAAAAp', '..AffffAAAAp', '..AfffAAAAAp', '..AfffAnnAAp', '..AAffnNnApp', '...AAAAnAAp.', '....pppppp..']],
    full: [1, 19, ['...............mm.', '..............mNNm', '...............mm.', '.............AAAA.', '..........AAAffAA.', '........AAAffAAAA.', '......AAAfffAAAAAp', '.....AAffffAAAAAAp', '....AAfffffAAAAAAp', '...AAfffffAAAAAAAp', '..AAfffffAAApAAAAp', '..AffffffAApAAAAAp', '.AAfffffAAApAAAApp', '.AAffffAAAApAAAAp.', '.AffffnnnAAAAAAAp.', '.AAfffnNnnAAAAApp.', '.AAAffnnNnAAAAAp..', '..AAAAAnnAAAAAAp..', '..pAAAAAAAAAAApp..', '...ppAAAAAAAppp...', '.....pppppppp.....']],
  }; // left, top and rows
  const SACK_INK = { A: P.warm[3], f: P.warm[4], p: P.warm[1], n: P.red[2], N: P.red[1], m: P.wood[3] };
  const hollowWith = (sack) => (layer, pose) => {
    const brush = brushOn(layer);
    const step = swingOf(pose);
    if (sack) {
      const [left, top, rows] = HOLLOW_SACKS[sack];
      brushRows(brush, rows, { ...SACK_INK, N: INK.N }, left, top);
    }
    [[21 - step, 'j'], [26 + step, 'K']].forEach(([x, color]) => { layer.rect(x, 40, 2, 9, INK[color]); layer.rect(x, 48, 5, 2, P.black[1]); });
    draw(brush, 19, 24, [
      '...wWWw...', '..jjWWjjK.', '.JjjjWjjjK', '.JjjjjjjjK', '.JjjjgjjjK', '.JjjjjjjjK', '..JjjjjjK.', '..JjjgjjK.', '..JjjjjjK.', '..JjjjjjK.',
      '..JjjgjjK.', '..JjjjjjK.', '..JjjKjjK.', '.JjjjKjjK.', '.JjjjKjjjK', '.Jjj.KjjjK', 'Jjj...KjjK', 'Jj.....KjK',
    ]);
    // the head: long, grey and hollow in the cheeks
    draw(brush, 18, 5, [
      '..KKKKKKK...', '..KjjKKKK...', '..KjKKKKK...', '..KjKKKKK...', '..KjKKKKK...', '..uUUuuuu...', '.KKKKKKKKKK.', '..1ffffff...', '..1ffffff...', '.11ffkfkf...', '.11ffkfkf...', '.11fffffAff.',
      '..1ffAffA...', '..1fAAfff...', '...ffffff...', '....fff.....', '.....ff.....', '.....ff.....', '.....ff.....',
    ]);
    if (pose.eyesClosed) [23, 25].forEach((x) => layer.rect(x, 14, 1, 2, P.plaster[3]));
    layer.rect(24, 19, pose.mouthOpen ? 3 : 2, 1, MOUTH);
    // one arm holds the sack, the other one a purse, because he pays at once
    if (sack) draw(brush, 16, 22, ['ff....', 'fff...', '.jj...', '.jjJ..', '..jJJ.', '...jJ.']);
    draw(brush, 27, 27, sack ? ['jj........', '.jjj......', '...jjj.y..', '.....ffyy.', '.....fdDd.', '.....dDdDd', '.....DdDDe', '......DDe.'] : ['jj....', 'jj....', 'jjK...', '.jj...', '.jj...', '..ff..', '..ff..']);
  };

  // ---- Rosalind Glove: a hat like a tea tray, long white gloves, and something that breaks easily
  HATS.rogueTeaTray = (brush) => {
    draw(brush, -5, -5, ['.......QppI...........', '......QpIpp...........', '....WWQpppQWWWW.......', '...wWWWQQQWWWWWW......', '...KKKKKKKKKKKKK......', 'wWWWWWWWWWWWWWWWWWWWW.', '.wwwwwwwwwwwwwwwwwww..']);
    [3, 5, 7, 9, 11].forEach((x, i) => brush(x, 2 + (i % 2), 1, 1, P.black[3])); // the veil
    brush(9, 6, 1, 1, P.pink[3]);
    brush(6, 8, 2, 1, P.red[2]);
  };
  const longGloves = (brush) => {
    draw(brush, 0, 13, ['WW........ww', 'WW........Ww', 'WW........Ww']);
    draw(brush, 3, 10, ['.WYWYW.', '..YWY..']);
    draw(brush, 3, 17, ['Q.....', '.Q..Q.', '..QQ..']);
  };
  ITEMS.rogueVase = held(13, 2, ['...p.r.o.', '..pprrro.', '...lzrz..', '....ll...', '...cWc...', '..cWccb..', '.cWcccbb.', '.cWcccbb.', '.cccccbB.', '..cccbB..', '...bBB...', '..bbbBB..', '...WW....', '...WW....', 'WWWw.....']);
  const barrel = (brush) => {
    draw(brush, -4, 9, [
      '..wW............Ww..', '.nWWnnNNnnNNnnNWWm..', 'nNNmNNNmNNNmNNNmNNm.', 'nNNmNNNmNNNmNNNmNNm.', 'sSSSSssssssssssxxxX.', 'nNNmNNNmNNNmNNNmNNmM', 'nNNmNNNmNNNmNNNmNNmM', 'nNNmNNNmNNNmNNNmNNmM', 'nNNmNNNmNNNmNNNmNNmM',
      'sSSSSssssssssssxxxX.', 'nNNmNNNmNNNmNNNmNNm.', 'nNNmNNNmNNNmNNNmNNm.', '.NNmNNNmNNNmNNNmNm..', '..mmmmmmmmmmmmmmm...',
    ]);
  };
  const glove = { hair: 'orange', style: 'bun', top: 'pink', skirt: true, hat: 'rogueTeaTray' };

  // ---- Doctor Prosper Balm: a wave of hair, a moustache with corners, a shop on his back, and the bottle
  HATS.rogueWave = (brush) => {
    draw(brush, -3, -7, ['.....aooo.......', '...aoooooOO.....', '..aoooooooooO...', '.aoooOOOooooO...', '.aooOooooOoooO..', '.ooooooooOoooO..', '.OooooooooooOO..', '..OOooooooOO....']);
    draw(brush, 4, 7, ['E......E', 'EEEEEEEE', '.EE..EE.']);
    draw(brush, 7, 4, ['yyy', '...', '...', 'yyy']); [6, 10].forEach((x) => brush(x, 5, 1, 2, P.gold[3])); // the round glass for one eye
  };
  const checks = (brush) => {
    [[2, 11], [6, 11], [4, 13], [8, 13], [2, 15], [6, 15]].forEach(([x, y]) => brush(x, y, 2, 2, P.gold[1]));
    draw(brush, 4, 9, ['.QpQ.', 'QpIpQ', '.Q.Q.']);
  };
  const shopOnBack = (brush) => draw(brush, -11, 1, [
    '...nnnnnnnn', '..nNNNNNNNN', '..nMMMMMMMM', '..nMcMMlMrM', '..ncWcMLlrr', '..nccbMllrq', '..nNNNNNNNN', '..nMMMMMMMM', '..nMyMMcMMV', '..nyYyMcWMV', '..nygyMbcuU', '..nNNNNNNNN', '..nMMMMMMMM', '..nMrMlMMcM', '..nrRrlLMcW', '..nqRrzlMbc', '..NNNNNNNNN',
  ]);
  const bottleOf = (light, dark) => held(11, -3, [
    '....nn...', '....NN...', '....ww...', '....ww...', '...wLLv..', '..wWLLLv.', '.wWLLLLDv', '.wWLLLLDv', '.wLLWLLDv', '.wLWLLDDv', '.wLLLLDDv', '.wLLLDDDv', '..vvvvvv.', '....hh...', '..hhhh...', '..hhh....',
  ].map((row) => row.replaceAll('L', light).replaceAll('D', dark)));
  Object.assign(ITEMS, { rogueBottleClear: bottleOf('c', 'b'), rogueBottleGreen: bottleOf('L', 'l'), rogueBottleGolden: bottleOf('Y', 'y') });
  const redNose = (brush) => brush(8, 6, 2, 2, P.red[3]);
  const balmWith = (item) => ({ hair: 'orange', top: 'gold', legs: 'purple', hat: 'rogueWave', back: shopOnBack, front: checks, item });

  // ---- Nella: the rain hat and the coat of her father, and the lamp
  HATS.rogueRainHat = (brush) => {
    draw(brush, -3, -4, ['....YYYYYY......', '...YYyyyyyy.....', '..YYyyyyyyyy....', '..Yyyyyyyyyg....', '..Yyyyyyyyyg....', '.Yyyyyyyyyyygg..', 'Yygggggggggggggg', 'yg..............', 'yg..............']);
  };
  const largeCoat = (brush) => {
    draw(brush, 0, 10, ['...yYyyg....', 'yYyyyyyyyyg.', 'yYyygyyyygg.', 'yYyyyyyyygg.', 'yYyygyyyygg.', '.Yyyyyyyyg..', '.Yyyyyyyyg..', '.yyygyyyyg..']);
  };
  // Lit, it is the brightest thing in the hall. Out, it is only iron.
  const lampOf = (isLit) => {
    const glass = isLit ? ['.yaYYYYay.', '.yYWWWWYy.', '.aYWyyWYa.', '.aYWyyWYa.', '.yYWWWWYy.', '.yaYYYYay.'] : ['.XKKKKKKX.', '.XKjKKKKX.', '.XKjKKKKX.', '.XKKKKKKX.', '.XKKKkKKX.', '.XKKKkKKX.'];
    const rows = ['....xx....', '...x..x...', '..xxxxxx..', '.XxxxxxxX.', ...glass, '.XxxxxxxX.', '..XXXXXX..'];
    return held(11, 5, rows, GUEST_CHILD_HAND);
  };
  Object.assign(ITEMS, { rogueLampLit: lampOf(true), rogueLampDark: lampOf(false) });
  const nellaWith = (item) => ({ build: 'child', hair: 'brown', style: 'braids', top: 'gold', legs: 'blue', hat: 'rogueRainHat', front: largeCoat, item });
  const father = {
    hair: 'brown', top: 'blue', legs: 'black', beard: 'brown', style: 'long',
    front: (brush) => { draw(brush, 1, 11, ['WbWWbWWbWW', 'bbbbbbbbbb', 'WbWWbWWbWW']); [[2, 16], [8, 17], [3, 20], [8, 20]].forEach(([x, y]) => brush(x, y, 2, 2, P.wood[3])); },
  };
  const homeAgain = { members: [{ look: father, x: -9, y: 0 }, { look: nellaWith('rogueLampLit'), x: 6, y: 0 }] };

  // ---- Sergeant Tib Marrow: bent, a coat that was blue once, a wooden leg, and the hat in both hands
  const PEG_AT = { stand: 7, rest: 7, stride: 8, push: 7, reach: 8, pass: 6 }; // the column of the front boot
  const oldUniform = (hasMedal) => (brush, { legs }) => {
    draw(brush, 1, 10, ['..W....W..', 'gy.WWW..yg', 'g..W.W...g']);
    [12, 14].forEach((y) => brush(5, y, 1, 1, P.gold[3]));
    draw(brush, 1, 14, ['bb', 'bc']); // a patch
    if (hasMedal) draw(brush, 7, 12, ['rW', 'rW', 'yY', 'gy']);
    // The leg ends at the knee, and a thin peg goes on from there. What is beside the peg is as dark as the outline.
    const column = PEG_AT[legs] ?? PEG_AT.stand;
    brush(column, 19, 3, 1, P.stone[1]);
    brush(column - 1, 20, 5, 4, OUTLINE);
    brush(column, 20, 3, 1, P.wood[2]);
    brush(column + 1, 21, 1, 3, P.wood[4]);
    brush(column + 2, 21, 1, 2, P.wood[2]);
    brush(column, 23, 3, 1, P.wood[3]);
  };
  const greyWhiskers = (brush) => {
    draw(brush, 3, 7, ['..3443.', '.344443', '344..34', '33....3']);
    draw(brush, 0, 5, ['3', '3', '4', '4']);
    brush(4, 4, 2, 1, P.grey[4]); brush(8, 4, 2, 1, P.grey[4]);
  };
  const TRICORNE = ['....KKKKK....', '..KKjjjjKKK..', 'yKKjjjjjjKKKy', '.yyKKyKKKyyy.', '...yyyyyy....'];
  ITEMS.rogueHatInHands = held(7, 13, [...TRICORNE, '..hh....hh...']);
  ITEMS.rogueMedalOut = held(11, 12, ['...rWr..', '...rWr..', '....r...', '...yYy..', '..yYWYg.', '...yYg..', 'hhhhhhh.', '.hhhhh..']);
  ITEMS.rogueHalberd = (layer, x, y, side) => ITEMS.halberd(layer, x + side * 4, y, side);
  HATS.rogueTricorne = (brush) => draw(brush, -1, -2, TRICORNE);
  const marrow = (more) => ({ build: 'old', hair: 'grey', style: 'bald', top: 'blue', legs: 'stone', face: greyWhiskers, ...more });

  // ---- Grumble: a wet hill with two eyes. When he lies there are two hands before them
  const SWAMP = [P.leaf[0], P.leaf[1], P.leaf[2], P.leaf[2], P.leaf[3]];
  const grumbleAs = (mood) => (layer, pose) => {
    const brush = brushOn(layer);
    const step = swingOf(pose);
    [[15 - step, 0.05], [28 + step, -0.05]].forEach(([x, light]) => { layer.blob(x + 1, 47, 5, 3, SWAMP, light); [-3, 0, 3].forEach((toe) => layer.rect(x + toe + 1, 48, 1, 2, P.leaf[4])); });
    layer.blob(22, 38, 13, 10.5, SWAMP, 0);
    layer.blob(23, 30, 10.5, 8.5, SWAMP, 0.1);
    draw(brush, 13, 21, ['..L....z.......', '.Ll...zz...L...', '.lLl.zzl..Ll...', 'lllzzllzzzllz..', 'zlzzzllzzzzllz.']); // moss
    if (mood === 'party') draw(brush, 18, 11, ['....Y.....', '...YrY....', '....r.....', '...rrW....', '...rWWr...', '..rWWrr...', '..WWrrrW..', '.WWrrrWW..', '.WrrrWWrr.']);
    else draw(brush, 24, 14, ['...e.......', '..ee...L...', '..De..Ll...', '..ee.Ll....', '...m.l.....', '...mll.....', '...mz......', '...mz......']); // a reed that grows on him
    [[12, 40], [18, 43], [30, 41], [27, 45], [14, 34]].forEach(([x, y]) => layer.rect(x, y, 2, 1, P.leaf[1]));
    [[10, 37], [33, 36]].forEach(([x, y]) => { layer.rect(x, y, 1, 3, P.blue[4]); layer.rect(x, y + 2, 1, 2, P.blue[3]); }); // he drips
    const mouth = () => {
      if (pose.mouthOpen) { layer.rect(22, 38, 9, 3, MOUTH); [23, 28].forEach((x) => layer.rect(x, 38, 1, 1, WHITE)); return; }
      layer.rect(22, 39, 9, 1, P.leaf[0]);
      layer.rect(24, 38, 1, 1, WHITE);
      layer.rect(29, 38, 1, 1, WHITE);
      if (pose.smiling || mood === 'party') { layer.rect(21, 38, 1, 1, P.leaf[0]); layer.rect(31, 38, 1, 1, P.leaf[0]); }
    };
    if (mood === 'hiding') {
      layer.blob(12, 37, 3, 5, SWAMP, 0.1);
      const hand = ['..kk.kk.kk..', '.kLLkLLkLLk.', '.kLLkLLkLLk.', 'kkLlkLlkLlk.', 'kLLlkLlkLlk.', 'kLLllLllLlk.', '.kLllllllzk.', '..kllllllk..', '...kkkkkk...'];
      draw(brush, 14, 26, hand);
      draw(brush, 24, 26, hand);
      mouth();
      return;
    }
    // Both eyes are open, and they look at the king.
    const lids = pose.eyesClosed;
    [18, 27].forEach((x) => {
      if (lids) { layer.rect(x, 29, 7, 6, P.leaf[2]); layer.rect(x, 33, 7, 1, P.leaf[0]); return; }
      draw(brush, x, 28, ['.kkkkk.', 'kYYYYYk', 'kYYWkkk', 'kYYkkkk', 'kyYkkkk', 'kgyyygk', '.kkkkk.']);
    });
    draw(brush, 8, 38, ['.ll.', 'lLlz', 'lllz', '.llz', '.L.L']);
    draw(brush, 33, 38, ['.lz.', 'lLlz', 'llzz', 'llz.', 'L.L.']);
    mouth();
  };

  // ---- Old Wenna, and Agatha, who is a goose
  HATS.rogueKerchief = (brush) => {
    draw(brush, -1, -2, ['...rrrrrrr...', '..rrrWrrrrR..', '.rrWrrrrWrrR.', '.rrrrrWrrrrR.', '.rWrrrrrrRRR.', '.rrr.........', '.rWr.........', '.rrr.........', '.Rrr.........', '..Rrr........', '...RrrrrR....', '....RR.......']);
    draw(brush, 2, 3, ['.4444444', '34......', '4.......']);
  };
  const crossedShawl = (brush) => draw(brush, 0, 10, ['.VUUUUUUUu..', 'VUUUuuUUUUu.', 'UUuu..uuUUu.', 'uu......uuu.', '.u.......u..']);
  // Under the arm of Wenna, with the neck up.
  const GOOSE = ['......WWW....', '.....WWkWoo..', '.....WWWWOoo.', '.....wWWW....', '......WWW....', '......WWW....', '......bbb....', '......bWWb...', '.wWW..WWW....', 'WWWWWWWWWw...', 'wWWWwWWWWWw..', '.WWwWWWWWWw..', '.wWWWwwWWw...', '..wwwwwww....', '...o...o.....', '..oo..oo.....'];
  ITEMS.rogueAgatha = held(8, 3, GOOSE);
  const agathaOnStone = (layer, x, y, side) => {
    held(10, -4, GOOSE.slice(0, 14))(layer, x, y, side);
    held(9, 10, ['.....sSSss.....', '..sSSlssssxx...', '.sSssssxlsssxx.', '.SslssssssxxxX.', 'sssssxssslssxxX', 'sslsssssxxsxxXX', 'xssssxssssxxlXX', 'xxsxxxxxxxxxXXX', '.xxxXXXXXXXXXX.'])(layer, x, y, side);
  };
  ITEMS.rogueAgathaOnStone = agathaOnStone;
  const bundle = (brush) => {
    draw(brush, -9, 3, ['...rrrr......', '..rrWrrR.....', '.rWrrrrrR....', '.rrrrWrrRn...', '.rrWrrrrR.n..', '..RrrrRR...n.', '....RR......n']);
  };
  const wenna = (more) => ({ build: 'old', hair: 'grey', style: 'bun', top: 'teal', skirt: true, hat: 'rogueKerchief', front: crossedShawl, item: 'rogueAgatha', ...more });

  // ---- Poor Lame Jory: everything on him is real, except what hurts. "front" is the side where he looks
  const BANDAGE = ['WWwWW', 'wWWww', 'WWWwW'];
  const rags = (brush) => {
    draw(brush, 1, 11, ['...l......', '..ll...rr.', '.......rr.', '.aa.......', '.aa...bb..', '......b...']);
    draw(brush, 0, 16, ['D.D....D.DD', 'D......D..D']);
  };
  const stubble = (brush) => {
    draw(brush, 2, 7, ['D.......D', 'DD....DDD', '.DDDDDDD.', '..DdDdD..']);
    brush(9, 5, 2, 1, P.skin[2]);
    brush(9, 6, 2, 2, P.red[4]);
  };
  const eyeBandage = (isFront) => (brush) => {
    stubble(brush);
    draw(brush, 1, 2, isFront ? ['WWWw......', '.wWWWWWw..', '....wWWWWw', '......WWWW', '......WWWw', '......wWW.'] : ['......wWWW', '..wWWWWWw.', '.WWWWWw...', '.WWWWW....', '.wWWWW....', '..wWWw....']);
  };
  const legBandage = (isFront) => (brush, pose) => {
    rags(brush, pose);
    if (pose.legs === 'stand' || pose.legs === 'rest') draw(brush, isFront ? 6 : 2, 19, BANDAGE);
  };
  const CRUTCH = ['nnnnnn', '.N..N.', '.N..N.', '.nnnn.', '..NN..', '..nN..', '..nN..', '..nN..', '..nN..', '..nN..', '..nN..', '..nN..', '..MM..'];
  const crutchBehind = (brush) => draw(brush, -6, 11, CRUTCH);
  ITEMS.rogueCrutch = held(11, 11, CRUTCH);
  ITEMS.rogueBowl = held(11, 13, ['...y....', 'nn.g.nnn', 'mNNNNNNm', '.mNNNNm.', '..mmmm..']);
  ITEMS.rogueEarHorn = held(9, -4, ['........yY..', '.......yYkk.', '......yYkkky', '.....yyYkkky', '....yyyykkky', '...yyyygykyy', '..yyygg.gyy.', '.yygg....g..', 'gyg.........', 'gg..........']);
  ITEMS.rogueRagHat = held(12, 8, ['...ddd..', '..dDDDd.', '.dDDlDDe', 'rrrrrrrr', 'dddddddD', '.hh.....', 'hhh.....']);
  HATS.rogueRagged = (brush) => draw(brush, 0, -4, ['....ddDd....', '...dDDDDe...', '..dDDlDDDe..', '..rrrrrrrR..', 'ddddddddddde']);
  HATS.rogueWidow = (brush) => {
    draw(brush, -1, -2, ['...KKKKKKK...', '..KjjKKKKKK..', '.KjjKKKKKKKK.', '.KjKKKKKKKKK.', '.KjKK.....KK.', '.KjK......KK.', '.KjK......KK.', '.KjK......K..', '.KjKK.....K..', '.KjjKK...KK..', 'KjjjKKKKKKKK.']);
  };
  const jory = (more) => ({ hair: 'brown', top: 'dirt', legs: 'warm', hat: 'rogueRagged', face: stubble, front: rags, ...more });
  const JORYS = {
    'lame-front': jory({ front: legBandage(true), item: 'rogueCrutch' }),
    'lame-back': jory({ front: legBandage(false), back: crutchBehind, item: 'rogueBowl' }),
    'blind-front': jory({ face: eyeBandage(true), item: 'rogueBowl' }),
    'blind-back': jory({ face: eyeBandage(false), item: 'rogueBowl' }),
    bow: jory({ hat: null, item: 'rogueRagHat' }),
    widow: jory({ hat: 'rogueWidow', top: 'black', skirt: true, front: undefined, item: 'rogueBowl' }),
    deaf: jory({ item: 'rogueEarHorn' }),
    cured: jory({ item: 'rogueBowl' }),
  };

  // ================================================================ who they are, and all that they say
  // How a person is written stands in court/regulars.js.
  const all = (visits, more) => Object.fromEntries(Object.entries(visits).map(([id, visit]) => [id, { ...more, ...visit }]));
  const GONE = 25; // days that somebody stays away who was sent away for good

  const NOES_FOR_HOLLOW = 3;
  const hollow = {
    name: 'Mr. Hollow', voice: 'stranger', tone: -2, mark: 'hush', from: 5, every: 7,
    lookOf(visit) {
      const sack = visit === 'own' ? 'none' : ['laugh', 'smell'].includes(visit) ? 'small' : 'full';
      return [sack, { animal: hollowWith(sack === 'none' ? null : sack) }];
    },
    visits: {
      ...all({
        laugh: {
          words: 'Hollow is my name. I buy the laughter of your market, all of it. 150 coins, now. Tomorrow it is gone.',
          thanks: 'Signed. Please tell no jokes until I am outside. It tears so easily.', sorry: 'As you like. I heard it on the way in. It is very good laughter.',
        },
        smell: {
          words: 'Hollow. Today I buy the smell of the bakery. The baker stays, the smell goes into my sack. 130 coins, now.',
          thanks: 'Signed. Breathe in once more, if you want to. I will wait.', sorry: 'Then it goes on flying about, and nobody pays for it.',
        },
        echo: {
          words: 'Hollow. I buy the echo in your well. It is old, and a little used. 120 coins, and nobody answers down there.',
          thanks: 'Signed. It has just said signed, too. That was the last time.', sorry: 'A pity. I said goodbye to it. It was very polite.',
        },
        names: {
          words: 'Hollow. I buy the names of all your cats and dogs. You keep the animals. 160 coins, now.',
          thanks: 'Signed. That one was called Biscuit.', sorry: 'Then good evening, Biscuit. You have been lucky.',
        },
        sunday: {
          words: 'Hollow. I buy everybody\'s Sunday. After Saturday comes Monday then, every week. 250 coins, because it is a large one.',
          thanks: 'Signed. Do ring the bell once more. I like to test what I buy.', sorry: 'I understand. I had one myself once. It was blue, with a late breakfast.',
        },
        night: {
          words: 'Hollow. I buy the last hour of every night, the warm one before the cock. 140 coins. Your people get up without it.',
          thanks: 'Signed. Good night. What is left of it.', sorry: 'Then sleep on. I have not done it for years.',
        },
        green: {
          words: 'Hollow. I buy the green of your meadows. They will be grey, and the cows will look at you. 180 coins, now.',
          thanks: 'Signed. You may keep the daisies. I do not take white.', sorry: 'Then it stays on the hill, where everybody can look at it for nothing.',
        },
        word: {
          words: 'Hollow. I buy the words thank you. Nobody here will have them any more. 120 coins, now.',
          thanks: 'You are welcome. That was the last one.', sorry: 'No? Thank you. There, I have said it for both of us.',
        },
      }, { answers: { yes: 'Sell it', no: 'Keep it' }, counts: true }),
      return: {
        words: 'Hollow. Three noes in a row. What I took from you is still in my sack, hardly worn. Sixty coins, and you have it back.',
        thanks: 'Count it, please. There is one giggle too many. It is mine. Keep it.', sorry: 'Then it goes to a king in the south. He cannot sleep, and he pays.', answers: { yes: 'Buy it back', no: 'No, thanks' },
      },
      spare: {
        words: 'Hollow. You sell nothing, so for once I sell. A summer evening, from a king who needed money. Sixty coins.',
        thanks: 'Open the sack in the square, slowly. There are crickets in it.', sorry: 'Then I sit in it alone. It was made for more than one.', answers: { yes: 'Buy it', no: 'No, thanks' },
      },
      own: {
        words: 'Hollow. In my first year I sold my own laugh. It was too cheap. May I stand in your market for a day, and listen?',
        thanks: 'I take nothing. The guard has my sack. He may look into it.', sorry: 'No. Of course. I would not let me in, either.', answers: { yes: 'Listen', no: 'Stay out' },
      },
    },
    choose(self, others, nextOf) {
      const offer = self.yeses > 0 ? 'return' : 'spare';
      const hasOffered = ['return', 'spare'].some((visit) => self.seen.includes(visit));
      if (self.noes >= NOES_FOR_HOLLOW && !hasOffered) return offer;
      return nextOf(self, ['laugh', 'smell', 'echo', 'names', 'sunday', 'own'], ['night', 'green', 'word']);
    },
  };

  const PAYMENTS = ['glass', 'week', 'roof']; // each one is twice as dear as the last
  const glovePerson = {
    name: 'Rosalind Glove', voice: 'lilac', tone: 0.6, rank: 'noble', mark: 'pouch', from: 6, every: 6,
    lookOf: (visit) => (visit === 'barrel' ? ['barrel', { ...glove, front: barrel }] : ['free', { ...glove, front: longGloves, item: 'rogueVase' }]),
    visits: {
      ...all({
        glass: {
          words: 'What a pretty window, Your Majesty! Glass is so nervous. Forty coins, and nothing happens to it.',
          thanks: 'So wise! Then nothing will happen. I shall see to it myself.', sorry: 'Oh, what a pity. And you sleep so well, I hear.',
        },
        week: {
          words: 'A whole week, and nothing has happened, Your Majesty! It was hard work. Eighty coins, and nothing happens again.',
          thanks: 'You are a dear. My sister needs gloves as well.', sorry: 'Dear me. I do hope that your store has a good door.',
        },
        roof: {
          words: 'Your roof sits so loosely, Your Majesty! My nine cousins have noticed it, too. 160 coins, and they look elsewhere.',
          thanks: 'They will be so glad! They are large, but they cry easily.', sorry: 'Then I tell them that they may look at it.',
        },
        chair: {
          words: 'My best customer! I have a chair for you in my parlour now. 200 coins this time. Nothing has become so dear.',
          thanks: 'I knew it. You, and I, and nothing, for ever.', sorry: 'After all that we have paid? I mean, that you have paid?',
        },
        bell: {
          words: 'I lay awake and thought of you, Your Majesty. Bells fall so suddenly! 200 coins, and I stop thinking.',
          thanks: 'There, I have stopped. Until next week, then.', sorry: 'Then I think on. I think best in the dark.',
        },
      }, { answers: { yes: 'Pay her', no: 'No, madam' }, counts: true }),
      pity: {
        words: 'Robbed! Your Majesty! I cried into my soup. 120 coins, and nobody climbs through that window again.',
        thanks: 'Now you can sleep. I am near. Very near.', sorry: 'Two noes? Then I must look at that window myself. Tonight.', answers: { yes: 'Pay her', no: 'No, madam' },
      },
      barrel: {
        words: 'Good morning, Your Majesty. A charming barrel, only a little narrow. Let me out, and I am honest from Friday on.',
        thanks: 'You are a dear. Would somebody pull? At the hat, please.', sorry: 'I see. Then roll me gently. I am a lady all the way round.', answers: { yes: 'Let her out', no: 'Roll on' },
      },
      ...all({
        locks: {
          words: 'I sell locks now, Your Majesty. Honest ones! Fifty coins. There are two keys: one for you, and one for nobody.',
          thanks: 'Nobody thanks you, too.', sorry: 'Quite right. Nobody will be disappointed.',
        },
        dog: {
          words: 'A dog runs after me, Your Majesty! I call him Nothing. Sixty coins for his supper, and Nothing bites the postman.',
          thanks: 'Good boy! He understands every coin.', sorry: 'Come, Nothing! He has seen the barrel in your yard, and now he is tame.',
        },
        cousin: {
          words: 'I know all thieves by their first names, Your Majesty. Seventy coins, and I tell you who comes tonight.',
          thanks: 'It is Rosalind. A lovely girl, they say.', sorry: 'Then be surprised. Some people like that.',
        },
      }, { answers: { yes: 'Pay her', no: 'No, madam' } }),
    },
    choose(self, others, nextOf) {
      if (self.seen.includes('barrel')) return nextOf(self, [], ['locks', 'dog', 'cousin']);
      if (self.seen.length > 0 && !self.said) return self.seen.at(-1) === 'pity' ? 'barrel' : 'pity';
      return PAYMENTS[self.yeses] ?? (self.seen.at(-1) === 'chair' ? 'bell' : 'chair');
    },
  };

  const BOTTLES = { knees: 'Clear', yawn: 'Clear', ears: 'Clear', moon: 'Green', whiskers: 'Green', shadow: 'Green', toes: 'Green', heart: 'Golden', hiccup: 'Golden' };
  const GOLDEN_LUCK = 0.15;
  const balm = {
    name: 'Doctor Prosper Balm', voice: 'ambrose', tone: 1.4, mark: 'scroll', from: 4, every: 7,
    lookOf(visit) {
      const { [visit]: color } = BOTTLES;
      return color ? [color.toLowerCase(), balmWith(`rogueBottle${color}`)] : ['cold', { ...balmWith(undefined), face: redNose }];
    },
    visits: {
      ...all({
        knees: {
          words: 'Hold still! Doctor Balm! You have royal knee fever! You feel nothing? That is the first sign! Forty coins!',
          thanks: 'One spoon before sleeping! You will feel just as you do now!', sorry: 'He says no! That is the second sign!',
        },
        moon: {
          words: 'Moon skin, Your Majesty! The whole town has it, I saw it at night! Fifty coins, and everybody gets a spoonful!',
          thanks: 'Shake it first! And then shake the patient!', sorry: 'Then go on shining! I have warned you!',
        },
        yawn: {
          words: 'You yawned! I saw it! That is yawning sickness, and the guard has it, too! Forty coins, before it gets to the horses!',
          thanks: 'Drink it quickly! And think of something exciting!', sorry: 'Then I must go, before I... aaah... you see?',
        },
        whiskers: {
          words: 'The cats here have loose whiskers! People catch it! Sixty coins, a spoon for everybody, and one for the cats!',
          thanks: 'For the cats with fish! For the people without!', sorry: 'As you like! But do not stroke anything!',
        },
        heart: {
          words: 'Your heart goes bump, Your Majesty! And then it goes bump again! Seventy coins, and the whole town may have a drop!',
          thanks: 'One drop each! One! I shall count them!', sorry: 'No? How strange. Today I would have liked a yes.',
        },
        ears: {
          words: 'Your ears are not friends, Your Majesty! They look away from each other! Forty coins, and they make it up!',
          thanks: 'Three drops into the smaller one! Or into the larger one!', sorry: 'What? Did you say no? You see, it begins!',
        },
        shadow: {
          words: 'Your shadow is too thin, Your Majesty! So are all the shadows here! Fifty coins, and they are fat by morning!',
          thanks: 'Everybody into the sun, and swallow!', sorry: 'Then do not stand in the wind with it!',
        },
        toes: {
          words: 'Count your toes! Ten? Everybody here has ten! It is catching! Sixty coins, and a spoon for each of them!',
          thanks: 'So many toes, so little money! It is a present!', sorry: 'Then keep all ten! On your own feet!',
        },
        hiccup: {
          words: 'The hiccups of your great-grandfather! They can come back any day! Eighty coins, and a drop for everybody!',
          thanks: 'Slowly! It took longer to make than all the others!', sorry: 'Then I drink it... no. I have never dared to.',
        },
      }, { answers: { yes: 'Buy it', no: 'No, doctor' } }),
      cold: {
        words: 'Doctor Balm... a... atchoo! No, that one is real. I have no bottle for it. Is there any soup? Four loaves of it?',
        thanks: 'It helps! What is in it? Soup? Why did nobody tell me?', sorry: 'Quite right. I would have sold me water, too.', answers: { yes: 'Soup!', no: 'No soup' },
      },
    },
    choose(self, others, nextOf) {
      const isLucky = Math.random() < GOLDEN_LUCK && !self.seen.slice(-3).includes('hiccup');
      const story = ['knees', 'moon', 'yawn', 'whiskers', 'heart', 'cold'];
      return story.every((visit) => self.seen.includes(visit)) && isLucky ? 'hiccup' : nextOf(self, story, ['ears', 'shadow', 'toes']);
    },
  };

  const HELPING_HANDS = 3; // so many yeses, then her father is home
  const LAMP_OUT = ['dark', 'sit'];
  const nella = {
    name: 'Nella', voice: 'child', tone: 1.2, mark: 'bell', from: 3, every: 6,
    lookOf: (visit) => (visit === 'home' ? ['home', homeAgain] : LAMP_OUT.includes(visit) ? ['dark', nellaWith('rogueLampDark')] : ['lit', nellaWith('rogueLampLit')]),
    visits: {
      ...all({
        oil: {
          words: 'I am Nella. I light a lamp every night, so my father finds the way home. The oil is gone. Twenty coins, please?',
          thanks: 'I put it in the window where the sea is.', sorry: 'Then I burn the butter. It smells, but it is light.',
        },
        wick: {
          words: 'This is night a hundred and twelve. The wick is so short that it bites me. Twenty coins for a long one?',
          thanks: 'So long! That is enough until he is old.', sorry: 'I have a hair ribbon. It burns blue.',
        },
        boat: {
          words: 'Last night a light answered! Two times short, one time long. That is how he knocks. Sixty coins, and a boat goes to look?',
          thanks: 'They must call Nella. Then he knows that it is no fish.', sorry: 'Then I answer him from the window. I have a shutter.',
        },
        again: {
          words: 'It is me, with the lamp. I have thought: if he is slow, then I must be longer. Twenty coins for oil, please?',
          thanks: 'Good. Then tonight is easy.', sorry: 'Then I hold up a spoon. The moon does the rest.',
        },
        dark: {
          words: 'The lamp went out on Tuesday. I had only closed my eyes. I am not angry with you. Thirty coins for oil?',
          thanks: 'Then he was only late, and not lost.', sorry: 'I will tell him. Very loudly, out of the window.',
        },
      }, { answers: { yes: 'Light it', no: 'Not today' }, counts: true }),
      sit: {
        words: 'I do not ask for oil today. May I sit where it is light? Only until six. Two logs would do, but only if you are cold too.',
        thanks: 'I am as quiet as a chair.', sorry: 'That is all right. I know the way in the dark.', answers: { yes: 'Sit down', no: 'Go home' }, counts: true,
      },
      home: {
        words: 'This is my father! He saw it every night, from behind the third island. He cannot talk yet. He is holding my hand.',
        thanks: 'He says thank you. I can hear it in his hand.', sorry: 'He nods. Then we go home. It is not far now.', answers: { yes: 'Welcome', no: 'Go and rest' },
        news: { yes: 'The lamp by the sea is out tonight. It is allowed to sleep.', no: 'In the last house by the sea two people snore, a large one and a small one.' },
      },
      fish: {
        words: 'My father is out again, but only until supper. This fish is for you. It looks at you. That is normal.',
        thanks: 'Say hello to it first. He always does.', sorry: 'Then I let it swim. It will tell the others.', answers: { yes: 'Thank you', no: 'No, thanks' },
        news: { yes: 'The fish of Nella fed the whole kitchen. The cook had said hello.', no: null },
      },
      others: {
        words: 'The lamp burns for the others now. The cooper\'s wife is waiting, too. Twenty coins for oil, for all who are late?',
        thanks: 'Then nobody has to wait alone.', sorry: 'Then we sit together in the dark. We know songs.', answers: { yes: 'Light it', no: 'Not today' },
      },
      stars: {
        words: 'Father says that the stars are lamps. I want to know who lights them. Thirty coins for a long glass?',
        thanks: 'If I see somebody, I wave.', sorry: 'Then I climb on my father. He is very high.', answers: { yes: 'Look up', no: 'Not today' },
      },
    },
    choose(self, others, nextOf) {
      if (self.seen.includes('home')) return nextOf(self, [], ['fish', 'others', 'stars']);
      if (self.yeses >= HELPING_HANDS) return 'home';
      return self.noes >= 2 ? nextOf(self, LAMP_OUT, LAMP_OUT) : nextOf(self, ['oil', 'wick', 'boat'], ['again']);
    },
  };

  const BENCH = ['bench', 'again'];
  const ON_DUTY = ['boy', 'gate', 'snow'];
  const marrowPerson = {
    name: 'Sergeant Tib Marrow', voice: 'gus', tone: -2, mark: 'boot', from: 4,
    every: (self) => (self.seen.at(-1) === 'again' && !self.said ? GONE : 6),
    lookOf(visit) {
      if (ON_DUTY.includes(visit)) return ['duty', marrow({ hat: 'rogueTricorne', front: oldUniform(true), item: 'rogueHalberd' })];
      return visit === 'medal' ? ['medal', marrow({ front: oldUniform(false), item: 'rogueMedalOut' })] : ['shy', marrow({ front: oldUniform(true), item: 'rogueHatInHands' })];
    },
    visits: {
      boot: {
        words: 'Sergeant Marrow, reporting for a friend. He needs a boot, Majesty. One. The left one. Twenty coins.',
        thanks: 'He is glad. He has told me so. He will tell me so.', sorry: 'Understood. He has hopped before.', answers: { yes: 'One boot', no: 'No boot' },
      },
      soup: {
        words: 'Reporting for a friend, Majesty. He has not eaten since Tuesday. He says that it is only a habit. Five loaves?',
        thanks: 'I carry them to him. Slowly, so that they stay warm.', sorry: 'He had thought so. He sends his respects.', answers: { yes: 'Feed him', no: 'Not today' },
      },
      bed: {
        words: 'A friend sleeps in the stable, Majesty. The horse snores, and it has the better blanket. Thirty coins for another one?',
        thanks: 'The horse will be glad, too. They are close.', sorry: 'Then he lies on the warm side of the horse. There is one.', answers: { yes: 'A blanket', no: 'Not today' },
      },
      medal: {
        words: 'A friend sells his medal, Majesty. It is for a bridge, and for those who did not come back over it. Fifty coins?',
        thanks: 'He thanks you. He never knew where to look when he wore it.', sorry: 'I think he is glad. He holds his hand over it a lot.', answers: { yes: 'Buy it', no: 'Keep it' },
      },
      bench: {
        words: 'There is no friend, Majesty. There never was. I am seventy, and cold. Is there a bench by your fire? Forty coins a year.',
        thanks: 'Thank you. I have no second sentence for this.', sorry: 'Understood. Please forget it. I was asking for a friend.', answers: { yes: 'Stay', no: 'No bench' },
      },
      again: {
        words: 'I got as far as the bridge, Majesty. It knew me. I ask once more, for a friend: is the bench by the fire still free?',
        thanks: 'Then I tell him to sit down. There. He sits.', sorry: 'Then we walk over it this time, my friend and I.', answers: { yes: 'It is yours', no: 'No bench' },
      },
      boy: {
        words: 'Reporting for a friend. This time there is one, Majesty! He is eleven, and he wants a drum. Twenty coins, and my apologies.',
        thanks: 'He begins at five in the morning. I have told him: softly.', sorry: 'Then he takes a bucket. I had one myself.', answers: { yes: 'A drum', no: 'No drum' },
      },
      gate: {
        words: 'Reporting from the gate, Majesty. A family with a cow, and no papers. The cow has none, either. Five loaves, and in?',
        thanks: 'At ease, cow!', sorry: 'I will tell them. I would rather fight for a bridge.', answers: { yes: 'Let them in', no: 'Send away' },
      },
      snow: {
        words: 'The young guards are freezing, Majesty. I told them that it passes. With me it took fifty years. Five logs for a fire?',
        thanks: 'They may sing now. I have forbidden the sad ones.', sorry: 'Then I tell them about the bridge. After that nobody feels his toes.', answers: { yes: 'Make a fire', no: 'No fire' },
      },
    },
    choose(self, others, nextOf) {
      const isTakenIn = self.seen.some((visit) => ON_DUTY.includes(visit)) || (BENCH.includes(self.seen.at(-1)) && self.said);
      if (isTakenIn) return nextOf(self, [], ON_DUTY);
      return BENCH.includes(self.seen.at(-1)) ? 'again' : nextOf(self, ['boot', 'soup', 'bed', 'medal', 'bench'], ON_DUTY);
    },
  };

  const HIDES = ['socks', 'geese', 'cake', 'candles'];
  const grumble = {
    name: 'Grumble', voice: 'dwarf', tone: -1.6, mark: 'hop', from: 6, every: 7,
    lookOf(visit) {
      const mood = visit === 'birthday' ? 'party' : HIDES.includes(visit) ? 'hiding' : 'open';
      return [mood, { animal: grumbleAs(mood) }];
    },
    visits: {
      ...all({
        milk: {
          words: 'The milk is gone, and everybody looks at Grumble. Grumble drinks mud! Believe him, or take his twenty coins.',
          thanks: 'Good king. Grumble dries a place on your floor. That one.', sorry: 'Here. They are wet. Everything of Grumble is wet.',
        },
        socks: {
          words: 'All the socks are gone. Grumble has never seen a sock. Not the red ones, either. Believe him, or take twenty coins.',
          thanks: 'You do? Oh. Now Grumble has a stomach ache.', sorry: 'How did you know? Was it the feet?',
        },
        rain: {
          words: 'Nine days of rain! They say Grumble pulled the plug. There is no plug. Grumble looked. Believe him, or take twenty coins.',
          thanks: 'Grumble tells the rain. It does not listen to him, either.', sorry: 'Then Grumble is sorry for the rain. Somebody has to be.',
        },
        geese: {
          words: 'Somebody painted the geese blue. Grumble was asleep, far away, with both eyes. Believe him, or take twenty coins.',
          thanks: 'Thank you. Now Grumble goes to wash his hands. For no reason.', sorry: 'It was such a good blue. One goose had asked for it!',
        },
        bridge: {
          words: 'The bridge shakes, and Grumble was under it. Yes! He was! But he was good there. Believe him, or take twenty coins.',
          thanks: 'Then Grumble goes back under it. Quickly.', sorry: 'Then Grumble lets go. It was heavy. He only says it.',
        },
        cake: {
          words: 'The mayor\'s cake is gone. Grumble hates cake with eleven cherries on it. Believe him, or take twenty coins.',
          thanks: 'Burp. That was the swamp.', sorry: 'Twelve. One fell down. Grumble is only guessing.',
        },
        howl: {
          words: 'Something howls at night, and they say: Grumble! But Grumble howls only inside. Believe him, or take twenty coins.',
          thanks: 'Grumble thanks you. Outside, so that one can hear it.', sorry: 'Then he howls now. Then it is at least true.',
        },
        candles: {
          words: 'The candles of the town hall are gone. Grumble always has such bright teeth. Believe him, or take twenty coins.',
          thanks: 'Good. Do not sit so near. Grumble is a little hot.', sorry: 'They tasted of Sunday. Somebody told Grumble.',
        },
      }, { answers: { yes: 'I believe', no: 'It was you' } }),
      birthday: {
        words: 'Grumble has a birthday. He does not know when. Could it be today? Four loaves and a candle, and nobody points at him.',
        thanks: 'Today! So this is how today feels!', sorry: 'Tomorrow, then. Or after it. Grumble is good at waiting.', answers: { yes: 'Today!', no: 'Not today' },
      },
    },
    story: ['milk', 'socks', 'rain', 'geese', 'bridge', 'birthday'], ever: ['cake', 'howl', 'candles'],
  };

  const wennaPerson = {
    name: 'Old Wenna', voice: 'tilda', tone: -1.2, mark: 'goose-ask', from: 5,
    every: (self) => (self.seen.at(-1) === 'road' && !self.said ? GONE : 7),
    lookOf: (visit) => (visit === 'sale' ? ['stone', wenna({ item: 'rogueAgathaOnStone' })] : visit === 'road' ? ['road', wenna({ back: bundle })] : ['home', wenna()]),
    visits: {
      friday: {
        words: 'They sell my house on Friday, my boy. Forty coins would stop it. I pay with this spoon. It is worth nothing, I have asked.',
        thanks: 'Agatha says thank you. It sounds like honk, but I know her.', sorry: 'Never mind, my boy. Keep the spoon. One always needs a spoon.', answers: { yes: 'Help her', no: 'I cannot' },
      },
      roof: {
        words: 'It rains into my bed, my boy. Five logs? I pay with a button. It is worth nothing, but it has all its holes.',
        thanks: 'Agatha has bitten it for you. It is a real button.', sorry: 'Then I move the bed, my boy. The rain and I take turns.', answers: { yes: 'Help her', no: 'I cannot' },
      },
      list: {
        words: 'They wrote Agatha on the list of my furniture, my boy. Fifty coins cross her out. I pay with a key. It fits nothing.',
        thanks: 'She is no furniture. She only stands about.', sorry: 'Then she is a chair, on paper. I shall not tell her.', answers: { yes: 'Help her', no: 'I cannot' },
      },
      sale: {
        words: 'Tomorrow the house is gone, my boy. 120 coins. I only have the ugly stone that Agatha sits on. It is worth nothing.',
        thanks: 'Lift it with two men, my boy. Agatha has kept it warm.', sorry: 'You did what you could, my boy. People say that so nicely.', answers: { yes: 'Save it', no: 'I cannot' },
      },
      rich: {
        words: 'The stone was worth something, my boy! I am so sorry, I told you wrong. May I have the old spoon back, all the same?',
        thanks: 'Agatha will be so pleased. She has missed it at supper.', sorry: 'You are right, my boy. A bargain is a bargain, also with spoons.', answers: { yes: 'Of course', no: 'My spoon' },
      },
      road: {
        words: 'We sleep at the mill now, my boy. Agatha fights with the mice. Is there a corner in your stable? I pay with the ugly stone.',
        thanks: 'A roof, and a horse under it! We never had it so good.', sorry: 'Then we walk on a little, my boy. Geese do that.', answers: { yes: 'Come in', no: 'No room' },
      },
      egg: {
        words: 'Agatha has laid an egg, my boy. It is worth an egg. That is the best that I have ever brought you.',
        thanks: 'Carry it with both hands. It is as big as your crown.', sorry: 'She will ask me. I shall say that you have eaten.', answers: { yes: 'Thank you', no: 'No, thanks' },
        news: { yes: 'There was cake from one single egg, for the whole castle. Agatha looked in twice.', no: null },
      },
      scarf: {
        words: 'I am knitting you a scarf, my boy. Twenty coins for the wool? It is worth nothing. It has come out round.',
        thanks: 'You can start it anywhere, my boy.', sorry: 'Then Agatha gets it. She has the neck for it.', answers: { yes: 'Knit it', no: 'No scarf' },
      },
      gander: {
        words: 'Agatha is in love, my boy. With a weathercock. Three logs for a ladder, and he can come down to her?',
        thanks: 'She has combed herself. I did not know that she could.', sorry: 'Then she looks up at him. Many people live like that.', answers: { yes: 'Bring him', no: 'Leave him' },
      },
    },
    choose(self, others, nextOf) {
      if (self.seen.at(-1) === 'sale') return self.said ? 'rich' : 'road';
      return nextOf(self, ['friday', 'roof', 'list', 'sale'], ['egg', 'scarf', 'gander']);
    },
  };

  const JORY_LOOKS = { leg: 'lame-front', eye: 'blind-front', limp: 'lame-back', patch: 'blind-back' };
  const joryPerson = {
    name: 'Poor Lame Jory', voice: 'robin', tone: 1.6, mark: 'coin1', from: 4, every: 6,
    lookOf: (visit) => { const look = JORY_LOOKS[visit] ?? visit; return [look, JORYS[look]]; },
    visits: {
      ...all({
        leg: {
          words: 'A gift for poor lame Jory, kind sir! A cart went over this leg! Or was it a boat? Thirty coins ease the pain!',
          thanks: 'Bless you! I could dance! I mean, others could!', sorry: 'So young, and so hard! Then I limp on! Look how I limp!',
        },
        eye: {
          words: 'A gift for poor blind Jory, kind sir! I see nothing at all! And what a fine red carpet! Thirty coins?',
          thanks: 'Bless you! One of them is bent, I see! I feel!', sorry: 'I saw that coming! With my ears!',
        },
        limp: {
          words: 'Lame Jory again, kind sir! The leg gets worse and worse! It was this one, was it not? Forty coins?',
          thanks: 'Bless you! It is better already! Both are!', sorry: 'Both my legs will remember this!',
        },
        patch: {
          words: 'Blind again, kind sir! It comes and it goes! Mostly it comes when I see somebody with money! Forty coins?',
          thanks: 'Bless you! I shall never forget your face! If I ever see it!', sorry: 'You look closely, sir! It is a terrible habit in a king!',
        },
        widow: {
          words: 'A gift for a poor widow, kind sir! My Jory was such a handsome man! And so clever! Thirty coins, for his eight children?',
          thanks: 'He would have liked you! He had taste!', sorry: 'He always said that you were a sharp one! Always!',
        },
        deaf: {
          words: 'What? I am deaf, kind sir! As deaf as a stone! You must shout! Forty coins would open the left ear a little!',
          thanks: 'No need to shout, sir! I mean, what?', sorry: 'I heard that! With my heart!',
        },
        cured: {
          words: 'A wonder, kind sir! I see, I walk, I hear! Now I have nothing left to live on! Forty coins for a healthy man?',
          thanks: 'You are too good, sir! It is the only thing that is wrong with you!', sorry: 'Nobody has a heart for the healthy!',
        },
      }, { answers: { yes: 'Poor man', no: 'No' } }),
      bow: {
        words: 'Bravo, sir! Nobody else ever looked at my legs! (He stands up straight and bows.) Twenty coins for an honest actor?',
        thanks: 'Honest money! How strange it feels! It is heavier!', sorry: 'Quite right! Never pay before the last act!', answers: { yes: 'Bravo!', no: 'Goodbye' },
      },
    },
    choose(self, others, nextOf) {
      if (self.seen.length > 0 && !self.said && !self.seen.includes('bow')) return 'bow';
      return nextOf(self, ['leg', 'eye', 'limp', 'patch'], ['widow', 'deaf', 'cured']);
    },
  };

  Object.assign(COURT_REGULARS, { hollow, glove: glovePerson, balm, nella, marrow: marrowPerson, grumble, wenna: wennaPerson, jory: joryPerson });
}
