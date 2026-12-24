// The hats of Hattie Brimble. One sits on top of the king's crown and moves with his head; the king stays as he is.
const HAT_COLORS = {
  n: PALETTE.gold[3], N: PALETTE.gold[2], y: PALETTE.gold[4],
  r: PALETTE.red[3], R: PALETTE.red[2], q: PALETTE.red[1],
  b: PALETTE.blue[3], B: PALETTE.blue[2], c: PALETTE.blue[4],
  e: PALETTE.green[3], E: PALETTE.green[2], m: PALETTE.green[1],
  p: PALETTE.pink[3], P: PALETTE.pink[2],
  u: PALETTE.purple[3], U: PALETTE.purple[2],
  j: PALETTE.black[2], J: PALETTE.black[1],
  w: '#ffffff', W: PALETTE.white[2],
};
// The first one is the hat that she made for the king. The others take turns after the day of the swapped hats.
const ROYAL_HATS = [
  ['.....pp......', '...nnpwpN....', '...nnnppN....', '...rrrrrR....', '.nnnnnnnnnnN.'],
  ['...........w.', '.......bbbwww', '.....bbccb.w.', '....bccbbb...', '....bbbbcB...', '....wwwwwW...'],
  ['....jjjjJ....', '....jjjjJ....', '....jjjjJ....', '....rrrrR....', '..jjjjjjjjJ..'],
  ['.y.......y...', '..rr...ee....', '.rrrr.eeeE...', '..rrRueeEE...', '...rruueE....', '...nnnnnN....'],
  ['...ww.www....', '..wwwwwwwW...', '..wwwwwwwW...', '...wwwwwW....', '...WWWWWW....'],
  ['.........r...', '....eeeErr...', '...eeeeEr....', '...mmmmmm....', '.eeeeeeeeeEE.'],
  ['......u......', '.....uu......', '.....uyU.....', '....uuuU.....', '....uyuuU....', '..uuuuuuuUU..'],
];
const HAT_LAYER = { width: 24, height: 24, crownTop: 14 }; // the hat ends one square under the tips of the crown
const HAT_LEFT = 5;
const HAT_BEAM = { x: 12, half: KING_BEAM.half, strength: LIGHT.king, hasRim: false };

const royalHatSprites = new Map();
function royalHatSprite(index) {
  if (!royalHatSprites.has(index)) {
    const rows = ROYAL_HATS[index];
    const layer = new PixelLayer(HAT_LAYER.width, HAT_LAYER.height);
    const top = HAT_LAYER.crownTop - rows.length + 1;
    layer.outlined((part) => part.map(rows, HAT_COLORS, HAT_LEFT, top));
    royalHatSprites.set(index, layer);
  }
  return royalHatSprites.get(index);
}

class RoyalHat {
  constructor(index) {
    this.sprite = royalHatSprite(index);
  }

  // left and top are the corner of the king's head, see King.draw(). A small crown is two squares lower.
  draw(stamp, left, top, goldLevel, isLit) {
    const crownTop = goldLevel <= 1 ? 8 : 6;
    const sprite = isLit ? litLayer(this.sprite, HAT_BEAM) : this.sprite;
    stamp(sprite, left, top + crownTop - HAT_LAYER.crownTop);
  }
}

// yesCount: how often Hattie got a yes. After the third one the king wears another hat every day.
function royalHatFor(yesCount, day) {
  if (yesCount < 2) return null;
  const index = yesCount === 2 ? 0 : day % ROYAL_HATS.length;
  return new RoyalHat(index);
}
