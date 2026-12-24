// The king's answer at a glance: a small bubble beside his head with a green thumb up or a red one down.
const THUMB_TIMES = { appears: 0.16, stays: 1.05, leaves: 0.14 }; // seconds
const THUMB_PLACE = { x: 72, y: 47 }; // the tip of the bubble, right beside the crown
const THUMB = [ // up; for a no it is turned over
  '....hHH....', '....hHH....', '...hHHl....', '..hHHHl....', 'fFhHHHHHHHl', 'rRhHHHlllll', 'rRhHHHHHHHl', 'rRhHHHllll.', 'rRhHHHHHHl.', 'rRhHHHllll.', 'fFlHHHHHl..',
];

function drawThumb(accepted) {
  const layer = new PixelLayer(20, 20);
  const ramp = accepted ? PALETTE.green : PALETTE.red;
  const inks = { h: ramp[4] ?? ramp[3], H: ramp[3], l: ramp[2], r: PALETTE.purple[3], R: PALETTE.purple[2], f: PALETTE.white[4], F: PALETTE.white[3] };
  const paper = PALETTE.white[4];
  layer.outlined((part) => {
    part.rect(4, 1, 13, 16, paper);
    part.rect(3, 2, 15, 14, paper);
    part.rect(1, 12, 2, 1, paper);
    part.rect(2, 11, 1, 3, paper);
  });
  layer.rect(4, 15, 13, 1, PALETTE.white[3]);
  layer.outlined((part) => part.map(accepted ? THUMB : [...THUMB].reverse(), inks, 5, 3), ramp[0]);
  return layer;
}

class Thumb {
  constructor() {
    this.pictures = {};
    this.time = Infinity;
    this.isYes = true;
  }

  answered(request, accepted) {
    this.time = 0;
    this.isYes = accepted;
  }

  update(delta) {
    this.time += delta;
  }

  drawInFront(painter) {
    const { appears, stays, leaves } = THUMB_TIMES;
    if (this.time > stays + leaves) return;
    const comes = wantsLessMotion.matches ? 1 : overshoot(shareOf(this.time, 0, appears));
    const size = comes * (1 - shareOf(this.time, stays, leaves));
    if (size <= 0.05) return;
    const layer = (this.pictures[this.isYes] ??= drawThumb(this.isYes));
    // It grows out of its tip on the left. A no shakes a little, a yes nods.
    const swing = wantsLessMotion.matches ? 0 : Math.round(1.2 * Math.sin(this.time * 17) * (1 - shareOf(this.time, 0.1, 0.55)));
    const [shiftX, shiftY] = this.isYes ? [0, swing] : [swing, 0];
    painter.stamp(layer, THUMB_PLACE.x + shiftX, THUMB_PLACE.y - 12 * size + shiftY, ROOM_SCALE * size);
  }
}

kingdom.add('thumb', new Thumb());
