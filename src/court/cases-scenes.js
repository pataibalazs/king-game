// What stands in the hall on the day of a small case, so that the king sees what has happened, and the thing itself in the hand of the one
// who did it.
//
// CASE_SCENES.cheese = {
//   draw(part, truth)   on squares of CASE_SCENE_SIZE, standing on CASE_SCENE_FLOOR, with its middle at x 18. "truth" as in court/words/cases.js
//   held                rows of letters, see HARD_INK: the same thing in a hand
//   sound               one hears it when the news come: [name, volume]
//   floor(part, truth)  the same for what lies on the floor, without an outline (optional)
//   nods                so many rows at the top go up and down now and then (optional)
// }
const CASE_SCENE_SIZE = 36;
const CASE_SCENE_FLOOR = 34;
const CASE_SCENES = {};
(() => {
  const P = PALETTE;
  const FLOOR = CASE_SCENE_FLOOR;
  const rows = (part, x, y, list) => part.map(list, HARD_INK, x, y);

  // A box with light from the left and from above.
  function box(part, x, y, width, height, ramp) {
    part.rect(x, y, width, height, ramp[2]);
    part.rect(x, y, width, 1, ramp[4]);
    part.rect(x, y + 1, 1, height - 1, ramp[3]);
    part.rect(x + width - 1, y + 1, 1, height - 1, ramp[1]);
    part.rect(x, y + height - 1, width, 1, ramp[1]);
  }
  function table(part, top, width = 26) {
    const left = 18 - width / 2;
    part.rect(left + 2, top + 3, 3, FLOOR - top - 3, P.wood[2]);
    part.rect(left + width - 5, top + 3, 3, FLOOR - top - 3, P.wood[1]);
    box(part, left, top, width, 3, P.wood);
  }
  function plate(part, y, width = 18) {
    part.rect(18 - width / 2, y, width, 2, P.white[3]);
    part.rect(18 - width / 2, y, width, 1, P.white[4]);
    part.rect(18 - width / 2 + 2, y + 2, width - 4, 1, P.white[1]);
  }
  const card = (part, x, y) => rows(part, x, y, ['WWWWWWWW', 'WukkkkIW', 'WWWWWWWW', 'WkkkkWWW', 'WWWWWWWW', 'vvvvvvvv']);

  CASE_SCENES.cheese = {
    sound: ['crunch', 0.5],
    draw(part) {
      table(part, 24, 30);
      part.blob(18, 14, 13, 10, P.gold);
      [[10, 9, 3], [15, 17, 3], [9, 16, 2], [18, 8, 2]].forEach(([x, y, size]) => { part.rect(x, y, size, size, P.gold[1]); part.rect(x + 1, y + size, size - 1, 1, P.gold[4]); });
      part.shape([[20, 0], [32, 0], [32, 16], [25, 14]], P.gold, 1); // the bite, with one tooth that was not there
      for (let y = 0; y < 17; y += 1) for (let x = 20 + Math.floor(y / 3); x < 36; x += 1) part.clearDot(x, y);
      [[22, 5], [23, 8], [26, 15]].forEach(([x, y]) => { for (let i = 0; i < 9; i += 1) part.clearDot(x - 1 + (i % 3), y - 1 + Math.floor(i / 3)); });
      part.rect(23, 11, 5, 3, P.gold[3]);
      part.rect(23, 11, 5, 1, P.gold[4]);
    },
    held: ['....yy', '..yYYy', 'yYYgYy', 'yyyyyy', 'ygyyyg', 'gggggg'],
  };

  CASE_SCENES.picture = {
    sound: ['giggle', 0.35],
    draw(part) {
      part.line(8, 33, 14, 20, P.wood[1]);
      part.line(28, 33, 22, 20, P.wood[1]);
      box(part, 6, 1, 24, 28, P.gold);
      part.rect(8, 3, 20, 24, P.brown[1]);
      rows(part, 11, 4, [
        '...y..y..y...', '...yyyyyyy...', '...gygyggy...', '...33333333..', '..3tttttt33..'.replaceAll('t', 'f'), '..3kfffkff3..', '..ffffffff3..', '..fffAAfff...', '.cBBBBBBBBc..',
        '.bBfffffBBb..', '...FFqqFF....', '....FFFF.....', '..rrrFFrrrr..', '.rrRrrrrRrrr.', 'rrrRrrrrRrrrr', 'rrrRWWWWRrrrR', 'rrRRWWWWRRrrR', 'rrRRWWWWRRrrR', 'rRRRWWWWRRRrR',
      ]);
      part.rect(13, 21, 1, 3, P.blue[3]);
    },
    held: ['nn....', '.nN...', '..NN..', '...ss.', '...bbb', '....bb'],
  };

  CASE_SCENES.crown = {
    sound: ['gasp', 0.4],
    draw(part, truth) {
      box(part, 9, 22, 18, 12, P.stone);
      part.rect(11, 25, 14, 7, P.stone[1]);
      part.blob(18, 18, 13, 5, P.purple);
      part.rect(13, 16, 10, 2, P.purple[1]);
      [5, 30].forEach((x) => { part.rect(x, 17, 2, 4, P.gold[3]); part.rect(x, 21, 2, 2, P.gold[2]); });
      if (truth.needs.includes('wool')) rows(part, 12, 11, ['...rRr.......', '..r...r......', '..r.R.r......', '...rRr.rr....', '.....rr..r...', '..........r..', '..........r..', '..........R..', '.........r...', '.........r...', '..........R..']);
      else rows(part, 13, 12, ['..YYYY..', '.YYYyyy.', 'YYyyyyyg', 'yyyyyggg', '...yg...', '...y....']);
    },
    held: ['Y..Y..Y', 'yr.y.ry', 'yyyyyyy', 'yYyyyyg', 'gbgrgbg', 'ggggggg'],
  };

  CASE_SCENES.goose = {
    sound: ['laughter', 0.3], nods: 13,
    draw(part, truth) {
      rows(part, 5, 3, [
        '.............WWWW.......', '............WWWWWW......', '............WWkWWWaa....', '............WWWWWWooo...', '............WWWWWW......', '.............WWWW.......', '.............WWWW.......', '.............WWWw.......', '.............WWWw.......', '............yWWWy.......',
        '............yyWWy.......', '............WyyyyW......', '..W.......WWWWYyWWW.....', '..WW....WWWWWyyyWWWW....', '...WWWWWWWWWWyYyWWWW....', '...WWWwwwwwWWWyWWWWW....', '....WwWWWWWwWWWWWWWw....', '....WWwwwwwWWWWWWWWw....', '.....WWWWWWWWWWWWWw.....', '......wWWWWWWWWWww......',
        '........wwwwwwww........', '..........O...O.........', '..........O...O.........', '..........o...o.........', '.........ooo.ooo........',
      ]);
      if (truth.needs.includes('daisy')) [[17, 11], [21, 12]].forEach(([x, y]) => { part.rect(x - 1, y, 3, 1, P.white[4]); part.rect(x, y - 1, 1, 3, P.white[4]); part.rect(x, y, 1, 1, P.gold[3]); part.rect(x + 1, y + 2, 1, 2, P.leaf[3]); });
    },
    floor(part, truth) {
      if (truth.needs.includes('raisin')) [[4, 32], [8, 34], [28, 33], [31, 34], [25, 31], [2, 34], [32, 30]].forEach(([x, y]) => { part.rect(x, y, 2, 2, P.purple[1]); part.rect(x, y, 1, 1, P.purple[3]); });
    },
    held: ['y....y', 'y....y', '.y..y.', '.yyyy.', '..gy..', '.gYYg.', '..gg..'],
  };

  CASE_SCENES.bell = {
    sound: ['pillow', 0.5],
    draw(part, truth) {
      part.rect(4, 6, 3, 28, P.wood[2]);
      part.rect(29, 6, 3, 28, P.wood[1]);
      box(part, 2, 3, 32, 4, P.wood);
      part.rect(16, 7, 4, 3, P.stone[1]);
      part.shape([[14, 9], [22, 9], [25, 21], [28, 25], [8, 25], [11, 21]], P.gold);
      part.rect(8, 23, 20, 2, P.gold[2]);
      if (truth.needs.includes('feather')) {
        part.blob(18, 26, 8, 4, P.white);
        rows(part, 22, 30, ['W...', '.Ww.', '...W']);
        rows(part, 9, 30, ['..W.', '.wW.', 'W...']);
      } else {
        [[13, 26], [17, 27], [21, 26], [16, 24], [20, 24]].forEach(([x, y]) => part.blob(x, y, 3, 3, P.white));
        rows(part, 14, 29, ['.v..v.', 'v..v.v']);
      }
    },
    held: ['wWWWWw', 'WWWWWW', 'WWWWWw', 'WWWwWW', 'wWWWWw'],
  };

  CASE_SCENES.flag = {
    sound: ['laughter', 0.35],
    draw(part, truth) {
      part.rect(5, 1, 2, 33, P.wood[3]);
      part.rect(7, 1, 1, 33, P.wood[1]);
      part.rect(4, 0, 4, 2, P.gold[3]);
      part.rect(2, 32, 9, 2, P.stone[2]);
      rows(part, 9, 5, [
        'rrrrrrrrrrrrrrrr....', 'WWWWWWWWWWWWWWWW....', 'wWpWWWpWkWpWWWpW....', 'wWWWpWWWkWWWpWWW....', 'wWpWWWpWWWpWWWpW....', 'wWWWpWWWWWWWpWWWW...', 'wWpWWWpW.WpWWWpWW...', 'wWWWpWWW.WWWpWWWW...', 'wWpWWWpW.WWpWWWpWW..', 'wWWWpWWw..WWWpWWWW..',
        'wWpWWWpw..WWpWWWpW..', 'wWWWpWWw..WWWWpWWW..', 'wWpWWWpw..WWpWWWpWW.', 'wWWWpWWw...WWWpWWWW.', 'wWWWWWWw...WWWWWWWW.', 'www..ww.....ww.ww...',
      ]);
      if (truth.needs.includes('string')) { part.line(6, 3, 24, 5, P.gold[4]); part.rect(8, 6, 2, 2, P.gold[4]); } else [[9, 3], [22, 3]].forEach(([x, y]) => { part.rect(x, y, 3, 5, P.wood[4]); part.rect(x + 1, y + 2, 1, 3, P.wood[1]); part.rect(x, y + 1, 3, 1, P.stone[4]); });
    },
    held: ['n.rrrrr', 'n.ryyyr', 'n.rryrr', 'n.ryyyr', 'n.rrrrr', 'n......', 'n......', 'n......'],
  };

  CASE_SCENES.cake = {
    sound: ['plates', 0.4],
    draw(part, truth) {
      table(part, 22, 30);
      plate(part, 19, 26);
      if (truth.by === 'king') {
        [[9, 18], [12, 17], [17, 18], [22, 18], [25, 17]].forEach(([x, y]) => { part.rect(x, y, 2, 1, P.plaster[2]); part.rect(x, y, 1, 1, P.plaster[4]); });
        part.rect(14, 17, 3, 1, P.white[4]);
        part.rect(20, 16, 2, 2, P.red[3]);
        return;
      }
      box(part, 8, 12, 20, 7, P.plaster);
      box(part, 11, 6, 14, 6, P.plaster);
      box(part, 14, 1, 8, 5, P.plaster);
      [[8, 15, 20], [11, 9, 14], [14, 3, 8]].forEach(([x, y, width]) => part.rect(x, y, width, 1, P.red[2]));
      [[9, 11], [12, 5], [23, 12], [25, 18]].forEach(([x, y]) => part.rect(x, y, 2, 1, P.white[4]));
    },
    floor(part, truth) {
      if (truth.by === 'king') [[2, 33], [7, 35], [12, 32], [17, 35], [22, 33], [28, 35], [33, 32]].forEach(([x, y]) => { part.rect(x, y, 2, 1, P.plaster[3]); part.rect(x, y, 1, 1, P.white[4]); });
    },
    held: ['..r...', '.WWW..', 'WWWWWW', 'ffffff', 'rrrrrr', 'AAAAAA'],
  };

  CASE_SCENES.lion = {
    sound: ['pickaxe', 0.3],
    draw(part) {
      box(part, 6, 17, 24, 5, P.stone);
      box(part, 8, 22, 20, 9, P.stone);
      box(part, 5, 31, 26, 3, P.stone);
      rows(part, 13, 24, ['yyyyyyyyyy', 'gkgkkgkkgg', 'gggggggggg']);
      [[9, 15], [23, 15]].forEach(([x, y]) => part.rect(x, y, 4, 2, P.stone[1])); // where his paws were
      rows(part, 11, 9, ['.xx.....', 'xx..x...', '.....xx.', '..x.....']);
    },
    held: ['.sSs..', 'sSkSs.', 'sSSSkx', '.sSSx.', '.sssx.', 'xxxxxx'],
  };

  CASE_SCENES.law = {
    sound: ['paper', 0.6],
    draw(part, truth) {
      part.rect(16, 20, 4, 11, P.wood[2]);
      box(part, 10, 31, 16, 3, P.wood);
      part.shape([[3, 14], [33, 14], [30, 21], [6, 21]], P.wood);
      part.rect(3, 3, 15, 13, P.plaster[4]);
      part.rect(18, 3, 15, 13, P.plaster[3]);
      part.rect(2, 15, 32, 2, P.red[2]);
      part.rect(17, 3, 2, 13, P.plaster[1]);
      [5, 7, 9, 11, 13].forEach((y) => part.rect(5, y, 10, 1, P.brown[3]));
      if (truth.needs.includes('wax')) {
        rows(part, 19, 3, ['F.F......', 'FF.F.....', '.F.......', 'FF.......', 'F.F......', 'FFF......', '.FF......', 'F........', 'FF.F.....', 'FFF......', '.F.......']);
        [[7, 2, 5], [12, 2, 8], [27, 2, 4]].forEach(([x, y, long]) => { part.rect(x, y, 2, long, P.gold[4]); part.rect(x, y + long, 2, 1, P.gold[3]); });
      } else {
        part.rect(20, 3, 1, 12, P.red[3]);
        [5, 7, 9, 11, 13].forEach((y) => part.rect(23, y, 8, 1, P.brown[3]));
        rows(part, 21, 24, ['S...s', 'SS.ss', '.SSs.', '..x..', 'rr.rr', 'r...r', 'rr.rr']);
      }
    },
    held: ['FFFFF', 'FddFf', 'FFFFf', 'FdddF', 'F.FFf', '.F.F.'],
  };

  CASE_SCENES.trumpet = {
    sound: ['bubble', 0.45],
    draw(part) {
      box(part, 9, 24, 18, 10, P.purple);
      part.rect(9, 27, 18, 1, P.gold[3]);
      rows(part, 2, 8, [
        '..........................yy.', '.........................yYy.', '......................yyyYYy.', 'yy.................yyyYYYYyy.', 'gyyyyyyyyyyyyyyyyyyyYYYyyyyy.', 'gyYYYYYYYYYYYYYYYYYYyyyyyygy.', '.gggyggyggyggggggggyyyyyyygg.', '....y..y..y........ggggyyygg.', '...yyyyyyyyyyyyy.......gggyg.', '...ggggggggggggg..........gg.',
      ]);
      rows(part, 24, 14, ['..WW...', '.WWWWW.', '..WWWw.', '...WW..', '...W...', '....W..', '...WW..', '...W...', '..W....', '..WWW..']);
    },
    floor(part) {
      part.rect(22, 33, 14, 3, P.white[3]);
      part.rect(20, 34, 18, 1, P.white[3]);
      part.rect(23, 33, 9, 1, P.white[4]);
    },
    held: ['....y', '...yY', 'yyyYY', 'gggyy', '....g'],
  };

  CASE_SCENES.pond = {
    sound: ['splash', 0.5],
    draw(part) {
      part.shape([[3, 18], [33, 18], [29, 31], [7, 31]], P.stone);
      part.rect(2, 16, 32, 4, P.stone[3]);
      part.rect(2, 16, 32, 1, P.stone[4]);
      part.rect(5, 17, 26, 2, P.blue[2]);
      [[8, 17, 5], [18, 18, 7], [26, 17, 3]].forEach(([x, y, long]) => part.rect(x, y, long, 1, P.blue[4]));
      rows(part, 13, 21, ['...oo...', 'o.oooo..', 'oooookO.', 'o.oooo..', '...oo...']); // the sign of the pond: here fish live
      rows(part, 7, 5, ['....z....', '...zZ....', '..lZ..n..', '..Zl.nn..', '...Z.nn..', '...Z..Z..', '...Z..Z..', '...Z.Z...', '....ZZ...', '....Z....', '....Z....']);
    },
    floor(part, truth) {
      const isSmall = truth.needs.includes('small');
      const steps = isSmall ? [[2, 32], [7, 35], [13, 33], [19, 35], [25, 33], [31, 35]] : [[0, 33], [10, 35], [20, 33], [30, 35]];
      steps.forEach(([x, y]) => { part.rect(x, y, isSmall ? 3 : 6, isSmall ? 1 : 2, P.blue[3]); part.rect(x + 1, y, isSmall ? 1 : 3, 1, P.blue[4]); });
    },
    held: ['.....a', '.oo.oo', 'okoooO', 'oooooa', '.OO.OO'],
  };

  CASE_SCENES.pumpkin = {
    sound: ['chop', 0.4],
    draw(part, truth) {
      const isCarved = truth.needs.includes('straw');
      part.blob(18, 21, 16, 13, P.orange);
      [8, 13, 18, 23, 28].forEach((x, i) => part.line(x, 12 + Math.abs(i - 2) * 2, x + (i - 2) * 0.5, 31 - Math.abs(i - 2) * 2, P.orange[1]));
      if (isCarved) {
        rows(part, 15, 4, ['..zz.', '.zZ..', 'zzZz.', '.lZZl']);
        rows(part, 7, 14, ['..YYYY......YYYY..', '..YkYY......YkYY..', '...YY........YY...', '..................', '........YY........', '.......YYYY.......', '..................', '.Y...............Y', '.YYYYYYYYYYYYYYYY.', '..YY.YYYY.YYYYYY..', '....YYYYYYYYYY....']);
        return;
      }
      for (let y = 0; y < 14; y += 1) for (let x = 0; x < 36; x += 1) part.clearDot(x, y);
      part.rect(6, 13, 24, 3, P.orange[4]);
      part.rect(8, 14, 20, 2, P.orange[1]);
      [[11, 14], [15, 15], [20, 14], [24, 15]].forEach(([x, y]) => part.rect(x, y, 2, 1, P.plaster[4]));
    },
    floor(part, truth) {
      if (truth.needs.includes('straw')) [[1, 33], [6, 35], [27, 33], [32, 35], [18, 35], [12, 34]].forEach(([x, y]) => { part.rect(x, y, 5, 1, P.gold[3]); part.rect(x + 3, y - 1, 2, 1, P.gold[4]); });
      else rows(part, 28, 30, ['ll..ll', '.lzzl.', '.lzzl.', 'll..l.', 'l...ll']);
    },
    held: ['..zz..', '.ozzo.', 'oaooOo', 'oooOoO', 'YYYYYY'],
  };

  CASE_SCENES.spoon = {
    sound: ['card', 0.6],
    draw(part) {
      table(part, 22, 30);
      plate(part, 19, 24);
      rows(part, 4, 12, ['S.S', 'S.S', 'SSS', '.S.', '.S.', '.S.', '.s.', '.s.', '.s.', '.s.']);
      card(part, 14, 13);
      rows(part, 23, 15, ['UV.', 'VyU', '.U.', '.l.']);
    },
    held: ['..yy', '.yYy', '.yyy', '..y.', '.y..', 'y...'],
  };

  CASE_SCENES.mirror = {
    sound: ['card', 0.6],
    draw(part) {
      part.line(8, 33, 11, 28, P.wood[1]);
      part.line(28, 33, 25, 28, P.wood[1]);
      box(part, 5, 1, 26, 29, P.gold);
      part.rect(8, 4, 20, 23, P.wood[1]);
      part.rect(8, 4, 20, 1, P.wood[0]);
      [9, 14, 19, 24].forEach((x) => part.rect(x, 5, 1, 22, P.wood[2]));
      [[5, 1], [28, 1], [5, 27], [28, 27]].forEach(([x, y]) => { part.rect(x, y, 3, 3, P.gold[4]); part.rect(x + 1, y + 1, 1, 1, P.gold[1]); });
      card(part, 14, 13);
      part.rect(17, 11, 2, 2, P.stone[4]);
    },
    held: ['.yyy.', 'ycWcy', 'yWccy', 'yccBy', '.yyy.', '..y..', '..g..'],
  };

  CASE_SCENES.treasure = {
    sound: ['card', 0.6],
    draw(part) {
      box(part, 3, 17, 30, 16, P.wood);
      part.shape([[5, 9], [31, 9], [34, 17], [2, 17]], P.wood);
      [6, 27].forEach((x) => { part.rect(x, 9, 3, 24, P.gold[2]); part.rect(x, 9, 1, 24, P.gold[4]); });
      part.rect(3, 16, 30, 2, P.gold[3]);
      box(part, 14, 15, 8, 8, P.gold);
      part.rect(17, 17, 2, 2, P.brown[0]);
      part.rect(17, 19, 2, 2, P.brown[0]);
      card(part, 13, 4);
      rows(part, 22, 28, ['..W.W...', '.WWWWW..', 'WWWWWWw.', '.WWWWWww', '..wwwww.']);
    },
    held: ['.yyy.', '.y.y.', '.yyy.', '..y..', '..y..', '..yy.', '..y..', '..yy.'],
  };

  // The golden ear, for the third solved case.
  CASE_SCENES.ear = { thing: ['..yyyyy..', '.yYYYYyy.', 'yYGGGGyyg', 'yYGyyyGyg', 'yyGGGyGyg', '.yyGyyGyg', '..yGyGGyg', '..yGGGyg.', '..yyGyg..', '...yyg...', '....g....', '..mmMmm..'] };
})();
