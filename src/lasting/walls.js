// What hangs or stands at the walls of the hall. It becomes a part of the hall's picture and gets its pale colours.
const ITEM_COLORS = {
  g: PALETTE.gold[3], G: PALETTE.gold[2], l: PALETTE.gold[4], d: PALETTE.gold[1],
  r: PALETTE.red[3], R: PALETTE.red[2], q: PALETTE.red[1],
  b: PALETTE.blue[3], B: PALETTE.blue[2], c: PALETTE.blue[4],
  w: '#ffffff', W: PALETTE.white[2],
  n: PALETTE.wood[4], m: PALETTE.wood[2],
  s: PALETTE.skin[3], h: PALETTE.brown[3], k: OUTLINE,
  e: PALETTE.grass[3], E: PALETTE.grass[2],
  4: PALETTE.stone[4], 3: PALETTE.stone[3], 2: PALETTE.stone[2], 1: PALETTE.stone[1],
};

// ---- the paintings of Paloma Daub. They hang a little crooked.
const KING_PAINTING_ROWS = [
  'lgggggggggG',
  'gcccccccccG',
  'gcccgrgcccG',
  'gcccgggcccG',
  'gccckskcccG',
  'gccchhhcccG',
  'gccwhhhwccG',
  'gcRRwhwRRcG',
  'gRRRRwRRRRG',
  'gRRRRwRRRRG',
  'GGGGGGGGGGd',
];
const SHEEP_PAINTING_ROWS = [
  'lgggggggggggggG',
  'glggggggggggGgG',
  'ggcccccccccccGG',
  'ggcgcgccccccrGG',
  'ggcgggcccccrrGG',
  'ggc111ccccccrGG',
  'gg1w1w1wwwcccGG',
  'gg11111wwwwwcGG',
  'ggc111wwwwwwwGG',
  'ggccwwwwwwwwwGG',
  'ggeewwwwwwwwwGG',
  'ggeeewwwwwwweGG',
  'ggeee1ee1e1eeGG',
  'ggEEEeeEEEeeeGG',
  'gGGGGGGGGGGGGGG',
  'GGGGGGGGGGGGGGd',
];

// Every column hangs a bit lower than the one before it.
function hangCrooked(layer, rows, left, top, columnsPerStep) {
  layer.outlined((part) => {
    const width = rows[0].length;
    for (let column = 0; column < width; column += 1) {
      const drop = Math.floor(column / columnsPerStep);
      rows.forEach((row, y) => {
        const color = ITEM_COLORS[row[column]];
        part.dot(left + column, top + y + drop, color);
      });
    }
  });
}

function hangPaintings(hall, count) {
  if (count >= 1) hangCrooked(hall, KING_PAINTING_ROWS, 93, 20, 4);
  if (count >= 2) hangCrooked(hall, SHEEP_PAINTING_ROWS, 124, 13, 6);
}

// ---- the mirrors of Count Valentin
const MIRROR_ROWS = [
  '....gg....',
  '..gglggg..',
  '.glccccgG.',
  '.gcccccbG.',
  'glccccwbbG',
  'gccccwwbbG',
  'gcccwwcbbG',
  'gccwwccbbG',
  'gcwwcccbbG',
  'gcwccccbbG',
  'gccccccbbG',
  'gccccccbbG',
  'gcccccwbbG',
  'gccccwcbbG',
  'gcccwccbbG',
  'gccccccbbG',
  'gccccccbbG',
  'gcccccbbbG',
  'gcccccbbbG',
  '.gcccbbbG.',
  '.gGccbbGG.',
  '..gGGGGG..',
  '..gG..gG..',
  '.ggG..ggG.',
];

function placeMirrors(hall, count) {
  if (count >= 1) hall.outlined((part) => part.map(MIRROR_ROWS, ITEM_COLORS, 15, 50));
  if (count >= 2) hall.outlined((part) => part.map(MIRROR_ROWS, ITEM_COLORS, 159, 50));
}

// ---- the empty armour of Sir Cedric
const ARMOUR_ROWS = [
  '.....rr....',
  '....rRr....',
  '...44332...',
  '..4443332..',
  '..4333322..',
  '..4kkkkk2..',
  '..4333322..',
  '...43332...',
  '....222....',
  '.444333322.',
  '44433333222',
  '43.44333.22',
  '43.43332.22',
  '33.43332.21',
  '43.ggggg.22',
  '33.43332.22',
  '...43332...',
  '...33.22...',
  '...43.32...',
  '...43.32...',
  '...33.22...',
  '...43.32...',
  '..443.332..',
];

function placeArmour(hall) {
  hall.outlined((part) => part.map(ARMOUR_ROWS, ITEM_COLORS, 93, 53));
}

// ---- the rack of Wendel, with the shields and spears that he does not have to hold any more
const SHIELD_RACK_ROWS = [
  '.4.........4.',
  '.43.......43.',
  '.43.......43.',
  '.nnnnnnnnnnn.',
  '.m.4444444.m.',
  '.m.4BBBwww.m.',
  '.m.4BBBwww.m.',
  '.m.4BBBwww.m.',
  '.m.4wwwBBB.m.',
  '.m.4wwwBBB.m.',
  '.m..wwwBB..m.',
  '.m...4BB...m.',
  '.nnnnnnnnnnn.',
  '.m.ggggggg.m.',
  '.m.gRRRRRG.m.',
  '.m.gRRgRRG.m.',
  '.m.gRgggRG.m.',
  '.m.gRRgRRG.m.',
  '.m.gRRRRRG.m.',
  '.m..gRRRG..m.',
  '.m...gGG...m.',
  '.nnnnnnnnnnn.',
  '.m.........m.',
  '.m.........m.',
  'mmm.......mmm',
];

function placeShieldRack(hall) {
  hall.outlined((part) => part.map(SHIELD_RACK_ROWS, ITEM_COLORS, 125, 51));
}

// ---- the shelf of Chancellor Quillby. Every new law is one more roll on it.
const LAW_SHELF = { left: 0, top: 65, width: 13, height: 17 };
const LAW_PLACES = [[1, 2], [4, 2], [7, 2], [10, 2], [1, 9], [4, 9], [7, 9], [10, 9]];
const FIRST_LAWS = 3; // the shelf comes with the ones that Quillby carried

function placeLawShelf(hall, count) {
  const { left, top, width, height } = LAW_SHELF;
  const { wood, plaster, brown, red } = PALETTE;
  const lawCount = Math.min(FIRST_LAWS + count, LAW_PLACES.length);
  const laws = LAW_PLACES.slice(0, lawCount);
  hall.outlined((part) => {
    part.rect(left, top, width, height, brown[0]);
    part.rect(left, top, width, 1, wood[4]);
    [7, 14].forEach((down) => {
      part.rect(left, top + down, width, 1, wood[4]);
      part.rect(left, top + down + 1, width, 1, wood[2]);
    });
    part.rect(left + width - 1, top, 1, height, wood[3]);
    laws.forEach(([x, down], i) => {
      const shorter = i % 3;
      part.rect(left + x, top + down + shorter, 2, 5 - shorter, plaster[4]);
      part.rect(left + x + 1, top + down + shorter, 1, 5 - shorter, plaster[2]);
      part.rect(left + x, top + down + 3, 2, 1, red[2]);
    });
  });
}

// ---- the door of Duchess Wilhelmina. It has a place for her hat, and later for a taller one.
const HAT_DOOR = { left: 195, width: 13, top: 41, floor: 73 };
const HAT_ROOM_TOPS = [29, 14]; // where the narrow part above the door ends

function placeDoor(hall, count) {
  const { left, width, top, floor } = HAT_DOOR;
  const { wood, warm } = PALETTE;
  const hatTop = HAT_ROOM_TOPS[Math.min(count, 2) - 1];
  const middle = left + Math.floor(width / 2);
  const halfAt = (y) => {
    if (y >= top + 2) return 4;
    if (y >= top) return 3;
    const share = (y - hatTop) / (top - hatTop);
    return Math.floor(share * 2.6);
  };
  hall.outlined((part) => {
    for (let y = hatTop - 2; y < floor; y += 1) {
      const outer = halfAt(Math.max(y + 1, hatTop)) + 2;
      part.rect(middle - outer, y, outer * 2 + 1, 1, warm[3]);
      part.rect(middle - outer, y, 1, 1, warm[4]);
    }
    for (let y = hatTop; y < floor; y += 1) {
      const half = halfAt(y);
      part.rect(middle - half, y, half * 2 + 1, 1, wood[2]);
      if (half >= 2) part.rect(middle - half + 1, y, 1, 1, wood[3]);
      if (half >= 3) part.rect(middle + 1, y, 1, 1, wood[1]);
    }
    [top + 5, floor - 7].forEach((y) => part.rect(middle - 4, y, 9, 2, PALETTE.stone[1]));
    part.rect(middle + 2, floor - 16, 2, 2, PALETTE.gold[3]);
  });
}

// Called while the hall is drawn, before it gets its pale colours.
function furnishHall(hall, things) {
  if (things.door >= 1) placeDoor(hall, things.door);
  hangPaintings(hall, things.paintings);
  placeMirrors(hall, things.mirrors);
  if (things.laws >= 1) placeLawShelf(hall, things.laws);
  if (things.armour >= 1) placeArmour(hall);
  if (things.shields >= 2) placeShieldRack(hall);
}
