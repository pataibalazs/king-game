// Who comes to the hall because of a hard time, and how they look. The one with "first" brings the news on the first morning, the one
// with "last" asks the last question, and the others come in between, some of them in every kingdom. What they say, what they cost and
// what comes of it stands in court/words/hard-times.js.
//   after    only when somebody has got this answer before: "no frost-chairs"
//   isLate   comes near the end, before anybody else
const HARD_PEOPLE = {};
const HARD_INK = {
  k: OUTLINE, K: PALETTE.black[1], j: PALETTE.black[2], J: PALETTE.black[3], W: '#ffffff', w: PALETTE.white[2], v: PALETTE.white[1],
  r: PALETTE.red[3], R: PALETTE.red[2], q: PALETTE.red[1], y: PALETTE.gold[3], Y: PALETTE.gold[4], g: PALETTE.gold[2], G: PALETTE.gold[1],
  o: PALETTE.orange[3], O: PALETTE.orange[2], a: PALETTE.orange[4], b: PALETTE.blue[3], B: PALETTE.blue[2], c: PALETTE.blue[4], C: PALETTE.blue[1],
  n: PALETTE.wood[4], N: PALETTE.wood[3], m: PALETTE.wood[2], M: PALETTE.wood[1], d: PALETTE.brown[3], D: PALETTE.brown[2], e: PALETTE.brown[1],
  l: PALETTE.leaf[3], L: PALETTE.leaf[4], z: PALETTE.leaf[2], Z: PALETTE.leaf[1], s: PALETTE.stone[3], S: PALETTE.stone[4], x: PALETTE.stone[2], X: PALETTE.stone[1],
  p: PALETTE.pink[3], Q: PALETTE.pink[2], I: PALETTE.pink[4], f: PALETTE.plaster[3], F: PALETTE.plaster[4], A: PALETTE.plaster[2],
  u: PALETTE.purple[2], U: PALETTE.purple[3], V: PALETTE.purple[4], 1: PALETTE.grey[1], 2: PALETTE.grey[2], 3: PALETTE.grey[3], 4: PALETTE.grey[4],
};
(() => {
  const P = PALETTE;
  const draw = (brush, left, top, rows) => brushRows(brush, rows, HARD_INK, left, top);
  const held = (left, top, rows) => rowsItem(left, top, HARD_INK, rows);

  // ================================================================ the long frost
  Object.assign(ITEMS, {
    hardKey: held(12, 4, ['.gyy.', 'gy.yy', 'g...y', 'gy.yy', '.gyy.', '..y..', '..y..', '..y..', '..y..', '..y..', '..yyy', '..y..', '..yy.']),
    hardFirewood: held(11, 9, ['..nnN.....', '.nNNnnN...', 'nAnNnAnN..', 'nNnmnNnmnN', '.nmnnNnAnN', 'rrrrrrrnNm', 'nAnNnAnNm.', '.Nm.NmNm..']),
    hardChairLeg: held(12, 6, ['..l.', '..L.', '.zL.', '.Zl.', '..n.', '..n.', '.nNm', '.nNm', '..n.', '..n.', '..n.', '..N.', '..N.']),
    hardDoorKnob: held(12, 11, ['..gg.', '.gYyg', 'gyyyg', '.gyg.', '..m..']),
    hardStones: held(11, 7, ['....r.r...', '...r.r....', '.....SSs..', '.SSsSsssx.', 'SssxSssxx.', 'ssxxxxxSSs', 'nnnnnnnSsx', 'nNnnnNnnxm', '.nnnnnnnm.', '..mmmmmm..']),
    hardCrook: held(12, 0, ['.nnn.', 'nN.nN', 'n...N', '....N', '...nN', '...N.', '...N.', '...N.', '...N.', '...N.', '...N.', '...N.', '...N.', '...N.', '...N.', '...N.', '...N.', '...N.', '...N.', '...N.', '...m.']),
    hardFiddle: held(11, 5, ['.......kk', '......nk.', '.....n...', '..dd.n...', '.ddDn....', '.dkDdd...', 'dddkDd...', 'ddddkD...', '.dddDD...', '..DDD....', 'W.......W', '.nnnnnnn.']),
    hardTorches: held(12, 2, ['..Y...a.', '.YaY.aoa', '.aoa.oOo', '.oOo..O.', '..O..xx.', '.xxx..m.', '..m..m..', '..m..m..', '..mm.m..', '...mm...', '...mm...', '...m....']),
    hardColdLamp: held(12, 9, ['..vv..', '.v..v.', '.xxxx.', '.wcCw.', '.wCCw.', '.wCcw.', '.xxxx.', '.c..c.']),
  });
  Object.assign(HATS, {
    // Snow lies on the cap, and on the eyebrows as well.
    hardSnowCap(brush, look) {
      HATS.seasonFurCap(brush, look);
      draw(brush, 0, -5, ['...WWWWW....', '.WWWWWWWWW..', 'WwWWWWwWWWW.']);
    },
    hardFlapCap(brush) {
      draw(brush, 0, -2, ['..dDddDddD..', '.dDddDddDdd.', '.DddDddDddD.', 'eeeeeeeeeeee', 'dDd......dDd', 'Ddd......Ddd', 'dDd......dDd', '.d........d.']);
    },
    hardIce(brush) {
      draw(brush, 0, -5, ['.....W......', '..c..W...c..', '..W.cW..cW..', '.cWccWcccWc.', '.cbcWbcWcbc.']);
    },
    hardScarfUp(brush, look) {
      HATS.scarf(brush, look);
      brush(1, 8, 10, 3, PALETTE[look.scarf][2]);
    },
  });
  const iceBeard = (brush) => draw(brush, 1, 8, ['wWWWWWWWw', 'WWWwWWwWW', 'cWWWWWWWc', '.WwWWwWW.', '.c.WW.Wc.', '...c..c..', '......W..']);
  const sootEyes = (brush) => { brush(5, 4, 2, 1, P.black[1]); brush(8, 4, 2, 1, P.black[1]); brush(3, 7, 2, 1, P.stone[1]); brush(9, 8, 2, 1, P.stone[1]); };
  const woolCoat = (brush) => { draw(brush, 1, 10, ['.wWw..wWw.', 'WWwWWwWWwW', 'wWWwWWwWWw', 'WwWWwWWwWW', 'wWWwWWwWWw', '.wWWwWWwW.', '.WwWWwWWw.']); };
  const furCollar = (brush) => draw(brush, 0, 9, ['.DddDddDddD.', 'DddDddDddDdD', '.DD......DD.']);
  const snowCloak = (brush) => draw(brush, -4, 4, ['...WWWW.........', '..WWWWWW........', '..WWWwWW........', '.WWWwWWW........', '.WWwWWWc........', '.WWWWWwc........', 'WWWWwWWcc.......', 'WWwWWWWwc.......', 'WWWWWWwWc.......', 'WwWWWwWWcc......', 'WWWWwWWWwc......', 'WWwWWWWWWcc.....', 'wWWWWwWWwWcc....', 'WWWwWWWWWWWcc...', 'WwWWWWwWWwWWwc..', 'cWWwWWWWWWWWWWc.', '.c.WwWWcWwWcW.c.']);
  const snowDress = (brush) => { brush(2, 17, 8, 5, P.white[3]); brush(2, 17, 3, 5, '#ffffff'); draw(brush, 3, 11, ['..c...', '.c.c..', '..c..c', '.c..c.', '...c..', '.c...c', '..c...', 'c...c.']); };

  HARD_PEOPLE.frost = [
    { id: 'frost-news', first: true, name: 'Barth of the Gate', voice: 'gus', tone: -3, mark: 'armour', look: { build: 'round', hair: 'grey', top: 'blue', legs: 'black', hat: 'hardSnowCap', face: iceBeard, item: 'hardKey' } },
    { id: 'frost-oven', name: 'Harm Halfway', voice: 'woody', tone: 0.8, mark: 'log1', look: { hair: 'orange', top: 'green', legs: 'brown', hat: 'hardFlapCap', beard: 'orange', item: 'hardFirewood' }, answers: { yes: 'The bakery', no: 'The school' } },
    { id: 'frost-chairs', name: 'Widow Esk', voice: 'henny', tone: -2.4, look: { build: 'old', hair: 'white', top: 'black', skirt: true, hat: 'hardScarfUp', scarf: 'purple', item: 'hardChairLeg' } },
    { id: 'frost-door', after: 'no frost-chairs', name: 'Widow Esk', voice: 'henny', tone: -2.4, look: { build: 'old', hair: 'white', top: 'black', skirt: true, hat: 'hardScarfUp', scarf: 'purple', item: 'hardDoorKnob' } },
    { id: 'frost-stones', isLie: true, name: 'Caspar Glow', voice: 'stranger', tone: 2.6, mark: 'pouch', look: { hair: 'black', style: 'spiky', top: 'orange', legs: 'red', hat: 'bandana', capColor: 'orange', face: (brush) => { brush(8, 6, 3, 2, P.red[3]); brush(3, 7, 7, 1, P.black[2]); }, item: 'hardStones' } },
    { id: 'frost-wolves', name: 'Una Fold', voice: 'robin', tone: 1.6, mark: 'hound-ask', look: { build: 'child', hair: 'brown', style: 'braids', top: 'white', legs: 'brown', front: woolCoat, item: 'hardCrook' } },
    { id: 'frost-merchant', name: 'Valerian Dearth', voice: 'quill', tone: -3, mark: 'scales', look: { hair: 'black', top: 'purple', legs: 'black', hat: 'seasonFurCap', front: furCollar, item: 'sagaMagnifier' } },
    { id: 'frost-dance', name: 'Tam Stamp', voice: 'chatter', tone: 1.8, mark: 'lute', look: { skin: 'brown', hair: 'black', style: 'curly', top: 'red', legs: 'gold', hat: 'seasonBeanie', item: 'hardFiddle' } },
    { id: 'frost-thaw', name: 'Professor Thaw', voice: 'basil', tone: -0.6, mark: 'flame', look: { hair: 'grey', style: 'spiky', top: 'brown', legs: 'stone', apron: true, apronColor: 'brown', hat: 'goggles', face: sootEyes, item: 'hardTorches' } },
    { id: 'frost-queen', last: true, name: 'A tired woman', voice: 'lilac', tone: -2.6, mark: 'shimmer', look: { skin: 'pale', hair: 'white', style: 'long', top: 'white', skirt: true, hat: 'hardIce', back: snowCloak, front: snowDress, item: 'hardColdLamp' } },
  ];

  // ================================================================ the rats
  Object.assign(ITEMS, {
    hardHangingLoaf: held(12, -2, ['..n..', '...n.', '..n..', '...n.', '..n..', '...n.', '..n..', '.nNn.', 'aooaO', 'oaooO', 'oOoaO', 'aooOo', '.OOO.']),
    hardTrap: held(11, 8, ['......S...', '.....S.S..', 'SSSSS...S.', 'S.....SS.s', 'nnnnnnnnnn', 'nYYnnnNnnn', 'NYyNNNNNNN', 'mmmmmmmmmm']),
    hardCatBasket: held(10, 5, ['..k..k......', '.kKkkKk.a..a', '.KyKKyK.aooa', '.KKQKKK.obob', '..KKKKj.oWoo', 'nnnnnnnnnnnn', 'nNnNnNnNnNnm', '.NnNnNnNnNm.', '.nNnNnNnNnm.', '..mmmmmmmm..']),
    hardFlute: held(10, -1, ['y.......', 'nN......', '.nk.....', '..nN....', '...kn...', '....nN..', '.....kn.', '......nN']),
    hardCheeseHouse: held(10, 6, ['....rr....', '...rrrr...', '..rRRRRr..', '.rRRRRRRr.', 'yYYyYYYYyg', 'yYGyYkkYyg', 'yyYyYkkYGg', 'yYyyYkyYyg', 'gggggggggG']),
    hardHoleLoaf: held(11, 9, ['..aaooo..', '.aoookoO.', 'aokoooooO', 'ookkoookO', 'OoookoooO', '.OOOOOOO.']),
    hardPoison: held(12, 6, ['..mm..', '..SS..', '..Ss..', '.SLLs.', 'SLllzs', 'SWkkWs', 'SkWWks', 'SlWWzs', '.zzzz.']),
  });
  Object.assign(HATS, {
    // Gregor lifts the cap a little, and looks out.
    hardRatCap(brush, look) {
      HATS.cap(brush, { ...look, capColor: 'brown' });
      draw(brush, 1, -7, ['..p...p..', '..3333p..', '.p3k3k3..', '..33233..', '.eeeeeee.', 'ddddddddd']);
    },
    hardPiperHat(brush) {
      draw(brush, -1, -6, ['..........rr..', '........yyr...', '....zzzzyy....', '...zlllzz.....', '..zlllllzz....', '.zzllllllzz...', 'zzzzzzzzzzzzz.', '.ZZZZZZZZZZZ..']);
    },
    hardDoctorHat(brush) {
      draw(brush, -2, -4, ['....KjjjKkk.....', '....KjjKKkk.....', '....KjjKKkk.....', '....uuuuuuu.....', '.KjjjjKKKKKKkkk.', '..kkkkkkkkkkkk..']);
    },
    hardCatEars(brush) {
      draw(brush, 0, -3, ['.kk.....kk..', 'kKKk...kKKk.', 'kQKKkkkKKQk.', 'kKKKKKKKKKk.']);
    },
  });
  const bandages = (brush) => { brush(-1, 15, 3, 2, '#ffffff'); brush(0, 16, 1, 1, P.red[3]); brush(10, 15, 3, 2, '#ffffff'); brush(7, 2, 4, 2, '#ffffff'); brush(8, 3, 1, 1, P.red[3]); };
  const halfAndHalf = (brush) => { brush(6, 11, 5, 9, P.red[2]); brush(6, 11, 4, 1, P.red[3]); brush(6, 17, 5, 1, P.brown[1]); };
  const birdMask = (brush) => { draw(brush, 3, 4, ['1..WkW..', '.1.WWW33.', '..133333..', '...13332..', '....132...']); };
  const cheeseApron = (brush) => draw(brush, 3, 12, ['yYYYyy', 'yYGYyy', 'yyYYYy', 'yYYyGy', 'yGYYYy', 'yYYYyy', 'gyyyyg']);

  // The king of the rats: he stands as straight as he can, and that makes him as tall as a chair.
  const RAT_KING = [
    '.........yYy.........', '........yYYYy........', '........yaYay........', '........gyYyg........', '........gyyyg........', '...pp..3333333..pp...', '..pIIp344444433pIIp..', '..pIIp4444444443IIp..', '...pp444444444443p...', '.....444kk4444kk4....',
    '.....444kW4444kW44...', '....3444444444444444p', '....34444444444444kpp', '....3344444444444444.', '.....33444444kkkk4...', '......3333444WW4.....', '....rrrr3333333rr....', '...rrRRrrrrrrrrrRr...', '...rRRRRrrWWWrrRRr...', '..rrRR33rWWWWWr3RRr..',
    '..rRRR33rWWkWWr33Rr..', '..rRRr3IIWWWWWII3Rr..', '..rRRr.33WWkWWr3.Rr..', '..rRRrr3WWWWWWW3rRr..', '.rrRRRr3WWWWWWW3rRRr.', '.rRRRRr3WWWWWWW3rRRr.', '.rRRRRr33WWWWW33rRRr.', 'rrRRRRr3333333333rRRr', 'WkWWkWWkW33333WkWWkWW', '.......3333.3333.....', '......IIIIp.IIIIp....',
  ];
  const TAIL = ['......pp', '....ppp.', '...pp...', '..pp....', '.pp.....', 'pp......', 'p.......', 'pp......', '.ppp....', '...ppppp'];
  function drawRatKing(layer, pose) {
    const rows = [...RAT_KING];
    if (pose.eyesClosed) { rows[9] = '.....444444444444....'; rows[10] = '.....444kk4444kk44...'; }
    if (pose.mouthOpen) { rows[14] = '.....33444444kQQk4...'; rows[15] = '......3333444kkkk....'; }
    layer.outlined((part) => part.map(TAIL, HARD_INK, 7, 38));
    layer.outlined((part) => part.map(rows, HARD_INK, 14, 18));
  }

  HARD_PEOPLE.rats = [
    { id: 'rats-news', first: true, name: 'Mopsa Crumble', voice: 'poppy', tone: 1.4, mark: 'plates', look: { build: 'round', hair: 'orange', style: 'bun', top: 'teal', skirt: true, apron: true, hat: 'baker', item: 'hardHangingLoaf' } },
    { id: 'rats-traps', isLie: true, name: 'Igor Snapp', voice: 'chatter', tone: -1.4, mark: 'gears', look: { hair: 'black', style: 'spiky', top: 'stone', legs: 'brown', apron: true, apronColor: 'brown', front: bandages, item: 'hardTrap' } },
    { id: 'rats-cats', name: 'Mirabel Purr', voice: 'lilac', tone: -1.8, look: { hair: 'black', style: 'long', skin: 'brown', top: 'purple', skirt: true, hat: 'hardCatEars', item: 'hardCatBasket' } },
    { id: 'rats-piper', name: 'Quillon the Piper', voice: 'quill', tone: 0.4, mark: 'whistle', look: { hair: 'gold', style: 'long', top: 'gold', legs: 'red', hat: 'hardPiperHat', front: halfAndHalf, item: 'hardFlute' } },
    { id: 'rats-cheese', name: 'Percy Rind', voice: 'basil', tone: -1, mark: 'hammer', look: { build: 'round', hair: 'brown', top: 'red', legs: 'stone', hat: 'helmet', beard: 'brown', front: cheeseApron, item: 'hardCheeseHouse' } },
    { id: 'rats-flour', name: 'Olga Weevil', voice: 'henny', tone: -3, mark: 'scales', look: { build: 'round', hair: 'grey', style: 'bun', top: 'green', skirt: true, face: (brush) => FACES.glasses(brush, {}), scarf: 'gold', item: 'hardHoleLoaf' } },
    { id: 'rats-boy', name: 'Tibb and Gregor', voice: 'robin', tone: 2.6, look: { build: 'child', hair: 'brown', top: 'blue', legs: 'brown', hat: 'hardRatCap' } },
    { id: 'rats-poison', isLie: true, name: 'Doctor Mordaunt Bane', voice: 'stranger', tone: -2.6, mark: 'bubble', look: { build: 'old', hair: 'black', top: 'black', legs: 'black', skirt: true, hat: 'hardDoctorHat', face: birdMask, item: 'hardPoison' } },
    { id: 'rats-king', last: true, name: 'The King of the Rats', voice: 'gus', tone: 3.4, mark: 'quill', look: { animal: drawRatKing } },
  ];

  // ================================================================ the comet
  Object.assign(ITEMS, {
    hardLongGlass: held(10, -4, ['.......gy', '......gyY', '.....bBy.', '....bBb..', '...gyb...', '..gyy....', '..nNn....', '..n.n....', '..n..n...', '.n...n...', '.n...n...', '.n....n..', 'n.....n..', 'n.....n..', 'n......n.', 'n......n.', '........n']),
    // He only ever stands with his face to the king, so the letters are written for somebody who looks to the left.
    hardSign: held(9, -5, ['FFFFFFFFFFF', 'FkkFkFkFkkF', 'FFkFkkkFkFF', 'FkkFkFkFkFF', 'FFFFFFFFFFF', 'FFrFrrrFrFF', 'FFFrFFFrFFF', 'AAAAAAAAAAA', '.....n.....', '.....N.....', '.....n.....', '.....N.....', '.....n.....', '.....N.....', '.....n.....', '.....N.....', '.....n.....', '.....N.....', '.....n.....', '.....N.....', '.....n.....', '.....N.....']),
    hardRind: held(11, 8, ['..yyyy...', '.yRRRRy..', 'yRR..RRy.', 'yR....Ry.', 'yRR...RRy', '.yRR.....', '..yyy....']),
    hardPurse: held(11, 7, ['..rRr....', '.uuuuu...', 'uUUUUUu..', 'UUUYUUUu.', 'UUYyYUUu.', 'uUUYUUUu.', '.uuUUUu..', 'FFFFFFFF.', 'FkkFrrFA.', 'FFFFFFFA.']),
    hardColdLoaf: held(11, 10, ['...AAA...', '..AFFAAA.', '.AFAFAAAe', 'AAAAAAAee', '.eeeeeee.']),
    hardIronUmbrella: held(8, -8, ['......1......', '....22333....', '..222333344..', '.22223333344.', '2222233333444', '2.22.233.33.4', '......n......', '......N......', '......n......', '......N......', '......n......', '......N......', '......n......', '......N......', '......n......', '......N......', '......n......', '......N......', '......n......', '......N......', '......n......', '......N......', '....n.N......', '....nnn......']),
    hardToothbrush: held(12, 8, ['.WWWW.', '.wwww.', 'rrrrrr', '....rr', '.....r', '.....r']),
    hardRope: held(12, -14, ['..nN.', '..Nm.', '..mn.', '..nN.', '..Nm.', '..mn.', '..nN.', '..Nm.', '..mn.', '..nN.', '..Nm.', '..mn.', '..nN.', '..Nm.', '..mn.', '..nN.', '..Nm.', '..mn.', '..nN.', '..Nm.', '.rrrR', '.yyyg', '.nNNm', '.nNNm', '.nNNm', '.rRRr', '.r.r.', '.R.R.']),
    hardFlowers: held(12, 7, ['..r.p.', '.rYpWp', '.lrWYr', '..lzl.', '..lz..', '..WW..', '...z..']),
  });
  Object.assign(HATS, {
    hardStarCap(brush) {
      draw(brush, -1, -8, ['........Y....', '.......YyY...', '......CbY....', '......CCb....', '.....CCYCb...', '.....CCCCb...', '....CYCCCbb..', '...CCCCCYCb..', '...CCCYCCCb..', '..yyyyyyyyyy.']);
    },
    hardVeil(brush) {
      draw(brush, -2, -3, ['...pWrWpWr.....', '..WlWWlWWlW....', '..WWWWWWWWWW...', '.WWW......WWW..', '.WW........WWW.', '.WW........WWW.', '.WW........WWW.', '..W........WWWW', '...........WWWW', '...........wWWW', '...........wWWW', '...........wWWW', '...........wWWW', '...........wwWW', '............wwW']);
    },
    hardGroomHat(brush) {
      draw(brush, 1, -7, ['.KKKKKKk..', '.KjKKKKk..', '.KjKKKKk..', '.KjKKKKk..', '.uuuuuuu..', '.KKKKKKk..', 'KKKKKKKKKk']);
    },
    hardBellCap(brush) {
      draw(brush, 0, -3, ['...CbbbbB...', '..CbbbbbbB..', '.CbbbbbbbbB.', '.CCBBBBBBBB.', '........BBBB']);
    },
    hardBows(brush, look) {
      const [, , dark, light] = PALETTE[look.capColor];
      [[-2, 1], [10, 1]].forEach(([x, y]) => { brush(x, y, 4, 3, light); brush(x + 1, y + 1, 2, 1, dark); });
    },
  });
  const sleeplessEyes = (brush) => { brush(4, 7, 3, 1, P.purple[3]); brush(8, 7, 2, 1, P.purple[3]); };
  const wildBeard = (brush) => draw(brush, 0, 7, ['1.33333331.1', '.3443443443.', '.34434434431', '1.344344343.', '..34434433..', '.1.3443431..', '....3443....', '...13.31....', '.....3......']);
  const starryRobe = (brush) => { [[3, 12], [8, 13], [5, 16], [9, 18], [2, 19]].forEach(([x, y]) => brush(x, y, 1, 1, P.gold[4])); };
  const nightshirt = (brush) => { brush(2, 11, 8, 10, P.white[3]); brush(2, 11, 3, 10, '#ffffff'); brush(8, 13, 2, 8, P.white[2]); brush(5, 13, 1, 1, P.stone[3]); brush(5, 16, 1, 1, P.stone[3]); };
  const pearls = (brush) => { [2, 4, 6, 8].forEach((x) => { brush(x, 11, 1, 1, '#ffffff'); brush(x + 1, 12, 1, 1, P.white[2]); }); };

  const BRIDE = { id: 'hard-bride', hair: 'orange', style: 'long', top: 'white', skirt: true, hat: 'hardVeil', item: 'hardFlowers' };
  const GROOM = { id: 'hard-groom', hair: 'brown', top: 'black', legs: 'black', hat: 'hardGroomHat', front: (brush) => { brush(4, 11, 4, 5, '#ffffff'); brush(5, 11, 2, 1, P.purple[3]); } };

  HARD_PEOPLE.comet = [
    { id: 'comet-news', first: true, name: 'Astrid Lens', voice: 'sybil', tone: 1, mark: 'shimmer', look: { hair: 'black', style: 'long', skin: 'tan', top: 'blue', skirt: true, hat: 'hardStarCap', face: sleeplessEyes, front: starryRobe, item: 'hardLongGlass' }, answers: { yes: 'Tell them', no: 'A kite' } },
    { id: 'comet-prophet', name: 'Brother Omen', voice: 'stranger', tone: -0.6, mark: 'gavel', look: { hair: 'grey', style: 'spiky', top: 'brown', legs: 'brown', skirt: true, face: wildBeard, item: 'hardSign' } },
    { id: 'comet-house', name: 'Ivo Hasty', voice: 'ben', tone: 2, look: { build: 'round', hair: 'orange', top: 'white', legs: 'white', hat: 'sleepCap', front: nightshirt, item: 'hardRind' } },
    { id: 'comet-trader', name: 'Cordula Nipp', voice: 'marla', tone: -2.2, mark: 'coin1', look: { hair: 'black', style: 'topBun', top: 'purple', skirt: true, front: pearls, item: 'hardPurse' } },
    { id: 'comet-wedding', name: 'Daisy and Alwin', voice: 'mira', tone: 2, mark: 'heart', look: { members: [{ look: GROOM, x: -8, y: 0 }, { look: BRIDE, x: 9, y: 0 }] } },
    { id: 'comet-baker', name: 'Mortimer Crust', voice: 'gus', tone: -3.4, mark: 'grumble', look: { build: 'round', skin: 'pale', hair: 'black', top: 'stone', legs: 'black', apron: true, hat: 'baker', face: (brush) => FACES.moustache(brush, { hair: 'black' }), item: 'hardColdLoaf' } },
    { id: 'comet-umbrella', isLie: true, name: 'Rufus Dome', voice: 'chatter', tone: -0.4, mark: 'armour', look: { hair: 'gold', top: 'green', legs: 'brown', hat: 'hardGroomHat', face: (brush) => FACES.moustache(brush, { hair: 'gold' }), item: 'hardIronUmbrella' } },
    { id: 'comet-child', name: 'Nele', voice: 'child', tone: 1.6, look: { build: 'child', hair: 'gold', style: 'braids', top: 'red', skirt: true, hat: 'hardBows', capColor: 'blue', item: 'hardToothbrush' }, answers: { yes: 'You must', no: 'No need' } },
    { id: 'comet-last', last: true, name: 'Gaffer Toll', voice: 'gus', tone: 0.4, mark: 'bell', look: { build: 'old', hair: 'white', top: 'blue', legs: 'brown', hat: 'hardBellCap', beard: 'white', item: 'hardRope' }, answers: { yes: 'For supper', no: 'Storm bell' } },
  ];

  // ================================================================ the other king
  Object.assign(ITEMS, {
    hardPromises: held(11, 8, ['.FFFFFF.', '.FkkkkA.', 'FFFFFFA.', 'FkkkFFFA', 'FFFFFFFA', 'FkkkkrRA', 'FFFFFRqA', '.AAAAAA.']),
    hardHalter: held(11, 7, ['..nn....', '.n..n...', '.n..n...', '.nnnN...', '..n.....', '..N.yy..', '..n.gy..', '...NGG..', '......k.']),
    hardRazor: held(11, 3, ['.....SS', '....SSs', '...SSs.', '..SSs..', '..Ss...', '.rr....', '.rR....', 'rR.....', '...WWw.', '..WWWWw', '..bBbBb', '..BbBbB']),
    hardSeal: held(11, 4, ['...nn...', '..nNNm..', '..nNNm..', '...nm...', '...nm...', '..yyyg..', '.yYyygG.', '.rrRrRq.', '..r..R..', '.....r..']),
    hardLadle: held(12, -3, ['..SS..', '.S..S.', '....s.', '....s.', '....s.', '....s.', '....s.', '....s.', '....s.', '....s.', '....s.', '....s.', '....s.', '....s.', '.sssss', '.SaOox', '.sOoOx', '..sxx.']),
    hardLadder: held(9, -14, [...Array.from({ length: 8 }, () => ['nN....nN', 'nN....nN', 'nNnnnnnN', 'nNmmmmnN']).flat(), 'nN....nN']),
    hardWool: held(10, 5, ['S.....S...', '.S...S....', '..S.S.....', '...S......', '.ddDdD....', 'dDddDdD...', 'ddDddDe...', 'DdDdDde.d.', '.DdDde.d..', '..eee.d...', '......dd..']),
    hardMoneySack: held(11, 8, ['...nN...', '...Nm...', '..dddD..', '.ddYdDD.', 'ddYyYdDe', 'ddYyYdDe', 'dddYdDDe', '.dDDDDe.']),
  });
  Object.assign(HATS, {
    hardTaxHat(brush) {
      draw(brush, 0, -8, ['..KKKKKKK...', '..KjKKKKK...', '..KjKKKKK...', '..KjKKKKK...', '..KjKKKKK...', '..KjKKKKK...', '..yyyyyyy...', '..KKKKKKK...', 'KKKKKKKKKKK.']);
    },
    hardCrashHelm(brush) {
      draw(brush, -1, -7, ['....rrr......', '..rrrRRrr....', '.rrRRRqRRr...', '.rR..Ss..R...', '.r..SSSSs....', '...SSSSSSs...', '..SSSSxSSSs..', '..SsSSSSSss..', '..yyyyyyyyy..', '..s......ss..', '..........s..']);
    },
    hardWaxHair(brush) {
      draw(brush, 1, -7, ['....aY....', '....oa....', '....WW....', '....WWw...', '....WWw...', '...gyyyg..', '.kKKKKKKk.', 'kKKKKKKKKk']);
    },
    hardHayHat(brush) {
      draw(brush, -3, -5, ['.....y.yYy......', '....yYyYyyyy....', '....yyyyyyyg....', '....rrRrrRrr....', '.yYyyyYyyyyYyyy.', 'yyyyYyyyyYyyyyyy', '.g..gggggggg..g.']);
    },
  });
  const freckles = (brush) => { brush(5, 7, 1, 1, P.orange[2]); brush(8, 7, 1, 1, P.orange[2]); brush(6, 8, 1, 1, P.orange[2]); };
  const curledMoustache = (brush) => draw(brush, 3, 7, ['k......k.', 'kkk.kkkk.', '.kkkkkk..']);
  const breastPlate = (brush) => draw(brush, 2, 11, ['SSSxSSSs', 'SSSxSSss', '.SSxSss.', '.ssxsss.', 'rrrrrrrr']);
  const chainOfOffice = (brush) => draw(brush, 3, 11, ['y....y', '.y..y.', '..yy..', '..YY..', '..gg..']);

  // The other king has the robe, the crown and the beard. The beard hangs on a string, and when he talks it slips.
  const BEARD_ROWS = { first: 9, last: 15 };
  const isBeardAt = (letter, x, y) => 'HhrjnS'.includes(letter) && x >= 4 && x <= 13 && y >= BEARD_ROWS.first + 1 && y <= BEARD_ROWS.last && letter !== 'n';
  const FALSE_KING = KING_ROWS.map((row, y) => [...row].map((letter, x) => {
    if (y < BEARD_ROWS.first + 1 || !isBeardAt(letter, x, y)) return letter;
    if (y <= 11) return x < 5 || x > 11 ? '.' : x > 9 ? 's' : 'S';
    return y === 12 ? (x > 5 && x < 11 ? 's' : '.') : 'W';
  }).join(''));
  const FALSE_BEARD = KING_ROWS.slice(BEARD_ROWS.first + 1, BEARD_ROWS.last + 1).map((row, y) => [...row].map((letter, x) => (isBeardAt(letter, x, y + BEARD_ROWS.first + 1) ? letter : '.')).join(''));
  const FALSE_CROWN = ['...F....F....F....', '...FA..FFA..FA....', '....FAFFAFFAF.....', '....FFFFFFFFA.....', '....FrFFbFFrA.....'];
  function drawFalseKing(layer, { eyesClosed, mouthOpen }) {
    const colors = kingColors();
    const [left, top] = [15, 18];
    const slip = mouthOpen ? 3 : 0;
    const rows = FALSE_KING.map((row, y) => (y < FALSE_CROWN.length ? '.'.repeat(row.length) : eyesClosed ? row.replaceAll('E', 's') : row));
    layer.outlined((part) => {
      part.map(rows, colors, left, top);
      part.map(FALSE_CROWN, HARD_INK, left, top);
    });
    if (mouthOpen) layer.rect(left + 8, top + 10, 3, 1, P.red[1]);
    layer.outlined((part) => part.map(FALSE_BEARD, colors, left, top + BEARD_ROWS.first + 1 + slip));
    for (let i = 0; i < 4 + slip; i += 1) layer.rect(left + 5, top + 6 + i, 1, 1, '#ffffff'); // the string over his ear
  }

  HARD_PEOPLE.king = [
    { id: 'king-news', first: true, name: 'Cuthbert Tally', voice: 'quill', tone: -1.4, mark: 'scroll', look: { build: 'old', hair: 'grey', style: 'bald', top: 'green', legs: 'black', face: (brush) => FACES.glasses(brush, {}), front: chainOfOffice, item: 'hardPromises' } },
    { id: 'king-cow', name: 'Dotty Haybale', voice: 'hazel', tone: 1.8, mark: 'cow-ask', look: { build: 'round', hair: 'orange', style: 'braids', top: 'blue', skirt: true, apron: true, hat: 'hardHayHat', face: freckles, item: 'hardHalter' } },
    { id: 'king-tax', name: 'Egbert Levy', voice: 'basil', tone: -3.4, mark: 'coin1', look: { hair: 'black', top: 'stone', legs: 'black', skin: 'pale', hat: 'hardTaxHat', item: 'hardMoneySack' } },
    { id: 'king-twin', isLie: true, name: 'Alfonso Clip', voice: 'chatter', tone: 2.4, mark: 'pair', look: { hair: 'black', style: 'curly', top: 'white', legs: 'red', apron: true, apronColor: 'red', face: curledMoustache, item: 'hardRazor' } },
    { id: 'king-signet', isLie: true, name: 'Perpetua Wax', voice: 'marla', tone: -0.8, mark: 'stamp', look: { hair: 'black', style: 'long', skin: 'tan', top: 'red', skirt: true, hat: 'hardWaxHair', item: 'hardSeal' } },
    { id: 'king-bread', name: 'Hanne Ladle', voice: 'henny', tone: -1.2, mark: 'plates', look: { build: 'round', hair: 'brown', style: 'bun', top: 'gold', skirt: true, apron: true, hat: 'bandana', capColor: 'red', item: 'hardLadle' } },
    { id: 'king-soldier', name: 'Captain Boldwin Crash', voice: 'gus', tone: 1.4, mark: 'armour', look: { hair: 'orange', top: 'red', legs: 'stone', hat: 'hardCrashHelm', beard: 'orange', front: breastPlate, item: 'hardLadder' } },
    { id: 'king-mother', name: 'Granny Edda', voice: 'tilda', tone: -1.6, look: { build: 'old', hair: 'white', style: 'bun', top: 'purple', skirt: true, hat: 'scarf', scarf: 'blue', item: 'hardWool' } },
    { id: 'king-false', last: true, name: 'Wilfred', voice: 'ambrose', tone: 1.2, mark: 'fanfare', look: { animal: drawFalseKing } },
  ];

  // ================================================================ the snail fever
  Object.assign(ITEMS, {
    hardSnailCushion: held(10, 5, ['..aaa..rr', '.aOOOa.d.', 'aOaaaOdd.', 'aOaOaOddd', '.aaOOOdd.', 'ddddddd..', 'uUUUUUUUu', 'UUUUUUUUU', '.uuuuuuu.', 'y.......y']),
    hardEmperor: held(8, 0, ['...y.y.y.....', '...yyyyy.....', '...yryby..r.r', '..ggYYgg...d.', '.gYYYYYYg..d.', 'gYYggggYYgdd.', 'gYggYYggYgddd', 'gYgYYgYgYgdd.', 'gYggggYgYgdd.', '.gYYYYYgYddd.', '..gggggggdd..', 'ddddddddddd..', 'uUUUUUUUUUUUu', '.UUUUUUUUUUU.', 'y...........y']),
    hardPillow: held(9, 5, ['.wWWWWw..', 'wWbWWbWw.', 'WWWWWWWWw', 'WbWWbWWWw', 'WWWWWWWWw', 'WWbWWbWww', '.wWWWWww.', '..wwwww..']),
    hardPeel: held(12, -11, ['.....r.r..', '..oaa.d...', '.oaOad....', 'nnnnnnnn..', 'nNNNNNNm..', 'nNNNNNNm..', '.nNNNNm...', '..nNNm....', ...Array.from({ length: 19 }, () => '...nm.....')]),
    hardBond: held(11, 3, ['FFFFFFFF.', 'FyyFkkFA.', 'FyyFkkFA.', 'FFFFFFFA.', 'FkkkkkFA.', 'FFFFFFFA.', 'FkkkFFFA.', 'FFFFFrRA.', '.FFFFRqA.', '..AAAAA..', '..yYy....', '..gyg....']),
    hardLawScroll: held(11, 0, ['nFFFFFFn', '.FFFFFA.', '.FkkkFA.', '.FFFFFA.', '.FkkFFA.', '.FFFFFA.', '.FkkkFA.', '.FFFFFA.', '.FkFkFA.', '.FFFFFA.', '.FkkkFA.', '.FFFFFA.', 'nFFrRFAn', '...r.R..']),
    hardLettuceBox: held(9, 7, ['..Ll..Ll...', '.LlLlLlLl..', 'LlLzlLLzlL.', 'lLlLzlLlLlz', 'nnnnnnnnnnn', 'nNNNNNNNNNm', 'nnnnnnnnnnm', 'nNNNNNNNNNm', 'mmmmmmmmmmm']),
    hardPaintedStone: held(11, 7, ['.....k.k', '.yryy.W.', 'yrbbryW.', 'ybrrbyWk', 'yrbbryW.', '.yryyWW.', '..sss...']),
  });
  Object.assign(HATS, {
    hardSnailBow(brush) {
      draw(brush, 0, -4, ['.r.r........', '..d..oaao...', '..dd.aOOao..', '.uudduOaOuuu', 'uUUUUUUUUUUu', '.uUUUUUUUUu.']);
    },
    hardLettuceHat(brush) {
      draw(brush, -1, -5, ['....LlL.Ll...', '..LlLLlLLlL..', '.LlLzLLlzLLl.', 'LlzLLlLzLLlLl', 'lLlzLlLLlzLlz', '.zz.zz.zz.zz.']);
    },
    hardBankHat(brush) {
      draw(brush, 0, -7, ['..KKKKKKKK..', '..KjjKKKKK..', '..KjKKKKKK..', '..KjKKKKKK..', '..gyyyyyyg..', '..KKKKKKKK..', 'kKKKKKKKKKKk']);
    },
    hardWig(brush) {
      draw(brush, -1, -3, ['...WWWWWW....', '.WWwWWwWWWW..', 'WwWWwWWwWWwW.', 'WWwWWWWWwWWw.', 'wWW......wW..', 'WwW......WwW.', 'wWW......wWW.', 'WwW......WwW.', '.WW.......W..']);
    },
  });
  const onions = (brush) => draw(brush, 0, 10, ['n..........n', '.aoa....aoa.', '.OoO.nn.OoO.', '..aoanaoa...', '..OoOaOoO...', '....aooa....', '....OooO....', '.....OO.....']);
  const monocle = (brush) => { brush(7, 5, 1, 4, P.gold[3]); brush(10, 5, 1, 4, P.gold[3]); brush(8, 4, 2, 1, P.gold[3]); brush(8, 9, 2, 1, P.gold[3]); brush(10, 9, 1, 4, P.gold[2]); FACES.moustache(brush, { hair: 'grey' }); };
  const flourSpots = (brush) => { brush(4, 7, 2, 1, '#ffffff'); brush(8, 8, 2, 1, '#ffffff'); brush(5, 3, 1, 1, '#ffffff'); FACES.moustache(brush, { hair: 'brown' }); };
  const paintSpots = (brush) => { brush(8, 6, 1, 1, P.blue[3]); brush(4, 7, 2, 1, P.gold[3]); brush(9, 8, 1, 1, P.red[3]); };
  const paintShirt = (brush) => { [[3, 12, 'gold'], [7, 13, 'red'], [5, 15, 'blue'], [8, 16, 'gold']].forEach(([x, y, color]) => brush(x, y, 2, 1, P[color][3])); };
  const whiteBands = (brush) => { brush(5, 11, 1, 4, '#ffffff'); brush(7, 11, 1, 4, '#ffffff'); };
  const gemButtons = (brush) => { [12, 15, 18].forEach((y) => brush(6, y, 1, 1, P.gold[4])); };

  const NANETTE = { hair: 'red', style: 'long', top: 'purple', skirt: true, hat: 'hardSnailBow' };
  HARD_PEOPLE.snails = [
    { id: 'snails-news', first: true, name: 'Nanette Slick', voice: 'poppy', tone: 2.2, mark: 'cheer', look: { ...NANETTE, item: 'hardSnailCushion' } },
    { id: 'snails-offer', after: 'yes snails-news', name: 'Gunther Glee', voice: 'chatter', tone: 2.6, mark: 'pouch', look: { hair: 'gold', style: 'spiky', top: 'green', legs: 'gold', scarf: 'red', item: 'hardPillow' } },
    { id: 'snails-baker', name: 'Ottokar Flourish', voice: 'ambrose', tone: -1, mark: 'plates', look: { build: 'round', hair: 'brown', top: 'red', legs: 'white', apron: true, hat: 'baker', face: flourSpots, item: 'hardPeel' } },
    { id: 'snails-grandpa', name: 'Old Fennimore', voice: 'gus', tone: -2.8, mark: 'grumble', look: { build: 'old', hair: 'white', top: 'brown', legs: 'stone', hat: 'cap', capColor: 'green', beard: 'white', front: onions } },
    { id: 'snails-bank', isLie: true, name: 'Sir Basil Interest', voice: 'basil', tone: -2.2, mark: 'coin2', look: { build: 'round', hair: 'grey', top: 'black', legs: 'stone', hat: 'hardBankHat', face: monocle, front: gemButtons, item: 'hardBond' } },
    { id: 'snails-law', name: 'Judge Primrose', voice: 'agatha', tone: -1.4, mark: 'gavel', look: { hair: 'white', skin: 'brown', top: 'black', skirt: true, hat: 'hardWig', front: whiteBands, item: 'hardLawScroll' } },
    { id: 'snails-lettuce', name: 'Lettie Leaf', voice: 'mira', tone: 0.6, mark: 'dig', look: { hair: 'brown', style: 'braids', top: 'gold', legs: 'green', hat: 'hardLettuceHat', item: 'hardLettuceBox' } },
    { id: 'snails-child', isLate: true, name: 'Jost', voice: 'child', tone: 0.4, look: { build: 'child', hair: 'orange', style: 'spiky', top: 'white', legs: 'blue', face: paintSpots, front: paintShirt, item: 'hardPaintedStone' }, answers: { yes: 'Tell him', no: 'Say nothing' } },
    { id: 'snails-last', last: true, name: 'Nanette Slick', voice: 'poppy', tone: -1.6, mark: 'hush', look: { ...NANETTE, item: 'hardEmperor' } },
  ];

  // ================================================================ the great sneeze
  Object.assign(ITEMS, {
    hardTongs: held(8, 4, ['.W........', 'WWW.......', 'WbW.......', 'WWWs......', '.W.ss.....', '.....ss...', '..ss...ss.', '....ss..ss', '......ssSs', '........Ss']),
    hardLemonNet: held(11, 5, ['...nn...', '..n..n..', '..nnnn..', '.nYynyn.', 'nyyYnYyn', 'nYnyyyYn', 'nyyYnyyn', 'nyYyyYyn', '.nyynyn.', '..nnnn..']),
    hardWarmHen: held(9, 4, ['..rr.....', '.rWWW....', '.OWkW..W.', 'oWWWWWWWW', '.rWWWWwWW', '..WWWwwWw', '..wWWWWw.', '.nynnynyn', 'nyNnyNnNy', '.NnNNnNN.']),
    hardSoupPot: held(10, 5, ['...W..W...', '..W..W....', '...W..W...', '.1111111..', '2aoaOaoa3.', '233333334s', '.2333334..', '.2333334..', '.2333334..', '..22333...']),
    hardClothRoll: held(11, 4, ['.rrrr.....', 'rRqqRr....', 'rqWWqrbbb.', 'rqWqRrBBBb', 'rRqqrrBBBb', '.rrrryyyy.', '.uuuuygggy', 'uUVVUugggy', 'uVWWVuggy.', 'uUVVUu....', '.uuuu.....']),
    hardOnionSock: held(12, 5, ['rrrr...', 'WWWW...', 'rrrr...', 'WWWW...', 'rrrr...', 'WWaoa..', 'rraoOo.', 'WWaOoOW', '.rrOOrr', '..WWWW.']),
    hardWarmBottle: held(12, 8, ['..kk..', '..RR..', '.rrrr.', 'rrRrrR', 'rRrrRR', 'rrrRrR', 'rrRrRR', '.RRRR.']),
    hardNeedleCloth: held(8, 3, ['.........S', '........S.', '.......S..', '......S...', '..rr.S....', '.rRrrrr...', 'rRrrRrrr..', 'rrRrrRrr..', 'rRrrRrrR..', '.rrRrrR...', '.yyyyyy...', '.y.y.y....']),
    hardGarland: held(8, -4, ['.........n', '........n.', '.rr....n..', '.rrr..n...', '..r..nbb..', '....n.bbb.', '.yyn...b..', '.yyyn.....', '..y..nzz..', '......nzz.', '.......nz.', '........n.']),
  });
  Object.assign(HATS, {
    hardNurseCap(brush) {
      draw(brush, 0, -4, ['..WWWWWWWW..', '.WWWWrrWWWw.', '.WWWrrrrWWw.', '..WWWrrWWw..', '..wwwwwwww..']);
    },
    hardNunVeil(brush) {
      draw(brush, -1, -3, ['...KKKKKKK...', '..KKjKKKKKK..', '.KKjKKKKKKKK.', '.KKWWWWWWWWK.', '.KKWWWWWWWWWK', 'KKWWWWWWWWWWK', 'KKWW......WWK', 'KKWW.......WK', 'KKWW.......WK', 'KKWW.......WK', 'KKWWW.....WWK', '.KKWWWWWWWWK.', '.KKKWWWWWWKK.', '..KKKWWWWKK..', '.KKK....KK...', '.KK..........']);
    },
    hardOnionCap(brush) {
      draw(brush, 0, -6, ['.....l......', '....lL.l....', '.....ll.....', '...zzlzzz...', '..zlzzlzzz..', '.zzzzzzzzzz.', '.WWwWWwWWwW.']);
    },
    hardPins(brush) {
      draw(brush, 2, -4, ['r...b...', '.s.s..y.', '..kkks..', '.KKjKK..', '.KKKKK..']);
    },
    hardFeastHat(brush) {
      draw(brush, 1, -9, ['....Y.....', '...YaY....', '....p.....', '...ppp....', '...bbb....', '..ppppp...', '..bbbbb...', '.ppppppp..', '.yYyYyYy..']);
    },
  });
  const redNose = (brush) => brush(9, 7, 2, 2, P.red[3]);
  const mask = (brush) => { brush(4, 7, 7, 4, '#ffffff'); brush(4, 10, 7, 1, P.white[2]); brush(1, 6, 3, 1, P.white[2]); };
  const sourFace = (brush) => { brush(5, 5, 2, 1, P.brown[1]); brush(8, 5, 2, 1, P.brown[1]); brush(6, 9, 1, 1, P.red[1]); brush(7, 8, 2, 1, P.red[1]); brush(9, 9, 1, 1, P.red[1]); };
  const stripes = (brush) => { [12, 14, 16].forEach((y) => brush(2, y, 8, 1, P.blue[2])); };
  const blanket = (brush) => draw(brush, -1, 9, ['..bBbccbBb..', '.bBbccbBbcc.', 'bBbccbBbccbB', 'BbccbBbccbBb', 'bccbBbccbBbc', 'ccbBbccbBbcc', 'cbBbccbBbccb', 'bBbccbBbccbB', 'BbccbBbccbBb', 'bccbBbccbBbc']);
  const measuringTape = (brush) => { brush(3, 11, 1, 6, P.gold[3]); brush(8, 11, 1, 6, P.gold[3]); [12, 14, 16].forEach((y) => { brush(3, y, 1, 1, OUTLINE); brush(8, y, 1, 1, OUTLINE); }); };

  HARD_PEOPLE.sneeze = [
    { id: 'sneeze-news', first: true, name: 'Doctor Adelheid Swab', voice: 'agatha', tone: 0.4, mark: 'sneeze', look: { hair: 'gold', style: 'bun', top: 'white', skirt: true, hat: 'hardNurseCap', face: mask, item: 'hardTongs' } },
    { id: 'sneeze-lemons', name: 'Paco Sour', voice: 'woody', tone: -0.8, mark: 'shipbell', look: { skin: 'tan', hair: 'black', top: 'white', legs: 'blue', hat: 'bandana', capColor: 'gold', face: sourFace, front: stripes, item: 'hardLemonNet' }, answers: { yes: 'The guards', no: 'The children' } },
    { id: 'sneeze-quack', isLie: true, name: 'Madame Bruma', voice: 'witch', tone: 1, mark: 'cluck', look: { hair: 'purple', style: 'long', top: 'purple', skirt: true, hat: 'courtTurban', capColor: 'orange', item: 'hardWarmHen' } },
    { id: 'sneeze-nurse', name: 'Sister Benedetta Broth', voice: 'lilac', tone: -1, mark: 'plates', look: { hair: 'black', top: 'black', skirt: true, apron: true, hat: 'hardNunVeil', item: 'hardSoupPot' } },
    { id: 'sneeze-merchant', name: 'Lorenz Linen', voice: 'ben', tone: -2.4, mark: 'gallop', look: { build: 'round', hair: 'brown', top: 'teal', legs: 'brown', beard: 'brown', hat: 'traderHat', face: redNose, item: 'hardClothRoll' } },
    { id: 'sneeze-grandma', name: 'Nana Thistle', voice: 'henny', tone: 0.8, look: { build: 'old', hair: 'white', top: 'green', skirt: true, hat: 'hardOnionCap', face: (brush) => FACES.glasses(brush, {}), item: 'hardOnionSock' } },
    { id: 'sneeze-actor', name: 'Lazy Ludger', voice: 'chatter', tone: -2.8, mark: 'sit', look: { build: 'round', hair: 'orange', top: 'white', legs: 'white', hat: 'sleepCap', front: blanket, item: 'hardWarmBottle' } },
    { id: 'sneeze-curtains', name: 'Tessa Hem', voice: 'mira', tone: 0, look: { hair: 'black', skin: 'brown', style: 'long', top: 'pink', skirt: true, hat: 'hardPins', front: measuringTape, item: 'hardNeedleCloth' } },
    { id: 'sneeze-last', last: true, name: 'Mayor Festina', voice: 'poppy', tone: 0.2, mark: 'fanfare', look: { build: 'round', hair: 'red', style: 'curly', top: 'gold', skirt: true, hat: 'hardFeastHat', face: redNose, front: chainOfOffice, item: 'hardGarland' } },
  ];
})();
