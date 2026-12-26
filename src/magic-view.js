// The magic of Fungilina and Doc Tremor: for a few guests the whole hall looks strange. The game goes on as always, only a
// second canvas over the hall shows its picture bent and coloured. Everything moves slowly and nothing flashes. Whoever
// wants less motion sees one still, strange picture.
const MAGIC_SIZE = { width: 676, height: 380 };
const MAGIC_FRAME = 1 / 25; // seconds
const MAGIC_STRIP = 2; // rows or columns that move together
const MAGIC_FADE = 0.8; // seconds
const MAGIC_STILL_MOMENT = 2; // seconds
const MAGIC_STATES = ['arriving', 'asking', 'reacting']; // in the evening the king is himself again

// Waves in the rows. What leaves on one side comes in on the other.
function drawFunkyWaves(context, picture, time) {
  const { width, height } = MAGIC_SIZE;
  for (let y = 0; y < height; y += MAGIC_STRIP) {
    const shift = Math.round(Math.sin(y / 26 + time * 1.8) * 11);
    const gapStart = shift > 0 ? shift - width : shift + width;
    context.drawImage(picture, 0, y, width, MAGIC_STRIP, shift, y, width, MAGIC_STRIP);
    if (shift !== 0) context.drawImage(picture, 0, y, width, MAGIC_STRIP, gapStart, y, width, MAGIC_STRIP);
  }
}

// How much of the three colours goes into each other when they are turned by an angle.
function colorTurnAt(y, time) {
  const angle = time * 1.1 + Math.sin(y / 70 + time * 0.6) * 1.6;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle) * 0.577;
  const share = (1 - cos) / 3;
  return { same: cos + share, next: share - sin, last: share + sin };
}

function turnColors(context, time) {
  const { width, height } = MAGIC_SIZE;
  const image = context.getImageData(0, 0, width, height);
  const { data } = image;
  const brighter = (value) => (value - 90) * 1.5 + 100;
  for (let y = 0; y < height; y += 1) {
    const { same, next, last } = colorTurnAt(y, time);
    const start = y * width * 4;
    const end = start + width * 4;
    for (let i = start; i < end; i += 4) {
      const red = brighter(data[i]);
      const green = brighter(data[i + 1]);
      const blue = brighter(data[i + 2]);
      data[i] = red * same + green * next + blue * last;
      data[i + 1] = red * last + green * same + blue * next;
      data[i + 2] = red * next + green * last + blue * same;
    }
  }
  context.putImageData(image, 0, 0);
}

// The strips are copied on the graphics card. Only "own" is kept by the computer itself, where the colours can be counted: a picture
// goes there once and comes back once. Strip by strip that would nearly stop the game.
const MAGIC_EFFECTS = {
  funky(context, picture, time, { spare, own }) {
    drawFunkyWaves(spare.getContext('2d'), picture, time);
    const counted = own.getContext('2d');
    counted.drawImage(spare, 0, 0);
    turnColors(counted, time);
    context.drawImage(own, 0, 0);
  },
  // The castle is made of jelly: rows and columns swing against each other, and the floor tips to and fro.
  quake(context, picture, time, { spare }) {
    const { width, height } = MAGIC_SIZE;
    const between = spare.getContext('2d');
    for (let y = 0; y < height; y += MAGIC_STRIP) {
      const shift = Math.sin(y / 30 + time * 3.4) * 15 + Math.sin(y / 11 - time * 2.3) * 4;
      between.drawImage(picture, 0, y, width, MAGIC_STRIP, Math.round(shift) - 20, y, width + 40, MAGIC_STRIP);
    }
    context.save();
    context.translate(width / 2, height / 2);
    context.rotate(Math.sin(time * 1.3) * 0.045);
    context.scale(1.14, 1.14);
    context.translate(-width / 2, -height / 2);
    for (let x = 0; x < width; x += MAGIC_STRIP) {
      const shift = Math.sin(x / 38 + time * 3) * 20;
      context.drawImage(spare, x, 0, MAGIC_STRIP, height, x, Math.round(shift) - 20, MAGIC_STRIP + 1, height + 40);
    }
    context.restore();
  },
};

class MagicView {
  constructor(canvas, room) {
    const { width, height } = MAGIC_SIZE;
    const newCanvas = () => Object.assign(document.createElement('canvas'), { width, height });
    Object.assign(canvas, { width, height });
    this.canvas = canvas;
    this.room = room;
    this.context = canvas.getContext('2d');
    this.small = newCanvas();
    this.spare = newCanvas();
    this.own = newCanvas();
    this.own.getContext('2d', { willReadFrequently: true });
    this.effect = null;
    this.strength = 0;
    this.time = 0;
    this.untilFrame = 0;
  }

  // wanted: the name of an effect, or null when everything is as usual
  update(delta, wanted) {
    if (wanted && this.strength === 0) Object.assign(this, { effect: wanted, time: 0, untilFrame: 0 });
    const isOn = wanted !== null && wanted === this.effect; // another magic waits until this one has faded
    const step = delta / MAGIC_FADE;
    this.strength = clamp(this.strength + (isOn ? step : -step), 0, 1);
    this.time += delta;
    this.untilFrame -= delta;
    this.canvas.hidden = this.strength === 0;
    if (this.canvas.hidden) return;
    this.canvas.style.opacity = smooth(this.strength);
    if (this.untilFrame > 0) return;
    this.untilFrame = MAGIC_FRAME;
    this.draw();
  }

  draw() {
    const { width, height } = MAGIC_SIZE;
    const time = wantsLessMotion.matches ? MAGIC_STILL_MOMENT : this.time;
    const { small, room } = this;
    small.getContext('2d').drawImage(room, 0, 0, width, height);
    MAGIC_EFFECTS[this.effect](this.context, small, time, this);
  }
}

// Which magic the hall shows now.
function magicNow({ game, isAway }) {
  const { magic } = game.audience;
  const isSeen = magic && !isAway && MAGIC_STATES.includes(game.state) && magic.effect in MAGIC_EFFECTS;
  return isSeen ? magic.effect : null;
}
