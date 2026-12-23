// Coins, logs, loaves and people fly between a visitor and the amounts on the left edge. Every landing moves the number,
// so what is seen, what is heard and what is counted belong together. They are the same drawings as the icons there.
const TOKEN_BOX = 24; // dots of an icon; motion.css says how large they are shown
const TOKEN_WIDTH = 9; // squares, as in motion.css
const TOKEN_SIZE_AT_COUNTER = 0.66;
const MOST_TOKENS = 8; // for one change; bigger changes are shared between these
const TOKEN_GAP = 0.085; // seconds between two of a row
const FIRST_TOKEN = 0.45; // seconds after the answer, when the seal is down
const FLIGHT_SECONDS = [0.62, 0.74];
const CHANGE_DELAY = 0.42; // the second kind of goods starts a bit later
const ARCH_HEIGHT = [16, 27];
const SPIN_SPEED = 15; // drawings of a turning coin per second
const FAR_AWAY = { size: 0.3, near: 0.4 }; // how large something looks that comes from outside, and on which part of its way it has grown
const SWING = { speed: 11, angle: 16 }; // the others rock from side to side, in degrees
const SPARK_SECONDS = 0.32;
const COIN_TURN = [1, 0.72, 0.2, 0.72]; // how wide the coin looks while it turns
const SPARK_FRAMES = [
  ['..w..', '..w..', 'wwwww', '..w..', '..w..'],
  ['.....l.....', '.....l.....', '..w..w..w..', '...w...w...', '...........', 'llw.....wll', '...........', '...w...w...', '..w..w..w..', '.....l.....', '.....l.....'],
  ['......l......', '.............', '..l.......l..', '.............', '.............', '.............', 'l...........l', '.............', '.............', '.............', '..l.......l..', '.............', '......l......'],
];

function squeezed(layer, share) {
  const narrow = new PixelLayer(layer.width, layer.height);
  const width = Math.max(2, Math.round((layer.width * share) / 2) * 2);
  narrow.context.imageSmoothingEnabled = false;
  narrow.context.drawImage(layer.canvas, (layer.width - width) / 2, 0, width, layer.height);
  return narrow;
}

function drawSparkFrame(rows) {
  const layer = new PixelLayer(rows[0].length, rows.length);
  layer.map(rows, { w: '#ffffff', l: PALETTE.gold[4] }, 0, 0);
  return layer;
}

function tokenFrames(kind) {
  if (kind === 'spark') return SPARK_FRAMES.map(drawSparkFrame);
  const icon = drawIcon(kind);
  return kind === 'gold' ? COIN_TURN.map((share) => squeezed(icon, share)) : [icon];
}

// All drawings of one kind next to each other, as a picture for the page.
function tokenStrip(kind) {
  const frames = tokenFrames(kind);
  const strip = new PixelLayer(TOKEN_BOX * frames.length, TOKEN_BOX);
  frames.forEach((frame, i) => {
    const left = Math.floor((TOKEN_BOX - frame.width) / 2);
    strip.stamp(frame, i * TOKEN_BOX + left, Math.floor((TOKEN_BOX - frame.height) / 2));
  });
  return { picture: `url(${strip.canvas.toDataURL()})`, count: frames.length };
}

// Splits a number into whole shares: 10 for 8 tokens is 1, 1, 1, 2, 1, 1, 1, 2.
function sharesOf(total, count) {
  const upTo = (i) => Math.round((total * i) / count);
  return Array.from({ length: count }, (_, i) => upTo(i + 1) - upTo(i));
}

class GoodsFlight {
  constructor(root, stockBar) {
    this.root = root; // lies over the whole stage
    this.stockBar = stockBar;
    this.strips = Object.fromEntries([...STOCK_ITEMS.map(({ key }) => key), 'spark'].map((kind) => [kind, tokenStrip(kind)]));
    this.flying = [];
    this.sparks = [];
  }

  get isBusy() {
    return this.flying.length > 0;
  }

  // changes: [{ key, difference }]. Gains fly from the hands to the numbers, losses from the numbers to the hands.
  // What comes from afar is small at first.
  carry(changes, hands, isFromAfar = false) {
    if (wantsLessMotion.matches) {
      changes.forEach(({ key, difference }) => this.showAtOnce(key, difference));
      return;
    }
    const place = { x: hands.x, y: hands.y + CEILING_HEIGHT };
    changes.forEach(({ key, difference }, row) => this.launchRow(key, difference, place, FIRST_TOKEN + row * CHANGE_DELAY, isFromAfar));
  }

  showAtOnce(key, difference) {
    this.stockBar.move(key, difference);
    this.stockBar.showBadge(key, difference);
    sound.goods(key, 0, 1, difference > 0, 0);
  }

  launchRow(key, difference, hands, delay, isFromAfar) {
    const isGain = difference > 0;
    const count = Math.min(Math.abs(difference), MOST_TOKENS);
    const counter = this.placeOf(this.stockBar.iconOf(key));
    sharesOf(difference, count).forEach((share, index) => {
      const scatter = { x: randomBetween(-3, 3), y: randomBetween(-3, 3) };
      const spot = { x: hands.x + scatter.x, y: hands.y + scatter.y };
      this.flying.push({
        key, share, index, count, isGain, difference, isFromAfar,
        from: isGain ? spot : counter,
        to: isGain ? counter : spot,
        height: randomBetween(...ARCH_HEIGHT),
        length: randomBetween(...FLIGHT_SECONDS),
        time: -(delay + index * TOKEN_GAP),
        element: null,
      });
    });
  }

  // The middle of a part of the page, in squares of the stage.
  placeOf(element) {
    const stage = this.root.getBoundingClientRect();
    const box = element.getBoundingClientRect();
    const square = stage.width / VIEW.width;
    return { x: (box.left + box.width / 2 - stage.left) / square, y: (box.top + box.height / 2 - stage.top) / square };
  }

  createElement(kind) {
    const element = document.createElement('i');
    const { picture, count } = this.strips[kind];
    element.className = 'token';
    element.style.backgroundImage = picture;
    element.style.backgroundSize = `${count * 100}% 100%`;
    this.root.append(element);
    return element;
  }

  // frame: which drawing of the strip, angle in degrees.
  move(element, { x, y, frame = 0, count = 1, angle = 0, scale = 1 }) {
    const square = this.root.clientWidth / VIEW.width;
    const left = (x - TOKEN_WIDTH / 2) * square;
    const top = (y - TOKEN_WIDTH / 2) * square;
    element.style.transform = `translate3d(${left.toFixed(2)}px, ${top.toFixed(2)}px, 0) rotate(${angle.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
    element.style.backgroundPosition = count > 1 ? `${(frame / (count - 1)) * 100}% 0` : '0 0';
  }

  update(delta) {
    this.flying.forEach((token) => this.fly(token, delta));
    this.flying = this.flying.filter((token) => token.time < token.length);
    this.sparks.forEach((spark) => {
      spark.time += delta;
      const frame = Math.min(SPARK_FRAMES.length - 1, Math.floor((spark.time / SPARK_SECONDS) * SPARK_FRAMES.length));
      if (spark.time >= SPARK_SECONDS) spark.element.remove();
      else this.move(spark.element, { x: spark.x, y: spark.y, frame, count: SPARK_FRAMES.length });
    });
    this.sparks = this.sparks.filter((spark) => spark.time < SPARK_SECONDS);
  }

  fly(token, delta) {
    token.time += delta;
    if (token.time < 0) return;
    if (!token.element) this.start(token);
    if (token.time >= token.length) {
      this.land(token);
      return;
    }
    const share = token.time / token.length;
    // Gains gather speed towards the number, losses are caught softly.
    const way = token.isGain ? share * (0.45 + 0.55 * share) : slowDown(share) * 0.6 + share * 0.4;
    const x = token.from.x + (token.to.x - token.from.x) * way;
    const y = token.from.y + (token.to.y - token.from.y) * way - token.height * arch(way);
    const { count } = this.strips[token.key];
    const frame = Math.floor(token.time * SPIN_SPEED + token.index) % count;
    const angle = token.key === 'gold' ? 0 : SWING.angle * Math.sin(token.time * SWING.speed + token.index);
    const distanceToCounter = token.isGain ? way : 1 - way;
    const farAway = token.isFromAfar ? 1 - slowDown(shareOf(share, 0, FAR_AWAY.near)) : 0;
    const scale = (1 + (TOKEN_SIZE_AT_COUNTER - 1) * distanceToCounter) * (1 + (FAR_AWAY.size - 1) * farAway);
    this.move(token.element, { x, y, frame, count, angle, scale });
  }

  start(token) {
    const { key, index, count, isGain, share, length } = token;
    token.element = this.createElement(key);
    sound.throw(index - 3);
    if (!isGain) {
      this.stockBar.move(key, share);
      if (index === 0) this.stockBar.showBadge(key, token.difference);
    }
    sound.goods(key, index, count, isGain, isGain ? length - token.time : 0);
  }

  land(token) {
    const { key, index, isGain, share, to } = token;
    token.element.remove();
    const spark = { x: to.x, y: to.y, time: 0, element: this.createElement('spark') };
    this.sparks.push(spark);
    this.move(spark.element, { x: spark.x, y: spark.y, count: SPARK_FRAMES.length });
    if (!isGain) return;
    this.stockBar.move(key, share);
    if (index === 0) this.stockBar.showBadge(key, token.difference);
  }

  // Lets everything land now, for example before the day is added up.
  finish() {
    this.flying.forEach((token) => {
      const hasCounted = token.isGain ? false : token.element !== null;
      if (!hasCounted) this.stockBar.move(token.key, token.share);
      token.element?.remove();
    });
    this.flying = [];
  }
}
