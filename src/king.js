// The seated king (32 pixels tall) in two parts, so that he can nod, shake his head and breathe.
const KING_ROWS = [
  '....g...g...g.....', '....gg.ggg.gg.....', '....lgggggggG.....', '....gBggRggBG.....', '....ggggggggG.....', '...HHhSSSSSSs.....',
  '...HHhSjjSSjj.....', '...HssSSESSES.....', '...HssSSESSES.....', '...HhhSSSnnSS.....', '...HHHHHHHHHHh....', '....HHHHHrrHHh....',
  '....hHHHHHHHHh....', '..WWWhHHHHHHhWW...', '.WWkWWhHHHHhWkWw..', '.QPWWWWhHHhWWWwp..', '.QPPPPPCChCCPPpp..', '.QPPPPPCCCCCPPpp..',
  '.QPpPPPCCCCCPpPp..', '.QPpPPPCCCCCPpPp..', '.WWpbbbbbggbbpWWw.', '.SSPPPPPCCCCCPpSS.', '..SPQPPPPCCCCCPpS.', '...PQPPPPCCCCCPPp.',
  '...PQPPPPpCCCCPPp.', '....PQPPPpCCCCPPp.', '....PQPPPpCCCCPPp.', '....PQPPPpCCCCPPp.', '....WWWWWWWWWWWWw.', '....WkWWWkWWWkWWw.',
  '.....KKKK..KKKKK..', '.....KKKKK.KKKKKK.',
];
const KING_HEAD_ROW_COUNT = 13;

function kingColors() {
  const robe = PALETTE.red;
  const beard = PALETTE.brown;
  const skin = PALETTE.skin;
  const gold = PALETTE.gold;
  return {
    g: gold[3], G: gold[2], l: gold[4], B: PALETTE.blue[3], R: PALETTE.red[3],
    H: beard[3], h: beard[2], j: beard[1], S: skin[3], s: skin[2], n: skin[1], E: OUTLINE, r: PALETTE.red[1],
    W: '#ffffff', w: PALETTE.white[2], k: PALETTE.black[1], P: robe[2], Q: robe[3], p: robe[1], C: PALETTE.white[3],
    b: PALETTE.brown[1], K: PALETTE.brown[2],
  };
}

const kingSprites = new Map();
function kingSprite(eyesClosed, goldLevel) {
  const key = `${goldLevel},${eyesClosed}`;
  if (!kingSprites.has(key)) kingSprites.set(key, drawKingFor(goldLevel, eyesClosed));
  return kingSprites.get(key);
}

const GESTURE_SECONDS = 1.05;
const GESTURE_SWINGS = 3; // three nods, or three times left and right
const NOD_DEPTH = 2.4; // squares
const SHAKE_WIDTH = 1.5;
const GESTURE_DELAY = 0.1; // seconds, the king answers when his seal comes down
const BREATH_SECONDS = 4.6;
const BREATH_DEPTH = 0.35;

// What he wears on his head when somebody has taken the crown, see court/villains.js.
const KING_CROWN = { change: (sprite) => sprite };

class King {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.time = 0;
    this.gesture = null; // 'nod' | 'shake'
    this.gestureTime = 0;
    this.hat = null;
    this.feeling = CALM; // what a happening does to him, see motion.js
  }

  nod() {
    this.gesture = 'nod';
    this.gestureTime = 0;
  }

  shakeHead() {
    this.gesture = 'shake';
    this.gestureTime = 0;
  }

  update(delta) {
    this.time += delta;
    this.gestureTime += delta;
    if (this.gestureTime > GESTURE_DELAY + GESTURE_SECONDS) this.gesture = null;
  }

  // Where the head is compared with its resting place, in squares. Every swing is a bit smaller than the one before.
  pose() {
    const breath = wantsLessMotion.matches ? 0 : BREATH_DEPTH * smooth(arch((this.time / BREATH_SECONDS) % 1));
    const resting = { headX: 0, headY: breath, eyesClosed: this.time % 8 < 0.14 };
    const share = shareOf(this.gestureTime, GESTURE_DELAY, GESTURE_SECONDS);
    if (!this.gesture || share === 0 || share === 1) return resting;
    const strength = 1 - share * 0.6;
    const swing = Math.sin(share * GESTURE_SWINGS * Math.PI) ** 2;
    if (this.gesture === 'nod') return { headX: 0, headY: breath + NOD_DEPTH * strength * swing, eyesClosed: swing > 0.5 };
    const headX = SHAKE_WIDTH * strength * Math.sin(share * GESTURE_SWINGS * 2 * Math.PI);
    return { headX, headY: breath, eyesClosed: share < 0.85 };
  }

  // "stamp" places a layer inside the king's corner, see Game.drawKingCorner.
  draw(stamp, levels, isLit = false) {
    const { feeling } = this;
    if (feeling.isAway) return;
    const { headX, headY, eyesClosed } = this.pose();
    const plain = feeling.sprite ?? KING_CROWN.change(kingSprite(eyesClosed || feeling.eyesClosed, levels.gold)); // a slipped crown, see life/dreams.js
    const sprite = isLit ? litParts(plain, KING_FIGURE_BEAM) : plain;
    const left = this.x - 12;
    const top = this.y - 38 - feeling.lift;
    const headLeft = left + headX + feeling.headX;
    const headTop = top + headY + feeling.sink + feeling.headDrop;
    stamp(sprite.body, left, top + feeling.sink);
    stamp(sprite.head, headLeft, headTop);
    this.hat?.draw(stamp, headLeft, headTop, levels.gold, isLit); // see lasting/hats.js
  }
}
