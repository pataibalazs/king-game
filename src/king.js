// The seated king (32 pixels tall) in two parts, so that he can nod and shake his head.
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
function kingSprite(pose, goldLevel) {
  const key = `${goldLevel},${pose.headX},${pose.headY},${pose.eyesClosed}`;
  if (!kingSprites.has(key)) {
    const sprite = drawKingFor(goldLevel, pose);
    kingSprites.set(key, sprite);
  }
  return kingSprites.get(key);
}

class King {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.time = 0;
    this.gesture = null; // 'nod' | 'shake'
    this.gestureTime = 0;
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
    if (this.gestureTime > 0.9) this.gesture = null;
  }

  pose() {
    const eyesClosed = this.time % 8 < 0.14;
    const swing = Math.floor(this.gestureTime / 0.15) % 2;
    if (this.gesture === 'nod') return { headX: 0, headY: swing === 0 ? 2 : 0, eyesClosed: swing === 0 };
    if (this.gesture === 'shake') return { headX: swing === 0 ? -1 : 1, headY: 0, eyesClosed: true };
    return { headX: 0, headY: 0, eyesClosed };
  }

  draw(layer, levels) {
    const pose = this.pose();
    const sprite = kingSprite(pose, levels.gold);
    layer.stamp(sprite, this.x - 12, this.y - 38);
  }
}
