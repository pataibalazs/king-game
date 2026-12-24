// More people for the kingdom, drawn with the same brushes, squares and colours as everybody else in people.js:
// other skins, hats, faces and things to hold, and twenty visitors who use them.
Object.assign(PALETTE, {
  tan: ['#6d3430', '#a05540', '#c98254', '#e3a873', '#f3c997'],
  umber: ['#4a2430', '#74402f', '#9c5f3f', '#bd8055', '#d8a273'],
  ebony: ['#2f1a2b', '#4f2c30', '#70432f', '#8f5d40', '#ad7a55'],
  rose: ['#6b1f4a', '#a13366', '#d0578a', '#ee8fb0', '#ffc6d4'],
});

// No hat is higher than four squares over the middle of the head, because there the bubble points at the speaker.
Object.assign(HATS, {
  captain(brush) {
    const { blue, gold } = PALETTE;
    brush(-2, -1, 16, 3, blue[1]);
    brush(1, -4, 10, 3, blue[1]);
    brush(2, -4, 5, 1, blue[2]);
    brush(-2, 1, 16, 1, gold[3]);
    brush(5, -3, 2, 3, gold[4]);
  },
  bandana(brush, look) {
    const cloth = PALETTE[look.capColor || 'red'];
    brush(1, -1, 10, 4, cloth[2]);
    brush(2, -1, 5, 1, cloth[3]);
    brush(1, 2, 10, 1, cloth[1]);
    brush(-1, 1, 2, 2, cloth[2]);
    brush(-2, 3, 2, 3, cloth[1]);
    [[3, 1], [6, 0], [9, 1]].forEach(([x, y]) => brush(x, y, 1, 1, '#ffffff'));
  },
  turban(brush, look) {
    const cloth = PALETTE[look.capColor || 'purple'];
    brush(0, -1, 12, 4, cloth[2]);
    brush(1, -3, 10, 2, cloth[3]);
    brush(3, -4, 6, 1, cloth[3]);
    brush(0, 1, 12, 1, cloth[1]);
    brush(2, -1, 5, 1, cloth[4]);
    brush(6, -2, 2, 3, PALETTE.gold[3]);
    brush(6, -5, 1, 3, PALETTE.white[3]);
  },
  pointed(brush, look) {
    const cloth = PALETTE[look.capColor || 'purple'];
    brush(-2, 1, 16, 2, cloth[1]);
    brush(2, -2, 8, 3, cloth[1]);
    brush(2, -4, 6, 2, cloth[1]);
    brush(0, -6, 4, 2, cloth[1]);
    brush(-2, -5, 2, 3, cloth[1]);
    brush(2, -5, 2, 5, cloth[2]);
    brush(0, -6, 3, 1, cloth[2]);
    brush(2, 0, 8, 1, PALETTE.gold[3]);
    if (look.stars) [[7, -2], [4, -4], [10, 1]].forEach(([x, y]) => brush(x, y, 1, 1, PALETTE.gold[4]));
  },
  tall(brush) {
    const { black, red } = PALETTE;
    brush(-1, 1, 14, 2, black[1]);
    brush(2, -4, 8, 5, black[1]);
    brush(3, -4, 2, 4, black[2]);
    brush(2, -1, 8, 2, red[2]);
  },
  horned(brush) {
    const { stone, plaster } = PALETTE;
    brush(1, -2, 10, 5, stone[3]);
    brush(2, -2, 4, 2, stone[4]);
    brush(1, 2, 10, 1, stone[1]);
    brush(-1, -2, 2, 3, plaster[3]);
    brush(-2, -5, 2, 3, plaster[4]);
    brush(11, -2, 2, 3, plaster[3]);
    brush(12, -5, 2, 3, plaster[4]);
  },
  wreath(brush) {
    const { leaf, red, gold } = PALETTE;
    brush(1, 0, 10, 2, leaf[3]);
    [[1, 0, red[3]], [4, -1, gold[4]], [7, 0, '#ffffff'], [10, -1, red[3]]].forEach(([x, y, color]) => brush(x, y, 2, 2, color));
  },
  crownlet(brush) {
    const { gold, red } = PALETTE;
    brush(2, -1, 8, 2, gold[3]);
    [[2, 1], [5, 2], [9, 1]].forEach(([x, width]) => brush(x, -3, width, 2, gold[3]));
    brush(2, -1, 5, 1, gold[4]);
    brush(5, 0, 2, 1, red[2]);
  },
  goggles(brush) {
    const { brown, gold, blue } = PALETTE;
    brush(1, 0, 10, 2, brown[0]);
    [2, 6].forEach((x) => {
      brush(x, -1, 4, 4, gold[2]);
      brush(x + 1, 0, 2, 2, blue[3]);
      brush(x + 1, 0, 1, 1, blue[4]);
    });
  },
  bun(brush, look) {
    const hair = PALETTE[look.hair];
    brush(5, -4, 3, 1, hair[3]);
    brush(4, -3, 5, 2, hair[3]);
    brush(8, -3, 1, 2, hair[2]);
    brush(4, -1, 5, 1, hair[1]);
    brush(2, -3, 2, 1, PALETTE.red[3]);
  },
  beret(brush, look) {
    const cloth = PALETTE[look.capColor || 'red'];
    brush(0, -1, 12, 3, cloth[2]);
    brush(1, -2, 8, 1, cloth[3]);
    brush(5, -3, 2, 1, cloth[1]);
  },
  oilskin(brush) {
    const { gold } = PALETTE;
    brush(-2, 2, 15, 2, gold[2]);
    brush(1, -2, 10, 4, gold[3]);
    brush(2, -2, 5, 1, gold[4]);
    brush(1, 1, 10, 1, gold[2]);
  },
});

// Things on the face. They are drawn after the hat.
const FACES = {
  soot(brush) {
    [[3, 4, 1], [3, 7, 2], [9, 7, 1], [7, 3, 2]].forEach(([x, y, width]) => brush(x, y, width, 1, PALETTE.stone[1]));
  },
  patch(brush) {
    brush(7, 4, 3, 3, OUTLINE);
    brush(5, 3, 3, 1, OUTLINE);
  },
  glasses(brush, look) {
    const rim = look.skin ? PALETTE.white[1] : PALETTE.gold[1]; // has to stand out from the skin
    [4, 7].forEach((y) => {
      brush(4, y, 3, 1, rim);
      brush(8, y, 2, 1, rim);
    });
    [3, 10].forEach((x) => brush(x, 5, 1, 2, rim));
    brush(6, 5, 2, 1, rim);
  },
  moustache(brush, look) {
    const hair = PALETTE[look.hair];
    brush(3, 7, 7, 1, hair[1]);
    brush(2, 8, 2, 1, hair[1]);
    brush(9, 8, 2, 1, hair[1]);
  },
};

// Small helper for things held at arm's length: a box whose near edge is at the hand.
const boxAt = (layer, x, side) => (away, top, width, height, color) => {
  const left = side > 0 ? x + away : x - away - width + 1;
  layer.rect(left, top, width, height, color);
};

const THING_COLORS = {
  E: OUTLINE, W: '#ffffff', w: PALETTE.white[2],
  g: PALETTE.gold[3], G: PALETTE.gold[4], y: PALETTE.gold[2],
  o: PALETTE.orange[3], O: PALETTE.orange[4], q: PALETTE.orange[2], r: PALETTE.red[3], R: PALETTE.red[2], Q: PALETTE.red[1],
  s: PALETTE.stone[3], S: PALETTE.stone[4], d: PALETTE.stone[2], D: PALETTE.stone[1],
  t: PALETTE.wood[3], T: PALETTE.wood[4], u: PALETTE.wood[2], U: PALETTE.wood[1],
  b: PALETTE.blue[3], B: PALETTE.blue[4], c: PALETTE.blue[2], n: PALETTE.green[3], N: PALETTE.green[4],
  l: PALETTE.leaf[3], L: PALETTE.leaf[4], p: PALETTE.plaster[4], P: PALETTE.plaster[2], h: PALETTE.rose[3], H: PALETTE.rose[4], j: PALETTE.rose[2],
  k: PALETTE.black[1], K: PALETTE.black[2],
};
// A thing drawn as rows of squares: the first column is the nearest one. "away" is its distance from the hand, "above"
// is how many rows are higher than the hand.
const thing = (rows, away, above) => (layer, x, y, side) => {
  const left = side > 0 ? x + away : x - away - rows[0].length + 1;
  layer.map(rows, THING_COLORS, left, y - above, side < 0);
};

Object.assign(ITEMS, {
  saw: thing(['ttt..........', 'tttSSSSSSSSSS', 't.tssssssssss', 'tttd.d.d.d.d.'], 0, 2),
  mug: thing(['.WWWW...', 'WWWWWW..', 'tTttttt.', 'tTttttut', 'uuuuuu.t', 'tTttttut', 'tTttttt.', 'uuuuuu..'], 0, 5),
  parrot: thing([
    '...rrrr.', '..nnWWgg', '..nnWEgG', '..nnnn.g', '.bnnnN..', 'bbbnNN..', 'bbbnNN..', 'cbbnnN..', '.cbbnn..', '..cUtU..', '.RR.....', '.R......',
  ], 0, 9),
  potion(layer, x, y, side) {
    const box = boxAt(layer, x, side);
    box(2, y - 7, 2, 3, PALETTE.white[2]);
    box(2, y - 8, 2, 1, PALETTE.wood[3]);
    layer.blob(x + 3 * side, y - 1, 4, 3.8, PALETTE.green, 0.2);
    box(1, y - 3, 1, 1, '#ffffff');
  },
  toaster: thing([
    '.uTTu.....', '.tppt.uTTu', '.tppt.tppt', 'sSSSSSSSSs', 'sssssssssd', 'ssgyssRssd', 'sgEEyssssd', 'ssyyssBssd', 'dddddddddd', '.D......D.',
  ], 0, 6),
  cake(layer, x, y, side) {
    const box = boxAt(layer, x, side);
    box(-1, y + 1, 11, 1, PALETTE.white[2]);
    box(0, y - 4, 9, 5, PALETTE.orange[3]);
    box(0, y - 5, 9, 2, PALETTE.rose[4]);
    box(1, y - 3, 1, 1, PALETTE.rose[4]);
    box(5, y - 3, 1, 2, PALETTE.rose[4]);
    box(4, y - 8, 1, 3, PALETTE.red[3]);
  },
  book: thing(['ccccccccp', 'cbbbbbbbp', 'cbbggbbbp', 'cbgGGgbbp', 'cbbggbbbp', 'cbbbbbbbp', 'cbbbbbbbp', 'cpppppppp', 'ccccccccc'], -1, 5),
  lantern: thing(['..DDD..', '..D.D..', '.DDDDD.', '.dGGGd.', '.dGOGd.', '.dOqOd.', '.dGOGd.', '.DDDDD.'], 0, 1),
  basket: thing(['..L..r..L.', '.lLl.LgLl.', '.LlLlLlLl.', 'TTTTTTTTTT', '.tutututu.', '.utututut.', '..uuuuuu..'], -1, 4),
  cat: thing([
    '...o...o.', '...oo.oo.', '...ooooo.', '...oEoEo.', '...oWhWo.', '....WWW..', 'o..ooooo.', 'oo.qoooqo', '.ooooWWoo', '..oqoWWoq', '..ooooooo',
  ], 0, 8),
  fish: thing(['......cc....', 'c...bbbbbb..', 'cc.bbBBBbbb.', '.ccbBBBBbEbb', '.ccbbbbbbbbb', 'cc.WWWWWWWw.', 'c...WWWWw...', '.....cc.....'], -1, 4),
  letter: thing(['pppppppppp', 'pPppppppPp', 'ppPppppPpp', 'pppPRRPppp', 'ppppRRpppp', 'pppppppppp', 'PPPPPPPPPP'], -1, 4),
  barrel: thing(['.tTttu.', 'tTttttu', 'sSssssd', 'tTttttu', 'tTttttu', 'tTttttu', 'sSssssd', 'tTttttu', '.tTttu.'], 0, 5),
  boot: thing(['tTttu...', 'uuuuu...', 'tTtt....', 'tTtt....', 'tTttttt.', 'tttttttu', 'UUUUUUUU'], 0, 5),
  pot: thing(['.quuuuq.', '..oooq..', '.oOoooq.', 'oOooooqq', 'BbBbBbBb', 'ooooooqq', '.oooooq.', '..qqqq..'], 0, 5),
  clock: thing(['..tttt..', '.tppppt.', 'tpppEppt', 'tpppEppt', 'tpEEEppt', 'tppppppt', '.tppppt.', '..tttt..', '..u..u..'], 0, 6),
  ladder: thing(['t...u', 'tTTTu', 't...u', 't...u', 'tTTTu', 't...u', 't...u', 'tTTTu', 't...u', 't...u', 'tTTTu', 't...u', 't...u', 'tTTTu', 't...u'], 0, 9),
  beaver: thing(['...uu.uu.', '...uuuuuu', '...uEuuEu', '...ttEEtt', '....tWWt.', '...uuttu.', 'U.uuttttu', 'UUuuttttu', 'UUuuutttu', '.UUuUuuUu'], 0, 7),
  barbell: thing(['.sSs.....sSs.', 'sSSss...sSSss', 'sssssDDDsssss', 'sssdd...sssdd', '.ddd.....ddd.'], -1, 2),
  iceCream: thing(['...r...', '..HHh..', '.HHhhj.', '.hhhhj.', '.WWppP.', 'WWppppP', 'ppppPPP', '.TtTtu.', '.tTtTu.', '..TtT..', '..tTu..', '...T...'], 0, 9),
  hatWithRabbit: thing(['..WH.WH..', '..WH.WH..', '..WWWWW..', '..WEWEW..', '..WWhWW..', 'KKKKKKKKK', '.KkkkkkK.', '.RRRRRRR.', '.Kkkkkkk.', '.kkkkkkk.'], -1, 6),
  carpet: thing(['.RrR.', 'RrrrQ', 'gGggy', 'RrrrQ', 'RbBbQ', 'RrrrQ', 'RbBbQ', 'RrrrQ', 'gGggy', 'RrrrQ', '.RRQ.'], 0, 6),
  // These lean away from the body, so that they do not hide the face.
  telescope(layer, x, y, side) {
    const box = boxAt(layer, x, side);
    [[0, 2, 4], [4, 3, 4], [8, 5, 4]].forEach(([away, height, width], i) => {
      const top = y - 1 - i * 2 - Math.floor(height / 2);
      box(away, top, width, height, PALETTE.gold[2]);
      box(away, top, width, 1, PALETTE.gold[4]);
      box(away, top + height - 1, width, 1, PALETTE.gold[1]);
      box(away + width - 1, top, 1, height, PALETTE.wood[1]);
    });
    box(12, y - 6, 1, 3, PALETTE.blue[4]);
  },
  umbrella(layer, x, y, side) {
    layer.line(x, y + 3, x + 7 * side, y - 11, PALETTE.wood[4]);
    layer.dot(x + side, y + 4, PALETTE.wood[4]);
    thing(['......H......', '....HHhhh....', '..HHhhhhhhj..', '.HHhhhhhhhjj.', 'Hhhhhhhhhhjjj', 'h.hh.hhh.hj.j'], 1, 17)(layer, x, y, side);
  },
  chimneyBrush(layer, x, y, side) {
    layer.line(x, y + 4, x + 7 * side, y - 9, PALETTE.wood[4]);
    thing(['...k.k...', '.k.kkk.k.', '..kKKKk..', 'kkKKKkkkk', '.kKKkkkk.', 'kkkkkkkkk', '..kkkkk..', '.k.kkk.k.', '...k.k...'], 3, 17)(layer, x, y, side);
  },
  sword(layer, x, y, side) {
    const box = boxAt(layer, x, side);
    [[1, 5], [2, 5], [3, 4]].forEach(([away, height], i) => {
      box(away, y - 2 - i * 5 - height, 1, height, PALETTE.stone[3]);
      box(away + 1, y - 2 - i * 5 - height - (i === 2 ? 1 : 0), 1, height, PALETTE.stone[4]);
    });
    box(-1, y - 2, 6, 1, PALETTE.gold[3]);
    box(0, y - 1, 1, 3, PALETTE.brown[2]);
  },
});

// "voice" is one of the recorded voices, "tone" moves it up or down in half tones, so nobody sounds like somebody else.
// Nobody here has the first name, or the job and the looks, of somebody in the cast folder.
Object.assign(NEW_PEOPLE, {
  nell: { name: 'Tess the Shipwright', voice: 'marla', tone: 2.5, look: { hair: 'orange', top: 'teal', legs: 'brown', hat: 'bandana', capColor: 'blue', item: 'saw' } },
  rosa: { name: 'Maud the Innkeeper', voice: 'mira', tone: -2, look: { hair: 'black', skin: 'tan', top: 'red', skirt: true, apron: true, hat: 'scarf', scarf: 'purple', item: 'mug' } },
  barnaby: { name: 'Captain Jonas', voice: 'gus', tone: -2, rank: 'court', look: { hair: 'white', top: 'blue', legs: 'white', hat: 'captain', beard: 'white', item: 'telescope' } },
  scarlet: { name: 'Scarlet the Pirate', voice: 'hazel', tone: -2, look: { hair: 'red', top: 'black', legs: 'red', hat: 'bandana', face: 'patch', item: 'parrot' } },
  zahir: { name: 'Zahir the Spice Trader', voice: 'quill', tone: 2, look: { hair: 'black', skin: 'umber', top: 'gold', skirt: true, hat: 'turban', beard: 'black', item: 'sack' } },
  griselda: { name: 'Griselda the Witch', voice: 'witch', tone: 1, look: { hair: 'white', top: 'purple', skirt: true, hat: 'pointed', item: 'potion' } },
  pippa: { name: 'Ada the Inventor', voice: 'tilda', tone: 3.5, look: { hair: 'brown', skin: 'umber', top: 'orange', legs: 'black', apron: true, hat: 'goggles', item: 'toaster' } },
  olaf: { name: 'Olaf the Viking', voice: 'woody', tone: -3, look: { hair: 'gold', top: 'brown', legs: 'blue', hat: 'horned', beard: 'gold', item: 'axe' } },
  luna: { name: 'Luna the Magician', voice: 'marla', tone: -4, rank: 'court', look: { hair: 'white', skin: 'ebony', top: 'blue', skirt: true, hat: 'pointed', capColor: 'blue', stars: true, item: 'hatWithRabbit' } },
  dugg: { name: 'Ashby the Chimney Sweep', voice: 'basil', tone: -3, look: { hair: 'black', top: 'black', legs: 'black', hat: 'beret', capColor: 'stone', face: 'soot', item: 'chimneyBrush' } },
  plum: { name: 'Auntie Plum', voice: 'henny', tone: -3, look: { hair: 'white', top: 'purple', skirt: true, apron: true, hat: 'bun', face: 'glasses', item: 'cake' } },
  oswin: { name: 'Oswin the Librarian', voice: 'ambrose', tone: 2, rank: 'court', look: { hair: 'white', top: 'green', legs: 'black', hat: 'beret', capColor: 'green', face: 'glasses', item: 'book' } },
  amara: { name: 'Amara the Healer', voice: 'marla', tone: -1.5, look: { hair: 'black', skin: 'ebony', top: 'green', skirt: true, hat: 'wreath', item: 'basket' } },
  felix: { name: 'Mister Felix', voice: 'quill', tone: -2, rank: 'noble', look: { hair: 'black', top: 'black', legs: 'stone', hat: 'tall', face: 'moustache', item: 'cat' } },
  petunia: { name: 'Princess Cordelia', voice: 'lilac', tone: 2.5, rank: 'noble', look: { hair: 'gold', top: 'rose', skirt: true, hat: 'crownlet', item: 'umbrella' } },
  bruno: { name: 'Hector the Strongman', voice: 'ben', tone: -2.5, look: { hair: 'black', skin: 'tan', top: 'red', legs: 'black', face: 'moustache', item: 'barbell' } },
  gaston: { name: 'Marcel the Ice Cream Man', voice: 'basil', tone: 2.5, look: { hair: 'brown', top: 'white', legs: 'blue', hat: 'beret', capColor: 'rose', face: 'moustache', item: 'iceCream' } },
  edgar: { name: 'Sir Edgar', voice: 'stranger', tone: 2, rank: 'noble', look: { hair: 'brown', top: 'stone', legs: 'stone', hat: 'helmet', tabard: true, item: 'sword' } },
  nemo: { name: 'Old Nemo', voice: 'ambrose', tone: -3, look: { hair: 'white', skin: 'tan', top: 'gold', legs: 'blue', hat: 'oilskin', beard: 'white', item: 'fish' } },
  calla: { name: 'Calla the Messenger', voice: 'mira', tone: 3, look: { hair: 'black', skin: 'umber', top: 'red', legs: 'brown', hat: 'cap', capColor: 'red', item: 'letter' } },
});
