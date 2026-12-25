// The day passes with the answers: a pale morning, a bright noon, a golden afternoon, and the last visitor speaks at dusk. So
// the king feels without any number how much of the day is left. The sun goes over the hills behind the windows, its light
// wanders over the floor of the hall, and at the end the lamps of the town come on.
const DAY_HOURS = [ // share of the day: colour that is multiplied outside, how strong it is in the hall, the light on the floor and how strong
  { at: 0, outside: [255, 222, 205], hall: 0.5, ray: [255, 226, 190], rays: 0.15 },
  { at: 0.3, outside: [255, 255, 255], hall: 0.4, ray: [255, 246, 214], rays: 0.17 },
  { at: 0.55, outside: [255, 242, 214], hall: 0.45, ray: [255, 232, 170], rays: 0.17 },
  { at: 0.78, outside: [255, 198, 132], hall: 0.5, ray: [255, 184, 98], rays: 0.22 },
  { at: 1, outside: [255, 164, 150], hall: 0.42, ray: [236, 120, 120], rays: 0.05 },
];
const LAST_LIGHT = { from: 0.78, darkness: 0.3 }; // the town outside gets so dark until the last visitor has spoken
const DAY_SPEED = 0.16; // how fast the light follows an answer: a part of the day per second
const SUN_WAY = { left: 74, right: 212, low: 58, high: 24, radius: 5 }; // behind the hills, in room squares
const FLOOR_LIGHT = { top: 73, bottom: 104, slant: 17 }; // the bright shapes under the windows; the slant is for the morning and turns until the evening
const LOW_SUN = [[255, 214, 160], [255, 246, 190], [255, 150, 80]]; // morning, noon, evening

const mixed = (from, to, share) => from.map((value, i) => Math.round(value + (to[i] - value) * share));
const rgb = (color, alpha = 1) => `rgba(${color.join(', ')}, ${alpha})`;

class Daylight {
  constructor() {
    this.share = 0; // of the day that has passed, it follows the answers softly
    this.sun = null;
  }

  start() {
    this.share = this.goal;
  }

  get goal() {
    const { game } = kingdom;
    if (game.state === 'morning') return 0;
    // The first one comes in the morning and the last one at dusk.
    return clamp(game.decisions / Math.max(1, game.decisionsWanted - 1), 0, 1);
  }

  // At night nobody sees how the sun goes back.
  update(delta) {
    const { goal } = this;
    if (goal < this.share) this.share = goal;
    else this.share = Math.min(goal, this.share + delta * DAY_SPEED);
  }

  get now() {
    const sky = kingdom.part('special-days')?.today?.sky;
    if (sky) return sky;
    const next = Math.max(1, DAY_HOURS.findIndex(({ at }) => at >= this.share));
    const [from, to] = [DAY_HOURS[next - 1], DAY_HOURS[next]];
    const share = shareOf(this.share, from.at, to.at - from.at);
    const between = (key) => from[key] + (to[key] - from[key]) * share;
    return { outside: mixed(from.outside, to.outside, share), ray: mixed(from.ray, to.ray, share), hall: between('hall'), rays: between('rays') };
  }

  // How dark it is outside by itself, see targetDarkness() in game.js.
  get dusk() {
    return kingdom.part('special-days')?.today?.dusk ?? LAST_LIGHT.darkness * smooth(shareOf(this.share, LAST_LIGHT.from, 1 - LAST_LIGHT.from));
  }

  // The sun is round and has a soft edge of two steps, in squares like everything else.
  drawBehindHills(painter) {
    if (kingdom.game.state === 'night' || this.now.hasMoon) return;
    const { left, right, low, high, radius } = SUN_WAY;
    const x = Math.round(left + (right - left) * this.share);
    const y = Math.round(low - (low - high) * Math.sin(Math.PI * clamp(0.12 + this.share * 0.85, 0, 1)));
    const color = this.share < 0.5 ? mixed(LOW_SUN[0], LOW_SUN[1], this.share * 2) : mixed(LOW_SUN[1], LOW_SUN[2], this.share * 2 - 1);
    [[radius + 4, 0.16], [radius + 2, 0.26], [radius, 1]].forEach(([reach, alpha]) => {
      for (let row = -reach; row <= reach; row += 1) {
        const half = Math.round(Math.sqrt((reach + 0.4) ** 2 - row * row));
        painter.rect(x - half, y + row, half * 2, 1, rgb(color, alpha));
      }
    });
  }

  drawOverTown(painter) {
    this.multiply(painter, this.now.outside);
  }

  multiply(painter, color) {
    if (color.every((value) => value === 255)) return;
    const { context } = painter;
    context.globalCompositeOperation = 'multiply';
    painter.rect(0, -CEILING_HEIGHT, VIEW.width, VIEW.height + CEILING_HEIGHT, rgb(color));
    context.globalCompositeOperation = 'source-over';
  }

  // The windows lie on the floor as light. In the morning they lean to the left, in the evening to the right.
  drawBehindPeople(painter) {
    const { ray, rays } = this.now;
    const strength = rays * (1 - kingdom.game.darkness);
    if (strength < 0.01) return;
    const { top, bottom, slant } = FLOOR_LIGHT;
    const lean = slant * (this.share * 2 - 1);
    painter.context.globalCompositeOperation = 'lighter';
    WINDOWS.filter(({ width }) => width === 20).forEach(({ x, width }) => {
      for (let y = top; y < bottom; y += 1) {
        const down = (y - top) / (bottom - top);
        const shift = Math.round(lean * (0.25 + down));
        const wide = Math.round(width * (0.8 + down * 0.35));
        const start = Math.round(x + width / 2 - wide / 2 + shift);
        const alpha = strength * (1 - down * 0.55);
        if ((y - top) % 11 === 5) continue; // the bar of the window
        const half = Math.floor(wide / 2);
        painter.rect(start, y, half - 1, 1, rgb(ray, alpha));
        painter.rect(start + half, y, wide - half, 1, rgb(ray, alpha));
      }
    });
    painter.context.globalCompositeOperation = 'source-over';
  }

  // The hall takes a part of the colour from outside.
  drawInFront(painter) {
    const { outside, hall } = this.now;
    this.multiply(painter, mixed([255, 255, 255], outside, hall * (1 - kingdom.game.darkness)));
  }
}

const daylight = kingdom.add('daylight', new Daylight());
