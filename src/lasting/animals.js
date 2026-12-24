// The animals that live near the throne. They keep still: a sleeping one only opens an eye now and then.
const RESIDENT_COLORS = {
  4: '#ffffff', 3: PALETTE.white[3], 2: PALETTE.white[2], 1: PALETTE.white[1],
  y: PALETTE.gold[4], a: PALETTE.gold[4], n: PALETTE.gold[3], N: PALETTE.gold[2], G: PALETTE.gold[1],
  b: PALETTE.blue[3], B: PALETTE.blue[2], c: PALETTE.blue[4],
  o: PALETTE.orange[3], O: PALETTE.orange[2],
  r: PALETTE.red[3], R: PALETTE.red[2],
  u: PALETTE.purple[3], U: PALETTE.purple[2], V: PALETTE.purple[1],
  p: PALETTE.pink[3], k: OUTLINE,
  m: PALETTE.wood[2], M: PALETTE.wood[1], w: PALETTE.wood[3], l: PALETTE.wood[4],
};
const mirrorRows = (rows) => rows.map((row) => [...row].reverse().join(''));
const EYE_REST = { every: 23, length: 1.1 }; // seconds

// In the rows X is an eye. "lid" is the colour of a closed one.
function drawResident(rows, lid) {
  const width = rows[0].length + 2;
  const height = rows.length + 2;
  const drawWith = (eyeColor) => {
    const layer = new PixelLayer(width, height);
    layer.outlined((part) => part.map(rows, { ...RESIDENT_COLORS, X: eyeColor }, 1, 1));
    return layer;
  };
  return { open: drawWith(OUTLINE), closed: drawWith(lid) };
}

class Resident {
  // x is the middle and y the floor. isSleeping: the eyes are closed and open now and then, otherwise the other way round.
  // guestId: who brought it. bedRows: what stays there while the animal is away.
  constructor({ rows, lid, x, y, guestId, bedRows = null, isSleeping = false, hasShadow = true, start = 0 }) {
    this.sprites = drawResident(rows, lid);
    this.bed = bedRows ? drawResident(bedRows, lid).open : null;
    this.guestId = guestId;
    this.isAway = false; // it is in the queue itself, so it cannot lie here too
    this.x = x;
    this.y = y;
    this.isSleeping = isSleeping;
    this.hasShadow = hasShadow;
    this.time = start;
  }

  update(delta) {
    this.time += delta;
  }

  get hasOpenEyes() {
    const moment = this.time % EYE_REST.every;
    if (this.isSleeping) return moment > EYE_REST.every - EYE_REST.length;
    return moment > BLINK_LENGTH;
  }

  get sprite() {
    if (this.isAway) return this.bed;
    return this.hasOpenEyes ? this.sprites.open : this.sprites.closed;
  }

  draw(painter, levels, { dim = 0 } = {}) {
    const { sprite } = this;
    if (!sprite) return;
    const left = this.x - Math.floor(sprite.width / 2);
    const top = this.y - sprite.height + 1;
    if (this.hasShadow) drawShadow(painter, this.x, this.y - 1, sprite.width / 2 - 1, 0.28);
    stampShaded(painter, sprite, left, top, dim);
  }
}

// ---- Sir Honk, the goose of Gwen, guards the door. Later he wears his medal.
const GOOSE_ROWS = [
  '......444...',
  '......4X4oo.',
  '......444O..',
  '......44....',
  '......44....',
  '......44....',
  '2.....44....',
  '44...4444...',
  '4444444444..',
  '.444444444..',
  '.2442224442.',
  '..222244422.',
  '...2222222..',
  '....o..o....',
  '....oo.oo...',
];
const GOOSE_MEDAL_ROWS = { 5: '......rr....', 6: '2.....rrr...', 7: '44...44nn...', 8: '4444444nn4..' };

// ---- Button, first a small puppy, then a bigger one with a collar
const SLEEPING_PUPPY_ROWS = [
  '......nnnnnnn...',
  '.....GnaaannnG..',
  '....GGnnnnnnnGG.',
  '..nnGGXXnnnXXGG.',
  '.nnnGGn44k44nGG.',
  'nnnnnG4444444G..',
  'Nnnnnn.44444....',
  '.NNnnn444n444...',
];
const SLEEPING_DOG_ROWS = [
  '..........nnnnnnn...',
  '.........GnaaannnG..',
  '........GGnnnnnnnGG.',
  '...nnnnnGGnnnnnnnGG.',
  '..naaannGGXXnnnXXGG.',
  '.nnannnnGGn44k44nGG.',
  '.nnnnnnnnG4444444G..',
  'nnnnnnnnnnr44444r...',
  'NNnnnnnnnnrrryrrr...',
  '.NNNnnnn4444n4444...',
];

const HEN_ROAD_BESIDE_DOG = 44; // where Pip's way begins when a dog lies there

// ---- Duchess Snowpuff on her silk cushion, later in her own bed
const SLEEPING_CAT_ROWS = [
  '.....3333..4....4.',
  '...33444432p4..4p.',
  '..3444444324444442',
  '.34444444324X44X42',
  '3344444443244pp442',
  '233444444334444444',
  '223333333322444433',
  '.2223333333333333.',
];
const CUSHION_ROWS = [
  'n.uuuuuuuuuuuuuuuu.n',
  '.nuUUUUUUUUUUUUUUun.',
  '..UUUUUUUUUUUUUUUV..',
  'n.VVVVVVVVVVVVVVVV.n',
];
const BED_ROWS = [
  'luuuuuuuuuuuuuuuuuul',
  'lUUUUUUUUUUUUUUUUUUl',
  'llllllllllllllllllll',
  'wwwwwwwwwwwwwwwwwwwm',
  'mmmmmmmmmmmmmmmmmmmm',
  'ww................wm',
];
const BED_POST_ROWS = ['.n..', 'll..', 'lw..', 'lw..'];

// Puts the cat on top of what she lies on.
function catRowsOn(lowerRows, isBed, sleepingRows = SLEEPING_CAT_ROWS) {
  const catRows = sleepingRows.map((row) => `..${row}`.padEnd(lowerRows[0].length, '.'));
  if (!isBed) return [...catRows, ...lowerRows];
  const firstPostRow = catRows.length - BED_POST_ROWS.length;
  const withPost = catRows.map((row, i) => {
    const post = BED_POST_ROWS[i - firstPostRow];
    if (!post) return row;
    const letters = [...row].map((letter, column) => (post[column] && post[column] !== '.' ? post[column] : letter));
    return letters.join('');
  });
  return [...withPost, ...lowerRows];
}

// ---- the chicks of Pip walk behind her, one after the other
const CHICK_ROWS = ['.aa..', '.aXo.', 'aaa..', 'nnn..', '.o...'];
const CHICK = { gap: 7, step: 5, speed: 9, hop: 1, hopSeconds: 0.24 };

class Chick {
  constructor(hen, index) {
    const mirrored = mirrorRows(CHICK_ROWS);
    this.hen = hen;
    this.distance = CHICK.gap + index * CHICK.step;
    this.sprites = { right: drawResident(CHICK_ROWS, OUTLINE), left: drawResident(mirrored, OUTLINE) };
    this.x = hen.x - hen.side * this.distance;
    this.y = hen.y - 1 + index;
    this.side = hen.side;
    this.walkTime = 0;
  }

  update(delta) {
    const wanted = this.hen.x - this.hen.side * this.distance;
    const way = wanted - this.x;
    const longest = CHICK.speed * delta;
    const isThere = Math.abs(way) < 0.3;
    this.walkTime = isThere ? 0 : this.walkTime + delta;
    if (isThere) {
      this.side = this.hen.side;
      return;
    }
    this.side = Math.sign(way);
    this.x += clamp(way, -longest, longest);
  }

  draw(painter, levels, { dim = 0 } = {}) {
    const sprite = this.side > 0 ? this.sprites.right.open : this.sprites.left.open;
    const hopShare = (this.walkTime / CHICK.hopSeconds) % 1;
    const lift = CHICK.hop * arch(hopShare);
    drawShadow(painter, this.x, this.y - 1, 2.5, 0.2);
    stampShaded(painter, sprite, this.x - 3, this.y - sprite.height + 1 - lift, dim);
  }
}

// Everybody who lives in the hall because of what the king said yes to.
function residentsFor(things, hen) {
  const residents = [];
  if (things.goose >= 1) {
    const medalRows = things.goose >= 2 ? GOOSE_MEDAL_ROWS : {};
    const rightRows = Object.assign([...GOOSE_ROWS], medalRows);
    const rows = mirrorRows(rightRows);
    residents.push(new Resident({ rows, lid: RESIDENT_COLORS[2], guestId: KEEPSAKE_GIVERS.goose, x: 201, y: 111, start: 3 }));
  }
  if (things.puppy >= 1) {
    const rows = things.puppy >= 2 ? SLEEPING_DOG_ROWS : SLEEPING_PUPPY_ROWS;
    const guestId = KEEPSAKE_GIVERS.puppy;
    residents.push(new Resident({ rows, lid: RESIDENT_COLORS.G, guestId, x: 31, y: 101, isSleeping: true, start: 8 }));
  }
  if (things.cat >= 1) {
    const isBed = things.cat >= 2;
    const lowerRows = isBed ? BED_ROWS : CUSHION_ROWS;
    const nobody = SLEEPING_CAT_ROWS.map(() => '');
    const rows = catRowsOn(lowerRows, isBed);
    const bedRows = catRowsOn(lowerRows, isBed, nobody);
    const guestId = KEEPSAKE_GIVERS.cat;
    residents.push(new Resident({ rows, bedRows, lid: PALETTE.white[0], guestId, x: 100, y: 105, isSleeping: true }));
  }
  if (things.hen >= 2 && hen) residents.push(new Chick(hen, 0), new Chick(hen, 1));
  return residents;
}
