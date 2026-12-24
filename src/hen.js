// Pip, the hen of Henny Penny. When a story lets her move in, she walks around in front of the king's steps and pecks.
// She is the same hen that Henny carries (ITEMS.hen), cut into a head and a body.
const HEN_SPRITE = { width: 20, height: 18, floor: 15 };
const HEN_ROAD = { from: 26, to: 64, y: 107 };
const HEN_HOP = { length: 3.2, height: 1.6, seconds: 0.24 };
const HEN_PECK_SECONDS = 0.3;
const HEN_REST_SECONDS = [1.6, 5];

function drawHen(side) {
  const { width, height, floor } = HEN_SPRITE;
  const layerOf = () => new PixelLayer(width, height);
  const whole = layerOf();
  ITEMS.hen(whole, width / 2 - 3 * side, floor - 3, side);
  // The head is what stands above the back, on the side where she looks.
  const headLeft = side > 0 ? width / 2 + 2 : 0;
  const neck = floor - 6;
  const head = layerOf();
  const body = layerOf();
  head.context.drawImage(whole.canvas, headLeft, 0, width / 2 - 1, neck, headLeft, 0, width / 2 - 1, neck);
  body.stamp(whole);
  body.context.clearRect(headLeft, 0, width / 2 - 1, neck);
  body.rect(width / 2 - 2, floor - 1, 1, 1, PALETTE.gold[2]);
  body.rect(width / 2 + 1, floor - 1, 1, 1, PALETTE.gold[2]);
  const finished = layerOf();
  finished.outlined((layer) => [body, head].forEach((piece) => layer.stamp(piece)));
  return splitDrawing(finished, [[body, 'body'], [head, 'head']], 'body');
}

class Hen {
  constructor() {
    this.sprites = { left: drawHen(-1), right: drawHen(1) };
    this.x = HEN_ROAD.from + 10;
    this.y = HEN_ROAD.y;
    this.side = 1;
    this.hopsLeft = 0;
    this.pecksLeft = 0;
    this.actionTime = 0;
    this.restLeft = 1;
    this.feeling = CALM; // what a happening does to her, see motion.js
  }

  // One thing after another: rest, then a few pecks or a few hops.
  update(delta) {
    if (this.hopsLeft > 0) this.hop(delta);
    else if (this.pecksLeft > 0) this.peck(delta);
    else this.rest(delta);
  }

  rest(delta) {
    this.restLeft -= delta;
    if (this.restLeft > 0) return;
    this.restLeft = randomBetween(...HEN_REST_SECONDS);
    this.actionTime = 0;
    if (Math.random() < 0.5) {
      this.pecksLeft = Math.floor(randomBetween(2, 5));
      return;
    }
    this.hopsLeft = Math.floor(randomBetween(2, 6));
    const isAtEnd = this.x > HEN_ROAD.to - 14 || this.x < HEN_ROAD.from + 14;
    if (isAtEnd) this.side = this.x > (HEN_ROAD.from + HEN_ROAD.to) / 2 ? -1 : 1;
    else if (Math.random() < 0.4) this.side = -this.side;
    if (Math.random() < 0.3) sound.play('cluck', { volume: 0.12 });
  }

  hop(delta) {
    const { length, seconds } = HEN_HOP;
    this.actionTime += delta;
    this.x = clamp(this.x + (this.side * length * delta) / seconds, HEN_ROAD.from, HEN_ROAD.to);
    if (this.actionTime < seconds) return;
    this.actionTime -= seconds;
    this.hopsLeft -= 1;
  }

  peck(delta) {
    this.actionTime += delta;
    if (this.actionTime < HEN_PECK_SECONDS) return;
    this.actionTime -= HEN_PECK_SECONDS;
    this.pecksLeft -= 1;
  }

  draw(painter, levels, { dim = 0 } = {}) {
    const sprite = this.side > 0 ? this.sprites.right : this.sprites.left;
    if (this.feeling.isAway) return;
    const lift = (this.hopsLeft > 0 ? HEN_HOP.height * arch(this.actionTime / HEN_HOP.seconds) : 0) + this.feeling.lift;
    const down = this.pecksLeft > 0 ? smooth(arch(this.actionTime / HEN_PECK_SECONDS)) : 0;
    const left = this.x - HEN_SPRITE.width / 2;
    const top = this.y - HEN_SPRITE.floor - lift;
    drawShadow(painter, this.x, this.y - 1, 5 - lift * 0.5, 0.28);
    stampShaded(painter, sprite.body, left, top, dim);
    stampShaded(painter, sprite.head, left + this.side * down * 1.5, top + down * 4, dim);
  }
}
