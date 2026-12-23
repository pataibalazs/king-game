// Between two places the picture closes around the king like an eye, stays dark for a moment, and opens where he arrives.
// It is as dark as the night in the hall, and its edge is dithered in room squares like the sky.
const VEIL_SECONDS = { closing: 0.42, dark: 0.06, opening: 0.52 };
const VEIL_EDGE = 22; // squares from the clear to the dark part

class Veil {
  constructor(canvas) {
    this.canvas = canvas;
    canvas.width = VIEW.width;
    canvas.height = PLACE_HEIGHT;
    this.context = canvas.getContext('2d');
    this.image = new ImageData(canvas.width, canvas.height);
    this.colors = new Uint32Array(this.image.data.buffer);
    const [red, green, blue] = NIGHT_COLOR.split(',').map(Number);
    this.dark = ((255 << 24) | (blue << 16) | (green << 8) | red) >>> 0;
    this.time = null;
  }

  get isActive() {
    return this.time !== null;
  }

  // Until it is dark nothing in the picture can be tapped, afterwards everything can.
  get isClosing() {
    return this.isActive && this.time < VEIL_SECONDS.closing;
  }

  // from, to: the middle of the last and of the first bright spot, in room squares. When it is dark, onDark is called.
  start(from, to, onDark) {
    const { closing } = VEIL_SECONDS;
    this.time = this.isActive ? closing * this.share() : 0; // it may be on its way to open
    Object.assign(this, { from, to, onDark });
    this.canvas.classList.add('is-closing');
  }

  // How far it is closed, from 0 to 1.
  share() {
    const { closing, dark, opening } = VEIL_SECONDS;
    return this.isClosing ? this.time / closing : 1 - shareOf(this.time, closing + dark, opening);
  }

  update(delta) {
    if (!this.isActive) return;
    const wasClosing = this.isClosing;
    // A slow frame, while a place is drawn for the first time, must not eat the way into the light.
    this.time += Math.min(delta, 0.05);
    if (wasClosing && !this.isClosing) {
      this.time = VEIL_SECONDS.closing;
      this.canvas.classList.remove('is-closing');
      this.onDark();
    }
    this.draw(smooth(this.share()), this.isClosing ? this.from : this.to);
    if (this.time >= VEIL_SECONDS.closing + VEIL_SECONDS.dark + VEIL_SECONDS.opening) this.time = null;
  }

  draw(share, { x: middleX, y: middleY }) {
    const { width, height } = this.canvas;
    const isCalm = wantsLessMotion.matches; // no circle, it only gets dark
    this.canvas.style.opacity = isCalm ? share : 1;
    const top = middleY + CEILING_HEIGHT;
    const farthest = Math.hypot(Math.max(middleX, width - middleX), Math.max(top, height - top));
    const radius = isCalm ? -VEIL_EDGE : (1 - share) * (farthest + VEIL_EDGE) - VEIL_EDGE / 2;
    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        const distance = Math.hypot(x + 0.5 - middleX, y + 0.5 - top);
        this.colors[y * width + x] = distance + ditherAt(x, y) * VEIL_EDGE > radius ? this.dark : 0;
      }
    }
    this.context.putImageData(this.image, 0, 0);
  }
}
