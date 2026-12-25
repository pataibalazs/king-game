// What stands beside the people on the last pages of a reign, and the places where they stand. See fates-stage.js.
// FateThings.place(name, season) is the picture behind, and FateThings.draw(painter, name, x, y, time) puts a thing on the floor.
let FateThings; // everything else in this file stays in here
{
  const P = PALETTE;
  const INK = {
    k: OUTLINE, W: '#ffffff', w: P.white[3], v: P.white[2], u: P.white[1],
    n: P.wood[4], N: P.wood[3], m: P.wood[2], M: P.wood[1], g: P.gold[2], y: P.gold[3], Y: P.gold[4], G: P.gold[1],
    r: P.red[3], R: P.red[2], q: P.red[1], b: P.blue[3], B: P.blue[2], c: P.blue[4], a: P.blue[1],
    s: P.stone[3], S: P.stone[4], x: P.stone[2], X: P.stone[1], l: P.leaf[3], L: P.leaf[4], z: P.leaf[2], Z: P.leaf[1],
    F: P.plaster[4], f: P.plaster[3], A: P.plaster[2], o: P.orange[3], O: P.orange[4], d: P.orange[2], p: P.pink[3], i: P.purple[3], I: P.purple[2],
  };
  const SIZE = { width: 76, height: 70, x: 38, y: 66 }; // the middle of the thing and its floor
  const SEA_AT = 57; // where the water begins

  // ================================================================ small things, they stand on a table
  const SMALL = {
    letter: ['wwwwwwwwwwwwww', 'wfwwwwwwwwwwfw', 'wwfwwwwwwwwfww', 'wwwfwwwwwwfwww', 'wwwwfwwwwfwwww', 'wwwwwfrrfwwwww', 'wwwwwwrRwwwwww', 'wwwwwwwwwwwwww', 'vvvvvvvvvvvvvv'],
    spoons: ['.SS..SS..SS.', 'SssxSssxSssx', 'SssxSssxSssx', '.sx..sx..sx.', '..s..s..s...', '..s..s..s...', 'cbbbbbbbbbbB', 'cbbbbbbbbbbB', 'cwwwwwwwwwwB', 'cbbbbbbbbbbB', '.bbbbbbbbBB.'],
    jar: ['...nnnnnn...', '...NNNNNN...', '..cWccccbc..', '.cWcccccccb.', '.cWccYYcccb.', '.cWcYYYYccb.', '.cWcYYYYccb.', '.cccgYYgccb.', '.ccccggcccb.', '..bbbbbbbb..'],
    fish: ['....nn......n.', '..nnnnnn...nn.', '.nNNNNNNN.nNn.', 'nkNNNNNNNNNN..', 'nNNNmNNmNNNN..', '.nNNNNNNN.nNn.', '..mmmmmm...mm.', '....mm......m.'],
    cake: ['......Y......', '......o......', '......W......', '...rrWWWrr...', '..wwwwwwwww..', '..wwwwwwwwv..', '..NnwNnwNnN..', '..nnnnnnnnm..', '..rrrrrrrrq..', '..nnnnnnnnm..', '.SSSSSSSSSSS.', '...ssssssx...'],
    pot: ['.....xx.....', '...ssssss...', '..SsssssxX..', 'xxxxxxxxxxxx', 'xSssssssxxXx', '.SsssssxxxX.', '.SsssssxxxX.', '.ssssssxxxX.', '..xxxxxxXX..', '...XXXXXX...'],
    cheese: ['........yy....', '......yyYYy...', '....yyYYYYYy..', '..yyYYYYgYYYy.', 'yyyyyyyyyyyyyy', 'YYYgYYYYYYYYYy', 'YYgggYYYYgYYYy', 'YYYgYYYYYYYYYy', 'YYYYYYggYYYYgy', 'gggggggggggggg'],
    crown: ['Y....Y....Y', 'yY..yYy..yY', 'yYy.yYy.yYg', 'yYYyYYYyYYg', 'yYYYYYYYYYg', 'yrYYbYYrYYg', 'gyyyyyyyyyG'],
    paperCrown: ['w....w....w', 'ww..www..ww', 'www.www.www', 'wwwwwwwwwwv', 'wwfwwfwwfwv', 'wwwwwwwwwwv', 'vvvvvvvvvvu'],
    button: ['..yyyyyy..', '.yYYYYYYy.', 'yYYYYYYYYg', 'yYYGYYGYYg', 'yYYYYYYYYg', 'yYYGYYGYYg', 'yYYYYYYYYg', '.yYYYYYYg.', '..gggggg..'],
    bowl: ['..SSSSSSSS..', 'nFFFFFFFFFFN', 'nnnnnnnnnnNN', 'nNNNNNNNNNNm', '.nNNNNNNNNm.', '..nNNNNNmm..', '....mmmm....'],
    cushion: ['y............y', '.rrrrrrrrrrrr.', '.rRRRRRRRRRRq.', '.rRRRyRRyRRRq.', '.rRRRRyyRRRRq.', '.rRRRyRRyRRRq.', '.RqqqqqqqqqqR.', 'y............y'],
    candles: ['.............', '.............', '.w....w....w.', '.w....w....w.', '.wv...w....w.', '.wv...wv...wv', '.wv...wv...wv', '.wv...wv...wv', 'gggyyyyyyyggg'],
    wool: ['....bbbbb....n', '..bcbbbcbb..n.', '.bcbbcbbbcBn..', '.cbbcbbbcbnB..', '.bbcbbbcbnbB..', '.bcbbbcbbbcB..', '.bbbbcbbbcBB..', '..BbcbbbcBBbbb', '....BBBBB.....'],
    snail: ['.k..k.........', '.f..f..nnnn...', '.ff.f.nNNNNn..', '.ffff.nNnnNNm.', '..ffFnNnNNnNm.', '...FFnNnNnnNm.', '...fFnNNnnNNm.', '..FFFFmNNNmFff', '.fffffffffffff'],
  };
  const TABLE = ['nnnnnnnnnnnnnnnnnnnnnnnnnn', 'NNNNNNNNNNNNNNNNNNNNNNNNNN', '.mmMMMMMMMMMMMMMMMMMMMMmm.', '..nN..................Nm..', '..nN..................Nm..', '..nN..................Nm..', '..nN..................Nm..', '..nN..................Nm..', '..nN..................Nm..', '..nN..................Nm..', '..nN..................Nm..', '..nN..................Nm..'];

  // ================================================================ things that stand on the floor
  const LOW = {
    boot: ['.nnnnnn...nnnnnn..', '.nNNNNm...nNNNNm..', '.nNNNNm...nNNNNm..', '.nNNNNm...nNNNNm..', '.nNNNNm...nNNNNm..', '.nNNNNnn..nNNNNnn.', '.nNNNNNNm.nNNNNNNm', '.nNNNNNNm.nNNNNNNm', '.MMMMMMMM.MMMMMMMM'],
    books: ['..bbbbbbbbbbbbbbb..', '..bwwwwwwwwwwwwwB..', '..bvvvvvvvvvvvvvB..', '..bbbbbbbbbbbbbbB..', 'rrrrrrrrrrrrrrrr...', 'rwwwwwwwwwwwwwwR...', 'rvvvvvvvvvvvvvvR...', 'rrrrrrrrrrrrrrrR...', '.zzzzzzzzzzzzzzzzz.', '.zwwwwwwwwwwwwwwwZ.', '.zvvvvvvvvvvvvvvvZ.', '.zzzzzzzzzzzzzzzzZ.'],
    dog: ['..NN..............', '.nNNn............n', '.nnnnn..........nn', 'knnnnnn........nn.', '.nnnnNnnnnnnnnnnn.', '..wwnNnnnnnnnnnn..', '..rrrnnnnnnnnnnn..', '...nnnnnnnnnnnnn..', '...nnnNNNNNNnnnm..', '...nn.nn...nn.mm..', '...nn.nn...nn.mm..', '...ww.ww...ww.ww..'],
    goat: ['...xx.................', '..xxS.................', '.xx.WS................', '..WWWWv...............', '.WkWWWWs............W.', 'WWWWWWWv...........WW.', 'pWWWWWWWWWWWWWWWWWWWW.', '.vvv.WWWWWWWNNWWWWWWv.', '..w..WWWWWWNNNNWWWWWv.', '..w..WWWWWWWNNWWWWWWv.', '.....WWWWWWWWWWWWWWWv.', '.....vWWWWWWWWWWWWWvv.', '......vvvvvvvvvvvvvv..', '......WW.vv....WW.vv..', '......WW.vv....WW.vv..', '......WW.vv....WW.vv..', '......xx.xx....xx.xx..'],
    kittens: ['.s..s..........o..o.....', '.ssss..........oooo.....', '.sksk......s...okok.....', '.ssps......ss..oopo....o', '..ssssssss..s...ooooo..o', '..sxsxsxss.ss...dodooo.o', '..sssssssss.....oooooooo', '..ss.s..s.s......oo..oo.', '..ww.w..w.w......ww..ww.'],
    bucket: ['....xxxxxx....', '..xx......xx..', '.x..........x.', '.nnnnnnnnnnnn.', '.nNmnNmnNmnNm.', '.xxxxxxxxxxxx.', '..nNmnNmnNmN..', '..nNmnNmnNmN..', '..xxxxxxxxxx..', '..nNmnNmnNmN..', '...nNmnNmnN...'],
    broom: ['......nn', '......nn', '.....nN.', '.....nN.', '.....nN.', '....nN..', '....nN..', '....nN..', '....nN..', '...nN...', '...nN...', '...nN...', '...nN...', '..nN....', '..nN....', '..rr....', '.yyyy...', '.ygygy..', 'yyygyy..', 'ygygygy.', 'ygygygy.', 'ygygygyg'],
    crumbs: ['.....nn.......................', '..n.nFFn.....nn........n......', '.....nn..n..nFFn..n.......nn..', 'n.n.........nnn.....n.n..nFn.n'],
  };

  // ================================================================ larger ones, drawn with a brush. (0, 0) is the middle of the floor
  const wheelAt = (p, x, y, radius, turn) => {
    for (let i = 0; i < 8; i += 1) {
      const angle = turn + (i * Math.PI) / 4;
      p.line(x, y, x + Math.cos(angle) * radius, y + Math.sin(angle) * radius, INK.N);
      p.rect(x + Math.cos(angle) * radius - 1, y + Math.sin(angle) * radius - 1, 3, 3, INK.n);
    }
    for (let i = 0; i < 90; i += 1) p.dot(x + Math.cos((i * Math.PI) / 45) * radius * 0.8, y + Math.sin((i * Math.PI) / 45) * radius * 0.8, INK.m);
    p.rect(x - 1, y - 1, 3, 3, INK.M);
  };
  const cottage = (p, x, y, { roof = P.red, window: glass = INK.Y } = {}) => {
    p.rect(x - 17, y - 24, 34, 24, INK.F);
    p.rect(x + 9, y - 24, 8, 24, INK.f);
    for (const beam of [-17, -6, 15]) p.rect(x + beam, y - 24, 2, 24, INK.m);
    p.rect(x - 17, y - 13, 34, 1, INK.m);
    p.rect(x + 8, y - 48, 6, 14, INK.x);
    p.rect(x + 7, y - 49, 8, 2, INK.s);
    p.shape([[x - 6, y - 45], [x + 6, y - 45], [x + 22, y - 23], [x - 22, y - 23]], roof);
    for (let row = 0; row < 5; row += 1) p.rect(x - 8 - row * 3, y - 41 + row * 4, 16 + row * 6, 1, roof[1]);
    p.rect(x - 14, y - 15, 7, 15, INK.N);
    p.rect(x - 14, y - 15, 1, 15, INK.n);
    p.dot(x - 9, y - 8, INK.y);
    p.rect(x + 1, y - 19, 11, 10, INK.m);
    p.rect(x + 2, y - 18, 9, 8, glass);
    p.rect(x + 6, y - 18, 1, 8, INK.m);
    p.rect(x + 2, y - 14, 9, 1, INK.m);
  };
  const BIG = {
    house: (p, x, y) => cottage(p, x, y),
    mill(p, x, y, turn) {
      cottage(p, x - 6, y, { roof: P.brown });
      wheelAt(p, x + 20, y - 11, 13, turn);
    },
    bed(p, x, y) {
      p.rect(x - 24, y - 24, 3, 24, INK.n);
      p.rect(x + 21, y - 15, 3, 15, INK.N);
      p.rect(x - 24, y - 26, 4, 3, INK.N);
      p.rect(x + 20, y - 17, 5, 3, INK.N);
      p.rect(x - 21, y - 11, 42, 7, INK.N);
      p.rect(x - 21, y - 5, 42, 1, INK.m);
      p.rect(x - 20, y - 16, 12, 6, INK.W);
      p.rect(x - 20, y - 11, 12, 1, INK.v);
      p.rect(x - 9, y - 15, 30, 9, INK.b);
      p.rect(x - 9, y - 15, 30, 2, INK.c);
      for (let i = 0; i < 6; i += 1) p.rect(x - 6 + i * 5, y - 12 + (i % 2) * 2, 2, 2, INK.Y);
      p.rect(x - 9, y - 7, 30, 1, INK.B);
    },
    chair(p, x, y) {
      p.rect(x - 9, y - 36, 3, 36, INK.n);
      p.rect(x + 7, y - 36, 3, 36, INK.N);
      p.rect(x - 9, y - 37, 19, 3, INK.n);
      p.rect(x - 6, y - 29, 13, 2, INK.N);
      p.rect(x - 6, y - 24, 13, 2, INK.N);
      p.rect(x - 11, y - 17, 23, 4, INK.n);
      p.rect(x - 11, y - 14, 23, 2, INK.m);
      p.rect(x - 11, y - 12, 2, 12, INK.N);
      p.rect(x + 10, y - 12, 2, 12, INK.m);
      p.rect(x - 8, y - 5, 17, 1, INK.m);
      p.rect(x - 8, y - 19, 17, 2, INK.r);
      p.rect(x - 8, y - 18, 17, 1, INK.R);
    },
    bench(p, x, y) {
      for (const top of [-22, -17]) { p.rect(x - 24, y + top, 48, 3, INK.n); p.rect(x - 24, y + top + 2, 48, 1, INK.m); }
      p.rect(x - 26, y - 11, 52, 4, INK.n);
      p.rect(x - 26, y - 8, 52, 1, INK.m);
      for (const leg of [-21, 18]) { p.rect(x + leg, y - 24, 3, 14, INK.N); p.rect(x + leg, y - 7, 3, 7, INK.N); }
    },
    chest(p, x, y) {
      p.rect(x - 17, y - 14, 34, 14, INK.N);
      p.rect(x - 17, y - 24, 34, 10, INK.n);
      p.rect(x - 15, y - 26, 30, 2, INK.n);
      p.rect(x - 17, y - 15, 34, 2, INK.M);
      for (const band of [-13, 10]) p.rect(x + band, y - 26, 3, 26, INK.g);
      for (const band of [-13, 10]) p.rect(x + band, y - 26, 1, 26, INK.y);
      p.rect(x - 3, y - 18, 6, 7, INK.y);
      p.rect(x - 1, y - 15, 2, 3, INK.k);
    },
    barrel(p, x, y) {
      p.shape([[x - 9, y - 28], [x + 9, y - 28], [x + 13, y - 14], [x - 13, y - 14]], P.wood);
      p.shape([[x - 13, y - 14], [x + 13, y - 14], [x + 9, y], [x - 9, y]], P.wood);
      p.rect(x - 11, y - 23, 22, 2, INK.x);
      p.rect(x - 13, y - 15, 26, 2, INK.x);
      p.rect(x - 11, y - 6, 22, 2, INK.x);
      p.blob(x, y - 28, 9, 2.5, [INK.M, INK.k]);
    },
    door(p, x, y) {
      p.rect(x - 13, y - 42, 26, 42, INK.x);
      p.rect(x - 13, y - 42, 3, 42, INK.S);
      p.rect(x - 10, y - 38, 20, 38, INK.N);
      for (const plank of [-10, -5, 0, 5]) p.rect(x + plank, y - 38, 1, 38, INK.m);
      for (const band of [-32, -10]) { p.rect(x - 10, y + band, 20, 2, INK.X); p.rect(x - 10, y + band, 20, 1, INK.s); }
      p.rect(x + 5, y - 21, 3, 3, INK.y);
      p.rect(x - 16, y - 2, 32, 3, INK.s);
    },
    wall(p, x, y) {
      drawBricks(p, x - 30, y - 24, 60, 24, P.stone);
      for (let left = -30; left < 30; left += 12) p.rect(x + left, y - 30, 7, 6, INK.s);
      for (let left = -30; left < 30; left += 12) p.rect(x + left, y - 30, 7, 1, INK.S);
      p.context.clearRect(x + 4, y - 32, 11, 13); // here something has fallen out
      p.context.clearRect(x + 6, y - 20, 6, 4);
      p.rect(x + 8, y - 4, 9, 4, INK.x);
      p.rect(x + 8, y - 4, 9, 1, INK.S);
    },
    tree(p, x, y) {
      p.rect(x - 3, y - 26, 6, 26, INK.N);
      p.rect(x - 3, y - 26, 2, 26, INK.n);
      p.line(x + 2, y - 20, x + 8, y - 28, INK.m);
      for (const [dx, dy, r] of [[-9, -32, 10], [9, -33, 11], [0, -44, 12], [-1, -32, 10]]) p.blob(x + dx, y + dy, r, r * 0.85, [P.leaf[0], P.leaf[1], P.leaf[2], P.leaf[3], P.leaf[4]]);
      for (const [dx, dy] of [[-12, -31], [-3, -40], [6, -47], [12, -32], [3, -29]]) { p.rect(x + dx, y + dy, 3, 3, INK.r); p.dot(x + dx, y + dy, INK.W); }
    },
    lamp(p, x, y) {
      p.rect(x - 2, y - 38, 4, 38, INK.N);
      p.rect(x - 2, y - 38, 1, 38, INK.n);
      p.rect(x - 6, y - 3, 12, 3, INK.x);
      p.rect(x - 7, y - 54, 14, 16, INK.X);
      p.rect(x - 5, y - 52, 10, 12, INK.Y);
      p.rect(x - 1, y - 49, 3, 8, INK.o);
      p.rect(x, y - 47, 1, 5, INK.W);
      p.rect(x - 9, y - 56, 18, 3, INK.x);
      p.rect(x - 4, y - 59, 8, 3, INK.x);
    },
    block(p, x, y) {
      p.rect(x - 14, y - 16, 28, 16, INK.N);
      p.rect(x - 14, y - 16, 4, 16, INK.n);
      for (const line of [-6, 1, 8]) p.rect(x + line, y - 14, 1, 14, INK.m);
      p.blob(x, y - 16, 14, 3.5, [INK.N, INK.n]);
      for (const [dx, high, color] of [[-9, 10, INK.r], [-3, 14, INK.Y], [4, 11, INK.p], [9, 8, INK.c]]) {
        p.rect(x + dx, y - 17 - high, 1, high, INK.z);
        p.rect(x + dx - 1, y - 20 - high, 3, 3, color);
        p.dot(x + dx, y - 19 - high, INK.y);
        p.dot(x + dx + 1, y - 22, INK.l);
      }
    },
    stone(p, x, y) {
      p.blob(x, y - 26, 12, 12, P.stone, 0.1);
      p.rect(x - 12, y - 26, 24, 26, INK.s);
      p.rect(x - 12, y - 26, 3, 26, INK.S);
      p.rect(x + 9, y - 26, 3, 26, INK.x);
      p.map(['X...X', 'X...X', 'X.X.X', 'XX.XX', 'X...X'], INK, x - 2, y - 28);
      for (const row of [-18, -14]) p.rect(x - 6, y + row, 13, 1, INK.X);
      p.rect(x - 15, y - 2, 30, 2, INK.z);
    },
    mirror(p, x, y) {
      p.rect(x - 13, y - 50, 26, 46, INK.y);
      p.rect(x - 13, y - 50, 2, 46, INK.Y);
      p.rect(x + 11, y - 50, 2, 46, INK.g);
      p.rect(x - 10, y - 47, 20, 40, INK.b);
      for (let row = 0; row < 40; row += 1) if (row % 14 < 6) p.rect(x - 10 + Math.max(0, 13 - (row % 20)), y - 47 + row, 5, 1, INK.c);
      p.rect(x - 4, y - 54, 8, 4, INK.y);
      p.rect(x - 1, y - 53, 2, 2, INK.r);
      p.rect(x - 16, y - 4, 32, 4, INK.g);
    },
    bell(p, x, y) {
      p.rect(x - 19, y - 46, 4, 46, INK.N);
      p.rect(x + 15, y - 46, 4, 46, INK.m);
      p.rect(x - 22, y - 49, 44, 5, INK.n);
      p.rect(x - 22, y - 45, 44, 1, INK.m);
      p.rect(x - 1, y - 44, 2, 4, INK.X);
      p.shape([[x - 5, y - 40], [x + 5, y - 40], [x + 9, y - 22], [x - 9, y - 22]], P.gold);
      p.rect(x - 12, y - 22, 24, 4, INK.y);
      p.rect(x - 12, y - 19, 24, 1, INK.g);
      p.rect(x - 2, y - 18, 4, 3, INK.X);
    },
    hat(p, x, y) {
      p.rect(x - 1, y - 24, 2, 24, INK.N);
      p.rect(x - 14, y - 24, 28, 3, INK.g);
      p.rect(x - 14, y - 24, 28, 1, INK.y);
      p.rect(x - 7, y - 32, 14, 8, INK.y);
      p.rect(x + 4, y - 32, 3, 8, INK.g);
      p.rect(x - 7, y - 26, 14, 2, INK.r);
      p.map(['..kkk...', '.kXkkk..', 'okkkkkkk', '..kkkkk.', '...k.k..'], { ...INK, k: P.black[1], X: '#ffffff' }, x - 4, y - 37);
    },
    ship(p, x, y) {
      p.rect(x - 2, y - 50, 3, 40, INK.N);
      p.shape([[x + 2, y - 46], [x + 24, y - 18], [x + 2, y - 18]], P.white);
      p.shape([[x - 3, y - 42], [x - 3, y - 18], [x - 22, y - 18]], P.red);
      p.shape([[x - 28, y - 14], [x + 28, y - 14], [x + 20, y - 1], [x - 20, y - 1]], P.wood);
      p.rect(x - 28, y - 14, 56, 2, INK.n);
      for (const window of [-12, 0, 12]) p.rect(x + window, y - 9, 3, 3, INK.Y);
      p.rect(x + 1, y - 54, 9, 4, INK.y);
    },
    boat(p, x, y) {
      p.shape([[x - 22, y - 11], [x + 22, y - 11], [x + 14, y - 1], [x - 14, y - 1]], P.wood);
      p.rect(x - 22, y - 11, 44, 2, INK.n);
      p.rect(x - 6, y - 14, 12, 2, INK.N);
      p.line(x + 6, y - 22, x + 20, y - 2, INK.n);
      p.line(x + 7, y - 22, x + 21, y - 2, INK.m);
    },
  };

  // ================================================================ things that the game has drawn already
  const spriteOf = (look) => () => {
    const { legs, body, head } = personSprite(look, STANDING, true, 1);
    const whole = blankSprite();
    [legs, body, head].forEach((part) => whole.stamp(part));
    return trimmed(whole);
  };
  const trimmed = (drawing) => {
    const { left, right, top } = boundsOf(drawing);
    const { data, width, height } = drawing.context.getImageData(0, 0, drawing.width, drawing.height);
    let floor = height;
    while (floor > 1 && !data.subarray((floor - 1) * width * 4, floor * width * 4).some((value, i) => i % 4 === 3 && value > 0)) floor -= 1;
    const picture = new PixelLayer(right - left, floor - top);
    picture.stamp(drawing, -left, -top);
    return picture;
  };
  const KNOWN = {
    chess: () => QueenLooks.pictures['board-6'],
    basket: () => ChildLooks.pictures['basket-awake'],
    goose: () => spriteOf(StoolLooks.lookOf('goose', 'ask'))(),
    king: () => bronzeKing(),
    statue() {
      const { build, bites, isOpen } = kingdom.part('statue');
      return trimmed(isOpen ? StatueLooks.statueDrawing(build, bites) : StatueLooks.clothDrawing(build));
    },
    swap: () => trimmed(SwapLooks.thingDrawing(kingdom.part('swap').thing || 'button')),
  };

  // The third king on his stone, before anybody has made a handle of him.
  function bronzeKing() {
    const { body, head } = kingSprite(true, 3);
    const king = new PixelLayer(body.width, body.height);
    [body, head].forEach((part) => king.stamp(part));
    king.context.globalCompositeOperation = 'source-atop';
    king.context.globalAlpha = 0.72;
    king.rect(0, 0, king.width, king.height, P.brown[2]);
    return trimmed(king);
  }

  const drawings = new Map();
  const keep = (name, paint) => {
    if (!drawings.has(name)) drawings.set(name, paint());
    return drawings.get(name);
  };
  const outlinedRows = (rows) => {
    const layer = new PixelLayer(Math.max(...rows.map((row) => row.length)) + 2, rows.length + 2);
    layer.outlined((part) => part.map(rows, INK, 1, 1));
    return layer;
  };
  const drawBig = (name, turn = 0) => {
    const layer = new PixelLayer(SIZE.width, SIZE.height);
    layer.outlined((part) => BIG[name](part, SIZE.x, SIZE.y, turn));
    return layer;
  };

  const ON_TABLE_TOO = ['swap', 'chess']; // when they are small
  const WHEEL_STEPS = 6;

  // ---- what moves
  const FLAMES = { cake: [[0, -13]], candles: [[-5, -9], [0, -9], [5, -9]] };
  function drawFlame(painter, x, y, time, i) {
    const flicker = Math.floor(time * 7 + i * 1.7) % 3;
    painter.rect(x, y - 2 - (flicker === 1), 2, 3 + (flicker === 1), INK.o);
    painter.rect(x, y - 1 - (flicker === 2), 1, 2, INK.Y);
  }
  function drawSteam(painter, x, y, time) {
    for (let i = 0; i < 6; i += 1) {
      const share = (time * 0.35 + i / 6) % 1;
      painter.rect(x - 4 + (i % 3) * 4 + Math.sin(share * 7 + i) * 2, y - share * 16, 2, 1, `rgba(255, 255, 255, ${0.6 * (1 - share)})`);
    }
  }
  const glow = (painter, x, y, radius, color) => [1, 0.7, 0.42].forEach((share) => {
    const reach = radius * share;
    for (let row = -Math.floor(reach); row <= reach; row += 1) {
      const half = Math.sqrt(reach * reach - row * row);
      painter.rect(x - half, y + row, half * 2, 1, color);
    }
  });

  function draw(painter, name, x, y, time) {
    const now = wantsLessMotion.matches ? 0 : time;
    const low = SMALL[name];
    if (['ship', 'boat'].includes(name)) {
      const bob = Math.round(Math.sin(now * 1.6) * 1.2);
      const top = SEA_AT + 12 + bob;
      painter.stamp(keep(name, () => drawBig(name)), x - SIZE.x, top - SIZE.y);
      for (let i = 0; i < 8; i += 1) painter.rect(x - 30 + i * 8 + (Math.floor(now * 2) % 2), top - 1 + (i % 2), 6, 1, i % 2 ? INK.c : INK.W);
      return;
    }
    if (BIG[name]) {
      const step = name === 'mill' ? Math.floor(now * 4) % WHEEL_STEPS : 0;
      if (name === 'lamp') glow(painter, x, y - 46, 25, 'rgba(255, 226, 120, .16)');
      drawShadow(painter, x, y, { house: 24, mill: 30, wall: 32, bench: 26, bed: 26 }[name] ?? 15, 0.25);
      painter.stamp(keep(`${name}-${step}`, () => drawBig(name, (step * Math.PI) / 4 / WHEEL_STEPS)), x - SIZE.x, y - SIZE.y);
      if (name === 'house' || name === 'mill') drawSteam(painter, x + (name === 'mill' ? 5 : 11), y - 50, now * 0.7);
      return;
    }
    const known = KNOWN[name] && keep(`${name}-${kingdom.day}`, KNOWN[name]);
    const drawing = known ?? keep(name, () => outlinedRows(low ?? LOW[name]));
    const isOnTable = Boolean(low) || (ON_TABLE_TOO.includes(name) && drawing.height < 22);
    drawShadow(painter, x, y, isOnTable ? 15 : drawing.width / 2, 0.25);
    if (isOnTable) painter.stamp(keep('table', () => outlinedRows(TABLE)), x - 14, y - 13);
    const top = isOnTable ? y - 12 : y + 1;
    painter.stamp(drawing, x - Math.floor(drawing.width / 2), top - drawing.height);
    if (name === 'pot' || name === 'bowl') drawSteam(painter, x, top - drawing.height, now);
    if (name === 'candles') glow(painter, x, top - 14, 22, 'rgba(255, 214, 100, .14)');
    (FLAMES[name] ?? []).forEach(([dx, dy], i) => drawFlame(painter, x + dx, top + dy, now, i));
  }

  // ================================================================ the places
  const PLACES = { width: 192, height: 96, floor: 86 };
  const SKIES = {
    day: { spring: [P.blue[3], P.blue[4], '#c9eef8', '#f4f6d8'], summer: [P.blue[3], P.blue[4], '#c9eef8', '#f4f6d8'], autumn: [P.blue[3], '#c9dfe8', '#f6e2b8', '#f8cf98'], winter: [P.stone[4], '#c9d8e8', P.white[3], P.white[4]] },
    evening: [P.purple[1], P.purple[2], '#b3527a', '#ec8a62', '#fbc46e', '#ffe6a0'],
    night: [P.blue[0], P.blue[0], P.blue[1], P.blue[1]],
  };
  const drawSky = (layer, stops, height) => { for (let y = 0; y < height; y += 1) for (let x = 0; x < PLACES.width; x += 1) layer.dot(x, y, toneAt(stops, y / height, x, y, 0.8)); };
  const drawClouds = (layer, color, shade) => [[22, 14], [92, 9], [150, 20]].forEach(([x, y]) => { layer.rect(x, y, 24, 5, color); layer.rect(x + 5, y - 3, 12, 3, color); layer.rect(x + 2, y + 5, 20, 1, shade); });
  const drawStars = (layer) => { for (let i = 0; i < 34; i += 1) layer.dot(noiseAt(i, 3) * PLACES.width, noiseAt(i, 5) * 48, i % 4 ? '#ffffff' : INK.Y); };
  const drawHill = (layer, base, high, wave, shift, color, edge) => { for (let x = 0; x < PLACES.width; x += 1) { const top = Math.round(base - high * Math.sin((x + shift) / wave)); layer.rect(x, top, 1, PLACES.height - top, color); layer.rect(x, top, 1, 1, edge); } };
  const GRASS = { spring: [P.grass[2], P.grass[3], P.grass[4]], summer: [P.grass[1], P.grass[2], P.grass[3]], autumn: [P.orange[1], P.orange[2], P.orange[3]], winter: [P.white[1], P.white[2], P.white[4]] };
  const tufts = (layer, from, color) => { for (let i = 0; i < 40; i += 1) layer.rect(noiseAt(i, 11) * PLACES.width, from + noiseAt(i, 12) * (PLACES.height - from), 2, 1, color); };

  const paint = {
    field(layer, season) {
      const [deep, middle, light] = GRASS[season];
      drawSky(layer, SKIES.day[season], 62);
      drawClouds(layer, '#ffffff', P.white[3]);
      drawHill(layer, 52, 5, 21, 10, deep, middle);
      drawHill(layer, 64, 3, 34, 70, middle, light);
      tufts(layer, 70, light);
      tufts(layer, 74, deep);
    },
    town(layer, season) {
      const [deep, middle, light] = GRASS[season];
      drawSky(layer, SKIES.day[season], 62);
      drawClouds(layer, '#ffffff', P.white[3]);
      drawHill(layer, 50, 5, 30, 40, deep, middle);
      layer.rect(20, 36, 22, 12, FAR.wall[3]);
      drawFarTower(layer, 20, 48, 17, FAR.blue);
      drawFarTower(layer, 42, 48, 17, FAR.blue);
      drawFarTower(layer, 31, 48, 23, FAR.red);
      drawHill(layer, 60, 2, 40, 0, middle, light);
      drawStones(layer, P.warm[3], P.warm[2], P.warm[4]);
    },
    sea(layer, season) {
      drawSky(layer, SKIES.day[season], SEA_AT);
      drawClouds(layer, '#ffffff', P.white[3]);
      layer.rect(0, SEA_AT, PLACES.width, 24, P.blue[2]);
      layer.rect(0, SEA_AT, PLACES.width, 1, P.blue[4]);
      for (let i = 0; i < 26; i += 1) layer.rect(noiseAt(i, 4) * PLACES.width, SEA_AT + 3 + (i % 6) * 3, 7, 1, i % 3 ? P.blue[3] : P.blue[1]);
      drawPlanks(layer, 0, 78, PLACES.width, 18, 6);
      layer.rect(0, 77, PLACES.width, 1, OUTLINE);
    },
    room(layer) {
      drawPlaster(layer, 0, 0, PLACES.width, 66);
      for (const x of [34, 158]) {
        layer.outlined((part) => { part.rect(x - 10, 13, 20, 30, INK.N); part.rect(x - 8, 15, 16, 26, INK.b); part.rect(x - 8, 15, 16, 8, INK.c); part.rect(x - 1, 15, 2, 26, INK.N); part.rect(x - 8, 27, 16, 2, INK.N); part.rect(x - 12, 42, 24, 3, INK.n); });
      }
      layer.rect(0, 62, PLACES.width, 4, INK.m);
      layer.rect(0, 62, PLACES.width, 1, INK.n);
      drawPlanks(layer, 0, 66, PLACES.width, 30, 7);
      layer.rect(0, 66, PLACES.width, 1, OUTLINE);
    },
    night(layer, season) {
      drawSky(layer, SKIES.night, 66);
      drawStars(layer);
      for (let y = 6; y < 27; y += 1) {
        for (let x = 148; x < 172; x += 1) if (Math.hypot(x - 159, y - 16) < 8.5 && Math.hypot(x - 164, y - 13) > 8) layer.dot(x, y, x < 154 ? '#ffffff' : INK.Y);
      }
      drawHill(layer, 56, 5, 27, 20, P.blue[1], P.blue[2]);
      drawHill(layer, 68, 2, 40, 60, season === 'winter' ? P.stone[2] : P.leaf[0], season === 'winter' ? P.stone[3] : P.leaf[1]);
      tufts(layer, 74, season === 'winter' ? P.stone[3] : P.leaf[1]);
    },
    castle(layer) {
      drawSky(layer, SKIES.evening, 66);
      layer.blob(30, 52, 11, 11, [P.gold[4], '#fff7cf']);
      [[14, 20], [120, 12], [158, 26]].forEach(([x, y]) => { layer.rect(x, y, 26, 3, '#f0a07a'); layer.rect(x + 4, y + 3, 18, 1, '#c96a78'); });
      drawHill(layer, 60, 4, 26, 12, '#5d3a63', '#8a4a6c');
      drawCastle(layer);
      drawStones(layer, '#a8687a', '#8a506a', '#d08e7c');
    },
  };

  // A square of trodden earth, with flat stones in it.
  function drawStones(layer, color, deep, light) {
    layer.rect(0, 68, PLACES.width, 28, color);
    layer.rect(0, 68, PLACES.width, 1, light);
    for (let row = 0; row < 7; row += 1) {
      for (let i = 0; i < 12; i += 1) {
        if (noiseAt(i, row, 21) < 0.35) continue;
        const long = 5 + Math.floor(noiseAt(i, row, 22) * 6);
        const x = i * 17 + noiseAt(i, row, 23) * 11 - 6;
        layer.rect(x, 71 + row * 4, long, 1, light);
        layer.rect(x + 1, 72 + row * 4, long, 1, deep);
      }
    }
  }

  // His castle, with the sun of the evening on its left side and light in all windows.
  function drawCastle(layer) {
    const wall = ['#7a4a63', '#a3627a', '#cf8c80', '#f0b890'];
    layer.outlined((part) => {
      part.rect(58, 32, 76, 37, wall[1]);
      for (let x = 58; x < 134; x += 9) part.rect(x, 28, 5, 4, wall[2]);
      part.rect(58, 32, 76, 2, wall[2]);
      for (const [x, top, width, roof] of [[46, 22, 16, P.blue], [130, 22, 16, P.blue], [86, 17, 20, P.red]]) {
        part.rect(x, top, width, 69 - top, wall[1]);
        part.rect(x, top, 4, 69 - top, wall[3]);
        part.rect(x + 4, top, 3, 69 - top, wall[2]);
        part.rect(x + width - 3, top, 3, 69 - top, wall[0]);
        part.shape([[x + width / 2 - 1, top - 15], [x + width / 2 + 1, top - 15], [x + width + 3, top], [x - 3, top]], roof);
        part.rect(x + width / 2, top - 20, 1, 5, INK.m);
        part.rect(x + width / 2 + 1, top - 20, 6, 3, INK.y);
      }
      part.rect(88, 48, 16, 21, INK.M);
      part.rect(90, 46, 12, 2, INK.M);
      part.rect(90, 49, 12, 20, INK.N);
      part.rect(96, 49, 1, 20, INK.M);
    });
    for (const [x, y] of [[52, 34], [136, 34], [94, 22], [70, 42], [118, 42], [52, 50], [136, 50]]) { layer.rect(x, y, 4, 7, INK.o); layer.rect(x + 1, y + 1, 2, 5, INK.Y); }
  }

  const PLACE_OF = {
    sea: ['ship', 'boat'],
    field: ['tree', 'goat', 'mill', 'hat', 'goose', 'dog', 'crumbs', 'block'],
    town: ['house', 'wall', 'bench', 'statue', 'barrel', 'bell', 'stone', 'mirror', 'king', 'door'],
    night: ['lamp', 'candles'],
  };
  const placeOf = ({ thing, isEmpty, place }) => place ?? (isEmpty && ['house', 'mill'].includes(thing) ? 'night' : Object.keys(PLACE_OF).find((name) => PLACE_OF[name].includes(thing)) ?? 'room');

  FateThings = {
    draw, placeOf, size: PLACES,
    names: [...new Set([...Object.keys(SMALL), ...Object.keys(LOW), ...Object.keys(BIG), ...Object.keys(KNOWN)])],
    place(name, season = 'summer') {
      return keep(`place-${name}-${season}`, () => {
        const layer = new PixelLayer(PLACES.width, PLACES.height);
        paint[name](layer, season);
        return layer;
      });
    },
  };
}
