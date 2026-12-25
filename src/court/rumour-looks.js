// Who comes because of a rumour, how they look, and the small things that stay on the beam over the windows. The rules are in
// court/rumours.js, the words in court/words/rumours.js.
let RumourLooks; // everything else in this file stays in here
{
  const { pictureOf, tintDecor } = Keepsakes.kit;
  const P = PALETTE;
  const INK = {
    k: OUTLINE, K: P.black[1], j: P.black[2], J: P.black[3], W: '#ffffff', w: P.white[2], v: P.white[1],
    r: P.red[3], R: P.red[2], q: P.red[1], y: P.gold[3], Y: P.gold[4], g: P.gold[2], G: P.gold[1], o: P.orange[3], O: P.orange[2],
    b: P.blue[3], B: P.blue[2], c: P.blue[4], C: P.blue[1], n: P.wood[4], N: P.wood[3], m: P.wood[2], M: P.wood[1],
    l: P.leaf[3], L: P.leaf[4], z: P.leaf[2], Z: P.leaf[1], p: P.pink[3], Q: P.pink[2], F: P.plaster[4], f: P.plaster[3], A: P.plaster[2],
    s: P.stone[3], S: P.stone[4], x: P.stone[2], X: P.stone[1], h: P.skin[3], H: P.skin[2], u: P.purple[3], U: P.purple[2], V: P.purple[1], t: P.teal[3], T: P.teal[2],
    d: P.brown[3], D: P.brown[2], e: P.brown[1],
  };
  const draw = (brush, left, top, rows) => brushRows(brush, rows, INK, left, top);
  const held = (left, top, rows, hand) => rowsItem(left, top, INK, rows, hand);

  // ================================================================ what they wear and hold
  Object.assign(HATS, {
    rumourCook: (brush) => draw(brush, 0, -5, ['..WWWW.WWW..', '.WWWWWWWWWw.', '.WWWWWWWWWw.', '..WWWWWWWw..', '..wwwwwwww..', '..rrrrrrrr..']),
    rumourBib: (brush) => { draw(brush, 0, -3, ['...oooooo...', '..oOoooooo..', '.oooooooooo.']); draw(brush, 2, 10, ['WWWWWWW', 'WrWrWrW', 'WWWWWWW', '.WrWrW.', '..WWW..']); },
    rumourForester: (brush) => draw(brush, -1, -5, ['.....zz.....r.', '....zlzz...r..', '...zlzzzz.r...', '..zzzzzzzz....', '.nnnnnnnnnn...', 'ZZZZZZZZZZZZZZ']),
    rumourPillow: (brush) => draw(brush, -3, -4, ['..WWWWWWWWWWWWWW..', '.WWcWWWWcWWWWcWWw.', 'WWWWWcWWWWcWWWWWww', '.WWWWWWWWWWWWWWww.', '..wwwwwwwwwwwwww..']),
    rumourPlume: (brush) => draw(brush, -1, -6, ['.........yy...', '........yYy...', '.......yYy....', '..bbbbbbBb....', '.bbbbbbbbbb...', 'BBBBBBBBBBBBB.']),
    rumourDrip: (brush) => draw(brush, -2, -2, ['...yyyyyyyyyy...', '..yyyyyyyyyyyy..', 'gggggggggggggggg', '.g............g.']),
    rumourMayor: (brush) => draw(brush, 0, -7, ['..KKKKKKKK..', '..KjjjjjjK..', '..KjjjjjjK..', '..KjjjjjjK..', '..yyyyyyyy..', 'KKKKKKKKKKKK']),
    rumourSmallCrown: (brush) => draw(brush, 3, -4, ['y..y..', 'yy.yy.', 'yyyyyy', 'gRggRg']),
    rumourParty: (brush) => draw(brush, 2, -7, ['...r....', '...yy...', '..pyyp..', '..yppy..', '.ypyypy.', '.pyyppyy']),
    rumourSou: (brush) => draw(brush, -2, -2, ['...bbbbbbbbbb...', '..bBbbbbbbbbbb..', 'BBBBBBBBBBBBBBBB', '...........BBB..']),
    rumourSun: (brush) => { draw(brush, 0, -1, ['..WWWWWWWW..', '.WwWWWWwWWW.']); brush(10, 3, 1, 2, P.blue[4]); brush(1, 5, 1, 2, P.blue[4]); },
    rumourHorns: (brush) => draw(brush, -1, -5, ['.F..........F.', '.FF........FF.', '..FA.zlz..AF..', '...zlzlzlzz...', '..zlzzlzzlzz..', '..zzzzzzzzzz..']),
    rumourStars: (brush) => draw(brush, 0, -9, ['.....VV.....', '....VUU.....', '....UyUU....', '...VUUUU....', '...UUUUyU...', '..VUyUUUU...', '..UUUUUUUU..', 'VVVVVVVVVVVV']),
    rumourGoose: (brush) => draw(brush, -1, -5, ['..W..W..W.....', '..WW.WW.WW....', '...WWWWWWWW...', '..pppppppppp..', '.QQQQQQQQQQQQ.']),
    rumourShawl: (brush) => {
      draw(brush, -1, -2, ['...uuuuuuuu...', '..uUuuuuuuuu..', '.uuu......uuu.', '.uu........uu.', '.uu........uU.', '.uu........uU.', '.UU........UU.', '..UU......UU..', '...UUu..uUU...', '.....uUUu.....']);
      draw(brush, 9, 3, ['.WW', 'W.p', 'WpW']); // one ear is always outside
    },
    rumourCurls: (brush) => draw(brush, 0, -2, ['.oo.oo.ooo..', 'oOooOooOooo.', 'oo.......ooo', 'o.........oo']),
  });
  Object.assign(ITEMS, {
    rumourSpoon: held(10, -5, ['..WWW..', '.WSSSW.', 'WSsssSW', 'WSsssSW', 'WSSssxW', '.WSSxW.', '..WWW..', ...Array(19).fill('...n...')]),
    rumourPlank: held(12, -2, ['.nnn.', 'nNnNm', 'nNnNm', 'nnnNm', 'nNnNm', 'nNmNm', 'nNnnm', 'nNnNm', 'nnnNm', 'nNnNm', 'nNnNm', 'nNmNm', 'nNnNm', 'nnnNm', 'nNnNm', 'nNnNm', 'nNnNm', '.mmm.']),
    rumourBride: held(10, -4, ['..pWpWp..', '.WWWWWWW.', '.WWnnnWW.', '.WnNnNmW.', '.WnknkmW.', '.WnNnNmW.', '.WnrrnmWW', '.WnNnNmWW', 'WWnNnNmWW', 'WWnnnNmWW', 'WW.nNm.WW', 'W..nNm..W', 'W..nNm...', '...nNm...', '...nNm...', '...nNm...', '...nNm...', '...nNm...', '...nNm...']),
    rumourGoose: held(8, 9, ['....WWW...', '...WWkWoo.', '...WWWWo..', '....WWw...', '....WWw...', '.WWWWWWw..', 'WWwWWWWww.', '.WWwwWWww.', '..WWWWww..', '...o..o...']),
    rumourLetter: held(9, 13, ['FFFFFFFF', 'FAFFFFAF', 'FFAFFAFF', 'FFFrrFFF', 'FFFrrFFF', 'AAAAAAAA']),
    rumourHole: held(7, 13, ['..KKKKKK..', '.KkkkkkkK.', 'KkkkkkkkkK', 'KkkkkkkkkK', 'KkkckkkkkK', '.KkkkcckK.', '..KKKKKK..', '.....c....', '....cBc...']),
    rumourCandle: held(11, 10, ['..Y..', '.YoY.', '..y..', '..W..', '..W..', '..w..', 'gYYYg', '.ggg.']),
    rumourBaby: held(6, 10, ['..hhhh...', '.hkhkhh..', '.hhqqhh..', '.WhqqhW..', 'WcWWWWcW.', 'WWWcWWWW.', '.WcWWWcw.', '..wwwww..']),
    rumourBeans: held(10, 11, ['.lll..', '.Zlnl.', '..l.l.', '.dld..', 'dDDDDe', 'dDDDDe', '.DDDe.', '.eeee.']),
    rumourShoes: held(9, 10, ['W.......W..', 'WW.rrr..WW.', '.WwrRr..wWr', '..rrRrrrrRr', '..rRRrrrRRr', '..eeeeeeeee']),
    rumourChair: held(11, 8, ['n......', 'nN.....', 'nN.....', 'nnNnN..', 'nN.....', 'nNnNnNm', 'nNNNNNm', 'nN...Nm', 'nN...Nm', 'nN...Nm']),
    rumourCrook: held(12, -1, ['.nnn.', 'n...n', '....n', '...n.', ...Array(18).fill('..n..')]),
    rumourBroom: held(11, 0, [...Array(14).fill('..n..'), '.yyy.', 'yYyYy', 'yYyYy', 'yYgYy', 'yYgYy', 'gyGyg']),
    rumourTable: held(9, 9, ['.WrWWrWWlW.', 'dDdddDddddD', 'eDDDDDDDDDe', '.Wd.....Wd.', '.Dd.....Dd.', '.Wd.....Wd.', '.Dd.....Dd.', '.ee.....ee.']),
    rumourSign: held(9, 2, ['FFFFFFFF', 'FkFkkFkF', 'FFFFFFFF', 'FkkFkkFF', 'FFFFFFFF', '...nN...', '...nN...', '...nN...', '...nN...', '...nN...', '...nN...', '...nN...']),
    rumourCloth: held(9, 10, ['.WWWW.', 'WcWWcW', 'WWWWWw', 'WWcWWw', '.WWWw.', '..Ww..', '..w...']),
    rumourCake: held(7, 12, ['....Y....', '....r....', '.WWWWWWW.', 'WpWpWpWpW', 'fFfFfFfFf', 'fFfFfFfFf', '.SSSSSSS.']),
    rumourSail: held(12, 1, ['n......', 'nr.....', 'nrR....', 'nrrR...', 'nryyR..', 'nrryrR.', 'nrrrrrR', 'nRRRRRR', 'n......', 'n......', 'n......', 'n......', 'n......', 'n......']),
    rumourNet: held(9, 8, ['...n...', '..nnn..', '.S.S.S.', 'S.S.S.S', '.S.S.S.', 'S.S.S.S', '.S.S.S.', 'S.S.S.S', '.S.S.S.', '..SSS..']),
    rumourLadder: held(10, 1, ['n....m', 'nNNNNm', 'n....m', 'n....m', 'nNNNNm', 'n....m', 'n....m', 'nNNNNm', 'n....m', 'n....m', 'nNNNNm', 'n.....', '.....m', 'n.....']),
    rumourFan: held(8, 9, ['..y.y.y..', '.yryryry.', 'yryryryry', '.yryryry.', '..yryry..', '...yry...', '....n....', '....n....']),
    rumourBlanket: held(8, 12, ['..cbcbcb.', '.cbcbcbcb', '.bcbcbcbc', '.cbcbcbcb', '..BBBBBB.']),
    rumourTube: held(9, 8, ['......yY', '....yyYg', '..ggyyg.', 'GGggg...', 'GG......']),
    rumourFeather: held(12, 2, ['..W..', '.WWw.', '.WWw.', 'WWWw.', 'WWsw.', 'WWsww', '.Wsw.', '.Wsw.', '.Wsw.', '..s..', '..s..', '..s..']),
    rumourSpade: held(11, 0, ['.nnn.', '..n..', ...Array(11).fill('..n..'), 'SSsSx', 'Sssxx', 'Sssxx', 'Sssxx', '.ssx.', '..x..']),
    rumourHorn: held(8, 10, ['......YY', '....yyYg', 'ggyyyYYg', 'GGggyyYg', '....ggYg', '......GG']),
    rumourMuscle: held(9, 14, ['.rr..', 'rLrr.', 'rrrR.', '.RR..']),
  });

  // ================================================================ who they are
  const redNose = (brush) => { brush(7, 6, 2, 2, P.red[3]); };
  const redCheeks = (brush) => { brush(3, 6, 2, 2, P.red[3]); brush(9, 6, 1, 2, P.red[3]); };
  const tired = (brush) => { brush(5, 6, 1, 1, P.purple[2]); brush(8, 6, 1, 1, P.purple[2]); };
  const moustache = (color) => (brush) => { brush(4, 7, 6, 1, P[color][2]); brush(3, 8, 2, 1, P[color][2]); brush(9, 8, 2, 1, P[color][2]); };
  const fangs = (brush) => { brush(5, 8, 1, 1, '#ffffff'); brush(8, 8, 1, 1, '#ffffff'); };
  const chain = (brush) => { draw(brush, 3, 10, ['y....y', 'gy..yg', '.gyyg.', '..YY..']); };
  const patches = (brush) => { brush(2, 13, 2, 2, P.red[2]); brush(7, 15, 2, 2, P.leaf[2]); };
  const bigArms = (brush) => { brush(-2, 11, 4, 5, P.skin[3]); brush(-2, 15, 3, 1, P.skin[2]); brush(10, 11, 4, 5, P.skin[2]); };
  const person = (name, voice, tone, look, more) => ({ name, voice, tone, ...more, look });

  const PEOPLE = {
    'soup-one': person('Osgood Pott', 'pig', 1, { build: 'round', hair: 'brown', top: 'white', legs: 'stone', hat: 'rumourCook', face: moustache('brown'), item: 'courtLadle' }),
    'soup-two': person('Ludwig Longlick', 'hugo', 1, { hair: 'orange', top: 'leaf', legs: 'brown', hat: 'rumourBib', item: 'rumourSpoon' }),
    'planks-one': person('Nils Kerb', 'ben', -2, { hair: 'gold', style: 'spiky', top: 'blue', legs: 'brown', item: 'rumourPlank' }),
    'planks-two': person('Old Ulrich Timm', 'woody', -3, { build: 'old', hair: 'white', beard: 'white', top: 'wood', legs: 'leaf', hat: 'rumourForester', item: 'rumourBride' }),
    'hen-one': person('Dorrit Pluck', 'henny', 2, { hair: 'orange', style: 'braids', top: 'gold', skirt: true, apron: true, item: 'rumourGoose' }),
    'hen-two': person('Mr. Crest', 'rooster', 0, { hair: 'black', top: 'blue', legs: 'white', hat: 'rumourPlume', item: 'rumourLetter' }),
    'moon-one': person('Casper Ditch', 'sly', 2, { hair: 'brown', beard: 'brown', top: 'dirt', legs: 'black', hat: 'cap', capColor: 'stone', item: 'rumourHole' }),
    'moon-two': person('Dilla Dimm', 'snuffle', 1, { build: 'round', hair: 'gold', top: 'pink', skirt: true, hat: 'rumourPillow', face: tired, item: 'rumourCandle' }),
    'song-one': person('Nettie Bye', 'mira', -1, { hair: 'black', style: 'bun', top: 'teal', skirt: true, face: tired, item: 'rumourBaby' }),
    'song-two': person('Hobb Drywell', 'gus', -2, { hair: 'stone', top: 'orange', legs: 'blue', hat: 'rumourDrip', face: moustache('stone'), item: 'rumourBeans' }),
    'shoe-one': person('Florin Lace', 'basil', 1, { hair: 'red', style: 'curly', top: 'purple', legs: 'black', apron: true, item: 'rumourShoes' }),
    'shoe-two': person('Duke Odilo of Little Hopping', 'mouse', 1, { build: 'child', hair: 'gold', top: 'red', legs: 'white', hat: 'rumourSmallCrown', face: moustache('gold') }, { rank: 'noble' }),
    'chair-one': person('Josse Hocker', 'ben', 2, { hair: 'brown', style: 'bald', beard: 'brown', top: 'green', legs: 'brown', apron: true, item: 'rumourChair' }),
    'chair-two': person('Wolla Fold', 'sheep', 0, { hair: 'white', style: 'curly', top: 'white', skirt: true, hat: 'scarf', scarf: 'leaf', item: 'rumourCrook' }),
    'coin-one': person('Gib Sweeper', 'robin', -1, { hair: 'black', style: 'spiky', top: 'stone', legs: 'brown', front: patches, item: 'rumourBroom' }),
    'coin-two': person('Magna Strong', 'giant', 3, { build: 'round', hair: 'red', style: 'topBun', top: 'leaf', skirt: true, front: bigArms, item: 'rumourMuscle' }),
    'feast-one': person('Tobler Oakley', 'dwarf', 1, { build: 'round', hair: 'orange', beard: 'orange', top: 'brown', legs: 'stone', apron: true, item: 'rumourTable' }),
    'feast-two': person('Mayor Gunda Overhill', 'agatha', 1, { hair: 'stone', style: 'bun', top: 'black', skirt: true, hat: 'rumourMayor', front: chain, item: 'rumourSign' }),
    'tuesday-one': person('Ignatz Hatchoo', 'tortoise', 2, { hair: 'brown', top: 'leaf', legs: 'stone', hat: 'scarf', scarf: 'gold', face: redNose, item: 'rumourCloth' }),
    'tuesday-two': person('Little Dorle', 'child', 1, { build: 'child', hair: 'brown', style: 'braids', top: 'pink', skirt: true, hat: 'rumourParty', item: 'rumourCake' }),
    'fish-one': person('Jib Hemming', 'captain', 2, { hair: 'black', beard: 'black', top: 'white', legs: 'blue', hat: 'bandana', item: 'rumourSail' }),
    'fish-two': person('Sanna Netter', 'marla', -1, { hair: 'gold', style: 'braids', top: 'blue', skirt: true, hat: 'rumourSou', item: 'rumourNet' }),
    'winter-one': person('Piet Rung', 'gus', 2, { hair: 'red', top: 'gold', legs: 'brown', hat: 'cap', capColor: 'green', item: 'rumourLadder' }),
    'winter-two': person('Solveig Warmhand', 'bear', 2, { build: 'round', hair: 'orange', style: 'topBun', top: 'orange', skirt: true, hat: 'rumourSun', face: redCheeks, item: 'rumourFan' }),
    'night-one': person('Mump', 'frog', 2, { build: 'child', skin: 'green', hair: 'green', top: 'purple', legs: 'purple', hat: 'rumourHorns', face: fangs, item: 'rumourBlanket' }),
    'night-two': person('Stellan Lunt', 'owl', 1, { build: 'old', hair: 'stone', beard: 'stone', top: 'purple', legs: 'black', hat: 'rumourStars', item: 'rumourTube' }),
    'joke-one': person('Filippa Quill', 'poppy', 1, { hair: 'brown', style: 'curly', top: 'rose', skirt: true, hat: 'rumourGoose', item: 'rumourFeather' }),
    'joke-two': person('Gravis Spade', 'raven', -1, { hair: 'black', style: 'long', top: 'black', legs: 'black', face: tired, item: 'rumourSpade' }),
  };
  const MURMUR = person('Mother Murmur', 'sybil', 1, { build: 'old', hair: 'white', top: 'umber', skirt: true, hat: 'rumourShawl', item: 'rumourHorn' });
  ['ships', 'better', 'vane', 'quiet'].forEach((offer) => { PEOPLE[`murmur-${offer}`] = MURMUR; });

  // The same object each time, so the drawings are made once.
  Object.entries(PEOPLE).forEach(([visit, { look }]) => { look.id ??= `rumour-${visit}`; });
  const people = Object.fromEntries(Object.entries(PEOPLE).map(([visit, { look, ...self }]) => [visit, self]));

  // ================================================================ what stays on the beam over the windows
  const LEFT_ROWS = {
    soup: ['..s..s....', '...s..s...', '.nFFFFFFn.', 'rrrrrrrrrr', 'rRrrrrrrRr', '.RrrrrrRR.', '..RRRRRR..', '...qqqq...'],
    planks: ['..pWpWp..', '.WWnnnWW.', '.WnknkmW.', '.WnNnNmW.', '.WnrrnmW.', 'WWnNnNmWW', 'WWnNnNmWW', 'W..nNm..W', '...nNm...'],
    hen: ['..y.y.y..', '..yyyyy..', '..gRgRg..', '..FFFFF..', '.FFFFFFf.', '.FWFFFFf.', '.FFFFFff.', '..fffff..', '.UuUuUuU.'],
    moon: ['...YYYY..', '.YYYY....', '.YYy.....', 'YYk......', 'YYy......', 'YYyy...y.', '.Yyyyyyy.', '..ggggg..', '....g....'],
    song: ['....YYYYY', '....yyyyy', '....y...y', '....y...y', '....y...y', '.yyyy.yyy', 'yYyyyyYyy', 'gyyygyyyg', '.ggg..gg.'],
    shoe: ['WW......', 'WWWW.rr.', '.wWWWrR.', '..wwrrR.', '..rrrrR.', '.rrrrRRr', 'rrrRRRRR', 'eeeeeeee'],
    chair: ['n.......n', 'nWW.....n', 'nWWrrrrrn', 'nrrrRrrrn', 'nNNNNNNNm', 'n.......m', '.FFFFFFF.', '.FkFkkkF.', '.FFFFFFF.'],
    coin: ['...YyY...', '.yYlyYly.', 'YylYyylYy', '.yYyNylY.', '....N....', '....N....', '..oOOOq..', '..oOOOq..', '...OOq...'],
    feast: ['..WWWW...', '.WccccW..', 'WcWWWW...', 'WcWWWWW..', 'WcWWWWcW.', 'WcWWWWcW.', '.WccccW..', '..wwww...', '..nnnn...'],
    tuesday: ['.s....s..', 'rrrrrrrrr', 'rrrrrrrrr', 'FFFFFFFFF', 'FkkkFkFkF', 'FFkFFkFkF', 'FFkFFkkkF', 'FFFFFFFFF', 'AAAAAAAAA'],
    fish: ['.y.y.....', '.yyy.....', '.bbbb..b.', 'bkbbbbbb.', 'bbbcbcbBb', '.bbbbBB.b', '...n.....', '..nnnn...'],
    winter: ['..cccc...', '.cWccWc..', 'cWcczccW.', 'ccczlzcc.', 'cWzlllzc.', '.WWWWWW..', '.nnnnnn..', 'mmmmmmmm.'],
    night: ['...jj.jj.', '....yy...', '...jjj...', '..jJjjj..', '.jjjYjjj.', '.jYjjjjK.', '.jjjjYjK.', '..jjjjK..'],
    joke: ['..ssss...', '.sSssss..', '.SsssssX.', '.SksskxX.', '.SssssxX.', '.SkssKxX.', '.SskkxxX.', '.sssssxX.', 'lzllzlzll'],
  };
  const BEAM = { y: 9, middles: [99, 117, 135] }; // room squares: the last row of a thing, and where they stand
  const pictures = new Map();
  const pictureFor = (rumour) => {
    if (!pictures.has(rumour)) pictures.set(rumour, tintDecor(pictureOf(LEFT_ROWS[rumour], INK)));
    return pictures.get(rumour);
  };

  RumourLooks = {
    people,
    lookOf: (visit) => PEOPLE[visit].look,
    leftRows: LEFT_ROWS,
    drawLeft(painter, rumour, place) {
      const picture = pictureFor(rumour);
      painter.stamp(picture, BEAM.middles[place] - Math.floor(picture.width / 2), BEAM.y - picture.height + 1);
    },
  };
}
