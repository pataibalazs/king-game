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
}
