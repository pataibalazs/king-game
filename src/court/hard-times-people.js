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
{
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
    { id: 'frost-oven', name: 'Hob Halfway', voice: 'woody', tone: 0.8, mark: 'log1', look: { hair: 'orange', top: 'green', legs: 'brown', hat: 'hardFlapCap', beard: 'orange', item: 'hardFirewood' }, answers: { yes: 'The bakery', no: 'The school' } },
    { id: 'frost-chairs', name: 'Widow Pim', voice: 'henny', tone: -2.4, look: { build: 'old', hair: 'white', top: 'black', skirt: true, hat: 'hardScarfUp', scarf: 'purple', item: 'hardChairLeg' } },
    { id: 'frost-door', after: 'no frost-chairs', name: 'Widow Pim', voice: 'henny', tone: -2.4, look: { build: 'old', hair: 'white', top: 'black', skirt: true, hat: 'hardScarfUp', scarf: 'purple', item: 'hardDoorKnob' } },
    { id: 'frost-stones', isLie: true, name: 'Caspar Glow', voice: 'stranger', tone: 2.6, mark: 'pouch', look: { hair: 'black', style: 'spiky', top: 'orange', legs: 'red', hat: 'bandana', capColor: 'orange', face: (brush) => { brush(8, 6, 3, 2, P.red[3]); brush(3, 7, 7, 1, P.black[2]); }, item: 'hardStones' } },
    { id: 'frost-wolves', name: 'Una Fold', voice: 'robin', tone: 1.6, mark: 'hound-ask', look: { build: 'child', hair: 'brown', style: 'braids', top: 'white', legs: 'brown', front: woolCoat, item: 'hardCrook' } },
    { id: 'frost-merchant', name: 'Valerian Dearth', voice: 'quill', tone: -3, mark: 'scales', look: { hair: 'black', top: 'purple', legs: 'black', hat: 'seasonFurCap', front: furCollar, item: 'sagaMagnifier' } },
    { id: 'frost-dance', name: 'Jory Stamp', voice: 'chatter', tone: 1.8, mark: 'lute', look: { skin: 'brown', hair: 'black', style: 'curly', top: 'red', legs: 'gold', hat: 'seasonBeanie', item: 'hardFiddle' } },
    { id: 'frost-thaw', name: 'Professor Thaw', voice: 'basil', tone: -0.6, mark: 'flame', look: { hair: 'grey', style: 'spiky', top: 'brown', legs: 'stone', apron: true, apronColor: 'brown', hat: 'goggles', face: sootEyes, item: 'hardTorches' } },
    { id: 'frost-queen', last: true, name: 'A tired woman', voice: 'lilac', tone: -2.6, mark: 'shimmer', look: { skin: 'pale', hair: 'white', style: 'long', top: 'white', skirt: true, hat: 'hardIce', back: snowCloak, front: snowDress, item: 'hardColdLamp' } },
  ];
}
