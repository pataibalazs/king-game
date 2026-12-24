// The looks of those who come because of the kingdom's debts and moods. Only drawings are here, no words: they are not
// in CAST, because everybody of the CAST has a story and a place in the plan of the guests.
// Both are groups (look.members, see cast/kit.js). Grid as everywhere: x 0-11 is the body, y 0 the top of the head.
const REALM_LOOKS = {};
{
  const P = PALETTE;

  // Text rows drawn through a brush, so they are mirrored with the person.
  const paint = (brush, rows, colors, left, top) => {
    rows.forEach((row, rowIndex) => {
      [...row].forEach((letter, letterIndex) => {
        const color = colors[letter];
        if (color) brush(left + letterIndex, top + rowIndex, 1, 1, color);
      });
    });
  };
  const hand = (brush, x, y, skin) => brush(x, y, 2, 2, SKIN_TONES[skin][3]);

  // ---- the tax collector: a very long ledger, very small glasses, and more money than one back can carry
  const PAPER = { w: P.white[4], v: P.white[2], u: P.white[1], i: P.purple[2], r: P.red[3], g: P.wood[3], G: P.wood[1] };
  const LEDGER = [
    '.gggggg.',
    'GwwwwwwG',
    '.wiiiwv.',
    '.wwwwwv.',
    '.wiiwrv.',
    '.wwwwwv.',
    '.wiiiwv.',
    '.wwwwwv.',
    '.wiiwrv.',
    '.wwwwwv.',
    '.wiiiwv.',
    '.wwwwwwvvv.',
    '..uwwwwwwwv',
    '...uuuuuuu.',
  ];
  const drawLedger = (brush) => {
    paint(brush, LEDGER, PAPER, 11, 10);
    hand(brush, 10, 14, 'light');
  };
  const SACK = [
    '.......ss...ss.......',
    '........sssss........',
    '.........rrr.........',
    '........sssdd........',
    '......sssssssdd......',
    '....lsssssssssddd....',
    '...lssssssssssssddd..',
    '..lssssgggggssssdddd.',
    '..lsssgggggggsssdddd.',
    '.lssssgcgcgcgssssdddd',
    '.lssssgcccccgssssdddd',
    '.sssssgcccccgssssdddd',
    '.sssssgggggggssssdddd',
    '.ssssssgggggsssssdddd',
    '.ssssssssssssssssdddd',
    '..sssssssssssssssddd.',
    '..ssssssssssssssdddd.',
    '...ssssssssssssdddd..',
    '....ssssssssddddd....',
    '......ddddddddd......',
  ];
  const SACK_COLORS = { l: P.dirt[4], s: P.dirt[3], d: P.dirt[2], r: P.red[2], g: P.gold[3], c: P.gold[1] };
  const drawSack = (brush) => paint(brush, SACK, SACK_COLORS, -16, -10);
  const drawTinyGlasses = (brush) => {
    brush(4, 7, 2, 1, P.blue[4]);
    brush(6, 7, 1, 1, P.gold[2]);
    brush(7, 7, 2, 1, P.blue[4]);
  };
  HATS.realmQuill = (brush) => {
    brush(8, -7, 3, 5, P.white[4]);
    brush(10, -8, 2, 4, P.white[4]);
    brush(8, -5, 1, 3, P.white[2]);
    brush(-1, 0, 14, 2, P.purple[1]);
    brush(1, -3, 10, 3, P.purple[2]);
    brush(1, -3, 5, 1, P.purple[3]);
    brush(1, -1, 10, 1, P.gold[3]);
  };
  const collector = {
    skin: 'light', hair: 'grey', top: 'purple', legs: 'black', hat: 'realmQuill',
    face: drawTinyGlasses,
    back: drawSack,
    front: (brush) => {
      brush(3, 10, 6, 1, P.white[4]);
      [12, 14].forEach((y) => brush(6, y, 1, 1, P.gold[3]));
      [[1, 10], [2, 11], [3, 12], [4, 13], [5, 14]].forEach(([x, y]) => brush(x, y, 2, 1, P.dirt[4])); // the strap of the sack
      drawLedger(brush);
    },
  };
  HATS.realmSmallCap = (brush) => {
    brush(0, 1, 12, 2, P.purple[1]);
    brush(1, -1, 10, 2, P.purple[2]);
    brush(1, -1, 5, 1, P.purple[3]);
    brush(1, 1, 10, 1, P.gold[3]);
  };
  const ABACUS = ['wwwwwwwwwww', 'wrr.rr...bw', 'wrr.rr...bw', 'w---------w', 'wg...bb.ggw', 'wg...bb.ggw', 'wwwwwwwwwww'];
  const ABACUS_COLORS = { w: P.wood[3], '-': P.wood[2], '.': P.wood[0], r: P.red[3], b: P.blue[4], g: P.green[4] };
  const assistant = {
    build: 'child', skin: 'tan', hair: 'black', top: 'gold', legs: 'purple', hat: 'realmSmallCap',
    front: (brush) => {
      paint(brush, ABACUS, ABACUS_COLORS, 2, 10);
      hand(brush, 1, 13, 'tan');
      hand(brush, 12, 13, 'tan');
    },
  };
  REALM_LOOKS['tax-collector'] = {
    id: 'tax-collector',
    members: [{ look: collector, x: 5, y: 0 }, { look: assistant, x: -14, y: 0 }],
  };

  // ---- the angry villagers: cross eyebrows, two signs without words, a pitchfork and a ladle
  // The eyebrows calm down when somebody is happy, and so do the faces on the signs.
  const crossBrows = (color) => (brush, pose) => {
    if (pose.smiling) return;
    [[4, 3], [5, 4], [9, 3], [8, 4]].forEach(([x, y]) => brush(x, y, 1, 1, color));
  };
  const BOARD = { b: P.wood[1], l: P.plaster[3], d: P.plaster[2], k: OUTLINE, r: P.red[2], g: P.gold[3], G: P.gold[2] };
  const FACE_BOARD = ['ddddddddddd', 'dllkllkllld', 'dllkllkllld', 'dllllllllld'];
  const CROSS_MOUTH = ['dlllkklllld', 'dllkllkllld', 'ddddddddddd'];
  const HAPPY_MOUTH = ['dllkllkllld', 'dlllkklllld', 'ddddddddddd'];
  const COIN_BOARD = [
    'ddddddddddd', 'dlllgggllrd', 'dllgggggrrd', 'dlggGGgrrld', 'dlgGgGrrgld', 'dlggGrrGgld', 'dllgrrgglld', 'dllrrggllld', 'ddddddddddd',
  ];
  const drawBoard = (brush, rows, left, top) => paint(brush, rows, BOARD, left, top);

  const farmer = {
    skin: 'brown', hair: 'black', style: 'curly', top: 'roof', legs: 'blue', beard: 'black',
    face: crossBrows(P.black[0]),
    front: (brush) => {
      brush(12, -6, 1, 27, P.wood[3]);
      brush(9, -8, 7, 2, P.stone[3]);
      [9, 12, 15].forEach((x) => brush(x, -13, 1, 6, P.stone[4]));
      hand(brush, 11, 13, 'brown');
    },
  };
  const grandfather = {
    hair: 'grey', style: 'bald', top: 'teal', legs: 'brown',
    face: (brush, pose) => {
      crossBrows(P.grey[2])(brush, pose);
      brush(4, 7, 6, 1, P.grey[4]);
      brush(3, 8, 2, 1, P.grey[4]);
      brush(9, 8, 2, 1, P.grey[4]);
    },
    front: (brush) => {
      brush(12, -5, 1, 20, P.wood[3]);
      drawBoard(brush, COIN_BOARD, 7, -13);
      hand(brush, 11, 13, 'light');
    },
  };
  const girl = {
    build: 'child', skin: 'light', hair: 'orange', style: 'braids', top: 'blue', skirt: true,
    face: crossBrows(P.orange[1]),
    front: (brush, pose) => {
      const mouth = pose.smiling ? HAPPY_MOUTH : CROSS_MOUTH;
      drawBoard(brush, [...FACE_BOARD, ...mouth], 1, 10);
      hand(brush, 0, 13, 'light');
      hand(brush, 11, 13, 'light');
    },
  };
  const LADLE = ['.4444.', '411223', '412233', '412233', '422333', '.4333.', '..43..', '..43..', '..43..', '..43..', '..43..', '..43..', '..43..', '..43..'];
  const LADLE_COLORS = { 4: P.stone[4], 3: P.stone[3], 2: P.stone[2], 1: P.stone[1] };
  const cook = {
    build: 'round', skin: 'tan', hair: 'brown', top: 'red', skirt: true, apron: true, hat: 'scarf', scarf: 'green',
    face: crossBrows(P.brown[1]),
    front: (brush) => {
      paint(brush, LADLE, LADLE_COLORS, 12, -7);
      brush(11, 10, 3, 3, P.red[2]); // the arm is up
      brush(13, 8, 3, 3, P.red[2]);
      brush(13, 8, 3, 1, P.red[3]);
      hand(brush, 14, 5, 'tan');
      brush(11, 15, 2, 1, P.red[1]); // no second hand on the same side
      brush(12, 16, 1, 1, P.red[1]);
    },
  };
  REALM_LOOKS['angry-villagers'] = {
    id: 'angry-villagers',
    members: [{ look: farmer, x: -15, y: -1 }, { look: grandfather, x: -5, y: -2 }, { look: cook, x: 10, y: -1 }, { look: girl, x: 1, y: 1 }],
  };
}
